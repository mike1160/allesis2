/** Tekst onder de kerstfilm, per taal. Bedragen moeten gelijk blijven aan EXPRESS_PAKKET en MAIL_PRIJS_JAAR in lib/hosting-pakketten.ts. */
export type ExpressTaal = "nl" | "en" | "de" | "fr" | "th" | "ru";

export const EXPRESS_TEKST: Record<ExpressTaal, {
  kop: string; prijs: string; regel: string; voorwaarden: string; bestel: string; mail: string; opnieuw: string; speel: string; pauzeer: string;
}> = {
  nl: {
    kop: "Gratis website. Eerste jaar hosting", prijs: "€ 99 ex btw.",
    regel: "Voor de eerste 50 aanmeldingen. Daarna € 20 ex btw per maand.", voorwaarden: "Bekijk de voorwaarden",
    bestel: "Bestel voor € 99", mail: "Met zakelijke mail, + €15 per jaar ex btw",
    opnieuw: "Speel de film opnieuw af", speel: "Animatie afspelen", pauzeer: "Animatie pauzeren",
  },
  en: {
    kop: "Free website. First year of hosting", prijs: "€99 excl. VAT.",
    regel: "For the first 50 sign-ups. After that €20 per month excl. VAT.", voorwaarden: "Read the terms (in Dutch)",
    bestel: "Order for €99", mail: "With business email, + €15 per year excl. VAT",
    opnieuw: "Play the film again", speel: "Play animation", pauzeer: "Pause animation",
  },
  de: {
    kop: "Kostenlose Website. Erstes Jahr Hosting", prijs: "99 € zzgl. MwSt.",
    regel: "Für die ersten 50 Anmeldungen. Danach 20 € pro Monat zzgl. MwSt.", voorwaarden: "Bedingungen ansehen (auf Niederländisch)",
    bestel: "Für 99 € bestellen", mail: "Mit geschäftlicher E-Mail, + 15 € pro Jahr zzgl. MwSt.",
    opnieuw: "Film noch einmal abspielen", speel: "Animation abspielen", pauzeer: "Animation anhalten",
  },
  fr: {
    kop: "Site web gratuit. Première année d'hébergement", prijs: "99 € hors TVA.",
    regel: "Pour les 50 premières inscriptions. Ensuite 20 € par mois hors TVA.", voorwaarden: "Voir les conditions (en néerlandais)",
    bestel: "Commander pour 99 €", mail: "Avec e-mail professionnel, + 15 € par an hors TVA",
    opnieuw: "Revoir le film", speel: "Lire l'animation", pauzeer: "Mettre l'animation en pause",
  },
  th: {
    kop: "ทำเว็บไซต์ฟรี ค่าโฮสติ้งปีแรก", prijs: "€99 ไม่รวม VAT",
    regel: "สำหรับ 50 รายแรกที่สมัคร หลังจากนั้นเดือนละ €20 ไม่รวม VAT", voorwaarden: "ดูเงื่อนไข (ภาษาดัตช์)",
    bestel: "สั่งซื้อในราคา €99", mail: "พร้อมอีเมลธุรกิจ เพิ่มปีละ €15 ไม่รวม VAT",
    opnieuw: "เล่นวิดีโออีกครั้ง", speel: "เล่นภาพเคลื่อนไหว", pauzeer: "หยุดภาพเคลื่อนไหวชั่วคราว",
  },
  ru: {
    kop: "Бесплатный сайт. Первый год хостинга", prijs: "99 € без НДС.",
    regel: "Для первых 50 заявок. Затем 20 € в месяц без НДС.", voorwaarden: "Условия (на нидерландском)",
    bestel: "Заказать за 99 €", mail: "С корпоративной почтой, + 15 € в год без НДС",
    opnieuw: "Посмотреть фильм ещё раз", speel: "Включить анимацию", pauzeer: "Остановить анимацию",
  },
};
