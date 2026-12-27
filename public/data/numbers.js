/* ═══════════════════════════════════════════════════════════════
   data/numbers.js — Numbers: how they are built, and what they do
   to the words around them

   Counting changes the thing counted (rok, lata, lat), the verb
   beside it (czekały, czekało) and the number itself (dwa, dwie,
   dwóch, dwoje). Hours and dates use the ordinals.

   Cards of the type 'read' give a piece of Polish and ask what it
   says. o: the wrong answers, each with the Polish for it, which is
   what the learner gets to see on picking it.
   ═══════════════════════════════════════════════════════════════ */

PL.groups('cases', [
  { id: 'NUM', before: 'LEM', t: 'Numbers', pl: 'liczebniki', pattern: 'numbers',
    intro: 'The part of Polish that Poles themselves apologise for. The numbers are built out of one another, which makes them easy to read. What takes practice is what they do to their neighbours: the thing counted, the verb, and at times the number itself, all change with how many there are.' },
]);

// One table for all of them, on a page of its own (#table/numbers); beside a card, the column it is about.
PL.pattern('numbers', {
  t: 'Numbers', kind: 'grid',
  head: ['', 'on ten: *-naście*', 'tens: *-dzieścia, -dzieści, -dziesiąt*', 'hundreds: *-sta, -set*', 'the …th'],
  rules: [null, 'NUM:build', 'NUM:build', 'NUM:build', 'NUM:ord'],
  rows: [
    ['jeden', 'one', 'jedenaście', 'dziesięć', 'sto', 'pierwszy'],
    ['dwa', 'two', 'dwanaście', 'dwadzieścia', 'dwieście', 'drugi'],
    ['trzy', 'three', 'trzynaście', 'trzydzieści', 'trzysta', 'trzeci'],
    ['cztery', 'four', 'czternaście', 'czterdzieści', 'czterysta', 'czwarty'],
    ['pięć', 'five', 'piętnaście', 'pięćdziesiąt', 'pięćset', 'piąty'],
    ['sześć', 'six', 'szesnaście', 'sześćdziesiąt', 'sześćset', 'szósty'],
    ['siedem', 'seven', 'siedemnaście', 'siedemdziesiąt', 'siedemset', 'siódmy'],
    ['osiem', 'eight', 'osiemnaście', 'osiemdziesiąt', 'osiemset', 'ósmy'],
    ['dziewięć', 'nine', 'dziewiętnaście', 'dziewięćdziesiąt', 'dziewięćset', 'dziewiąty'],
    ['kilka', 'a few', 'kilkanaście', 'kilkadziesiąt', 'kilkaset', ''],
  ],
  note: 'Then *tysiąc* (1,000) and *milion*, which are ordinary nouns: *dwa tysiące, pięć tysięcy, dwa miliony, pięć milionów*. Bigger numbers are said one after the other, without “and”: 1,234 is *tysiąc dwieście trzydzieści cztery*.',
});
PL.pattern('num-form', {
  t: 'How many there are decides the form', kind: 'list', en: true,
  rows: [
    ['1', '*jeden kot, jedna lampa, jedno jajko*'],
    ['2, 3, 4', '*dwa koty, trzy lampy, cztery jajka*'],
    ['5 and up', '*pięć kotów, dziesięć lamp, sto jajek*'],
    ['12, 13, 14', '*dwanaście kotów, trzynaście lamp*: with the big ones'],
    ['22, 33, 104', '*dwadzieścia dwa koty, sto cztery jajka*: the last word counts'],
    ['21, 31, 101', '*dwadzieścia jeden kotów*: with the big ones, and *jeden* never changes'],
  ],
});
PL.pattern('num-two', {
  t: 'Two of what?', kind: 'list', en: true,
  rows: [
    ['*dwa*', 'masculine and neuter: *dwa koty, dwa jajka*'],
    ['*dwie*', 'feminine: *dwie lampy, dwie noce*'],
    ['*dwóch*', 'men: *dwóch aktorów*; also *dwaj aktorzy*, mostly in writing'],
    ['*dwoje*', 'children, young animals, a man and a woman: *dwoje kociąt, dwoje turystów*'],
    ['3 and 4', '*trzy, cztery* for all things; men *trzech, czterech*; children *troje, czworo*'],
  ],
  note: 'Some words that only have a plural are counted with *dwoje* too: *dwoje drzwi, troje skrzypiec*. Trousers, glasses and scissors come in pairs: *dwie pary spodni*.',
});
PL.pattern('num-verb', {
  t: 'What the verb does', kind: 'list', en: true,
  rows: [
    ['2, 3, 4, also 22, 33 …', '*Dwa ptaki śpiewają. Dwa ptaki śpiewały.*'],
    ['5 and up', '*Pięć ptaków śpiewa. Pięć ptaków śpiewało.*'],
    ['men and children, from 2 up', '*Dwóch aktorów śpiewa. Dwoje dzieci śpiewało.*'],
    ['*kilka, wiele, dużo*', '*Kilka ptaków śpiewa. Wiele ptaków śpiewało.*'],
  ],
});
PL.pattern('num-hour', {
  t: 'Telling the time', kind: 'list', en: true,
  rows: [
    ['it is six', '*Jest szósta.*'],
    ['at, from, after six', '*o szóstej, od szóstej, po szóstej*'],
    ['before, by six', '*przed szóstą, na szóstą*'],
    ['half past five', '*wpół do szóstej*: half “to” six'],
    ['five to six', '*za pięć szósta*: “in five, six”'],
    ['five past six', '*pięć po szóstej*'],
    ['18:00', '*osiemnasta*, or *szósta wieczorem*'],
  ],
});
PL.pattern('num-date', {
  t: 'Days and years', kind: 'list', en: true,
  rows: [
    ['it is …', '*Dziś jest drugi czerwca.*'],
    ['on …', '*Przyjeżdżam drugiego czerwca.*'],
    ['from … to …', '*od drugiego do ósmego czerwca*'],
    ['in 1998', '*w tysiąc dziewięćset dziewięćdziesiątym ósmym roku*'],
    ['in 2026', '*w dwa tysiące dwudziestym szóstym roku*'],
  ],
});
PL.pattern('num-case', {
  t: 'Numbers with endings', kind: 'list', en: true,
  rows: [
    ['of, for, from, about, in', '*dwóch, trzech, czterech, pięciu, sześciu, dwudziestu, stu*'],
    ['to', '*dwóm, trzem, czterem, pięciu, sześciu, dwudziestu, stu*'],
    ['with', '*dwoma, trzema, czterema, pięcioma, sześcioma, dwudziestoma, stu*; with feminine words *dwiema*'],
  ],
  note: 'The thing counted stands in the same case: *bez trzech groszy, z trzema psami*.',
});

PL.rules('cases', 'NUM', {
  'NUM:build': { o: 20.5, f: 3, t: 'How they are built: *trzy-na-ście*',
    x: 'The teens are “three **on ten**”: *-naście* is a worn-down *na dziesięcie*. The tens are “three **tens**”: *-dzieścia, -dzieści* and *-dziesiąt* are all old forms of *dziesięć*. The hundreds do the same with *sto*: *-ście, -sta, -set*. So *trzynaście* is 13, *trzydzieści* 30 and *trzysta* 300.' },
  'NUM:ord': { o: 21, f: 2, t: 'First, second, third: *pięć → piąty*',
    x: 'From five on, the ordinal is the number with the ending of an adjective, and like one it agrees with its noun: *piąty raz, piąta klasa*. The middle often shifts: *ę → ą*, and a vowel drops out. In compound numbers the tens and the units both change, the hundreds do not: *sto dwudziesty piąty*.' },
  'NUM:form': { o: 21.5, f: 3, pattern: 'num-form', t: 'Two, three, four and then five: *dwa koty, pięć kotów*',
    x: 'With 2, 3 and 4, and with numbers that end in them, the thing counted stands in the ordinary plural: *dwa koty, 23 koty*. (Men and children are counted in a way of their own, which is the next rule.) From 5 up it goes into the genitive plural, “five **of** cats”: *pięć kotów, sto kotów*. 12, 13 and 14 belong with the big ones. The word for year has a plural of its own: *rok, lata, lat*.' },
  'NUM:two': { o: 22, f: 3, pattern: 'num-two', t: 'Two is four words: *dwa, dwie, dwóch, dwoje*',
    x: 'The number looks at what it counts. *dwa* goes with masculine and neuter words, *dwie* with feminine ones. Men need *dwóch* and the genitive: *dwóch aktorów*. Children, young animals and a man together with a woman take *dwoje*, also with the genitive: *dwoje kociąt*. 3 and 4 treat only men (*trzech*) and children (*troje*) apart. *oba, obie* (both) go like *dwa, dwie*, and for people there are *obaj* and *oboje*, like *dwaj* and *dwoje*.' },
  'NUM:verb': { o: 22.5, f: 2, pattern: 'num-verb', t: 'Five birds sings: *pięć ptaków śpiewa*',
    x: 'Two, three or four things, and numbers that end in them (22, 33, but not 12 to 14), make an ordinary plural subject: *Dwa ptaki śpiewają*. From five up the verb stands in the “it” form, as if the number were one single lump “of birds”: *Pięć ptaków śpiewa*, in the past *śpiewało*. The same after *kilka, wiele* and *dużo*, and whenever men or children are counted: *Dwóch aktorów śpiewało, dwoje dzieci śpiewało*.' },
  'NUM:hour': { o: 23, f: 3, pattern: 'num-hour', t: 'At what time: *o szóstej*',
    x: 'Hours are ordinals, “the sixth hour”, and feminine because *godzina* is: *Jest szósta*. After *o, od, do* and *po* they end in *-ej*, after *przed* and *na* in *-ą*: *o szóstej, przed szóstą*. Half past looks ahead to the hour that is coming: *wpół do szóstej* is half past **five**. Timetables count to 24.' },
  'NUM:date': { o: 23.5, f: 2, pattern: 'num-date', t: 'Dates: *drugi czerwca, drugiego czerwca*',
    x: 'The day is an ordinal and the month stands in the genitive, “the second **of** June”: *Dziś jest drugi czerwca*. For something that happens **on** that day the ordinal takes the genitive as well: *Przyjeżdżam drugiego czerwca*. In a year only the last two digits are ordinals: *w tysiąc dziewięćset dziewięćdziesiątym ósmym roku*. The year 2000 has a word of its own: *w dwutysięcznym roku*.' },
  'NUM:case': { o: 24, f: 1, pattern: 'num-case', t: 'Numbers have cases too: *dla czterech osób*',
    x: 'Where a preposition or a verb asks for the genitive, dative, instrumental or locative, the number takes an ending, and what it counts stands in the same case. (With the accusative nothing changes: *za pięć minut, na dwa dni*.) Most of the endings are alike: *-ch* for 2, 3 and 4, *-u* for nearly everything else (*pięciu, dziesięciu, stu*), and *-ma* for “with”: *dwoma, trzema, pięcioma*.' },
});

/* ══ How they are built ══ */

PL.nest({
  id: 'counting', root: '-na-ście · -dzieści · -set', gloss: 'on ten, tens, hundreds', kind: 'pattern', pos: 'num',
  intro: 'Every bigger number is a small one plus a worn-down *dziesięć* or *sto*. Only the ending tells 12 from 20 from 200.',
  m: [
    ['jedenaście', 'jede|-na-|-ście', 'eleven', 'NUM:build', 'jeden', { gl: ['one', 'on', 'ten'], fm: 'one' }],
    ['dwanaście', 'dwa|-na-|-ście', 'twelve', 'NUM:build', 'dwa', { gl: ['two', 'on', 'ten'], fm: 'two', trap: 'twenty' }],
    ['trzynaście', 'trzy|-na-|-ście', 'thirteen', null, 'trzy', { gl: ['three', 'on', 'ten'], fm: 'three' }],
    ['czternaście', 'czter|-na-|-ście', 'fourteen', 'NUM:build', 'cztery', { gl: ['four', 'on', 'ten'], fm: 'four', trap: 'forty' }],
    ['piętnaście', 'pięt|-na-|-ście', 'fifteen', 'NUM:build', 'pięć', { gl: ['five', 'on', 'ten'], fm: 'five', trap: 'fifty' }],
    ['szesnaście', 'szes|-na-|-ście', 'sixteen', 'NUM:build', 'sześć', { gl: ['six', 'on', 'ten'], fm: 'six', trap: 'sixty' }],
    ['siedemnaście', 'siedem|-na-|-ście', 'seventeen', 'NUM:build', 'siedem', { gl: ['seven', 'on', 'ten'], fm: 'seven', trap: 'seventy' }],
    ['osiemnaście', 'osiem|-na-|-ście', 'eighteen', 'NUM:build', 'osiem', { gl: ['eight', 'on', 'ten'], fm: 'eight', trap: 'eighty' }],
    ['dziewiętnaście', 'dziewięt|-na-|-ście', 'nineteen', 'NUM:build', 'dziewięć', { gl: ['nine', 'on', 'ten'], fm: 'nine', trap: 'ninety' }],
    ['dwadzieścia', 'dwa|-dzieścia', 'twenty', 'NUM:build', 'dwa', { gl: ['two', 'tens'], fm: 'two', trap: 'twelve' }],
    ['trzydzieści', 'trzy|-dzieści', 'thirty', null, 'trzy', { gl: ['three', 'tens'], fm: 'three' }],
    ['czterdzieści', 'czter|-dzieści', 'forty', 'NUM:build', 'cztery', { gl: ['four', 'tens'], fm: 'four', trap: 'fourteen' }],
    ['pięćdziesiąt', 'pięć|-dziesiąt', 'fifty', 'NUM:build', 'pięć', { gl: ['five', 'tens'], fm: 'five', trap: 'fifteen' }],
    ['sześćdziesiąt', 'sześć|-dziesiąt', 'sixty', 'NUM:build', 'sześć', { gl: ['six', 'tens'], fm: 'six', trap: 'sixteen' }],
    ['siedemdziesiąt', 'siedem|-dziesiąt', 'seventy', 'NUM:build', 'siedem', { gl: ['seven', 'tens'], fm: 'seven', trap: 'seventeen' }],
    ['osiemdziesiąt', 'osiem|-dziesiąt', 'eighty', 'NUM:build', 'osiem', { gl: ['eight', 'tens'], fm: 'eight', trap: 'eighteen' }],
    ['dziewięćdziesiąt', 'dziewięć|-dziesiąt', 'ninety', 'NUM:build', 'dziewięć', { gl: ['nine', 'tens'], fm: 'nine', trap: 'nineteen' }],
    ['dwieście', 'dwie|-ście', 'two hundred', 'NUM:build', 'dwa', { gl: ['two', 'hundreds'], fm: 'two', trap: 'twelve' }],
    ['trzysta', 'trzy|-sta', 'three hundred', null, 'trzy', { gl: ['three', 'hundreds'], fm: 'three' }],
    ['czterysta', 'cztery|-sta', 'four hundred', 'NUM:build', 'cztery', { gl: ['four', 'hundreds'], fm: 'four', trap: 'forty' }],
    ['pięćset', 'pięć|-set', 'five hundred', 'NUM:build', 'pięć', { gl: ['five', 'hundreds'], fm: 'five', trap: 'fifty' }],
    ['sześćset', 'sześć|-set', 'six hundred', 'NUM:build', 'sześć', { gl: ['six', 'hundreds'], fm: 'six', trap: 'sixty' }],
    ['siedemset', 'siedem|-set', 'seven hundred', null, 'siedem', { gl: ['seven', 'hundreds'], fm: 'seven' }],
    ['osiemset', 'osiem|-set', 'eight hundred', null, 'osiem', { gl: ['eight', 'hundreds'], fm: 'eight' }],
    ['dziewięćset', 'dziewięć|-set', 'nine hundred', 'NUM:build', 'dziewięć', { gl: ['nine', 'hundreds'], fm: 'nine', trap: 'ninety' }],
    ['kilkanaście', 'kilka|-na-|-ście', 'a dozen or so (11 to 19)', 'NUM:build', 'kilka', { gl: ['a few', 'on', 'ten'], fm: 'a few', trap: 'several dozen (20 to 99)' }],
    ['kilkadziesiąt', 'kilka|-dziesiąt', 'several dozen (20 to 99)', 'NUM:build', 'kilka', { gl: ['a few', 'tens'], fm: 'a few', trap: 'several hundred' }],
    ['kilkaset', 'kilka|-set', 'several hundred', 'NUM:build', 'kilka', { gl: ['a few', 'hundreds'], fm: 'a few', trap: 'a dozen or so (11 to 19)' }],
  ],
});

PL.nest({
  id: 'ordinals', root: '-y', gloss: 'first, second …', kind: 'pattern',
  intro: 'Ordinals are adjectives, and very old ones: *pięć* and *siedem* were made from “fifth” and “seventh”, not the other way round. The vowels no longer match.',
  m: [
    ['trzeci', 'trzec|-i', 'third', null, 'trzy', { pos: 'adj', gl: ['three', '…th'], fm: 'three' }],
    ['czwarty', 'czwart|-y', 'fourth', 'NUM:ord', 'cztery', { pos: 'adj', gl: ['four', '…th'], fm: 'four' }],
    ['piąty', 'piąt|-y', 'fifth', null, 'pięć', { pos: 'adj', gl: ['five', '…th'], fm: 'five' }],
    ['szósty', 'szóst|-y', 'sixth', 'NUM:ord', 'sześć', { pos: 'adj', gl: ['six', '…th'], fm: 'six', trap: 'seventh' }],
    ['siódmy', 'siódm|-y', 'seventh', 'NUM:ord', 'siedem', { pos: 'adj', gl: ['seven', '…th'], fm: 'seven', trap: 'eighth' }],
    ['ósmy', 'ósm|-y', 'eighth', 'NUM:ord', 'osiem', { pos: 'adj', gl: ['eight', '…th'], fm: 'eight', trap: 'seventh' }],
    ['dziewiąty', 'dziewiąt|-y', 'ninth', 'NUM:ord', 'dziewięć', { pos: 'adj', gl: ['nine', '…th'], fm: 'nine', trap: 'tenth' }],
    ['dziesiąty', 'dziesiąt|-y', 'tenth', 'NUM:ord', 'dziesięć', { pos: 'adj', gl: ['ten', '…th'], fm: 'ten', trap: 'ninth' }],
    ['jedenasty', 'jede|-na-|-sty', 'eleventh', 'NUM:ord', 'jedenaście', { pos: 'adj', gl: ['one', 'on', 'tenth'] }],
    ['dwunasty', 'dwu|-na-|-sty', 'twelfth', 'NUM:ord', 'dwanaście', { pos: 'adj', gl: ['two', 'on', 'tenth'], trap: 'twentieth', n: 'Here *dwa* turns into *dwu*, as it does in the twentieth, *dwudziesty*.' }],
    ['piętnasty', 'pięt|-na-|-sty', 'fifteenth', 'NUM:ord', 'piętnaście', { pos: 'adj', gl: ['five', 'on', 'tenth'], trap: 'fiftieth' }],
    ['dwudziesty', 'dwu|-dziesty', 'twentieth', 'NUM:ord', 'dwadzieścia', { pos: 'adj', gl: ['two', 'tens …th'], trap: 'twelfth' }],
    ['pięćdziesiąty', 'pięć|-dziesiąt|-y', 'fiftieth', 'NUM:ord', 'pięćdziesiąt', { pos: 'adj', gl: ['five', 'tens', '…th'], trap: 'fifteenth' }],
    ['setny', 'set|-ny', 'hundredth', 'NUM:ord', 'sto', { pos: 'adj', gl: ['hundred', '…th'], fm: 'a hundred', n: 'The *set* of *pięćset*, five hundred.' }],
    ['tysięczny', 'tysięcz|-ny', 'thousandth', 'NUM:ord', 'tysiąc', { pos: 'adj', gl: ['thousand', '…th'], fm: 'a thousand' }],
  ],
});

PL.items('NUM:build', [
  { type: 'read', q: 'Which number is it?', s: 'dwieście dwanaście', a: '212', o: [['220', 'dwieście dwadzieścia'], ['1220', 'tysiąc dwieście dwadzieścia'], ['2012', 'dwa tysiące dwanaście']] },
  { type: 'read', q: 'Which number is it?', s: 'siedemdziesiąt sześć', a: '76', o: [['17.6', 'siedemnaście i sześć dziesiątych'], ['706', 'siedemset sześć'], ['67', 'sześćdziesiąt siedem']] },
  { type: 'read', q: 'Which number is it?', s: 'pięćset piętnaście', a: '515', o: [['550', 'pięćset pięćdziesiąt'], ['5015', 'pięć tysięcy piętnaście'], ['565', 'pięćset sześćdziesiąt pięć']] },
  { type: 'read', q: 'Which number is it?', s: 'dziewięćdziesiąt dziewięć', a: '99', o: [['919', 'dziewięćset dziewiętnaście'], ['19', 'dziewiętnaście'], ['909', 'dziewięćset dziewięć']] },
  { type: 'read', q: 'What does it cost?', s: 'Trzysta czterdzieści złotych.', a: '340 zł', o: [['314 zł', 'trzysta czternaście'], ['34 zł', 'trzydzieści cztery'], ['304 zł', 'trzysta cztery']] },
  { type: 'read', q: 'What does it cost?', s: 'Tysiąc sześćset pięćdziesiąt złotych.', a: '1650 zł', o: [['1615 zł', 'tysiąc sześćset piętnaście'], ['1560 zł', 'tysiąc pięćset sześćdziesiąt'], ['6150 zł', 'sześć tysięcy sto pięćdziesiąt']] },
]);

/* ══ The thing counted ══ */

PL.items('NUM:form', [
  ['rok', 'Mój syn ma trzy {lata}.', 'My son is three.'],
  ['rok', 'Babcia ma osiemdziesiąt {lat}.', 'Grandma is eighty.'],
  ['rok', 'Mam 22 {lata}.', 'I’m 22.', { n: '*dwadzieścia dwa*: the *dwa* at the end decides.' }],
  ['rok', 'Kasia ma 14 {lat}.', 'Kasia is 14.', { n: '*czternaście* has a four in it but does not end in *cztery*: with 12, 13 and 14 it is the same as with 5.' }],
  ['złoty', 'To kosztuje sześć {złotych}.', 'It costs six zlotys.'],
  ['złoty', 'Masz pożyczyć dwa {złote}?', 'Can you lend me two zlotys?', { n: 'The currency is an adjective, “golden”, and declines like one: *dwa złote, pięć złotych*.' }],
  ['minuta', 'Autobus odjeżdża za cztery {minuty}.', 'The bus leaves in four minutes.'],
  ['minuta', 'Czekam już 25 {minut}.', 'I’ve been waiting for 25 minutes.'],
  ['godzina', 'Podróż trwa trzy {godziny}.', 'The journey takes three hours.'],
  ['godzina', 'Spałem tylko pięć {godzin}.', 'I only slept five hours. (a man)'],
  ['tydzień', 'Wracam za dwa {tygodnie}.', 'I’ll be back in two weeks.'],
  ['tydzień', 'Remont potrwa osiem {tygodni}.', 'The renovation will take eight weeks.'],
  ['miesiąc', 'Nasz pies ma trzy {miesiące}.', 'Our dog is three months old.'],
  ['miesiąc', 'To trwało dziesięć {miesięcy}.', 'It took ten months.'],
  ['osoba', 'Zaprosiliśmy dwanaście {osób}.', 'We’ve invited twelve people.'],
  ['język', 'Ola zna cztery {języki}.', 'Ola speaks four languages.'],
  ['piętro', 'Ten wieżowiec ma 33 {piętra}.', 'This tower block has 33 floors.'],
  ['piętro', 'Hotel ma jedenaście {pięter}.', 'The hotel has eleven floors.'],
  ['raz', 'Dzwoniłam do ciebie pięć {razy}!', 'I rang you five times! (a woman)', { n: '*razy* is the same for two and for five: *dwa razy, pięć razy*.' }],
]);

/* ══ dwa, dwie, dwóch, dwoje ══ */

PL.items('NUM:two', [
  ['dwa', 'Poproszę {dwie} kawy.', 'Two coffees, please.'],
  ['dwa', 'Poproszę {dwa} piwa.', 'Two beers, please.'],
  ['dwa', 'Mam {dwie} siostry.', 'I have two sisters.'],
  ['dwa', 'Mam {dwóch} braci.', 'I have two brothers.', { alt: ['dwu'] }],
  ['dwa', 'Mają {dwoje} dzieci.', 'They have two children.', { lem: 'dwoje', alt: ['dwójkę'] }],
  ['dwa', 'Na ławce siedziało {dwoje} ludzi, chłopak i dziewczyna.', 'Two people were sitting on the bench, a boy and a girl.', { lem: 'dwoje' }],
  ['dwa', '{Dwóch} studentów nie zdało egzaminu.', 'Two students (men) failed the exam.', { alt: ['Dwu'], n: 'In print you will also meet *Dwaj studenci nie zdali*, with an ordinary plural.' }],
  ['dwa', 'Czekam już {dwa} dni.', 'I’ve been waiting for two days.'],
  ['dwa', 'Mamy {dwie} godziny.', 'We have two hours.'],
  ['trzy', 'Szafę niosło {trzech} mężczyzn.', 'Three men were carrying the wardrobe.'],
  ['trzy', 'Sąsiadka ma {troje} wnucząt.', 'My neighbour has three grandchildren.', { lem: 'troje', alt: ['trójkę'] }],
  ['cztery', 'W tej drużynie jest {czterech} Polaków.', 'There are four Poles in this team. (men)'],
  ['oba', '{Obie} siostry mieszkają w Gdańsku.', 'Both sisters live in Gdańsk.', { alt: ['Obydwie'] }],
  ['oba', 'Umyj {obie} ręce.', 'Wash both hands.', { alt: ['obydwie'] }],
  ['oba', '{Oba} filmy są nudne.', 'Both films are boring.', { alt: ['Obydwa'] }],
  ['dwa', 'Strzelił {dwie} bramki w pierwszej połowie.', 'He scored two goals in the first half.'],
  ['dwa', 'Nad jej łóżkiem wiszą {dwa} stare plakaty.', 'Two old posters hang above her bed.'],
  ['oba', '{Obaj|Obydwaj} lekarze mówią to samo.', 'Both doctors say the same thing. (two men)'],
  ['dwa', 'Tę sprawę prowadzi {dwóch|dwu} prokuratorów.', 'Two prosecutors are handling this case. (both men)'],
  ['dwa', 'W wypadku ranne zostały {dwie} osoby.', 'Two people were injured in the accident.'],
  ['dwa', 'Mars ma {dwa} księżyce.', 'Mars has two moons.'],
  ['cztery', 'Na to stanowisko mamy {czterech} kandydatów.', 'We have four candidates for this position. (all men)'],
  ['oba', '{Oba|Obydwa} okna wychodzą na podwórko.', 'Both windows look out onto the courtyard.'],
  ['dwa', 'Mam {dwoje} rodzeństwa, brata i siostrę.', 'I have two siblings, a brother and a sister.', { lem: 'dwoje', alt: ['dwójkę'] }],
  ['trzy', 'Do przedszkola przyszło dziś tylko {troje} dzieci.', 'Only three children came to nursery school today.', { lem: 'troje' }],
  ['oba', '{Oboje} rodzice pracują zdalnie.', 'Both parents work from home.', { lem: 'oboje', alt: ['Obydwoje'] }],
  ['dwa', 'W finale zagrają {dwaj} Polacy.', 'Two Poles will play in the final. (men)', { free: true, n: 'The verb is plural, so it is *dwaj*. With *dwóch* it would be *zagra dwóch Polaków*.' }],
  { type: 'read', q: 'Who is it about?', s: 'Dwoje studentów czeka na profesora.', a: 'a man and a woman', o: [['two men', 'Dwóch studentów'], ['two women', 'Dwie studentki']] },
  { type: 'read', q: 'Who is it about?', s: 'W pokoju siedzieli obaj sąsiedzi.', a: 'two men', o: [['a man and a woman', 'oboje sąsiedzi'], ['two women', 'obie sąsiadki']] },
]);

/* ══ The verb ══ */

PL.items('NUM:verb', [
  ['czekać', 'Na przystanku {czekało} pięć osób.', 'Five people were waiting at the stop.'],
  ['czekać', 'Na przystanku {czekały} trzy osoby.', 'Three people were waiting at the stop.'],
  ['spać', 'Na kanapie {śpi} pięć kotów.', 'Five cats are asleep on the sofa.'],
  ['spać', 'Na kanapie {śpią} dwa koty.', 'Two cats are asleep on the sofa.'],
  ['być', 'W naszej klasie {jest} dwudziestu uczniów.', 'There are twenty pupils in our class.'],
  ['być', 'Na stole {były} cztery talerze.', 'There were four plates on the table.'],
  ['przyjść', 'Na spotkanie {przyszło} dziesięć osób.', 'Ten people came to the meeting.'],
  ['mieszkać', 'W tym domu {mieszka} sześć rodzin.', 'Six families live in this building.'],
  ['minąć', '{Minęło} pięć lat.', 'Five years have passed.'],
  ['minąć', '{Minęły} dwa lata.', 'Two years have passed.'],
  ['zostać', '{Zostało} nam siedem kilometrów.', 'We have seven kilometres left.'],
  ['zginąć', 'W wypadku {zginęło} pięć osób.', 'Five people died in the accident.'],
  ['przyjechać', '{Przyjechało} kilku kolegów z pracy.', 'A few colleagues from work have come.'],
  ['wziąć', 'W biegu {wzięło} udział sto osób.', 'A hundred people took part in the run.'],
  ['chodzić', 'Do tej szkoły {chodzi} trzystu uczniów.', 'Three hundred pupils go to this school.'],
  ['pracować', 'U nas {pracuje} już tylko dwóch piekarzy.', 'Only two bakers still work here.'],
  ['zniknąć', 'Ze sklepu {zniknęły} cztery aparaty.', 'Four cameras have disappeared from the shop.'],
  ['nocować', 'Sześciu Rosjan {nocowało} w naszym hostelu.', 'Six Russians spent the night at our hostel.'],
  ['zostać', '{Zostały} tylko dwa smaki: kawowy i miętowy.', 'There are only two flavours left: coffee and mint.'],
  ['dzwonić', 'Do Julii {dzwoniło} dziś pięć firm.', 'Five companies have called Julia today.'],
  ['walczyć', 'Osiem reprezentacji {walczy} o puchar.', 'Eight national teams are fighting for the cup.'],
  ['wysiąść', 'W Łodzi {wysiadło} kilkadziesiąt osób.', 'A few dozen people got off in Łódź.'],
  ['urodzić', 'Tej nocy {urodziło} się tu troje dzieci.', 'Three children were born here that night.'],
  ['pasować', '{Pasują} mi dwa terminy: środa i piątek.', 'Two dates suit me: Wednesday and Friday.'],
  ['myśleć', 'Wiele osób {myśli} tak samo jak ty.', 'Many people think the same as you.'],
  ['uciec', 'Dziadkowi {uciekły} trzy kury.', 'Three of Grandpa’s hens have run away.'],
  ['stłuc', 'Przy zmywaniu {stłukło} się sześć szklanek.', 'Six glasses got broken during the washing-up.'],
  { type: 'choice', q: 'Which of these fits the verb?', s: 'Na dachu siedzi {pięć ptaków}.', t: '… are sitting on the roof.', o: [['dwa ptaki', 'Then it would be *siedzą*.'], ['trzy ptaki', 'Then it would be *siedzą*.'], ['cztery ptaki', 'Then it would be *siedzą*.']] },
  { type: 'choice', q: 'Which of these fits the verb?', s: 'Na parkingu stały {trzy samochody}.', t: '… were standing in the car park.', o: [['pięć samochodów', 'Then it would be *stało*.'], ['dziesięć samochodów', 'Then it would be *stało*.'], ['kilka samochodów', 'Then it would be *stało*.']] },
  { type: 'choice', q: 'Which of these fits the verb?', s: 'Na koncert przyszło {dwieście osób}.', t: '… came to the concert.', o: [['dwie osoby', 'Then it would be *przyszły*.'], ['trzy osoby', 'Then it would be *przyszły*.'], ['cztery osoby', 'Then it would be *przyszły*.']] },
  { type: 'choice', q: 'Which of these fits the verb?', s: 'W pokoju siedziały {cztery kobiety}.', t: '… were sitting in the room.', o: [['pięć kobiet', 'Then it would be *siedziało*.'], ['sześć kobiet', 'Then it would be *siedziało*.'], ['dwóch mężczyzn', 'Then it would be *siedziało*, as always when men are counted this way.']] },
]);

/* ══ Hours ══ */

PL.items('NUM:hour', [
  ['ósmy', 'Pociąg odjeżdża o {ósmej}.', 'The train leaves at eight.'],
  ['siódmy', 'Codziennie wstaję o {siódmej}.', 'I get up at seven every day.'],
  ['drugi', 'Jest już {druga} w nocy!', 'It’s already two in the morning!'],
  ['dziesiąty', 'Jest wpół do {dziesiątej}.', 'It’s half past nine.', { n: 'Half “to” ten: the half belongs to the hour that is coming.' }],
  ['dziewiąty', 'Sklep jest otwarty od {dziewiątej}.', 'The shop is open from nine.'],
  ['szesnasty', 'Dzisiaj pracuję do {szesnastej}.', 'I’m working until four today. (16:00)'],
  ['trzeci', 'Jest za pięć {trzecia}.', 'It’s five to three.', { n: '“In five, three.” The hour is the subject.' }],
  ['czwarty', 'Jest pięć po {czwartej}.', 'It’s five past four.'],
  ['pierwszy', 'Obiad jemy o {pierwszej}.', 'We have lunch at one.'],
  ['dwudziesty', 'Koncert zaczyna się o {dwudziestej}.', 'The concert starts at eight in the evening. (20:00)'],
  ['piąty', 'Wrócę przed {piątą}.', 'I’ll be back before five.'],
  ['jedenasty', 'Zadzwoń po {jedenastej}.', 'Call after eleven.'],
  ['dwunasty', 'Muszę być w biurze na {dwunastą}.', 'I have to be at the office by twelve.'],
  ['szósty', 'Nocny pociąg z Berlina przyjeżdża przed {szóstą}.', 'The night train from Berlin gets in before six.'],
  ['ósmy', 'Debata w telewizji jest o wpół do {ósmej}.', 'The debate on TV is at half past seven.'],
  ['osiemnasty', 'Zamówiłam stolik na {osiemnastą}.', 'I’ve booked a table for six. (18:00)'],
  ['piętnasty', 'W piątki po {piętnastej} nikogo tu nie ma.', 'On Fridays there’s nobody here after three. (15:00)'],
  ['trzeci', 'Dochodzi {trzecia} w nocy, a sąsiedzi dalej tańczą.', 'It’s nearly three in the morning and the neighbours are still dancing.'],
  ['czternasty', 'Zamykają ulice, bo o {czternastej} rusza wyścig.', 'They’re closing the streets because the race starts at two. (14:00)'],
  ['dwunasty', 'Pana bilet jest nieważny od {dwunastej}.', 'Your ticket hasn’t been valid since twelve. (to a man)'],
  ['siedemnasty', 'Masz czas między {siedemnastą} a osiemnastą?', 'Are you free between five and six? (17:00–18:00)'],
  ['trzynasty', 'Obsługa ma przerwę do {trzynastej}.', 'The staff are on their break until one. (13:00)'],
  ['dziesiąty', 'Przełóżmy spotkanie z {dziesiątej} na jedenastą.', 'Let’s move the meeting from ten to eleven.'],
  ['piąty', 'O {piątej} rano nie licz na mój uśmiech.', 'At five in the morning don’t count on a smile from me.'],
  ['drugi', 'Cisza nocna trwa od dwudziestej {drugiej} do szóstej.', 'Quiet hours are from ten at night to six in the morning. (22:00–6:00)'],
  { type: 'read', q: 'What time is it?', s: 'Jest wpół do ósmej.', a: '7:30', o: [['8:30', 'wpół do dziewiątej'], ['7:45', 'za piętnaście ósma'], ['8:05', 'pięć po ósmej']] },
  { type: 'read', q: 'What time is it?', s: 'Jest za dziesięć pierwsza.', a: '12:50', o: [['1:10', 'dziesięć po pierwszej'], ['12:10', 'dziesięć po dwunastej'], ['10:01', 'minuta po dziesiątej']] },
  { type: 'read', q: 'What time is it?', s: 'Jest dwadzieścia po drugiej.', a: '2:20', o: [['1:40', 'za dwadzieścia druga'], ['8:02', 'dwie po ósmej'], ['2:12', 'dwanaście po drugiej']] },
  { type: 'read', q: 'When is the meeting?', s: 'Spotkanie jest o piętnastej trzydzieści.', a: 'at 3:30 in the afternoon', o: [['at 5:30 in the afternoon', 'o siedemnastej trzydzieści'], ['at 1:30 in the afternoon', 'o trzynastej trzydzieści'], ['at 3:13 in the afternoon', 'o piętnastej trzynaście']] },
  { type: 'read', q: 'When does the film start?', s: 'Film zaczyna się za kwadrans dziewiąta.', a: 'at 8:45', o: [['at 9:15', 'kwadrans po dziewiątej'], ['at 9:00', 'o dziewiątej'], ['at 8:30', 'wpół do dziewiątej']] },
]);

/* ══ Days and years ══ */

PL.items('NUM:date', [
  ['maj', 'Dzisiaj jest trzeci {maja}.', 'Today is the third of May.'],
  ['trzeci', 'Urodziłam się {trzeciego} maja.', 'I was born on the third of May. (a woman)'],
  ['pierwszy', 'Szkoła zaczyna się {pierwszego} września.', 'School starts on the first of September.'],
  ['grudzień', 'Wigilia jest dwudziestego czwartego {grudnia}.', 'Christmas Eve is on the twenty-fourth of December.'],
  ['sierpień', 'Wracamy piętnastego {sierpnia}.', 'We’ll be back on the fifteenth of August.'],
  ['dwudziesty', 'Mam urodziny {dwudziestego} lipca.', 'My birthday is on the twentieth of July.'],
  ['styczeń', 'Jutro będzie pierwszy {stycznia}.', 'Tomorrow is the first of January.'],
  ['piąty', 'Czekamy do {piątego} marca.', 'We’ll wait until the fifth of March.'],
  ['ósmy', 'Dzień Kobiet jest {ósmego} marca.', 'Women’s Day is on the eighth of March.'],
  ['osiemdziesiąty', 'Urodził się w tysiąc dziewięćset {osiemdziesiątym} roku.', 'He was born in 1980.'],
  ['dziesiąty', 'Poznaliśmy się w dwa tysiące {dziesiątym} roku.', 'We met in 2010.', { n: 'The thousands stay as they are. After a day and a month the year stands in the genitive, without *w*: *piątego maja dwa tysiące dziesiątego roku*.' }],
  ['luty', 'Ferie w Szczecinie kończą się piętnastego {lutego}.', 'The winter holidays in Szczecin end on the fifteenth of February.'],
  ['trzynasty', 'W piątek {trzynastego} nie wychodzę z domu.', 'On Friday the thirteenth I don’t leave the house.'],
  ['kwiecień', 'Ostateczny termin to trzydziesty {kwietnia}.', 'The final deadline is the thirtieth of April.'],
  ['siódmy', 'Nowy piekarnik przywiozą {siódmego} listopada.', 'They’ll deliver the new oven on the seventh of November.'],
  ['drugi', 'Wydawnictwo powstało w tysiąc dziewięćset dziewięćdziesiątym {drugim} roku.', 'The publishing house was founded in 1992.'],
  ['dwutysięczny', 'W {dwutysięcznym} roku była moda na takie spodnie.', 'In 2000 trousers like these were in fashion.'],
  ['jedenasty', 'Rozprawa sądowa odbędzie się {jedenastego} października.', 'The court hearing will be held on the eleventh of October.'],
  ['czerwiec', 'Bierzemy ślub szóstego {czerwca}.', 'We’re getting married on the sixth of June.'],
  ['dziesiąty', 'Czynsz trzeba zapłacić do {dziesiątego}.', 'The rent has to be paid by the tenth.'],
  ['który', '{Którego} wracasz z urlopu?', 'What date are you back from your holiday?', { n: 'Short for *którego dnia*.' }],
  ['marzec', 'Dziewiąty {marca} to jaki znak zodiaku?', 'What star sign is the ninth of March?'],
  ['piąty', 'To zdjęcie jest z dwa tysiące {piątego} roku.', 'This photo is from 2005.'],
  { type: 'read', q: 'When is it?', s: 'jedenastego listopada', a: 'on 11 November', o: [['on 12 November', 'dwunastego listopada'], ['on 11 October', 'jedenastego października'], ['on 1 November', 'pierwszego listopada']], n: 'Independence Day: Poland came back on 11 November 1918, after 123 years.' },
  { type: 'read', q: 'When is it?', s: 'trzydziestego pierwszego marca', a: 'on 31 March', o: [['on 13 March', 'trzynastego marca'], ['on 31 May', 'trzydziestego pierwszego maja'], ['on 30 March', 'trzydziestego marca']] },
  { type: 'read', q: 'Which year is it?', s: 'w tysiąc czterysta dziesiątym roku', a: 'in 1410', o: [['in 1440', 'w tysiąc czterysta czterdziestym roku'], ['in 1910', 'w tysiąc dziewięćset dziesiątym roku'], ['in 1014', 'w tysiąc czternastym roku']], n: 'The battle of Grunwald, a date every Pole knows.' },
]);

/* ══ With an ending ══ */

PL.items('NUM:case', [
  ['cztery', 'Poproszę stolik dla {czterech} osób.', 'A table for four, please.'],
  ['dwa', 'Przyjdę z {dwiema} koleżankami.', 'I’ll come with two friends (women).', { alt: ['dwoma'], n: '*dwiema* only with feminine words. *dwoma* does for everything.' }],
  ['dwa', 'Mieszkam z {dwoma} kotami.', 'I live with two cats.'],
  ['pięć', 'Wrócił po {pięciu} minutach.', 'He came back after five minutes.'],
  ['trzy', 'Uczę się polskiego od {trzech} miesięcy.', 'I’ve been learning Polish for three months.'],
  ['sześć', 'Mieszkam tu od {sześciu} lat.', 'I’ve lived here for six years.'],
  ['dwa', 'Byłem już w {dwóch} sklepach.', 'I’ve already been to two shops. (a man)', { alt: ['dwu'] }],
  ['sto', 'Brakuje mi {stu} złotych.', 'I’m a hundred zlotys short.'],
  ['siedem', 'Znasz bajkę o {siedmiu} krasnoludkach?', 'Do you know the tale of the seven dwarfs?'],
  ['trzy', 'Opowiedz mi bajkę o {trzech} świnkach.', 'Tell me the story of the three little pigs.'],
  ['dwa', 'Pomogłem {dwóm} turystom.', 'I helped two tourists. (a man)', { alt: ['dwu', 'dwom', 'dwojgu'] }],
  ['dziesięć', 'Pokój ma mniej niż {dziesięć} metrów.', 'The room is less than ten square metres.'],
  ['kilka', 'Byłam tam przed {kilkoma} laty.', 'I was there a few years ago. (a woman)', { alt: ['kilku'] }],
  ['trzy', 'Jak tu spać z {trzema} muchami w pokoju?', 'How can anyone sleep with three flies in the room?'],
  ['dwa', 'Zapłacił {dwoma} fałszywymi banknotami.', 'He paid with two fake banknotes.'],
  ['osiem', 'Po {ośmiu} godzinach w pociągu bolą mnie plecy.', 'After eight hours on the train my back hurts.'],
  ['dziesięć', 'Powiedziałeś o tym {dziesięciu} osobom?', 'You told ten people about it? (to a man)'],
  ['cztery', 'Na koncercie {czterem} dziewczynom zrobiło się słabo.', 'At the concert four girls felt faint.'],
  ['dziewięć', 'Zaczęłam grać na pianinie w wieku {dziewięciu} lat.', 'I started playing the piano at the age of nine. (a woman speaking)'],
  ['trzydzieści', 'Temperatura w cieniu dochodzi do {trzydziestu} stopni.', 'The temperature in the shade is getting up to thirty degrees.'],
  ['siedem', 'W Brazylii byliśmy w {siedmiu} miastach.', 'In Brazil we went to seven cities.'],
  ['dwadzieścia', 'Zwolnili go po {dwudziestu} latach pracy.', 'They fired him after twenty years of work.'],
  ['sześć', 'Po {sześciu} treningach w tygodniu ledwo chodzę.', 'After six training sessions a week I can hardly walk.'],
  ['pięć', 'Rozmawiałam już z {pięcioma|pięciu} wykładowcami.', 'I’ve already talked to five lecturers. (a woman speaking)'],
  ['pięćdziesiąt', 'Za remont chcą około {pięćdziesięciu} tysięcy.', 'They want around fifty thousand for the renovation.'],
]);
