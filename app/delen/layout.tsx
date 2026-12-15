import { notFound } from "next/navigation";
import { delenAan } from "@/lib/delen/aan";

export default function DelenLayout({ children }: { children: React.ReactNode }) {
  if (!delenAan()) notFound();
  return children;
}
