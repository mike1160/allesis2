"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { Tekst } from "@/lib/thailand-pakket/type";

type Mail = { onderwerp: string; tekst: string };
export type PakketData = {
  ref: string; sig: string; taal: string; datum: string; min: string; hond: boolean; vracht: boolean; voor: string;
  rijen: { id: string; wanneer: string; laat: boolean; kop: string; tekst: string }[];
  prikken: [string, string][];
  haven: { naam: string; mail: string; cc: string };
  formulier: string; eisen: string; formulierStappen: string[];
  overheid: { instantie: string; mail?: string; url?: string; intro: string; termijn: string; dier: string; extra: string };
  blad: { regels: string[]; soort: string; van: string; datum: string; vervoer: string };
  mailThai: Mail; mailVlieg: Mail;
  brieven: { taal: string; naam: string; overOnderwerp: string; over: string; artsOnderwerp: string; arts: string }[];
  aankomst: string; zinnen: string[]; terug: string[]; lintworm: boolean; hulp: string; wa: string;
  bronnen: [string, string][]; nagekeken: string; talen: [string, string][];
};

type Veld = keyof Tekst["veld"];
const VELDEN: Veld[] = ["eigenaar", "telefoon", "adres", "adresTh", "naam", "ras", "geslacht", "geboren", "kleur", "chip", "vluchtnr"];

/** Zet ingevulde gegevens in een mail; wat nog leeg is wordt een streepje om zelf in te vullen. */
const vul = (s: string, g: Partial<Record<Veld, string>>) => s.replace(/\{(\w+)\}/g, (_, k: Veld) => g[k]?.trim() || "____");

function MailBlok({ titel, aan, cc, mail, t, uitleg, kop }: { titel: string; aan?: string; cc?: string; mail: Mail; t: Tekst; uitleg?: string; kop?: ReactNode }) {
  const [klaar, setKlaar] = useState(false);
  const kopieer = async () => {
    try {
      await navigator.clipboard.writeText(`${mail.onderwerp}\n\n${mail.tekst}`);
      setKlaar(true);
      setTimeout(() => setKlaar(false), 2500);
    } catch {}
  };
  return (
    <details className="mailtje">
      <summary>{titel}</summary>
      {kop}
      {uitleg ? <p className="klein">{uitleg}</p> : null}
      {aan ? <p className="aan"><a href={`mailto:${aan}`}>{aan}</a>{cc ? ` · cc ${cc}` : ""}</p> : null}
      <pre><b>{mail.onderwerp}</b>{`\n\n${mail.tekst}`}</pre>
      <button type="button" className="knop geen-print" onClick={() => void kopieer()}>{klaar ? t.gekopieerd : t.kopieer}</button>
    </details>
  );
}

const Lijst = ({ x }: { x: string[] }) => <ul>{x.map((r) => <li key={r}>{r}</li>)}</ul>;

export default function PakketInhoud({ t, d }: { t: Tekst; d: PakketData }) {
  const [af, setAf] = useState<string[]>([]);
  const [g, setG] = useState<Partial<Record<Veld, string>>>({});
  const [brief, setBrief] = useState(0);
  const sleutel = `thailand-pakket-${d.ref}`;

  useEffect(() => {
    try {
      const x = JSON.parse(localStorage.getItem(sleutel) ?? "{}") as { af?: string[]; g?: typeof g };
      // eslint-disable-next-line react-hooks/set-state-in-effect -- opgeslagen gegevens bestaan alleen in de browser
      if (x.af) setAf(x.af);
      if (x.g) setG(x.g);
    } catch {}
  }, [sleutel]);

  // Bij printen alles openklappen, daarna terug zoals het was.
  useEffect(() => {
    let dicht: HTMLDetailsElement[] = [];
    const voor = () => { dicht = [...document.querySelectorAll<HTMLDetailsElement>(".tp details:not([open])")]; dicht.forEach((x) => { x.open = true; }); };
    const na = () => dicht.forEach((x) => { x.open = false; });
    window.addEventListener("beforeprint", voor);
    window.addEventListener("afterprint", na);
    return () => { window.removeEventListener("beforeprint", voor); window.removeEventListener("afterprint", na); };
  }, []);

  const bewaar = (nAf: string[], nG: typeof g) => {
    setAf(nAf);
    setG(nG);
    try { localStorage.setItem(sleutel, JSON.stringify({ af: nAf, g: nG })); } catch {}
  };
  const vm = (m: Mail): Mail => ({ onderwerp: vul(m.onderwerp, g), tekst: vul(m.tekst, g) });
  const link = `?r=${d.ref}&s=${d.sig}&taal=${d.taal}&d=${d.datum}`;
  const b = d.brieven[brief] ?? d.brieven[0];
  const briefKeus = d.brieven.length > 1 ? (
    <p className="acties geen-print" style={{ marginTop: 0 }}>{d.brieven.map((x, i) => <button key={x.taal} type="button" className="knop" aria-pressed={i === brief} style={i === brief ? undefined : { background: "#5b6472" }} onClick={() => setBrief(i)}>{x.naam}</button>)}</p>
  ) : null;

  const delen: [string, string, ReactNode][] = [
    ["plan", t.planTitel, <>
      <p>{t.planIntro}</p>
      {d.rijen.some((r) => r.laat && !af.includes(r.id)) ? <p className="krap"><b>{t.krap}</b></p> : null}
      {d.rijen.map((r) => {
        const isAf = af.includes(r.id);
        return (
          <div key={r.id} className={`stap${isAf ? " af" : ""}`}>
            <input type="checkbox" id={`stap-${r.id}`} checked={isAf} onChange={() => bewaar(isAf ? af.filter((x) => x !== r.id) : [...af, r.id], g)} />
            <div>
              <p className={`w${r.laat && !isAf ? " laat" : ""}`}>{r.wanneer}{isAf ? ` · ${t.klaar}` : r.laat ? ` · ${t.laat}` : ""}</p>
              <label htmlFor={`stap-${r.id}`}>{r.kop}</label>
              <p>{r.tekst}</p>
            </div>
          </div>
        );
      })}
    </>],
    ["gegevens", t.gegTitel, <>
      <p>{t.gegIntro}</p>
      <div className="geg">
        {VELDEN.map((v) => (
          <label key={v}>{t.veld[v]}
            <input value={g[v] ?? ""} onChange={(e) => bewaar(af, { ...g, [v]: e.target.value })} autoComplete="off" inputMode={v === "chip" ? "numeric" : v === "telefoon" ? "tel" : undefined} maxLength={v === "chip" ? 20 : 200} />
          </label>
        ))}
      </div>
    </>],
    ["dier", t.dierTitel, <>
      <p>{t.dierIntro}</p>
      <div className="tab"><table><thead><tr><th>{t.prikKop}</th><th>{t.eisKop}</th></tr></thead><tbody>{d.prikken.map(([n, e]) => <tr key={n}><td><b>{n}</b></td><td>{e}</td></tr>)}</tbody></table></div>
      <Lijst x={t.dierRegels} />
    </>],
    ["vergunning", t.vergTitel, <>
      <p>{t.vergIntro}</p>
      <p><b>{d.haven.naam}</b><br /><a href={`mailto:${d.haven.mail}`}>{d.haven.mail}</a>{d.haven.cc ? ` · cc ${d.haven.cc}` : ""}</p>
      <Lijst x={t.vergMee} />
      <p><a className="knop" href={d.formulier} target="_blank" rel="noopener">{t.formulier}</a></p>
      <h3>{t.formulierTitel}</h3>
      <ol>{d.formulierStappen.map((s) => <li key={s}>{s}</li>)}</ol>
    </>],
    ["overheid", t.overTitel, <>
      <p>{d.overheid.intro}</p>
      <p><b>{d.overheid.termijn}</b> {d.overheid.dier}</p>
      <p>{d.overheid.extra}</p>
      {d.overheid.mail ? <p>{t.contact}: <a href={`mailto:${d.overheid.mail}`}>{d.overheid.mail}</a></p> : null}
      {d.overheid.url ? <p>{t.website}: <a href={d.overheid.url} target="_blank" rel="noopener" style={{ overflowWrap: "anywhere" }}>{d.overheid.url.replace(/^https:\/\//, "")}</a></p> : null}
    </>],
    ["verklaring", t.verklTitel, <>
      <p>{t.verklIntro}</p>
      <div className="blad" lang="en">
        <h3>Data sheet for the veterinary health certificate (Thailand)</h3>
        <table><tbody>
          {([["Species / number", `${d.blad.soort} / 1`], ["Name", g.naam], ["Breed", g.ras], ["Sex", g.geslacht], ["Date of birth", g.geboren], ["Colour", g.kleur], ["Microchip number", g.chip], ["Owner", g.eigenaar], ["Address", g.adres], ["Address in Thailand", g.adresTh], ["Country of departure", d.blad.van], ["Departure date", d.blad.datum], ["Airport of arrival", d.haven.naam], ["Transport", d.blad.vervoer], ["Flight number", g.vluchtnr]] as [string, string | undefined][]).map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v?.trim() || "____"}</td></tr>)}
        </tbody></table>
        <h3 style={{ marginTop: "1.4rem" }}>What Thailand wants to see on the certificate</h3>
        <ul>{d.blad.regels.map((r) => <li key={r}><span>{r}</span></li>)}</ul>
        <p className="klein">Summary of the requirements of the Thai Department of Livestock Development. Not an official certificate. Original: <a href={d.eisen} target="_blank" rel="noopener">image.mfa.go.th (PDF)</a></p>
      </div>
    </>],
    ["mails", t.mailTitel, <>
      <p>{t.mailIntro}</p>
      <MailBlok t={t} titel={t.mailThai} aan={d.haven.mail} cc={d.haven.cc} mail={vm(d.mailThai)} uitleg={t.mailTaal} />
      <MailBlok t={t} titel={t.mailOver.replace("{instantie}", d.overheid.instantie)} aan={d.overheid.mail} mail={vm({ onderwerp: b.overOnderwerp, tekst: b.over })} uitleg={t.mailTaal} kop={briefKeus} />
      <MailBlok t={t} titel={t.mailArts} mail={vm({ onderwerp: b.artsOnderwerp, tekst: b.arts })} uitleg={t.mailTaal} kop={briefKeus} />
      <MailBlok t={t} titel={t.mailVlieg} mail={vm(d.mailVlieg)} uitleg={t.mailTaal} />
    </>],
    ["vlucht", t.vliegTitel, <>
      {d.vracht ? <p><b>{t.vrachtTekst}</b></p> : null}
      <Lijst x={t.vlieg} />
      <p>{t.snuit}</p>
      {d.vracht ? null : <>
        <p>{t.vliegKlm}</p>
        <div className="tab"><table><thead><tr>{t.klmKop.map((k) => <th key={k}>{k}</th>)}</tr></thead><tbody><tr><td>{t.cabine}</td><td>8 kg</td><td>46 × 28 × 24 cm</td></tr><tr><td>{t.ruim}</td><td>75 kg</td><td>122 × 81 × 89 cm</td></tr></tbody></table></div>
      </>}
    </>],
    ["aankomst", t.aanTitel, <>
      <p><b>{d.aankomst}</b></p>
      <ol>{t.aan.map((s) => <li key={s}>{s}</li>)}</ol>
      <h3>{t.tasTitel}</h3><Lijst x={t.tas} />
      <h3>{t.kaartTitel}</h3><p>{t.kaartIntro}</p>
      <ul className="kaartje">{d.zinnen.map((z, i) => <li key={z}><b lang="th">{z}</b>{t.kaart[i]}</li>)}</ul>
    </>],
    ["kosten", t.kostTitel, <div key="kosten" className="tab"><table><tbody>{t.kost.map(([n, p]) => <tr key={n}><td>{n}</td><td><b>{p}</b></td></tr>)}</tbody></table></div>],
    ["terug", t.terugTitel, <div key="terug"><Lijst x={d.terug} />{d.lintworm ? <p>{t.lintworm}</p> : null}</div>],
    ["let-op", t.onzekerTitel, <>{t.onzeker.map(([k, x]) => <div key={k}><h3>{k}</h3><p>{x}</p></div>)}</>],
    ["hulp", t.hulpTitel, <>
      <p>{d.hulp}</p>
      <div className="acties geen-print"><a className="knop" href={`mailto:info@allesis.nl?subject=${encodeURIComponent(d.ref)}`}>{t.hulpMail}</a><a className="knop" href={d.wa}>{t.hulpWa}</a></div>
    </>],
    ["bronnen", t.bronnen, <>
      <ul>{d.bronnen.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noopener">{n}</a></li>)}</ul>
      <p className="klein">{d.nagekeken} {t.disclaimer}</p>
    </>],
  ];

  return (
    <div className="mnt tp" lang={d.taal}>
      <div className="pkop"><div className="in">
        <p className="ref">{d.ref}</p>
        <h1>{t.pTitel}</h1>
        <p className="voor">{d.voor}</p>
        <div className="acties geen-print">
          <button type="button" className="knop licht" onClick={() => window.print()}>{t.print}</button>
          <a className="knop rand" href={`/verhuizen-naar-thailand/pakket/agenda${link}`}>{t.agenda}</a>
        </div>
        <form method="get" className="wissel geen-print">
          <input type="hidden" name="r" value={d.ref} /><input type="hidden" name="s" value={d.sig} />
          <div><label htmlFor="w-d">{t.datumWijzig}</label><input id="w-d" type="date" name="d" defaultValue={d.datum} min={d.min} required /></div>
          <div><label htmlFor="w-t">{t.talen}</label><select id="w-t" name="taal" defaultValue={d.taal}>{d.talen.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select></div>
          <button className="knop rand">{t.datumKnop}</button>
        </form>
      </div></div>
      <div className="in pgrid">
        <nav className="toc" aria-label={t.inhoud}><p>{t.inhoud}</p><ol>{delen.map(([id, titel]) => <li key={id}><a href={`#${id}`}>{titel}</a></li>)}</ol></nav>
        <div style={{ minWidth: 0 }}>{delen.map(([id, titel, x]) => <section key={id} id={id} className="deel"><h2>{titel}</h2>{x}</section>)}</div>
      </div>
    </div>
  );
}
