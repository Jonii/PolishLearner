// What a word means where it stands, and expressions of several words (sense.js, data/idioms.js).
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { PL } = require('../tools/load').content();

const read = text => PL.analyze(text).tokens.filter(x => x.readings);
const told = text => PL.analyze(text).phrases.map(p => p.phrase.en);
const gloss = (text, word) => { const x = read(text).find(y => y.t === word), r = x.readings[0]; return r.link || PL.gloss1(r.m || PL.glossOf(r.word)); };
const same = cases => assert.equal(cases.map(([text, w]) => `${text} ${w}: ${gloss(text, w)}`).join('\n'), cases.map(([text, w, m]) => `${text} ${w}: ${m}`).join('\n'));

test('small words mean what their neighbours let them mean', () => same([
  ['Tak, chętnie.', 'Tak', 'yes'], ['To jest tak proste.', 'tak', 'so'], ['Zrób to tak.', 'tak', 'like this'],
  ['Czy masz czas?', 'Czy', 'yes or no?'], ['Kawa czy herbata?', 'czy', 'or'], ['Nie wiem, czy przyjdzie.', 'czy', 'whether'],
  ['Jak się masz?', 'Jak', 'how'], ['Śpiewa jak ptak.', 'jak', 'like'], ['Jest tak wysoki jak ojciec.', 'jak', 'as'], ['Jak masz na imię?', 'Jak', 'what'],
  ['Nie wiem, jak to zrobić.', 'jak', 'how'], ['Jak byłem mały, mieszkałem na wsi.', 'Jak', 'when'],
  ['Poczekaj, aż wrócę.', 'aż', 'until'], ['Już nie pada.', 'Już', 'any more'], ['Już wróciłem.', 'Już', 'already'],
  ['Jeszcze śpi.', 'Jeszcze', 'still'], ['Jeszcze nie śpi.', 'Jeszcze', 'yet'], ['Kto jeszcze przyjdzie?', 'jeszcze', 'else'], ['Poproszę jeszcze jedną kawę.', 'jeszcze', 'more'],
  ['Właśnie wróciłem.', 'Właśnie', 'just'], ['To właśnie on.', 'właśnie', 'exactly'],
  ['Uczę się polskiego, żeby rozmawiać z babcią.', 'żeby', 'in order to'], ['Chcę, żebyś przyszedł.', 'żebyś', 'that'], ['Mów głośniej, żebym cię słyszał.', 'żebym', 'so that'],
  ['Ale piękny widok!', 'Ale', 'what a'], ['Ale zimno!', 'Ale', 'how'], ['Pada, ale idziemy.', 'ale', 'but'],
  ['Oddam ci, jak dostanę wypłatę.', 'jak', 'when'], ['Daj znać, jak dojedziesz.', 'jak', 'when'], ['Zobaczysz, jak urośnie.', 'jak', 'how'], ['Zrób to najszybciej, jak się da.', 'jak', 'as'], ['Nie wiem, jak długo to potrwa.', 'jak', 'how'],
  ['Marto, czy masz czas?', 'czy', 'yes or no?'], ['Rób, jak chcesz.', 'jak', 'as'], ['Ryby takie jak karp i pstrąg żyją w wodzie.', 'jak', 'as'], ['To nic innego jak kapusta.', 'jak', 'than'],
  ['Są tak nieśmiali, że aż wydają się niegrzeczni.', 'aż', 'even'], ['Już go nie ma.', 'Już', 'any more'], ['Nic już nie powiem.', 'już', 'any more'], ['Popatrz jeszcze.', 'jeszcze', 'some more'],
  ['Zupa pachnie dobrze.', 'dobrze', 'good'], ['Dobrze, że jesteś.', 'Dobrze', 'good'], ['Dobrze, zróbmy tak.', 'Dobrze', 'all right'], ['Źle cię zrozumiałem.', 'Źle', 'wrongly'],
]));

test('more and most of an adverb can have a meaning of their own', () => same([
  ['Dawniej mieszkali na wsi.', 'Dawniej', 'in the old days'], ['Najwyraźniej się pomyliłam.', 'Najwyraźniej', 'apparently'], ['Zapłacisz najwyżej sto złotych.', 'najwyżej', 'at most'],
  ['Mów uważniej.', 'uważniej', 'more carefully'], ['Ten list brzmi smutniej.', 'smutniej', 'sadder'],
]));

test('an adjective may say one thing of a noun and another after a verb', () => same([
  ['Nie budź śpiącego kota.', 'śpiącego', 'sleeping'], ['Jestem śpiąca.', 'śpiąca', 'sleepy'],
  ['Kto jest winny wypadku?', 'winny', 'at fault'], ['Ile jestem panu winna?', 'winna', 'owing'], ['Znaleźli winnego człowieka.', 'winnego', 'guilty'],
]));

test('to is “this”, “is”, “then” or nothing but a link', () => same([
  ['Motyl to owad.', 'to', 'is'], ['Jeśli pada, to zostaję w domu.', 'to', 'then'], ['To ja.', 'To', 'it is'], ['Kto to kupił?', 'to', 'this'],
]));

test('prepositions mean what the word after them makes of them', () => same([
  ['Stół jest z drewna.', 'z', 'of'], ['Wracam z pracy.', 'z', 'from'], ['Idę z bratem.', 'z', 'with'],
  ['Jestem na lotnisku.', 'na', 'at'], ['Na zdjęciu jest mój brat.', 'Na', 'in'], ['Książka leży na stole.', 'na', 'on'],
  ['Rok przed wojną.', 'przed', 'before'], ['Wyjechał przed rokiem.', 'przed', 'ago'], ['Dom został zbudowany przez mojego dziadka.', 'przez', 'by'],
  ['Czekam przed kinem.', 'przed', 'in front of'], ['Z zawodu jest lekarzem.', 'Z', 'by'], ['Od czasu wypadku nie prowadzi.', 'Od', 'since'], ['Szliśmy po torach.', 'po', 'along'], ['Kot chodzi po dachu.', 'po', 'over'],
  ['Poszli na grzyby.', 'na', 'for'], ['Pojechaliśmy na urlop.', 'na', 'on'], ['Idziemy na plażę.', 'na', 'to'], ['Czy możesz przyjść na koncert?', 'na', 'to'], ['Pokrój ser na kawałki.', 'na', 'into'],
  ['Wziąłem ją za Amerykankę.', 'za', 'for'], ['Wzięła go za rękę.', 'za', 'by'], ['Płacą pięć euro za godzinę.', 'za', 'per'], ['Wrócę za godzinkę.', 'za', 'in'], ['Jesteś za blisko.', 'za', 'too'],
  ['Co za pech!', 'za', 'sort of'], ['Co to był za hałas?', 'za', 'sort of'], ['Co za drzwiami stoi?', 'za', 'behind'], ['Co za to chcesz?', 'za', 'for'],
  ['Nie martw się o jutro.', 'o', 'about'], ['Chodzę do dentysty co drugi dzień.', 'do', 'to'], ['Jeżdżę do Krakowa raz w miesiącu.', 'do', 'to'], ['Czekam do końca miesiąca.', 'do', 'until'], ['Patrzył na Mary.', 'na', 'at'], ['Mam przy sobie paszport.', 'przy', 'on'],
]));

test('words with several lives: pan, zostać, mieć', () => same([
  ['Czy ma pan chwilę?', 'pan', 'you'], ['Pan Nowak już wyszedł.', 'Pan', 'Mr'], ['Został lekarzem.', 'Został', 'become'], ['Został w domu.', 'Został', 'stay'],
  ['Mam to zrobić jutro.', 'Mam', 'be supposed to'], ['Mam psa.', 'Mam', 'have'],
  ['Pies znał swojego pana.', 'pana', 'master'], ['Jaki pan był w młodości?', 'pan', 'you'], ['Daj pokój, Panie.', 'Panie', 'Lord'], ['Drogi panie, dziękuję za list.', 'panie', 'sir'],
  ['Czy to pana torba?', 'pana', 'your'], ['Chciałbym dostać państwa najnowszy katalog.', 'państwa', 'your'], ['Zapraszam państwa na kawę.', 'państwa', 'you'], ['Oba państwa podpisały umowę.', 'państwa', 'the state'],
  ['Czy przeczyta pan Tomowi bajkę?', 'pan', 'you'], ['Wszyscy już wiedzą.', 'Wszyscy', 'everyone'], ['Wszyscy wiemy.', 'Wszyscy', 'all'], ['Wszystkie jego obrazy wiszą w muzeum.', 'Wszystkie', 'all'],
  ['Przyszli sami mężczyźni.', 'sami', 'nothing but'], ['Około północy zasnąłem.', 'północy', 'midnight'], ['Na północy jest zimno.', 'północy', 'north'], ['Co jest w środku?', 'środku', 'inside'],
]));

test('się that makes another verb belongs to the verb', () => same([
  ['Chce mi się spać.', 'się', 'goes with chce'], ['Nie uda im się.', 'się', 'goes with uda'], ['Zaczyna mi się to podobać.', 'się', 'goes with podobać'], ['Jak to się ma do sprawy?', 'się', 'goes with ma'],
  ['Chce się napić.', 'się', 'goes with napić'], ['Zrobiło się zimno.', 'się', 'goes with zrobiło'],
]));

test('the first word is a command where an object comes after it', () => same([
  ['Pokrój marchewkę.', 'Pokrój', 'cut up'], ['Staw czoła faktom.', 'Staw', 'make stand'], ['Staw jest głęboki.', 'Staw', 'pond'], ['Mam trzy siostry.', 'Mam', 'have'], ['Panie, co pan robi?', 'Panie', 'sir'],
]));

test('the -ł form is no past beside będzie and after żeby', () => {
  const moved = text => read(text).filter(x => x.moved).map(x => `${x.t} ${PL.whyOf(x).form}`).join();
  assert.match(moved('Jutro będziemy grali w karty.'), /^grali FUT:bede$/);
  assert.match(moved('Chcę, żebyś to przeczytał.'), /^przeczytał/);
  assert.equal(moved('Wczoraj graliśmy w karty.'), '');
  assert.equal(moved('Powiedział, że to przeczytał.'), '');
  const parts = PL.readingParts(read('Jutro będziemy grali w karty.')[2]);
  assert.ok(!parts.some(p => /past/.test(p.g || '')), parts.map(p => p.g).join());
});

test('small traps of reading: a number’s ending, his film, we have', () => {
  const word = (text, w) => { const r = read(text).find(x => x.t === w).readings[0]; return `${r.word} ${r.slot || r.key || r.kind}`; };
  assert.equal(read('Spotkajmy się 25go grudnia.').map(x => x.t).join(' '), 'Spotkajmy się grudnia');
  assert.equal(word('Poszliśmy na jego film.', 'jego'), 'jego little');
  assert.equal(word('Nie mamy czasu.', 'mamy'), 'mieć pres.1pl');
  assert.equal(word('Nie zwróciłem na to uwagi.', 'uwagi'), 'uwaga sg.GEN');
  assert.equal(word('Mam na to ochotę.', 'ochotę'), 'ochota sg.ACC');
  assert.equal(read('Czekam na to miasto.').pop().had.gov.word, 'na');
  assert.equal(word('To było za komuny.', 'komuny'), 'komuna sg.GEN');
});

test('an expression is found whatever stands between its words, and in every form of its verb', () => {
  [
    ['Nie zwróciłem na to uwagi.', 'to pay attention to, notice'],
    ['Czy zwracasz na to uwagę?', 'to pay attention to, notice'],
    ['Mam na to wielką ochotę.', 'to feel like (something)'],
    ['Wyszła za mąż za Marka.', 'to marry (said of a woman)'],
    ['Nie jestem w stanie tego zrobić.', 'to be able to'],
    ['Jakie masz plany? Nie mam pojęcia.', 'to have no idea'],
    ['Zadzwoniłem po straż pożarną.', 'fire brigade'],
    ['To dla niego bułka z masłem.', 'something very easy'],
    ['Znowu kupiłeś kota w worku.', 'to buy something without having seen it'],
    ['Nie rób z igły wideł.', 'to make a mountain out of a molehill'], ['Nie poniósł porażki.', 'to suffer a defeat, fail'], ['Jest zdrowa jak ryba.', 'in perfect health'],
  ].forEach(([text, en]) => assert.ok(told(text).includes(en), `${text} → ${told(text)}`));
});

test('what an expression means can hang on what stands around it', () => {
  assert.equal([
    'Na koniec powiem jedno.', 'Na koniec filmu płakałam.', 'O ile nie pada, idziemy.', 'O ile jesteś starszy?', 'Mam dość czasu.', 'Mam dość tego hałasu.', 'Kupiłam spódnicę w paski.', 'Pokrój ser w paski.',
    'Dał mi dobrą radę.', 'Nie dam rady.', 'Nauczyciel zwrócił mu uwagę.', 'Jest w związku z Tomem.', 'W związku z remontem sklep jest zamknięty.', 'Zgadzam się z twoim zdaniem.', 'Twoim zdaniem to błąd?',
  ].map(text => told(text).join() || '–').join('\n'), `finally
at, to the end of
unless
by how much
to have enough (of something)
to have had enough (of something)
striped
into strips
to give advice
to manage, cope
to point (it) out to; to tell off
in a relationship with
in connection with, because of
–
in your opinion`);
});

test('only what happens takes place, and only without company is one oneself', () => {
  const cases = {
    'Ten wypadek miał miejsce wczoraj.': 'to take place (of an event)', 'Nic takiego nie miało miejsca.': 'to take place (of an event)', 'Spotkanie, które miało miejsce w maju, było krótkie.': 'to take place (of an event)',
    'Nie ma tutaj miejsca.': '', 'Hotel ma miejsce parkingowe.': '', 'Dom, który ma miejsce na dwa samochody, jest duży.': '',
    'Nie jesteś dziś sobą.': 'to be oneself', 'Jestem sobą zaskoczony.': '', 'Byli sobą znudzeni.': '',
    'Oddaję głos do studia.': 'to hand over to', 'Oddałem mu swój głos.': 'to vote (for: na)',
    'Nikt nie odebrał telefonu.': 'to answer the phone', 'Mama odebrała mi telefon.': 'to take the phone away from', 'Muszę odebrać telefon z paczkomatu.': '',
    'Niedźwiedzie zapadają w sen zimowy.': 'to go into hibernation', 'Zapadł w głęboki sen.': 'to fall asleep',
    'Co ci jest?': 'what is the matter with you', 'Zrobi, co mu jest przeznaczone.': '',
  };
  assert.equal(Object.keys(cases).map(s => `${s} ${told(s).join()}`).join('\n'), Object.entries(cases).map(e => e.join(' ')).join('\n'));
});

test('an adverb after “it is” says how things are, not how somebody does something', () => {
  const how = (text, w) => PL.analyze(text).tokens.find(x => x.readings && PL.norm(x.t) === w).readings[0].m;
  const cases = [
    ['Jest cicho.', 'cicho', '(it’s) quiet'], ['Mówił cicho.', 'cicho', 'quietly'], ['Bądź cicho!', 'cicho', 'quiet'],
    ['Niegrzecznie jest pokazywać ludzi palcami.', 'niegrzecznie', '(it’s) rude'], ['Łatwo powiedzieć.', 'łatwo', '(it’s) easy'],
    ['Nieładnie tak mówić.', 'nieładnie', '(it’s) not nice'], ['Jest tam ciasno i niewygodnie.', 'niewygodnie', '(it’s) uncomfortable'],
    ['Można było spokojnie spać.', 'spokojnie', 'calmly, peacefully; take it easy'], ['Obecnie jest w szpitalu.', 'obecnie', 'currently, at present'],
    ['Jest strasznie zimno.', 'strasznie', 'terribly, awfully'], ['To nie będzie brzmieć zbyt poważnie.', 'poważnie', 'seriously'],
    ['Rób to samodzielnie.', 'samodzielnie', 'independently, on one’s own'], ['Uczyć się w hałasie nie jest łatwo.', 'łatwo', '(it’s) easy'],
    ['Niedobrze jest o tym mówić.', 'niedobrze', '(it’s) not good'], ['Niedobrze mi po tej rybie.', 'niedobrze', '(to feel) sick'],
  ];
  assert.deepEqual(cases.map(([text, w]) => `${text} ${how(text, w)}`), cases.map(([text, , m]) => `${text} ${m}`));
});

test('an abbreviation that stands for two things, and a unit after its number', () => same([
  ['Widziałem film pt. Ida.', 'pt', 'entitled'], ['Czynne od pn. do pt.', 'pt', 'Friday'],
  ['Czynne od pn. do pt.', 'pn', 'Monday'],
  ['Dzieci pow. 3 lat wchodzą z biletem.', 'pow', 'over'],
  ['Ma 200 ha ziemi.', 'ha', 'hectare'],
]));

test('a name keeps its capital, however it is said', () => {
  const said = text => PL.analyze(text).phrases.map(p => p.phrase.pl).join();
  assert.equal(said('Na Boże Narodzenie jedziemy do babci.'), 'Boże Narodzenie');
  assert.equal(said('Zrób to, jak Pan Bóg przykazał.'), 'jak Pan Bóg przykazał');
});

test('and it is not found where the words mean what they say', () => {
  ['Mam dość dużo pracy.', 'Jest w złym stanie.', 'Mam dobre pojęcie o tym.', 'Uwaga, zwrócił pieniądze.', 'W worku jest kot.'].forEach(text => assert.equal(told(text).join(), '', text));
});

test('the site can read every word of the expressions it knows', () => {
  const keys = [...fs.readFileSync(path.join(__dirname, '../public/data/idioms.js'), 'utf8').matchAll(/^  '([^':]+)': ['[{]/gm)].map(m => m[1].replace(/~/g, ''));
  assert.ok(keys.length > 400, `${keys.length} expressions`);
  const unread = keys.flatMap(k => k.replace(/[(),]/g, ' ').split(/[\s/_]+/).filter(Boolean)).filter(w => read(w).some(x => !x.readings[0].sure));
  assert.equal([...new Set(unread)].join(), '');
});

test('a card with a picture says what it is good for among other pictures', () => {
  const cards = PL.BY_RULE['SW:idiom'], pictures = new Set(PL.PHRASES.filter(p => p.rule === 'SW:idiom').map(p => p.en));
  assert.ok(cards.length > 50);
  cards.forEach(it => { assert.ok(it.lit, it.word); PL.optionsFor(it).forEach(o => assert.ok(pictures.has(o), o)); });
  const others = PL.ITEMS.filter(it => it.type === 'meaning' && it.rule !== 'SW:idiom');
  others.forEach(it => assert.ok(!PL.optionsFor(it).some(o => pictures.has(o)), it.word));
});

test('of a word that has drifted, the meaning that fits what stands around it', () => same([
  ['Zwiedziliśmy stary zamek.', 'zamek', 'castle'], ['Klucz nie pasuje do zamka.', 'zamka', 'lock'],
  ['Podkreśl wszystkie czasowniki.', 'Podkreśl', 'underline'], ['Lekarz podkreślał wagę snu.', 'podkreślał', 'emphasise'],
  ['Dokonali ważnego odkrycia.', 'Dokonali', 'make'], ['Kto dokonał tej zbrodni?', 'dokonał', 'commit'],
  ['Ta teoria opiera się na badaniach.', 'opiera', 'be based'], ['Nie mogłam oprzeć się pokusie.', 'oprzeć', 'resist'],
  ['Ktoś zaczepił mnie na ulicy.', 'zaczepił', 'accost'], ['Policja szuka podejrzanego.', 'podejrzanego', 'suspect'], ['To podejrzany typ.', 'podejrzany', 'suspicious'],
  ['Każdy chce być kochany.', 'kochany', 'loved'], ['Dokonał tego sam.', 'sam', 'alone'], ['Zrób to sam!', 'to', 'this'],
  ['Nagle zerwał się wiatr.', 'zerwał', 'spring up'], ['Zerwała się z krzesła.', 'Zerwała', 'jump up'], ['Zerwał z nią w maju.', 'Zerwał', 'break up'],
  ['Zerwali kontakt z rodziną.', 'Zerwali', 'break off'], ['Nie zrywaj tych kwiatów!', 'zrywaj', 'pick'], ['Zerwał się guzik.', 'Zerwał', 'snap'],
  ['Uczyniła mnie szczęśliwym.', 'Uczyniła', 'make'], ['Uczynię wszystko, żeby pomóc.', 'Uczynię', 'do'], ['Wulkan jest nadal czynny.', 'czynny', 'active'],
  ['Biuro jest czynne do czwartej.', 'czynne', 'open'], ['Przewiń ten film do początku.', 'Przewiń', 'rewind'], ['Muszę przewinąć małą.', 'przewinąć', 'change'],
  ['Wyleciał z roboty za spóźnienia.', 'Wyleciał', 'get fired'], ['Ptak wyleciał z klatki.', 'wyleciał', 'fly out'],
  ['Nie ruszaj moich papierów!', 'ruszaj', 'touch'], ['Autobus właśnie ruszył.', 'ruszył', 'set off'], ['Ruszyła w stronę drzwi.', 'Ruszyła', 'set off'], ['Aż mnie zatkało.', 'zatkało', 'leave speechless'],
  ['Jacht zawinął do małego portu.', 'zawinął', 'put in'], ['Zawiń to w papier.', 'Zawiń', 'wrap up'],
  ['W tym tkwi cały problem.', 'tkwi', 'lie'], ['Tkwiliśmy w korku dwie godziny.', 'Tkwiliśmy', 'be stuck'],
  ['Mój brat gra w zespole rockowym.', 'zespole', 'band'], ['Ma zespół Downa.', 'zespół', 'syndrome'], ['Nasz zespół wygrał mecz.', 'zespół', 'team'],
  ['Tak się złożyło, że byłam blisko.', 'złożyło', 'turn out'], ['Szafa złożyła się jak domek z kart.', 'złożyła', 'fold up'], ['Złożyliśmy się na prezent.', 'Złożyliśmy', 'chip in'],
  ['Wzruszył ramionami i wyszedł.', 'Wzruszył', 'shrug'], ['Ten film mnie wzruszył.', 'wzruszył', 'move'],
]));

test('what the brackets of a gloss say goes with a meaning, decides it', () => same([
  // the English word itself, or one of its kind
  ['Ceny spadły.', 'spadły', 'drop'], ['Jabłko spadło z drzewa.', 'spadło', 'fall'],
  ['Zdjęła kurtkę i usiadła.', 'Zdjęła', 'take off'], ['Zdjął obraz ze ściany.', 'Zdjął', 'take down'],
  ['Zdałem egzamin.', 'Zdałem', 'pass'], ['Zdał klucze w recepcji.', 'Zdał', 'hand over'],
  ['Kura zniosła jajko.', 'zniosła', 'lay'], ['Nie znoszę hałasu.', 'znoszę', 'bear'], ['Odniósł kontuzję.', 'Odniósł', 'suffer'],
  // a preposition, a person
  ['Liczę na ciebie.', 'Liczę', 'rely'], ['Liczę pieniądze.', 'Liczę', 'count'],
  ['Wpadła na pomysł.', 'Wpadła', 'hit upon'], ['Wpadłem na starego znajomego.', 'Wpadłem', 'run into'], ['Wpadła do wody.', 'Wpadła', 'fall in'],
  ['Rozebrała dziecko.', 'Rozebrała', 'undress'], ['Rozebrali stary budynek.', 'Rozebrali', 'take apart'],
  // who does it is not what it is done to
  ['Kot chowa pazury.', 'chowa', 'hide'],
]));

test('what the gloss does not say stands in beside.js', () => {
  same([
    ['Słońce zachodzi o ósmej.', 'zachodzi', 'set'], ['Zaszła pomyłka.', 'Zaszła', 'occur'], ['Zaszedł do sąsiadki.', 'Zaszedł', 'drop in'],
    ['Zakładam, że przyjdziesz.', 'Zakładam', 'assume'], ['Założyłem sweter.', 'Założyłem', 'put on'], ['Założył firmę.', 'Założył', 'set up'],
    ['Farba odchodzi od ściany.', 'odchodzi', 'come off'], ['Pociąg odchodzi o piątej.', 'odchodzi', 'walk away'],
    ['Przeszedł na drugą stronę ulicy.', 'Przeszedł', 'cross'], ['Przeszła grypę.', 'Przeszła', 'go through'],
  ]);
  // The other meanings stay, behind the one that fits.
  const r = read('Zaszła pomyłka.')[0].readings[0];
  assert.deepEqual([...PL.eachSense(r.m)].map(s => s.replace(/ \(.*/, '')), ['to occur', 'to drop in', 'to set', 'to go']);
});

test('one verb, four things: to consist, to chip in, to turn out, to fold up', () => same([
  ['Kurs składa się z dziesięciu lekcji.', 'składa', 'consist'], ['Z czego składa się aspiryna?', 'składa', 'consist'], ['Składamy się na prezent dla Ani.', 'Składamy', 'chip in'],
  ['Tak się składa, że mam wolne.', 'składa', 'turn out'], ['Jak się składa ten namiot?', 'składa', 'fold up'], ['Na wynik składa się kilka ocen.', 'składa', 'contribute'],
  ['Składamy się na prezent dla Ani.', 'na', 'for'], ['Na wynik składa się kilka ocen.', 'Na', 'to'],
]));

test('na: onto, into, for or to, as the verb has it; and one meaning also before his, her and their', () => same([
  ['Położył talerz na stół.', 'na', 'onto'], ['Pokroiła chleb na kawałki.', 'na', 'into'], ['Założyła sukienkę na imprezę.', 'na', 'for'], ['Zrobiłem to na jego prośbę.', 'na', 'for'],
  ['Ptaki lecą na północ.', 'na', 'to'], ['Czekam na jej list.', 'na', 'for'], ['Usiadł na jego krześle.', 'na', 'on'],
  ['Nie przyszedł z powodu deszczu.', 'z', 'because of'], ['Zrobił to z tego powodu.', 'z', 'for'],
  ['Malowanie domu przez syna trwało tydzień.', 'przez', 'by'], ['Przeszli przez most.', 'przez', 'across'],
]));

test('nobody does it: it rains, also after a verb that says how', () => same([
  ['Zaczęło padać.', 'padać', 'rain'], ['Ma padać cały dzień.', 'padać', 'rain'], ['Ze zmęczenia zaczął padać na łóżko.', 'padać', 'fall'],
  ['Zaczęło lać.', 'lać', 'pour with rain'], ['Zaczyna lać beton.', 'lać', 'pour'],
  ['Udali się na spoczynek.', 'Udali', 'go'], ['Udaje mi się na egzaminie.', 'Udaje', 'succeed'], ['Ptaki lecą na południe.', 'na', 'to'], ['Spotkanie zaplanowano na południe.', 'na', 'for'],
]));

test('a wish is a genitive: what is wished is not said', () => {
  const cases = ['Powodzenia!', 'Cierpliwości!', 'Dużo zdrowia i szczęścia!', 'Pomocy!'].map(text => read(text).filter(x => x.readings[0].pos === 'noun').map(x => `${x.readings[0].word} ${x.readings[0].key} ${PL.whyOf(x).form}`).join(', '));
  assert.deepEqual(cases, ['powodzenie sg.GEN SW:wish', 'cierpliwość sg.GEN SW:wish', 'zdrowie sg.GEN SW:wish, szczęście sg.GEN SW:wish', 'pomoc sg.GEN GEN:verbs']);
  assert.equal(read('Szczęścia nie da się kupić.')[0].readings[0].key, 'sg.GEN');
});

test('po: after, on, around, up and down, by, each', () => same([
  ['Po obiedzie poszliśmy spać.', 'Po', 'after'], ['Sklep jest po drugiej stronie ulicy.', 'po', 'on'], ['Całe lato jeździli po kraju.', 'po', 'around'],
  ['Weszła po schodach na strych.', 'po', 'up'], ['Zbiegł po schodach na dwór.', 'po', 'down'], ['Statek płynie po jeziorze.', 'po', 'across'],
  ['Poznałam go po głosie.', 'po', 'by'], ['Mama pogłaskała go po głowie.', 'po', 'on'], ['Kupili ten dom po dobrej cenie.', 'po', 'at'],
]));

test('w: at, in, into, on', () => same([
  ['W tej chwili nie ma nikogo.', 'W', 'at'], ['W nocy padał śnieg.', 'W', 'at'], ['Zdał maturę w wieku dwudziestu lat.', 'w', 'at'], ['Grzyby rosną w lesie.', 'w', 'in'],
  ['Zrób to w taki sposób.', 'w', 'in'], ['Kot spojrzał mi w oczy.', 'w', 'into'], ['Osa ukłuła go w palec.', 'w', 'on'], ['Wskoczył w kałużę.', 'w', 'into'],
]));

test('przez: for as long, throughout, because of, by doing', () => same([
  ['Przez chwilę nikt nic nie mówił.', 'Przez', 'for'], ['Przez całe życie mieszkał na wsi.', 'Przez', 'throughout'], ['Przez korek spóźniliśmy się na koncert.', 'Przez', 'because of'],
  ['Uczymy się przez powtarzanie.', 'przez', 'by'], ['Mój brat mówi przez sen.', 'przez', 'in'], ['Szli przez las.', 'przez', 'through'],
]));

test('do: a tool is for something, a key is put into the lock; od: since, or from', () => same([
  ['Gdzie jest pasta do zębów?', 'do', 'for'], ['To jest woda do picia.', 'do', 'for'], ['Wsunął klucz do zamka.', 'do', 'to'], ['Wlej wodę do garnka.', 'do', 'to'],
  ['Znamy się od dziecka.', 'od', 'since'], ['To list od babci.', 'od', 'from'],
]));

test('o, z, za, pod: with what one is made or marked, against what one knocks, where one goes', () => same([
  ['Szukam dziewczyny o rudych włosach.', 'o', 'with'], ['Pies o imieniu Burek pilnuje domu.', 'o', 'by'], ['Uderzył głową o półkę.', 'o', 'against'], ['Opowiedz mi o swojej pracy.', 'o', 'about'],
  ['Zupę zrobiła z dyni.', 'z', 'of'], ['Zrobił to z własnej woli.', 'z', 'from'], ['Obejrzała się za siebie.', 'za', 'behind'], ['Płacę za obiad.', 'za', 'for'],
  ['Pod koniec lata robi się chłodno.', 'Pod', 'towards'], ['Taksówka podjechała pod hotel.', 'pod', 'up to'],
]));

test('polite words: your husband, and sorry, thank you before anything else', () => same([
  ['Co pani mąż robi?', 'pani', 'your'], ['Co pani robi?', 'pani', 'you'], ['Na państwa pytanie odpowiem jutro.', 'państwa', 'your'],
  ['Przepraszam, gdzie jest dworzec?', 'Przepraszam', 'sorry'], ['Przepraszam cię za wczoraj.', 'Przepraszam', 'apologise'], ['Dziękuję!', 'Dziękuję', 'thank you'],
  ['Cześć, czy masz czas?', 'czy', 'yes or no?'], ['Kawa czy herbata?', 'czy', 'or'],
]));

test('the time of day', () => same([
  ['O której wstajesz?', 'O', 'at'], ['O której wstajesz?', 'której', 'what time'], ['Do której szkoły chodzisz?', 'której', 'which'], ['To jest dziewczyna, o której ci mówiłem.', 'o', 'about'],
  ['Jest za pięć dwunasta.', 'za', 'to'], ['Było dziesięć po drugiej.', 'po', 'past'], ['Po drugiej kawie poczuł się lepiej.', 'Po', 'after'], ['Która jest godzina?', 'godzina', 'time'], ['Czekałem godzinę.', 'godzinę', 'hour'],
  ['Od kiedy tu mieszkasz?', 'Od', 'since'], ['Od jutra nie palę.', 'Od', 'from'], ['Do kiedy zostajesz?', 'Do', 'until'],
]));

test('co: every, before a number and a time', () => same([
  ['Autobus przyjeżdża co dziesięć minut.', 'co', 'every'], ['Co drugi dzień pada.', 'Co', 'every'], ['Co piąty uczeń pali.', 'Co', 'every'], ['Co trzy osoby robią w kuchni?', 'Co', 'what'], ['Co robisz?', 'Co', 'what'],
]));

test('at the till and at the table: wolny, kosztować, złoty', () => same([
  ['Czy ten stolik jest wolny?', 'wolny', 'free'], ['To był bardzo wolny taniec.', 'wolny', 'slow'], ['Ile kosztuje ten chleb?', 'kosztuje', 'cost'], ['Kosztowałem już zupy.', 'Kosztowałem', 'taste'],
  ['To kosztuje pięć złotych.', 'złotych', 'zloty'], ['Dostała złoty pierścionek.', 'złoty', 'gold'], ['Reszty nie trzeba.', 'trzeba', 'one needs'], ['Trzeba już iść.', 'Trzeba', 'one has to'],
]));

test('chodź: come; pogoda dopisała; fingers crossed for somebody', () => same([
  ['Chodź do mnie!', 'Chodź', 'come'], ['Chodźmy do kina.', 'Chodźmy', 'let’s go'], ['Nie chodź tam sama.', 'chodź', 'go on foot'], ['Pogoda nam dopisała.', 'dopisała', 'be good'], ['Dopisała jeszcze jedno zdanie.', 'Dopisała', 'add'],
  ['Trzymam za ciebie kciuki.', 'za', 'for'], ['Trzymała go za rękę.', 'za', 'by'], ['Na co jesteś zły?', 'Na', 'at'], ['Jestem z ciebie dumna.', 'z', 'of'],
]));

test('it is cold and it is raining: each half has its own verb', () => same([
  ['Jest zimno i pada deszcz.', 'zimno', 'cold'], ['Było ciepło i słonecznie.', 'ciepło', 'warm'], ['Spojrzał na nią zimno.', 'zimno', 'coldly'],
]));

test('it comes to so much; it did not turn out; what am I supposed to do', () => same([
  ['Czynsz wynosi dwa tysiące złotych.', 'wynosi', 'come to'], ['Temperatura wynosi 20 stopni.', 'wynosi', 'come to'], ['Tata wynosi śmieci.', 'wynosi', 'carry out'], ['Wynosi dwa krzesła do ogrodu.', 'Wynosi', 'carry out'],
  ['Ciasto mi nie wyszło.', 'wyszło', 'turn out'], ['Świetnie ci to wyszło.', 'wyszło', 'turn out'], ['On wyszedł dobrze ubrany.', 'wyszedł', 'go out'],
  ['Nie wiem, co mam robić.', 'mam', 'be supposed to'], ['Gdzie mam usiąść?', 'mam', 'be supposed to'], ['Nie mam co robić.', 'mam', 'have'], ['Mam gdzie spać.', 'Mam', 'have'],
  ['Masz coś do picia?', 'do', 'for'], ['Dostałem mandat za złe parkowanie.', 'za', 'for'], ['Jak dostać się na lotnisko?', 'na', 'to'],
]));

test('jeszcze: some more of it, another one; and otherwise still', () => same([
  ['Jeszcze herbaty?', 'Jeszcze', 'some more'], ['Może jeszcze kawałek ciasta?', 'jeszcze', 'another'], ['To jeszcze dziecko.', 'jeszcze', 'still'], ['Nie ma jeszcze chleba.', 'jeszcze', 'still'],
  ['Może kawy?', 'Może', 'maybe'], ['Może mi pan pomóc?', 'Może', 'can'],
]));

test('to come to blows, to sack, to owe, to say thanks', () => same([
  ['Do wypadku doszło we wtorek.', 'doszło', 'come to'], ['Doszliśmy do dworca.', 'Doszliśmy', 'get to'],
  ['Firma zwolni stu pracowników.', 'zwolni', 'sack'], ['Szef mnie zwolnił.', 'zwolnił', 'sack'], ['Kierowca zwolnił przed szkołą.', 'zwolnił', 'slow down'], ['Zwolnij miejsce.', 'Zwolnij', 'free'],
  ['Ile ci wiszę za bilety?', 'wiszę', 'owe'], ['Obraz wisi na ścianie.', 'wisi', 'hang'],
  ['Dzięki za pomoc!', 'Dzięki', 'thanks'], ['Dzięki tobie wygrałem.', 'Dzięki', 'thanks to'],
  ['Wszystko ok?', 'ok', 'OK'], ['To kosztuje ok. 20 złotych.', 'ok', 'about'], ['Dobra, idę.', 'Dobra', 'OK'], ['Dobra zupa!', 'Dobra', 'good'],
  ['Od poniedziałku będę pracować w banku.', 'Od', 'from'], ['Od poniedziałku pracuję w banku.', 'Od', 'since'],
]));
