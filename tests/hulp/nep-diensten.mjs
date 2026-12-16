/** Wordt vóór Next geladen in de proefomgeving: aanroepen naar buiten krijgen een vast antwoord, er gaat niets het internet op. */
const echt = globalThis.fetch;
const antwoord = (data) => new Response(JSON.stringify(data), { status: 200, headers: { "content-type": "application/json" } });

/** Vaste antwoorden in het gevraagde formaat. Zegt niets over hoe goed het echte model is. */
function nepClaude(vraag) {
  const velden = vraag.output_config.format.schema.properties;
  const invoer = vraag.messages[0].content;
  if (velden.oordeel) return { oordeel: /twijfelgeval/.test(invoer) ? "twijfel" : "schoon", redenen: [], zorg: false };
  if (velden.klaar) return { klaar: false, vraag: "Wat dacht je op dat moment? (proefantwoord)" };
  return { titel: "Titel van de proef-AI", tekst: invoer.split("\n").filter((r) => r.startsWith("Antwoord: ")).map((r) => r.slice(10)).join("\n\n") };
}

globalThis.fetch = async function nep(invoer, init) {
  const url = String(invoer?.url ?? invoer);
  if (url.startsWith("https://challenges.cloudflare.com/turnstile/v0/siteverify")) return antwoord({ success: true, hostname: "localhost" });
  if (url.startsWith("https://api.resend.com/")) {
    const ruw = JSON.parse(String(init?.body));
    for (const m of [].concat(ruw)) console.log(`[proef] mail aan ${[].concat(m.to).join(", ")}: ${m.subject}\n${m.text ?? ""}`);
    return antwoord(Array.isArray(ruw) ? { data: ruw.map(() => ({ id: "proef" })) } : { id: "proef" });
  }
  if (url.startsWith("https://api.anthropic.com/")) return antwoord({ id: "proef", type: "message", role: "assistant", stop_reason: "end_turn", content: [{ type: "text", text: JSON.stringify(nepClaude(JSON.parse(String(init?.body)))) }] });
  if (url.startsWith("https://api.openai.com/")) throw new Error("Proefomgeving: geen OpenAI");
  return echt(invoer, init);
};
