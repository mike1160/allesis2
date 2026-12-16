"use client";
import { useEffect } from "react";

type MetBeleid = Document & { featurePolicy?: { allowsFeature: (f: string) => boolean } };

/**
 * De site staat de microfoon alleen op deze pagina toe. Wie via een link binnenkomt, heeft nog het beleid van de
 * vorige pagina: dan één keer echt laden. Op dat moment is er nog niets ingevuld.
 */
export default function MicrofoonBeleid() {
  useEffect(() => {
    const beleid = (document as MetBeleid).featurePolicy;
    if (!beleid || beleid.allowsFeature("microphone")) return;
    const u = new URL(location.href);
    if (u.searchParams.has("mic")) return; // al geprobeerd: niet blijven herladen
    u.searchParams.set("mic", "1");
    location.replace(u);
  }, []);
  return null;
}
