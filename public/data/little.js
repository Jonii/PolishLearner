/* ═══════════════════════════════════════════════════════════════
   data/little.js — Words that never change, for reading free text

   Used by "Take apart" only: prepositions with the case each one
   asks for, conjunctions, particles, adverbs, numbers. The exercises
   do not depend on this file.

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
  że: 'that', więc: 'so', jednak: 'however', jeśli: 'if', jeżeli: 'if', gdy: 'when', gdyby: 'if (it were so)', gdybym: 'if I', gdybyś: 'if you',
  żeby: 'so that, to', żebym: 'so that I', żebyś: 'so that you', aby: 'in order to', by: 'so that; would', niż: 'than', jak: 'how; like, as', jako: 'as',
  ponieważ: 'because', dlatego: 'that’s why', chociaż: 'although', choć: 'although', zanim: 'before', dopóki: 'as long as', oraz: 'and also',
  ani: 'neither, nor', czyli: 'that is, so', natomiast: 'whereas', zatem: 'therefore', lecz: 'but', kiedy: 'when', podczas: 'during',
  // yes, no and the small colouring words
  tak: 'yes; so', nie: 'not, no', no: 'well, yeah', już: 'already, now', jeszcze: 'still, yet; more', tylko: 'only', też: 'also', także: 'also', również: 'also',
  nawet: 'even', właśnie: 'just, exactly', chyba: 'probably, I think', może: 'maybe', przecież: 'but, after all', prawie: 'almost', dopiero: 'only, not until',
  aż: 'as much as, until', jeden: 'one', niech: 'let', oby: 'may it be', ależ: 'but, oh', akurat: 'just then; as it happens', raczej: 'rather',
  naprawdę: 'really', oczywiście: 'of course', niestety: 'unfortunately', podobno: 'apparently, they say', zresztą: 'besides, anyway', wreszcie: 'at last',
  około: 'about', prosto: 'straight', trzeba: 'one has to', można: 'one can', warto: 'it’s worth', wolno: 'one is allowed; slowly', szkoda: 'pity',
  // question words
  gdzie: 'where', dokąd: 'where to', skąd: 'where from', dlaczego: 'why', ile: 'how much, how many', którędy: 'which way', czemu: 'why',
  // time
  teraz: 'now', dziś: 'today', dzisiaj: 'today', jutro: 'tomorrow', wczoraj: 'yesterday', zawsze: 'always', nigdy: 'never', często: 'often', czasem: 'sometimes',
  czasami: 'sometimes', rzadko: 'rarely', zwykle: 'usually', wtedy: 'then', potem: 'then, later', później: 'later', zaraz: 'in a moment', wkrótce: 'soon',
  niedługo: 'soon', nagle: 'suddenly', ciągle: 'still, constantly', wciąż: 'still', długo: 'for a long time', dawno: 'long ago', wcześnie: 'early', wcześniej: 'earlier',
  późno: 'late', rano: 'in the morning', wieczorem: 'in the evening', codziennie: 'every day', kiedyś: 'once, some day', latem: 'in summer', zimą: 'in winter', natychmiast: 'at once', najpierw: 'first',
  // place
  tu: 'here', tutaj: 'here', tam: 'there', wszędzie: 'everywhere', nigdzie: 'nowhere', gdzieś: 'somewhere', daleko: 'far', blisko: 'near', obok: 'beside',
  niedaleko: 'not far', naprzeciwko: 'opposite', wewnątrz: 'inside', stąd: 'from here', stamtąd: 'from there', razem: 'together', osobno: 'separately',
  // how and how much
  bardzo: 'very', dużo: 'a lot', mało: 'little, few', trochę: 'a little', więcej: 'more', mniej: 'less', najbardziej: 'most', bardziej: 'more', dość: 'enough, quite',
  dosyć: 'enough, quite', wiele: 'many', kilka: 'a few', parę: 'a couple', mnóstwo: 'loads of', tyle: 'so much', zbyt: 'too', całkiem: 'quite', zupełnie: 'completely',
  coraz: 'more and more', dobrze: 'well', źle: 'badly', lepiej: 'better', gorzej: 'worse', szybko: 'quickly', powoli: 'slowly', cicho: 'quietly',
  pewnie: 'probably, surely', chętnie: 'gladly', inaczej: 'differently', sam: 'alone, by oneself', sama: 'alone, by oneself', sami: 'alone, by themselves', pół: 'half',
  // greetings and reactions
  cześć: 'hi; bye', dzięki: 'thanks', proszę: 'please; here you are', przepraszam: 'sorry, excuse me', dobranoc: 'good night', hej: 'hey', ojej: 'oh dear',
  // whose: before a noun; otherwise these are the pronouns her, him, them
  jej: 'her', jego: 'his', ich: 'their', swego: 'one’s own', swej: 'one’s own', swym: 'one’s own', swych: 'one’s own', swe: 'one’s own', swą: 'one’s own', swa: 'one’s own',
  // the verb's little companion
  się: 'oneself; each other',
  // numbers, as they stand in the dictionary
  zero: 'zero', dwa: 'two', dwie: 'two', dwóch: 'two', trzy: 'three', trzech: 'three', cztery: 'four', czterech: 'four', pięć: 'five', pięciu: 'five', sześć: 'six', siedem: 'seven', osiem: 'eight',
  dziewięć: 'nine', dziesięć: 'ten', jedenaście: 'eleven', dwanaście: 'twelve', piętnaście: 'fifteen', dwadzieścia: 'twenty', trzydzieści: 'thirty', czterdzieści: 'forty',
  pięćdziesiąt: 'fifty', sto: 'a hundred', dwieście: 'two hundred', pięćset: 'five hundred', tysiąc: 'a thousand', oba: 'both', obie: 'both',
});
