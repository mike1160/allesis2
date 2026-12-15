/**
 * Onderwerpen die de AVG extra beschermt (gezondheid, geloof, seksuele gerichtheid, politiek, afkomst, vakbond) en strafbare feiten.
 * Erover schrijven mag. Herkenbaar over een persoon schrijven niet: samen met een naam weigeren we de tekst.
 */
const ONDERWERPEN: [string, RegExp][] = [
  ["gezondheid", /(?<!\p{L})(?:diagnose|depressi(?:e|ef)|burn-?out|kanker|hiv|aids|autis(?:me|tisch)|adhd|bipolair|psychose|verslaafd|verslaving|zwanger|miskraam|abortus|chemo|medicijnen|antidepressiva|ziekenhuis|handicap|dementie|alzheimer|diabetes|epilepsie|borderline|ptss|eetstoornis|anorexia)(?!\p{L})/iu],
  ["geloof", /(?<!\p{L})(?:moslim(?:a|s)?|islamitisch\w*|christen(?:en)?|christelijk\w*|katholiek\w*|protestants\w*|gereformeerd\w*|joods\w*|jood|joden|hindoe\w*|boeddhist\w*|jehova\w*|atheïst\w*|bekeerd)(?!\p{L})/iu],
  ["seksuele gerichtheid", /(?<!\p{L})(?:homo(?:seksueel|seksuele|'s)?|lesbisch\w*|lesbienne|biseksue(?:el|le)|transgender|trans(?:man|vrouw)|non-binair|uit de kast|queer|aseksue(?:el|le))(?!\p{L})/iu],
  ["politiek", /(?<!\p{L})(?:ik stem(?:de)? (?:op )?(?:de )?\p{Lu}\S*|lid van de (?:vvd|pvv|d66|cda|sp|pvda|fvd|bbb|nsc|volt|denk|sgp)|politieke voorkeur)/iu],
  ["afkomst", /(?<!\p{L})(?:etnisch\w*|mijn huidskleur|zijn huidskleur|haar huidskleur|donkere huid)(?!\p{L})/iu],
  ["vakbond", /(?<!\p{L})(?:vakbondslid|lid van de (?:vakbond|fnv|cnv))(?!\p{L})/iu],
  ["strafbaar feit", /(?<!\p{L})(?:veroordeeld|strafblad|in de gevangenis|aangehouden door de politie|taakstraf)(?!\p{L})/iu],
];

export const zoekBijzonder = (tekst: string): string[] => ONDERWERPEN.filter(([, re]) => re.test(tekst)).map(([naam]) => naam);

export const BIJZONDER_UITLEG =
  "Je schrijft over iets gevoeligs. Dat mag, zolang niemand te herkennen is: noem geen namen, werkgever, school of precieze plaats.";
export const BIJZONDER_MET_NAAM =
  "Je tekst gaat over iets gevoeligs en er lijkt een naam in te staan. Haal de naam weg, dan kun je hem insturen.";
