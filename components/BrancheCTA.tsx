import Link from "next/link";

type BrancheCTAProps = {
  branche: string;
};

export function BrancheCTA({ branche }: BrancheCTAProps) {
  return (
    <section className="border-t px-6 py-16 text-center" style={{ borderColor: "#DCE9FF", backgroundColor: "#EFF5FF" }}>
      <h2 className="font-sora mb-4 text-3xl font-black text-gray-900">Klaar om online te gaan?</h2>
      <p className="font-lato mx-auto mb-8 max-w-md text-gray-500">
        Vraag vandaag uw website aan. Online binnen 24 uur mogelijk.**
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href={`/contact?branche=${branche}`}
          className="font-lato rounded-xl px-8 py-4 font-black text-white transition hover:opacity-90"
          style={{ backgroundColor: "#0B4FD0" }}
        >
          Website aanvragen →
        </Link>
        <Link
          href={`/gratis-website-bij-hosting/aanvragen?branche=${branche}`}
          className="font-lato rounded-xl bg-[#FF9A3D] px-8 py-4 font-black text-gray-900 transition-colors hover:bg-[#B4EF00]"
        >
          Gratis website, eerste jaar € 99*
        </Link>
      </div>
      <p className="font-lato mt-6 text-xs text-gray-400">
        * Zie{" "}
        <Link href="/voorwaarden" className="hover:underline" style={{ color: "#0B4FD0" }}>
          voorwaarden
        </Link>{" "}
        · ** Bij tijdige aanlevering content en logo
      </p>
    </section>
  );
}

export default BrancheCTA;
