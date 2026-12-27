// Sentences whose every form exists and which Polish says with other words (js/wording.js): each must be put right,
// and good Polish that looks like it left alone.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const right = s => PL.putRight(s).map(p => p.t).join('');
const pairs = list => assert.equal(Object.keys(list).map(right).join('\n'), Object.values(list).join('\n'));
const fine = list => assert.equal(list.map(right).join('\n'), list.join('\n'));

test('where to, and where', () => {
  pairs({
    'Idę do lotniska.': 'Idę na lotnisko.',
    'Jutro jedziemy do Węgier.': 'Jutro jedziemy na Węgry.',
    'Idziemy na kino.': 'Idziemy do kina.',
    'Jadę w Gdańsk.': 'Jadę do Gdańska.',
    'Ona mieszka na Warszawie.': 'Ona mieszka w Warszawie.',
    'Czekamy w przystanku.': 'Czekamy na przystanku.',
    'Jadę Kraków.': 'Jadę do Krakowa.',
    'Mieszkam Poznań.': 'Mieszkam w Poznaniu.',
    'W lipcu pójdziemy do Hiszpanii.': 'W lipcu pojedziemy do Hiszpanii.',
    'Pojechaliśmy tam przez pociąg.': 'Pojechaliśmy tam pociągiem.',
    'Kot do zwierzę.': 'Kot to zwierzę.',
  });
  fine(['Autobus jedzie do dworca.', 'Idziemy na pocztę, a potem do banku.', 'Film leci w kinie od piątku.', 'Jak ci idzie w szkole?', 'Pielgrzymi szli do Częstochowy pieszo.', 'Przejechaliśmy przez most.', 'Wracam z pracy na piechotę.', 'Mieszkam na wsi.', 'Byliśmy na Mazurach.', 'Klucz do domu mam w kieszeni.']);
});

test('an island, a website and a university are no towns', () => {
  pairs({ 'Mieszkam na Berlinie.': 'Mieszkam w Berlinie.', 'Byliśmy w Majorce.': 'Byliśmy na Majorce.' });
  fine(['Ona jest teraz na Majorce.', 'Jesteś na Facebooku?', 'Był na drugim roku na Harvardzie.', 'Chodziła do Harvardu.', 'Byliśmy na Jamajce i na Haiti.', 'Kąpali się w Bugu.', 'Jaki jest twój adres e-mail?', 'Stąd nazwa stawonogi.']);
});

test('the right partner for a verb', () => {
  pairs({
    'Czekam dla ciebie od rana.': 'Czekam na ciebie od rana.',
    'Szukam dla moich okularów.': 'Szukam moich okularów.',
    'Słucham do radia.': 'Słucham radia.',
    'Boję się od psów.': 'Boję się psów.',
    'Myślę na ciebie.': 'Myślę o tobie.',
    'Rozmawiałam do sąsiadki.': 'Rozmawiałam z sąsiadką.',
    'Kuba zakochał się z Olą.': 'Kuba zakochał się w Oli.',
    'Jestem dumna o córkę.': 'Jestem dumna z córki.',
    'Zadzwoń mi wieczorem.': 'Zadzwoń do mnie wieczorem.',
    'Pomagam do babci.': 'Pomagam babci.',
    'Kupiłam prezent do taty.': 'Kupiłam prezent dla taty.',
    'Ola wyszła za mąż z Finem.': 'Ola wyszła za mąż za Fina.',
    'Gram piłkę co sobotę.': 'Gram w piłkę co sobotę.',
    'Mój syn gra gitarę.': 'Mój syn gra na gitarze.',
  });
  fine(['Zapłaciłem za ciebie i dla ciebie zamówiłem kawę.', 'Bardzo mi na tobie zależy.', 'Zastanawiam się nad zmianą pracy.', 'Czekam do piątku.', 'Szukam prezentu dla mamy.', 'Gram ostatnio codziennie.', 'Czym się zajmujesz w pracy?', 'Mam prezent dla ciebie.', 'Na początku bałem się wszystkiego.', 'Prosiła mnie o radę.']);
});

test('whom: me, you and him in the right case', () => {
  pairs({
    'Bardzo ci lubię.': 'Bardzo cię lubię.',
    'Nie go znam.': 'Nie znam go.',
    'Nie się boję.': 'Nie boję się.',
    'Boli mi głowa.': 'Boli mnie głowa.',
    'Dziękuję cię za wszystko.': 'Dziękuję ci za wszystko.',
    'Możesz mnie pomóc?': 'Możesz mi pomóc?',
    'Nie rozumiem to.': 'Nie rozumiem tego.',
    'Jesteśmy Polacy.': 'Jesteśmy Polakami.',
    'Pytam mojemu bratu.': 'Pytam mojego brata.',
    'Nie lubię mojemu szefowi.': 'Nie lubię mojego szefa.',
    'Pracuję jako kelnerem.': 'Pracuję jako kelner.',
    'W domu nie ma nikt.': 'W domu nie ma nikogo.',
  });
  fine(['Budzi mi dzieci.', 'Mama ci zaprosi gości.', 'Nie jej szukam.', 'Nie mnie to oceniać.', 'Pomógł jej, a nie mnie.', 'To mi się podoba.', 'Mnie to nie dziwi.', 'Kup mi chleb.', 'Nikt tego nie ma.', 'Nie wiem, to trudne pytanie.', 'Jest teraz sławnym aktorem.']);
});

test('verbs that Polish uses otherwise than English', () => {
  pairs({
    'Musimy zrobić decyzję.': 'Musimy podjąć decyzję.',
    'Zrobiłam zły egzamin.': 'Egzamin źle mi poszedł.',
    'Wzięliśmy dużo zdjęć.': 'Zrobiliśmy dużo zdjęć.',
    'Patrzę telewizję.': 'Oglądam telewizję.',
    'Dzisiaj patrzysz pięknie.': 'Dzisiaj wyglądasz pięknie.',
    'Moja ręka mnie boli.': 'Ręka mnie boli.',
    'Moje oczy bolą.': 'Bolą mnie oczy.',
    'To jest dzisiaj ciepło.': 'Jest dzisiaj ciepło.',
    'Jesteśmy pięcioro.': 'Jest nas pięcioro.',
    'Są tu dużo turystów.': 'Jest tu dużo turystów.',
    'Mówisz dobry po polsku.': 'Mówisz dobrze po polsku.',
    'Jesteś racja.': 'Masz rację.',
    'Mieliśmy wspaniały czas nad morzem.': 'Wspaniale się bawiliśmy nad morzem.',
    'Czy mogę mieć rachunek?': 'Czy mogę prosić o rachunek?',
    'Moje imię jest Anna.': 'Mam na imię Anna.',
  });
  fine(['Weź zdjęcie ze sobą.', 'Patrzę na telewizor.', 'Robisz mi zdjęcie?', 'Wydaliśmy na wakacje dużo pieniędzy.', 'To jest zimno, które pamiętam.', 'Zrobiło się ciemno.', 'Oni są dużo starsi.', 'Miejsce jest wolne.', 'Popatrz w lustro.', 'Miałem dobry czas na mecie.', 'Czy mogę mieć psa?', 'Moje imię to Anna.', 'Mam teraz czas.']);
});

test('with się or without', () => {
  pairs({
    'Jak nazywa ta góra?': 'Jak się nazywa ta góra?',
    'O której kończy lekcja?': 'O której się kończy lekcja?',
    'Mój kuzyn ożenił w maju.': 'Mój kuzyn ożenił się w maju.',
    'Spotkałam wczoraj z Olą.': 'Spotkałam się wczoraj z Olą.',
    'Lubię się biegać.': 'Lubię biegać.',
    'Się nudzę.': 'Nudzę się.',
  });
  fine(['Zaczyna padać.', 'Kto zaczyna?', 'Spotkałam wczoraj Olę.', 'Film kończy wielka bitwa.', 'Obudził mnie budzik.', 'Tak się nie robi.', 'Dobrze mi się tu pracuje.', 'Jak nazywasz swojego kota?']);
});

test('hours, dates and how long', () => {
  pairs({
    'Jest już dziewięć.': 'Jest już dziewiąta.',
    'Pracuję od osiem do cztery.': 'Pracuję od ósmej do czwartej.',
    'Wstaję w szóstej.': 'Wstaję o szóstej.',
    'Urodziłam się w 3 marca.': 'Urodziłam się 3 marca.',
    'Uczę się fińskiego dla trzech lat.': 'Uczę się fińskiego od trzech lat.',
    'Jaka jest godzina?': 'Która jest godzina?',
    'Dziś jest piąty maj.': 'Dziś jest piąty maja.',
  });
  fine(['Jest nas dziewięć.', 'Zostało już tylko osiem.', 'Książka dla trzech osób.', 'W marcu urodziła się Ola.', 'Od trzech do pięciu osób.', 'Przyjdź o szóstej.', 'To był pierwszy maj bez śniegu.']);
});

test('tense and aspect', () => {
  pairs({
    'Wczoraj gotuję zupę.': 'Wczoraj gotowałem zupę.',
    'Dwa dni temu jestem u lekarza.': 'Dwa dni temu byłem u lekarza.',
    'Jutro kupiłam nowe buty.': 'Jutro kupię nowe buty.',
    'Codziennie wstanę o siódmej.': 'Codziennie wstaję o siódmej.',
    'Kiedy jestem w Krakowie, odwiedzę ciocię.': 'Kiedy będę w Krakowie, odwiedzę ciocię.',
  });
  fine(['Gdybym wczoraj wiedział, przyszedłbym.', 'Jutro mieliśmy jechać w góry.', 'Od wczoraj boli mnie ząb.', 'Podróż zeszłego lata dobrze wspominam.', 'Kiedy jestem w Krakowie, zawsze odwiedzam ciocię.', 'Raz wstałem o piątej.', 'Pogoda jak zwykle dopisała.', 'Czytałem książkę kupioną wczoraj.']);
});

test('how two halves are joined, and whom you speak to', () => {
  pairs({
    'Myślę, masz rację.': 'Myślę, że masz rację.',
    'Uczę się, dla zdać egzamin.': 'Uczę się, żeby zdać egzamin.',
    'Wyszedł bez pożegnać.': 'Wyszedł bez pożegnania.',
    'Podczas gotowałam, zadzwonił telefon.': 'Kiedy gotowałam, zadzwonił telefon.',
    'Dzień dobry, pan profesor!': 'Dzień dobry, panie profesorze!',
    'Dzień dobry pani Anna!': 'Dzień dobry, pani Anno!',
    'Mamo, kupiłeś chleb?': 'Mamo, kupiłaś chleb?',
    'Wszystkie studenci zdali.': 'Wszyscy studenci zdali.',
  });
  fine(['Myślę, więc jestem.', 'Podczas obiadu zadzwonił telefon.', 'Mam nadzieję, że zdasz.', 'Mamo, znalazłaś klucze?', 'Kochani, byliście wspaniali!', 'Kupiłam wszystkie książki.', 'Dzień dobry, pani doktor!', 'Dziękuję pani Annie!']);
});

test('a wish stands in the genitive', () => {
  pairs({ 'Miłego dzień!': 'Miłego dnia!', 'Udanego wakacje!': 'Udanych wakacji!', 'Szczęśliwy nowy rok!': 'Szczęśliwego nowego roku!', 'Wesoły święta!': 'Wesołych świąt!', 'Smacznego śniadanie!': 'Smacznego śniadania!' });
  fine(['Miłego dnia!', 'Dobry wieczór!', 'Miły wieczór.', 'Smaczny obiad!', 'Miłych snów!', 'Dobra zabawa!', 'Wesołych świąt!']);
});

test('two objects: whom it is for stands in the dative', () => {
  pairs({
    'Dałem siostrę kwiaty.': 'Dałem siostrze kwiaty.',
    'Kupiłem moją mamę prezent.': 'Kupiłem mojej mamie prezent.',
    'Kupiłem prezent mamę.': 'Kupiłem prezent mamie.',
    'Powiedziałem mama prawdę.': 'Powiedziałem mamie prawdę.',
    'Dał nauczycielkę kwiaty.': 'Dał nauczycielce kwiaty.',
    'Nie dałem mu książkę.': 'Nie dałem mu książki.',
  });
  // my brother’s photo, your dictionary, and people who are the object themselves
  fine(['Dałem brata zdjęcie do gazety.', 'Czy mogę pożyczyć pana słownik?', 'Oddałem córkę do przedszkola.', 'Pokazałem siostrę na zdjęciu.', 'Film jest warty uwagi.', 'To jest warte milion.']);
});

test('what you thank for, and to whom you give', () => {
  pairs({
    'Dziękuję za kawą.': 'Dziękuję za kawę.',
    'Dziękuję za pomocą.': 'Dziękuję za pomoc.',
    'Przepraszam za spóźnieniem.': 'Przepraszam za spóźnienie.',
    'Daj to swoim dzieci.': 'Daj to swoim dzieciom.',
    'To odpowiada twoim potrzeby.': 'To odpowiada twoim potrzebom.',
    'Tęsknię dla mamy.': 'Tęsknię za mamą.',
    'Nie mi się podoba.': 'Nie podoba mi się.',
    'Oni są Polacy.': 'Oni są Polakami.',
    'Oszczędzam dla kupić rower.': 'Oszczędzam, żeby kupić rower.',
  });
  fine(['Otworzyłem puszkę za pomocą noża.', 'Stoję za kolegą.', 'Dziękuję za wszystko.', 'Ta książka należy do mnie.', 'Pokaż moim rodzicom zdjęcia.', 'Oni są z Polski.']);
});

test('the verb a noun asks for, and the rule that teaches it', () => {
  pairs({
    'Wzięliśmy ważną decyzję.': 'Podjęliśmy ważną decyzję.',
    'Płacę uwagę na gramatykę.': 'Zwracam uwagę na gramatykę.',
    'Nie odpowiadam telefonu w pracy.': 'Nie odbieram telefonu w pracy.',
    'Prezydent dał przemówienie.': 'Prezydent wygłosił przemówienie.',
    'Zgubiłam cierpliwość.': 'Straciłam cierpliwość.',
    'Zrobili nam wizytę.': 'Złożyli nam wizytę.',
  });
  fine(['Zgubiłem klucze.', 'Zgubiłem pracę domową.', 'Zrobiła szkic przemówienia.', 'Odpowiadam na telefon.', 'Zapłaciłem za wizytę.']);
  assert.equal(PL.proof(PL.analyze('Zrobiliśmy decyzję.'))[0].rule, 'PAIR:hand');
});
