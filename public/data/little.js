/* ═══════════════════════════════════════════════════════════════
   data/little.js — Small words, for reading free text

   Used by "Take apart" only: prepositions with the case each one
   asks for, conjunctions, particles, adverbs, and the irregular
   everyday words (one, every, somebody, should). The exercises do not
   depend on this file, so the words with tables are marked `extra`.

   PL.prepositions({ word: { CASE: 'meaning with that case' } })
   PL.little({ word: 'meaning' })
   PL.fixed({ 'z daleka': 'from | far | from afar | daleki' })
   ═══════════════════════════════════════════════════════════════ */

PL.prepositions({
  w: { LOC: 'in, at', ACC: 'into; on (a day)' },
  we: { LOC: 'in, at', ACC: 'into; on (a day)' },
  na: { LOC: 'on, at', ACC: 'onto, to; for' },
  do: { GEN: 'to, into; until' },
  z: { INS: 'with', GEN: 'from, out of; of (jeden z nas, z drewna)' },
  ze: { INS: 'with', GEN: 'from, out of; of' },
  od: { GEN: 'from, since; than' },
  ode: { GEN: 'from' },
  o: { LOC: 'about; at (a time)', ACC: 'for, about (asking, caring); by (o rok starszy); against (oprzeć o ścianę)' },
  po: { LOC: 'after; around, along', ACC: 'for (to fetch); up to; at … each (po dwa złote)' },
  za: { INS: 'behind, beyond', ACC: 'for; in (a time from now); (to) behind', GEN: 'in the days of (za komuny)' },
  przez: { ACC: 'through, across; for (a time); by; because of (przez ciebie)' },
  przeze: { ACC: 'because of; by; through (przeze mnie)' },
  dla: { GEN: 'for' },
  bez: { GEN: 'without' },
  beze: { GEN: 'without' },
  u: { GEN: 'at someone’s; near' },
  przy: { LOC: 'by, near, at' },
  pod: { INS: 'under; near, outside (pod Warszawą, pod domem)', ACC: '(to) under; up to' },
  pode: { INS: 'under', ACC: '(to) under' },
  nad: { INS: 'over; by (water)', ACC: 'to (the water); over' },
  nade: { INS: 'over', ACC: 'over' },
  przed: { INS: 'before, in front of; ago (przed rokiem)', ACC: '(to) in front of' },
  przede: { INS: 'before', ACC: '(to) in front of' },
  między: { INS: 'between, among', ACC: '(to) between' },
  pomiędzy: { INS: 'between', ACC: '(to) between' },
  poza: { INS: 'outside, apart from', ACC: 'out of, beyond' },
  obok: { GEN: 'next to' },
  koło: { GEN: 'near, around' },
  około: { GEN: 'about, around' },
  blisko: { GEN: 'near' },
  wokół: { GEN: 'around' },
  dookoła: { GEN: 'all around' },
  podczas: { GEN: 'during' },
  zamiast: { GEN: 'instead of' },
  oprócz: { GEN: 'besides, except' },
  mimo: { GEN: 'despite', ACC: 'despite (mimo to, mimo wszystko)' },
  pomimo: { GEN: 'despite', ACC: 'despite (pomimo to, pomimo wszystko)' },
  według: { GEN: 'according to' },
  wśród: { GEN: 'among' },
  wzdłuż: { GEN: 'along' },
  naprzeciwko: { GEN: 'opposite' },
  spod: { GEN: 'from under' },
  znad: { GEN: 'from above; from (the water)' },
  zza: { GEN: 'from behind' },
  sprzed: { GEN: 'from before; from in front of (sprzed domu)' },
  spośród: { GEN: 'from among' },
  poniżej: { GEN: 'below, under' },
  powyżej: { GEN: 'above, over' },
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
  żeby: 'so that, that; in order to', aby: 'in order to, so that', by: 'so that; would', niż: 'than', jak: 'how; like, as', jako: 'as',
  ponieważ: 'because', dlatego: 'that’s why', chociaż: 'although', choć: 'although', zanim: 'before', dopóki: 'as long as', oraz: 'and also',
  iż: 'that', jakby: 'as if', choćby: 'even if', ani: 'neither, nor', czyli: 'that is, so', natomiast: 'whereas', zatem: 'therefore', lecz: 'but', kiedy: 'when', podczas: 'during',
  // yes, no and the small colouring words
  tak: 'yes; so', nie: 'not, no', no: 'well, yeah', już: 'already, now', jeszcze: 'still, yet; more', tylko: 'only', też: 'also', także: 'also', również: 'also',
  nawet: 'even', właśnie: 'just, exactly', chyba: 'probably, I think', może: 'maybe', przecież: 'but, after all', prawie: 'almost', dopiero: 'only, not until',
  aż: 'as much as, until', niech: 'let, may', oby: 'if only, I hope', ależ: 'but, oh', nuż: '(a nuż) what if, perhaps', ano: '(informal) well then, so it is', zasię: '(old-fashioned) but, whereas', akurat: 'just then; as it happens', raczej: 'rather',
  naprawdę: 'really', oczywiście: 'of course', niestety: 'unfortunately', podobno: 'apparently, they say', zresztą: 'besides, anyway', wreszcie: 'at last',
  około: 'about', prosto: 'straight', trzeba: 'one has to', można: 'one can', warto: 'it’s worth', wolno: 'one is allowed; slowly', szkoda: 'pity', gorąco: 'hot (gorąco mi: I’m hot); warmly, heartily',
  // question words
  gdzie: 'where', dokąd: 'where to', skąd: 'where from', dlaczego: 'why', którędy: 'which way', czemu: 'why',
  dokądś: 'to somewhere', donikąd: 'to nowhere', nijak: 'in no way', skądkolwiek: 'from anywhere', dokądkolwiek: 'to anywhere', zewsząd: 'from everywhere',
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
  poniżej: 'below', powyżej: 'above',
  // more and most, where they say something of their own; the dictionary has the others
  dawniej: 'in the old days, formerly', najwyraźniej: 'apparently; most clearly', najwidoczniej: 'evidently', najwyżej: 'at most; highest; (informal) if it comes to that', najpóźniej: 'at the latest; latest',
  najwcześniej: 'at the earliest; earliest', prędzej: 'sooner, faster', najprędzej: 'soonest, fastest; at the earliest', najpewniej: 'most likely', najzupełniej: 'utterly', najzwyczajniej: 'quite simply (najzwyczajniej w świecie)',
  krócej: 'shorter, for a shorter time', prościej: 'more simply; straighter', pełniej: 'more fully', pewniej: 'more surely, more confidently', właściwiej: 'more properly', najwłaściwiej: 'most properly',
  słabiej: 'less well, more weakly', najsłabiej: 'least well', liczniej: 'in greater numbers', najliczniej: 'in the greatest numbers', seksowniej: 'more sexily', najseksowniej: 'most sexily', zabawniej: 'more amusingly', najzabawniej: 'most amusingly',
  serio: 'seriously', plus: 'plus', minus: 'minus',
  któż: 'who on earth (literary)', gdzież: 'where on earth (literary)', niechaj: 'let, may (literary, for niech)', trza: 'one has to (folksy, for trzeba)',
  byleby: 'as long as; just so that', aniżeli: 'than (bookish, for niż)', ot: 'just (ot tak: just like that)', toż: 'but surely, why (it is …)',
  naraz: 'at once', piechotą: 'on foot', ciemno: 'dark, in the dark',
  tenże: 'the same, that very (formal)', tegoż: 'of that very (tenże)', temuż: 'to that very (tenże)', tymże: 'that very (tenże)', tejże: 'that very (tenże)',
  wszystek: 'all, the whole (old-fashioned)', wszystka: 'all, the whole (old-fashioned)',
  dwaj: 'two (men)', trzej: 'three (men)', czterej: 'four (men)', obaj: 'both (men)',
  troszkę: 'a little bit', wieloma: 'many', szybciutko: 'quickly', rzędu: 'of the order of; row (rząd)', rzędzie: 'row (rząd)', rzędy: 'rows (rząd)', rzędów: 'rows (rząd)', rzędach: 'rows (rząd)',
  coraz: 'more and more', dobrze: 'well', źle: 'badly', lepiej: 'better', gorzej: 'worse', szybko: 'quickly', powoli: 'slowly', cicho: 'quietly',
  pewnie: 'probably, surely', chętnie: 'gladly', inaczej: 'differently', pół: 'half',
  // greetings and reactions
  cześć: 'hi; bye', dzięki: 'thanks', proszę: 'please; here you are', przepraszam: 'sorry, excuse me', dziękuję: 'thank you', dobranoc: 'good night', hej: 'hey', halo: 'hello? (on the phone); hey', ojej: 'oh dear',
  se: 'for oneself (very informal for sobie; many call it a mistake)', tyś: 'you (ty, with the ending of the verb: tyś był = ty byłeś)', myśmy: 'we (my, with the ending of the verb: myśmy byli = my byliśmy)', sir: 'sir (to an Englishman)',
  hehe: 'ha ha', haha: 'ha ha', cha: 'ha', oj: 'oh; ouch', ej: 'hey', oh: 'oh', ach: 'oh, ah',
  aj: 'ouch; oh no', au: 'ouch', ha: 'ha', hm: 'hm', ba: 'indeed, what is more', hurra: 'hooray', łał: 'wow', phi: 'pooh', tfu: 'ugh (the sound of spitting)',
  puk: 'knock (puk, puk: knock, knock)', bum: 'bang, boom', hop: 'hop, up you go', pozdro: 'greetings (from, to); cheers, bye (slang, for pozdrowienia)',
  // the way people type to each other
  sorki: 'sorry (informal)', siemka: 'hi (slang)', hejka: 'hi (informal)', elo: 'hi, yo (slang)', narka: 'see you (slang)', plis: 'please (slang, from English)', thx: 'thanks (in messages)',
  nwm: 'I don’t know (nie wiem, in messages)', wgl: 'at all; actually, altogether (w ogóle, in messages)', wsm: 'all in all, actually (w sumie, in messages)', zw: 'be right back (zaraz wracam, in messages)', jj: 'I’m back (już jestem, in messages)',
  kc: 'I love you (kocham cię, in messages)', nmzc: 'you’re welcome (nie ma za co, in messages)', dzk: 'thanks (dzięki, in messages)', spox: 'no worries (spoko, in messages)', pzdr: 'best wishes (pozdrawiam, at the end of a message)',
  bd: 'will be (będę, będzie, in messages)', cb: 'you (ciebie, in messages)', tb: 'you (tobie, ciebie, in messages)', czm: 'why (czemu, in messages)', pw: 'private message (prywatna wiadomość)',
  miejscami: 'in places',
  // whose: before a noun; otherwise these are the pronouns her, him, them
  jej: 'her', jego: 'his', ich: 'their',
  // the verb's little companion
  się: 'oneself; each other',
  // shortened in writing, without a dot
  wg: 'according to (według)', nr: 'number (numer)', dr: 'doctor (doktor)', mln: 'million (milion)', mld: 'billion (miliard)',
  zł: 'zloty (złoty)', gr: 'grosz', kg: 'kilo (kilogram)', dag: 'ten grams (dekagram)', g: 'gram', t: 'ton (tona)', km: 'kilometre (kilometr)', m: 'metre (metr)', cm: 'centimetre (centymetr)', mm: 'millimetre (milimetr)', l: 'litre (litr)', ml: 'millilitre (mililitr)', h: 'hour (godzina)',
  pkt: 'point (punkt)', mgr: 'M.A., M.Sc. (magister)', płk: 'colonel (pułkownik)', mjr: 'major', ww: 'the above-mentioned (wyżej wymieniony)',
  tv: 'TV', wc: 'toilet', wf: 'PE (wychowanie fizyczne)', bhp: 'health and safety at work (bezpieczeństwo i higiena pracy)', pesel: 'PESEL (the number every resident of Poland has)', nip: 'NIP (the tax number)',
});

// Shortened with a dot: the last letter of the full word is missing.
PL.abbreviations({
  np: 'for example (na przykład)', itd: 'and so on (i tak dalej)', itp: 'and the like (i tym podobne)', tzn: 'that is (to znaczy)', tj: 'that is (to jest)', tzw: 'so-called (tak zwany)',
  'm in': 'among others (między innymi)', ds: 'for … affairs (do spraw)', ok: 'about (około); OK', ul: 'street (ulica)', al: 'avenue (aleja)', pl: 'square (plac)', św: 'saint (święty)',
  ks: 'Father (ksiądz: before the name of a priest)', bp: 'bishop (biskup)', abp: 'archbishop (arcybiskup)', inż: 'engineer (inżynier)', kpt: 'captain (kapitan)', red: 'editor, edited by (redaktor, redakcja)', reż: 'directed by (reżyseria)',
  hab: '(dr hab.) holder of the degree above a doctorate', lic: 'B.A., B.Sc. (licencjat)', ur: 'born (urodzony)', zm: 'died (zmarły)', ang: 'English (angielski)', art: 'article (artykuł)', str: 'page (strona)', zob: 'see (zobacz)',
  woj: 'province (województwo)', pow: 'district (powiat)', gm: 'municipality (gmina)', kl: 'class, year at school (klasa)', szt: 'piece, item (sztuka)', opak: 'pack (opakowanie)', br: 'this year (bieżącego roku)', tyg: 'week (tydzień)',
  pn: 'Monday (poniedziałek)', pon: 'Monday (poniedziałek)', wt: 'Tuesday (wtorek)', śr: 'Wednesday (środa)', czw: 'Thursday (czwartek)', pt: 'Friday (piątek)', sob: 'Saturday (sobota)', niedz: 'Sunday (niedziela)', nd: 'Sunday (niedziela)',
  prof: 'professor (profesor)', godz: 'o’clock, hour (godzina)', min: 'minute (minuta)', tys: 'thousand (tysiąc)', tel: 'telephone (telefon)', r: 'year (rok)',
  fifa: 'FIFA', ue: 'EU (Unia Europejska)', usa: 'USA', pkp: 'the Polish railways (Polskie Koleje Państwowe)', prl: 'communist Poland (Polska Rzeczpospolita Ludowa)', onz: 'UN (Organizacja Narodów Zjednoczonych)', tvp: 'Polish state television (Telewizja Polska)',
});

// The person ending can sit on the linking word: gdyby + m, "if I"; żeby + ś, "so that you".
PL.linking({ żeby: 'so that', gdyby: 'if', aby: 'so that', jakby: 'as if', by: 'would, so that', choćby: 'even if', oby: 'if only' });

// Two words that settle each other: a form that belongs to several words means the likelier one after this preposition.
PL.together({ 'staw czoła': 'stawić', 'staw czoło': 'stawić', 'do metra': 'metro', 'stacja metra': 'metro', 'stacji metra': 'metro', 'stację metra': 'metro', 'stacją metra': 'metro', 'stacje metra': 'metro', 'linia metra': 'metro', 'linii metra': 'metro', 'na liście': 'lista', 'na listach': 'lista', 'na dnie': 'dno', 'we śnie': 'sen', 'na wierzchu': 'wierzch', 'w pasie': 'pas' });

// Frozen expressions. Many keep a way of declining adjectives that Polish has otherwise lost: like nouns, z daleka as z domu.
PL.fixed({
  'z daleka': 'from | far | from afar | daleki',
  'w ręku': 'in | hand | in one’s hand | ręka',
  'z bliska': 'from | near | from close up | bliski',
  'z głupia frant': 'from | a silly | sly fellow | playing the innocent | głupi',
  'do pełna': 'up to | full | full (what you say at the petrol pump) | pełny',
  'pół raza': 'half | time | half a time (dwa i pół raza: two and a half times) | raz',
  'półtora raza': 'one and a half | times | one and a half times | raz',
  'z dala': 'from | a distance | at a distance, away | dal',
  'w oddali': 'in | the distance | in the distance | daleki',
  'z oddali': 'from | a distance | from afar | daleki',
  'od dawna': 'since | long ago | for a long time (until now) | dawny',
  'od jak dawna': 'since | how | long ago | for how long, since when | dawny',
  'od bardzo dawna': 'since | very | long ago | for a very long time | dawny',
  'z tak daleka': 'from | so | far | from so far away | daleki',
  'od niedawna': 'since | recently | only recently, for a short time now | niedawny',
  'do niedawna': 'until | recently | until recently | niedawny',
  'do późna': 'until | late | until late | późny',
  'od nowa': 'from | new | all over again | nowy',
  'za młodu': 'in | youth | in one’s youth | młody',
  'na wznak': 'on | the back | on one’s back, face up',
  'na domiar złego': 'on top of | the measure | of bad | to make matters worse | zły',
  'na przekór': 'in | defiance | in defiance of (+ dative)',
  'po omacku': 'by | feel | groping in the dark',
  'za bezcen': 'for | next to nothing | dirt cheap',
  'a nuż': 'and | perhaps | what if (it works after all)',
  'o dziwo': 'oh | wonder | strangely enough',
  'a propos': 'à | propos | by the way; on the subject of',
  'w mig': 'in | a blink | in no time',
  'po trochu': 'bit | by bit | little by little',
  'z poważaniem': 'with | respect | Yours sincerely (at the end of a letter) | poważanie',
  'na stojąco': 'on | standing | standing up | stojąco',
  'na siedząco': 'on | sitting | sitting down | siedząco',
  'na leżąco': 'on | lying | lying down | leżąco',
  'za kulisami': 'behind | the wings | behind the scenes | kulisa',
  'na pół': 'in | half | in half; half- (na pół żywy)',
  'na nowo': '(how) | new | anew, again | nowy',
  'z wolna': '(how) | slow | slowly, little by little | wolny',
  'z rzadka': '(how) | rare | now and then | rzadki',
  'z lekka': '(how) | light | slightly | lekki',
  'z grubsza': '(how) | thicker | roughly | grubszy',
  'z gorąca': 'from | heat | from the heat | gorący',
  'z zimna': 'from | cold | from the cold | zimny',
  'do syta': 'to | full | one’s fill | syty',
  'do czysta': 'to | clean | until it is clean | czysty',
  'do cna': 'to | (all) | completely',
  'za młodu': 'in | young | in one’s youth | młody',
  'po cichu': '(how) | quiet | quietly; on the quiet | cichy',
  'po ciemku': '(how) | dark | in the dark | ciemny',
  'po trochu': '(how) | a little | little by little | trochę',
  'po prostu': '(how) | simple | simply, just | prosty',
  'po kryjomu': '(how) | hidden | in secret',
  'po omacku': '(how) | groping | feeling one’s way in the dark',
  'na pewno': '(how) | sure | certainly | pewny',
  'na próżno': '(how) | empty | in vain | próżny',
  'na serio': '(how) | serious | seriously',
  'na oślep': '(how) | blind | blindly, without looking',
  'na czczo': '(how) | not having eaten | on an empty stomach',
  'na bieżąco': '(how) | running | as things happen; up to date | bieżący',
  'na stałe': '(how) | constant | for good, permanently | stały',
  'na dobre': '(how) | good | for good | dobry',
  'na całego': '(how) | whole | all out | cały',
  'na żywo': '(how) | living | live | żywy',
  'na odwrót': '(how) | turning back | the other way round',
  'na opak': '(how) | backwards | the wrong way round',
  'na oścież': '(how) | full width | wide open',
  'na przemian': '(how) | changing | by turns',
  'na wynos': '(how) | carrying out | to take away | wynosić',
  'na co dzień': '(how) | each | day | in everyday life',
  'na razie': 'for | the moment | for now',
  'na jawie': 'in | waking life | while awake',
  'na jaw': 'into | the open | to light (wyjść na jaw, to come to light)',
  'na zewnątrz': 'on | the outside | outside, out',
  'z zewnątrz': 'from | the outside | from outside',
  'od zewnątrz': 'from | the outside | from the outside',
  'do wewnątrz': 'to | the inside | inwards',
  'od wewnątrz': 'from | the inside | from within',
  'z wewnątrz': 'from | the inside | from inside',
  'na prawo': 'to | the right | to the right, on the right | prawy',
  'na lewo': 'to | the left | to the left, on the left | lewy',
  'w prawo': 'to | the right | to the right | prawy',
  'w lewo': 'to | the left | to the left | lewy',
  'za darmo': '(how) | for nothing | for free',
  'na darmo': '(how) | for nothing | in vain',
  'za mąż': 'to | husband | (wyjść za mąż) to marry, said of a woman | mąż',
  'w zamian': 'in | exchange | in exchange, in return',
  'w poprzek': 'in | crossways | across',
  'w mig': 'in | a blink | in no time',
  'w bród': 'in | plenty | in plenty',
  'z rana': 'from | morning | early in the morning | rano',
  'od rana': 'since | morning | since the morning | rano',
  'od wczoraj rana': 'since | yesterday | morning | since yesterday morning | rano',
  'do rana': 'until | morning | until the morning | rano',
  'z samego rana': 'from | the very | morning | first thing in the morning | rano',
  'od samego rana': 'since | the very | morning | since early morning | rano',
  'od wczesnego rana': 'since | early | morning | since early morning | rano',
  'nad ranem': 'towards | morning | in the small hours | rano',
  'za dnia': 'in | day | by day, in daylight | dzień',
  'w sam raz': 'at | the very | time | just right | raz',
  'bez mała': 'without | little | almost | mały',
  'bez ogródek': 'without | beating about the bush | bluntly',
  'do upadłego': 'until | fallen | until one drops | upadły',
  'na ty': 'on | you | on first-name terms (saying ty, not pan or pani) | ty',
  'nade wszystko': 'over | everything | more than anything | wszystko',
  'innymi słowy': 'with other | words | in other words | słowo',
  'jako tako': 'somehow | so | so-so, tolerably',
  'tak czy siak': 'this way | or | that way | either way, anyway',
  'z nudów': 'out of | boredom | out of boredom | nuda',
  'od razu': 'at | once | at once, straight away | raz',
  'od zera': 'from | zero | from scratch | zero',
  'od czasu do czasu': 'from | time | to | time | from time to time | czas',
  'z dnia na dzień': 'from | day | to | day | from day to day; overnight | dzień',
  'z braku': 'for | lack | for lack of | brak',
  'na myśli': 'in | mind | in mind | myśl',
});

/* ── Short adjectives ──
   Some adjectives have a second form, for him or for a masculine thing, and only after a verb: jestem gotów, but gotowy obiad,
   and a woman is gotowa. With the meaning it has there. */

PL.afterVerb({
  gotów: 'gotowy | ready', zdrów: 'zdrowy | well, healthy', ciekaw: 'ciekawy | curious', pewien: 'pewny | sure, certain',
  świadom: 'świadomy | aware (of: GEN)', nieświadom: 'nieświadomy | unaware (of: GEN)', godzien: 'godny | worthy (of: GEN)',
  niegodzien: 'niegodny | unworthy (of: GEN)', łaskaw: 'łaskawy | kind', wesół: 'wesoły | cheerful', żyw: 'żywy | alive',
  syt: 'syty | full, not hungry any more', winien: 'winny | owing; guilty, at fault',
});

/* ── Irregular everyday words ──
   Adjectives that lose or change something in the nominative: jeden, but jednego, jedna. */

{
  const extra = true;
  PL.adj('jeden', { extra, m: 'one; a certain', like: 'jedny', vir: 'jedni', n: 'jedno' });
  PL.adj('niejeden', { extra, m: 'more than one, many a', like: 'niejedny', vir: 'niejedni', n: 'niejedno' });
  PL.adj('żaden', { extra, m: 'no, not any', like: 'żadny', vir: 'żadni', note: 'Always with *nie*: *Nie mam żadnych pytań*, I have no questions.' });
  PL.adj('pewien', { extra, m: 'a certain, some', like: 'pewny', vir: 'pewni', note: '*pewnego dnia*, one day. *Jestem pewien*, I’m sure, belongs to another word: *pewny*.' });
  PL.adj('sam', { extra, m: 'alone, by oneself; the very', like: 'samy', vir: 'sami', n: 'samo', note: '*Zrobiłam to sama*, I did it myself. With *ten*: *ten sam*, the same.' });
  PL.adj('pełen', { extra, m: 'full (of)', like: 'pełny', vir: 'pełni' });
  PL.adj('wart', { extra, m: 'worth', like: 'warty', vir: 'warci' });
  PL.adj('niewart', { extra, m: 'not worth', like: 'niewarty', vir: 'niewarci' });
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
  PL.adj('niczyj', { extra, m: 'nobody’s', forms: Object.fromEntries(Object.entries(PL.LEX.czyj.forms).map(([k, vals]) => [k, vals.map(v => `ni${v}`).join('/')])) });

  // Question words with -ś, some…, and -kolwiek, any…: kto, ktoś, ktokolwiek.
  [['ś', 'some'], ['kolwiek', 'any']].forEach(([end, en]) => {
    const add = forms => Object.fromEntries(Object.entries(forms).map(([k, vals]) => [k, vals.map(v => v + end).join('/')]));
    const row = L => PL.CASES.map(c => (L.forms[c] ? L.forms[c].map(v => v + end).join('/') : '-')).join(' ');
    PL.pronoun(`kto${end}`, { extra, m: `${en}body, ${en}one`, forms: row(PL.LEX.kto) });
    PL.pronoun(`co${end}`, { extra, m: `${en}thing`, forms: row(PL.LEX.co) });
    PL.adj(`jaki${end}`, { extra, m: `some, ${en} kind of`, forms: add(PL.LEX.jaki.forms) });
    PL.adj(`który${end}`, { extra, m: `${en} one of them`, forms: add(PL.LEX['który'].forms) });
    PL.adj(`czyj${end}`, { extra, m: `${en}body’s`, forms: add(PL.LEX.czyj.forms) });
    PL.pronoun(`ile${end}`, { extra, m: `${en} number of`, forms: `ile${end} ilu${end} ilu${end} ile${end}/ilu${end} iloma${end}/ilu${end} ilu${end} -` });
  });
}
