/** Teksten van de actie-pop-up. De volgorde van `wie` hoort bij de foto's in ActiePopup.tsx. */
import { EXTRA_DIAS } from "@/lib/popup-dias";

export const POPUP_TALEN = [{ code: "nl", naam: "NL" }, { code: "en", naam: "EN" }, { code: "th", naam: "ไทย" }, { code: "zh", naam: "中文" }] as const;
export type PopupTaal = (typeof POPUP_TALEN)[number]["code"];

const BASIS: Record<PopupTaal, { actie: string; kop: string; voor: string; wie: string[]; per: string; punten: string[]; knop: string; klein: string; voorwaarden: string; sluiten: string }> = {
  nl: { actie: "Actie", kop: "Uw eigen website", voor: "voor", wie: ["uw cakes", "uw bruiloft", "uw hond", "uw reis", "uw feest", "uw kind"], per: "per maand", punten: ["Wij maken hem gratis", "Hosting inbegrepen"], knop: "Kies uw thema", klein: "€71,88 in één keer voor 1 jaar, incl. btw. Zonder domeinnaam en e-mail.", voorwaarden: "Voorwaarden", sluiten: "Sluiten" },
  en: { actie: "Offer", kop: "Your own website", voor: "for", wie: ["your cakes", "your wedding", "your dog", "your trip", "your party", "your child"], per: "per month", punten: ["We build it for free", "Hosting included"], knop: "Choose a theme", klein: "€71.88 paid at once for 1 year, incl. VAT. No domain or email.", voorwaarden: "Terms", sluiten: "Close" },
  th: { actie: "โปรโมชั่น", kop: "เว็บไซต์ของคุณเอง", voor: "สำหรับ", wie: ["เค้กของคุณ", "งานแต่งงาน", "น้องหมา", "การเดินทาง", "งานเลี้ยง", "ลูกของคุณ"], per: "ต่อเดือน", punten: ["ทำเว็บให้ฟรี", "รวมโฮสติ้ง"], knop: "เลือกธีม", klein: "จ่ายครั้งเดียว €71,88 ต่อ 1 ปี รวม VAT ไม่รวมโดเมนและอีเมล", voorwaarden: "เงื่อนไข", sluiten: "ปิด" },
  zh: { actie: "优惠", kop: "专属网站", voor: "献给", wie: ["您的蛋糕", "您的婚礼", "您的爱犬", "您的旅行", "您的聚会", "您的孩子"], per: "每月", punten: ["免费制作", "含网站托管"], knop: "选择主题", klein: "一次支付 €71.88（一年，含增值税）。不含域名和邮箱。", voorwaarden: "条款", sluiten: "关闭" },
};

const metExtra = (taal: PopupTaal, i: number) => ({ ...BASIS[taal], wie: [...BASIS[taal].wie, ...EXTRA_DIAS.map((d) => d.wie[i])] });
export const POPUP: typeof BASIS = { nl: metExtra("nl", 0), en: metExtra("en", 1), th: metExtra("th", 2), zh: metExtra("zh", 3) };
