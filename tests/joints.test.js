// How a sentence hangs together: who a który stands for, what stands in for a whole sentence, whose swój is (joints.js).
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { PL } = require('../tools/load').content();

const read = text => PL.analyze(text).tokens.filter(x => x.readings);
const cell = x => { const r = x.readings[0]; return r.slot || r.key || r.kind; };
const word = (text, w) => read(text).find(x => PL.norm(x.t) === PL.norm(w));
const lines = list => list.join('\n');

test('który: which noun it stands for, and the form its own half asks for', () => {
  const cases = [
    ['To jest ta kobieta, która mieszka obok.', 'która', 'f.NOM', 'kobieta'],
    ['Gdzie jest książka, którą czytałam?', 'którą', 'f.ACC', 'książka'],
    ['To jest film, o którym ci mówiłem.', 'którym', 'm.LOC', 'film'],
    ['Ludzie, którzy tu mieszkają, są bardzo mili.', 'którzy', 'v.NOM', 'Ludzie'],
    ['Mam przyjaciela, którego znam od dziecka.', 'którego', 'm.ACC', 'przyjaciela'],
    ['Książki, których szukasz, stoją na półce.', 'których', 'p.GEN', 'Książki'],
    ['Kobieta, której pomogliśmy, przyniosła nam ciasto.', 'której', 'f.DAT', 'Kobieta'],
    ['Dzieci, które bawią się na podwórku, chodzą do szkoły.', 'które', 'p.NOM', 'Dzieci'],
    ['Pożar, z powodu którego zamknięto drogę, już ugaszono.', 'którego', 'm.GEN', 'Pożar'],
  ];
  assert.equal(lines(cases.map(([s, w]) => { const x = word(s, w); return `${w} ${cell(x)} ${x.stands ? x.stands.to.map(y => y.t).join('+') : '-'}`; })), lines(cases.map(([, w, c, to]) => `${w} ${c} ${to}`)));
});

test('który says whose, and says so in the row under the word', () => {
  const x = word('Kobieta, której syn gra w piłkę, mieszka obok nas.', 'której');
  assert.equal(x.stands.whose.t, 'syn');
  assert.equal(cell(x), 'f.GEN');
  assert.equal(x.root, 'whose');
  assert.match(x.joint.why, /\*Kobieta\*.*whose \*syn\*/);
});

test('a question with który stands for nothing', () => {
  ['Który chcesz?', 'Nie wiem, który wybrać.', 'O której przyjdziesz?', 'Powiedz mi, która jest godzina.'].forEach(s => assert.ok(!read(s).some(x => x.stands), s));
});

test('swój points back to the subject', () => {
  const owner = (s, w) => { const j = word(s, w).joint; return j ? j.why : ''; };
  assert.match(owner('Marek bardzo kocha swoją żonę.', 'swoją'), /\*Marek\*.*“his”/);
  assert.match(owner('Anna mieszka ze swoim bratem.', 'swoim'), /\*Anna\*.*“her”/);
  assert.match(owner('Zadzwoń do swoich rodziców.', 'swoich'), /“your”/);
  assert.match(owner('Nie mogę znaleźć swoich okularów.', 'swoich'), /“my”/);
});

test('each joint names its rule', () => {
  const rule = (s, w) => { const x = word(s, w); return x.joint ? x.joint.rule : '-'; };
  const cases = [
    ['Zależy mi na tym, żebyś był szczęśliwy.', 'tym', 'SEN:to-ze'], ['Chcę, żebyś został z nami.', 'żebyś', 'SEN:zeby'], ['Chcę już wyjść.', 'wyjść', 'SEN:zeby'],
    ['Powiedziała, że jest zmęczona.', 'jest', 'SEN:said'], ['Niech pani usiądzie.', 'Niech', 'SEN:niech'], ['Trzeba kupić mleko.', 'Trzeba', 'SEN:trzeba'], ['Tu nie wolno palić.', 'wolno', 'SEN:trzeba'],
    ['Marek jest starszy od brata.', 'od', 'SEN:than'], ['Im dłużej czekam, tym bardziej się denerwuję.', 'Im', 'SEN:than'], ['Ten list został napisany w nocy.', 'napisany', 'SEN:passive'],
    ['Mam dużo do zrobienia.', 'zrobienia', 'SEN:vn'], ['Gotowanie zupy trwa godzinę.', 'zupy', 'SEN:vn'], ['Zadzwonię, kiedy znajdę klucze.', 'znajdę', 'SEN:when'],
    ['Gdybym miał czas, poszedłbym z wami.', 'Gdybym', 'SEN:gdyby'], ['Obiad ugotowała babcia.', 'babcia', 'SEN:order'],
  ];
  const got = cases.map(([s, w, want]) => { const all = read(s).filter(x => x.joint).map(x => `${x.t}:${x.joint.rule}`); return `${s} ${w} ${rule(s, w) === want || all.some(j => j.endsWith(want)) ? want : all.join() || '-'}`; });
  assert.equal(lines(got), lines(cases.map(([s, w, want]) => `${s} ${w} ${want}`)));
});

test('what a joint says fits its sentence', () => {
  const cases = [      // sentence, word, what must be said there ('' for nothing), found by the reviewers
    ['Szczerze mówiąc, nie wiem.', 'mówiąc', /set phrase/], ['Sądząc po akcencie, jest z Czech.', 'Sądząc', /set phrase/], ['Wyszła, nie mówiąc ani słowa.', 'mówiąc', /subject of \*wyszła\*/], ['Uśmiechnęła się, myśląc o wakacjach.', 'myśląc', /subject of \*uśmiechnęła się\*/],
    ['Patrząc z góry, dom wygląda jak pudełko.', 'Patrząc', /isn’t \*dom\* that looks/], ['Patrząc w okno, Anna piła kawę.', 'Patrząc', /subject of \*piła\*/],
    ['Przyszedł brat, a potem siostra.', 'a', /and then/], ['Lubię herbatę, a on woli kawę.', 'a', /side by side/], ['Prosiłam, a on i tak wyszedł.', 'a', /all the same/], ['Dopiero wstałem, a już jestem zmęczony.', 'a', /already/],
    ['Jeśli chodzi o mnie, wolę kawę.', 'Jeśli', /as for/], ['Jeśli zdążysz, kup chleb.', 'Jeśli', /\*zdążysz\* is in the future/], ['Gdybym miał czas, poszedłbym z wami.', 'Gdybym', /only imagined.*other half/],
    ['Niech pan usiądzie.', 'Niech', /somebody.*“he, she”/], ['Niech państwo usiądą.', 'Niech', /people.*“they”/], ['Niech żyje król!', 'Niech', /^A wish: may \*król\*/], ['Niech dzieci poczekają.', 'Niech', /let \*dzieci\*/],
    ['Ani ja, ani on.', 'Ani', /neither … nor$/], ['Nie mam ani brata, ani siostry.', 'ani', /denied as well/],
    ['Książka zostanie wydana wiosną.', 'wydana', /what will be done/], ['Dom był budowany dwa lata.', 'budowany', /went on for a time/], ['Okno było otwarte.', 'otwarte', /how things were/], ['Jesteś bardzo otwarta.', 'otwarta', ''],
    ['Jest wyższy niż myślałem.', 'niż', /whole sentence/], ['Lepiej zapytać niż zgadywać.', 'niż', /between two infinitives/], ['Jest starszy niż ja.', 'niż', /as it would be by itself/],
    ['Co masz do stracenia?', 'stracenia', /to be done/], ['Nie mogę się przyzwyczaić do wstawania.', 'wstawania', ''], ['Broni się przed wydaniem pieniędzy.', 'wydaniem', ''],
    ['Zadzwoń, gdy tylko dojedziesz.', 'gdy', /as soon as/], ['Kiedy się spotkają, zawsze się kłócą.', 'Kiedy', /each single time/], ['Trudno przewidzieć, kiedy wróci.', 'kiedy', ''],
    ['Gdy tylko usiądę, dzwoni telefon.', 'Gdy', /again and again/], ['Kiedy dorośnie, może zostać lekarzem.', 'Kiedy', /in the future/], ['Oddam ci, jak dostanę wypłatę.', 'jak', /“when, if”.*in the future/], ['Nie wiem, jak to zrobię.', 'jak', ''],
    ['Tylko żebyś nie zapomniał!', 'żebyś', /mind you don’t/], ['Żeby tylko nie padało!', 'Żeby', /if only/], ['Miałem nadzieję, że przyjdziesz.', 'przyjdziesz', /“would”/],
  ];
  const wrong = cases.map(([s, w, want]) => [s, (word(s, w).joint || { why: '' }).why, want]).filter(([, why, want]) => (want ? !want.test(why) : why));
  assert.equal(lines(wrong.map(([s, why]) => `${s} ${why || '(nothing)'}`)), '');
});

test('nearly every card about how sentences hold together says what holds this one', () => {
  const all = PL.ITEMS.filter(it => it.type === 'cloze' && it.hand && /^SEN:/.test(it.rule)), silent = all.filter(it => !PL.jointIn(it));
  assert.ok(all.length > 200 && silent.length <= 8, `${silent.length} of ${all.length}: ${silent.map(it => it.pre + it.a + it.post).join(' ')}`);
});

test('the object may come first', () => {
  const [obiad, , babcia] = read('Obiad ugotowała babcia.');
  assert.deepEqual([cell(obiad), cell(babcia)], ['sg.ACC', 'sg.NOM']);
});

test('the proofreader: a który that agrees with no noun, or has the wrong case', () => {
  const found = s => PL.proof(PL.analyze(s)).map(f => `${f.kind} ${f.x.t} → ${f.now}`).join();
  assert.equal(found('To jest film, która mi się podoba.'), 'which która → który');
  assert.match(found('Kobieta, który mieszka obok, jest miła.'), /^which który → która/);
  assert.match(found('To jest film, którego widziałem wczoraj.'), /^which którego → który/);
  ['To jest film, który widziałem wczoraj.', 'Nie wiem, której szukasz.', 'Mam znajomego, z którym gram w szachy.', 'Nie miało znaczenia, który wybrał.'].forEach(s => assert.equal(found(s), '', s));
});

test('a card of the section can say what its word is tied to', () => {
  const cards = PL.ITEMS.filter(it => /^SEN:/.test(it.rule) && it.type === 'cloze'), without = cards.filter(it => !PL.jointIn(it));
  assert.ok(cards.length > 120 && without.length < cards.length / 12, `${without.length} of ${cards.length}: ${without.map(it => it.pre + it.a + it.post).join(' | ')}`);
  cards.filter(it => it.rule === 'SEN:ktory').forEach(it => assert.ok(PL.jointIn(it).stands.to.length, it.id));
  cards.forEach(it => { const j = PL.jointIn(it); if (j) assert.ok(!/undefined|null|NaN|\*\*|\.$/.test(j.why), j.why); });
});

test('the preposition says again what the prefix has said', () => {
  const said = (s, w) => { const x = word(s, w); return x.joint && /^ROAD:/.test(x.joint.rule) ? `${x.joint.rule} ${/the \*(\p{L}+)-\*/u.exec(x.joint.why)[1]}` : '-'; };
  const cases = [
    ['Odszedł od okna.', 'od', 'ROAD:go od'], ['Wyszliśmy z kina.', 'z', 'ROAD:go wy'], ['Weszła do kuchni.', 'do', 'ROAD:go w'], ['Kot wszedł na dach.', 'na', 'ROAD:go w'],
    ['Nie da się przejść przez to błoto.', 'przez', 'ROAD:go prze'], ['Jabłko spadło z drzewa.', 'z', 'ROAD:mind s'], ['Podeszłam do okna.', 'do', 'ROAD:go pod'],
    ['Zdjęła okulary z nosa.', 'z', 'ROAD:put z'], ['Przysuń krzesło do stołu.', 'do', 'ROAD:put przy'], ['Odwiąż łódkę od pomostu.', 'od', 'ROAD:put od'],
    ['Nie mogę się przyzwyczaić do hałasu.', 'do', 'ROAD:mind przy'], ['Trudno odróżnić kruka od wrony.', 'od', 'ROAD:mind od'], ['Doszliśmy do wniosku, że to za drogo.', 'do', 'ROAD:go do'],
    // the prefix has nothing to do with these
    ['Zdał egzamin z fizyki.', 'z', '-'], ['Doniczka spadła z powodu wiatru.', 'z', '-'], ['Przynieś coś do picia.', 'do', '-'], ['Wyglądasz jak każdy z nas.', 'z', '-'], ['Odpoczywam od poniedziałku.', 'od', '-'],
    ['Wstąpił na uniwersytet.', 'na', '-'], ['Wyszła z bratem.', 'z', '-'], ['Zrezygnowałam z pracy.', 'z', '-'],
  ];
  assert.equal(lines(cases.map(([s, w]) => `${s} ${said(s, w)}`)), lines(cases.map(([s, , want]) => `${s} ${want}`)));
});

test('and in English it is what an Englishman would say', () => {
  const says = (s, w) => { const x = word(s, w); return x.joint && /^ROAD:/.test(x.joint.rule) ? x.joint.why.replace(/^.*: /, '') : '-'; };
  const cases = [
    ['Wpadnij do mnie jutro.', 'do', 'in, to somebody’s place'], ['Wpadł do biura.', 'do', 'into'], ['Wpadłam na dawnego sąsiada.', 'na', 'into (by chance)'], ['Wpadł na genialny pomysł.', 'na', 'on, upon (an idea hits you)'],
    ['Wniósł walizkę na drugie piętro.', 'na', 'up to'], ['Kot wszedł na drzewo.', 'na', 'up'], ['Dołączę do was później.', 'do', 'to'], ['Dojechaliśmy do granicy.', 'do', 'to, as far as'],
    ['Palenie wpływa na zdrowie.', 'na', 'on'], ['Włamali się na mój komputer.', 'na', 'into'], ['Podrzucę cię do domu.', 'do', 'to'], ['Wpatrywał się w ekran.', 'w', 'at'],
    ['Trudno odróżnić kruka od wrony.', 'od', 'from'], ['Odsuń się od okna.', 'od', 'away from'],
    // two that only look alike
    ['Nie nadaje się na nauczyciela.', 'na', '-'], ['Nakrzyczała na syna.', 'na', '-'], ['Nie wyśmiewaj się z niego!', 'z', '-'],
  ];
  assert.equal(lines(cases.map(([s, w]) => `${s} ${says(s, w)}`)), lines(cases.map(([s, , want]) => `${s} ${want}`)));
});

test('the cards about prefix and preposition say so as well, whichever half was asked for', () => {
  const why = s => { const it = PL.ITEMS.find(y => /^ROAD:/.test(y.rule) && y.type === 'cloze' && y.pre + y.a + y.post === s); assert.ok(it, s); return (PL.jointIn(it) || {}).why; };
  assert.equal(why('Odejdź od drzwi, chcę wyjść!'), '*od* goes with the *od-* of *odejdź*: away from');
  assert.equal(why('Wyjdź z wanny, woda już zimna!'), '*z* goes with the *wy-* of *wyjdź*: out of, from');
  const of = PL.ITEMS.filter(it => /^ROAD:/.test(it.rule) && it.type === 'cloze'), some = of.filter(it => PL.jointIn(it));
  assert.ok(some.length / of.length > 0.8, `${some.length} of ${of.length}`);
});
