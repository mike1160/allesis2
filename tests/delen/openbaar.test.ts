import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import JsonLd from "@/components/seo/JsonLd";
import type { Bijdrage } from "@/lib/delen/opslag";
import { bijdrageSchema, vraagSchema } from "@/lib/delen/schema-org";

const basis: Bijdrage = {
  id: "1", slug: "proef-abc", soort: "tip", thema: "geld", titel: "Titel", tekst: "</script><script>alert(1)</script>", vraag_id: null,
  herkomst: "bezoeker", kwaliteit: 80, aantal_hielp: 0, aantal_herken: 0, aantal_dank: 0, gepubliceerd_op: "2026-12-15T10:00:00Z",
};

describe("structured data met tekst van bezoekers", () => {
  it("kan het script-blok niet openbreken", () => {
    const html = renderToStaticMarkup(createElement(JsonLd, { data: bijdrageSchema(basis) }));
    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(JSON.parse(html.replace(/^<script[^>]*>|<\/script>$/g, "").replace(/&quot;/g, '"'))["@graph"]?.[0]?.text ?? html).toContain("alert(1)");
  });
  it("geeft een vraag zonder antwoord geen QAPage, en telt anders de echte antwoorden", () => {
    const vraag = { ...basis, soort: "vraag" as const };
    expect(vraagSchema(vraag, [])).toBeNull();
    expect(vraagSchema(vraag, [{ ...basis, soort: "antwoord", aantal_hielp: 2 }])?.mainEntity).toMatchObject({ answerCount: 1, suggestedAnswer: [{ upvoteCount: 2 }] });
  });
  it("verzint geen auteur en geen reacties", () => {
    expect(bijdrageSchema(basis)).toMatchObject({ author: { name: "Anonieme deler" } });
    expect(bijdrageSchema(basis)).not.toHaveProperty("interactionStatistic");
    expect(bijdrageSchema({ ...basis, herkomst: "team" })).toMatchObject({ author: { "@type": "Organization" } });
  });
});
