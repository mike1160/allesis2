/* Eén product per regel: nl|en|aantal per jaar|samenstelling in gram|verpakking in gram|gebruik|bak|zin nl|zin en. Codes: zie ../model.ts */
export const ETEN = `
# ontbijt
Boterham met kaas|Cheese sandwich|250|tar35,kaas20|film1||p|De kaas is het dunste deel en doet negen tiende van het werk.|The cheese is the thinnest part and does nine tenths of the damage.
Boterham met hagelslag|Bread with chocolate sprinkles|120|tar35,cho15|kar1||o|Een volwassen land dat snoep op brood legt en het ontbijt noemt.|A nation of adults who put sweets on bread and call it breakfast.
Boterham met pindakaas|Peanut butter sandwich|100|tar35,pin20|glas15||l|De laatste lik in de pot kost meer tijd dan de rest van het ontbijt.|The last lick in the jar takes longer than the rest of breakfast.
Heel brood|Loaf of bread|50|tar800|film8||p|De kontjes zijn ook brood. Dat weet je best.|The end slices are bread too. You know this.
Pistolet|Bread roll|40|tar60|pap4||o|Leeft drie uur. Daarna is het een wapen.|Lives for three hours. After that it is a weapon.
Croissant|Croissant|30|tar35,melk60|pap4||o|Een kwart op je bord, een kwart op je trui, de rest in het toetsenbord.|A quarter on the plate, a quarter on your jumper, the rest in the keyboard.
Beschuit met muisjes|Rusk with aniseed sprinkles|4|tar10,sui10|pap2||p|Iemand krijgt een kind en jij krijgt kruimels.|Someone has a baby and you get crumbs.
Ontbijtkoek|Dutch spiced cake|20|tar40,sui20|film1||p|Zogenaamd voor het ontbijt. Het is cake met een goede advocaat.|Officially breakfast. In fact it is cake with a good lawyer.
Cornflakes met melk|Cornflakes with milk|80|mais40,melk200|kar8,film1||o|De doos is half leeg als je hem koopt. Dat heet 'bezakken'.|The box is half empty when you buy it. They call it settling.
Havermoutpap|Porridge|80|hav45,melk250|kar4||o|Aan de lepel lekker, aan de pan cement.|Lovely on the spoon, cement on the pan.
Muesli met yoghurt|Muesli with yoghurt|80|hav45,melk200,noot10|kar4,film2||p|De rozijnen zakken naar beneden. Altijd. Op alle werelddelen.|The raisins sink to the bottom. Always. On every continent.
Yoghurt, pak van een liter|Yoghurt, one litre carton|40|melk1000|kar32,film2||p|Knip het pak open. Er zit nog een kom in waar je al voor betaald hebt.|Cut the carton open. There is another bowl in there that you already paid for.
Kwark, beker|Tub of quark|40|melk900|pp18,alu1||p|Spieren voor jou, een emmertje voor de schuur.|Muscles for you, a little bucket for the shed.
Vla, pak van een liter|Dutch custard, one litre carton|20|melk950,sui60|kar32||p|Nederland vond er een speciale schraper voor uit. Zo diep zit het bij ons.|The Dutch invented a special scraper for this. That is how deep it runs.
Gekookt ei|Boiled egg|100|ei60,sch7|kar8|k0.05|g|De enige verpakking in je koelkast die van een kip komt.|The only packaging in your fridge made by a chicken.
Gebakken ei met spek|Fried egg with bacon|40|ei60,var40|kar8,film2|k0.1|p|Het ei was een bijdrage van de kip. Het varken was erbij betrokken.|The hen made a contribution. The pig was fully committed.
Plak ham|Slice of ham|150|var15|film2||p|Het plastic is soms dikker dan de ham.|The plastic is sometimes thicker than the ham.
Plak jonge kaas|Slice of young cheese|150|kaas25|film1||p|Een plak kaas begon als een glas of vier melk.|A slice of cheese started out as a few glasses of milk.
Roomboter, pakje|Pack of butter|20|melk900|pap3||r|Het papiertje gaat bij het restafval. Te vet voor het oud papier, net als wij.|The wrapper goes in the general waste. Too greasy for the paper bin, like the rest of us.
Halvarine, kuipje|Tub of spread|15|ove500|pp16||p|Het bakje leeft door als bewaardoos tot niemand het deksel nog vindt.|The tub lives on as storage until nobody can find the lid.
Jam, pot|Jar of jam|6|bes200,sui200|glas200,blik8||l|De pot weegt de helft van de jam. Je sjouwt dus vooral glas.|The jar weighs half as much as the jam. You are mostly carrying glass.
Pindakaas, pot|Jar of peanut butter|8|pin600|glas280,blik10||l|Omspoelen hoeft niet. Leegschrapen wel, en dat deed je toch al.|No need to rinse. Just scrape it out, which you were doing anyway.
Chocoladepasta, pot|Jar of chocolate spread|8|cho60,sui200,noot50|glas220,pp8||l|Officieel voor de kinderen. De lepel vertelt een ander verhaal.|Officially for the children. The spoon tells a different story.
Honing, pot|Jar of honey|3|ove450|glas200,blik8||l|Bederft zo goed als nooit. De datum op de pot is vooral beleefdheid.|Practically never goes off. The date on the jar is mostly good manners.
Hagelslag, pak|Box of chocolate sprinkles|10|cho120,sui230|kar25||o|Er ligt altijd wat in het bestek en niemand weet hoe.|There is always some in the cutlery drawer and nobody knows how.
Pannenkoeken, stapel van vier|Stack of four pancakes|20|tar160,melk320,ei60|pap4|k0.4|o|De eerste mislukt altijd. Die heet 'proefpannenkoek' en verdwijnt staand.|The first one always fails. The cook eats it standing up.
Wentelteefjes van oud brood|French toast from stale bread|10|ei60,melk100,tar100|kar4|k0.2|g|De beste truc ooit om oud brood als verwennerij te verkopen.|The finest trick ever for selling stale bread as a treat.
Rijstwafel|Rice cake|60|rijst8|film1||p|Smaakt naar de verpakking, maar dan zonder de opdruk.|Tastes like its packaging, minus the printing.
Eierkoek|Dutch egg cake|30|tar25,ei12,sui20|film2||p|Kleeft aan het papier, aan je vingers en aan je goede voornemens.|Sticks to the wrapper, your fingers and your good intentions.
Smoothiebowl|Smoothie bowl|12|ban120,bes100,melk100,noot15|pp8||p|Eerst de foto, dan de afwas. Het eten zit ergens ertussen.|First the photo, then the washing-up. Eating happens somewhere in between.
# avondeten
Biefstuk, 150 gram|Steak, 150 grams|25|bf150|ps12,film4|k0.2|r|Dit lapje van vleesvee staat gelijk aan zo'n 250 plastic tasjes. Dat zegt de kassière er nooit bij.|This beef-herd steak equals some 250 plastic bags. They never mention that at the till.
Gehaktbal|Meatball|50|bd60,var60,tar10|ps5,film2|k0.3|r|De jus is het beste deel en gaat bij veel mensen de gootsteen in. Zonde, en je afvoer vindt dat ook.|The gravy is the best bit, yet it often goes down the sink. A shame, and your drain agrees.
Hamburger met broodje|Hamburger in a bun|30|bd120,tar60,tom20|kar10,pap4|k0.2|r|Gegeten in vier minuten. De doos gaat langer mee dan het plezier.|Gone in four minutes. The box outlasts the joy.
Spaghetti bolognese|Spaghetti bolognese|40|tar100,bd90,tom200,ui40|blik25,film3|k0.4|p|Niemand op aarde kan pasta afmeten. Kook dus gerust voor het leger en eet morgen weer.|Nobody alive can measure pasta. So cook for an army and eat it again tomorrow.
Lasagne|Lasagne|12|tar90,bd100,melk150,kaas30,tom150|alu15,kar15|k0.9|r|De volgende dag lekkerder. Het enige restje met een fanclub.|Better the next day. The only leftover with a fan club.
Diepvriespizza|Frozen pizza|25|tar180,kaas70,tom80|kar45,film6|k0.9|o|Deze doos mag bij het oud papier, want de pizza heeft hem nooit aangeraakt.|This box can go with the paper, because the pizza never touched it.
Bezorgpizza|Delivered pizza|20|tar220,kaas110,tom80|kar130|b0.1|r|Vet karton hoort bij het restafval. De schone deksel scheur je eraf en mag bij het papier.|Greasy card goes in the general waste. Tear off the clean lid and that can go with the paper.
Kipfilet, 150 gram|Chicken breast, 150 grams|50|kip150|ps12,film4|k0.2|r|Smaakt naar wat je eroverheen doet. Dat is ook een talent.|Tastes of whatever you put on it. That is a talent too.
Hele kip|Whole chicken|6|kip1200,sch300|film15|k1.5|g|Eerst braden, dan bouillon trekken. Oma gooide niets weg en noemde dat gewoon koken.|Roast it, then make stock. Gran threw nothing away and just called it cooking.
Kipnuggets, tien stuks|Chicken nuggets, ten|12|kip120,tar60|kar25|k0.5|o|Geen kip heeft er ooit zo uitgezien.|No chicken has ever looked like this.
Karbonade|Pork chop|25|var180,sch30|ps12,film4|k0.3|r|Het bot mag in de groente- en fruitbak. De hond is het daar niet mee eens.|The bone can go in the food waste bin. The dog disagrees.
Rookworst|Dutch smoked sausage|12|var275|film8|k0.2|p|De U-vorm is er om in de pan te passen. Het is de enige U-bocht die iedereen accepteert.|The U shape is there to fit the pan. The only U-turn everybody accepts.
Boerenkool met worst|Kale mash with sausage|12|kool200,aard300,var130|film6|k0.5|p|Weegt zo zwaar dat je ervan moet zitten. Dat is ook de bedoeling.|So heavy you have to sit down. That is the point.
Hutspot|Carrot and onion mash|10|aard300,wort200,ui100,bd80|film6|k0.6|p|Een heel bord eten voor weinig geld. Leiden viert het al sinds 1574.|A full plate for little money. Leiden has celebrated it since 1574.
Erwtensoep|Dutch pea soup|10|erw120,var120,wort80|film6|k1|p|Pas goed als de lepel rechtop blijft staan.|Only ready when the spoon stands up by itself.
Portie friet|Portion of chips|50|aard300,ove25|kar12|k0.6|r|De onderste zijn altijd koud en je eet ze altijd op.|The ones at the bottom are always cold and you always eat them.
Patatje speciaal|Chips with mayo, curry and onion|20|aard300,ove75,ui20|pp10,kar5|k0.6|r|Het vorkje heeft drie tanden en een carrière van zes minuten.|The little fork has three prongs and a six minute career.
Kroket|Dutch croquette|25|bd35,tar35|pap2|k0.2|r|Niemand wil precies weten wat erin zit. Wij hebben het netjes geschat.|Nobody wants to know exactly what is inside. We made a polite estimate.
Frikandel|Frikandel sausage|25|kip60,var25|pap2|k0.2|r|Alles wat bij het slachten overbleef kreeg hier een tweede kans. Hergebruik avant la lettre.|Everything left over at the butcher got a second chance here. Re-use before it was fashionable.
Kipsaté met rijst|Chicken satay with rice|15|kip180,rijst80,pin40|pp15,hout4|k0.5|r|De stokjes prikken door de vuilniszak. Breek ze, of maak kennis met de keukenvloer.|The skewers will pierce the bin bag. Snap them, or meet your kitchen floor.
Nasi|Nasi goreng|20|rijst90,ei40,kip60,kool60|film5|k0.4|p|Uitgevonden om de rijst van gisteren op te maken. Een restje met een reisverhaal.|Invented to use up yesterday's rice. A leftover with a travel story.
Roti|Roti|10|tar120,kip150,aard150,peul80|alu8|k0.5|r|Je hebt twee handen en vier servetten nodig. Reken op zes.|You need two hands and four napkins. Make it six.
Broodje döner|Doner kebab|25|tar120,kip130,kool40|alu5,pap5|k0.2|r|De helft valt in het papier. Dat heet het tweede gerecht.|Half of it falls into the wrapper. That is the second course.
Sushi, twaalf stuks|Sushi, twelve pieces|15|rijst180,vis80|ps25,pp5||r|Het grasje is van plastic en heeft nog nooit iemand geholpen.|The little blade of grass is plastic and has never helped anyone.
Zalmfilet|Salmon fillet|20|vis130|ps12,film4|k0.2|r|Je ruikt morgen nog in de prullenbak wat je gisteren at. Vandaag buiten zetten dus.|Tomorrow the bin will still tell everyone what you had. Take it out tonight.
Vissticks, vijf stuks|Fish fingers, five|12|vis85,tar50|kar15|k0.4|o|Vis zonder gezicht. Daarom eten kinderen het wel.|Fish without a face. That is why children will eat it.
Haring met uitjes|Herring with onions|8|vis75,ui20|kar5||r|Een servet, een vlaggetje en een adem waar je dagen plezier van hebt.|A napkin, a little flag and breath that lasts for days.
Pan mosselen, een kilo|Pot of mussels, one kilo|4|vis300,sch700|ps40|k0.3|g|Bijna driekwart is verpakking en die heeft de mossel zelf gemaakt.|Nearly three quarters is packaging, and the mussel made it itself.
Garnalen, bakje|Tub of prawns|8|gar100|pp10||p|Klein beestje, grote rekening.|Small creature, large bill.
Lamskotelet|Lamb chop|4|lam120,sch30|ps10,film3|k0.2|r|Drie happen vlees, een bot en een lange stilte.|Three bites of meat, one bone and a long silence.
Tofu, blok|Block of tofu|15|tof250|pp10,film2|k0.2|p|Heeft de structuur van een afwasspons en de bescheidenheid van een boeddhist.|The texture of a washing-up sponge and the modesty of a monk.
Vegaburger|Veggie burger|20|soj60,tar40,erw20|pp12,kar10|k0.2|p|Doet erg zijn best om een koe te zijn die er nooit was.|Tries very hard to be a cow that never was.
Chili con carne|Chili con carne|12|bd90,peul100,tom200,rijst70|blik90|k0.5|p|Smaakt op dag twee beter. Dag drie is voor de durvers.|Better on day two. Day three is for the brave.
Pan soep uit blik|Tinned soup|12|tom300,groe100|blik70|k0.1|p|Het blik wordt weer een blik. Of een auto. Blik heeft opties.|The tin becomes another tin. Or a car. Tins have options.
Magnetronmaaltijd|Microwave meal|25|rijst120,kip80,groe120|pp25,kar20,film3|k0.1|p|Drie lagen verpakking, één laag smaak.|Three layers of packaging, one layer of flavour.
# groentefruit
Appel|Apple|120|app180,sch20|||g|Komt met eigen verpakking en die kun je gewoon opeten.|Comes in its own packaging, and you can just eat it.
Banaan|Banana|120|ban180,sch60|||g|Een derde is schil. Weer een fabrikant die de verpakking meeweegt.|One third is peel. Another manufacturer who weighs the packaging.
Sinaasappel|Orange|50|cit200,sch60|||g|Na het pellen ruikt je hand de hele vergadering naar vakantie.|After peeling, your hand smells of holidays for the whole meeting.
Mandarijn|Mandarin|100|cit80,sch20|||g|Het netje is sterker dan de meeste goede voornemens.|The net it comes in is stronger than most resolutions.
Avocado|Avocado|30|fru200,sch70|||g|Maandag te hard, woensdag te zacht. Dinsdag zat je in een vergadering.|Too hard on Monday, too soft on Wednesday. On Tuesday you were in a meeting.
Aardbeien, bakje|Punnet of strawberries|12|bes400,sch15|pet20||p|Die ene met baard zit altijd onderin. Dat is geen toeval, dat is verkoop.|The furry one is always at the bottom. That is not chance, that is retail.
Blauwe bessen, bakje|Punnet of blueberries|15|bes125|pet12||p|Voor je gezondheid. Daarna een koekje, want het was toch al een goede dag.|For your health. Then a biscuit, because you were doing so well.
Druiven, tros|Bunch of grapes|20|bes500,sch20|pp8||p|Je 'proefde' er in de winkel al vier. We hebben het gezien.|You 'tasted' four in the shop already. We saw.
Ananas|Pineapple|4|fru1400,sch650|||g|Bijna de helft is harnas. Dit fruit wilde niet.|Almost half is armour. This fruit did not want to be eaten.
Watermeloen|Watermelon|3|fru4000,sch1500|||g|Vier kilo sjouwen voor wat in feite een beker limonade met pitten is.|Carrying four kilos for what is basically squash with pips.
Citroen|Lemon|30|cit100,sch50|||g|Een helft gebruik je. De andere helft droogt uit in de koelkastdeur als relikwie.|You use one half. The other dries out in the fridge door like a relic.
Mango|Mango|10|fru350,sch120|||g|De pit is groter dan je hoop.|The stone is bigger than your hopes.
Peer|Pear|30|app180,sch20|||g|Precies tien minuten rijp.|Ripe for exactly ten minutes.
Kiwi|Kiwi|40|fru80,sch12|||g|Een aardappel in een bontjas die stiekem fruit is.|A potato in a fur coat that is secretly fruit.
Kilo aardappelen|Kilo of potatoes|40|aard1000,sch120|film6||p|Blijf ze gerust drie weken negeren. Ze gaan dan zelf op zoek naar de uitgang.|Ignore them for three weeks. They will start looking for the exit themselves.
Komkommer|Cucumber|40|groe350|film2||p|Dat dunne plastic jasje houdt hem langer goed. Soms wint de folie.|That thin plastic jacket keeps it fresh longer. Sometimes the wrap wins.
Krop sla|Head of lettuce|25|groe300,sch60|film4||p|Gekocht door wie je wilt zijn, gevonden door wie je bent.|Bought by who you want to be, found by who you are.
Zak gesneden sla|Bag of cut salad|25|groe150|film6||p|Blijft vers tot je hem openmaakt. Daarna telt hij af.|Stays fresh until you open it. Then the countdown starts.
Tomaten, 500 gram|Tomatoes, 500 grams|30|tom500|pet10||p|Ligt in je koelkast smaak te verliezen. Leg hem op het aanrecht, daar wordt hij wakker.|Losing its taste in your fridge. Put it on the counter, where it wakes up.
Paprika|Bell pepper|40|groe160,sch25|||g|Per drie verpakt als stoplicht. Groen koopt niemand los.|Sold in threes like a traffic light. Nobody buys the green one on purpose.
Zak wortels|Bag of carrots|15|wort1000,sch80|film6||p|Een slappe wortel wordt in koud water weer hard. Geen grap.|A limp carrot goes firm again in cold water. Not a joke.
Broccoli|Broccoli|25|kool500,sch150|film2||p|De stronk kun je gewoon eten. Iemand heeft ons ooit iets anders wijsgemaakt.|You can eat the stalk. Somebody once convinced us otherwise.
Bloemkool|Cauliflower|15|kool1000,sch350|||g|Een derde zijn blad en stronk. Smaakt prima uit de oven, zegt men tegenwoordig duur.|A third is leaves and stalk. Roast them and restaurants charge extra.
Uien, netje|Net of onions|20|ui1000,sch80|film5||p|Het enige afval dat je laat huilen voordat je het weggooit.|The only rubbish that makes you cry before you throw it away.
Knoflook, bol|Bulb of garlic|15|ui50,sch8|||g|Alles wat je kookt ruikt ernaar. Jij ook, tot en met donderdag.|Everything you cook smells of it. So do you, until Thursday.
Champignons, bakje|Punnet of mushrooms|25|groe250|pp12,film2||p|Groeit op paardenmest en eindigt in je risotto. Iedereen verdient een tweede kans.|Grows on horse manure, ends up in your risotto. Everyone deserves a second chance.
Spinazie, zak|Bag of spinach|20|groe400|film8|k0.1|p|Vierhonderd gram gaat de pan in. Er komt een eetlepel uit.|Four hundred grams go in the pan. One tablespoon comes out.
Diepvrieserwten, zak|Bag of frozen peas|12|erw450|film8||p|Ook inzetbaar als koelelement voor een verstuikte enkel. Jarenlang.|Also serves as an ice pack for a sprained ankle. For years.
Blik maïs|Tin of sweetcorn|10|mais285|blik45||p|Komt erin. Gaat eruit. Maïs is de enige eerlijke groente.|Goes in. Comes out. Sweetcorn is the only honest vegetable.
Asperges, bos|Bunch of asparagus|4|groe500,sch120|||g|Je urine vertelt het je een uur later nog een keer.|Your urine will remind you an hour later.
# snacks
Zak chips|Bag of crisps|30|aard600,ove70|film7||p|Chips met een beetje lucht, of lucht met een beetje chips. De fabriek kiest voor het tweede.|Crisps with some air, or air with some crisps. The factory went for the second.
Reep melkchocolade|Bar of milk chocolate|30|cho35,melk150,sui45|alu2,pap4||o|Bewaartijd volgens de fabrikant: een jaar. Volgens jou: de aftiteling.|Shelf life according to the maker: a year. According to you: the closing credits.
Reep pure chocolade|Bar of dark chocolate|12|cho100|alu2,pap4||o|Eén blokje per dag, zegt iedereen die liegt.|One square a day, says everyone who lies.
Stroopwafel|Stroopwafel|40|tar18,sui15|film1||p|Past precies op een kop koffie. Het enige deksel dat je opeet.|Fits a coffee cup exactly. The only lid you can eat.
Rol koekjes|Packet of biscuits|25|tar150,sui80,ove50|film5||p|Eén openen is een rol openen.|Opening one means opening the packet.
Zak drop|Bag of liquorice|15|sui250|film6||p|Buitenlanders denken dat dit een grap is.|Foreigners think this is a prank.
Zak winegums|Bag of wine gums|12|sui250|film6||p|De kleur die je niet lust blijft over. Die lust niemand. Toch maken ze hem.|The colour you hate is left over. Everyone hates it. Still they make it.
Kauwgom, pakje|Pack of chewing gum|20|sui10,pl6|film2||r|Gewoon plastic waar je op kauwt. Je wist het, je kaken wisten het.|It is plastic that you chew. You knew, and your jaw knew.
IJsje van de ijssalon|Ice cream cone|15|melk120,sui20,tar8|pap1||g|Het hoorntje is de beste verpakking ooit gemaakt. Niemand laat er een liggen.|The cone is the best packaging ever made. Nobody leaves one behind.
Waterijsje|Ice lolly|20|sui15|hout2,film2|k0.1|p|Smelt, lekt en laat een stokje achter met een slechte grap erop.|Melts, drips and leaves a stick with a bad joke on it.
Bak roomijs|Tub of ice cream|10|melk500,sui150|pp35|k3|p|De bak dient later als soepbak. Iedereen is er al eens in getuind.|The tub later stores soup. We have all fallen for it.
Gemengde noten, zak|Bag of mixed nuts|15|noot200|film6||p|De cashews zijn op. De paranoten blijven over, zoals altijd.|The cashews are gone. The brazil nuts remain, as always.
Borrelnootjes|Coated peanuts|15|pin100,tar80|film5||p|Liggen in een bakje waar iedereen met zijn hand in zat. Eet smakelijk.|They sit in a bowl everyone had a hand in. Enjoy.
Bak popcorn in de bioscoop|Cinema popcorn|6|mais100,ove20|kar30|k0.1|r|De helft ligt onder je stoel. Ergens is een muis met een abonnement.|Half is under your seat. Somewhere a mouse has a season ticket.
Saucijzenbroodje|Sausage roll|20|var60,tar60|pap4|k0.2|r|Het station ruikt ernaar. Het station wint altijd.|The station smells of it. The station always wins.
Mueslireep|Muesli bar|50|hav20,sui8|film1||p|Een koekje met een sportabonnement.|A biscuit with a gym membership.
Reep met pinda en karamel|Peanut chocolate bar|25|cho10,sui20,pin12|film1||p|Je was jezelf niet. Nu wel, met een wikkel.|You were not yourself. Now you are, plus a wrapper.
Oliebol|Dutch doughnut ball|6|tar50,ove15|pap3|k0.2|r|Eén dag per jaar normaal. De olie erna is het echte vraagstuk.|Normal one day a year. What to do with the oil is the real question.
Appeltaart, heel|Whole apple pie|3|app1000,tar350,sui200,melk600|kar60|k1.2|o|De vorm heeft een losse bodem en die is altijd zoek.|The tin has a loose base, which is always missing.
Slagroomtaart|Cream cake|4|melk900,tar150,sui200,ei120|kar80||r|De doos is groter dan je koelkast. Elk jaar opnieuw een verrassing.|The box is bigger than your fridge. A fresh surprise every year.
Doos bonbons|Box of chocolates|4|cho100,melk100,sui80|kar50,pp15||o|Plastic met een kuiltje voor elk stuk. Zo netjes lig jij niet eens.|Plastic with a hollow for each piece. Even you do not lie that neatly.
Kaasblokjes met mosterd|Cheese cubes with mustard|15|kaas100|film3||p|Het prikkertje overleeft het feest en later je voetzool.|The cocktail stick survives the party, and later your foot.
Bitterballen, acht stuks|Bitterballen, eight|15|bd60,tar90|kar5|k0.3|r|Buiten goudbruin, binnen lava. Toch doe je het weer.|Golden outside, lava inside. And yet you do it again.
Paasei van chocolade|Chocolate Easter egg|3|cho50,melk100,sui60|kar60,pet20,alu3||o|Een doos lucht met een ei van lucht erin.|A box of air containing an egg of air.
Chocoladeletter|Chocolate letter|2|cho70,melk150,sui80|kar25,pet8||o|De W en de I wegen evenveel. Al heel Nederland zoekt elk jaar de dikste.|The W and the I weigh the same. Every year the whole country looks for the biggest.
Pepernoten, zak|Bag of spiced biscuits|4|tar300,sui150|film8||p|Ligt al in augustus in de winkel. Sinterklaas weet van niets.|In the shops by August. Saint Nicholas knows nothing.
Tosti|Cheese toastie|40|tar70,kaas30,var15|film2|k0.1|p|De beste bestemming voor brood van eergisteren.|The best destination for the day before yesterday's bread.
Kaassoufflé|Cheese soufflé snack|15|kaas20,tar40|pap2|k0.2|r|Negentig procent gloeiende lucht. De vegetariër kreeg vroeger niks anders.|Ninety percent hot air. Once the only thing vegetarians could get.
Zakje ketchup|Ketchup sachet|30|tom15|film1||r|Te klein om te scheuren, groot genoeg voor een overhemd.|Too small to tear open, big enough for a shirt.
Fles mayonaise|Bottle of mayonnaise|6|ove650,ei60|pp40||p|Hij pruttelt pas als er bezoek is.|It only makes that noise when you have guests.
# drinken
Kop koffie|Cup of coffee|900|kof7||k0.03|g|Zeven gram bonen. De rest is water en persoonlijkheid.|Seven grams of beans. The rest is water and personality.
Koffiecup van aluminium|Aluminium coffee capsule|700|kof5.5|alu1.1|k0.03|r|Je gooit meer koffiedik weg dan aluminium. Toch kijkt iedereen naar het cupje.|You bin more coffee grounds than aluminium. Still everyone stares at the capsule.
Cappuccino|Cappuccino|250|kof7,melk150||k0.05|g|De melk weegt zwaarder dan de koffie. Op alle manieren.|The milk outweighs the coffee. In every way.
Koffie om mee te nemen|Takeaway coffee|100|kof7,melk100|kar12,ps3|k0.05|r|De beker ziet eruit als papier en gedraagt zich als plastic. Restafval dus.|The cup looks like paper and behaves like plastic. General waste, then.
Kop thee|Cup of tea|500|ove2|pap1|k0.03|r|Je kookt water voor vier en drinkt er één. Zonde van de stroom en de fluit.|You boil water for four and drink one. A waste of power and whistling.
Glas kraanwater|Glass of tap water|1500||||w|Komt uit de muur, kost bijna niets, geen statiegeld. Toch verkopen we het in flessen.|Comes out of the wall, costs next to nothing, no deposit. And still we sell it in bottles.
Flesje bronwater|Bottle of spring water|50||pet22||s|Je koopt een fles en er zit iets gratis in.|You are buying a bottle. It happens to contain something free.
Glas melk|Glass of milk|150|melk250|kar7||p|Een koe drinkt zich suf zodat jij een snor krijgt.|A cow works all day so you can have a moustache.
Glas havermelk|Glass of oat drink|100|hav28|kar7||p|Havermout die door een zeef ging en nu in een café werkt.|Porridge that went through a sieve and now works in a café.
Glas sojamelk|Glass of soy milk|50|soj250|kar7||p|Een boon die melk speelt. Overtuigend, tot je hem in hete koffie giet.|A bean playing milk. Convincing, until you pour it into hot coffee.
Pak sinaasappelsap|Carton of orange juice|25|cit2000|kar38||p|Twee kilo sinaasappels om één keer niet te hoeven kauwen.|Two kilos of oranges, to avoid chewing once.
Blikje cola|Can of cola|80|sui35|alu13||s|Het blikje is vijftien cent waard. De inhoud is meningen.|The can is worth fifteen cents back. The contents are a matter of opinion.
Anderhalve liter cola|Large bottle of cola|40|sui160|pet40||s|Na dag drie is het gewoon bruin water met herinneringen.|After day three it is just brown water with memories.
Blikje energiedrank|Can of energy drink|40|sui28|alu13||s|Geeft je vleugels en een blikje. Alleen het blikje levert geld op.|Gives you wings and a can. Only the can pays out.
Flesje sportdrank|Bottle of sports drink|25|sui20|pet25||s|Voor topsporters en mensen die net de trap namen.|For elite athletes, and people who just took the stairs.
Pakje appelsap met rietje|Juice box with straw|60|app250|kar9,pap1||p|Het rietje gaat er precies één keer goed in.|The straw goes in right exactly once.
Krat bier|Crate of beer|8|gerst1400||k1|s|Flesjes gaan tientallen rondes mee. Bier bedacht hergebruik lang voordat het een vak werd.|The bottles do dozens of rounds. Beer invented re-use long before it was a profession.
Blikje bier|Can of beer|80|gerst55|alu14||s|Zelfde bier, ander jasje. Het jasje is hier het grootste deel van de rekening.|Same beer, different jacket. Here the jacket is the bigger bill.
Biertje van de tap|Draught beer|60|gerst42||k0.1|w|Geen fles, geen blik, alleen een viltje met een telefoonnummer.|No bottle, no can, just a beer mat with a phone number on it.
Fles wijn|Bottle of wine|25|wijn750|glas480,hout3||l|Een halve kilo glas om driekwart liter gezelligheid. De glasbak hoort alles.|Half a kilo of glass for three quarters of a litre of company. The bottle bank hears everything.
Pak wijn van drie liter|Three litre box of wine|3|wijn3000|kar140,film35||o|Minder glas, zelfde hoofdpijn.|Less glass, same headache.
Fles champagne|Bottle of champagne|2|wijn750|glas850,hout9,blik6||l|De zwaarste fles van allemaal, want de druk is hoog. Ook op het feest.|The heaviest bottle of all, because there is pressure. At the party too.
Fles whisky|Bottle of whisky|3|gerst1900|glas500,alu5,kar90||l|Twaalf jaar gewacht, op één avond leeg.|Waited twelve years, gone in one evening.
Gin-tonic|Gin and tonic|20|tar40,sui15,cit20|glas60,alu8||l|Met een hele moestuin erin sinds ongeveer 2012.|Served with an entire vegetable garden since about 2012.
Mixdrankje uit een flesje|Alcopop|10|sui30,tar25|glas200||l|Limonade die zijn identiteitskaart kwijt is.|Squash that lost its ID card.
Chocolademelk, pak|Carton of chocolate milk|15|melk900,cho10,sui50|kar32||p|Officieel voor na het schaatsen. Het schaatsen zelf is facultatief.|Officially for after skating. The skating is optional.
Kop warme chocolademelk met slagroom|Hot chocolate with cream|10|melk350,cho15,sui15||k0.05|w|De slagroom is het isolatiemateriaal.|The cream is the insulation.
Verse smoothie uit een flesje|Bottled smoothie|20|ban80,bes100,app200|pet22||s|Een fruitschaal die door een blender is geïntimideerd.|A fruit bowl that was threatened by a blender.
Fles siroop|Bottle of squash syrup|6|sui450,bes100|alu30||p|Eén fles is vijf liter limonade. Kinderen maken er anderhalve liter van.|One bottle makes five litres. Children make one and a half.
Kokoswater|Coconut water|8|fru500|kar16||p|Reisde de halve wereld over om water te zijn.|Travelled halfway round the world to be water.
Kombucha|Kombucha|10|sui15|glas220,blik3||l|Thee die te lang op vakantie is geweest.|Tea that stayed on holiday too long.
IJskoffie in een beker|Chilled coffee cup|20|kof6,melk180,sui12|pp12,alu1||p|Koffie voor mensen die geen koffie lusten, met een deksel op het deksel.|Coffee for people who dislike coffee, with a lid on the lid.
Milkshake|Milkshake|8|melk350,sui40|kar15,pp4|k0.1|r|Het rietje is de fitness.|The straw is the workout.
Waterfilterkan, patroon|Water filter cartridge|9|pl110|film5||r|Filtert water dat al goed was en gaat na een maand zelf de bak in.|Filters water that was already fine, then goes in the bin itself after a month.
Theelicht onder de theepot|Tea light under the teapot|100|chem12,alu1|||r|Brandt vier uur om thee warm te houden die je na een kwartier vergeet.|Burns for four hours to warm tea you forget after fifteen minutes.
`;
