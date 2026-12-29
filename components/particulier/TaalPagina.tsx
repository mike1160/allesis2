import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import TaalKeuzeThema from "@/components/particulier/TaalKeuzeThema";
import { PARTICULIER_BESTEL, THEMAS, type Thema } from "@/lib/particulier";
import { THEMA_TEKSTEN, UI, type ThemaTaal } from "@/lib/particulier-talen";
import { fotograafUrl, fotoUrl } from "@/lib/fotos";

const KNOP = "font-lato inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-7 font-bold";
const appLink = (tekst: string) => `https://wa.me/31643057872?text=${encodeURIComponent(tekst)}`;

function Kop({ taal, titel, sub, slug }: { taal: ThemaTaal; titel: string; sub: string; slug?: string }) {
  const u = UI[taal];
  return (
    <section className="bg-gradient-to-br from-[#06195c] to-[#0b4fd0] px-6 pb-14 pt-32 text-white md:px-10">
      <div className="mx-auto max-w-5xl">
        <TaalKeuzeThema huidig={taal} slug={slug} />
        <p className="font-lato mt-8 text-sm font-bold uppercase tracking-[0.14em] text-sky-200">{u.actie}</p>
        <h1 className="font-sora mt-2 text-4xl font-bold md:text-5xl">{titel}</h1>
        <p className="font-lato mt-4 max-w-2xl text-lg text-blue-100">{sub}</p>
        <p className="font-sora mt-6 text-5xl font-extrabold">€5,99</p>
        <p className="font-lato text-blue-100">{u.per}</p>
      </div>
    </section>
  );
}

function Voorwaarden({ taal }: { taal: ThemaTaal }) {
  const u = UI[taal];
  return (
    <section id="voorwaarden" className="scroll-mt-28 bg-slate-50 px-6 py-14 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-sora text-2xl font-bold text-neutral-dark">{u.voorwaardenKop}</h2>
        <ul className="font-lato mt-5 list-disc space-y-2 pl-5 text-slate-700">{u.voorwaarden.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
    </section>
  );
}

function Foto({ t, alt }: { t: Thema; alt: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- eigen webp of Unsplash op maat */}
      <img src={fotoUrl(t.foto, 800)} alt={alt} loading="lazy" className="h-52 w-full object-cover" />
      {!t.foto.src && <a href={fotograafUrl(t.foto)} target="_blank" rel="noopener noreferrer" className="font-lato block px-4 pt-1 text-xs text-slate-500">{t.foto.fotograaf} / Unsplash</a>}
    </>
  );
}

export function TaalOverzicht({ taal }: { taal: ThemaTaal }) {
  const u = UI[taal];
  return (
    <main lang={u.lang} className="bg-white">
      <Kop taal={taal} titel={u.kop} sub={u.sub} />
      <section id="themas" className="scroll-mt-28 px-6 py-14 md:px-10">
        <h2 className="font-sora mx-auto max-w-5xl text-3xl font-bold text-neutral-dark">{u.kies}</h2>
        <ul className="mx-auto mt-8 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {THEMAS.map((t) => {
            const x = THEMA_TEKSTEN[taal][t.slug];
            if (!x) return null;
            return (
              <li key={t.slug} className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                <Foto t={t} alt={x.naam} />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-sora text-xl font-bold text-neutral-dark">{t.emoji} {x.naam}</h3>
                  <p className="font-lato mt-2 flex-1 text-slate-600">{x.intro}</p>
                  <Link href={`/${taal}/particulier/${t.slug}`} className={`${KNOP} mt-4 bg-[#0b4fd0] text-white`}>{u.meer} <ArrowRight className="h-4 w-4" aria-hidden /></Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <Voorwaarden taal={taal} />
    </main>
  );
}

export function TaalThema({ taal, thema }: { taal: ThemaTaal; thema: Thema }) {
  const u = UI[taal];
  const x = THEMA_TEKSTEN[taal][thema.slug];
  const voorbeeld = thema.voorbeeld.startsWith("/") ? thema.voorbeeld + (thema.slug === "cake-bakken-website" && taal !== "zh" ? `?taal=${taal}#recept` : "") : null;
  return (
    <main lang={u.lang} className="bg-white">
      <Kop taal={taal} titel={`${thema.emoji} ${x.naam}`} sub={x.intro} slug={thema.slug} />
      <section className="px-6 py-14 md:px-10">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-slate-200 pb-2"><Foto t={thema} alt={x.naam} /></div>
          <div>
            <h2 className="font-sora text-2xl font-bold text-neutral-dark">{u.krijgt}</h2>
            <ul className="font-lato mt-5 space-y-3 text-slate-700">
              {x.punten.map((p) => <li key={p} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-[#0b4fd0]" aria-hidden />{p}</li>)}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href={appLink(`${u.app} ${x.naam}`)} target="_blank" rel="noopener noreferrer" className={`${KNOP} bg-[#0f7a3d] text-white`}>{u.bestel}</a>
              <Link href={PARTICULIER_BESTEL(thema.naam)} className={`${KNOP} border-2 border-[#0b4fd0] text-[#0b4fd0]`}>{u.formulier}</Link>
              {voorbeeld && <Link href={voorbeeld} className="font-lato text-center font-bold text-[#0b4fd0] underline">{u.voorbeeld}</Link>}
              <Link href={`/${taal}/particulier`} className="font-lato text-center text-slate-600 underline">{u.terug}</Link>
            </div>
          </div>
        </div>
      </section>
      <Voorwaarden taal={taal} />
    </main>
  );
}
