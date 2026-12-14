"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/** Vraagt de status een paar keer opnieuw op zolang ING de betaling nog verwerkt. */
export default function Herladen({ pogingen = 8, interval = 3000 }: { pogingen?: number; interval?: number }) {
  const router = useRouter();
  useEffect(() => {
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      router.refresh();
      if (n >= pogingen) clearInterval(t);
    }, interval);
    return () => clearInterval(t);
  }, [router, pogingen, interval]);
  return null;
}
