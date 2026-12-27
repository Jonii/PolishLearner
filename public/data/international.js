/* ═══════════════════════════════════════════════════════════════
   data/international.js — Words half the world has

   Latin and Greek words come to Polish with a small set of endings:
   -cja (-tion), -ista (-ist), -yka and -logia (-ics, -logy), -yczny
   (-ic), -alny and -ywny (-al, -ive), -yjny (of a -cja). Whoever
   knows the endings has hundreds of words for free, except for those
   that moved on after they arrived: they carry a `trap`.

   Same formats as building.js.
   ═══════════════════════════════════════════════════════════════ */

PL.affixes({
  '-cja': '-tion', '-sja': '-sion', '-zja': '-sion', '-encja': '-ence', '-zycja': '-sition',
  '-ista': '-ist', '-ysta': '-ist', '-izm': '-ism', '-yzm': '-ism', '-yka': '-ics', '-ika': '-ics', '-logia': '-logy', '-log': '-logist', '-grafia': '-graphy', '-graf': '-grapher',
  '-yczny': '-ic', '-iczny': '-ic', '-arny': '-ar', '-ywny': '-ive', '-yjny': 'of the …', '-ijny': 'of the …', '-acyjny': 'of the …',
  'INTL:cja': '-tion', 'INTL:ista': '-ist', 'INTL:yka': '-ics', 'INTL:yczny': '-ic', 'INTL:alny': '-al', 'INTL:yjny': 'of the …',
});

PL.groups('building', [
  { id: 'INTL', t: 'Words half the world has', pl: 'wyrazy międzynarodowe', before: 'ROOT' },
]);

/* ══ Rules ══ */

PL.rules('building', 'INTL', {
  'INTL:cja': { o: 9.3, f: 3, t: 'Tradition, vision: *-cja, -sja, -zja*',
    x: 'English words in *-tion* and *-sion* that Polish has as well nearly always end in *-cja, -sja* or *-zja* there, and are feminine: *tradycja, pasja, wizja*. That is hundreds of words for free. Behind many stands a verb in *-ować*: *informować → informacja*. But some have moved on since they arrived, so that a word you seem to know means something else. Those are the ones to practise.' },
  'INTL:sound': { o: 10.3, f: 3, pattern: 'sound', t: 'Read it aloud: *dżem, mecz, garaż*',
    x: 'Polish writes most foreign words down as they sound. On paper they look like nothing you have seen; said aloud, many turn out to be old friends. *dż* is the *j* of *jam*, *cz* the *ch* of *cheese*, *sz* is *sh*, *ż* the *s* of *pleasure*, *w* is *v*, *j* is *y*. *qu* becomes *kw* and *x* becomes *ks*. (A few keep the spelling they came with: *weekend, hobby, pizza*.)' },
  'INTL:yczny': { o: 16.3, f: 3, t: 'Classic, comic: *-yczny, -iczny*',
    x: 'English *-ic* and *-ical* are mostly *-yczny* after *t, d, r, s, z* and *-iczny* after anything else: *komiczny, tragiczny*. The noun beside it usually ends in *-yka, -ika* or *-ia*: *logika → logiczny*, *magia → magiczny*. The adverb has *-ycznie, -icznie*: *logicznie* (logically).' },
  'INTL:alny': { o: 17.3, f: 3, t: 'Normal, passive: *-alny, -arny, -ywny*',
    x: '*-al* is *-alny*, *-ar* and *-ary* are *-arny*, *-ive* is mostly *-ywny*: *normalny, solarny, pasywny*. In a native word *-alny* means *-able* instead (*jadalny*, edible, from *jad-*, eat). Among the borrowed ones are some of the best-known false friends in Polish.' },
  'INTL:ista': { o: 19.3, f: 2, t: 'Feminist, feminism: *-ista, -izm*',
    x: '*-ista* (after *t, d, r, c, ż, rz, sz* spelled *-ysta*) is somebody who does it or believes in it: *turysta*. In the singular it changes like a feminine noun, *widzę turystę, z turystą*, but it is a man: *ten turysta*, plural *ci turyści*. A woman is a *turystka*. The idea is *-izm* or *-yzm*: *feminista, feminizm*. New ones are made at home too, from Polish nouns.' },
  'INTL:yka': { o: 20.3, f: 2, t: 'Logic, zoology, and who does it: *-yka, -logia*',
    x: 'Fields of knowledge end in *-yka, -ika* (*-ics*), *-logia* (*-logy*) or *-grafia*. Take the end off and you have the person: *matematyka → matematyk* (mathematician), *zoologia → zoolog* (zoologist). *chemia* needs an ending instead: *chemik* (chemist). Careful speakers stress words in *-yka* on the third syllable from the end: ma-te-**ma**-ty-ka.' },
  'INTL:yjny': { o: 22.3, f: 2, t: 'Of the television: *-yjny, -ijny*',
    x: 'Most nouns in *-cja, -sja, -zja* make their adjective with *-yjny*: *stacja → stacyjny*, *misja → misyjny*. So do a few in *-ia*, some with *-ijny*: *partia → partyjny*, *kolonia → kolonijny*. (Most in *-ia* go like *chemia → chemiczny*.) English mostly just puts the noun in front: *karta gwarancyjna*, a guarantee card. Take off *-yjny*, put *-ja* or *-ia* back, and you have the word.' },
});

/* ══ -tion ══ */

PL.nest({
  id: 'tion', root: '-cja · -sja · -zja', gloss: 'English -tion and -sion', kind: 'pattern',
  roots: { rezerw: 'reserve', organiz: 'organise', propo: 'propose', decy: 'decide', dysku: 'discuss', reak: 'react', instruk: 'instruct', obserw: 'observe', oper: 'operate', kola: 'bring together', pen: 'pay', kondy: 'condition',
    konkur: 'compete', oka: 'chance', promo: 'promote', legitym: 'legitimate', restaur: 'restore', reklam: 'claim', frekw: 'frequent', rewi: 'look again', audy: 'hear', kau: 'beware', deleg: 'delegate', dyrek: 'direct', rewel: 'reveal' },
  m: [
    ['rezerwacja', 'rezerw|-acja', 'booking, reservation', 'INTL:cja', 'rezerwować', { fm: 'to book, to reserve', ex: [['Mam {rezerwację} na dwie osoby.', 'I have a booking for two.']] }],
    ['organizacja', 'organiz|-acja', 'organisation', 'INTL:cja', 'organizować', { fm: 'to organise, to arrange', ex: [['Pracuję w {organizacji} pozarządowej.', 'I work for a non-governmental organisation.']] }],
    ['propozycja', 'propo|-zycja', 'suggestion; offer', 'INTL:cja', 'proponować', { fm: 'to suggest, to propose, to offer', ex: [['Mam {propozycję}: chodźmy na lody.', 'I have a suggestion: let’s go for ice cream.']] }],
    ['decyzja', 'decy|-zja', 'decision', 'INTL:cja', 'decydować', { fm: 'to decide', ex: [['To była trudna {decyzja}.', 'It was a difficult decision.']] }],
    ['dyskusja', 'dysku|-sja', 'discussion', 'INTL:cja', 'dyskutować', { fm: 'to discuss, to debate', ex: [['Bez {dyskusji}! Idziesz spać.', 'No arguments! You’re going to bed.']] }],
    ['reakcja', 'reak|-cja', 'reaction', 'INTL:cja', 'reagować', { fm: 'to react, to respond', ex: [['Jaka była jego {reakcja}?', 'What was his reaction?']] }],
    ['instrukcja', 'instruk|-cja', 'instructions, manual', 'INTL:cja', 'instruować', { fm: 'to instruct', ex: [['Najpierw przeczytaj {instrukcję|instrukcje}.', 'Read the instructions first.']] }],
    ['obserwacja', 'obserw|-acja', 'observation', 'INTL:cja', 'obserwować', { fm: 'to watch, observe', ex: [['Zostawili go w szpitalu na {obserwację|obserwacji}.', 'They kept him in hospital for observation.']] }],
    ['operacja', 'oper|-acja', 'operation', 'INTL:cja', 'operować', { fm: 'to operate', ex: [['Babcia jest już po {operacji}.', 'Grandma has had her operation.']] }],
    ['kolacja', 'kola|-cja', 'supper, evening meal', 'INTL:cja', null, { like: 'Latin *collatio*', trap: 'collection', lit: 'a bringing together', via: ['a gathering', 'a feast'], ex: [['Co jest dziś na {kolację}?', 'What’s for supper today?']] }],
    ['pensja', 'pen|-sja', 'salary, pay', 'INTL:cja', null, { like: 'looks like *pension*', trap: 'pension', lit: 'a payment', n: 'A pension is *emerytura*.', ex: [['{Pensja} przychodzi dziesiątego.', 'Our pay comes in on the tenth.']] }],
    ['kondycja', 'kondy|-cja', 'fitness, shape', 'INTL:cja', null, { like: 'looks like *condition*', trap: 'requirement', n: 'A condition that somebody sets is *warunek*.', ex: [['Nie mam {kondycji}: po stu metrach muszę odpocząć.', 'I’m out of shape: after a hundred metres I need a rest.']] }],
    ['konkurencja', 'konkur|-encja', 'competition, rivals', 'INTL:cja', 'konkurować', { fm: 'to compete', trap: 'agreement', ex: [['Nasza {konkurencja} ma niższe ceny.', 'Our competitors have lower prices.']] }],
    ['okazja', 'oka|-zja', 'opportunity; occasion; bargain', 'INTL:cja', null, { like: 'looks like *occasion*', n: '*z okazji urodzin* = on the occasion of somebody’s birthday.', ex: [['Za sto złotych? To prawdziwa {okazja}!', 'For a hundred złoty? That’s a real bargain!']] }],
    ['promocja', 'promo|-cja', 'special offer', 'INTL:cja', 'promować', { fm: 'to promote', trap: 'promotion at work', n: 'Moving up at work is *awans*.', ex: [['Ten ser jest dziś w {promocji}.', 'This cheese is on special offer today.']] }],
    ['legitymacja', 'legitym|-acja', 'card that says who you are (student, member)', 'INTL:cja', 'legitymować', { fm: 'to check somebody’s papers', trap: 'a law passed by parliament', ex: [['Proszę pokazać {legitymację} studencką.', 'Please show your student card.']] }],
    ['restauracja', 'restaur|-acja', 'restaurant', 'INTL:cja', null, { like: 'looks like *restoration*', lit: 'a restoring', via: ['a place that puts you back on your feet'], n: 'Restoring an old church is *restauracja* as well.', ex: [['Spotkajmy się w {restauracji}.', 'Let’s meet at the restaurant.']] }],
    ['reklamacja', 'reklam|-acja', 'complaint about something you bought', 'INTL:cja', 'reklamować', { fm: 'to complain about goods; to advertise', trap: 'advertisement', n: 'An advertisement is *reklama*.', ex: [['Chciałbym złożyć {reklamację}.', 'I (m.) would like to make a complaint.']] }],
    ['frekwencja', 'frekw|-encja', 'attendance, turnout', 'INTL:cja', null, { like: 'looks like *frequency*', trap: 'frequency of a radio station', n: 'The frequency of a radio station is *częstotliwość*.', ex: [['{Frekwencja} w wyborach była wysoka.', 'Turnout in the election was high.']] }],
    ['rewizja', 'rewi|-zja', 'search (by the police)', 'INTL:cja', 'rewidować', { fm: 'to search (a person, a flat)', trap: 'going over things before an exam', n: 'Before an exam you do *powtórka*, a “repeat”.', ex: [['Policja zrobiła {rewizję} w jego mieszkaniu.', 'The police searched his flat.']] }],
    ['audycja', 'audy|-cja', 'radio programme', 'INTL:cja', null, { like: 'looks like *audition*', trap: 'hearing in court', lit: 'a hearing', ex: [['Słyszałam ciekawą {audycję} o wilkach.', 'I (f.) heard an interesting radio programme about wolves.']] }],
    ['kaucja', 'kau|-cja', 'deposit (that you get back)', 'INTL:cja', null, { like: 'looks like *caution*', trap: 'being careful', lit: 'a precaution', ex: [['W sklepie zwracają {kaucję} za butelki.', 'The shop gives back the deposit on bottles.']] }],
    ['delegacja', 'deleg|-acja', 'business trip; delegation', 'INTL:cja', 'delegować', { fm: 'to delegate', ex: [['Mąż jest w {delegacji} w Gdańsku.', 'My husband is away on business in Gdańsk.']] }],
    ['dyrekcja', 'dyrek|-cja', 'management, the people in charge', 'INTL:cja', null, { like: 'looks like *direction*', trap: 'which way to go', n: 'The direction you go in is *kierunek*.', ex: [['{Dyrekcja} szkoły zaprasza rodziców na zebranie.', 'The school management invites parents to a meeting.']] }],
    ['rewelacja', 'rewel|-acja', 'something sensational', 'INTL:cja', null, { like: 'looks like *revelation*', trap: 'a wild party', ex: [['Ta zupa to {rewelacja}!', 'This soup is sensational!']] }],
  ],
});

/* ══ -ist and -ism ══ */

PL.nest({
  id: 'ist', root: '-ista · -izm', gloss: 'who does it or believes in it, and the idea', kind: 'pattern',
  roots: { art: 'art', dent: 'tooth', okul: 'eye', gitarz: 'guitar', pian: 'piano', rowerz: 'bicycle', motocykl: 'motorbike', program: 'program', specjal: 'special', recepcjon: 'reception', hazardz: 'gambling', służb: 'service', optym: 'best',
    ego: 'I', alkohol: 'alcohol', ras: 'race', organ: 'organ', patriot: 'patriot', komun: 'common' },
  m: [
    ['artysta', 'art|-ysta', 'artist', 'INTL:ista', null, { ex: [['Na rynku grał jakiś uliczny {artysta}.', 'Some street artist was playing in the market square.']] }],
    ['dentysta', 'dent|-ysta', 'dentist', 'INTL:ista', null, { n: 'Latin *dens, dentis* is a tooth. The Polish tooth, *ząb*, is not in it.', ex: [['Muszę zmienić {dentystę|dentystkę}.', 'I need to change dentists.']] }],
    ['okulista', 'okul|-ista', 'eye doctor', 'INTL:ista', null, { like: 'looks like *oculist*', n: 'Latin *oculus* and Polish *oko* go back to the same word. *okulary* are glasses.', ex: [['{Okulista} przepisał mi mocniejsze okulary.', 'The eye doctor prescribed me stronger glasses.']] }],
    ['gitarzysta', 'gitarz|-ysta', 'guitarist', 'INTL:ista', 'gitara', { fm: 'guitar', ex: [['Szukamy {gitarzysty} do zespołu.', 'We’re looking for a guitarist for the band.']] }],
    ['pianista', 'pian|-ista', 'pianist', 'INTL:ista', 'pianino', { ex: [['Chopin był {pianistą} i kompozytorem.', 'Chopin was a pianist and composer.']] }],
    ['rowerzysta', 'rowerz|-ysta', 'cyclist', 'INTL:ista', 'rower', { ex: [['Uważaj na {rowerzystów}!', 'Watch out for cyclists!']] }],
    ['motocyklista', 'motocykl|-ista', 'motorcyclist', 'INTL:ista', 'motocykl', { fm: 'motorcycle, motorbike', ex: [['Dwaj {motocykliści} zatrzymali się na stacji.', 'Two motorcyclists stopped at the petrol station.']] }],
    ['programista', 'program|-ista', 'programmer', 'INTL:ista', 'program', { fm: 'program, programme', ex: [['Moja siostra szuka {programisty} do swojej firmy.', 'My sister is looking for a programmer for her company.']] }],
    ['specjalista', 'specjal|-ista', 'specialist', 'INTL:ista', 'specjalny', { ex: [['Lekarz skierował mnie do {specjalisty|specjalistki}.', 'The doctor referred me to a specialist.']] }],
    ['recepcjonista', 'recepcjon|-ista', 'receptionist', 'INTL:ista', 'recepcja', { fm: 'reception', ex: [['Zapytaj {recepcjonistę|recepcjonistkę}, o której jest śniadanie.', 'Ask the receptionist what time breakfast is.']] }],
    ['hazardzista', 'hazardz|-ista', 'gambler', 'INTL:ista', 'hazard', { fm: 'gambling', trap: 'dangerous person', n: '*hazard* is gambling. A hazard is *zagrożenie*.', ex: [['Dziadek był {hazardzistą} i przegrał dom w karty.', 'Grandpa was a gambler and lost the house at cards.']] }],
    ['służbista', 'służb|-ista', 'stickler for the rules', 'INTL:ista', 'służba', { fm: 'service, duty', trap: 'servant', ex: [['Nowy kierownik to straszny {służbista}.', 'The new manager is a terrible stickler for the rules.']] }],
    ['optymista', 'optym|-ista', 'optimist', 'INTL:ista', null, { ex: [['Jestem {optymistą|optymistką}: na pewno zdążymy.', 'I’m an optimist: I’m sure we’ll make it.']] }],
    ['egoista', 'ego|-ista', 'selfish person', 'INTL:ista', null, { like: 'looks like *egoist*', ex: [['Nie bądź {egoistą|egoistką}, podziel się.', 'Don’t be selfish, share.']] }],
    ['optymizm', 'optym|-izm', 'optimism', 'INTL:ista', null, { ex: [['Podziwiam twój {optymizm}.', 'I admire your optimism.']] }],
    ['egoizm', 'ego|-izm', 'selfishness', 'INTL:ista', null, { like: 'looks like *egoism*', ex: [['To czysty {egoizm}.', 'That’s pure selfishness.']] }],
    ['alkoholizm', 'alkohol|-izm', 'alcoholism', 'INTL:ista', 'alkohol', { fm: 'alcohol' }],
    ['rasizm', 'ras|-izm', 'racism', 'INTL:ista', 'rasa', { fm: 'race; breed' }],
    ['organizm', 'organ|-izm', 'the body', 'INTL:ista', null, { like: 'looks like *organism*', ex: [['{Organizm} potrzebuje snu.', 'The body needs sleep.']] }],
    ['patriotyzm', 'patriot|-yzm', 'patriotism', 'INTL:ista', 'patriota', { fm: 'patriot' }],
    ['komunizm', 'komun|-izm', 'communism', 'INTL:ista', null, { ex: [['Za {komunizmu} sklepy były puste.', 'Under communism the shops were empty.']] }],
  ],
});

/* ══ -ics and -logy ══ */

PL.nest({
  id: 'ics', root: '-yka · -logia · -grafia', gloss: 'fields, and the people in them', kind: 'pattern',
  roots: { fiz: 'nature', polit: 'state', muz: 'music', informat: 'information', histor: 'history', elektr: 'electric', mechan: 'machine', techn: 'skill', fabr: 'make', prakt: 'do', kryt: 'judge', psycho: 'mind', bio: 'life', kardio: 'heart', geo: 'earth', foto: 'light' },
  m: [
    ['fizyka', 'fiz|-yka', 'physics', 'INTL:yka', null, { ex: [['Z {fizyki} dostałam tróję.', 'I (f.) got a C in physics.']] }],
    ['fizyk', 'fiz|-yk', 'physicist', 'INTL:yka', 'fizyka', { gl: ['nature', '-ist'], trap: 'physics' }],
    ['polityka', 'polit|-yka', 'politics; policy', 'INTL:yka', null, { ex: [['Przy stole nie rozmawiamy o {polityce}.', 'We don’t talk politics at the table.']] }],
    ['polityk', 'polit|-yk', 'politician', 'INTL:yka', 'polityka', { gl: ['state', 'who does it'], trap: 'politics', ex: [['Ten {polityk} nigdy nie odpowiada na pytania.', 'This politician never answers questions.']] }],
    ['muzyk', 'muz|-yk', 'musician', 'INTL:yka', 'muzyka', { gl: ['music', 'who does it'], trap: 'music', ex: [['Na weselu grało trzech {muzyków}.', 'Three musicians played at the wedding.']] }],
    ['informatyka', 'informat|-yka', 'computer science, IT', 'INTL:yka', null, { like: 'looks like *informatics*', trap: 'information', ex: [['Studiuję {informatykę}.', 'I’m studying computer science.']] }],
    ['informatyk', 'informat|-yk', 'IT specialist', 'INTL:yka', 'informatyka', { gl: ['information', 'who does it'], trap: 'informer', ex: [['Zadzwoń do {informatyka|informatyczki}, drukarka nie działa.', 'Call the IT person, the printer isn’t working.']] }],
    ['historyk', 'histor|-yk', 'historian', 'INTL:yka', 'historia', { fm: 'history', gl: ['history', 'who does it'], ex: [['{Historycy} wciąż się o to spierają.', 'Historians are still arguing about it.']] }],
    ['elektryk', 'elektr|-yk', 'electrician', 'INTL:yka', null, { gl: ['electric', 'who does it'], ex: [['Trzeba wezwać {elektryka}.', 'We need to call an electrician.']] }],
    ['mechanik', 'mechan|-ik', 'mechanic', 'INTL:yka', null, { gl: ['machine', 'who does it'], ex: [['Samochód jest u {mechanika}.', 'The car is at the mechanic’s.']] }],
    ['technika', 'techn|-ika', 'technology; technique', 'INTL:yka', null, { like: 'looks like *technique*', ex: [['Wierzę w naukę i {technikę}.', 'I believe in science and technology.']] }],
    ['fabryka', 'fabr|-yka', 'factory', 'INTL:yka', null, { like: 'looks like *fabric*', gl: ['make', '(noun)'], trap: 'fabric', n: 'Fabric is *materiał* or *tkanina*.', ex: [['W tej {fabryce} robią czekoladę.', 'They make chocolate in this factory.']] }],
    ['praktyka', 'prakt|-yka', 'practice (not theory)', 'INTL:yka', null, { gl: ['do', '(noun)'], n: 'In the plural, *praktyki* are work experience, an internship.', ex: [['W {praktyce} to nie działa.', 'In practice it doesn’t work.']] }],
    ['krytyka', 'kryt|-yka', 'criticism', 'INTL:yka', null, { like: 'looks like *critic*', gl: ['judge', '(noun)'], trap: 'critic', ex: [['Ona źle znosi {krytykę}.', 'She doesn’t take criticism well.']] }],
    ['psychologia', 'psycho|-logia', 'psychology', 'INTL:yka', null, { ex: [['Interesuję się {psychologią}.', 'I’m interested in psychology.']] }],
    ['psycholog', 'psycho|-log', 'psychologist', 'INTL:yka', 'psychologia', { ex: [['Poszedł do {psychologa|psycholożki} i to mu pomogło.', 'He went to a psychologist and it helped him.']] }],
    ['biolog', 'bio|-log', 'biologist', 'INTL:yka', 'biologia', { fm: 'biology', trap: 'biology' }],
    ['kardiolog', 'kardio|-log', 'heart specialist', 'INTL:yka', null, { like: 'looks like *cardiology*', n: 'Doctors keep their Greek names in everyday talk: a *laryngolog* looks after ears, nose and throat, and Poles know the word from childhood.', ex: [['Wizyta u {kardiologa} dopiero za pół roku.', 'The appointment with the heart specialist isn’t for another six months.']] }],
    ['geografia', 'geo|-grafia', 'geography', 'INTL:yka', null, { ex: [['Uczę {geografii} w liceum.', 'I teach geography at a secondary school.']] }],
    ['fotograf', 'foto|-graf', 'photographer', 'INTL:yka', 'fotografia', { fm: 'photograph, photography', trap: 'photograph', n: 'The picture is *zdjęcie* or *fotografia*.', ex: [['To zdjęcie zrobił nam zawodowy {fotograf}.', 'A professional photographer took this picture of us.']] }],
  ],
});

/* ══ -ic ══ */

PL.nest({
  id: 'ic', root: '-yczny · -iczny', gloss: 'English -ic and -ical', kind: 'pattern', pos: 'adj',
  roots: { prakt: 'do', polit: 'state', fiz: 'nature', muz: 'music', histor: 'history', klas: 'class', romant: 'romance', elektr: 'electric', chem: 'chemistry', ekolog: 'ecology', ekonom: 'economy', telefon: 'telephone', kosm: 'space',
    alerg: 'allergy', sympat: 'liking', patet: 'solemn feeling', specyf: 'kind', energ: 'energy', apet: 'appetite', publ: 'people', fantast: 'fantasy' },
  m: [
    ['praktyczny', 'prakt|-yczny', 'practical', 'INTL:yczny', 'praktyka', { ex: [['To bardzo {praktyczny} prezent.', 'It’s a very practical present.']] }],
    ['polityczny', 'polit|-yczny', 'political', 'INTL:yczny', 'polityka', { ex: [['To jest decyzja {polityczna}.', 'It’s a political decision.']] }],
    ['fizyczny', 'fiz|-yczny', 'physical', 'INTL:yczny', 'fizyka', { n: '*pracownik fizyczny* is a manual worker.', ex: [['Praca {fizyczna} dobrze mi robi.', 'Physical work does me good.']] }],
    ['muzyczny', 'muz|-yczny', 'musical, music-', 'INTL:yczny', 'muzyka', { ex: [['Chodził do szkoły {muzycznej}.', 'He went to a music school.']] }],
    ['historyczny', 'histor|-yczny', 'historical, historic', 'INTL:yczny', 'historia', { fm: 'history', ex: [['Lubię filmy {historyczne}.', 'I like historical films.']] }],
    ['klasyczny', 'klas|-yczny', 'classical, classic', 'INTL:yczny', null, { ex: [['Przy pracy słucham muzyki {klasycznej}.', 'I listen to classical music when I work.']] }],
    ['romantyczny', 'romant|-yczny', 'romantic', 'INTL:yczny', null, { ex: [['Zaprosił ją na {romantyczną} kolację.', 'He invited her to a romantic dinner.']] }],
    ['elektryczny', 'elektr|-yczny', 'electric', 'INTL:yczny', null, { ex: [['Kupiliśmy samochód {elektryczny}.', 'We’ve bought an electric car.']] }],
    ['chemiczny', 'chem|-iczny', 'chemical', 'INTL:yczny', 'chemia', { fm: 'chemistry', n: 'A dry cleaner’s is a *pralnia chemiczna*, a “chemical laundry”.' }],
    ['ekologiczny', 'ekolog|-iczny', 'eco-friendly, organic', 'INTL:yczny', 'ekologia', { fm: 'ecology, environmentalism', ex: [['Kupuję tylko {ekologiczne} warzywa.', 'I only buy organic vegetables.']] }],
    ['ekonomiczny', 'ekonom|-iczny', 'economic; economical', 'INTL:yczny', 'ekonomia', { fm: 'economics', ex: [['Kryzys {ekonomiczny} trwał kilka lat.', 'The economic crisis lasted several years.']] }],
    ['telefoniczny', 'telefon|-iczny', 'telephone-, by phone', 'INTL:yczny', 'telefon', { ex: [['Na rogu stała kiedyś budka {telefoniczna}.', 'There used to be a phone box on the corner.']] }],
    ['kosmiczny', 'kosm|-iczny', 'space-, cosmic', 'INTL:yczny', 'kosmos', { fm: 'outer space', trap: 'cosmetic', ex: [['To kosztuje {kosmiczne} pieniądze!', 'That costs an astronomical amount of money!']] }],
    ['alergiczny', 'alerg|-iczny', 'allergic', 'INTL:yczny', 'alergia', { fm: 'allergy', ex: [['Mam katar {alergiczny}.', 'I have a runny nose from an allergy.']] }],
    ['sympatyczny', 'sympat|-yczny', 'nice, likeable', 'INTL:yczny', 'sympatia', { fm: 'a liking for somebody', trap: 'compassionate', ex: [['Nasi nowi sąsiedzi są bardzo {sympatyczni}.', 'Our new neighbours are very nice.']] }],
    ['patetyczny', 'patet|-yczny', 'solemn, often too solemn', 'INTL:yczny', 'patos', { fm: 'solemn feeling', trap: 'pitiful', n: 'Pathetic is *żałosny*.', ex: [['Wygłosił długą, {patetyczną} mowę.', 'He gave a long, solemn speech.']] }],
    ['specyficzny', 'specyf|-iczny', 'peculiar, distinctive', 'INTL:yczny', null, { like: 'looks like *specific*', trap: 'exact, clearly stated', lit: 'of its own kind', n: 'Specific in the sense of “definite” is *konkretny*.', ex: [['Ten ser ma {specyficzny} zapach.', 'This cheese has a peculiar smell.']] }],
    ['energiczny', 'energ|-iczny', 'lively, full of energy', 'INTL:yczny', 'energia', { fm: 'energy, power', ex: [['Babcia jest nadal bardzo {energiczna}.', 'Grandma is still full of energy.']] }],
    ['apetyczny', 'apet|-yczny', 'appetising', 'INTL:yczny', 'apetyt', { fm: 'appetite', ex: [['Na stole stał {apetyczny} tort.', 'There was an appetising cake on the table.']] }],
    ['publiczny', 'publ|-iczny', 'public', 'INTL:yczny', null, { n: 'A *dom publiczny* is no public house: it is a brothel.', ex: [['Gdzie tu jest toaleta {publiczna}?', 'Where is there a public toilet here?']] }],
    ['fantastyczny', 'fantast|-yczny', 'fantastic', 'INTL:yczny', null, { ex: [['To był {fantastyczny} koncert!', 'That was a fantastic concert!']] }],
  ],
});

/* ══ -al, -ar, -ive ══ */

PL.nest({
  id: 'al', root: '-alny · -arny · -ywny', gloss: 'English -al, -ary, -ive', kind: 'pattern', pos: 'adj',
  roots: { orygin: 'origin', specj: 'kind', lok: 'place', natur: 'nature', leg: 'law', ide: 'idea', oficj: 'office', kultur: 'culture', geni: 'genius', aktu: 'act', ewentu: 'may happen', fat: 'fate', popul: 'people', regul: 'rule', ordyn: 'order', legend: 'legend',
    akt: 'act', agres: 'attack', negat: 'deny', intens: 'intense' },
  m: [
    ['oryginalny', 'orygin|-alny', 'original', 'INTL:alny', 'oryginał', { fm: 'an original', ex: [['To dość {oryginalny} pomysł.', 'That’s a rather original idea.']] }],
    ['specjalny', 'specj|-alny', 'special', 'INTL:alny', null, { ex: [['Mam dla ciebie coś {specjalnego}.', 'I have something special for you.']] }],
    ['lokalny', 'lok|-alny', 'local', 'INTL:alny', null, { ex: [['Kupujemy od {lokalnych} rolników.', 'We buy from local farmers.']] }],
    ['naturalny', 'natur|-alny', 'natural', 'INTL:alny', 'natura', { fm: 'nature', ex: [['To jej {naturalny} kolor włosów.', 'That’s her natural hair colour.']] }],
    ['nielegalny', 'nie-|leg|-alny', 'illegal', 'INTL:alny', 'legalny', { fm: 'legal, lawful', p: 'not', ex: [['Przecież to jest {nielegalne}!', 'But that’s illegal!']] }],
    ['idealny', 'ide|-alny', 'ideal, perfect', 'INTL:alny', 'ideał', { fm: 'an ideal', ex: [['Pogoda jest {idealna} na spacer.', 'The weather is perfect for a walk.']] }],
    ['oficjalny', 'oficj|-alny', 'official, formal', 'INTL:alny', null, { ex: [['Czekamy na {oficjalne} wyniki.', 'We’re waiting for the official results.']] }],
    ['kulturalny', 'kultur|-alny', 'well-mannered; cultural', 'INTL:alny', 'kultura', { fm: 'culture', n: '*dom kultury* is a community arts centre; a *kulturalny* person says good morning on the stairs.', ex: [['To {kulturalny} chłopak: zawsze ustępuje miejsca.', 'He’s a well-mannered boy: he always gives up his seat.']] }],
    ['genialny', 'geni|-alny', 'brilliant', 'INTL:alny', 'geniusz', { fm: 'genius', trap: 'friendly and cheerful', ex: [['To {genialny} pomysł!', 'That’s a brilliant idea!']] }],
    ['aktualny', 'aktu|-alny', 'current, up to date', 'INTL:alny', null, { like: 'looks like *actual*', trap: 'actual, real', n: 'The actual one is *rzeczywisty* or *prawdziwy*. *aktualnie* = at the moment.', ex: [['Czy ten rozkład jazdy jest {aktualny}?', 'Is this timetable up to date?']] }],
    ['ewentualny', 'ewentu|-alny', 'possible, if any', 'INTL:alny', null, { like: 'looks like *eventual*', trap: 'final, in the end', n: '*ewentualnie* = or else, if need be. Eventually is *w końcu*.', ex: [['Przepraszam za {ewentualne} błędy.', 'I’m sorry for any mistakes there may be.']] }],
    ['fatalny', 'fat|-alny', 'awful', 'INTL:alny', null, { like: 'looks like *fatal*', trap: 'deadly', n: 'A fatal accident is *wypadek śmiertelny*.', ex: [['Pogoda była {fatalna}, cały czas padało.', 'The weather was awful, it rained all the time.']] }],
    ['popularny', 'popul|-arny', 'popular, common', 'INTL:alny', null, { ex: [['Anna to bardzo {popularne} imię.', 'Anna is a very common name.']] }],
    ['regularny', 'regul|-arny', 'regular', 'INTL:alny', 'reguła', { fm: 'rule', ex: [['Ten czasownik jest {regularny}.', 'This verb is regular.']] }],
    ['ordynarny', 'ordyn|-arny', 'vulgar, crude', 'INTL:alny', null, { like: 'looks like *ordinary*', trap: 'ordinary', lit: 'ordinary', via: ['common', 'coarse'], n: 'Ordinary is *zwykły*. English *common* has been down the same road.', ex: [['Nie opowiadaj takich {ordynarnych} dowcipów.', 'Don’t tell such crude jokes.']] }],
    ['legendarny', 'legend|-arny', 'legendary', 'INTL:alny', 'legenda', { fm: 'legend', ex: [['To {legendarna} piosenka mojej młodości.', 'It’s a legendary song of my youth.']] }],
    ['aktywny', 'akt|-ywny', 'active', 'INTL:alny', null, { ex: [['Dziadek jest wciąż bardzo {aktywny}.', 'Grandpa is still very active.']] }],
    ['agresywny', 'agres|-ywny', 'aggressive', 'INTL:alny', 'agresja', { fm: 'aggression', ex: [['Uważaj, ten pies bywa {agresywny}.', 'Careful, that dog can be aggressive.']] }],
    ['negatywny', 'negat|-ywny', 'negative', 'INTL:alny', null, { ex: [['Wynik testu jest {negatywny}.', 'The test result is negative.']] }],
    ['intensywny', 'intens|-ywny', 'intensive, intense', 'INTL:alny', null, { ex: [['Zapisałem się na {intensywny} kurs polskiego.', 'I (m.) have signed up for an intensive Polish course.']] }],
  ],
});

/* ══ Of the -cja ══ */

PL.nest({
  id: 'of-tion', root: '-yjny · -ijny', gloss: 'an adjective from a -cja', kind: 'pattern', pos: 'adj',
  roots: { telewiz: 'television', polic: 'police', tradyc: 'tradition', rewoluc: 'revolution', okaz: 'bargain', informac: 'information', promoc: 'special offer', wakac: 'holidays', relig: 'religion', ser: 'series', awar: 'breakdown', egzamin: 'exam', operac: 'operation', dyskus: 'discussion', konstytuc: 'constitution' },
  m: [
    ['telewizyjny', 'telewiz|-yjny', 'television-', 'INTL:yjny', 'telewizja', { fm: 'television, TV', ex: [['Jaki jest twój ulubiony serial {telewizyjny}?', 'What’s your favourite TV series?']] }],
    ['policyjny', 'polic|-yjny', 'police-', 'INTL:yjny', 'policja', { fm: 'police', ex: [['Pies {policyjny} znalazł narkotyki.', 'A police dog found the drugs.']] }],
    ['tradycyjny', 'tradyc|-yjny', 'traditional', 'INTL:yjny', 'tradycja', { fm: 'tradition', ex: [['Żurek to {tradycyjna} polska zupa.', 'Żurek is a traditional Polish soup.']] }],
    ['rewolucyjny', 'rewoluc|-yjny', 'revolutionary', 'INTL:yjny', 'rewolucja', { fm: 'revolution' }],
    ['okazyjny', 'okaz|-yjny', 'bargain-', 'INTL:yjny', 'okazja', { ex: [['Kupiłam ten rower po {okazyjnej} cenie.', 'I (f.) bought this bike at a bargain price.']] }],
    ['informacyjny', 'informac|-yjny', 'information-', 'INTL:yjny', 'informacja', { fm: 'information, piece of information', ex: [['Punkt {informacyjny} jest przy wejściu.', 'The information desk is by the entrance.']] }],
    ['promocyjny', 'promoc|-yjny', 'promotional, special-offer', 'INTL:yjny', 'promocja', { ex: [['Cena {promocyjna} obowiązuje do piątku.', 'The special-offer price is valid until Friday.']] }],
    ['wakacyjny', 'wakac|-yjny', 'holiday-', 'INTL:yjny', 'wakacje', { ex: [['Masz już jakieś {wakacyjne} plany?', 'Do you have any holiday plans yet?']] }],
    ['religijny', 'relig|-ijny', 'religious', 'INTL:yjny', 'religia', { fm: 'religion', ex: [['Moja rodzina nie jest zbyt {religijna}.', 'My family isn’t very religious.']] }],
    ['seryjny', 'ser|-yjny', 'serial', 'INTL:yjny', 'seria', { fm: 'series', trap: 'cheesy', ex: [['To film o {seryjnym} mordercy.', 'It’s a film about a serial killer.']] }],
    ['awaryjny', 'awar|-yjny', 'emergency-', 'INTL:yjny', 'awaria', { fm: 'breakdown', n: '*światła awaryjne* are the hazard lights of a car.', ex: [['Wyjście {awaryjne} jest z tyłu autobusu.', 'The emergency exit is at the back of the bus.']] }],
    ['egzaminacyjny', 'egzamin|-acyjny', 'exam-', 'INTL:yjny', 'egzamin', { fm: 'exam, examination', ex: [['Komisja {egzaminacyjna} już czeka.', 'The examining board is already waiting.']] }],
    ['operacyjny', 'operac|-yjny', 'operating-', 'INTL:yjny', 'operacja', { ex: [['Pacjent leży już na stole {operacyjnym}.', 'The patient is already on the operating table.']] }],
    ['dyskusyjny', 'dyskus|-yjny', 'debatable', 'INTL:yjny', 'dyskusja', { ex: [['To dość {dyskusyjna} teza.', 'That’s a rather debatable claim.']] }],
    ['konstytucyjny', 'konstytuc|-yjny', 'constitutional', 'INTL:yjny', 'konstytucja', { fm: 'constitution', n: 'The Polish constitution of 3 May 1791 is often called the first modern one in Europe, and the third of May is a holiday.' }],
  ],
});

/* ══ Spelled as it sounds ══ */

PL.pattern('sound', {
  t: 'Foreign sounds in Polish letters', kind: 'list', en: true,
  rows: [
    ['*j* in *jazz*', '**dż**: *dżentelmen* (gentleman)'],
    ['*ch* in *chat*', '**cz**: *czempion* (champion)'],
    ['*sh* in *show*', '**sz**: *szeryf* (sheriff)'],
    ['*-age* from French', '**-aż**: *tatuaż* (tattoo)'],
    ['*v*', '**w**: *wideo* (video)'],
    ['*y* in *yoga*', '**j**: *joga* (yoga)'],
    ['*c* or *ck* as in *clock*', '**k**: *klub* (club)'],
    ['*qu*', '**kw**: *kwartet* (quartet)'],
    ['*x*', '**ks**: *faks* (fax); but *ex-* before a vowel is *egz-*: *egzotyka* (the exotic)'],
    ['*ph* and *th*', '**f** and **t**: *telefon, temat* (theme)'],
    ['*-ty*', '**-tet**: *uniwersytet* (university), or native **-ność**: *popularność*'],
  ],
});

PL.items('INTL:sound', [
  { type: 'read', q: 'What is on the bread?', s: 'chleb z dżemem', a: 'jam', o: [['cheese', 'chleb z serem'], ['honey', 'chleb z miodem'], ['ham', 'chleb z szynką']], t: 'bread with jam' },
  { type: 'read', q: 'What are they watching?', s: 'Oglądają mecz.', a: 'a match', o: [['a film', 'Oglądają film.'], ['a map', 'Oglądają mapę.'], ['a meteor', 'Oglądają meteor.']], t: 'They’re watching a match.' },
  { type: 'read', q: 'Where does the story take place?', s: 'Akcja toczy się w dżungli.', a: 'in the jungle', o: [['on a junk', 'Akcja toczy się na dżonce.'], ['in a tent', 'Akcja toczy się w namiocie.'], ['in the mountains', 'Akcja toczy się w górach.']], t: 'The action takes place in the jungle.' },
  { type: 'read', q: 'What does he always wear?', s: 'On zawsze chodzi w dżinsach.', a: 'jeans', o: [['a jacket', 'On zawsze chodzi w marynarce.'], ['gym shoes', 'On zawsze chodzi w tenisówkach.'], ['a hat', 'On zawsze chodzi w kapeluszu.']], t: 'He always wears jeans.' },
  { type: 'read', q: 'What do they need to buy?', s: 'Skończył się szampon.', a: 'shampoo', o: [['champagne', 'Skończył się szampan.'], ['soap', 'Skończyło się mydło.'], ['chicory', 'Skończyła się cykoria.']], t: 'We’ve run out of shampoo.', n: 'One letter apart: *szampan* is champagne.' },
  { type: 'read', q: 'What did they open at midnight?', s: 'O północy otworzyliśmy szampana.', a: 'champagne', o: [['shampoo', 'O północy otworzyliśmy szampon.'], ['the window', 'O północy otworzyliśmy okno.'], ['the presents', 'O północy otworzyliśmy prezenty.']], t: 'At midnight we opened the champagne.' },
  { type: 'read', q: 'How does the customer want to pay?', s: 'Czy mogę zapłacić czekiem?', a: 'by cheque', o: [['by card', 'Czy mogę zapłacić kartą?'], ['in cash', 'Czy mogę zapłacić gotówką?'], ['in Czech money', 'Czy mogę zapłacić w koronach czeskich?']], t: 'Can I pay by cheque?' },
  { type: 'read', q: 'Who had an accident?', s: 'Lider wyścigu miał wypadek.', a: 'the leader', o: [['the last one', 'Ostatni zawodnik miał wypadek.'], ['the referee', 'Sędzia miał wypadek.'], ['the lady', 'Pani miała wypadek.']], t: 'The leader of the race had an accident.' },
  { type: 'read', q: 'Where is the car?', s: 'Samochód stoi w garażu.', a: 'in the garage', o: [['in the street', 'Samochód stoi na ulicy.'], ['in the yard', 'Samochód stoi na podwórku.'], ['in the garden', 'Samochód stoi w ogrodzie.']], t: 'The car is in the garage.' },
  { type: 'read', q: 'What has been lost?', s: 'Zgubili mi bagaż!', a: 'luggage', o: [['a ticket', 'Zgubili mi bilet!'], ['a suitcase', 'Zgubili mi walizkę!'], ['a passport', 'Zgubili mi paszport!']], t: 'They’ve lost my luggage!' },
  { type: 'read', q: 'What is taking her so long?', s: 'Ona jeszcze robi makijaż.', a: 'putting on make-up', o: [['having a massage', 'Ona jeszcze jest na masażu.'], ['cooking pasta', 'Ona jeszcze gotuje makaron.'], ['doing her hair', 'Ona jeszcze się czesze.']], t: 'She’s still putting on her make-up.', n: 'French *maquillage*.' },
  { type: 'read', q: 'Where did Grandpa fall asleep?', s: 'Dziadek zasnął w fotelu.', a: 'in the armchair', o: [['in the hotel', 'Dziadek zasnął w hotelu.'], ['in the photo booth', 'Dziadek zasnął w automacie do zdjęć.'], ['on the sofa', 'Dziadek zasnął na kanapie.']], t: 'Grandpa fell asleep in the armchair.', n: 'French *fauteuil*.' },
  { type: 'read', q: 'Who is angry?', s: 'Szef jest zły.', a: 'the boss', o: [['the cook', 'Kucharz jest zły.'], ['the chief of police', 'Komendant jest zły.'], ['the sheriff', 'Szeryf jest zły.']], t: 'The boss is angry.', n: 'French *chef*, “head”. English kept it for the kitchen; there it is *szef kuchni*.' },
  { type: 'read', q: 'What sport is it?', s: 'Trenuję boks.', a: 'boxing', o: [['basketball', 'Trenuję koszykówkę.'], ['running', 'Trenuję bieganie.'], ['bowling', 'Trenuję kręgle.']], t: 'I train in boxing.' },
  { type: 'read', q: 'What does a *haker* do?', s: 'Hakerzy ukradli nam dane.', a: 'breaks into computers', o: [['hooks fish', 'Wędkarze ukradli nam dane.'], ['plays hockey', 'Hokeiści ukradli nam dane.'], ['chops wood', 'Drwale ukradli nam dane.']], t: 'Hackers have stolen our data.' },
  { type: 'read', q: 'What is being asked for?', s: 'Poproszę dwa kwadratowe talerze.', a: 'square plates', o: [['quality plates', 'Poproszę dwa dobre talerze.'], ['round plates', 'Poproszę dwa okrągłe talerze.'], ['four plates', 'Poproszę cztery talerze.']], t: 'Two square plates, please.', n: 'Latin *quadratus*: *qu* turns into *kw*.' },
  { type: 'read', q: 'What was the evening like?', s: 'Śpiewał nam chór z Rygi.', a: 'a choir sang', o: [['a horse sang', 'Śpiewał nam koń z Rygi.'], ['a tenor sang', 'Śpiewał nam tenor z Rygi.'], ['a choirmaster sang', 'Śpiewał nam dyrygent z Rygi.']], t: 'A choir from Riga sang for us.' },
  { type: 'read', q: 'Who is operating?', s: 'Operuje go znany chirurg.', a: 'a surgeon', o: [['an eye doctor', 'Operuje go znany okulista.'], ['a dentist', 'Operuje go znany dentysta.'], ['a church man', 'Operuje go znany ksiądz.']], t: 'A well-known surgeon is operating on him.', n: 'Greek *cheir-ourgos*, “hand-worker”. English *surgeon* is the same word, worn down.' },
  { type: 'say', q: 'You know *match*, *jam*, *jungle*. How do Poles write *manager*?', a: 'menedżer', alt: ['menadżer', 'manager', 'menażer'], o: ['maneżer', 'menager', 'manadżar'], n: '*menadżer* and the English spelling are in use too.' },
  { type: 'say', q: 'It sounds like English *leader*. How do Poles mostly write it?', a: 'lider', alt: ['leader'], o: ['lejder', 'lidder', 'lyder'], n: 'The English spelling is allowed too.' },
  { type: 'say', q: 'It is said like English *shock* and means the same. How is it written?', a: 'szok', o: ['czok', 'schok', 'żok'] },
  { type: 'say', q: 'How do Poles usually write *jazz*?', a: 'jazz', alt: ['dżez'], o: ['jas', 'czes', 'żez'], n: 'Like many newer words it keeps the spelling it came with. It is said *dżez*, and may be written so too.', free: true },
]);
