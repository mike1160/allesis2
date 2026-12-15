/** Hoofdschakelaar. Zolang DELEN_AAN niet op 1 staat, geeft /delen een 404 en verandert er niets aan de rest van de site. */
export const delenAan = () => process.env.DELEN_AAN?.trim() === "1";
