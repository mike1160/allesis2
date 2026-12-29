/** Het bananencakerecept (eigen recept, origineel in het Thais). Getallen tussen {} rekenen mee met het aantal cakes. */
export const RECEPT_TALEN = [
  { code: "nl", naam: "Nederlands" }, { code: "en", naam: "English" }, { code: "de", naam: "Deutsch" },
  { code: "fr", naam: "Français" }, { code: "th", naam: "ไทย" },
] as const;
export type ReceptTaal = (typeof RECEPT_TALEN)[number]["code"];

type Recept = { titel: string; sub: string; aantal: string; ingredienten: string[]; stappen: string[]; bakTitel: string; bak: string[]; slot: string };

export const RECEPTEN: Record<ReceptTaal, Recept> = {
  nl: {
    titel: "Ons echte recept", sub: "Bananencake, door onszelf aangepast.", aantal: "Aantal cakes",
    ingredienten: ["{3} zeer rijpe bananen", "{200} g cakemeel", "{85} g kristalsuiker", "{2} tl poedersuiker ({10} g)", "{80} g ongezouten boter, gesmolten", "{0.5} tl zout", "{1} tl gist en baking soda", "{40} g rijstolie ({4} eetlepels)", "{50} g kaas of yoghurt", "{2} eieren", "{1} eiwit", "{2} tl limoensap"],
    stappen: [
      "Zeef het cakemeel met het zout, de gist en de baking soda in een vrij hoge kom.",
      "Prak de bananen met het limoensap, niet te fijn.",
      "Doe de suiker en de eieren bij de gesmolten boter en klop ongeveer 8 minuten, tot het glad, zacht en luchtig is.",
      "Klop het eiwit met 2 à 3 druppels limoensap en de poedersuiker zacht en luchtig. Meng het, samen met de kaas of yoghurt, door de boter van stap 3.",
      "Verwarm de oven voor op 160 à 165 °C.",
      "Doe de banaan en het botermengsel (stap 2 en 3) bij het meel (stap 1). Roer door en klop rustig tot één geheel. Giet er intussen beetje bij beetje de rijstolie bij. Met de hand mag ook (met een mixer op lage stand ongeveer 1 minuut).",
      "Laat het beslag 6 tot 10 minuten rusten.",
      "Vul de vorm tot iets minder dan de helft, dan droogt de bovenkant niet uit bij het rijzen. Strooi er eventueel chocoladedruppels op (lekker!) of versier met plakjes banaan (na een dag worden die wel zwart).",
    ],
    bakTitel: "Bakken",
    bak: ["35 minuten op 160 à 165 °C. Bestrijk na 30 minuten de bovenkant met boter en bak nog 5 minuten.", "Prik met een tandenstoker. Is het beslag nog nat, bak dan 10 tot 15 minuten langer.", "Grote oven die de warmte goed vasthoudt: 160 °C. Gewone oven: 165 °C."],
    slot: "Heel erg lekker!",
  },
  en: {
    titel: "Our real recipe", sub: "Banana cake, adjusted by ourselves.", aantal: "Number of cakes",
    ingredienten: ["{3} very ripe bananas", "{200} g cake flour", "{85} g granulated sugar", "{2} tsp icing sugar ({10} g)", "{80} g unsalted butter, melted", "{0.5} tsp salt", "{1} tsp yeast and baking soda", "{40} g rice bran oil ({4} tbsp)", "{50} g cheese or yoghurt", "{2} eggs", "{1} egg white", "{2} tsp lime juice"],
    stappen: [
      "Sift the cake flour, salt, yeast and baking soda into a fairly deep bowl.",
      "Mash the bananas with the lime juice, not too fine.",
      "Add the sugar and the eggs to the melted butter and beat for about 8 minutes until smooth, soft and fluffy.",
      "Whisk the egg white with 2–3 drops of lime juice and the icing sugar until soft and fluffy. Fold into the butter bowl from step 3 together with the cheese or yoghurt.",
      "Preheat the oven to 160–165 °C.",
      "Add the banana and butter mixtures (steps 2 and 3) to the flour (step 1). Stir, then beat slowly until smooth, adding the rice bran oil little by little. You can also do this by hand (with a mixer on low, about 1 minute).",
      "Let the batter rest for 6–10 minutes.",
      "Fill the tin to just under half, so the top does not dry out as it rises. Sprinkle with chocolate chips if you like (delicious) or top with banana slices (they turn black after a day).",
    ],
    bakTitel: "Baking",
    bak: ["35 minutes at 160–165 °C. After 30 minutes, brush the top with butter and bake 5 more minutes.", "Test with a toothpick. If the batter is still wet, bake 10–15 minutes longer.", "Large oven that holds heat well: 160 °C. Ordinary oven: 165 °C."],
    slot: "Really delicious!",
  },
  de: {
    titel: "Unser echtes Rezept", sub: "Bananenkuchen, selbst angepasst.", aantal: "Anzahl Kuchen",
    ingredienten: ["{3} sehr reife Bananen", "{200} g Kuchenmehl", "{85} g Kristallzucker", "{2} TL Puderzucker ({10} g)", "{80} g ungesalzene Butter, geschmolzen", "{0.5} TL Salz", "{1} TL Hefe und Natron", "{40} g Reiskleieöl ({4} EL)", "{50} g Käse oder Joghurt", "{2} Eier", "{1} Eiweiß", "{2} TL Limettensaft"],
    stappen: [
      "Mehl, Salz, Hefe und Natron in eine hohe Schüssel sieben.",
      "Bananen mit dem Limettensaft zerdrücken, nicht zu fein.",
      "Zucker und Eier zur geschmolzenen Butter geben und etwa 8 Minuten schlagen, bis die Masse glatt, weich und luftig ist.",
      "Eiweiß mit 2–3 Tropfen Limettensaft und Puderzucker weich und luftig schlagen. Zusammen mit Käse oder Joghurt unter die Buttermasse aus Schritt 3 mischen.",
      "Den Ofen auf 160–165 °C vorheizen.",
      "Bananen- und Buttermasse (Schritt 2 und 3) zum Mehl (Schritt 1) geben. Verrühren und langsam glatt schlagen, dabei nach und nach das Öl zugießen. Geht auch von Hand (mit dem Mixer auf niedriger Stufe etwa 1 Minute).",
      "Den Teig 6–10 Minuten ruhen lassen.",
      "Die Form knapp unter die Hälfte füllen, damit die Oberfläche beim Aufgehen nicht austrocknet. Nach Belieben Schokotropfen darüberstreuen (lecker) oder mit Bananenscheiben belegen (nach einem Tag werden sie schwarz).",
    ],
    bakTitel: "Backen",
    bak: ["35 Minuten bei 160–165 °C. Nach 30 Minuten die Oberfläche mit Butter bestreichen und 5 Minuten weiterbacken.", "Mit einem Zahnstocher prüfen. Ist der Teig noch feucht, 10–15 Minuten länger backen.", "Großer Ofen, der die Wärme gut hält: 160 °C. Normaler Ofen: 165 °C."],
    slot: "Richtig lecker!",
  },
  fr: {
    titel: "Notre vraie recette", sub: "Cake à la banane, ajusté par nos soins.", aantal: "Nombre de cakes",
    ingredienten: ["{3} bananes très mûres", "{200} g de farine à gâteau", "{85} g de sucre cristallisé", "{2} c. à café de sucre glace ({10} g)", "{80} g de beurre doux fondu", "{0.5} c. à café de sel", "{1} c. à café de levure de boulanger et bicarbonate", "{40} g d'huile de son de riz ({4} c. à soupe)", "{50} g de fromage ou de yaourt", "{2} œufs", "{1} blanc d'œuf", "{2} c. à café de jus de citron vert"],
    stappen: [
      "Tamisez la farine, le sel, la levure et le bicarbonate dans un saladier assez haut.",
      "Écrasez les bananes avec le jus de citron vert, pas trop finement.",
      "Ajoutez le sucre et les œufs au beurre fondu et fouettez environ 8 minutes, jusqu'à obtenir un mélange lisse, souple et mousseux.",
      "Fouettez le blanc d'œuf avec 2 à 3 gouttes de jus de citron vert et le sucre glace jusqu'à ce qu'il soit mousseux. Incorporez au beurre de l'étape 3 avec le fromage ou le yaourt.",
      "Préchauffez le four à 160–165 °C.",
      "Versez la banane et le beurre (étapes 2 et 3) sur la farine (étape 1). Mélangez puis battez doucement jusqu'à homogénéité, en ajoutant l'huile peu à peu. Possible aussi à la main (au batteur à vitesse lente, environ 1 minute).",
      "Laissez reposer la pâte 6 à 10 minutes.",
      "Remplissez le moule un peu moins qu'à moitié, pour que le dessus ne sèche pas en gonflant. Parsemez de pépites de chocolat si vous voulez (délicieux) ou décorez de rondelles de banane (elles noircissent après un jour).",
    ],
    bakTitel: "Cuisson",
    bak: ["35 minutes à 160–165 °C. Après 30 minutes, badigeonnez le dessus de beurre et cuisez encore 5 minutes.", "Vérifiez avec un cure-dent. Si la pâte est encore humide, prolongez de 10 à 15 minutes.", "Grand four qui garde bien la chaleur : 160 °C. Four ordinaire : 165 °C."],
    slot: "Vraiment délicieux !",
  },
  th: {
    titel: "สูตรจริงของเรา", sub: "บานาน่าเค้ก สูตรปรับเองแล้ว", aantal: "จำนวนเค้ก",
    ingredienten: ["กล้วยหอมสุกงอม {3} ลูก", "แป้งเค้ก {200} กรัม", "น้ำตาลทราย {85} กรัม", "น้ำตาลไอซิ่ง {2} ช้อนชา ({10} กรัม)", "เนยจืด {80} กรัม (ละลายไว้)", "เกลือ {0.5} ช้อนชา", "ยีสต์และเบกกิ้งโซดา {1} ช้อนชา", "น้ำมันรำข้าว {40} กรัม ({4} ช้อนโต๊ะ)", "ชีสหรือโยเกิร์ต {50} กรัม", "ไข่ {2} ฟอง", "ไข่ขาว {1} ฟอง", "น้ำมะนาว {2} ช้อนชา"],
    stappen: [
      "ร่อนแป้งเค้ก เกลือ ยีสต์ และเบกกิ้งโซดา ลงในชามที่สูงพอประมาณ",
      "กล้วยหอมกับน้ำมะนาว บดละเอียดปานกลาง",
      "เนยจืดละลายไว้แล้วใส่น้ำตาลและไข่ ตีให้เข้ากันประมาณ 8 นาที จนเนียนนุ่มฟู",
      "ไข่ขาว น้ำมะนาว 2–3 หยด และน้ำตาลไอซิ่ง ตีให้นุ่มฟู แล้วผสมลงในชามเนยจืด (ข้อ 3) พร้อมชีสหรือโยเกิร์ต",
      "เปิดเตาอบไว้ 160–165 องศา",
      "นำส่วนผสมของกล้วยและเนย (ข้อ 2 และ 3) ผสมลงในชามแป้ง (ข้อ 1) คนให้เข้ากันแล้วตีช้าๆ จนเป็นเนื้อเดียวกัน ขณะผสมให้ค่อยๆ เทน้ำมันรำข้าวลงทีละน้อย จะใช้มือคนเองก็ได้ (ถ้าใช้เครื่องตีแรงต่ำ ประมาณ 1 นาที)",
      "พักแป้งไว้ประมาณ 6–10 นาที",
      "เทใส่ถาดน้อยกว่าครึ่งเล็กน้อย ตอนเค้กฟูหน้าจะได้ไม่แห้ง จะโรยช็อกโกแลตชิปก็ได้ (อร่อยดี) หรือตกแต่งด้วยกล้วยหอมหั่นเป็นแว่นก็อร่อย แต่ถ้าทิ้งไว้เกิน 1 วัน กล้วยจะเป็นสีดำ",
    ],
    bakTitel: "การอบ",
    bak: ["อบ 160–165 องศา 35 นาที พอครบ 30 นาที ใช้เนยทาหน้าเค้กแล้วอบต่อ 5 นาที", "ใช้ไม้จิ้มฟันจิ้มดู ถ้ายังเป็นแป้งเปียกอยู่ อบต่ออีก 10–15 นาที", "เตาใหญ่ที่กักความร้อนได้ดี 160 องศา เตาอบธรรมดา 165 องศา"],
    slot: "อร่อยมาก",
  },
};

/** "{200} g" × aantal cakes. */
export const reken = (regel: string, n: number) =>
  regel.replace(/\{([\d.]+)\}/g, (_, g) => String(Number(g) * n).replace(/^0\.5$/, "½").replace(/\.5$/, "½"));
