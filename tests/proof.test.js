// The offline proofreader: it must catch what learners get wrong, and above all never call good Polish wrong.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const found = s => PL.proof(PL.analyze(s)).map(f => `${PL.norm(f.x.t)}→${f.now.join('/')}`);
const right = s => PL.putRight(s).map(p => p.t).join('');

test('every sentence of the site passes', () => {
  const all = new Set(PL.PHRASES.map(p => p.pl));
  PL.ITEMS.forEach(it => {
    if (it.type === 'cloze') [it.a, ...(it.alt || [])].forEach(a => all.add(`${it.pre}${a}${it.post}`));
    else if (it.word && (it.pre || it.post)) all.add(`${it.pre}${it.word}${it.post}`);
  });
  const wrong = [...all].map(s => [s, found(s)]).filter(([, f]) => f.length).map(([s, f]) => `${s}  ${f}`);
  assert.ok(all.size > 1500);
  assert.equal(wrong.join('\n'), '');
});

test('typical mistakes are caught, with the right form', () => {
  const cases = {
    'Idę do sklep.': 'sklep→sklepu',
    'Nie mam czas.': 'czas→czasu',
    'Nie mam nowy samochód.': 'nowy→nowego, samochód→samochodu',
    'Szukam praca.': 'praca→pracy',
    'Szukam nowej praca.': 'praca→pracy',
    'Boję się pies.': 'pies→psa',
    'Jestem student.': 'student→studentem',
    'Lubię kawa.': 'kawa→kawę',
    'Lubię polska kuchnia.': 'polska→polską, kuchnia→kuchnię',
    'Mam pięć koty.': 'koty→kotów',
    'Kupiłem pięć książki.': 'książki→książek',
    'Mam dwadzieścia lata.': 'lata→lat',
    'Mam dwa siostry.': 'dwa→dwie',
    'Dwie koty śpią.': 'dwie→dwa',
    'Dwa studenci czekają.': 'dwa→dwaj',
    'Mają dwa dzieci.': 'dwa→dwoje',
    'Mam trzy kot.': 'kot→koty',
    'Pięć osób czekały.': 'czekały→czekało',
    'Dwa koty śpi.': 'śpi→śpią',
    'Mam dużo czas.': 'czas→czasu',
    'Mam dużo książka.': 'książka→książki/książek',
    'Czytam nowa książkę.': 'nowa→nową',
    'Czytam nową książka.': 'książka→książkę',
    'To jest nowy książka.': 'nowy→nowa',
    'Ten książka jest dobra.': 'ten→ta',
    'Jaki książka czytasz?': 'jaki→jaką, książka→książkę',
    'Znam tą piosenkę.': 'tą→tę',
    'Mój zegarek są na biurku.': 'są→jest',
    'Nie znam pan.': 'pan→pana',
    'Mieszkam w duży dom.': 'duży→dużym, dom→domu',
    'Wczoraj byłem w Kraków.': 'kraków→krakowie',
    'Rozmawiam z moją siostra.': 'siostra→siostrą',
    'Dziękuję za pomocy.': 'pomocy→pomoc',
    'Myślę o ty.': 'ty→tobie',
    'Pomagam mój brat.': 'mój→mojemu, brat→bratu',
    'Ja idzie do domu.': 'idzie→idę',
    'Ona poszedł do domu.': 'poszedł→poszła',
    'Mój brat mieszkam tutaj.': 'mieszkam→mieszka',
    'My lubię kawę.': 'lubię→lubimy',
    'Spotkamy się w wtorek.': 'w→we',
    'Chodź z mną!': 'z→ze',
    'Lubię zólty kolor.': 'zólty→żółty',
    'Mysle ze ona wie.': 'mysle→myślę, ze→że',
  };
  Object.entries(cases).forEach(([s, want]) => assert.equal(found(s).join(', ').toLowerCase(), want.toLowerCase(), s));
});

test('what a verb brings along: its own case, its own preposition, or a choice of two', () => {
  const cases = {
    'Czytam książka.': 'książka→książkę',
    'Obawiam się burza.': 'burza→burzy',
    'Sprzeciwiam się decyzja.': 'decyzja→decyzji',
    'Żywię się ryba.': 'ryba→rybą',
    'Zostałem lekarz.': 'lekarz→lekarzem',
    'Uczę matematyka.': 'matematyka→matematyki',
    'Uczę siostra.': 'siostra→siostrę',
    'Płacę karta.': 'karta→kartą',
    'Życzę ci szczęście.': 'szczęście→szczęścia',
    'Jadę autobus.': 'autobus→autobusem',
    'Mam ochotę na kawa.': 'kawa→kawę',
    'Zapisałem się na wycieczka.': 'wycieczka→wycieczkę',
    'Zarabiam na kawa.': 'kawa→kawę/kawie',
    'Wracam z siostra.': 'siostra→siostrą',
    'Wracam z podróż.': 'podróż→podróży/podróżą',
    'Rodzice jedą do Gdańska.': 'jedą→jadą',
    'Dzieci jedą zupę.': 'jedą→jedzą',
    'Pocałowałem ją w ręka.': 'ręka→rękę',
    'Potrzebuję trzy duże cebule.': 'duże→dużych',
    'Nie będę w mieście w tą sobotę.': 'tą→tę',
  };
  Object.entries(cases).forEach(([s, want]) => assert.equal(found(s).join(', ').toLowerCase(), want, s));
});

test('the reason names what is wrong, and what the sentence may have meant after all', () => {
  const why = s => PL.proof(PL.analyze(s)).map(f => f.why);
  const cases = {
    'Mój zegarek są na biurku.': 'It has to match *zegarek*, which is singular',
    'Moje okulary jest w domu.': 'It has to match *okulary*, which is plural',
    'Pociąg przyjechała o piątej.': 'It has to match *Pociąg*, which is masculine',
    'Mój brat pojechała do domu.': 'It has to match *brat*: he',
    'Byłem zmęczona.': '*byłem* is said by a man: *zmęczony*. A woman says *byłam zmęczona*',
    'Jest już dziewięć.': 'If this is the time: hours are ordinals, “the ninth”: *jest dziewiąta*',
    'Zarabiam na kawa.': 'After *zarabiać na* comes the accusative (what it is for) or locative (where it comes from)',
  };
  Object.entries(cases).forEach(([s, want]) => assert.equal(why(s).join(' | '), want, s));
  assert.ok(why('Jaki książka czytasz?').includes('It has to match *książkę*: feminine, accusative'));
  // When was that? It was very late. And weather still has no “it”.
  assert.equal(why('To było bardzo późno.').length, 0);
  assert.equal(why('To jest bardzo późno.').length, 1);
});

test('verbs that take two cases, and those that take no object, are not corrected', () => {
  [
    'Choroba dotknęła jego żonę.', 'Babcia odmawia modlitwę.', 'Przestrzegam siostrę przed nim.', 'Zarządzam ewakuację.', 'Rzuciłem piłkę.', 'Rzucam kamieniami.',
    'Kiedy chwyciłem klamkę, urwała się.', 'Zostań chwilkę.', 'Ucz swoje dzieci się dzielić.', 'Uczę dzieci matematyki.', 'Czuję się zmęczony.', 'Okazał się miły.', 'Jedzie autobus.',
    'Podoba mi się ta książka.', 'Skończyła się wojna.', 'Śniła mi się szkoła.', 'Brakuje mi pieniędzy.', 'Kłamiesz, prawda?',
  ].forEach(s => assert.equal(found(s).join(', '), '', s));
});

test('a comma left out does not join two clauses', () => {
  ['Nie wiem jaki rozmiar bluzki kupiłeś.', 'Nie wiem o co chodzi.', 'Myślę że masz rację.', 'Nie wiem czy mama jest w domu.', 'Nie wiem jaka praca mi się podoba.'].forEach(s => assert.equal(found(s).join(', '), '', s));
});

test('good Polish that looks odd is left alone', () => {
  [
    'Pokój jest wyposażony w dwa łóżka.', 'Gram w kosza.', 'Ta koszula jest w kratkę.', 'Pisze ołówkiem zamiast długopisem.', 'Kupiłem przewodnik po Warszawie.', 'Kupiłem laptop.', 'Kupiłem laptopa.',
    'Po egzaminie z angielskiego mój brat spał.', 'W dwa tysiące trzecim roku byłem mały.',
    'Od jak dawna tu mieszkasz?', 'Wracam z daleka.', 'Pracuję od rana do późna.', 'Zrobię to po swojemu.', 'Po prostu nie wiem.',
    'Mieszkam tu od ponad pięciu lat.', 'Co to za dom?', 'Ta sukienka jest dla mnie za duża.', 'Jesteś dobry w tenisa?', 'Kup kawę na wynos.',
    'Mówimy sobie na ty.', 'Wyszła za mąż w maju.', 'Nie zrób się gruby.', 'Ile bilet kosztuje?', 'Ile pan ma lat?', 'Oboje rodzice pracują.',
    'Moja siostra i mój brat mieszkają w Krakowie.', 'Gdzieś ty był?', 'Gdyby nie deszcz, poszlibyśmy na spacer.', 'Inni jadą autobusem.',
    'Widziałem ludzi czytających gazety.', 'Nie widziałem, skąd to przyszło.', 'Nie chcę cały czas czekać.', 'W dni robocze wieczorami pracuję.',
    'Klucz, którego szukam, jest mały.', 'Ku temu są dobre powody.', 'W niemieckim słowa są długie.', 'Pięć plus trzy to osiem.', 'Nade wszystko lubię ciszę.',
    'Staram się skończyć pracę.', 'Mam ochotę na lody.', 'Mimo to jadę.', 'Leży na wschód od miasta.', 'To jest w sam raz.', 'Zostałem sam w domu.',
    'Za komunizmu sklepy były puste.', 'Za dawnych czasów było inaczej.', 'Za młodości dużo pływałem.',
    'Ona jest zniesmaczona ludźmi.', 'Został wierny, nawet w tym mieście, ojcu i synowi.', 'Nie ten jest mistrzem, kto dużo mówi.',
  ].forEach(s => assert.equal(found(s).join(', '), '', s));
});

test('mój psa, dwa brat, nie ma nowy samochód: what belongs together changes together', () => {
  Object.entries({
    'Bardzo lubię mój psa.': 'Bardzo lubię mojego psa.',
    'Znam ten człowieka.': 'Znam tego człowieka.',
    'Mam dwa brat.': 'Mam dwóch braci.',
    'Mam dwa siostra.': 'Mam dwie siostry.',
    'Mam dwóch siostry.': 'Mam dwie siostry.',
    'Nie mam dwóch siostry.': 'Nie mam dwóch sióstr.',
    'Nie ma mój klucz.': 'Nie ma mojego klucza.',
    'Rozmawiam z Anną i Tomek.': 'Rozmawiam z Anną i Tomkiem.',
    'Nie jestem lekarz.': 'Nie jestem lekarzem.',
    'Interesuję się malowanie.': 'Interesuję się malowaniem.',
    'Umyj ręce przed jedzenie.': 'Umyj ręce przed jedzeniem.',
  }).forEach(([s, want]) => assert.equal(right(s), want));
  ['Znam ten dom.', 'Pomogłem dwóm siostrom.', 'Kupiłem chleb i masła.', 'Nie ma mojego brata samochodu.', 'Wyszedł przed dom.', 'To nie jest lekarz.'].forEach(s => assert.equal(right(s), s));
});

test('z mamom, Pomagam siostrą, Niema mleka: endings and words that sound alike', () => {
  Object.entries({
    'Idę do kina z mamom.': 'Idę do kina z mamą.',
    'Mieszkam z mojom siostrom.': 'Mieszkam z moją siostrą.',
    'Interesuję się muzykom.': 'Interesuję się muzyką.',
    'Jestem nauczycielkom.': 'Jestem nauczycielką.',
    'Pomagam siostrą.': 'Pomagam siostrze.',
    'Niema mleka.': 'Nie ma mleka.',
    'Niesą w domu.': 'Nie są w domu.',
    'To jest dobrzejszy pomysł.': 'To jest lepszy pomysł.',
  }).forEach(([s, want]) => assert.equal(right(s), want));
  // with kolegą he may have thanked one or many
  assert.deepEqual([...PL.proof(PL.analyze('Dziękuję kolegą.'))[0].now], ['koledze', 'kolegom']);
  ['Ona jest niema.', 'Pomagam im dobrą radą.', 'Woda jest potrzebna roślinom.', 'Woda jest roślinom niezbędna.', 'Kupiłem prezenty siostrom.', 'Byłom na górze.'].forEach(s => assert.equal(right(s), s));
});

test('of two words that could be meant, the one the sentence has room for', () => {
  Object.entries({
    'Króliki jedą marchewki.': 'Króliki jedzą marchewki.',
    'Rodzice jedą do Gdańska.': 'Rodzice jadą do Gdańska.',
    'Mam trzydzieści pięc lat.': 'Mam trzydzieści pięć lat.',
    'Co chciałaś mi powiedzieś?': 'Co chciałaś mi powiedzieć?',
    'Chodzę na basen w koleżanką.': 'Chodzę na basen z koleżanką.',
    'Pojadę tam w tobą.': 'Pojadę tam z tobą.',
  }).forEach(([s, want]) => assert.equal(right(s), want));
});

test('good Polish that looks like a slip', () => {
  const still = s => assert.deepEqual([...PL.proof(PL.analyze(s)).map(f => `${f.x.t} in: ${s}`)], []);
  // za: too, and not behind or for
  ['To za duża odpowiedzialność.', 'To jest za mały stół na osiem osób.', 'Za ciasna ta kurtka!', 'Czy nie za długa ta przerwa?'].forEach(still);
  // the guidebook and the guide, the rota and the graphic designer
  ['Kupiłam dwa przewodniki po Rzymie.', 'Szukam pilota do telewizora, a mamy dwa piloty.', 'Grafiki na maj są już gotowe.', 'Zbieg wpadł w ręce policji.', 'To niezwykły zbieg okoliczności.'].forEach(still);
  ['Kot znikł za płotem.', 'Zadzwoń, a nuż jest w domu.', 'Woda zmienia się w parę, to jest przejście w stan lotny.', 'Kto późno przychodzi, ten sam sobie szkodzi.', 'Opowiedz nam ten żart, a potem powiedz drugi żart.'].forEach(still);
  // what the participle does something to; shaped like a pear; a bracket closes what it opened
  ['Kupiłam preparat odstraszający kleszcze.', 'Z kształtu przypomina gruszkę.', 'Zawiera mleko (razem z laktozą) oraz pochodne soi.', 'W niedzielne popołudnia chodzimy nad rzekę.'].forEach(still);
  // a pawn is a thing or a being. And nobody who writes Tarzan means the genitive of “wallowings”
  ['Przesunęła pionek o dwa pola.', 'Przesunęła pionka o dwa pola.', 'Tarzan mieszkał w dżungli.'].forEach(still);
  // there is no plural of gauze whose genitive could excuse this one
  assert.deepEqual([...PL.proof(PL.analyze('Nie zakręciłam gaz.'))[0].now], ['gazu']);
});

test('the reason fits the sentence it stands under', () => {
  const why = s => PL.proof(PL.analyze(s)).map(f => f.why).join(' | ');
  assert.match(why('Czekam na tramwajem.'), /After \*czekać na\* comes the accusative/);
  assert.match(why('Byłam zmęczony.'), /\*byłam\* is said by a woman: \*zmęczona\*/);
  assert.match(why('Jesteś głodne?'), /\*głodny\* for a man, \*głodna\* for a woman/);
  assert.match(why('Moja mama jest zmęczony.'), /said of \*mama\*: feminine/);
  assert.match(why('Dziękuję za nowa kurtka.'), /After \*dziękować za\*/);
});

test('tych studenci: the word before the noun shows which case it should be in', () => {
  assert.equal(right('Znam tych studenci.'), 'Znam tych studentów.');
  assert.equal(right('Lubię tego pies.'), 'Lubię tego psa.');
  assert.equal(right('Rozmawiam z tymi ludzie.'), 'Rozmawiam z tymi ludźmi.');
  assert.equal(right('Moja siostra lubi tę piosenka.'), 'Moja siostra lubi tę piosenkę.');
  // but tego, tym, tym may stand alone, with somebody new after them
  ['Do tego pies szczeka.', 'Z tym student miał kłopot.', 'Nie powiedział tego lekarz.', 'Po tym lekarz wyszedł.', 'Przez to dziewczyna płacze.', 'Nie lubi tego moja siostra.'].forEach(s => assert.equal(right(s), s));
});

test('te chłopaki: a plural that men share with things', () => {
  ['Znam te chłopaki.', 'Znam tych chłopaków.', 'Widziałem świry i dupki.', 'Moje chłopaki poszły spać.', 'Mam dwa wnuki.'].forEach(s => assert.equal(right(s), s));
  assert.equal(right('Mam dwa bracia.'), 'Mam dwóch braci.');
});

test('a second thing with its adjective takes the case of the first', () => {
  assert.equal(right('Mam starszy brat i młodsza siostra.'), 'Mam starszego brata i młodszą siostrę.');
  assert.equal(right('Rozmawiam z miłym panem i młoda kobieta.'), 'Rozmawiam z miłym panem i młodą kobietą.');
  assert.equal(right('Idę do sklepu i apteka.'), 'Idę do sklepu i apteki.');
  assert.deepEqual([...found('Poproszę kawę z mlekiem i woda.')], ['woda→wodą/wodę']);
  ['Lubię kawę i mój brat też.', 'Mam kota i duży pies szczeka.', 'Mam nową pracę i dobry nastrój.', 'Nie piję kawy i moja żona też nie.',
    'Do domu wszedł chłopak z kotem i dziewczyna.', 'Został mi chleb z masłem i mała herbata.', 'Albo ty masz rację, albo twoja siostra.'].forEach(s => assert.equal(right(s), s));
});

test('verbs that never go without się have their own rule, their own table and their own pieces', () => {
  const a = PL.analyze('Boję się psów.'), x = a.tokens[0];
  assert.equal(PL.whyOf(x).form, 'PRES:isz');
  assert.equal(PL.cardFrom(a, x).cue, 'bać się');
  assert.equal(PL.lexOf('stać się').lemma, 'stać się');      // to become, not to stand
  assert.equal(PL.lexOf('uczyć się').lemma, 'uczyć');
  const it = PL.ITEMS.find(y => y.lemma === 'bać się' && y.type === 'cloze');
  assert.ok(PL.cardParts(it).some(p => p.r === 'end'));
});
