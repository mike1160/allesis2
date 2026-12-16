import { Resend } from "resend";
import { SITE_URL } from "@/lib/seo-config";
import type { WebsiteWensen } from "@/lib/website-aanvraag";

/**
 * Moet een adres op een in Resend geverifieerd domein zijn.
 * Standaard: Allesis <info@allesis.nl> (geen noreply — spamfilters / Resend-advies).
 * Overschrijf met RESEND_FROM, bijv. Allesis <info@allesis.nl>
 */
function getFromAddress(): string {
  const raw = process.env.RESEND_FROM?.trim();
  if (raw) return raw;
  return "Allesis <info@allesis.nl>";
}

type ResendErrorShape = { message: string; name?: string; statusCode?: number | null };

function logResendFailure(context: string, error: unknown): void {
  if (error && typeof error === "object" && "message" in error) {
    const e = error as ResendErrorShape;
    console.error(`[allesis-email] ${context}`, {
      message: e.message,
      code: e.name,
      statusCode: e.statusCode,
    });
    return;
  }
  console.error(`[allesis-email] ${context}`, error);
}

const BRAND = {
  primary: "#0B4FD0",
  markBlue: "#1e40af",
  text: "#0f172a",
  muted: "#64748b",
  subtle: "#94a3b8",
  surface: "#f8f9fc",
  border: "#e2e6f0",
  white: "#ffffff",
} as const;

export type MailLang = "nl" | "en" | "th" | "ru" | "de";

function resolveMailLang(raw?: string | null): MailLang {
  const l = (raw || "").trim().toLowerCase();
  if (l === "th" || l === "en" || l === "nl" || l === "ru" || l === "de") return l;
  return "nl";
}

/** Grote witte A op blauwe achtergrond — werkt in mailclients zonder externe afbeelding */
function emailBrandMarkHtml(): string {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 auto;">
      <tr>
        <td width="72" height="72" align="center" valign="middle" style="width:72px;height:72px;background:${BRAND.markBlue};border:3px solid ${BRAND.white};border-radius:18px;font-family:Arial,Helvetica,sans-serif;font-size:40px;font-weight:800;color:${BRAND.white};letter-spacing:-0.02em;line-height:72px;">
          A
        </td>
      </tr>
    </table>`;
}

/** Header-foto voor klantmails (Unsplash, donkere laptop met gloeiend scherm). */
const EMAIL_HEADER_IMG =
  "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1200&h=440&fit=crop&crop=center&q=75&fm=jpg";

/**
 * Header met foto-achtergrond. Mailclients zonder achtergrondafbeeldingen (bijv. Outlook desktop)
 * tonen de donkere bgcolor, waarop het witte logo leesbaar blijft.
 */
function emailPhotoHeaderHtml(): string {
  return `
          <tr>
            <td align="center" valign="middle" background="${EMAIL_HEADER_IMG}" bgcolor="#0b1020" style="background-color:#0b1020;background-image:url('${EMAIL_HEADER_IMG}');background-size:cover;background-position:center;background-repeat:no-repeat;padding:56px 32px 40px;text-align:center;color:${BRAND.white};">
              ${emailBrandMarkHtml()}
              <div style="margin-top:16px;">
                <a href="${SITE_URL}" style="display:inline-block;background-color:rgba(0,0,0,0.45);border-radius:999px;padding:6px 14px;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;font-size:11px;font-weight:700;color:${BRAND.white};letter-spacing:0.14em;text-transform:uppercase;text-decoration:none;">allesis.nl</a>
              </div>
            </td>
          </tr>`;
}

function escapeHtml(text: string): string {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function tableHtml(rows: { label: string; value: string }[]): string {
  const body = rows
    .filter((r) => r.value !== undefined && r.value !== null && String(r.value).trim() !== "")
    .map(
      (r) =>
        `<tr><td style="padding: 8px 0; color: #64748b; font-size: 13px; width: 140px; vertical-align: top;">${escapeHtml(r.label)}</td><td style="padding: 8px 0; color: #0f172a;">${escapeHtml(String(r.value))}</td></tr>`,
    )
    .join("");
  return `<table style="width: 100%; border-collapse: collapse;">${body}</table>`;
}

const PLAIN_LABEL_COL = 22;

/** Eén veldregel: "Label:" links uitgelijnd, waarde erachter (eigen regel per veld). */
function plainRow(label: string, value: string): string {
  const base = label.replace(/:\s*$/, "").trim();
  const left = `${base}:`;
  return `${left.padEnd(PLAIN_LABEL_COL)}${String(value)}`;
}

function plainDivider(): string {
  return "----------------------------------------";
}

function wrapEmail(inner: string, title: string, opts: { klant?: boolean } = {}): string {
  const kop = opts.klant
    ? `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-radius:8px 8px 0 0;overflow:hidden;">${emailPhotoHeaderHtml()}</table>
      <div style="background: #ffffff; padding: 26px 32px 20px; border-left: 1px solid #e2e6f0; border-right: 1px solid #e2e6f0;">
        <h1 style="color: #0f172a; margin: 0; font-size: 22px;">${escapeHtml(title)}</h1>
      </div>`
    : `<div style="background: #0B4FD0; padding: 24px; border-radius: 8px 8px 0 0; color: #ffffff;">
        <h1 style="color: #ffffff; margin: 0; font-size: 20px;">${escapeHtml(title)}</h1>
      </div>`;
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      ${kop}
      <div style="background: #f8f9fc; padding: 32px; border-radius: 0 0 8px 8px; border: 1px solid #e2e6f0;">
        ${inner}
        <hr style="border: none; border-top: 1px solid #e2e6f0; margin: 20px 0;" />
        <p style="color: #94a3b8; font-size: 12px; margin: 0;">Beantwoord via Reply in uw e-mailclient waar van toepassing.</p>
      </div>
    </div>
  `;
}

type ContactCustomerPayload = {
  naam: string;
  email: string;
  onderwerp?: string;
  bericht: string;
  nieuwsbrief?: boolean;
  lang?: string;
};

const CONTACT_CONFIRM = {
  subject: {
    nl: "Bevestiging: we hebben uw bericht ontvangen — Allesis",
    en: "Confirmation: we received your message — Allesis",
    th: "ยืนยัน: เราได้รับข้อความของคุณแล้ว — Allesis",
    ru: "Подтверждение: мы получили ваше сообщение — Allesis",
    de: "Bestätigung: wir haben Ihre Nachricht erhalten — Allesis",
  },
  greeting: {
    nl: (n: string) => `Beste ${n},`,
    en: (n: string) => `Dear ${n},`,
    th: (n: string) => `สวัสดีคุณ ${n},`,
    ru: (n: string) => `Здравствуйте, ${n}!`,
    de: (n: string) => `Hallo ${n},`,
  },
  title: {
    nl: "Bedankt voor uw bericht",
    en: "Thank you for your message",
    th: "ขอบคุณสำหรับข้อความของคุณ",
    ru: "Спасибо за ваше сообщение",
    de: "Danke für Ihre Nachricht",
  },
  intro: {
    nl: "We hebben uw aanvraag veilig ontvangen. Ons team bekijkt uw bericht en reageert zo snel mogelijk per e-mail of WhatsApp — meestal binnen één werkdag.",
    en: "We have safely received your request. Our team will review your message and get back to you as soon as possible — usually within one business day.",
    th: "เราได้รับข้อความของคุณเรียบร้อยแล้ว ทีมงานจะตรวจสอบและติดต่อกลับโดยเร็ว — โดยปกติภายใน 1 วันทำการ",
    ru: "Мы получили ваше сообщение. Наша команда ответит вам как можно скорее — обычно в течение одного рабочего дня.",
    de: "Wir haben Ihre Anfrage sicher erhalten. Unser Team prüft Ihre Nachricht und meldet sich so schnell wie möglich — meist innerhalb eines Werktages.",
  },
  summary: {
    nl: "Samenvatting van uw bericht",
    en: "Summary of your message",
    th: "สรุปข้อความของคุณ",
    ru: "Краткое содержание",
    de: "Zusammenfassung Ihrer Nachricht",
  },
  your_message: {
    nl: "Uw bericht",
    en: "Your message",
    th: "ข้อความของคุณ",
    ru: "Ваше сообщение",
    de: "Ihre Nachricht",
  },
  questions: {
    nl: "Heeft u nog vragen? Beantwoord gerust op deze e-mail of neem direct contact op via onderstaande gegevens.",
    en: "Any questions? Just reply to this email or contact us using the details below.",
    th: "มีคำถามเพิ่มเติม? ตอบกลับอีเมลนี้ได้เลย หรือติดต่อเราตามข้อมูลด้านล่าง",
    ru: "Есть вопросы? Просто ответьте на это письмо или свяжитесь с нами по контактам ниже.",
    de: "Noch Fragen? Antworten Sie einfach auf diese E-Mail oder kontaktieren Sie uns über die Angaben unten.",
  },
  footer: {
    nl: "U ontvangt deze e-mail omdat u het contactformulier op onze website heeft ingevuld. Dit is een automatische bevestiging; antwoorden op deze e-mail komen bij ons terecht indien uw mailclient dat ondersteunt.",
    en: "You received this email because you submitted the contact form on our website. This is an automatic confirmation; replies to this email reach us if your mail client supports it.",
    th: "คุณได้รับอีเมลนี้เนื่องจากกรอกแบบฟอร์มติดต่อบนเว็บไซต์ของเรา นี่คือการยืนยันอัตโนมัติ — การตอบกลับอีเมลนี้จะส่งถึงเราหากเมลของคุณรองรับ",
    ru: "Вы получили это письмо, потому что заполнили контактную форму на нашем сайте. Это автоматическое подтверждение; ответы на это письмо приходят к нам, если ваш почтовый клиент это поддерживает.",
    de: "Sie erhalten diese E-Mail, weil Sie das Kontaktformular auf unserer Website ausgefüllt haben. Dies ist eine automatische Bestätigung; Antworten auf diese E-Mail erreichen uns, sofern Ihr Mailclient das unterstützt.",
  },
  labels: {
    nl: { name: "Naam", email: "E-mail", subject: "Onderwerp", newsletter: "Nieuwsbrief", yes: "Ja, ik wil op de hoogte blijven", no: "Nee", general: "Algemeen contact", location: "Haarlem, Nederland" },
    en: { name: "Name", email: "Email", subject: "Subject", newsletter: "Newsletter", yes: "Yes, keep me updated", no: "No", general: "General enquiry", location: "Haarlem, Netherlands" },
    th: { name: "ชื่อ", email: "อีเมล", subject: "หัวข้อ", newsletter: "จดหมายข่าว", yes: "ใช่ ต้องการรับข่าวสาร", no: "ไม่", general: "ติดต่อทั่วไป", location: "ฮาร์เลม เนเธอร์แลนด์" },
    ru: { name: "Имя", email: "Эл. почта", subject: "Тема", newsletter: "Рассылка", yes: "Да, хочу получать новости", no: "Нет", general: "Общий запрос", location: "Харлем, Нидерланды" },
    de: { name: "Name", email: "E-Mail", subject: "Betreff", newsletter: "Newsletter", yes: "Ja, ich möchte Updates", no: "Nein", general: "Allgemeine Anfrage", location: "Haarlem, Niederlande" },
  },
} as const;

function contactCustomerConfirmationText(payload: ContactCustomerPayload): string {
  const lang = resolveMailLang(payload.lang);
  const L = CONTACT_CONFIRM.labels[lang];
  const onderwerpDisplay = payload.onderwerp?.trim() || L.general;
  const nl = payload.nieuwsbrief ? L.yes : L.no;
  return [
    CONTACT_CONFIRM.greeting[lang](payload.naam),
    "",
    CONTACT_CONFIRM.intro[lang],
    "",
    CONTACT_CONFIRM.summary[lang],
    "",
    plainRow(L.name, payload.naam),
    plainRow(L.email, payload.email),
    plainRow(L.subject, onderwerpDisplay),
    plainRow(L.newsletter, nl),
    "",
    `${CONTACT_CONFIRM.your_message[lang]}:`,
    "",
    payload.bericht,
    "",
    plainDivider(),
    "",
    `— Allesis · info@allesis.nl · ${L.location}`,
  ].join("\n");
}

function contactCustomerConfirmationHtml(payload: ContactCustomerPayload): string {
  const lang = resolveMailLang(payload.lang);
  const L = CONTACT_CONFIRM.labels[lang];
  const onderwerpDisplay = payload.onderwerp?.trim() || L.general;
  const summaryRows = tableHtml([
    { label: L.name, value: payload.naam },
    { label: L.email, value: payload.email },
    { label: L.subject, value: onderwerpDisplay },
    { label: L.newsletter, value: payload.nieuwsbrief ? L.yes : L.no },
  ]);

  return `
<!DOCTYPE html>
<html lang="${lang}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:${BRAND.surface};">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:linear-gradient(180deg, #eef2ff 0%, ${BRAND.surface} 280px);padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;background:${BRAND.white};border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(30,64,175,0.10);border:1px solid ${BRAND.border};">
          ${emailPhotoHeaderHtml()}
          <tr>
            <td style="padding:36px 32px 28px;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
              <p style="margin:0 0 8px;font-size:15px;color:${BRAND.muted};">${escapeHtml(CONTACT_CONFIRM.greeting[lang](payload.naam))}</p>
              <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:${BRAND.text};line-height:1.35;letter-spacing:-0.02em;">${escapeHtml(CONTACT_CONFIRM.title[lang])}</h1>
              <p style="margin:0 0 24px;font-size:15px;color:${BRAND.muted};line-height:1.7;">
                ${escapeHtml(CONTACT_CONFIRM.intro[lang])}
              </p>
              <div style="background:${BRAND.surface};border:1px solid ${BRAND.border};border-radius:10px;padding:20px 22px;margin-bottom:24px;">
                <p style="margin:0 0 12px;font-size:12px;font-weight:700;color:${BRAND.markBlue};text-transform:uppercase;letter-spacing:0.06em;">${escapeHtml(CONTACT_CONFIRM.summary[lang])}</p>
                ${summaryRows}
                <hr style="border:none;border-top:1px solid ${BRAND.border};margin:20px 0;" />
                <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:${BRAND.subtle};text-transform:uppercase;letter-spacing:0.05em;">${escapeHtml(CONTACT_CONFIRM.your_message[lang])}</p>
                <p style="margin:0;font-size:14px;color:${BRAND.text};line-height:1.65;white-space:pre-wrap;">${escapeHtml(payload.bericht)}</p>
              </div>
              <p style="margin:0;font-size:14px;color:${BRAND.muted};line-height:1.65;">
                ${escapeHtml(CONTACT_CONFIRM.questions[lang])}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px 32px;background:${BRAND.surface};border-top:1px solid ${BRAND.border};font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
              <p style="margin:0 0 12px;font-size:13px;font-weight:700;color:${BRAND.text};">Allesis</p>
              <p style="margin:0 0 6px;font-size:14px;color:${BRAND.muted};line-height:1.6;">
                <a href="mailto:info@allesis.nl" style="color:${BRAND.markBlue};text-decoration:none;font-weight:600;">info@allesis.nl</a>
                &nbsp;·&nbsp; ${escapeHtml(L.location)}
              </p>
              <p style="margin:12px 0 0;font-size:14px;">
                <a href="${SITE_URL}" style="color:${BRAND.markBlue};text-decoration:none;font-weight:600;">allesis.nl</a>
              </p>
              <p style="margin:20px 0 0;font-size:11px;color:${BRAND.subtle};line-height:1.5;">
                ${escapeHtml(CONTACT_CONFIRM.footer[lang])}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function businessContactNotificationText(payload: {
  naam: string;
  email: string;
  onderwerp?: string;
  bericht: string;
  nieuwsbrief?: boolean;
}): string {
  return [
    "Nieuw bericht via allesis.nl",
    "",
    plainRow("Naam", payload.naam),
    plainRow("E-mail", payload.email),
    plainRow("Onderwerp", payload.onderwerp?.trim() || "—"),
    plainRow("Privacyverklaring", "Akkoord (formulier)"),
    plainRow("Nieuwsbrief", payload.nieuwsbrief ? "Ja" : "Nee"),
    "",
    "Bericht:",
    "",
    payload.bericht,
    "",
    plainDivider(),
  ].join("\n");
}

function businessOfferteNotificationText(payload: {
  naam: string;
  email: string;
  telefoon: string;
  bedrijf?: string;
  gewensteDienst?: string;
  hostingPakket?: string;
  bericht?: string;
  nieuwsbrief?: boolean;
}): string {
  const toelichting = payload.bericht?.trim() || "—";
  return [
    "Nieuwe offerteaanvraag",
    "",
    plainRow("Naam", payload.naam),
    plainRow("E-mail", payload.email),
    plainRow("WhatsApp", payload.telefoon),
    plainRow("Bedrijf", payload.bedrijf?.trim() || "—"),
    plainRow("Gewenste dienst", payload.gewensteDienst?.trim() || "—"),
    plainRow("Hostingpakket", payload.hostingPakket?.trim() || "—"),
    plainRow("Privacyverklaring", "Akkoord (formulier)"),
    plainRow("Nieuwsbrief", payload.nieuwsbrief ? "Ja" : "Nee"),
    "",
    "Toelichting:",
    "",
    toelichting,
    "",
    plainDivider(),
  ].join("\n");
}

function businessHostingOrderNotificationText(payload: {
  pakket: string;
  naam: string;
  email: string;
  telefoon: string;
  bericht?: string;
  nieuwsbrief?: boolean;
  betaling?: { referentie: string; bedrag: string };
  termijn?: "jaar" | "maand";
}): string {
  const opmerking = payload.bericht?.trim() || "—";
  return [
    "Hostingbestelling via allesis.nl",
    "",
    plainRow("Pakket", payload.pakket),
    plainRow("Termijn", termijnTekst(payload.termijn)),
    plainRow("Betaling", betalingTekst(payload)),
    plainRow("Naam", payload.naam),
    plainRow("E-mail", payload.email),
    plainRow("WhatsApp", payload.telefoon),
    plainRow("Privacyverklaring", "Akkoord (formulier)"),
    plainRow("Nieuwsbrief", payload.nieuwsbrief ? "Ja" : "Nee"),
    "",
    "Opmerking:",
    "",
    opmerking,
    "",
    plainDivider(),
  ].join("\n");
}

function businessMigratieNotificationText(payload: {
  naam: string;
  email: string;
  bedrijf?: string;
  platform: string;
  platformLabel: string;
  huidigeUrl: string;
  extraAntwoorden?: Record<string, string>;
  bericht?: string;
  nieuwsbrief?: boolean;
}): string {
  const extraLines = Object.entries(payload.extraAntwoorden ?? {})
    .filter(([, value]) => value.trim())
    .flatMap(([label, value]) => [plainRow(label, value)]);

  return [
    "Nieuwe migratie-aanvraag",
    "",
    plainRow("Platform", payload.platformLabel),
    plainRow("Naam", payload.naam),
    plainRow("E-mail", payload.email),
    plainRow("Bedrijf", payload.bedrijf?.trim() || "—"),
    plainRow("Huidige URL", payload.huidigeUrl),
    plainRow("Privacyverklaring", "Akkoord (formulier)"),
    plainRow("Nieuwsbrief", payload.nieuwsbrief ? "Ja" : "Nee"),
    ...extraLines,
    "",
    "Opmerking:",
    "",
    payload.bericht?.trim() || "—",
    "",
    plainDivider(),
  ].join("\n");
}

function migratieCustomerConfirmationText(payload: {
  naam: string;
  platformLabel: string;
  huidigeUrl: string;
}): string {
  return [
    `Beste ${payload.naam},`,
    "",
    "Bedankt! Wij hebben uw migratie-aanvraag ontvangen en sturen u binnen één werkdag per e-mail een vrijblijvende offerte.",
    "",
    plainRow("Platform", payload.platformLabel),
    plainRow("Huidige website", payload.huidigeUrl),
    plainRow("Migratie naar", "Next.js via Allesis"),
    "",
    "— Allesis · info@allesis.nl · Haarlem",
  ].join("\n");
}

function migratieCustomerConfirmationHtml(payload: {
  naam: string;
  platformLabel: string;
  huidigeUrl: string;
}): string {
  const inner = `
    <p style="margin:0 0 16px;color:#374151;line-height:1.7;">Beste ${escapeHtml(payload.naam)},</p>
    <p style="margin:0 0 16px;color:#374151;line-height:1.7;">
      Bedankt! Wij hebben uw migratie-aanvraag ontvangen en sturen u binnen één werkdag per e-mail een vrijblijvende offerte.
    </p>
    ${tableHtml([
      { label: "Platform", value: payload.platformLabel },
      { label: "Huidige website", value: payload.huidigeUrl },
      { label: "Migratie naar", value: "Next.js via Allesis" },
    ])}
  `;
  return wrapEmail(inner, "Migratie-aanvraag ontvangen", { klant: true });
}

type GratisPayload = Extract<AllesisEmailPayload, { type: "gratis_website" }>;

function aanbodNaam(p: GratisPayload) {
  return p.wensen.aanbod === "hosting" ? "Gratis website bij hosting" : "Gratis one-pager";
}

function gratisWebsiteRows(p: GratisPayload): { label: string; value: string }[] {
  const w = p.wensen;
  return [
    { label: "Aanbod", value: aanbodNaam(p) },
    { label: "Naam", value: p.naam },
    { label: "Bedrijf", value: p.bedrijf },
    { label: "Adres", value: [w.straat, [w.postcode, w.plaats].filter(Boolean).join(" ")].filter(Boolean).join(", ") || "—" },
    { label: "E-mail", value: p.email },
    { label: "WhatsApp", value: w.whatsapp || "—" },
    { label: "Contact via", value: w.voorkeur },
    { label: "Branche", value: p.branche },
    { label: "Domein", value: p.domein || "—" },
    { label: "Omschrijving", value: p.beschrijving },
    { label: "Onderdelen", value: w.functies.join(", ") || "—" },
    { label: "Stijl", value: w.stijl || "—" },
    { label: "Mooie voorbeelden", value: w.voorbeelden || "—" },
    { label: "Beginregels welkom", value: w.tekstWelkom || "—" },
    { label: "Beginregels diensten", value: w.tekstDiensten || "—" },
    { label: "Beginregels over ons", value: w.tekstOver || "—" },
    { label: "AI-aanvulling", value: w.aiAanvullen ? "Ja" : "Nee" },
    { label: "Foto's", value: w.fotos.length ? `${w.fotos.length} in de bijlage` : "Geen" },
  ];
}

function gratisKlantVervolg(p: GratisPayload) {
  return p.wensen.aanbod === "hosting"
    ? "Wij bekijken uw wensen en sturen een voorstel. De website is gratis bij hostingpakket Zorgeloos of Pro. Met deze aanvraag zit u nog nergens aan vast."
    : "De bouw is gratis, u betaalt alleen de hosting: €20 per maand exclusief btw. In de footer staat een kleine vermelding van Allesis.";
}

const GRATIS_KLANT_INTRO = "Bedankt! Wij hebben uw aanvraag ontvangen en reageren binnen één werkdag per e-mail of WhatsApp. Extra foto's of teksten? Stuur ze gewoon als antwoord op deze e-mail.";

function gratisKlantRows(p: GratisPayload) {
  const weg = ["E-mail", "WhatsApp", "Naam", "AI-aanvulling"];
  return gratisWebsiteRows(p).filter((r) => r.value !== "—" && !weg.includes(r.label)).map((r) => (r.label === "Foto's" ? { ...r, value: p.wensen.fotos.length ? `${p.wensen.fotos.length} ontvangen` : "Nog geen" } : r));
}

function gratisWebsiteCustomerConfirmationText(p: GratisPayload): string {
  return [`Beste ${p.naam},`, "", GRATIS_KLANT_INTRO, "", ...gratisKlantRows(p).map((r) => plainRow(r.label, r.value)), "", gratisKlantVervolg(p), "", "Allesis · info@allesis.nl · Haarlem"].join("\n");
}

function gratisWebsiteCustomerConfirmationHtml(p: GratisPayload): string {
  const inner = `
    <p style="margin:0 0 16px;color:#374151;line-height:1.7;">Beste ${escapeHtml(p.naam)},</p>
    <p style="margin:0 0 16px;color:#374151;line-height:1.7;">${escapeHtml(GRATIS_KLANT_INTRO)}</p>
    ${tableHtml(gratisKlantRows(p))}
    <p style="margin:20px 0 0;color:#374151;line-height:1.7;">${escapeHtml(gratisKlantVervolg(p))}</p>`;
  return wrapEmail(inner, "Aanvraag ontvangen", { klant: true });
}

/** Tweede interne mail: het AI-tekstvoorstel bij een aanvraag. Gaat alleen naar Allesis, niet naar de klant. */
export async function stuurWebsiteConcept(p: { bedrijf: string; email: string; concept: string }): Promise<void> {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return;
  const kop = `Tekstvoorstel (AI) voor ${p.bedrijf}`;
  const let_op = "Door AI geschreven op basis van de beginregels van de klant. Controleer de tekst en vul de [NAVRAGEN]-plekken in voordat u hem gebruikt.";
  const { error } = await new Resend(key).emails.send({
    from: getFromAddress(),
    to: process.env.BUSINESS_EMAIL || "info@allesis.nl",
    replyTo: p.email,
    subject: kop,
    html: wrapEmail(`<p style="color:#92400E;line-height:1.6;">${let_op}</p><p style="color:#374151;line-height:1.7;white-space:pre-wrap;">${escapeHtml(p.concept)}</p>`, kop),
    text: `${let_op}\n\n${p.concept}`,
  });
  if (error) logResendFailure("AI-tekstvoorstel", error);
}

function businessAvgPopupNotificationText(payload: {
  naam: string;
  email: string;
  telefoon?: string;
  domain: string;
  score: number;
  scanId?: string;
  nieuwsbrief?: boolean;
}): string {
  return [
    "AVG-check: contactaanvraag (popup)",
    "",
    plainRow("Domein", payload.domain),
    plainRow("Score", String(payload.score)),
    plainRow("Scan-ID", payload.scanId?.trim() || "—"),
    plainRow("Naam", payload.naam),
    plainRow("E-mail", payload.email),
    plainRow("WhatsApp", payload.telefoon?.trim() || "—"),
    plainRow("Privacyverklaring", "Akkoord (formulier)"),
    plainRow("Nieuwsbrief", payload.nieuwsbrief ? "Ja" : "Nee"),
    "",
    plainDivider(),
  ].join("\n");
}

type OfferteCustomerPayload = {
  naam: string;
  email: string;
  telefoon: string;
  bedrijf?: string;
  gewensteDienst?: string;
  hostingPakket?: string;
  bericht?: string;
  nieuwsbrief?: boolean;
};

function offerteCustomerConfirmationText(payload: OfferteCustomerPayload): string {
  const nl = payload.nieuwsbrief ? "Ja, ik wil op de hoogte blijven" : "Nee";
  const toelichting = payload.bericht?.trim();
  const lines = [
    `Beste ${payload.naam},`,
    "",
    `Bedankt ${payload.naam}, we hebben uw offerteaanvraag ontvangen en reageren binnen 1 werkdag per e-mail of WhatsApp.`,
    "",
    "Samenvatting",
    "",
    plainRow("Naam", payload.naam),
    plainRow("E-mail", payload.email),
    plainRow("WhatsApp", payload.telefoon),
    plainRow("Bedrijf", payload.bedrijf?.trim() || "—"),
    plainRow("Gewenste dienst", payload.gewensteDienst?.trim() || "—"),
    plainRow("Hostingpakket", payload.hostingPakket?.trim() || "—"),
    plainRow("Nieuwsbrief", nl),
  ];
  if (toelichting) {
    lines.push("", "Toelichting:", "", toelichting);
  }
  lines.push("", plainDivider(), "", "— Allesis · info@allesis.nl · Haarlem");
  return lines.join("\n");
}

function offerteCustomerConfirmationHtml(payload: OfferteCustomerPayload): string {
  const summaryRows = tableHtml([
    { label: "Naam", value: payload.naam },
    { label: "E-mail", value: payload.email },
    { label: "WhatsApp", value: payload.telefoon },
    { label: "Bedrijf", value: payload.bedrijf?.trim() || "—" },
    { label: "Gewenste dienst", value: payload.gewensteDienst?.trim() || "—" },
    { label: "Hostingpakket", value: payload.hostingPakket?.trim() || "—" },
    { label: "Nieuwsbrief", value: payload.nieuwsbrief ? "Ja, ik wil op de hoogte blijven" : "Nee" },
  ]);
  const toelichting = payload.bericht?.trim();
  const introSecond = `Bedankt ${escapeHtml(payload.naam)}, we hebben uw offerteaanvraag ontvangen en reageren binnen 1 werkdag per e-mail of WhatsApp.`;

  return `
<!DOCTYPE html>
<html lang="nl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:${BRAND.surface};">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:linear-gradient(180deg, #eef2ff 0%, ${BRAND.surface} 280px);padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;background:${BRAND.white};border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(30,64,175,0.10);border:1px solid ${BRAND.border};">
          ${emailPhotoHeaderHtml()}
          <tr>
            <td style="padding:36px 32px 28px;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
              <p style="margin:0 0 8px;font-size:15px;color:${BRAND.muted};">Beste ${escapeHtml(payload.naam)},</p>
              <h1 style="margin:0 0 16px;font-size:22px;font-weight:700;color:${BRAND.text};line-height:1.35;letter-spacing:-0.02em;">Bedankt voor uw offerteaanvraag</h1>
              <p style="margin:0 0 24px;font-size:15px;color:${BRAND.muted};line-height:1.7;">
                ${introSecond}
              </p>
              <div style="background:${BRAND.surface};border:1px solid ${BRAND.border};border-radius:10px;padding:20px 22px;margin-bottom:24px;">
                <p style="margin:0 0 12px;font-size:12px;font-weight:700;color:${BRAND.markBlue};text-transform:uppercase;letter-spacing:0.06em;">Samenvatting van uw aanvraag</p>
                ${summaryRows}
                ${
                  toelichting
                    ? `<hr style="border:none;border-top:1px solid ${BRAND.border};margin:20px 0;" />
                <p style="margin:0 0 8px;font-size:12px;font-weight:700;color:${BRAND.subtle};text-transform:uppercase;letter-spacing:0.05em;">Uw toelichting</p>
                <p style="margin:0;font-size:14px;color:${BRAND.text};line-height:1.65;white-space:pre-wrap;">${escapeHtml(toelichting)}</p>`
                    : ""
                }
              </div>
              <p style="margin:0;font-size:14px;color:${BRAND.muted};line-height:1.65;">
                Heeft u nog vragen? Beantwoord gerust op deze e-mail of neem direct contact op via onderstaande gegevens.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 32px 32px;background:${BRAND.surface};border-top:1px solid ${BRAND.border};font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
              <p style="margin:0 0 12px;font-size:13px;font-weight:700;color:${BRAND.text};">Allesis</p>
              <p style="margin:0 0 6px;font-size:14px;color:${BRAND.muted};line-height:1.6;">
                <a href="mailto:info@allesis.nl" style="color:${BRAND.markBlue};text-decoration:none;font-weight:600;">info@allesis.nl</a>
                &nbsp;·&nbsp; Haarlem, Nederland
              </p>
              <p style="margin:12px 0 0;font-size:14px;">
                <a href="${SITE_URL}" style="color:${BRAND.markBlue};text-decoration:none;font-weight:600;">allesis.nl</a>
              </p>
              <p style="margin:20px 0 0;font-size:11px;color:${BRAND.subtle};line-height:1.5;">
                U ontvangt deze e-mail omdat u het offerteformulier op onze website heeft ingevuld. Dit is een automatische bevestiging; antwoorden op deze e-mail komen bij ons terecht indien uw mailclient dat ondersteunt.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export type AllesisEmailPayload =
  | { type: "contact"; naam: string; email: string; onderwerp?: string; bericht: string; nieuwsbrief?: boolean; lang?: string }
  | {
      type: "offerte";
      naam: string;
      email: string;
      telefoon: string;
      bedrijf?: string;
      gewensteDienst?: string;
      hostingPakket?: string;
      bericht?: string;
      nieuwsbrief?: boolean;
    }
  | {
      type: "gratis_website";
      naam: string;
      email: string;
      bedrijf: string;
      branche: string;
      domein?: string;
      wensen: WebsiteWensen;
      beschrijving: string;
      nieuwsbrief?: boolean;
    }
  | {
      type: "avg_popup";
      naam: string;
      email: string;
      telefoon?: string;
      domain: string;
      score: number;
      scanId?: string;
      nieuwsbrief?: boolean;
    }
  | {
      type: "migratie_aanvraag";
      naam: string;
      email: string;
      bedrijf?: string;
      platform: string;
      platformLabel: string;
      huidigeUrl: string;
      extraAntwoorden?: Record<string, string>;
      bericht?: string;
      nieuwsbrief?: boolean;
    }
  | {
      type: "hosting_order";
      pakket: string;
      naam: string;
      email: string;
      telefoon: string;
      bericht?: string;
      nieuwsbrief?: boolean;
      /** Gezet als de klant direct via ING Checkout gaat betalen. */
      betaling?: { referentie: string; bedrag: string };
      /** jaar = eerste jaar vooruit; maand = maandelijks, minimaal 12 maanden. */
      termijn?: "jaar" | "maand";
    }
  | {
      type: "hosting_betaald";
      naam: string;
      email: string;
      pakket: string;
      bedrag: string;
      referentie: string;
      orderId: string;
      test?: boolean;
      termijn?: "jaar" | "maand";
    }
  | {
      type: "opzegging";
      naam: string;
      email: string;
      bedrijf?: string;
      dienst: string;
      domein: string;
      ingangsdatum: string;
      domeinWens: string;
      reden?: string;
    };

type OpzegPayload = Extract<AllesisEmailPayload, { type: "opzegging" }>;
type BetaaldPayload = Extract<AllesisEmailPayload, { type: "hosting_betaald" }>;

function termijnTekst(t?: "jaar" | "maand") {
  return t === "maand" ? "Maandelijks, minimale looptijd 12 maanden" : "Per jaar (eerste jaar vooruit)";
}

function betalingTekst(p: { betaling?: { referentie: string; bedrag: string }; termijn?: "jaar" | "maand" }) {
  if (!p.betaling) return "Op factuur";
  const wat = p.termijn === "maand" ? "eerste maand" : "eerste jaar";
  const vervolg = p.termijn === "maand" ? " Daarna 11 maandelijkse betaalverzoeken/facturen klaarzetten." : "";
  return `ING Checkout, ${wat} ${p.betaling.bedrag} (ref. ${p.betaling.referentie}) — wacht op betaling.${vervolg}`;
}

function geregeldTekst(t?: "jaar" | "maand") {
  return t === "maand"
    ? "Uw hosting is gestart. U betaalt per maand; de volgende maanden ontvangt u elke maand een factuur met betaallink per e-mail. De minimale looptijd is 12 maanden."
    : "Uw hosting is hiermee voor het eerste jaar geregeld.";
}

function hostingBetaaldRows(p: BetaaldPayload) {
  return [
    { label: "Pakket", value: `${p.pakket} — ${p.termijn === "maand" ? "eerste maand (maandelijks, min. 12 maanden)" : "eerste jaar"}` },
    { label: "Bedrag", value: `${p.bedrag} incl. btw${p.test ? " (TESTBETALING)" : ""}` },
    { label: "Referentie", value: p.referentie },
    { label: "ING-order", value: p.orderId },
    { label: "Naam", value: p.naam || "—" },
    { label: "E-mail", value: p.email },
  ];
}

function hostingBetaaldCustomerHtml(p: BetaaldPayload): string {
  const inner = `
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:0 0 16px;">Beste ${escapeHtml(p.naam || "klant")},</p>
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:0 0 16px;">
      Bedankt! Uw betaling is ontvangen. ${escapeHtml(geregeldTekst(p.termijn))}
      U krijgt binnen één werkdag bericht per e-mail of WhatsApp en wij zetten alles over. U hoeft zelf niets te doen.
    </p>
    ${tableHtml(hostingBetaaldRows(p).filter((r) => r.label !== "ING-order"))}
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:20px 0 0;">
      De factuur ontvangt u apart. Vragen? Beantwoord gewoon deze e-mail.
    </p>
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:16px 0 0;">
      Wilt u er een gratis website bij? <a href="${SITE_URL}/gratis-website-bij-hosting/aanvragen" style="color:#0B4FD0;font-weight:700;">Geef hier uw wensen, eerste teksten en foto's door</a>. Dat geldt bij Zorgeloos en Pro.
    </p>
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:16px 0 0;">Met vriendelijke groet,<br />Allesis</p>`;
  return wrapEmail(inner, "Betaling ontvangen", { klant: true });
}

function hostingBetaaldCustomerText(p: BetaaldPayload): string {
  return [
    `Beste ${p.naam || "klant"},`,
    "",
    `Bedankt! Uw betaling is ontvangen. ${geregeldTekst(p.termijn)}`,
    "U krijgt binnen één werkdag bericht per e-mail of WhatsApp en wij zetten alles over.",
    "",
    ...hostingBetaaldRows(p)
      .filter((r) => r.label !== "ING-order")
      .map((r) => plainRow(r.label, r.value)),
    "",
    "De factuur ontvangt u apart. Vragen? Beantwoord deze e-mail.",
    "",
    "Met vriendelijke groet,",
    "Allesis · info@allesis.nl",
  ].join("\n");
}

function opzegRows(p: OpzegPayload) {
  return [
    { label: "Dienst", value: p.dienst },
    { label: "Domein / website", value: p.domein },
    { label: "Per", value: p.ingangsdatum },
    { label: "Domeinnaam", value: p.domeinWens },
    { label: "Naam", value: p.naam },
    { label: "E-mail", value: p.email },
    { label: "Bedrijf", value: p.bedrijf || "—" },
  ];
}

function opzeggingCustomerConfirmationHtml(p: OpzegPayload): string {
  const inner = `
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:0 0 16px;">Beste ${escapeHtml(p.naam)},</p>
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:0 0 16px;">
      Wij hebben uw opzegging ontvangen. Binnen één werkdag bevestigen wij de definitieve einddatum${
        p.domeinWens.startsWith("Ik wil") ? " en sturen wij de verhuiscode van uw domeinnaam" : ""
      }.
    </p>
    ${tableHtml(opzegRows(p))}
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:20px 0 0;">
      Klopt er iets niet, of heeft u zich bedacht? Beantwoord dan gewoon deze e-mail.
      Bedankt voor het vertrouwen de afgelopen periode.
    </p>
    <p style="color:#334155;font-size:15px;line-height:1.6;margin:16px 0 0;">Met vriendelijke groet,<br />Allesis</p>`;
  return wrapEmail(inner, "Uw opzegging is ontvangen", { klant: true });
}

function opzeggingCustomerConfirmationText(p: OpzegPayload): string {
  return [
    `Beste ${p.naam},`,
    "",
    "Wij hebben uw opzegging ontvangen. Binnen één werkdag bevestigen wij de definitieve einddatum.",
    "",
    ...opzegRows(p).map((r) => plainRow(r.label, r.value)),
    "",
    "Klopt er iets niet of heeft u zich bedacht? Beantwoord dan deze e-mail.",
    "",
    "Met vriendelijke groet,",
    "Allesis · info@allesis.nl",
  ].join("\n");
}

export async function sendAllesisEmail(
  payload: AllesisEmailPayload,
): Promise<{ ok: true } | { ok: false; message: string }> {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) {
    console.error(
      "[allesis-email] RESEND_API_KEY ontbreekt of is leeg — zet RESEND_API_KEY in .env.local (lokaal) en in de hosting-omgeving (bijv. Vercel).",
    );
    return { ok: false, message: "E-mail is niet geconfigureerd op de server." };
  }

  const resend = new Resend(key);
  const from = getFromAddress();
  const to = process.env.BUSINESS_EMAIL || "info@allesis.nl";

  let subject: string;
  let html: string;
  let text: string;
  let replyTo: string | undefined;
  let bijlagen: { filename: string; content: string }[] | undefined;

  switch (payload.type) {
    case "contact": {
      replyTo = payload.email;
      const mailLang = resolveMailLang(payload.lang);
      subject = `[${mailLang.toUpperCase()}] Contact: ${payload.onderwerp?.trim() || "Bericht via allesis.nl"}`;
      const inner = `${tableHtml([
        { label: "Naam", value: payload.naam },
        { label: "E-mail", value: payload.email },
        { label: "Onderwerp", value: payload.onderwerp || "—" },
        { label: "Privacyverklaring", value: "Akkoord (formulier)" },
        { label: "Nieuwsbrief", value: payload.nieuwsbrief ? "Ja" : "Nee" },
      ])}<hr style="border: none; border-top: 1px solid #e2e6f0; margin: 20px 0;" /><h3 style="color: #0f172a; margin: 0 0 12px;">Bericht</h3><p style="color: #374151; line-height: 1.7; white-space: pre-wrap;">${escapeHtml(payload.bericht)}</p>`;
      html = wrapEmail(inner, "Nieuw bericht via allesis.nl");
      text = businessContactNotificationText(payload);
      break;
    }
    case "offerte": {
      replyTo = payload.email;
      subject = `Offerteaanvraag — ${payload.gewensteDienst?.trim() || "Algemeen"}`;
      const inner = tableHtml([
        { label: "Naam", value: payload.naam },
        { label: "E-mail", value: payload.email },
        { label: "WhatsApp", value: payload.telefoon },
        { label: "Bedrijf", value: payload.bedrijf || "—" },
        { label: "Gewenste dienst", value: payload.gewensteDienst || "—" },
        { label: "Hostingpakket", value: payload.hostingPakket || "—" },
        { label: "Toelichting", value: payload.bericht || "—" },
        { label: "Privacyverklaring", value: "Akkoord (formulier)" },
        { label: "Nieuwsbrief", value: payload.nieuwsbrief ? "Ja" : "Nee" },
      ]);
      html = wrapEmail(inner, "Nieuwe offerteaanvraag");
      text = businessOfferteNotificationText(payload);
      break;
    }
    case "avg_popup": {
      replyTo = payload.email;
      subject = `AVG-hulp aanvraag — ${payload.domain} (${payload.score}/100)`;
      const inner = tableHtml([
        { label: "Domein", value: payload.domain },
        { label: "Score", value: String(payload.score) },
        { label: "Scan-ID", value: payload.scanId || "—" },
        { label: "Naam", value: payload.naam },
        { label: "E-mail", value: payload.email },
        { label: "WhatsApp", value: payload.telefoon || "—" },
        { label: "Privacyverklaring", value: "Akkoord (formulier)" },
        { label: "Nieuwsbrief", value: payload.nieuwsbrief ? "Ja" : "Nee" },
      ]);
      html = wrapEmail(inner, "AVG-check: contactaanvraag (popup)");
      text = businessAvgPopupNotificationText(payload);
      break;
    }
    case "opzegging": {
      replyTo = payload.email;
      subject = `Opzegging — ${payload.dienst} — ${payload.domein}`;
      const inner = tableHtml([
        ...opzegRows(payload),
        { label: "Reden", value: payload.reden || "—" },
        { label: "Privacyverklaring", value: "Akkoord (formulier)" },
      ]);
      html = wrapEmail(inner, "Opzegging via allesis.nl");
      text = [
        "Opzegging via allesis.nl",
        "",
        ...opzegRows(payload).map((r) => plainRow(r.label, r.value)),
        plainRow("Reden", payload.reden || "—"),
      ].join("\n");
      break;
    }
    case "hosting_order": {
      replyTo = payload.email;
      subject = `Hostingbestelling — ${payload.pakket}${payload.termijn === "maand" ? " (maandelijks)" : ""}`;
      const inner = tableHtml([
        { label: "Pakket", value: payload.pakket },
        { label: "Naam", value: payload.naam },
        { label: "E-mail", value: payload.email },
        { label: "WhatsApp", value: payload.telefoon },
        { label: "Opmerking", value: payload.bericht || "—" },
        { label: "Termijn", value: termijnTekst(payload.termijn) },
        { label: "Betaling", value: betalingTekst(payload) },
        { label: "Privacyverklaring", value: "Akkoord (formulier)" },
        { label: "Nieuwsbrief", value: payload.nieuwsbrief ? "Ja" : "Nee" },
      ]);
      html = wrapEmail(inner, "Hostingbestelling via allesis.nl");
      text = businessHostingOrderNotificationText(payload);
      break;
    }
    case "hosting_betaald": {
      replyTo = payload.email;
      subject = `${payload.test ? "[TEST] " : ""}Betaald: hosting ${payload.pakket} — ${payload.bedrag}`;
      const inner = tableHtml(hostingBetaaldRows(payload));
      html = wrapEmail(inner, "Betaling ontvangen via ING Checkout");
      text = ["Betaling ontvangen via ING Checkout", "", ...hostingBetaaldRows(payload).map((r) => plainRow(r.label, r.value))].join("\n");
      break;
    }
    case "gratis_website": {
      replyTo = payload.email;
      subject = `${payload.wensen.aanbod === "hosting" ? "Gratis website bij hosting" : "Gratis one-pager"} — ${payload.bedrijf} (${payload.branche})`;
      const rows = [
        ...gratisWebsiteRows(payload),
        { label: "Voorwaarden", value: "Akkoord (formulier)" },
        { label: "Nieuwsbrief", value: payload.nieuwsbrief ? "Ja" : "Nee" },
      ];
      html = wrapEmail(tableHtml(rows), "Nieuwe aanvraag gratis website");
      text = ["Nieuwe aanvraag gratis website", "", ...rows.map((r) => plainRow(r.label, r.value))].join("\n");
      bijlagen = payload.wensen.fotos.map((f) => ({ filename: f.naam, content: f.data }));
      break;
    }
    case "migratie_aanvraag": {
      replyTo = payload.email;
      subject = `Migratie-aanvraag — ${payload.platformLabel}`;
      const extraRows = Object.entries(payload.extraAntwoorden ?? {})
        .filter(([, value]) => value.trim())
        .map(([label, value]) => ({ label, value }));
      const inner = `${tableHtml([
        { label: "Platform", value: payload.platformLabel },
        { label: "Naam", value: payload.naam },
        { label: "E-mail", value: payload.email },
        { label: "Bedrijf", value: payload.bedrijf || "—" },
        { label: "Huidige URL", value: payload.huidigeUrl },
        ...extraRows,
        { label: "Opmerking", value: payload.bericht || "—" },
        { label: "Privacyverklaring", value: "Akkoord (formulier)" },
        { label: "Nieuwsbrief", value: payload.nieuwsbrief ? "Ja" : "Nee" },
      ])}`;
      html = wrapEmail(inner, "Nieuwe migratie-aanvraag");
      text = businessMigratieNotificationText(payload);
      break;
    }
    default:
      return { ok: false, message: "Onbekend berichttype." };
  }

  const businessSend = await resend.emails.send({
    from,
    to,
    replyTo,
    subject,
    html,
    text,
    ...(bijlagen?.length ? { attachments: bijlagen } : {}),
  });

  console.log("[debug] businessSend result:", JSON.stringify(businessSend));

  /**
   * Klantbevestiging vóór `businessSend.data?.id`-check, zodat een tweede Resend-call ook bij
   * contact/offerte wordt geprobeerd. Succes bedrijfsmail: `businessSend.data?.id`.
   */
  if (
    payload.type === "contact" ||
    payload.type === "offerte" ||
    payload.type === "gratis_website" ||
    payload.type === "migratie_aanvraag" ||
    payload.type === "opzegging" ||
    payload.type === "hosting_betaald"
  ) {
    const customerEmail = payload.email.trim();
    console.log("[debug] sending to customer:", { type: payload.type, customerEmail });

    if (!customerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      console.error("[allesis-email] klantbevestiging overgeslagen: ongeldig e-mailadres", { customerEmail });
    } else {
      const businessReply = process.env.BUSINESS_EMAIL || "info@allesis.nl";
      let confirmHtml: string;
      let confirmText: string;
      let confirmSubject: string;
      if (payload.type === "contact") {
        confirmHtml = contactCustomerConfirmationHtml(payload);
        confirmText = contactCustomerConfirmationText(payload);
        confirmSubject = CONTACT_CONFIRM.subject[resolveMailLang(payload.lang)];
      } else if (payload.type === "offerte") {
        confirmHtml = offerteCustomerConfirmationHtml(payload);
        confirmText = offerteCustomerConfirmationText(payload);
        confirmSubject = "Bedankt voor uw offerteaanvraag — Allesis.nl";
      } else if (payload.type === "opzegging") {
        confirmHtml = opzeggingCustomerConfirmationHtml(payload);
        confirmText = opzeggingCustomerConfirmationText(payload);
        confirmSubject = "Uw opzegging is ontvangen — Allesis";
      } else if (payload.type === "hosting_betaald") {
        confirmHtml = hostingBetaaldCustomerHtml(payload);
        confirmText = hostingBetaaldCustomerText(payload);
        confirmSubject = `${payload.test ? "[TEST] " : ""}Betaling ontvangen — uw hosting is geregeld`;
      } else if (payload.type === "migratie_aanvraag") {
        confirmHtml = migratieCustomerConfirmationHtml(payload);
        confirmText = migratieCustomerConfirmationText(payload);
        confirmSubject = "Uw migratie-aanvraag is ontvangen — Allesis";
      } else {
        confirmHtml = gratisWebsiteCustomerConfirmationHtml(payload);
        confirmText = gratisWebsiteCustomerConfirmationText(payload);
        confirmSubject = "Uw gratis website-aanvraag is ontvangen — Allesis";
      }

      try {
        const customerSend = await resend.emails.send({
          from,
          to: [customerEmail],
          replyTo: businessReply,
          subject: confirmSubject,
          html: confirmHtml,
          text: confirmText,
        });
        console.log("[debug] customerSend:", JSON.stringify(customerSend));

        if (!customerSend.data?.id) {
          if (customerSend.error) {
            console.error("[allesis-email] customer mail error:", customerSend.error);
            logResendFailure("Resend API (bevestiging naar klant)", customerSend.error);
          } else {
            console.error("[allesis-email] klantbevestiging zonder data.id", customerSend);
          }
        } else {
          console.info("[allesis-email] klantbevestiging verzonden", {
            resendId: customerSend.data.id,
            to: customerEmail,
            from,
          });
        }
      } catch (error) {
        console.error("[allesis-email] customer mail error:", error);
        logResendFailure("Resend API (bevestiging naar klant) uitzondering", error);
      }
    }
  }

  if (!businessSend.data?.id) {
    if (businessSend.error) {
      logResendFailure("Resend API (notificatie naar bedrijf)", businessSend.error);
    } else {
      console.error("[allesis-email] bedrijfsmail zonder data.id", businessSend);
    }
    return { ok: false, message: "Verzenden mislukt. Probeer het later opnieuw." };
  }

  console.info("[allesis-email] notificatie verzonden", {
    resendId: businessSend.data?.id ?? null,
    to,
    from,
  });

  return { ok: true };
}
