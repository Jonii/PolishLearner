/* ═══════════════════════════════════════════════════════════════
   data/families-hidden.js — Families whose root nobody sees any more

   Wyrazić, przekonać, zamknąć, wybaczyć, zastanowić się: everyday
   verbs that give nothing away, because what they were built on has
   almost gone out of use. Here is what it meant: razić was to strike,
   konać to bring to an end, mknąć to move, strzec to keep watch.

   Every origin has been looked up (English Wiktionary with its Old
   Polish and Proto-Slavic entries, the dictionary of 16th-century
   Polish, Brückner). `lit` is no more than the sum of the parts; a
   step stands in `via` only where a source has it. Where the sources
   do not say how a meaning came about, neither does the note.

   The same format as families.js.
   ═══════════════════════════════════════════════════════════════ */

PL.verb('kłonić', { m: 'to bend, bow (only in prefixed verbs: ukłonić się…)', asp: 'impf', hidden: 'bound', cls: 'v-isz',
  pres: 'kłonię kłonisz kłoni kłonimy kłonicie kłonią', past: 'kłonił kłoniła kłoniło kłonili kłoniły', imp: 'kłoń kłońmy kłońcie', vn: 'kłonienie', pp: 'kłoniony' });
PL.verb('słonić', { m: 'to screen, cover (only in prefixed verbs: zasłonić…)', asp: 'impf', hidden: 'bound', cls: 'v-isz',
  pres: 'słonię słonisz słoni słonimy słonicie słonią', past: 'słonił słoniła słoniło słonili słoniły', imp: 'słoń słońmy słońcie', vn: 'słonienie', pp: 'słoniony' });

/* ══ Strike ══ */

PL.nest({
  id: 'razic', root: 'raz- · raź- · raż-', gloss: 'strike', cue: 'razić',
  roots: { 'raz': 'strike', 'raź': 'strike', 'raż': 'strike' },
  intro: 'Once *razić* was simply to hit. Now it is mostly light that does it: *Słońce mnie razi*. But behind the prefixes there is a blow in every word: in an insult (*obraza*), in a defeat (*porażka*), in an impression (*wrażenie*). A *raz* was a stroke, too, and three strokes are three times: *trzy razy*. From there come *teraz* (*ten raz*, this time) and *zaraz* (*za raz*, at one stroke: at once).',
  m: [
    ['razić', 'raz|-ić', 'to dazzle; to jar, offend (the eye, the ear)', null, null],
    ['wyrazić', 'wy-|raz|-ić', 'to express; (się) to express oneself', 'PFX:wy', 'razić', { p: 'out', lit: 'strike out', ipf: 'wyrażać',
      ex: [['Nie umiem tego {wyrazić} słowami.', 'I can’t put it into words.']],
      n: 'Latin went the same way: to *ex-press* is to press out. *Wyrażać się* is to use a certain kind of language: *Nie wyrażaj się!* (Mind your language!)' }],
    ['wyraz', 'wy-|raz', 'word; look (on a face)', 'NOM:zero', 'wyrazić', {
      ex: [['Co znaczy ten {wyraz}?', 'What does this word mean?', 'sg.NOM']],
      n: 'A word as teachers and dictionaries count them. The everyday one is *słowo*.' }],
    ['wyraźny', 'wy-|raź|-ny', 'clear, distinct', 'ADJ:ny', 'wyrazić', {
      ex: [['To zdjęcie nie jest zbyt {wyraźne}.', 'This photo isn’t very clear.']],
      n: '*Proszę mówić wyraźnie!* = Please speak clearly!' }],
    ['wyrażenie', 'wy-|raż|-enie', 'expression, phrase', 'NOM:vn', 'wyrazić'],
    ['wrażenie', 'w-|raż|-enie', 'impression', 'NOM:vn', 'wrazić', { fm: 'to push in (out of use)', lit: 'a striking-in',
      ex: [['Twój polski zrobił na nich duże {wrażenie}.', 'Your Polish made a big impression on them. (to a friend)']],
      n: 'Like *im-pression*, a pressing-in. *Mam wrażenie, że …* = I have a feeling that …' }],
    ['wrażliwy', 'w-|raż|-liwy', 'sensitive (to: na)', 'ADJ:liwy', 'wrazić', { fm: 'to push in (out of use)', lit: 'easy to strike into',
      ex: [['Mam bardzo {wrażliwą} skórę.', 'I have very sensitive skin.']] }],
    ['zarazić', 'za-|raz|-ić', 'to infect; (się) to catch (an illness)', 'PFX:za', 'razić', { p: 'done', s: 'infect', lit: 'strike (down)', ipf: 'zarażać',
      ex: [['Nie podchodź, bo cię {zarażę}.', 'Don’t come near me or you’ll catch it too. (to a friend)']] }],
    ['zaraźliwy', 'za-|raź|-liwy', 'contagious, catching', 'ADJ:liwy', 'zarazić', {
      ex: [['Jego śmiech jest {zaraźliwy}.', 'His laughter is infectious.']] }],
    ['zaraza', 'za-|raz|-a', 'plague, epidemic', 'NOM:zero', 'zarazić'],
    ['porazić', 'po-|raz|-ić', 'to give an (electric) shock; to paralyse', 'PFX:po', 'razić', { p: 'done', s: 'shock, paralyse', lit: 'strike (down)', ipf: 'porażać',
      ex: [['Uważaj, bo {porazi} cię prąd!', 'Careful, or you’ll get an electric shock! (to a friend)']] }],
    ['porażka', 'po-|raż|-ka', 'defeat, failure', 'NOM:ek', 'porażać', { lit: 'a striking-down',
      ex: [['To już trzecia {porażka} z rzędu.', 'That’s the third defeat in a row.']] }],
    ['przerazić', 'prze-|raz|-ić', 'to terrify, horrify', 'PFX:prze', 'razić', { p: 'through', lit: 'strike right through', ipf: 'przerażać',
      ex: [['Ceny mieszkań po prostu mnie {przerażają|porażają}.', 'The price of flats simply terrifies me.']] }],
    ['przerażenie', 'prze-|raż|-enie', 'terror, horror', 'NOM:vn', 'przerazić', {
      ex: [['Krzyknęła z {przerażenia}.', 'She cried out in terror.']] }],
    ['obrazić', 'ob-|raz|-ić', 'to offend, insult', 'PFX:o', 'razić', { p: 'at', lit: 'strike at', via: ['injure'], ipf: 'obrażać',
      ex: [['Nie chciałam cię {obrazić|urazić}.', 'I (f.) didn’t mean to offend you. (to a friend)']],
      n: '*Offend* is the same picture: Latin *offendere* was to strike against. *Obrazić się* is to take offence.' }],
    ['obraza', 'ob-|raz|-a', 'insult, offence', 'NOM:zero', 'obrazić', {
      ex: [['To {obraza} dla całej rodziny.', 'It’s an insult to the whole family.']] }],
    ['obraz', 'ob-|raz', 'picture, painting; image', 'NOM:zero', 'obrazić', { nobuild: true, gl: ['all around', 'strike'], lit: 'something struck into shape', via: ['a carved image'],
      n: 'In Old Polish an *obraz* could still be a statue. Behind it is an older *obrazić*, to give shape to: the same two parts as the insult, but another blow.' }],
    ['obrazek', 'ob-|raz|-ek', 'small picture, illustration', 'DIM:m', 'obraz', { gl: ['all around', 'strike', 'little'],
      ex: [['Co widzisz na {obrazku|obrazie}?', 'What can you see in the picture? (to a friend)']] }],
    ['wyobrazić', 'wy-|obraz|-ić', 'to imagine (with: sobie)', 'PFX:wy', 'obraz', { p: 'out', s: 'imagine', gl: ['out', 'picture', ''], lit: 'picture out', ipf: 'wyobrażać',
      ex: [['Nie mogę sobie {wyobrazić} życia bez kawy.', 'I can’t imagine life without coffee.']],
      n: 'With *sobie*: you picture a thing to yourself.' }],
    ['wyobraźnia', 'wy-|obraź|-nia', 'imagination', null, 'wyobrazić', { gl: ['out', 'picture', ''] }],
    ['urazić', 'u-|raz|-ić', 'to hurt (a sore spot, somebody’s feelings)', 'PFX:u', 'razić', { p: '(faded)', s: 'hurt (feelings)', ipf: 'urażać',
      ex: [['{Uraziłem|Obraziłem} ją tym pytaniem.', 'I (m.) hurt her feelings with that question.']] }],
    ['uraz', 'u-|raz', 'injury; trauma', 'NOM:zero', 'urazić', {
      ex: [['Z powodu {urazu} kolana nie gra od miesiąca.', 'Because of a knee injury he hasn’t played for a month.']] }],
    ['uraza', 'u-|raz|-a', 'grudge, hard feelings', 'NOM:zero', 'urazić', {
      ex: [['Bez {urazy|obrazy}!', 'No offence!']],
      n: '*Mieć do kogoś urazę* = to bear somebody a grudge.' }],
    ['odraza', 'od-|raz|-a', 'disgust, revulsion', 'NOM:zero', 'odrazić', { fm: 'to put off (out of use)', lit: 'a striking-back',
      ex: [['Patrzyła na to z {odrazą}.', 'She looked at it in disgust.']] }],
    ['rażący', 'raż|-ący', 'glaring, blatant', 'PART:acy', 'razić', {
      ex: [['To {rażący} błąd.', 'That’s a glaring mistake.']],
      n: 'As in English: first the light that is too bright, then the mistake nobody can miss.' }],
  ],
});

/* ══ Measure ══ */

PL.nest({
  id: 'mierzyc', root: 'mierz- · miar- · mier-', gloss: 'measure', cue: 'mierzyć',
  roots: { 'mierz': 'measure', 'miar': 'measure', 'mier': 'measure' },
  intro: '*Mierzyć* comes from *miara*, a measure. With a weapon it is to aim, and in a shop to try on: *mierzyć buty*. What you intend (*zamierzasz*) you have, so to speak, marked out for yourself. Two words only look related: *śmierć* (death) and *zmierzch* (dusk).',
  m: [
    ['mierzyć', 'mierz|-yć', 'to measure; to try on; to aim (at: do)', null, null],
    ['miara', 'miar|-a', 'measure, measurement; extent', null, null, { n: '*Szyty na miarę* = made to measure. *W miarę* = fairly, reasonably.' }],
    ['zmierzyć', 'z-|mierz|-yć', 'to measure; (się) to face, take on', 'ASP:pf', 'mierzyć', { p: 'done', s: 'measure',
      ex: [['Pielęgniarka {zmierzyła} mi temperaturę.', 'The nurse took my temperature.']] }],
    ['przymierzyć', 'przy-|mierz|-yć', 'to try on (clothes)', 'PFX:przy', 'mierzyć', { p: 'to', s: 'try on', ipf: 'przymierzać',
      ex: [['Czy mogę {przymierzyć|zmierzyć} te spodnie?', 'Can I try these trousers on?']] }],
    ['przymierzalnia', 'przy-|mierz|-alnia', 'fitting room', 'SFX:place', 'przymierzać', { fm: 'to try on',
      ex: [['Gdzie jest {przymierzalnia}?', 'Where is the fitting room?']] }],
    ['wymierzyć', 'wy-|mierz|-yć', 'to measure out; to aim; to mete out (a punishment)', 'PFX:wy', 'mierzyć', { p: 'out', s: 'measure out; aim', ipf: 'wymierzać',
      ex: [['Sąd {wymierzył} mu karę roku więzienia.', 'The court sentenced him to a year in prison.']] }],
    ['wymiar', 'wy-|miar', 'dimension, size', 'NOM:zero', 'wymierzyć', {
      ex: [['Jakie są {wymiary|rozmiary} tego łóżka?', 'What are the dimensions of this bed?']] }],
    ['odmierzyć', 'od-|mierz|-yć', 'to measure out (a portion)', 'PFX:od', 'mierzyć', { p: 'off', s: 'measure off', ipf: 'odmierzać',
      ex: [['{Odmierz|Wymierz} dwie szklanki mąki.', 'Measure out two glasses of flour.']] }],
    ['namierzyć', 'na-|mierz|-yć', 'to locate, track down', 'PFX:na', 'mierzyć', { p: 'onto', lit: 'aim at', ipf: 'namierzać',
      ex: [['Policja {namierzyła} jego telefon.', 'The police have traced his phone.']] }],
    ['przemierzyć', 'prze-|mierz|-yć', 'to cross, cover (a distance)', 'PFX:prze', 'mierzyć', { p: 'across', s: 'cover (a distance)', lit: 'measure across', ipf: 'przemierzać',
      ex: [['{Przemierzyli} całą Polskę na rowerach.', 'They crossed the whole of Poland by bike.']] }],
    ['zamierzyć', 'za-|mierz|-yć', 'to intend, plan (mostly as zamierzony); (się) to raise one’s hand (at: na ACC)', null, 'mierzyć', { p: '(faded)' }],
    ['zamierzać', 'za-|mierz|-ać', 'to intend, be going to', 'PFX:za', 'zamierzyć', { p: '(faded)', s: 'intend', lit: 'mark out (a limit)', via: ['set (a goal, a time)'], asp: 'impf',
      ex: [['Co {zamierzasz} teraz zrobić?', 'What are you going to do now? (to a friend)']],
      n: 'In Old Polish it was to mark out a limit, and to raise a weapon to strike.' }],
    ['zamiar', 'za-|miar', 'intention', 'NOM:zero', 'zamierzać', {
      ex: [['Nie mam {zamiaru} przepraszać.', 'I have no intention of apologising.']] }],
    ['zmierzać', 'z-|mierz|-ać', 'to head (for: do); to be driving at', 'PFX:z', 'mierzyć', { p: '(faded)', s: 'head for', lit: 'take aim', asp: 'impf',
      ex: [['Do czego {zmierzasz}?', 'What are you driving at? (to a friend)']] }],
    ['rozmiar', 'roz-|miar', 'size', 'NOM:zero', 'mierzyć', { p: '(faded)',
      ex: [['Jaki {rozmiar} pan nosi?', 'What size do you take? (to a man)']] }],
    ['pomiar', 'po-|miar', 'measurement (the measuring and the result)', 'NOM:zero', 'mierzyć', { p: 'done' }],
    ['nadmiar', 'nad-|miar', 'excess, too much', 'NPFX:degree', 'miara', { p: 'over', lit: 'what goes over the measure',
      ex: [['{Nadmiar} kawy szkodzi.', 'Too much coffee is bad for you.']] }],
    ['nadmierny', 'nad-|mier|-ny', 'excessive', 'ADJ:ny', 'nadmiar', {
      ex: [['{Nadmierna} prędkość zabija.', 'Excessive speed kills.']] }],
    ['umiar', 'u-|miar', 'moderation', 'NOM:zero', 'mierzyć', { p: '(faded)',
      ex: [['Wszystko jest dla ludzi, byle z {umiarem}.', 'You can enjoy anything, as long as it’s in moderation.']] }],
  ],
});

/* ══ Look: the verb źrzeć ══ */

PL.nest({
  id: 'jrzec', root: '-jrz- · -zór · -zrok', gloss: 'look', cue: 'jrzeć',
  roots: { 'jrz': 'look', 'zor': 'look', 'zór': 'look', 'zrok': 'look', 'zdr': 'look' },
  intro: 'There was a verb *źrzeć*, to look. It lives on only behind prefixes, as *-jrzeć*, and in nouns like *wzór* and *wzrok*. For an imperfective it borrows from *-glądać*: *spojrzeć / spoglądać*, *wyjrzeć / wyglądać*, *zajrzeć / zaglądać*. A second verb sounded just the same and meant to ripen. That is why *dojrzeć* is two words: to make out (*dojrzę*) and to ripen (*dojrzeję*).',
  m: [
    ['jrzeć', 'jrz|-eć', 'to look (only in prefixed verbs: spojrzeć…)', null, null],
    ['spojrzeć', 's-|po-|jrz|-eć', 'to look, glance (at: na)', 'PFX:z', 'jrzeć', { p: '(faded)', s: 'look, glance', gl: ['(faded)', 'done', 'look', ''], ipf: 'spoglądać',
      ex: [['{Spójrz} na mnie!', 'Look at me!']] }],
    ['spojrzenie', 's-|po-|jrz|-enie', 'look, glance', 'NOM:vn', 'spojrzeć', { gl: ['(faded)', 'done', 'look', ''],
      ex: [['Wystarczyło jedno {spojrzenie|wejrzenie}.', 'One look was enough.']] }],
    ['ujrzeć', 'u-|jrz|-eć', 'to see, catch sight of (bookish)', 'PFX:u', 'jrzeć', { p: 'done', s: 'catch sight of',
      ex: [['Za zakrętem {ujrzeliśmy|dojrzeliśmy} morze.', 'Round the bend we caught sight of the sea.']],
      n: 'In everyday Polish *zobaczyć*.' }],
    ['wyjrzeć', 'wy-|jrz|-eć', 'to look out', 'PFX:wy', 'jrzeć', { p: 'out', ipf: 'wyglądać',
      ex: [['{Wyjrzyj|Spójrz} przez okno, pada śnieg!', 'Look out of the window, it’s snowing!']] }],
    ['wejrzenie', 'we-|jrz|-enie', 'glance', 'NOM:vn', 'wejrzeć', { fm: 'to look into (bookish)', gl: ['up', 'look', ''],
      ex: [['To była miłość od pierwszego {wejrzenia|spojrzenia}.', 'It was love at first sight.']],
      n: 'Hardly used but in this one phrase. The *we-* was once *wz-*, up, as in *wzór*.' }],
    ['podejrzeć', 'pode-|jrz|-eć', 'to peep at, spy on', null, 'jrzeć', { p: 'on the sly' }],
    ['podejrzewać', 'pode-|jrz|-ewać', 'to suspect', 'PFX:pod', 'podejrzeć', { p: 'under', lit: 'look at from below', asp: 'impf',
      ex: [['{Podejrzewam}, że to jego wina.', 'I suspect it’s his fault.']],
      n: 'To *su-spect* is the same, from Latin: *suspicere* was to look up at from below. *Podejrzeć* was once to suspect, too. Today it is to peep.' }],
    ['podejrzenie', 'pode-|jrz|-enie', 'suspicion', 'NOM:vn', 'podejrzeć', { fm: 'to peep at; once: to suspect', gl: ['under', 'look', ''],
      ex: [['Nie mam żadnych {podejrzeń}.', 'I don’t suspect anybody.']] }],
    ['podejrzany', 'pode-|jrz|-any', 'suspicious, suspect', 'PART:ny', 'podejrzeć', { fm: 'to peep at; once: to suspect', gl: ['under', 'look', '-ed'],
      ex: [['To mi wygląda na {podejrzaną} sprawę.', 'This looks suspicious to me.']],
      n: '*Podejrzany* is the one who is suspected, *podejrzliwy* the one who suspects. In the police report *podejrzany* is a noun: the suspect.' }],
    ['podejrzliwy', 'pode-|jrz|-liwy', 'mistrustful', 'ADJ:liwy', 'podejrzeć', { fm: 'to peep at; once: to suspect', gl: ['under', 'look', 'given to …'],
      ex: [['Nie bądź taka {podejrzliwa}!', 'Don’t be so mistrustful! (to a woman you know well)']] }],
    ['przejrzysty', 'prze-|jrz|-ysty', 'clear, transparent', 'ADJ:aty', 'przejrzeć', { p: 'through', gl: ['through', 'look', ''], lit: 'that you can look through',
      ex: [['Woda w jeziorze jest {przejrzysta|przezroczysta|przeźroczysta}.', 'The water in the lake is clear.']] }],
    ['wzór', 'w-|zór', 'pattern, design; model; formula', 'NOM:zero', null, { nobuild: true, gl: ['up', 'look'], lit: 'something to look up at', via: ['an example to follow'],
      ex: [['Nauczyłam się tych {wzorów} na pamięć.', 'I (f.) learnt these formulas by heart.']],
      n: 'The *w-* was *wz-*, up; its *z* has run into the root.' }],
    ['wzorowy', 'w-|zor|-owy', 'exemplary, model', 'ADJ:owy', 'wzór', { gl: ['up', 'look', ''],
      ex: [['Była {wzorową} uczennicą.', 'She was a model pupil.']] }],
    ['pozór', 'po-|zór', '(false) appearance', 'NOM:zero', null, { nobuild: true, gl: ['(faded)', 'look'], lit: 'a look',
      ex: [['{Pozory} mylą.', 'Appearances are deceptive.']],
      n: '*Na pozór* = on the face of it. *Pod żadnym pozorem* = on no account.' }],
    ['pozorny', 'po-|zor|-ny', 'apparent, seeming', 'ADJ:ny', 'pozór', { gl: ['(faded)', 'look', ''] }],
    ['niepozorny', 'nie-|po-|zor|-ny', 'inconspicuous, not much to look at', 'ADJ:neg', 'pozorny', { gl: ['not', '(faded)', 'look', ''],
      ex: [['To {niepozorna} knajpka, ale jedzenie jest świetne.', 'The place doesn’t look like much, but the food is great.']] }],
    ['nadzór', 'nad-|zór', 'supervision', 'PFX:nad', null, { p: 'over', lit: 'a looking-over',
      ex: [['Dzieci kąpały się pod {nadzorem} ratownika.', 'The children were bathing under the supervision of a lifeguard.']],
      n: 'German *Auf-sicht* and Latin *super-vision* are made of the same two parts.' }],
    ['dozorca', 'do-|zor|-ca', 'caretaker (of a block of flats)', 'SFX:agent', 'dozór', { p: '(faded)', fm: 'guard, supervision',
      ex: [['{Dozorca|Dozorczyni} odśnieża chodnik.', 'The caretaker is clearing the snow off the pavement.']] }],
    ['przezorny', 'prze-|zor|-ny', 'prudent, provident', 'ADJ:ny', null, { nobuild: true, gl: ['through', 'look', ''], lit: 'far-seeing',
      ex: [['{Przezorny} zawsze ubezpieczony.', 'Better safe than sorry.']],
      n: 'The saying goes: “The prudent one is always insured.” Latin *prudens* is worn down from *providens*, looking ahead.' }],
    ['wzrok', 'w-|zrok', 'eyesight; gaze', 'NOM:zero', null, { nobuild: true, gl: ['(faded)', 'look'],
      ex: [['Mam słaby {wzrok}.', 'I have poor eyesight.']] }],
    ['zazdrość', 'za-|zdr|-ość', 'envy; jealousy', 'SFX:osc', 'zajrzeć', { nobuild: true, gl: ['(faded)', 'look', ''], lit: 'a look (at what somebody else has)',
      ex: [['Pękał z {zazdrości}.', 'He was bursting with envy.']],
      n: 'In Old Polish *zajrzeć* was to see, and also to envy. *Envy* took the same road: Latin *invidere*, to look at with an evil eye.' }],
    ['zazdrosny', 'za-|zdr|-os|-ny', 'jealous (of: o); envious', 'ADJ:ny', 'zazdrość', { gl: ['(faded)', 'look', '', ''],
      ex: [['Jest strasznie {zazdrosny} o żonę.', 'He’s terribly jealous about his wife.']] }],
  ],
});

/* ══ Bring to an end ══ */

PL.nest({
  id: 'konac', root: 'kon- · kończ-', gloss: 'bring to an end', cue: 'konać',
  roots: { 'kon': 'end', 'kończ': 'end' },
  intro: '*Koniec*, *kończyć* and *konać* share a root. By itself *konać* is now only to be dying: in books, and when somebody exaggerates (*Konam z głodu*, I’m starving). But in Old Polish it was to do, to keep at a thing, and with a prefix it is still to see something through: *wykonać* (carry out), *dokonać* (accomplish), *pokonać* (defeat).',
  m: [
    ['konać', 'kon|-ać', 'to be dying (bookish); to be dying of (laughter, hunger) (informal; with: z GEN)', null, null],
    ['koniec', 'kon|-iec', 'end', null, null, { gl: ['end', ''] }],
    ['kończyć', 'kończ|-yć', 'to finish; (się) to end, run out', null, null],
    ['skończyć', 's-|kończ|-yć', 'to finish, to end; (się) to end, run out', null, 'kończyć', { p: 'done' }],
    ['dokonać', 'do-|kon|-ać', 'to accomplish; to make (a choice, a discovery); (się) to take place', 'PFX:do', 'konać', { p: 'to the end', s: 'accomplish', ipf: 'dokonywać',
      ex: [['{Dokonałeś} właściwego wyboru.', 'You made the right choice. (to a man you know well)']],
      n: 'With the genitive. Polish grammar is made of it: a perfective verb is *dokonany*, carried through, an imperfective one is *niedokonany*.' }],
    ['wykonać', 'wy-|kon|-ać', 'to carry out, perform, make', 'PFX:wy', 'konać', { p: 'to the end', s: 'carry out', ipf: 'wykonywać',
      ex: [['Ten stół {wykonał} miejscowy stolarz.', 'This table was made by a local carpenter.']] }],
    ['wykonanie', 'wy-|kon|-anie', 'performance, execution', 'NOM:vn', 'wykonać', {
      ex: [['To moje ulubione {wykonanie} tej piosenki.', 'This is my favourite version of this song.']] }],
    ['wykonawca', 'wy-|kon|-awca', 'performer; contractor', 'SFX:agent', 'wykonać', {
      ex: [['Znam tę piosenkę, ale nie znam {wykonawcy}.', 'I know this song, but I don’t know who sings it.']] }],
    ['wykonalny', 'wy-|kon|-alny', 'feasible', 'ADJ:alny', 'wykonać', {
      ex: [['Ten plan jest trudny, ale {wykonalny}.', 'The plan is difficult, but feasible.']] }],
    ['pokonać', 'po-|kon|-ać', 'to defeat, beat, overcome', 'PFX:po', 'konać', { p: 'done', s: 'defeat', lit: 'make an end of', ipf: 'pokonywać',
      ex: [['Nasza drużyna {pokonała} mistrzów świata.', 'Our team beat the world champions.']] }],
    ['przekonać', 'prze-|kon|-ać', 'to convince, persuade; (się) to find out', 'PFX:prze', 'konać', { p: 'through', s: 'convince', lit: 'bring right through', via: ['defeat', 'prove guilty'], ipf: 'przekonywać',
      ex: [['Nie {przekonasz} mnie.', 'You won’t convince me. (to a friend)']],
      n: 'Latin went the same way: *convincere* was to defeat, and English has it twice, as *convince* and as *convict*. *Przekonaj się sam!* = See for yourself!' }],
    ['przekonanie', 'prze-|kon|-anie', 'conviction, belief', 'NOM:vn', 'przekonać', {
      ex: [['Zrobił to wbrew własnym {przekonaniom}.', 'He did it against his own convictions.']] }],
    ['przekonujący', 'prze-|kon|-ujący', 'convincing', 'PART:acy', 'przekonywać', { fm: 'to persuade, try to convince',
      ex: [['To niezbyt {przekonujące|przekonywające}.', 'That’s not very convincing.']] }],
    ['skonany', 's-|kon|-any', 'dead beat (informal)', 'PART:ny', 'skonać', { p: 'done', fm: 'to breathe one’s last',
      ex: [['Po pracy jestem {skonana|wykończona}.', 'After work I’m (f.) dead beat.']] }],
    ['konieczny', 'kon|-iecz|-ny', 'necessary, essential', 'ADJ:ny', 'koniec', { gl: ['end', '', ''], lit: 'final', via: ['not to be changed'],
      ex: [['Czy to naprawdę {konieczne}?', 'Is that really necessary?']] }],
    ['dokończyć', 'do-|kończ|-yć', 'to finish (what has been started)', 'PFX:do', 'kończyć', { p: 'to the end', s: 'finish off', ipf: 'dokańczać',
      ex: [['Daj mi {dokończyć|skończyć}!', 'Let me finish! (to a friend)']] }],
    ['zakończyć', 'za-|kończ|-yć', 'to end, bring to a close', 'PFX:za', 'kończyć', { p: 'done', s: 'bring to a close',
      ex: [['Rozmowy {zakończyły|skończyły} się sukcesem.', 'The talks ended in success.']] }],
    ['zakończenie', 'za-|kończ|-enie', 'ending, conclusion', 'NOM:vn', 'zakończyć', {
      ex: [['Ten film ma smutne {zakończenie}.', 'This film has a sad ending.']] }],
    ['ukończyć', 'u-|kończ|-yć', 'to complete (a course, a race); to turn (18, 60 …)', 'PFX:u', 'kończyć', { p: 'done', s: 'complete',
      ex: [['{Ukończył|Skończył|Kończył} studia w Krakowie.', 'He got his degree in Kraków.']] }],
    ['wykończyć', 'wy-|kończ|-yć', 'to finish off; to wear out', 'PFX:wy', 'kończyć', { p: 'to the end', s: 'finish off', ipf: 'wykańczać',
      ex: [['Te schody mnie {wykończą}!', 'These stairs will finish me off!']] }],
    ['wykończony', 'wy-|kończ|-ony', 'exhausted (informal)', 'PART:ny', 'wykończyć', {
      ex: [['Jestem zupełnie {wykończony|skonany}.', 'I’m (m.) completely worn out.']] }],
    ['nieskończony', 'nie-|s-|kończ|-ony', 'infinite, endless', 'ADJ:neg', 'skończyć', { gl: ['not', 'done', 'end', '-ed'],
      ex: [['Masz {nieskończoną} cierpliwość.', 'You have endless patience. (to a friend)']] }],
  ],
});

/* ══ See, take notice ══ */

PL.nest({
  id: 'baczyc', root: 'bacz-', gloss: 'take notice', cue: 'baczyć',
  roots: { 'bacz': 'take notice' },
  intro: 'In Old Polish *baczyć* was to see, to notice, to heed. Alone it is now rare and formal (*baczyć na coś*, to mind something), but *zobaczyć* is among the first verbs everybody learns. And in the 16th century *przebaczać* was still to pass a thing over, to take no notice of it.',
  m: [
    ['baczyć', 'bacz|-yć', 'to mind, take heed (of: na) (formal)', null, null],
    ['zobaczyć', 'z-|o-|bacz|-yć', 'to see, catch sight of; (się) to meet (with: z)', null, 'baczyć', { p: 'done', gl: ['done', '(faded)', 'take notice', ''] }],
    ['przebaczyć', 'prze-|bacz|-yć', 'to forgive', 'PFX:prze', 'baczyć', { p: 'past', lit: 'look past', via: ['take no notice of'], ipf: 'przebaczać',
      ex: [['Trudno {przebaczyć|wybaczyć} zdradę.', 'It’s hard to forgive a betrayal.']],
      n: 'Weightier than *wybaczyć*. (For a bumped elbow a simple *przepraszam* is enough.)' }],
    ['wybaczyć', 'wy-|bacz|-yć', 'to forgive', 'PFX:wy', 'baczyć', { p: '(faded)', ipf: 'wybaczać',
      ex: [['Nigdy ci tego nie {wybaczę|przebaczę}.', 'I’ll never forgive you for that. (to a friend)']],
      n: '*Pan wybaczy, ale …* = Forgive me, but …' }],
    ['niewybaczalny', 'nie-|wy-|bacz|-alny', 'unforgivable', 'ADJ:alny', 'wybaczać', { fm: 'to forgive', gl: ['not', '(faded)', 'take notice', '-able'],
      ex: [['To był {niewybaczalny} błąd.', 'It was an unforgivable mistake.']] }],
    ['baczny', 'bacz|-ny', 'watchful, attentive', 'ADJ:ny', 'baczyć', {
      ex: [['Babcia miała {baczne} oko na wnuki.', 'Grandma kept a watchful eye on her grandchildren.']] }],
    ['baczność', 'bacz|-n|-ość', '(standing to) attention', 'SFX:osc', 'baczny', { n: '*Baczność!* is the command: Attention! *Mieć się na baczności* = to be on one’s guard.' }],
  ],
});

/* ══ Gift ══ */

PL.nest({
  id: 'darzyc', root: 'dar- · darz-', gloss: 'give, bestow', cue: 'darzyć',
  roots: { 'dar': 'gift', 'darz': 'give', 'zjad': 'eat' },
  intro: '*Dar*, a gift, comes from *dać*. *Darzyć* was to give gifts. Today you can only *darzyć* somebody with a feeling: trust, respect, affection. And what happens (*zdarza się*) is what has been dealt out: *zdarzyć* was once to grant, to make a thing succeed. Hunters and foresters still say hello with it: *Darz bór!*, May the forest give!',
  m: [
    ['dar', 'dar', 'gift, donation; talent', null, null],
    ['darzyć', 'darz|-yć', 'to have (trust, affection) for; once: to give gifts', null, null, { n: '*Darzę ją zaufaniem* = I trust her, “I gift her with trust”.' }],
    ['zdarzyć się', 'z-|darz|-yć', 'to happen', 'PFX:z', 'darzyć', { p: '(faded)', lit: 'be given', via: ['be granted'], ipf: 'zdarzać się',
      ex: [['To się może {zdarzyć|przydarzyć} każdemu.', 'It can happen to anybody.']] }],
    ['zdarzenie', 'z-|darz|-enie', 'incident, occurrence', 'NOM:vn', 'zdarzyć się'],
    ['wydarzyć się', 'wy-|darz|-yć', 'to happen', 'PFX:wy', 'darzyć', { p: 'out', lit: 'be given out',
      ex: [['Co się tu {wydarzyło|zdarzyło}?', 'What happened here?']] }],
    ['wydarzenie', 'wy-|darz|-enie', 'event', 'NOM:vn', 'wydarzyć się', {
      ex: [['To było najważniejsze {wydarzenie|zdarzenie} roku.', 'It was the most important event of the year.']] }],
    ['obdarzyć', 'ob-|darz|-yć', 'to endow, favour (somebody with: ACC INS)', 'PFX:o', 'darzyć', { p: 'all over', s: 'endow', ipf: 'obdarzać',
      ex: [['Natura {obdarzyła|obdarowała} ją pięknym głosem.', 'Nature gave her a beautiful voice.']] }],
    ['darować', 'dar|-ować', 'to give as a gift; to let someone off; (sobie) not to bother with', null, null],
    ['podarować', 'po-|dar|-ować', 'to give (as a present)', 'ASP:pf', 'darować', { p: 'done',
      ex: [['{Podarowali|Darowali} nam swój stary samochód.', 'They gave us their old car.']] }],
    ['darmo', 'dar|-mo', '(za darmo) for free; (na darmo) in vain', null, null, { pos: 'adv', gl: ['gift', ''] }],
    ['darmowy', 'dar|-m|-owy', 'free of charge', 'ADJ:owy', 'darmo', { gl: ['gift', '', 'of …'],
      ex: [['{Darmowa} dostawa od stu złotych.', 'Free delivery on orders over a hundred zlotys.']] }],
    ['darmozjad', 'dar|-mo|-zjad', 'scrounger (informal)', 'CMP:compound', 'darmo', { gl: ['gift', '', 'eat'], lit: 'one who eats for free' }],
  ],
});

/* ══ Know and bear witness ══ */

PL.nest({
  id: 'swiadczyc', root: 'świad- · świadcz-', gloss: 'bear witness', cue: 'świadczyć',
  roots: { 'świad': 'know', 'świadcz': 'bear witness', 'świadom': 'aware' },
  intro: 'A *świadek* is one who knows: in the *-wiad-* there is the same root as in *wiedzieć* and *wiadomość*. What a witness gives is *świadectwo*. *Doświadczyć* was first to prove, then to try out. What you have tried out yourself is *doświadczenie*, experience.',
  m: [
    ['świadek', 'świad|-ek', 'witness', null, null, { lit: 'one who knows' }],
    ['świadczyć', 'świadcz|-yć', 'to testify; to be a sign (of: o); to provide (services)', null, null],
    ['świadectwo', 'świad|-ectwo', 'certificate, school report; testimony', 'SFX:stwo', 'świadek', {
      ex: [['Dziś dzieci dostają {świadectwa}.', 'Today the children get their school reports.']] }],
    ['świadczenie', 'świadcz|-enie', 'benefit (payment), service', 'NOM:vn', 'świadczyć'],
    ['doświadczyć', 'do-|świadcz|-yć', 'to experience, undergo', 'PFX:do', 'świadczyć', { p: '(faded)', s: 'experience', lit: 'bear witness', via: ['prove', 'try out'], ipf: 'doświadczać',
      ex: [['Nigdy nie {doświadczyłam} takiej życzliwości.', 'I (f.) have never experienced such kindness.']],
      n: 'With the genitive.' }],
    ['doświadczenie', 'do-|świadcz|-enie', 'experience; experiment', 'NOM:vn', 'doświadczyć', {
      ex: [['Szukamy kogoś z {doświadczeniem}.', 'We’re looking for somebody with experience.']] }],
    ['doświadczony', 'do-|świadcz|-ony', 'experienced', 'PART:ny', 'doświadczyć', {
      ex: [['To bardzo {doświadczony} lekarz.', 'He’s a very experienced doctor.']] }],
    ['oświadczyć', 'o-|świadcz|-yć', 'to declare; (się) to propose (marriage)', 'PFX:o', 'świadczyć', { p: '(faded)', s: 'declare', ipf: 'oświadczać',
      ex: [['Minister {oświadczył}, że nie odejdzie.', 'The minister declared that he would not resign.'], ['{Oświadczył} się jej w Paryżu.', 'He proposed to her in Paris.']] }],
    ['oświadczenie', 'o-|świadcz|-enie', 'statement, declaration', 'NOM:vn', 'oświadczyć', {
      ex: [['Proszę podpisać to {oświadczenie}.', 'Please sign this declaration.']] }],
    ['zaświadczenie', 'za-|świadcz|-enie', 'certificate', 'NOM:vn', 'zaświadczyć', { p: 'done', fm: 'to certify',
      ex: [['Potrzebuję {zaświadczenia} od lekarza.', 'I need a doctor’s certificate.']] }],
    ['poświadczyć', 'po-|świadcz|-yć', 'to certify, attest', 'PFX:po', 'świadczyć', { p: 'done', ipf: 'poświadczać',
      ex: [['Notariusz {poświadczył} mój podpis.', 'The notary certified my signature.']] }],
    ['wyświadczyć', 'wy-|świadcz|-yć', 'to do (somebody a favour)', 'PFX:wy', 'świadczyć', { p: 'done', s: 'do (a favour)', ipf: 'wyświadczać',
      ex: [['{Wyświadcz} mi przysługę i nic nie mów.', 'Do me a favour and don’t say anything. (to a friend)']] }],
    ['świadomy', 'świad|-om|-y', 'aware, conscious; deliberate', null, null, { pos: 'adj', gl: ['know', '(adjective)', ''] }],
    ['nieświadomy', 'nie-|świadom|-y', 'unaware', 'ADJ:neg', 'świadomy', {
      ex: [['Był {nieświadomy|nieświadom} zagrożenia.', 'He was unaware of the danger.']] }],
    ['świadomość', 'świad|-om|-ość', 'awareness, consciousness', 'SFX:osc', 'świadomy', { gl: ['know', '(adjective)', '-ness'],
      ex: [['Miała pełną {świadomość} ryzyka.', 'She was fully aware of the risk.']] }],
    ['podświadomość', 'pod-|świadom|-ość', 'the subconscious', 'NPFX:place', 'świadomość', { p: 'under', lit: 'what is under consciousness' }],
    ['uświadomić', 'u-|świadom|-ić', 'to make (somebody) aware; (sobie) to realise', 'PFX:u', 'świadomy', { p: 'make', s: 'make aware', ipf: 'uświadamiać',
      ex: [['Dopiero lekarz {uświadomił} mi, jakie to niebezpieczne.', 'It took a doctor to make me see how dangerous it is.']] }],
  ],
});

/* ══ Push ══ */

PL.nest({
  id: 'przec', root: 'prz- · pier- · par- · pór', gloss: 'push', cue: 'przeć',
  roots: { 'prz': 'push', 'pier': 'push', 'par': 'push', 'por': 'push', 'pór': 'push' },
  intro: '*Przeć* is to push, hard and steadily (the midwife says it: *Proszę przeć!*). In a perfective little is left of the root, *prz*. The imperfective has *pier*, the noun *por* or *pór*: *oprzeć, opierać, opór*. Where two push against each other, there is a *spór*, and who keeps pushing whatever you say is *uparty*. Careful: *zapierać* and *wypierać* can also come from *prać*, to wash.',
  m: [
    ['przeć', 'prz|-eć', 'to push, press (for: do)', null, null],
    ['oprzeć', 'o-|prz|-eć', 'to lean (something against: o); to base (on: na); (się) to lean; to resist', 'PFX:o', 'przeć', { p: 'against', s: 'lean', lit: 'push against', ipf: 'opierać',
      ex: [['{Oprzyj|Wesprzyj} rower o ścianę.', 'Lean the bike against the wall. (to a friend)'], ['Nie mogłam się {oprzeć} pokusie.', 'I (f.) couldn’t resist the temptation.']] }],
    ['oparcie', 'o-|par|-cie', 'back (of a chair); support', 'NOM:vn', 'oprzeć', {
      ex: [['To krzesło ma wygodne {oparcie}.', 'This chair has a comfortable back.']] }],
    ['opór', 'o-|pór', 'resistance', 'NOM:zero', 'oprzeć', {
      ex: [['Nie stawiał {oporu}.', 'He put up no resistance.']] }],
    ['poprzeć', 'po-|prz|-eć', 'to support, back', 'PFX:po', 'przeć', { p: '(faded)', ipf: 'popierać',
      ex: [['Nikt nie {poparł|popierał|wsparł} mojego pomysłu.', 'Nobody backed my idea.']] }],
    ['poparcie', 'po-|par|-cie', 'support, backing', 'NOM:vn', 'poprzeć', {
      ex: [['Dziękuję wszystkim za {poparcie|wsparcie}.', 'Thank you all for your support.']] }],
    ['podeprzeć', 'pode-|prz|-eć', 'to prop up', 'PFX:pod', 'przeć', { p: 'under', lit: 'push from below', ipf: 'podpierać',
      ex: [['Trzeba czymś {podeprzeć|wesprzeć} tę gałąź.', 'We need to prop this branch up with something.']] }],
    ['podpora', 'pod-|por|-a', 'support, prop', 'NOM:zero', 'podeprzeć', {
      ex: [['Była {podporą|oparciem} całej rodziny.', 'She was the mainstay of the whole family.']] }],
    ['wesprzeć', 'wes-|prz|-eć', 'to support, help; to prop, lean (against: o ACC)', 'PFX:wz', 'przeć', { p: 'up', s: 'support', lit: 'push up', ipf: 'wspierać',
      ex: [['Przyjaciele {wsparli|wspierali} ją w trudnych chwilach.', 'Friends supported her in difficult times.']] }],
    ['wsparcie', 'ws-|par|-cie', 'support, help', 'NOM:vn', 'wesprzeć', {
      ex: [['Zawsze mogę liczyć na {wsparcie|poparcie} rodziny.', 'I can always count on my family’s support.']] }],
    ['uprzeć się', 'u-|prz|-eć', 'to insist, dig one’s heels in', 'PFX:u', 'przeć', { p: '(faded)', s: 'insist', ipf: 'upierać się',
      ex: [['{Uparł|Upierał|Zaparł} się, że pójdzie pieszo.', 'He insisted on walking.']] }],
    ['uparty', 'u-|par|-ty', 'stubborn', 'PART:ny', 'uprzeć się', {
      ex: [['Jesteś {uparty} jak osioł!', 'You’re as stubborn as a mule! (to a man you know well)']],
      n: 'In Polish it is a donkey (*osioł*).' }],
    ['upór', 'u-|pór', 'stubbornness', 'NOM:zero', 'uprzeć się', {
      ex: [['Osiągnęła to ciężką pracą i {uporem}.', 'She got there by hard work and sheer persistence.']] }],
    ['zaprzeć', 'za-|prz|-eć', 'to block, brace; to take away (one’s breath); (się) to dig in one’s heels', 'PFX:za', 'przeć', { p: 'shut', s: 'block', lit: 'push shut', ipf: 'zapierać',
      ex: [['Ten widok {zapiera} dech w piersiach.', 'The view takes your breath away.']],
      n: '*Zapierający dech* = breathtaking.' }],
    ['zapora', 'za-|por|-a', 'dam; barrier', 'NOM:zero', 'zaprzeć', {
      ex: [['Za {zaporą} powstało jezioro.', 'A lake formed behind the dam.']] }],
    ['wyprzeć', 'wy-|prz|-eć', 'to oust, take the place of; (się) to deny, disown', 'PFX:wy', 'przeć', { p: 'out', s: 'oust', lit: 'push out', ipf: 'wypierać',
      ex: [['Komputery {wyparły} maszyny do pisania.', 'Computers have taken the place of typewriters.']] }],
    ['odeprzeć', 'ode-|prz|-eć', 'to repel, beat back; to reply (in stories)', 'PFX:od', 'przeć', { p: 'back', s: 'beat back', lit: 'push back', ipf: 'odpierać',
      ex: [['Miasto {odparło} atak.', 'The city beat back the attack.']] }],
    ['odpór', 'od-|pór', 'resistance (dać odpór: to put up resistance)', null, 'odeprzeć'],
    ['odporny', 'od-|por|-ny', 'resistant, immune (to: na)', 'ADJ:ny', 'odpór', {
      ex: [['Ten materiał jest {odporny} na wodę.', 'This material is water-resistant.']] }],
    ['odporność', 'od-|por|-n|-ość', 'resistance, immunity', 'SFX:osc', 'odporny', {
      ex: [['Podobno czosnek wzmacnia {odporność}.', 'They say garlic strengthens your immune system.']] }],
    ['spierać się', 's-|pier|-ać', 'to argue, disagree (about: o)', 'PFX:z', 'przeć', { p: 'together', s: 'argue', lit: 'push against each other', asp: 'impf',
      ex: [['Nie ma się o co {spierać}.', 'There’s nothing to argue about.']] }],
    ['spór', 's-|pór', 'dispute, argument', 'NOM:zero', 'spierać się', { lit: 'a pushing against each other',
      ex: [['Ten {spór} trwa od lat.', 'This dispute has been going on for years.']] }],
  ],
});

/* ══ Move, slip ══ */

PL.nest({
  id: 'mknac', root: 'mk- · myk- · mek', gloss: 'move, slip', cue: 'mknąć',
  roots: { 'mk': 'move', 'myk': 'move', 'mek': 'move' },
  intro: 'Before it meant to speed along, *mknąć* was simply to move. What has been moved shut is *zamknięte*. What slips out *wymyka się*, and what escapes you *umyka*. In the imperfectives a *y* appears in the root, in *zamek* an *e*.',
  m: [
    ['mknąć', 'mk|-nąć', 'to speed along (bookish)', null, null],
    ['zamknąć', 'za-|mk|-nąć', 'to close, shut; (się) to lock oneself in; to shut up (rude)', 'PFX:za', 'mknąć', { p: 'shut', s: 'close', lit: 'move shut', ipf: 'zamykać',
      ex: [['Zapomniałam {zamknąć} okno.', 'I (f.) forgot to close the window.']] }],
    ['zamknięcie', 'za-|mk|-nięcie', 'closing, closure', 'NOM:vn', 'zamknąć', {
      ex: [['Przyszedł pięć minut przed {zamknięciem}.', 'He came five minutes before closing time.']] }],
    ['zamek', 'za-|mek', 'lock, zip; castle', 'NOM:zero', 'zamknąć', {
      ex: [['Klucz nie pasuje do {zamka}.', 'The key doesn’t fit the lock.']],
      n: 'What keeps a door shut. The castle came through Czech, after German *Schloss*, which is also both. They decline differently: *do zamka* (into the lock), *do zamku* (to the castle).' }],
    ['domknąć', 'do-|mk|-nąć', 'to close properly, all the way', 'PFX:do', 'mknąć', { p: 'to the end', s: 'close all the way', ipf: 'domykać',
      ex: [['Te drzwi się nie {domykają}.', 'This door won’t close properly.']] }],
    ['przymknąć', 'przy-|mk|-nąć', 'to half-close, push to; (się) to shut up (informal)', 'PFX:przy', 'mknąć', { p: 'a little', s: 'half-close', ipf: 'przymykać',
      ex: [['Tym razem {przymknę} na to oko.', 'I’ll turn a blind eye to it this time.']] }],
    ['przemknąć', 'prze-|mk|-nąć', 'to flash by, slip past', 'PFX:prze', 'mknąć', { p: 'past', s: 'flash by', ipf: 'przemykać',
      ex: [['Obok nas {przemknął} rowerzysta.', 'A cyclist shot past us.']] }],
    ['wymknąć się', 'wy-|mk|-nąć', 'to slip out', 'PFX:wy', 'mknąć', { p: 'out', ipf: 'wymykać się',
      ex: [['{Wymknęła} się z domu po cichu.', 'She slipped quietly out of the house.']],
      n: '*Sytuacja wymknęła się spod kontroli.* = The situation got out of hand.' }],
    ['umknąć', 'u-|mk|-nąć', 'to escape, slip away', 'PFX:u', 'mknąć', { p: 'away', ipf: 'umykać',
      ex: [['To musiało mi {umknąć}.', 'That must have escaped me.']] }],
  ],
});

/* ══ Touch, poke ══ */

PL.nest({
  id: 'tknac', root: 'tk- · tyk- · tycz-', gloss: 'touch, poke', cue: 'tknąć',
  roots: { 'tk': 'touch', 'tyk': 'touch', 'tycz': 'poke' },
  intro: '*Tknąć* is to touch, or to poke. Poke something in (*wetknąć*) and you have a plug: *wtyczka*. Catch your foot on something and you *potykasz się*, stumble. As in *mknąć*, the imperfectives put a *y* into the root: *dotknąć / dotykać*. *Tkwić*, to be stuck in something, belongs here too.',
  m: [
    ['tknąć', 'tk|-nąć', 'to touch (at all)', null, null, { n: 'Mostly with *nie*: *Nawet tego nie tknął* = He didn’t even touch it.' }],
    ['dotknąć', 'do-|tk|-nąć', 'to touch', 'PFX:do', 'tknąć', { p: 'as far as', s: 'touch', ipf: 'dotykać',
      ex: [['Ledwo tego {dotknąłem|tknąłem}, a już się zepsuło.', 'I (m.) had barely touched it when it broke.']],
      n: 'With the genitive: *Nie dotykaj tego!*' }],
    ['dotyk', 'do-|tyk', 'touch', 'NOM:zero', 'dotykać', { fm: 'to touch (impf.)',
      ex: [['Ta skóra jest miękka w {dotyku}.', 'This leather is soft to the touch.']] }],
    ['dotykowy', 'do-|tyk|-owy', 'touch (of a screen)', 'ADJ:owy', 'dotyk', {
      ex: [['Mój telefon ma {dotykowy} ekran.', 'My phone has a touchscreen.']] }],
    ['dotkliwy', 'do-|tk|-liwy', 'severe, painful', 'ADJ:liwy', 'dotknąć', { lit: 'that touches you',
      ex: [['Poniosła {dotkliwą} stratę.', 'She suffered a painful loss.']] }],
    ['potknąć się', 'po-|tk|-nąć', 'to trip, stumble (over: o)', 'PFX:po', 'tknąć', { p: '(faded)', ipf: 'potykać się',
      ex: [['{Potknęłam} się o kota.', 'I (f.) tripped over the cat.']] }],
    ['utknąć', 'u-|tk|-nąć', 'to get stuck', 'PFX:u', 'tknąć', { p: '(faded)',
      ex: [['Winda nagle {utknęła} między piętrami.', 'The lift suddenly got stuck between two floors.']] }],
    ['zetknąć się', 'ze-|tk|-nąć', 'to come into contact (with: z)', 'PFX:z', 'tknąć', { p: 'together', s: 'come into contact', lit: 'touch together', ipf: 'stykać się',
      ex: [['Nigdy się z tym nie {zetknęłam|spotkałam|stykałam}.', 'I (f.) have never come across this.']] }],
    ['natknąć się', 'na-|tk|-nąć', 'to come across, run into (na)', 'PFX:na', 'tknąć', { p: 'onto', s: 'run into', ipf: 'natykać się',
      ex: [['W szufladzie {natknęłam} się na stare listy.', 'In the drawer I (f.) came across some old letters.']] }],
    ['wetknąć', 'we-|tk|-nąć', 'to stick in', 'PFX:w', 'tknąć', { p: 'in', lit: 'poke in', ipf: 'wtykać',
      ex: [['Nie {wtykaj} nosa w nie swoje sprawy!', 'Don’t stick your nose into other people’s business! (to a friend)']] }],
    ['wtyczka', 'w-|tycz|-ka', 'plug; plug-in', 'SFX:tool', 'wtykać', { p: 'in', fm: 'to stick in (impf.)',
      ex: [['Wyjmij {wtyczkę} z gniazdka.', 'Pull the plug out of the socket. (to a friend)']] }],
    ['wytknąć', 'wy-|tk|-nąć', 'to point out (a fault to somebody: ACC DAT)', 'PFX:wy', 'tknąć', { p: 'out', s: 'point out (a fault)', ipf: 'wytykać',
      ex: [['Ciągle {wytyka} mi błędy.', 'He’s always pointing out my mistakes.']] }],
    ['nietykalny', 'nie-|tyk|-alny', 'untouchable', 'ADJ:alny', 'tykać', { fm: 'to touch (now rare)', gl: ['not', 'touch', '-able'],
      ex: [['Myślał, że jest {nietykalny}.', 'He thought he was untouchable.']] }],
    ['tkwić', 'tk|-wić', 'to be stuck, to stay (in); to lie (in: w)', null, null, { n: '*W tym tkwi problem.* = That is where the problem lies.' }],
  ],
});

/* ══ Fade, and get through ══ */

PL.nest({
  id: 'niknac', root: 'nik-', gloss: 'fade; pass through', cue: 'niknąć',
  roots: { 'nik': 'fade' },
  intro: 'Perhaps once two verbs that came to sound the same; the books do not agree. One was to droop and fade: it is in *zniknąć* (disappear) and *zanik* (loss). The other was to come up, to get through: it is in *przeniknąć* (penetrate) and in what comes out of a thing, *wynik* (the result).',
  m: [
    ['niknąć', 'nik|-nąć', 'to fade, disappear', null, null],
    ['zniknąć', 'z-|nik|-nąć', 'to disappear, vanish', 'PFX:z', 'niknąć', { p: 'done', s: 'disappear', ipf: 'znikać',
      ex: [['Moje klucze znowu {zniknęły}!', 'My keys have disappeared again!']] }],
    ['zniknięcie', 'z-|nik|-nięcie', 'disappearance', 'NOM:vn', 'zniknąć', {
      ex: [['Policja bada {zniknięcie} obrazu.', 'The police are looking into the disappearance of the painting.']] }],
    ['znikomy', 'z-|nik|-omy', 'negligible (of a chance, an amount)', null, 'znikać', { pos: 'adj', fm: 'to disappear' }],
    ['uniknąć', 'u-|nik|-nąć', 'to avoid, escape', 'PFX:u', 'niknąć', { p: 'away', gl: ['away', 'vanish', ''], ipf: 'unikać',
      ex: [['Dlaczego mnie {unikasz}?', 'Why are you avoiding me? (to a friend)']],
      n: 'With the genitive: *unikać tłoku*, avoid the crowds.' }],
    ['nieunikniony', 'nie-|u-|nik|-niony', 'inevitable', 'ADJ:neg', 'uniknąć', { gl: ['not', 'away', 'vanish', '-ed'],
      ex: [['Wojna była {nieunikniona}.', 'War was inevitable.']] }],
    ['wyniknąć', 'wy-|nik|-nąć', 'to result, follow (from: z)', 'PFX:wy', 'niknąć', { p: 'out', gl: ['out', 'come', ''], s: 'result, follow', lit: 'come out', ipf: 'wynikać',
      ex: [['Co z tego {wynika}?', 'What follows from that?']] }],
    ['wynik', 'wy-|nik', 'result, score', 'NOM:zero', 'wynikać', { fm: 'to result (impf.)', gl: ['out', 'come'], lit: 'what comes out',
      ex: [['Jaki jest {wynik}?', 'What’s the score?']] }],
    ['przeniknąć', 'prze-|nik|-nąć', 'to penetrate, seep through', 'PFX:prze', 'niknąć', { p: 'through', gl: ['through', 'get', ''], s: 'penetrate', lit: 'get through', ipf: 'przenikać',
      ex: [['Zimno {przenikało|przeniknęło} nas do kości.', 'The cold went right through to our bones.']] }],
    ['przenikliwy', 'prze-|nik|-liwy', 'piercing; perceptive', 'ADJ:liwy', 'przeniknąć', { gl: ['through', 'get', 'given to …'],
      ex: [['Wiał {przenikliwy} wiatr.', 'A piercing wind was blowing.']] }],
    ['wniknąć', 'w-|nik|-nąć', 'to get into; to look closely into', 'PFX:w', 'niknąć', { p: 'in', gl: ['in', 'get', ''], s: 'get into', lit: 'get in', ipf: 'wnikać',
      ex: [['Nie chcę w to {wnikać}.', 'I’d rather not go into that.']] }],
    ['wnikliwy', 'w-|nik|-liwy', 'penetrating, thorough', 'ADJ:liwy', 'wnikać', { fm: 'to look closely into (impf.)', gl: ['in', 'get', 'given to …'],
      ex: [['To bardzo {wnikliwa|przenikliwa} analiza.', 'It’s a very penetrating analysis.']] }],
    ['zaniknąć', 'za-|nik|-nąć', 'to die out, fade away', 'PFX:za', 'niknąć', { p: 'done', s: 'die out', ipf: 'zanikać',
      ex: [['Ten zwyczaj już {zanikł|zniknął}.', 'This custom has died out.']] }],
    ['zanik', 'za-|nik', 'disappearance, loss', 'NOM:zero', 'zanikać', { fm: 'to die out (impf.)',
      ex: [['Cierpi na {zaniki} pamięci.', 'He suffers from memory lapses.']] }],
    ['nikły', 'nik|-ły', 'faint, very slight', 'PART:ly', 'niknąć', {
      ex: [['Mamy {nikłe|znikome} szanse.', 'Our chances are slim.']] }],
  ],
});

/* ══ Tilt ══ */

PL.nest({
  id: 'chylic', root: 'chyl- · chył-', gloss: 'tilt, bend', cue: 'chylić',
  roots: { 'chyl': 'tilt', 'chył': 'tilt' },
  intro: 'To tilt, to bend. Alone *chylić* is literary (*chylić głowę*, to bow one’s head), and the prefixes say which way: over something (*nachylić*), down (*schylić*), out (*wychylić*), back (*odchylić*). Who leans towards you is *przychylny*, well-disposed.',
  m: [
    ['chylić', 'chyl|-ić', 'to bend, bow (one’s head)', null, null],
    ['pochylić', 'po-|chyl|-ić', 'to bend, tilt; (się) to bend down, lean', 'PFX:po', 'chylić', { p: 'done', s: 'bend, tilt', ipf: 'pochylać',
      ex: [['{Pochyliła|Nachyliła|Schyliła} się nad łóżkiem dziecka.', 'She bent over the child’s bed.']] }],
    ['pochyły', 'po-|chył|-y', 'sloping, slanting', null, 'pochylić', { pos: 'adj' }],
    ['schylić', 's-|chyl|-ić', 'to bow (one’s head); (się) to bend down', 'PFX:z', 'chylić', { p: 'down', s: 'bow, bend down', ipf: 'schylać',
      ex: [['{Schyl|Pochyl} głowę, sufit jest niski!', 'Duck, the ceiling is low! (to a friend)']] }],
    ['nachylić', 'na-|chyl|-ić', 'to tilt towards; (się) to lean over', 'PFX:na', 'chylić', { p: 'over', s: 'lean over', ipf: 'nachylać',
      ex: [['Lekarz {nachylił|pochylił|schylił} się nad chorym.', 'The doctor leant over the patient.']] }],
    ['przechylić', 'prze-|chyl|-ić', 'to tilt (to one side); (się) to lean over, tilt', 'PFX:prze', 'chylić', { p: 'over', s: 'tilt', ipf: 'przechylać',
      ex: [['Łódka niebezpiecznie się {przechyliła|pochyliła|przechylała}.', 'The boat tilted dangerously.']] }],
    ['wychylić', 'wy-|chyl|-ić', 'to stick out (one’s head); (się) to lean out', 'PFX:wy', 'chylić', { p: 'out', s: 'lean out', ipf: 'wychylać',
      ex: [['Nie {wychylaj} się przez okno!', 'Don’t lean out of the window! (to a friend)']] }],
    ['odchylić', 'od-|chyl|-ić', 'to tilt back; (się) to lean back; to deviate', 'PFX:od', 'chylić', { p: 'back', s: 'tilt back', ipf: 'odchylać',
      ex: [['{Odchyl|Przechyl} głowę do tyłu.', 'Tilt your head back. (to a friend)']] }],
    ['odchylenie', 'od-|chyl|-enie', 'deviation', 'NOM:vn', 'odchylić'],
    ['uchylić', 'u-|chyl|-ić', 'to open a little; to lift (a ban); (się) to dodge (od)', 'PFX:u', 'chylić', { p: 'away', s: 'open a little', ipf: 'uchylać',
      ex: [['{Uchyl} okno, duszno tu.', 'Open the window a little, it’s stuffy in here. (to a friend)']],
      n: '*Uchylać się od płacenia podatków* = to evade taxes.' }],
    ['przychylny', 'przy-|chyl|-ny', 'favourable, well-disposed', 'ADJ:ny', 'przychylić', { p: 'to', fm: 'to bend towards', lit: 'leaning towards',
      ex: [['Dostaliśmy {przychylną} odpowiedź.', 'We got a favourable answer.']] }],
  ],
});

/* ══ Bow ══ */

PL.nest({
  id: 'klonic', root: 'kłon- · kłan-', gloss: 'bow, incline', cue: 'kłonić',
  roots: { 'kłon': 'bow', 'kłan': 'bow' },
  intro: 'To bow is *kłaniać się*. That is also a greeting: *Kłaniam się!* is old-fashioned and polite, and *Kłaniaj się rodzicom!* means “Give my regards to your parents”. The simple *kłonić* is hardly heard any more. In *skłonny* the picture is the English one: who bends towards a thing is in-clined to it.',
  m: [
    ['kłonić', 'kłon|-ić', 'to bend, bow (hardly used)', null, null],
    ['kłaniać się', 'kłan|-iać', 'to bow; to greet', null, null],
    ['ukłonić się', 'u-|kłon|-ić', 'to bow; to greet', 'PFX:u', 'kłonić', { p: 'done', s: 'bow, greet', ipf: 'kłaniać się',
      ex: [['{Ukłonił|Skłonił|Pokłonił} się i wyszedł.', 'He bowed and left.']] }],
    ['ukłon', 'u-|kłon', 'bow; (in the plural) regards', 'NOM:zero', 'ukłonić się', {
      ex: [['Proszę przekazać {ukłony} żonie.', 'Please give my regards to your wife. (to a man)']] }],
    ['skłonić', 's-|kłon|-ić', 'to induce, prompt; (się) to bow', 'PFX:z', 'kłonić', { p: '(faded)', s: 'induce, prompt', lit: 'bend', ipf: 'skłaniać',
      ex: [['Co cię {skłoniło|nakłoniło} do wyjazdu?', 'What made you leave? (to a friend)']] }],
    ['skłonny', 's-|kłon|-ny', 'inclined, prone (to: do)', 'ADJ:ny', 'skłonić', {
      ex: [['Jest {skłonna} do przesady.', 'She’s inclined to exaggerate.']] }],
    ['skłonność', 's-|kłon|-n|-ość', 'tendency, inclination', 'SFX:osc', 'skłonny', {
      ex: [['Mam {skłonność|skłonności} do tycia.', 'I tend to put on weight.']] }],
    ['nakłonić', 'na-|kłon|-ić', 'to persuade, induce', 'PFX:na', 'kłonić', { p: 'onto', s: 'persuade', lit: 'bend to', ipf: 'nakłaniać',
      ex: [['Kto cię do tego {nakłonił|skłonił}?', 'Who persuaded you to do it? (to a friend)']] }],
    ['pokłon', 'po-|kłon', 'deep bow', 'NOM:zero', 'pokłonić się', { p: 'done', fm: 'to bow low' }],
  ],
});

/* ══ Screen, cover ══ */

PL.nest({
  id: 'slonic', root: 'słon- · słan-', gloss: 'screen, cover', cue: 'słonić',
  roots: { 'słon': 'screen', 'słan': 'screen' },
  intro: 'Once *słonić* was to screen or shelter something. Today it is only heard with a prefix: over the window (*zasłonić*), off the monument (*odsłonić*), all around (*osłonić*). It has nothing to do with *słońce*, the sun, even if that is what one usually *zasłania*.',
  m: [
    ['słonić', 'słon|-ić', 'to screen, cover (only in prefixed verbs: zasłonić…)', null, null],
    ['zasłonić', 'za-|słon|-ić', 'to cover, block (a view); to draw (the curtains)', 'PFX:za', 'słonić', { p: 'over', s: 'cover, block', ipf: 'zasłaniać',
      ex: [['Proszę {zasłonić|przesłonić} okno, słońce mnie razi.', 'Please draw the curtains, the sun is in my eyes.']] }],
    ['zasłona', 'za-|słon|-a', 'curtain, screen', 'NOM:zero', 'zasłonić', {
      ex: [['Kot znowu wspina się po {zasłonie}.', 'The cat is climbing up the curtain again.']] }],
    ['odsłonić', 'od-|słon|-ić', 'to uncover, reveal, unveil', 'PFX:od', 'słonić', { p: 'un-', s: 'uncover, unveil', ipf: 'odsłaniać',
      ex: [['Prezydent {odsłonił} pomnik.', 'The president unveiled the monument.']] }],
    ['odsłona', 'od-|słon|-a', 'scene (of a play); page view; new version', 'NOM:zero', 'odsłonić'],
    ['osłonić', 'o-|słon|-ić', 'to shield, shelter', 'PFX:o', 'słonić', { p: 'all around', s: 'shield', ipf: 'osłaniać',
      ex: [['{Osłonił|Zasłonił|Przesłonił|Osłaniał|Zasłaniał} twarz rękami.', 'He shielded his face with his hands.']] }],
    ['osłona', 'o-|słon|-a', 'cover, shield', 'NOM:zero', 'osłonić', {
      ex: [['Uciekli pod {osłoną} nocy.', 'They escaped under cover of night.']] }],
    ['przesłonić', 'prze-|słon|-ić', 'to block from view, obscure', 'PFX:prze', 'słonić', { p: 'across', s: 'block from view', ipf: 'przesłaniać',
      ex: [['Chmury {przesłoniły|zasłoniły|przesłaniały|zasłaniały} słońce.', 'Clouds hid the sun.']] }],
  ],
});

/* ══ Guard ══ */

PL.nest({
  id: 'strzec', root: 'strzec · strzeg- · straż · stroż-', gloss: 'guard, watch', cue: 'strzec',
  roots: { 'strzec': 'guard', 'strzeg': 'guard', 'strzeż': 'guard', 'strog': 'guard', 'straż': 'guard', 'stróż': 'guard', 'stroż': 'guard' },
  intro: '*Strzec* is to guard, to keep watch, and who does it is a *stróż*. *Straż* is the same word once more, brought in from Czech: *straż pożarna* is the fire brigade. With a prefix the watching is done with the eyes (*dostrzec*, *spostrzec*: notice) or with words (*ostrzec*: warn). And who is on guard is *ostrożny*, careful.',
  m: [
    ['strzec', 'strzec', 'to guard, protect; (się) to beware (of)', null, null],
    ['dostrzec', 'do-|strzec', 'to notice, make out', 'PFX:do', 'strzec', { p: 'as far as', s: 'notice', ipf: 'dostrzegać',
      ex: [['Z daleka ledwo go {dostrzegłam|dostrzegałam}.', 'From that distance I (f.) could barely make him out.']] }],
    ['postrzec', 'po-|strzec', 'to perceive', null, 'strzec', { p: '(faded)' }],
    ['spostrzec', 's-|po-|strzec', 'to notice, spot; (się) to realise', 'PFX:z', 'postrzec', { p: '(faded)', s: 'notice, spot', ipf: 'spostrzegać',
      ex: [['{Spostrzegła|Dostrzegła} błąd dopiero po godzinie.', 'She only spotted the mistake after an hour.']] }],
    ['spostrzeżenie', 's-|po-|strzeż|-enie', 'observation', 'NOM:vn', 'spostrzec', {
      ex: [['Podzieliła się z nami swoimi {spostrzeżeniami}.', 'She shared her observations with us.']] }],
    ['spostrzegawczy', 's-|po-|strzeg|-awczy', 'observant', null, 'spostrzegać', { pos: 'adj', fm: 'to notice (impf.)' }],
    ['postrzegać', 'po-|strzeg|-ać', 'to perceive, see (as: jako)', 'PFX:po', 'postrzec', { p: '(faded)', s: 'perceive', asp: 'impf',
      ex: [['Jak {postrzegasz} swoją pracę?', 'How do you see your work? (to a friend)']] }],
    ['przestrzec', 'prze-|strzec', 'to warn (against: przed)', null, 'strzec', { p: '(faded)' }],
    ['przestrzegać', 'prze-|strzeg|-ać', 'to obey, observe (rules); to warn (against: przed)', 'PFX:prze', 'przestrzec', { p: '(faded)', s: 'obey (rules)', asp: 'impf',
      ex: [['Trzeba {przestrzegać} przepisów.', 'You have to obey the rules.']],
      n: 'Rules stand in the genitive, whoever is warned in the accusative: *Przestrzegałam go przed tym* (I warned him about it).' }],
    ['przestroga', 'prze-|strog|-a', 'warning, caution', 'NOM:zero', 'przestrzec', {
      ex: [['Niech to będzie dla ciebie {przestrogą|ostrzeżeniem}.', 'Let that be a warning to you. (to a friend)']] }],
    ['ostrzec', 'o-|strzec', 'to warn (of: przed)', 'PFX:o', 'strzec', { p: '(faded)', ipf: 'ostrzegać',
      ex: [['Nikt nas nie {ostrzegł|ostrzegał|przestrzegł|przestrzegał}.', 'Nobody warned us.']] }],
    ['ostrzeżenie', 'o-|strzeż|-enie', 'warning', 'NOM:vn', 'ostrzec', {
      ex: [['To było ostatnie {ostrzeżenie}.', 'That was the last warning.']] }],
    ['zastrzec', 'za-|strzec', 'to reserve (a right), stipulate; to block (a card)', 'PFX:za', 'strzec', { p: 'for keeps', s: 'reserve; block', ipf: 'zastrzegać',
      ex: [['Zgubiłam kartę i musiałam ją {zastrzec}.', 'I (f.) lost my card and had to block it.']],
      n: '*Wszelkie prawa zastrzeżone* = All rights reserved.' }],
    ['zastrzeżony', 'za-|strzeż|-ony', 'reserved; withheld (of a number)', 'PART:ny', 'zastrzec', {
      ex: [['Dzwonił ktoś z {zastrzeżonego} numeru.', 'Somebody rang from a withheld number.']] }],
    ['zastrzeżenie', 'za-|strzeż|-enie', 'reservation, objection', 'NOM:vn', 'zastrzec', {
      ex: [['Mam pewne {zastrzeżenia}.', 'I have certain reservations.']] }],
    ['straż', 'straż', 'guard, watch; (fire) brigade', null, null],
    ['strażak', 'straż|-ak', 'firefighter', 'SFX:agent', 'straż', {
      ex: [['{Strażacy} przyjechali po pięciu minutach.', 'The firefighters were there in five minutes.']] }],
    ['strażnik', 'straż|-nik', 'guard, warden', 'SFX:nik', 'straż', {
      ex: [['Przy bramie stał {strażnik|stróż}.', 'A guard stood at the gate.']] }],
    ['stróż', 'stróż', 'caretaker, watchman; (anioł stróż) guardian angel', null, null],
    ['ostrożny', 'o-|stroż|-ny', 'careful', 'ADJ:ny', null, { nobuild: true, gl: ['(faded)', 'guard', ''], lit: 'on one’s guard',
      ex: [['Bądź {ostrożna}, jest ślisko.', 'Be careful, it’s slippery. (to a woman you know well)']],
      n: '*Ostrożnie!* = Careful! Behind it stands an old *ostroża*, “watch, caution”, of the root of *stróż*.' }],
  ],
});

/* ══ Draw a line ══ */

PL.nest({
  id: 'kreslic', root: 'kreśl- · kres- · kresk-', gloss: 'draw a line', cue: 'kreślić',
  roots: { 'kreśl': 'draw a line', 'kres': 'line, limit' },
  intro: 'A *kreska* is a line, also the little one over *ś*, *ć* and *ó*. *Kreślić* is to draw lines. *Kres*, the end, feels like one of them today, the last line of all, but it was once a word of its own: German *Kreis*, a circle and its edge. To define something is to draw a line around it: *określić*. Latin *de-finire* is made of *finis*, the limit, just the same. And *podkreślić* is to underline, in a book and in an argument.',
  m: [
    ['kreślić', 'kreśl|-ić', 'to draw (lines, plans), sketch', null, null],
    ['kreska', 'kres|-ka', 'line, dash, stroke', null, null],
    ['kres', 'kres', 'end, limit', null, null],
    ['określić', 'o-|kreśl|-ić', 'to define, describe, determine', 'PFX:o', 'kreślić', { p: 'around', s: 'define', lit: 'draw a line around', ipf: 'określać',
      ex: [['Trudno {określić} jej wiek.', 'It’s hard to tell her age.']] }],
    ['określony', 'o-|kreśl|-ony', 'specific, certain, definite', 'PART:ny', 'określić', {
      ex: [['Masz jakiś {określony} cel?', 'Do you have a specific aim? (to a friend)']] }],
    ['określenie', 'o-|kreśl|-enie', 'term, expression', 'NOM:vn', 'określić', {
      ex: [['To dobre {określenie}.', 'That’s a good way of putting it.']] }],
    ['nieokreślony', 'nie-|o-|kreśl|-ony', 'indefinite, vague', 'ADJ:neg', 'określony', { gl: ['not', 'around', 'draw a line', '-ed'],
      ex: [['Wyjechał na czas {nieokreślony}.', 'He has gone away for an indefinite period.']],
      n: '*Umowa na czas nieokreślony* = a permanent contract.' }],
    ['okres', 'o-|kres', 'period, time', 'NOM:zero', 'określić', { lit: 'a line drawn around', via: ['what lies inside it'],
      ex: [['To był najtrudniejszy {okres} w moim życiu.', 'It was the hardest time of my life.']],
      n: 'In the 16th century an *okres* was still a stretch of land inside its limits. The rest it took over from the foreign word *period*, the monthly one too.' }],
    ['okresowy', 'o-|kres|-owy', 'periodic, temporary', 'ADJ:owy', 'okres', {
      ex: [['Kupiłam bilet {okresowy}.', 'I (f.) bought a season ticket.']] }],
    ['podkreślić', 'pod-|kreśl|-ić', 'to underline; to emphasise, stress', 'PFX:pod', 'kreślić', { p: 'under', s: 'underline; stress', ipf: 'podkreślać',
      ex: [['{Podkreśl} wszystkie czasowniki.', 'Underline all the verbs. (to a friend)']] }],
    ['skreślić', 's-|kreśl|-ić', 'to cross out', 'PFX:z', 'kreślić', { p: 'off', ipf: 'skreślać',
      ex: [['{Skreśl|Wykreśl} jego nazwisko z listy.', 'Cross his name off the list. (to a friend)']] }],
    ['wykreślić', 'wy-|kreśl|-ić', 'to cross out, delete; to plot (a curve)', 'PFX:wy', 'kreślić', { p: 'out', s: 'cross out; plot', ipf: 'wykreślać' }],
    ['wykres', 'wy-|kres', 'graph, chart', 'NOM:zero', 'wykreślić', {
      ex: [['Ten {wykres} pokazuje, jak rosły ceny.', 'This graph shows how prices rose.']] }],
    ['przekreślić', 'prze-|kreśl|-ić', 'to cross out, strike through; to ruin (a chance)', 'PFX:prze', 'kreślić', { p: 'across', s: 'strike through', ipf: 'przekreślać',
      ex: [['{Przekreśl|Skreśl|Wykreśl} to słowo i napisz je jeszcze raz.', 'Cross out this word and write it again. (to a friend)']] }],
    ['zakreślić', 'za-|kreśl|-ić', 'to mark, circle, highlight', 'PFX:za', 'kreślić', { p: 'over', s: 'mark, highlight', ipf: 'zakreślać',
      ex: [['{Zakreśl|Zaznacz} właściwą odpowiedź.', 'Circle the correct answer. (to a friend)']] }],
    ['zakres', 'za-|kres', 'range, scope', 'NOM:zero', 'zakreślić', { lit: 'what a line has been drawn round',
      ex: [['To nie należy do {zakresu} moich obowiązków.', 'That’s not part of my duties.']] }],
  ],
});

/* ══ Hook ══ */

PL.nest({
  id: 'czepic', root: 'czep-', gloss: 'hook, cling', cue: 'czepić',
  roots: { 'czep': 'hook' },
  intro: 'A burr on a sleeve: what is *przyczepione* hangs on, and to get rid of it is *odczepić*. *Czepiać się* is to cling, and in everyday speech to find fault with everything somebody does: *Nie czepiaj się!* (Stop nitpicking!).',
  m: [
    ['czepić', 'czep|-ić', 'to hook on; (się) to latch on, cling (to)', null, null],
    ['czepiać się', 'czep|-iać', 'to pick on, nitpick (informal); to cling (to)', null, 'czepić'],
    ['zaczepić', 'za-|czep|-ić', 'to hook on, catch (on: o); to accost', 'PFX:za', 'czepić', { p: 'to a place', s: 'hook on; accost', ipf: 'zaczepiać',
      ex: [['Na ulicy {zaczepił} mnie jakiś mężczyzna.', 'Some man accosted me in the street.']] }],
    ['zaczepka', 'za-|czep|-ka', 'taunt, provocation', 'NOM:ek', 'zaczepić', {
      ex: [['Nie reaguj na jego {zaczepki}.', 'Don’t react to his taunts. (to a friend)']] }],
    ['przyczepić', 'przy-|czep|-ić', 'to attach, fasten; (się) to stick, cling; to pick on (informal)', 'PFX:przy', 'czepić', { p: 'onto', s: 'attach', ipf: 'przyczepiać',
      ex: [['{Przyczep} kartkę do lodówki.', 'Stick the note on the fridge. (to a friend)']] }],
    ['przyczepa', 'przy-|czep|-a', 'trailer; (kempingowa) caravan', 'NOM:zero', 'przyczepić', {
      ex: [['Spędziliśmy wakacje w {przyczepie} kempingowej.', 'We spent our holidays in a caravan.']] }],
    ['odczepić', 'od-|czep|-ić', 'to detach, unhook; (się) to come off; to leave alone (informal)', 'PFX:od', 'czepić', { p: 'off', s: 'detach', ipf: 'odczepiać',
      ex: [['{Odczep} się ode mnie!', 'Leave me alone! (to a friend)']] }],
    ['uczepić się', 'u-|czep|-ić', 'to cling to, hang on to', 'PFX:u', 'czepić', { p: '(faded)', s: 'cling to',
      ex: [['Dziecko {uczepiło|czepiało|czepiło} się spódnicy matki.', 'The child clung to its mother’s skirt.']],
      n: 'With the genitive.' }],
    ['doczepić', 'do-|czep|-ić', 'to attach (in addition)', 'PFX:do', 'czepić', { p: 'extra', s: 'attach (extra)', ipf: 'doczepiać',
      ex: [['Do pociągu {doczepiono|przyczepiono} dwa wagony.', 'Two carriages were added to the train.']] }],
  ],
});

/* ══ Set, make stand ══ */

PL.nest({
  id: 'stanowic', root: 'stanow- · stanaw-', gloss: 'set, make stand', cue: 'stanowić',
  roots: { 'stanow': 'set', 'stanaw': 'set' },
  intro: '*Stanowić* belongs to *stan* and *stać*, and in Old Polish it was to set firmly, to build, to hold back. Alone it is now a stiff kind of *być*: *Kobiety stanowią połowę zespołu* (Women make up half the team). *Postanowić*, to decide, still sets something firmly. And *zastanowić się* was to come to a stop, before it was to stop and think.',
  m: [
    ['stanowić', 'stanow|-ić', 'to be, make up, constitute', null, null],
    ['postanowić', 'po-|stanow|-ić', 'to decide, resolve', 'PFX:po', 'stanowić', { p: 'done', s: 'decide', lit: 'set firmly', ipf: 'postanawiać',
      ex: [['{Postanowiłam|Zdecydowałam} rzucić palenie.', 'I (f.) have decided to give up smoking.']] }],
    ['postanowienie', 'po-|stanow|-ienie', 'decision, resolution', 'NOM:vn', 'postanowić', {
      ex: [['Jakie masz {postanowienia} noworoczne?', 'What are your New Year’s resolutions? (to a friend)']] }],
    ['zastanowić się', 'za-|stanow|-ić', 'to think over, consider (nad)', 'PFX:za', 'stanowić', { p: '(faded)', s: 'think over', lit: 'bring oneself to a stand', via: ['stop'], ipf: 'zastanawiać się',
      ex: [['Muszę się nad tym {zastanowić}.', 'I have to think it over.']],
      n: 'Once *zastanowić się* meant to stop. In 1935 a column on good Polish already called that out of date and asked for *zatrzymać się*.' }],
    ['zastanawiający', 'za-|stanaw|-iający', 'puzzling, curious', 'PART:acy', 'zastanawiać', { fm: 'to puzzle, make one think',
      ex: [['To {zastanawiające}, że nikt nic nie widział.', 'It’s curious that nobody saw anything.']] }],
    ['ustanowić', 'u-|stanow|-ić', 'to establish; to set (a record)', 'PFX:u', 'stanowić', { p: 'settled', s: 'establish', ipf: 'ustanawiać',
      ex: [['{Ustanowiła} nowy rekord świata.', 'She set a new world record.']] }],
    ['stanowczy', 'stanow|-czy', 'firm, decisive', null, 'stanowić', { pos: 'adj', n: '*Stanowczo za dużo* = far too much.' }],
  ],
});

/* What these mean without *się*; and two that mean something else than their perfectives with it */
PL.sie({
  without: {
    'zastanowić': 'to puzzle, make (someone) think', 'zetknąć': 'to bring together (with: z)',
  },
  with: {
    'zastanawiać': 'to wonder; to think over', 'skłaniać': 'to be inclined, lean (towards: do)',
  },
});
