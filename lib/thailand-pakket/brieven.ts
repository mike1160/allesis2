/** Engelse mails (Thailand en luchtvaartmaatschappij) en het Engelse gegevensblad. Plaatshouders {…} vult de koper op zijn eigen apparaat in. */
export const MAIL_THAI = {
  onderwerp: "Import permit application: 1 {dier}, arriving {haven} on or after {datum}",
  tekst: `Dear Veterinary Officer,

I would like to apply for an import permit for my pet.

Animal: 1 {dier}
Name: {naam}
Breed: {ras}
Sex: {geslacht}
Date of birth: {geboren}
Colour: {kleur}
Microchip number: {chip}

Travelling from: {land}
Departure date: {datum}
Flight number: {vluchtnr}
Airport of arrival: {haven}
Transport: {vervoer}
Address in Thailand: {adresTh}

Attached:
1. Form R1/1, completed and signed
2. Copy of passport
3. Photo of the animal
4. Flight itinerary
5. Vaccination record in English
6. Microchip certificate

Could you also please confirm:
- Will my pet need quarantine on arrival if it is healthy and all documents are in order?
- Is a health certificate in English, endorsed by the official veterinary authority of {land}, sufficient, or do you require a specific form?
- Do the pet passport or vaccination record need additional legalisation?

Thank you for your help.

Kind regards,
{eigenaar}
{telefoon}`,
};
export const MAIL_VLIEG = {
  onderwerp: "Travelling to Thailand with a {dier}, {datum}",
  tekst: `Dear Sir or Madam,

I plan to travel from {land} to {haven} on {datum} with my {dier}.

Breed: {ras}
Transport: {vervoer}

Before I book, could you please confirm in writing:
1. Can my {dier} travel on this route and date, in the cabin, in the hold or as cargo?
2. Which aircraft is used, and does it accept animals?
3. What are the maximum weight (animal plus bag or crate) and dimensions?
4. Are there restrictions for this breed or for the outside temperature?
5. If there is a stopover, which documents does the transit country require?
6. What does it cost, and how do I make the reservation for my pet?

Kind regards,
{eigenaar}
{telefoon}`,
};

/** Punten uit de eisen van de Thaise veterinaire dienst, samengevat voor de dierenarts. */
export function bladRegels(hond: boolean): string[] {
  return [
    "Certificate in English, signed or endorsed by a full-time authorised government veterinarian",
    "Number and species; breed, sex, age and colour; microchip number",
    "Name and address of the owner",
    "Animal comes from an area where animal diseases are under control",
    "Examined and found healthy: no signs of infectious or contagious disease, no external parasites, fit to travel",
    "Rabies: country free of rabies for at least 12 months, OR vaccinated at least 21 days before departure (the import permit application asks for rabies vaccination)",
    ...(hond
      ? ["Leptospirosis: vaccinated at least 21 days before departure, OR negative test within 30 days before departure", "Distemper, hepatitis and parvovirus: vaccinated at least 21 days before departure"]
      : ["Feline panleukopenia: vaccinated at least 21 days before departure"]),
  ];
}
export const ZINNEN = {
  hond: ["ฉันนำสุนัขมาจากต่างประเทศ มีใบอนุญาตนำเข้าแล้ว", "ด่านกักกันสัตว์อยู่ที่ไหน", "มีรถที่ใส่กรงสุนัขได้ไหม", "คลินิกสัตวแพทย์ที่ใกล้ที่สุดอยู่ที่ไหน", "ขอน้ำให้สุนัขหน่อยได้ไหม"],
  kat: ["ฉันนำแมวมาจากต่างประเทศ มีใบอนุญาตนำเข้าแล้ว", "ด่านกักกันสัตว์อยู่ที่ไหน", "มีรถที่ใส่กรงแมวได้ไหม", "คลินิกสัตวแพทย์ที่ใกล้ที่สุดอยู่ที่ไหน", "ขอน้ำให้แมวหน่อยได้ไหม"],
} as const;
