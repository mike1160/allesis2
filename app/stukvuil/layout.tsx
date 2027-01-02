import { Bagel_Fat_One, Schibsted_Grotesk } from "next/font/google";
import "./stukvuil.css";

const bagel = Bagel_Fat_One({ subsets: ["latin"], weight: "400", variable: "--ff-bagel", display: "swap" });
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], variable: "--ff-schibsted", display: "swap" });

export default function StukVuilLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${bagel.variable} ${schibsted.variable}`}>{children}</div>;
}
