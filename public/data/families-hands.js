/* ═══════════════════════════════════════════════════════════════
   data/families-hands.js — Seven families for the hands, and habit

   Gluing, fastening, pouring, sliding, cutting, turning: with these
   verbs the prefix says nearly everything, because the root is always
   the same small movement. And -wyknąć, where the only thing that
   moves is a habit.

   The same format as families.js.
   ═══════════════════════════════════════════════════════════════ */

/* ══ The verbs these families are built on ══ */

PL.verb('kleić', { m: 'to glue, stick; (się) to be sticky', asp: 'impf', cls: 'v-isz', pair: 'skleić',
  pres: 'kleję kleisz klei kleimy kleicie kleją', past: 'kleił kleiła kleiło kleili kleiły', imp: 'klej klejmy klejcie', vn: 'klejenie', pa: 'klejący', pp: 'klejony', ap: 'klejąc' });
PL.verb('piąć', { m: 'to stretch (old); (się) to climb (of plants, paths, prices)', asp: 'impf', cls: 'v-esz',
  pres: 'pnę pniesz pnie pniemy pniecie pną', past: 'piął pięła pięło pięli pięły', imp: 'pnij pnijmy pnijcie', vn: 'pięcie', pa: 'pnący', pp: 'pięty', ap: 'pnąc', lends: ['pp', 'imps', 'vn'] });
PL.verb('sypać', { m: 'to pour, sprinkle (something dry); to snow hard', asp: 'impf', cls: 'v-esz',
  pres: 'sypię sypiesz sypie sypiemy sypiecie sypią', past: 'sypał sypała sypało sypali sypały', imp: 'syp sypmy sypcie', vn: 'sypanie', pa: 'sypiący', pp: 'sypany', ap: 'sypiąc' });
PL.verb('sunąć', { m: 'to glide, slide along', asp: 'impf', cls: 'v-esz',
  pres: 'sunę suniesz sunie suniemy suniecie suną', past: 'sunął sunęła sunęło sunęli sunęły', imp: 'suń suńmy suńcie', vn: 'sunięcie', pa: 'sunący', pp: 'sunięty', ap: 'sunąc' });
PL.verb('suwać', { m: 'to slide, push (to and fro)', asp: 'impf', cls: 'v-am',
  pres: 'suwam suwasz suwa suwamy suwacie suwają', past: 'suwał suwała suwało suwali suwały', imp: 'suwaj suwajmy suwajcie', vn: 'suwanie', pa: 'suwający', pp: 'suwany', ap: 'suwając' });
PL.verb('kroić', { m: 'to cut, slice (with a knife)', asp: 'impf', cls: 'v-isz', pair: 'pokroić',
  pres: 'kroję kroisz kroi kroimy kroicie kroją', past: 'kroił kroiła kroiło kroili kroiły', imp: 'krój krójmy krójcie', vn: 'krojenie', pa: 'krojący', pp: 'krojony', ap: 'krojąc' });
PL.verb('krajać', { m: 'to cut, slice (less common)', asp: 'impf', cls: 'v-esz',
  pres: 'kraję krajesz kraje krajemy krajecie krają', past: 'krajał krajała krajało krajali krajały', imp: 'kraj krajmy krajcie', vn: 'krajanie', pa: 'krający', pp: 'krajany', ap: 'krając' });
PL.verb('kręcić', { m: 'to turn, twist; to shoot (a film); (się) to spin, go round', asp: 'impf', cls: 'v-isz',
  pres: 'kręcę kręcisz kręci kręcimy kręcicie kręcą', past: 'kręcił kręciła kręciło kręcili kręciły', imp: 'kręć kręćmy kręćcie', vn: 'kręcenie', pa: 'kręcący', pp: 'kręcony', ap: 'kręcąc' });
PL.verb('wyknąć', { m: 'to be used to (only in prefixed verbs: przywyknąć…)', asp: 'pf', hidden: 'bound', cls: 'v-esz',
  pres: 'wyknę wykniesz wyknie wykniemy wykniecie wykną', past: 'wykł wykła wykło wykli wykły', imp: 'wyknij wyknijmy wyknijcie', vn: 'wyknięcie' });
PL.verb('zwyczaić', { m: 'to make used to (only in prefixed verbs: przyzwyczaić…)', asp: 'pf', hidden: 'bound', cls: 'v-isz',
  pres: 'zwyczaję zwyczaisz zwyczai zwyczaimy zwyczaicie zwyczają', past: 'zwyczaił zwyczaiła zwyczaiło zwyczaili zwyczaiły', imp: 'zwyczaj zwyczajmy zwyczajcie', vn: 'zwyczajenie', pp: 'zwyczajony' });

PL.sie({
  without: {
    'rozkleić': 'to unstick; to put up (posters)',
    'posunąć': 'to push forward, move on',
  },
  with: {
    'odkleić': 'to come off, come unstuck',
    'wkręcić': 'to get hooked (on something, informal)',
    'wykręcić': 'to wriggle out (of something)',
    'rozkręcić': 'to get going, liven up',
    'przesunąć': 'to move over',
    'przysunąć': 'to move closer',
    'wsunąć': 'to slip in',
    'nasunąć': 'to come to mind',
    'zsunąć': 'to slide off',
    'rozsypać': 'to spill, go everywhere',
    'posypać': 'to come thick and fast; to fall to pieces (informal)',
  },
});

/* ══ Glue ══ */

PL.nest({
  id: 'kleic', root: 'klej- · kle-', gloss: 'glue, stick', cue: 'kleić',
  roots: { 'klej': 'glue', 'kle': 'glue' },
  intro: 'What you can do with glue is what you can do with almost anything: stick it on (*przykleić*), in (*wkleić*), together (*skleić*), shut (*zakleić*), and peel it off again (*odkleić*). On a computer *wklej* is “paste”, and English *paste* is glue too.',
  m: [
    ['kleić', 'kle|-ić', 'to glue, stick; (się) to be sticky', null, null, { n: '*Ciasto się klei* = the dough is sticky. *Oczy mi się kleją* = I can hardly keep my eyes open (“my eyes are sticking”).' }],
    ['klej', 'klej', 'glue', null, null],
    ['przykleić', 'przy-|kle|-ić', 'to stick on, glue on', 'PFX:przy', 'kleić', { p: 'onto', ipf: 'przyklejać',
      ex: [['Kto {przykleił|przylepił} gumę do krzesła?', 'Who stuck chewing gum to the chair?']] }],
    ['odkleić', 'od-|kle|-ić', 'to unstick, peel off', 'PFX:od', 'kleić', { p: 'off', ipf: 'odklejać',
      ex: [['Etykieta się {odkleiła}.', 'The label has come off.']],
      n: '*odklejony* (“come unstuck”) is slang for somebody who has lost touch with reality.' }],
    ['skleić', 's-|kle|-ić', 'to glue together', 'PFX:z', 'kleić', { p: 'together', ipf: 'sklejać',
      ex: [['Da się {skleić|posklejać} ten wazon?', 'Can this vase be glued back together?']] }],
    ['nakleić', 'na-|kle|-ić', 'to stick on (a stamp, a label)', 'PFX:na', 'kleić', { p: 'onto', s: 'stick on (a stamp)', ipf: 'naklejać',
      ex: [['{Naklej|Przyklej} znaczek w prawym górnym rogu.', 'Stick the stamp in the top right-hand corner.']] }],
    ['zakleić', 'za-|kle|-ić', 'to seal, tape over', 'PFX:za', 'kleić', { p: 'shut', ipf: 'zaklejać',
      ex: [['{Zakleiłam} kopertę i zapomniałam włożyć list.', 'I (f.) sealed the envelope and forgot to put the letter in.']] }],
    ['wkleić', 'w-|kle|-ić', 'to paste in', 'PFX:w', 'kleić', { p: 'in', ipf: 'wklejać',
      ex: [['Skopiuj ten link i {wklej} go tutaj.', 'Copy this link and paste it here.']],
      n: 'On a Polish screen: *wytnij* (cut), *kopiuj* (copy), *wklej* (paste).' }],
    ['rozkleić się', 'roz-|kle|-ić', 'to come apart (what was glued); to go to pieces (informal)', 'PFX:roz', 'kleić', { p: 'apart', s: 'come apart', ipf: 'rozklejać się',
      ex: [['Buty mi się {rozkleiły}.', 'My shoes have come apart.']],
      n: 'People do it too: *Rozkleiłam się na tym filmie* = that film had me in tears (a woman speaking).' }],
    ['okleić', 'o-|kle|-ić', 'to cover (with stickers, with paper)', 'PFX:o', 'kleić', { p: 'all over', s: 'cover (with stickers)', ipf: 'oklejać',
      ex: [['Syn {okleił|obkleił|zakleił|wykleił} cały laptop naklejkami.', 'My son has covered his whole laptop with stickers.']] }],
    ['naklejka', 'na-|klej|-ka', 'sticker', 'NOM:ek', 'nakleić', {
      ex: [['Brakuje mi już tylko dwóch {naklejek}.', 'I only need two more stickers.']] }],
    ['sklejka', 's-|klej|-ka', 'plywood', 'NOM:ek', 'skleić', { lit: 'something glued together',
      ex: [['Półki są ze {sklejki}.', 'The shelves are made of plywood.']],
      n: 'Thin sheets of wood, glued one on top of the other.' }],
    ['klejący', 'klej|-ący', 'sticky, adhesive', 'PART:acy', 'kleić', { lit: 'that glues',
      ex: [['Masz taśmę {klejącą}?', 'Have you got any sticky tape?']],
      n: '*taśma klejąca* = sticky tape, the tape that glues.' }],
    ['kleisty', 'kle|-isty', 'sticky, gooey', 'ADJ:aty', 'klej', {
      ex: [['Do sushi potrzebny jest {kleisty|klejący} ryż.', 'For sushi you need sticky rice.']] }],
  ],
});

/* ══ Fastening: belts, buttons, clips ══ */

PL.nest({
  id: 'piac', root: 'pią- · pin- · pn-', gloss: 'stretch, fasten', cue: 'piąć',
  roots: { 'pią': 'stretch, fasten', 'pię': 'stretch, fasten', 'pin': 'stretch, fasten', 'pon': 'something stretched' },
  intro: 'The root once meant “stretch”. What is stretched tight holds, so these verbs do up and undo belts, buttons, clips and plugs. The future hides the root almost completely: *zapnę, zapniesz*. And whoever stretches upwards climbs: *wspiąć się*.',
  m: [
    ['piąć się', 'pią|-ć', 'to climb (of plants, paths, prices)', null, null, { n: '*Bluszcz pnie się po murze* = the ivy is climbing up the wall.' }],
    ['zapiąć', 'za-|pią|-ć', 'to do up, fasten', 'PFX:za', 'piąć', { p: 'shut', ipf: 'zapinać',
      ex: [['Proszę {zapiąć|zapinać} pasy.', 'Please fasten your seat belts.']],
      n: '*zapięte na ostatni guzik* = ready down to the last detail (“done up to the last button”).' }],
    ['rozpiąć', 'roz-|pią|-ć', 'to undo, unbutton, unzip', 'PFX:roz', 'piąć', { p: 'un-', ipf: 'rozpinać',
      ex: [['{Rozepnij|Odepnij} kurtkę, gorąco tu.', 'Undo your jacket, it’s hot in here.']] }],
    ['przypiąć', 'przy-|pią|-ć', 'to pin on; to chain up (a bike)', 'PFX:przy', 'piąć', { p: 'onto', ipf: 'przypinać',
      ex: [['Nie {przypięłam|zapięłam} roweru i ktoś go ukradł.', 'I (f.) didn’t lock my bike up and somebody stole it.']] }],
    ['odpiąć', 'od-|pią|-ć', 'to unfasten, unclip', 'PFX:od', 'piąć', { p: 'off', ipf: 'odpinać',
      ex: [['Kiedy samolot wylądował, wszyscy {odpięli|rozpięli} pasy.', 'When the plane had landed, everybody undid their seat belts.']] }],
    ['spiąć', 's-|pią|-ć', 'to clip together, tie back (hair)', 'PFX:z', 'piąć', { p: 'together', ipf: 'spinać',
      ex: [['{Zepnij} te kartki spinaczem.', 'Clip these sheets together with a paper clip.']],
      n: 'Somebody who is *spięty* (“clipped together”) is tense.' }],
    ['podpiąć', 'pod-|pią|-ć', 'to hook up, plug in (informal)', 'PFX:pod', 'piąć', { p: 'up to', ipf: 'podpinać',
      ex: [['Możesz {podpiąć|podłączyć|wpiąć} telefon do komputera?', 'Can you hook the phone up to the computer?']] }],
    ['wpiąć', 'w-|pią|-ć', 'to pin in, clip in', 'PFX:w', 'piąć', { p: 'in', ipf: 'wpinać',
      ex: [['{Wpięła|Wsunęła|Włożyła|Wplotła} kwiat we włosy.', 'She put a flower in her hair.']] }],
    ['dopiąć', 'do-|pią|-ć', 'to manage to do up; to get (something) settled', 'PFX:do', 'piąć', { p: 'to the end', s: 'manage to do up', ipf: 'dopinać',
      ex: [['Po świętach nie mogę {dopiąć|zapiąć} spodni.', 'After Christmas I can’t do my trousers up.']],
      n: '*dopiąć swego* = to get one’s way in the end.' }],
    ['napiąć', 'na-|pią|-ć', 'to tighten, tense', 'PFX:na', 'piąć', { p: 'onto', lit: 'stretch onto (a bow, a drum)', ipf: 'napinać',
      ex: [['Kot {napiął|spiął|naprężył} mięśnie i skoczył.', 'The cat tensed its muscles and jumped.']] }],
    ['wspiąć się', 'ws-|pią|-ć', 'to climb up', 'PFX:wz', 'piąć', { p: 'up', lit: 'stretch upwards', ipf: 'wspinać się',
      ex: [['W weekend {wspięliśmy|wspinaliśmy|pięliśmy} się na Giewont.', 'At the weekend we climbed Giewont.']],
      n: 'Giewont is the mountain above Zakopane. From the town it looks like a sleeping knight.' }],
    ['napięcie', 'na-|pię|-cie', 'tension; voltage', 'NOM:vn', 'napiąć', {
      ex: [['{Napięcie} rosło z każdą minutą meczu.', 'The tension grew with every minute of the match.']],
      n: '*Wysokie napięcie* on a grey box in the street = high voltage.' }],
    ['zapięcie', 'za-|pię|-cie', 'fastener, clasp; bike lock', 'NOM:vn', 'zapiąć', {
      ex: [['{Zapięcie} naszyjnika się zepsuło.', 'The clasp of the necklace is broken.']] }],
    ['spięcie', 's-|pię|-cie', 'short circuit; clash (between people)', 'NOM:vn', 'spiąć', {
      ex: [['Przyczyną pożaru było {spięcie|zwarcie} w instalacji.', 'The fire was caused by a short circuit in the wiring.']] }],
    ['spinacz', 's-|pin|-acz', 'paper clip', 'SFX:tool', 'spinać', { g: 'm3',
      ex: [['Masz może {spinacz}?', 'Do you happen to have a paper clip?']] }],
    ['spinka', 's-|pin|-ka', 'hair clip; cufflink', 'NOM:ek', 'spinać', {
      ex: [['Zgubiłam {spinkę} do włosów.', 'I (f.) have lost my hair clip.']] }],
    ['wspinaczka', 'ws-|pin|-aczka', 'climbing (the sport)', 'NOM:ek', 'wspinać się', { fm: 'to climb (impf.)', gl: ['up', 'stretch, fasten', '…-ing'],
      ex: [['W soboty chodzę na {wspinaczkę|wspinanie}.', 'On Saturdays I go climbing.']] }],
    ['napięty', 'na-|pię|-ty', 'tense; tight (a schedule)', 'PART:ny', 'napiąć', {
      ex: [['Mam w tym tygodniu {napięty} grafik.', 'I have a tight schedule this week.']] }],
    ['rozpiętość', 'roz-|pię|-t|-ość', 'span; range', 'SFX:osc', 'rozpięty', { p: 'apart', fm: 'stretched out; unfastened', gl: ['apart', 'stretch, fasten', '…-ed', '-ness'], lit: 'how far a thing is stretched apart',
      ex: [['{Rozpiętość} skrzydeł bociana może przekraczać dwa metry.', 'The wingspan of a stork can be more than two metres.']] }],
    ['opona', 'o-|pon|-a', 'tyre', 'NOM:zero', 'opiąć', { fm: 'to fit tightly round', p: 'around', nobuild: true, lit: 'something stretched round',
      ex: [['Trzeba zmienić {opony} na zimowe.', 'It’s time to change to winter tyres.']],
      n: 'Once it was a curtain, and in Czech it still is: *opona* is what goes up in a theatre. The Polish one is stretched round a wheel.' }],
    ['przepona', 'prze-|pon|-a', 'diaphragm', 'NOM:zero', 'piąć', { p: 'across', nobuild: true, lit: 'something stretched across',
      ex: [['Oddychaj {przeponą}!', 'Breathe from your diaphragm!']],
      n: 'The muscle stretched across the body between the chest and the belly.' }],
  ],
});

/* ══ Pouring what is dry ══ */

PL.nest({
  id: 'sypac', root: 'syp- · sp-', gloss: 'pour (something dry)', cue: 'sypać',
  roots: { 'syp': 'pour', 'sp': 'pour' },
  intro: 'Polish has two verbs for pouring. *Lać* is for what is wet, *sypać* for what is dry and loose: sugar, flour, sand, snow. The imperfectives end in *-sypywać*. (The *syp-* of *sypialnia*, a bedroom, is another one: that is sleep.)',
  m: [
    ['sypać', 'syp|-ać', 'to pour, sprinkle (something dry); to snow hard', null, null, { s: 'pour (something dry)', n: '*Ale sypie!* = look at that snow!' }],
    ['wsypać', 'w-|syp|-ać', 'to pour in (something dry)', 'PFX:w', 'sypać', { p: 'in', ipf: 'wsypywać',
      ex: [['{Wsyp|Przesyp|Wysyp|Nasyp} mąkę do miski.', 'Pour the flour into a bowl.']],
      n: '*wsypać kogoś* (informal) = to give somebody away, tell on them.' }],
    ['wysypać', 'wy-|syp|-ać', 'to spill, empty out (something dry)', 'PFX:wy', 'sypać', { p: 'out', ipf: 'wysypywać',
      ex: [['{Wysypałam|Rozsypałam} cukier na podłogę.', 'I (f.) spilled sugar on the floor.']],
      n: '*Program się wysypał* (informal) = the program has crashed.' }],
    ['nasypać', 'na-|syp|-ać', 'to pour, put out (some food, some sugar)', 'PFX:na', 'sypać', { p: 'full', s: 'pour out (some)', ipf: 'nasypywać',
      ex: [['{Nasyp|Wsyp|Dosyp|Sypnij|Podsyp} kotu karmy, jest głodny.', 'Give the cat some food, he’s hungry.']] }],
    ['dosypać', 'do-|syp|-ać', 'to add (some more of something dry)', 'PFX:do', 'sypać', { p: 'extra', s: 'add (some more)', ipf: 'dosypywać',
      ex: [['{Dosyp|Wsyp|Podsyp|Sypnij} trochę mąki, ciasto się klei.', 'Add a little flour, the dough is sticky.']] }],
    ['przesypać', 'prze-|syp|-ać', 'to pour over (into something else)', 'PFX:prze', 'sypać', { p: 'across', ipf: 'przesypywać',
      ex: [['{Przesyp|Wsyp|Wysyp} ryż z torebki do słoika.', 'Pour the rice from the bag into a jar.']] }],
    ['posypać', 'po-|syp|-ać', 'to sprinkle', 'PFX:po', 'sypać', { p: 'over', ipf: 'posypywać',
      ex: [['Na koniec {posyp|obsyp} makaron serem.', 'Finally, sprinkle the pasta with cheese.']],
      n: 'What you sprinkle with stands in the instrumental: *posypać cukrem*. And *Wszystko się posypało* (informal) = it all fell to pieces.' }],
    ['zasypać', 'za-|syp|-ać', 'to bury (under snow, sand); to fill in (a hole)', 'PFX:za', 'sypać', { p: 'over', s: 'bury', ipf: 'zasypywać',
      ex: [['Śnieg {zasypał|przysypał} drogę do wioski.', 'Snow has buried the road to the village.']],
      n: '*zasypać kogoś pytaniami* = to bombard somebody with questions.' }],
    ['rozsypać', 'roz-|syp|-ać', 'to spill, scatter', 'PFX:roz', 'sypać', { p: 'apart', ipf: 'rozsypywać',
      ex: [['Worek pękł i ziemniaki się {rozsypały|wysypały|posypały}.', 'The sack burst and the potatoes went everywhere.']] }],
    ['obsypać', 'ob-|syp|-ać', 'to shower (somebody with something)', 'PFX:o', 'sypać', { p: 'all over', s: 'shower (with)', ipf: 'obsypywać',
      ex: [['Po ślubie goście {obsypali|posypali|obsypywali} młodą parę ryżem.', 'After the wedding the guests showered the couple with rice.']] }],
    ['zsypać', 'z-|syp|-ać', 'to tip down, pour together', 'PFX:z', 'sypać', { p: 'down', ipf: 'zsypywać' }],
    ['nasyp', 'na-|syp', 'embankment', 'NOM:zero', 'nasypać', { p: 'onto', lit: 'what has been heaped up',
      ex: [['Tory biegną po wysokim {nasypie}.', 'The tracks run along a high embankment.']] }],
    ['wysypka', 'wy-|syp|-ka', 'rash (on the skin)', 'NOM:ek', 'wysypać', { lit: 'an outpouring',
      ex: [['Po truskawkach dostaję {wysypki}.', 'Strawberries bring me out in a rash.']] }],
    ['wysypisko', 'wy-|syp|-isko', 'rubbish dump', 'SFX:isko', 'wysypać', {
      ex: [['Stary telewizor wylądował na {wysypisku}.', 'The old television ended up on the rubbish dump.']] }],
    ['zsyp', 'z-|syp', 'rubbish chute', 'NOM:zero', 'zsypać', {
      ex: [['W starych blokach śmieci wyrzuca się do {zsypu}.', 'In old blocks of flats you throw your rubbish down a chute.']] }],
    ['posypka', 'po-|syp|-ka', 'sprinkles (on a cake)', 'NOM:ek', 'posypać', {
      ex: [['Lody z {posypką} czy bez?', 'Ice cream with sprinkles or without?']] }],
    ['zaspa', 'za-|sp|-a', 'snowdrift', 'NOM:zero', 'zasypać', { trap: 'oversleeping', lit: 'what buries things',
      ex: [['Samochód utknął w {zaspie}.', 'The car got stuck in a snowdrift.']],
      n: 'The root has lost its vowel: *syp-* is down to *sp-*. It has nothing to do with *zaspać*, to oversleep.' }],
  ],
});

/* ══ Sliding and pushing ══ */

PL.nest({
  id: 'sunac', root: 'su- · suw-', gloss: 'slide, push', cue: 'sunąć',
  roots: { 'su': 'slide, push', 'suw': 'slide, push' },
  intro: 'Moving a thing without lifting it. Perfective *-sunąć* is one push, imperfective *-suwać* goes on. The prefix gives the direction: closer (*przysunąć*), away (*odsunąć*), in (*wsunąć*), out (*wysunąć*). Appointments can be pushed about just like chairs.',
  m: [
    ['sunąć', 'su|-nąć', 'to glide, slide along', null, null],
    ['suwać', 'suw|-ać', 'to slide, push (to and fro)', null, null],
    ['usunąć', 'u-|su|-nąć', 'to remove, delete', 'PFX:u', 'sunąć', { p: 'away', ipf: 'usuwać',
      ex: [['{Usunęłam|Skasowałam} to zdjęcie przez pomyłkę.', 'I (f.) deleted that photo by mistake.']],
      n: '*Usuń* on a Polish screen is “Delete”. A dentist can do it to a tooth: *usunąć ząb*.' }],
    ['odsunąć', 'od-|su|-nąć', 'to move away, push aside', 'PFX:od', 'sunąć', { p: 'away', ipf: 'odsuwać',
      ex: [['Proszę {odsunąć} się od drzwi.', 'Please stand back from the door.']] }],
    ['przysunąć', 'przy-|su|-nąć', 'to move closer, pull up (a chair)', 'PFX:przy', 'sunąć', { p: 'close', s: 'move closer', ipf: 'przysuwać',
      ex: [['{Przysuń|Dosuń|Podsuń} krzesło do stołu.', 'Pull your chair up to the table.']] }],
    ['przesunąć', 'prze-|su|-nąć', 'to shift, move; to reschedule (a meeting)', 'PFX:prze', 'sunąć', { p: 'across', ipf: 'przesuwać',
      ex: [['Możemy {przesunąć|przełożyć|przenieść} spotkanie na piątek?', 'Can we move the meeting to Friday?']] }],
    ['wsunąć', 'w-|su|-nąć', 'to slip in, slide in', 'PFX:w', 'sunąć', { p: 'in', ipf: 'wsuwać',
      ex: [['{Wsunęła|Włożyła} list do koperty.', 'She slipped the letter into an envelope.']],
      n: 'Also “to polish off” (informal): *Wsunął całą pizzę* = he put away a whole pizza.' }],
    ['wysunąć', 'wy-|su|-nąć', 'to pull out, slide out; to put forward', 'PFX:wy', 'sunąć', { p: 'out', s: 'slide out', ipf: 'wysuwać',
      ex: [['{Wysuń|Wyciągnij|Otwórz|Odsuń} dolną szufladę.', 'Pull out the bottom drawer.']],
      n: '*wysunąć propozycję* = to put forward a proposal: ideas slide out like drawers.' }],
    ['zasunąć', 'za-|su|-nąć', 'to draw (curtains), slide shut', 'PFX:za', 'sunąć', { p: 'shut', s: 'draw, slide shut', ipf: 'zasuwać',
      ex: [['{Zasuń|Zasłoń|Zaciągnij|Zsuń} zasłony, słońce świeci mi w oczy.', 'Draw the curtains, the sun is in my eyes.']],
      n: '*zasuwać* is also slang for working flat out: *Zasuwam od rana do wieczora*.' }],
    ['rozsunąć', 'roz-|su|-nąć', 'to pull apart, open (curtains)', 'PFX:roz', 'sunąć', { p: 'apart', ipf: 'rozsuwać',
      ex: [['{Rozsuń|Odsuń|Odsłoń} zasłony, już dziewiąta!', 'Open the curtains, it’s nine already!']] }],
    ['posunąć się', 'po-|su|-nąć', 'to move up, shift along; to make progress', 'PFX:po', 'sunąć', { p: 'along', s: 'move up, shift along', ipf: 'posuwać się',
      ex: [['{Posuń|Przesuń|Odsuń|Usuń} się trochę, chcę usiąść.', 'Move up a bit, I want to sit down.']],
      n: '*Posunął się za daleko* = he went too far.' }],
    ['podsunąć', 'pod-|su|-nąć', 'to push up to (somebody); to suggest', 'PFX:pod', 'sunąć', { p: 'up to', s: 'push up to; suggest', ipf: 'podsuwać',
      ex: [['Kto ci {podsunął|nasunął} ten pomysł?', 'Who put that idea into your head?']] }],
    ['nasunąć', 'na-|su|-nąć', 'to pull over (one’s ears, one’s eyes)', 'PFX:na', 'sunąć', { p: 'onto', s: 'pull over', ipf: 'nasuwać',
      ex: [['{Nasunął|Naciągnął|Zsunął|Wsunął} czapkę na uszy.', 'He pulled his cap down over his ears.']],
      n: '*Nasuwa się pytanie…* = a question comes up: it slides in front of you.' }],
    ['zsunąć', 'z-|su|-nąć', 'to slide down, slip off; to push together (tables)', 'PFX:z', 'sunąć', { p: 'down', s: 'slide down', ipf: 'zsuwać',
      ex: [['Kołdra {zsunęła|osunęła|ześlizgnęła|obsunęła} się z łóżka.', 'The duvet has slid off the bed.']] }],
    ['osunąć się', 'o-|su|-nąć', 'to slump, sink down; to slip (of earth)', 'PFX:o', 'sunąć', { p: 'down', s: 'slump', ipf: 'osuwać się',
      ex: [['Zemdlała i {osunęła|zsunęła|obsunęła} się na podłogę.', 'She fainted and sank to the floor.']] }],
    ['posunięcie', 'po-|su|-nię|-cie', 'move, step (in a game, in a plan)', 'NOM:vn', 'posunąć się', { gl: ['along', 'push', '', '(noun)'],
      ex: [['To było sprytne {posunięcie}.', 'That was a clever move.']] }],
    ['przesunięcie', 'prze-|su|-nię|-cie', 'shift; change of date', 'NOM:vn', 'przesunąć', { gl: ['across', 'push', '', '(noun)'],
      ex: [['Przepraszamy za {przesunięcie} terminu.', 'We apologise for the change of date.']] }],
    ['zasuwa', 'za-|suw|-a', 'bolt (on a door)', 'NOM:zero', 'zasuwać', {
      ex: [['Zamknij drzwi na {zasuwę|zasuwkę}.', 'Bolt the door.']] }],
    ['suwak', 'suw|-ak', 'zip, zip fastener; slider', 'SFX:tool', 'suwać', { g: 'm3',
      ex: [['{Suwak|Zamek} w kurtce się zaciął.', 'The zip on the jacket is stuck.']] }],
    ['osuwisko', 'o-|suw|-isko', 'landslide', 'SFX:isko', 'osuwać się', { fm: 'to slip, slide down (impf.)',
      ex: [['{Osuwisko} zniszczyło drogę.', 'A landslide has destroyed the road.']] }],
  ],
});

/* ══ Cutting with a knife ══ */

PL.nest({
  id: 'kroic', root: 'kro- · krój · kraj- · kraw-', gloss: 'cut (with a knife)', cue: 'kroić',
  roots: { 'kro': 'cut', 'krój': 'a cut', 'kraj': 'cut', 'kraw': 'cut', 'kra': 'country' },
  intro: 'Cutting bread and onions with a knife, and cloth for clothes. (Hair, paper and trees belong to *ciąć*.) The old twin *krajać* is much rarer today, but it has relatives: the tailor (*krawiec*) is a cutter, and a country (*kraj*) began as an edge.',
  m: [
    ['kroić', 'kro|-ić', 'to cut, slice (with a knife)', null, null],
    ['krajać', 'kraj|-ać', 'to cut, slice (less common)', null, null, { n: '*Serce mi się kraje* = it breaks my heart (“my heart is being sliced”).' }],
    ['pokroić', 'po-|kro|-ić', 'to cut up, slice up', 'PFX:po', 'kroić', { p: 'to pieces',
      ex: [['{Pokrój|Potnij|Pokraj} cebulę w kostkę.', 'Dice the onion.']],
      n: '*pokroić w kostkę* = to cut into cubes, *w plasterki* = into slices.' }],
    ['ukroić', 'u-|kro|-ić', 'to cut off (a slice)', 'PFX:u', 'kroić', { p: 'away', s: 'cut off (a slice)',
      ex: [['{Ukroić|Odkroić|Ukrajać} ci kawałek ciasta?', 'Shall I cut you a piece of cake?']] }],
    ['przekroić', 'prze-|kro|-ić', 'to cut in two, cut through', 'PFX:prze', 'kroić', { p: 'through', s: 'cut in two',
      ex: [['{Przekrój|Przetnij|Rozkrój|Pokrój|Przekraj} bułkę na pół.', 'Cut the roll in half.']] }],
    ['wykroić', 'wy-|kro|-ić', 'to cut out', 'PFX:wy', 'kroić', { p: 'out', ipf: 'wykrawać',
      ex: [['Foremką {wykrój|wytnij|wykrawaj|wycinaj} z ciasta gwiazdki.', 'Cut stars out of the dough with a cutter.']] }],
    ['krój', 'krój', 'cut (of clothes); typeface', 'NOM:zero', 'kroić', {
      ex: [['Ta sukienka ma ładny {krój}.', 'This dress has a nice cut.']],
      n: '*krój pisma* is a typeface, the cut of the letters.' }],
    ['przekrój', 'prze-|krój', 'cross-section', 'NOM:zero', 'przekroić', { lit: 'a cutting-through',
      ex: [['Na rysunku widać {przekrój} serca.', 'The drawing shows a cross-section of the heart.']] }],
    ['krawiec', 'kraw|-iec', 'tailor', 'SFX:agent', 'krajać', { trap: 'necktie', lit: 'cutter',
      ex: [['Oddałem spodnie do {krawca|krawcowej}.', 'I (m.) took my trousers to the tailor.']],
      n: 'A *krawat* (tie) is no relative, though a tailor may sell you one: it is named after the Croats.' }],
    ['krawcowa', 'kraw|-c|-owa', 'dressmaker, seamstress', 'SFX:fem', 'krawiec', { gl: ['cut', 'one who', 'female'],
      ex: [['{Krawcowa} skróciła mi sukienkę.', 'The dressmaker took up my dress.']] }],
    ['kraj', 'kraj', 'country', 'NOM:zero', 'krajać', { nobuild: true, gl: ['cut'], lit: 'where it is cut off: the edge', via: ['border', 'the land inside the border'],
      ex: [['Z jakiego {kraju} pochodzisz?', 'What country do you come from?']],
      n: 'In the oldest texts *kraj* is the edge, the border. That an edge is a cut is what most scholars think, though not all.' }],
    ['skraj', 's-|kraj', 'edge (of a forest, of a town)', null, null, { gl: ['off', 'edge'], n: 'Here the old meaning of *kraj* lives on: *na skraju lasu* = at the edge of the forest.' }],
    ['krajowy', 'kraj|-owy', 'domestic, national', 'ADJ:owy', 'kraj', { gl: ['country', 'of …'],
      ex: [['Loty {krajowe} odbywają się z drugiego terminalu.', 'Domestic flights leave from the second terminal.']] }],
    ['krajobraz', 'kraj|obraz', 'landscape, scenery', 'CMP:compound', 'kraj', { gl: ['country', 'picture'], lit: 'land-picture', n: 'Nothing joins the two here: the *o* is the first letter of *obraz*.',
      ex: [['Za oknem pociągu zmieniał się {krajobraz}.', 'Outside the train window the landscape was changing.']] }],
    ['kraina', 'kra|-ina', 'land, region', 'SFX:ina', 'kraj', { gl: ['country', 'land'],
      ex: [['Czytałaś „Alicję w {Krainie} Czarów”?', 'Have you read “Alice in Wonderland”? (to a woman)']],
      n: 'The word for lands in stories: *Kraina Czarów* is Wonderland.' }],
    ['skrawek', 's-|kraw|-ek', 'scrap, shred', 'NOM:ek', 'skrawać', { p: 'off', fm: 'to shave off, cut off in thin layers', lit: 'a bit cut off',
      ex: [['Zapisała numer na {skrawku} papieru.', 'She wrote the number down on a scrap of paper.']] }],
  ],
});

/* ══ Turning and twisting ══ */

PL.nest({
  id: 'krecic', root: 'kręc- · kręt-', gloss: 'turn, twist', cue: 'kręcić',
  roots: { 'kręc': 'turn, twist', 'kręt': 'a turn' },
  intro: 'Taps, lids, screws, keys, films, and the truth: all of them can be turned. *Za-* turns shut and *od-* turns open, *w-* goes in and *wy-* comes out. And somebody who twists the truth is a *krętacz*.',
  m: [
    ['kręcić', 'kręc|-ić', 'to turn, twist; to shoot (a film)', null, null, { n: '*Kręci mi się w głowie* = I feel dizzy (“it is spinning in my head”). *Nie kręć!* = Don’t fib!' }],
    ['wkręcić', 'w-|kręc|-ić', 'to screw in', 'PFX:w', 'kręcić', { p: 'in', ipf: 'wkręcać',
      ex: [['Kto {wkręci|przykręci|zakręci} nową żarówkę?', 'Who’ll put the new light bulb in?']],
      n: '*Wkręcasz mnie!* (informal) = You’re having me on! And *wkręcić się w serial* is to get hooked on a series.' }],
    ['wykręcić', 'wy-|kręc|-ić', 'to unscrew, take out; to wring out', 'PFX:wy', 'kręcić', { p: 'out', s: 'unscrew, take out', ipf: 'wykręcać',
      ex: [['{Wykręć|Odkręć} żarówkę, bo się przepaliła.', 'Take the light bulb out, it’s gone.']],
      n: '*wykręcić numer* = to dial a number, from the days when a telephone had a dial to turn.' }],
    ['przykręcić', 'przy-|kręc|-ić', 'to screw on; to turn down (the gas)', 'PFX:przy', 'kręcić', { p: 'onto', s: 'screw on', ipf: 'przykręcać',
      ex: [['Trzeba {przykręcić|dokręcić} półkę do ściany.', 'The shelf has to be screwed to the wall.']] }],
    ['odkręcić', 'od-|kręc|-ić', 'to unscrew; to turn on (a tap)', 'PFX:od', 'kręcić', { p: 'un-', s: 'unscrew', ipf: 'odkręcać',
      ex: [['Nie mogę {odkręcić|otworzyć} tego słoika.', 'I can’t get this jar open.']],
      n: '*odkręcić wodę* = to turn the water on, *zakręcić wodę* = to turn it off.' }],
    ['zakręcić', 'za-|kręc|-ić', 'to turn off (a tap), screw shut', 'PFX:za', 'kręcić', { p: 'shut', s: 'turn off (a tap)', ipf: 'zakręcać',
      ex: [['Kto nie {zakręcił|dokręcił} kranu?', 'Who left the tap running?']] }],
    ['nakręcić', 'na-|kręc|-ić', 'to wind up (a clock); to shoot (a film)', 'PFX:na', 'kręcić', { p: 'full', s: 'wind up; film', ipf: 'nakręcać',
      ex: [['Ten film {nakręcono|kręcono} w Krakowie.', 'This film was shot in Kraków.']],
      n: 'The first film cameras had a handle that had to be turned.' }],
    ['skręcić', 's-|kręc|-ić', 'to turn (left, right); to sprain', 'PFX:z', 'kręcić', { p: 'off', s: 'turn (left, right)', lit: 'turn off (the road)', ipf: 'skręcać',
      ex: [['Na światłach {skręć|zakręć} w lewo.', 'Turn left at the lights.']],
      n: '*skręcić kostkę* = to sprain an ankle. *skręcić szafę* = to put a wardrobe together: here *s-* is “together”.' }],
    ['przekręcić', 'prze-|kręc|-ić', 'to turn (a key); to twist, get wrong', 'PFX:prze', 'kręcić', { p: 'over', s: 'turn (a key)', ipf: 'przekręcać',
      ex: [['Znowu {przekręcili|przekręcono|pokręcili|pokręcono} moje nazwisko.', 'They’ve got my surname wrong again.']] }],
    ['rozkręcić', 'roz-|kręc|-ić', 'to take apart (by unscrewing); to get going', 'PFX:roz', 'kręcić', { p: 'apart', s: 'take apart', ipf: 'rozkręcać',
      ex: [['Tata {rozkręcił|rozebrał} radio i nie umie go złożyć.', 'Dad has taken the radio apart and can’t put it back together.']],
      n: '*Impreza się rozkręca* = the party is getting going.' }],
    ['podkręcić', 'pod-|kręc|-ić', 'to turn up (the heating, the volume)', 'PFX:pod', 'kręcić', { p: 'up', s: 'turn up', ipf: 'podkręcać',
      ex: [['{Podkręć|Odkręć|Rozkręć} ogrzewanie, zimno mi.', 'Turn the heating up, I’m cold.']] }],
    ['dokręcić', 'do-|kręc|-ić', 'to tighten (a screw)', 'PFX:do', 'kręcić', { p: 'to the end', s: 'tighten', ipf: 'dokręcać',
      ex: [['{Dokręć|Przykręć|Podkręć|Zakręć} śrubę, bo krzesło się chwieje.', 'Tighten the screw, the chair is wobbling.']] }],
    ['pokręcić', 'po-|kręc|-ić', 'to turn a little; to shake (one’s head)', 'PFX:po', 'kręcić', { p: 'a while', s: 'turn a little',
      ex: [['{Pokręcił|Potrząsnął|Kręcił|Zakręcił} głową, ale nic nie powiedział.', 'He shook his head but said nothing.']],
      n: 'Shaking your head is *kręcić głową*, nodding is *kiwać głową*.' }],
    ['zakręt', 'za-|kręt', 'bend (in a road)', 'NOM:zero', 'zakręcić', { p: '(faded)',
      ex: [['Zwolnij przed {zakrętem}!', 'Slow down before the bend!']] }],
    ['skręt', 's-|kręt', 'turn (left, right); roll-up, joint (informal)', 'NOM:zero', 'skręcić', { s: 'turn',
      ex: [['Na tym skrzyżowaniu {skręt} w lewo jest zabroniony.', 'No left turn at this junction.']] }],
    ['wykręt', 'wy-|kręt', 'excuse, dodge', 'NOM:zero', 'wykręcić', { lit: 'a wriggling-out',
      ex: [['To tylko {wykręty|wykręt}.', 'That’s just an excuse.']] }],
    ['przekręt', 'prze-|kręt', 'swindle, scam (informal)', 'NOM:zero', 'przekręcić', { lit: 'a twisting (of the facts)',
      ex: [['Uważaj, to jakiś {przekręt}.', 'Watch out, it’s some kind of scam.']] }],
    ['wkręt', 'w-|kręt', 'screw (for wood)', 'NOM:zero', 'wkręcić', { g: 'm3',
      ex: [['Do tej półki potrzebne są cztery {wkręty}.', 'You need four screws for this shelf.']] }],
    ['nakrętka', 'na-|kręt|-ka', 'screw cap; nut (for a bolt)', 'NOM:ek', 'nakręcić', { p: 'onto',
      ex: [['Dzieci zbierają plastikowe {nakrętki|zakrętki}.', 'The children are collecting plastic bottle caps.']],
      n: 'Polish schools collect them by the sackful for charity.' }],
    ['kręty', 'kręt|-y', 'winding; devious', null, null, { pos: 'adj', n: '*kręta droga* = a winding road, *kręte schody* = a spiral staircase.' }],
    ['krętacz', 'kręt|-acz', 'crook, fibber', 'SFX:agent', 'kręcić', { lit: 'twister',
      ex: [['Nie wierz mu, to {krętacz}.', 'Don’t believe him, he’s a crook.']] }],
    ['kręcony', 'kręc|-ony', 'curly', 'PART:ny', 'kręcić', { lit: 'twisted',
      ex: [['Ma {kręcone} włosy po babci.', 'She gets her curly hair from her grandmother.']] }],
    ['zakręcony', 'za-|kręc|-ony', 'scatterbrained, a bit crazy (informal)', 'PART:ny', 'zakręcić', { p: '(faded)',
      ex: [['Jestem dziś jakaś {zakręcona}.', 'I’m (f.) all over the place today.']] }],
  ],
});

/* ══ Habit ══ */

PL.nest({
  id: 'wyknac', root: 'wyk- · wycz-', gloss: 'be used to', cue: 'przywyknąć',
  roots: { 'wyk': 'used to', 'wycz': 'used to', 'wycza': 'used to', 'ycz': 'used to' },
  intro: 'The root of habit. *Zwykły* (ordinary) is “what one has got used to”, and a custom (*zwyczaj*) is what everybody has got used to. The *ucz-* of *uczyć* and the *uk-* of *nauka* are the same root without its *w-*: to teach somebody is to get them used to something.',
  m: [
    ['przywyknąć', 'przy-|wyk|-nąć', 'to get used to', 'PFX:przy', 'wyknąć', { p: 'to', ipf: 'przywykać',
      ex: [['Nie mogę {przywyknąć|nawyknąć} do tego hałasu.', 'I can’t get used to this noise.']] }],
    ['odwyknąć', 'od-|wyk|-nąć', 'to get out of the habit', 'PFX:od', 'wyknąć', { p: 'un-', ipf: 'odwykać',
      ex: [['Zupełnie {odwykłam} od gotowania.', 'I (f.) have got quite out of the habit of cooking.']] }],
    ['nawyknąć', 'na-|wyk|-nąć', 'to get into the habit', 'PFX:na', 'wyknąć', { p: 'onto', ipf: 'nawykać' }],
    ['przyzwyczaić', 'przy-|z-|wycza|-ić', 'to get (somebody) used to; (się) to get used to', 'PFX:przy', 'zwyczaj', { p: 'to', s: 'get used to', ipf: 'przyzwyczajać',
      ex: [['Już się {przyzwyczaiłem} do nowej pracy.', 'I (m.) have got used to the new job by now.']] }],
    ['odzwyczaić', 'od-|z-|wycza|-ić', 'to break (somebody) of a habit; (się) to get out of the habit', 'PFX:od', 'zwyczaj', { p: 'un-', s: 'break of a habit', ipf: 'odzwyczajać',
      ex: [['Trudno się {odzwyczaić|odzwyczajać} od słodyczy.', 'It’s hard to give up sweets.']] }],
    ['nawyk', 'na-|wyk', 'habit', 'NOM:zero', 'nawyknąć', {
      ex: [['Obgryzanie paznokci to zły {nawyk|zwyczaj}.', 'Biting your nails is a bad habit.']] }],
    ['odwyk', 'od-|wyk', 'rehab (informal)', 'NOM:zero', 'odwyknąć', { lit: 'a getting out of the habit',
      ex: [['Poszedł na {odwyk}.', 'He has gone into rehab.']] }],
    ['przyzwyczajenie', 'przy-|z-|wyczaj|-enie', 'habit', 'NOM:vn', 'przyzwyczaić', { gl: ['to', 'done', 'used to', '…-ing'],
      ex: [['Zrobiłem to z {przyzwyczajenia|nawyku}.', 'I (m.) did it out of habit.']] }],
    ['zwyczaj', 'z-|wycz|-aj', 'custom; habit', null, null, { gl: ['done', 'used to', ''], n: '*Mam zwyczaj czytać przed snem* = I usually read before I go to sleep.' }],
    ['obyczaj', 'ob-|ycz|-aj', 'custom, tradition; (plural) morals', null, null, { gl: ['all around', 'used to', ''], n: '*Co kraj, to obyczaj*: every country has its own ways. The *w* of the root is lost after *ob-*, as in *obrócić* (*ob-* + *wrócić*).' }],
    ['zazwyczaj', 'za-|z-|wycz|-aj', 'usually', null, null, { pos: 'adv', gl: ['(faded)', 'done', 'used to', ''] }],
    ['zwyczajny', 'z-|wycz|-aj|-ny', 'ordinary, common', 'ADJ:ny', 'zwyczaj', { gl: ['done', 'used to', '', 'of …'],
      ex: [['To był zupełnie {zwyczajny|zwykły} dzień.', 'It was a perfectly ordinary day.']] }],
    ['zwyczajnie', 'z-|wycz|-aj|-n|-ie', 'simply; in the ordinary way', 'ADV:o', 'zwyczajny', { gl: ['done', 'used to', '', '(adjective)', '-ly'],
      ex: [['{Zwyczajnie} zapomniałam.', 'I (f.) simply forgot.']] }],
    ['nadzwyczajny', 'nad-|z-|wycz|-aj|-ny', 'extraordinary, exceptional', 'NPFX:degree', 'zwyczajny', { pos: 'adj', p: 'beyond', gl: ['beyond', 'done', 'used to', '', '(adjective)'], lit: 'beyond the ordinary',
      ex: [['Film był niezły, ale nic {nadzwyczajnego|niezwykłego|niezwyczajnego}.', 'The film was all right, but nothing special.']],
      n: 'English *extra-ordinary* is put together in the same way.' }],
    ['zwykły', 'z-|wyk|-ły', 'ordinary, plain', 'PART:ly', 'zwyknąć', { fm: 'to be in the habit', p: 'done', lit: 'that one has got used to',
      ex: [['Poproszę {zwykłą|zwyczajną} kawę, bez mleka.', 'A plain coffee, please, no milk.']] }],
    ['zwykle', 'z-|wyk|-l|-e', 'usually', 'ADV:o', 'zwykły', { gl: ['done', 'used to', '(adjective)', '-ly'],
      ex: [['{Zwykle|Zazwyczaj} wstaję o siódmej.', 'I usually get up at seven.']] }],
    ['niezwykły', 'nie-|z-|wyk|-ły', 'unusual, extraordinary', 'ADJ:neg', 'zwykły', {
      ex: [['To {niezwykła|nadzwyczajna|niezwyczajna} historia.', 'It’s an extraordinary story.']] }],
    ['niezwykle', 'nie-|z-|wyk|-l|-e', 'extremely, unusually', 'ADV:o', 'niezwykły', { gl: ['not', 'done', 'used to', '(adjective)', '-ly'],
      ex: [['To {niezwykle|nadzwyczajnie|nadzwyczaj} ciekawa książka.', 'It’s an extremely interesting book.']] }],
  ],
});
