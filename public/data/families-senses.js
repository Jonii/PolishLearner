/* ═══════════════════════════════════════════════════════════════
   data/families-senses.js — Eight families for an ordinary day

   Sleeping, hearing, chatting, eating, laughing, waiting, ringing up
   and counting. With these verbs a prefix and *się* work together more
   than anywhere else (see twists.js): najeść się, wyspać się, zagadać
   się, dodzwonić się.

   The same format as families.js. A word that stands in another family
   already is here without a rule: it belongs in the table, but has its
   cards there.
   ═══════════════════════════════════════════════════════════════ */

// What these verbs mean without się where the family tells only the other half, and the other way round.
PL.sie({
  without: {
    'rozgadać': 'to blab, tell everybody',
    'zagadać': 'to start talking to, chat up (informal)',
    'wygadać': 'to blurt out, give away',
    'przejeść': 'to spend on food',
    'objeść': 'to eat (somebody) out of house and home',
    'zajadać': 'to eat with relish',
    'doczekać': 'to live to see',
  },
  with: {
    'przespać': 'to have a sleep; to sleep (with somebody: z; informal)',
    'śnić': 'to appear in a dream',
    'ośmieszyć': 'to make a fool of oneself',
    'wyśmiewać': 'to make fun (of: z)',
    'liczyć': 'to matter',
    'policzyć': 'to get even (with: z)',
    'przeliczyć': 'to get one’s sums wrong',
    'rozliczyć': 'to settle up',
    'doliczyć': 'to get the count right (of: GEN)',
  },
});

/* ══ Sleep ══ */

PL.nest({
  id: 'spac', root: 'sp- · syp- · sen', gloss: 'sleep', cue: 'spać',
  roots: { 'sp': 'sleep', 'sypi': 'sleep', 's': 'sleep', 'śpi': 'sleep', 'śp': 'sleep', 'sen': 'sleep', 'śn': 'dream', 'wór': 'sack' },
  intro: 'The noun *sen* is of the same root as *spać*: its *p* was lost before the *n*, as in *zasnąć*. It is both the sleep and the dream, like Finnish _uni_. Take care with *zasypać* and *usypać*: they belong to *sypać*, to pour.',
  m: [
    ['spać', 'sp|-ać', 'to sleep', null, null],
    ['sypiać', 'sypi|-ać', 'to sleep (as a habit)', null, null],
    ['sen', 'sen', 'sleep; dream', null, null],
    ['wyspać się', 'wy-|sp|-ać', 'to get enough sleep', 'TWIST:fill', 'spać', { p: 'to the end', ipf: 'wysypiać się',
      ex: [['W pociągu się nie {wyśpisz|prześpisz}.', 'You won’t get much sleep on the train. (to a friend)']] }],
    ['wyspany', 'wy-|sp|-any', 'well rested', 'PART:ny', 'wyspać się', { ex: [['Rano wstała {wyspana} i w dobrym humorze.', 'In the morning she got up well rested and in a good mood.']] }],
    ['niewyspany', 'nie-|wy-|sp|-any', 'short of sleep', 'ADJ:neg', 'wyspany', {
      ex: [['Jestem dziś strasznie {niewyspany}.', 'I (m.) really haven’t had enough sleep today.']] }],
    ['przespać', 'prze-|sp|-ać', 'to sleep through', 'PFX:prze', 'spać', { p: 'through', ipf: 'przesypiać',
      ex: [['{Przespałem|Spałem} całą podróż.', 'I (m.) slept through the whole journey.']] }],
    ['zaspać', 'za-|sp|-ać', 'to oversleep', 'PFX:za', 'spać', { p: 'lost in it',
      ex: [['{Zaspałam} i spóźniłam się na pociąg.', 'I (f.) overslept and missed my train.']] }],
    ['zaspany', 'za-|sp|-any', 'half asleep still', 'PART:ny', 'zaspać', {
      ex: [['Drzwi otworzył nam {zaspany} chłopak w piżamie.', 'A lad in pyjamas opened the door to us, half asleep still.']] }],
    ['odespać', 'ode-|sp|-ać', 'to catch up on (lost sleep)', 'PFX:od', 'spać', { p: 'back', s: 'catch up on sleep', lit: 'sleep back', ipf: 'odsypiać',
      ex: [['W weekend muszę {odespać|odsypiać} cały tydzień.', 'At the weekend I have to catch up on a whole week’s sleep.']] }],
    ['pospać', 'po-|sp|-ać', 'to sleep for a bit', 'PFX:po', 'spać', { p: 'a while',
      ex: [['Daj mi jeszcze {pospać|dospać}!', 'Let me sleep a bit longer! (to a friend)']] }],
    ['zasnąć', 'za-|s|-nąć', 'to fall asleep', 'PFX:za', 'spać', { p: 'starting', ipf: 'zasypiać',
      ex: [['Dziecko w końcu {zasnęło|usnęło}.', 'The child has fallen asleep at last.']] }],
    ['usnąć', 'u-|s|-nąć', 'to fall asleep', 'PFX:u', 'spać', { p: 'away', pair: 'usypiać',
      ex: [['{Usnąłem|Zasnąłem|Przysnąłem} przed telewizorem.', 'I (m.) fell asleep in front of the TV.']],
      n: 'As good as *zasnąć*, only not so common. Its partner *usypiać* does two jobs: to be falling asleep, and to put somebody to sleep (once: *uśpić*).' }],
    ['przysnąć', 'przy-|s|-nąć', 'to doze off, nod off', 'PFX:przy', 'spać', { p: 'a little', ipf: 'przysypiać',
      ex: [['Dziadek {przysnął|zasnął|usnął} w fotelu.', 'Grandpa has dozed off in the armchair.']] }],
    ['uśpić', 'u-|śp|-ić', 'to put to sleep', null, 'spać', { p: 'make' }],
    ['śpiący', 'śpi|-ący', 'sleepy; sleeping', null, 'spać', { pos: 'adj' }],
    ['senny', 'sen|-ny', 'sleepy', 'ADJ:ny', 'sen', {
      ex: [['Po obiedzie zawsze robię się {senny|śpiący}.', 'After lunch I (m.) always get sleepy.']] }],
    ['bezsenny', 'bez-|sen|-ny', 'sleepless', null, 'sen', { pos: 'adj' }],
    ['bezsenność', 'bez-|sen|-n|-ość', 'insomnia', 'SFX:osc', 'bezsenny', {
      ex: [['Od miesięcy cierpi na {bezsenność}.', 'He’s been suffering from insomnia for months.']] }],
    ['nasenny', 'na-|sen|-ny', 'for sleeping (as in “sleeping pill”)', 'ADJ:ny', 'sen', { p: 'for something',
      ex: [['Lekarz przepisał mi tabletki {nasenne|na sen}.', 'The doctor prescribed me sleeping pills.']] }],
    ['śnić', 'śn|-ić', 'to dream', 'VRB:ić', 'sen', { asp: 'impf',
      ex: [['Całą noc {śniłem} o morzu.', 'I (m.) dreamt of the sea all night.']] }],
    ['przyśnić się', 'przy-|śn|-ić', 'to appear in a dream', 'PFX:przy', 'śnić', { p: 'arriving',
      ex: [['{Przyśnił|Śnił} mi się mój stary pies.', 'I dreamt of my old dog.']],
      n: 'You may dream of something in Polish, *śnić o czymś*, but mostly it comes to you: *śnił mi się pies*, “a dog dreamt itself to me”.' }],
    ['śpiwór', 'śpi|wór', 'sleeping bag', 'CMP:verb', 'spać', {
      ex: [['W góry bierzemy namiot i {śpiwory}.', 'We’re taking a tent and sleeping bags to the mountains.']],
      n: 'The verb goes first here as well, but the sack is not what is slept: you sleep in it.' }],
    ['sypialnia', 'sypi|-alnia', 'bedroom', null, 'sypiać'],
    ['śpioch', 'śpi|-och', 'sleepyhead', null, 'spać'],
    ['śpiączka', 'śpi|-ącz|-ka', 'coma', null, null, { n: '*zapaść w śpiączkę* = to go into a coma.' }],
  ],
});

/* ══ Hearing and listening ══ */

PL.nest({
  id: 'sluch', root: 'słuch- · słysz-', gloss: 'listen, hear', cue: 'słuchać',
  roots: { 'słuch': 'listen', 'słysz': 'hear', 'słusz': 'listen', 'słych': 'hear' },
  intro: '*słuchać* is to listen, *słyszeć* to hear, and it is one root all the same. A third form, *słychać*, is an infinitive and nothing else: *słychać muzykę*, “to-be-heard music”, there is music to be heard. And whoever listens obeys, in Polish as in Finnish: *posłuszny* is _kuuliainen_.',
  m: [
    ['słuchać', 'słuch|-ać', 'to listen (to: GEN)', null, null],
    ['słyszeć', 'słysz|-eć', 'to hear', null, null],
    ['słuch', 'słuch', 'hearing; an ear (for music)', null, null],
    ['posłuchać', 'po-|słuch|-ać', 'to listen (for a while)', 'PFX:po', 'słuchać', { p: 'a while',
      ex: [['{Posłuchaj|Słuchaj}, co znalazłam w gazecie.', 'Listen to what I (f.) found in the paper. (to a friend)']] }],
    ['usłyszeć', 'u-|słysz|-eć', 'to hear (pf.)', 'ASP:pf', 'słyszeć', { p: 'done',
      ex: [['Nagle {usłyszałam|posłyszałam} kroki na schodach.', 'Suddenly I (f.) heard footsteps on the stairs.']] }],
    ['wysłuchać', 'wy-|słuch|-ać', 'to listen to the end, hear out', 'PFX:wy', 'słuchać', { p: 'to the end', s: 'hear out', ipf: 'wysłuchiwać',
      ex: [['{Wysłuchaj|Posłuchaj} mnie do końca!', 'Hear me out! (to a friend)']] }],
    ['podsłuchać', 'pod-|słuch|-ać', 'to overhear, eavesdrop on', 'PFX:pod', 'słuchać', { p: 'on the sly', s: 'eavesdrop', ipf: 'podsłuchiwać',
      ex: [['Ktoś {podsłuchał|podsłuchiwał} naszą rozmowę.', 'Somebody listened in on our conversation.']] }],
    ['podsłuch', 'pod-|słuch', 'a bug, a wiretap', 'NOM:zero', 'podsłuchać', {
      ex: [['W pokoju był założony {podsłuch}.', 'The room was bugged.']] }],
    ['przesłuchać', 'prze-|słuch|-ać', 'to question, interrogate; to listen to (a recording)', 'PFX:prze', 'słuchać', { p: 'through', s: 'interrogate', lit: 'listen through', ipf: 'przesłuchiwać',
      ex: [['Policja {przesłuchała|przesłuchiwała} wszystkich sąsiadów.', 'The police questioned all the neighbours.']] }],
    ['przesłuchanie', 'prze-|słuch|-anie', 'interrogation; audition', 'NOM:vn', 'przesłuchać'],
    ['odsłuchać', 'od-|słuch|-ać', 'to listen to (a message, a recording)', 'PFX:od', 'słuchać', { p: 'off', s: 'play back', ipf: 'odsłuchiwać',
      ex: [['{Odsłuchałam|Przesłuchałam} twoją wiadomość dopiero rano.', 'I (f.) didn’t listen to your message until the morning. (to a friend)']] }],
    ['nasłuchać się', 'na-|słuch|-ać', 'to hear plenty (of: GEN)', 'TWIST:fill', 'słuchać', { p: 'one’s fill',
      ex: [['{Nasłuchałam} się już tych wymówek.', 'I’ve (f.) heard enough of these excuses.']] }],
    ['zasłuchać się', 'za-|słuch|-ać', 'to be lost in what one hears', 'TWIST:start', 'słuchać', { p: 'lost in it',
      ex: [['Tak się {zasłuchała|wsłuchała}, że zapomniała o herbacie.', 'She was so taken up with listening that she forgot her tea.']] }],
    ['wsłuchać się', 'w-|słuch|-ać', 'to listen hard (to: w)', 'TWIST:close', 'słuchać', { p: 'in', ipf: 'wsłuchiwać się',
      ex: [['{Wsłuchał|Wsłuchiwał|Zasłuchał} się w ciszę.', 'He listened to the silence.']] }],
    ['przysłuchiwać się', 'przy-|słuch|-iwać', 'to listen attentively (to: DAT)', 'TWIST:close', 'słuchać', { p: 'close', pf: 'przysłuchać się',
      ex: [['Możesz się {przysłuchiwać|przysłuchać}, jeśli chcesz.', 'You can listen in if you like. (to a friend)']] }],
    ['przesłyszeć się', 'prze-|słysz|-eć', 'to mishear', 'TWIST:mark', 'słyszeć', { p: 'wrongly',
      ex: [['Chyba się {przesłyszałem}. Ile to kosztuje?', 'I (m.) must have misheard. How much is it?']] }],
    ['dosłyszeć', 'do-|słysz|-eć', 'to catch (what is said)', 'PFX:do', 'słyszeć', { p: 'as far as',
      ex: [['Przepraszam, nie {dosłyszałam|usłyszałam|słyszałam} nazwiska.', 'Sorry, I (f.) didn’t catch the name.']],
      n: 'Mostly with *nie*. In one word, *niedosłyszeć* (*Dziadek niedosłyszy*), it is imperfective and means to be hard of hearing.' }],
    ['słuchacz', 'słuch|-acz', 'listener', null, 'słuchać'],
    ['słuchawka', 'słuch|-awka', 'receiver (of a phone); earphone, headphone', 'SFX:tool', 'słuchać', {
      ex: [['Zdejmij {słuchawki}, mówię do ciebie!', 'Take your headphones off, I’m talking to you! (to a friend)']] }],
    ['posłuszny', 'po-|słusz|-ny', 'obedient', 'ADJ:ny', 'posłuchać', { p: '(faded)',
      ex: [['Nasz pies nie jest zbyt {posłuszny}.', 'Our dog isn’t very obedient.']],
      n: '*posłuchać się* = to do as you are told.' }],
    ['nieposłuszny', 'nie-|po-|słusz|-ny', 'disobedient, naughty', 'ADJ:neg', 'posłuszny'],
    ['posłuszeństwo', 'po-|słusz|-eństwo', 'obedience', 'SFX:stwo', 'posłuszny', {
      n: '*Nogi odmówiły mi posłuszeństwa* = my legs wouldn’t carry me any further (“refused me obedience”).' }],
    ['niesłychany', 'nie-|słych|-any', 'unheard-of, incredible', 'ADJ:neg', 'słychać', {
      ex: [['To {niesłychane}! Znowu zamknęli przed czasem.', 'It’s unheard-of! They’ve closed early again.']] }],
    ['niesłychanie', 'nie-|słych|-an|-ie', 'incredibly', 'ADV:o', 'niesłychany', { pos: 'adv', gl: ['not', 'hear', '-ed', '-ly'],
      ex: [['To {niesłychanie} ciekawa książka.', 'It’s an incredibly interesting book.']] }],
  ],
});

/* ══ Chatting, and an old word for guessing ══ */

PL.nest({
  id: 'gadac', root: 'gad-', gloss: 'chat, talk', cue: 'gadać',
  roots: { 'gad': 'chat' },
  intro: 'The everyday verb for talking, a little rough and quite friendly. Among friends it takes nearly every prefix, and most of them want *się*. In its old meaning, to guess, the root lives on in *zgadnąć* and *zagadka*. Finnish makes its riddle out of guessing too: _arvata_, _arvoitus_.',
  m: [
    ['gadać', 'gad|-ać', 'to chat, talk (informal)', null, null],
    ['pogadać', 'po-|gad|-ać', 'to have a chat, a talk', 'PFX:po', 'gadać', { p: 'a while',
      ex: [['Musimy {pogadać}. To ważne.', 'We need to talk. It’s important.']] }],
    ['nagadać się', 'na-|gad|-ać', 'to talk to one’s heart’s content', 'TWIST:fill', 'gadać', { p: 'one’s fill',
      ex: [['Dawno się nie widziałyśmy i nie mogłyśmy się {nagadać}.', 'We hadn’t seen each other for ages and couldn’t stop talking. (women)']] }],
    ['rozgadać się', 'roz-|gad|-ać', 'to get talking and go on and on', 'TWIST:start', 'gadać', { p: 'getting going', ipf: 'rozgadywać się',
      ex: [['Babcia {rozgadała} się o dawnych czasach.', 'Grandma got talking about the old days.']] }],
    ['zagadać się', 'za-|gad|-ać', 'to talk and forget the time', 'TWIST:start', 'gadać', { p: 'lost in it',
      ex: [['{Zagadałyśmy|Rozgadałyśmy} się i uciekł nam autobus.', 'We got so deep in conversation that we missed the bus. (women)']] }],
    ['wygadać się', 'wy-|gad|-ać', 'to let a secret slip; to get it all off one’s chest', 'PFX:wy', 'gadać', { p: 'out', s: 'let slip',
      ex: [['Tylko się nie {wygadaj}!', 'Just don’t let it slip! (to a friend)']],
      n: 'Another verb, *wygadywać*, is to say all sorts of things, mostly nonsense: *Co ty wygadujesz?*' }],
    ['dogadać się', 'do-|gad|-ać', 'to come to an understanding; to make oneself understood', 'TWIST:mark', 'gadać', { p: 'as far as', ipf: 'dogadywać się',
      ex: [['Z siostrą zawsze się {dogadam|dogadamy|dogaduję|dogadujemy}.', 'My sister and I can always come to an understanding.']] }],
    ['zgadać się', 'z-|gad|-ać', 'to get talking and find out (something in common); to arrange (between themselves)', 'TWIST:crowd', 'gadać', { p: 'together',
      ex: [['{Zgadali} się w poczekalni, że mają wspólnych znajomych.', 'In the waiting room they got talking and found they had friends in common.']] }],
    ['przegadać', 'prze-|gad|-ać', 'to talk (the time) away; to talk over (informal)', 'PFX:prze', 'gadać', { p: 'through',
      ex: [['{Przegadaliśmy|Gadaliśmy} całą noc.', 'We talked the whole night through.']] }],
    ['obgadać', 'ob-|gad|-ać', 'to talk over; to talk about (somebody) behind their back', 'PFX:o', 'gadać', { p: 'all around', s: 'talk over', ipf: 'obgadywać',
      ex: [['Muszę to najpierw {obgadać|przegadać} z żoną.', 'I need to talk it over with my wife first.']] }],
    ['zagadnąć', 'za-|gad|-nąć', 'to speak to (somebody, out of the blue)', 'PFX:za', 'gadać', { p: 'on someone', s: 'speak to', ipf: 'zagadywać',
      ex: [['W pociągu {zagadnęła|zagadała} mnie starsza pani.', 'An elderly lady spoke to me on the train.']] }],
    ['zagadnienie', 'za-|gad|-nienie', 'an issue, a question (to be dealt with)', 'NOM:vn', 'zagadnąć', {
      ex: [['Na egzaminie wylosowałam najtrudniejsze {zagadnienie}.', 'In the exam I (f.) drew the hardest question.']] }],
    ['zgadnąć', 'z-|gad|-nąć', 'to guess (rightly)', 'PFX:z', 'gadać', { p: '(faded)', ipf: 'zgadywać', gl: ['(faded)', 'guess', ''],
      ex: [['{Zgadnij|Odgadnij|Zgaduj}, kogo spotkałem!', 'Guess who I (m.) met! (to a friend)']] }],
    ['odgadnąć', 'od-|gad|-nąć', 'to guess (rightly)', 'PFX:od', 'gadać', { p: 'un-', lit: 'un-puzzle', ipf: 'odgadywać', gl: ['un-', 'guess', ''],
      ex: [['Nikt nie {odgadł|zgadł} hasła.', 'Nobody guessed the password.']] }],
    ['zagadka', 'za-|gad|-ka', 'riddle, puzzle; mystery', 'NOM:ek', 'zagadnąć', { gl: ['on someone', 'guess', '(noun)'],
      ex: [['Mam dla ciebie {zagadkę}.', 'I’ve got a riddle for you. (to a friend)']] }],
    ['zagadkowy', 'za-|gad|-k|-owy', 'mysterious, puzzling', 'ADJ:owy', 'zagadka', { gl: ['on someone', 'guess', '', '(adjective)'],
      ex: [['Zniknął w {zagadkowych} okolicznościach.', 'He disappeared in mysterious circumstances.']] }],
    ['gadanie', 'gad|-anie', 'talking, chatter', 'NOM:vn', 'gadać', {
      ex: [['Dość {gadania|gadaniny|gadki}, do roboty!', 'Enough talking, let’s get to work!']] }],
    ['gadka', 'gad|-ka', 'talk, patter (informal)', 'NOM:ek', 'gadać'],
    ['wygadany', 'wy-|gad|-any', 'never lost for words (informal)', 'PART:ny', 'wygadać się', {
      ex: [['Ich córka ma cztery lata i jest bardzo {wygadana}.', 'Their daughter is four and never lost for words.']] }],
    ['gaduła', 'gad|-uła', 'chatterbox', null, 'gadać'],
    ['gadatliwy', 'gad|-atliwy', 'talkative', null, 'gadać', { pos: 'adj', gl: ['chat', 'given to …'] }],
  ],
});

/* ══ Eating ══ */

PL.nest({
  id: 'jesc', root: 'jeś- · jad- · jedz-', gloss: 'eat', cue: 'jeść',
  roots: { 'jeś': 'eat', 'jad': 'eat', 'jedz': 'eat', 'jadł': 'food', 'spis': 'list' },
  intro: 'There is a *d* in the root of *jeść*, and it comes out in *jadł, jedzą, jedzenie*. The same root hides in *obiad* and in *śniadanie*, and in the bear: *niedźwiedź* was once the “honey-eater”.',
  m: [
    ['jeść', 'jeś|-ć', 'to eat', null, null],
    ['jadać', 'jad|-ać', 'to eat (as a habit)', null, null],
    ['zjeść', 'z-|jeś|-ć', 'to eat (up)', 'ASP:pf', 'jeść', { p: 'done', ipf: 'zjadać',
      ex: [['Kto {zjadł} moją kanapkę?', 'Who’s eaten my sandwich?']] }],
    ['najeść się', 'na-|jeś|-ć', 'to eat one’s fill', 'TWIST:fill', 'jeść', { p: 'one’s fill', ipf: 'najadać się',
      ex: [['Jedną kanapką się nie {najem}.', 'One sandwich won’t fill me up.']] }],
    ['najedzony', 'na-|jedz|-ony', 'full (having eaten enough)', 'PART:ny', 'najeść się', {
      ex: [['Nie, dziękuję, jestem już {najedzona}.', 'No, thank you, I’m (f.) full.']] }],
    ['przejeść się', 'prze-|jeś|-ć', 'to eat too much', 'TWIST:mark', 'jeść', { p: 'too much', ipf: 'przejadać się',
      ex: [['Znowu się {przejadłem|objadłem} i boli mnie brzuch.', 'I’ve (m.) eaten too much again and my stomach hurts.']],
      n: 'The food can do it as well: *Ta zupa mi się przejadła*, I’m sick of this soup.' }],
    ['objeść się', 'ob-|jeś|-ć', 'to eat too much', 'PFX:o', 'jeść', { p: 'too much', ipf: 'objadać się',
      ex: [['{Objedliśmy|Przejedliśmy} się czereśniami.', 'We ate far too many cherries.']],
      n: 'What there was too much of stands in the instrumental: *czereśniami*.' }],
    ['dojeść', 'do-|jeś|-ć', 'to finish (one’s food)', 'PFX:do', 'jeść', { p: 'to the end', ipf: 'dojadać',
      ex: [['{Dojedz|Zjedz} zupę, zanim wystygnie.', 'Finish your soup before it gets cold. (to a friend)']] }],
    ['wyjeść', 'wy-|jeś|-ć', 'to eat (every bit of)', 'PFX:wy', 'jeść', { p: 'out', ipf: 'wyjadać',
      ex: [['Myszy {wyjadły|zjadły} cały ser.', 'The mice have eaten all the cheese.']] }],
    ['podjadać', 'pod-|jad|-ać', 'to nibble, to snack', 'PFX:pod', 'jeść', { p: 'on the sly', pf: 'podjeść',
      ex: [['Kto {podjada|wyjada|zjada|podjadał|wyjadał|zjadał} w nocy ser?', 'Who’s been nibbling the cheese at night?']] }],
    ['zajadać się', 'za-|jad|-ać', 'to tuck in (to: INS)', 'TWIST:start', 'jeść', { p: 'lost in it', asp: 'impf', gl: ['lost in it', 'eat', '(verb)'],
      ex: [['Dzieci {zajadały|objadały} się naleśnikami.', 'The children were tucking into pancakes.']] }],
    ['jedzenie', 'jedz|-enie', 'food; eating', 'NOM:vn', 'jeść', {
      ex: [['Nie mamy w domu nic do {jedzenia|zjedzenia}.', 'We’ve got nothing to eat at home.']] }],
    ['niejadek', 'nie-|jad|-ek', 'a child who won’t eat', 'SFX:trait', 'jeść', {
      ex: [['Mój syn to straszny {niejadek}.', 'My son is a dreadfully fussy eater.']] }],
    ['jadłospis', 'jadł|-o-|spis', 'menu', 'CMP:compound', 'jeść', {
      ex: [['W {jadłospisie} nie ma nic bez mięsa.', 'There’s nothing without meat on the menu.']],
      n: 'From *jadło*, an old word for food, and *spis*, a list. In a restaurant one mostly asks for *menu* or *karta*.' }],
    ['jadalnia', 'jad|-alnia', 'dining room', null, 'jadać', { gl: ['eat', 'place for'] }],
    ['jadalny', 'jad|-alny', 'edible', null, 'jadać', { pos: 'adj' }],
    ['obiad', 'ob-|iad', 'lunch, dinner (the main meal)', null, null, { gl: ['(faded)', 'eat'] }],
    ['śniadanie', 'śn-|iad|-anie', 'breakfast', null, null, { gl: ['(faded)', 'eat', '…-ing'],
      n: 'From *śniadać*, an old verb that is the same word as *zjadać*, only in an older dress.' }],
    ['niedźwiedź', 'niedźw|iedź', 'bear', null, null, { gl: ['honey', 'eater'],
      n: 'It began with an *m*, as *miód* (honey) still does. People probably called him the honey-eater so as not to say his real name. In Finnish he is _mesikämmen_, “honey-palm”.' }],
  ],
});

/* ══ Laughing ══ */

PL.nest({
  id: 'smiech', root: 'śmia- · śmiech- · śmiesz-', gloss: 'laugh', cue: 'śmiać',
  roots: { 'śmia': 'laugh', 'śmie': 'laugh', 'śmiew': 'laugh', 'śmiech': 'laugh', 'śmiesz': 'laugh' },
  intro: 'Nearly everybody laughs with *się* here. The prefix says whether it has just begun, how much of it there was, and whether it is at somebody’s expense. *śmiały* (bold) and *nieśmiały* (shy) only look like relatives: they belong to *śmieć*, to dare.',
  m: [
    ['śmiać się', 'śmia|-ć', 'to laugh (at: z)', null, null],
    ['śmiech', 'śmiech', 'laughter, a laugh', null, null],
    ['roześmiać się', 'roze-|śmia|-ć', 'to burst out laughing', 'TWIST:start', 'śmiać', { p: 'getting going',
      ex: [['Zobaczył swoje zdjęcie z przedszkola i {roześmiał|zaśmiał} się.', 'He saw his picture from nursery school and burst out laughing.']] }],
    ['zaśmiać się', 'za-|śmia|-ć', 'to give a laugh', 'PFX:za', 'śmiać', { p: 'starting',
      ex: [['{Zaśmiał|Roześmiał} się nerwowo.', 'He gave a nervous laugh.']] }],
    ['uśmiać się', 'u-|śmia|-ć', 'to have a good laugh', 'TWIST:fill', 'śmiać', { p: 'thoroughly',
      ex: [['Ale się {uśmiałam|naśmiałam|pośmiałam|śmiałam}!', 'I (f.) had such a good laugh!']] }],
    ['pośmiać się', 'po-|śmia|-ć', 'to have a laugh, to laugh for a while', 'PFX:po', 'śmiać', { p: 'a while',
      ex: [['Lubię się z nią {pośmiać|śmiać}.', 'I like having a laugh with her.']] }],
    ['wyśmiać', 'wy-|śmia|-ć', 'to laugh at, ridicule', 'PFX:wy', 'śmiać', { p: 'out', ipf: 'wyśmiewać',
      ex: [['Wszyscy {wyśmiali|wyśmiewali|obśmiali} jego pomysł.', 'Everybody laughed at his idea.']] }],
    ['naśmiewać się', 'na-|śmie|-wać', 'to make fun (of: z)', 'PFX:na', 'śmiać', { p: '(faded)', asp: 'impf',
      ex: [['Nie {naśmiewaj|śmiej|wyśmiewaj|podśmiewaj} się z niego!', 'Don’t make fun of him! (to a friend)']] }],
    ['śmieszny', 'śmiesz|-ny', 'funny', 'ADJ:ny', 'śmiech', {
      ex: [['To wcale nie jest {śmieszne}!', 'That’s not funny at all!']] }],
    ['śmieszyć', 'śmiesz|-yć', 'to amuse, make (someone) laugh', 'VRB:ić', 'śmiech', { asp: 'impf',
      ex: [['{Śmieszą|Rozśmieszają} mnie takie filmy.', 'Films like that make me laugh.']] }],
    ['rozśmieszyć', 'roz-|śmiesz|-yć', 'to make (someone) laugh', 'PFX:roz', 'śmieszyć', { p: 'getting going', ipf: 'rozśmieszać',
      ex: [['Zawsze umie mnie {rozśmieszyć|rozśmieszać}.', 'He always knows how to make me laugh.']] }],
    ['ośmieszyć', 'o-|śmiesz|-yć', 'to make a fool of, ridicule', 'PFX:o', 'śmieszyć', { p: 'make', ipf: 'ośmieszać',
      ex: [['Znowu się {ośmieszyłem}.', 'I (m.) made a fool of myself again.']] }],
    ['pośmiewisko', 'po-|śmiew|-isko', 'laughing stock', null, null, { p: '(faded)', n: 'From *pośmiewać się*, an old verb for mocking, with the *w* of *wyśmiewać* and *naśmiewać się*.' }],
    ['uśmiechnąć się', 'u-|śmiech|-nąć', 'to smile (once)', 'VRB:once', 'śmiech', { p: '(faded)', ipf: 'uśmiechać się',
      ex: [['{Uśmiechnij|Uśmiechaj} się, robię zdjęcie!', 'Smile, I’m taking a photo! (to a friend)']] }],
    ['uśmiech', 'u-|śmiech', 'a smile', 'NOM:zero', 'uśmiechnąć się', {
      ex: [['Przywitała nas z {uśmiechem}.', 'She greeted us with a smile.']] }],
    ['uśmiechnięty', 'u-|śmiech|-nięty', 'smiling', 'PART:ny', 'uśmiechnąć się', {
      ex: [['Na tym zdjęciu wszyscy są {uśmiechnięci}.', 'In this photo everybody is smiling.']] }],
  ],
});

/* ══ Waiting ══ */

PL.nest({
  id: 'czekac', root: 'czek-', gloss: 'wait', cue: 'czekać',
  roots: { 'czek': 'wait' },
  intro: 'The verb only waits. How long, and how it ended, is up to the prefix: *poczekać* a while, *odczekać* the full time, *przeczekać* until it is over, *doczekać się* until you get it.',
  m: [
    ['czekać', 'czek|-ać', 'to wait (for: na)', null, null],
    ['poczekać', 'po-|czek|-ać', 'to wait (a while)', 'PFX:po', 'czekać', { p: 'a while',
      ex: [['{Poczekaj|Zaczekaj|Czekaj} na mnie, już idę!', 'Wait for me, I’m coming! (to a friend)']] }],
    ['zaczekać', 'za-|czek|-ać', 'to wait (a while)', 'PFX:za', 'czekać', { p: 'done',
      ex: [['{Zaczekam|Poczekam|Będę czekać|Będę czekał|Będę czekała} przed kinem.', 'I’ll wait outside the cinema.']] }],
    ['naczekać się', 'na-|czek|-ać', 'to wait a long time', 'TWIST:fill', 'czekać', { p: 'one’s fill',
      ex: [['Do lekarza trzeba się {naczekać|wyczekać}.', 'You have to wait for ages to see the doctor.']] }],
    ['doczekać się', 'do-|czek|-ać', 'to get at last (what one has waited for: GEN)', 'TWIST:mark', 'czekać', { p: 'as far as', s: 'get at last',
      ex: [['{Doczekali} się wnuków.', 'They’ve got the grandchildren they waited for.']],
      n: '*Nie mogę się doczekać!* = I can’t wait!' }],
    ['przeczekać', 'prze-|czek|-ać', 'to wait until (something) is over', 'PFX:prze', 'czekać', { p: 'through', s: 'sit out', ipf: 'przeczekiwać',
      ex: [['{Przeczekajmy} tę ulewę w kawiarni.', 'Let’s sit out this downpour in a café.']] }],
    ['odczekać', 'od-|czek|-ać', 'to wait (for as long as one has to)', 'PFX:od', 'czekać', { p: 'the full time', s: 'wait the full time', ipf: 'odczekiwać',
      ex: [['{Odczekaj|Poczekaj|Zaczekaj} pięć minut i spróbuj jeszcze raz.', 'Wait five minutes and try again. (to a friend)']] }],
    ['wyczekiwać', 'wy-|czek|-iwać', 'to wait eagerly (for: GEN)', 'PFX:wy', 'czekać', { p: 'on and on', s: 'wait eagerly', asp: 'impf',
      ex: [['Dzieci {wyczekiwały|oczekiwały|czekały} pierwszej gwiazdki.', 'The children were watching out for the first star.']],
      n: 'On Christmas Eve supper begins when the first star is out.' }],
    ['oczekiwać', 'o-|czek|-iwać', 'to expect, await (GEN)', 'PFX:o', 'czekać', { p: '(faded)', asp: 'impf',
      ex: [['Nikt nie {oczekiwał} takiego wyniku.', 'Nobody expected a result like that.']] }],
    ['oczekiwanie', 'o-|czek|-iwanie', 'expectation; waiting', 'NOM:vn', 'oczekiwać', {
      ex: [['Film nie spełnił moich {oczekiwań}.', 'The film didn’t live up to my expectations.']] }],
    ['nieoczekiwany', 'nie-|o-|czek|-iwany', 'unexpected', 'ADJ:neg', 'oczekiwać', {
      ex: [['Mieliśmy {nieoczekiwanego} gościa.', 'We had an unexpected visitor.']] }],
    ['nieoczekiwanie', 'nie-|o-|czek|-iwan|-ie', 'unexpectedly', 'ADV:o', 'nieoczekiwany', { pos: 'adv', gl: ['not', '(faded)', 'wait', '-ed', '-ly'],
      ex: [['Mecz zakończył się {nieoczekiwanie}.', 'The match ended unexpectedly.']] }],
    ['poczekalnia', 'po-|czek|-alnia', 'waiting room', null, 'poczekać'],
  ],
});

/* ══ Bells and telephones ══ */

PL.nest({
  id: 'dzwon', root: 'dzwon- · dzwan-', gloss: 'ring', cue: 'dzwonić',
  roots: { 'dzwon': 'ring', 'dzwan': 'ring' },
  intro: 'It all begins with *dzwon*, the bell. *dzwonić* is what it does, and what the telephone does, and what you do when you ring somebody up. What becomes of the call is up to the prefix.',
  m: [
    ['dzwon', 'dzwon', 'bell (a big one)', null, null],
    ['dzwonek', 'dzwon|-ek', 'bell, doorbell; ring', 'DIM:m', 'dzwon', {
      ex: [['Słyszysz {dzwonek}? Ktoś przyszedł.', 'Can you hear the bell? Somebody’s here. (to a friend)']] }],
    ['dzwonić', 'dzwon|-ić', 'to ring; to phone', 'VRB:ić', 'dzwon', {
      ex: [['Telefon {dzwoni}, odbierzesz?', 'The phone’s ringing, will you get it? (to a friend)']] }],
    ['zadzwonić', 'za-|dzwon|-ić', 'to ring, phone (pf.)', 'ASP:pf', 'dzwonić', { p: 'done',
      ex: [['{Zadzwoń|Przedzwoń|Dzwoń}, jak dojedziesz.', 'Ring me when you get there. (to a friend)']] }],
    ['oddzwonić', 'od-|dzwon|-ić', 'to call back', 'PFX:od', 'dzwonić', { p: 'back', ipf: 'oddzwaniać',
      ex: [['Jestem zajęty, {oddzwonię|zadzwonię|przedzwonię} później.', 'I’m (m.) busy, I’ll call back later.']] }],
    ['przedzwonić', 'prze-|dzwon|-ić', 'to give (someone: do) a ring (informal)', 'PFX:prze', 'dzwonić', { p: '(faded)', s: 'give a ring',
      ex: [['{Przedzwoń|Zadzwoń|Dzwoń} do mnie po ósmej.', 'Give me a ring after eight. (to a friend)']] }],
    ['dodzwonić się', 'do-|dzwon|-ić', 'to get through (on the phone)', 'TWIST:mark', 'dzwonić', { p: 'as far as', ipf: 'dodzwaniać się',
      ex: [['Próbowałam trzy razy, ale się nie {dodzwoniłam}.', 'I (f.) tried three times, but I couldn’t get through.']] }],
    ['rozdzwonić się', 'roz-|dzwon|-ić', 'to start ringing (and not stop)', 'TWIST:start', 'dzwonić', { p: 'getting going',
      ex: [['O północy {rozdzwoniły} się wszystkie dzwony w mieście.', 'At midnight all the bells in the town began to ring.']] }],
    ['zdzwonić się', 'z-|dzwon|-ić', 'to talk on the phone (informal)', 'TWIST:crowd', 'dzwonić', { p: 'together', ipf: 'zdzwaniać się',
      ex: [['{Zdzwońmy} się po weekendzie.', 'Let’s talk on the phone after the weekend.']] }],
    ['wydzwaniać', 'wy-|dzwan|-iać', 'to ring again and again (someone: do)', 'PFX:wy', 'dzwonić', { p: 'on and on', asp: 'impf',
      ex: [['Były mąż ciągle do niej {wydzwania|dzwoni}.', 'Her ex-husband keeps ringing her.']],
      n: 'This *wy-* goes on and on, and somebody is tired of it: *wydzwaniać* on the phone, *wygadywać bzdury* (to talk rubbish), *wypisywać głupoty* (to write nonsense).' }],
    ['dzwonnik', 'dzwon|-nik', 'bell-ringer', 'SFX:nik', 'dzwon', {
      ex: [['{Dzwonnik} mieszkał w wieży kościoła.', 'The bell-ringer lived in the church tower.']],
      n: '*Dzwonnik z Notre Dame* is the Hunchback of Notre-Dame.' }],
    ['dzwonnica', 'dzwon|-nica', 'bell tower', null, 'dzwon'],
  ],
});

/* ══ Counting ══ */

PL.nest({
  id: 'liczyc', root: 'licz-', gloss: 'count', cue: 'liczyć',
  roots: { 'licz': 'count' },
  intro: 'Counting, and with it the money side of life: bills, deposits, tax returns. *policzek* (cheek) and *oblicze* (face, literary) are not made from *liczyć*. What they hold is *lico*, an old word for the face.',
  m: [
    ['liczyć', 'licz|-yć', 'to count; to rely (on: na)', null, null],
    ['liczba', 'licz|-ba', 'number', null, 'liczyć'],
    ['policzyć', 'po-|licz|-yć', 'to count (pf.)', 'ASP:pf', 'liczyć', { p: 'done',
      ex: [['{Policz|Dolicz|Odlicz|Licz} do dziesięciu, zanim coś powiesz.', 'Count to ten before you say anything. (to a friend)']] }],
    ['obliczyć', 'ob-|licz|-yć', 'to calculate, work out', 'PFX:o', 'liczyć', { p: 'all around', s: 'calculate', ipf: 'obliczać',
      ex: [['{Oblicz|Policz|Wylicz|Podlicz|Przelicz|Zlicz}, ile to będzie razem.', 'Work out how much that comes to. (to a friend)']] }],
    ['przeliczyć', 'prze-|licz|-yć', 'to count (over) again; to convert (money)', 'PFX:prze', 'liczyć', { p: 'over again', s: 'count again', ipf: 'przeliczać',
      ex: [['{Przelicz|Policz} pieniądze, zanim odejdziesz od kasy.', 'Count your money before you leave the till. (to a friend)']] }],
    ['wyliczyć', 'wy-|licz|-yć', 'to list; to work out (exactly)', 'PFX:wy', 'liczyć', { p: 'out', s: 'list', ipf: 'wyliczać',
      ex: [['{Wyliczyła|Wyliczała} mi wszystkie moje błędy.', 'She listed all my mistakes for me.']] }],
    ['zaliczyć', 'za-|licz|-yć', 'to pass (a course, a test); to count (among: do)', 'PFX:za', 'liczyć', { p: 'done', s: 'pass (a course)', lit: 'count as done', ipf: 'zaliczać',
      ex: [['Pisałam ten test dwa razy, ale w końcu go {zaliczyłam}.', 'I (f.) had to take that test twice, but I passed it in the end.']] }],
    ['rozliczyć', 'roz-|licz|-yć', 'to settle (accounts, taxes)', 'PFX:roz', 'liczyć', { p: 'apart', s: 'settle', ipf: 'rozliczać',
      ex: [['Muszę jeszcze {rozliczyć} podatek.', 'I still have to do my tax return.']] }],
    ['doliczyć', 'do-|licz|-yć', 'to add (to a bill)', 'PFX:do', 'liczyć', { p: 'extra', ipf: 'doliczać',
      ex: [['Do rachunku {doliczyli|doliczono|wliczyli|wliczono} obsługę.', 'They added service to the bill.']],
      n: 'With *się* it is to get the count right, and mostly with *nie*: *nie mogę się doliczyć pieniędzy*, however I count, some money is missing.' }],
    ['odliczyć', 'od-|licz|-yć', 'to deduct; to count out', 'PFX:od', 'liczyć', { p: 'away', s: 'deduct', ipf: 'odliczać',
      ex: [['Koszty dojazdu można {odliczyć|odliczać} od podatku.', 'You can deduct travel costs from your tax.']],
      n: 'The imperfective is also for counting down: *Odliczam dni do wakacji*, I’m counting the days to the holidays.' }],
    ['naliczyć', 'na-|licz|-yć', 'to count (up to so many); to charge (interest)', 'PFX:na', 'liczyć', { p: '(faded)', s: 'count up', ipf: 'naliczać',
      ex: [['{Naliczyłam|Policzyłam|Zliczyłam} w ogrodzie osiem kotów.', 'I (f.) counted eight cats in the garden.']] }],
    ['podliczyć', 'pod-|licz|-yć', 'to add up, total', 'PFX:pod', 'liczyć', { p: 'up', ipf: 'podliczać',
      ex: [['{Podliczmy|Policzmy|Obliczmy|Wyliczmy|Zliczmy|Przeliczmy}, ile wydaliśmy.', 'Let’s add up how much we’ve spent.']] }],
    ['wliczyć', 'w-|licz|-yć', 'to include (in a sum)', 'PFX:w', 'liczyć', { p: 'in', ipf: 'wliczać',
      ex: [['Czy {wliczyłeś} w to podatek?', 'Have you included the tax in that? (to a man you know well)']],
      n: 'In hotels and on menus: *śniadanie wliczone w cenę*, breakfast included.' }],
    ['liczny', 'licz|-ny', 'numerous', 'ADJ:ny', 'liczyć'],
    ['nieliczny', 'nie-|licz|-ny', 'few, not many', 'ADJ:neg', 'liczny', {
      ex: [['Na zebranie przyszli tylko {nieliczni} rodzice.', 'Only a few parents came to the meeting.']] }],
    ['niezliczony', 'nie-|z-|licz|-ony', 'countless', 'ADJ:neg', 'zliczyć', { fm: 'to count up', gl: ['not', 'together', 'count', '…-ed'],
      ex: [['Na niebie świeciły {niezliczone|nieprzeliczone} gwiazdy.', 'Countless stars were shining in the sky.']] }],
    ['licznik', 'licz|-nik', 'meter, counter; numerator', 'SFX:nik', 'liczyć', {
      ex: [['Ktoś przyszedł spisać {licznik} prądu.', 'Somebody’s come to read the electricity meter.']] }],
    ['liczebnik', 'licz|-eb|-nik', 'numeral', 'SFX:nik', 'liczba', { gl: ['count', '(noun)', 'the … one'] }],
    ['obliczenie', 'ob-|licz|-enie', 'calculation', 'NOM:vn', 'obliczyć'],
    ['rozliczenie', 'roz-|licz|-enie', 'settlement (of accounts)', 'NOM:vn', 'rozliczyć'],
    ['zaliczenie', 'za-|licz|-enie', 'a pass, a credit (for a course)', 'NOM:vn', 'zaliczyć'],
    ['zaliczka', 'za-|licz|-ka', 'advance payment, deposit', 'NOM:ek', 'zaliczyć', { gl: ['in advance', 'count', '(noun)'],
      ex: [['Wpłaciliśmy już {zaliczkę} na wycieczkę.', 'We’ve already paid a deposit for the trip.']] }],
  ],
});
