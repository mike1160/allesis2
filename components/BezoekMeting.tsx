"use client";
import { Analytics } from "@vercel/analytics/next";

/** Vercel Analytics, behalve op Allesis Delen en het beheer ervan: daar tellen we alleen zelf, per dag en zonder bezoekersgegevens. */
export default function BezoekMeting() {
  return <Analytics beforeSend={(e) => (/^\/(admin\/)?delen(\/|$)/.test(new URL(e.url).pathname) ? null : e)} />;
}
