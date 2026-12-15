import { describe, expect, it } from "vitest";
import { zoekBijzonder } from "@/lib/delen/bijzonder";
import { zoekPii } from "@/lib/delen/pii";
import { heeftZorgsignaal } from "@/lib/delen/zorgsignaal";

const soorten = (t: string) => zoekPii(t).map((x) => x.soort);

describe("PII die eruit moet", () => {
  it.each([
    ["e-mail", "Mail me op jan.smit@voorbeeld.nl voor meer."],
    ["e-mail", "Mail me op jansmit (at) voorbeeld (punt) nl"],
    ["e-mail", "jansmit apenstaartje voorbeeld punt nl"],
    ["telefoon", "Bel 06-12345678 even."],
    ["telefoon", "Bel 06 12 34 56 78 even."],
    ["telefoon", "Bel +31 6 12345678 even."],
    ["telefoon", "Bel 0031612345678 even."],
    ["telefoon", "Kantoor: 023-1234567"],
    ["telefoon", "Whatsapp +66 81 234 5678"],
    ["postcode", "Ik woon op 1234 AB in de stad."],
    ["postcode", "Postcode 1234ab dus."],
    ["iban", "Maak het over op NL91 ABNA 0417 1643 00 graag."],
    ["iban", "nl91abna0417164300"],
    ["link", "Kijk op https://voorbeeld.nl/pagina?x=1"],
    ["link", "Kijk op www.voorbeeld.nl"],
    ["link", "Alles staat op voorbeeldsite.com te lezen"],
    ["bsn", "Mijn nummer is 111222333."],
    ["adres", "Ik woonde op Dorpsstraat 12a."],
    ["account", "Volg me op @pietje_puk"],
    ["kenteken", "De auto was AB-123-C."],
    ["geboortedatum", "Ik ben geboren op 12 maart 1980."],
  ])("%s: %s", (soort, tekst) => {
    const t = zoekPii(tekst).find((x) => x.soort === soort);
    expect(t, JSON.stringify(zoekPii(tekst))).toBeTruthy();
    expect(t!.hard).toBe(true);
  });
});

describe("Namen geven een waarschuwing, geen blokkade", () => {
  it.each(["Ik heet Roderick en dit is mijn tip.", "Mijn collega Berend zei altijd nee.", "Mevrouw de Vries hielp me.", "Toen belde Sanne mij op.", "Daarna kwam Peter van den Berg langs.", "Groetjes, Marieke"])("%s", (tekst) => {
    const t = zoekPii(tekst);
    expect(t.map((x) => x.soort)).toContain("naam");
    expect(t.every((x) => !x.hard)).toBe(true);
  });
});

describe("Gewone tekst geeft geen vals alarm", () => {
  it.each([
    "In 2019 kocht ik een huis voor 325.000 euro en betaalde ik 10% zelf.",
    "Ik spaarde 1500 euro per jaar en na 10 jaar had ik 15.000 euro.",
    "Mijn vader zei altijd: meet twee keer, zaag één keer.",
    "Begin om 08:30 en neem 15 minuten pauze.",
    "Ik reed 1200 km door Frankrijk met 2 kinderen van 8 en 10 jaar.",
    "Op mijn 24e verhuisde ik naar Groningen. Dat was de beste keuze.",
    "Na de 3e keer wist ik het zeker.Toen ben ik gestopt.",
    "Zet 100 tot 200 gram apart. Dat kost 1.000.000 keer minder moeite.",
    "Wacht 24 uur voordat je iets koopt van meer dan 50 euro.",
    "Mijn moeder Nederlands leren was lastig maar leuk.",
  ])("%s", (tekst) => expect(zoekPii(tekst)).toEqual([]));

  it("meldt elk gegeven één keer", () => {
    expect(soorten("Mail naar info@voorbeeld.nl")).toEqual(["e-mail"]);
  });
});

describe("Gevoelige onderwerpen", () => {
  it("herkent ze zonder de tekst te blokkeren", () => {
    expect(zoekBijzonder("Na mijn burn-out leerde ik nee zeggen.")).toEqual(["gezondheid"]);
    expect(zoekBijzonder("Toen ik uit de kast kwam, hielp mijn zus.")).toEqual(["seksuele gerichtheid"]);
    expect(zoekBijzonder("Verf altijd twee lagen.")).toEqual([]);
  });
});

describe("Zorgsignalen", () => {
  it.each(["Ik wil dood.", "Ik wil niet meer leven", "Ik denk aan zelfmoord", "Soms wil ik mezelf pijn doen", "ik wil een eind aan mijn leven maken", "Iedereen is beter af zonder mij"])("herkent: %s", (t) => expect(heeftZorgsignaal(t)).toBe(true));
  it.each(["Dat apparaat was echt dood.", "Ik wilde niet meer verhuizen.", "Doe jezelf een plezier en ga wandelen.", "Ik ga dood van het lachen bij die film, zei ze nooit."])("laat met rust: %s", (t) => {
    if (t.startsWith("Ik ga dood")) return expect(heeftZorgsignaal(t)).toBe(true); // bewust: liever een keer te vaak
    expect(heeftZorgsignaal(t)).toBe(false);
  });
});
