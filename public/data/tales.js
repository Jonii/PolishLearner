/* ═══════════════════════════════════════════════════════════════
   tales.js — Stories built on one root

   Each story takes one word and sends it through all its prefixes. On
   the page the prefixes are missing, and the learner puts them back.

     { id, t: title, en: the title in English, root: the word it is
       built on, nest: the family it belongs to, lines: [
         ['Rano kot {wy-szedł} z domu.', 'In the morning the cat left the house.'],
         … ] }

     {wy-szedł}            the gap: what stands before the hyphen
     {nad-szedł|przy}      przyszedł would be right as well
     {ob-chodzi=concern}   which of the word's meanings it is, where the
                           English line does not use the word itself
     {czytał/przeczytał:going}   a choice of aspect, the right one
                           first; then why (at the end of this file)
     names: { Parapies: '…' }    what is said of a name made up for the story
     ¶ at the start of a line: a new paragraph. A line that begins with
     a dash is somebody speaking; it starts one by itself, and so does
     what follows it.

   The English line must settle which prefix it is. What else fits it
   stands after the |. A word that is asked for may not stand anywhere
   else in the story, nor in its title. Every word in a gap really has
   the root of the story: powieść, a novel, is told, not led.

   Depends on: PL (core.js)
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  PL.tales({
    'On the way': [
      { id: 'kot', t: 'Kot', en: 'The cat', root: 'iść', nest: 'isc', lines: [
        ['Rano kot {wy-szedł} z domu, bo w kuchni nie było nic do jedzenia.', 'In the morning the cat left the house, because there was nothing to eat in the kitchen.'],
        ['{Prze-szedł} przez ulicę, {w-szedł} do sklepu rybnego i {pod-szedł} do lady.', 'He crossed the street, walked into the fishmonger’s and went up to the counter.'],
        ['{Ob-szedł} ją dookoła, ale nikt mu nic nie dał, więc {od-szedł|wy} głodny.', 'He walked all the way round it, but nobody gave him anything, so he walked away hungry.'],
        ['Po drodze {za-szedł|w} do biblioteki i zasnął na gazetach.', 'On his way he dropped in at the library and fell asleep on the newspapers.'],
        ['Kiedy {nad-szedł|przy} wieczór, bibliotekarka zgasiła światło, a kot {z-szedł} po schodach na ulicę.', 'When evening came, the librarian turned off the light, and the cat went down the steps to the street.'],
        ['¶Szukali go już wszyscy: dzieci, babcia, nawet listonosz.', 'By now everybody was looking for him: the children, Grandma, even the postman.'],
        ['Kot {do-szedł} do bramy, popatrzył na nas i {prze-szedł=pass} obok, jakby nas nie znał.', 'The cat got as far as the gate, looked at us and walked past as if he did not know us.'],
        ['Sąsiedzi {roze-szli} się do domów, a kot {po-szedł} prosto do kuchni.', 'The neighbours went off, each to their own home, and the cat went straight to the kitchen.'],
        ['Na stole leżała ryba.', 'On the table lay a fish.'],
      ] },
      { id: 'buty', t: 'Stare buty', en: 'Old boots', root: 'chodzić', nest: 'isc', lines: [
        ['Dziadek wstaje, kiedy {ws-chodzi} słońce, a o siódmej {wy-chodzi} z domu.', 'Grandpa gets up when the sun rises, and at seven he leaves the house.'],
        ['{Prze-chodzi} przez park, {za-chodzi|w=drop in} do piekarni po bułki i {przy-chodzi} do nas na śniadanie.', 'He walks through the park, drops in at the bakery for rolls and comes to us for breakfast.'],
        ['Nigdy nie dzwoni. {W-chodzi} i siada przy stole.', 'He never rings the bell. He walks in and sits down at the table.'],
        ['– {Nad-chodzi|przy} zima – mówi mama – a twoje buty {po-chodzą} jeszcze z wojska.', '“Winter is coming,” says Mum, “and your boots go back to your army days.”'],
        ['– Podeszwy już od nich {od-chodzą=come off}! – dodaje tata.', '“The soles are coming off them already!” adds Dad.'],
        ['– Nic mnie to nie {ob-chodzi=concern} – mówi dziadek i bierze drugą bułkę.', '“I couldn’t care less,” says Grandpa and takes another roll.'],
        ['¶Kiedy {do-chodzi|nad=be getting on for} ósma, wszyscy się {roz-chodzą}: rodzice do pracy, ja do szkoły.', 'When it is getting on for eight, we all go our separate ways: my parents to work, me to school.'],
        ['Dziadek {s-chodzi} do piwnicy i naprawia buty sąsiadów.', 'Grandpa goes down to the cellar and mends the neighbours’ shoes.'],
        ['W całej kamienicy {u-chodzi} za najlepszego szewca, więc ludzie {pod-chodzą} do niego nawet na ulicy.', 'In the whole building he is considered the best cobbler, so people come up to him even in the street.'],
        ['¶W niedzielę {ob-chodził} dziewięćdziesiąte urodziny.', 'On Sunday he celebrated his ninetieth birthday.'],
        ['Dostał od nas nowe buty. Postawił je w szafie i dalej chodzi w starych.', 'We gave him new boots. He put them in the wardrobe and goes on wearing the old ones.'],
      ] },
      { id: 'skrot', t: 'Skrót', en: 'The short cut', root: 'jechać', nest: 'jechac', lines: [
        ['{Wy-jechaliśmy} z domu o ósmej, bo babcia podaje obiad punktualnie o pierwszej.', 'We left home at eight, because Grandma serves lunch at one on the dot.'],
        ['Tata {prze-jechał} przez most i nagle {z-jechał=turn off} z głównej drogi.', 'Dad drove across the bridge and suddenly turned off the main road.'],
        ['– Znam skrót – powiedział i {w-jechał|z} do lasu.', '“I know a short cut,” he said and drove into the forest.'],
        ['¶Do jeziora {do-jechaliśmy|za} szybko, ale potem {ob-jechaliśmy} je trzy razy.', 'We got to the lake quickly, but then we drove around it three times.'],
        ['Za czwartym razem {na-jechaliśmy|w=run over} na gwóźdź.', 'The fourth time we ran over a nail.'],
        ['Po godzinie {nad-jechał|przy|pod} traktor. Rolnik pomógł nam zmienić koło, pokazał drogę i {od-jechał|po}.', 'An hour later a tractor came along. The farmer helped us to change the wheel, showed us the way and drove off.'],
        ['¶Kiedy {pod-jechaliśmy|za|przy|do} pod dom babci, była szósta, a kuzyni już się {roz-jechali} do domów.', 'When we pulled up outside Grandma’s house, it was six o’clock, and my cousins had already driven off home in all directions.'],
        ['– Ładny mi skrót! – powiedziała babcia i podgrzała nam rosół.', '“Some short cut!” said Grandma and warmed up the broth for us.'],
        ['¶Do domu {po-jechaliśmy} główną drogą. Po drodze {za-jechaliśmy|pod|w|z} tylko na stację benzynową, gdzie tata kupił mapę.', 'We went home by the main road. On the way we only pulled in at a petrol station, where Dad bought a map.'],
      ] },
      { id: 'pianino', t: 'Pianino', en: 'The piano', root: 'nieść', nest: 'niesc', lines: [
        ['Ciocia kupiła stare pianino. Czterech mężczyzn {w-niosło|za|wy=carry up} je na czwarte piętro.', 'My aunt bought an old piano. Four men carried it up to the fourth floor.'],
        ['Nie mieściło się w drzwiach, więc sąsiad {przy-niósł} śrubokręt, a drzwi {wy-nieśliśmy} na balkon.', 'It would not go through the door, so a neighbour brought a screwdriver, and we took the door out onto the balcony.'],
        ['Jeden z mężczyzn za wysoko {pod-niósł|u} swój róg i spadła lampa.', 'One of the men lifted his corner too high, and a lamp came down.'],
        ['Wszystkie koszty {po-niosła} ciocia.', 'My aunt bore all the costs.'],
        ['¶Grała codziennie od szóstej rano. Wieść szybko się {roz-niosła|po=spread}.', 'She played every day from six in the morning. Word soon got around.'],
        ['Pani z dołu nie mogła tego {z-nieść} i {do-niosła} o wszystkim administracji.', 'The lady downstairs could not stand it and reported everything to the management.'],
        ['Administrator przyszedł, posłuchał i następnego dnia {prze-niósł|wy} się na wieś.', 'The manager came, listened, and the next day he moved to the country.'],
        ['¶Po roku ciocia {od-niosła} sukces: zagrała „Sto lat” bez jednej pomyłki.', 'After a year my aunt achieved success: she played “Sto lat” without a single mistake.'],
        ['{Wz-nieśliśmy} toast, a potem {za-nieśliśmy|przy} pani z dołu kawałek tortu.', 'We raised a toast, and then we took the lady downstairs a piece of cake.'],
        ['Na urodziny ciocia dostała od wnuka trąbkę.', 'For her birthday my aunt got a trumpet from her grandson.'],
      ] },
    ],

    'About the house': [
      { id: 'szafa', t: 'Szafa', en: 'The wardrobe', root: 'łożyć', nest: 'klad', lines: [
        ['Zamówiliśmy szafę. Kurier {po-łożył|z} w przedpokoju trzy płaskie paczki.', 'We ordered a wardrobe. The courier put three flat parcels down in the hall.'],
        ['– {Z-łożymy=assemble} ją przed obiadem – powiedział mąż.', '“We’ll put it together before lunch,” said my husband.'],
        ['¶{Roz-łożyliśmy|po} na podłodze koc i {wy-łożyliśmy|po} na niego wszystkie śruby.', 'We spread a blanket out on the floor and laid all the screws out on it.'],
        ['Instrukcję {od-łożyłam|po} na bok: kto by to czytał!', 'I put the instructions aside: who reads that sort of thing!'],
        ['Mąż {za-łożył|w|na} okulary i {przy-łożył} jedną deskę do drugiej.', 'My husband put on his glasses and held one board against the other.'],
        ['Śruby {w-łożyliśmy=put in} do dziur, a pod krótszą nogę {pod-łożyliśmy|w|po} książkę.', 'We put the screws into the holes, and under the shorter leg we slid a book.'],
        ['O dziesiątej wieczorem szafa stała. Zostało nam tylko sześć śrub.', 'At ten in the evening the wardrobe was standing. We had only six screws left over.'],
        ['¶{U-łożyłam|po} w niej swetry, równo, jeden na drugim.', 'I arranged the jumpers in it, neatly, one on top of another.'],
        ['Mąż {do-łożył|w|po} jeszcze jeden i wtedy szafa {z-łożyła} się jak domek z kart.', 'My husband added one more, and then the wardrobe folded up like a house of cards.'],
        ['Sprzątanie {prze-łożyliśmy|od=postpone} na następny dzień.', 'We put off the cleaning till the next day.'],
        ['{Na-łożyłam} nam bigosu i wreszcie przeczytaliśmy instrukcję.', 'I served us some bigos, and at last we read the instructions.'],
      ] },
      { id: 'goscie', t: 'Goście', en: 'The guests', root: 'stawić', nest: 'stawic', lines: [
        ['Goście mieli przyjść o szóstej. Ola {na-stawiła|u} piekarnik i {w-stawiła} ciasto.', 'The guests were due at six. Ola set the oven and put the cake in.'],
        ['Komodę {prze-stawiliśmy|w} do sypialni, a rowery {wy-stawiliśmy} na balkon.', 'We moved the chest of drawers to the bedroom and put the bicycles out on the balcony.'],
        ['Pod cieknący kran {pod-stawiliśmy|po|w} miskę.', 'Under the dripping tap we put a bowl.'],
        ['{Ze-stawiliśmy=put together} dwa stoły i {roz-stawiliśmy|u} krzesła. Jednego brakowało, więc {do-stawiliśmy|przy} taboret z łazienki.', 'We pushed two tables together and set out the chairs. One was missing, so we added a stool from the bathroom.'],
        ['Na środku stołu Ola {po-stawiła|u} świece.', 'In the middle of the table Ola put candles.'],
        ['¶O szóstej wszystko było gotowe. O siódmej {od-stawiłem|ze=put aside} rosół z ognia.', 'At six everything was ready. At seven I took the broth off the heat.'],
        ['O ósmej kot {nad-stawił|na} uszu: dzwonił telefon.', 'At eight the cat pricked up its ears: the phone was ringing.'],
        ['– I co? – zapytała mama. – Wszystko gotowe na jutro?', '“Well?” asked Mum. “Is everything ready for tomorrow?”'],
      ] },
      { id: 'kwiaty', t: 'Kwiaty', en: 'The flowers', root: 'lać', nest: 'lac', lines: [
        ['Chciałam tylko {pod-lać} kwiaty.', 'I only wanted to water the flowers.'],
        ['{Na-lałam|w} wody do konewki. Było jej za dużo, więc trochę {od-lałam|wy|z|prze|u} do wanny.', 'I poured some water into the watering can. There was too much of it, so I poured a little off into the bath.'],
        ['Wtedy zadzwonił telefon, konewka się przewróciła i cała woda się {roz-lała|wy}.', 'Then the phone rang, the watering can tipped over and all the water spilled.'],
        ['¶Po chwili stał przede mną sąsiad z dołu.', 'A moment later the neighbour from downstairs was standing in front of me.'],
        ['– Dziś rano {ob-lałem} egzamin – powiedział cicho – a teraz {za-lała} mnie pani.', '“This morning I failed an exam,” he said quietly, “and now you have flooded me.”'],
        ['¶Zaparzyłam mu herbatę, {do-lałam|w} do niej rumu i obiecałam, że {prze-leję} mu pieniądze na nowy sufit.', 'I made him some tea, added some rum to it and promised to transfer him the money for a new ceiling.'],
        ['Wypił pół filiżanki, wstał, ukłonił się i {wy-lał|roz} resztę na mój dywan.', 'He drank half a cup, stood up, bowed and poured the rest out onto my carpet.'],
        ['– Jesteśmy kwita – powiedział. Miał rację.', '“We’re quits,” he said. He was right.'],
      ] },
      { id: 'slub', t: 'Ślub', en: 'The wedding', root: 'brać', nest: 'brac', lines: [
        ['W sobotę nasi sąsiedzi mieli się {po-brać}.', 'On Saturday our neighbours were to get married.'],
        ['Żona {wy-brała} mi krawat i {do-brała|wy} do niego koszulę.', 'My wife chose a tie for me and matched a shirt to it.'],
        ['{U-brałem} się elegancko, ale potem wylałem na siebie kawę i musiałem się {prze-brać}.', 'I dressed smartly, but then I spilled coffee over myself and had to change.'],
        ['Po drodze {ode-braliśmy|za} z cukierni tort i {za-braliśmy|ode} ciocię Halinę.', 'On the way we picked up the cake from the confectioner’s and took Aunt Halina along.'],
        ['¶Przed kościołem {ze-brało} się ze sto osób. Śpiewaliśmy, płakaliśmy i rzucaliśmy ryżem.', 'About a hundred people had gathered in front of the church. We sang, we cried and we threw rice.'],
        ['Dopiero przy stole pan młody zapytał, kim jesteśmy.', 'Only at the table did the groom ask who we were.'],
        ['Nasi sąsiedzi brali ślub w kościele obok.', 'Our neighbours were getting married in the church next door.'],
        ['¶Ciocia Halina {na-brała=scoop up} sobie bigosu i nie miała zamiaru wychodzić.', 'Aunt Halina had helped herself to bigos and had no intention of leaving.'],
        ['{Za-braliśmy} się więc do jedzenia. Tort i tak był nasz.', 'So we got down to eating. The cake was ours anyway.'],
      ] },
      { id: 'krowki', t: 'Krówki', en: 'Fudge', root: 'trzymać', nest: 'trzymac', lines: [
        ['W Nowy Rok tata obiecał, że przez miesiąc nie zje nic słodkiego.', 'On New Year’s Day Dad promised not to eat anything sweet for a month.'],
        ['– Nie {wy-trzymasz} – powiedziała mama.', '“You won’t hold out,” said Mum.'],
        ['– Ja zawsze {do-trzymuję} słowa – odpowiedział tata.', '“I always keep my word,” replied Dad.'],
        ['¶Pierwszy tydzień jakoś {prze-trzymał|wy}.', 'He got through the first week somehow.'],
        ['W drugim {za-trzymał} się przed cukiernią, {ws-trzymał|za} oddech i poszedł dalej.', 'In the second he stopped in front of a cake shop, held his breath and walked on.'],
        ['Mama {pod-trzymywała} go na duchu, a pączki jadła w łazience.', 'Mum kept his spirits up, and ate her doughnuts in the bathroom.'],
        ['¶W trzecim {o-trzymał} paczkę od cioci z Krakowa: dwa kilo krówek.', 'In the third he received a parcel from his aunt in Kraków: two kilos of fudge.'],
        ['– {Po-trzymaj|prze|za|przy} je do końca miesiąca – poprosił mnie. – I nie dawaj mi ani jednej.', '“Hold on to it until the end of the month,” he asked me. “And don’t give me a single piece.”'],
        ['¶Ostatniego dnia przyszedł do mojego pokoju.', 'On the last day he came to my room.'],
        ['– Udało się! Gdzie są krówki?', '“I’ve done it! Where is the fudge?”'],
        ['– Nie ma. Ja nie {wy-trzymałem}.', '“It’s gone. I couldn’t hold out.”'],
      ] },
    ],

    'Among people': [
      { id: 'paczka', t: 'Paczka', en: 'The parcel', root: 'dać', nest: 'dac', lines: [
        ['Marek chciał {na-dać} paczkę do siostry w Gdańsku. Trzeba {do-dać}, że był to dzień przed Wigilią.', 'Marek wanted to send a parcel to his sister in Gdańsk. I should add that it was the day before Christmas Eve.'],
        ['Pani na poczcie {po-dała|wy} mu formularz i {za-dała} kilka pytań.', 'The woman at the post office handed him a form and asked a few questions.'],
        ['To był nie ten formularz. Marek go {od-dał} i stanął w drugiej kolejce.', 'It was the wrong form. Marek gave it back and joined another queue.'],
        ['¶{W-dał} się tam w rozmowę ze starszym panem.', 'There he got into a conversation with an elderly gentleman.'],
        ['– Niech się pan nie {pod-daje} – radził tamten. – Ja tu stoję od rana.', '“Don’t give up,” the other advised him. “I have been standing here since morning.”'],
        ['¶Po godzinie wreszcie się {u-dało}. Marek {wy-dał} trzydzieści złotych na znaczki, a zapasowy formularz schował: może się {przy-da|na}.', 'An hour later it worked out at last. Marek spent thirty zlotys on stamps and kept a spare form: it might come in handy.'],
        ['Dopiero pod domem coś {wy-dało|z} mu się dziwne. W kieszeni nie było kluczy.', 'Only outside his house did something seem strange to him. There were no keys in his pocket.'],
        ['Klucze jechały już do Gdańska.', 'The keys were already on their way to Gdańsk.'],
      ] },
      { id: 'kolacja', t: 'Kolacja dla dwojga', en: 'Dinner for two', root: 'mówić', nest: 'mowic', lines: [
        ['Adam {u-mówił=arrange to meet} się z Ewą na kolację.', 'Adam arranged to have dinner with Ewa.'],
        ['Wcześniej dwa razy {od-mówiła} i za każdym razem miała inną {wy-mówkę}.', 'She had refused twice before, and each time she had had a different excuse.'],
        ['W restauracji Adam {za-mówił} najdroższe danie w karcie, choć nie umiał go {wy-mówić}.', 'At the restaurant Adam ordered the most expensive dish on the menu, although he could not pronounce it.'],
        ['Kelner {prze-mówił} do niego po francusku.', 'The waiter addressed him in French.'],
        ['¶{Roz-mowa} się nie kleiła. Adam {do-mówił|za} wina, a Ewa spojrzała na zegarek.', 'The conversation would not get going. Adam ordered some more wine, and Ewa looked at her watch.'],
        ['– Muszę ci coś powiedzieć – zaczęła w końcu. – {Na-mówiła} mnie na to siostra.', '“I must tell you something,” she began at last. “It was my sister who talked me into this.”'],
        ['– A mnie kolega! – zawołał Adam. – Oni się {z-mówili|u}!', '“And a friend talked me into it!” cried Adam. “They plotted this together!”'],
        ['¶Śmiali się tak głośno, że kelner uciekł do kuchni.', 'They laughed so loud that the waiter fled to the kitchen.'],
        ['Na deser poszli na pierogi.', 'For dessert they went out for pierogi.'],
      ] },
      { id: 'sernik', t: 'Sernik babci', en: 'Grandma’s cheesecake', root: 'pisać', nest: 'pisac', lines: [
        ['Nikt nie znał {prze-pisu} na sernik babci. „To tajemnica” – mówiła.', 'Nobody knew the recipe for Grandma’s cheesecake. “It’s a secret,” she would say.'],
        ['W osiemdziesiąte urodziny zawołała Zosię.', 'On her eightieth birthday she called Zosia over.'],
        ['– Weź zeszyt i wszystko {za-pisz|s}.', '“Take a notebook and write it all down.”'],
        ['¶Zosia {s-pisała|za|wy} wszystkie składniki, od jajek po wanilię. W połowie {wy-pisał} się długopis.', 'Zosia listed all the ingredients, from the eggs to the vanilla. Halfway through, the pen ran out.'],
        ['– {Do-pisz|w|za} jeszcze szczyptę soli – powiedziała babcia na końcu i {pod-pisała} się na dole.', '“Add a pinch of salt to the list, too,” said Grandma at the end, and signed her name at the bottom.'],
        ['¶Zosia {na-pisała} do pewnej gazety i {o-pisała} w liście, jak babcia piecze.', 'Zosia wrote to a magazine, and in the letter she described how Grandma bakes.'],
        ['Gazeta {od-pisała} po tygodniu: „Sernik jest znakomity. Drukowaliśmy go w 1974 roku”.', 'The magazine wrote back after a week: “The cheesecake is superb. We printed it in 1974.”'],
        ['¶Babcia wzruszyła ramionami.', 'Grandma shrugged her shoulders.'],
        ['– No to co, że go {prze-pisałam|s|od=copy out}? Sól jest moja.', '“So what if I copied it? The salt is mine.”'],
      ] },
      { id: 'kowalska', t: 'Pani Kowalska', en: 'Mrs Kowalska', root: 'glądać', nest: 'glad', lines: [
        ['Pani Kowalska całymi dniami {wy-gląda} przez okno.', 'Mrs Kowalska looks out of the window for days on end.'],
        ['Kiedy na podwórko wchodzi ktoś obcy, {przy-gląda} mu się bardzo uważnie.', 'When a stranger comes into the yard, she watches him very closely.'],
        ['{Za-gląda} nam do toreb i {prze-gląda} nasze gazety.', 'She peeks into our bags and looks through our newspapers.'],
        ['– Ja nikogo nie {pod-glądam} – mówi. – Ja tylko {do-glądam} porządku.', '“I don’t spy on anybody,” she says. “I just look after things here.”'],
        ['Wieczorem {o-gląda} kryminały.', 'In the evening she watches crime films.'],
        ['¶Miesiąc temu z piwnicy zniknęły trzy rowery. Policjant {roz-glądał} się bezradnie.', 'A month ago three bicycles disappeared from the cellar. The policeman looked around helplessly.'],
        ['– Złodziej {wy-gląda} na listonosza – powiedziała pani Kowalska. – Ma wąsy, zielony plecak i lewy but bez sznurówki.', '“The thief looks like a postman,” said Mrs Kowalska. “He has a moustache, a green rucksack and no lace in his left shoe.”'],
        ['¶Złapali go po godzinie.', 'An hour later they had caught him.'],
        ['Od tej pory to my pierwsi mówimy jej dzień dobry.', 'Since then we have been the first to say good morning to her.'],
      ] },
      { id: 'mecz', t: 'Mecz', en: 'The match', root: 'bić', nest: 'bic', lines: [
        ['Na podwórku graliśmy zawsze do pierwszej szyby.', 'In the yard we always played until the first broken window.'],
        ['W niedzielę Kuba mocno {wy-bił|od} piłkę spod naszej bramki.', 'On Sunday Kuba booted the ball out from in front of our goal.'],
        ['Piłka {od-biła} się od drzewa, przeleciała nad płotem i {roz-biła|wy|z} okno pani Nowak.', 'The ball bounced off a tree, flew over the fence and smashed Mrs Nowak’s window.'],
        ['Zegar właśnie {wy-bił} szóstą.', 'The clock had just struck six.'],
        ['– {Za-biję|u} was! – krzyknęła pani Nowak.', '“I’ll kill you!” shouted Mrs Nowak.'],
        ['¶Tata {przy-bił} do ramy kawałek deski, a mama {u-biła} pianę na ciasto dla sąsiadki.', 'Dad nailed a piece of board to the frame, and Mum whipped egg whites for a cake for our neighbour.'],
        ['W poniedziałek pani Nowak przyszła na podwórko w sportowych butach.', 'On Monday Mrs Nowak came into our yard in trainers.'],
        ['– Dajcie mi tę piłkę – powiedziała.', '“Give me that ball,” she said.'],
        ['Kuba chciał ją zatrzymać i {na-bił} sobie guza.', 'Kuba wanted to stop her and got a bump on the head.'],
        ['A pani Nowak {po-biła|prze} nasz rekord: dwie szyby jednym strzałem.', 'And Mrs Nowak broke our record: two panes with one shot.'],
      ] },
    ],

    'Words that have come a long way': [
      { id: 'sukienka', t: 'Czerwona sukienka', en: 'The red dress', root: 'jąć', nest: 'jac', lines: [
        ['Na {przy-jęcie} u prezesa zaprosili całą firmę, bez {wy-jątku}.', 'The whole company was invited to the party at the boss’s, without exception.'],
        ['Stefan {zd-jął} w przedpokoju buty, choć nikt inny tego nie zrobił.', 'Stefan took off his shoes in the hall, although nobody else did.'],
        ['Miał dziurę w skarpetce i bardzo się tym {prze-jął}.', 'He had a hole in his sock and took it very much to heart.'],
        ['¶Usiadł w kącie, {wy-jął} telefon i udawał, że jest {za-jęty}.', 'He sat down in a corner, took out his phone and pretended to be busy.'],
        ['Oglądał {zd-jęcia} swojego kota.', 'He was looking at photos of his cat.'],
        ['¶Podeszła do niego pani w czerwonej sukience.', 'A lady in a red dress came up to him.'],
        ['– Nie mam {po-jęcia}, kim są ci wszyscy ludzie – powiedziała.', '“I have no idea who all these people are,” she said.'],
        ['Też była bez butów.', 'She had no shoes on, either.'],
        ['¶Stefan {pod-jął} szybką decyzję i poprosił ją do tańca.', 'Stefan made a quick decision and asked her to dance.'],
        ['{Ob-jął=put one’s arms round} ją i tańczyli do rana.', 'He put his arm around her, and they danced until morning.'],
        ['W poniedziałek spotkali się znowu, w jej gabinecie. To ona była prezesem.', 'On Monday they met again, in her office. She was the boss.'],
      ] },
      { id: 'walizka', t: 'Walizka', en: 'The suitcase', root: 'paść', nest: 'pasc', lines: [
        ['Wuj Leon {po-padł|w} w długi i zniknął.', 'Uncle Leon got into debt and disappeared.'],
        ['Po latach {przy-padkiem} przeczytałem w gazecie, że umarł. Zostawił nam w {s-padku} stary dom.', 'Years later I read in the paper, by chance, that he had died. He had left us an old house as our inheritance.'],
        ['¶Kiedy {za-padła} noc, z sufitu {od-padł|s} kawałek tynku i {s-padł} mi na głowę.', 'When night fell, a piece of plaster came off the ceiling and fell on my head.'],
        ['Rano {roz-padły} się schody. Cud, że nie było {wy-padku}.', 'In the morning the stairs fell apart. It was a miracle that there was no accident.'],
        ['W piwnicy żona {u-padła} i zobaczyła pod podłogą walizkę.', 'In the cellar my wife fell over and saw a suitcase under the floor.'],
        ['¶W walizce było sto milionów złotych. Starych złotych, sprzed 1995 roku.', 'In the suitcase there were a hundred million zlotys. Old zlotys, from before 1995.'],
        ['Ręce mi {o-padły=fall}. Cały majątek {prze-padł}!', 'My arms simply dropped: I was ready to give up. The whole fortune was lost!'],
        ['Ale żona {w-padła=hit upon} na pomysł. Wytapetowaliśmy tymi pieniędzmi cały dom.', 'But my wife hit upon an idea. We papered the whole house with that money.'],
        ['Dziś turyści płacą nam za wstęp. Nowymi złotymi.', 'Today tourists pay us an entrance fee. In new zlotys.'],
      ] },
      { id: 'detektyw', t: 'Detektyw Maj', en: 'Detective Maj', root: 'wieść', nest: 'wod', lines: [
        ['Detektyw Maj kochał swój {za-wód}. Nigdy nikogo nie {za-wiódł}.', 'Detective Maj loved his profession. He had never let anybody down.'],
        ['Pewnego dnia przyszła do niego elegancka pani.', 'One day an elegant lady came to see him.'],
        ['– Chcę {roz-wodu} – powiedziała – ale potrzebuję {do-wodów}.', '“I want a divorce,” she said, “but I need proof.”'],
        ['– A jaki jest {po-wód}?', '“And what is the reason?”'],
        ['– Mąż co wieczór wychodzi i nie mówi dokąd. {Po-wodzenia=success}!', '“My husband goes out every evening and does not say where. Good luck!”'],
        ['¶Detektyw chodził za nim przez tydzień. Mąż siedział w bibliotece i pisał książkę.', 'The detective followed him for a week. The husband was sitting in the library, writing a book.'],
        ['Piękna klientka {u-wodziła} w niej detektywa.', 'In it a beautiful client was seducing a detective.'],
        ['¶Maj przeczytał ją w jedną noc i {od-wiódł} klientkę od jej planów.', 'Maj read it in one night and talked his client out of her plans.'],
        ['Teraz oboje czekają na drugi tom.', 'Now they are both waiting for the second volume.'],
      ] },
      { id: 'swiadek', t: 'Świadek', en: 'The witness', root: 'znać', nest: 'znac', lines: [
        ['Świadek {ze-znał}, że tamtej nocy widział kobietę w zielonym kapeluszu.', 'The witness testified that he had seen a woman in a green hat that night.'],
        ['– Czy {roz-poznaje} pan tę kobietę? – zapytał sędzia.', '“Do you recognise this woman?” asked the judge.'],
        ['Świadek spojrzał na nią i {do-znał} wstrząsu.', 'The witness looked at her and had a shock.'],
        ['– Muszę się do czegoś {przy-znać} – powiedział. – {Po-znałem} ją właśnie wtedy i od tamtej pory nie {za-znałem} spokoju.', '“I have something to own up to,” he said. “That was when I met her, and since then I have not known a moment’s peace.”'],
        ['¶I przy wszystkich {wy-znał} jej miłość.', 'And in front of everybody he declared his love for her.'],
        ['Sędzia {u-znał}, że kapelusz był niebieski, i wypuścił wszystkich do domu.', 'The judge decided that the hat had been blue, and let everybody go home.'],
        ['Na weselu miała zielony.', 'At the wedding she wore a green one.'],
      ] },
      { id: 'parapies', t: 'Parapies', en: 'The invention', root: 'myśleć', nest: 'mysl', names: { Parapies: 'half *parasol*, umbrella, and half *pies*, dog' }, lines: [
        ['Jurek miał genialny {u-mysł} i dużo wolnego czasu.', 'Jurek had a brilliant mind and a lot of free time.'],
        ['Pewnego dnia leżał w wannie i {roz-myślał}. Nagle wpadł na {po-mysł}: parasol dla psa!', 'One day he was lying in the bath, mulling things over. Suddenly he hit upon an idea: an umbrella for dogs!'],
        ['{Ob-myślił|wy} cały plan, narysował projekt i {wy-myślił} nazwę: Parapies.', 'He worked out the whole plan, drew a design and thought up a name: Parapies.'],
        ['¶Żona {do-myśliła} się wszystkiego po jego minie.', 'His wife guessed everything from the look on his face.'],
        ['– {Na-myśl} się dobrze – powiedziała.', '“Think it over carefully before you decide,” she said.'],
        ['– Już wszystko {prze-myślałem} – odpowiedział Jurek.', '“I have thought it all through already,” replied Jurek.'],
        ['¶W urzędzie patentowym pani przy biurku długo oglądała rysunek, aż w końcu się {za-myśliła}.', 'At the patent office the woman at the desk looked at the drawing for a long time, until in the end she was lost in thought.'],
        ['– Jedno pytanie – powiedziała. – Kto będzie ten parasol trzymał?', '“One question,” she said. “Who is going to hold this umbrella?”'],
        ['¶Jurek się {roz-myślił} i wrócił do wanny.', 'Jurek changed his mind and went back to the bath.'],
      ] },
      { id: 'obraz', t: 'Obraz', en: 'The painting', root: 'robić', nest: 'rob', lines: [
        ['Pan Wilk uczył plastyki. Uczniowie nie {od-rabiali} lekcji, a on niewiele {za-rabiał}.', 'Mr Wilk taught art. His pupils did not do their homework, and he did not earn much.'],
        ['Garaż {prze-robił=alter} na pracownię i wieczorami {do-rabiał|za} malowaniem.', 'He turned his garage into a studio, and in the evenings he earned a little extra by painting.'],
        ['¶Pewnej nocy {roz-robił} farby i {pod-robił} słynny obraz z muzeum. Ledwo się {wy-robił|ob} przed świtem.', 'One night he mixed his paints and forged a famous picture from the museum. He only just got it done before dawn.'],
        ['Rano zamienił obrazy i nikt niczego nie zauważył.', 'In the morning he swapped the pictures, and nobody noticed a thing.'],
        ['¶Dopiero po roku pewien ekspert {na-robił} hałasu.', 'Only after a year did an expert make a lot of noise about it.'],
        ['Pan Wilk {z-robił} smutną minę i oddał oryginał.', 'Mr Wilk pulled a sad face and gave the original back.'],
        ['Ekspert długo patrzył.', 'The expert looked at it for a long time.'],
        ['– To też jest {pod-róbka} – powiedział.', '“This is a fake, too,” he said.'],
        ['¶Na odwrocie był podpis dziadka pana Wilka.', 'On the back was the signature of Mr Wilk’s grandfather.'],
      ] },
      { id: 'tramwaj', t: 'Tramwaj o 8.15', en: 'The 8.15 tram', root: 'kładać', nest: 'klad', lines: [
        ['Tomek {za-kładał} się o wszystko i zawsze przegrywał.', 'Tomek would bet on anything, and he always lost.'],
        ['Na {przy-kład} w kwietniu obiecał postawić obiad, jeśli zaśnie na {wy-kładzie} z logiki. Zasnął.', 'In April, for example, he promised to buy dinner if he fell asleep in a lecture on logic. He fell asleep.'],
        ['W maju miał przeczytać „Pana Tadeusza” w chińskim {prze-kładzie}. Obejrzał {o-kładkę}.', 'In May he was to read “Pan Tadeusz” in a Chinese translation. He looked at the cover.'],
        ['– Proponuję {u-kład} – powiedziała w czerwcu Ola. – Według {roz-kładu} tramwaj jest o 8.15. Jeśli się spóźni, {s-kładasz=assemble} moją nową szafę. Jeśli nie, ja gotuję obiad.', '“Let’s make a deal,” said Ola in June. “According to the timetable the tram comes at 8.15. If it is late, you put my new wardrobe together. If not, I cook dinner.”'],
        ['¶Tramwaj przyjechał {do-kładnie} o 8.15. Ola nie wierzyła własnym oczom.', 'The tram came at exactly 8.15. Ola could not believe her eyes.'],
        ['Obiad {od-kładała|prze} do września.', 'She kept putting the dinner off until September.'],
        ['Wtedy Tomek postawił sto złotych na to, że Ola ugotuje ten obiad przed zimą.', 'Then Tomek bet a hundred zlotys that Ola would cook that dinner before winter.'],
        ['Chyba nie muszę mówić, kto wygrał.', 'I don’t think I need to say who won.'],
      ] },
      { id: 'labedz', t: 'Łabędź', en: 'The swan', root: 'kazać', nest: 'kazac', lines: [
        ['Na bramie parku wisi tablica: {za-kaz=ban} jazdy na rowerze, gry w piłkę i chodzenia po trawie.', 'On the park gate there is a sign: no cycling, no ball games, no walking on the grass.'],
        ['Strażnik pilnuje wszystkiego. Każdemu chętnie {po-każe}, co wolno, a czego nie.', 'The warden watches over everything. He is glad to show everyone what is allowed and what is not.'],
        ['Kiedyś {na-kazał|roz|przy} nam założyć jamnikowi kaganiec. A kiedy raz kichnąłem, musiałem {o-kazać|po} dowód.', 'Once he ordered us to put a muzzle on our dachshund. And one time when I sneezed, I had to show my ID.'],
        ['¶Pewnego ranka na stawie {u-kazał|po=appear} się łabędź. Wyszedł z wody i usiadł na trawie.', 'One morning a swan appeared on the pond. It came out of the water and sat down on the grass.'],
        ['Strażnik {roz-kazał|na} mu wstać. Potem {ws-kazał|po} mu tablicę.', 'The warden commanded it to stand up. Then he pointed the sign out to it.'],
        ['Łabędź go ugryzł.', 'The swan bit him.'],
        ['¶Strażnik {prze-kazał} sprawę dyrektorowi.', 'The warden handed the matter over to the director.'],
        ['{O-kazało} się, że łabędź jest pod ochroną, a strażnik nie.', 'It turned out that the swan was protected by law, and the warden was not.'],
      ] },
      { id: 'egzamin', t: 'Egzamin', en: 'The exam', root: 'spać', nest: 'spac', lines: [
        ['Przed egzaminem chciałam się porządnie {wy-spać|prze}.', 'Before the exam I wanted to get a proper night’s sleep.'],
        ['Nastawiłam trzy budziki. {Prze-spałam} wszystkie trzy.', 'I set three alarm clocks. I slept through all three.'],
        ['Kiedy otworzyłam oczy, świeciło słońce. {Za-spałam}!', 'When I opened my eyes, the sun was shining. I had overslept!'],
        ['W tramwaju {po-spałam|do|prze} jeszcze dziesięć minut i pojechałam dwa przystanki za daleko.', 'On the tram I slept for another ten minutes and went two stops too far.'],
        ['¶Wbiegłam na salę pół godziny po czasie. Studenci siedzieli cicho. Nikt nie pisał.', 'I ran into the room half an hour late. The students were sitting quietly. Nobody was writing.'],
        ['Profesora nie było. Przyszedł po chwili, {za-spany|roze}, w dwóch różnych butach.', 'The professor was not there. He came a moment later, half asleep, in two different shoes.'],
        ['– Egzamin będzie jutro – powiedział. – Wszyscy musimy to {ode-spać}.', '“The exam will be tomorrow,” he said. “We all have to catch up on our sleep.”'],
      ] },
    ],

    'Done, or going on?': [
      { id: 'alibi', t: 'Alibi', en: 'The alibi', lines: [
        ['– Co pan {robił/zrobił:going} wczoraj o ósmej wieczorem? – zapytał komisarz.', '“What were you doing at eight yesterday evening?” asked the inspector.'],
        ['– {Czytałem/Przeczytałem:going} książkę.', '“I was reading a book.”'],
        ['– {Przeczytał/Czytał:done} ją pan w jeden wieczór?', '“Did you read it in one evening?”'],
        ['– Nie, {zasnąłem/zasypiałem:once} na dziesiątej stronie.', '“No, I fell asleep on page ten.”'],
        ['– Sąsiadka mówi, że ktoś u pana {śpiewał/zaśpiewał:long} przez całą godzinę.', '“Your neighbour says that somebody was singing at your place for a whole hour.”'],
        ['– To radio. {Zapomniałem/Zapominałem:once} je {wyłączyć/wyłączać:once}.', '“That was the radio. I forgot to switch it off.”'],
        ['– A o dziewiątej ktoś {trzasnął/trzaskał:once} drzwiami.', '“And at nine somebody slammed a door.”'],
        ['– To ja. O dziewiątej zawsze {wynoszę/wyniosę:habit} śmieci. Wczoraj {wynosiłem/wyniosłem:tried} je długo, ale nie {wyniosłem/wynosiłem:result}: worek pękł na schodach.', '“That was me. I always take the rubbish out at nine. Yesterday I was a long time taking it out, but I did not get it out: the bag burst on the stairs.”'],
        ['¶Komisarz {zapisał/zapisywał:then} to i zamknął notes.', 'The inspector wrote that down and closed his notebook.'],
        ['– Dziękuję – powiedział. – Tego worka szukamy od rana.', '“Thank you,” he said. “We have been looking for that bag since this morning.”'],
      ] },
      { id: 'mruczek', t: 'Mruczek', en: 'Looking after Mruczek', lines: [
        ['Kochana Aniu, dziękuję, że zajmiesz się Mruczkiem.', 'Dear Ania, thank you for looking after Mruczek.'],
        ['Codziennie rano {dawaj/daj:habit} mu pięć kilo mięsa.', 'Give him five kilos of meat every morning.'],
        ['Nie {kupuj/kup:not} mu mleka, bo potem boli go brzuch.', 'Don’t buy him any milk, it gives him a stomach ache.'],
        ['W środę {zadzwoń/dzwoń:once} do weterynarza i {zapytaj/pytaj:once} o wyniki.', 'On Wednesday ring the vet and ask about the results.'],
        ['¶Nigdy nie {otwieraj/otwórz:not} okna w kuchni.', 'Never open the kitchen window.'],
        ['Zawsze {zamykaj/zamknij:habit} drzwi do łazienki, bo lubi spać w wannie, a potem nie ma jak się umyć.', 'Always shut the bathroom door: he likes to sleep in the bath, and then there is no way to have a wash.'],
        ['Nie {martw/zmartw:not} się, kiedy warczy. On się tylko bawi.', 'Don’t worry when he growls. He is only playing.'],
        ['¶Jeśli w sobotę będzie ładna pogoda, {weź/bierz:once} go na spacer, ale nie w stronę szkoły.', 'If the weather is nice on Saturday, take him for a walk, but not in the direction of the school.'],
        ['Klucz do jego klatki leży pod wycieraczką. Całuję, Magda', 'The key to his cage is under the doormat. Love, Magda'],
      ] },
      { id: 'listonosz', t: 'Listonosz', en: 'The postman', lines: [
        ['Przez trzydzieści lat pan Józef {wstawał/wstał:habit} o piątej, {pił/wypił:habit} kawę i {wychodził/wyszedł:habit} z torbą pełną listów.', 'For thirty years Mr Józef got up at five, drank his coffee and went out with a bag full of letters.'],
        ['Każdemu coś {przynosił/przyniósł:habit}, a sam zwykle nic nie {dostawał/dostał:habit}.', 'He used to bring something for everybody, and usually got nothing himself.'],
        ['¶Pewnego dnia {obudził/budził:once} się dopiero o dziewiątej: był na emeryturze.', 'One day he did not wake up until nine: he was retired.'],
        ['{Usiadł/Siadał:then} przy oknie. Kawa {stygła/wystygła:going}, a on patrzył na pustą ulicę.', 'He sat down at the window. His coffee was getting cold while he looked at the empty street.'],
        ['Nagle ktoś {zapukał/pukał:once} do drzwi.', 'Suddenly somebody knocked at the door.'],
        ['¶Za drzwiami {stał/stanął:going} młody listonosz z ogromnym workiem. {Napisała/Pisała:done} do pana Józefa cała ulica.', 'Outside the door a young postman was standing with a huge sack. The whole street had written to Mr Józef.'],
        ['Pan Józef {czytał/przeczytał:long} do wieczora, a potem {odpisał/odpisywał:done} na wszystkie listy, co do jednego.', 'Mr Józef read until evening, and then he answered all the letters, every single one.'],
        ['Odpowiedzi rozniósł sam. Znał przecież drogę.', 'He delivered the answers himself. After all, he knew the way.'],
      ] },
      { id: 'odjutra', t: 'Od jutra', en: 'Starting tomorrow', lines: [
        ['Od jutra {będę wstawać/wstanę:habit} o szóstej.', 'Starting tomorrow I will get up at six.'],
        ['Codziennie {będę gotować/ugotuję:habit} zdrowy obiad.', 'I will cook a healthy lunch every day.'],
        ['W przyszłym tygodniu {posprzątam/będę sprzątać:done} wreszcie całą piwnicę.', 'Next week I will finally get the whole cellar tidied.'],
        ['Do piątku {przeczytam/będę czytać:done} książkę o jodze.', 'By Friday I will have read the book about yoga.'],
        ['Do mamy {będę dzwonić/zadzwonię:habit} co wieczór, a nie raz w miesiącu.', 'I will ring Mum every evening, not once a month.'],
        ['¶Dziś jeszcze {zjem/będę jeść:once} ten kawałek tortu.', 'Today I will just eat this piece of cake.'],
        ['A jutro? Jutro jest niedziela. {Zacznę/Będę zaczynać:once} w poniedziałek.', 'And tomorrow? Tomorrow is Sunday. I will start on Monday.'],
      ] },
    ],
  }, {
    // Why the one aspect and not the other: what to look for, and what it is.
    habit: ['Does it happen once, or again and again?', 'It says how things usually go, not what happened once, so it is the imperfective.'],
    going: ['Is it one finished step, or was it under way?', 'It was under way at that moment, and nothing is said about its end, so it is the imperfective.'],
    long: ['Does the sentence say that it got finished, or how long it went on?', 'It says how long it went on, not that it got finished, so it is the imperfective.'],
    tried: ['Is it about the trying or about the result?', 'It is about the trying, so it is the imperfective.'],
    not: ['Is somebody told to do it, or not to do it?', 'Telling somebody not to do something takes the imperfective. Only a warning against a slip is perfective: *Nie zgub kluczy!*'],
    once: ['Does it happen once, as a whole, or again and again?', 'It is one single act, as a whole, so it is the perfective.'],
    then: ['Is it one step of the story, with the next one after it?', 'It is one step of the story, and the next one comes after it, so it is the perfective.'],
    done: ['Does it get to its end?', 'It is about getting to the end, so it is the perfective.'],
    result: ['Is it about the trying or about the result?', 'It is about the result, even if there was none, so it is the perfective.'],
  });
})();
