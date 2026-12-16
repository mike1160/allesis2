import Anthropic from "@anthropic-ai/sdk";
import type { z } from "zod";

/**
 * Eén vraag aan Claude met een vast antwoordformaat. Geeft null als het model weigert of afbreekt: de aanroeper heeft altijd een terugval.
 * Fouten gooien we door zonder inhoud; niets van de tekst of het antwoord komt in een logboek.
 */
export async function vraagClaude<S extends z.ZodType>(p: { systeem: string; invoer: string; formaat: Record<string, unknown>; schema: S; maxTokens: number }): Promise<z.output<S> | null> {
  const client = new Anthropic({ timeout: 25_000, maxRetries: 1 });
  const antwoord = await client.messages.create({
    model: process.env.DELEN_AI_MODEL?.trim() || "claude-opus-5-5",
    max_tokens: p.maxTokens,
    output_config: { effort: "low", format: { type: "json_schema", schema: p.formaat } },
    system: p.systeem,
    messages: [{ role: "user", content: p.invoer }],
  });
  if (antwoord.stop_reason !== "end_turn") return null;
  return p.schema.parse(JSON.parse(antwoord.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("")));
}
