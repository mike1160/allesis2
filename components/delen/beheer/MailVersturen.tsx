"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { stuur } from "@/components/delen/meet";
import { KNOP, KNOP_STIL } from "@/components/delen/stijl";

export default function MailVersturen({ maand, nog }: { maand: string; nog: number }) {
  const router = useRouter();
  const [bezig, setBezig] = useState(false);
  const [zeker, setZeker] = useState(false);
  const [bericht, setBericht] = useState("");
  async function doe(body: object, klaar: (r: { verstuurd?: number; klaar?: boolean }) => string) {
    setBezig(true); setBericht("");
    const r = await stuur<{ verstuurd?: number; klaar?: boolean }>("beheer", body);
    setBezig(false); setZeker(false);
    setBericht(r.ok ? klaar(r) : r.fout);
    router.refresh();
  }
  return (
    <div className="font-lato mt-5">
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={bezig} onClick={() => doe({ actie: "mail_proef" }, () => "De proefmail is naar jouw adres gestuurd.")} className={KNOP_STIL}>Stuur mij een proefmail</button>
        {nog > 0 && (zeker
          ? <><button type="button" disabled={bezig} onClick={() => doe({ actie: "mail_versturen", maand }, (r) => `${r.verstuurd} verstuurd.${r.klaar ? "" : " Nog niet iedereen. Druk nog een keer."}`)} className={KNOP}>{bezig ? "Versturen…" : `Ja, verstuur naar ${nog}`}</button><button type="button" disabled={bezig} onClick={() => setZeker(false)} className={KNOP_STIL}>Toch niet</button></>
          : <button type="button" onClick={() => setZeker(true)} className={KNOP}>Verstuur de mail van deze maand</button>)}
      </div>
      <p role="status" className="mt-3 font-bold text-[#0b1220]">{bericht}</p>
    </div>
  );
}
