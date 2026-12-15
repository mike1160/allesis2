/** Herkent tekst die kan wijzen op gedachten aan zelfdoding of zelfbeschadiging. Liever een keer te vaak dan te weinig. */
const PATRONEN = [
  /(?:wil|wilde|zou willen|ga|probeer(?:de)?) (?:er )?(?:gewoon |echt |nu |liever )?(?:dood|niet meer (?:leven|wakker worden|verder|bestaan))/iu,
  /(?:mezelf|me ?zelf|mijzelf|jezelf) (?:van het leven|iets aan ?(?:te )?doen|pijn (?:te )?doen|(?:te )?snijden|(?:te )?beschadigen|ophangen|van kant)/iu,
  /(?:snijd|sneed|snij|beschadig|beschadigde) (?:ik )?(?:mezelf|mijzelf|me ?zelf)/iu,
  /(?:een )?einde? (?:aan|maken aan) (?:mijn|m'n|het) leven|leven beëindigen|uit het leven stappen/iu,
  /zelf(?:moord|doding|beschadiging|mutilatie)|su[iï]cid/iu,
  /(?:heeft|had) (?:het |mijn leven |leven )?geen zin meer/iu,
  /(?:iedereen|ze) (?:is|zijn|zou) (?:beter af|beter zijn) zonder mij/iu,
  /ik (?:kan|wil) niet meer (?:leven|verder leven)/iu,
];

export const heeftZorgsignaal = (tekst: string) => PATRONEN.some((re) => re.test(tekst));
