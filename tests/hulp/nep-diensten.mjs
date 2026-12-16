/** Wordt vóór Next geladen in de proefomgeving: aanroepen naar buiten krijgen een vast antwoord, er gaat niets het internet op. */
const echt = globalThis.fetch;
const antwoord = (data) => new Response(JSON.stringify(data), { status: 200, headers: { "content-type": "application/json" } });

globalThis.fetch = async function nep(invoer, init) {
  const url = String(invoer?.url ?? invoer);
  if (url.startsWith("https://challenges.cloudflare.com/turnstile/v0/siteverify")) return antwoord({ success: true, hostname: "localhost" });
  if (url.startsWith("https://api.resend.com/")) {
    const ruw = JSON.parse(String(init?.body));
    for (const m of [].concat(ruw)) console.log(`[proef] mail aan ${[].concat(m.to).join(", ")}: ${m.subject}\n${m.text ?? ""}`);
    return antwoord(Array.isArray(ruw) ? { data: ruw.map(() => ({ id: "proef" })) } : { id: "proef" });
  }
  if (/^https:\/\/api\.(anthropic|openai)\.com\//.test(url)) throw new Error("Proefomgeving: geen AI-aanroepen");
  return echt(invoer, init);
};
