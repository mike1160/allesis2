# DPIA Allesis Delen (concept)

Dit is een ingevuld concept op basis van hoe de software werkt. Het is geen juridisch advies. Een jurist of privacyadviseur moet het beoordelen. Wat nog open staat, is gemarkeerd met **[INVULLEN]**.

| | |
|---|---|
| Verwerkingsverantwoordelijke | Allesis, Spaarndamseweg 103, 2025 AM Haarlem, KvK 52339831 |
| Opgesteld door, datum | **[INVULLEN]** |
| Beoordeeld door (jurist of FG) | **[INVULLEN]** |
| Volgende herziening | **[INVULLEN]**, en bij elke nieuwe afnemer, AI-dienst of soort bijdrage |

## 1. Waarom een DPIA

Bezoekers schrijven vrije tekst over hun leven. Daar kunnen gevoelige gegevens in staan, ook over anderen. Met toestemming gaat de tekst naar AI-ontwikkelaars, en dat is niet volledig terug te draaien. Die combinatie (gevoelige gegevens, nieuwe technologie, levering aan derden) maakt een hoog risico aannemelijk.

## 2. Beschrijving van de verwerking

| Stap | Gegevens | Waar | Bewaartermijn |
|---|---|---|---|
| Schrijven | Concepttekst | Browser van de bezoeker | Tot het tabblad sluit |
| Gesprek met AI (keuze) | Antwoorden van de bezoeker | Anthropic, VS | Bij Allesis niet bewaard. Bij Anthropic: **[INVULLEN volgens contract]** |
| Inspreken (keuze) | Geluid | Browser, soms de maker daarvan | Allesis ontvangt geen geluid |
| Automatische controle | Tekst | Anthropic of OpenAI, VS | Bij de dienst: **[INVULLEN volgens contract]** |
| Wachtrij en publicatie | Tekst, thema, keuzes, tijdstippen, hash van de intrekcode | Supabase, regio **[INVULLEN]** | Tot intrekken; afgekeurd: inhoud 30 dagen na beoordeling gewist |
| Export | Nummer, soort, thema, titel, tekst | Afnemer **[INVULLEN]** | Volgens licentieovereenkomst |
| Misbruik tegengaan | IP-adres | Vercel, Cloudflare; bij Allesis alleen versleuteld in werkgeheugen | Bij de diensten: **[INVULLEN]** |
| Themamail (keuze) | E-mailadres | Supabase, Resend | Tot afmelden; onbevestigd 7 dagen |
| Beheer | E-mailadres van de medewerker, handeling, tijdstip | Supabase | **[INVULLEN: termijn logboek]** |

Betrokkenen: bezoekers die iets insturen, mensen die in een tekst voorkomen, mensen die iets melden, lezers van de themamail, medewerkers.

## 3. Grondslag en noodzaak

- Openbaar tonen en AI-licentie: twee aparte toestemmingen, niet vooraf aangevinkt, met versie en tijdstip vastgelegd. Weigeren van de AI-licentie heeft geen gevolgen.
- Controle, meldingen, logboek: gerechtvaardigd belang. Belangenafweging: **[INVULLEN]**.
- Bijzondere persoonsgegevens (artikel 9 AVG): het doel is ze niet te verzamelen. Herkenbare gevallen worden bij het schrijven gesignaleerd, gaan naar handmatige controle en vallen af bij export. Te beoordelen: is de toestemming voldoende uitdrukkelijk voor wat er toch doorheen glipt? **[INVULLEN]**
- Minder kan niet: zonder tekst geen dienst. Naam, e-mailadres, account en leeftijd worden niet gevraagd. De grens van 16 jaar staat bij het insturen en wordt niet gecontroleerd. Is dat voldoende? **[INVULLEN]**

## 4. Is de dataset echt anoniem?

Geanonimiseerd betekent hier: zonder naam, contactgegevens en metadata, na twee automatische scans en een menselijke controle. Wie de schrijver kent, kan een verhaal soms toch herkennen. Ga er daarom voorlopig van uit dat de AVG ook op de dataset van toepassing is. Conclusie van de jurist: **[INVULLEN]**

## 5. Risico's en maatregelen

Kans en ernst zijn een eerste inschatting (laag, midden, hoog).

| Risico | Kans | Ernst | Maatregelen in de software | Rest, te beoordelen |
|---|---|---|---|---|
| Iemand is herkenbaar in een openbare tekst | midden | hoog | Controle in browser en op de server, mens keurt alles goed, meldknop, na drie meldingen automatisch offline | **[INVULLEN]** |
| Persoonsgegevens in een dataset | laag | hoog | Alleen goedgekeurd en met toestemming, tweede strengere scan, vijf velden, willekeurige volgorde | **[INVULLEN]** |
| Intrekken na levering werkt niet volledig | hoog | midden | Levering is technisch geblokkeerd tot de afnemer 14 dagen op de transparantiepagina staat (`AFNEMERS` in `lib/delen/toestemming.ts`); vooraf gemeld op drie plekken, lijst met ingetrokken nummers per export | Contract met verwijderplicht |
| Iemand in nood stuurt een tekst in | midden | hoog | Herkenning, direct 113 en MIND in beeld, niet opslaan of plaatsen | Herkenning mist gevallen. Werkafspraak voor medewerkers: **[INVULLEN]** |
| Intrekcode kwijt of geraden | midden / zeer laag | midden | Waarschuwing en opslaan als bestand; 16 tekens, alleen als HMAC bewaard, limiet op pogingen | Bezoeker kan zonder code niet zelf intrekken |
| Datalek in de database | laag | midden | RLS, schrijven alleen via de server, geen IP of contactgegevens bij teksten, beheer met 2FA | **[INVULLEN]** |
| Doorgifte naar de VS | hoog | midden | Alleen tekst, geen gegevens over de bezoeker; keuze zonder AI bij het gesprek | Doorgiftegrondslag per dienst: **[INVULLEN]** |
| Trainingsbots kopiëren openbare teksten | hoog | midden | robots.txt vraagt ze weg te blijven, eerlijk vermeld op de uitlegpagina | Niet af te dwingen |
| Kinderen sturen iets in | midden | midden | Leeftijdsgrens vermeld, menselijke controle | **[INVULLEN]** |

## 6. Wat nog geregeld moet zijn

Mike koos er op 16 december 2026 voor om live te gaan vóór de beoordeling door een jurist. Deze punten staan daarom nog open. Lever geen dataset zolang dat zo is.

- [ ] Verwerkersovereenkomsten met Supabase, Vercel, Cloudflare, Resend, Anthropic en eventueel OpenAI
- [ ] Contractueel vastgelegd dat AI-diensten de teksten niet voor training gebruiken
- [ ] Licentieovereenkomst met afnemers: doel, geen heridentificatie, niet doorleveren, ingetrokken teksten verwijderen, auditrecht
- [ ] Werkafspraak: wie controleert, hoe snel, en wat te doen bij een zorgelijke tekst
- [ ] Privacyverklaring en voorwaarden goedgekeurd door een jurist

## 7. Oordeel

Restrisico aanvaardbaar? Voorafgaande raadpleging van de Autoriteit Persoonsgegevens nodig? **[INVULLEN door jurist of verantwoordelijke]**
