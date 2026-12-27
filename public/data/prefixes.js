/* ═══════════════════════════════════════════════════════════════
   data/prefixes.js — Module: Prefixes & aspect (przedrostki)

   The rules, and the verbs that need their forms written out. The
   verb families themselves are in families.js.
   ═══════════════════════════════════════════════════════════════ */

/* ══ Prefixed verbs: conjugations (so sentences can be checked) ══ */

// Hidden bases: stems that only live inside prefixed verbs.
PL.verb('łożyć', { m: 'to put (only in prefixed verbs: położyć, włożyć…)', asp: 'pf', hidden: 'bound', cls: 'v-ysz',
  pres: 'łożę łożysz łoży łożymy łożycie łożą', past: 'łożył łożyła łożyło łożyli łożyły', imp: 'łóż łóżmy łóżcie' });
PL.verb('kładać', { m: 'to put (only in prefixed verbs)', asp: 'impf', hidden: 'bound', cls: 'v-am',
  pres: 'kładam kładasz kłada kładamy kładacie kładają', past: 'kładał kładała kładało kładali kładały', imp: 'kładaj kładajmy kładajcie' });
PL.verb('pisywać', { m: 'to write (now and then)', asp: 'impf', hidden: true, cls: 'v-uje',
  pres: 'pisuję pisujesz pisuje pisujemy pisujecie pisują', past: 'pisywał pisywała pisywało pisywali pisywały', imp: 'pisuj pisujmy pisujcie' });
PL.verb('jeżdżać', { m: 'to ride (only in prefixed verbs: wyjeżdżać…)', asp: 'impf', hidden: 'bound', cls: 'v-am',
  pres: 'jeżdżam jeżdżasz jeżdża jeżdżamy jeżdżacie jeżdżają', past: 'jeżdżał jeżdżała jeżdżało jeżdżali jeżdżały', imp: 'jeżdżaj jeżdżajmy jeżdżajcie' });
PL.verb('bierać', { m: 'to take (only in prefixed verbs: wybierać…)', asp: 'impf', hidden: 'bound', cls: 'v-am',
  pres: 'bieram bierasz biera bieramy bieracie bierają', past: 'bierał bierała bierało bierali bierały', imp: 'bieraj bierajmy bierajcie' });
PL.verb('mawiać', { m: 'to say (now and then)', asp: 'impf', hidden: true, cls: 'v-am',
  pres: 'mawiam mawiasz mawia mawiamy mawiacie mawiają', past: 'mawiał mawiała mawiało mawiali mawiały', imp: 'mawiaj mawiajmy mawiajcie' });
PL.verb('powiadać', { m: 'to say (old)', asp: 'impf', hidden: true, cls: 'v-am',
  pres: 'powiadam powiadasz powiada powiadamy powiadacie powiadają', past: 'powiadał powiadała powiadało powiadali powiadały', imp: 'powiadaj powiadajmy powiadajcie' });
PL.verb('glądać', { m: 'to look (only in prefixed verbs: oglądać…)', asp: 'impf', hidden: 'bound', cls: 'v-am',
  pres: 'glądam glądasz gląda glądamy glądacie glądają', past: 'glądał glądała glądało glądali glądały', imp: 'glądaj glądajmy glądajcie' });
PL.verb('jrzeć', { m: 'to look (only in prefixed verbs: obejrzeć…)', asp: 'pf', hidden: 'bound', cls: 'v-ysz',
  pres: 'jrzę jrzysz jrzy jrzymy jrzycie jrzą', past: 'jrzał jrzała jrzało jrzeli jrzały', imp: 'jrzyj jrzyjmy jrzyjcie' });
PL.verb('myślić', { m: 'to think (only in prefixed verbs: wymyślić…)', asp: 'pf', hidden: 'bound', cls: 'v-isz',
  pres: 'myślę myślisz myśli myślimy myślicie myślą', past: 'myślił myśliła myśliło myślili myśliły', imp: 'myśl myślmy myślcie' });

// Real base verbs that the families need.
PL.verb('prowadzić', { m: 'to lead; to drive (a car); to run (a business); to conduct, carry on (talks, research)', asp: 'impf', cls: 'v-isz',
  pres: 'prowadzę prowadzisz prowadzi prowadzimy prowadzicie prowadzą', past: 'prowadził prowadziła prowadziło prowadzili prowadziły',
  imp: 'prowadź prowadźmy prowadźcie' });
PL.verb('patrzeć', { m: 'to look', asp: 'impf', cls: 'v-ysz',
  pres: 'patrzę patrzysz patrzy patrzymy patrzycie patrzą', past: 'patrzył/patrzał patrzyła/patrzała patrzyło/patrzało patrzyli/patrzeli patrzyły/patrzały',
  imp: 'patrz patrzmy patrzcie' });
PL.verb('rozmawiać', { m: 'to talk, have a conversation', asp: 'impf', cls: 'v-am',
  pres: 'rozmawiam rozmawiasz rozmawia rozmawiamy rozmawiacie rozmawiają', past: 'rozmawiał rozmawiała rozmawiało rozmawiali rozmawiały',
  imp: 'rozmawiaj rozmawiajmy rozmawiajcie' });
PL.verb('płakać', { m: 'to cry', asp: 'impf', cls: 'v-esz',
  pres: 'płaczę płaczesz płacze płaczemy płaczecie płaczą', past: 'płakał płakała płakało płakali płakały', imp: 'płacz płaczmy płaczcie' });
PL.verb('gadać', { m: 'to chat, natter (colloquial)', asp: 'impf', cls: 'v-am',
  pres: 'gadam gadasz gada gadamy gadacie gadają', past: 'gadał gadała gadało gadali gadały', imp: 'gadaj gadajmy gadajcie' });
PL.verb('chorować', { m: 'to be ill', asp: 'impf', cls: 'v-uje',
  pres: 'choruję chorujesz choruje chorujemy chorujecie chorują', past: 'chorował chorowała chorowało chorowali chorowały' });

// iść family — irregular, so given in full.
PL.verb('wyjść', { m: 'to go out, leave; to come out (a book, a film)', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'wyjdę wyjdziesz wyjdzie wyjdziemy wyjdziecie wyjdą', past: 'wyszedł wyszła wyszło wyszli wyszły', imp: 'wyjdź wyjdźmy wyjdźcie' });
PL.verb('wejść', { m: 'to go in, enter', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'wejdę wejdziesz wejdzie wejdziemy wejdziecie wejdą', past: 'wszedł weszła weszło weszli weszły', imp: 'wejdź wejdźmy wejdźcie' });
PL.verb('przyjść', { m: 'to come, arrive', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'przyjdę przyjdziesz przyjdzie przyjdziemy przyjdziecie przyjdą', past: 'przyszedł przyszła przyszło przyszli przyszły', imp: 'przyjdź przyjdźmy przyjdźcie' });
PL.verb('odejść', { m: 'to walk away, leave (for good); to come off (paint, a sole)', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'odejdę odejdziesz odejdzie odejdziemy odejdziecie odejdą', past: 'odszedł odeszła odeszło odeszli odeszły', imp: 'odejdź odejdźmy odejdźcie' });
PL.verb('dojść', { m: 'to get to, reach (on foot)', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'dojdę dojdziesz dojdzie dojdziemy dojdziecie dojdą', past: 'doszedł doszła doszło doszli doszły', imp: 'dojdź dojdźmy dojdźcie' });
PL.verb('przejść', { m: 'to cross; to go through; to pass', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'przejdę przejdziesz przejdzie przejdziemy przejdziecie przejdą', past: 'przeszedł przeszła przeszło przeszli przeszły', imp: 'przejdź przejdźmy przejdźcie' });
PL.verb('zejść', { m: 'to go down', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'zejdę zejdziesz zejdzie zejdziemy zejdziecie zejdą', past: 'zszedł zeszła zeszło zeszli zeszły', imp: 'zejdź zejdźmy zejdźcie' });
PL.verb('podejść', { m: 'to walk up to, approach', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'podejdę podejdziesz podejdzie podejdziemy podejdziecie podejdą', past: 'podszedł podeszła podeszło podeszli podeszły', imp: 'podejdź podejdźmy podejdźcie' });
PL.verb('nadejść', { m: 'to come, arrive (of time, news)', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'nadejdę nadejdziesz nadejdzie nadejdziemy nadejdziecie nadejdą', past: 'nadszedł nadeszła nadeszło nadeszli nadeszły' });
PL.verb('obejść', { m: 'to walk around; to get around (a rule)', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'obejdę obejdziesz obejdzie obejdziemy obejdziecie obejdą', past: 'obszedł obeszła obeszło obeszli obeszły', imp: 'obejdź obejdźmy obejdźcie' });
PL.verb('najść', { m: 'to come over (a mood, an urge)', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'najdę najdziesz najdzie najdziemy najdziecie najdą', past: 'naszedł naszła naszło naszli naszły', imp: 'najdź najdźmy najdźcie' });
PL.verb('wzejść', { m: 'to rise (sun, moon); to come up (plants)', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'wzejdę wzejdziesz wzejdzie wzejdziemy wzejdziecie wzejdą', past: 'wzeszedł wzeszła wzeszło wzeszli wzeszły' });
PL.verb('rozejść', { m: '(się) to disperse; to split up', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'rozejdę rozejdziesz rozejdzie rozejdziemy rozejdziecie rozejdą', past: 'rozszedł rozeszła rozeszło rozeszli rozeszły', imp: 'rozejdź rozejdźmy rozejdźcie' });
PL.verb('ujść', { m: 'to escape; to get away with', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'ujdę ujdziesz ujdzie ujdziemy ujdziecie ujdą', past: 'uszedł uszła uszło uszli uszły', imp: 'ujdź ujdźmy ujdźcie' });
PL.verb('zajść', { m: 'to drop in; to set (of the sun); to go (too) far; to occur (a change, a mistake)', asp: 'pf', base: 'iść', cls: 'v-esz', pres: 'zajdę zajdziesz zajdzie zajdziemy zajdziecie zajdą', past: 'zaszedł zaszła zaszło zaszli zaszły', imp: 'zajdź zajdźmy zajdźcie' });

// Verbs in -stać: the past of *stać*, the future of *stanąć* (przestał, przestanę).
[['przestać', 'to stop (doing)', 1], ['powstać', 'to arise, come into being; to rise up', 1], ['zastać', 'to find (someone in)'], ['przystać', 'to agree to', 1],
 ['rozstać', '(się) to part, split up', 1], ['ustać', 'to cease, die down'], ['nastać', 'to set in'],
].forEach(([w, m, imp]) => {
  const p = w.slice(0, -4), all = (stem, ends) => ends.split(' ').map(e => p + stem + e).join(' ');
  PL.verb(w, { m, asp: 'pf', base: 'stać', cls: 'v-esz', pres: all('stan', 'ę iesz ie iemy iecie ą'), past: all('sta', 'ł ła ło li ły'), imp: imp ? all('sta', 'ń ńmy ńcie') : null });
});

// Every other prefixed verb gets its forms and its partner from its row in families.js
// (js/conjugate.js does it). Here are only the ones with a meaning of their own as well.
[['ob', 'chodzić', 'to walk around; to celebrate; to concern', 'impf'], ['u', 'chodzić', 'to escape; to be considered (za)', 'impf'],
 ['u', 'dawać', 'to pretend; (się) to succeed, work out; to go (formal)', 'impf'], ['wy', 'kładać', 'to lay out; to lecture', 'impf'],
 ['roz', 'jechać', 'to run over; (się) to drive off in all directions', 'pf'], ['wy', 'prowadzić', 'to lead out; (się) to move out', 'pf'],
 ['prze', 'prowadzić', 'to carry out; (się) to move house', 'pf'],
].forEach(([p, base, m, asp]) => PL.verb(p + base, { from: [p, base], m, asp }));

PL.noun('wybór', { g: 'm3', m: 'choice', cls: 'n-m-hard',
  sg: 'wybór wyboru wyborowi wybór wyborem wyborze wyborze',
  pl: 'wybory wyborów wyborom wybory wyborami wyborach wybory' });

/* ══ Module ══ */

PL.module('prefixes', {
  t: 'Prefixes', pl: 'Przedrostki',
  blurb: 'One verb, many meanings: *wy-jść*, *przy-jść*, *od-ejść* …',
  intro: 'Polish makes new verbs by putting a **prefix** in front of an old one. The prefix usually adds a direction (*w-* in, *wy-* out, *przy-* arriving, *od-* away), and it almost always makes the verb **perfective**: one finished action. There are about sixteen of them, and once you know them, words you have never seen become guessable: *wyjść* (go out), *wynieść* (carry out), *wypić* (drink up). Meanings drift over the centuries, so that *przepis* is a recipe and *zawód* a profession, but the original picture usually still shows through. Every family in the table is taken apart piece by piece.',
});

PL.groups('prefixes', [
  { id: 'PFX', t: 'Prefixes', pl: 'przedrostki', intro: 'Each prefix has a core picture, usually a direction, and a few figurative uses. The examples come from many different roots, because the point is to recognise the prefix anywhere.' },
  { id: 'ASP', t: 'Aspect', pl: 'aspekt', intro: 'Almost every verb comes as a pair: **imperfective** (ongoing, repeated, in general) and **perfective** (one complete action, with a result). Prefixes create perfectives; suffixes like *-ywać* turn them back into imperfectives.' },
  { id: 'LEMP', t: 'Dictionary form', pl: 'bezokolicznik', pattern: 'alternations', intro: 'Finding the infinitive of a prefixed verb form: *wyszła → wyjść, przyniósł → przynieść, odpowiem → odpowiedzieć*.' },
]);

// What a prefix says when a word does not say it for itself (the `p` of its row in families.js).
PL.affixes({
  'w-': 'in', 'we-': 'in', 'wy-': 'out', 'przy-': 'to, onto', 'od-': 'away, back', 'ode-': 'away, back', 'do-': 'as far as',
  'prze-': 'across, over', 'z-': 'down, together', 'ze-': 'down, together', 's-': 'down, together', 'ś-': 'down, together',
  'za-': 'behind, over', 'po-': 'a while', 'pó-': 'off', 'roz-': 'apart', 'roze-': 'apart', 'pod-': 'under, up to', 'pode-': 'under, up to',
  'nad-': 'over', 'nade-': 'over', 'o-': 'around', 'ob-': 'around', 'obe-': 'around', 'u-': 'away', 'na-': 'onto',
  'wz-': 'up', 'ws-': 'up', 'wze-': 'up', 'wez-': 'up', 'pro-': 'forth', 'bez-': 'without', 'nie-': 'not',
});

/* ══ Rules ══ */

// The words in bold are the labels (`p`) that the families use.
PL.rules('prefixes', 'PFX', {
  'PFX:w': { o: 1, f: 3, t: '*w- / we-*: in',
    x: '**In**: *wejść* (go in), *wjechać* (drive in), *wnieść* (carry in), *wpisać* (enter in a form), *włożyć* (put in, put on clothes). It is the same *in* when you *wmówić* something (talk someone into believing it) or *wrobić* someone (frame them). Before a difficult cluster it is *we-*.' },
  'PFX:wy': { o: 2, f: 3, t: '*wy-*: out; to the end',
    x: '**Out**: *wyjść* (go out), *wyjechać* (leave), *wynieść* (carry out), *wymyślić* (think up). **To the end**, until there is no more to do: *wypić* (drink up), *wyspać się* (get enough sleep), *wyuczyć się* (learn thoroughly). Now and then just **done**: *wyczyścić* (clean).' },
  'PFX:przy': { o: 3, f: 3, t: '*przy-*: arriving; onto; close',
    x: '**Arriving**: *przyjść* (come), *przyjechać* (arrive), *przynieść* (bring), *przysłać* (send here). **Onto** something, or **close** up to it: *przykryć* (cover), *przybić* (nail on), *przyciągnąć* (attract), *przyglądać się* (watch closely). **To** someone: *przyznać* (award), *przyjąć* (accept, take in), *przypomnieć* (remind). Now and then only **a little**: *przystanąć* (pause), *przyciąć* (trim).' },
  'PFX:od': { o: 4, f: 3, t: '*od- / ode-*: away; back; un-',
    x: '**Away**: *odejść* (walk away), *odjechać* (depart), *odłożyć* (put aside). **Back**: *oddać* (give back), *odpisać* (write back), *odpowiedzieć* (answer). **Un-**: *odkryć* (discover, “un-cover”), *oduczyć się* (unlearn). **Off**: *odrobić* (work off). Before a difficult cluster it is *ode-*: *odebrać, odesłać*.' },
  'PFX:do': { o: 5, f: 3, t: '*do-*: as far as; extra; to the end',
    x: '**As far as** some point: *dojść* (reach), *doprowadzić* (lead to), *dożyć* (live to see). **Extra**, on top of what is there: *dodać* (add), *dopisać* (add in writing), *dokupić* (buy more). **To the end**: *dopić* (finish a drink), *doczytać* (finish reading). And **to fit** something else: *dobrać* (match), *dociąć* (cut to size).' },
  'PFX:prze': { o: 6, f: 3, t: '*prze-*: across; through; over again',
    x: '**Across**: *przejść* (cross), *przenieść* (move elsewhere), *przełożyć* (postpone, translate). **Through**: *przeżyć* (survive), *przebić* (pierce), *przemyśleć* (think through). **Over again**, often differently: *przepisać* (copy out), *przerobić* (remake), *przebrać się* (change clothes). **Too much**: *przesadzić* (overdo it), *przeuczyć się* (study too hard). **Over**, so that it lies the other way up: *przewrócić* (knock over). **Past** the others: *przeważać* (outweigh, prevail). In a few words it is **beforehand**, like *pre-*: *przepowiedzieć* (foretell), *przeznaczyć* (set aside for a purpose), *przepis* (recipe).' },
  'PFX:z': { o: 7, f: 3, t: '*z- / s- / ze-*: down; together; done',
    x: '**Down** or **off**: *zejść* (go down), *zjechać* (drive down), *zmyć* (wash off). **Together**: *zebrać* (gather), *złożyć* (put together), *zmówić się* (plot). And very often it only says **done**: *zrobić, zjeść*. The spelling follows the sound: *s-* before most voiceless consonants (*spisać, schodzić*) but *z-* before *s* and *sz* (*zszedł*), *ś-* before *ć* (*ściągnąć*), and *ze-* before a difficult cluster (*zebrać, zejść*).' },
  'PFX:za': { o: 8, f: 3, t: '*za-*: behind; for keeps; starting',
    x: '**Behind** or **over**: *zajść* (set, of the sun), *zakryć* (cover up). **To a place**: *zanieść* (take there), *zaprowadzić* (lead there), *zaglądać* (look in). **For keeps**, so that it is yours: *zapisać* (write down), *zarobić* (earn). **In place**, so that it holds: *założyć* (put on, found), *zatrzymać* (stop). **In advance**: *zamówić* (order), *zapowiedzieć* (announce). **Shut**: *zawiązać* (do up), *zastawić* (block), *zakazać* (forbid). **In place of**: *zastąpić* (replace), *zamienić* (swap). **On someone**: *zadać* (set, inflict), *zarzucić* (accuse of). **Away**: *zabrać* (take away), *zapomnieć* (forget). **Starting**: *zapłakać* (burst out crying), *zachorować* (fall ill). **Lost in it**: *zaczytać się* (get absorbed in reading), *zakochać się* (fall in love). And often just **done**: *załączyć* (attach), *zauważyć* (notice).' },
  'PFX:po': { o: 9, f: 3, t: '*po-*: a while; off; done',
    x: '**A while**: *poczytać* (read for a bit), *popatrzeć* (have a look). **Off** you go: *pójść, pojechać* (set off), *posłać* (send off). Often just **done**: *poprowadzić* (lead, run). **To pieces**: *pociąć* (cut up), *połamać* (break up). It also starts a feeling, *polubić* (come to like), covers a thing **all over**, *pokryć*, and in *podać* (hand over, pass) it is simply **over**.' },
  'PFX:roz': { o: 10, f: 2, t: '*roz- / roze-*: apart; to many; un-',
    x: '**Apart**: *rozejść się* (split up), *rozbić* (smash), *rozłożyć* (spread out), *rozebrać się* (undress). **To many**: *rozdać* (hand out), *rozesłać* (send out). **Around**, in every direction: *rozglądać się* (look around). **To and fro** between people or thoughts: *rozmawiać* (talk), *rozważyć* (weigh up, consider). **Getting going**, with *się*: *rozpłakać się* (burst into tears), *rozpisać się* (write on and on). **Un-**: *rozwiązać* (untie, solve), *rozmyślić się* (change one’s mind).' },
  'PFX:pod': { o: 11, f: 2, t: '*pod- / pode-*: under; up to; on the sly',
    x: '**Under**: *podpisać* (sign), *poddać się* (give up), *podłożyć* (put under). **Up** from below: *podnieść* (lift), *podciągnąć* (pull up). **Up to** someone or something: *podejść* (walk up to), *podjechać* (drive up to). And what is done under cover, **on the sly**: *podglądać* (spy on), *podrobić* (forge), *podprowadzić* (nick).' },
  'PFX:nad': { o: 15, f: 1, t: '*nad- / nade-*: over; approaching; extra',
    x: '**Over**, on top: *nadpisać* (overwrite). **Approaching**: *nadejść* (come, of spring or news), *nadjechać* (come, of a bus). **Extra**, beyond the measure: *nadłożyć drogi* (take a longer way), *nadrobić* (catch up on). Sometimes it only goes **a little way** in: *nadgryźć jabłko* (take a bite out of an apple). Careful: *nadać* (send a parcel) is not one of these. It is *na-dać*.' },
  'PFX:o': { o: 12, f: 2, t: '*o- / ob- / obe-*: around; all over',
    x: '**Around**: *obejść* (walk around), *opłynąć* (sail around), *oprowadzić* (show around). From every side, **all around** or **all over**: *opisać* (describe), *obejrzeć* (look over, watch), *omówić* (discuss), *obrać* (peel). It can also mean **becoming**: *ożyć* (come alive), *oślepnąć* (go blind), in *opaść* (fall, of leaves) and *opady* (rainfall) it is **down**, and sometimes only **done**: *oznaczyć* (mark, label).' },
  'PFX:u': { o: 13, f: 2, t: '*u-*: away; done; managing it',
    x: '**Away**: *ujść* (escape), *ukryć* (hide), *upłynąć* (go by, of time). **Done**, so that the result stays: *umyć* (wash), *ugotować* (cook). **Into shape** or **settled**: *ułożyć* (arrange), *ustawić* (set up), *umówić się* (arrange to meet), *usiąść* (sit down). **Managing it**: *udać się* (work out), *unieść* (manage to lift).' },
  'PFX:na': { o: 14, f: 2, t: '*na-*: onto; a lot; one’s fill',
    x: '**Onto**: *nałożyć* (put on top), *nakryć* (cover, lay the table), *namówić* (talk into). **A lot**: *narobić hałasu* (make a lot of noise), *nakupić* (buy loads), or **full**: *nalać* (pour out a glass). Sometimes just **done**: *naprawić* (repair). With *się*, **one’s fill**: *najeść się* (eat one’s fill), *nagadać się* (talk one’s fill); in *napić się* (have a drink) it has faded.' },
  'PFX:wz': { o: 16, f: 1, t: '*wz- / ws- / wze- / wez- / w-*: up',
    x: '**Up**: *wzejść* (rise, of the sun), *wznieść* (raise), *wezbrać* (swell, of a river). In *wstać* (get up) it has worn down to *w-*. And *wschód*, the east, is where the sun goes up.' },
});

PL.rules('prefixes', 'ASP', {
  'ASP:pf': { o: 1.5, f: 3, t: 'Perfective partner: na-pisać, prze-czytać, z-robić',
    x: 'Many verbs get their perfective partner from a prefix that adds no new meaning, only **done**: *pisać → napisać, czytać → przeczytać, robić → zrobić, pić → wypić, myć → umyć, uczyć → nauczyć*. Which prefix it is has to be learned with each verb.' },
  'ASP:choice': { o: 4.5, f: 3, t: 'Which aspect? Ongoing vs done',
    x: '**Imperfective** for actions in progress, repeated or habitual, or talked about in general: *Codziennie czytam. Czytałem, kiedy zadzwoniłeś.* **Perfective** for one complete action with a result, and for single future events: *Przeczytałem całą książkę. Jutro to zrobię.*' },
  'ASP:ipf': { o: 7.5, f: 2, t: 'Back to imperfective: -ywać, -iwać, -ać',
    x: 'Once a prefix has made a new perfective verb, a suffix gives it an imperfective partner with the same meaning: *podpisać → podpisywać, zapisać → zapisywać, oddać → oddawać, wstać → wstawać, zamówić → zamawiać* (*ó → a*). Verbs of motion usually switch to their “regular” twin instead: *wyjść → wychodzić* (*chodzić*), *przynieść → przynosić* (*nosić*); but *wyjechać → wyjeżdżać*.' },
  'ASP:pairs': { o: 9.5, f: 2, t: 'Pairs from different roots: brać / wziąć',
    x: 'A few everyday aspect pairs are two unrelated words: *brać / wziąć* (take), *mówić / powiedzieć* (say), *widzieć / zobaczyć* (see), *oglądać / obejrzeć* (watch), *kłaść / położyć* (put).' },
  'ASP:sie': { o: 14.5, f: 1, t: 'Prefix + *się*: najeść się, wyspać się',
    x: 'With *się*, a prefix often adds a twist: **one’s fill** with *na-* (*najeść się, nagadać się*), enough of it with *wy-* (*wyspać się*), **getting going** with *roz-* (*rozpłakać się, rozchorować się*), **lost in it** with *za-* (*zaczytać się, zasiedzieć się, zakochać się*).' },
});

PL.rules('prefixes', 'LEMP', {
  'LEM:pverb': { o: 11.5, f: 2, t: 'Find the infinitive (prefixed verbs)',
    x: 'Strip the ending and keep the prefix: *wyszła → wyjść, przyniósł → przynieść, odpowiem → odpowiedzieć, zabierzesz → zabrać*. The forms of the base verb (*szła, niósł, powiem, bierzesz*) are the clue.' },
});

/* ══ A noun the examples need ══ */

PL.noun('przystanek', { g: 'm3', m: '(bus, tram) stop', cls: 'n-m-hard',
  sg: 'przystanek przystanku przystankowi przystanek przystankiem przystanku przystanku',
  pl: 'przystanki przystanków przystankom przystanki przystankami przystankach przystanki' });

/* ══ Sentences: choosing the aspect ══ */

PL.items('ASP:choice', [
  ['czytać / przeczytać', 'Co wieczór {czytam} dzieciom bajkę.', 'Every evening I read the children a story.', { n: 'Every evening = repeated → imperfective.' }],
  ['czytać / przeczytać', 'Wczoraj {przeczytałem} całą książkę.', 'Yesterday I (m.) read the whole book.', { n: 'The whole book, finished → perfective.' }],
  ['pisać / napisać', 'Kiedy zadzwoniłeś, {pisałam} list.', 'When you called, I (f.) was writing a letter.', { n: 'In progress when something else happened → imperfective.' }],
  ['pisać / napisać', 'Jutro {napiszę} do niej.', 'I’ll write to her tomorrow.', { n: 'One future event → perfective (its present form is the future).' }],
  ['robić / zrobić', 'Co teraz {robisz}?', 'What are you doing now?'],
  ['robić / zrobić', 'Już {zrobiłam} zakupy.', 'I (f.) have already done the shopping.'],
  ['kupować / kupić', 'Zawsze {kupuję} chleb w tym sklepie.', 'I always buy bread in this shop.'],
  ['kupować / kupić', 'Wczoraj {kupiłem} nowy telefon.', 'Yesterday I (m.) bought a new phone.'],
  ['jeść / zjeść', '{Zjedz} całą zupę, to dostaniesz deser.', 'Eat up all your soup and you’ll get dessert.'],
  ['jeść / zjeść', 'Nie przeszkadzaj, {jem}.', 'Don’t disturb me, I’m eating.'],
  ['pić / wypić', 'Kto {wypił} całe mleko?', 'Who drank all the milk?'],
  ['brać / wziąć', 'Zawsze {biorę} ze sobą parasol.', 'I always take an umbrella with me.'],
  ['brać / wziąć', '{Weź} ze sobą parasol!', 'Take an umbrella with you!'],
  ['mówić / powiedzieć', 'Nic nie {powiedział} i wyszedł.', 'He didn’t say a word and left.', { n: 'One completed act in a sequence → perfective.' }],
  ['mówić / powiedzieć', 'On {mówi} za szybko.', 'He speaks too fast.'],
  ['oglądać / obejrzeć', 'Co wieczór {oglądamy} wiadomości.', 'Every evening we watch the news.'],
  ['załatwiać / załatwić', 'Nie dzwoń, już wszystko {załatwiłam}.', 'Don’t call, I’ve already sorted everything out. (a woman speaking)', { n: 'Finished, as *już* says → perfective.' }],
  ['ignorować / zignorować', 'Dlaczego od wczoraj mnie {ignorujesz}?', 'Why have you been ignoring me since yesterday? (to a friend)', { n: 'Going on since yesterday → imperfective.' }],
  ['spóźniać / spóźnić', 'Ten pociąg codziennie się {spóźnia}.', 'This train is late every day.', { n: 'Every day = repeated → imperfective.' }],
  ['rozlewać / rozlać', 'Uważaj, bo {rozlejesz} kawę!', 'Careful, or you’ll spill the coffee!', { n: 'One thing that may happen any second → perfective.' }],
  ['odprowadzać / odprowadzić', 'Dziadek zawsze {odprowadzał} mnie do szkoły.', 'Grandpa always used to walk me to school.', { n: 'A habit in the past → imperfective.' }],
  ['sprzątać / posprzątać', 'Całą sobotę {sprzątałam}, a ty grałeś!', 'I spent all Saturday cleaning, and you were gaming! (a woman speaking)', { n: 'How the day was spent, not what got finished → imperfective.' }],
  ['obniżać / obniżyć', 'W końcu {obniżyli|obniżono} ceny biletów!', 'They’ve finally brought down the ticket prices!', { n: '*w końcu*: at last it has happened → perfective.' }],
  ['zdawać / zdać', 'Siostra {zdała} prawo jazdy za trzecim razem.', 'My sister passed her driving test at the third attempt.', { n: '*zdawać egzamin* is to take an exam, *zdać* is to pass it.' }],
  ['szukać / poszukać', 'Od godziny {szukamy} naszego hotelu.', 'We’ve been looking for our hotel for an hour.', { n: 'Going on for an hour → imperfective.' }],
  ['przybiegać / przybiec', 'Kot {przybiega} za każdym razem, gdy otwieram lodówkę.', 'The cat comes running every time I open the fridge.', { n: 'Every time = repeated → imperfective.' }],
  ['pytać / spytać', '{Spytałem} o cenę i od razu wyszedłem.', 'I asked the price and left straight away. (a man speaking)', { n: 'One step, then the next → perfective.' }],
  ['oddawać / oddać', 'W piątek {oddam} ci resztę pieniędzy.', 'I’ll give you back the rest of the money on Friday.', { n: 'One future event → perfective (its present form is the future).' }],
]);
