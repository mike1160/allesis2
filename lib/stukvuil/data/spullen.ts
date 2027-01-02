/* Eén product per regel: nl|en|aantal per jaar|samenstelling in gram|verpakking in gram|gebruik|bak|zin nl|zin en. Codes: zie ../model.ts */
export const SPULLEN = `
# elektronica
Smartphone|Smartphone|0.33|it170,co55|kar80|k15|e|Het puin achter dit ding weegt waarschijnlijk meer dan jij. Jij zoekt hem ondertussen op je nachtkastje.|The rubble behind this thing probably weighs more than you do. Meanwhile you are looking for it on the nightstand.
Telefoonhoesje|Phone case|1.5|pl35|pl15,kar15||r|Beschermt de telefoon tot de dag dat je een ander model koopt.|Protects the phone until the day you buy a different model.
Oplaadkabel|Charging cable|2|klein30|pl5,kar8||e|Je hebt er elf. De goede ligt bij je schoonmoeder.|You have eleven. The right one is at your mother-in-law's.
Oplader|Charger|0.5|klein70|kar25|k2|e|Zit niet meer in de doos. Scheelt afval, zei de fabrikant, en verkocht hem los.|No longer in the box. Less waste, said the maker, and sold it separately.
Powerbank|Power bank|0.4|li200,pl60|kar40|k5|k|Altijd leeg op het moment waarvoor je hem kocht. Nooit in de vuilniszak: hij kan de vuilniswagen in brand zetten.|Always empty at the one moment you bought it for. Never in the bin: it can set the lorry on fire.
Draadloze oordopjes|Wireless earbuds|0.4|it60|kar90|k1|e|Lijm vanbinnen, oorsmeer vanbuiten. Niemand die dit gaat repareren.|Glue inside, earwax outside. Nobody is going to repair this.
Koptelefoon|Headphones|0.25|klein280|kar250|k2|e|Ook zonder muziek bruikbaar, tegen collega's.|Works without music too, against colleagues.
Laptop|Laptop|0.2|it1400,co150|kar700|k180|e|Achter elke laptop ligt ruim een halve ton puin. Past niet in de tas.|Behind every laptop lies over half a tonne of rubble. It does not fit in the sleeve.
Tablet|Tablet|0.2|it480|kar200|k40|e|Gekocht om te werken. Gebruikt om in bed te liggen.|Bought for work. Used for lying in bed.
E-reader|E-reader|0.12|it180|kar120|k2|e|Bevat vierhonderd boeken, waarvan je er drie las.|Holds four hundred books, of which you have read three.
Televisie, 55 inch|55 inch television|0.12|it15000|kar4000,ps1200|k900|e|Groter dan het raam en met beter weer.|Bigger than the window, with better weather.
Afstandsbediening|Remote control|0.15|klein90|kar10||e|Is niet weg. Je zit erop.|It is not lost. You are sitting on it.
Spelcomputer|Games console|0.15|it4000|kar1200|k500|e|Moet altijd eerst updaten als je eindelijk een avond vrij hebt.|Always needs an update first on your one free evening.
Gamecontroller|Game controller|0.3|klein260|kar80|k2|e|Kapotgegaan door de muur, volgens de eigenaar.|Broken by the wall, according to its owner.
Printer|Printer|0.15|klein6500|kar1500|k40|e|Ruikt angst. Ruikt ook haast.|Can smell fear. Can also smell a deadline.
Inktcartridge|Ink cartridge|4|pl35,chem10|kar25,film4||e|Zegt dat hij leeg is. Hij liegt. Druk nog tien pagina's af.|Says it is empty. It is lying. Print ten more pages.
Wifi-router|Wi-Fi router|0.2|it450|kar200|k400|e|Werkt pas weer als iemand 'heb je hem al uit- en aangezet' zegt.|Only works again once someone asks if you turned it off and on.
Slimme speaker|Smart speaker|0.2|klein600|kar200|k90|e|Luistert beter dan je kinderen. Misschien iets te goed.|Listens better than your children. Perhaps a little too well.
Smartwatch|Smartwatch|0.3|it50|kar150|k2|e|Zegt dat je moet opstaan. Je bent op een begrafenis.|Tells you to stand up. You are at a funeral.
Digitale camera|Digital camera|0.08|it600|kar300|k3|e|Maakt betere foto's dan je telefoon en mag daarom thuisblijven.|Takes better photos than your phone, so it gets to stay at home.
USB-stick|USB stick|0.3|it12|pl10,kar8||e|Bevat iets belangrijks. Niemand durft te kijken.|Contains something important. Nobody dares to look.
Pak batterijen|Pack of batteries|4|alk92|kar6,pl5||k|Lever ze in bij de supermarkt. In je keukenla zijn ze vooral een verzameling.|Hand them in at the supermarket. In your kitchen drawer they are just a collection.
Oplaadbare batterijen, set van vier|Rechargeable batteries, set of four|0.3|nimh110|kar10,pl8|k5|k|Werken honderden keren. De lader vinden is de echte opgave.|They work hundreds of times. Finding the charger is the hard part.
Wasmachine|Washing machine|0.08|groot68000|kar1500,ps2000|k1600|e|Begint pas te dansen als de garantie voorbij is.|Only starts dancing once the warranty is over.
Wasdroger|Tumble dryer|0.08|groot50000|kar1500,ps1800|k2200|e|Maakt van een herentrui een trui voor een poedel.|Turns a man's jumper into one for a poodle.
Strijkijzer|Iron|0.1|klein1400|kar300|k100|e|Wordt gebruikt voor bruiloften en strijkkralen.|Used for weddings and children's bead crafts.
Naaimachine|Sewing machine|0.04|klein7000|kar1200|k20|e|Betaalt zichzelf terug na vier broeken. De eerste drie mislukken.|Pays for itself after four pairs of trousers. The first three go wrong.
Airco, mobiel|Portable air conditioner|0.1|koel30000|kar3500|k1500|e|Koelt de kamer en blaast de warmte door een raam dat daarvoor open moet.|Cools the room and blows the heat out of a window you have to leave open.
Ventilator|Fan|0.12|klein4000|kar900|k100|e|Verplaatst warme lucht met veel vertrouwen.|Moves warm air around with great confidence.
Elektrische kachel|Electric heater|0.1|klein3000|kar600|k1500|e|Even snel bijverwarmen. Je energierekening weet wat 'even' betekent.|Just a quick blast of heat. Your energy bill knows what 'quick' means.
Elektrische deken|Electric blanket|0.1|tex900,klein300|kar400|k80|e|De zuinigste manier om niet uit bed te komen.|The cheapest way of never getting up.
Zonnepaneel|Solar panel|0.04|glas14000,alu2500,pl2500,it100|kar1000||e|Werkt het best als je niet thuis bent. Net als de hond op de bank.|Works best when you are out. Like the dog on the sofa.
Deurbel met camera|Video doorbell|0.15|it180|kar120|k60|e|Filmt de pakketbezorger, die jou al veel langer kent.|Films the delivery driver, who has known you far longer.
Elektrische step|Electric scooter|0.2|klein13000,li2500|kar2500|k250|e|Opklapbaar, zodat je hem de trap op kunt vloeken.|Folds up so you can swear it up the stairs.
Boormachine|Electric drill|0.07|klein2000|kar500|k5|e|Je wilde een gaatje. Nu heb je een boormachine.|You wanted a hole. Now you own a drill.
Nietpistool|Staple gun|0.05|staal700|kar150||m|Eén klus, daarna een leven in de schuur.|One job, then a life in the shed.
Weegschaal voor de badkamer|Bathroom scales|0.1|glas1200,klein500|kar300||e|Het enige apparaat dat je de schuld geeft.|The only appliance that blames you.
Thermostaat|Thermostat|0.07|klein250|kar100|k30|e|Het strijdtoneel van elke relatie. Eén graad lager heet volwassenheid.|The battlefield of every relationship. One degree lower is called maturity.
Bluetooth-tracker|Bluetooth tracker|0.5|it11|kar15||e|Zoekt je sleutels. Niemand zoekt de tracker.|Finds your keys. Nobody finds the tracker.
Oude mobiel in de la|Old phone in a drawer|0.1|it150|||e|Ligt daar 'voor het geval dat'. Het geval komt niet, en hij is nu nog geld waard.|There 'just in case'. The case never comes, and right now it is still worth money.
# wonen
Bank|Sofa|0.1|hout30000,pl12000,tex8000,staal5000|film600,kar2500||m|Bevat gemiddeld twee euro dertig, een afstandsbediening en een volledig koekje. Dat hebben we verzonnen, maar kijk maar na.|Contains some loose change, a remote and an entire biscuit. We made that up, but go and check.
Matras|Mattress|0.1|pl15000,staal8000,tex3000|film500||m|Je brengt er een derde van je leven op door en weet niet welk merk het is.|You spend a third of your life on it and cannot name the brand.
Kussen|Pillow|0.4|pl500,tex200|film20||r|Zwaarder dan toen je hem kocht. Vraag niet waarom.|Heavier than when you bought it. Do not ask why.
Dekbed|Duvet|0.12|pl1500,tex900|film50||m|Op papier tweepersoons.|Sleeps two, on paper.
Dekbedovertrek|Duvet cover|0.4|tex1400|kar60||t|In de was eet hij alle sokken op.|In the wash it eats all the socks.
Boekenkast van spaanplaat|Chipboard bookcase|0.1|hout35000|kar3000,ps200||m|Overleeft één verhuizing. Dat is al eens gemeten, door iedereen.|Survives exactly one house move. Tested by everyone.
Houten eettafel|Wooden dining table|0.05|hout45000|kar3000||d|Een kras is geen schade, dat is een datum.|A scratch is not damage, it is a date.
Eetkamerstoel|Dining chair|0.3|hout4000,staal1500|kar1000||d|De stoel met de losse poot is altijd voor de gast.|The one with the wobbly leg is always for the guest.
Bureaustoel|Office chair|0.12|staal8000,pl7000,tex1500|kar2500||m|Verstelbaar op twaalf manieren, staat sinds dag één op de verkeerde.|Adjusts in twelve ways, has been on the wrong one since day one.
Kledingkast|Wardrobe|0.06|hout90000|kar6000||m|Puilt uit. Toch heb je niks om aan te trekken.|Bursting. And still nothing to wear.
Vloerkleed|Rug|0.1|pl9000|film200||m|Waar dingen onder geveegd worden, letterlijk en politiek.|Where things get swept, literally and politically.
Gordijnen|Curtains|0.1|tex4000|film60||t|Hangen vijf centimeter te kort, sinds de verhuizing.|Two inches too short ever since the move.
Blik muurverf|Tin of wall paint|0.7|chem10000|pp450||k|Restje bewaren voor de bijwerkplekken. Over tien jaar is het een steen.|Keep the rest for touch-ups. In ten years it will be a rock.
Rol behang|Roll of wallpaper|1|pap900|film15||r|Wie het ooit eraf stoomde, koopt het nooit meer.|Anyone who ever steamed it off will never buy it again.
Laminaat, tien vierkante meter|Laminate, ten square metres|0.07|hout70000|kar1800||m|Het geluid van hout, zonder het hout.|The sound of wood, without the wood.
Bloempot|Plant pot|1|steen900|kar60||r|Het gaatje onderin is er om je vensterbank te ontmoeten.|The hole in the bottom is there to meet your windowsill.
Kamerplant|House plant|2|groe600,pp60|kar80,film5||g|Je praat ertegen. Hij sterft toch. Het lag niet aan het gesprek.|You talk to it. It dies anyway. It was not the conversation.
Kunstplant|Artificial plant|0.3|pl1200,staal200|kar300||r|Gaat nooit dood. Wordt wel heel stoffig, net als de belofte.|Never dies. Gets very dusty, much like the promise.
Bos bloemen|Bunch of flowers|12|groe400|film15,pap10||g|Zeven dagen mooi, drie dagen schuldgevoel, dan pas weg.|Seven days lovely, three days guilt, then out.
Kerstboom, echt|Real Christmas tree|1|groe9000|film60||g|Staat in de kamer te sterven en we zingen ervoor.|It is dying in the living room and we sing to it.
Kerstboom van kunststof|Artificial Christmas tree|0.1|pvc5000,staal3000|kar2000||m|Mist altijd tak 14B. De doos is nooit meer dicht gegaan.|Always missing branch 14B. The box never closed again.
Kerstverlichting|Christmas lights|0.3|klein400|kar80|k15|e|Ging netjes opgerold de doos in. Wat daar binnen gebeurt weet niemand.|Went into the box neatly coiled. Nobody knows what happens in there.
Spiegel|Mirror|0.1|glas6000,hout1500|kar900||m|Zeven jaar ongeluk bij breken. Volgens de verkoper van spiegels.|Seven years' bad luck if it breaks. According to mirror sellers.
Lijstje met foto|Framed photo|1|glas200,hout200,pap10|kar50||r|Je hebt veertigduizend foto's. Deze ene zie je elke dag.|You have forty thousand photos. This one you see every day.
Bouwpakketsleuteltje|Flat-pack hex key|1|staal15|||m|Je hebt er genoeg om een kast te bouwen. Van sleuteltjes.|You have enough to build a wardrobe. Out of hex keys.
Wandklok|Wall clock|0.1|pl400,klein100|kar150||e|Staat op zomertijd. De helft van het jaar klopt hij dus.|Set to summer time. So it is right half the year.
Paraplu|Umbrella|0.7|staal250,pl150|film5||r|Gebouwd voor regen, niet voor Nederland.|Built for rain, not for Dutch wind.
Kaarsen, pak|Pack of candles|6|chem600|film8,kar25||r|Gezelligheid op basis van aardolie.|Cosiness, made from crude oil.
Kleerhangers, setje|Set of hangers|0.5|pl300|||r|Vermenigvuldigen zich in het donker. Sokken doen het omgekeerde.|They multiply in the dark. Socks do the opposite.
Blok keukenkasten|Fitted kitchen|0.05|hout280000,staal25000,steen90000|kar15000||m|De oude was nog prima. Nieuwe deurtjes hadden ook gekund.|The old one was fine. New doors would have done it.
# kind
Wegwerpluier|Disposable nappy|1800|pap25,film12|film1||r|Duurt een nacht, weegt een ons of twee, en jij mag hem vouwen.|Lasts a night, comes back heavier, and you get to fold it.
Wasbare luier|Washable nappy|8|tex150||k12|t|Je grootmoeder had er twintig. Ze zou om dit gesprek heel hard lachen.|Your grandmother had twenty. She would laugh hard at this conversation.
Pak billendoekjes|Pack of baby wipes|50|pp120,wat250|film8||r|Gebruikt voor billen, handen, tafels, autostoelen en één keer een ruzie.|Used on bottoms, hands, tables, car seats and once to end an argument.
Fles babyshampoo|Bottle of baby shampoo|3|chem400|hdpe35||p|Prikt niet in de ogen. Toch gillen ze.|Does not sting the eyes. They scream anyway.
Speen|Dummy|6|pl12|kar6,pl6||r|Is pas echt kwijt om drie uur 's nachts.|Only truly lost at three in the morning.
Zuigfles|Baby bottle|2|pp80|kar25||r|Onderdeel zeven van acht ligt in de vaatwasser.|Part seven of eight is in the dishwasher.
Kinderwagen|Pushchair|0.3|alu5000,staal3000,pl4000,tex1500|kar3500||d|Kostte meer dan je eerste auto en heeft betere vering.|Cost more than your first car and has better suspension.
Autostoeltje|Car seat|0.4|pl6000,tex900,staal500|kar2000||r|Bevat onder de bekleding genoeg kruimels voor een volledig brood.|Holds enough crumbs under the cover for a full loaf.
Ledikant|Cot|0.3|hout22000|kar2500||d|Het duurste meubel waar niemand in slaapt.|The most expensive piece of furniture nobody sleeps in.
Romper|Baby bodysuit|15|tex80|film2||t|Past zes weken, waarvan drie in de was.|Fits for six weeks, three of them in the wash.
Knuffel|Cuddly toy|4|pl200|kar15||r|Er zijn er dertig. Hij wil die ene die nog in het hotel ligt.|There are thirty. They want the one you left in the hotel.
Doos bouwsteentjes|Box of building bricks|2|pl600|kar200,film10||d|Gaat drie generaties mee. De voet die erop trapt ook, maar anders.|Lasts three generations. So does the memory of stepping on one.
Puzzel van 1000 stukjes|1000 piece jigsaw|1|kar600|kar200,film5||d|In de kringloop heet hij 'compleet'. Dat is een mening.|The charity shop says 'complete'. That is an opinion.
Plastic pop|Plastic doll|1|pl350|kar150,pl60||r|Heeft na een week zelf haar haar geknipt.|Cut her own hair within a week.
Speelgoedautootje|Toy car|6|staal40|kar10,pl8||r|De enige auto waarmee je door de kamer mag.|The only car allowed in the living room.
Cadeautje uit een kindermenu|Toy from a kids' meal|8|pl30|film2||r|Het plezier duurt tot de parkeerplaats.|The fun lasts as far as the car park.
Slijm in een potje|Pot of slime|4|chem120|pp15||r|Het zit in het tapijt. Het is nu het tapijt.|It is in the carpet. It is the carpet now.
Kinderfiets|Child's bike|0.3|staal9000,pl1000,band700|kar2500||d|Past één zomer. Het buurmeisje staat al te wachten.|Fits for one summer. The girl next door is already waiting.
Trampoline|Trampoline|0.1|staal55000,pl8000|kar6000||m|Bij storm bezoekt hij de buren.|Visits the neighbours in a storm.
Opblaasbadje|Paddling pool|0.7|pvc1800|kar400||r|Lekt op de eerste warme dag. Plakken kan, maar niemand vindt het gaatje.|Leaks on the first warm day. You can patch it, if you can find the hole.
Zak waterballonnen|Bag of water balloons|2|band80|film5||r|Drie uur vullen, vier minuten oorlog, twee weken rapen.|Three hours to fill, four minutes of war, two weeks of picking up.
Schooltas|School bag|0.5|tex1000|film15||t|Op maandag twaalf kilo, waarvan één boek.|Twelve kilos on a Monday, of which one book.
Broodtrommel|Lunch box|0.7|pp180|kar10||r|Komt terug met de korstjes en een blaadje met 'sorry'.|Comes home with the crusts and a guilty silence.
Drinkbeker voor school|School drinking cup|1|pp90|kar10||r|Naam erop schrijven helpt. Nu is hij kwijt met naam.|Write their name on it. Now it is lost with a name.
Doos kleurpotloden|Box of coloured pencils|1|hout80|kar25||r|De witte is nog als nieuw. Generaties lang.|The white one is as good as new. For generations.
# vrijetijd
Voetbal|Football|0.5|pl430|kar30||r|Ligt op het dak van de gymzaal, met de andere.|On the roof of the school gym, with the others.
Tennisballen, koker|Tube of tennis balls|4|band230|pet40,alu5||r|Na drie sets voor de hond, na drie jaar voor de stoelpoten.|After three sets for the dog, after three years for the chair legs.
Padelracket|Padel racket|0.3|pl370|film15||r|Een knie heeft er ook een mening over.|Your knee has an opinion about it too.
Yogamat|Yoga mat|0.2|pvc1200|film15||r|Ligt opgerold achter de deur te ontspannen.|Rolled up behind the door, fully relaxed.
Set halters|Set of dumbbells|0.07|staal20000|kar800||d|Houdt al jaren uitstekend de deur open.|Has been an excellent doorstop for years.
Hometrainer|Exercise bike|0.06|staal35000,pl6000|kar4500|k20|m|De duurste kledinghanger van Nederland.|The most expensive clothes hanger in the house.
Hardloopschoenen|Running shoes|1|leer600|kar200,pap15||t|Gekocht op 1 januari.|Bought on the first of January.
Ski's met schoenen|Skis and boots|0.07|pl6000,staal2500,hout1500|film50||m|Eén week per jaar in gebruik, eenenvijftig weken in de weg.|In use one week a year, in the way for fifty-one.
Schaatsen|Ice skates|0.05|staal900,pl900|kar300||d|Liggen klaar. Het ijs niet.|Ready and waiting. The ice is not.
Tent|Tent|0.1|pl9000,alu2500|kar600||m|Past nooit meer in de zak waar hij uit kwam.|Never again fits the bag it came out of.
Festivaltentje|Festival tent|0.5|pl1800,staal500|film20||r|Kostte minder dan twee rondjes bier. Ruim hem toch maar op, je slaapt er volgend jaar weer in.|Cost less than two rounds of beer. Pack it anyway, you can sleep in it again next year.
Luchtbed|Air bed|0.4|pvc2500|kar350||r|Begint als bed, eindigt als vloer.|Starts as a bed, ends as a floor.
Koelbox|Cool box|0.1|pp3500,ps500|kar600||m|Het koelelement ligt nog thuis in de vriezer.|The ice pack is still at home in the freezer.
Barbecue, kogelmodel|Kettle barbecue|0.1|staal14000|kar2500||m|Maakt van elke man een deskundige.|Turns any man into an expert.
Zak houtskool|Bag of charcoal|5|brand12000|pap60||r|Afgekoelde as bij het restafval. Wacht een dag, anders brandt de kliko mee.|Cold ashes in general waste. Wait a day, or the wheelie bin joins in.
Wegwerpbarbecue|Disposable barbecue|2|alu150,brand1500,staal100|film10||r|Laat een perfect vierkant in het gras achter.|Leaves a perfect rectangle in the grass.
Tuinset van kunststof|Plastic garden set|0.1|pp25000|film300||m|Wit in de winkel, groen in april.|White in the shop, green by April.
Tuinslang|Garden hose|0.1|pvc4000|kar200||m|Zit in de knoop uit principe.|Tangled as a matter of principle.
Grasmaaier|Lawn mower|0.08|klein15000|kar2500|k60|e|Zondagochtend, half negen. De buurman is al op.|Sunday, half past eight. Your neighbour is up already.
Zak potgrond|Bag of potting compost|3|aarde20000|film80||p|Je koopt aarde. In een zak. Terwijl je erop staat.|You are buying earth. In a bag. While standing on it.
Gitaar|Guitar|0.05|hout2200,staal200|kar1500||d|Kent drie akkoorden en één bewoner die ze kent.|Knows three chords, and one person who knows them too.
Piano|Piano|0.01|hout150000,staal80000|||d|Gratis af te halen. Ja, echt gratis. Nee, niemand.|Free to collect. Yes, really free. No, nobody.
Boek|Book|8|pap350|film2||d|Uitgelezen is niet op. Geef hem door voor hij weer een plank vult.|Finished does not mean used up. Pass it on before it fills another shelf.
Cd|CD|0.5|pl16|ps75,pap15||r|Je hebt er nog driehonderd en niets om ze in te stoppen.|You still have three hundred and nothing to play them in.
Vinylplaat|Vinyl record|1.5|pvc150|kar90,pap20||d|Klinkt warmer, zegt iemand ongevraagd.|Sounds warmer, says someone you did not ask.
Pakje sigaretten|Pack of cigarettes|100|ove20,pl3.4|kar6,alu1,film1||r|Het filter is van plastic. Het blijft jaren liggen waar jij maar vijf minuten stond.|The filter is plastic. It will lie for years where you stood for five minutes.
Wegwerpvape|Disposable vape|10|li15,pl25,chem2|kar10||e|Een oplaadbare batterij die niemand mocht opladen.|A rechargeable battery nobody was allowed to recharge.
Aansteker|Lighter|4|pl12,staal3,chem4|||k|Nog nooit door iemand gekocht. Toch heeft iedereen er vier.|Never bought by anyone. Yet everybody has four.
Zwembandjes|Armbands|0.5|pvc120|kar20||r|Het opblazen is de eigenlijke training.|Blowing them up is the real workout.
Koffer|Suitcase|0.12|pl3500,alu600|film30||m|Van de vier wieltjes denken er drie met je mee.|Three of the four wheels agree with you on direction.
# papier
Krant|Newspaper|150|pap180|||o|Gisteren nieuws, vandaag vissenpapier, morgen een eierdoos.|Yesterday's news, today's chip wrapper, tomorrow's egg box.
Tijdschrift|Magazine|20|pap250|film3||o|Leeft het langst bij de tandarts.|Lives longest at the dentist.
Reclamefolder|Advertising leaflet|300|pap30|||o|Gedrukt, bezorgd, opgeraapt en weggegooid. Jij was alleen de tussenstop.|Printed, delivered, picked up, thrown out. You were just a stopover.
Kassabon|Till receipt|300|pap2|||r|Hoort niet bij het oud papier. Ja, echt. Er zit een laagje op dat daar niet tegen kan.|Does not go with the paper. Really. It has a coating that paper recycling cannot handle.
Pak printpapier|Ream of printer paper|2|pap2500|pap30||o|Vijfhonderd vel. De printer neemt er steeds twee tegelijk.|Five hundred sheets. The printer takes them two at a time.
Notitieboek|Notebook|3|pap300|||o|De eerste drie bladzijden zijn in je mooiste handschrift.|The first three pages are in your best handwriting.
Balpen|Ballpoint pen|10|pl8,staal1|||r|Van een bank waar je nooit klant was.|From a bank you never joined.
Plakband|Sticky tape|2|pl45|kar5||r|Het begin is onvindbaar. Dat is het hele product.|The start cannot be found. That is the whole product.
Post-its, blokje|Pad of sticky notes|4|pap45|film2||o|Herinneren je eraan dat je ze moet lezen.|They remind you to read them.
Verhuisdoos|Moving box|5|kar700|||o|Die ene met 'diversen' staat na drie jaar nog dicht.|The one marked 'misc' is still sealed three years later.
Pakketje van een webwinkel|Online shopping parcel|60|kar250,film25||b0.1|o|Een lippenbalsem in een doos voor laarzen. De lucht reisde gratis mee.|A lip balm in a box for boots. The air travelled free.
Retourpakket|Returned parcel|15|kar250,film25||b0.25|o|Drie maten besteld, één gehouden. De andere twee zien meer van Europa dan jij.|Ordered three sizes, kept one. The other two see more of Europe than you do.
Verjaardagskaart|Birthday card|15|pap25|film2||o|Van iemand die ook 'van harte' schreef en verder niets wist.|From someone who wrote 'best wishes' and then ran out of ideas.
Paspoort|Passport|0.1|pap35,pl10|||x|Je slechtste foto, tien jaar geldig.|Your worst photo, valid for ten years.
Pasje van de bank|Bank card|0.5|pvc5|pap15||r|Knip hem door de chip. Het enige moment dat een schaar en een bank samenwerken.|Cut it through the chip. The only time scissors and a bank work together.
# feest
Ballonnen, zakje|Pack of balloons|3|band60|film4||r|Eén wordt opgeblazen door opa. Opa moet even zitten.|Grandad blew one up. Grandad needs to sit down.
Heliumballon|Helium balloon|2|pl15|||r|Gaat weg zonder afscheid en landt bij iemand anders.|Leaves without saying goodbye and lands on someone else.
Confetti, zakje|Bag of confetti|1|pap100|film3||r|Je vindt het in juni nog in je schoen.|You will still find it in your shoe in June.
Slinger|Paper chain|2|pap80|film3||r|'Hoera' hangt sinds maandag aan één kant los.|'Hooray' has been hanging by one end since Monday.
Inpakpapier, rol|Roll of wrapping paper|5|pap180|film5,kar20||r|Glanzend papier is vaak plastic. Verfrommel het: springt het terug, dan is het restafval.|Shiny paper is often plastic. Scrunch it: if it springs back, it is general waste.
Plastic bekers, pak|Pack of plastic cups|3|pp150|film5||r|Iedereen pakt er vijf, want niemand weet welke van hem is.|Everyone uses five, because nobody knows which is theirs.
Kartonnen bordjes, pak|Pack of paper plates|3|kar250|film4||r|Buigen door op het moment dat de saus erop komt.|They fold the moment the sauce arrives.
Kerstpakket, de doos|Christmas hamper box|1|kar1200|film40,pap100||o|De inhoud was voor de buurvrouw. De doos blijft, 'want die is stevig'.|The contents went to the neighbour. The box stays, 'because it is a good box'.
Sterretjes, pakje|Pack of sparklers|1|staal60|kar15||r|Je naam schrijven in licht. Niemand kon hem lezen.|Writing your name in light. Nobody could read it.
Kerstcracker|Christmas cracker|4|kar60,pl5|||r|Een knal, een kroontje en een grap. De grap is het afval.|A bang, a crown and a joke. The joke is the waste.
Carnavalspak|Fancy dress costume|0.5|tex500|film15||r|Is dit jaar een banaan. Volgend jaar weer een banaan, maar krapper.|A banana this year. A banana next year too, only tighter.
Verjaardagskaarsjes|Birthday candles|1|chem20|kar5||r|Je blaast op de taart en deelt hem daarna uit.|You blow all over the cake and then hand it round.
Goudkleurige huwelijksbedankjes|Wedding favours|0.1|sui3000,pl900|kar800||r|Vijf amandelen in tule. Honderd keer. Niemand weet waarom.|Five almonds in netting. A hundred times. Nobody knows why.
Surprise van papier-maché|Papier-mâché surprise gift|1|pap800,chem200|||r|Zes uur knutselen, tien seconden slopen. Nederland op zijn best.|Six hours to make, ten seconds to wreck. The Dutch at their finest.
Gouden ring|Gold ring|0.03|goud4|kar60||d|Wordt al duizenden jaren omgesmolten. Misschien zat hij ooit aan een farao.|Gold has been melted down for thousands of years. Yours may once have been a pharaoh's.
# dier
Zak kattenbrokken|Bag of cat biscuits|12|kip600,tar1200|film45||p|De kat kijkt naar de bak, ziet de bodem en belt haar advocaat.|The cat sees the bottom of the bowl and calls her lawyer.
Blikje kattenvoer|Tin of cat food|200|kip60,vis15|blik35||p|Gisteren haar lievelingssmaak. Vandaag een belediging.|Yesterday her favourite. Today an insult.
Zak kattenbakvulling|Bag of cat litter|20|steen10000|pap80||r|Je sjouwt tien kilo naar binnen en, in delen, twaalf kilo naar buiten.|You carry ten kilos in and, in instalments, twelve kilos out.
Zak hondenbrokken|Bag of dog biscuits|10|kip2500,tar8000|film120||p|Op in een maand. De hond vindt acht minuten een redelijk schema.|Gone in a month. The dog feels eight minutes would be reasonable.
Hondenpoepzakje|Dog poo bag|700|film4|||r|Je strikt het dicht als een cadeautje. Geef het niet aan iemand.|You tie it up like a present. Do not give it to anyone.
Hondenspeeltje met piep|Squeaky dog toy|6|band120|kar10||r|De piep wordt binnen het uur operatief verwijderd.|The squeaker is surgically removed within the hour.
Krabpaal|Cat scratching post|0.2|hout6000,pl1500|kar2000||m|Staat naast de bank. De kat kiest de bank.|Stands next to the sofa. The cat picks the sofa.
Kauwbot|Dog chew|30|bd50|film3||r|Duurt een kwartier en één vlek op het kleed.|Lasts fifteen minutes and one stain on the rug.
Aquarium met pomp|Aquarium with pump|0.07|glas18000,klein800|kar2500|k700|m|Zestig liter water en drie vissen die elkaar niet mogen.|Sixty litres of water and three fish who dislike each other.
Vogelvoer, vetbollen|Fat balls for birds|6|ove600|pl15,kar20||r|Hang ze zonder netje. De mees heeft geen schaar.|Hang them without the net. Blue tits do not carry scissors.
# onderweg
Stadsfiets|City bike|0.1|staal16000,pl1500,band1500|kar1500||d|In een Nederlandse stad wisselt hij vanzelf van eigenaar.|In a Dutch city it changes owner all by itself.
Elektrische fiets|Electric bike|0.12|staal17000,alu5000,li3000,band1600|kar4000|k250|e|Tegenwind is nu iets van andere mensen.|Headwind is now something that happens to other people.
Racefiets|Road bike|0.1|alu6000,pl2500,band700|kar4000||d|Een kilo lichter voor duizend euro. Koffie weglaten is gratis.|A kilo lighter for a thousand euros. Skipping cake is free.
Bakfiets, elektrisch|Electric cargo bike|0.1|staal35000,hout10000,li4000,band3000|kar5000|k400|e|Vervangt de tweede auto en neemt evenveel ruimte op de stoep in.|Replaces the second car and takes up just as much pavement.
Binnenband|Inner tube|1|band150|kar25||r|Plakken kost vijf minuten en je vader wordt er gelukkig van.|A patch takes five minutes and makes your father proud.
Fietslampje|Bike light|2|klein40|kar20,pl15||e|Werkt uitstekend, tot er politie staat.|Works perfectly, until you meet a police officer.
Scooter op benzine|Petrol moped|0.1|staal70000,pl18000,band5000||b600|b|Kleine motor, groot zelfvertrouwen.|Small engine, big self-belief.
Elektrische scooter|Electric moped|0.1|staal65000,pl18000,li12000,band5000||k900|b|Zo stil dat je hem pas hoort als hij sorry zegt.|So quiet you only hear it when it apologises.
Motorfiets|Motorcycle|0.07|staal140000,alu50000,pl15000,band12000||b3500|b|Spaart tijd, kost verzekering.|Saves time, costs insurance.
Kleine auto op benzine|Small petrol car|0.07|staal700000,pl170000,alu90000,glas28000,band32000||b9500|b|Staat bijna zijn hele leven stil. Dat deel doet hij heel schoon.|Spends nearly all its life parked. It is very clean at that.
Gezinsauto op benzine|Petrol family car|0.07|staal900000,pl230000,alu150000,glas35000,band40000||b13500|b|Je verstookt ruim tien keer zijn eigen gewicht aan benzine. Hij vraagt nooit om een dieet.|You burn several times its own weight in petrol. It never asks for a diet.
Gezinsauto op diesel|Diesel family car|0.06|staal950000,pl230000,alu150000,glas35000,band42000||d11500|b|Ging van verstandige keuze naar verdachte zonder zelf te bewegen.|Went from sensible choice to suspect without moving an inch.
SUV op benzine|Petrol SUV|0.06|staal1250000,pl310000,alu220000,glas45000,band56000||b19000|b|Gebouwd voor de bergen, geparkeerd bij de hockeyclub.|Built for the mountains, parked at the hockey club.
Elektrische auto|Electric car|0.06|staal950000,pl240000,alu250000,glas38000,band44000,li400000||k36000|b|Begint met achterstand door de accu en haalt die rijdend in. De schildpad en de haas, met stoelverwarming.|Starts behind because of the battery and catches up as it drives. The tortoise and the hare, with heated seats.
Grote elektrische SUV|Large electric SUV|0.05|staal1250000,pl320000,alu380000,glas48000,band60000,li600000||k46000|b|De accu alleen weegt ongeveer evenveel als een oude Eend.|The battery alone weighs about as much as a vintage 2CV.
Hybride auto|Hybrid car|0.06|staal950000,pl235000,alu170000,glas36000,band41000,li40000||b9500|b|Kan niet kiezen en doet daarom allebei.|Cannot decide, so does both.
Camper|Campervan|0.04|staal1700000,pl600000,alu250000,hout250000,glas50000,band70000||d18000|b|Vrijheid met een chemisch toilet.|Freedom with a chemical toilet.
Caravan|Caravan|0.03|staal450000,pl250000,alu150000,hout250000,band20000|||b|Staat elf maanden in een schuur te dromen van een file bij Lyon.|Spends eleven months in a shed dreaming of a traffic jam near Lyon.
Set autobanden|Set of car tyres|0.3|band36000|||b|Je rijdt er in hun leven kilo's rubber af. Dat ligt langs de weg, of in de sloot.|They shed kilos of rubber in their lifetime. It is by the roadside, or in the ditch.
Accu van de auto|Car battery|0.2|staal12000,pl2000|||x|Lood en zuur. De garage neemt hem graag terug, want er zit geld in.|Lead and acid. The garage gladly takes it back, because there is money in it.
Motorolie, verversing|Oil change|1|chem4000|hdpe200||k|Vier liter oude olie. Nooit in de put, want die put is dezelfde als die van de eendjes.|Four litres of old oil. Never down the drain, which is where the ducks live.
Autowasbeurt|Car wash|10|wat150000,chem100||k1|w|Honderdvijftig liter water. De vogels staan al klaar.|A hundred and fifty litres of water. The birds are already waiting.
Luchtverfrisser in boomvorm|Tree-shaped air freshener|3|pap5,chem2|film2||r|Een dennenboom van karton om de frietlucht te verbergen.|A cardboard pine tree to hide the smell of chips.
Supboard|Paddleboard|0.15|pvc9000,pl1000|kar2500||m|Je staat op het water alsof het niks is, precies één foto lang.|You stand on the water like it is nothing, for exactly one photo.
Rubberboot|Inflatable dinghy|0.12|pvc14000,hout2000|kar2000||m|Opgepompt met de mond, door de jongste.|Blown up by mouth, by the youngest.
Kano van polyester|Fibreglass canoe|0.04|gvk28000|||m|Draait altijd naar links, zegt degene die rechts zit.|Always veers left, says whoever is steering.
Open sloep met diesel|Open launch with diesel|0.03|gvk900000,staal250000,hout60000||d3000|m|Twee weken varen, vijftig weken poetsen. Elke eigenaar zegt dat dat het leukste is.|Two weeks sailing, fifty weeks polishing. Every owner claims that is the fun part.
Elektrische sloep|Electric launch|0.03|gvk850000,staal120000,li180000,hout60000||k5000|m|Je hoort eindelijk wat de mensen aan wal over je zeggen.|At last you can hear what people ashore are saying about you.
Zeiljacht van polyester|Fibreglass sailing yacht|0.02|gvk2800000,staal1600000,alu200000,hout300000||d2500|m|De wind is gratis. Dat is dan ook het enige.|The wind is free. Nothing else is.
Motorjacht|Motor yacht|0.02|gvk6000000,staal3000000,alu400000,hout600000||d60000|m|De twee mooiste dagen zijn koop en verkoop. Voor de sloop is nog geen feestdag bedacht.|The two best days are buying and selling. Nobody has invented a party for the scrapping.
Waterscooter|Jet ski|0.05|gvk180000,staal120000,pl40000||b2500|m|Maakt van één liter benzine vier boze vissers.|Turns one litre of petrol into four angry anglers.
Vliegticket naar Barcelona, retour|Return flight to Barcelona|0.7|||vs2500|x|Het tasje mocht niet mee, de rest van het vliegtuig wel.|Your little bag was not allowed on. The rest of the aeroplane was.
Vliegticket naar Bangkok, retour|Return flight to Bangkok|0.2|||vl18500|x|Je komt ontspannen terug, met drie olifantenbroeken.|You come back relaxed, with three pairs of elephant trousers.
Zwemvest|Life jacket|0.15|pl900|film15||r|Staat niemand, redt iedereen.|Suits nobody, saves everybody.
Parkeerbon|Parking ticket|1|pap5|||o|Het enige papier dat je onder je ruitenwisser bewaart.|The only paper you keep under your windscreen wiper.
`;
