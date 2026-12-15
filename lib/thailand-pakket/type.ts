/** Alle teksten van het pakket in één taal. Plaatshouders tussen {accolades} vult `vul()` in. */
export type Paar = [kop: string, tekst: string];
export type Tekst = {
  locale: string;
  naamTaal: string;
  /* bestelpagina */
  metaTitel: string; metaTekst: string;
  h1: string; lead: string; prijsRegel: string; knopBestel: string;
  krijgTitel: string; krijg: Paar[];
  hoeTitel: string; hoe: string[];
  waaromTitel: string; waarom: string;
  vragenTitel: string; vragen: Paar[];
  formTitel: string; dier: string; hond: string; kat: string; land: string; anderLand: string; datum: string; datumHulp: string;
  luchthaven: string; manier: string; mee: string; vracht: string; email: string; emailHulp: string;
  akkoord: string; betaal: string; fout: string; foutDatum: string; foutBetaal: string;
  andersTitel: string; anders: string; andersKnop: string; andersWa: string;
  nietTitel: string; niet: string[];
  nagekeken: string; bronnen: string; disclaimer: string; talen: string;
  /* wachten en mislukt */
  bezig: string; bezigTekst: string; mislukt: string; misluktTekst: string; opnieuw: string; ongeldig: string;
  /* het pakket */
  pTitel: string; pVoor: string; print: string; agenda: string; inhoud: string; datumWijzig: string; datumKnop: string;
  planTitel: string; planIntro: string; laat: string; krap: string; klaar: string;
  stap: {
    start: Paar; vlucht: Paar; overheid: Paar; inenten: Paar; vergunning: Paar; verklaring: Paar; vertrek: Paar;
  };
  rond: string; uiterlijk: string; tussen: string;
  gegTitel: string; gegIntro: string;
  veld: { eigenaar: string; telefoon: string; adres: string; adresTh: string; naam: string; ras: string; geslacht: string; geboren: string; kleur: string; chip: string; vluchtnr: string };
  dierTitel: string; dierIntro: string; prikKop: string; eisKop: string;
  prik: { rabies: string; ziekte: string; hepatitis: string; parvo: string; lepto: string; katziekte: string };
  prikEis: string; leptoEis: string; dierRegels: string[];
  vergTitel: string; vergIntro: string; vergMee: string[]; formulier: string; formulierTitel: string; formulierStappen: string[];
  overTitel: string; overIntro: string; overTermijn: string; overGeenTermijn: string; dierMee: string; dierThuis: string; dierVraag: string;
  extra: { NL: string; BE: string; DE: string; AT: string; FR: string; GB: string; SE: string; DK: string; NO: string; XX: string };
  verklTitel: string; verklIntro: string; contact: string; website: string;
  mailTitel: string; mailIntro: string; mailThai: string; mailOver: string; mailArts: string; mailVlieg: string; kopieer: string; gekopieerd: string; mailTaal: string;
  vliegTitel: string; vlieg: string[]; vliegKlm: string; klmKop: [string, string, string]; cabine: string; ruim: string; snuit: string; vrachtTekst: string;
  aanTitel: string; aanBkk: string; aanVracht: string; aanHkt: string; aan: string[];
  tasTitel: string; tas: string[];
  kaartTitel: string; kaartIntro: string; kaart: [string, string, string, string, string];
  kostTitel: string; kost: Paar[];
  terugTitel: string; terugEu: string[]; terugGb: string[]; lintworm: string;
  onzekerTitel: string; onzeker: Paar[];
  hulpTitel: string; hulp: string; hulpMail: string; hulpWa: string;
  /* mails die de koper zelf verstuurt, in deze taal */
  brief: { overOnderwerp: string; over: string; artsOnderwerp: string; arts: string };
  /* e-mail van ons */
  post: { onderwerp: string; hallo: string; tekst: string; knop: string; bewaar: string; afstand: string; factuur: string; groet: string };
};
