import { createHmac, randomBytes } from "node:crypto";
import { isToolRateLimited } from "@/lib/tool-rate-limit";
import { getClientIp } from "@/lib/validate-turnstile";

/** Sleutel die alleen in het geheugen van dit proces bestaat. Zo staat ook daar geen leesbaar IP-adres. */
const SLEUTEL = randomBytes(32);

/** Beperkt het aantal verzoeken per uur. Wordt nergens opgeslagen of gelogd; per serverinstantie geteld, naast Turnstile. */
export function teVaak(request: Request, wat: string, perUur: number): boolean {
  const wie = createHmac("sha256", SLEUTEL).update(getClientIp(request) ?? "onbekend").digest("hex");
  return isToolRateLimited(wie, perUur, `delen-${wat}`);
}
