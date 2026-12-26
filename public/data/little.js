/* ═══════════════════════════════════════════════════════════════
   data/little.js — Small words, for reading free text

   Used by "Take apart" only: prepositions with the case each one
   asks for, conjunctions, particles, adverbs, and the irregular
   everyday words (one, every, somebody, should). The exercises do not
   depend on this file, so the words with tables are marked `extra`.

   PL.prepositions({ word: { CASE: 'meaning with that case' } })
   PL.little({ word: 'meaning' })
   ═══════════════════════════════════════════════════════════════ */

PL.prepositions({
  w: { LOC: 'in, at', ACC: 'into; on (a day)' },
  we: { LOC: 'in, at', ACC: 'into; on (a day)' },
  na: { LOC: 'on, at', ACC: 'onto, to; for' },
  do: { GEN: 'to, into; until' },
  z: { INS: 'with', GEN: 'from, out of' },
  ze: { INS: 'with', GEN: 'from, out of' },
  od: { GEN: 'from, since; than' },
  ode: { GEN: 'from' },
  o: { LOC: 'about; at (a time)', ACC: 'for, about (asking, caring)' },
  po: { LOC: 'after; around', ACC: 'for (to fetch); up to' },
  za: { INS: 'behind, beyond', ACC: 'for; in (a time from now)' },
  przez: { ACC: 'through, across; for (a time); by' },
  dla: { GEN: 'for' },
  bez: { GEN: 'without' },
  beze: { GEN: 'without' },
  u: { GEN: 'at someone’s; near' },
  przy: { LOC: 'by, near, at' },
  pod: { INS: 'under', ACC: '(to) under; up to' },
  pode: { INS: 'under' },
  nad: { INS: 'over; by (water)', ACC: 'to (the water); over' },
  nade: { INS: 'over' },
  przed: { INS: 'before, in front of', ACC: '(to) in front of' },
  przede: { INS: 'before' },
  między: { INS: 'between, among', ACC: '(to) between' },
  pomiędzy: { INS: 'between', ACC: '(to) between' },
  poza: { INS: 'outside, apart from' },
  obok: { GEN: 'next to' },
  koło: { GEN: 'near, around' },
  około: { GEN: 'about, around' },
  blisko: { GEN: 'near' },
  wokół: { GEN: 'around' },
  dookoła: { GEN: 'all around' },
  podczas: { GEN: 'during' },
  zamiast: { GEN: 'instead of' },
  oprócz: { GEN: 'besides, except' },
  mimo: { GEN: 'despite' },
  pomimo: { GEN: 'despite' },
  według: { GEN: 'according to' },
  wśród: { GEN: 'among' },
  wzdłuż: { GEN: 'along' },
  naprzeciwko: { GEN: 'opposite' },
  spod: { GEN: 'from under' },
  znad: { GEN: 'from above; from (the water)' },
  zza: { GEN: 'from behind' },
  sprzed: { GEN: 'from before' },
  spośród: { GEN: 'from among' },
  wobec: { GEN: 'towards, in view of' },
  dzięki: { DAT: 'thanks to' },
  ku: { DAT: 'towards' },
  wbrew: { DAT: 'against, contrary to' },
  przeciw: { DAT: 'against' },
  przeciwko: { DAT: 'against' },
});

PL.little({
  // joining words
  i: 'and', a: 'and, while', ale: 'but', lub: 'or', albo: 'or', czy: 'whether; (asks a yes/no question)', bo: 'because',
  że: 'that', więc: 'so', jednak: 'however', jeśli: 'if', jeżeli: 'if', gdy: 'when', gdyby: 'if (it were so)', 
  żeby: 'so that, to', aby: 'in order to', by: 'so that; would', niż: 'than', jak: 'how; like, as', jako: 'as',
  ponieważ: 'because', dlatego: 'that’s why', chociaż: 'although', choć: 'although', zanim: 'before', dopóki: 'as long as', oraz: 'and also',
  iż: 'that', jakby: 'as if', choćby: 'even if', ani: 'neither, nor', czyli: 'that is, so', natomiast: 'whereas', zatem: 'therefore', lecz: 'but', kiedy: 'when', podczas: 'during',
  // yes, no and the small colouring words
  tak: 'yes; so', nie: 'not, no', no: 'well, yeah', już: 'already, now', jeszcze: 'still, yet; more', tylko: 'only', też: 'also', także: 'also', również: 'also',
  nawet: 'even', właśnie: 'just, exactly', chyba: 'probably, I think', może: 'maybe', przecież: 'but, after all', prawie: 'almost', dopiero: 'only, not until',
  aż: 'as much as, until', niech: 'let', oby: 'may it be', ależ: 'but, oh', akurat: 'just then; as it happens', raczej: 'rather',
  naprawdę: 'really', oczywiście: 'of course', niestety: 'unfortunately', podobno: 'apparently, they say', zresztą: 'besides, anyway', wreszcie: 'at last',
  około: 'about', prosto: 'straight', trzeba: 'one has to', można: 'one can', warto: 'it’s worth', wolno: 'one is allowed; slowly', szkoda: 'pity',
  // question words
  gdzie: 'where', dokąd: 'where to', skąd: 'where from', dlaczego: 'why', którędy: 'which way', czemu: 'why',
  // time
  teraz: 'now', dziś: 'today', dzisiaj: 'today', jutro: 'tomorrow', jutra: 'tomorrow (after do, od)', wczoraj: 'yesterday', zawsze: 'always', nigdy: 'never', często: 'often', czasem: 'sometimes',
  czasami: 'sometimes', rzadko: 'rarely', zwykle: 'usually', wtedy: 'then', potem: 'then, later', później: 'later', zaraz: 'in a moment', wkrótce: 'soon',
  niedługo: 'soon', nagle: 'suddenly', ciągle: 'still, constantly', wciąż: 'still', długo: 'for a long time', dawno: 'long ago', wcześnie: 'early', wcześniej: 'earlier',
  późno: 'late', rano: 'in the morning', wieczorem: 'in the evening', codziennie: 'every day', kiedyś: 'once, some day', latem: 'in summer', zimą: 'in winter', natychmiast: 'at once', najpierw: 'first',
  // place
  tu: 'here', tutaj: 'here', tam: 'there', wszędzie: 'everywhere', nigdzie: 'nowhere', gdzieś: 'somewhere', daleko: 'far', blisko: 'near', obok: 'beside',
  niedaleko: 'not far', naprzeciwko: 'opposite', wewnątrz: 'inside', stąd: 'from here', stamtąd: 'from there', razem: 'together', osobno: 'separately',
  // how and how much
  bardzo: 'very', dużo: 'a lot', mało: 'little, few', trochę: 'a little', więcej: 'more', mniej: 'less', najbardziej: 'most', bardziej: 'more', dość: 'enough, quite',
  dosyć: 'enough, quite', mnóstwo: 'loads of', zbyt: 'too', całkiem: 'quite', zupełnie: 'completely',
  super: 'great', online: 'online', naraz: 'at once', piechotą: 'on foot', ciemno: 'dark, in the dark',
  dwaj: 'two (men)', trzej: 'three (men)', czterej: 'four (men)', obaj: 'both (men)',
  troszkę: 'a little bit', wieloma: 'many', szybciutko: 'quickly', rzędu: 'of the order of; row (rząd)', rzędzie: 'row (rząd)', rzędy: 'rows (rząd)', rzędów: 'rows (rząd)', rzędach: 'rows (rząd)',
  coraz: 'more and more', dobrze: 'well', źle: 'badly', lepiej: 'better', gorzej: 'worse', szybko: 'quickly', powoli: 'slowly', cicho: 'quietly',
  pewnie: 'probably, surely', chętnie: 'gladly', inaczej: 'differently', pół: 'half',
  // greetings and reactions
  cześć: 'hi; bye', dzięki: 'thanks', proszę: 'please; here you are', przepraszam: 'sorry, excuse me', dobranoc: 'good night', hej: 'hey', ojej: 'oh dear',
  hehe: 'ha ha', haha: 'ha ha', oj: 'oh; ouch', ej: 'hey', oh: 'oh', ach: 'oh, ah',
  // whose: before a noun; otherwise these are the pronouns her, him, them
  jej: 'her', jego: 'his', ich: 'their', swego: 'one’s own', swej: 'one’s own', swym: 'one’s own', swych: 'one’s own', swe: 'one’s own', swą: 'one’s own', swa: 'one’s own',
  // the verb's little companion
  się: 'oneself; each other',
  // shortened in writing, without a dot
  wg: 'according to (według)', nr: 'number (numer)', dr: 'doctor (doktor)', mln: 'million (milion)', mld: 'billion (miliard)',
  zł: 'zloty (złoty)', gr: 'grosz', kg: 'kilo (kilogram)', km: 'kilometre (kilometr)', cm: 'centimetre (centymetr)',
});

// Shortened with a dot: the last letter of the full word is missing.
PL.abbreviations({
  np: 'for example (na przykład)', itd: 'and so on (i tak dalej)', itp: 'and the like (i tym podobne)', tzn: 'that is (to znaczy)', tj: 'that is (to jest)', tzw: 'so-called (tak zwany)',
  'm in': 'among others (między innymi)', ds: 'for … affairs (do spraw)', ok: 'about (około); OK', ul: 'street (ulica)', al: 'avenue (aleja)', pl: 'square (plac)', św: 'saint (święty)',
  prof: 'professor (profesor)', godz: 'o’clock, hour (godzina)', min: 'minute (minuta)', tys: 'thousand (tysiąc)', tel: 'telephone (telefon)', r: 'year (rok)',
});

// The person ending can sit on the linking word: gdyby + m, "if I"; żeby + ś, "so that you".
PL.linking({ żeby: 'so that', gdyby: 'if', aby: 'so that', jakby: 'as if', by: 'would, so that', choćby: 'even if', oby: 'may' });

// Verbs that want another case than the accusative, and verbs that come with a preposition of their own.
PL.governs({
  GEN: `szukać, poszukać, słuchać, posłuchać, potrzebować, używać, użyć, nadużywać, uczyć się, nauczyć się, bać się, spodziewać się, życzyć, pilnować, przypilnować, dopilnować, unikać, uniknąć,
    wymagać, dotyczyć, żałować, pożałować, nienawidzić, znienawidzić, dotykać, dotknąć, próbować, spróbować, skosztować, oczekiwać, doczekać się, brakować, zabraknąć, napić się, najeść się,
    pragnąć, zapragnąć, wstydzić się, domagać się, trzymać się, pozbyć się, pozbywać się, podjąć się, dokonać, dokonywać, doświadczyć, doświadczać, udzielić, udzielać, odmówić, odmawiać,
    zazdrościć, przestrzegać, strzec, bronić, dożyć, żądać, zażądać, gratulować, pogratulować, dotrzymać, dowieść`,
  DAT: `dziękować, podziękować, pomagać, pomóc, dopomóc, ufać, zaufać, wierzyć, uwierzyć, podobać się, spodobać się, smakować, zasmakować, przeszkadzać, przeszkodzić, zazdrościć, gratulować, pogratulować,
    przyglądać się, przyjrzeć się, służyć, posłużyć, towarzyszyć, szkodzić, zaszkodzić, zapobiegać, zapobiec, odpowiadać, odpowiedzieć, przydać się, przydawać się, udać się, udawać się, dziwić się, zdziwić się,
    życzyć, radzić, poradzić, wybaczyć, wybaczać, przebaczyć, grozić, zagrozić, sprzyjać, podlegać, ulegać, ulec, zaprzeczyć, zaprzeczać, kibicować, współczuć, dokuczać, imponować, zaimponować`,
  INS: `interesować się, zainteresować się, zajmować się, zająć się, opiekować się, zaopiekować się, bawić się, martwić się, zmartwić się, cieszyć się, ucieszyć się, przejmować się, przejąć się,
    kierować, pokierować, rządzić, zarządzać, dysponować, gardzić, pogardzać, chwalić się, pochwalić się, posługiwać się, posłużyć się, stać się, stawać się, zostać, zostawać, pachnieć, dzielić się, podzielić się,
    władać, ryzykować, zaryzykować, denerwować się, zdenerwować się, zachwycać się, zachwycić się, różnić się, kończyć się, skończyć się, okazać się, okazywać się, czuć się, poczuć się, machać, pomachać`,

  'na ACC': `czekać, poczekać, zaczekać, patrzeć, popatrzeć, spojrzeć, spoglądać, liczyć, odpowiadać, odpowiedzieć, zgadzać się, zgodzić się, narzekać, wpływać, wpłynąć, uważać, zasługiwać, zasłużyć,
    chorować, zachorować, pozwalać, pozwolić, decydować się, zdecydować się, gniewać się, obrażać się, obrazić się, skarżyć się, polować, głosować, zagłosować, cierpieć, reagować, zareagować, wskazywać, wskazać,
    zwracać, zwrócić, umawiać się, umówić się, namawiać, namówić, krzyczeć, krzyknąć, zapraszać, zaprosić, wydawać, wydać, przeznaczyć, natrafić, trafić, dzielić, podzielić, zamieniać, zamienić`,
  'na LOC': 'polegać, grać, zagrać, znać się, zależeć, skupiać się, skupić się, koncentrować się, skoncentrować się, opierać się',
  'o ACC': `prosić, poprosić, pytać, zapytać, spytać, martwić się, dbać, zadbać, walczyć, bać się, kłócić się, pokłócić się, starać się, postarać się, troszczyć się, zatroszczyć się, ubiegać się, oskarżyć, oskarżać,
    potknąć się, potykać się, błagać, modlić się, pomodlić się, apelować, podejrzewać, oprzeć, opierać`,
  'o LOC': `myśleć, pomyśleć, mówić, powiedzieć, rozmawiać, porozmawiać, opowiadać, opowiedzieć, marzyć, zapominać, zapomnieć, pamiętać, wiedzieć, słyszeć, usłyszeć, czytać, przeczytać, pisać, napisać,
    decydować, zdecydować, śnić, dowiadywać się, dowiedzieć się, przypominać, przypomnieć, informować, poinformować, dyskutować, wspominać, wspomnieć, przekonywać, przekonać, świadczyć`,
  'za ACC': 'dziękować, podziękować, płacić, zapłacić, przepraszać, przeprosić, odpowiadać, uważać, uznawać, uznać, karać, ukarać, trzymać, kupować, kupić, sprzedawać, sprzedać',
  'za INS': 'tęsknić, zatęsknić, przepadać, stać, gonić',
  'z GEN': `śmiać się, zaśmiać się, żartować, zażartować, rezygnować, zrezygnować, korzystać, skorzystać, składać się, cieszyć się, ucieszyć się, wynikać, wyniknąć, zwalniać, zwolnić, słynąć, pochodzić,
    wysiadać, wysiąść, wracać, wrócić, wychodzić, wyjść`,
  'z INS': `rozmawiać, porozmawiać, spotykać się, spotkać się, zgadzać się, zgodzić się, kłócić się, pokłócić się, żegnać się, pożegnać się, witać się, przywitać się, rozstawać się, rozstać się, łączyć, połączyć, wiązać się,
    walczyć, umawiać się, umówić się, żenić się, ożenić się, przyjaźnić się, zaprzyjaźnić się, kojarzyć się, kontaktować się, skontaktować się, współpracować, porównywać, porównać, godzić się, pogodzić się, zapoznać się`,
  'do GEN': `należeć, dzwonić, zadzwonić, przyzwyczajać się, przyzwyczaić się, przygotowywać się, przygotować się, zachęcać, zachęcić, nadawać się, pasować, dążyć, zmuszać, zmusić, przyznawać się, przyznać się,
    zapisywać się, zapisać się, docierać, dotrzeć, dochodzić, dojść, namawiać, namówić, wracać, wrócić, prowadzić, doprowadzić, zapraszać, zaprosić`,
  'od GEN': 'zależeć, odpoczywać, odpocząć, różnić się, pożyczać, pożyczyć, uciekać, uciec, zaczynać, zacząć, odróżniać, odróżnić, oddzielić, uzależnić się',
  'w ACC': 'wierzyć, uwierzyć, grać, zagrać, zmieniać się, zmienić się, angażować się, zaangażować się, wątpić, inwestować, zainwestować, wpatrywać się, uderzyć, uderzać',
  'w LOC': 'uczestniczyć, pomagać, pomóc, zakochać się, zakochiwać się, przeszkadzać, przeszkodzić, specjalizować się',
  'nad INS': 'pracować, zastanawiać się, zastanowić się, panować, zapanować',
  'przed INS': 'bronić, bronić się, ostrzegać, ostrzec, chronić, uciekać, uciec, ukrywać, ukryć',
  'po ACC': 'iść, pójść, przyjść, przychodzić, dzwonić, zadzwonić, sięgać, sięgnąć',
  'po LOC': 'spacerować, chodzić, jeździć, poznać, sprzątać, posprzątać',
});

// Two words that settle each other: a form that belongs to several words means the likelier one after this preposition.
PL.together({ 'na liście': 'lista', 'na listach': 'lista', 'na dnie': 'dno', 'we śnie': 'sen', 'na wierzchu': 'wierzch', 'w pasie': 'pas' });

/* ── Irregular everyday words ──
   Adjectives that lose or change something in the nominative: jeden, but jednego, jedna. */

{
  const extra = true;
  PL.adj('jeden', { extra, m: 'one; a certain', like: 'jedny', vir: 'jedni', n: 'jedno' });
  PL.adj('niejeden', { extra, m: 'more than one, many a', like: 'niejedny', vir: 'niejedni', n: 'niejedno' });
  PL.adj('żaden', { extra, m: 'no, not any', like: 'żadny', vir: 'żadni', note: 'Always with *nie*: *Nie mam żadnych pytań*, I have no questions.' });
  PL.adj('pewien', { extra, m: 'a certain, some', like: 'pewny', vir: 'pewni', note: '*pewnego dnia*, one day. *pewny* is another word: sure, certain.' });
  PL.adj('sam', { extra, m: 'alone, by oneself; the very', like: 'samy', vir: 'sami', n: 'samo', note: '*Zrobiłam to sama*, I did it myself. With *ten*: *ten sam*, the same.' });
  PL.adj('pełen', { extra, m: 'full (of)', like: 'pełny', vir: 'pełni' });
  PL.adj('wart', { extra, m: 'worth', like: 'warty', vir: 'warci' });
  PL.adj('ów', { extra, m: 'that (one), the said', like: 'owy', vir: 'owi', n: 'owo' });
  PL.adj('tamten', { extra, m: 'that (one over there)', forms: Object.fromEntries(Object.entries({ ...PL.LEX.ten.forms, 'f.ACC': ['tą'] }).map(([k, v]) => [k, `tam${v.join('/tam')}`])) });
  PL.adj('czyj', { extra, m: 'whose', forms: {
    'm.NOM': 'czyj', 'm.GEN': 'czyjego', 'm.DAT': 'czyjemu', 'm.ACC': 'czyj/czyjego', 'm.INS': 'czyim', 'm.LOC': 'czyim',
    'f.NOM': 'czyja', 'f.GEN': 'czyjej', 'f.DAT': 'czyjej', 'f.ACC': 'czyją', 'f.INS': 'czyją', 'f.LOC': 'czyjej',
    'n.NOM': 'czyje', 'n.GEN': 'czyjego', 'n.DAT': 'czyjemu', 'n.ACC': 'czyje', 'n.INS': 'czyim', 'n.LOC': 'czyim',
    'v.NOM': 'czyi', 'v.GEN': 'czyich', 'v.DAT': 'czyim', 'v.ACC': 'czyich', 'v.INS': 'czyimi', 'v.LOC': 'czyich',
    'p.NOM': 'czyje', 'p.GEN': 'czyich', 'p.DAT': 'czyim', 'p.ACC': 'czyje', 'p.INS': 'czyimi', 'p.LOC': 'czyich',
  } });

  // Shaped like a past tense, and it means now.
  PL.verb('powinien', { extra, now: true, m: 'should, ought to', asp: 'impf', past: 'powinien powinna powinno powinni powinny',
    note: 'It has the endings of a past tense but means now: *powinienem*, I should. For the past add *być*: *powinienem był*, I should have.' });

  // everyone and everything
  PL.adj('wszyscy', { extra, m: 'everyone, all', note: 'Of men or mixed company *wszyscy*, of everything else *wszystkie*. The singular is *cały*, whole: *cały dzień*, all day.', forms: {
    'v.NOM': 'wszyscy', 'v.GEN': 'wszystkich', 'v.DAT': 'wszystkim', 'v.ACC': 'wszystkich', 'v.INS': 'wszystkimi', 'v.LOC': 'wszystkich',
    'p.NOM': 'wszystkie', 'p.GEN': 'wszystkich', 'p.DAT': 'wszystkim', 'p.ACC': 'wszystkie', 'p.INS': 'wszystkimi', 'p.LOC': 'wszystkich',
  } });
  PL.pronoun('wszystko', { extra, m: 'everything', forms: 'wszystko wszystkiego wszystkiemu wszystko wszystkim wszystkim -' });
  PL.pronoun('nikt', { extra, m: 'nobody', forms: 'nikt nikogo nikomu nikogo nikim nikim -' });
  PL.pronoun('nic', { extra, m: 'nothing', forms: 'nic niczego/nic niczemu nic niczym niczym -' });

  // Question words with -ś, some…, and -kolwiek, any…: kto, ktoś, ktokolwiek.
  [['ś', 'some'], ['kolwiek', 'any']].forEach(([end, en]) => {
    const add = forms => Object.fromEntries(Object.entries(forms).map(([k, vals]) => [k, vals.map(v => v + end).join('/')]));
    const row = L => PL.CASES.map(c => (L.forms[c] ? L.forms[c].map(v => v + end).join('/') : '-')).join(' ');
    PL.pronoun(`kto${end}`, { extra, m: `${en}body, ${en}one`, forms: row(PL.LEX.kto) });
    PL.pronoun(`co${end}`, { extra, m: `${en}thing`, forms: row(PL.LEX.co) });
    PL.adj(`jaki${end}`, { extra, m: `some, ${en} kind of`, forms: add(PL.LEX.jaki.forms) });
    PL.adj(`który${end}`, { extra, m: `${en} one of them`, forms: add(PL.LEX['który'].forms) });
    PL.adj(`czyj${end}`, { extra, m: `${en}body’s`, forms: add(PL.LEX.czyj.forms) });
  });
}
