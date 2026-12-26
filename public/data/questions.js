/* ═══════════════════════════════════════════════════════════════
   data/questions.js — Question words and their relatives

   kto → ten, ktoś, nikt, ktokolwiek. A dozen question words, each at
   the head of a family built the same way, so the whole of it fits
   in one grid: PL.pattern('questions'), shown with the group in the
   rules view and as a hint in practice.

   The rows of the nests below make the cards: build it (kto → ktoś),
   say what it means, and find its form in a sentence. `trap` is the
   relative that is easiest to confuse it with.
   ═══════════════════════════════════════════════════════════════ */

PL.groups('building', [
  { id: 'QWORD', before: 'VRB', t: 'Question words and their relatives', pl: 'zaimki i przysłówki', pattern: 'questions',
    intro: 'Every question word heads a small family, and all the families are built alike. *kto* asks, *ten* answers, *ktoś* is somebody, *nikt* is nobody, *ktokolwiek* is anybody at all. Learn the pieces once and you can read the whole grid, case endings included, because they stay where they were: *z kim → z kimś, z nikim, z kimkolwiek*.' },
]);

PL.pattern('questions', {
  t: 'Question words and their relatives', kind: 'grid',
  head: ['it asks', 'it points: *t-*', 'some: *-ś*', 'none: *ni-*', 'any: *-kolwiek*', 'all: *wsz-*'],
  rules: [null, 'QW:that', 'QW:some', 'QW:none', 'QW:any', 'QW:all'],      // which rule each column shows
  rows: [
    ['kto', 'who', 'ten', 'ktoś', 'nikt', 'ktokolwiek', 'wszyscy, każdy'],
    ['co', 'what', 'to', 'coś', 'nic', 'cokolwiek', 'wszystko'],
    ['gdzie', 'where', 'tu, tam', 'gdzieś', 'nigdzie', 'gdziekolwiek', 'wszędzie'],
    ['skąd', 'where from', 'stąd, stamtąd', 'skądś', 'znikąd', 'skądkolwiek', 'zewsząd'],
    ['dokąd', 'where to', 'dotąd, tam', 'dokądś', 'donikąd', 'dokądkolwiek', ''],
    ['kiedy', 'when', 'wtedy', 'kiedyś', 'nigdy', 'kiedykolwiek', 'zawsze'],
    ['jak', 'how', 'tak', 'jakoś', 'nijak', 'jakkolwiek', ''],
    ['jaki', 'what kind of', 'taki', 'jakiś', 'żaden', 'jakikolwiek', 'wszelki, każdy'],
    ['który', 'which', 'ten', 'któryś', 'żaden', 'którykolwiek', 'każdy'],
    ['czyj', 'whose', '', 'czyjś', 'niczyj', 'czyjkolwiek', ''],
    ['ile', 'how much', 'tyle', 'ileś', '', 'ilekolwiek', ''],
    ['którędy', 'which way', 'tędy', '', '', '', ''],
    ['dlaczego', 'why', 'dlatego', '', '', '', ''],
  ],
  note: 'The case endings go on the question word itself: *kogo → kogoś, nikogo, kogokolwiek*; *jakiego → jakiegoś, jakiegokolwiek*. With the words in *ni-*, and with *żaden*, the verb keeps its *nie*: *Nikt nie wie*. Only *niczyj*, *znikąd* and *donikąd* often do without it.',
});

PL.affixes({ '-edy': 'time', '-ędy': 'way', '-ąd': 'place', 'ni-': 'no', 'byle': 'any old' });

PL.rules('building', 'QWORD', {
  'QW:that': { o: 2.3, f: 3, t: 'The answers have a *t* in them: *jak → tak, skąd → stąd*',
    x: 'Most questions have a *k*, a *j* or a *g*, and the words that answer them have a *t*: *jak → tak* (how, so), *jaki → taki* (what kind, such), *ile → tyle* (how much, that much), *kiedy → wtedy* (when, then), *gdzie → tam* (where, there), *skąd → stąd* (from where, from here), *dlaczego → dlatego* (why, that’s why). English has the same old pair: *wh-* asks and *th-* answers, *where* and *there*, *when* and *then*. Together the two join sentences: *Zjedz tyle, ile chcesz* = eat as much as you want.' },
  'QW:some': { o: 1.4, f: 3, t: '*-ś*: somebody, something, somewhere',
    x: 'Put *-ś* on a question word and it stops asking: *kto* who → *ktoś* someone, *gdzie* → *gdzieś* somewhere, *jaki* → *jakiś* some kind of. The case ending stays inside, before the *-ś*: *kogo → kogoś*, *jakiego → jakiegoś*. In a question English changes *some* to *any*, and Polish does not: *Czy ktoś dzwonił?* = Did anyone call? A few old words have *nie-* in front instead, and there it does not mean *not*: *niektórzy* some people, *niekiedy* at times, *nieco* a little.' },
  'QW:none': { o: 1.8, f: 3, t: '*ni-*: nobody, nothing, never',
    x: 'With *ni-* there is none: *nikt* nobody, *nic* nothing, *nigdzie* nowhere, *nigdy* never. The verb still gets its *nie*, as if you said “nobody doesn’t know”: *Nikt nie wie*. They pile up happily: *Nikt nigdy nic nie mówi* = nobody ever says anything. For *jaki* and *który* the word is *żaden* (no, not any): *Nie mam żadnych pytań*. As the object of a negated verb both *nic* and *niczego* are fine: *Nic nie widzę, Niczego nie widzę*.' },
  'QW:any': { o: 12.4, f: 2, t: '*-kolwiek* and *byle*: any at all, any old',
    x: '*-kolwiek* leaves it completely open: *ktokolwiek* anyone at all, *cokolwiek* whatever, *gdziekolwiek* wherever. It too comes after the case ending: *kogokolwiek, jakiegokolwiek*. *byle* in front is less polite, it means any old one, never mind how bad: *byle co* any old thing, *byle jak* any old how, *byle kto* just anybody.' },
  'QW:all': { o: 2.7, f: 3, t: '*wsz-*: all, every; and *co* tydzień',
    x: 'The piece *wsz-* means *all*: *wszystko* everything, *wszyscy* everyone, *wszędzie* everywhere, *zawsze* always (“for all”). *wszyscy* is for men and mixed company, *wszystkie* for women, children, animals and things: *wszyscy ludzie, wszystkie domy*. One at a time it is *każdy* (each, every, anyone). With time, *co* means *every*: *co tydzień* every week, *co roku* every year, *co drugi dzień* every other day.' },
});

/* ══ The answers: t- ══ */

PL.nest({
  id: 'q-that', root: '-t-', gloss: 'that: the words that answer', kind: 'pattern',
  roots: { t: 'that', tego: 'that', tem: 'that', tam: 'there', tym: 'that', czas: 'time' },
  intro: 'Find the *t*. It is the *t* of *to* and *ten*, and it points: *t|ak* that way, *t|yle* that much, *w|t|edy* at that time, *s|t|ąd* from this place, *dla|tego* for that.',
  m: [
    ['tak', 't|-ak', 'like this, so; yes', 'QW:that', 'jak', { gl: ['that', 'way'], pos: 'adv', trap: 'how, as',
      n: 'And because “it is so” is a way of agreeing, *tak* is also “yes”.', ex: [
        ['Nie mów {tak}!', 'Don’t talk like that!'],
        ['Zrób to {tak}, jak ci pokazałem.', 'Do it the way I (m.) showed you.'],
        ['On zawsze {tak} robi.', 'He always does that. (acts that way)'],
        ['Nie jest {tak} źle, jak myślisz.', 'It’s not as bad as you think.'],
      ] }],
    ['taki', 't|-aki', 'such, like this; so', 'QW:that', 'jaki', { gl: ['that', 'kind of'], pos: 'adj', trap: 'what kind of',
      n: 'English *so* before an adjective is *taki* or *tak*: *taki duży, tak duży* = so big. Before an adverb it is only *tak*: *tak szybko* = so fast.', ex: [
        ['Nie lubię {takich} filmów.', 'I don’t like films like that.'],
        ['Mam {taki} sam telefon jak ty.', 'I have the same phone as you.'],
        ['Dlaczego jesteś {taka|tak} smutna?', 'Why are you so sad? (to a woman)'],
        ['Nie wpuszczą cię w {takim} stroju.', 'They won’t let you in dressed like that.'],
      ] }],
    ['tyle', 't|-yle', 'so much, so many, that much', 'QW:that', 'ile', { fm: 'how much, how many', gl: ['that', 'much'], pos: 'adv', trap: 'how much, how many', ex: [
      ['Mam dziś {tyle} pracy!', 'I have so much work today!'],
      ['Zjedz {tyle}, ile chcesz.', 'Eat as much as you want.'],
      ['Marcin zarabia dwa razy {tyle}, ile ja.', 'Marcin earns twice as much as I do.'],
    ] }],
    ['tam', 't|-am', 'there', 'QW:that', 'gdzie', { gl: ['that', 'place'], pos: 'adv', trap: 'here', nobuild: true, ex: [
      ['Usiądź {tam}, przy oknie.', 'Sit over there, by the window.'],
      ['Uroczystość jest w ratuszu, spotkajmy się {tam}.', 'The ceremony is at the town hall, let’s meet there.'],
    ] }],
    ['wtedy', 'w-|t|-edy', 'then, at that time', 'QW:that', 'kiedy', { gl: ['in', 'that', 'time'], pos: 'adv', trap: 'when', ex: [
      ['Mieszkaliśmy {wtedy} w Łodzi.', 'We were living in Łódź then.'],
      ['Zadzwoń {wtedy}, kiedy będziesz gotowy.', 'Call when you’re ready. (to a man)'],
      ['Miałam {wtedy} fazę na różowe włosy.', 'I was going through a pink-hair phase back then. (a woman speaking)'],
    ] }],
    ['stąd', 's-|t|-ąd', 'from here; that is why', 'QW:that', 'skąd', { gl: ['from', 'this', 'place'], pos: 'adv', trap: 'from where', ex: [
      ['Nie jestem {stąd}.', 'I’m not from here.'],
      ['Czy daleko {stąd} do dworca?', 'Is it far from here to the station?'],
      ['Szlak zaczyna się niedaleko {stąd}.', 'The trail starts not far from here.'],
    ] }],
    ['stamtąd', 's-|tam|-tąd', 'from there', 'QW:that', 'skąd', { gl: ['from', 'there', 'place'], pos: 'adv', trap: 'from here', ex: [['Byłam w sklepie, właśnie {stamtąd} wracam.', 'I (f.) was at the shop, I’m just coming back from there.']] }],
    ['dotąd', 'do-|t|-ąd', 'until now, so far; up to here', 'QW:that', 'dokąd', { gl: ['as far as', 'this', 'place'], pos: 'adv', trap: 'where to', n: 'Polish measures time with the words for place: “as far as this place” is “until now”.', ex: [
      ['Nikt mi {dotąd} tego nie powiedział.', 'Nobody has told me that until now.'],
    ] }],
    ['odtąd', 'od-|t|-ąd', 'from then on, since then; from now on', 'QW:that', 'odkąd', { gl: ['from', 'this', 'place'], fm: 'since when, ever since', pos: 'adv', trap: 'until now', ex: [
      ['Poznali się w szkole i {odtąd} są przyjaciółmi.', 'They met at school and have been friends ever since.'],
    ] }],
    ['tędy', 't|-ędy', 'this way', 'QW:that', 'którędy', { gl: ['this', 'way'], pos: 'adv', trap: 'which way', ex: [
      ['Chodźmy {tędy}, będzie szybciej.', 'Let’s go this way, it’ll be quicker.'],
      ['Chodź {tędy}, tam jest błoto.', 'Come this way, it’s muddy over there.'],
    ] }],
    ['dlatego', 'dla-|tego', 'that’s why', 'QW:that', 'dlaczego', { gl: ['for', 'that'], pos: 'adv', trap: 'why', n: '*dlatego, że* is “because”: “for this, that …”.', ex: [
      ['Jestem chory, {dlatego} zostaję w domu.', 'I’m ill, that’s why I’m staying at home. (a man speaking)'],
      ['Nie idę {dlatego}, że nie mam czasu.', 'The reason I’m not going is that I have no time.'],
      ['To bzdura, {dlatego} nawet nie odpisałem.', 'It’s nonsense, that’s why I didn’t even write back. (a man speaking)'],
    ] }],
    ['potem', 'po-|tem', 'then, afterwards, later', 'QW:that', 'to', { fm: 'this, that', gl: ['after', 'that'], pos: 'adv', trap: 'before, earlier', n: '*tem* is an old form of *tym*, so *potem* is simply “after that”.', ex: [
      ['Najpierw obiad, {potem|później|a potem|a później} deser.', 'Lunch first, then dessert.'],
    ] }],
    ['przedtem', 'przed-|tem', 'before that, previously', 'QW:that', 'to', { fm: 'this, that', gl: ['before', 'that'], pos: 'adv', trap: 'then, afterwards', ex: [
      ['Nigdy {przedtem|wcześniej|dotąd} tu nie byłem.', 'I (m.) had never been here before.'],
    ] }],
    ['zatem', 'za-|tem', 'so, therefore (formal)', 'QW:that', 'to', { fm: 'this, that', gl: ['behind', 'that'], pos: 'adv', trap: 'meanwhile', lit: 'following that', n: 'What comes behind something follows from it.' }],
    ['tymczasem', 'tym|czas|-em', 'meanwhile; and yet', 'QW:that', 'czas', { gl: ['that', 'time', ''], pos: 'adv', trap: 'at that time', n: 'An instrumental that froze: *tym czasem*, “with that time”.', ex: [
      ['Odpocznij, a ja {tymczasem|w tym czasie|w międzyczasie} zrobię kolację.', 'Have a rest, and meanwhile I’ll make dinner.'],
    ] }],
  ],
});

PL.items('QW:that', [
  ['tyle', 'Kup tyle chleba, {ile} trzeba.', 'Buy as much bread as we need.', { lem: 'ile', free: true, q: 'Which question word goes with it?', o: [['ilu', '*ilu* counts men: *tylu ludzi, ilu trzeba*.'], 'jak', 'kiedy'] }],
  ['tam', 'Wróć tam, {skąd} przyszedłeś.', 'Go back where you came from. (to a man)', { lem: 'skąd', free: true, q: 'Which question word goes with it?', o: [['gdzie', 'That is where somebody is. Here it is where from.'], ['dokąd', 'That is where to. Here it is where from.'], 'kiedy'] }],
  ['tak', 'Zrób to tak, {jak} uważasz.', 'Do it the way you think best.', { lem: 'jak', free: true, q: 'Which question word goes with it?', o: [['jaki', '*jaki* goes with a thing and *taki*: *taki dom, jaki lubisz*.'], 'ile', 'kiedy'] }],
  ['to', 'Rób to, {co} lubisz.', 'Do what you like doing.', { lem: 'co', free: true, q: 'Which question word goes with it?', o: [['kto', '*kto* is for people.'], ['czego', 'That is the genitive. *lubić* takes the accusative.'], 'czym'] }],
  ['ten', 'Ten, {kto|który} pierwszy skończy, wygrywa.', 'The one who finishes first wins.', { lem: 'kto', free: true, q: 'Which question word goes with it?', o: [['co', '*co* is for things.'], 'kogo', 'komu'] }],
  ['wtedy', 'Najlepiej pracuję wtedy, {kiedy|gdy} wszyscy śpią.', 'I work best when everyone is asleep.', { lem: 'kiedy', free: true, q: 'Which question word goes with it?', o: ['gdzie', 'skąd', 'ile'] }],
  ['taki', 'Kocham cię takim, {jakim|jaki} jesteś.', 'I love you the way you are. (to a man)', { lem: 'jaki', free: true, q: 'Which question word goes with it?', o: [['jak', '*jak* goes with *tak* and says how something is done.'], 'jakiego', 'który'] }],
  ['tam', 'Zostań tam, {gdzie} jesteś, przyjadę po ciebie.', 'Stay where you are, I’ll come and get you.', { lem: 'gdzie', free: true, q: 'Which question word goes with it?', o: [['dokąd', 'That is where to. Here somebody stays put.'], ['skąd', 'That is where from. Here somebody stays put.'], 'kiedy'] }],
  ['to', 'Daj jej to, {czego} potrzebuje.', 'Give her what she needs.', { lem: 'co', free: true, q: 'Which question word goes with it?', o: [['co', '*potrzebować* wants the genitive.'], 'czemu', 'kogo'], n: '*potrzebować* wants the genitive, so *co* becomes *czego*.' }],
  ['kto', 'Kto pierwszy, {ten} lepszy!', 'First come, first served!', { lem: 'ten', free: true, q: 'Which word answers the question word?', n: '“Whoever is first, that one is better.”' }],
]);

/* ══ Some: -ś ══ */

PL.nest({
  id: 'q-some', root: '-ś', gloss: 'some: not asking any more', kind: 'pattern',
  intro: 'The question word stays whole, ending and all, and *-ś* closes it off: *kim? → z kimś*.',
  m: [
    ['ktoś', 'kto|-ś', 'someone, somebody', 'QW:some', 'kto', { gl: ['who', 'some…'], trap: 'no one, nobody', ex: [
      ['{Ktoś} do ciebie dzwonił.', 'Someone phoned for you.'],
      ['Rozmawiałam wczoraj z {kimś} z twojej firmy.', 'I (f.) talked to someone from your company yesterday.'],
      ['Czy jest tu {ktoś|ktokolwiek}, kto mówi po angielsku?', 'Is there anyone here who speaks English?'],
      ['Szukam {kogoś} do pomocy.', 'I’m looking for someone to help out.'],
      ['Daj to {komuś} innemu.', 'Give it to someone else.'],
    ] }],
    ['coś', 'co|-ś', 'something', 'QW:some', 'co', { gl: ['what', 'some…'], trap: 'nothing', n: 'An adjective after *coś* goes into the genitive: *coś ładnego*, “something of nice”.', ex: [
      ['Chcesz {coś|czegoś} do picia?', 'Do you want something to drink?'],
      ['Boisz się {czegoś}?', 'Are you afraid of something?'],
      ['Zajmij się {czymś}!', 'Find yourself something to do!'],
      ['Kupiłam ci {coś} ładnego.', 'I (f.) bought you something nice.'],
    ] }],
    ['gdzieś', 'gdzie|-ś', 'somewhere', 'QW:some', 'gdzie', { gl: ['where', 'some…'], pos: 'adv', trap: 'nowhere', ex: [
      ['{Gdzieś} już go widziałem.', 'I’ve (m.) seen him somewhere before.'],
      ['Twoje klucze muszą {gdzieś} tu być.', 'Your keys must be here somewhere.'],
    ] }],
    ['kiedyś', 'kiedy|-ś', 'once, some time ago; some day', 'QW:some', 'kiedy', { gl: ['when', 'some…'], pos: 'adv', trap: 'never', n: 'It looks both ways, back into the past and ahead into the future. The verb tells you which.', ex: [
      ['{Kiedyś} tu mieszkałem.', 'I (m.) used to live here.'],
      ['Musimy się {kiedyś} spotkać.', 'We have to meet up some day.'],
    ] }],
    ['jakoś', 'jak|-oś', 'somehow', 'QW:some', 'jak', { gl: ['how', 'some…'], pos: 'adv', trap: 'in no way', n: '*Jakoś to będzie* (“it will be somehow”) is half a philosophy of life: things will work themselves out.', ex: [
      ['Nie martw się, {jakoś} to będzie.', 'Don’t worry, it’ll work out somehow.'],
      ['Muszę to {jakoś} naprawić.', 'I have to fix this somehow.'],
    ] }],
    ['jakiś', 'jaki|-ś', 'some, some kind of, a', 'QW:some', 'jaki', { gl: ['what kind of', 'some…'], pos: 'adj', trap: 'what kind of', n: 'With a number it means “about”, as *some* does in English: *jakieś dwadzieścia osób* = some twenty people.', ex: [
      ['Przyszedł {jakiś} pan i pyta o ciebie.', 'Some man is here, asking for you.'],
      ['Masz {jakieś|jakiekolwiek} pytania?', 'Do you have any questions?'],
      ['Szukam {jakiegoś} taniego hotelu.', 'I’m looking for a cheap hotel of some kind.'],
      ['Czekaliśmy {jakieś} dwadzieścia minut.', 'We waited some twenty minutes.'],
    ] }],
    ['któryś', 'który|-ś', 'one of them, some', 'QW:some', 'który', { gl: ['which', 'some…'], pos: 'adj', trap: 'none of them', ex: [
      ['{Któryś|Któraś|Któreś} z was musi zostać.', 'One of you has to stay.'],
      ['{Któregoś} dnia wszystko zrozumiesz.', 'One day you’ll understand everything.'],
    ] }],
    ['czyjś', 'czyj|-ś', 'someone’s, somebody’s', 'QW:some', 'czyj', { gl: ['whose', 'some…'], pos: 'adj', trap: 'nobody’s', ex: [
      ['Znalazłam {czyjś} telefon.', 'I (f.) found someone’s phone.'],
      ['Usłyszałem na schodach {czyjeś} kroki.', 'I (m.) heard someone’s footsteps on the stairs.'],
    ] }],
    ['skądś', 'skąd|-ś', 'from somewhere', 'QW:some', 'skąd', { gl: ['from where', 'some…'], pos: 'adv', trap: 'out of nowhere', ex: [['{Skądś} cię znam.', 'I know you from somewhere.']] }],
    ['dokądś', 'dokąd|-ś', '(to) somewhere', 'QW:some', 'dokąd', { gl: ['where to', 'some…'], pos: 'adv', trap: '(to) nowhere', n: 'In everyday speech *gdzieś* does this job too, just as *gdzie* does the job of *dokąd*.', ex: [['Idziesz {dokądś|gdzieś}?', 'Are you off somewhere?']] }],
    ['ileś', 'ile|-ś', 'some number of, however many it was', 'QW:some', 'ile', { fm: 'how much, how many', gl: ['how many', 'some…'], pos: 'adv', trap: 'so many', ex: [['To było {ileś} lat temu.', 'That was some number of years ago.']] }],
    ['niektóry', 'nie-|który', 'some (but not all)', 'QW:some', 'który', { gl: ['some', 'which'], pos: 'adj', trap: 'none of them', n: 'Mostly in the plural: *niektórzy* some people, *niektóre* some things.', ex: [
      ['{Niektórzy} ludzie nie lubią kotów.', 'Some people don’t like cats.'],
      ['W {niektórych} sklepach nie można płacić kartą.', 'In some shops you can’t pay by card.'],
    ] }],
    ['niekiedy', 'nie-|kiedy', 'sometimes, at times', 'QW:some', 'kiedy', { gl: ['some', 'when'], pos: 'adv', trap: 'never', ex: [['{Niekiedy|Czasem|Czasami} śnieg pada tu jeszcze w maju.', 'At times it still snows here in May.']] }],
    ['nieco', 'nie-|co', 'a little, somewhat', 'QW:some', 'co', { gl: ['some', 'what'], pos: 'adv', trap: 'nothing', n: 'Exactly English *some|what*.', ex: [['Dziś jest {nieco|trochę} zimniej niż wczoraj.', 'It’s somewhat colder today than yesterday.']] }],
  ],
});

/* ══ None: ni- ══ */

PL.nest({
  id: 'q-none', root: 'ni-', gloss: 'none: nobody, nothing, never', kind: 'pattern',
  intro: 'Put *ni-* in front, and give the verb its *nie* as well: *Nikt nic nie wie*. (Only *niczyj*, *znikąd* and *donikąd* often do without it.) The cases are those of the question word: *kogo → nikogo, czym → niczym*.',
  m: [
    ['nikt', 'ni-|kt', 'nobody, no one', 'QW:none', 'kto', { gl: ['no', 'who'], trap: 'someone, somebody', ex: [
      ['{Nikt} nie wie, gdzie on jest.', 'Nobody knows where he is.'],
      ['Nie znam tu {nikogo}.', 'I don’t know anyone here.'],
      ['{Nikomu} o tym nie mów!', 'Don’t tell anyone about this!'],
      ['Z {nikim} o tym nie rozmawiałam.', 'I (f.) haven’t talked to anyone about it.'],
    ] }],
    ['nic', 'ni-|c', 'nothing', 'QW:none', 'co', { gl: ['no', 'what'], trap: 'something', ex: [
      ['{Nic} się nie stało.', 'Nothing happened. (also: no harm done)'],
      ['{Niczego|Nic} się nie boję.', 'I’m not afraid of anything.'],
      ['Dzisiaj {nic|niczego} nie jadłem.', 'I (m.) haven’t eaten anything today.'],
      ['On się {niczym} nie przejmuje.', 'He doesn’t let anything bother him.'],
      ['O {niczym} innym nie mówi.', 'She talks about nothing else.'],
    ] }],
    ['nigdzie', 'ni-|gdzie', 'nowhere', 'QW:none', 'gdzie', { gl: ['no', 'where'], pos: 'adv', trap: 'somewhere', ex: [
      ['{Nigdzie} nie mogę znaleźć okularów.', 'I can’t find my glasses anywhere.'],
      ['Dzisiaj {nigdzie} nie idę.', 'I’m not going anywhere today.'],
    ] }],
    ['nigdy', 'ni-|gdy', 'never', 'QW:none', 'kiedy', { gl: ['no', 'when'], pos: 'adv', trap: 'once, some day', n: 'Built on *gdy*, the short word for “when”.', ex: [
      ['{Nigdy} tam nie byłam.', 'I’ve (f.) never been there.'],
      ['Nigdy nie mów {nigdy}.', 'Never say never.'],
    ] }],
    ['nijak', 'ni-|jak', 'in no way, no way', 'QW:none', 'jak', { gl: ['no', 'how'], pos: 'adv', trap: 'somehow', ex: [['Tych drzwi {nijak} nie da się otworzyć.', 'There’s just no way to open this door.']] }],
    ['nijaki', 'ni-|jaki', 'bland, nondescript', 'QW:none', 'jaki', { gl: ['no', 'what kind of'], pos: 'adj', lit: 'of no kind', trap: 'any kind of', n: '*rodzaj nijaki*, “the neither kind”, is the neuter gender. Latin *neuter* says just the same: “neither”.', ex: [['Ta zupa jest trochę {nijaka}.', 'This soup is a bit bland.']] }],
    ['niczyj', 'ni-|czyj', 'nobody’s, no one’s', 'QW:none', 'czyj', { gl: ['no', 'whose'], pos: 'adj', trap: 'someone’s, somebody’s', ex: [
      ['Ten kot jest {niczyj}.', 'This cat doesn’t belong to anybody.'],
      ['To nie jest {niczyja} wina.', 'It’s nobody’s fault.'],
    ] }],
    ['znikąd', 'z-|ni-|k|-ąd', 'from nowhere', 'QW:none', 'skąd', { gl: ['from', 'no', 'which', 'place'], pos: 'adv', trap: 'from somewhere', ex: [['Pojawił się {znikąd}.', 'He appeared out of nowhere.']] }],
    ['donikąd', 'do-|ni-|k|-ąd', '(to) nowhere', 'QW:none', 'dokąd', { gl: ['as far as', 'no', 'which', 'place'], pos: 'adv', trap: '(to) somewhere', ex: [['Ta droga prowadzi {donikąd}.', 'This road leads nowhere.']] }],
    ['żaden', 'żaden', 'no, not any, none', 'QW:none', null, { pos: 'adj', nobuild: true, trap: 'every, each', n: 'Perhaps once *ni że jeden*, “not even one”, whose *ni* wore off. Or else from *żądać*: first “wanted”, then “rare”. Nobody knows for certain.' }],
  ],
});

PL.items('QW:none', [
  ['żaden', 'Nie mam {żadnych} pytań.', 'I don’t have any questions.'],
  ['żaden', '{Żaden} z nich nie zadzwonił.', 'None of them called.'],
  ['żaden', 'To {żaden} problem.', 'That’s no problem at all.', { n: 'After a bare *to* the *nie* can go: *To żaden problem* says the same as *To nie jest żaden problem*.' }],
  ['żaden', 'W {żadnym} razie!', 'Under no circumstances!'],
  ['żaden', 'Nie widzę {żadnej} różnicy.', 'I don’t see any difference.'],
  ['nikt', 'Przed bramą nie ma {nikogo}. Gdzie jesteście?', 'There’s nobody at the gate. Where are you all?'],
  ['nic', 'Ten parasol jest do {niczego}!', 'This umbrella is good for nothing!'],
  ['żaden', 'Nie jestem {żadną} księżniczką!', 'I’m no princess!'],
  ['nikt', 'Szef nie ufa {nikomu} ze swojego otoczenia.', 'The boss doesn’t trust anyone around him.'],
  ['nic', '{Niczemu} się już nie dziwię.', 'Nothing surprises me any more.'],
  ['niczyj', 'Przestańcie się kłócić, to {niczyja} wina.', 'Stop arguing, it’s nobody’s fault.'],
  ['żaden', 'Nie znam {żadnego} skrótu, jedźmy normalnie.', 'I don’t know any shortcut, let’s just go the normal way.'],
  ['nikt', 'Z {nikim} tak dobrze mi się nie rozmawia.', 'There’s nobody I enjoy talking to so much.'],
  ['żaden', '{Żadnemu} pasażerowi nic się nie stało.', 'None of the passengers was hurt.'],
  ['nic', '{Niczym|Nic} się nie przejmuj, damy radę.', 'Don’t worry about anything, we’ll manage.'],
  ['żaden', '{Żadne} z tych zdjęć mi się nie podoba.', 'I don’t like any of these photos.'],
  ['żaden', 'Nie byłam jeszcze w {żadnym} kraju arabskim.', 'I haven’t been to any Arab country yet.'],
]);

/* ══ Any: -kolwiek, byle ══ */

PL.nest({
  id: 'q-any', root: '-kolwiek · byle', gloss: 'any at all, whatever, any old', kind: 'pattern',
  intro: 'Like *-ś*, *-kolwiek* goes on after the case ending: *komu → komukolwiek*. At the head of a sentence it is English *-ever*: *Cokolwiek zrobisz…* = whatever you do.',
  m: [
    ['ktokolwiek', 'kto|-kolwiek', 'anyone at all, whoever', 'QW:any', 'kto', { gl: ['who', '…ever'], trap: 'no one, nobody', ex: [
      ['Czy {ktokolwiek} to widział?', 'Did anyone at all see it?'],
      ['Możesz zapytać {kogokolwiek|byle kogo}, każdy ci to powie.', 'You can ask anyone you like, everybody will tell you that.'],
    ] }],
    ['cokolwiek', 'co|-kolwiek', 'anything at all, whatever', 'QW:any', 'co', { gl: ['what', '…ever'], trap: 'nothing', ex: [
      ['{Cokolwiek} zrobisz, będę z tobą.', 'Whatever you do, I’ll be with you.'],
      ['Czy masz {cokolwiek} do jedzenia?', 'Do you have anything at all to eat?'],
      ['{Cokolwiek} powiem, ona i tak się obrazi.', 'Whatever I say, she’ll take offence anyway.'],
      ['Jeśli będziesz {czegokolwiek|czegoś} potrzebować, dzwoń.', 'If you need anything at all, call.'],
    ] }],
    ['gdziekolwiek', 'gdzie|-kolwiek', 'anywhere, wherever', 'QW:any', 'gdzie', { gl: ['where', '…ever'], pos: 'adv', trap: 'nowhere', ex: [
      ['Usiądź {gdziekolwiek|byle gdzie}.', 'Sit anywhere.'],
      ['{Gdziekolwiek} jesteś, zadzwoń.', 'Wherever you are, call.'],
      ['{Gdziekolwiek|Dokądkolwiek} jedziemy, zawsze mamy jakieś przygody.', 'Wherever we go, we always have some adventure.'],
    ] }],
    ['kiedykolwiek', 'kiedy|-kolwiek', 'ever, at any time', 'QW:any', 'kiedy', { gl: ['when', '…ever'], pos: 'adv', trap: 'never', ex: [
      ['Czy byłeś {kiedykolwiek|kiedyś} w Gdańsku?', 'Have you ever been to Gdańsk? (to a man)'],
      ['Jeśli {kiedykolwiek|kiedyś} będziesz w Krakowie, zadzwoń.', 'If you’re ever in Kraków, give me a call.'],
      ['Wyglądasz lepiej niż {kiedykolwiek}!', 'You look better than ever!'],
    ] }],
    ['jakkolwiek', 'jak|-kolwiek', 'however, in whatever way; although (formal)', 'QW:any', 'jak', { gl: ['how', '…ever'], pos: 'adv', trap: 'in no way', ex: [['{Jakkolwiek} to zrobisz, będzie dobrze.', 'However you do it, it’ll be fine.']] }],
    ['jakikolwiek', 'jaki|-kolwiek', 'any, any kind of', 'QW:any', 'jaki', { gl: ['what kind of', '…ever'], pos: 'adj', trap: 'no, not any', ex: [
      ['Czy są {jakiekolwiek} pytania?', 'Are there any questions at all?'],
      ['Zrobił to bez {jakiejkolwiek|żadnej} pomocy.', 'He did it without any help whatsoever.'],
      ['Czy jest {jakakolwiek} szansa, że zdążymy?', 'Is there any chance at all that we’ll make it?'],
      ['Bez {jakiegokolwiek|żadnego} wykształcenia trudno o dobrą pracę.', 'Without any education at all it’s hard to get a good job.'],
    ] }],
    ['którykolwiek', 'który|-kolwiek', 'any one of them, whichever', 'QW:any', 'który', { gl: ['which', '…ever'], pos: 'adj', trap: 'none of them', ex: [
      ['Możesz wybrać {którykolwiek} z tych pokoi.', 'You can choose any of these rooms.'],
      ['Weź {którykolwiek} kubek, wszystkie są czyste.', 'Take any mug, they’re all clean.'],
    ] }],
    ['skądkolwiek', 'skąd|-kolwiek', 'from anywhere, wherever … from', 'QW:any', 'skąd', { gl: ['from where', '…ever'], pos: 'adv', trap: 'from nowhere', ex: [['{Skądkolwiek} pochodzisz, jesteś tu mile widziany.', 'Wherever you come from, you’re welcome here. (to a man)']] }],
    ['dokądkolwiek', 'dokąd|-kolwiek', '(to) anywhere, wherever … to', 'QW:any', 'dokąd', { gl: ['where to', '…ever'], pos: 'adv', trap: '(to) nowhere', ex: [['{Dokądkolwiek|Gdziekolwiek} pójdziesz, pójdę z tobą.', 'Wherever you go, I’ll go with you.']] }],
    ['ilekolwiek', 'ile|-kolwiek', 'however much, however many', 'QW:any', 'ile', { fm: 'how much, how many', gl: ['how much', '…ever'], pos: 'adv', trap: 'so much, that much', ex: [['{Ilekolwiek} to kosztuje, kupię to.', 'However much it costs, I’ll buy it.']] }],
  ],
});

PL.items('QW:any', [
  ['co', 'Nie jedz {byle czego}!', 'Don’t eat just any old thing!', { free: true, n: '*jeść* with *nie* wants the genitive, so *byle co* becomes *byle czego*.' }],
  ['jak', 'Posprzątał pokój {byle jak}.', 'He tidied the room any old how.', { free: true, o: ['byle gdzie', 'byle kiedy', 'byle co'] }],
  ['kto', 'Nie otwieraj drzwi {byle komu}.', 'Don’t open the door to just anybody.', { free: true }],
  ['gdzie', 'Nie rzucaj ubrań {byle gdzie}!', 'Don’t throw your clothes just anywhere!', { free: true, o: [['nigdzie', 'With *nie* that is “nowhere at all”.'], 'byle kiedy', 'byle co'] }],
  ['jaki', 'To nie jest {byle jaki} samochód.', 'This isn’t just any old car.', { free: true, n: '*byle jaki* on its own also means “shoddy”.' }],
  ['kto', 'Takiej odznaki nie dostaje {byle kto}.', 'Not just anybody gets a badge like that.', { free: true }],
  ['co', '{Byle co} potrafi zepsuć mu nastrój.', 'Any little thing can spoil his mood.', { free: true }],
  ['kto', 'Nie wyjdę za {byle kogo}!', 'I’m not going to marry just anybody! (a woman speaking)', { free: true }],
]);

/* ══ All: wsz- ══ */

PL.nest({
  id: 'q-all', root: '-wsz-', gloss: 'all, every',
  roots: { wsz: 'all', wsze: 'all', wszech: 'all', dni: 'days', stron: 'side', mog: 'be able' },
  intro: 'An old word for “all”. By itself it survives only in set phrases (*po wsze czasy* = for all time), otherwise in its children.',
  m: [
    ['wszystko', 'wsz|-ystko', 'everything', 'QW:all', null, { gl: ['all', ''], trap: 'nothing', ex: [
      ['Czy {wszystko} w porządku?', 'Is everything all right?'],
      ['Dziękuję ci za {wszystko}.', 'Thank you for everything.'],
      ['Opowiedz mi o {wszystkim}.', 'Tell me about everything.'],
      ['Nie można mieć {wszystkiego}.', 'You can’t have everything.'],
    ] }],
    ['wszyscy', 'wsz|-yscy', 'everyone, all', 'QW:all', null, { gl: ['all', ''], pos: 'adj', trap: 'nobody, no one', ex: [
      ['{Wszyscy} to wiedzą.', 'Everyone knows that.'],
      ['Znam tu {wszystkich}.', 'I know everyone here.'],
      ['Dziękuję {wszystkim|wam wszystkim} za pomoc.', 'I thank you all for your help.'],
      ['{Wszystkie} sklepy są dziś zamknięte.', 'All the shops are closed today.'],
    ] }],
    ['wszędzie', 'wsz|-ędzie', 'everywhere', 'QW:all', null, { gl: ['all', 'places'], pos: 'adv', trap: 'nowhere', ex: [['{Wszędzie} cię szukałem!', 'I (m.) looked for you everywhere!']] }],
    ['zawsze', 'za-|wsze', 'always', 'QW:all', null, { gl: ['for', 'all'], pos: 'adv', trap: 'never', lit: 'for all (time)', ex: [['{Zawsze} się spóźniasz!', 'You’re always late!']] }],
    ['zewsząd', 'ze-|wsz|-ąd', 'from everywhere, from all sides', 'QW:all', null, { gl: ['from', 'all', 'place'], pos: 'adv', trap: 'from nowhere', ex: [['Ludzie przyjeżdżają tu {zewsząd}.', 'People come here from all over.']] }],
    ['wszelki', 'wsz|-elki', 'any, every possible', 'QW:all', null, { gl: ['all', ''], pos: 'adj', trap: 'no, not any', n: '*na wszelki wypadek* (“for every case”) = just in case.', ex: [['Weź parasol na {wszelki} wypadek.', 'Take an umbrella just in case.']] }],
    ['wszechstronny', 'wszech|stron|-ny', 'versatile, all-round', 'CMP:compound', 'strona', { gl: ['all', 'side', '(adjective)'], pos: 'adj', lit: 'all-sided', fm: 'side; page' }],
    ['wszechmogący', 'wszech|mog|-ący', 'almighty', 'CMP:compound', 'móc', { gl: ['all', 'be able', '…-ing'], pos: 'adj', lit: 'able to do all', n: '*Bóg wszechmogący* = God Almighty.' }],
    ['powszechny', 'po-|wszech|-ny', 'universal, general, widespread', 'ADJ:ny', null, { gl: ['over', 'all', '(adjective)'], pos: 'adj', lit: 'over all', ex: [['To bardzo {powszechny} błąd.', 'That’s a very common mistake.']] }],
    ['powszedni', 'po-|wsze|dni', 'everyday, ordinary', 'ADJ:ny', 'dzień', { gl: ['for', 'all', 'days'], pos: 'adj', lit: 'for all days', fm: 'day', n: '*dzień powszedni* = a weekday, *chleb powszedni* = daily bread.', ex: [['To dla mnie chleb {powszedni}.', 'It’s all in a day’s work for me. (my daily bread)']] }],
  ],
});

PL.items('QW:all', [
  ['każdy', '{Każdy} może się pomylić.', 'Anyone can make a mistake.'],
  ['każdy', 'Biegam {każdego} dnia.', 'I go running every day.', { n: 'Time without a preposition can stand in the genitive: *każdego dnia, każdego roku*.' }],
  ['każdy', 'Daj {każdemu} po jednym.', 'Give everyone one each.'],
  ['każdy', 'W {każdym} pokoju jest telewizor.', 'There’s a TV in every room.'],
  ['wszystko', 'W dzieciństwie bałam się {wszystkiego}.', 'As a child I was afraid of everything. (a woman speaking)'],
  ['każdy', '{Każda} pomoc się przyda.', 'Any help will be useful.'],
  ['wszyscy', 'Pokłócił się już ze {wszystkimi} w biurze.', 'He’s already quarrelled with everyone in the office.'],
  ['wszyscy', 'Wyślij SMS-a {wszystkim} z listy.', 'Send a text to everyone on the list.'],
  ['każdy', 'Proszę zrobić kopię {każdej} strony.', 'Please make a copy of every page.'],
  ['wszyscy', 'Witamy {wszystkich} na pokładzie!', 'We welcome everyone on board!'],
  ['rok', 'Mąż co {roku|rok} obiecuje, że rzuci palenie.', 'Every year my husband promises to quit smoking.'],
  ['wszystko', 'Dlaczego zawsze jesteś {wszystkiemu} przeciwny?', 'Why are you always against everything? (to a man)'],
  ['każdy', 'Latem {każde} miasteczko nad morzem jest pełne turystów.', 'In summer every little town by the sea is full of tourists.'],
  ['wszyscy', 'Przeczytałam {wszystkie} jego opowiadania.', 'I’ve read all his short stories. (a woman speaking)'],
  ['sobota', 'Niestety pracuję co drugą {sobotę}.', 'Unfortunately I work every other Saturday.'],
  ['wszystko', 'Mama zawsze myśli o {wszystkim}.', 'Mum always thinks of everything.'],
  { type: 'choice', s: 'Dzwonię do babci {co} tydzień.', t: 'I call Grandma every week.', o: ['w', 'za', 'przez'], n: '*co* + time = every: *co tydzień, co miesiąc, co roku*.' },
  { type: 'choice', s: 'Podlewam kwiaty {co drugi} dzień.', t: 'I water the flowers every other day.', o: ['każdy', 'drugi', 'po drugim'], n: '“Every second day”.' },
  { type: 'choice', s: '{Co chwilę} ktoś dzwoni.', t: 'Someone calls every few minutes.', o: ['Za chwilę', 'Od chwili', 'Przez chwilę'] },
]);

/* ══ Born from question words ══ */

PL.nest({
  id: 'q-born', root: 'jak · ile · nic', gloss: 'question words that grew into other words', kind: 'pattern',
  roots: { jak: 'what kind', il: 'how much', nic: 'nothing', ni: 'no', k: 'to', czem: 'what', niw: 'nothing', sam: 'same', że: '(emphasis)', byle: 'any old' },
  intro: 'What is quality? “What-kind-ness”. Philosophers made such words in Latin (*qualis* → *qualitas*, *quantus* → *quantitas*), and Polish rebuilt them from its own question words.',
  m: [
    ['jakość', 'jak|-ość', 'quality', 'SFX:osc', 'jaki', { gl: ['what kind', '-ness'], lit: 'what-kind-ness', ex: [['Liczy się {jakość}, nie ilość.', 'What counts is quality, not quantity.']] }],
    ['ilość', 'il|-ość', 'quantity, amount', 'SFX:osc', 'ile', { fm: 'how much, how many', gl: ['how much', '-ness'], lit: 'how-much-ness', ex: [['Dodaj niewielką {ilość} soli.', 'Add a small amount of salt.']] }],
    ['bylejakość', 'byle|jak|-ość', 'shoddiness, sloppiness', 'SFX:osc', 'byle jaki', { gl: ['any old', 'what kind', '-ness'], fm: 'any old kind of, shoddy', lit: 'any-old-kind-ness' }],
    ['nicość', 'nic|-ość', 'nothingness, the void', 'SFX:osc', 'nic', { gl: ['nothing', '-ness'] }],
    ['tożsamość', 'to|-ż|sam|-ość', 'identity', 'SFX:osc', 'ten sam', { gl: ['that', '(emphasis)', 'same', '-ness'], fm: 'the same', lit: 'the-very-same-ness', n: 'Latin *identitas* is built on *idem*, “the same”, in just the same way.' }],
    ['nikczemny', 'ni-|k|czem|-ny', 'vile, despicable', 'ADJ:ny', 'nic', { gl: ['no', 'to', 'what', '(adjective)'], pos: 'adj', lit: 'to nothing', via: ['good for nothing', 'worthless'], n: 'From the phrase *ni k czemu*, “to no purpose”. *k* is an old preposition, *ku* today.' }],
  ],
});
