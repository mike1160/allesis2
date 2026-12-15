"use client";
import { useEffect } from "react";
import { meet } from "@/components/delen/meet";
import type { MeetRoute } from "@/lib/delen/stappen";

export default function MeetBezoek({ route }: { route: MeetRoute }) {
  useEffect(() => meet(route, "bezoek"), [route]);
  return null;
}
