/** De manieren om iets te delen, in de volgorde waarin we ze laten zien: de kleinste stap eerst. */
export const ROUTES: { pad: string; naam: string; kort: string; duur: string }[] = [
  { pad: "/delen/tip", naam: "Eén tip", kort: "Hooguit 280 tekens, we geven je een begin", duur: "Ongeveer een minuut" },
  { pad: "/delen/verhaal", naam: "Vertel het aan Allesis", kort: "Wij vragen, jij vertelt. Daarna staat er een tekst", duur: "Vijf tot tien minuten" },
  { pad: "/delen/brief", naam: "Brief aan mijn jongere zelf", kort: "Wat zou je jezelf van 5 jaar geleden vertellen?", duur: "Vijf tot tien minuten" },
  { pad: "/delen/wijsheid", naam: "Wat ik wou dat ik wist", kort: "Vier stukjes: de situatie, de fout, de les en de tip", duur: "Ongeveer vijf minuten" },
  { pad: "/delen/inspreken", naam: "Inspreken", kort: "Praat, je browser typt mee. We bewaren geen geluid", duur: "Zo lang als je praat" },
  { pad: "/delen/vragen", naam: "Vraag en antwoord", kort: "Stel zonder naam een vraag, of help iemand met een antwoord", duur: "Een paar minuten" },
];
