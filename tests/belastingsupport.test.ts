import { beforeEach, describe, expect, it, vi } from "vitest";

const send = vi.hoisted(() => vi.fn());
vi.mock("resend", () => ({ Resend: class { emails = { send }; } }));
import { POST } from "@/app/api/belastingsupport/melding/route";

const id = "a".repeat(32);
const roep = (body: unknown) => POST(new Request("https://allesis.nl/api/belastingsupport/melding", { method: "POST", body: JSON.stringify(body) }) as never);
const gids = (m: unknown, status = 200) => vi.stubGlobal("fetch", vi.fn(async () => Response.json(m, { status })));
const basis = { gemaild: null, besluit: null, gemaakt: "2026-12-24T09:00:00Z" };

describe("meldingen van belastingsupport.nl", () => {
  beforeEach(() => { send.mockReset().mockResolvedValue({ error: null }); vi.stubEnv("RESEND_API_KEY", "test"); });

  it("mailt een aanmelding naar info@allesis.nl met een beslislink", async () => {
    gids({ ...basis, soort: "aanmelding", gegevens: { zaak: "Kantoor\r\nBcc: x@y.nl", email: "a@b.nl", plaats: "Gouda" } });
    expect((await roep({ id, site: "https://kwaad.example" })).status).toBe(200);
    const m = send.mock.calls[0][0];
    expect(m.to).toEqual(["info@allesis.nl"]);
    expect(m.replyTo).toBe("a@b.nl");
    expect(m.subject).not.toMatch(/[\r\n]/);
    expect(m.text).toContain(`/belastingsupport-melding?id=${id}`);
    expect(String(vi.mocked(fetch).mock.calls[0][0])).toMatch(/^https:\/\/belastingsupport/);
  });
  it.each(["afmelding", "wijziging", "bericht", "gebruik"])("mailt ook: %s", async (soort) => {
    gids({ ...basis, soort, gegevens: { zaak: "Z", naam: "N", kop: "K", tekst: "T" } });
    expect((await roep({ id })).status).toBe(200);
    expect(send).toHaveBeenCalledTimes(1);
  });
  it("mailt niet bij een fout kenmerk, onbekende melding of al gemaild", async () => {
    gids({}, 404);
    expect((await roep({ id: "kort" })).status).toBe(404);
    expect((await roep(null)).status).toBe(404);
    expect((await roep({ id })).status).toBe(404);
    gids({ ...basis, gemaild: "2026-12-24", soort: "bericht", gegevens: {} });
    expect((await roep({ id })).status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });
  it("geeft 502 als de mail mislukt, zodat de gids het later opnieuw probeert", async () => {
    send.mockResolvedValue({ error: { message: "stuk" } });
    gids({ ...basis, soort: "bericht", gegevens: {} });
    expect((await roep({ id })).status).toBe(502);
  });
});
