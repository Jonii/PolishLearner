/* ═══════════════════════════════════════════════════════════════
   data/stories.js — Words with a story

   What the days and months say, names that became things (rower,
   żyletka), words that were borrowed and forgot what they meant at
   home (dywan, sztuka), and the ones that look like English and mean
   something else.

   Same formats as building.js. `lit` and `via` carry the story from
   the first meaning to today’s. `like` is the clue under a gap when there is
   no Polish word to start from: German *Rathaus*, looks like *lunatic*.
   ═══════════════════════════════════════════════════════════════ */

PL.affixes({ 'STORY:calendar': '(noun)', 'STORY:names': 'the … one' });

PL.groups('building', [
  { id: 'STORY', t: 'Words with a story', pl: 'skąd się wziął ten wyraz', before: 'ROOT' },
]);

PL.rules('building', 'STORY', {
  'INTL:false': { o: 11.3, f: 3, t: 'Looks like English, is not',
    x: 'Some words look so much like English that nobody thinks of checking them. The two mostly come from one source and parted long ago, or are alike by pure chance. There is no rule to learn here, only a list, and it is worth knowing before you ask a chemist for the wrong thing.' },
  'STORY:calendar': { o: 13.3, f: 3, t: 'What the calendar says',
    x: 'The days are counted from Sunday, and the old numbers are still in them. The months of most languages come from Rome. In Polish only *marzec* (March) and *maj* (May) do: the others tell you what happens in the fields and woods, what blooms, what is cut and what falls. About *styczeń* (January) scholars are still arguing.' },
  'STORY:borrowed': { o: 24.3, f: 2, t: 'Borrowed long ago, and changed on the way',
    x: 'Polish has been borrowing for a thousand years: words of the Church from Latin by way of Czech, words of towns and crafts from German, vegetables from Italian, furniture from French and Turkish. The old ones have Polish endings, softened consonants and a family of their own, and nobody notices them any more. On the way many forgot what they meant at home.' },
  'STORY:names': { o: 26.3, f: 2, t: 'Names that became things',
    x: 'When a new thing arrives with a name on it, the name often stays: the maker’s, the inventor’s, or that of the country it is said to come from. Then it gets a small letter and Polish endings: *pampersy* are nappies of any make, *jeepy* cars of any make that can manage a field.' },
});

/* ══ Days, months, feasts ══ */

PL.nest({
  id: 'calendar', root: 'środa · lipiec', gloss: 'what the days and months say', kind: 'pattern',
  roots: { niedział: 'Sunday', wtor: 'second', środ: 'middle', czwart: 'fourth', piąt: 'fifth', sobot: 'Sabbath', dziel: 'do', lut: 'fierce', kwieci: 'flower', czerw: 'grub', lip: 'linden', sierp: 'sickle', wrzes: 'heather', paździer: 'flax straw',
    list: 'leaf', pad: 'fall', grudz: 'frozen clod', wigil: 'watch', opłat: 'offered', kolęd: 'first of the month', paster: 'shepherd', choin: 'fir branches', sylwester: 'Sylvester' },
  m: [
    ['poniedziałek', 'po-|niedział|-ek', 'Monday', 'STORY:calendar', 'niedziela', { p: 'after', fm: 'Sunday', lit: 'the day after Sunday', ex: [['Nie lubię {poniedziałków}.', 'I don’t like Mondays.']] }],
    ['wtorek', 'wtor|-ek', 'Tuesday', 'STORY:calendar', 'wtóry', { fm: 'second (old word)', lit: 'the second one', ex: [['We {wtorek} mam wolne.', 'I have Tuesday off.']] }],
    ['środa', 'środ|-a', 'Wednesday', 'STORY:calendar', 'środek', { fm: 'middle', lit: 'the middle one', ex: [['Do {środy} jestem w Krakowie.', 'I’m in Kraków until Wednesday.']] }],
    ['czwartek', 'czwart|-ek', 'Thursday', 'STORY:calendar', 'czwarty', { fm: 'fourth', lit: 'the fourth one', ex: [['Wracają w {czwartek} wieczorem.', 'They’re coming back on Thursday evening.']] }],
    ['piątek', 'piąt|-ek', 'Friday', 'STORY:calendar', 'piąty', { fm: 'fifth', lit: 'the fifth one', ex: [['Od {piątku} mam urlop.', 'I’m on leave from Friday.']] }],
    ['sobota', 'sobot|-a', 'Saturday', 'STORY:calendar', null, { like: 'Hebrew *shabbat*', lit: 'the Sabbath', n: 'By way of Greek and Latin from Hebrew *shabbat*.', ex: [['W {soboty} śpimy długo.', 'On Saturdays we sleep late.']] }],
    ['niedziela', 'nie-|dziel|-a', 'Sunday', 'STORY:calendar', 'nie działać', { p: 'not', fm: 'not to work (in its old sense)', lit: 'the day without work', ex: [['W {niedzielę} sklepy są zamknięte.', 'On Sunday the shops are closed.']] }],
    ['luty', 'lut|-y', 'February', 'STORY:calendar', null, { like: 'an old word for “fierce”', lit: 'the fierce one', n: '*luty* was once an ordinary adjective for frost and for cruel people.', ex: [['Urodziłam się w {lutym}.', 'I (f.) was born in February.']] }],
    ['kwiecień', 'kwieci|-eń', 'April', 'STORY:calendar', 'kwiat', { fm: 'flower', lit: 'the flowering month', n: 'The proverb: *Kwiecień plecień, bo przeplata: trochę zimy, trochę lata*. April braids together a bit of winter and a bit of summer.', ex: [['W {kwietniu} kwitną wiśnie.', 'The cherry trees blossom in April.']] }],
    ['czerwiec', 'czerw|-iec', 'June', 'STORY:calendar', 'czerw', { g: 'm3', gl: ['grub', '(noun)'], fm: 'grub, larva', lit: 'the month of grubs', n: 'Probably because people gathered the grubs of a certain insect in June to make red dye. The word *czerwony* (red) comes from that dye in any case. English *crimson* tells the same story.', ex: [['W {czerwcu} kończy się szkoła.', 'School ends in June.']] }],
    ['lipiec', 'lip|-iec', 'July', 'STORY:calendar', 'lipa', { gl: ['linden', '(noun)'], fm: 'linden, lime tree', lit: 'the month of the lindens', ex: [['Cały {lipiec} padało.', 'It rained all July.']] }],
    ['sierpień', 'sierp|-ień', 'August', 'STORY:calendar', 'sierp', { fm: 'sickle', lit: 'the month of the sickle', ex: [['W {sierpniu} jedziemy nad morze.', 'In August we’re going to the seaside.']] }],
    ['wrzesień', 'wrzes|-ień', 'September', 'STORY:calendar', 'wrzos', { fm: 'heather', lit: 'the month of heather', ex: [['Rok szkolny zaczyna się we {wrześniu}.', 'The school year starts in September.']] }],
    ['październik', 'paździer|-nik', 'October', 'STORY:calendar', 'paździerz', { fm: 'broken straw of flax or hemp', lit: 'the month of breaking flax', ex: [['Studia zaczynają się w {październiku}.', 'University starts in October.']] }],
    ['listopad', 'list|-o-|pad', 'November', 'STORY:calendar', 'liść', { fm: 'leaf', lit: 'leaf-fall', n: 'In Croatian *listopad* is October.', ex: [['{Listopad} był ciepły i suchy.', 'November was warm and dry.']] }],
    ['grudzień', 'grudz|-ień', 'December', 'STORY:calendar', 'gruda', { fm: 'clod, lump of (frozen) earth', lit: 'the month of frozen clods', ex: [['Spotykamy się co roku w {grudniu}.', 'We meet every year in December.']] }],
    ['wigilia', 'wigil|-ia', 'Christmas Eve; the supper that evening', 'STORY:calendar', null, { like: 'Latin *vigilia*', lit: 'a night of watching', n: 'Latin *vigilia*, English *vigil*. The day is written with a capital: *Wigilia*.', ex: [['Do {wigilii} siadamy, kiedy zaświeci pierwsza gwiazda.', 'We sit down to Christmas Eve supper when the first star comes out.']] }],
    ['opłatek', 'opłat|-ek', 'Christmas wafer', 'STORY:calendar', null, { like: 'Latin *oblatum*', trap: 'small fee', lit: 'something offered', n: 'Latin *oblatum*. On Christmas Eve everybody breaks a piece off everybody else’s, with good wishes.', ex: [['Najpierw dzielimy się {opłatkiem}.', 'First we share the wafer.']] }],
    ['kolęda', 'kolęd|-a', 'Christmas carol', 'STORY:calendar', null, { like: 'Latin *Calendae*', trap: 'calendar', lit: 'the first of the month', via: ['songs for the New Year'], n: 'Latin *Calendae*, the word behind *calendar*.', ex: [['Śpiewamy {kolędy} do późna w nocy.', 'We sing carols late into the night.']] }],
    ['pasterka', 'paster|-ka', 'midnight mass on Christmas Eve', 'STORY:calendar', 'pasterz', { fm: 'shepherd', lit: 'the shepherds’ one', trap: 'Christmas crib', ex: [['O północy idziemy na {pasterkę}.', 'At midnight we go to the Christmas mass.']] }],
    ['choinka', 'choin|-ka', 'Christmas tree', 'STORY:calendar', 'choina', { fm: 'pine or fir branches', n: '*ubierać choinkę*: Poles “dress” it.', ex: [['Kto w tym roku ubiera {choinkę}?', 'Who’s decorating the Christmas tree this year?']] }],
    ['sylwester', 'sylwester', 'New Year’s Eve', 'STORY:calendar', null, { like: 'the day of Saint Sylvester', lit: '(Saint) Sylvester', n: 'The 31st of December is his day.', ex: [['Co robisz w {sylwestra}?', 'What are you doing on New Year’s Eve?']] }],
  ],
});

/* ══ Names ══ */

PL.nest({
  id: 'named-after', root: 'rower · finka', gloss: 'names that became things', kind: 'pattern',
  roots: { rower: 'Rover', żylet: 'Gillette', adidas: 'Adidas', kser: 'Xerox', król: 'Charles', krawat: 'Croat', ind: 'the Indies', fin: 'Finn', japon: 'Japan', węgier: 'Hungarian', kajzer: 'emperor', niem: 'mute', sylwet: 'Silhouette', mecenas: 'Maecenas', judasz: 'Judas' },
  m: [
    ['rower', 'rower', 'bicycle', 'STORY:names', 'Rover', { fm: 'an English maker of bicycles', n: 'Rover bicycles were the latest thing in the 1880s. Later the firm turned to cars.', ex: [['Ukradli mi {rower}!', 'My bike has been stolen!']] }],
    ['żyletka', 'żylet|-ka', 'razor blade', 'STORY:names', 'Gillette', { fm: 'an American maker of razors', ex: [['Zaciąłem się {żyletką}.', 'I (m.) cut myself with a razor blade.']] }],
    ['adidasy', 'adidas|-y', 'trainers, sports shoes', 'STORY:names', 'Adidas', { fm: 'a German maker of sports shoes', n: 'Of any make.', ex: [['Włóż {adidasy}, idziemy pobiegać.', 'Put your trainers on, we’re going for a run.']] }],
    ['ksero', 'kser|-o', 'photocopy', 'STORY:names', 'Xerox', { fm: 'an American maker of copiers', n: 'Perhaps straight from *xerography*, “dry writing” in Greek, which gave the firm its name as well.', ex: [['Zrób mi {ksero|kserokopię|kserówkę} tej strony.', 'Make me a photocopy of this page.']] }],
    ['król', 'król', 'king', 'STORY:names', 'Karol', { fm: 'Charles', lit: 'a Charles', n: 'Charlemagne, *Karol Wielki*, was such a king that his name became the word. Caesar’s gave *cesarz* (emperor) and *car* (tsar).', ex: [['Zygmunt III był {królem} Polski i Szwecji.', 'Sigismund III was king of Poland and Sweden.']] }],
    ['krawat', 'krawat', 'tie', 'STORY:names', 'Chorwat', { fm: 'Croat', lit: 'the Croatian one', n: 'Croatian soldiers in Paris wore scarves round their necks, and the French copied them.', ex: [['Muszę jutro włożyć {krawat}.', 'I have to wear a tie tomorrow.']] }],
    ['indyk', 'ind|-yk', 'turkey', 'STORY:names', 'Indie', { fm: 'the Indies, India', gl: ['the Indies', 'thing from'], lit: 'the Indian one', trap: 'Indian', n: 'The bird is from America, which Columbus took for the Indies. The English thought of Turkey.', ex: [['Na obiad będzie {indyk}.', 'There’ll be turkey for dinner.']] }],
    ['finka', 'fin|-ka', 'sheath knife', 'STORY:names', 'Fin', { fm: 'Finn', lit: 'the Finnish one', n: 'With a capital letter, *Finka* is a Finnish woman.', ex: [['Harcerz nosił przy pasie {finkę}.', 'The scout carried a sheath knife on his belt.']] }],
    ['japonki', 'japon|-ki', 'flip-flops', 'STORY:names', 'Japonia', { fm: 'Japan', gl: ['Japan', 'the … ones'], lit: 'the Japanese ones', n: 'With a capital letter, *Japonki* are Japanese women.', ex: [['Na plażę wystarczą {japonki}.', 'Flip-flops are enough for the beach.']] }],
    ['węgierka', 'węgier|-ka', 'plum (the dark, oval kind)', 'STORY:names', 'Węgier', { fm: 'Hungarian', lit: 'the Hungarian one', n: 'With a capital letter, *Węgierka* is a Hungarian woman.', ex: [['Powidła robi się z {węgierek}.', 'Plum butter is made from dark plums.']] }],
    ['kajzerka', 'kajzer|-ka', 'round bread roll', 'STORY:names', 'kajzer', { fm: 'emperor (German *Kaiser*)', lit: 'the emperor’s one', n: 'It comes from Vienna, so the emperor was the Austrian one.', ex: [['Poproszę pięć {kajzerek}.', 'Five rolls, please.']] }],
    ['Niemcy', 'Niemc|-y', 'Germany; the Germans', 'STORY:names', 'niemy', { fm: 'mute', gl: ['mute one', '(plural)'], lit: 'the mute ones', n: 'They could not speak, not our language at any rate. *Słowianie*, the Slavs, are probably “those with the words” (*słowo*).', ex: [['Mój syn studiuje w {Niemczech}.', 'My son is studying in Germany.']] }],
    ['sylwetka', 'sylwet|-ka', 'figure, outline', 'STORY:names', 'Silhouette', { fm: 'a French minister of finance', n: 'He was so careful with money, the story goes, that a portrait of outlines only was named after him.', ex: [['Pływanie poprawia {sylwetkę}.', 'Swimming improves your figure.']] }],
    ['mecenas', 'mecenas', 'patron of the arts; title for a lawyer', 'STORY:names', null, { like: 'Latin *Maecenas*', lit: 'a Maecenas', n: 'He looked after the poets of Rome. Today lawyers are addressed by his name: *panie mecenasie, pani mecenas*.', ex: [['Dzień dobry, panie {mecenasie}.', 'Good morning. (to a lawyer)']] }],
    ['judasz', 'judasz', 'peephole in a door', 'STORY:names', null, { like: 'the name *Judas*', g: 'm3', lit: 'a Judas', n: 'It looks at you and says nothing.', ex: [['Zanim otworzysz, spójrz przez {judasz|judasza}.', 'Before you open the door, look through the peephole.']] }],
  ],
});

/* ══ Borrowed ══ */

PL.nest({
  id: 'borrowed', root: 'dywan · sztuka', gloss: 'words that changed on the way', kind: 'pattern',
  roots: { pomidor: 'golden apple', kala: 'cabbage', fior: 'flower', herba: 'herb', ta: 'tea', szlaf: 'sleep', rok: 'coat', wi: 'how', haj: 'is called', ster: 'he', ryn: 'ring', rat: 'council', usz: 'house', bur: 'town', mistrz: 'master', kantor: 'counter',
    dywan: 'council', para: 'against', sol: 'sun', szlacht: 'bloodline', żegn: 'sign', obcas: 'set off', war: 'work', sztat: 'place', sztuk: 'piece', ogór: 'unripe', kanap: 'sofa', kościół: 'castle' },
  m: [
    ['pomidor', 'pomidor', 'tomato', 'STORY:borrowed', null, { like: 'Italian *pomo d’oro*', g: 'm3', lit: 'golden apple', n: 'Italian *pomo d’oro*. The first ones described in Italy, in 1544, were golden.', ex: [['Poproszę kilo {pomidorów}.', 'A kilo of tomatoes, please.']] }],
    ['kalafior', 'kala|fior', 'cauliflower', 'STORY:borrowed', null, { like: 'Italian *cavolfiore*', g: 'm3', lit: 'cabbage flower', n: 'Italian *cavolfiore*.', ex: [['Ugotuj {kalafior|kalafiora} w osolonej wodzie.', 'Boil the cauliflower in salted water.']] }],
    ['herbata', 'herba|ta', 'tea', 'STORY:borrowed', null, { like: 'Latin *herba thea*', lit: 'tea herb', n: 'Latin *herba thea*. Almost everybody else in Europe says something like *tea* or *chai*.', ex: [['{Herbata} już wystygła.', 'The tea has gone cold.']] }],
    ['szlafrok', 'szlaf|rok', 'dressing gown', 'STORY:borrowed', null, { like: 'German *Schlafrock*', lit: 'sleeping coat', n: 'German *Schlafrock*. The Polish *rok* (year) has nothing to do with it.', ex: [['Otworzył mi drzwi w {szlafroku}.', 'He opened the door to me in his dressing gown.']] }],
    ['wihajster', 'wi|haj|ster', 'thingamajig', 'STORY:borrowed', null, { like: 'German *Wie heißt er?*', lit: 'what is it called?', n: 'German *Wie heißt er?*', ex: [['Podaj mi ten {wihajster}.', 'Pass me that thingamajig.']] }],
    ['rynek', 'ryn|-ek', 'market square; market', 'STORY:borrowed', null, { like: 'German *Ring*', lit: 'a ring', n: 'German *Ring*. The one in Kraków is among the largest medieval squares in Europe.', ex: [['Spotkajmy się na {rynku}.', 'Let’s meet in the market square.']] }],
    ['ratusz', 'rat|usz', 'town hall', 'STORY:borrowed', null, { like: 'German *Rathaus*', lit: 'council house', n: 'German *Rathaus*.', ex: [['Przed {ratuszem} stoi fontanna.', 'There’s a fountain in front of the town hall.']] }],
    ['burmistrz', 'bur|mistrz', 'mayor (of a town)', 'STORY:borrowed', null, { like: 'German *Bürgermeister*', trap: 'master builder', lit: 'master of the townspeople', n: 'German *Bürgermeister*. A big city has a *prezydent*.', ex: [['{Burmistrz} obiecał nowe drogi.', 'The mayor promised new roads.']] }],
    ['kantor', 'kantor', 'place to change money', 'STORY:borrowed', null, { like: 'French *comptoir*', g: 'm3', lit: 'a counter', via: ['a merchant’s office'], n: 'French *comptoir*, by way of German.', ex: [['Gdzie jest najbliższy {kantor}?', 'Where’s the nearest place to change money?']] }],
    ['dywan', 'dywan', 'carpet', 'STORY:borrowed', null, { like: 'Turkish *divan*', trap: 'sofa', lit: 'the sultan’s council', via: ['the room where it met', 'what lay on the floor there'], n: 'Turkish *divan*. English kept the seat, Polish the floor.', ex: [['Kot śpi na {dywanie}.', 'The cat is sleeping on the carpet.']] }],
    ['parasol', 'para|sol', 'umbrella', 'STORY:borrowed', null, { like: 'Italian, “against the sun”', g: 'm3', trap: 'pair of salts', lit: 'against the sun', n: 'Italian *parasole*, perhaps by way of French. The weather in Poland had other plans for it.', ex: [['Weź {parasol|parasolkę}, będzie padać.', 'Take an umbrella, it’s going to rain.']] }],
    ['szlachta', 'szlacht|-a', 'nobility, gentry', 'STORY:borrowed', null, { like: 'German *Geschlecht*', trap: 'slaughter', lit: 'a bloodline', n: 'German *Geschlecht*. In old Poland up to a tenth of the people belonged to it, far more than in most of Europe.', ex: [['Króla wybierała {szlachta}.', 'The king was elected by the nobility.']] }],
    ['żegnać', 'żegn|-ać', 'to say goodbye to', 'STORY:borrowed', null, { like: 'Latin *signare*', trap: 'to burn', lit: 'to make the sign of the cross over', via: ['to bless somebody for the road'], n: 'Latin *signare*, to sign, by way of German. *przeżegnać się* is still to cross oneself.', ex: [['Nie lubię się {żegnać}.', 'I don’t like saying goodbye.']] }],
    ['obcas', 'obcas', 'heel (of a shoe)', 'STORY:borrowed', null, { like: 'German *Absatz*', lit: 'something set off', n: 'German *Absatz*.', ex: [['Nie umiem chodzić na {obcasach}.', 'I can’t walk in heels.']] }],
    ['warsztat', 'war|sztat', 'workshop, garage', 'STORY:borrowed', null, { like: 'German *Werkstatt*', lit: 'work place', n: 'German *Werkstatt*. The capital, *Warszawa*, is something else again.', ex: [['Samochód jest w {warsztacie}.', 'The car is at the garage.']] }],
    ['sztuka', 'sztuk|-a', 'art; a play; a piece', 'STORY:borrowed', null, { like: 'German *Stück*', lit: 'a piece', via: ['a piece of skill'], n: 'German *Stück*. That is how *2 zł za sztukę* can stand on a bread roll.', ex: [['Ile kosztuje jedna {sztuka}?', 'How much is one of these?']] }],
    ['ogórek', 'ogór|-ek', 'cucumber', 'STORY:borrowed', null, { like: 'Greek *agouros*', g: 'm3', lit: 'an unripe one', n: 'Greek *agouros*: it is eaten green. The word moved on from Polish to German (*Gurke*) and Swedish (*gurka*), and from there to Finnish (*kurkku*).', ex: [['Do obiadu były {ogórki} kiszone.', 'There were pickled cucumbers with dinner.']] }],
    ['kanapka', 'kanap|-ka', 'sandwich', 'STORY:borrowed', 'kanapa', { fm: 'sofa', lit: 'a little sofa', n: 'French *canapé* is the same joke: the bread is the seat, and something is sitting on it.', ex: [['Zrobiłam ci {kanapki} do pracy.', 'I (f.) made you sandwiches for work.']] }],
    ['kościół', 'kościół', 'church', 'STORY:borrowed', null, { like: 'Latin *castellum*', trap: 'boneyard', lit: 'a castle', n: 'Latin *castellum*, by way of Czech: the first churches stood inside castles, or were built like them. Not from *kość* (bone).', ex: [['Naprzeciwko {kościoła} jest dobra piekarnia.', 'There’s a good bakery opposite the church.']] }],
  ],
});

/* ══ False friends ══ */

PL.nest({
  id: 'false-friends', root: 'dres · kran', gloss: 'they look like English', kind: 'pattern', like: 'looks like a word in English',
  roots: { lunatyk: 'moon', karawan: 'hearse', paragon: 'receipt', prezerwatyw: 'protect', lektur: 'read', dres: 'tracksuit', past: 'paste', list: 'letter', dat: 'date', transparent: 'banner', magazyn: 'warehouse', recept: 'received', angin: 'sore throat', baton: 'bar', kran: 'tap', hazard: 'gambling', konfident: 'informer', kamer: 'film camera', smoking: 'dinner jacket', fart: 'luck', but: 'shoe', post: 'fast' },
  m: [
    ['lunatyk', 'lunatyk', 'sleepwalker', 'INTL:false', null, { like: 'looks like *lunatic*', trap: 'madman', lit: 'one ruled by the moon', ex: [['Mój brat jest {lunatykiem}: chodzi przez sen.', 'My brother is a sleepwalker: he walks in his sleep.']] }],
    ['karawan', 'karawan', 'hearse', 'INTL:false', null, { like: 'looks like *caravan*', trap: 'train of camels', n: 'A caravan of camels is *karawana*, the one you go on holiday with *przyczepa kempingowa*.', ex: [['Za {karawanem} szła cała wieś.', 'The whole village walked behind the hearse.']] }],
    ['paragon', 'paragon', 'receipt', 'INTL:false', null, { trap: 'perfect example', ex: [['Proszę zachować {paragon}.', 'Please keep the receipt.']] }],
    ['prezerwatywa', 'prezerwatyw|-a', 'condom', 'INTL:false', null, { trap: 'preservative in food', n: 'What food is preserved with is a *konserwant*: jam *bez konserwantów*.' }],
    ['lektura', 'lektur|-a', 'reading matter; set book at school', 'INTL:false', null, { like: 'looks like *lecture*', trap: 'lecture', n: 'A lecture is *wykład*.', ex: [['„Pan Tadeusz” to {lektura} szkolna.', '“Pan Tadeusz” is a set book at school.']] }],
    ['dres', 'dres', 'tracksuit', 'INTL:false', null, { like: 'looks like *dress*', trap: 'dress', n: 'A dress is *sukienka*.', ex: [['W domu chodzę w {dresie|dresach}.', 'At home I go about in a tracksuit.']] }],
    ['pasta', 'past|-a', 'paste, spread, polish', 'INTL:false', null, { trap: 'pastry', n: '*pasta do zębów* = toothpaste. Italian pasta is *makaron*, though menus say *pasta* too.', ex: [['Skończyła się {pasta} do zębów.', 'We’ve run out of toothpaste.']] }],
    ['list', 'list', 'letter (that you post)', 'INTL:false', null, { trap: 'list', n: 'A list is *lista*, a letter of the alphabet *litera*.', ex: [['Dostałam {list} z urzędu.', 'I (f.) got a letter from the authorities.']] }],
    ['data', 'dat|-a', 'date', 'INTL:false', null, { trap: 'data, information', n: 'Data are *dane*. A date with somebody is *randka*.', ex: [['Proszę wpisać {datę} urodzenia.', 'Please enter your date of birth.']] }],
    ['transparent', 'transparent', 'banner', 'INTL:false', null, { trap: 'something you can see through', n: 'What you can see through is *przezroczysty*.', ex: [['Kibice rozwinęli wielki {transparent}.', 'The fans unrolled a huge banner.']] }],
    ['magazyn', 'magazyn', 'warehouse, stockroom', 'INTL:false', null, { like: 'looks like *magazine*', trap: 'shop assistant', n: 'It can be a magazine as well.', ex: [['Sprawdzę, czy mamy to w {magazynie}.', 'I’ll check if we have it in the stockroom.']] }],
    ['recepta', 'recept|-a', 'prescription', 'INTL:false', null, { like: 'looks like *receipt*', trap: 'receipt', n: 'A recipe is *przepis*, a receipt *paragon*.', ex: [['Ten lek jest tylko na {receptę}.', 'This medicine is on prescription only.']] }],
    ['angina', 'angin|-a', 'tonsillitis, bad throat infection', 'INTL:false', null, { trap: 'heart trouble', ex: [['Mam {anginę} i nie mogę przełykać.', 'I have tonsillitis and can’t swallow.']] }],
    ['baton', 'baton', 'chocolate bar', 'INTL:false', null, { g: 'm3', trap: 'conductor’s stick', ex: [['Kup mi jakiś {baton} z orzechami.', 'Buy me a chocolate bar with nuts.']] }],
    ['kran', 'kran', 'tap (for water)', 'INTL:false', null, { like: 'looks like *crane*', trap: 'crane (the bird)', n: 'The bird is *żuraw*. The machine is *dźwig*, though in a port it can be a *kran* too.', ex: [['Zakręć {kran}!', 'Turn off the tap!']] }],
    ['hazard', 'hazard', 'gambling', 'INTL:false', null, { trap: 'danger', ex: [['Przez {hazard} stracił wszystko.', 'He lost everything through gambling.']] }],
    ['konfident', 'konfident', 'police informer', 'INTL:false', null, { trap: 'sure of himself', n: 'Sure of himself is *pewny siebie*.' }],
    ['kamera', 'kamer|-a', 'film camera, video camera', 'INTL:false', null, { like: 'looks like *camera*', trap: 'room', n: 'A camera for photos is *aparat*.', ex: [['Uśmiechnij się do {kamery}!', 'Smile for the camera!']] }],
    ['smoking', 'smoking', 'dinner jacket, tuxedo', 'INTL:false', null, { trap: 'place for smokers', ex: [['Na bal przyszedł w {smokingu}.', 'He came to the ball in a dinner jacket.']] }],
    ['fart', 'fart', 'luck (informal)', 'INTL:false', null, { trap: 'something rude', n: '*mieć farta* = to be lucky.', ex: [['Ale miałaś {farta|fart}!', 'You were so lucky! (to a woman)']] }],
    ['but', 'but', 'shoe', 'INTL:false', null, { g: 'm3', trap: 'however', ex: [['Zgubiłem jeden {but}.', 'I (m.) have lost one shoe.']] }],
    ['post', 'post', 'fast, time without meat', 'INTL:false', null, { g: 'm3', trap: 'mail', n: 'The mail is *poczta*. On the internet a *post* is a post.', ex: [['W Wielkim {Poście} nie jemy słodyczy.', 'We don’t eat sweets during Lent.']] }],
  ],
});
