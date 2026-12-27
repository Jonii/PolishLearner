// What the reader makes of a whole sentence: which word a form belongs to, and which case it stands in.
// Every rule of analyze.js that came from a sentence it once read wrongly has a sentence of its own here.
const test = require('node:test'), assert = require('node:assert');
const { PL } = require('../tools/load').content();

const read = text => PL.analyze(text).tokens.filter(x => x.readings);
// 'mecz ACC' or 'gadać pres.3sg': the word, then its case or the key of its form
const said = x => { const r = x.readings[0], cell = r.slot || r.key || '', c = /[A-Z]{3}$/.exec(cell); return `${r.word} ${c ? c[0] : cell || r.kind}`; };
const same = list => list.forEach(([text, ...wants]) => {
  const words = read(text);
  wants.forEach(want => {
    const [form, meant] = want.split('=');
    const x = words.find(y => y.t === form);
    assert.ok(x, `${form} is not in: ${text}`);
    assert.equal(said(x), meant, `${form} in: ${text}`);
  });
});

test('co and nic are the object where somebody else has done it', () => same([
  ['Co powiedziała?', 'Co=co ACC'],
  ['Nie wiem, co zrobił.', 'co=co ACC'],
  ['Co się stało?', 'Co=co NOM'],
  ['Co to był za hałas?', 'Co=co NOM'],
]));

test('pewna kobieta is a certain woman, jestem pewna: I am sure', () => same([
  ['Pewna kobieta pytała o ciebie.', 'Pewna=pewien NOM'],
  ['Pewnego dnia zniknął.', 'Pewnego=pewien GEN'],
  ['To pomnik pewnego wielkiego męża stanu.', 'pewnego=pewien GEN'],
  ['Jestem pewna, że przyjdzie.', 'pewna=pewny NOM'],
  ['Nie jestem pewien jego uczciwości.', 'pewien=pewny NOM'],
  ['To kobieta pewna siebie.', 'pewna=pewny NOM'],
  ['Czeka ich pewna śmierć.', 'pewna=pewny NOM'],
]));

test('a short adjective belongs to the full one: gotów, gotowy', () => {
  same([
    ['Jestem gotów do drogi.', 'gotów=gotowy NOM'], ['Ciekaw jestem, co powie.', 'Ciekaw=ciekawy NOM'], ['Bądź zdrów!', 'zdrów=zdrowy NOM'],
    ['Nie był świadom ryzyka.', 'świadom=świadomy NOM'], ['Jestem ci winien sto złotych.', 'winien=winny NOM'], ['Ona nie jest niczego winna.', 'winna=winny NOM'],
  ]);
  assert.equal(read('Jestem ciekaw.')[1].readings[0].m, 'curious');
  assert.deepEqual(PL.proof(PL.analyze('Moja siostra jest gotów.')).map(f => [f.x.t, ...f.now]), [['gotów', 'gotowa']]);
  assert.deepEqual([...PL.proof(PL.analyze('Mój brat jest gotów.'))], []);
});

test('who does something agrees with the verb in number and gender', () => same([
  ['Listonosz pokazał pani paczkę.', 'pani=pani DAT', 'paczkę=paczka ACC'],
  ['Czy pokazała pani bilet?', 'pani=pani NOM', 'bilet=bilet ACC'],
  ['Większość gości zostało do rana.', 'Większość=większość NOM', 'gości=gość GEN'],
  ['Ten kiosk to była kopalnia plotek.', 'Ten=ten NOM', 'kiosk=kiosk NOM'],
  ['Autobus odjechał i siostra została na przystanku.', 'Autobus=autobus NOM', 'siostra=siostra NOM'],
]));

test('somebody is given, told or bought something', () => same([
  ['Jutro oddam ci pieniądze.', 'ci=ty DAT', 'pieniądze=pieniądze ACC'],
  ['Nie chciał powiedzieć Marii prawdy.', 'Marii=Maria DAT', 'prawdy=prawda GEN'],
  ['Nie chcemy tego mówić innym.', 'innym=inny DAT'],
  // but not the thing itself, and nobody who is only mentioned
  ['Kupiła mi filiżankę herbaty.', 'filiżankę=filiżanka ACC', 'herbaty=herbata GEN'],
  ['Nie mogę ci podać odpowiedzi.', 'odpowiedzi=odpowiedź GEN'],
  ['Mówił w języku włoskim.', 'włoskim=włoski LOC'],
  ['Czemu kupiłeś kwiaty?', 'Czemu=czemu little'],
]));

test('a preposition and its noun belong to the verb they stand with', () => same([
  ['Odwrócił się na pięcie i wyszedł.', 'pięcie=pięta LOC'],
  ['Uśmiechnął się i na mnie spojrzał.', 'mnie=ja ACC'],
  ['Nigdy w to nie uwierzę.', 'to=ten ACC', 'nie=nie little'],
  ['Na ciebie nie czekam.', 'ciebie=ty ACC', 'nie=nie little'],
]));

test('what follows an infinitive is its object, not the subject of the verb before it', () => same([
  ['Mogli zgubić klucz.', 'klucz=klucz ACC'],
  ['Trudno było znaleźć hotel.', 'hotel=hotel ACC'],
  ['Musiała sprzedać swój dom.', 'swój=swój ACC', 'dom=dom ACC'],
  // but where the infinitive has its object, or takes none, the subject may come last
  ['Tę zupę może ugotować nawet dziecko.', 'dziecko=dziecko NOM'],
  ['Na ten koncert mogą wejść dwie osoby.', 'dwie=dwa NOM', 'osoby=osoba NOM'],
]));

test('nie ma has no subject and no object, only a genitive', () => same([
  ['Ten hotel nie ma basenu.', 'Ten=ten NOM', 'hotel=hotel NOM', 'basenu=basen GEN'],
  ['Mleka nie ma.', 'Mleka=mleko GEN'],
]));

test('a verb is known by its neighbours: another one like it, będzie, the się it needs', () => same([
  ['Dziadek siedzi i gada.', 'gada=gadać pres.3sg'],
  ['Mój pies będzie żył długo.', 'żył=żyć past.3sg.m'],
  ['Stara kobieta czekała na przystanku.', 'Stara=stary NOM'],
  ['Mamy zimne mleko.', 'Mamy=mieć pres.1pl', 'zimne=zimny ACC', 'mleko=mleko ACC'],
  ['Na stole stała zupa.', 'stała=stać past.3sg.f', 'zupa=zupa NOM'],
  ['Przed szkołą stała śmiejąca się dziewczyna.', 'stała=stać past.3sg.f', 'śmiejąca=śmiać NOM', 'dziewczyna=dziewczyna NOM'],
]));

test('a past form that could be an adjective is the verb when nothing else is', () => same([
  ['Siostra przyszła późno.', 'Siostra=siostra NOM', 'przyszła=przyjść past.3sg.f'],
  ['Moja przyszła żona mieszka w Gdańsku.', 'przyszła=przyszły NOM'],
  ['Goście przyszli za wcześnie.', 'przyszli=przyjść past.3pl.v'],
  ['Kobieta stała przy oknie i czytała list.', 'stała=stać past.3sg.f', 'czytała=czytać past.3sg.f'],
  ['Moja przyszła żona stała przy oknie i czekała.', 'przyszła=przyszły NOM', 'stała=stać past.3sg.f'],
  ['Rozmowa trwała godzinę.', 'trwała=trwać past.3sg.f', 'godzinę=godzina ACC'],
  ['Ich miłość była stała i trwała.', 'była=być past.3sg.f', 'stała=stały NOM', 'trwała=trwały NOM'],
  ['Mój były mąż i jego żona przyszli razem.', 'były=były NOM', 'przyszli=przyjść past.3pl.v'],
  ['Żaba to dorosła postać kijanki.', 'dorosła=dorosły NOM', 'postać=postać NOM'],
  ['Czy to była pomyłka?', 'była=być past.3sg.f'],
]));

test('whose it is stands after the object, with its adjective', () => same([
  ['Czytam książkę znanego pisarza.', 'książkę=książka ACC', 'znanego=znany GEN', 'pisarza=pisarz GEN'],
  ['Masz numer mojego starszego brata?', 'numer=numer ACC', 'mojego=mój GEN', 'starszego=starszy GEN', 'brata=brat GEN'],
  ['Spotkałam w sobotę twojego brata.', 'twojego=twój ACC', 'brata=brat ACC'],
  ['Kupiłam synowi małego psa.', 'małego=mały ACC', 'psa=pies ACC'],
]));

test('little words are little words, not rare nouns', () => same([
  ['Nie chcę tam iść.', 'tam=tam little', 'iść=iść inf'],
  ['Pociąg zaraz przyjedzie.', 'zaraz=zaraz little'],
  ['Nie ma już chleba ani mleka.', 'ani=ani little', 'mleka=mleko GEN'],
  ['Byłam wczoraj u Ani.', 'Ani=Ania GEN'],
  ['Do wsi są jeszcze trzy mile.', 'mile=mila NOM'],
]));

test('an adjective belongs to the noun it agrees with, and one that asks for a case gets it', () => same([
  ['Usiedli w cieniu wysokiego drzewa.', 'cieniu=cień LOC', 'wysokiego=wysoki GEN', 'drzewa=drzewo GEN'],
  ['Napisała do niego krótki list.', 'krótki=krótki ACC', 'list=list ACC'],
  ['Ma kieszenie pełne kamieni.', 'kieszenie=kieszeń ACC', 'kamieni=kamień GEN'],
  ['Ten film jest godny uwagi.', 'uwagi=uwaga GEN'],
  ['Na półce stały pełne szklanki.', 'stały=stać past.3pl.p', 'szklanki=szklanka NOM'],
  ['Są pewne sprawy, o których nie mówimy.', 'sprawy=sprawa NOM'],
]));

test('an adjective behind its noun stands in the case that the preposition gave it', () => same([
  ['Tom uczy francuskiego w szkole średniej.', 'średniej=średni LOC'],
  ['Mieszka w Ameryce Południowej.', 'Południowej=południowy LOC'],
  ['Zginęli w wypadku samochodowym.', 'samochodowym=samochodowy LOC'],
  ['Prace są w językach obcych.', 'obcych=obcy LOC'],
  ['Pracuję w szkole mojej siostry.', 'mojej=mój GEN', 'siostry=siostra GEN'],
  // of others, of the adults
  ['Uczymy się na błędach innych.', 'innych=inny GEN'],
  ['Wynik był znacznie powyżej średniej.', 'średniej=średnia GEN'],
]));

test('a participle keeps the object of its verb', () => same([
  ['Zobaczyłam kota goniącego mysz.', 'kota=kot ACC', 'mysz=mysz ACC'],
  ['Zdam zbliżający się egzamin.', 'zbliżający=zbliżać ACC', 'egzamin=egzamin ACC'],
  ['Szukam osoby znającej język czeski.', 'znającej=znać GEN', 'język=język ACC'],
]));

test('after jako stands the case of what it is about', () => same([
  ['Pracowała tam jako kelnerka.', 'kelnerka=kelnerka NOM'],
  ['Traktuję go jako przyjaciela.', 'przyjaciela=przyjaciel ACC'],
]));

test('how much it costs, how many there are', () => same([
  ['Ile kosztuje ten rower?', 'ten=ten NOM', 'rower=rower NOM'],
  ['To kosztuje majątek.', 'majątek=majątek ACC'],
  ['Dużo tu turystów.', 'turystów=turysta GEN'],
  ['Mało mamy czasu.', 'czasu=czas GEN'],
]));

test('things of the same shape: a preposition or a noun, an animal or its adjective', () => same([
  ['Dziecko narysowało koło za pomocą szklanki.', 'koło=koło ACC'],
  ['Mieszkam koło parku.', 'koło=koło prep'],
  ['Wczoraj znaleźliśmy żółwia.', 'żółwia=żółw ACC'],
]));

test('of two words with the same form the commoner one, unless its neighbours say otherwise', () => same([
  ['Mama jest poza domem.', 'poza=poza prep'],
  ['Prędkość światła jest ogromna.', 'światła=światło GEN'],
  ['Ubezpieczył się na życie.', 'życie=życie ACC'],
  ['Jedna z jego nóg bolała.', 'Jedna=jeden NOM'],
  ['Są cztery pory roku.', 'pory=pora NOM'],
  ['Tom śpi.', 'Tom=Tom NOM'],
  ['Nie mogę go wydobyć.', 'wydobyć=wydobyć inf'],
  ['Został znanym skrzypkiem.', 'znanym=znany INS'],
  ['Autobus był zatłoczony.', 'zatłoczony=zatłoczony NOM'],
  ['Jestem uczulony na kurz.', 'uczulony=uczulony NOM'],
]));

test('everyday sentences in which a word could be two', () => same([
  ['Rano budzą mnie dzwony.', 'dzwony=dzwon NOM'],
  ['To film o miłości i nienawiści.', 'nienawiści=nienawiść LOC'],
  ['Je zupę.', 'Je=jeść pres.3sg'], ['Widzę je codziennie.', 'je=one ACC'],
  ['Jadę metrem, bo metro jest szybkie.', 'metrem=metro INS'],
  ['Potrzebna jest znajomość prawa.', 'prawa=prawo GEN'], ['To jest strona prawa.', 'prawa=prawy NOM'],
  ['To gra dla czterech graczy.', 'gra=gra NOM'], ['To gra ważną rolę.', 'gra=grać pres.3sg'],
  ['Studenci dostaną zniżkę.', 'dostaną=dostać pres.3pl'],
  ['Na stole stały ciastka.', 'stały=stać past.3pl.p', 'ciastka=ciastko NOM'],
  ['Cały ubiegły tydzień padało.', 'Cały=cały ACC', 'tydzień=tydzień ACC'],
  ['Nieupoważnionym wstęp wzbroniony.', 'Nieupoważnionym=nieupoważniony DAT'],
  ['Został oskarżony o kradzież.', 'kradzież=kradzież ACC'],
  ['Produkcja stali rośnie.', 'stali=stal GEN'],
  ['W sobotę robimy grilla.', 'grilla=grill ACC'],
]));

test('się belongs to the participle or the noun of action it stands after, and that changes what they mean', () => {
  const whose = s => PL.analyze(s).tokens.filter(x => x.sie).map(x => `${x.t}: ${x.readings[0].m}`).join(' | ');
  const cases = {
    'Lubię patrzeć na bawiące się dzieci.': 'bawiące: to play',
    'Każdy kończący się dzień przybliża nas do lata.': 'kończący: to end',
    'Osoby uczące się polskiego często mylą te słowa.': 'uczące: to learn',
    'Znam wszystkie rzeki znajdujące się w Polsce.': 'znajdujące: to be located',
    'Uczenie się języków sprawia mi radość.': 'Uczenie: to learn',
    'Pranie się suszy.': 'suszy: to dry',
    'Zebranie się przedłużyło.': 'przedłużyło: to be extended',
    'Uczenie się może być przyjemne.': 'Uczenie: to learn',
  };
  const got = Object.keys(cases).map(s => `${s} ${whose(s).split(' | ')[0].replace(/[,;(].*/, '').trim()}`);
  assert.equal(got.join('\n'), Object.entries(cases).map(([s, w]) => `${s} ${w.replace(/[,;(].*/, '').trim()}`).join('\n'));
  assert.equal(PL.analyze('Mijanie się z prawdą weszło mu w krew.').tokens.find(x => x.t === 'weszło').sie, undefined);
});

// The verb of the first się and what it means there, and what się does (a rule, or nothing if it simply belongs to the verb)
const withSie = s => {
  const words = read(s), x = words.find(y => PL.norm(y.t) === 'się'), r = x.readings[0], V = words.find(y => PL.norm(y.t) === PL.norm(r.beside || ''));
  return `${V ? `${V.t}: ${V.readings[0].m.replace(/ ?[,;(].*/, '')}` : 'nobody'}${r.does && r.does !== 'SIE:always' ? ` ${r.does}` : ''}`;
};
const meant = cases => assert.equal(Object.keys(cases).map(s => `${s} ${withSie(s)}`).join('\n'), Object.entries(cases).map(([s, w]) => `${s} ${w}`).join('\n'));

test('with się many a verb is another verb', () => meant({
  'Wydaje mi się, że pada.': 'Wydaje: to seem',
  'Mary zdaje się spać.': 'zdaje: to seem',
  'On się myli.': 'myli: to be wrong',
  'Zachowuj się!': 'Zachowuj: to behave',
  'Zapisałem się na kurs.': 'Zapisałem: to sign up',
  'Nie mogę się skupić.': 'skupić: to concentrate',
}));

test('some verbs change with się only in certain company', () => meant({
  'Znam się na samochodach.': 'Znam: to know all about', 'Znamy się od lat.': 'Znamy: to know SIE:each',
  'To się da zrobić.': 'da: to be possible', 'Nie daj się oszukać.': 'daj: to let oneself be',
  'Robi się gorąco.': 'Robi: to get', 'Zrobił się korek.': 'Zrobił: to form', 'Jak się robi ten sos?': 'robi: to do SIE:one', 'Zadanie samo się nie zrobi.': 'zrobi: to do SIE:itself',
  'Widzę się w lustrze.': 'Widzę: to see SIE:self', 'Widzimy się jutro.': 'Widzimy: to see each other SIE:each',
  'Kocha się w sąsiadce.': 'Kocha: to be in love', 'Nie waż się ruszyć!': 'waż: to dare', 'Nie chce mi się wstawać.': 'chce: to feel like it',
}));

test('się goes to the verb that needs it, not to the nearest', () => meant({
  'Udało mi się dostać bilety.': 'Udało: to succeed', 'Zaczyna się ściemniać.': 'ściemniać: to get dark SIE:itself', 'Co się może stać?': 'stać: to happen',
  'Musisz się przygotować.': 'przygotować: to get ready SIE:self', 'Przestań się tak głośno śmiać.': 'śmiać: to laugh', 'Będziesz się pocić.': 'pocić: to sweat',
}));

test('one się can serve two verbs', () => {
  const second = (s, w) => read(s).find(x => x.t === w).readings[0].m;
  assert.match(second('Udało nam się spotkać.', 'spotkać'), /^to meet up/);
  assert.match(second('Boję się odezwać.', 'odezwać'), /^to speak up/);
  assert.match(second('Czy da się nauczyć polskiego?', 'nauczyć'), /^to learn/);
  assert.match(second('Udało mi się nauczyć psa siadać.', 'nauczyć'), /^to teach/);
  assert.match(second('Udało mi się dostać bilety.', 'dostać'), /^to get, receive/);
});

test('where nobody is named, się is “one”, and the verb keeps the meaning it has without it', () => meant({
  'Jak się obsługuje ten komputer?': 'obsługuje: to serve SIE:one', 'W tym samolocie podaje się posiłki.': 'podaje: to pass SIE:one',
  'Nie rzuca się pereł przed wieprze.': 'rzuca: to throw SIE:one', 'Tutaj wydaje się dużo pieniędzy.': 'wydaje: to spend SIE:one',
  'Jak się pisze to nazwisko?': 'pisze: to write SIE:one', 'Nie powinno się tak mówić.': 'mówić: to speak SIE:one', 'Nie mówi się z pełną buzią.': 'mówi: to speak SIE:one',
  'Tom i Mary się nie znoszą.': 'znoszą: to bear SIE:each', 'Okłamują się nawzajem.': 'Okłamują: to lie to somebody SIE:each',
}));

test('a novel is a novel, and powiodło się is a success', () => same([
  ['Czytam nową powieść.', 'powieść=powieść ACC'],
  ['Plan się nie powiódł.', 'powiódł=powieść się past.3sg.m'],
]));

test('za is “too” before a size, and what is too much stands in the genitive', () => {
  same([
    ['Za późno ci to mówię.', 'ci=ty DAT'], ['Byłem bardziej zajęty niż ci dwaj chłopcy.', 'ci=ten NOM'],
    ['Nie znoszę gorąca.', 'gorąca=gorąco GEN'],
    ['Dziś jest za gorąco na spacer.', 'gorąco=gorąco little'],
    ['Pijesz za dużo kawy.', 'kawy=kawa GEN'],
    ['W tej zupie jest za mało soli.', 'soli=sól GEN'],
    ['Nie bierz za wiele słodkich ciastek.', 'słodkich=słodki GEN', 'ciastek=ciastko GEN'],
    ['To za duża porcja dla dziecka.', 'duża=duży NOM', 'porcja=porcja NOM'],
    ['Dostał nagrodę za jego odwagę.', 'odwagę=odwaga ACC'],
  ]);
  const za = s => read(s).find(x => PL.norm(x.t) === 'za').readings[0].m;
  assert.ok(['Pijesz za dużo kawy.', 'To za duża porcja dla dziecka.', 'Ten płaszcz jest za długi.'].every(s => /^too/.test(za(s))));
  assert.ok(['Zapłacił za jego obiad.', 'Dziękuję za nową kurtkę.', 'Stoję za dużym drzewem.'].every(s => !/^too/.test(za(s))));
});

test('co za: what a …, and its noun stands as if there were no za', () => same([
  ['Co za wspaniały dzień!', 'wspaniały=wspaniały NOM', 'dzień=dzień NOM'],
  ['Co za ludzie!', 'ludzie=człowiek NOM'],
  ['Co to za kwiaty?', 'kwiaty=kwiat NOM'],
  ['Co za rok będziemy robić?', 'rok=rok ACC'],
  ['Co stoi za drzwiami?', 'drzwiami=drzwi INS'],
]));

test('o with a figure: at five, or by five minutes', () => {
  const o = s => read(s).find(x => PL.norm(x.t) === 'o').readings[0].m;
  ['Wstałem o 5.', 'Autobus odjeżdża o 17.30 z rynku.', 'Spotkajmy się o 7 wieczorem.', 'O 8 rano jeszcze śpię.'].forEach(s => assert.equal(o(s), 'at', s));
  ['Pociąg spóźnił się o 5 minut.', 'Wygraliśmy o 2 punkty.', 'Ceny wzrosły o 5%.', 'Jestem starszy o 3 lata.'].forEach(s => assert.equal(o(s), 'by', s));
});

test('from five on, what a figure counts stands in the genitive, and the reader says so', () => {
  same([
    ['Ten statek waży 500 ton.', 'ton=tona GEN'], ['Czekamy jeszcze na 5 osób.', 'osób=osoba GEN'], ['W tym kraju mieszka 10 mln ludzi.', 'ludzi=człowiek GEN'],
    ['Pokłócili się o 20 złotych.', 'złotych=złoty GEN'], ['Mam 15 nowych słówek.', 'nowych=nowy GEN', 'słówek=słówko GEN'],
    // not after 2, 3, 4 and what ends in them, nor where a preposition asks the noun itself
    ['Kupiłam 3 bułki i 22 jajka.', 'bułki=bułka ACC', 'jajka=jajko ACC'], ['Byłem w 10 krajach.', 'krajach=kraj LOC'], ['Mieszkam na 5 piętrze.', 'piętrze=piętro LOC'],
    // the money ends the phrase: what costs less is the bread
    ['Chleb jest tu o dwa złote tańszy.', 'tańszy=tańszy NOM'], ['Mam dwa złote zegarki.', 'zegarki=zegarek ACC'],
  ]);
  const ton = read('Ten statek waży 500 ton.').find(x => x.t === 'ton');
  assert.deepEqual([ton.asked, ton.after], ['many', '500']);
  const small = (s, w) => read(s).find(x => PL.norm(x.t) === w).readings[0].m;
  Object.entries({
    'Ceny spadły o 10 procent.': ['o', /^by$/], 'Wyszła o 10 minut za wcześnie.': ['o', /^by$/], 'Wrócę o 10.': ['o', /at/], 'Poprosił o 10 minut przerwy.': ['o', /^for$/],
    'Dostaliśmy po 5 cukierków.': ['po', /each$/], 'Bilety są po 30 złotych.': ['po', /each$/], 'Poszła do sklepu po 5 bułek.': ['po', /fetch/],
    'Czekamy jeszcze na 5 osób.': ['na', /^for$/], 'Za 10 minut wychodzę.': ['za', /^in$/], 'Pokój ma 3 na 4 metry.': ['na', /^by$/], 'Zdało 9 na 10 uczniów.': ['na', /^out of$/],
  }).forEach(([s, [w, wants]]) => assert.match(small(s, w), wants, s));
});

test('wyjść is to go out, unless something asks for exits', () => same([
  ['Nie odważyła się wejść do wody.', 'wejść=wejść inf'], ['Nie mam dziś ochoty wyjść z domu.', 'wyjść=wyjść inf'], ['Nie zgodzili się przejść na drugą stronę.', 'przejść=przejść inf'],
  ['Nie ma tu innych wyjść.', 'wyjść=wyjście GEN'], ['Szukamy przejść dla pieszych.', 'przejść=przejście GEN'], ['Budynek ma pięć wyjść.', 'wyjść=wyjście GEN'],
  ['Łatwiej kupić kwiaty, niż je podlewać.', 'je=one ACC'], ['Dziecko je banana.', 'je=jeść pres.3sg'],
]));

test('a rare word gives way to its everyday twin, also in a long dictionary', () => same([
  ['Nie złość się na mnie.', 'złość=złościć imp.2sg'], ['Jego złość szybko minęła.', 'złość=złość NOM'],
  ['Uczę się mówić po włosku.', 'włosku=włoski po'], ['Wszystko wisi na włosku.', 'włosku=włosek LOC'],
  ['Chodźmy tam razem!', 'razem=razem little'], ['Tym razem ja płacę.', 'razem=raz INS'],
  ['Mamy przerąbane.', 'Mamy=mieć pres.1pl'], ['Produkcję stali szacuje się co roku.', 'stali=stal GEN'],
]));

test('ciepło: warmth where it does something or something is done to it, else warm', () => {
  const kind = text => PL.analyze(text).tokens.find(x => x.readings && PL.norm(x.t) === 'ciepło').readings[0].pos === 'noun';
  ['Ciepło przyciąga komary.', 'Żelazo dobrze przewodzi ciepło.', 'Pamiętam ciepło jego dłoni.', 'Co za ciepło!'].forEach(s => assert.ok(kind(s), s));
  ['Wczoraj było ciepło.', 'Ubierz się ciepło.', 'Przywitali nas ciepło.', 'Jest dla mnie za ciepło.', 'Ciepło tu i przytulnie.'].forEach(s => assert.ok(!kind(s), s));
});

test('whose: a possessive between two nouns does not part them', () => {
  const cell = (text, w) => { const r = PL.analyze(text).tokens.find(x => x.readings && PL.norm(x.t) === w).readings[0]; return r.key || r.slot; };
  assert.equal(cell('Pamiętam smak jego dłoni.', 'dłoni'), 'sg.GEN');
  assert.equal(cell('Dał siostrze jej książkę.', 'książkę'), 'sg.ACC');
});

test('an adjective that has an entry of its own comes before the participle of its verb, unless somebody does it', () => same([
  ['Jestem dziś bardzo zajęty.', 'zajęty=zajęty NOM'], ['Był zajęty przez cały dzień.', 'zajęty=zajęty NOM'], ['Ten sklep jest otwarty.', 'otwarty=otwarty NOM'],
  ['Obejrzałem bardzo interesujący film.', 'interesujący=interesujący ACC'], ['Jestem śpiąca.', 'śpiąca=śpiący NOM'],
  ['Drzwi zostały zamknięte.', 'zamknięte=zamknąć NOM'], ['Pies jest kochany przez całą rodzinę.', 'kochany=kochać NOM'],
]));

test('whom something hurts, frightens or knows is no genitive, only because a noun stands before it', () => same([
  ['Brzuch mnie boli.', 'mnie=ja ACC'], ['Twój brat cię pozdrawia.', 'cię=ty ACC'], ['Kto nas zna?', 'nas=my ACC'],
  ['Nikt mnie nie lubi.', 'mnie=ja GEN'], ['Tom mnie słucha.', 'mnie=ja GEN'], ['Ta sprawa mnie nie dotyczy.', 'mnie=ja GEN'],
]));

test('sam is the one who does it, unless it says “the same”', () => same([
  ['Zrobił to sam.', 'sam=sam NOM'], ['Musiałyśmy zrobić wszystko same.', 'same=sam NOM'], ['Mam ten sam problem.', 'sam=sam ACC'], ['Kupiłam takie same buty.', 'same=sam ACC'],
]));

test('the only verb a sentence can have is its verb', () => same([
  ['Członkowie plemienia osiedli nad rzeką.', 'osiedli=osiąść past.3pl.v'], ['To kłamstwo ciąży mi na sumieniu.', 'ciąży=ciążyć pres.3sg'],
  ['Zamknij oczy i podstaw dłoń.', 'podstaw=podstawić imp.2sg'], ['Jaka myśl przyszła ci do głowy?', 'myśl=myśl NOM', 'przyszła=przyjść past.3sg.f'],
  ['Mam sałatkę z octem i solą.', 'solą=sól INS'], ['Tom to fizyk.', 'fizyk=fizyk NOM'],
]));

test('what tkwi, pęka or nadciąga is the one who does it: these verbs have no object', () => same([
  ['W tym właśnie tkwi problem.', 'problem=problem NOM'], ['Nagle pękło lustro.', 'lustro=lustro NOM'], ['W nocy zamarzło jezioro.', 'jezioro=jezioro NOM'],
  ['Od wschodu nadciąga mróz.', 'mróz=mróz NOM'], ['Nad morzem świeci słońce.', 'słońce=słońce NOM'], ['Ze strachu biło mu serce.', 'serce=serce NOM'],
  ['Wieczorem zagra jeszcze jeden zespół.', 'zespół=zespół NOM'], ['Z gałęzi zniknęło gniazdo.', 'gniazdo=gniazdo NOM'],
]));

test('of two verbs each has its own object', () => same([
  ['Zasnął w pociągu i przegapił przystanek.', 'przystanek=przystanek ACC'], ['Wstał i otworzył okno.', 'okno=okno ACC'], ['Zadzwonił telefon.', 'telefon=telefon NOM'],
]));

test('a night on which something happens stands in the genitive', () => same([
  ['Tej nocy nie zmrużyłam oka.', 'nocy=noc GEN'], ['Zeszłej niedzieli lało od rana.', 'niedzieli=niedziela GEN'], ['Zapobiegli tej tragedii.', 'tragedii=tragedia DAT'],
]));

test('w ciągu, w kierunku, z powodu do the work of one preposition, and the genitive follows', () => same([
  ['Skończymy w ciągu trzech dni.', 'trzech=trzy GEN'], ['Pobiegła w kierunku drzwi.', 'drzwi=drzwi GEN'], ['To mój wujek ze strony mamy.', 'mamy=mama GEN'],
  ['Spóźniłem się z powodu jego brata.', 'jego=jego little', 'brata=brat GEN'], ['Mieszka tu w pobliżu jakiś lekarz?', 'lekarz=lekarz NOM'],
]));

test('okazały is grand, okazała się turned out', () => same([
  ['Ta droga okazała się krótsza.', 'okazała=okazać past.3sg.f'], ['Ratusz to okazały budynek.', 'okazały=okazały NOM'], ['To nasz stały klient.', 'stały=stały NOM'], ['Tom to stały klient.', 'stały=stały NOM', 'klient=klient NOM'],
]));

test('what has cracked or set can be said of a thing, though nobody can do it to it', () => {
  ['pęknięty', 'pęknięta', 'zastygnięte', 'zamarznięte', 'spuchnięta'].forEach(w => assert.ok(read(w)[0].readings[0].sure !== false && !read(w)[0].name, w));
  ['urwisy', 'niedowiarki'].forEach(w => assert.equal(said(read(w)[0]).split(' ')[1], 'NOM', w));
});

test('a preposition that has had its word lets the next one go', () => same([
  ['Jesteś w tym bardzo dobry.', 'dobry=dobry NOM'], ['To jest hotel, w którym mój wujek pracuje.', 'mój=mój NOM', 'wujek=wujek NOM'], ['Nikt nie jest w tym lepszy.', 'lepszy=lepszy NOM'],
  ['Mieszkam w tym dużym domu.', 'dużym=duży LOC', 'domu=dom LOC'], ['W którym domu mieszkasz?', 'domu=dom LOC'], ['O tym nikomu nie mów.', 'mów=mówić imp.2sg'],
]));

test('do not: an order, where nothing else is the verb', () => same([
  ['Nie płacz.', 'płacz=płakać imp.2sg'], ['Nie myśl o tym.', 'myśl=myśleć imp.2sg'], ['Płacz nic nie da.', 'Płacz=płacz NOM'], ['Nie śmiech, a płacz.', 'płacz=płacz NOM'], ['To nie ból, to strach.', 'ból=ból NOM'],
]));

test('pani, pana, państwa: your before a noun, you beside a verb', () => {
  const yours = text => read(text).filter(x => /^pa(ni|na|ństwa)$/i.test(x.t)).map(x => `${x.yours ? 'your' : 'you'} ${said(x).split(' ')[1]}`).join(', ');
  [['Co pani mąż robi?', 'your GEN'], ['Pana samochód stoi za rogiem.', 'your GEN'], ['Gdzie są państwa bilety?', 'your GEN'], ['Czy to są pana klucze?', 'your GEN'],
    ['Rozmawiałem z pani mężem.', 'your GEN'], ['Dziękuję za pana pomoc.', 'your GEN'], ['Potrzebuję pani podpisu.', 'your GEN'], ['Dzwoniłem do pani córki.', 'your GEN'],
    ['Co pani poleca?', 'you NOM'], ['Jaki film pani ogląda?', 'you NOM'], ['Ile pani zarabia?', 'you NOM'], ['Czy ma pani samochód?', 'you NOM'],
    ['Kto pani pomógł?', 'you DAT'], ['Coś pani podać?', 'you DAT'], ['Powiem pani prawdę.', 'you DAT'], ['Co pana niepokoi?', 'you ACC'], ['Zapraszam pana do środka.', 'you ACC'],
    ['Od kiedy pana boli gardło?', 'you ACC'], ['Kupiłem dla pani kwiaty.', 'you GEN']].forEach(([text, want]) => assert.equal(yours(text), want, text));
  same([['Rozmawiałem z pana żoną.', 'żoną=żona INS'], ['Czekam na państwa odpowiedź.', 'odpowiedź=odpowiedź ACC'], ['Kiedy pani mąż wraca?', 'mąż=mąż NOM']]);
});

test('trzeba without another verb takes its thing in the genitive', () => same([
  ['Reszty nie trzeba.', 'Reszty=reszta GEN'], ['Trzeba nam pieniędzy.', 'pieniędzy=pieniądze GEN'], ['Trzeba posprzątać pokój.', 'pokój=pokój ACC'], ['Smacznego!', 'Smacznego=smaczny GEN'],
]));

test('zniszczony: ruined, a word of its own, unless something has just been done', () => same([
  ['Jestem przeziębiona.', 'przeziębiona=przeziębiony NOM'], ['Mam zniszczone buty.', 'zniszczone=zniszczony ACC'], ['Dom został zniszczony przez pożar.', 'zniszczony=zniszczyć NOM'], ['Ona jest zainteresowana kupnem.', 'zainteresowana=zainteresowany NOM'],
]));

test('what an adjective asks for may stand before it', () => same([
  ['Czy jest pan na coś uczulony?', 'coś=coś ACC'], ['Ona jest na mnie zła.', 'mnie=ja ACC'], ['Mamy w zespole dobrego negocjatora.', 'zespole=zespół LOC'],
]));

test('where nobody is named who does it, what stands first is the object', () => same([
  ['Bilet można kupić w automacie.', 'Bilet=bilet ACC'], ['Klucz proszę zostawić w recepcji.', 'Klucz=klucz ACC'], ['Ten film warto obejrzeć.', 'Ten=ten ACC', 'film=film ACC'], ['Pokój można było wynająć.', 'Pokój=pokój ACC'],
  ['Pies musi zostawić kość.', 'Pies=pies NOM'], ['To jest dobre zdanie i dlatego nie wolno go zmieniać.', 'To=ten NOM'],
]));

test('an adjective on its own cannot be what several do: debts, not “long”', () => same([
  ['Jego długi wynoszą tysiąc złotych.', 'długi=dług NOM', 'złotych=złoty GEN'], ['Długi stół stoi w kuchni.', 'Długi=długi NOM'], ['Języki takie jak francuski, włoski i hiszpański pochodzą od łaciny.', 'włoski=włoski NOM'],
  ['Mam tysiąc pytań.', 'pytań=pytanie GEN'],
]));

test('może is “maybe”, unless an infinitive of its own hangs on it', () => same([
  ['Może kawy?', 'Może=może little', 'kawy=kawa GEN'],
  ['A może jutro?', 'może=może little'],
  ['Może lepiej zadzwoń do niego.', 'Może=może little'],
  ['Może warto spróbować?', 'Może=może little'],
  ['Chcesz może iść z nami?', 'może=może little'],
  ['Czy może mi pani pokazać tę drugą świecę?', 'może=móc pres.3sg'],
  ['W zupie nie może zabraknąć soli.', 'może=móc pres.3sg'],
  ['Tata też może.', 'może=móc pres.3sg'],
  ['Robi, co może.', 'może=móc pres.3sg'],
  ['To wina Tomka.', 'wina=wina NOM'],
]));

test('what several do: a word on its own is of several too, and a thing in the singular is what they do it to', () => same([
  ['Niektóre są czerwone, inne żółte.', 'Niektóre=niektóry NOM', 'czerwone=czerwony NOM'], ['Ten sklep otwierają jutro.', 'sklep=sklep ACC'], ['Staw otaczały drzewa.', 'Staw=staw ACC', 'drzewa=drzewo NOM'],
  ['Tę górę przez cały rok pokrywa śnieg.', 'śnieg=śnieg NOM'], ['Samochód zatrzymało dziecko.', 'dziecko=dziecko NOM'], ['Dom kupili Niemcy.', 'Niemcy=Niemiec NOM'], ['Jaką głębokość ma jezioro?', 'jezioro=jezioro NOM'],
  ['Cały czas się kłócą.', 'czas=czas ACC'], ['Jak oni to zrobili?', 'to=ten ACC'], ['Zamknięte są drogi.', 'drogi=droga NOM'],
  ['Czy państwo piszą listy?', 'państwo=państwo NOM', 'listy=list ACC'], ['Wbił gwóźdź i powiesił obraz.', 'obraz=obraz ACC'], ['Wiatr i deszcz zniszczyły dach.', 'deszcz=deszcz NOM', 'dach=dach ACC'],
]));

test('uczniowie piszący egzamin: the exam is what they write', () => {
  same([
    ['Uczniowie piszący list siedzą w klasie.', 'list=list ACC'], ['Dziecko jedzące czerwone jabłko śpiewa.', 'czerwone=czerwony ACC', 'jabłko=jabłko ACC'], ['Śpiący pies szczeka.', 'pies=pies NOM'],
  ]);
  const slot = (text, form) => { const x = read(text).find(y => y.t === form); return x.readings[0].slot || x.readings[0].key; };
  assert.equal(slot('Uczniowie piszący list siedzą w klasie.', 'piszący'), 'v.NOM');
  assert.equal(slot('Zwiedzający mogą robić zdjęcia.', 'Zwiedzający'), 'v.NOM');
  assert.equal(slot('Kupujący płaci za przesyłkę.', 'Kupujący'), 'm.NOM');
  assert.equal(slot('Ważne są tylko wyniki.', 'Ważne'), 'p.NOM');
});

test('numbers in -u, ci and miejscami', () => same([
  ['Zmarł w wieku osiemdziesięciu lat.', 'osiemdziesięciu=osiemdziesiąt GEN'], ['Spotkałem dwudziestu studentów.', 'dwudziestu=dwadzieścia ACC'], ['Wielu myśli, że to prawda.', 'Wielu=wiele NOM', 'myśli=myśleć pres.3sg'],
  ['Przelałem ci pieniądze.', 'ci=ty DAT'], ['Ci panowie są mili.', 'Ci=ten NOM'],
  ['Nad Polską przeszły gwałtowne burze.', 'burze=burza NOM'], ['Dzieci przeszły ulicę.', 'ulicę=ulica ACC'],
  ['Miejscami pada.', 'Miejscami=miejscami little'], ['Zamieńmy się miejscami.', 'miejscami=miejsce INS'],
]));

test('zdecydowanie: by far, and with an owner the noun', () => same([
  ['To zdecydowanie zły pomysł.', 'zdecydowanie=zdecydowanie little'],
  ['Podziwiam jego zdecydowanie.', 'zdecydowanie=zdecydować ACC'],
]));
