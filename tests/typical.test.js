// Mistakes that follow a pattern (js/typical.js): each must be found and put right, and good Polish that looks like it left alone.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const right = s => PL.putRight(s).map(p => p.t).join('');
const pairs = list => Object.entries(list).forEach(([s, want]) => assert.equal(right(s), want));
const fine = list => list.forEach(s => assert.equal(right(s), s));

test('two verbs in a row', () => {
  pairs({
    'Muszę kupuję mleko.': 'Muszę kupić mleko.',
    'Chcemy idziemy na plażę.': 'Chcemy iść na plażę.',
    'Jestem uczę się polskiego.': 'Uczę się polskiego.',
    'Moja ciocia jest pracuje w banku.': 'Moja ciocia pracuje w banku.',
    'Jutro będę napisać list.': 'Jutro napiszę list.',
    'Będę zadzwonić do ciebie wieczorem.': 'Zadzwonię do ciebie wieczorem.',
    'Nie będę tego zjeść.': 'Nie zjem tego.',
    'Będę codziennie napisać jedną stronę.': 'Będę codziennie pisać jedną stronę.',
    'W sobotę będziemy zrobimy porządek.': 'W sobotę zrobimy porządek.',
    'Jutro będę pracuję do piątej.': 'Jutro będę pracować do piątej.',
    'Zaczęłam przeczytać tę książkę.': 'Zaczęłam czytać tę książkę.',
    'Idę śpię.': 'Idę spać.',
    'Trzeba kupię chleb.': 'Trzeba kupić chleb.',
    'Kocham spaceruję po lesie.': 'Kocham spacerować po lesie.',
  });
  fine(['Jeśli chcesz, idź.', 'Kto chce, może iść z nami.', 'Będę musiała zadzwonić do szefa.', 'Będzie padać przez cały tydzień.', 'Lepiej będzie zrobić to jutro.', 'Idę, bo muszę.', 'Trzeba przyznać, że ma rację.', 'Chcę zacząć od jutra.', 'Będę chciał kupić chleb.', 'Będziemy zmuszeni sprzedać auto.']);
});

test('nobody, nothing and never keep their nie', () => {
  pairs({ 'Nikt zna odpowiedź.': 'Nikt nie zna odpowiedzi.', 'Nigdy piję kawy.': 'Nigdy nie piję kawy.', 'Nic rozumiem.': 'Nic nie rozumiem.', 'On ma nic.': 'On nie ma nic.' });
  fine(['Nikt mi nie pomógł.', 'To jest nic.', 'Pojawił się znikąd.', 'Lepiej późno niż nigdy.', 'Zdało się to na nic.', 'Odszedł bez niczego.', 'Nic dziwnego, że się spóźnił.', 'Był wesoły jak nigdy.']);
});

test('żeby, and what somebody wants', () => {
  pairs({ 'Mama chce, żeby Tomek sprząta pokój.': 'Mama chce, żeby Tomek sprzątał pokój.', 'Chcę, że zadzwonisz do babci.': 'Chcę, żebyś zadzwonił do babci.' });
  fine(['Czy aby na pewno masz klucze?', 'Powiedz mu, żeby zadzwonił.', 'Przyszedłem, żeby ci pomóc.', 'Wiem, że zadzwonisz.', 'Chcę wiedzieć, że mnie słyszysz.']);
});

test('numbers, ages and hours', () => {
  pairs({
    'Jestem trzydzieści lat.': 'Mam trzydzieści lat.',
    'Moja córka jest 8 lat.': 'Moja córka ma 8 lat.',
    'Mam 45 lata.': 'Mam 45 lat.',
    'Kupiłam 3 biletów.': 'Kupiłam 3 bilety.',
    'Zjadłem 6 kanapki.': 'Zjadłem 6 kanapek.',
    'Dziś jest 3 maj.': 'Dziś jest 3 maja.',
    'Wstaję o siedem.': 'Wstaję o siódmej.',
  });
  fine(['Od 2 lat uczę się polskiego.', 'Nie mam 2 biletów.', 'Dziecko w wieku 4 lat już mówi.', 'Otwórz książkę na stronie 5.', 'Mieszkam na 3 piętrze.', 'Czekałem 1,5 godziny.', 'Przyjechał 5 maja.', 'Spóźnił się o pięć minut.', 'Jest pięć po ósmej.', 'Mam 32 lata.', 'Mam 22 studentów.']);
});

test('languages', () => {
  pairs({ 'Mówię po fiński.': 'Mówię po fińsku.', 'Mówimy polsku w domu.': 'Mówimy po polsku w domu.', 'Uczę się niemiecki.': 'Uczę się niemieckiego.', 'Mieszkam w Polsku.': 'Mieszkam w Polsce.' });
  fine(['Mówię po polsku i fińsku.', 'Znam polski i fiński.', 'Uczę się języka polskiego.', 'Po polskim obiedzie śpimy.', 'Los firmy wisi na włosku.', 'Szukam mapy Polski.']);
});

test('this is, who is', () => {
  pairs({ 'Ten jest mój pokój.': 'To jest mój pokój.', 'Kto jest to?': 'Kto to jest?', 'Co jest twoje imię?': 'Jakie jest twoje imię?', 'Mam sąsiada, kto gra na skrzypcach.': 'Mam sąsiada, który gra na skrzypcach.' });
  fine(['Ten jest lepszy.', 'Co to jest?', 'Co jest w tej torbie?', 'Wiem, kto to jest.', 'Zapytaj sąsiada, kto dzwonił.', 'Ten, kto pyta, nie błądzi.']);
});

test('what a verb or an adjective brings along', () => {
  pairs({
    'Czekam tramwaj.': 'Czekam na tramwaj.',
    'Myślę wakacje.': 'Myślę o wakacjach.',
    'Jadę do pracy z pociągiem.': 'Jadę do pracy pociągiem.',
    'Piszę z ołówkiem.': 'Piszę ołówkiem.',
    'Boję ciemności.': 'Boję się ciemności.',
    'Nazywam Marta.': 'Nazywam się Marta.',
    'Czuję źle.': 'Czuję się źle.',
    'Jestem zainteresowana historia.': 'Jestem zainteresowana historią.',
    'Interesuję się muzyka.': 'Interesuję się muzyką.',
  });
  fine(['Czekam godzinę.', 'Czekam na tramwaj.', 'Pomyśl życzenie!', 'Jadę z siostrą.', 'Idę z psem na spacer.', 'Nazywam to szczęściem.', 'Czuję zapach kawy.', 'Dom z bali stoi pod lasem.', 'To miejsce jest zajęte.', 'Jestem ci winna obiad.']);
});

test('to know, much, more, me and cold', () => {
  pairs({
    'Wiem tę piosenkę.': 'Znam tę piosenkę.',
    'Znam, że masz rację.': 'Wiem, że masz rację.',
    'Lubię cię dużo.': 'Lubię cię bardzo.',
    'Ten dom jest bardziej duży.': 'Ten dom jest większy.',
    'Ona jest starsza niż mnie.': 'Ona jest starsza niż ja.',
    'Jest mi zimny.': 'Jest mi zimno.',
    'Jestem zimno.': 'Jest mi zimno.',
    'Jestem bardzo zimny.': 'Jest mi bardzo zimno.',
    'On jest bardziej lepszy ode mnie.': 'On jest lepszy ode mnie.',
    'To jest najbardziej dobra zupa.': 'To jest najlepsza zupa.',
    'Mów bardziej szybko.': 'Mów szybciej.',
  });
  fine(['Wiem o tym dużo.', 'Czyta dużo.', 'Jest bardziej zmęczony niż ja.', 'Wolę ciebie niż ją.', 'On jest zimny.', 'Słowa stają się bardziej jasne.', 'Jest mi miło.', 'Nie jestem zimny ani nieczuły.', 'Biegał bardziej długo niż szybko.', 'Najbardziej lubię zupę.']);
});

test('one speaker, one gender, unless both are offered', () => {
  pairs({ 'Byłem zmęczona.': 'Byłem zmęczony.', 'Wróciłam do domu i zrobiłem kolację.': 'Wróciłam do domu i zrobiłam kolację.' });
  fine(['Byłem/byłam w Krakowie.', 'Zjadłem (zjadłam) obiad.', 'Byłam zmęczona, a on był głodny.']);
});

test('greetings', () => {
  pairs({ 'Dobry dzień!': 'Dzień dobry!', 'Dobra noc!': 'Dobranoc!' });
  fine(['Dzień dobry!', 'Dobry wieczór!', 'Dobry dzień na spacer.', 'Miłego dnia!']);
});

test('się finds its place', () => pairs({ 'Gdzie spotkamy się?': 'Gdzie się spotkamy?', 'Nie się martw.': 'Nie martw się.', 'On nie się uczy.': 'On się nie uczy.' }));

test('numbers have cases too, and what they number goes with them', () => {
  pairs({
    'Czekam tu od dziesięć minut.': 'Czekam tu od dziesięciu minut.',
    'Mieszkam z dwie koleżanki.': 'Mieszkam z dwiema koleżankami.',
    'Rozmawiałam z trzy nowi sąsiedzi.': 'Rozmawiałam z trzema nowymi sąsiadami.',
    'Uczę się od trzydzieści pięć dni.': 'Uczę się od trzydziestu pięciu dni.',
    'Byliśmy w cztery miasta.': 'Byliśmy w czterech miastach.',
    'Zaprosiłem dwa koledzy.': 'Zaprosiłem dwóch kolegów.',
  });
  fine(['Wrócę za około dwie godziny.', 'Czekał z pięć minut.', 'To najlepszy z trzech filmów.', 'Przyszedł po dwóch dniach.', 'Mamy bilety na dwa koncerty.', 'Schudł o dwa kilo.', 'W dwa tysiące trzecim roku byłem mały.']);
});

test('a verb with its own preposition says which case comes after it', () => {
  pairs({ 'Rozmawiamy o pogodę.': 'Rozmawiamy o pogodzie.', 'Poprosiła o pomocy.': 'Poprosiła o pomoc.', 'Rozmawiałem z twojego brata.': 'Rozmawiałem z twoim bratem.', 'Marzę o nowy rower.': 'Marzę o nowym rowerze.' });
  fine(['Po wypadku chodził o kulach.', 'Rozmawiałam z jedną z sióstr.', 'Powiedział o jedno zdanie za dużo.', 'Opowiedz mi, proszę, o wakacjach.', 'Czekam na przystanku na autobus.']);
});

test('chłopaki and dzieciaki go with the words for things', () => {
  pairs({ 'Ci dzieciaki są głośne.': 'Te dzieciaki są głośne.', 'Te studenci są zmęczeni.': 'Ci studenci są zmęczeni.' });
  fine(['Te dzieciaki są głośne.', 'Chłopaki poszli na mecz.', 'Chłopaki poszły na mecz.', 'Moje wnuki mieszkają daleko.', 'Te anioły są z drewna.']);
});

test('more than, as much as, and what it is like outside', () => {
  pairs({
    'Moja siostra jest wyższa jak ja.': 'Moja siostra jest wyższa niż ja.',
    'Biegam szybciej jak mój brat.': 'Biegam szybciej niż mój brat.',
    'Nasz dom jest stary niż wasz.': 'Nasz dom jest starszy niż wasz.',
    'Ona pływa dobrze niż ja.': 'Ona pływa lepiej niż ja.',
    'Na dworze jest zimny.': 'Na dworze jest zimno.',
    'Dzisiaj jest bardzo ciepły.': 'Dzisiaj jest bardzo ciepło.',
    'W piwnicy było ciemny.': 'W piwnicy było ciemno.',
  });
  fine(['Jest tak wysoka jak ja.', 'Wracaj jak najszybciej!', 'Nic nie jest gorsze jak nuda.', 'Dzień był ciepły.', 'Ten listopad jest wyjątkowo zimny.', 'Wczoraj wieczór był chłodny.', 'Wolę raczej stary dom niż nowy.', 'Obiad jest jeszcze ciepły.']);
});

test('an hour, a tool and a wished-for person each have their form', () => {
  pairs({
    'Wstaję o siódmy.': 'Wstaję o siódmej.',
    'Piszę ołówek.': 'Piszę ołówkiem.',
    'Kroję nóż.': 'Kroję nożem.',
    'Chcę, żeby przyjdziesz wcześniej.': 'Chcę, żebyś przyszedł wcześniej.',
  });
  fine(['Myślałem o siódmym rozdziale.', 'Jem łyżkę zupy.', 'Kupiłem długopis.', 'Chcę, żebyś przyszła.']);
});

test('the reason names the very hour, month and person', () => {
  const why = s => PL.proof(PL.analyze(s)).map(f => f.why).join(' | ');
  assert.match(why('Jest już dziesięć.'), /“the tenth”: \*jest dziesiąta\*/);
  assert.match(why('Zaczynamy o osiem.'), /“at the eighth”: \*o ósmej\*/);
  assert.match(why('Dziś jest 6 grudzień.'), /“of December”: \*6 grudnia\*/);
  assert.match(why('Mój syn jest 12 lat.'), /\*ma 12 lat\*/);
  assert.match(why('Nie znam mu.'), /\*nie\* turns that into the genitive/);
  assert.match(why('Znam mu.'), /\*znać\* wants the accusative: \*go\*/);
  assert.match(why('Czy możesz mnie pomóc?'), /\*mnie\* is the long form/);
  assert.match(why('Wczoraj spotkałem z Olą.'), /With \*z\* and somebody it is \*spotkać się\*/);
  assert.match(why('Wczoraj jadę do babci.'), /For one trip there it is \*pojechać\*/);
  assert.match(why('Nazywam Ewa.'), /\*mam na imię Ewa\*/);
});
