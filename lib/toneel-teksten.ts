import type { RegelBranche } from "@/lib/regels-2027";

/** Teksten van de intro, de speelbare scènes en de regelpagina's in alle talen. */
export type ToneelTaal = "nl" | "en" | "de" | "fr" | "th";
export const VERTAALDE_TALEN = ["en", "de", "fr", "th"] as const;
export type VertaaldeTaal = (typeof VERTAALDE_TALEN)[number];
type Slug = RegelBranche["slug"];
type Dienst = [string, string, string];

export type ToneelTekst = {
  introTitel: [string, string]; introTekst: string; introSpeel: string; introRegels: string;
  titel: string; tekst: string; kies: string; regels: string; open: string; klein: string; voorwaarden: string;
  scene: {
    pionnen: string; stand: (g: number, r: number) => string; rijAlt: string; links: string; rechts: string;
    diensten: Dienst[]; pak: string; perUur: string; geregeld: string; stil: string; loop: string; tijd: string;
    veeg: string; schoon: string; procent: (n: number) => string; vies: string; doe: string; raamAlt: string;
  };
};

export const TONEEL: Record<ToneelTaal, ToneelTekst> = {
  nl: {
    introTitel: ["2027 verandert uw vak.", "Uw website is er klaar voor."],
    introTekst: "Kies uw branche, speel met het voorbeeld en zie wat er verandert. Wij bouwen de website gratis; het eerste jaar hosting kost € 99 ex btw.",
    introSpeel: "Speel met een voorbeeld", introRegels: "Regels voor uw branche",
    titel: "Websites waar uw klant even mee speelt",
    tekst: "Kies een branche en probeer het zelf. Elke website heeft een eigen verrassing en eigen inlogschermen.",
    kies: "Kies een branche", regels: "Nieuwe regels in 2027", open: "Open de hele voorbeeldsite",
    klein: "De bedrijven in de voorbeelden zijn verzonnen. € 99 geldt voor de eerste 50 aanmeldingen, daarna € 20 ex btw per maand.", voorwaarden: "Voorwaarden",
    scene: {
      pionnen: "Stuur langs de pionnen", stand: (g, r) => `${g} ontweken, ${r} geraakt`, rijAlt: "Rijles over een dijkweg met een molen. Stuur met de pijltjestoetsen langs de pionnen.", links: "Naar links sturen", rechts: "Naar rechts sturen",
      diensten: [["Bakker", "De stad slaapt, het deeg niet", "Bakker legt stokbroden klaar voor de oven"], ["Oogstmedewerker", "Eerste licht in de kas", "Zonsopkomst door het dak van een kas"], ["Orderpicker", "Twee collega's, één route", "Twee collega's lopen door een magazijn"], ["Monteur", "Precisie na de lunch", "Monteur met veiligheidsbril werkt aan een onderdeel"], ["Heftruckchauffeur", "De avondploeg begint", "Man op een gele heftruck tussen dozen"], ["Lader", "Alles klaar voor morgen", "Medewerker met handschoenen bedient een pallettruck"]],
      pak: "Pak deze dienst", perUur: "per uur", geregeld: "Geregeld, u bent ingepland", stil: "Dag stilzetten", loop: "Dag laten lopen", tijd: "Tijd van de dag",
      veeg: "Veeg mij!", schoon: "Schoon!", procent: (n) => `${n}% schoon`, vies: "Maak weer vies", doe: "Doe het voor mij", raamAlt: "Uitzicht door een groot raam op een rij gebouwen aan het water",
    },
  },
  en: {
    introTitel: ["2027 changes your trade.", "Your website is ready."],
    introTekst: "Pick your industry, play with the example and see what changes in the Netherlands. We build the website for free; the first year of hosting costs € 99 excluding VAT.",
    introSpeel: "Play with an example", introRegels: "Rules for your industry",
    titel: "Websites your customers like to play with",
    tekst: "Pick an industry and try it yourself. Every website has its own surprise and its own login screens.",
    kies: "Pick an industry", regels: "New rules in 2027", open: "Open the full example site",
    klein: "The companies in the examples are fictional. € 99 applies to the first 50 sign-ups, then € 20 a month excluding VAT.", voorwaarden: "Terms (in Dutch)",
    scene: {
      pionnen: "Steer past the cones", stand: (g, r) => `${g} missed, ${r} hit`, rijAlt: "Driving lesson on a dike road with a windmill. Steer past the cones with the arrow keys.", links: "Steer left", rechts: "Steer right",
      diensten: [["Baker", "The city sleeps, the dough doesn’t", "Baker preparing baguettes for the oven"], ["Harvester", "First light in the greenhouse", "Sunrise through a greenhouse roof"], ["Order picker", "Two colleagues, one route", "Two colleagues walking through a warehouse"], ["Mechanic", "Precision after lunch", "Mechanic with safety glasses working on a part"], ["Forklift driver", "The evening shift begins", "Man on a yellow forklift among boxes"], ["Loader", "All set for tomorrow", "Worker with gloves using a pallet truck"]],
      pak: "Take this shift", perUur: "an hour", geregeld: "Done, you’re on the schedule", stil: "Pause the day", loop: "Play the day", tijd: "Time of day",
      veeg: "Wipe me!", schoon: "Clean!", procent: (n) => `${n}% clean`, vies: "Make it dirty again", doe: "Do it for me", raamAlt: "View through a large window of buildings along the water",
    },
  },
  de: {
    introTitel: ["2027 verändert Ihre Branche.", "Ihre Website ist bereit."],
    introTekst: "Wählen Sie Ihre Branche, probieren Sie das Beispiel aus und sehen Sie, was sich in den Niederlanden ändert. Wir bauen die Website kostenlos; das erste Jahr Hosting kostet 99 € ohne MwSt.",
    introSpeel: "Beispiel ausprobieren", introRegels: "Regeln für Ihre Branche",
    titel: "Websites, mit denen Ihre Kunden gern spielen",
    tekst: "Wählen Sie eine Branche und probieren Sie es selbst. Jede Website hat ihre eigene Überraschung und eigene Login-Bereiche.",
    kies: "Branche wählen", regels: "Neue Regeln 2027", open: "Ganze Beispielseite öffnen",
    klein: "Die Firmen in den Beispielen sind erfunden. 99 € gelten für die ersten 50 Anmeldungen, danach 20 € pro Monat ohne MwSt.", voorwaarden: "Bedingungen (Niederländisch)",
    scene: {
      pionnen: "Lenken Sie um die Kegel", stand: (g, r) => `${g} umfahren, ${r} getroffen`, rijAlt: "Fahrstunde auf einer Deichstraße mit Windmühle. Lenken Sie mit den Pfeiltasten um die Kegel.", links: "Nach links lenken", rechts: "Nach rechts lenken",
      diensten: [["Bäcker", "Die Stadt schläft, der Teig nicht", "Bäcker legt Baguettes für den Ofen bereit"], ["Erntehelfer", "Erstes Licht im Gewächshaus", "Sonnenaufgang durch das Dach eines Gewächshauses"], ["Kommissionierer", "Zwei Kollegen, eine Route", "Zwei Kollegen gehen durch ein Lager"], ["Mechaniker", "Präzision nach der Mittagspause", "Mechaniker mit Schutzbrille arbeitet an einem Teil"], ["Staplerfahrer", "Die Spätschicht beginnt", "Mann auf einem gelben Gabelstapler zwischen Kartons"], ["Verlader", "Alles bereit für morgen", "Mitarbeiter mit Handschuhen bedient einen Hubwagen"]],
      pak: "Schicht nehmen", perUur: "pro Stunde", geregeld: "Erledigt, Sie sind eingeplant", stil: "Tag anhalten", loop: "Tag abspielen", tijd: "Tageszeit",
      veeg: "Wisch mich!", schoon: "Sauber!", procent: (n) => `${n}% sauber`, vies: "Wieder schmutzig machen", doe: "Für mich putzen", raamAlt: "Blick durch ein großes Fenster auf Gebäude am Wasser",
    },
  },
  fr: {
    introTitel: ["2027 change votre métier.", "Votre site est prêt."],
    introTekst: "Choisissez votre secteur, jouez avec l’exemple et voyez ce qui change aux Pays-Bas. Nous créons le site gratuitement ; la première année d’hébergement coûte 99 € hors TVA.",
    introSpeel: "Essayer un exemple", introRegels: "Règles de votre secteur",
    titel: "Des sites avec lesquels vos clients jouent",
    tekst: "Choisissez un secteur et essayez vous-même. Chaque site a sa propre surprise et ses propres espaces de connexion.",
    kies: "Choisissez un secteur", regels: "Nouvelles règles en 2027", open: "Ouvrir le site d’exemple",
    klein: "Les entreprises des exemples sont fictives. 99 € pour les 50 premières inscriptions, puis 20 € par mois hors TVA.", voorwaarden: "Conditions (en néerlandais)",
    scene: {
      pionnen: "Évitez les cônes", stand: (g, r) => `${g} évités, ${r} touchés`, rijAlt: "Leçon de conduite sur une digue avec un moulin. Évitez les cônes avec les flèches du clavier.", links: "Tourner à gauche", rechts: "Tourner à droite",
      diensten: [["Boulanger", "La ville dort, pas la pâte", "Boulanger préparant des baguettes pour le four"], ["Ouvrier de récolte", "Première lumière dans la serre", "Lever du soleil à travers le toit d’une serre"], ["Préparateur de commandes", "Deux collègues, un parcours", "Deux collègues marchent dans un entrepôt"], ["Mécanicien", "De la précision après le déjeuner", "Mécanicien avec lunettes de protection au travail"], ["Cariste", "L’équipe du soir commence", "Homme sur un chariot élévateur jaune entre des cartons"], ["Manutentionnaire", "Tout est prêt pour demain", "Employé ganté utilisant un transpalette"]],
      pak: "Prendre ce service", perUur: "de l’heure", geregeld: "C’est fait, vous êtes au planning", stil: "Arrêter la journée", loop: "Lancer la journée", tijd: "Heure de la journée",
      veeg: "Essuie-moi !", schoon: "Propre !", procent: (n) => `${n} % propre`, vies: "Salir à nouveau", doe: "Faites-le pour moi", raamAlt: "Vue par une grande fenêtre sur des bâtiments au bord de l’eau",
    },
  },
  th: {
    introTitel: ["ปี 2027 เปลี่ยนธุรกิจของคุณ", "เว็บไซต์ของคุณพร้อมแล้ว"],
    introTekst: "เลือกประเภทธุรกิจ ลองเล่นตัวอย่าง แล้วดูว่ากฎในเนเธอร์แลนด์เปลี่ยนอย่างไร เราสร้างเว็บไซต์ให้ฟรี ค่าโฮสติ้งปีแรก 99 ยูโร ไม่รวมภาษี",
    introSpeel: "ลองเล่นตัวอย่าง", introRegels: "กฎสำหรับธุรกิจของคุณ",
    titel: "เว็บไซต์ที่ลูกค้าอยากลองเล่น",
    tekst: "เลือกประเภทธุรกิจแล้วลองด้วยตัวเอง ทุกเว็บไซต์มีลูกเล่นและหน้าเข้าสู่ระบบของตัวเอง",
    kies: "เลือกประเภทธุรกิจ", regels: "กฎใหม่ปี 2027", open: "เปิดเว็บไซต์ตัวอย่าง",
    klein: "บริษัทในตัวอย่างเป็นเรื่องสมมติ ราคา 99 ยูโรสำหรับ 50 รายแรก หลังจากนั้นเดือนละ 20 ยูโร ไม่รวมภาษี", voorwaarden: "เงื่อนไข (ภาษาดัตช์)",
    scene: {
      pionnen: "ขับหลบกรวย", stand: (g, r) => `หลบได้ ${g} ชน ${r}`, rijAlt: "เรียนขับรถบนถนนริมเขื่อนที่มีกังหันลม ใช้ปุ่มลูกศรเพื่อหลบกรวย", links: "เลี้ยวซ้าย", rechts: "เลี้ยวขวา",
      diensten: [["คนทำขนมปัง", "เมืองหลับ แต่แป้งไม่หลับ", "คนทำขนมปังเตรียมบาแก็ตเข้าเตา"], ["คนเก็บเกี่ยว", "แสงแรกในเรือนกระจก", "พระอาทิตย์ขึ้นผ่านหลังคาเรือนกระจก"], ["พนักงานหยิบสินค้า", "เพื่อนร่วมงานสองคน เส้นทางเดียว", "เพื่อนร่วมงานสองคนเดินในโกดัง"], ["ช่างเครื่อง", "งานละเอียดหลังมื้อเที่ยง", "ช่างสวมแว่นนิรภัยกำลังทำงานกับชิ้นส่วน"], ["คนขับรถยก", "กะเย็นเริ่มแล้ว", "ชายบนรถยกสีเหลืองท่ามกลางกล่อง"], ["พนักงานขนของ", "พร้อมสำหรับพรุ่งนี้", "พนักงานสวมถุงมือใช้รถลากพาเลท"]],
      pak: "รับกะนี้", perUur: "ต่อชั่วโมง", geregeld: "เรียบร้อย คุณอยู่ในตารางแล้ว", stil: "หยุดเวลา", loop: "ให้เวลาเดิน", tijd: "เวลาของวัน",
      veeg: "เช็ดฉันสิ!", schoon: "สะอาดแล้ว!", procent: (n) => `สะอาด ${n}%`, vies: "ทำให้เปื้อนอีกครั้ง", doe: "ทำให้ฉันหน่อย", raamAlt: "วิวอาคารริมน้ำผ่านหน้าต่างบานใหญ่",
    },
  },
};

/** Vaste teksten van de vertaalde regelpagina's. */
export type RegelTekst = {
  kop: string; hubTitel: string; hubMeta: string; hubH1: string; hubTekst: string; bekijk: string; bijgewerkt: string;
  wanneer: string; plan: string; checkTitel: string; checkTekst: string; klaar: string; geteld: (n: number, t: number) => string; bewaar: string;
  hulpTitel: string; hulpTekst: string; hulp: [string, string][]; voorbeeld: string;
  bodTitel: string; bodTekst: string; bodKnop: string; vraag: string; waTekst: string; bronnen: string; controle: string; alle: string; locale: string; zoiets: string;
};
export const REGEL_TEKST: Record<VertaaldeTaal, RegelTekst> = {
  en: {
    kop: "Rules 2027", hubTitel: "New rules for Dutch businesses in 2027, by industry", hubMeta: "What changes for your business in the Netherlands in 2027? Dates, rules and checklists for solar, temp agencies, cleaning, transport, childcare and driving schools.", hubH1: "Is your Dutch business ready for 2027?", hubTekst: "Pick your industry. See what changes in the Netherlands, when it starts and what you still need to arrange.", bekijk: "See dates and checklist", bijgewerkt: "Updated on 25 December 2026. Sources are at the bottom.",
    wanneer: "What changes, and when?", plan: "Not final yet.", checkTitel: "What do you need to arrange?", checkTekst: "Go through the list and tick what is done. What is left is your to-do list.", klaar: "You are ready for 2027", geteld: (n, t) => `${n} of ${t} arranged`, bewaar: "Your ticks stay on this screen. We store nothing.",
    hulpTitel: "How we help", hulpTekst: "We don’t give legal advice. We make sure your website and online tools are ready for the new situation.", hulp: [["Your rules explained", "A clear page for your customers, with links to the official source. If a rule changes, we update the text."], ["Requests that come in complete", "Visitors calculate, book or apply online. You see at once what they want."], ["A screen for everyone", "Owner, staff and customer each log in to their own part."], ["In your customers’ language", "Dutch, English, German, French, Thai or another language you need."]], voorbeeld: "Open the example site",
    bodTitel: "Free website, first year of hosting € 99", bodTekst: "We build your website, up to 80 hours of work. After the first year hosting costs € 20 a month. Amounts exclude VAT, minimum 12 months. If hosting stops, the website stops. For the first 50 sign-ups.", bodKnop: "Order for € 99 (in Dutch)", vraag: "Ask us on WhatsApp", waTekst: "Hello Allesis, I read about the new rules for 2027 and would like to know more about a website.", bronnen: "Sources (in Dutch)", controle: "This is a translated summary. Rules can change: check the source or ask your adviser before you decide.", alle: "All industries", locale: "en_GB", zoiets: "We can build something like this for you.",
  },
  de: {
    kop: "Regeln 2027", hubTitel: "Neue Regeln für Unternehmen in den Niederlanden 2027", hubMeta: "Was ändert sich 2027 für Ihr Unternehmen in den Niederlanden? Termine, Regeln und Checklisten für Solar, Zeitarbeit, Reinigung, Transport, Kinderbetreuung und Fahrschulen.", hubH1: "Ist Ihr Betrieb in den Niederlanden bereit für 2027?", hubTekst: "Wählen Sie Ihre Branche. Sie sehen, was sich ändert, ab wann es gilt und was Sie noch regeln müssen.", bekijk: "Termine und Checkliste ansehen", bijgewerkt: "Aktualisiert am 25. Dezember 2026. Die Quellen stehen unten.",
    wanneer: "Was ändert sich und wann?", plan: "Das steht noch nicht fest.", checkTitel: "Was müssen Sie regeln?", checkTekst: "Gehen Sie die Liste durch und haken Sie ab, was fertig ist. Der Rest ist Ihre Aufgabenliste.", klaar: "Sie sind bereit für 2027", geteld: (n, t) => `${n} von ${t} erledigt`, bewaar: "Ihre Haken bleiben auf diesem Bildschirm. Wir speichern nichts.",
    hulpTitel: "So helfen wir Ihnen", hulpTekst: "Wir geben keine Rechtsberatung. Wir sorgen dafür, dass Ihre Website und Ihre Online-Abläufe zur neuen Lage passen.", hulp: [["Ihre Regeln erklärt", "Eine klare Seite für Ihre Kunden mit Links zur offiziellen Quelle. Ändert sich etwas, passen wir den Text an."], ["Vollständige Anfragen", "Besucher rechnen, buchen oder bewerben sich online. Sie sehen sofort, worum es geht."], ["Ein Bereich für jeden", "Inhaber, Mitarbeiter und Kunde melden sich jeweils in ihrem eigenen Bereich an."], ["In der Sprache Ihrer Kunden", "Niederländisch, Englisch, Deutsch, Französisch, Thai oder eine andere Sprache."]], voorbeeld: "Beispielseite öffnen",
    bodTitel: "Kostenlose Website, erstes Jahr Hosting 99 €", bodTekst: "Wir bauen Ihre Website, bis zu 80 Arbeitsstunden. Nach dem ersten Jahr kostet das Hosting 20 € pro Monat. Preise ohne MwSt., mindestens 12 Monate. Endet das Hosting, endet die Website. Für die ersten 50 Anmeldungen.", bodKnop: "Für 99 € bestellen (Niederländisch)", vraag: "Per WhatsApp fragen", waTekst: "Hallo Allesis, ich habe über die neuen Regeln für 2027 gelesen und möchte mehr über eine Website wissen.", bronnen: "Quellen (Niederländisch)", controle: "Dies ist eine übersetzte Zusammenfassung. Regeln können sich ändern: Prüfen Sie die Quelle oder fragen Sie Ihren Berater, bevor Sie entscheiden.", alle: "Alle Branchen", locale: "de_DE", zoiets: "So etwas bauen wir auch für Sie.",
  },
  fr: {
    kop: "Règles 2027", hubTitel: "Nouvelles règles pour les entreprises aux Pays-Bas en 2027", hubMeta: "Qu’est-ce qui change en 2027 pour votre entreprise aux Pays-Bas ? Dates, règles et listes pour le solaire, l’intérim, le nettoyage, le transport, les crèches et les auto-écoles.", hubH1: "Votre entreprise aux Pays-Bas est-elle prête pour 2027 ?", hubTekst: "Choisissez votre secteur. Vous voyez ce qui change, à partir de quand et ce qu’il vous reste à faire.", bekijk: "Voir les dates et la liste", bijgewerkt: "Mis à jour le 25 décembre 2026. Les sources sont en bas de page.",
    wanneer: "Qu’est-ce qui change, et quand ?", plan: "Ce n’est pas encore définitif.", checkTitel: "Que devez-vous prévoir ?", checkTekst: "Parcourez la liste et cochez ce qui est fait. Le reste est votre liste de tâches.", klaar: "Vous êtes prêt pour 2027", geteld: (n, t) => `${n} sur ${t} réglés`, bewaar: "Vos coches restent sur cet écran. Nous n’enregistrons rien.",
    hulpTitel: "Comment nous vous aidons", hulpTekst: "Nous ne donnons pas de conseil juridique. Nous veillons à ce que votre site et vos outils en ligne soient prêts pour la nouvelle situation.", hulp: [["Vos règles expliquées", "Une page claire pour vos clients, avec des liens vers la source officielle. Si une règle change, nous adaptons le texte."], ["Des demandes complètes", "Les visiteurs calculent, réservent ou postulent en ligne. Vous voyez tout de suite ce qu’ils veulent."], ["Un écran pour chacun", "Gérant, équipe et client se connectent chacun à leur espace."], ["Dans la langue de vos clients", "Néerlandais, anglais, allemand, français, thaï ou une autre langue."]], voorbeeld: "Ouvrir le site d’exemple",
    bodTitel: "Site gratuit, première année d’hébergement à 99 €", bodTekst: "Nous créons votre site, jusqu’à 80 heures de travail. Après la première année, l’hébergement coûte 20 € par mois. Prix hors TVA, 12 mois minimum. Si l’hébergement s’arrête, le site s’arrête. Pour les 50 premières inscriptions.", bodKnop: "Commander à 99 € (en néerlandais)", vraag: "Poser une question sur WhatsApp", waTekst: "Bonjour Allesis, j’ai lu les nouvelles règles pour 2027 et je voudrais en savoir plus sur un site web.", bronnen: "Sources (en néerlandais)", controle: "Ceci est un résumé traduit. Les règles peuvent changer : vérifiez la source ou demandez conseil avant de décider.", alle: "Tous les secteurs", locale: "fr_FR", zoiets: "Nous pouvons créer quelque chose de semblable pour vous.",
  },
  th: {
    kop: "กฎปี 2027", hubTitel: "กฎใหม่สำหรับธุรกิจในเนเธอร์แลนด์ปี 2027", hubMeta: "ปี 2027 มีอะไรเปลี่ยนสำหรับธุรกิจในเนเธอร์แลนด์ วันที่ กฎ และเช็กลิสต์สำหรับโซลาร์ จัดหางาน ทำความสะอาด ขนส่ง ดูแลเด็ก และโรงเรียนสอนขับรถ", hubH1: "ธุรกิจของคุณในเนเธอร์แลนด์พร้อมสำหรับปี 2027 หรือยัง", hubTekst: "เลือกประเภทธุรกิจ ดูว่าอะไรเปลี่ยน เริ่มเมื่อไร และยังต้องเตรียมอะไร", bekijk: "ดูวันที่และเช็กลิสต์", bijgewerkt: "อัปเดตเมื่อ 25 ธันวาคม 2026 แหล่งที่มาอยู่ด้านล่าง",
    wanneer: "อะไรเปลี่ยน และเมื่อไร", plan: "ยังไม่เป็นที่แน่นอน", checkTitel: "คุณต้องเตรียมอะไรบ้าง", checkTekst: "ไล่ดูรายการแล้วติ๊กสิ่งที่ทำเสร็จ ที่เหลือคือสิ่งที่ต้องทำ", klaar: "คุณพร้อมสำหรับปี 2027 แล้ว", geteld: (n, t) => `เรียบร้อย ${n} จาก ${t}`, bewaar: "เครื่องหมายของคุณอยู่แค่ในหน้าจอนี้ เราไม่เก็บข้อมูล",
    hulpTitel: "เราช่วยคุณอย่างไร", hulpTekst: "เราไม่ได้ให้คำปรึกษาทางกฎหมาย แต่เราทำให้เว็บไซต์และระบบออนไลน์ของคุณพร้อมสำหรับสถานการณ์ใหม่", hulp: [["อธิบายกฎให้เข้าใจง่าย", "หน้าเว็บที่ชัดเจนสำหรับลูกค้า พร้อมลิงก์ไปยังแหล่งข้อมูลทางการ เมื่อกฎเปลี่ยน เราแก้ข้อความให้"], ["คำขอที่ข้อมูลครบ", "ผู้เข้าชมคำนวณ จอง หรือสมัครทางออนไลน์ คุณเห็นทันทีว่าเขาต้องการอะไร"], ["หน้าจอของแต่ละคน", "เจ้าของ พนักงาน และลูกค้าเข้าสู่ระบบในส่วนของตัวเอง"], ["ในภาษาของลูกค้า", "ดัตช์ อังกฤษ เยอรมัน ฝรั่งเศส ไทย หรือภาษาอื่นที่คุณต้องการ"]], voorbeeld: "เปิดเว็บไซต์ตัวอย่าง",
    bodTitel: "เว็บไซต์ฟรี ค่าโฮสติ้งปีแรก 99 ยูโร", bodTekst: "เราสร้างเว็บไซต์ให้ สูงสุด 80 ชั่วโมงทำงาน หลังปีแรกค่าโฮสติ้งเดือนละ 20 ยูโร ราคาไม่รวมภาษี ขั้นต่ำ 12 เดือน หากยกเลิกโฮสติ้ง เว็บไซต์จะหยุดด้วย สำหรับ 50 รายแรก", bodKnop: "สั่งซื้อ 99 ยูโร (ภาษาดัตช์)", vraag: "สอบถามทาง WhatsApp", waTekst: "สวัสดี Allesis ฉันอ่านเรื่องกฎใหม่ปี 2027 และอยากทราบเรื่องเว็บไซต์เพิ่มเติม", bronnen: "แหล่งที่มา (ภาษาดัตช์)", controle: "นี่คือบทสรุปที่แปลแล้ว กฎอาจเปลี่ยนได้ โปรดตรวจสอบแหล่งที่มาหรือปรึกษาผู้เชี่ยวชาญก่อนตัดสินใจ", alle: "ทุกประเภทธุรกิจ", locale: "th_TH", zoiets: "เราสร้างแบบนี้ให้คุณได้เช่นกัน",
  },
};

/** Naam, opdracht en belofte per branche op het toneel. */
export const TONEEL_BRANCHE: Record<ToneelTaal, Record<Slug, { naam: string; opdracht: string; belofte: string }>> = {
  nl: {
    zonnepanelen: { naam: "Zonnepanelen", opdracht: "Schuif de zon door de dag", belofte: "Uw klant ziet zelf wat een batterij doet." },
    uitzendbureau: { naam: "Uitzendbureau", opdracht: "Schuif de zon door de dag", belofte: "Bij elk uur hoort werk. Uw kandidaten zien het meteen." },
    schoonmaak: { naam: "Schoonmaakbedrijf", opdracht: "Veeg het raam schoon", belofte: "Uw klant ziet het verschil. Letterlijk." },
    transport: { naam: "Transport", opdracht: "Teken een route op de kaart", belofte: "Uw klant tekent de rit. De kilometers tellen vanzelf mee." },
    kinderopvang: { naam: "Kinderopvang", opdracht: "Teken een figuur en laat het lopen", belofte: "Ouders en kinderen blijven kijken. En plannen daarna een rondleiding." },
    rijschool: { naam: "Rijschool", opdracht: "Stuur langs de pionnen", belofte: "Een proefles op uw eigen website, nog voor iemand belt." },
  },
  en: {
    zonnepanelen: { naam: "Solar panels", opdracht: "Slide the sun through the day", belofte: "Your customer sees what a battery does." },
    uitzendbureau: { naam: "Temp agency", opdracht: "Slide the sun through the day", belofte: "Every hour has its work. Your candidates see it at once." },
    schoonmaak: { naam: "Cleaning company", opdracht: "Wipe the window clean", belofte: "Your customer sees the difference. Literally." },
    transport: { naam: "Transport", opdracht: "Draw a route on the map", belofte: "Your customer draws the trip. The kilometres add up by themselves." },
    kinderopvang: { naam: "Childcare", opdracht: "Draw a creature and watch it walk", belofte: "Parents and children keep watching. Then they book a tour." },
    rijschool: { naam: "Driving school", opdracht: "Steer past the cones", belofte: "A trial lesson on your own website, before anyone calls." },
  },
  de: {
    zonnepanelen: { naam: "Solaranlagen", opdracht: "Schieben Sie die Sonne durch den Tag", belofte: "Ihr Kunde sieht selbst, was ein Speicher bringt." },
    uitzendbureau: { naam: "Zeitarbeit", opdracht: "Schieben Sie die Sonne durch den Tag", belofte: "Zu jeder Stunde gehört Arbeit. Ihre Bewerber sehen sie sofort." },
    schoonmaak: { naam: "Reinigungsfirma", opdracht: "Wischen Sie das Fenster sauber", belofte: "Ihr Kunde sieht den Unterschied. Wörtlich." },
    transport: { naam: "Transport", opdracht: "Zeichnen Sie eine Route", belofte: "Ihr Kunde zeichnet die Fahrt. Die Kilometer zählen von selbst mit." },
    kinderopvang: { naam: "Kinderbetreuung", opdracht: "Malen Sie eine Figur, die losläuft", belofte: "Eltern und Kinder schauen weiter zu. Und buchen dann eine Führung." },
    rijschool: { naam: "Fahrschule", opdracht: "Lenken Sie um die Kegel", belofte: "Eine Probestunde auf Ihrer Website, noch bevor jemand anruft." },
  },
  fr: {
    zonnepanelen: { naam: "Panneaux solaires", opdracht: "Faites glisser le soleil", belofte: "Votre client voit ce que fait une batterie." },
    uitzendbureau: { naam: "Agence d’intérim", opdracht: "Faites glisser le soleil", belofte: "À chaque heure son travail. Vos candidats le voient aussitôt." },
    schoonmaak: { naam: "Nettoyage", opdracht: "Nettoyez la vitre", belofte: "Votre client voit la différence. Vraiment." },
    transport: { naam: "Transport", opdracht: "Tracez un trajet sur la carte", belofte: "Votre client trace le trajet. Les kilomètres se comptent tout seuls." },
    kinderopvang: { naam: "Garde d’enfants", opdracht: "Dessinez un personnage qui marche", belofte: "Parents et enfants restent regarder. Puis ils réservent une visite." },
    rijschool: { naam: "Auto-école", opdracht: "Évitez les cônes", belofte: "Une leçon d’essai sur votre site, avant même le premier appel." },
  },
  th: {
    zonnepanelen: { naam: "แผงโซลาร์", opdracht: "เลื่อนดวงอาทิตย์ไปตามเวลา", belofte: "ลูกค้าเห็นเองว่าแบตเตอรี่ช่วยอะไร" },
    uitzendbureau: { naam: "จัดหางาน", opdracht: "เลื่อนดวงอาทิตย์ไปตามเวลา", belofte: "ทุกชั่วโมงมีงานรออยู่ ผู้สมัครเห็นได้ทันที" },
    schoonmaak: { naam: "บริษัททำความสะอาด", opdracht: "เช็ดหน้าต่างให้สะอาด", belofte: "ลูกค้าเห็นความแตกต่างกับตา" },
    transport: { naam: "ขนส่ง", opdracht: "วาดเส้นทางบนแผนที่", belofte: "ลูกค้าวาดเส้นทาง กิโลเมตรนับให้เอง" },
    kinderopvang: { naam: "ดูแลเด็ก", opdracht: "วาดตัวละครแล้วดูมันเดิน", belofte: "พ่อแม่และลูกดูเพลิน แล้วค่อยนัดเยี่ยมชม" },
    rijschool: { naam: "โรงเรียนสอนขับรถ", opdracht: "ขับหลบกรวย", belofte: "ลองเรียนบนเว็บไซต์ของคุณ ก่อนที่ใครจะโทรมา" },
  },
};
