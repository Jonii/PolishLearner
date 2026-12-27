/* ═══════════════════════════════════════════════════════════════
   data/roads.js — The prefix and its preposition

   od-ejść od, do-jść do, prze-jść przez: the way is said twice, and
   whoever knows one half can guess the other. Two kinds of card:
     R('wyjść', 'Kiedy wyszliśmy {z} kina, …', '…', ['do', ['od', 'why not']])
       → which preposition? The question names the verb.
     ['iść', '{Wyjdź} z wanny …', '…', { lem: 'wyjść', o: ['Wejdź', …] }]
       → which prefix? The preposition is there to see.
   The reader ties the two together in any text (road() in js/swap.js),
   and a sentence made with another prefix changes both at once.
   ═══════════════════════════════════════════════════════════════ */

(() => {
  const R = (v, s, t, o, more) => ({ type: 'gov', v, s, t, o, ...(more || {}) });

  PL.groups('prefixes', [
    { id: 'ROAD', before: 'ASP', t: 'The prefix and its preposition', pl: 'przedrostek i przyimek', pattern: 'road',
      intro: 'Most prefixes are prepositions as well: *od-* and *od*, *do-* and *do*, *prze-* and *przez*. So Polish often says the way twice, once on the verb and once before the noun: *odejść od okna*. Know one half and you can often guess the other. The names of the two say where they stand: *przedrostek* is what has grown (*rosnąć*) in front, *przyimek* is what stands beside a noun (*imię*, as old grammars called it).' },
  ]);

  PL.pattern('road', {
    t: 'Which preposition a prefix likes', kind: 'list', en: true,
    rows: [
      ['*w-* in', '*do*; up onto something, *na*'],
      ['*wy-* out', '*z*'],
      ['*przy-* here; fixed on', '*do*'],
      ['*do-* as far as', '*do*'],
      ['*pod-* up to', '*do*'],
      ['*od-* away', '*od*; from a stop or a town, *z*'],
      ['*od-* back', 'where to: *do*'],
      ['*prze-* across, through', '*przez*'],
      ['*z-* down, off', '*z*'],
      ['*na-* onto', '*na*'],
      ['*za-* calling in', '*do*'],
      ['*ob-* round', 'none, just the accusative: *obejść dom*'],
    ],
    note: 'Places and events that are *na* stay *na*: *pójść na pocztę, na koncert*.',
  });

  PL.rules('prefixes', 'ROAD', {
    'ROAD:go': { o: 7.2, f: 3, pattern: 'road', q: 'Which prefix belongs to this preposition?', t: 'On the move: *wskoczyć do, wyskoczyć z, przeskoczyć przez*',
      x: 'With a verb of motion the prefix says which way, and the preposition says it again. Take *skoczyć*, to jump. **w-** into: *wskoczyć do wody*, but *na* if you end up on top, *wskoczyć na stół*. **wy-** out: *wyskoczyć z wody*. **do-** as far as, **pod-** up to, **przy-** here: all with *do*. **od-** away: *odskoczyć od ognia*; from a stop or a town, *z*. **prze-** over, across, through: *przeskoczyć przez kałużę*. **z-** down: *zeskoczyć z muru*. **ob-**, round, needs none: *obejść dom*. **prze-** can do without: *przeskoczyć kałużę* is just as good. And whatever is *na* when you are there is *na* on the way too: *wyskoczyć na pocztę*, to pop out to the post office.' },
    'ROAD:put': { o: 11.2, f: 2, pattern: 'road', q: 'Which prefix belongs to this preposition?', t: 'Moving things: *wrzucić do, wyrzucić z, przymocować do*',
      x: 'What you move takes the same road as you do. Take *rzucić*, to throw. **w-** in: *wrzucić do kosza*. **wy-** out: *wyrzucić z pokoju*. **do-** some more: *dorzucić do ognia*. **z-** down, off: *zrzucić z dachu*. What you fix on goes with **przy-** and *do*: *przymocować do sufitu*. What you lay or stick on goes with **na-** and *na*: *nałożyć na talerz*. And **od-** has two sides. Away is *od*. Back is another matter, there the preposition says where to: *odwieźć do domu*.' },
    'ROAD:mind': { o: 14.2, f: 3, pattern: 'road', q: 'Which prefix belongs to this preposition?', t: 'Nothing moves, and still: *przyczynić się do, wybrnąć z*',
      x: 'The picture stays when nobody moves any more. You come up **to** what you get used to, own up to or contribute to: *przyczynić się do sukcesu*, to contribute to a success. You keep your distance **from** what you take a rest from, and one thing from another when you tell them apart: *odzwyczaić się od palenia*, to lose the habit of smoking. You come **out of** what you get over: *wybrnąć z kłopotów*, to get out of trouble. You get **as far as** what you manage in the end: *dotrzeć do sedna*, to get to the heart of the matter. And you land **on** what you hit by chance: *natrafić na problem*, to run into a problem.' },
  });

  /* ══ On the move ══ */

  PL.items('ROAD:go', [
    R('wyjść', 'Kiedy wyszliśmy {z} kina, było już ciemno.', 'When we came out of the cinema, it was already dark.',
      [['do', '*wyjść do kina* is good Polish, but then you are only setting off for it.'], ['od', '*od* is for a person, or a thing you stood beside. You were inside the cinema, so you leave it with *z*.'], 'na']),
    R('wejść', 'Wejdź {do} środka, nie stój na deszczu!', 'Come inside, don’t stand in the rain! (to a friend)',
      [['w', 'The twin of the prefix, but *w środku* says where you are already. On the way in it is *do*.'], 'z', 'od']),
    R('przejść', 'Żeby dojść do plaży, trzeba przejść {przez} las.', 'To get to the beach you have to walk through the forest.', ['do', 'na', 'z']),
    R('dojść', 'Zanim doszłam {do} przystanku, autobus odjechał.', 'By the time I (f.) got to the stop, the bus had left.', ['z', 'przez', ['na', '*na przystanku* is where you wait. As far as it is *do*.']]),
    R('odejść', 'Odejdź {od} drzwi, chcę wyjść!', 'Get away from the door, I want to go out! (to a friend)',
      [['z', '*z* is out of something or down from it. You are only standing beside the door.'], 'do', 'przez']),
    R('podejść', 'Podszedł {do} nas jakiś pan i zapytał o drogę.', 'A man came up to us and asked the way.',
      [['pod', '*podejść pod dom* is right up to its walls. To a person it is *do*.'], 'od', 'na']),
    R('zejść', 'Zejdź {z} drzewa, zaraz będzie obiad!', 'Come down from the tree, lunch is nearly ready! (to a friend)',
      [['od', '*od drzewa* is away from beside it. Whoever is up there comes down with *z*.'], 'na', 'do']),
    R('przyjść', 'Przyjdziesz jutro {na} moje urodziny?', 'Will you come to my birthday party tomorrow?',
      [['do', '*do* leads to places and people. What happens is *na*: *na koncert, na obiad, na urodziny*.'], ['w', '*w moje urodziny* says when: on my birthday.'], 'z']),
    R('wjechać', 'Wjechaliśmy {na} szczyt kolejką.', 'We took the cable car up to the summit.',
      [['do', 'Into something is *do*, up onto it is *na*: *na dach, na drugie piętro*.'], 'przez', 'z']),
    R('odjeżdżać', 'Autobus do Zakopanego odjeżdża {z} trzeciego stanowiska.', 'The bus to Zakopane leaves from bay three.',
      [['od', '*od* is away from a person or a thing. A bus leaves its stop, its station and its town with *z*.'], 'na', 'przez']),
    R('wybiec', 'Po dzwonku dzieci wybiegły {z} klasy.', 'When the bell went, the children ran out of the classroom.', ['od', 'na', 'przez']),
    R('wlecieć', 'Przez otwarte okno wleciał {do} pokoju wróbel.', 'A sparrow flew into the room through the open window.', [['w', '*w pokoju* is where it is now. On the way in it was *do pokoju*.'], 'na', 'z']),
    R('wylecieć', 'Kanarek wyleciał {przez|za} okno i tyle go widzieliśmy.', 'The canary flew out of the window, and that was the last we saw of it.',
      [['z', 'Out of the room is *z pokoju*. The window is only what it goes through: *przez okno*.'], 'do', 'od']),
    R('dopłynąć', 'Dopłynęła {do} brzegu ostatkiem sił.', 'She made it to the shore with the last of her strength.', ['od', 'z', 'przez']),
    R('wsiąść', 'Wsiadłam {do} złego autobusu i wylądowałam na lotnisku.', 'I (f.) got on the wrong bus and ended up at the airport.', [['na', 'English gets *on* a bus, Polish gets into it. *na* is for a bike or a horse: *wsiąść na rower*.'], ['w', '*wsiąść w autobus* is said too, with the accusative. *Autobusu* is the genitive, so here it is *do*.'], 'z']),
    R('wysiadać', 'Wysiadając {z} autobusu, upuściłam telefon.', 'I (f.) dropped my phone getting off the bus.', ['od', 'do', 'na']),
    R('zajść', 'Po drodze zajdę {do} piekarni.', 'I’ll stop by the bakery on the way.', [['za', '*zajść za piekarnię* is to go round behind it. Calling in somewhere is *do*.'], 'na', 'przez']),

    ['iść', 'Kot {wszedł|wlazł} do szafy i zasnął na swetrach.', 'The cat got into the wardrobe and fell asleep on the jumpers.',
      { lem: 'wejść', also: ['poszedł'], wants: 'the prefix for *into*', o: [['wyszedł', '*wy-* comes out, and out goes with *z*: *wyszedł z szafy*.'], 'odszedł', 'zszedł'] }],
    ['iść', '{Wyjdź|Wychodź|Wyłaź} z wanny, woda już zimna!', 'Get out of the bath, the water’s cold by now! (to a friend)', { lem: 'wyjść', o: ['Wejdź', 'Podejdź', 'Dojdź'] }],
    ['iść', 'Nie da się {przejść} przez to błoto.', 'You can’t get through this mud.', { lem: 'przejść', o: ['wejść', 'zejść', 'dojść'] }],
    ['iść', '{Podeszłam} do okna, żeby zobaczyć, kto dzwoni.', 'I (f.) went up to the window to see who was ringing.',
      { lem: 'podejść', also: ['Poszłam'], wants: 'the prefix for *up to*', o: [['Odeszłam', '*od-* is away from it, and away goes with *od*: *odeszłam od okna*.'], 'Zeszłam', 'Obeszłam'] }],
    ['lecieć', 'Samolot {odleciał|wyleciał} z Warszawy z godzinnym opóźnieniem.', 'The plane left Warsaw an hour late.',
      { lem: 'odlecieć', o: [['przyleciał', '*przyleciał z Warszawy* is good Polish, but that one comes from Warsaw and has landed here.'], 'doleciał', 'wleciał'] }],
    ['jechać', 'Nie martw się, benzyny wystarczy, żeby {dojechać|podjechać|zajechać} do najbliższej stacji.', 'Don’t worry, there’s enough petrol to get to the nearest garage. (to a friend)',
      { lem: 'dojechać', also: ['pojechać'], wants: 'the prefix for *as far as*', o: ['zjechać', 'objechać', 'odjechać'] }],
    ['jechać', 'Kiedy {wyjedziesz} z lasu, skręć w prawo.', 'When you come out of the forest, turn right. (to a friend who is driving)', { lem: 'wyjechać', o: ['wjedziesz', 'dojedziesz', 'przejedziesz'] }],
    ['iść', 'Staw był zamarznięty, ale na wszelki wypadek {obeszliśmy} go dookoła.', 'The pond was frozen, but we walked round it to be on the safe side.',
      { lem: 'obejść', q: 'Which prefix does without a preposition?', o: ['doszliśmy', 'weszliśmy', 'zeszliśmy'] }],
    ['lecieć', 'Piłka {przeleciała|wyleciała} przez płot i wpadła sąsiadom do basenu.', 'The ball flew over the fence and landed in the neighbours’ pool.', { lem: 'przelecieć', also: ['poleciała'], wants: 'the prefix for *over*', o: ['doleciała', 'odleciała', 'zleciała'] }],
    ['iść', 'Ledwo {zeszliśmy} z góry, zaczęła się burza.', 'We had only just come down the mountain when the storm started.', { lem: 'zejść', o: ['weszliśmy', 'podeszliśmy', 'doszliśmy'] }],
    ['płynąć', 'Zanim {przepłynęła} przez jezioro, zrobił się wieczór.', 'By the time she had swum across the lake, it was evening.', { lem: 'przepłynąć', o: ['odpłynęła', 'dopłynęła', 'podpłynęła'] }],
    ['chodzić', 'Nie {wchodź} do wanny, woda jest za gorąca!', 'Don’t get into the bath, the water’s too hot! (to a friend)',
      { lem: 'wchodzić', o: ['wychodź', 'odchodź', 'schodź'] }],
    ['jechać', 'Musieliśmy {objechać} całe miasto, bo most był zamknięty.', 'We had to drive all the way round the city because the bridge was closed.',
      { lem: 'objechać', q: 'Which prefix fits here, with no preposition?', o: [['przejechać', '*przejechać całe miasto* is good Polish too, but then you drive right across it.'], 'dojechać', 'wjechać'] }],
    ['biec', 'Pies {podbiegł|przybiegł|dobiegł} do mnie i zaczął merdać ogonem.', 'The dog ran up to me and started wagging its tail.', { lem: 'podbiec', o: ['odbiegł', 'wybiegł', 'zbiegł'] }],
  ]);

  /* ══ Moving things ══ */

  PL.items('ROAD:put', [
    R('wyjąć', 'Wyjmij chleb {z} piekarnika, zanim się spali!', 'Take the bread out of the oven before it burns! (to a friend)', ['od', 'do', 'na']),
    R('włożyć', 'Włóż brudne ubrania {do} pralki.', 'Put the dirty clothes in the washing machine. (to a friend)',
      [['w', '*w pralce* is where they are afterwards. On the way in it is *do pralki*.'], 'na', 'z']),
    R('dolać', 'Dolej mi trochę mleka {do} kawy.', 'Put a little more milk in my coffee, please.', ['w', 'na', 'od']),
    R('odsunąć', 'Odsuń łóżko {od} ściany, bo coś za nie wpadło.', 'Pull the bed away from the wall, something has fallen behind it. (to a friend)',
      [['z', 'What comes *ze ściany* was hanging on it. The bed only stands beside it.'], 'do', 'przez']),
    R('zdjąć', 'Zdjęła okulary {z} nosa i przetarła oczy.', 'She took off her glasses and rubbed her eyes.', [['od', 'They were sitting on her nose, so they come down from it: *z*.'], 'na', 'do'], { n: 'Word for word: took her glasses down from her nose.' }),
    R('przywiązać', 'Przywiązała psa {do} płotu i weszła do sklepu.', 'She tied the dog to the fence and went into the shop.',
      [['przy', 'The twin of the prefix, but *przy płocie* is where the dog sits. What you tie it to is *do*.'], 'na', 'od']),
    R('przypiąć', 'Przypnij rower {do} barierki, bo ktoś go ukradnie.', 'Lock your bike to the railing or somebody will steal it. (to a friend)', ['przy', 'z', 'przez']),
    R('przykleić', 'Ktoś przykleił {do} lodówki kartkę z przepisem.', 'Somebody has stuck a note with a recipe on the fridge.', [['na', 'The note is *na lodówce*, and that is another form. What you stick it to is *do*.'], 'w', 'od']),
    R('przyszyć', 'Przyszyj ten guzik {do} płaszcza, zanim go zgubisz.', 'Sew this button onto the coat before you lose it. (to a friend)', [['przy', 'The twin of the prefix. Sewn on, the button is *przy płaszczu*, and that is another form. What you sew it to is *do*.'], 'na', 'przez']),
    R('wsypać', 'Najpierw wsyp {do} garnka ryż, potem wlej wodę.', 'First put the rice in the pot, then pour in the water. (to a friend)', ['w', 'na', 'z']),
    R('wysypać', 'Piasek wysypał się {z} worka na dywan.', 'The sand spilled out of the bag onto the carpet.', ['od', 'do', 'przez']),
    R('nakleić', 'Naklej adres {na} paczkę.', 'Stick the address on the parcel. (to a friend)', ['do', 'w', 'od']),
    R('wpisać', 'Wpisz nazwisko {do} formularza, a imię obok.', 'Write your surname in the form and your first name beside it. (to a friend)', [['w', '*wpisać w formularz* is said too, with the accusative. *Formularza* is the genitive, so here it is *do*.'], 'na', 'z']),
    R('wnieść', 'Pomóż mi wnieść tę szafę {na} trzecie piętro.', 'Help me carry this wardrobe up to the third floor. (to a friend)', [['do', 'A floor is something you get up onto: *na piętro*, as *na górę, na dach*.'], 'przez', 'z']),
    R('odnieść', 'Odniosłeś już tę książkę {do} biblioteki?', 'Have you taken that book back to the library yet? (to a man)',
      [['od', 'Here *od-* is “back”, and the preposition says where to.'], 'na', 'przez']),
    R('wyciągnąć', 'Kot wyciągnął {z} kosza kości po kurczaku.', 'The cat has pulled the chicken bones out of the bin.', ['od', 'do', 'przez']),
    R('zetrzeć', 'Zetrzyj kurz {z} półek.', 'Wipe the dust off the shelves. (to a friend)', ['od', 'do', 'przez']),

    ['nieść', 'Złodzieje {wynieśli} z mieszkania nawet żyrandol.', 'The burglars even carried the chandelier out of the flat.', { lem: 'wynieść', o: ['wnieśli', 'donieśli', 'podnieśli'] }],
    ['pisać', '{Wypisz|Przepisz|Spisz} z tekstu wszystkie czasowniki.', 'Write out all the verbs from the text. (to a friend)', { lem: 'wypisać', o: ['Dopisz', 'Wpisz', 'Podpisz'] }],
    ['pisać', '{Dopisz|Wpisz} jajka do listy zakupów.', 'Add eggs to the shopping list. (to a friend)', { lem: 'dopisać', o: ['Wypisz', 'Opisz', 'Odpisz'] }],
    ['ciąć', '{Wytnij} z gazety ten przepis.', 'Cut that recipe out of the paper. (to a friend)', { lem: 'wyciąć', o: ['Przytnij', 'Przetnij', 'Dotnij'] }],
    ['lać', '{Przelej|Wlej|Nalej|Wylej} sok z kartonu do dzbanka.', 'Pour the juice from the carton into a jug. (to a friend)', { lem: 'przelać', o: ['Podlej', 'Zalej', 'Rozlej'], n: 'Two places, out of one and into the other: *prze-* sees to both.' }],
    ['sunąć', '{Przysuń|Dosuń|Podsuń|Przesuń} się do mnie, zimno mi.', 'Move closer to me, I’m cold. (to a friend)', { lem: 'przysunąć', o: [['Odsuń', '*od-* is away, and away goes with *od*: *odsuń się ode mnie*.'], 'Zsuń', 'Rozsuń'] }],
    ['ciągnąć', 'Nie mogę {wyciągnąć|ściągnąć} korka z butelki.', 'I can’t get the cork out of the bottle.', { lem: 'wyciągnąć', o: ['wciągnąć', 'przyciągnąć', 'dociągnąć'] }],
    ['bić', '{Przybij} tę deskę do ściany.', 'Nail this board to the wall. (to a friend)', { lem: 'przybić', o: ['Wybij', 'Odbij', 'Rozbij'] }],
    ['wiązać', '{Odwiąż} łódkę od pomostu, płyniemy!', 'Untie the boat from the jetty, we’re off! (to a friend)', { lem: 'odwiązać', o: [['Przywiąż', '*przy-* ties it up, and that goes with *do*: *przywiąż do pomostu*.'], 'Zawiąż', 'Rozwiąż'] }],
  ]);

  /* ══ Nothing moves, and still ══ */

  PL.items('ROAD:mind', [
    R('przyzwyczaić się', 'Nie mogę się przyzwyczaić {do} nowych okularów.', 'I can’t get used to my new glasses.', ['z', 'od', 'na']),
    R('odróżnić', 'Potrafisz odróżnić kruka {od} wrony?', 'Can you tell a raven from a crow? (to a friend)', ['z', 'do', 'przez']),
    R('wynikać', '{Z} badań wynika, że koty znają swoje imię.', 'Research shows that cats know their own name.', ['Od', 'Przez', 'Do'], { n: 'Word for word: out of the research it follows.' }),
    R('dołączyć', 'Dołączysz {do} nas po pracy?', 'Will you join us after work?', [['z', '*z nami* would be together with us. Joining takes you as far as us: *do nas*.'], 'na', 'od']),
    R('przyznać się', 'Nikt nie chce się przyznać {do} winy.', 'Nobody wants to admit that it was their fault.', ['z', 'od', 'na']),
    R('wyrosnąć', 'Syn wyrósł już {z} tej kurtki.', 'My son has already grown out of this jacket.', ['od', 'do', 'przez']),
    R('wyleczyć się', 'Długo nie mogłam się wyleczyć {z} kaszlu.', 'For a long time I (f.) couldn’t get rid of my cough.', [['od', 'You were in it, so to speak, and come out of it: *wy-* and *z*.'], 'do', 'na']),
    R('przekonać', 'Przekonałeś mnie {do} tego pomysłu.', 'You’ve won me over to this idea. (to a man)', [['o', '*przekonać o* is to convince of a fact, and it takes the locative: *o tym*.'], 'z', 'na']),
    R('dojść', 'Doszliśmy {do} wniosku, że trzeba sprzedać samochód.', 'We came to the conclusion that the car has to be sold.', ['z', 'na', 'w']),
    R('wpaść', 'Kto wpadł {na} ten pomysł?', 'Who came up with this idea?', [['do', '*wpaść do* is to drop in on somebody. An idea is something you land on.'], 'z', 'od']),
    R('natknąć się', 'Natknęłam się {na} zdjęcie z naszego ślubu.', 'I (f.) came across a photo from our wedding.', ['do', 'w', 'od']),
    R('oderwać się', 'Nie mogę się oderwać {od} tej książki.', 'I can’t put this book down.', ['z', 'do', 'przez'], { n: 'Word for word: I can’t tear myself away from it.' }),
    R('wtrącać się', 'Nie wtrącaj się {do} mojego życia!', 'Keep out of my life! (to a friend)', [['w', '*wtrącać się w* is said as well, with the accusative: *w moje życie*.'], 'na', 'z']),
    R('odpocząć', 'Muszę trochę odpocząć {od} komputera.', 'I need a little break from the computer.', ['z', 'do', 'przez']),
    R('przebrnąć', 'Nie mogę przebrnąć {przez} trzeci rozdział.', 'I can’t get through chapter three.', ['na', 'w', 'do'], { n: '*brnąć* is to wade through snow or mud.' }),
    R('dostosować się', 'Powiedzcie, kiedy macie czas, dostosujemy się {do} was.', 'Tell us when you are free, we’ll fit in with you.', ['z', 'na', 'o']),
    R('zajrzeć', 'Jak nie wiesz, zajrzyj {do} słownika.', 'If you don’t know, look it up in the dictionary. (to a friend)', ['w', 'na', 'za']),
    R('wyjść', 'Dawno nie grałam i wyszłam {z} wprawy.', 'I (f.) haven’t played for a long time and I’m out of practice.', ['od', 'do', 'na']),
    R('schodzić', 'Nie schodź {z} tematu!', 'Stick to the subject! (to a friend)', ['od', 'na', 'do'], { n: 'Word for word: don’t come down from the subject.' }),

    ['mówić', '{Namówili} mnie na wycieczkę w góry.', 'They talked me into a trip to the mountains.', { lem: 'namówić', o: ['Wmówili', 'Odmówili', 'Omówili'] }],
    ['wiązać', 'Szybko {przywiązałam} się do nowej klasy.', 'I (f.) quickly became attached to my new class.', { lem: 'przywiązać', o: ['odwiązałam', 'rozwiązałam', 'zawiązałam'] }],
    ['lecieć', '{Wyleciało|Uleciało} mi z głowy, że masz urodziny.', 'It slipped my mind that it’s your birthday. (to a friend)', { lem: 'wylecieć', o: ['Wleciało', 'Doleciało', 'Podleciało'], n: 'Word for word: it flew out of my head.' }],
    ['iść', 'Długo nie mogłem {dojść|przyjść} do siebie po tej podróży.', 'It took me (m.) a long time to recover from that journey.', { lem: 'dojść', o: ['wyjść', 'odejść', 'przejść'], n: 'Word for word: get as far as oneself.' }],
    ['prowadzić', 'Jego upór {doprowadza} mnie do szału.', 'His stubbornness drives me mad.', { lem: 'doprowadzać', o: [['wyprowadza', '*wyprowadzać* drives you mad too, but out of your calm: *z równowagi*.'], 'odprowadza', 'przeprowadza'] }],
    ['prowadzić', 'Ten ciągły hałas {wyprowadza} mnie z równowagi.', 'This constant noise gets on my nerves.', { lem: 'wyprowadzać', o: [['doprowadza', '*doprowadzać* is as far as something: *do szału*, to madness.'], 'wprowadza', 'podprowadza'], n: 'Word for word: it leads me out of my balance.' }],
  ]);
})();
