import type { BakCode, CatCode, Soort, Taal } from "./model";
type T = Record<Taal, string>;
export const BAKKEN: Record<BakCode, { naam: T; uitleg: T; kleur: string }> = {
  r: { naam: { nl: "Restafval", en: "General waste" }, kleur: "#4A4653", uitleg: { nl: "Gaat de oven in. Er komt stroom, warmte en as uit, en verder zie je er nooit meer iets van.", en: "Goes into the furnace. Out come power, heat and ash, and you never see it again." } },
  g: { naam: { nl: "Groente- en fruitafval", en: "Food waste" }, kleur: "#8A5A34", uitleg: { nl: "Wordt biogas en compost. In de grijze bak is het vooral nat gewicht dat je laat verbranden.", en: "Becomes biogas and compost. In the grey bin it is mostly wet weight that somebody has to burn." } },
  p: { naam: { nl: "Plastic, blik en drinkpakken", en: "Plastic, cans and cartons" }, kleur: "#FF6B1A", uitleg: { nl: "De verpakking gaat bij plastic, blik en drinkpakken. Leeg is genoeg, afwassen hoeft niet. Haalt je gemeente dit niet apart op, dan vissen machines het uit het restafval.", en: "The packaging goes with plastic, cans and cartons. Empty is enough, no need to wash it. If your council does not collect it, machines may fish it out later." } },
  o: { naam: { nl: "Oud papier", en: "Paper" }, kleur: "#2F5BFF", uitleg: { nl: "Schoon en droog. Een papiervezel gaat een aantal rondes mee, van krant tot eierdoos.", en: "Clean and dry. A paper fibre lasts several rounds, from newspaper to egg box." } },
  l: { naam: { nl: "Glasbak", en: "Bottle bank" }, kleur: "#FFD21E", uitleg: { nl: "Mag met etiket en een restje erin. Glas kun je steeds opnieuw smelten.", en: "Label and a few dregs are fine. Glass can be melted again and again." } },
  t: { naam: { nl: "Textielbak of kringloop", en: "Textile bank or charity shop" }, kleur: "#E23D5B", uitleg: { nl: "Schoon, droog en in een dichte zak. Kapot mag ook.", en: "Clean, dry and in a closed bag. Worn out is fine too." } },
  k: { naam: { nl: "Klein chemisch afval", en: "Hazardous waste" }, kleur: "#B8232F", uitleg: { nl: "Naar de milieustraat of het inzamelpunt. In de bak of het riool richt een klein beetje al veel aan.", en: "Take it to the recycling centre or a collection point. In the bin or drain, a little does a lot." } },
  e: { naam: { nl: "Oude apparaten", en: "Old electricals" }, kleur: "#7A4BE0", uitleg: { nl: "Inleveren in de winkel of bij de milieustraat. Er zitten metalen in waar ergens een berg voor is afgegraven.", en: "Hand it in at the shop or recycling centre. It holds metals that somebody dug up a mountain for." } },
  m: { naam: { nl: "Milieustraat", en: "Recycling centre" }, kleur: "#16141B", uitleg: { nl: "Daar gaat het uit elkaar: hout bij hout, metaal bij metaal. Nog heel? Dan wil een ander het hebben.", en: "There it comes apart: wood with wood, metal with metal. Still whole? Then someone else wants it." } },
  s: { naam: { nl: "Terug voor je statiegeld", en: "Back for your deposit" }, kleur: "#FFD21E", uitleg: { nl: "Het enige afval waar je geld voor krijgt. Blijft er statiegeld liggen, dan verdient een ander eraan.", en: "The only rubbish that pays you. Leave it lying around and someone else collects." } },
  w: { naam: { nl: "Door de afvoer", en: "Down the drain" }, kleur: "#5FB9D6", uitleg: { nl: "Gaat met water weg, of via jou. De rioolzuivering maakt het af.", en: "Leaves with the water, or via you. The sewage works does the rest." } },
  d: { naam: { nl: "Doorgeven of verkopen", en: "Pass it on or sell it" }, kleur: "#FF8FB3", uitleg: { nl: "Dit is zelden echt op. Kringloop, Marktplaats of de buurvrouw.", en: "This is rarely finished. Charity shop, online listing or the neighbour." } },
  b: { naam: { nl: "Garage of sloperij", en: "Garage or scrapyard" }, kleur: "#8C8791", uitleg: { nl: "Een autosloper haalt er meer uit dan je denkt: onderdelen, metaal, olie, banden.", en: "A scrapyard gets more out of it than you think: parts, metal, oil, tyres." } },
  x: { naam: { nl: "Apart geval", en: "Special case" }, kleur: "#16141B", uitleg: { nl: "Hoort in geen enkele bak thuis. Lees de regel hierboven, daar staat het antwoord meestal in.", en: "Does not belong in any bin. Read the line above, the answer is usually in there." } },
};
export const SOORTEN: Record<Soort, { naam: T; kleur: string }> = {
  eetbaar: { naam: { nl: "Schil, bot en drab", en: "Peel, bone and grounds" }, kleur: "#8A5A34" },
  papier: { naam: { nl: "Papier en karton", en: "Paper and card" }, kleur: "#E0BE8C" },
  plastic: { naam: { nl: "Plastic", en: "Plastic" }, kleur: "#2F5BFF" },
  glas: { naam: { nl: "Glas", en: "Glass" }, kleur: "#A8DDEB" },
  metaal: { naam: { nl: "Metaal", en: "Metal" }, kleur: "#A9AFBA" },
  textiel: { naam: { nl: "Textiel en leer", en: "Textiles and leather" }, kleur: "#E23D5B" },
  elektro: { naam: { nl: "Elektronica en accu", en: "Electronics and battery" }, kleur: "#7A4BE0" },
  hout: { naam: { nl: "Hout", en: "Wood" }, kleur: "#C07F3E" },
  steen: { naam: { nl: "Steen en aardewerk", en: "Stone and ceramics" }, kleur: "#8C8791" },
  overig: { naam: { nl: "Rubber en overig", en: "Rubber and other" }, kleur: "#3A3642" },
};
export const CATNAAM: Record<CatCode, T> = {
  ontbijt: { nl: "Ontbijt en brood", en: "Breakfast" }, avondeten: { nl: "Avondeten", en: "Dinner" }, groentefruit: { nl: "Groente en fruit", en: "Fruit and veg" }, snacks: { nl: "Snacks en zoet", en: "Snacks and sweets" },
  drinken: { nl: "Drinken", en: "Drinks" }, badkamer: { nl: "Badkamer", en: "Bathroom" }, schoonmaak: { nl: "Schoonmaken", en: "Cleaning" }, keuken: { nl: "Keuken", en: "Kitchen" }, kleding: { nl: "Kleding", en: "Clothes" },
  elektronica: { nl: "Elektronica", en: "Electronics" }, wonen: { nl: "Wonen", en: "Home" }, kind: { nl: "Kinderen", en: "Kids" }, vrijetijd: { nl: "Vrije tijd", en: "Leisure" }, papier: { nl: "Papier en post", en: "Paper and post" },
  feest: { nl: "Feest", en: "Parties" }, dier: { nl: "Huisdier", en: "Pets" }, onderweg: { nl: "Auto, boot en fiets", en: "Cars, boats and bikes" },
};
