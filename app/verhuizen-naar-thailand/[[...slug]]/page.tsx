import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { datumsVan } from "@/lib/pagina-datums";
import { SITE_URL } from "@/lib/seo-config";
import { bronnenHtml, DATUM, DATUM_ISO, faqLd, hulpblok, MENU, PAD, THAILAND_PAGINAS, vragenHtml, type ThailandPagina } from "@/lib/thailand-huisdier";
import Planner from "../Planner";
import "../thailand.css";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return THAILAND_PAGINAS.map((p) => ({ slug: p.slug ? [p.slug] : [] }));
}

const vind = async (params: Props["params"]) => {
  const slug = ((await params).slug ?? []).join("/");
  return THAILAND_PAGINAS.find((p) => p.slug === slug);
};
const urlVan = (p: ThailandPagina) => `${SITE_URL}${PAD}${p.slug ? `/${p.slug}` : ""}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await vind(params);
  if (!p) return {};
  const images = [`${SITE_URL}/thailand-huisdier/og.jpg`];
  return {
    title: { absolute: p.titel },
    description: p.desc,
    keywords: ["verhuizen naar Thailand", "hond meenemen naar Thailand", "kat meenemen naar Thailand", "emigreren met huisdier"],
    alternates: { canonical: urlVan(p) },
    openGraph: { title: p.titel, description: p.desc, url: urlVan(p), type: p.artikel ? "article" : "website", locale: "nl_NL", images },
    twitter: { card: "summary_large_image", title: p.titel, description: p.desc, images },
  };
}

export default async function ThailandPagina({ params }: Props) {
  const p = await vind(params);
  if (!p) notFound();

  const organisatie = { "@id": `${SITE_URL}/#organization` };
  const graph: object[] = [];
  if (p.artikel) graph.push({ "@type": "Article", headline: p.h1, description: p.desc, datePublished: datumsVan(`${PAD}/${p.slug}`)?.gepubliceerd ?? DATUM_ISO, dateModified: DATUM_ISO, inLanguage: "nl", mainEntityOfPage: urlVan(p), image: `${SITE_URL}/thailand-huisdier/${p.img![0]}-1600.webp`, author: organisatie, publisher: organisatie });
  if (p.vragen) graph.push(faqLd(p.vragen));
  if (p.dienst) graph.push({ "@type": "Service", name: "Begeleiding bij verhuizen naar Thailand met huisdier", serviceType: "Verhuisbegeleiding met huisdier", areaServed: ["Nederland", "Thailand"], provider: organisatie, url: urlVan(p) });

  const foto = p.img?.[0];
  return (
    <div className="mnt">
      {graph.length ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} /> : null}
      <nav className="subnav" aria-label="Verhuizen naar Thailand">
        <div className="in">
          {[["", "Planning"] as [string, string], ...MENU].map(([s, n]) => (
            <Link key={s} href={s ? `${PAD}/${s}` : PAD} aria-current={s === p.slug ? "page" : undefined}>{n}</Link>
          ))}
        </div>
      </nav>
      {p.artikel ? (
        <>
          <article className="in sec artikel">
            <h1>{p.h1}</h1>
            <p className="datum">Bijgewerkt op <time dateTime={DATUM_ISO}>{DATUM}</time></p>
            <div className="kort"><p><b>Kort antwoord.</b> {p.kort}</p></div>
            <div className="foto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/thailand-huisdier/${foto}-800.webp`} srcSet={`/thailand-huisdier/${foto}-800.webp 800w, /thailand-huisdier/${foto}-1600.webp 1600w`} sizes="(min-width:800px) 760px, 92vw" width={800} height={450} alt={p.img![1]} />
            </div>
            <div dangerouslySetInnerHTML={{ __html: p.body + (p.vragen ? vragenHtml(p.vragen) : "") + bronnenHtml(p.bron ?? []) }} />
          </article>
          <div dangerouslySetInnerHTML={{ __html: hulpblok(p.dier ?? "huisdier") }} />
        </>
      ) : (
        <div dangerouslySetInnerHTML={{ __html: p.body }} />
      )}
      {p.planner ? <Planner /> : null}
      <p className="in let">Allesis is geen dierenarts en geen overheidsinstantie. De regels van de Thaise overheid, de NVWA en je luchtvaartmaatschappij gaan altijd voor.</p>
    </div>
  );
}
