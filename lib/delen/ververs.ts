import { revalidatePath } from "next/cache";

/** Na goedkeuren, melden of intrekken: alle pagina's onder /delen opnieuw maken, zodat een tekst direct verschijnt of verdwijnt. */
export function verversDelen() {
  revalidatePath("/delen", "layout");
}
