import Image from "next/image";
import { BLUR_DATA_URL } from "@/lib/image-placeholders";
import type { KlantCase } from "@/lib/klantcases";

/** Kaart van een opgeleverde website, linkt naar de live site. */
export default function CaseKaart({ c, sizes }: { c: KlantCase; sizes: string }) {
  return (
    <a
      href={c.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200 bg-slate-100">
        <Image
          src={c.foto}
          alt={`Website van ${c.naam}, ${c.branche.toLowerCase()} in ${c.plaats}`}
          fill
          sizes={sizes}
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5">
        <p className="font-sora font-bold text-[#0b1220]">{c.naam}</p>
        <p className="font-lato text-sm text-slate-500">{c.branche}</p>
      </div>
    </a>
  );
}
