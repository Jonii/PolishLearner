/* ═══════════════════════════════════════════════════════════════
   data/building-more.js — More ways of making one word from another

   One word out of two (podstawówka), people by a trait (śpioch),
   -ba and -unek, meat and speech (-ina, -yzna), baby animals, whose
   tail it is (koci), faster and better, verbs from nouns, verbs that
   happen once, or now and then, or make something happen, what has
   become of it (-ły), numbers and verbs inside words.

   Same formats as building.js: a rule, a family of kind 'pattern'
   whose rows make most of the cards, and the odd extra sentence.
   ═══════════════════════════════════════════════════════════════ */

PL.affixes({
  '-ówka': 'the … one', '-uch': 'one who is', '-och': 'one who', '-as': 'one who is', '-ala': 'one who is', '-uła': 'one who',
  '-ba': '(noun)', '-twa': '(noun)', '-unek': '(noun)', '-ątko': 'little one', '-ę': 'young one', '-lę': 'young one',
  'SFX:owka': 'the … one', 'SFX:trait': 'one who is', 'SFX:ba': '(noun)', 'SFX:ina': 'all that is …', 'SFX:young': 'young one',
  'ADJ:animal': '…’s', 'ADV:comp': 'more, -er', 'VRB:ować': '(verb)', 'VRB:once': 'once', 'VRB:often': 'now and then', 'VRB:cause': 'make',
  'PART:ly': 'that has …', 'CMP:number': '(adjective)', 'CMP:verb': '',
});

/* ══ Rules ══ */

PL.rules('building', 'THINGS', {
  'SFX:owka': { o: 8.3, f: 3, t: 'One word out of two: *-ówka, -ka*',
    x: 'Polish likes to squeeze an adjective and its noun into a single word. The noun goes, and the adjective takes *-ówka* or *-ka* in its place: *szkoła podstawowa* (primary school) → *podstawówka*, *telefon komórkowy* (mobile phone) → *komórka*, *karta pocztowa* → *pocztówka* (postcard). The long version is for forms and documents, the short one for everyday life.' },
});

PL.rules('building', 'PEOPLE', {
  'SFX:trait': { o: 14.3, f: 2, t: 'Sleepyheads and know-it-alls: *-och, -uch, -as, -ala*',
    x: 'Everyday Polish has a drawer full of endings for naming a person after one trait, mostly to tease: *spać → śpioch* (sleepyhead), *leniwy → leniuch* (lazybones), *gruby → grubas* (fatty), *mądry → mądrala* (know-it-all), *gadać → gaduła* (chatterbox), *biedny → biedak* (poor thing). Those in *-a* look feminine but are said of anybody: *Mój brat to straszny gaduła*.' },
});

PL.rules('building', 'ABSTR', {
  'SFX:ba': { o: 15.3, f: 2, t: 'More nouns from verbs: *-ba, -twa, -unek*',
    x: 'Besides *-anie* there are other ways to turn a verb into a noun, each good for a handful of words. *-ba*: *prosić → prośba* (request), *grozić → groźba* (threat), *liczyć → liczba* (number). *-twa*: *modlić się → modlitwa* (prayer), *bić się → bitwa* (battle). *-unek* came in with German words in *-ung* and caught on: *rachować → rachunek* (bill, German *Rechnung*), *ratować → ratunek* (rescue), *kierować → kierunek* (direction).' },
  'SFX:ina': { o: 18.3, f: 2, t: 'Pork, Polishness, homeland: *-ina, -yzna*',
    x: '*-ina* turns an animal into meat: *wół → wołowina* (beef), *wieprz → wieprzowina* (pork). *-yzna* and *-izna* gather up everything of a kind: *polski → polszczyzna* (the Polish language), *ojciec → ojczyzna* (fatherland), *drogi → drożyzna* (when everything is expensive), *biały → bielizna* (linen and underwear: once, “the whites”). And the lie of the land gives a stretch of it: *dół* (the bottom) → *dolina* (valley).' },
});

PL.rules('building', 'DIM', {
  'SFX:young': { o: 21.3, f: 2, t: 'Baby animals: *-ę, -ątko, -ak*',
    x: 'The young of animals are neuter and end in *-ę*. In all cases but the accusative the stem grows: *kocię* (kitten), *kocięcia*, plural *kocięta, kociąt*. The tender version has *-ątko*: *kociątko, kaczątko*. In everyday speech many have *-ak* instead, and those are masculine: *kociak*, *szczeniak* (puppy). Some have grown up into ordinary words: *zwierzę* (animal), *kurczę* (chick, and a mild “damn!”), *niemowlę* (baby).' },
});

PL.rules('building', 'ADJ', {
  'ADJ:animal': { o: 25.5, f: 2, t: 'Whose tail? *koci, psi, wilczy*',
    x: 'Animals make their adjective with a bare *-i* or *-y* and a softened consonant: *kot → koci, pies → psi, wilk → wilczy, ptak → ptasi, lew → lwi*. A few take *-ski* or *-owy*: *świnia → świński* (pig), *słoń → słoniowy* (elephant). It says whose it is (*psi ogon*, a dog’s tail), and it fills the language with sayings: *wilczy apetyt* (a wolf’s appetite), *lwia część* (the lion’s share), *żółwie tempo* (a tortoise’s pace).' },
});

PL.rules('building', 'ADV', {
  'ADV:comp': { o: 21.6, f: 3, t: 'Faster, better, worse: *-iej, -ej*',
    x: 'Adverbs compare with *-iej* or *-ej*: *szybko → szybciej* (faster), *późno → później* (later). The consonants shift as in adjectives (*drogo → drożej, cicho → ciszej*), and *-ko* usually drops out (*blisko → bliżej, daleko → dalej*). *naj-* makes the superlative: *najszybciej*. Irregular: *dobrze → lepiej, źle → gorzej, dużo → więcej, mało → mniej, bardzo → bardziej*. Three frames to know: *coraz lepiej* better and better, *im szybciej, tym lepiej* the sooner the better, *jak najszybciej* as soon as possible.' },
});

PL.rules('building', 'VRB', {
  'VRB:ować': { o: 8.6, f: 3, t: 'Any noun into a verb: *-ować*',
    x: 'The busiest verb-maker in Polish. Put *-ować* on a noun and you “do” it: *praca → pracować* (work), *żart → żartować* (joke), *noc → nocować* (stay the night), *plan → planować*. Nearly every new verb arrives this way, from *telefonować* to *skanować* and *lajkować*, and all of them have the easy present in *-uję*. A few have drifted: *pan → panować* (be a lord, so reign), *cały → całować* (make whole, so greet, so kiss).' },
  'VRB:once': { o: 24.5, f: 2, t: 'Once, in a flash: *-nąć*',
    x: '*krzyczeć* is to be shouting, *krzyknąć* to give one shout. With *-nąć* it happens once and is over: *kichać → kichnąć* (sneeze), *mrugać → mrugnąć* (wink), *machać → machnąć* (wave). In the past *-ną-* becomes *-nę-* everywhere but in the masculine singular: *krzyknął*, but *krzyknęła, krzyknęli*. Not every *-nąć* is a flash: “becoming” verbs like *chudnąć* (get thinner) drop it in the past, *chudł*, and *płynąć* (swim, sail) and *ciągnąć* (pull) simply go on.' },
  'VRB:often': { o: 30.5, f: 1, t: 'Now and then: *bywać, jadać, sypiać*',
    x: 'Some everyday verbs have a sibling for what happens now and then, out of habit: *być → bywać, mieć → miewać, jeść → jadać, spać → sypiać, pić → pijać, widzieć → widywać, mówić → mawiać*. The plain verb is right for a habit too, but its sibling is never about this very moment: *Gram w karty* = I’m playing cards, or I play cards; *Grywam w karty* = I play now and then. Those in *-ywać* mostly go like *widywać → widuję*, but it is *bywać → bywam, grywać → grywam*. *bywa* is often best put with *can*: *Bywa zimno* = it can get cold.' },
  'VRB:cause': { o: 32.3, f: 2, t: 'Sit and seat: *wisieć – wieszać, stać – stawiać*',
    x: 'Old pairs: one verb for being in a state, one for putting something into it, often told apart by the root vowel. *wisieć* be hanging, *wieszać* hang something up; *siedzieć* sit, *sadzać* seat someone; *stać* stand, *stawiać* put something standing; *pić* drink, *poić* give a drink to; *tonąć* sink, *topić* drown something. English has the same old pairs: *sit – set, lie – lay, fall – fell, drink – drench*.' },
});

PL.rules('building', 'PART', {
  'PART:ly': { o: 29.5, f: 2, t: 'What has become of it: *dorosły, zeszły, zgniły*',
    x: 'Verbs of becoming leave an adjective in *-ły* behind: who has grown up (*dorósł*) is *dorosły*, what has rotted (*zgnił*) is *zgniły*. The words for *next* and *last* are made like this from verbs of going: *przyszły* “that has come” = next, future; *zeszły* “that has gone by” and *ubiegły* “that has run off” = last; *były* “that has been” = former, ex-.' },
});

PL.rules('building', 'CMP', {
  'CMP:number': { o: 27.5, f: 2, t: 'Numbers inside words: *dwuletni, trójkąt, półwysep*',
    x: 'A number fuses with a noun: *dwa lata* → *dwuletni* (two years old), *jeden raz* → *jednorazowy* (disposable, “one-time”), *trzy kąty* → *trójkąt* (triangle), *pół wyspy* → *półwysep* (peninsula, “half-island”). The shapes to know: *jedno-, dwu-, trój-* or *trzy-, cztero-, pięcio-, sto-* or *stu-, pół-, wielo-* (many). From five up take the genitive and put *-o-* for its *-u*: *pięciu → pięcio-, dwudziestu → dwudziesto-*.' },
  'CMP:verb': { o: 34.5, f: 1, t: 'Verb and noun: *łamigłówka, włóczykij*',
    x: 'Now and then a verb goes first, with the thing it is done to behind it, as in English *pickpocket, killjoy, scarecrow*. The verb ends in *-i* or *-y*: *łam|i|główka* “break-head” = a puzzle, *goli|broda* “shave-beard” = a barber, *dusi|grosz* “strangle-penny” = a miser. Most are playful names for people.' },
});

/* ══ One word out of two ══ */

PL.nest({
  id: 'squeezed', root: '-ówka · -ka', gloss: 'one word out of two', kind: 'pattern',
  roots: { podstaw: 'basis', komór: 'cell', ciężar: 'weight', fal: 'wave', poczt: 'post', żar: 'glow', gotów: 'ready', drożdż: 'yeast', kabl: 'cable', siatk: 'net', koszyk: 'basket', pomidor: 'tomato', parapet: 'windowsill', osiemnast: 'eighteenth', mineral: 'mineral' },
  intro: 'To unpack one, look for the adjective inside and ask what kind of thing it would go with: *komórkowy … telefon*.',
  m: [
    ['podstawówka', 'podstaw|-ówka', 'primary school', 'SFX:owka', 'szkoła podstawowa', { fm: 'primary (“basic”) school, in full', ex: [['Znamy się jeszcze z {podstawówki}.', 'We’ve known each other since primary school.']] }],
    ['komórka', 'komór|-ka', 'mobile phone; cell', 'SFX:owka', 'telefon komórkowy', { fm: 'mobile (“cellular”) phone', gl: ['cell', 'the … one'], n: 'First of all a cell of the body, or a little storeroom. The phone is named after the cells of its network, like American *cell phone*.', ex: [['Nie mogę znaleźć {komórki}.', 'I can’t find my mobile.']] }],
    ['ciężarówka', 'ciężar|-ówka', 'lorry, truck', 'SFX:owka', 'samochód ciężarowy', { fm: 'lorry (“weight-car”), in full', ex: [['Jechaliśmy za {ciężarówką}.', 'We were driving behind a lorry.']] }],
    ['mikrofalówka', 'mikro-|fal|-ówka', 'microwave (oven)', 'SFX:owka', 'kuchenka mikrofalowa', { fm: 'microwave oven, in full', gl: ['micro', 'wave', 'the … one'], ex: [['Podgrzej to w {mikrofalówce|mikrofali}.', 'Heat it up in the microwave.']] }],
    ['pocztówka', 'poczt|-ówka', 'postcard', 'SFX:owka', 'karta pocztowa', { fm: 'postcard (“postal card”), in full', ex: [['Wyślij mi {pocztówkę|kartkę}!', 'Send me a postcard!']] }],
    ['żarówka', 'żar|-ówka', 'light bulb', 'SFX:owka', 'lampa żarowa', { fm: 'incandescent (“glow”) lamp', ex: [['Trzeba wymienić {żarówkę}.', 'The bulb needs changing.']] }],
    ['gotówka', 'gotów|-ka', 'cash', 'SFX:owka', 'gotowe pieniądze', { fm: 'ready money', gl: ['ready', 'the … one'], ex: [['Płaci pani kartą czy {gotówką}?', 'Are you paying by card or in cash? (to a woman)']] }],
    ['drożdżówka', 'drożdż|-ówka', 'sweet yeast bun', 'SFX:owka', 'bułka drożdżowa', { fm: 'yeast bun, in full', ex: [['Na śniadanie zjadłam {drożdżówkę}.', 'I (f.) had a sweet bun for breakfast.']] }],
    ['kablówka', 'kabl|-ówka', 'cable TV', 'SFX:owka', 'telewizja kablowa', { fm: 'cable television, in full', ex: [['W tym mieszkaniu jest {kablówka}.', 'This flat has cable TV.']] }],
    ['siatkówka', 'siatk|-ówka', 'volleyball', 'SFX:owka', 'piłka siatkowa', { fm: 'volleyball (“net ball”), in full', n: 'It is also the retina, the little net at the back of the eye.', ex: [['W soboty gramy w {siatkówkę|siatkę}.', 'On Saturdays we play volleyball.']] }],
    ['koszykówka', 'koszyk|-ówka', 'basketball', 'SFX:owka', 'piłka koszykowa', { fm: 'basketball, in full', ex: [['Mój brat trenuje {koszykówkę|kosza}.', 'My brother plays basketball for a club.']] }],
    ['pomidorówka', 'pomidor|-ówka', 'tomato soup (informal)', 'SFX:owka', 'zupa pomidorowa', { fm: 'tomato soup, in full', ex: [['Na obiad jest {pomidorówka|pomidorowa}.', 'It’s tomato soup for lunch.']] }],
    ['osiemnastka', 'osiemnast|-ka', 'eighteenth birthday party', 'SFX:owka', 'osiemnaste urodziny', { fm: 'eighteenth birthday', gl: ['eighteenth', 'the … one'], ex: [['Idę na {osiemnastkę} do kuzynki.', 'I’m going to my cousin’s eighteenth.']] }],
    ['parapetówka', 'parapet|-ówka', 'housewarming party (informal)', 'SFX:owka', 'parapet', { fm: 'windowsill', lit: 'the windowsill one', n: 'There is no furniture yet, so the guests sit on the windowsills.', ex: [['Zapraszamy na {parapetówkę}!', 'Come to our housewarming!']] }],
  ],
});

/* ══ People by a trait ══ */

PL.nest({
  id: 'traits', root: '-och · -uch · -as · -ala', gloss: 'people named after one trait', kind: 'pattern',
  roots: { śpi: 'sleep', leni: 'lazy', łas: 'greedy', mal: 'small', kłamcz: 'liar', grub: 'fat', brud: 'dirt', mądr: 'wise', gad: 'chat', cwani: 'crafty', dzieci: 'child', bied: 'poor', nudzi: 'bore', szczęści: 'luck', pech: 'bad luck', pieszcz: 'caress' },
  intro: 'Affectionate or rude depends on the voice. *grubas* is rude to a person and fine to a cat.',
  m: [
    ['śpioch', 'śpi|-och', 'sleepyhead', 'SFX:trait', 'spać', { gl: ['sleep', 'one who'], ex: [['Wstawaj, {śpiochu|śpioszku}!', 'Get up, sleepyhead!']] }],
    ['leniuch', 'leni|-uch', 'lazybones', 'SFX:trait', 'leniwy', { fm: 'lazy', ex: [['Z niego jest straszny {leniuch|leń|leniwiec|leniuszek}.', 'He’s terribly lazy.']] }],
    ['łasuch', 'łas|-uch', 'someone with a sweet tooth', 'SFX:trait', 'łasy', { fm: 'greedy (for something)', ex: [['Taki {łasuch} jak ty na pewno zje jeszcze kawałek.', 'With a sweet tooth like yours, you’ll surely have another piece. (to a man)']] }],
    ['maluch', 'mal|-uch', 'toddler, little one', 'SFX:trait', 'mały', { n: 'And the nickname of the *Fiat 126p*, the tiny car half of Poland once drove.', ex: [['Ten basen jest dla {maluchów|maluszków|malców}.', 'This pool is for the little ones.']] }],
    ['kłamczuch', 'kłamcz|-uch', 'liar, fibber', 'SFX:trait', 'kłamać', { fm: 'to lie, tell lies', ex: [['Ty {kłamczuchu|kłamczuszku|kłamco}!', 'You fibber! (to a boy or man)']] }],
    ['pieszczoch', 'pieszcz|-och', 'one who loves to be cuddled', 'SFX:trait', 'pieścić', { fm: 'to caress', ex: [['Ten pies to straszny {pieszczoch|pieszczoszek}.', 'This dog just loves being cuddled.']] }],
    ['grubas', 'grub|-as', 'fatty, fat person (rude)', 'SFX:trait', 'gruby', { fm: 'fat, thick', ex: [['Nasz kot to {grubas|grubasek|grubcio}.', 'Our cat is a fatty.']] }],
    ['brudas', 'brud|-as', 'slob, messy person (rude)', 'SFX:trait', 'brudny', { fm: 'dirty', n: 'Fond, said to a muddy child. To a stranger it is rude, and some use it as a racist insult.', ex: [['Umyj ręce, {brudasie|brudasku}!', 'Wash your hands, you mucky pup! (to a boy)']] }],
    ['mądrala', 'mądr|-ala', 'know-it-all, smart aleck', 'SFX:trait', 'mądry', { ex: [['Znalazł się {mądrala|mądry|mądraliński|mędrek|mędrzec}!', 'Look who thinks he’s so clever!']] }],
    ['gaduła', 'gad|-uła', 'chatterbox', 'SFX:trait', 'gadać', { fm: 'to chat, natter', ex: [['Moja sąsiadka to straszna {gaduła}.', 'My neighbour is a terrible chatterbox.']] }],
    ['cwaniak', 'cwani|-ak', 'sly one, smooth operator', 'SFX:trait', 'cwany', { fm: 'crafty (informal)', ex: [['Nie ufaj mu, to {cwaniak|cwaniaczek}.', 'Don’t trust him, he’s a sly one.']] }],
    ['dzieciak', 'dzieci|-ak', 'kid', 'SFX:trait', 'dziecko', { ex: [['Ten {dzieciak} znowu wybił nam szybę.', 'That kid has broken our window again.']] }],
    ['biedak', 'bied|-ak', 'poor man; poor thing', 'SFX:trait', 'biedny', { ex: [['{Biedak|Biedaczek|Biedactwo|Biedaczysko|Biedaczyna|Biedula|Biedny}, znowu jest chory.', 'Poor thing, he’s ill again.']] }],
    ['nudziarz', 'nudzi|-arz', 'bore, boring person', 'SFX:trait', 'nudzić', { fm: 'to bore', gl: ['bore', 'one who'], ex: [['Co za {nudziarz}!', 'What a bore that man is!']] }],
    ['szczęściarz', 'szczęści|-arz', 'lucky man', 'SFX:trait', 'szczęście', { fm: 'luck, happiness', gl: ['luck', 'one who has'], ex: [['Ale z ciebie {szczęściarz}!', 'Aren’t you the lucky one! (to a man)']] }],
    ['pechowiec', 'pech|-owiec', 'unlucky person', 'SFX:trait', 'pech', { fm: 'bad luck' }],
  ],
});

/* ══ -ba, -twa, -unek ══ */

PL.nest({
  id: 'deeds', root: '-ba · -twa · -unek', gloss: 'old nouns from verbs', kind: 'pattern',
  roots: { proś: 'ask', groź: 'threaten', służ: 'serve', licz: 'count', wróż: 'tell fortunes', rzeź: 'carve', modli: 'pray', bi: 'beat', goni: 'chase', rach: 'count', rat: 'save', kier: 'steer', szac: 'value', pak: 'pack', dar: 'gift', częst: 'treat', patr: 'look after' },
  m: [
    ['prośba', 'proś|-ba', 'request', 'SFX:ba', 'prosić', { ex: [['Mam do ciebie {prośbę}.', 'I have a favour to ask you.']] }],
    ['groźba', 'groź|-ba', 'threat', 'SFX:ba', 'grozić', { fm: 'to threaten', ex: [['To nie {groźba|pogróżka}, tylko dobra rada.', 'That’s not a threat, just good advice.']] }],
    ['służba', 'służ|-ba', 'service, duty', 'SFX:ba', 'służyć', { fm: 'to serve', ex: [['Moja siostra pracuje w {służbie} zdrowia.', 'My sister works in the health service.']] }],
    ['liczba', 'licz|-ba', 'number', 'SFX:ba', 'liczyć', { fm: 'to count', ex: [['Siedem to moja szczęśliwa {liczba}.', 'Seven is my lucky number.']] }],
    ['wróżba', 'wróż|-ba', 'fortune-telling; omen', 'SFX:ba', 'wróżyć', { fm: 'to tell fortunes' }],
    ['rzeźba', 'rzeź|-ba', 'sculpture', 'SFX:ba', 'rzezać', { fm: 'to cut, carve (old word)', n: 'The same old verb gives *rzeźnik*, the butcher.', ex: [['Ta {rzeźba} jest z drewna.', 'This sculpture is made of wood.']] }],
    ['modlitwa', 'modli|-twa', 'prayer', 'SFX:ba', 'modlić się', { fm: 'to pray' }],
    ['bitwa', 'bi|-twa', 'battle', 'SFX:ba', 'bić się', { fm: 'to fight', ex: [['W 1410 roku była {bitwa} pod Grunwaldem.', 'In 1410 there was the Battle of Grunwald.']] }],
    ['gonitwa', 'goni|-twa', 'chase, race', 'SFX:ba', 'gonić', { fm: 'to chase' }],
    ['rachunek', 'rach|-unek', 'bill; account', 'SFX:ba', 'rachować', { fm: 'to count, reckon (old word)', n: 'German *Rechnung*, with *-ung* turned into *-unek*.', ex: [['Muszę zapłacić {rachunek} za prąd.', 'I have to pay the electricity bill.']] }],
    ['ratunek', 'rat|-unek', 'rescue, help', 'SFX:ba', 'ratować', { fm: 'to save, rescue', ex: [['{Ratunku|Ratujcie|Ratuj}!', 'Help!']] }],
    ['kierunek', 'kier|-unek', 'direction; field of study', 'SFX:ba', 'kierować', { fm: 'to steer, drive, direct', ex: [['Czy jedziemy w dobrym {kierunku}?', 'Are we going in the right direction?']] }],
    ['szacunek', 'szac|-unek', 'respect; estimate', 'SFX:ba', 'szacować', { fm: 'to estimate, put a value on', lit: 'valuation', n: 'It can still be an estimate too: *według szacunków* = according to estimates. German *Schätzung* has both meanings as well.', ex: [['Mam do niej wielki {szacunek}.', 'I have great respect for her.']] }],
    ['pakunek', 'pak|-unek', 'package, bundle', 'SFX:ba', 'pakować', { fm: 'to pack' }],
    ['podarunek', 'po-|dar|-unek', 'gift', 'SFX:ba', 'podarować', { p: 'done', fm: 'to give as a gift' }],
    ['poczęstunek', 'po-|częst|-unek', 'refreshments', 'SFX:ba', 'poczęstować', { p: 'done', fm: 'to offer food or drink to', ex: [['Po koncercie zapraszamy na mały {poczęstunek}.', 'After the concert you’re invited to some refreshments.']] }],
    ['opatrunek', 'o-|patr|-unek', 'dressing, bandage', 'SFX:ba', 'opatrzyć', { p: 'around', fm: 'to dress (a wound)', ex: [['Pielęgniarka zmieniła mi {opatrunek}.', 'The nurse changed my dressing.']] }],
  ],
});

/* ══ -ina, -yzna ══ */

PL.nest({
  id: 'kinds', root: '-ina · -yzna', gloss: 'meat, land, and all of a kind', kind: 'pattern',
  roots: { woł: 'ox', wieprz: 'hog', cielęc: 'calf', baran: 'ram', jagnięc: 'lamb', dzicz: 'wild', polszcz: 'Polish', angielszcz: 'English', ojcz: 'father', droż: 'dear', starz: 'old', biel: 'white', mężcz: 'manly', równ: 'level', niz: 'low' },
  m: [
    ['wołowina', 'woł|-ow|-ina', 'beef', 'SFX:ina', 'wół', { fm: 'ox', gl: ['ox', '', 'meat'], ex: [['Nie jem {wołowiny}.', 'I don’t eat beef.']] }],
    ['wieprzowina', 'wieprz|-ow|-ina', 'pork', 'SFX:ina', 'wieprz', { fm: 'hog', gl: ['hog', '', 'meat'], ex: [['Kotlet schabowy jest z {wieprzowiny}.', 'A schabowy cutlet is made of pork.']] }],
    ['cielęcina', 'cielęc|-ina', 'veal', 'SFX:ina', 'cielę', { fm: 'calf', gl: ['calf', 'meat'] }],
    ['baranina', 'baran|-ina', 'mutton', 'SFX:ina', 'baran', { fm: 'ram', gl: ['ram', 'meat'] }],
    ['jagnięcina', 'jagnięc|-ina', 'lamb (the meat)', 'SFX:ina', 'jagnię', { fm: 'lamb (the animal)', gl: ['lamb', 'meat'] }],
    ['dziczyzna', 'dzicz|-yzna', 'game, venison', 'SFX:ina', 'dziki', { fm: 'wild', gl: ['wild', 'all that is …'] }],
    ['polszczyzna', 'polszcz|-yzna', 'the Polish language', 'SFX:ina', 'polski', { ex: [['Mówi piękną {polszczyzną}.', 'She speaks beautiful Polish.']] }],
    ['angielszczyzna', 'angielszcz|-yzna', 'the English language', 'SFX:ina', 'angielski', { ex: [['Jego nienaganna {angielszczyzna} robi wrażenie.', 'His flawless English is impressive.']] }],
    ['ojczyzna', 'ojcz|-yzna', 'homeland, fatherland', 'SFX:ina', 'ojciec', { ex: [['Polska to moja druga {ojczyzna}.', 'Poland is my second homeland.']] }],
    ['drożyzna', 'droż|-yzna', 'high prices all round', 'SFX:ina', 'drogi', { ex: [['Co za {drożyzna}!', 'Everything’s so expensive!']] }],
    ['starzyzna', 'starz|-yzna', 'old junk', 'SFX:ina', 'stary'],
    ['bielizna', 'biel|-izna', 'underwear; linen', 'SFX:ina', 'biały', { gl: ['white', 'all that is …'], lit: 'the whites', ex: [['Spakuj ciepłą {bieliznę}.', 'Pack some warm underwear.']] }],
    ['mężczyzna', 'mężcz|-yzna', 'man', 'SFX:ina', 'mąż', { gl: ['manly', 'all that is …'], fm: 'husband; (once) man', lit: 'the menfolk', n: 'Why does the word for a man end in *-a*? Because it once meant all the men together, a crowd in the feminine singular.', ex: [['Kim jest ten {mężczyzna}?', 'Who is that man?']] }],
    ['równina', 'równ|-ina', 'plain, flat land', 'SFX:ina', 'równy', { fm: 'level, even', gl: ['level', 'land'] }],
    ['nizina', 'niz|-ina', 'lowland', 'SFX:ina', 'niski', { gl: ['low', 'land'] }],
  ],
});

/* ══ Baby animals ══ */

PL.nest({
  id: 'young', root: '-ę · -ątko · -ak', gloss: 'baby animals', kind: 'pattern',
  roots: { koci: 'cat', szczeni: 'pup', kurcz: 'hen', kacz: 'duck', lwi: 'lion', słoni: 'elephant', niedźwiad: 'bear', pisk: 'squeak', zwierz: 'beast', mow: 'speak' },
  intro: 'Those in *-ę* take the collective numbers, as children do: *dwoje dzieci, troje kociąt*. Those in *-ak* and *-ątko* take the ordinary ones: *trzy kociaki, trzy kaczątka*.',
  m: [
    ['kocię', 'koci|-ę', 'kitten', 'SFX:young', 'kot', { ex: [['Nasza kotka ma troje {kociąt}.', 'Our cat has three kittens.']] }],
    ['kociak', 'koci|-ak', 'kitten (everyday word)', 'SFX:young', 'kot', { gl: ['cat', 'young one'], ex: [['Znalazłam na ulicy małego {kociaka|kotka|kociaczka}.', 'I (f.) found a little kitten in the street.']] }],
    ['szczeniak', 'szczeni|-ak', 'puppy', 'SFX:young', 'szczenię', { fm: 'pup (the older word)', gl: ['pup', 'young one'], ex: [['Nasz {szczeniak|szczeniaczek} zjadł mi but.', 'Our puppy ate my shoe.']] }],
    ['kurczę', 'kurcz|-ę', 'chick; darn!', 'SFX:young', 'kura', { fm: 'hen', n: 'As an exclamation it is a harmless stand-in for a much ruder word that starts the same way.', ex: [['{Kurczę|Kurka}, zapomniałem portfela!', 'Darn, I (m.) forgot my wallet!']] }],
    ['kurczak', 'kurcz|-ak', 'chicken', 'SFX:young', 'kura', { fm: 'hen', gl: ['hen', 'young one'], ex: [['Dziś na obiad jest {kurczak|kurczę} z ryżem.', 'It’s chicken and rice for lunch today.']] }],
    ['kaczątko', 'kacz|-ątko', 'duckling', 'SFX:young', 'kaczka', { fm: 'duck', ex: [['„Brzydkie {kaczątko}” to baśń Andersena.', '“The Ugly Duckling” is a fairy tale by Andersen.']] }],
    ['lwiątko', 'lwi|-ątko', 'lion cub', 'SFX:young', 'lew', { fm: 'lion' }],
    ['słoniątko', 'słoni|-ątko', 'baby elephant', 'SFX:young', 'słoń', { fm: 'elephant', ex: [['W zoo urodziło się {słoniątko}.', 'A baby elephant was born at the zoo.']] }],
    ['niedźwiadek', 'niedźwiad|-ek', 'bear cub', 'DIM:m', 'niedźwiedź', { fm: 'bear', n: 'An ordinary “little one” in *-ek*, and the usual word for the cub.' }],
    ['pisklę', 'pisk|-lę', 'chick, nestling', 'SFX:young', 'piszczeć', { fm: 'to squeak', lit: 'the squeaker' }],
    ['zwierzę', 'zwierz|-ę', 'animal', 'SFX:young', 'zwierz', { fm: 'beast, game', gl: ['beast', ''], ex: [['W tym lesie żyje dużo dzikich {zwierząt|zwierzaków}.', 'Lots of wild animals live in this forest.']] }],
    ['niemowlę', 'nie-|mow|-lę', 'baby, infant', 'SFX:young', 'mówić', { lit: 'the one that doesn’t speak', n: 'Latin *infans*, the source of *infant*, says just the same: *in-* not, *fans* speaking.', ex: [['Ta zabawka jest dla {niemowląt|niemowlaków}.', 'This toy is for babies.']] }],
  ],
});

/* ══ Of an animal ══ */

PL.nest({
  id: 'animal', root: '-i · -y', gloss: 'of an animal', kind: 'pattern',
  roots: { ps: 'dog', koc: 'cat', ptas: 'bird', wilcz: 'wolf', lw: 'lion', krow: 'cow', koz: 'goat', kurz: 'hen', ryb: 'fish', lis: 'fox', koń: 'horse', żółw: 'tortoise', boż: 'God' },
  m: [
    ['psi', 'ps|-i', 'dog’s, of a dog', 'ADJ:animal', 'pies', { pos: 'adj', ex: [['Kupiłem {psią} karmę.', 'I (m.) bought some dog food.']] }],
    ['koci', 'koc|-i', 'cat’s, feline', 'ADJ:animal', 'kot', { pos: 'adj', n: 't → c.', ex: [['W ciemności było widać tylko {kocie} oczy.', 'In the dark you could only see the cat’s eyes.']] }],
    ['ptasi', 'ptas|-i', 'bird’s, of birds', 'ADJ:animal', 'ptak', { pos: 'adj', n: 'k → s, a leftover of an older *ptach*. *ptasie mleczko*, “bird’s milk”, is a famous chocolate-covered marshmallow. Birds have no milk, so it is a treat that cannot exist.', ex: [['Na drzewie jest {ptasie} gniazdo.', 'There’s a bird’s nest in the tree.']] }],
    ['wilczy', 'wilcz|-y', 'wolf’s, wolfish', 'ADJ:animal', 'wilk', { fm: 'wolf', pos: 'adj', n: 'k → cz.', ex: [['Po nartach mam zawsze {wilczy} apetyt.', 'After skiing I’m always as hungry as a wolf.']] }],
    ['lwi', 'lw|-i', 'lion’s', 'ADJ:animal', 'lew', { fm: 'lion', pos: 'adj', ex: [['Zjadł {lwią} część tortu.', 'He ate the lion’s share of the cake.']] }],
    ['krowi', 'krow|-i', 'cow’s', 'ADJ:animal', 'krowa', { fm: 'cow', pos: 'adj', ex: [['Nie piję {krowiego} mleka.', 'I don’t drink cow’s milk.']] }],
    ['kozi', 'koz|-i', 'goat’s', 'ADJ:animal', 'koza', { pos: 'adj', fm: 'goat', ex: [['Lubię {kozi} ser.', 'I like goat’s cheese.']] }],
    ['kurzy', 'kurz|-y', 'hen’s', 'ADJ:animal', 'kura', { pos: 'adj', fm: 'hen', n: 'r → rz.', ex: [['Od śmiechu robią się {kurze} łapki.', 'Laughing gives you crow’s feet. (little hen’s feet)']] }],
    ['rybi', 'ryb|-i', 'fish’s', 'ADJ:animal', 'ryba', { fm: 'fish', pos: 'adj', ex: [['Warszawska syrenka ma {rybi} ogon.', 'The mermaid of Warsaw has a fish’s tail.']] }],
    ['lisi', 'lis|-i', 'fox’s', 'ADJ:animal', 'lis', { pos: 'adj', fm: 'fox' }],
    ['koński', 'koń|-ski', 'horse’s', 'ADJ:animal', 'koń', { pos: 'adj', n: 'This one takes *-ski*, like people and places.', ex: [['Związała włosy w {koński} ogon.', 'She tied her hair in a ponytail.']] }],
    ['żółwi', 'żółw|-i', 'tortoise’s', 'ADJ:animal', 'żółw', { pos: 'adj', fm: 'tortoise, turtle', ex: [['Kolejka posuwa się w {żółwim} tempie.', 'The queue is moving at a snail’s pace. (a tortoise’s)']] }],
    ['boży', 'boż|-y', 'God’s', 'ADJ:animal', 'Bóg', { fm: 'God', pos: 'adj', n: 'Not an animal, but made the same way, *g → ż*: *Boże Narodzenie* “God’s birth” is Christmas.', ex: [['Na mojej ręce usiadła {boża} krówka.', 'A ladybird has landed on my hand. (God’s little cow)']] }],
  ],
});

/* ══ Faster, better ══ */

PL.nest({
  id: 'faster', root: '-iej · -ej', gloss: 'faster, better, more', kind: 'pattern',
  roots: { szybc: 'fast', lep: 'good', gorz: 'bad', więc: 'much', mni: 'little', bardz: 'very', bliż: 'near', dal: 'far', dłuż: 'long', późn: 'late', wcześn: 'early', tan: 'cheap', droż: 'dear', wyż: 'high', niż: 'low', cisz: 'quiet', głośn: 'loud', ciepl: 'warm', zimn: 'cold', częśc: 'often', rzadz: 'rare', łatw: 'easy', trudn: 'hard', woln: 'slow' },
  m: [
    ['szybciej', 'szybc|-iej', 'faster, more quickly', 'ADV:comp', 'szybko', { pos: 'adv', fm: 'fast, quickly', ex: [['Nie możesz jechać trochę {szybciej}?', 'Can’t you drive a bit faster?'], ['Im {szybciej}, tym lepiej.', 'The sooner the better.']] }],
    ['najszybciej', 'naj-|szybc|-iej', 'fastest, most quickly', 'ADV:comp', 'szybciej', { pos: 'adv', ex: [['Zadzwoń do mnie jak {najszybciej}!', 'Call me as soon as you can!']] }],
    ['lepiej', 'lep|-iej', 'better', 'ADV:comp', 'dobrze', { pos: 'adv', fm: 'well', n: 'Another root, as in *dobry → lepszy*. With an imperative it is advice: *Lepiej idź do lekarza* = you’d better see a doctor.', ex: [['Czuję się już {lepiej}.', 'I’m feeling better now.'], ['Mówisz po polsku coraz {lepiej}.', 'Your Polish is getting better and better.']] }],
    ['najlepiej', 'naj-|lep|-iej', 'best', 'ADV:comp', 'lepiej', { pos: 'adv', ex: [['{Najlepiej} zapytaj kogoś na miejscu.', 'Your best bet is to ask someone there.']] }],
    ['gorzej', 'gorz|-ej', 'worse', 'ADV:comp', 'źle', { pos: 'adv', fm: 'badly', ex: [['Śpię {gorzej} niż kiedyś.', 'I sleep worse than I used to.']] }],
    ['więcej', 'więc|-ej', 'more', 'ADV:comp', 'dużo', { pos: 'adv', fm: 'a lot, much', ex: [['Im {więcej} ćwiczysz, tym lepiej mówisz.', 'The more you practise, the better you speak.'], ['Nie mam {więcej} pytań.', 'I have no more questions.']] }],
    ['mniej', 'mni|-ej', 'less, fewer', 'ADV:comp', 'mało', { pos: 'adv', fm: 'little, few', ex: [['Powinnaś pić {mniej} kawy.', 'You should drink less coffee. (to a woman)']] }],
    ['bardziej', 'bardz|-iej', 'more (strongly)', 'ADV:comp', 'bardzo', { pos: 'adv', fm: 'very, very much', n: '*więcej* is a greater amount, *bardziej* a higher degree: *więcej chleba*, but *bardziej lubię*.', ex: [['Ten film podoba mi się {bardziej} niż tamten.', 'I like this film more than that one.']] }],
    ['najbardziej', 'naj-|bardz|-iej', 'most, most of all', 'ADV:comp', 'bardziej', { pos: 'adv', ex: [['Co {najbardziej} lubisz w Polsce?', 'What do you like most about Poland?']] }],
    ['bliżej', 'bliż|-ej', 'nearer, closer', 'ADV:comp', 'blisko', { pos: 'adv', fm: 'near', ex: [['Usiądź {bliżej}.', 'Sit closer.']] }],
    ['dalej', 'dal|-ej', 'further; go on!', 'ADV:comp', 'daleko', { pos: 'adv', fm: 'far', n: '*i tak dalej*, short *itd.*, is “and so on”.', ex: [['Mieszkam {dalej} od pracy niż ty.', 'I live further from work than you do.']] }],
    ['dłużej', 'dłuż|-ej', 'longer (in time)', 'ADV:comp', 'długo', { pos: 'adv', fm: 'for a long time', ex: [['Zostań jeszcze trochę {dłużej}.', 'Stay a little longer.']] }],
    ['później', 'późn|-iej', 'later', 'ADV:comp', 'późno', { pos: 'adv', fm: 'late', ex: [['Spotkajmy się godzinę {później}.', 'Let’s meet an hour later.']] }],
    ['wcześniej', 'wcześn|-iej', 'earlier', 'ADV:comp', 'wcześnie', { pos: 'adv', fm: 'early', ex: [['Jutro muszę wstać {wcześniej} niż zwykle.', 'Tomorrow I have to get up earlier than usual.']] }],
    ['taniej', 'tan|-iej', 'cheaper, for less', 'ADV:comp', 'tanio', { pos: 'adv', fm: 'cheaply', ex: [['W internecie jest {taniej}.', 'It’s cheaper online.']] }],
    ['drożej', 'droż|-ej', 'more expensive, for more', 'ADV:comp', 'drogo', { pos: 'adv', fm: 'expensively', ex: [['W centrum jest {drożej} niż na wsi.', 'It’s more expensive in the centre than in the country.']] }],
    ['wyżej', 'wyż|-ej', 'higher; above', 'ADV:comp', 'wysoko', { pos: 'adv', fm: 'high up', ex: [['Powieś ten obraz trochę {wyżej}.', 'Hang this picture a bit higher.']] }],
    ['niżej', 'niż|-ej', 'lower; below', 'ADV:comp', 'nisko', { pos: 'adv', fm: 'low', ex: [['Nasz sąsiad mieszka piętro {niżej}.', 'Our neighbour lives one floor down.']] }],
    ['ciszej', 'cisz|-ej', 'more quietly', 'ADV:comp', 'cicho', { pos: 'adv', fm: 'quietly', n: 'ch → sz.', ex: [['Możecie rozmawiać {ciszej}? Dziecko śpi.', 'Could you all talk more quietly? The baby is asleep.']] }],
    ['głośniej', 'głośn|-iej', 'louder', 'ADV:comp', 'głośno', { pos: 'adv', fm: 'loudly', ex: [['Proszę mówić {głośniej}, nic nie słyszę.', 'Please speak up, I can’t hear a thing.']] }],
    ['wolniej', 'woln|-iej', 'more slowly', 'ADV:comp', 'wolno', { pos: 'adv', fm: 'slowly; one may', ex: [['Czy może pan mówić {wolniej}?', 'Could you speak more slowly? (to a man)']] }],
    ['cieplej', 'ciepl|-ej', 'warmer', 'ADV:comp', 'ciepło', { pos: 'adv', fm: 'warmly; (it is) warm', n: '*ł → l*.', ex: [['Ubierz się {cieplej}, jest mróz.', 'Put on something warmer, it’s freezing.']] }],
    ['zimniej', 'zimn|-iej', 'colder', 'ADV:comp', 'zimno', { pos: 'adv', fm: '(it is) cold', ex: [['Jutro ma być jeszcze {zimniej}.', 'It’s supposed to be even colder tomorrow.']] }],
    ['częściej', 'częśc|-iej', 'more often', 'ADV:comp', 'często', { pos: 'adv', fm: 'often', ex: [['Powinniśmy spotykać się {częściej}.', 'We should meet more often.']] }],
    ['rzadziej', 'rzadz|-iej', 'less often, more rarely', 'ADV:comp', 'rzadko', { pos: 'adv', fm: 'rarely', ex: [['Teraz widzimy się {rzadziej}.', 'We see each other less often now.']] }],
    ['łatwiej', 'łatw|-iej', 'more easily; (it is) easier', 'ADV:comp', 'łatwo', { pos: 'adv', fm: 'easily', ex: [['{Łatwiej} powiedzieć, niż zrobić.', 'Easier said than done.']] }],
    ['trudniej', 'trudn|-iej', 'with more difficulty; (it is) harder', 'ADV:comp', 'trudno', { pos: 'adv', fm: '(it is) hard', ex: [['Zimą {trudniej} jest wstać.', 'In winter it’s harder to get up.']] }],
  ],
});

/* ══ Verbs from nouns ══ */

PL.nest({
  id: 'doing', root: '-ować', gloss: 'any noun into a verb', kind: 'pattern',
  roots: { prac: 'work', żart: 'joke', noc: 'night', kopi: 'copy', plan: 'plan', park: 'park', lajk: 'like', skan: 'scan', pan: 'lord', król: 'king', cał: 'whole', żał: 'grief', dar: 'gift', real: 'real', głod: 'hunger', telefon: 'telephone' },
  m: [
    ['pracować', 'prac|-ować', 'to work', 'VRB:ować', 'praca', { noroot: true, ex: [['W soboty nie {pracuję}.', 'I don’t work on Saturdays.']] }],
    ['żartować', 'żart|-ować', 'to joke', 'VRB:ować', 'żart', { pair: 'zażartować', fm: 'joke', ex: [['Ja tylko {żartuję}!', 'I’m only joking!']] }],
    ['nocować', 'noc|-ować', 'to stay the night', 'VRB:ować', 'noc', { pair: 'przenocować', ex: [['Możesz u nas {nocować|przenocować|zanocować}.', 'You can stay the night at our place.']] }],
    ['planować', 'plan|-ować', 'to plan', 'VRB:ować', 'plan', { pair: 'zaplanować', fm: 'plan', ex: [['Co {planujecie} na weekend?', 'What are you all planning for the weekend?']] }],
    ['kopiować', 'kopi|-ować', 'to copy', 'VRB:ować', 'kopia', { pair: 'skopiować', fm: 'copy' }],
    ['telefonować', 'telefon|-ować', 'to telephone', 'VRB:ować', 'telefon', { pair: 'zatelefonować' }],
    ['parkować', 'park|-ować', 'to park', 'VRB:ować', null, { pair: 'zaparkować', like: 'English *park*', ex: [['Tu nie wolno {parkować}.', 'You can’t park here.']] }],
    ['głodować', 'głod|-ować', 'to starve', 'VRB:ować', 'głód', { fm: 'hunger' }],
    ['skanować', 'skan|-ować', 'to scan', 'VRB:ować', 'skan', { pair: 'zeskanować', fm: 'scan' }],
    ['lajkować', 'lajk|-ować', 'to like (a post)', 'VRB:ować', 'lajk', { fm: 'a like (online)', ex: [['Babcia {lajkuje} wszystkie moje zdjęcia.', 'Grandma likes all my photos. (online)']] }],
    ['królować', 'król|-ować', 'to reign as king', 'VRB:ować', 'król', { fm: 'king' }],
    ['panować', 'pan|-ować', 'to rule, reign; to prevail', 'VRB:ować', 'pan', { lit: 'be the lord', ex: [['W domu {panuje|króluje} cisza.', 'Silence reigns in the house.']] }],
    ['całować', 'cał|-ować', 'to kiss', 'VRB:ować', 'cały', { pair: 'pocałować', fm: 'whole', lit: 'make whole', via: ['wish someone good health, greet'], trap: 'to complete', n: '“Whole” and “healthy” were one idea, as in English *whole* and *hale*. People wished each other whole, and kissed as they did.', ex: [['Dziadek {całuje} babcię w rękę.', 'Grandpa kisses grandma’s hand.']] }],
    ['żałować', 'żał|-ować', 'to regret; to feel sorry for', 'VRB:ować', 'żal', { pair: 'pożałować', fm: 'sorrow, regret', ex: [['Niczego nie {żałuję}.', 'I regret nothing.']] }],
    ['darować', 'dar|-ować', 'to give as a gift; to let someone off', 'VRB:ować', 'dar', { pair: 'darowywać', fm: 'gift', n: 'What you make someone a present of may be a punishment. English *forgive* also has *give* in it.', ex: [['Tym razem ci {daruję|podaruję}.', 'This time I’ll let you off.']] }],
    ['realizować', 'real|-izować', 'to carry out, make real', 'VRB:ować', 'realny', { pair: 'zrealizować', fm: 'real, feasible', trap: 'to realise, become aware', n: 'Never “to become aware”. That is *zdać sobie sprawę*.', ex: [['Powoli {realizujemy} nasz plan.', 'We’re slowly carrying out our plan.']] }],
  ],
});

/* ══ Once ══ */

PL.nest({
  id: 'once', root: '-nąć', gloss: 'once, in a flash', kind: 'pattern',
  roots: { krzyk: 'shout', stuk: 'knock', kich: 'sneeze', mrug: 'blink', mach: 'wave', klik: 'click', kop: 'kick', ziew: 'yawn', dmuch: 'blow', szep: 'whisper', tk: 'touch', trzas: 'slam', zerk: 'glance', błys: 'flash' },
  m: [
    ['krzyknąć', 'krzyk|-nąć', 'to give a shout, cry out', 'VRB:once', 'krzyczeć', { pair: 'krzyczeć', fm: 'to shout, be shouting', ex: [['Ktoś {krzyknął} w nocy.', 'Someone cried out in the night.']] }],
    ['kichnąć', 'kich|-nąć', 'to sneeze (once)', 'VRB:once', 'kichać', { pair: 'kichać', fm: 'to sneeze, be sneezing', ex: [['Ona {kichnęła}, a ja powiedziałem „na zdrowie”.', 'She sneezed, and I (m.) said “bless you”.']] }],
    ['mrugnąć', 'mrug|-nąć', 'to wink; to blink (once)', 'VRB:once', 'mrugać', { pair: 'mrugać', fm: 'to blink, be blinking', ex: [['{Mrugnął} do mnie i wyszedł.', 'He winked at me and left.']] }],
    ['machnąć', 'mach|-nąć', 'to give a wave', 'VRB:once', 'machać', { pair: 'machać', fm: 'to wave, be waving', n: '*machnąć ręką* on something is to give up on it: one wave of the hand, never mind.', ex: [['{Machnęła} ręką i poszła.', 'She waved it off and left.']] }],
    ['kliknąć', 'klik|-nąć', 'to click (once)', 'VRB:once', 'klikać', { pair: 'klikać', fm: 'to click, keep clicking', ex: [['{Kliknij} tutaj.', 'Click here.']] }],
    ['kopnąć', 'kop|-nąć', 'to kick (once)', 'VRB:once', 'kopać', { pair: 'kopać', fm: 'to kick; to dig', ex: [['Koń go {kopnął}.', 'A horse kicked him.']] }],
    ['stuknąć', 'stuk|-nąć', 'to give a knock, bump', 'VRB:once', 'stukać', { pair: 'stukać', fm: 'to knock, tap', ex: [['Wczoraj {stuknęła} mi czterdziestka.', 'I turned forty yesterday. (forty knocked on me)']] }],
    ['ziewnąć', 'ziew|-nąć', 'to give a yawn', 'VRB:once', 'ziewać', { pair: 'ziewać', fm: 'to yawn, be yawning' }],
    ['dmuchnąć', 'dmuch|-nąć', 'to give a puff, blow (once)', 'VRB:once', 'dmuchać', { pair: 'dmuchać', fm: 'to blow, be blowing' }],
    ['szepnąć', 'szep|-nąć', 'to whisper (a word or two)', 'VRB:once', 'szeptać', { pair: 'szeptać', fm: 'to whisper, be whispering', n: 'The *t* of *szeptać* drops before *-nąć*.', ex: [['Nachyliła się i {szepnęła|wyszeptała} mi coś do ucha.', 'She leaned over and whispered something in my ear.']] }],
    ['dotknąć', 'do-|tk|-nąć', 'to touch', 'VRB:once', 'dotykać', { pair: 'dotykać', fm: 'to touch, keep touching', p: 'as far as', ex: [['Ledwo {dotknąłem} klamki, a drzwi się otworzyły.', 'I (m.) had barely touched the handle when the door opened.']] }],
    ['trzasnąć', 'trzas|-nąć', 'to slam, bang (once)', 'VRB:once', 'trzaskać', { pair: 'trzaskać', fm: 'to bang, crack, slam', ex: [['Wyszedł i {trzasnął} drzwiami.', 'He left and slammed the door.']] }],
    ['zerknąć', 'zerk|-nąć', 'to take a quick look', 'VRB:once', 'zerkać', { pair: 'zerkać', fm: 'to glance, keep glancing', ex: [['{Zerknij} na to zdjęcie.', 'Take a quick look at this photo.']] }],
    ['błysnąć', 'błys|-nąć', 'to flash (once)', 'VRB:once', 'błyskać', { pair: 'błyskać', fm: 'to flash, keep flashing', n: 'The weather needs no subject: *Błysnęło* = there was a flash of lightning.', ex: [['{Błysnęło}, a potem zagrzmiało.', 'There was a flash, and then thunder.']] }],
  ],
});

/* ══ Now and then ══ */

PL.nest({
  id: 'habit', root: 'bywać · jadać · sypiać', gloss: 'now and then, as a habit', kind: 'pattern', q: 'Which verb is only for what happens now and then?',
  roots: { by: 'be', mie: 'have', jad: 'eat', sypi: 'sleep', pij: 'drink', czyt: 'read', wid: 'see', mawi: 'say', gr: 'play', chadz: 'walk', siad: 'sit', pis: 'write' },
  m: [
    ['bywać', 'by|-wać', 'to be (now and then); to go (to a place) often', 'VRB:often', 'być', { ex: [['Zimą {bywa} tu bardzo zimno.', 'It can get very cold here in winter.'], ['{Bywa} i tak.', 'It happens. (it is like that, too, at times)']] }],
    ['miewać', 'mie|-wać', 'to have (now and then)', 'VRB:often', 'mieć', { n: '*Jak się pan miewa?* is an old-fashioned, courteous “How are you?”', ex: [['{Miewam} dziwne sny.', 'I have strange dreams now and then.']] }],
    ['jadać', 'jad|-ać', 'to eat (as a habit)', 'VRB:often', 'jeść', { ex: [['Rzadko {jadam} śniadania.', 'I rarely have breakfast.']] }],
    ['sypiać', 'sypi|-ać', 'to sleep (as a habit)', 'VRB:often', 'spać', { ex: [['Źle ostatnio {sypiam}.', 'I haven’t been sleeping well lately.']] }],
    ['pijać', 'pij|-ać', 'to drink (as a habit)', 'VRB:often', 'pić', { ex: [['Kawę {pijam} tylko rano.', 'I only drink coffee in the morning.']] }],
    ['czytywać', 'czyt|-ywać', 'to read (now and then)', 'VRB:often', 'czytać', { ex: [['Dziadek {czytywał} nam bajki.', 'Grandpa used to read us stories.']] }],
    ['pisywać', 'pis|-ywać', 'to write (now and then)', 'VRB:often', 'pisać', { ex: [['Kiedyś {pisywała} wiersze.', 'She used to write poems.']] }],
    ['widywać', 'wid|-ywać', 'to see (now and then)', 'VRB:often', 'widzieć', { ex: [['{Widujemy} się raz w roku.', 'We see each other once a year.']] }],
    ['mawiać', 'mawi|-ać', 'to say (often)', 'VRB:often', 'mówić', { ex: [['Jak {mawiała} babcia: gość w dom, Bóg w dom.', 'As Grandma used to say: a guest in the house is God in the house.']] }],
    ['grywać', 'gr|-ywać', 'to play (now and then)', 'VRB:often', 'grać'],
    ['chadzać', 'chadz|-ać', 'to go, to walk (often; bookish)', 'VRB:often', 'chodzić'],
    ['siadywać', 'siad|-ywać', 'to sit (often, as a habit)', 'VRB:often', 'siadać', { fm: 'to sit down', ex: [['Wieczorami {siadywał|przesiadywał} przy oknie.', 'In the evenings he would sit by the window.']] }],
  ],
});

/* ══ Sit and seat ══ */

PL.nest({
  id: 'causing', root: 'wisieć → wieszać', gloss: 'be so, and make it so', kind: 'pattern',
  roots: { wiesz: 'hang', wies: 'hang', sadz: 'sit', stawi: 'stand', po: 'drink', top: 'sink', gas: 'go out', susz: 'dry', mroz: 'frost', śp: 'sleep', gub: 'be lost' },
  intro: 'Ask who does it. The coat *wisi*, you *wieszasz* it.',
  m: [
    ['wieszać', 'wiesz|-ać', 'to hang (something up)', 'VRB:cause', 'wisieć', { pair: 'powiesić', fm: 'to hang, be hanging', gl: ['hang', 'make'], ex: [['Nie lubię {wieszać|rozwieszać} prania.', 'I don’t like hanging out the washing.']] }],
    ['powiesić', 'po-|wies|-ić', 'to hang (something up; pf.)', 'VRB:cause', 'wisieć', { pair: 'wieszać', p: 'done', fm: 'to hang, be hanging', ex: [['Gdzie mogę {powiesić|zawiesić} kurtkę?', 'Where can I hang my jacket?']] }],
    ['sadzać', 'sadz|-ać', 'to seat (someone)', 'VRB:cause', 'siedzieć', { pair: 'posadzić', gl: ['sit', 'make'], ex: [['Nie {sadzaj} dziecka przy samym oknie.', 'Don’t sit the child right next to the window.']] }],
    ['sadzić', 'sadz|-ić', 'to plant', 'VRB:cause', 'siedzieć', { lit: 'make it sit (in the ground)', ex: [['Wiosną {sadzimy} kwiaty.', 'In spring we plant flowers.']] }],
    ['stawiać', 'stawi|-ać', 'to stand (something somewhere); to treat (someone to it)', 'VRB:cause', 'stać', { gl: ['stand', 'make'], ex: [['Nie {stawiaj} kubka na książce!', 'Don’t put your mug on the book!'], ['Dzisiaj ja {stawiam}!', 'Today it’s on me! (I stand it on the table)']] }],
    ['poić', 'po|-ić', 'to give a drink to, water (animals)', 'VRB:cause', 'pić', { pair: 'napoić', n: 'What you give someone to drink is a *napój*, a beverage.' }],
    ['topić', 'top|-ić', 'to drown (something); to melt', 'VRB:cause', 'tonąć', { pair: 'utopić', fm: 'to sink, drown', n: '*tonąć* was once *topnąć*, so the *p* is older than the gap. *topić* “to melt” is another word, a relative of *ciepły* (warm).', ex: [['Nie {top} smutków w winie.', 'Don’t drown your sorrows in wine.']] }],
    ['gasić', 'gas|-ić', 'to put out, switch off', 'VRB:cause', 'gasnąć', { pair: 'zgasić', fm: 'to go out (of a light)', ex: [['Kto ostatni, ten {gasi} światło.', 'The last one out switches off the light.']] }],
    ['suszyć', 'susz|-yć', 'to dry (something)', 'VRB:cause', 'schnąć', { fm: 'to get dry', ex: [['Zimą {suszę} pranie w łazience.', 'In winter I dry the washing in the bathroom.']] }],
    ['mrozić', 'mroz|-ić', 'to freeze (something)', 'VRB:cause', 'marznąć', { pair: 'zamrozić', fm: 'to be freezing cold' }],
    ['uśpić', 'u-|śp|-ić', 'to put to sleep', 'VRB:cause', 'spać', { pair: 'usypiać', p: 'make', ex: [['Długo nie mogłam {uśpić} dziecka.', 'It took me (f.) ages to get the baby to sleep.']] }],
    ['gubić', 'gub|-ić', 'to lose', 'VRB:cause', 'ginąć', { pair: 'zgubić', fm: 'to get lost, perish', n: 'Both go back to one old root, *gyb- / gub-*.', ex: [['Ciągle {gubię} klucze.', 'I keep losing my keys.']] }],
  ],
});

/* ══ What has become of it ══ */

PL.nest({
  id: 'become-ly', root: '-ły', gloss: 'what has become of it', kind: 'pattern',
  roots: { ros: 'grow', mar: 'die', sz: 'gone', bieg: 'run', by: 'be', jrza: 'ripen', gni: 'rot', rdzewia: 'rust', cal: 'whole', trwa: 'last', skon: 'end', pad: 'fall' },
  m: [
    ['dorosły', 'do-|ros|-ły', 'grown-up, adult', 'PART:ly', 'dorosnąć', { pos: 'adj', p: 'fully', fm: 'to grow up', ex: [['To film tylko dla {dorosłych}.', 'This film is for adults only.']] }],
    ['zmarły', 'z-|mar|-ły', 'dead, deceased', 'PART:ly', 'umrzeć', { pos: 'adj', p: 'done', fm: 'to die', n: 'From *zemrzeć*, an old twin of *umrzeć*. *umarły* exists too and is blunter.', ex: [['Pierwszego listopada odwiedzamy groby {zmarłych|umarłych}.', 'On the first of November we visit the graves of the dead.']] }],
    ['przyszły', 'przy-|sz|-ły', 'next, future', 'PART:ly', 'przyjść', { pos: 'adj', p: 'arriving', lit: 'that has come', ex: [['Widzimy się w {przyszłym} tygodniu.', 'See you next week.']] }],
    ['zeszły', 'ze-|sz|-ły', 'last (week, year)', 'PART:ly', 'zejść', { pos: 'adj', p: 'away', fm: 'to go down; to go by (of time)', lit: 'that has gone by', n: 'This *z-* is an old “out, away”, not the one for “down”.', trap: 'next, coming', ex: [['W {zeszłym|ubiegłym} roku byliśmy w Grecji.', 'Last year we were in Greece.']] }],
    ['ubiegły', 'u-|bieg|-ły', 'last, past (a bit formal)', 'PART:ly', 'ubiec', { pos: 'adj', p: 'away', fm: 'to run by, pass (of time)', lit: 'that has run off', trap: 'next, coming', ex: [['W {ubiegły|zeszły} piątek padał śnieg.', 'Last Friday it snowed.']] }],
    ['były', 'by|-ły', 'former, ex-', 'PART:ly', 'być', { pos: 'adj', lit: 'that has been', ex: [['Spotkałam {byłego} męża.', 'I (f.) ran into my ex-husband.']] }],
    ['dojrzały', 'do-|jrza|-ły', 'ripe; mature', 'PART:ly', 'dojrzeć', { pos: 'adj', p: 'fully', fm: 'to ripen, mature', ex: [['Kup {dojrzałe} pomidory.', 'Buy ripe tomatoes.']] }],
    ['zgniły', 'z-|gni|-ły', 'rotten', 'PART:ly', 'zgnić', { pos: 'adj', p: 'done', fm: 'to rot', ex: [['Jedno {zgniłe} jabłko psuje cały koszyk.', 'One rotten apple spoils the whole basket.']] }],
    ['zardzewiały', 'za-|rdzewia|-ły', 'rusty', 'PART:ly', 'zardzewieć', { pos: 'adj', p: 'over', fm: 'to go rusty', ex: [['Ten rower jest cały {zardzewiały}.', 'This bike is rusty all over.']] }],
    ['ocalały', 'o-|cal|-ały', 'surviving, that was spared', 'PART:ly', 'ocaleć', { pos: 'adj', p: 'done', fm: 'to survive, stay whole' }],
    ['trwały', 'trwa|-ły', 'lasting, durable', 'PART:ly', 'trwać', { pos: 'adj', fm: 'to last', gl: ['last', 'that …'], ex: [['To bardzo {trwały} materiał.', 'This is a very durable fabric.']] }],
    ['upadły', 'u-|pad|-ły', 'fallen', 'PART:ly', 'upaść', { pos: 'adj', p: 'down', fm: 'to fall', n: '*upadły anioł* = a fallen angel.' }],
    ['doskonały', 'do-|skon|-ały', 'perfect, excellent', 'PART:ly', null, { pos: 'adj', like: 'an old verb: “bring to its end”', p: 'as far as', gl: ['as far as', 'end', 'that has …'], lit: 'brought to its end', n: 'Latin *perfectus* is the same picture: “done right through”.', ex: [['To {doskonały|wspaniały} pomysł!', 'That’s an excellent idea!']] }],
  ],
});

/* ══ Numbers inside words ══ */

PL.nest({
  id: 'numbered', root: 'dwu- · trój- · pół-', gloss: 'numbers inside words', kind: 'pattern',
  roots: { jedn: 'one', dwu: 'two', trój: 'three', czwor: 'four', pięcio: 'five', stu: 'hundred', sto: 'hundred', tysiąc: 'thousand', pół: 'half', połu: 'half', let: 'year', leci: 'years', raz: 'time', języcz: 'tongue', kąt: 'angle', wysep: 'island', dni: 'day', noc: 'night', krop: 'dot', krot: 'times', nog: 'leg', pokoj: 'room', gwiazd: 'star', pierwsz: 'first', rzęd: 'row' },
  m: [
    ['dwuletni', 'dwu|let|-ni', 'two-year-old, two-year', 'CMP:number', 'dwa lata', { pos: 'adj', fm: 'two years', ex: [['Mam {dwuletnią} córkę.', 'I have a two-year-old daughter.']] }],
    ['pięcioletni', 'pięcio|let|-ni', 'five-year-old, five-year', 'CMP:number', 'pięć lat', { pos: 'adj', fm: 'five years', ex: [['Mój {pięcioletni} syn umie już czytać.', 'My five-year-old son can already read.']] }],
    ['jednorazowy', 'jedn|-o-|raz|-owy', 'disposable, single-use; one-off', 'CMP:number', 'jeden raz', { pos: 'adj', fm: 'one time', ex: [['Nie używam {jednorazowych} kubków.', 'I don’t use disposable cups.']] }],
    ['dwujęzyczny', 'dwu|języcz|-ny', 'bilingual', 'CMP:number', 'dwa języki', { pos: 'adj', fm: 'two languages (tongues)', ex: [['To jest {dwujęzyczna} szkoła.', 'This is a bilingual school.']] }],
    ['dwupokojowy', 'dwu|pokoj|-owy', 'two-room', 'CMP:number', 'dwa pokoje', { pos: 'adj', fm: 'two rooms', ex: [['Szukamy {dwupokojowego} mieszkania.', 'We’re looking for a two-room flat.']] }],
    ['pięciogwiazdkowy', 'pięcio|gwiazd|-k|-owy', 'five-star', 'CMP:number', 'pięć gwiazdek', { pos: 'adj', fm: 'five (little) stars', gl: ['five', 'star', 'little', 'of …'], ex: [['Nie stać nas na {pięciogwiazdkowy} hotel.', 'We can’t afford a five-star hotel.']] }],
    ['pierwszorzędny', 'pierwsz|-o-|rzęd|-ny', 'first-rate', 'CMP:number', 'pierwszy rząd', { pos: 'adj', fm: 'first row', lit: 'of the first row' }],
    ['trójkąt', 'trój|kąt', 'triangle', 'CMP:number', 'trzy kąty', { fm: 'three angles' }],
    ['dwukropek', 'dwu|krop|-ek', 'colon (:)', 'CMP:number', 'dwie kropki', { fm: 'two dots', gl: ['two', 'dot', 'little'] }],
    ['półwysep', 'pół|wysep', 'peninsula', 'CMP:number', 'wyspa', { fm: 'island', lit: 'half-island', ex: [['Hel to długi, wąski {półwysep}.', 'Hel is a long, narrow peninsula.']] }],
    ['południe', 'połu|dni|-e', 'noon; the south', 'CMP:number', 'dzień', { gl: ['half', 'day', ''], lit: 'half-day', n: 'At noon the sun stands in the south, so the word is both. In the same way *północ* is midnight and the north.', ex: [['Spotkajmy się w {południe}.', 'Let’s meet at noon.'], ['Na {południu} Polski są góry.', 'There are mountains in the south of Poland.']] }],
    ['północ', 'pół|noc', 'midnight; the north', 'CMP:number', 'noc', { lit: 'half-night', ex: [['Wróciliśmy po {północy}.', 'We got back after midnight.']] }],
    ['stulecie', 'stu|leci|-e', 'century; hundredth anniversary', 'CMP:number', 'sto lat', { fm: 'a hundred years', gl: ['hundred', 'years', ''], n: '*Sto lat!* is also the birthday song: may you live a hundred years.', ex: [['Ten kościół zbudowano w zeszłym {stuleciu}.', 'This church was built in the last century.']] }],
    ['tysiąclecie', 'tysiąc|leci|-e', 'millennium', 'CMP:number', 'tysiąc lat', { fm: 'a thousand years', gl: ['thousand', 'years', ''] }],
    ['stokrotka', 'sto|krot|-ka', 'daisy', 'CMP:number', 'stokroć', { fm: 'a hundred times', gl: ['hundred', 'times', 'the … one'], lit: 'the hundred-times one', n: 'Once the flower was simply called *stokroć*.', ex: [['Na trawniku kwitną {stokrotki}.', 'Daisies are blooming on the lawn.']] }],
    ['stonoga', 'sto|nog|-a', 'woodlouse', 'CMP:number', 'sto nóg', { fm: 'a hundred legs', gl: ['hundred', 'leg', ''], lit: 'hundred-legs', n: 'It has fourteen.' }],
  ],
});

/* ══ Verb and noun ══ */

PL.nest({
  id: 'killjoys', root: 'łami- · goli- · włóczy-', gloss: 'verb first, then its noun', kind: 'pattern',
  roots: { łam: 'break', główk: 'head', gol: 'shave', brod: 'beard', dus: 'strangle', grosz: 'penny', wierc: 'twist', pięt: 'heel', włócz: 'drag', kij: 'stick', bież: 'run', świat: 'world', pędz: 'chase', wiatr: 'wind', pas: 'graze', konik: 'little horse', wal: 'block', drog: 'road', czyśc: 'clean', but: 'shoe', mąc: 'muddy', wod: 'water' },
  m: [
    ['łamigłówka', 'łam|-i-|główk|-a', 'puzzle, brain-teaser', 'CMP:verb', 'łamać głowę', { fm: 'to rack one’s brains (“break one’s head”)', lit: 'break-head', ex: [['Lubię {łamigłówki} i krzyżówki.', 'I like brain-teasers and crosswords.']] }],
    ['golibroda', 'gol|-i-|brod|-a', 'barber (old word)', 'CMP:verb', 'golić brodę', { fm: 'to shave a beard', lit: 'shave-beard' }],
    ['dusigrosz', 'dus|-i-|grosz', 'miser, skinflint', 'CMP:verb', 'dusić grosze', { fm: 'to squeeze (“strangle”) pennies', lit: 'strangle-penny', n: 'A *grosz* is a hundredth of a złoty.', ex: [['Nie bądź takim {dusigroszem}!', 'Don’t be such a skinflint!']] }],
    ['wiercipięta', 'wierc|-i-|pięt|-a', 'fidget', 'CMP:verb', 'wiercić się', { fm: 'to fidget, twist about', lit: 'twist-heel', ex: [['Siedź spokojnie, ty {wiercipięto}!', 'Sit still, you fidget!']] }],
    ['włóczykij', 'włócz|-y-|kij', 'wanderer, tramp', 'CMP:verb', 'włóczyć kij', { fm: 'to drag a stick', nobuild: true, lit: 'drag-stick', n: 'And the Polish name of Snufkin in the Moomin books: *Włóczykij*.' }],
    ['obieżyświat', 'o-|bież|-y-|świat', 'globetrotter', 'CMP:verb', 'obiec świat', { p: 'around', fm: 'to run around the world', lit: 'run-round-the-world' }],
    ['pędziwiatr', 'pędz|-i-|wiatr', 'gadabout, one who is always rushing', 'CMP:verb', 'pędzić', { fm: 'to rush; to drive (cattle)', lit: 'chase-wind', n: '*Struś Pędziwiatr* is the Road Runner of the cartoons.' }],
    ['pasikonik', 'pas|-i-|konik', 'grasshopper', 'CMP:verb', 'paść', { fm: 'to graze (animals)', lit: 'graze-little-horse', trap: 'horse herder', ex: [['Na łące słychać {pasikoniki}.', 'You can hear grasshoppers in the meadow.']] }],
    ['zawalidroga', 'za-|wal|-i-|drog|-a', 'someone who is always in the way', 'CMP:verb', 'zawalić drogę', { p: 'over', fm: 'to block the road', lit: 'block-road' }],
    ['czyścibut', 'czyśc|-i-|but', 'shoeshine man', 'CMP:verb', 'czyścić buty', { fm: 'to clean shoes', lit: 'clean-shoe' }],
    ['mąciwoda', 'mąc|-i-|wod|-a', 'troublemaker, stirrer', 'CMP:verb', 'mącić wodę', { fm: 'to muddy the water', lit: 'muddy-water' }],
  ],
});
