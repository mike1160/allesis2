/** De particuliere themapagina's in Thai, Engels en Chinees. Nederlands staat in lib/particulier.ts. */
import { EXTRA_TEKSTEN } from "@/lib/particulier-extra";
export const THEMA_TALEN = ["th", "en", "zh"] as const;
export type ThemaTaal = (typeof THEMA_TALEN)[number];

type Tekst = { naam: string; intro: string; punten: string[] };
type Ui = {
  lang: string; actie: string; kop: string; sub: string; per: string; kies: string; meer: string; terug: string; krijgt: string;
  voorbeeld: string; bestel: string; formulier: string; app: string; voorwaardenKop: string; voorwaarden: string[];
};

export const UI: Record<ThemaTaal, Ui> = {
  th: {
    lang: "th", actie: "โปรสำหรับบุคคลทั่วไป", kop: "เว็บไซต์ของคุณเอง ทำให้ฟรี", sub: "เลือกธีมที่เหมาะกับคุณ เราทำเว็บให้ คุณส่งแค่รูปและข้อความ",
    per: "ต่อเดือน รวม VAT รวมโฮสติ้ง จ่ายครั้งเดียว €71,88 ต่อ 1 ปี", kies: "เลือกธีม", meer: "ดูรายละเอียด", terug: "ธีมทั้งหมด", krijgt: "สิ่งที่คุณจะได้",
    voorbeeld: "ดูเว็บตัวอย่าง (ภาษาดัตช์)", bestel: "สอบถามทาง WhatsApp", formulier: "แบบฟอร์มสั่งซื้อ (ภาษาดัตช์)", app: "สวัสดีค่ะ/ครับ สนใจเว็บไซต์ธีม:", voorwaardenKop: "เงื่อนไข",
    voorwaarden: [
      "ค่าบริการ €5,99 ต่อเดือน รวม VAT สำหรับเว็บไซต์และโฮสติ้งบน Vercel ชำระครั้งเดียว €71,88 ต่อ 12 เดือน ไม่สามารถจ่ายรายเดือนได้",
      "ราคาโปรมีผล 12 เดือน (ขั้นต่ำและสูงสุด 1 ปี) หลังจากนั้นเป็นราคาอื่น และยกเลิกได้รายปี",
      "ไม่รวมชื่อโดเมนและอีเมล เว็บไซต์อยู่บนที่อยู่ Vercel (yourname.vercel.app)",
      "การเชื่อมโดเมนทำได้ตามตกลง เมื่อคุณมีข้อมูลเข้าระบบที่ใช้งานได้และทำได้ราบรื่น หากยุ่งยาก เราอาจไม่ทำ หรือคิดค่าบริการ €65 ไม่รวม VAT (€78,65 รวม VAT) ต่อชั่วโมง",
      "รวมการอัปเดตเดือนละ 1 ครั้ง",
      "หากยกเลิกบริการ เว็บไซต์จะออฟไลน์ เราส่งสำเนาข้อความและรูปให้ได้เมื่อขอ",
      "เราขอสงวนสิทธิ์ในการรับหรือปฏิเสธคำขอ",
    ],
  },
  en: {
    lang: "en", actie: "Offer for private customers", kop: "Your own website, made for free", sub: "Pick the theme that fits you. We build the site, you only send photos and text.",
    per: "per month incl. VAT, hosting included, paid at once: €71.88 for 1 year", kies: "Choose a theme", meer: "More information", terug: "All themes", krijgt: "What you get",
    voorbeeld: "View the example site (in Dutch)", bestel: "Ask us on WhatsApp", formulier: "Order form (in Dutch)", app: "Hello, I am interested in the theme website:", voorwaardenKop: "Terms",
    voorwaarden: [
      "€5.99 per month incl. VAT for the website and hosting at Vercel, paid at once: €71.88 for 12 months. Monthly payment is not possible.",
      "The offer price applies for 12 months (minimum and maximum 1 year); after that a different price applies and you can cancel yearly.",
      "Domain name and email are not included. Your site runs on a Vercel address (yourname.vercel.app).",
      "Linking a domain name is by arrangement: only if you provide working login details and it goes smoothly. If it is troublesome, we do not do it, or charge €65 excl. VAT (€78.65 incl. VAT) per hour.",
      "One update per month is included.",
      "If you stop, the site goes offline. On request you receive a copy of your texts and photos.",
      "Every request is subject to our acceptance.",
    ],
  },
  zh: {
    lang: "zh-CN", actie: "个人客户优惠", kop: "专属网站，免费制作", sub: "选择适合您的主题。我们制作网站，您只需发来照片和文字。",
    per: "每月（含增值税，含网站托管），一次支付 €71.88（一年）", kies: "选择主题", meer: "了解详情", terug: "所有主题", krijgt: "您将获得",
    voorbeeld: "查看示例网站（荷兰语）", bestel: "通过 WhatsApp 咨询", formulier: "订购表格（荷兰语）", app: "您好，我对这个主题网站感兴趣：", voorwaardenKop: "条款",
    voorwaarden: [
      "网站及 Vercel 托管每月 €5.99（含增值税），须一次支付 12 个月共 €71.88，不支持按月付款。",
      "优惠价有效期 12 个月（最短和最长均为一年），之后价格另定，可按年取消。",
      "不含域名和邮箱。网站使用 Vercel 地址（yourname.vercel.app）。",
      "域名绑定需另行商议：仅当您提供可用的登录信息且过程顺利时。如有困难，我们可能不办理，或按每小时 €65（不含增值税，含税 €78.65）收费。",
      "每月包含一次内容更新。",
      "停止服务后网站下线。应您要求可提供文字和照片副本。",
      "我们保留是否接受申请的权利。",
    ],
  },
};

export const THEMA_TEKSTEN: Record<ThemaTaal, Record<string, Tekst>> = {
  th: {
    ...EXTRA_TEKSTEN.th,
    "cake-bakken-website": { naam: "อบเค้ก", intro: "ชอบทำขนมไหม รวมสูตร วิดีโอ และผลงานอบของคุณไว้บนเว็บไซต์ของคุณเอง", punten: ["สูตรพร้อมส่วนผสมและขั้นตอน", "วิดีโอและรูปขนาดใหญ่", "เปิดสาธารณะหรือใส่รหัสผ่านสำหรับครอบครัวและเพื่อน"] },
    "huis-te-koop-website": { naam: "เว็บไซต์ขายบ้าน", intro: "เว็บไซต์เฉพาะสำหรับบ้านที่คุณจะขาย พร้อมรูปและข้อมูลครบ", punten: ["รูปภาพและแปลนบ้าน", "ข้อมูลย่านที่อยู่อาศัย", "แบบฟอร์มนัดชมบ้าน", "QR โค้ดสำหรับป้ายหน้าบ้าน"] },
    "geboortesite-kind-0-tot-21": { naam: "เว็บแรกเกิดและการเติบโต", intro: "เก็บเรื่องราวของลูกตั้งแต่แรกเกิดจนอายุ 21 ปี", punten: ["ไทม์ไลน์รายสัปดาห์ รายเดือน และรายปี", "ป้องกันด้วยรหัสผ่านสำหรับครอบครัว", "มอบเว็บให้ลูกเมื่ออายุ 18 หรือ 21 ปี"] },
    "in-memoriam-website": { naam: "เว็บไซต์รำลึกถึงผู้จากไป", intro: "พื้นที่สงบ ไม่มีโฆษณา สำหรับระลึกถึงคนที่คุณรัก", punten: ["ข้อมูลพิธีศพและรายชื่อผู้ร่วมงาน", "เรื่องราวชีวิตและรูปภาพ", "ข้อความแสดงความเสียใจ", "ปฏิทินวันรำลึก"] },
    "huisdier-in-memoriam": { naam: "รำลึกถึงสัตว์เลี้ยง", intro: "พื้นที่รำลึกถึงน้องหมา น้องแมว ม้า หรือสัตว์เลี้ยงตัวอื่นที่คุณรัก", punten: ["รูปและเรื่องราวของน้อง", "ข้อความจากครอบครัวและเพื่อน", "เปิดสาธารณะหรือเฉพาะครอบครัว"] },
    "loterijpot-pagina": { naam: "หน้าเงินกองกลางลอตเตอรี่", intro: "บันทึกเงินกองกลางกับเพื่อนหรือเพื่อนร่วมงาน ใครจ่ายเท่าไร ได้รางวัลอะไร เป็นการทำบัญชีเท่านั้น ไม่ใช่การพนัน สำหรับผู้มีอายุ 18 ปีขึ้นไป", punten: ["รายชื่อผู้ร่วมและเงินที่ลง", "ผลการออกรางวัลและเงินที่ได้", "การแบ่งเงินอย่างโปร่งใส"] },
    "bruiloft-website": { naam: "เว็บไซต์งานแต่งงาน", intro: "การ์ดเชิญ การตอบรับ และรูปภาพ รวมไว้ในที่เดียว", punten: ["การ์ดเชิญออนไลน์พร้อมกำหนดการ", "แบบฟอร์มตอบรับเข้าร่วมงาน", "อัลบั้มรูปงานแต่ง"] },
    "verjaardag-jubileum-website": { naam: "วันเกิดหรือวันครบรอบ", intro: "สำหรับวันเกิดครบรอบสำคัญหรือครบรอบแต่งงาน 50 ปี", punten: ["คำเชิญและรายละเอียดงาน", "ตอบรับเข้าร่วมออนไลน์", "รูปเก่าและข้อความอวยพร"] },
    "reisblog-website": { naam: "บล็อกท่องเที่ยว", intro: "เล่าเส้นทาง รูปภาพ และเรื่องราวให้คนที่บ้านได้ติดตาม", punten: ["เส้นทางการเดินทาง", "รูปภาพและเรื่องเล่ารายวัน", "แชร์ลิงก์ให้ครอบครัวได้ง่าย"] },
  },
  en: {
    ...EXTRA_TEKSTEN.en,
    "cake-bakken-website": { naam: "Cake baking", intro: "Love baking? Put your recipes, videos and best bakes together on your own website.", punten: ["Recipes with ingredients and steps", "Large videos and photos", "Public, or password protected for family and friends"] },
    "huis-te-koop-website": { naam: "House for sale website", intro: "A website just for the home you are selling, with all photos and details.", punten: ["Photos and floor plan", "Information about the neighbourhood", "Viewing request form", "QR code for the sign outside"] },
    "geboortesite-kind-0-tot-21": { naam: "Birth and growing-up site", intro: "Keep your child's story from birth to age 21.", punten: ["Timeline by week, month and year", "Password protected for the family", "Hand the site to your child at 18 or 21"] },
    "in-memoriam-website": { naam: "In memoriam website", intro: "A quiet place without adverts to remember someone you love.", punten: ["Funeral details and attendance list", "Life story and photos", "Condolences", "Remembrance calendar"] },
    "huisdier-in-memoriam": { naam: "In memory of your pet", intro: "A place to remember your dog, cat, horse or other beloved pet.", punten: ["Photos and their story", "Messages from family and friends", "Public or family only"] },
    "loterijpot-pagina": { naam: "Lottery pool page", intro: "Keep track of a lottery pool with friends or colleagues: who paid and what was won. Administration only, not gambling; 18+.", punten: ["Participants and contributions", "Draws and winnings", "A clear and fair split"] },
    "bruiloft-website": { naam: "Wedding website", intro: "Invitation, RSVP and photos in one place.", punten: ["Online invitation with the programme", "RSVP form", "Wedding photo album"] },
    "verjaardag-jubileum-website": { naam: "Birthday or anniversary", intro: "For a milestone birthday or fifty years of marriage.", punten: ["Invitation and party details", "Online RSVP", "Old photos and messages"] },
    "reisblog-website": { naam: "Travel blog", intro: "Share your route, photos and stories with everyone at home.", punten: ["Your travel route", "Daily photos and stories", "One easy link for family"] },
  },
  zh: {
    ...EXTRA_TEKSTEN.zh,
    "cake-bakken-website": { naam: "烘焙蛋糕", intro: "喜欢烘焙吗？把您的食谱、视频和得意之作放在专属网站上。", punten: ["食谱（配料与步骤）", "大幅视频和照片", "公开展示，或用密码仅限亲友查看"] },
    "huis-te-koop-website": { naam: "售房网站", intro: "为您要出售的房子建立专属网站，照片和信息一应俱全。", punten: ["照片和户型图", "周边环境介绍", "预约看房表格", "门口招牌用二维码"] },
    "geboortesite-kind-0-tot-21": { naam: "出生与成长网站", intro: "记录孩子从出生到 21 岁的成长故事。", punten: ["按周、月、年的时间线", "密码保护，仅限家人", "孩子 18 或 21 岁时交给他们"] },
    "in-memoriam-website": { naam: "追思纪念网站", intro: "一个安静、没有广告的地方，缅怀您所爱的人。", punten: ["葬礼信息和出席登记", "生平故事和照片", "唁函留言", "纪念日历"] },
    "huisdier-in-memoriam": { naam: "宠物纪念网站", intro: "纪念您心爱的狗、猫、马或其他宠物。", punten: ["照片和它的故事", "亲友留言", "公开或仅限家人"] },
    "loterijpot-pagina": { naam: "彩票合买记录页", intro: "记录与朋友或同事的彩票合买：谁出了多少、中了什么。仅为记账，不是赌博；限 18 岁以上。", punten: ["参与者和出资", "开奖与奖金", "清晰公平的分配"] },
    "bruiloft-website": { naam: "婚礼网站", intro: "请柬、出席回复和照片集中在一处。", punten: ["带流程的在线请柬", "出席回复表格", "婚礼相册"] },
    "verjaardag-jubileum-website": { naam: "生日或周年庆", intro: "适合整岁大寿或金婚纪念。", punten: ["邀请函和聚会详情", "在线回复出席", "老照片和祝福"] },
    "reisblog-website": { naam: "旅行博客", intro: "把您的路线、照片和故事分享给家里人。", punten: ["旅行路线", "每日照片和故事", "一个链接分享给家人"] },
  },
};
