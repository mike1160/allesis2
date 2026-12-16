import { beforeEach, describe, expect, it, vi } from "vitest";

const create = vi.fn<(p: Record<string, unknown>) => Promise<unknown>>();
vi.mock("@anthropic-ai/sdk", () => ({ default: class { messages = { create }; } }));
vi.mock("@/lib/validate-turnstile", () => ({ validateTurnstile: async (t: string) => t === "goed", getClientIp: () => "test" }));

import { POST } from "@/app/api/delen/interview/route";
import { controleerBeurten, nieuwTicket, schrijfTekst, ticketGeldig, VERBODEN_VRAAG, volgendeVraag } from "@/lib/delen/gesprek";
import { MAX_BEURTEN, vasteTekst, vasteVraag } from "@/lib/delen/gesprek-vast";

const zegt = (data: unknown, stop_reason = "end_turn") => create.mockResolvedValueOnce({ stop_reason, content: [{ type: "text", text: JSON.stringify(data) }] });
const beurt = (antwoord: string) => ({ vraag: "Wat gebeurde er?", antwoord });
const roep = async (body: object) => {
  const r = await POST(new Request("http://localhost/api/delen/interview", { method: "POST", body: JSON.stringify(body), headers: { host: "localhost" } }));
  return { status: r.status, ...(await r.json()) };
};

beforeEach(() => {
  create.mockReset();
  vi.stubEnv("DELEN_AAN", "1");
  vi.stubEnv("DELEN_GEHEIM", "x".repeat(40));
  vi.stubEnv("ANTHROPIC_API_KEY", "proef");
});

describe("volgende vraag", () => {
  it("een onderwerp met eigen vragen krijgt die vragen, met kopjes boven de antwoorden", () => {
    const thema = "huis-leegruimen";
    const vragen = Array.from({ length: MAX_BEURTEN }, (_, i) => vasteVraag("verhaal", i, thema)!);
    expect(vragen).not.toContain(vasteVraag("verhaal", 0));
    for (const v of vragen) expect(v).not.toMatch(VERBODEN_VRAAG);
    expect(vasteVraag("brief", 0, thema)).toBe(vasteVraag("brief", 0));
    const uit = vasteTekst("verhaal", [{ vraag: vragen[0], antwoord: "een flat vol boeken" }, { vraag: vragen[1], antwoord: "" }, { vraag: "Een vraag van de AI?", antwoord: "Ja" }], thema);
    expect(uit).toEqual({ titel: "Een flat vol boeken", tekst: "De situatie\nEen flat vol boeken.\n\nJa." });
  });
  it("gebruikt de vraag van de AI", async () => {
    zegt({ klaar: false, vraag: "Wat deed je toen de kraan bleef lopen?" });
    expect(await volgendeVraag("verhaal", "geld", [beurt("De kraan bleef lopen")])).toEqual({ vraag: "Wat deed je toen de kraan bleef lopen?", vast: false });
  });
  it.each(["Hoe heet je collega?", "In welke stad gebeurde dat?", "Wat was de naam van het bedrijf?", "Hoe oud was je toen?", "Wat is je e-mailadres?"])("vervangt een vraag naar iets herkenbaars: %s", async (vraag) => {
    zegt({ klaar: false, vraag });
    expect(await volgendeVraag("verhaal", "geld", [beurt("Iets")])).toEqual({ vraag: vasteVraag("verhaal", 1), vast: true });
  });
  it("valt terug op de vaste vraag bij een fout, een weigering of onleesbaar antwoord", async () => {
    create.mockRejectedValueOnce(new Error("stuk"));
    zegt({}, "refusal");
    create.mockResolvedValueOnce({ stop_reason: "end_turn", content: [{ type: "text", text: "geen json" }] });
    for (let i = 0; i < 3; i++) expect(await volgendeVraag("brief", "geld", [beurt("Iets")])).toEqual({ vraag: vasteVraag("brief", 1), vast: true });
  });
  it("stopt na het maximum zonder de AI te vragen, en niet te vroeg", async () => {
    expect((await volgendeVraag("verhaal", "geld", Array(MAX_BEURTEN).fill(beurt("x")))).vraag).toBeNull();
    expect(create).not.toHaveBeenCalled();
    zegt({ klaar: true, vraag: "" });
    expect((await volgendeVraag("verhaal", "geld", [beurt("x")])).vraag).toBe(vasteVraag("verhaal", 1));
  });
  it("heeft zelf geen vaste vragen naar iets herkenbaars", () => {
    for (const s of ["verhaal", "brief"] as const) for (let i = 0; i < MAX_BEURTEN; i++) expect(vasteVraag(s, i)).not.toMatch(VERBODEN_VRAAG);
  });
});

describe("tekst schrijven", () => {
  it("gebruikt de eigen woorden als de AI persoonsgegevens toevoegt", async () => {
    zegt({ titel: "Titel", tekst: "Mail mij op iemand@voorbeeld.nl" });
    expect(await schrijfTekst("verhaal", "geld", [beurt("ik spaarde niets")])).toEqual({ titel: "Ik spaarde niets", tekst: "Ik spaarde niets.", vast: true });
  });
  it("zet zonder AI alleen antwoorden achter elkaar", () => {
    expect(vasteTekst("verhaal", [beurt("een"), beurt(""), beurt("Twee!")]).tekst).toBe("Een.\n\nTwee!");
    expect(vasteTekst("brief", [beurt("een")]).tekst).toMatch(/^Lieve ik van vijf jaar geleden,\n\nEen\.$/);
  });
});

describe("route", () => {
  const start = { soort: "verhaal", thema: "geld" };
  it("geeft pas een ticket na de robotcontrole", async () => {
    expect((await roep({ actie: "start", turnstileToken: "fout" })).status).toBe(400);
    const r = await roep({ actie: "start", turnstileToken: "goed" });
    expect(ticketGeldig(r.ticket)).toBe(true);
  });
  it("weigert een verzonnen, aangepast of verlopen ticket", async () => {
    const t = nieuwTicket();
    expect(ticketGeldig(t, Date.now() + 61 * 60 * 1000)).toBe(false);
    expect(ticketGeldig(`9${t.slice(1)}`)).toBe(false);
    expect((await roep({ actie: "vraag", ...start, ticket: "x", beurten: [beurt("Iets")] })).status).toBe(401);
    expect(create).not.toHaveBeenCalled();
  });
  it("stuurt persoonsgegevens en zorgsignalen niet naar de AI", async () => {
    const ticket = nieuwTicket();
    expect(await roep({ actie: "vraag", ...start, ticket, beurten: [beurt("Bel 06-12345678")] })).toMatchObject({ status: 422, reden: "persoonsgegevens" });
    expect(await roep({ actie: "schrijf", ...start, ticket, beurten: [beurt("Ik wil niet meer leven")] })).toMatchObject({ status: 422, reden: "zorg" });
    expect(create).not.toHaveBeenCalled();
    expect(controleerBeurten([beurt("Ik leerde sparen")])).toBeNull();
  });
  it("logt niets van het gesprek, ook niet bij een fout", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    create.mockRejectedValueOnce(new Error("fout met geheime zin erin"));
    await roep({ actie: "vraag", ...start, ticket: nieuwTicket(), beurten: [beurt("geheime zin")] });
    expect(JSON.stringify(log.mock.calls)).not.toContain("geheime zin");
    log.mockRestore();
  });
  it("werkt niet zonder sleutel", async () => {
    vi.stubEnv("ANTHROPIC_API_KEY", "");
    expect(await roep({ actie: "start", turnstileToken: "goed" })).toMatchObject({ status: 503, reden: "uit" });
  });
});
