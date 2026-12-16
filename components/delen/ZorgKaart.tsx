/** Hulp bij gedachten aan zelfdoding. Rustig, direct en met nummers die je kunt aantikken. */
export default function ZorgKaart({ kort = false }: { kort?: boolean }) {
  return (
    <div className="rounded-2xl border-2 border-primary/40 bg-[#EFF5FF] p-5 md:p-6" role="status">
      <p className="font-sora text-lg font-bold text-[#0b1220]">Gaat het wel met je?</p>
      <p className="font-lato mt-2 leading-relaxed text-slate-700">
        {kort ? "We lezen iets waar we van schrikken. " : ""}Denk je aan zelfdoding, of maak je je zorgen om iemand? Je kunt nu met iemand praten. Gratis, en zonder je naam te noemen.
      </p>
      <ul className="font-lato mt-4 space-y-3 text-[#0b1220]">
        <li>
          <a href="tel:113" className="inline-flex min-h-[48px] items-center rounded-xl bg-primary px-5 font-bold text-white hover:bg-primary-dark">Bel 113</a>{" "}
          <span className="ml-1 text-slate-700">of gratis 0800-0113, dag en nacht. Chatten kan op <a className="font-bold text-primary underline" href="https://www.113.nl" target="_blank" rel="noopener noreferrer">113.nl</a>.</span>
        </li>
        <li className="text-slate-700">Liever praten over andere zorgen? Dat kan bij MIND Korrelatie, via <a className="font-bold text-primary underline" href="https://mind.nl" target="_blank" rel="noopener noreferrer">mind.nl</a>.</li>
        <li className="text-slate-700">Is er nu direct gevaar? Bel 112.</li>
      </ul>
    </div>
  );
}
