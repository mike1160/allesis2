import Link from "next/link";

export default function Kruimels({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="Kruimelpad" className="font-lato mb-6 text-base text-slate-600">
      <ol className="flex flex-wrap items-center gap-x-2">
        {([["Delen", "/delen"], ...items] as [string, string][]).map(([naam, pad], i) => (
          <li key={pad} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            <Link href={pad} className="inline-flex min-h-[44px] items-center underline-offset-4 hover:underline">{naam}</Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
