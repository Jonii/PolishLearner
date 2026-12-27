/* ═══════════════════════════════════════════════════════════════
   data/families-drift.js — Families whose root is alive, and whose
   words have gone their own way

   Rwać is to tear, and a tear in the day is a break (przerwa);
   whoever tears himself apart is having fun (rozrywka). Here the
   root can be seen, and still nobody would guess the word from it.
   What helps is to know the way it has gone.

   Every origin has been looked up (English Wiktionary with its Old
   Polish and Proto-Slavic entries). `lit` is no more than the sum of
   the parts; a step stands in `via` only where a source has it.

   The same format as families.js.
   ═══════════════════════════════════════════════════════════════ */

/* ══ Tear ══ */

PL.nest({
  id: 'rwac', root: 'rw- · ryw-', gloss: 'tear', cue: 'rwać',
  roots: { 'rw': 'tear', 'ryw': 'tear' },
  intro: 'You can tear paper, pull a tooth, pick flowers: all of it is *rwać*. With a prefix it is mostly time and people that get torn: a talk is torn through (*przerwać*), one of a couple tears loose from the other (*zerwać*), a plane is snatched away (*porwać*).',
  m: [
    ['rwać', 'rw|-ać', 'to tear; to pull (a tooth); to pick (flowers)', null, null],
    ['przerwać', 'prze-|rw|-ać', 'to interrupt; to break off, stop', 'PFX:prze', 'rwać', { p: 'through', s: 'interrupt', lit: 'tear through', ipf: 'przerywać',
      ex: [['Przepraszam, że {przerywam|przerwę|przerwałem|przerwałam}, ale ktoś do pani dzwoni.', 'Sorry to interrupt, but there’s a phone call for you. (to a woman)']],
      n: 'Latin made its word the same way: *inter-rumpere* is to break in between.' }],
    ['przerwa', 'prze-|rw|-a', 'break, pause; gap', 'NOM:zero', 'przerwać', {
      ex: [['O dwunastej mamy {przerwę} na obiad.', 'We have a lunch break at twelve.']],
      n: 'When the word first turns up, in 1447, it is a ditch.' }],
    ['nieprzerwany', 'nie-|prze-|rw|-any', 'uninterrupted, continuous', 'ADJ:neg', 'przerwać', { gl: ['not', 'through', 'tear', '…-ed'] }],
    ['zerwać', 'ze-|rw|-ać', 'to tear off, pick; to break up (with: z); (się) to snap, come off; to jump up; to spring up (of a wind)', 'PFX:z', 'rwać', { p: 'off', s: 'break up', lit: 'tear off', ipf: 'zrywać',
      ex: [['{Zerwał} ze mną przez telefon!', 'He broke up with me over the phone!']] }],
    ['zryw', 'z-|ryw', 'burst, spurt; uprising', 'NOM:zero', 'zrywać', { p: '(faded)',
      ex: [['On zawsze pracuje {zrywami}.', 'He always works in fits and starts.']] }],
    ['oderwać', 'ode-|rw|-ać', 'to tear off, tear away; (się) to come off, break away (from: od); to tear oneself away (from work: od)', 'PFX:od', 'rwać', { p: 'off', s: 'tear away', ipf: 'odrywać',
      ex: [['Dzieci nie mogły się {oderwać} od telewizora.', 'The children couldn’t tear themselves away from the TV.']] }],
    ['urwać', 'u-|rw|-ać', 'to tear off; to cut short; (się) to come off, break off', 'PFX:u', 'rwać', { p: 'away', s: 'break off', ipf: 'urywać',
      ex: [['Zahaczyłem o mur i {urwałem|oderwałem|wyrwałem|oberwałem} lusterko.', 'I (m.) clipped the wall and tore off a wing mirror.']] }],
    ['urwisko', 'u-|rw|-isko', 'cliff, precipice', 'SFX:isko', 'urwać', { lit: 'a place torn off',
      ex: [['Uważaj, tam jest {urwisko}!', 'Careful, there’s a cliff over there! (to a friend)']] }],
    ['urwis', 'u-|rw|-is', 'little rascal, scamp', null, 'urwać', { gl: ['away', 'tear', 'one who'], n: 'Said of children, and fondly.' }],
    ['wyrwać', 'wy-|rw|-ać', 'to pull out, tear out, snatch; (się) to break away', 'PFX:wy', 'rwać', { p: 'out', s: 'tear out', ipf: 'wyrywać',
      ex: [['Dentysta {wyrwał} mi ząb.', 'The dentist pulled out one of my teeth.']] }],
    ['wyrwa', 'wy-|rw|-a', 'gap, breach; hole (in a road, a wall)', 'NOM:zero', 'wyrwać', {
      ex: [['Po powodzi w drodze została wielka {wyrwa}.', 'The flood left a huge hole in the road.']] }],
    ['porwać', 'po-|rw|-ać', 'to kidnap, hijack; to carry away; to tear up', 'PFX:po', 'rwać', { p: 'off', s: 'kidnap', lit: 'tear away', ipf: 'porywać',
      ex: [['Dwaj mężczyźni {porwali} samolot.', 'Two men have hijacked a plane.']] }],
    ['porwanie', 'po-|rw|-anie', 'kidnapping, hijacking', 'NOM:vn', 'porwać', {
      ex: [['Policja nie wyklucza {porwania}.', 'The police aren’t ruling out a kidnapping.']] }],
    ['porywacz', 'po-|ryw|-acz', 'kidnapper, hijacker', 'SFX:agent', 'porywać', {
      ex: [['{Porywacze} zażądali okupu.', 'The kidnappers demanded a ransom.']] }],
    ['porywający', 'po-|ryw|-ający', 'gripping, thrilling', 'PART:acy', 'porywać', { lit: 'carrying (you) off',
      ex: [['To był {porywający} koncert.', 'It was a thrilling concert.']] }],
    ['porywczy', 'po-|ryw|-czy', 'quick-tempered, hot-headed', null, 'porywać', { pos: 'adj', gl: ['off', 'tear', ''] }],
    ['rozerwać', 'roze-|rw|-ać', 'to tear apart, tear open; (się) to have some fun', 'PFX:roz', 'rwać', { p: 'apart', s: 'tear apart; have fun', ipf: 'rozrywać',
      ex: [['Chodźmy gdzieś, muszę się trochę {rozerwać}.', 'Let’s go out somewhere, I need a bit of fun.']] }],
    ['rozrywka', 'roz-|ryw|-ka', 'entertainment, pastime', 'NOM:ek', 'rozrywać', { lit: 'a tearing-apart', via: ['a distraction'],
      ex: [['Czytanie to moja ulubiona {rozrywka}.', 'Reading is my favourite pastime.']],
      n: 'What pulls the mind away from its cares. *Distraction* is the same picture: Latin *distrahere* was to pull apart.' }],
    ['rozrywkowy', 'roz-|ryw|-k|-owy', 'entertainment, light (as in light entertainment); fun-loving', 'ADJ:owy', 'rozrywka', { gl: ['apart', 'tear', '', 'of …'],
      ex: [['Wieczorami ogląda tylko programy {rozrywkowe}.', 'In the evenings she only watches light entertainment.']] }],
    ['poderwać', 'pode-|rw|-ać', 'to chat up, pick up (informal); to pull up; to undermine (trust); (się) to jump up', 'PFX:pod', 'rwać', { p: 'up', s: 'chat up', lit: 'pull up', ipf: 'podrywać',
      ex: [['On {podrywa|wyrywa|rwie} każdą nową koleżankę z pracy.', 'He tries to chat up every new girl at work.']] }],
    ['podryw', 'pod-|ryw', 'chatting up, pulling (informal)', 'NOM:zero', 'podrywać'],
    ['naderwać', 'nade-|rw|-ać', 'to tear a little, tear partly; to pull (a muscle)', 'PFX:nad', 'rwać', { p: 'a little way', s: 'tear partly',
      ex: [['{Naderwał|Zerwał} sobie mięsień i nie zagra.', 'He has pulled a muscle and won’t be playing.']],
      n: 'Here *nad-* only makes a start on it: *nadgryźć jabłko* is to take a bite out of an apple.' }],
    ['oberwać', 'obe-|rw|-ać', 'to tear off; to get hit, to cop it (informal)', 'PFX:o', 'rwać', { p: 'off', s: 'cop it', ipf: 'obrywać',
      ex: [['Jak mama to zobaczy, to {oberwę}!', 'If Mum sees this, I’m going to cop it!']] }],
    ['dorwać', 'do-|rw|-ać', 'to get hold of, get one’s hands on (informal)', 'PFX:do', 'rwać', { p: 'as far as', s: 'get hold of',
      ex: [['Niech ja go tylko {dorwę}!', 'Just let me get my hands on him!']] }],
  ],
});

/* ══ Believe ══ */

PL.nest({
  id: 'wierzyc', root: 'wiar- · wier-', gloss: 'believe', cue: 'wierzyć',
  roots: { 'wiar': 'belief', 'wier': 'belief', 'wierz': 'believe' },
  intro: '*wiara* is faith, and *wierzyć* is made from it. What you trust somebody with you *entrust* to them, in Polish as in English (*powierzyć*), and a creditor is somebody who believes: *wierzyciel*. Careful with animals: *zwierzę* has another root, and its *z* belongs to it.',
  m: [
    ['wiara', 'wiar|-a', 'faith, belief', null, null],
    ['wierzyć', 'wierz|-yć', 'to believe (in: w); to trust (DAT)', null, 'wiara'],
    ['uwierzyć', 'u-|wierz|-yć', 'to believe, come to believe', 'ASP:pf', 'wierzyć', { p: 'done',
      ex: [['Nie {uwierzysz}, kogo dziś spotkałam!', 'You won’t believe who I (f.) ran into today! (to a friend)']] }],
    ['wierny', 'wier|-ny', 'faithful, loyal, true', 'ADJ:ny', 'wiara', {
      ex: [['Pozostał {wierny} swoim zasadom.', 'He stayed true to his principles.']],
      n: 'In church *wierni* are the congregation.' }],
    ['wierność', 'wier|-n|-ość', 'faithfulness, loyalty', 'SFX:osc', 'wierny', { gl: ['belief', '', 'quality'],
      ex: [['Przysięgali sobie miłość i {wierność}.', 'They vowed to love each other and be faithful.']] }],
    ['niewierny', 'nie-|wier|-ny', 'unfaithful', 'ADJ:neg', 'wierny', {
      ex: [['Podejrzewa, że mąż jest jej {niewierny}.', 'She suspects that her husband is unfaithful to her.']] }],
    ['powierzyć', 'po-|wierz|-yć', 'to entrust (something to somebody: ACC, DAT)', 'PFX:po', 'wierzyć', { p: 'over', s: 'entrust', ipf: 'powierzać',
      ex: [['{Powierzyli|Powierzono} mi klucze do biura.', 'They entrusted me with the keys to the office.']] }],
    ['zwierzyć się', 'z-|wierz|-yć', 'to confide (in: DAT)', 'PFX:z', 'wierzyć', { p: '(faded)', s: 'confide', ipf: 'zwierzać się',
      ex: [['Tylko tobie mogę się {zwierzyć|zwierzać}.', 'You’re the only one I can confide in. (to a friend)']] }],
    ['wierzyciel', 'wierz|-yciel', 'creditor', 'SFX:agent', 'wierzyć', { lit: 'one who trusts',
      ex: [['Firma ma długi u wielu {wierzycieli}.', 'The company owes money to many creditors.']],
      n: '*Creditor* says the same in Latin: *credere* is to believe, to trust.' }],
    ['niedowierzanie', 'nie-|do-|wierz|-anie', 'disbelief', 'NOM:vn', 'dowierzać', { fm: 'to trust (mostly: nie dowierzać)', gl: ['not', 'to the end', 'believe', '…-ing'],
      ex: [['Pokręcił głową z {niedowierzaniem}.', 'He shook his head in disbelief.']] }],
    ['niedowiarek', 'nie-|do-|wiar|-ek', 'sceptic, doubting Thomas (informal)', 'SFX:agent', 'dowierzać', { fm: 'to trust (mostly: nie dowierzać)', gl: ['not', 'to the end', 'belief', 'one who'],
      ex: [['Nawet {niedowiarkowie|niedowiarki} muszą to przyznać.', 'Even the sceptics have to admit it.']],
      n: 'The opposite of an old *dowiarek*, somebody who believes too easily.' }],
    ['wiarygodny', 'wiar|-y-|god|-ny', 'credible, reliable', 'CMP:compound', 'wiara', { pos: 'adj', gl: ['belief', '', 'worthy', ''], lit: 'worthy of belief',
      ex: [['To niezbyt {wiarygodne} źródło.', 'That’s not a very reliable source.']] }],
    ['niewiarygodny', 'nie-|wiar|-y-|god|-ny', 'unbelievable; unreliable', 'ADJ:neg', 'wiarygodny', { gl: ['not', 'belief', '', 'worthy', ''],
      ex: [['To naprawdę {niewiarygodna} historia.', 'It’s a truly unbelievable story.']] }],
  ],
});

/* ══ Keep, hide ══ */

PL.nest({
  id: 'chowac', root: 'chow-', gloss: 'keep, hide', cue: 'chować',
  roots: { 'chow': 'keep, look after' },
  intro: 'At the beginning it was one thing: to look after. What you look after you put away so that nothing happens to it (*schować*), you keep it (*zachować*), you bring it up (*wychować*), and in the end you bury it (*pochować*). By itself *chować* is mostly to hide today.',
  m: [
    ['chować', 'chow|-ać', 'to hide, put away; to bury; to keep (animals); (się) to hide', null, null],
    ['schować', 's-|chow|-ać', 'to put away, hide; (się) to hide', 'ASP:pf', 'chować', { p: 'done',
      ex: [['Gdzie {schowałaś} moje klucze?', 'Where have you put my keys? (to a woman you know well)']] }],
    ['schowek', 's-|chow|-ek', 'cubbyhole, locker; clipboard (of a computer)', 'NOM:ek', 'schować', {
      ex: [['Skopiuj ten link do {schowka}.', 'Copy this link to the clipboard. (to a friend)']] }],
    ['zachować', 'za-|chow|-ać', 'to keep, preserve; (się) to behave', 'PFX:za', 'chować', { p: 'for keeps', s: 'keep; behave', ipf: 'zachowywać',
      ex: [['Proszę {zachować} spokój!', 'Please stay calm!'], ['Ostatnio dziwnie się {zachowuje|zachowywał}.', 'He’s been behaving strangely lately.']] }],
    ['zachowanie', 'za-|chow|-anie', 'behaviour', 'NOM:vn', 'zachować', { p: '(faded)',
      ex: [['Przeprosiła za swoje {zachowanie}.', 'She apologised for her behaviour.']] }],
    ['wychować', 'wy-|chow|-ać', 'to bring up, raise; (się) to grow up', 'PFX:wy', 'chować', { p: 'to the end', s: 'bring up', lit: 'look after to the end', ipf: 'wychowywać',
      ex: [['{Wychowałam|Wychowywałam|Chowałam} się na wsi.', 'I (f.) grew up in the country.']] }],
    ['wychowanie', 'wy-|chow|-anie', 'upbringing; good manners', 'NOM:vn', 'wychować', {
      ex: [['To kwestia {wychowania}.', 'It’s a matter of upbringing.']],
      n: 'The *WF* on a school timetable is *wychowanie fizyczne*, PE.' }],
    ['wychowawca', 'wy-|chow|-awca', 'class teacher; educator', 'SFX:agent', 'wychować', {
      ex: [['Naszym {wychowawcą} jest pan od matematyki.', 'Our class teacher is the man who teaches us maths.']] }],
    ['niewychowany', 'nie-|wy-|chow|-any', 'ill-mannered, rude', 'ADJ:neg', 'wychować', { gl: ['not', 'to the end', 'look after', '…-ed'], lit: 'not brought up',
      ex: [['Co za {niewychowany} człowiek!', 'What a rude man!']] }],
    ['przechować', 'prze-|chow|-ać', 'to keep, store (for a time)', 'PFX:prze', 'chować', { p: 'through', s: 'store', ipf: 'przechowywać',
      ex: [['Mleko należy {przechowywać|chować} w lodówce.', 'Milk should be kept in the fridge.']] }],
    ['przechowalnia', 'prze-|chow|-alnia', 'left-luggage office', 'SFX:place', 'przechować', {
      ex: [['Zostawmy walizki w {przechowalni}.', 'Let’s leave the suitcases at the left-luggage office.']] }],
    ['pochować', 'po-|chow|-ać', 'to bury; to put away (one by one)', 'PFX:po', 'chować', { p: 'done', s: 'bury',
      ex: [['{Pochowali|Pochowano} go obok żony.', 'They buried him next to his wife.']] }],
  ],
});

/* ══ Move ══ */

PL.nest({
  id: 'ruszyc', root: 'rusz- · ruch-', gloss: 'move', cue: 'ruszyć',
  roots: { 'rusz': 'move', 'ruch': 'movement' },
  intro: '*ruch* is any movement: a chess move, the traffic, a bit of exercise. *Ruszyć* has the same root, and it moves hearts as well as cars: *wzruszyć* is to move somebody to tears. What cannot be moved is property (*nieruchomość*).',
  m: [
    ['ruch', 'ruch', 'movement, motion; traffic; exercise', null, null, { n: '*Duży ruch* is heavy traffic; *Potrzebujesz ruchu* = You need some exercise.' }],
    ['ruszyć', 'rusz|-yć', 'to set off, start; to move, touch; (się) to move, stir', 'VRB:ić', 'ruch', { ipf: 'ruszać',
      ex: [['Pociąg {ruszył} z małym opóźnieniem.', 'The train set off a little late.']] }],
    ['poruszyć', 'po-|rusz|-yć', 'to move; to raise (a subject); (się) to move, move about', 'PFX:po', 'ruszyć', { p: '(faded)', s: 'move; raise', ipf: 'poruszać',
      ex: [['Nie mogę {poruszyć|ruszyć|poruszać|ruszać} palcem.', 'I can’t move my finger.'], ['Chciałbym {poruszyć|ruszyć} jeszcze jeden temat.', 'I (m.) would like to raise one more subject.']] }],
    ['wyruszyć', 'wy-|rusz|-yć', 'to set off, set out', 'PFX:wy', 'ruszyć', { p: 'out', s: 'set out', ipf: 'wyruszać',
      ex: [['{Wyruszyli|Ruszyli} w góry jeszcze przed świtem.', 'They set off for the mountains before dawn.']] }],
    ['wzruszyć', 'wz-|rusz|-yć', 'to move, touch (somebody’s feelings); to shrug (one’s shoulders); (się) to be moved', 'PFX:wz', 'ruszyć', { p: 'up', s: 'move (to tears)', lit: 'stir up', ipf: 'wzruszać',
      ex: [['Ta piosenka zawsze mnie {wzrusza|porusza|rusza}.', 'This song always moves me.']],
      n: '*Wzruszyć ramionami* is to shrug: there it is only the shoulders that go up.' }],
    ['wzruszenie', 'wz-|rusz|-enie', 'emotion, being moved', 'NOM:vn', 'wzruszyć', {
      ex: [['Ze {wzruszenia} nie mogła mówić.', 'She was so moved that she couldn’t speak.']] }],
    ['wzruszający', 'wz-|rusz|-ający', 'moving, touching', 'PART:acy', 'wzruszać', {
      ex: [['To była naprawdę {wzruszająca|poruszająca} chwila.', 'It was a truly moving moment.']] }],
    ['naruszyć', 'na-|rusz|-yć', 'to violate, breach; to disturb', 'PFX:na', 'ruszyć', { p: '(faded)', s: 'violate', ipf: 'naruszać',
      ex: [['Firma {naruszyła} przepisy.', 'The company has breached the regulations.']] }],
    ['rozruszać', 'roz-|rusz|-ać', 'to get moving, loosen up; (się) to loosen up, get going', 'PFX:roz', 'ruszać', { p: 'getting going', s: 'get moving',
      ex: [['Muszę trochę {rozruszać} plecy.', 'I need to loosen up my back a bit.']] }],
    ['rozruch', 'roz-|ruch', 'start-up (of a machine); (in the plural) riots', 'NOM:zero', 'rozruszać', { p: 'getting going',
      ex: [['W mieście doszło do {rozruchów}.', 'There were riots in the city.']] }],
    ['odruch', 'od-|ruch', 'reflex', 'NOM:zero', 'ruch', { p: 'back', lit: 'a movement back',
      ex: [['To był zwykły {odruch}.', 'It was just a reflex.']] }],
    ['ruchliwy', 'ruch|-liwy', 'busy (of a street); lively', 'ADJ:liwy', 'ruch', {
      ex: [['Mieszkamy przy {ruchliwej} ulicy.', 'We live on a busy street.']] }],
    ['ruchomy', 'ruch|-omy', 'moving, movable', null, 'ruch', { pos: 'adj', n: '*Ruchome schody* are an escalator.' }],
    ['nieruchomy', 'nie-|ruch|-omy', 'motionless, still', 'ADJ:neg', 'ruchomy', {
      ex: [['Woda w jeziorze była zupełnie {nieruchoma}.', 'The water in the lake was perfectly still.']] }],
    ['nieruchomość', 'nie-|ruch|-om|-ość', 'property, real estate', 'SFX:osc', 'nieruchomy', { gl: ['not', 'movement', '', 'quality'], lit: 'a thing that cannot be moved',
      ex: [['Ceny {nieruchomości} znowu rosną.', 'Property prices are going up again.']] }],
  ],
});

/* ══ Judge ══ */

PL.nest({
  id: 'sad', root: 'sąd · sądz-', gloss: 'judge', cue: 'sądzić',
  roots: { 'sąd': 'judgement', 'sądz': 'judge', 'sędz': 'judge' },
  intro: 'A *sąd* is both a court and an opinion. So *sądzić* is what a judge does, and also simply to think: *Tak sądzę* = I think so. Judge beforehand, and you have a superstition (*przesąd*); judge things apart, and you have common sense (*rozsądek*).',
  m: [
    ['sąd', 'sąd', 'court (of law); judgement, opinion', null, null],
    ['sądzić', 'sądz|-ić', 'to think; to judge, try (in court)', 'VRB:ić', 'sąd', {
      ex: [['Jak {sądzisz|myślisz}, kto wygra?', 'Who do you think will win? (to a friend)']] }],
    ['osądzić', 'o-|sądz|-ić', 'to judge', 'PFX:o', 'sądzić', { p: '(faded)', s: 'judge', ipf: 'osądzać',
      ex: [['Nie {osądzaj|sądź} go tak surowo.', 'Don’t judge him so harshly. (to a friend)']] }],
    ['przesądzić', 'prze-|sądz|-ić', 'to settle, decide (the outcome: o LOC); to prejudge', 'PFX:prze', 'sądzić', { p: 'beforehand', s: 'settle', lit: 'judge beforehand', ipf: 'przesądzać',
      ex: [['Ten gol {przesądził} o wyniku meczu.', 'That goal decided the match.']] }],
    ['przesąd', 'prze-|sąd', 'superstition; prejudice', 'NOM:zero', 'przesądzić', { lit: 'a judgement made beforehand',
      ex: [['To tylko głupi {przesąd}.', 'It’s just a silly superstition.']],
      n: '*Prejudice* has the same parts: Latin *prae*, before, and *iudicium*, judgement.' }],
    ['przesądny', 'prze-|sąd|-ny', 'superstitious', 'ADJ:ny', 'przesąd', {
      ex: [['Nie jestem {przesądna|przesądny}, ale wolę nie ryzykować.', 'I’m not superstitious, but I’d rather not risk it.']] }],
    ['rozsądek', 'roz-|sąd|-ek', 'common sense, reason', 'NOM:ek', 'rozsądzić', { fm: 'to settle, judge (a dispute)', p: 'apart', lit: 'a judging apart',
      ex: [['Gdzie twój zdrowy {rozsądek}?', 'Where’s your common sense? (to a friend)']] }],
    ['rozsądny', 'roz-|sąd|-ny', 'sensible, reasonable', 'ADJ:ny', 'rozsądek', { p: 'apart',
      ex: [['To całkiem {rozsądna} cena.', 'That’s quite a reasonable price.']] }],
    ['posądzić', 'po-|sądz|-ić', 'to suspect, accuse (somebody of: ACC, o ACC)', 'PFX:po', 'sądzić', { p: '(faded)', s: 'suspect', ipf: 'posądzać',
      ex: [['{Posądzili|Posądzono|Posądzali} mnie o kradzież.', 'They accused me of theft.']] }],
    ['sędzia', 'sędz|-ia', 'judge; referee', 'SFX:agent', 'sądzić', { gl: ['judge', 'one who'],
      ex: [['{Sędzia} podyktował rzut karny.', 'The referee awarded a penalty.']],
      n: 'A noun in *-a*, and a man all the same: *ten sędzia*. A woman is *ta sędzia*.' }],
    ['sądowy', 'sąd|-owy', 'court, judicial, legal', 'ADJ:owy', 'sąd', { gl: ['court', 'of …'],
      ex: [['Sprawa {sądowa} trwała dwa lata.', 'The court case lasted two years.']] }],
  ],
});

/* ══ Fly ══ */

PL.nest({
  id: 'leciec', root: 'lec- · lat- · lot-', gloss: 'fly', cue: 'lecieć',
  roots: { 'lec': 'fly', 'lat': 'fly', 'lot': 'flight' },
  intro: 'Birds fly, planes fly, time flies, and people who are in a hurry fly too: *Lecę!* = I’m off! With the prefixes the pair is *-lecieć / -latywać*, and the nouns have an *o*: *lot, odlot, przylot*. Two verbs look alike here: *polecę* is “I will fly”, and also “I will recommend”, from *polecić*.',
  m: [
    ['lecieć', 'lec|-ieć', 'to fly (now, one way); to rush', null, null, { gl: ['fly', ''] }],
    ['latać', 'lat|-ać', 'to fly (often, around)', null, 'lecieć'],
    ['lot', 'lot', 'flight', 'NOM:zero', 'lecieć', {
      ex: [['Życzymy państwu przyjemnego {lotu}.', 'We wish you a pleasant flight. (to passengers)']] }],
    ['wylecieć', 'wy-|lec|-ieć', 'to fly out, take off; to get fired (informal)', 'PFX:wy', 'lecieć', { p: 'out', s: 'fly out; get fired', ipf: 'wylatywać',
      ex: [['Nasz samolot {wylatuje|odlatuje|leci|odleci|wyleci} o szóstej rano.', 'Our plane leaves at six in the morning.'], ['Za coś takiego można {wylecieć|polecieć|zlecieć} z pracy.', 'You can get fired for something like that.']] }],
    ['wylot', 'wy-|lot', 'departure (by air); outlet, end (of a street)', 'NOM:zero', 'wylecieć', {
      ex: [['{Wylot|Odlot|Lot} mamy dopiero jutro wieczorem.', 'We don’t fly out until tomorrow evening.']],
      n: '*Znać coś na wylot* is to know a thing inside out: right through and out at the other end.' }],
    ['odlecieć', 'od-|lec|-ieć', 'to fly away; to take off', 'PFX:od', 'lecieć', { p: 'away', s: 'fly away', ipf: 'odlatywać',
      ex: [['Bociany {odlatują|wylatują} pod koniec sierpnia.', 'The storks fly away at the end of August.']] }],
    ['odlot', 'od-|lot', 'departure (of a plane)', 'NOM:zero', 'odlecieć', {
      ex: [['Do {odlotu|wylotu|lotu} zostały jeszcze dwie godziny.', 'There are still two hours left until departure.']] }],
    ['przylecieć', 'przy-|lec|-ieć', 'to arrive (by air), fly in', 'PFX:przy', 'lecieć', { p: 'arriving', s: 'fly in', ipf: 'przylatywać',
      ex: [['O której {przylatujesz|dolatujesz|przylecisz|dolecisz}? Odbiorę cię z lotniska.', 'What time does your plane get in? I’ll pick you up at the airport. (to a friend)']] }],
    ['przylot', 'przy-|lot', 'arrival (by air)', 'NOM:zero', 'przylecieć', {
      ex: [['Czekam na ciebie w hali {przylotów}.', 'I’m waiting for you in the arrivals hall. (to a friend)']] }],
    ['polecieć', 'po-|lec|-ieć', 'to fly, go by plane; to rush off', 'PFX:po', 'lecieć', { p: 'off', s: 'fly',
      ex: [['Na urlop {polecieliśmy|wylecieliśmy} do Grecji.', 'We flew to Greece for our holiday.']] }],
    ['zlecieć', 'z-|lec|-ieć', 'to fall down (informal); to fly by (of time); (się) to come flocking', 'PFX:z', 'lecieć', { p: 'down', s: 'fall down',
      ex: [['{Zleciał|Spadł} ze schodów i złamał rękę.', 'He fell down the stairs and broke his arm.']] }],
    ['zlot', 'z-|lot', 'rally, gathering', 'NOM:zero', 'zlecieć się', { fm: 'to come flocking', p: 'together', gl: ['together', 'flight'], lit: 'a flying-together',
      ex: [['Co roku jeżdżą na {zlot} starych samochodów.', 'Every year they go to a classic car rally.']] }],
    ['przelecieć', 'prze-|lec|-ieć', 'to fly over, fly past', 'PFX:prze', 'lecieć', { p: 'across', s: 'fly over', ipf: 'przelatywać',
      ex: [['Nad naszym domem {przeleciał|przelatywał} helikopter.', 'A helicopter flew over our house.']],
      n: 'Careful: with a person as its object it is vulgar slang for having sex.' }],
    ['dolecieć', 'do-|lec|-ieć', 'to get there (by air); to reach (of a sound, a ball)', 'PFX:do', 'lecieć', { p: 'as far as', s: 'get there', ipf: 'dolatywać',
      ex: [['Daj znać, jak {dolecisz|przylecisz}.', 'Let me know when you’ve landed. (to a friend)']] }],
    ['rozlecieć się', 'roz-|lec|-ieć', 'to fall to pieces; to scatter', 'PFX:roz', 'lecieć', { p: 'apart', s: 'fall to pieces', ipf: 'rozlatywać się',
      ex: [['To krzesło zaraz się {rozleci}!', 'This chair is about to fall to pieces!']] }],
    ['nalot', 'na-|lot', 'air raid; (police) raid; coating', 'NOM:zero', 'nalecieć', { fm: 'to come flying, to swoop (on: na)', p: 'onto', lit: 'a flying-onto',
      ex: [['Policja zrobiła {nalot} na nielegalne kasyno.', 'The police raided an illegal casino.']],
      n: 'What has settled on something, too: a *nalot* on the tongue, on the teeth, on old cheese.' }],
    ['ulecieć', 'u-|lec|-ieć', 'to fly off (bookish); to slip (one’s mind)', 'PFX:u', 'lecieć', { p: 'away', s: 'fly off', ipf: 'ulatywać',
      ex: [['Cała złość nagle ze mnie {uleciała|wyleciała}.', 'All my anger suddenly left me.']] }],
    ['ulotka', 'u-|lot|-ka', 'leaflet, flyer', 'NOM:ek', 'ulecieć', { lit: 'a thing that flies away',
      ex: [['Ktoś rozdaje {ulotki} przed metrem.', 'Somebody’s handing out leaflets outside the metro.']],
      n: 'A loose sheet that flies from hand to hand. German has a *Flugblatt*, English a *flyer*.' }],
    ['ulotny', 'u-|lot|-ny', 'fleeting', 'ADJ:ny', 'ulecieć', {
      ex: [['Szczęście bywa {ulotne}.', 'Happiness can be fleeting.']] }],
    ['latawiec', 'lat|-awiec', 'kite (the toy)', 'SFX:tool', 'latać', { gl: ['fly', 'thing that'],
      ex: [['Na plaży puszczaliśmy {latawce}.', 'We flew kites on the beach.']] }],
  ],
});

/* ══ Jump ══ */

PL.nest({
  id: 'skoczyc', root: 'skocz- · skok- · skak-', gloss: 'jump', cue: 'skoczyć',
  roots: { 'skocz': 'jump', 'skok': 'jump', 'skak': 'jump' },
  intro: '*skoczyć* once, *skakać* again and again. A surprise jumps out at you (*zaskoczyć*), prices jump up (*podskoczyć*), and *Skoczę po chleb* means “I’ll just pop out for some bread”. In winter the whole country watches the *skoczkowie*, the ski jumpers.',
  m: [
    ['skoczyć', 'skocz|-yć', 'to jump, leap; to pop out (to a shop)', null, null],
    ['skakać', 'skak|-ać', 'to jump, leap, hop', null, 'skoczyć', { pf: 'skoczyć' }],
    ['skok', 'skok', 'jump, leap; heist', 'NOM:zero', 'skoczyć', {
      ex: [['Jej drugi {skok} był jeszcze lepszy.', 'Her second jump was even better.']] }],
    ['zaskoczyć', 'za-|skocz|-yć', 'to surprise, take by surprise', 'PFX:za', 'skoczyć', { p: '(faded)', s: 'surprise', ipf: 'zaskakiwać',
      ex: [['Twoja odpowiedź mnie {zaskoczyła}.', 'Your answer surprised me. (to a friend)']] }],
    ['zaskoczenie', 'za-|skocz|-enie', 'surprise', 'NOM:vn', 'zaskoczyć', {
      ex: [['Nie ukrywał {zaskoczenia}.', 'He made no secret of his surprise.']] }],
    ['zaskakujący', 'za-|skak|-ujący', 'surprising', 'PART:acy', 'zaskakiwać', {
      ex: [['Wyniki są dość {zaskakujące}.', 'The results are rather surprising.']] }],
    ['podskoczyć', 'pod-|skocz|-yć', 'to jump up; to shoot up (of prices)', 'PFX:pod', 'skoczyć', { p: 'up', s: 'jump up', ipf: 'podskakiwać',
      ex: [['Ceny masła znowu {podskoczyły|skoczyły}.', 'Butter prices have shot up again.']] }],
    ['przeskoczyć', 'prze-|skocz|-yć', 'to jump over; to skip', 'PFX:prze', 'skoczyć', { p: 'over', s: 'jump over', ipf: 'przeskakiwać',
      ex: [['{Przeskoczył|Skoczył|Wyskoczył} przez płot i uciekł.', 'He jumped over the fence and ran away.']] }],
    ['wyskoczyć', 'wy-|skocz|-yć', 'to jump out; to pop out; to pop up', 'PFX:wy', 'skoczyć', { p: 'out', s: 'jump out, pop out', ipf: 'wyskakiwać',
      ex: [['{Wyskoczymy|Skoczymy|Podskoczymy|Wskoczymy|Wyskakujemy|Skaczemy} po pracy na piwo?', 'Shall we pop out for a beer after work?'], ['Ciągle {wyskakuje} mi to okienko.', 'This window keeps popping up.']] }],
    ['odskoczyć', 'od-|skocz|-yć', 'to jump back, jump aside; to bounce off', 'PFX:od', 'skoczyć', { p: 'away', s: 'jump back', ipf: 'odskakiwać',
      ex: [['Przestraszona {odskoczyła} od okna.', 'Startled, she jumped back from the window.']] }],
    ['wskoczyć', 'w-|skocz|-yć', 'to jump in, hop on', 'PFX:w', 'skoczyć', { p: 'in', s: 'jump in', ipf: 'wskakiwać',
      ex: [['{Wskakuj|Wskocz}, podwiozę cię!', 'Hop in, I’ll give you a lift! (to a friend)']] }],
    ['zeskoczyć', 'ze-|skocz|-yć', 'to jump down, jump off', 'PFX:z', 'skoczyć', { p: 'down', s: 'jump down', ipf: 'zeskakiwać',
      ex: [['Kot {zeskoczył|skoczył} z szafy na łóżko.', 'The cat jumped down from the wardrobe onto the bed.']] }],
    ['naskoczyć', 'na-|skocz|-yć', 'to go for, snap at (informal; na ACC)', 'PFX:na', 'skoczyć', { p: 'onto', s: 'snap at', lit: 'jump on',
      ex: [['Dlaczego tak na mnie {naskoczyłeś|skoczyłeś|wskoczyłeś|wyskoczyłeś|skakałeś}?', 'Why did you snap at me like that? (to a man you know well)']] }],
    ['skoczek', 'skocz|-ek', 'jumper; (skoczek narciarski) ski jumper', 'SFX:agent', 'skoczyć', { gl: ['jump', 'one who'],
      ex: [['Polscy {skoczkowie} zajęli drugie miejsce.', 'The Polish ski jumpers came second.']],
      n: 'In chess it is the knight, though most players call him simply *koń*, the horse.' }],
    ['skocznia', 'skocz|-nia', 'ski jump (the hill)', 'SFX:place', 'skoczyć', {
      ex: [['Ze {skoczni} widać całe Zakopane.', 'From the ski jump you can see all of Zakopane.']] }],
    ['skakanka', 'skak|-anka', 'skipping rope', 'SFX:tool', 'skakać', { gl: ['jump', 'thing for'],
      ex: [['Dziewczynki skaczą na {skakance}.', 'The girls are skipping.']] }],
  ],
});

/* ══ Drive on ══ */

PL.nest({
  id: 'pedzic', root: 'pędz- · pęd-', gloss: 'drive, rush', cue: 'pędzić',
  roots: { 'pędz': 'drive', 'pęd': 'rush' },
  intro: 'First you drove cattle (*pędzić krowy*), and what is driven runs: so *pędzić* is also to rush. An engine drives a car (*napędzać*), too much zeal drives you too far (*zapędzić się*), and how you spend an evening is *spędzić wieczór*.',
  m: [
    ['pędzić', 'pędz|-ić', 'to rush; to drive (cattle)', null, null],
    ['pęd', 'pęd', 'rush, momentum; shoot (of a plant)', 'NOM:zero', 'pędzić', { n: '*Owczy pęd*, a rush of sheep, is what English calls the herd instinct.' }],
    ['spędzić', 's-|pędz|-ić', 'to spend (time)', 'PFX:z', 'pędzić', { p: 'off', s: 'spend (time)', lit: 'drive off', ipf: 'spędzać',
      ex: [['Święta {spędzimy|spędzamy|przepędzimy} u moich rodziców.', 'We’re spending Christmas at my parents’.']],
      n: 'Money is not driven off: it is “given out”, *wydać pieniądze*.' }],
    ['wypędzić', 'wy-|pędz|-ić', 'to drive out, expel', 'PFX:wy', 'pędzić', { p: 'out', s: 'drive out', ipf: 'wypędzać',
      ex: [['Wojna {wypędziła|przepędziła} ich z domu.', 'The war drove them from their home.']] }],
    ['przepędzić', 'prze-|pędz|-ić', 'to chase away', 'PFX:prze', 'pędzić', { p: 'away', s: 'chase away', ipf: 'przepędzać',
      ex: [['Sąsiad {przepędził|wypędził} chłopców ze swojego ogrodu.', 'The neighbour chased the boys out of his garden.']] }],
    ['napędzić', 'na-|pędz|-ić', 'to drive, power; to give (a fright)', 'PFX:na', 'pędzić', { p: '(faded)', s: 'drive, power', ipf: 'napędzać',
      ex: [['Ale mi {napędziłeś} strachu!', 'You gave me such a fright! (to a man you know well)'], ['Co {napędza} polską gospodarkę?', 'What drives the Polish economy?']] }],
    ['napęd', 'na-|pęd', 'drive, propulsion', 'NOM:zero', 'napędzać', { gl: ['(faded)', 'drive'],
      ex: [['Szukam auta z {napędem} na cztery koła.', 'I’m looking for a car with four-wheel drive.']] }],
    ['rozpędzić', 'roz-|pędz|-ić', 'to disperse (a crowd); (się) to pick up speed', 'PFX:roz', 'pędzić', { p: 'apart', s: 'disperse', ipf: 'rozpędzać',
      ex: [['Policja {rozpędziła} tłum.', 'The police dispersed the crowd.'], ['Pociąg powoli się {rozpędzał}.', 'The train was slowly picking up speed.']] }],
    ['rozpęd', 'roz-|pęd', 'momentum, run-up', 'NOM:zero', 'rozpędzić się', { fm: 'to pick up speed', p: 'getting going', gl: ['getting going', 'rush'],
      ex: [['Weź {rozpęd} i skacz!', 'Take a run-up and jump! (to a friend)']] }],
    ['popędzić', 'po-|pędz|-ić', 'to rush off; to hurry (somebody)', 'PFX:po', 'pędzić', { p: 'off',
      ex: [['Złapała torbę i {popędziła} na autobus.', 'She grabbed her bag and rushed off to catch the bus.']] }],
    ['zapędzić', 'za-|pędz|-ić', 'to drive, chase (somewhere); (się) to get carried away', 'PFX:za', 'pędzić', { p: 'to a place', s: 'drive (somewhere)', ipf: 'zapędzać',
      ex: [['Przepraszam, trochę się {zapędziłem|rozpędziłem}.', 'Sorry, I (m.) got a bit carried away.']] }],
  ],
});

/* ══ Wind, wrap ══ */

PL.nest({
  id: 'winac', root: 'wi- · wij- · wój-', gloss: 'wind, wrap', cue: 'winąć',
  roots: { 'wi': 'wind', 'wój': 'wind', 'wian': 'wreath' },
  intro: '*wić* is still used of birds, who wind their nests (*wić gniazdo*), and of roads that wind (*wić się*). *Winąć* has gone out of use, but every parcel, every sleeve and every baby is wrapped with it. And a child or a firm that develops is unwrapped, layer by layer: *rozwinąć się*.',
  m: [
    ['wić', 'wi|-ć', 'to weave (a nest, a wreath); (się) to wind, writhe', null, null],
    ['winąć', 'wi|-nąć', 'to wind, wrap (only in prefixed verbs: owinąć, zwinąć…)', null, 'wić'],
    ['rozwinąć', 'roz-|wi|-nąć', 'to develop; to unroll, unwrap; (się) to develop, grow', 'PFX:roz', 'winąć', { p: 'un-', s: 'develop', lit: 'unwrap', ipf: 'rozwijać',
      ex: [['Miasto bardzo się {rozwinęło}.', 'The town has grown a great deal.']],
      n: 'French *développer* says the same, and through it English *develop*: to take a thing out of its wrapping.' }],
    ['rozwój', 'roz-|wój', 'development, growth', 'NOM:zero', 'rozwijać', { lit: 'an unwrapping',
      ex: [['Sen jest ważny dla {rozwoju} dziecka.', 'Sleep is important for a child’s development.']],
      n: 'Made in the 19th century after French *développement*.' }],
    ['zawinąć', 'za-|wi|-nąć', 'to wrap up; to roll up (one’s sleeves); to put in (at a port)', 'PFX:za', 'winąć', { p: 'over', s: 'wrap up', ipf: 'zawijać',
      ex: [['Czy może mi to pani {zawinąć|owinąć}?', 'Could you wrap this up for me? (to a shop assistant, a woman)']] }],
    ['zawiły', 'za-|wi|-ły', 'intricate, convoluted', 'PART:ly', 'zawić', { p: '(faded)', fm: 'to twist up (out of use)', lit: 'twisted up',
      ex: [['To dość {zawiła} historia.', 'It’s a rather convoluted story.']] }],
    ['owinąć', 'o-|wi|-nąć', 'to wrap (round)', 'PFX:o', 'winąć', { p: 'all around', s: 'wrap round', ipf: 'owijać',
      ex: [['{Owinęła|Obwinęła|Zawinęła} szyję ciepłym szalikiem.', 'She wrapped a warm scarf round her neck.']] }],
    ['zwinąć', 'z-|wi|-nąć', 'to roll up; to pinch, nick (informal); (się) to curl up; to pack up and go (informal)', 'PFX:z', 'winąć', { p: 'together', s: 'roll up', ipf: 'zwijać',
      ex: [['Kot {zwinął} się w kłębek.', 'The cat curled up into a ball.']] }],
    ['zwinny', 'z-|wi|-n|-ny', 'agile, nimble', 'ADJ:ny', 'zwinąć', { gl: ['together', 'wind', '', ''],
      ex: [['Mimo wieku jest {zwinny} jak kot.', 'For all his years he’s as nimble as a cat.']] }],
    ['zwój', 'z-|wój', 'scroll, coil', 'NOM:zero', 'zwinąć', { p: 'together', lit: 'a winding-together' }],
    ['nawinąć', 'na-|wi|-nąć', 'to wind on', 'PFX:na', 'winąć', { p: 'onto', s: 'wind on', ipf: 'nawijać',
      ex: [['{Nawiń|Nawijaj|Zawiń} makaron na widelec.', 'Wind the pasta round your fork. (to a friend)']] }],
    ['podwinąć', 'pod-|wi|-nąć', 'to roll up, tuck up', 'PFX:pod', 'winąć', { p: 'up', s: 'tuck up', ipf: 'podwijać',
      ex: [['{Podwiń|Zawiń} rękawy, bo się pobrudzisz.', 'Roll up your sleeves or you’ll get dirty. (to a friend)']] }],
    ['przewinąć', 'prze-|wi|-nąć', 'to change (a baby); to rewind, scroll', 'PFX:prze', 'winąć', { p: 'over again', s: 'change; rewind', lit: 'wrap over again', ipf: 'przewijać',
      ex: [['Trzeba {przewinąć} dziecko.', 'The baby needs changing.']] }],
    ['uwinąć się', 'u-|wi|-nąć', 'to be quick (about: z INS)', 'PFX:u', 'winąć', { p: 'done', s: 'be quick', ipf: 'uwijać się',
      ex: [['{Uwinęliśmy} się z tym w godzinę.', 'We got it done within an hour.']] }],
    ['wianek', 'wian|-ek', 'garland, small wreath', null, 'wić', { gl: ['wreath', 'little'], n: 'On *Noc Świętojańska*, in June, girls let their *wianki* float down the river. The large one is a *wieniec*, and both are a wound thing: the same root as in *wić*.' }],
  ],
});

/* ══ Feel ══ */

PL.nest({
  id: 'czuc', root: 'czu-', gloss: 'feel', cue: 'czuć',
  roots: { 'czu': 'feel', 'czul': 'tender', 'sam': 'self' },
  intro: 'In Old Polish *czuć* was not only to feel, but also to stay awake and keep watch. That half lives on in *czuwać* (to keep watch), *czujny* (alert) and *czujnik*, the sensor that never sleeps. The other half has the feelings: *uczucie, przeczucie, współczucie*. Today *czuć* is also to smell: *Czuję gaz!*',
  m: [
    ['czuć', 'czu|-ć', 'to feel; to smell; (się) to feel (well, ill)', null, null],
    ['czuwać', 'czu|-wać', 'to keep watch (over: nad INS), stay awake', null, 'czuć'],
    ['poczuć', 'po-|czu|-ć', 'to feel, sense; to smell; (się) to (start to) feel', 'ASP:pf', 'czuć', { p: 'done',
      ex: [['Nagle {poczułam|wyczułam} zapach dymu.', 'Suddenly I (f.) smelled smoke.']] }],
    ['poczucie', 'po-|czu|-cie', 'feeling, sense (of)', 'NOM:vn', 'poczuć', {
      ex: [['Ona ma świetne {poczucie} humoru.', 'She has a great sense of humour.']],
      n: '*Poczucie winy* is a feeling of guilt.' }],
    ['samopoczucie', 'sam|-o-|po-|czu|-cie', 'mood, how one feels', 'CMP:compound', 'poczucie', { gl: ['self', '', 'done', 'feel', ''], lit: 'self-feeling',
      ex: [['Jak {samopoczucie}?', 'How are you feeling?']] }],
    ['uczucie', 'u-|czu|-cie', 'feeling, emotion', 'NOM:vn', 'uczuć', { fm: 'to feel (out of use)', p: '(faded)',
      ex: [['Nie umie mówić o {uczuciach|odczuciach}.', 'He can’t talk about his feelings.']] }],
    ['uczuciowy', 'u-|czu|-ci|-owy', 'emotional', 'ADJ:owy', 'uczucie', { gl: ['(faded)', 'feel', '', 'of …'],
      ex: [['Jej życie {uczuciowe} jest skomplikowane.', 'Her love life is complicated.']] }],
    ['odczuć', 'od-|czu|-ć', 'to feel, notice (an effect)', 'PFX:od', 'czuć', { p: '(faded)', s: 'feel', ipf: 'odczuwać',
      ex: [['Wszyscy {odczuwamy|czujemy} skutki kryzysu.', 'We’re all feeling the effects of the crisis.']] }],
    ['wyczuć', 'wy-|czu|-ć', 'to sense, detect', 'PFX:wy', 'czuć', { p: 'out', s: 'sense', lit: 'feel out', ipf: 'wyczuwać',
      ex: [['Pies od razu {wyczuł|poczuł} obcego.', 'The dog sensed the stranger at once.']] }],
    ['wyczucie', 'wy-|czu|-cie', 'feel (for something), tact', 'NOM:vn', 'wyczuć', {
      ex: [['Do tego trzeba mieć {wyczucie}.', 'You need to have a feel for it.']] }],
    ['przeczuć', 'prze-|czu|-ć', 'to have a hunch, sense (what will come)', 'PFX:prze', 'czuć', { p: 'beforehand', s: 'have a hunch', ipf: 'przeczuwać',
      ex: [['{Przeczuwałam|Przeczułam|Czułam|Poczułam|Wyczuwałam|Wyczułam}, że to się źle skończy.', 'I (f.) had a feeling it would end badly.']] }],
    ['przeczucie', 'prze-|czu|-cie', 'premonition, hunch', 'NOM:vn', 'przeczuć', {
      ex: [['Mam złe {przeczucia|przeczucie}.', 'I have a bad feeling about this.']] }],
    ['współczuć', 'współ-|czu|-ć', 'to feel sorry for, sympathise with (DAT)', 'NPFX:degree', 'czuć', { asp: 'impf', gl: ['together', 'feel', ''], lit: 'feel together',
      ex: [['Naprawdę ci {współczuję}.', 'I’m really sorry for you. (to a friend)']],
      n: 'Greek *sym-pathy* and Latin *com-passion* have the same two parts.' }],
    ['współczucie', 'współ-|czu|-cie', 'compassion, sympathy', 'NOM:vn', 'współczuć', { gl: ['together', 'feel', ''],
      ex: [['Proszę przyjąć wyrazy {współczucia}.', 'Please accept my condolences.']] }],
    ['czuły', 'czu|-ły', 'tender; sensitive', 'PART:ly', 'czuć', {
      ex: [['Napisał do niej {czuły} list.', 'He wrote her a tender letter.']] }],
    ['czułość', 'czu|-ł|-ość', 'tenderness; sensitivity', 'SFX:osc', 'czuły', { gl: ['feel', '', 'quality'],
      ex: [['Spojrzała na niego z {czułością|uczuciem}.', 'She looked at him tenderly.']] }],
    ['nieczuły', 'nie-|czu|-ły', 'unfeeling, insensitive', 'ADJ:neg', 'czuły', {
      ex: [['Jest {nieczuły} na krytykę.', 'He’s impervious to criticism.']] }],
    ['znieczulić', 'z-|nie-|czul|-ić', 'to anaesthetise, numb', 'VRB:ić', 'nieczuły', { gl: ['make', 'not', 'feeling', ''], lit: 'make unfeeling', ipf: 'znieczulać',
      ex: [['Dentystka {znieczuliła} mi pół twarzy.', 'The dentist numbed half my face.']],
      n: 'Greek *an-aesthesia* is put together the same way: no feeling.' }],
    ['znieczulenie', 'z-|nie-|czul|-enie', 'anaesthetic', 'NOM:vn', 'znieczulić', { gl: ['make', 'not', 'feeling', '…-ing'],
      ex: [['Poproszę ze {znieczuleniem}!', 'With an anaesthetic, please!']] }],
    ['uczulenie', 'u-|czul|-enie', 'allergy (to: na ACC)', 'NOM:vn', 'uczulić', { fm: 'to make sensitive', gl: ['make', 'sensitive', '…-ing'],
      ex: [['Mam {uczulenie} na orzechy.', 'I’m allergic to nuts.']] }],
    ['uczulony', 'u-|czul|-ony', 'allergic (to: na ACC)', 'PART:ny', 'uczulić', { fm: 'to make sensitive', gl: ['make', 'sensitive', '…-ed'], lit: 'made sensitive',
      ex: [['Jestem {uczulona|uczulony} na koty.', 'I’m allergic to cats.']] }],
    ['czujny', 'czu|-j|-ny', 'alert, watchful', 'ADJ:ny', 'czuć', { gl: ['feel, be awake', '', ''],
      ex: [['Bądź {czujna|czujny}, tu kradną.', 'Keep your eyes open, there are thieves around here. (to a friend)']] }],
    ['czujnik', 'czu|-j|-nik', 'sensor, detector', 'SFX:nik', 'czujny', { gl: ['feel, be awake', '', 'thing for'],
      ex: [['{Czujnik|Czujka} dymu znowu piszczy.', 'The smoke alarm is beeping again.']] }],
  ],
});

/* ══ Do ══ */

PL.nest({
  id: 'czyn', root: 'czyn-', gloss: 'do', cue: 'czynić',
  roots: { 'czyn': 'do', 'czyń': 'do', 'dobr': 'good', 'zł': 'evil' },
  intro: 'For everyday doing there is *robić*. *Czynić* is solemn: you do good with it, or wonders. But its relatives are everywhere: the sign on a closed shop (*nieczynne*), the dishes in the sink (*naczynia*), the reason for everything (*przyczyna*).',
  m: [
    ['czyn', 'czyn', 'act, deed', null, null],
    ['czynić', 'czyn|-ić', 'to do, make (formal)', 'VRB:ić', 'czyn', {
      ex: [['Ta maść {czyni} cuda.', 'This ointment works wonders.']] }],
    ['uczynić', 'u-|czyn|-ić', 'to do, make (formal)', 'ASP:pf', 'czynić', { p: 'done' }],
    ['uczynek', 'u-|czyn|-ek', 'deed', 'NOM:ek', 'uczynić', {
      ex: [['Harcerz co dzień spełnia dobry {uczynek|czyn}.', 'A scout does a good deed every day.']] }],
    ['uczynny', 'u-|czyn|-ny', 'obliging, helpful', 'ADJ:ny', 'uczynić', {
      ex: [['Mamy bardzo {uczynnych} sąsiadów.', 'We have very helpful neighbours.']] }],
    ['przyczynić się', 'przy-|czyn|-ić', 'to contribute (to: do GEN)', 'PFX:przy', 'czynić', { p: 'to', s: 'contribute', ipf: 'przyczyniać się',
      ex: [['Wszyscy {przyczynili} się do sukcesu.', 'Everyone contributed to the success.']],
      n: 'Without *się* it was once to cause, and also to increase.' }],
    ['przyczyna', 'przy-|czyn|-a', 'cause, reason', 'NOM:zero', 'przyczynić', { fm: 'to cause (literary)',
      ex: [['Policja bada {przyczynę|przyczyny} wypadku.', 'The police are looking into the cause of the accident.']] }],
    ['naczynie', 'na-|czyn|-ie', 'dish, vessel, container', null, 'czynić', { gl: ['(faded)', 'do', ''], n: '*Pozmywać naczynia* = to do the washing-up.' }],
    ['czynnik', 'czyn|-nik', 'factor', 'SFX:nik', 'czynić', { lit: 'that which does',
      ex: [['Pogoda jest tu ważnym {czynnikiem}.', 'The weather is an important factor here.']],
      n: 'Made in 1782 after Latin *factor*, which is a doer too.' }],
    ['czynny', 'czyn|-ny', 'open (of a shop); active', 'ADJ:ny', 'czyn', {
      ex: [['W niedziele basen jest {czynny|otwarty} od dziesiątej.', 'On Sundays the pool is open from ten.']] }],
    ['nieczynny', 'nie-|czyn|-ny', 'closed, out of order', 'ADJ:neg', 'czynny', {
      ex: [['Bankomat na dworcu jest {nieczynny}.', 'The cash machine at the station is out of order.']],
      n: 'On the door of a shop you read *Nieczynne*, on a cash desk *Kasa nieczynna*.' }],
    ['czynność', 'czyn|-n|-ość', 'action, activity, task', 'SFX:osc', 'czynny', { gl: ['do', '', ''],
      ex: [['Powtórz tę {czynność} trzy razy.', 'Repeat this step three times. (to a friend)']] }],
    ['wyczyn', 'wy-|czyn', 'feat, exploit', 'NOM:zero', 'wyczynić', { fm: 'to accomplish (no longer used)', p: 'out',
      ex: [['Przebiec maraton to nie lada {wyczyn}.', 'Running a marathon is no mean feat.']] }],
    ['dobroczynny', 'dobr|-o-|czyn|-ny', 'charitable; beneficial', 'CMP:compound', 'czynić', { pos: 'adj', gl: ['good', '', 'do', ''], lit: 'good-doing',
      ex: [['Zagrali koncert na cele {dobroczynne|charytatywne}.', 'They gave a concert for charity.']],
      n: '*Bene-ficent* and *bene-ficial* are the same in Latin.' }],
    ['złoczyńca', 'zł|-o-|czyń|-ca', 'evildoer, criminal (bookish)', 'CMP:compound', 'czynić', { gl: ['evil', '', 'do', 'one who'], lit: 'evil-doer' }],
  ],
});

/* ══ Carry by vehicle ══ */

PL.nest({
  id: 'wiezc', root: 'wieź- · woz- · wóz', gloss: 'carry (by vehicle)', cue: 'wieźć',
  roots: { 'wieź': 'carry', 'woz': 'carry', 'wóz': 'cart, carry', 'woź': 'carry' },
  intro: 'On foot you *niesiesz* (carry), behind a wheel you *wieziesz*. The pair is *wieźć / wozić*, and with a prefix it stays like that: *przywieźć / przywozić*. A *wóz* is what does it, and so is everything on wheels that is pushed, a *wózek*. Listen for the difference from *wieść*, to lead: in the infinitive there is none.',
  m: [
    ['wieźć', 'wieź|-ć', 'to carry, drive (by vehicle; now, one way)', null, null],
    ['wozić', 'woz|-ić', 'to carry, drive (by vehicle; regularly)', null, 'wieźć'],
    ['wóz', 'wóz', 'cart, wagon; car (informal)', null, 'wieźć'],
    ['wózek', 'wóz|-ek', 'pram; (shopping) trolley; wheelchair', 'DIM:m', 'wóz', {
      ex: [['Weź {wózek}, mamy dużo do kupienia.', 'Get a trolley, we’ve got a lot to buy. (to a friend)']] }],
    ['przywieźć', 'przy-|wieź|-ć', 'to bring (by car, train, plane)', 'PFX:przy', 'wieźć', { p: 'arriving', s: 'bring', ipf: 'przywozić',
      ex: [['Co ci {przywieźć} z Finlandii?', 'What shall I bring you from Finland? (to a friend)']] }],
    ['odwieźć', 'od-|wieź|-ć', 'to drop off (by car), drive (somebody) home', 'PFX:od', 'wieźć', { p: 'away', s: 'drive home', ipf: 'odwozić',
      ex: [['{Odwieźć|Podwieźć|Zawieźć|Dowieźć} cię na lotnisko?', 'Shall I drive you to the airport? (to a friend)']] }],
    ['zawieźć', 'za-|wieź|-ć', 'to take, drive (to a place)', 'PFX:za', 'wieźć', { p: 'to a place', s: 'take (to a place)', ipf: 'zawozić',
      ex: [['Kto {zawiezie|odwiezie|podwiezie|dowiezie|zawozi|odwozi|wiezie} dzieci do babci?', 'Who’s going to drive the children to Grandma’s?']],
      n: 'It sounds exactly like *zawieść*, to let down. *Zawiozłem* and *zawiodłem* are easy to tell apart.' }],
    ['przewieźć', 'prze-|wieź|-ć', 'to transport', 'PFX:prze', 'wieźć', { p: 'across', s: 'transport', ipf: 'przewozić',
      ex: [['Jak my {przewieziemy} tę szafę?', 'How are we going to move this wardrobe?']] }],
    ['przewóz', 'prze-|wóz', 'transport, carriage', 'NOM:zero', 'przewozić', {
      ex: [['{Przewóz|Przewiezienie|Przewożenie} roweru kosztuje osiem złotych.', 'It costs eight zlotys to take a bicycle.']] }],
    ['przewoźnik', 'prze-|woź|-nik', 'carrier, transport company', 'SFX:nik', 'przewozić', {
      ex: [['{Przewoźnik} odwołał wszystkie kursy.', 'The bus company has cancelled all its services.']] }],
    ['dowieźć', 'do-|wieź|-ć', 'to get (something) there, deliver', 'PFX:do', 'wieźć', { p: 'as far as', s: 'deliver', ipf: 'dowozić',
      ex: [['Czy {dowozicie|rozwozicie|przywozicie} pizzę do domu?', 'Do you deliver pizza? (to a restaurant)']] }],
    ['dowóz', 'do-|wóz', 'delivery', 'NOM:zero', 'dowozić', {
      ex: [['Od pięćdziesięciu złotych {dowóz} jest bezpłatny.', 'Delivery is free on orders over fifty zlotys.']] }],
    ['wywieźć', 'wy-|wieź|-ć', 'to take out, take away', 'PFX:wy', 'wieźć', { p: 'out', s: 'take away', ipf: 'wywozić',
      ex: [['Kiedy u was {wywożą} śmieci?', 'When is your rubbish collected?']] }],
    ['wywóz', 'wy-|wóz', 'removal, collection (of rubbish)', 'NOM:zero', 'wywozić', {
      ex: [['Opłata za {wywóz|wywożenie} śmieci znowu wzrosła.', 'The charge for rubbish collection has gone up again.']] }],
    ['podwieźć', 'pod-|wieź|-ć', 'to give (somebody) a lift', 'PFX:pod', 'wieźć', { p: 'up to', s: 'give a lift', ipf: 'podwozić',
      ex: [['Pada. Może cię {podwiozę|podwieźć|odwiozę|odwieźć|zawiozę|zawieźć}?', 'It’s raining. Shall I give you a lift? (to a friend)']] }],
    ['podwózka', 'pod-|wóz|-ka', 'lift (in a car; informal)', 'NOM:ek', 'podwozić', {
      ex: [['Dzięki za {podwózkę|podwiezienie}!', 'Thanks for the lift! (to a friend)']] }],
    ['rozwieźć', 'roz-|wieź|-ć', 'to deliver (to many places)', 'PFX:roz', 'wieźć', { p: 'to many', s: 'deliver (all round)', ipf: 'rozwozić',
      ex: [['Wieczorami {rozwozi|wozi|dowozi} pizzę na skuterze.', 'In the evenings he delivers pizzas on a scooter.']] }],
    ['nawóz', 'na-|wóz', 'fertiliser, manure', 'NOM:zero', 'nawieźć', { fm: 'to cart in', p: 'onto', lit: 'something carted on',
      ex: [['Pomidory potrzebują {nawozu|nawozów}.', 'Tomatoes need fertiliser.']] }],
  ],
});

/* ══ Chase ══ */

PL.nest({
  id: 'gonic', root: 'gon- · goń-', gloss: 'chase', cue: 'gonić',
  roots: { 'gon': 'chase', 'goń': 'chase', 'gań': 'chase' },
  intro: 'Whoever *goni* runs after something: a thief, a ball, a bus. *Dogonić* is to catch up with it, *przegonić* to leave it behind. A *goniec* ran with messages once, and today he runs along the diagonals of the chessboard.',
  m: [
    ['gonić', 'gon|-ić', 'to chase, run after', null, null],
    ['ganiać', 'gani|-ać', 'to run about; to chase', null, 'gonić', { gl: ['chase', '(again and again)'] }],
    ['dogonić', 'do-|gon|-ić', 'to catch up with', 'PFX:do', 'gonić', { p: 'as far as', s: 'catch up with', ipf: 'doganiać',
      ex: [['Idźcie, zaraz was {dogonię}!', 'Go on, I’ll catch you up in a minute! (to several people)']] }],
    ['przegonić', 'prze-|gon|-ić', 'to chase away; to overtake, outdo', 'PFX:prze', 'gonić', { p: 'away', s: 'chase away; outdo', ipf: 'przeganiać',
      ex: [['{Przegoń|Wygoń|Pogoń|Odgoń|Goń} te gołębie z balkonu!', 'Chase those pigeons off the balcony! (to a friend)']] }],
    ['wygonić', 'wy-|gon|-ić', 'to chase out, turn out', 'PFX:wy', 'gonić', { p: 'out', s: 'chase out', ipf: 'wyganiać',
      ex: [['Mama {wygoniła|przegoniła|pogoniła} nas na dwór.', 'Mum chased us outside.']] }],
    ['zagonić', 'za-|gon|-ić', 'to drive (into a place); to get (somebody to do something)', 'PFX:za', 'gonić', { p: 'to a place', s: 'drive into', ipf: 'zaganiać',
      ex: [['Trudno ich {zagonić|pogonić|wygonić} do łóżek.', 'It’s hard to get them to go to bed.']] }],
    ['pogonić', 'po-|gon|-ić', 'to hurry (somebody) along; to chase off', 'PFX:po', 'gonić', { p: 'along', s: 'hurry along', ipf: 'poganiać',
      ex: [['Nie {poganiaj} mnie!', 'Don’t rush me! (to a friend)']] }],
    ['pogoń', 'po-|goń', 'chase, pursuit', 'NOM:zero', 'pogonić', {
      ex: [['Policjant ruszył w {pogoń} za złodziejem.', 'The policeman set off in pursuit of the thief.']] }],
    ['goniec', 'gon|-iec', 'messenger; bishop (in chess)', 'SFX:agent', 'gonić', {
      ex: [['Straciłem {gońca} już w piątym ruchu.', 'I (m.) lost a bishop on move five.']] }],
    ['nagonka', 'na-|gon|-ka', 'smear campaign, witch-hunt', 'NOM:ek', 'nagonić', { fm: 'to drive (game) towards the hunters', lit: 'a chasing-onto', via: ['the beaters driving game towards the guns'],
      ex: [['W mediach trwa {nagonka} na ministra.', 'There’s a witch-hunt against the minister in the media.']] }],
    ['ogon', 'o-|gon', 'tail', null, null, { n: 'Nobody hears it any more, but this is an old *o-* with the root of *gonić*.' }],
    ['ogonek', 'o-|gon|-ek', 'little tail; queue (informal)', 'DIM:m', 'ogon', {
      ex: [['Przed piekarnią ustawił się długi {ogonek|ogon}.', 'A long queue has formed outside the baker’s.']],
      n: 'The tail of *ą* and *ę* has this name in other languages, too, English among them.' }],
  ],
});

/* ══ Rub ══ */

PL.nest({
  id: 'trzec', root: 'trz- · cier- · tar-', gloss: 'rub', cue: 'trzeć',
  roots: { 'trz': 'rub', 'cier': 'rub', 'tar': 'rub' },
  intro: 'One root, three looks: *trz-* in the infinitive, *tar-* in the past (*wytarł*) and in some nouns, *cier-* in the imperfective (*wycierać*) and in others. You rub something dry (*wytrzeć*), rub cheese to flakes (*zetrzeć*), rub traces out (*zatrzeć*). In Old Polish *trzeć* was also to saw, and *trzeć się* to push one’s way through.',
  m: [
    ['trzeć', 'trz|-eć', 'to rub; to grate', null, null],
    ['wytrzeć', 'wy-|trz|-eć', 'to wipe, dry', 'PFX:wy', 'trzeć', { p: 'off', s: 'wipe', ipf: 'wycierać',
      ex: [['{Wytrzyj} buty, zanim wejdziesz.', 'Wipe your shoes before you come in. (to a friend)']] }],
    ['wycieraczka', 'wy-|cier|-aczka', 'doormat; windscreen wiper', 'SFX:tool', 'wycierać', { gl: ['off', 'rub', 'thing for'],
      ex: [['Klucz jest pod {wycieraczką}.', 'The key is under the doormat.']] }],
    ['zetrzeć', 'ze-|trz|-eć', 'to wipe off; to grate; (się) to rub off, wear off; to clash (with: z INS)', 'PFX:z', 'trzeć', { p: 'off', s: 'wipe off; grate', ipf: 'ścierać',
      ex: [['{Zetrzyj|Wytrzyj|Przetrzyj} tablicę, proszę.', 'Wipe the board, please. (to a child)']] }],
    ['ścierka', 'ś-|cier|-ka', 'dishcloth, tea towel', 'SFX:tool', 'ścierać', { gl: ['off', 'rub', 'thing for'],
      ex: [['Podaj mi suchą {ścierkę|ściereczkę}.', 'Pass me a dry tea towel. (to a friend)']] }],
    ['starcie', 's-|tar|-cie', 'clash', 'NOM:vn', 'zetrzeć się', { fm: 'to clash', p: 'together', gl: ['together', 'rub', '…-ing'], lit: 'a rubbing-together',
      ex: [['Doszło do {starć} z policją.', 'There were clashes with the police.']] }],
    ['przetrzeć', 'prze-|trz|-eć', 'to wipe, give a wipe; to wear through; (się) to wear thin; to clear up (of the sky)', 'PFX:prze', 'trzeć', { p: 'over', s: 'give a wipe', ipf: 'przecierać',
      ex: [['{Przetrzyj|Wytrzyj|Zetrzyj} stół wilgotną szmatką.', 'Wipe the table with a damp cloth. (to a friend)']] }],
    ['otrzeć', 'o-|trz|-eć', 'to wipe away; to graze; (się) to rub, brush (against: o ACC)', 'PFX:o', 'trzeć', { p: 'away', s: 'wipe away', ipf: 'ocierać',
      ex: [['Kot {ociera} się o moje nogi.', 'The cat is rubbing against my legs.']] }],
    ['natrzeć', 'na-|trz|-eć', 'to rub (with: INS); to attack (na ACC)', 'PFX:na', 'trzeć', { p: 'onto', s: 'rub in', ipf: 'nacierać',
      ex: [['{Natrzyj} mięso czosnkiem i solą.', 'Rub the meat with garlic and salt. (to a friend)']] }],
    ['utrzeć', 'u-|trz|-eć', 'to grate; to cream (butter)', 'PFX:u', 'trzeć', { p: 'done', s: 'grate, cream', ipf: 'ucierać',
      ex: [['{Utrzyj|Ucieraj} masło z cukrem.', 'Cream the butter with the sugar. (to a friend)']] }],
    ['zatrzeć', 'za-|trz|-eć', 'to blur, cover up (traces); (się) to blur, fade', 'PFX:za', 'trzeć', { p: 'over', s: 'cover up', ipf: 'zacierać',
      ex: [['Złodzieje {zatarli} za sobą ślady.', 'The thieves covered their tracks.']],
      n: '*Zacierać ręce* is to rub one’s hands, from cold or from glee.' }],
    ['dotrzeć', 'do-|trz|-eć', 'to reach, get (to: do GEN)', 'PFX:do', 'trzeć', { p: 'as far as', s: 'reach', ipf: 'docierać',
      ex: [['Paczka {dotarła} dopiero wczoraj.', 'The parcel didn’t arrive until yesterday.'], ['Jak najłatwiej tam {dotrzeć}?', 'What’s the easiest way to get there?']],
      n: '*To do mnie nie dociera* = I can’t take it in: the news has not got through.' }],
    ['tarcie', 'tar|-cie', 'friction', 'NOM:vn', 'trzeć'],
    ['tarka', 'tar|-ka', 'grater', 'SFX:tool', 'trzeć', { gl: ['rub', 'thing for'],
      ex: [['Uważaj na palce, ta {tarka} jest ostra.', 'Mind your fingers, that grater is sharp. (to a friend)']] }],
    ['tartak', 'tar|-t|-ak', 'sawmill', null, 'trzeć', { gl: ['rub', '', 'place'], lit: 'a place for rubbing', via: ['a place for sawing'], n: 'From the time when *trzeć* was to saw as well.' }],
  ],
});

/* ══ Create ══ */

PL.nest({
  id: 'tworzyc', root: 'tworz- · twór- · twarz-', gloss: 'make, create', cue: 'tworzyć',
  roots: { 'tworz': 'create', 'twór': 'creation', 'twor': 'creation', 'twarz': 'create', 'now': 'new' },
  intro: 'Whatever is made can be *twór*: a work of music (*utwór*), a creature (*stworzenie*), a monster (*potwór*), a tumour (*nowotwór*). Even the face is one: *twarz* was first a creation, then its shape, and in the end the shape we look at most. *Otworzyć*, to open, only looks like a relative: it has another root.',
  m: [
    ['tworzyć', 'tworz|-yć', 'to create, form', null, null],
    ['twór', 'twór', 'creation, formation', 'NOM:zero', 'tworzyć', { ex: [['Unia Europejska to skomplikowany {twór}.', 'The European Union is a complicated creation.']] }],
    ['stworzyć', 's-|tworz|-yć', 'to create, make', 'PFX:z', 'tworzyć', { p: 'done', s: 'create', ipf: 'stwarzać',
      ex: [['Z niczego {stworzyła|utworzyła} piękny ogród.', 'She created a beautiful garden out of nothing.']] }],
    ['stworzenie', 's-|tworz|-enie', 'creature; creation', 'NOM:vn', 'stworzyć', {
      ex: [['Koty to dziwne {stworzenia|stwory}.', 'Cats are strange creatures.']] }],
    ['utworzyć', 'u-|tworz|-yć', 'to form, set up', 'PFX:u', 'tworzyć', { p: 'into shape', s: 'form',
      ex: [['Nowy rząd {utworzą|stworzą} trzy partie.', 'Three parties will form the new government.']] }],
    ['utwór', 'u-|twór', 'work, piece (of music, of writing)', 'NOM:zero', 'utworzyć', {
      ex: [['To mój ulubiony {utwór} Chopina.', 'It’s my favourite piece by Chopin.']] }],
    ['wytworzyć', 'wy-|tworz|-yć', 'to produce, generate', 'PFX:wy', 'tworzyć', { p: 'out', s: 'produce', ipf: 'wytwarzać',
      ex: [['Ta elektrownia {wytwarza} prąd z wiatru.', 'This power station makes electricity from wind.']] }],
    ['wytwórnia', 'wy-|twór|-nia', 'factory; film studio, record label', 'SFX:place', 'wytworzyć', {
      ex: [['Nagrali płytę dla małej {wytwórni}.', 'They made a record for a small label.']] }],
    ['odtworzyć', 'od-|tworz|-yć', 'to recreate, restore; to play (a recording)', 'PFX:od', 'tworzyć', { p: 'back', s: 'recreate; play', ipf: 'odtwarzać',
      ex: [['Nie mogę {odtworzyć} tego pliku.', 'I can’t play this file.']] }],
    ['odtwarzacz', 'od-|twarz|-acz', 'player (for music, films)', 'SFX:tool', 'odtwarzać', { gl: ['back', 'create', 'thing for'],
      ex: [['Mój stary {odtwarzacz} jeszcze działa.', 'My old player still works.']] }],
    ['przetworzyć', 'prze-|tworz|-yć', 'to process, convert', 'PFX:prze', 'tworzyć', { p: 'over again', s: 'process', ipf: 'przetwarzać',
      ex: [['Komputer musi {przetworzyć|przetwarzać} mnóstwo danych.', 'The computer has to process masses of data.']] }],
    ['przetwory', 'prze-|twor|-y', 'preserves (jams, pickles)', 'NOM:zero', 'przetworzyć', {
      ex: [['Babcia robi {przetwory} na zimę.', 'Grandma makes jams and pickles for the winter.']] }],
    ['twórca', 'twór|-ca', 'creator, author, maker', 'SFX:agent', 'tworzyć', {
      ex: [['{Twórcy} filmu dostali trzy nagrody.', 'The makers of the film won three awards.']] }],
    ['twórczy', 'twór|-czy', 'creative', null, 'tworzyć', { pos: 'adj', gl: ['create', ''] }],
    ['twórczość', 'twór|-cz|-ość', 'work, output (of an artist)', 'SFX:osc', 'twórczy', { gl: ['create', '', ''],
      ex: [['Interesuję się {twórczością|utworami} Chopina.', 'I’m interested in the works of Chopin.']] }],
    ['tworzywo', 'tworz|-ywo', 'material; (tworzywo sztuczne) plastic', null, 'tworzyć', { gl: ['create', 'stuff for'] }],
    ['potwór', 'po-|twór', 'monster', 'NOM:zero', null, { nobuild: true, gl: ['(faded)', 'creation'],
      ex: [['Synek boi się {potworów|potwora} pod łóżkiem.', 'Our little boy is afraid of monsters under the bed.']],
      n: 'First it was *potwora*, from an old verb for changing a thing’s shape.' }],
    ['potworny', 'po-|twor|-ny', 'monstrous, horrible', 'ADJ:ny', 'potwór', { gl: ['(faded)', 'creation', ''],
      ex: [['Mam {potworny} ból głowy.', 'I’ve got a splitting headache.']] }],
    ['nowotwór', 'now|-o-|twór', 'tumour, cancer', 'CMP:compound', 'twór', { gl: ['new', '', 'growth'], lit: 'a new formation',
      ex: [['Lekarze wykryli u niej {nowotwór}.', 'The doctors found that she had a tumour.']],
      n: 'Medical Greek has the same: *neo-plasm*, a new formation.' }],
    ['twarz', 'twarz', 'face', 'NOM:zero', 'tworzyć', { nobuild: true, lit: 'a creation', via: ['a shape, a figure'],
      ex: [['Umyj sobie {twarz}.', 'Wash your face. (to a child)']] }],
  ],
});

/* ══ Threaten ══ */

PL.nest({
  id: 'grozic', root: 'groz- · groź-', gloss: 'threaten', cue: 'grozić',
  roots: { 'groz': 'dread', 'groź': 'threaten', 'groż': 'threaten', 'gróż': 'threaten', 'graż': 'threaten' },
  intro: '*groza* is dread. People threaten you (*grozić* with the dative), and so do things: *Grozi nam powódź*, a flood is threatening us. In English much of this has no threat in it at all: *Grozi za to mandat* is only “There’s a fine for that”.',
  m: [
    ['groza', 'groz|-a', 'dread, horror', null, null],
    ['grozić', 'groz|-ić', 'to threaten (DAT, with: INS)', 'VRB:ić', 'groza', {
      ex: [['Szef {grozi} nam zwolnieniem.', 'The boss is threatening to sack us.']] }],
    ['groźba', 'groź|-ba', 'threat', null, 'grozić'],
    ['groźny', 'groź|-ny', 'dangerous, serious; threatening', 'ADJ:ny', 'groza', {
      ex: [['Nie martw się, to nic {groźnego}.', 'Don’t worry, it’s nothing serious. (to a friend)']] }],
    ['zagrozić', 'za-|groz|-ić', 'to threaten, endanger (DAT)', 'PFX:za', 'grozić', { p: '(faded)', s: 'endanger', ipf: 'zagrażać',
      ex: [['Ta choroba nie {zagraża|grozi} życiu.', 'This illness isn’t life-threatening.']] }],
    ['zagrożenie', 'za-|groż|-enie', 'threat, danger', 'NOM:vn', 'zagrozić', {
      ex: [['W lasach jest duże {zagrożenie} pożarowe.', 'There’s a high risk of fire in the forests.']] }],
    ['odgrażać się', 'od-|graż|-ać', 'to make threats, vow (to do harm)', 'PFX:od', 'grozić', { asp: 'impf', p: 'back', s: 'make threats',
      ex: [['{Odgrażał} się, że pójdzie do sądu.', 'He kept threatening to go to court.']] }],
    ['pogróżka', 'po-|gróż|-ka', 'threat', 'NOM:ek', 'pogrozić', { fm: 'to threaten, wag a finger (at)', gl: ['(faded)', 'threaten', ''],
      ex: [['Od miesiąca dostaje {pogróżki|groźby} przez telefon.', 'For a month now she’s been getting threatening phone calls.']] }],
  ],
});

/* Four partners that have moved on from their perfectives (see PL.sie in conjugate.js) */
PL.sie({
  without: {
    'podskakiwać': 'to jump up and down, hop; to shoot up (of prices)',
    'stwarzać': 'to create, give rise to',
    'poganiać': 'to hurry (somebody) along, urge on',
  },
  with: {
    'uwijać': 'to bustle about, be quick',
  },
});
