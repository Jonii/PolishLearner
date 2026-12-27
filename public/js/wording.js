/* ═══════════════════════════════════════════════════════════════
   wording.js — The forms are fine, the words are not

     Idę do poczty · zrobić decyzję · Czekam dla autobusu · Kocham ci
     Jak nazywa ta ulica? · Jest już osiem · Wczoraj jem rybę

   More patterns for typical.js, and built like the ones there. In
   those a form was missing or superfluous. Here every form exists
   and even fits its neighbour, but Polish says it with another
   preposition, another verb, another tense or another aspect. Most
   of it is in tables, so a new example is often one more word in a
   list.

   Depends on: PL (core.js, analyze.js, joints.js, why.js, proof.js, typical.js)
   Adds to PL.typical.patterns; to PL.typical the helpers for whole phrases (nounAt, put, join, place …)
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { norm, CASE_NAME } = PL;
  const { matches, could, sure, cases, only, onlyNoun, loose, measures, inCase, subjectOf, settled, next, onlyVerb, capital, pron, withE, cell, BETWEEN, ORDINAL, INSTRUMENT, VEHICLE } = PL.proof;
  const { word, key, person, lex, form, before, after, has, nearest, instead, said, stretch, sentence, nominative, JOINT, NTH_EN } = PL.typical;
  const is = PL.is, { caseOf } = is;
  const at = (words, i) => (words[i] ? norm(words[i].t) : '');
  const named = r => /^\p{Lu}/u.test(r.word || '');
  const isPrep = x => x.readings[0].kind === 'prep';
  const I = v => /^[12]/.test(person(v));                                   // I, you, we
  const finite = y => is.finite(y.readings[0]);

  // Right before word i, small adverbs aside: nothing stands between the two.
  const close = (words, i, V) => { let j = i - 1; while (j >= 0 && words[j + 1] && !words[j + 1].breaks && words[j] !== V && (BETWEEN.test(norm(words[j].t)) || /^się$/.test(norm(words[j].t)))) j--; return words[j] === V && !(words[j + 1] || {}).breaks; };
  // żebym, gdybyś, oby, bym: what is wished for or imagined stands in the past form without being past
  const WISH = /^(że|jak|gdy|o|a|choć)?by(m|ś|śmy|ście)?$/;

  /* ── A noun with its adjectives, and the same in another case ── */

  // From word i on: mojej starej szkoły → { N: the noun, to: its place, adjs }
  function nounAt(words, i) {
    let j = i;
    while (words[j] && words[j].readings[0].pos === 'adj' && !is.counts(words[j].readings[0]) && next(words, j)) j++;
    const N = words[j], n = N && sure(N) && !N.digits && (N.readings[0].pos === 'noun' ? N.readings[0] : could(N).find(r => r.pos === 'noun'));
    return n ? { N, n, w: n.word, to: j, adjs: words.slice(i, j) } : null;
  }
  // → 'moją starą szkołę', or '' where a form is missing
  const put = ({ N, adjs }, c) => { const keep = (y, f) => (f && capital(y) && !y.starts ? f[0].toLocaleUpperCase('pl') + f.slice(1) : f), all = [...adjs.map(a => keep(a, inCase(a, c, N)[0])), keep(N, inCase(N, c)[0])]; return all.every(Boolean) ? all.join(' ') : ''; };
  // Somebody in another case, noun or pronoun: do mnie, na ciebie, nim
  const WHOM = { mnie: 'ja', mi: 'ja', cię: 'ty', ciebie: 'ty', ci: 'ty', tobie: 'ty', go: 'on', jego: 'on', mu: 'on', jemu: 'on', niego: 'on', nim: 'on', ją: 'ona', nią: 'ona', jej: 'ona', niej: 'ona', nas: 'my', nam: 'my', nami: 'my', was: 'wy', wam: 'wy', wami: 'wy', ich: 'oni', im: 'oni', nich: 'oni' };
  // A preposition in front, with its e where it needs one. '' as the preposition: none.
  const join = (prep, text) => (text ? `${prep ? `${withE(prep, norm(text))} ` : ''}${text}` : '');
  // The whole phrase, from word a to the end of NP, said with another preposition and case.
  const swap = (words, a, NP, frame, f) => { const [prep, c] = frame.includes(' ') ? frame.split(' ') : ['', frame], text = join(prep, put(NP, c)); return text && text !== said(words.slice(a, NP.to + 1)) ? { now: [], fix: instead(words, a, NP.to, text), ...f } : null; };
  // Somebody who goes. Not: Co leci w kinie? Jak ci idzie w szkole?
  const mover = (x, words) => { const V = x.had.verb, S = V && !I(V) && subjectOf(words, words.indexOf(V)); return V && (I(V) || (S && (PL.isPerson(S.x) || /^(on|ona|oni|one)$/.test(norm(S.x.t))))); };
  const doer = (x, words) => { const V = x.had.verb; return V && (I(V) || settled(words, V)); };

  /* ── Where to, and where ── */

  // na: open ground, events, offices that used to be a counter. do and w: whatever has walls around it.
  const ON = /^(poczta|lotnisko|dworzec|przystanek|uniwersytet|uczelnia|politechnika|basen|koncert|mecz|impreza|wesele|spacer|wycieczka|plaża|stadion|lekcja|wykład|obiad|kolacja|śniadanie|konferencja|wystawa|zakupy|przyjęcie|pogrzeb|trening|randka|zebranie|festiwal|dyskoteka|rynek|parking|targ|działka|cmentarz|policja|urlop)$/;
  const AS_FAR = /^(lotnisko|dworzec|przystanek|plaża|stadion|rynek|parking|targ|cmentarz)$/;                          // biec do dworca: as far as the station
  const STAND = /^(poczta|lotnisko|dworzec|przystanek|koncert|mecz|impreza|wesele|spacer|wycieczka|plaża|stadion|wykład|parking|urlop|działka|cmentarz)$/;
  const INTO = /^(sklep|szkoła|kino|teatr|restauracja|bank|kościół|biblioteka|apteka|szpital|muzeum|park|hotel|przedszkole|księgarnia|piekarnia|supermarket|kawiarnia|dom|biuro)$/;
  const LANDS = /^(Węgry|Kuba|Malta|Cypr|Śląsk|Mazury|Mazowsze|Podlasie|Pomorze|Kaszuby|Bałkany|Kaukaz|Hawaje|Kreta|Sycylia|Majorka|Korsyka|Madagaskar|Jamajka|Filipiny|Karaiby|Grenlandia|Antarktyda|Sahara)$/;    // na Węgry, na Węgrzech
  // Heard with both, or no place one is in as one is in a town: rivers and seas, peaks and planets, a university, a website, a feast
  const EITHER = new RegExp(`^(${'Ukraina Białoruś Litwa Łotwa Słowacja Islandia Hel Krym Floryda Zelandia Ruś Korea Alaska Syberia Tajwan Haiti Portoryko Tatry Himalaje Everest Giewont Etna Wisła Bug Dunaj Ren Sekwana Tamiza Nil Amazonka Niagara Pacyfik Atlantyk Bałtyk Mars Wenus Kreml Harvard Cambridge Oksford Facebook Wikipedia Koran Polonia Eurowizja Halloween Wielkanoc'.split(' ').join('|')})$`);
  const place = r => named(r) && r.pos === 'noun' && !EITHER.test(r.word) && !/name|pet form|member of|Virgin/.test((lex(r.word) || {}).m || 'name') && !/^m[12]$/.test((lex(r.word) || {}).g);
  const GOES = /^(iść|pójść|chodzić|jechać|pojechać|jeździć|lecieć|polecieć|latać|wybierać się|wybrać się|wyjechać|wyjeżdżać|biec|pobiec|przyjechać|przyjeżdżać|przyjść|przychodzić|wrócić|wracać)$/;
  const LIVES = /^(być|mieszkać|zamieszkać|pracować|studiować|siedzieć|czekać|poczekać|zaczekać|spotkać się|spotykać się|uczyć się|żyć)$/;
  const FROM = /^(pochodzić|być|przyjechać|przyjeżdżać|wrócić|wracać|przylecieć)$/;

  function whereTo(x, i, words) {
    const w = norm(x.t), V = x.had.verb, name = V && sure(V) ? PL.dictionaryForm(V) : '';
    if (!/^(do|na|we?|od)$/.test(w) || !isPrep(x) || !name || !next(words, i)) return null;
    const NP = nounAt(words, i + 1), goes = GOES.test(name), lives = LIVES.test(name), W = NP && words[NP.to + 1];
    if (!NP || (NP.adjs.some(loose) && !NP.adjs.every(a => /^(ten|tamten)$/.test(word(a)))) || (W && !W.breaks && !isPrep(W) && is.nominal(W.readings[0]))) return null;      // w poczcie sztandarowym
    const beside = nearest(words, i) === V, c = cases(NP.N), p = place(NP.n), on = ON.test(NP.w), into = INTO.test(NP.w);
    const go = why => ({ by: V.t, why, rule: 'ACC:motion' }), stay = why => ({ now: [], by: V.t, why, rule: 'LOC:w-na' });
    if (w === 'do' && goes && (on || LANDS.test(NP.w)) && c.has('GEN') && at(words, i - 1) !== 'aż' && !(AS_FAR.test(NP.w) && !(/^(iść|pójść|jechać|pojechać)$/.test(name) && doer(x, words) && !stretch(words, i).some(y => /^(autobus|tramwaj|pociąg|droga|ulica|metro)$/.test(word(y)))))) return swap(words, i, NP, 'na ACC', go(`*${NP.w}* goes with *na*: *na* and the accusative where you are going, *na* and the locative where you are`));
    if (w === 'na' && goes && beside && into && c.has('ACC')) return swap(words, i, NP, 'do GEN', { ...go(`*${NP.w}* is a place you go into: *do* and the genitive`), rule: 'GEN:do-z-od' });
    if (/^we?$/.test(w) && goes && beside && mover(x, words) && !measures(NP.N) && (into || p) && (c.has('LOC') || (c.has('ACC') && (into || (/^sg/.test(NP.n.key) && !/^(Polska|Europa)$/.test(NP.w))))) && !/^(las|park)$/.test(NP.w)) return swap(words, i, NP, LANDS.test(NP.w) ? 'na ACC' : 'do GEN', { ...go(`Where somebody is going is *do* and the genitive; *w* says where they are`), rule: 'GEN:do-z-od' });
    if (w === 'od') return FROM.test(name) && close(words, i, V) && p && c.has('GEN') ? { now: [withE('z', norm(words[i + 1].t))], by: V.t, why: 'Out of a country or a town is *z*; *od* is from a person', rule: 'GEN:do-z-od' } : null;
    if (!lives || NP.adjs.length > 1) return null;
    if (/^we?$/.test(w) && c.has('LOC') && (STAND.test(NP.w) || LANDS.test(NP.w)) && !W) return { ...stay(`*${NP.w}* goes with *na*: *na ${put(NP, 'LOC')}*`), now: ['na'] };
    return w === 'na' && c.has('LOC') && doer(x, words) && ((into && !/^(dom|biuro)$/.test(NP.w)) || (p && !LANDS.test(NP.w))) ? { ...stay(`Inside a building, a town or a country is *w*: *${join('w', put(NP, 'LOC'))}*`), now: [withE('w', norm(words[i + 1].t))] } : null;
  }

  // Idę szkoła, Jadę Kraków, Mieszkam Warszawa: no preposition at all
  function noPreposition(x, i, words) {
    const V = x.had.verb;
    if (!V || x.had.gov || x.breaks || !sure(V) || !sure(x) || !I(V) || nearest(words, i) !== V || x.digits) return null;
    const NP = nounAt(words, i), name = PL.dictionaryForm(V), goes = /^(iść|pójść|jechać|pojechać|chodzić|jeździć|wracać|wrócić)$/.test(name);
    if (!NP || (NP.to > i && NP.adjs.some(loose)) || !(goes || /^(mieszkać|zamieszkać)$/.test(name))) return null;
    const p = capital(NP.N) && place(NP.n), on = ON.test(NP.w), into = INTO.test(NP.w), sees = goes && !capital(NP.N) && PL.isPerson(NP.N) && /^sg/.test(NP.n.key);
    if (!(p || on || into || sees) || !(p ? could(NP.N).some(r => caseOf(r) === 'NOM') && !cases(NP.N).has('INS') : only(NP.N, ['NOM', 'ACC', 'VOC', ...(sees ? ['DAT'] : [])]))) return null;
    const na = LANDS.test(NP.w) || (goes && on);
    return swap(words, i, NP, goes ? (na ? 'na ACC' : 'do GEN') : na ? 'na LOC' : 'w LOC', { by: V.t, why: goes ? `Where you go needs a preposition: *${na ? 'na*, with the accusative' : 'do*, with the genitive'}` : 'Where you live needs a preposition: *w* or *na*, with the locative', rule: goes ? (na ? 'ACC:motion' : 'GEN:do-z-od') : 'LOC:w-na' });
  }

  // Poszliśmy do Austrii: on foot
  const RIDE = { iść: 'jechać', pójść: 'pojechać', chodzić: 'jeździć', przyjść: 'przyjechać', przychodzić: 'przyjeżdżać' };
  function onFoot(x, i, words) {
    const ride = RIDE[word(x)];
    if (!ride || !onlyVerb(x) || !(finite(x) || key(x) === 'inf')) return null;
    const right = after(words, i), k = right.findIndex(y => norm(y.t) === 'do' && isPrep(y)), N = right[k + 1];
    if (k < 0 || right.slice(0, k).some(y => !BETWEEN.test(norm(y.t)) && !nominative(y) && !measures(y) && y.readings[0].pos !== 'adj') || !N || !capital(N) || !sure(N) || !place(N.readings[0]) || has(sentence(words, i), /^(pieszo|piechotą|piechotę|pielgrzym(ka|ką|ce|kę|i)|nog(ach|i)|spacerem|jezus|mojżesz|maryja|józef|apostoł.*|pielgrzym.*|wojsk(o|a)|armia|żołnierz.*|rycerz.*|król(owie)?)$/)) return null;
    const now = form(ride, key(x));
    return now ? { now: [now], by: N.t, why: `*${word(x)}* is on foot. To another town or country you go by something: *${ride}*`, rule: 'MOT:foot' } : null;
  }

  // Jedziemy przez samochód → samochodem
  function through(x, i, words) {
    const V = x.had.verb, N = next(words, i) ? words[i + 1] : null;
    if (!/^(przez|na|w|z)$/.test(norm(x.t)) || !isPrep(x) || !V || !N || !onlyNoun(N) || !could(N).every(r => VEHICLE.test(r.word)) || !/^((po|przy|wy|do)?jechać|(przy|wy|do)?jeżdżać|jeździć|podróżować|(po)?lecieć|latać|płynąć|wracać|wrócić)$/.test(word(V))) return null;
    if (norm(x.t) !== 'przez') return null;                                                                              // na rowerze, w samochodzie
    const now = inCase(N, 'INS')[0];
    return now ? { now: [], fix: instead(words, i, i + 1, now), by: N.t, why: 'What you travel by stands in the instrumental, without a preposition', rule: 'INS:means' } : null;
  }

  // Zadzwonię ci, Dzwonię mamie: ringing somebody up needs do
  function phone(x, i, words) {
    const V = x.had.verb, w = norm(x.t);
    if (!V || !/^(za|od|po)?dzwonić$|^(za)?telefonować$/.test(word(V)) || x.had.gov || !sure(V) || !mover(x, words) || after(words, i).some(finite)) return null;
    if (WHOM[w] && /^(mi|ci|mu|jej|nam|wam|im|cię|go|ją|mnie|ciebie|was|nas)$/.test(w) && !(next(words, i) && /^(jej|im)$/.test(w) && words[i + 1].readings[0].pos === 'noun') && !after(words, i).some(y => onlyNoun(y) && !y.had.gov && cases(y).has('ACC') && !measures(y))) return { now: [`do ${pron(WHOM[w], 'GEN', true)}`], by: V.t, why: `*${PL.dictionaryForm(V)}* goes with *do*, whoever you ring: *do mnie, do mamy*`, rule: 'GOV:gen' };
    const NP = nounAt(words, i);
    if (!NP || nearest(words, i) !== V || !PL.isPerson(NP.N) || cases(NP.N).has('GEN') || cases(NP.N).has('NOM')) return null;
    return swap(words, i, NP, 'do GEN', { by: V.t, why: `*${PL.dictionaryForm(V)}* goes with *do*, whoever you ring: *do mnie, do mamy*`, rule: 'GOV:gen' });
  }

  // Ta wyspa do raj dla dzieci → to: d and t sound alike to a Finn
  function isNotTo(x, i, words) {
    if (norm(x.t) !== 'do' || x.breaks || !isPrep(x) || !next(words, i)) return null;
    const all = stretch(words, i), P = words[i - 1], NP = nounAt(words, i + 1);
    if (!P || !NP || P.had.gov || !onlyNoun(P) || !cases(P).has('NOM') || cases(NP.N).has('GEN') || !cases(NP.N).has('NOM') || all.some(y => is.verb(y.readings[0]) || /^(nie|jest|trzeba|można)$/.test(norm(y.t))) || !sentence(words, i).some(y => y.mark)) return null;
    return { now: [], fix: instead(words, i, NP.to, `to ${said(words.slice(i + 1, NP.to + 1))}`), by: NP.N.t, why: `*do* is “to” and takes the genitive. What stands between two nouns like an “is” is *to*: *${norm(P.t)} to ${norm(NP.N.t)}*`, rule: 'NOM:to-jest' };
  }

  /* ── The right partner ── */

  // verb or adjective: what it goes with, then the prepositions a learner tries instead. Only those that are never right there.
  const PAIRS = {
    'czekać|poczekać|zaczekać': ['na ACC', 'dla'],
    'szukać|poszukać': ['GEN', 'dla za'],
    'słuchać|posłuchać': ['GEN', 'do'],
    'prosić|poprosić|pytać|zapytać|pytać się|zapytać się': ['o ACC', 'dla za'],
    'interesować się|zainteresować się': ['INS', 'w o na dla'],
    'zajmować się': ['INS', 'z w o'],
    'opiekować się': ['INS', 'o z dla'],
    'bać się': ['GEN', 'od z przed'],
    'myśleć|pomyśleć': ['o LOC', 'na dla'],
    'marzyć': ['o LOC', 'na z w dla'],
    'zapomnieć|zapominać|pamiętać': ['o LOC', 'na dla'],
    'rozmawiać|porozmawiać': ['z INS', 'do dla'],
    'spotkać się|spotykać się|pokłócić się|kłócić się|przywitać się|pożegnać się': ['z INS', 'do dla'],
    'zakochać się': ['w LOC', 'z do na o dla'],
    'śmiać się': ['z GEN', 'na nad dla'],
    'składać się': ['z GEN', 'od'],
    'różnić się': ['od GEN', 'do'],
    'tęsknić': ['za INS', 'dla o na po'],
    'dbać|zadbać': ['o ACC', 'dla za na'],
    'cieszyć się|ucieszyć się': ['z GEN', 'dla'],
    'należeć': ['do GEN', 'dla'],
    'wierzyć|uwierzyć': ['w ACC', 'na'],
    'opowiadać|opowiedzieć': ['o LOC', 'na'],
    'płacić|zapłacić': ['za ACC', 'dla'],
    'zależeć': ['od GEN', 'na'],
    'uczestniczyć': ['w LOC', 'na do'],
    'używać': ['GEN', 'z'],
    'potrzebować': ['GEN', 'dla'],
    'zadowolony|dumny': ['z GEN', 'o na dla'],
    'zainteresowany': ['INS', 'w o z na'],
    'zajęty': ['INS', 'z'],
    'zmęczony': ['INS', 'z od'],
    'pełny|pełen': ['GEN', 'z od'],
    'podobny': ['do GEN', 'z'],
  };
  const PAIR = {};
  Object.entries(PAIRS).forEach(([w, row]) => w.split('|').forEach(k => { PAIR[k] = row; }));
  // zależy mi na tobie, zapłacić dla …, prosić dla kogoś o coś: there the wrong one is right
  const RIGHT = {
    należeć: (x, words) => !subjectOf(words, words.indexOf(x.had.verb || x)) || stretch(words, words.indexOf(x)).some(y => key(y) === 'inf'),      // Należy dla nich zrobić …
    tęsknić: x => norm(x.t) === 'po',                                                                                      // tęsknić po kimś, as some say it
    zależeć: (x, words) => has(stretch(words, words.indexOf(x)), /^(mi|ci|mu|jej|nam|wam|im|mnie|tobie|bardzo|komu|nikomu|komuś|sobie)$/) || !I(x.had.verb) && PL.isPerson(words[words.indexOf(x) + 1]),
  };

  function wrongPartner(x, i, words) {
    if (!isPrep(x) || !next(words, i) || x.breaks) return null;
    let j = i - 1;
    while (j > 0 && !words[j].breaks && BETWEEN.test(norm(words[j].t))) j--;
    const V = words[j], v = V && V.readings[0], name = !V || !sure(V) ? '' : is.verb(v) ? PL.dictionaryForm(V) : v.pos === 'adj' ? (/^pp/.test(v.key || '') ? ((lex(v.word) || { forms: {} }).forms.pp || [])[0] : v.word) : '';
    const row = PAIR[name], prep = norm(x.t).replace(/^([wz])e$/, '$1');
    if (!row || !row[1].split(' ').includes(prep) || (RIGHT[name] && RIGHT[name](x, words))) return null;
    const [frame] = row, [own, c] = frame.includes(' ') ? frame.split(' ') : ['', frame], w = at(words, i + 1), NP = nounAt(words, i + 1);
    if (/^(prosić|poprosić|pytać|zapytać|szukać|poszukać|potrzebować|płacić|zapłacić|spotkać się|spotykać się)$/.test(name) && prep !== 'do' && (WHOM[w] || (NP && PL.isPerson(NP.N)) || (name === 'spotkać się' && prep === 'dla'))) return null;      // Zapłaciłem dla ciebie
    // Czym się zajmujesz w życiu? Jest podobna z charakteru do matki: the right one is there as well
    if (stretch(words, i).some(y => y !== x && !(NP && words.indexOf(y) > i && words.indexOf(y) <= NP.to) && (own ? isPrep(y) && norm(y.t).replace(/^([wz])e$/, '$1') === own : !y.had.gov && y !== V && words.indexOf(y) !== i + 1 && is.nominal(y.readings[0]) && cases(y).has(c) && !cases(y).has('NOM')))) return null;
    if (NP && (NP.w === 'powód' || measures(NP.N) || /^(początek|koniec|raz|sposób|przykład|pewno|zabawa|żart|przyjemność|zdrowie|szczęście|wakacje|urlop|praca|głos|zawsze|razem)$/.test(NP.w) && !/^(szukać|potrzebować|zmęczony|zajęty|zadowolony|interesować się|dbać|zadbać)$/.test(name))) return null;                     // na początku, dla zabawy
    if (NP && NP.adjs.some(a => loose(a) && !/^(ten|tamten|taki)$/.test(word(a)))) return null;
    const why = own ? `*${name}* goes with *${own}* and the ${CASE_NAME[c]}` : `*${name}* takes no preposition, only the ${CASE_NAME[c]}`, rule = own ? PL.prepRule(own, c) : `${c}:verbs`;
    if (WHOM[w]) return { now: [], fix: instead(words, i, i + 1, join(own, pron(WHOM[w], c, !!own))), by: V.t, why, rule };
    return NP && !(NP.w === 'to' || loose(NP.N)) ? swap(words, i, NP, frame, { by: V.t, why, rule }) : null;
  }

  // Dałem bilet do Marka, Kupiłem prezent do mamy
  const GIVES = /^(dać|dawać|podarować|pokazać|pokazywać|pomóc|pomagać|podziękować|dziękować|przeszkadzać|ufać|zaufać|pożyczyć|współczuć|zazdrościć)$/;
  const GIFT = /^(prezent|niespodzianka|kwiat|kwiaty|tort|upominek)$/;
  function toWhom(x, i, words) {
    const V = x.had.verb, w = at(words, i + 1), NP = next(words, i) ? nounAt(words, i + 1) : null, to = norm(x.t);
    if (!/^(do|dla)$/.test(to) || !V || !sure(V) || !next(words, i) || (WHOM[w] && /^(jego|jej|ich)$/.test(w) && words[i + 2] && next(words, i + 1) && is.nominal(words[i + 2].readings[0])) || words.slice(words.indexOf(V), i).some(y => isPrep(y) || word(y) === 'droga') || !(WHOM[w] || (NP && cases(NP.N).has('GEN') && PL.isPerson(NP.N) && !loose(NP.N)))) return null;
    const gift = words.slice(words.indexOf(V) + 1, i).concat(words[i - 1] || []).find(y => GIFT.test(word(y)));
    if (to === 'do' && gift && /^(kupić|kupować|mieć|zrobić|robić|przynieść|szukać|być)$/.test(word(V))) return { now: ['dla'], by: gift.t, why: 'Who a present is for is *dla* and the genitive', rule: 'GEN:bez-dla' };
    if (!GIVES.test(word(V)) || (to === 'dla' && !/^(pomóc|pomagać|podziękować|dziękować|przeszkadzać|ufać|zaufać|współczuć|zazdrościć)$/.test(word(V)))) return null;
    const why = `After *${word(V)}* the person stands in the dative, without a preposition`;
    return WHOM[w] ? { now: [], fix: instead(words, i, i + 1, pron(WHOM[w], 'DAT')), by: V.t, why, rule: 'DAT:to-whom' } : swap(words, i, NP, 'DAT', { by: V.t, why, rule: 'DAT:to-whom' });
  }

  // Wyszła za mąż z Polakiem → za Polaka
  function marries(x, i, words) {
    if (!/^ze?$/.test(norm(x.t)) || !isPrep(x) || x.breaks || at(words, i - 1) !== 'mąż' || at(words, i - 2) !== 'za' || !next(words, i)) return null;
    const NP = nounAt(words, i + 1), w = at(words, i + 1), why = 'A woman goes *za mąż* and *za* somebody, with the accusative. A man *żeni się z* somebody';
    return WHOM[w] ? { now: [], fix: instead(words, i, i + 1, `za ${pron(WHOM[w], 'ACC', true)}`), by: 'za mąż', why, rule: 'GOV:acc' } : NP && cases(NP.N).has('INS') && (PL.isPerson(NP.N) || capital(NP.N)) ? swap(words, i, NP, 'za ACC', { by: 'za mąż', why, rule: 'GOV:acc' }) : null;
  }

  // Jesteśmy Finowie → Finami
  function whoWeAre(x, i, words) {
    const V = nearest(words, i);
    const S = V && !V.breaks && words[words.indexOf(V) - 1], they = !!S && /^(on|ona|oni|one)$/.test(norm(S.t));
    if (!capital(x) || x.breaks || !sure(x) || !V || word(V) !== 'być' || !(they ? /^(past|pres|fut)\.3/ : /^(past|pres|fut)\.[12]/).test(key(V)) || !onlyVerb(V) || x.had.gov || next(words, i) && is.nominal(words[i + 1].readings[0]) && !isPrep(words[i + 1])) return null;
    const n = could(x).find(r => r.pos === 'noun' && /^(sg|pl)\.NOM$/.test(r.key || '')), L = n && lex(n.word);
    if (!n || /name|pet form/.test(L.m || 'name') || !(PL.menOf(L) || /woman\b/.test(L.m)) || !n.key.startsWith(person(V).slice(1))) return null;
    const now = form(n.word, n.key.replace('NOM', 'INS'));
    return now ? { want: ['INS'], now: [now], by: 'być', why: 'What somebody is stands in the instrumental', rule: 'INS:byc' } : null;
  }

  /* ── me, you, him in the wrong case ── */

  const LIKES = /^((po|za)?kochać( się)?|(po)?lubić|widzieć|zobaczyć|znać|poznać|(z)?rozumieć|(u)?słyszeć|zapr(osić|aszać)|odwiedz(ić|ać)|spot(kać|ykać)|(za)?pytać|(po)?prosić|przepr(osić|aszać)|boleć|zaboleć|(po)?całować|przytul(ić|ać)|interesować|(o)?budzić|(z)?denerwować|ciesz?yć|kocha(ć)|(na)?uczyć|podziwiać|szanować|obserwować|zaskoczyć|obrazić)$/;
  const HELPS = /^(pom(óc|agać)|(po)?dziękować|przeszk(odzić|adzać)|ufać|zaufać|(u)?wierzyć|zazdrościć|współczuć|(s)?podobać się|(za)?smakować|powiedzieć|mówić|odpowi(edzieć|adać)|(po)?gratulować|życzyć|(za)?szkodzić|towarzyszyć|(po)?radzić|(za)?proponować|(po)?służyć)$/;
  const LONG = '*mnie* is the long form, for stress. Beside its verb it is *mi*';
  const CONTRAST = /^(i|a|tylko|też|także|również|właśnie|to|nawet|ale|albo|lub|niż|jak|ani|zwłaszcza|szczególnie)$/;
  // Nie lubię go: it is the nie that asks for a genitive
  const wants = (name, c) => (c === 'GEN' ? `*${name}* wants the accusative, and *nie* turns that into the genitive` : `*${name}* wants the ${CASE_NAME[c]}`);
  function whom(x, i, words) {
    const w = norm(x.t), V = x.had.verb, who = WHOM[w];
    if (!who || !V || x.had.gov || !sure(V) || V.readings[0].kind !== 'form' || x.breaks || !close(words, i, V) || after(words, i).some(y => finite(y) || key(y) === 'inf' || /^imp/.test(key(y)))) return null;
    const name = PL.dictionaryForm(V), all = stretch(words, i), N = next(words, i) ? words[i + 1] : null;
    if (N && CONTRAST.test(norm(N.t))) return null;                                                                       // Pomóż mnie i mojemu bratu
    const things = all.filter(y => y !== x && !y.had.gov && !measures(y) && is.nominal(y.readings[0]) && y.readings[0].pos !== 'adj' && !could(y).every(r => /NOM|VOC/.test(caseOf(r))));
    const give = c => { const now = pron(who, c); return now && now !== w ? { now: [now], by: V.t, why: w === 'mnie' && now === 'mi' ? LONG : `${wants(name, c)}: *${now}*`, rule: name === 'boleć' ? 'PRON:short' : c === 'DAT' ? 'DAT:verbs' : c === 'GEN' ? 'GEN:negation' : 'PRON:short' } : null; };
    if (LIKES.test(name) && /^(mi|ci|mu|nam|wam|im|jej)$/.test(w) && !(/^(jej|im|ci)$/.test(w) && N && is.nominal(N.readings[0])) && !(words[i - 1] && /^(jej|ci)$/.test(w) && is.nominal(words[i - 1].readings[0]) && words[i - 1].readings[0].pos === 'noun')) {
      // Budzi mi dzieci: somebody else is woken
      if (things.some(y => caseOf(y.readings[0]) !== 'DAT') && !/^(boleć|zaboleć)$/.test(name)) return null;
      if (/^(zobaczyć|widzieć|poznać|spotkać|zapytać|uczyć|nauczyć|słyszeć|usłyszeć)$/.test(name) && V.t && all.some(y => norm(y.t) === 'się')) return null;
      if (w === 'jej' && (x.had.negated || !/^(boleć|zaboleć)$/.test(name) && N)) return null;
      return give(x.had.negated && !/^(boleć|zaboleć)$/.test(name) ? 'GEN' : 'ACC');
    }
    if (HELPS.test(name) && /^(cię|go|ją|was|nas|ich|mnie|ciebie)$/.test(w) && !(w === 'ich' && N && is.nominal(N.readings[0]))) {
      if (w === 'mnie' && (all[0] === x || CONTRAST.test(at(words, i - 1)) || at(words, i - 1) === 'nie' || after(words, i).some(y => norm(y.t) === 'nie'))) return null;      // Mnie to nie smakuje. Pomógł jej, a nie mnie.
      if (/^(cię|go|ją|was|nas|ich|ciebie)$/.test(w) && (/^(powiedzieć|mówić|proponować|zaproponować|radzić|poradzić|wierzyć|uwierzyć)$/.test(name) && things.length || (w === 'go' && !/^(pomóc|pomagać|dziękować|podziękować|ufać|przeszkadzać)$/.test(name)) || key(V) === 'inf' && V.had.verb && !HELPS.test(word(V.had.verb)) && !/^(chcieć|móc|musieć|mieć|umieć|woleć|lubić|zamierzać|próbować|spróbować|iść|pójść|przyjść)$/.test(word(V.had.verb)))) return null;
      return give('DAT');
    }
    return null;
  }

  // Pytam mojemu bratu, Kocham mamie → mojego brata, mamę
  function whomNoun(x, i, words) {
    const V = x.had.verb;
    if (!V || x.had.gov || x.breaks || nearest(words, i) !== V || !sure(V) || !(LIKES.test(PL.dictionaryForm(V)) || ADORES.test(word(V))) || /^(uczyć|nauczyć|boleć|zaboleć|obrazić)$/.test(word(V)) || V.readings[0].kind !== 'form' || (key(V) === 'inf' && word(V) === 'znać')) return null;      // Daj znać Tomowi
    const NP = nounAt(words, i);
    if (!NP || !PL.isPerson(NP.N) || NP.adjs.some(a => !sure(a)) || !could(NP.N).every(r => /^(DAT|LOC)$/.test(caseOf(r))) || after(words, NP.to).some(y => !y.had.gov && is.nominal(y.readings[0]) && cases(y).has('ACC') && !measures(y))) return null;
    const c = x.had.negated ? 'GEN' : 'ACC';
    return swap(words, i, NP, c, { by: V.t, why: wants(PL.dictionaryForm(V), c), rule: c === 'GEN' ? 'GEN:negation' : 'ACC:anim' });
  }

  // Dałem siostrę kwiaty, Kupiłem prezent mamę: English has two objects, Polish a dative and an accusative
  function twoObjects(x, i, words) {
    const V = x.had.verb, name = V ? PL.dictionaryForm(V) : '', NP = V && !x.had.gov && !x.breaks && !x.had.negated && /^komuś/.test(PL.frameOf(name) || '') && sure(V) && nounAt(words, i);
    if (!NP || !PL.isPerson(NP.N) || NP.N.name || /^(pan|pani|państwo)$/.test(NP.w) || NP.adjs.some(a => !sure(a)) || could(NP.N).some(r => r.pos !== 'noun') || words[i - 1].readings[0].pos === 'adj') return null;
    const [, who = '', sex] = key(V).split('.'), doer = y => could(y).some(r => caseOf(r) === 'NOM' && (r.key || '').startsWith(who.slice(1)) && (!sex || who === '3pl' || (lex(r.word).g || '')[0] === sex));
    const only = c => could(NP.N).every(r => c.test(caseOf(r))), gift = y => !!y && !y.had.gov && y.readings[0].pos === 'noun' && !measures(y) && !PL.isPerson(y) && could(y).every(r => /^(NOM|ACC|VOC|GEN)$/.test(caseOf(r))) && cases(y).has('ACC');
    // Dałem brata zdjęcie: a picture of my brother? Not with a present
    const sure_ = only(/^ACC$/) || GIFT.test(word(words[NP.to + 1]));
    const after = next(words, NP.to) && gift(words[NP.to + 1]) && nearest(words, i) === V, before = gift(words[i - 1]) && nearest(words, i - 1) === V && only(/^ACC$/);
    if (!(after && sure_ && only(/^(ACC|GEN)$/) && cases(NP.N).has('ACC')) && !before) return null;
    if (!settled(words, V) && (!/^3/.test(who) || doer(after ? words[NP.to + 1] : words[i - 1]))) return null;      // Dał siostrę prezent: hardly the present that gives
    return swap(words, i, NP, 'DAT', { by: V.t, why: `With *${name}* the person stands in the dative, and only the thing itself in the accusative`, rule: 'DAT:to-whom' });
  }

  // Bardzo ci lubię, Ja ci kocham: the same before the verb. But: Mama ci zaprosi gości; to ci przeszkadza
  const ADORES = /^(kochać|lubić|polubić|pokochać|rozumieć|zrozumieć|znać|podziwiać|szanować|przepraszać|przeprosić|zapraszać|zaprosić|boleć|zaboleć|nienawidzić|odwiedzić|odwiedzać|obserwować)$/;
  function whomBefore(x, i, words) {
    const w = norm(x.t), V = next(words, i) ? words[i + 1] : null;
    if (!/^(mi|ci|mu|nam|wam|im)$/.test(w) || x.had.gov || x.had.verb || !V || !sure(V) || !finite(V) || !ADORES.test(word(V)) || inside(words, i)) return null;
    if (stretch(words, i).some(y => y !== x && y !== V && !y.had.gov && (key(y) === 'inf' || (is.nominal(y.readings[0]) && y.readings[0].pos !== 'adj' && !measures(y) && !cases(y).has('NOM')) || /^(to|co|coś|nic|dlatego|że)$/.test(norm(y.t))))) return null;
    const c = word(V) === 'nienawidzić' ? 'GEN' : 'ACC', now = pron(WHOM[w], c);
    return { now: [now], by: V.t, why: `*${word(V)}* wants the ${CASE_NAME[c]}: *${now}*`, rule: 'PRON:short' };
  }

  // Nie go znam → Nie znam go: the short ones cannot stand between nie and its verb. For się, see place() in proof.js
  function nieFirst(x, i, words) {
    const w = norm(x.t), sie = next(words, i) && at(words, i + 1) === 'się' ? 1 : 0, V = next(words, i + sie) ? words[i + sie + 1] : null;
    if (!/^(mi|ci|mu|go|cię)$/.test(w) || x.breaks || at(words, i - 1) !== 'nie' || !V || !sure(V) || !finite(V)) return null;
    if (sie) return { now: [], fix: instead(words, i - 1, i + 2, `nie ${norm(V.t)} ${w} się`), by: 'nie', why: `*nie* stands right before its verb, and the short words come after the two: *nie ${norm(V.t)} ${w} się*`, rule: 'PRON:short' };
    const mine = /^(mi|ci|mu)$/.test(w) && ADORES.test(word(V)) && !/^(za)?boleć$/.test(word(V)) ? pron(WHOM[w], 'GEN') : w;
    return { now: [], fix: instead(words, i - 1, i + 1, `nie ${norm(V.t)} ${mine}`), by: 'nie', why: `*nie* stands right before its verb, and *${mine}* comes after the two: *nie ${norm(V.t)} ${mine}*`, rule: 'PRON:short' };
  }

  // Czy możesz mnie pomóc: the verb it belongs to comes after it, and wants a dative
  function whomLater(x, i, words) {
    const V = next(words, i) ? words[i + 1] : null, M = nearest(words, i), w = norm(x.t);
    if (!/^(mnie|cię|go|ją|ich|was|nas)$/.test(w) || x.had.gov || !V || key(V) !== 'inf' || !sure(V) || !/^(pomóc|pomagać|podziękować|przeszkadzać|zaufać|towarzyszyć|odpowiedzieć|pogratulować)$/.test(word(V)) || !M || !/^(chcieć|móc|musieć|umieć|zamierzać|próbować|spróbować)$/.test(word(M))) return null;
    const now = pron(WHOM[w], 'DAT');
    return { now: [now], by: V.t, why: w === 'mnie' ? LONG : `*${word(V)}* wants the dative: *${now}*`, rule: 'DAT:verbs' };
  }

  // Nie rozumiem to, Szukam to → tego
  function that(x, i, words) {
    const V = x.had.verb, name = V && sure(V) ? PL.dictionaryForm(V) : '';
    if (norm(x.t) !== 'to' || !name || x.breaks || x.had.gov || nearest(words, i) !== V || V.readings[0].kind !== 'form' || word(V) === 'być' || !settled(words, V)) return null;
    const N = next(words, i) ? words[i + 1] : null, right = after(words, i);
    if (N && !(BETWEEN.test(norm(N.t)) || isPrep(N) || /^(słowo|zdanie|pytanie|zadanie)$/.test(word(N))) || right.some(y => finite(y) || /^imp/.test(key(y)))) return null;      // Nie wiem, to znaczy …
    const asks = x.had.asks.filter(c => CASE_NAME[c]), c = asks.length ? asks[0] : x.had.negated && at(words, words.indexOf(V) - 1) === 'nie' && PL.takesObject(word(V)) ? 'GEN' : '';
    const now = { GEN: 'tego', INS: 'tym', DAT: 'temu' }[c];
    return now && !asks.includes('ACC') && !(N && word(N) !== '' && c !== 'GEN' && onlyNoun(N)) ? { now: [now], by: x.had.name || V.t, why: asks.length ? `*${name}* wants the ${CASE_NAME[c]}: *${now}*` : 'After *nie* the object turns into the genitive: *tego*', rule: asks.length ? `${c}:verbs` : 'GEN:negation' } : null;
  }

  // Pracuję jako nauczycielem: jako changes nothing
  function asWhat(x, i, words) {
    const V = nearest(words, i - 1);
    if (!i || at(words, i - 1) !== 'jako' || !onlyNoun(x) || !only(x, ['INS']) || !V || !/^(pracować|pracuje|dorabiać|zatrudnić się|być)$/.test(word(V))) return null;
    const now = inCase(x, 'NOM')[0];
    return now ? { want: ['NOM'], now: [now], by: 'jako', why: 'After *jako* the noun stands in the case of the one it is about, and that is you, who do the work: the nominative', rule: 'NOM:subject' } : null;
  }

  // Nie ma nikt, Nikt nie ma w domu → nikogo
  function nobodyThere(x, i, words) {
    if (norm(x.t) !== 'nikt' || stretch(words, i).some(y => /^(który|jaki|co|czyj)$/.test(word(y)))) return null;      // gwiazdy, jakich nie ma nikt
    const right = after(words, i), left = before(words, i), be = y => y && /^(ma|było|będzie)$/.test(norm(y.t));
    const there = l => l.every(y => y.had.gov || isPrep(y) || BETWEEN.test(norm(y.t)) || /^(tu|tam|tutaj|jeszcze|już|oprócz|poza)$/.test(norm(y.t)));
    const ok = (be(left[0]) && left[1] && norm(left[1].t) === 'nie' && there(right)) || (right[0] && norm(right[0].t) === 'nie' && be(right[1]) && there(right.slice(2)) && there(left) && (norm(right[1].t) !== 'ma' || right.length > 2));
    return ok ? { now: ['nikogo'], by: 'nie', why: 'Whoever is not there stands in the genitive: *Nikogo nie ma*', rule: 'GEN:nie-ma' } : null;
  }

  // Są dużo ludzi → Jest: an amount is an it
  const MUCH = /^(dużo|mało|wiele|kilka|parę|kilkanaście|kilkadziesiąt|trochę|mnóstwo|pełno|sporo|więcej|mniej|tyle|pięć|sześć|siedem|osiem|dziewięć|dziesięć|jedenaście|dwanaście|dwadzieścia|sto)$/;
  function thereAre(x, i, words) {
    const k = /^(pres|past|fut)\.3pl/.exec(key(x));
    if (word(x) !== 'być' || !k || !onlyVerb(x) || !sure(x)) return null;
    const right = after(words, i), Q = right.find(y => !BETWEEN.test(norm(y.t)) && !/^(bardzo|tak|za|zbyt|dość)$/.test(norm(y.t)) && !isPrep(y) && !y.had.gov);
    if (!Q || !MUCH.test(norm(Q.t)) || Q.breaks || nominative(words[i - 1] || x)) return null;
    const N = words[words.indexOf(Q) + 1];
    if (!N || N.breaks || !cases(N).has('GEN') || measures(N) || /^(razy|raz)$/.test(norm(N.t)) || subjectOf(words, i) || before(words, i).some(y => onlyNoun(y) && cases(y).has('NOM'))) return null;                                        // Oni są dużo starsi
    return { now: [{ pres: 'jest', past: 'było', fut: 'będzie' }[k[1]]], by: Q.t, why: `With *${norm(Q.t)}* the verb is singular and neuter, whatever is counted`, rule: 'NUM:verb' };
  }

  /* ── Other verbs than in English ── */

  // verbs, nouns, and what Polish says instead of each verb
  const SAYS = [
    [/^((z)?robić|brać|wziąć)$/, /^decyzja$/, { robić: 'podejmować', zrobić: 'podjąć', brać: 'podejmować', wziąć: 'podjąć' }, 'A decision is something you take up', 'PAIR:hand'],
    [/^((z)?robić|(za)?pytać|dać|dawać)$/, /^pytanie$/, { robić: 'zadawać', zrobić: 'zadać', pytać: 'zadawać', zapytać: 'zadać', dawać: 'zadawać', dać: 'zadać' }, 'Questions are set, like tasks', 'PAIR:hand'],
    [/^(za)?płacić$/, /^uwaga$/, { płacić: 'zwracać', zapłacić: 'zwrócić' }, 'Attention is not paid but turned', 'PAIR:hand'],
    [/^odpowi(edzieć|adać)$/, /^telefon$/, { odpowiedzieć: 'odebrać', odpowiadać: 'odbierać' }, 'A phone call is not answered but picked up', 'PAIR:hand'],
    [/^(z)?robić$/, /^wizyta$/, { robić: 'składać', zrobić: 'złożyć' }, 'A visit is laid before someone', 'PAIR:hand'],
    [/^((z)?robić|dać|dawać|trzymać)$/, /^przemówienie$/, { robić: 'wygłaszać', zrobić: 'wygłosić', dać: 'wygłosić', dawać: 'wygłaszać', trzymać: 'wygłaszać' }, 'A speech comes out with the voice', 'PAIR:hold'],
    [/^(z)?gubić$/, /^(czas|cierpliwość|panowanie|kontrola|nadzieja|praca|przytomność|wzrok|apetyt|życie|zdrowie|ochota|zaufanie)$/, { gubić: 'tracić', zgubić: 'stracić' }, '*zgubić* is to lose a thing you might find again', 'PAIR:hold'],
    [/^(brać|wziąć)$/, /^(zdjęcie|fotografia|fotka)$/, { brać: 'robić', wziąć: 'zrobić' }, 'Somebody who takes pictures along can say that. With a camera they are made'],
    [/^wyda(wa)?ć$/, /^(czas|dzień|wieczór|weekend|wakacje|urlop|noc|lato|święta|święto|godzina|popołudnie|tydzień|miesiąc|życie|sylwester)$/, { wydać: 'spędzić', wydawać: 'spędzać' }, '*wydać* is to spend money', 'PAIR:hold'],
    [/^(po)?patrzeć$/, /^(telewizja|film|serial|mecz|program|wiadomości)$/, { patrzeć: 'oglądać', popatrzeć: 'obejrzeć' }, 'What you watch from beginning to end is *oglądać*'],
    [/^(z)?robić$/, /^sport$/, { robić: 'uprawiać' }, 'A sport is practised'],
    [/^(z)?robić$/, /^sens$/, { robić: 'mieć', zrobić: 'mieć' }, 'Something has sense or has none'],
    [/^(mówić|powiedzieć)$/, /^(historia|bajka)$/, { mówić: 'opowiadać', powiedzieć: 'opowiedzieć' }, 'What is told from beginning to end is *opowiadać*'],
    [/^mówić$/, /^(dowcip|żart|kawał)$/, { mówić: 'opowiadać' }, 'What is told from beginning to end is *opowiadać*'],
    [/^((z)?robić|brać|wziąć|pisać)$/, /^egzamin$/, { robić: 'zdawać', brać: 'zdawać', wziąć: 'zdawać', zrobić: 'zdać', pisać: '' }, '*zdawać* is to sit an exam, *zdać* to pass it'],
  ];
  function otherVerb(x, i, words) {
    if (x.breaks || x.had.gov || x.had.ofNoun || !onlyNoun(x) || !(cases(x).has('ACC') || cases(x).has('GEN'))) return null;      // Zrobiła szkic przemówienia
    const V = x.had.verb, row = V && sure(V) && V.readings[0].kind === 'form' && SAYS.find(([v, n]) => v.test(word(V)) && n.test(word(x)));
    const k = V && words.indexOf(V), to = row && row[2][word(V)];
    if (!to || !row[3] || k > i || /^imp/.test(key(V)) && word(V) === 'wziąć' || / się$/.test(PL.dictionaryForm(V)) || stretch(words, i).some(y => /^(ze|sobą|do|na|od)$/.test(norm(y.t)) && word(V) === 'wziąć')) return null;      // Weź zdjęcie ze sobą
    if (word(V) === 'wydać' && !words.slice(k + 1, i + 1).some(y => cases(y).has('ACC') || cases(y).has('GEN'))) return null;
    if (/^wyda/.test(word(V)) && stretch(words, i).some(y => /^(pieniądz|pieniądze|złoty|dolar|euro|milion|tysiąc|książka|fortuna|majątek|dźwięk)$/.test(word(y)))) return null;
    // Zrobiłam zły egzamin: that is not about sitting it, but about how it went
    const how = word(x) === 'egzamin' && I(V) && k < i - 1 && { dobry: 'dobrze', zły: 'źle', świetny: 'świetnie' }[word(words[i - 1])], me = how && { '1sg': 'mi', '2sg': 'ci', '1pl': 'nam', '2pl': 'wam' }[person(V)];
    if (me) return /^past/.test(key(V)) ? { now: [], fix: instead(words, k, i, `egzamin ${how} ${me} poszedł`), by: x.t, why: 'How an exam went is said with *pójść*: *dobrze mi poszedł, źle mi poszedł*', rule: null } : null;
    if (word(x) === 'praca' && [words[i - 1], words[i + 1]].some(y => y && /^(domowy|magisterski|licencjacki|dyplomowy|doktorski|pisemny|klasowy|semestralny|zaliczeniowy|roczny)$/.test(word(y)))) return null;      // that one can be found again
    const now = form(to, key(V));
    return now ? { x: V, now: [now], by: x.t, why: `${row[3]}: *${to} ${(form(word(x), 'sg.ACC') || form(word(x), 'pl.ACC'))}*`, rule: row[4] || null } : null;
  }

  // Koncert bierze miejsce w parku → odbywa się
  function takesPlace(x, i, words) {
    const V = x.had.verb;
    if (word(x) !== 'miejsce' || !V || !/^(brać|wziąć)$/.test(word(V)) || !/\.3/.test(key(V)) || nearest(words, i) !== V) return null;
    const S = event(words, words.indexOf(V)), now = S && form(word(V) === 'brać' ? 'odbywać' : 'odbyć', key(V));
    return now ? { now: [], fix: instead(words, words.indexOf(V), i, `${now} się`), by: S.t, why: 'What takes place *odbywa się*', rule: null } : null;
  }

  // Gram piłkę, Gram gitarę → w piłkę, na gitarze
  const GAME = /^(piłka|tenis|siatkówka|koszykówka|karty|karta|szachy|hokej|golf|bilard|ping-pong|badminton|ruletka)$/;
  function plays(x, i, words) {
    const V = nearest(words, i);
    if (!V || !/^(grać|pograć|zagrać)$/.test(word(V)) || !sure(V) || x.had.gov || x.breaks || !sure(x)) return null;
    const NP = nounAt(words, i);
    if (!NP || !/^(NOM|ACC|INS)$/.test(caseOf(NP.n))) return null;
    if (GAME.test(NP.w)) return swap(words, i, NP, 'w ACC', { by: V.t, why: 'Games are played *w* something, with the accusative: *grać w piłkę, w szachy*', rule: 'GOV:acc' });
    return INSTRUMENT.test(NP.w) ? swap(words, i, NP, 'na LOC', { by: V.t, why: 'An instrument is played *na*, with the locative: *grać na gitarze, na pianinie*', rule: 'GOV:loc' }) : null;
  }

  // Mieliśmy świetny czas → świetnie się bawiliśmy
  function goodTime(x, i, words) {
    const V = x.had.verb, A = x.breaks ? null : words[i - 1], how = { dobry: 'dobrze', świetny: 'świetnie', wspaniały: 'wspaniale', fajny: 'fajnie', cudowny: 'cudownie' }[A && word(A)];
    if (norm(x.t) !== 'czas' || !how || !V || word(V) !== 'mieć' || !I(V) || words.indexOf(V) !== i - 2 && !BETWEEN.test(norm(words[i - 2].t)) || has(stretch(words, i), /^(na|nie|mecie|biegu|start|kiedy)$/)) return null;
    const now = form('bawić', key(V));
    return now ? { now: [], fix: instead(words, words.indexOf(V), i, [...words.slice(words.indexOf(V) + 1, i - 1).map(y => norm(y.t)), how, 'się', now].join(' ')), by: V.t, why: `Having a good time is *dobrze się bawić*; *${norm(A.t)} czas* is a period in one’s life, or a result on the clock`, rule: null } : null;
  }

  // Mogę mieć rachunek? → Mogę prosić o rachunek?
  const SERVED = /^(rachunek|kawa|herbata|woda|piwo|wino|sok|menu|karta|zupa|deser|lody|ciastko|łyżka|widelec|nóż|szklanka|serwetka|cukier|mleko|sól|paragon|chleb|frytki|kanapka|cola|bilet)$/;
  function mayIHave(x, i, words) {
    const V = nearest(words, i), NP = next(words, i) ? nounAt(words, i + 1) : null;
    if (norm(x.t) !== 'mieć' || !V || word(V) !== 'móc' || !/\.1/.test(key(V)) || x.mark !== '?' || !NP || !SERVED.test(NP.w) || !cases(NP.N).has('ACC')) return null;
    return { now: [], fix: instead(words, i, i, `prosić o`), by: NP.N.t, why: `Asked like that, it is about whether you are allowed to own one. In a café or a shop you say *Czy mogę prosić o ${put(NP, 'ACC')}?* or *Poproszę ${put(NP, 'ACC')}*`, rule: 'GOV:acc' };
  }

  // Moje imię jest Anna → Mam na imię Anna. (Moje imię to Anna is stiff, but it can be said.)
  function myName(x, i, words) {
    const P = words[i - 1], V = next(words, i) ? words[i + 1] : null, N = V && next(words, i + 1) ? words[i + 2] : null, has_ = { mój: 'mam', twój: 'masz', nasz: 'mamy' }[P && word(P)] || { jego: 'on ma', jej: 'ona ma' }[P && norm(P.t)];
    if (norm(x.t) !== 'imię' || x.breaks || !has_ || !V || word(V) !== 'być' || !/^pres\.3sg/.test(key(V)) || !N || !capital(N)) return null;
    return { now: [], fix: instead(words, i - 1, i + 1, `${has_} na imię`), by: N.t, why: `*${has_} na imię ${N.t}*, or with the surname *${{ mam: 'nazywam', masz: 'nazywasz', mamy: 'nazywamy' }[has_] || 'nazywa'} się …*`, rule: null };
  }

  // Dziś patrzysz ładnie → wyglądasz
  function looks(x, i, words) {
    if (word(x) !== 'patrzeć' || !onlyVerb(x) || !finite(x)) return null;
    const right = after(words, i).filter(y => !/^(bardzo|dziś|dzisiaj|naprawdę|tak|dość|zawsze|teraz|dzisiaj)$/.test(norm(y.t)));
    if (!right.length || !/^(ładnie|pięknie|świetnie|dobrze|źle|młodo|staro|elegancko|cudownie|okropnie|wspaniale|fantastycznie|blado|super)$/.test(norm(right[0].t)) || (right[1] && !/^(w|dziś|dzisiaj|i)$/.test(norm(right[1].t)))) return null;
    const now = form('wyglądać', key(x));
    return now ? { now: [now], by: right[0].t, why: '*patrzeć* is what your eyes do; how somebody looks is *wyglądać*', rule: null } : null;
  }

  // Dziękuję za pomocą → za pomoc
  function whatFor(x, i, words) {
    const V = x.had.verb || before(words, i).find(finite), NP = next(words, i) ? nounAt(words, i + 1) : null;
    if (norm(x.t) !== 'za' || !isPrep(x) || !V || !/^((po)?dziękować|przepr(osić|aszać)|(za)?płacić)$/.test(V.readings.map(r => r.word).find(w => /ć$/.test(w || '')) || '') || !NP || !cases(NP.N).has('INS') || cases(NP.N).has('ACC') || PL.isPerson(NP.N) || capital(NP.N) || (NP.w === 'pomoc' && (!/dziękować$/.test(word(V)) || words[NP.to + 1] && !words[NP.to + 1].breaks))) return null;
    const now = put(NP, 'ACC');
    return now ? { now: [], fix: instead(words, i, NP.to, `za ${now}`), by: V.t, why: `What you thank for, pay for or are sorry for stands in the accusative: *za ${now}*. With the instrumental *za* is “behind”`, rule: 'GOV:acc' } : null;
  }

  // Miłego dzień!, Szczęśliwy nowy rok! → Miłego dnia!
  const HAPPY = /^(miły|dobry|udany|spokojny|szczęśliwy|wesoły|smaczny|przyjemny|zdrowy)$/;
  const WISHED = /^(dzień|wieczór|weekend|podróż|noc|wakacje|święta|święto|rok|tydzień|urlop|zabawa|śniadanie|obiad|kolacja|sen|lot|pobyt|niedziela|sobota|piątek|lato|ferie|popołudnie|poranek|urodziny|droga|wyjazd|Wielkanoc)$/;
  const MANY = /^(wakacje|święto|ferie|urodziny)$/;
  const happy = y => y.readings.map(r => r.word).find(w => HAPPY.test(w)) || word(y);                                       // udany, not udać
  function wish(x, i, words) {
    if (!x.starts || !next(words, i) || !HAPPY.test(happy(x))) return null;
    const S = sentence(words, i), N = S[S.length - 1], some = S.slice(0, -1), n = N.readings.find(r => WISHED.test(r.word || ''));
    if (S.length > 3 || !n || some.some(y => y !== x && (y.breaks || y.readings[0].pos !== 'adj')) || N.breaks) return null;
    const k = MANY.test(n.word) ? 'pl' : 'sg', noun = form(n.word, `${k}.GEN`), slot = k === 'pl' ? 'p' : ((lex(n.word) || {}).g || 'm')[0], now = [...some.map(y => form(happy(y), `${slot}.GEN`)), noun];
    const whole = c => N.readings.some(r => r.word === n.word && caseOf(r) === c && some.every(y => y.readings.some(a => a.pos === 'adj' && matches(a, r))));      // Miłych snów!
    if (now.some(f => !f) || whole('GEN') || (whole('NOM') && !(happy(x) === 'szczęśliwy' && /^(rok|podróż|droga)$/.test(n.word)) && !(happy(x) === 'wesoły' && k === 'pl'))) return null;      // Miły wieczór. Dobra zabawa!
    return { now: [], fix: instead(words, i, words.indexOf(N), now.join(' ')), by: N.t, why: `A wish stands in the genitive, as after *życzę*, which nobody needs to say: *${now.join(' ')}*`, rule: 'GEN:verbs' };
  }

  // Daj to swoim dzieci, To odpowiada twoim potrzeby → dzieciom, potrzebom: the adjective knows its case already
  const TO_THEM = /^(dać|dawać|powiedzieć|mówić|pokazać|pokazywać|pomóc|pomagać|kupić|kupować|wysłać|wysyłać|odpowiadać|dziękować|podziękować|podobać się|spodobać się|opowiedzieć|opowiadać|obiecać|pożyczyć|życzyć|służyć|przeszkadzać|ufać|wierzyć|sprawić|robić|zrobić|zostawić|oddać|przynieść)$/;
  function toThem(x, i, words) {
    const A = x.breaks || !i ? null : words[i - 1], V = before(words, i).find(y => is.verb(y.readings[0]));
    if (!A || x.had.gov || !/im$/.test(norm(A.t)) || !/^(mój|twój|swój|nasz|wasz|ten)$/.test(word(A)) || !V || !TO_THEM.test(PL.dictionaryForm(V)) || !onlyNoun(x) || capital(x) || cases(x).has('DAT') || !could(x).some(r => cell(r) === 'pl.NOM')) return null;
    const now = PL.formsAt(lex(word(x)), 'pl.DAT')[0];
    return now ? { now: [now], by: A.t, why: `It has to match *${A.t}*: dative`, rule: 'DAT:to-whom' } : null;
  }

  // Moje plecy bolą, Moja głowa mnie boli → Bolą mnie plecy
  const MINE = { mój: 'mnie', twój: 'cię', nasz: 'nas', wasz: 'was', jego: 'go', jej: 'ją', ich: 'ich' };
  function hurts(x, i, words) {
    if (word(x) !== 'boleć' || !onlyVerb(x) || !finite(x)) return null;
    const all = stretch(words, i), P = all.find(y => MINE[word(y)] || MINE[norm(y.t)]), whose = P && (MINE[word(P)] || MINE[norm(P.t)]), p = words.indexOf(P), N = P && next(words, p) ? words[p + 1] : null;
    if (!N || !nominative(N) || N.readings[0].pos !== 'noun' || PL.isPerson(N)) return null;
    const twice = all.find(y => /^(mnie|cię|ciebie|go|ją|nas|was|kogo)$/.test(norm(y.t)));
    if (twice) return norm(twice.t) === whose && !/^(jego|jej|ich)$/.test(norm(P.t)) ? { now: [], fix: instead(words, p, p + 1, norm(N.t)), by: P.t, why: `Whose it is says *${whose}* already: *${norm(N.t)} ${whose} ${norm(x.t)}*`, rule: null } : null;
    const a = Math.min(p, i), b = Math.max(p + 1, i), rest = words.slice(a, b + 1).filter(y => y !== P && y !== N && y !== x);
    if (rest.some(y => !BETWEEN.test(norm(y.t)) && !/^(strasznie|okropnie|znowu|mocno|trochę|wciąż)$/.test(norm(y.t)))) return null;
    return { now: [], fix: instead(words, a, b, [...rest.map(y => norm(y.t)), norm(x.t), whose, norm(N.t)].join(' ')), by: P.t, why: `Whose it is says the pronoun beside the verb: *${norm(x.t)} ${whose} ${norm(N.t)}*`, rule: null };
  }

  // To jest bardzo zimno → Jest
  function itIs(x, i, words) {
    const V = words[i + 1];
    if (norm(x.t) !== 'to' || !x.starts || !next(words, i) || word(V) !== 'być' || !/\.3sg/.test(key(V))) return null;
    let j = i + 2;
    while (words[j] && !words[j].breaks && /^(bardzo|tak|za|zbyt|dość|trochę|dziś|dzisiaj|teraz|już|tu|tam|tutaj|naprawdę)$/.test(norm(words[j].t))) j++;
    if (words[j] && /^past/.test(key(V)) && /^(późno|wcześnie)$/.test(norm(words[j].t))) return null;      // When was that? To było bardzo późno
    if (!words[j] || words[j].breaks || !/^(zimno|gorąco|ciepło|ciemno|jasno|ślisko|duszno|wietrznie|słonecznie|pochmurno|późno|chłodno|mroźno|głośno|cicho)$/.test(norm(words[j].t)) || (next(words, j) && !isPrep(words[j + 1]) && !/^(dziś|dzisiaj|tu|tutaj|tam|teraz)$/.test(at(words, j + 1))) || word(words[j + 1] || x) === 'który') return null;      // To jest zimno, które znam: the cold
    return { now: [], fix: instead(words, i, i + 1, norm(V.t)), by: words[j].t, why: `Weather, the hour and the like have no “it”: *${norm(V.t)} ${norm(words[j].t)}*`, rule: null };
  }

  // Jesteśmy pięcioro → Jest nas
  function manyOfUs(x, i, words) {
    const who = { '1pl': 'nas', '2pl': 'was', '3pl': 'ich' }[person(x)], N = next(words, i) ? words[i + 1] : null;
    if (word(x) !== 'być' || !who || !N || !/^(troje|czworo|pięcioro|sześcioro|siedmioro|ośmioro|dziewięcioro|dziesięcioro|pięć|sześć|siedem|osiem|dziewięć|dziesięć)$/.test(norm(N.t)) || (next(words, i + 1) && !isPrep(words[i + 2])) || (person(x) === '3pl' && !/^(oni|one)$/.test(at(words, i - 1)))) return null;
    const be = { pres: 'jest', past: 'było', fut: 'będzie' }[key(x).split('.')[0]], from = /^(my|wy|oni|one)$/.test(at(words, i - 1)) && !x.breaks ? i - 1 : i;
    return be ? { now: [], fix: instead(words, from, i, `${be} ${who}`), by: N.t, why: `An amount of people is an it, and they stand in the genitive: *${be} ${who} ${norm(N.t)}*`, rule: 'NUM:verb' } : null;
  }

  // Jestem dobrze, Jesteś racja, Jak jesteś?
  function howAmI(x, i, words) {
    if (word(x) !== 'być' || !/^pres\.[12]/.test(key(x)) || !onlyVerb(x)) return null;
    const right = after(words, i).filter(y => !/^(już|teraz|dziś|dzisiaj|bardzo|naprawdę|całkiem)$/.test(norm(y.t))), left = before(words, i);
    if (right.length === 1 && word(right[0]) === 'racja' && !words[i].had.negated) return { now: [], fix: instead(words, i, words.indexOf(right[0]), `${form('mieć', key(x))} rację`), by: right[0].t, why: 'To be right is to have rightness: *mieć rację*', rule: 'PRES:byc-miec' };
    if (right.length === 1 && /^(dobrze|źle|okej|świetnie|okropnie)$/.test(norm(right[0].t)) && /1sg/.test(key(x))) return { now: ['czuję się'], by: right[0].t, why: '“I am well” is about how you feel: *Czuję się dobrze*, or *U mnie wszystko dobrze*', rule: null };
    if (!right.length && left.length === 1 && norm(left[0].t) === 'jak' && left[0].starts && x.mark === '?' && /2sg/.test(key(x))) return { now: ['się masz'], by: 'jak', why: '“How are you?” is *Jak się masz?*, *Co słychać?* or, politely, *Jak się pan ma? Jak się pani ma?*', rule: 'SW:greet' };
    return null;
  }

  // Mówisz dobry po polsku → dobrze; Ona jest smutno → smutna
  const DOES = /^(mówić|pisać|napisać|śpiewać|zaśpiewać|gotować|ugotować|grać|zagrać|pracować|tańczyć|spać|rozumieć|czytać|pływać|biegać|uczyć się|wyglądać|jeździć)$/;
  function howOrWhat(x, i, words) {
    const V = nearest(words, i), r = x.readings[0], N = next(words, i) ? words[i + 1] : null;
    if (!V || !sure(V) || x.breaks) return null;
    if (r.pos === 'adj' && DOES.test(PL.dictionaryForm(V)) && finite(V) && could(x).every(a => a.pos === 'adj') && cases(x).has('NOM') && /^[mfn]\./.test(cell(r)) && (!N || norm(N.t) === 'po') && /^(dobry|zły|ładny|szybki|wolny|głośny|cichy|piękny|świetny|kiepski|słaby|fatalny|okropny|doskonały|płynny|wspaniały)$/.test(r.word)) {
      if (PL.dictionaryForm(V) === 'wyglądać' && !/^(dobry|zły|świetny)$/.test(r.word)) return null;
      const now = (lex(r.word) || {}).adv;
      return now ? { now: [now], by: V.t, why: `How you do something is an adverb: *${norm(V.t)} ${now}*`, rule: 'ADV:o' } : null;
    }
    const w = norm(x.t);
    if (word(V) === 'być' && !N && /^(ładnie|pięknie|smutno|wesoło|mądrze|głupio|brzydko|szczęśliwie|grzecznie|zdrowo|chudo|grubo)$/.test(w)) {
      const S = I(V) ? null : subjectOf(words, words.indexOf(V)), p = person(V);
      if (!S && !/^[12]sg$/.test(p) || (S && !PL.isPerson(S.x) && !/^(on|ona)$/.test(norm(S.x.t))) || has(before(words, i), /^(mi|ci|mu|jej|nam|wam|im|tu|tam|jak|gdzie)$/)) return null;
      const A = PL.LEX[{ ładnie: 'ładny', pięknie: 'piękny', smutno: 'smutny', wesoło: 'wesoły', mądrze: 'mądry', głupio: 'głupi', brzydko: 'brzydki', szczęśliwie: 'szczęśliwy', grzecznie: 'grzeczny', zdrowo: 'zdrowy', chudo: 'chudy', grubo: 'gruby' }[w]];
      const now = A && [...new Set((S ? S.who.map(s => s[1]) : ['m', 'f']).map(g => (A.forms[`${g || 'm'}.NOM`] || [])[0]))].filter(Boolean);
      return now && now.length ? { now, by: S ? S.x.t : V.t, why: `What somebody is like is an adjective, and it goes with them: *${now.join(', ')}*`, rule: 'ADJ:agree' } : null;
    }
    return null;
  }

  /* ── się ── */

  const EVENT = /^(film|koncert|mecz|przedstawienie|spektakl|msza|lekcja|spotkanie|seans|zebranie|impreza|wykład|egzamin|rok|semestr|wakacje|sezon|przerwa|konferencja|program|serial|zajęcia|kurs|szkoła|wiosna|lato|jesień|zima|deszcz|wojna|rozmowa|podróż|wycieczka|ślub|wesele|festiwal|święta|weekend|wystawa|zabawa|dzień|noc|tydzień|miesiąc|praca|wyprzedaż)$/;
  const SHOW = /^(film|koncert|mecz|przedstawienie|spektakl|msza|seans|impreza|festiwal|wesele|ślub|wiosna|zima|lato|wakacje|spotkanie|zebranie)$/;
  // Film zaczyna …: what goes on, right before its verb. Whether it starts something is for the words after the verb to say.
  function event(words, i) {
    const N = nearest(words, i), n = N && N.readings.find(r => caseOf(r) === 'NOM');
    const past = /^past\.3sg\.([mfn])$/.exec(key(words[i])), g = n && ((lex(n.word) || {}).g || '')[0];
    return n && !N.had.gov && EVENT.test(n.word) && person(words[i]) === `3${n.key.split('.')[0]}` && (!past || past[1] === g) ? N : null;
  }
  const inside = (words, i) => stretch(words, i).some(y => /^(się|siebie|sobie)$/.test(norm(y.t)));
  // Is there something it could be done to? A noun that may be an accusative, a pronoun, a relative.
  const object = (words, i, but) => stretch(words, i).some(y => y !== words[i] && y !== but && !y.had.gov && !(y.readings[0].pos === 'adj' && next(words, words.indexOf(y)) && words[words.indexOf(y) + 1] === but) && ((is.nominal(y.readings[0]) && !measures(y) && could(y).some(r => /ACC|GEN/.test(caseOf(r)) || !r.sure)) || !y.readings[0].sure || /^(go|ją|je|ich|mnie|cię|nas|was|to|co|coś|kogo|kogoś|nic|nikogo|wszystko|wszystkich|tyle|dużo|mało|wiele|ile)$/.test(norm(y.t))))
    || sentence(words, i).some(y => words.indexOf(y) < i && y.readings.some(r => r.word === 'który' || r.word === 'co'));

  function lacksSie(x, i, words) {
    const w = word(x), k = key(x), N = next(words, i) ? words[i + 1] : null, right = after(words, i);
    if (!onlyVerb(x) || !finite(x) || !sure(x) || inside(words, i) || x.had.verb) return null;
    const back = (now, why, rule) => ({ now: [now], by: x.t, why, rule: rule || 'SIE:self' });
    // Jak nazywa ta ulica?
    if (w === 'nazywać' && /^3/.test(person(x)) && !object(words, i, N && nominative(N) ? N : null) && has(before(words, i), /^jak$/)) return back(`się ${norm(x.t)}`, 'What something is called is *nazywać się*; *nazywać* alone is to give it a name');
    // O której zaczyna przedstawienie?
    if (/^(zaczynać|zacząć|rozpoczynać|rozpocząć|kończyć|skończyć|zakończyć)$/.test(w) && /^3/.test(person(x)) && !right.some(y => key(y) === 'inf')) {
      const S = event(words, i), own = `it does so by itself: *${PL.unnumbered(w)} się*`;
      if (S && !right.some(y => is.nominal(y.readings[0]) && !y.had.gov && !measures(y))) return back(`${norm(x.t)} się`, `Nobody is named who starts or ends it, so ${own}`);
      const E = right[0], ask = has(before(words, i), /^(kiedy|której)$/);
      const e = E && E.readings.find(r => caseOf(r) === 'NOM');
      if (!S && e && ask && sure(E) && (cases(E).has('ACC') ? SHOW : EVENT).test(e.word) && person(x) === `3${e.key.split('.')[0]}` && !before(words, i).some(y => is.nominal(y.readings[0]) && !y.had.gov) && right.slice(1).every(y => y.had.gov || isPrep(y) || BETWEEN.test(norm(y.t)))) return back(`się ${norm(x.t)}`, `Nobody is named who starts or ends it, so ${own}`);
      return null;
    }
    // Mój brat ożenił w sierpniu. Spotkałem z Anną. Przeprowadziłem do Krakowa.
    const row = SELF[w];
    if (!row || object(words, i, (subjectOf(words, i) || {}).x) || !row(x, i, words, right)) return null;
    return back(`${norm(x.t)} się`, /^(spot(kać|ykać)|umówić)$/.test(w) && prepAfter(right, /^ze?$/, 'INS') ? `With *z* and somebody it is *${PL.unnumbered(w)} się*` : `Nobody else is named that it is done to: *${PL.unnumbered(w)} się*`);
  }
  const prepAfter = (right, re, c) => right.some((y, k) => isPrep(y) && re.test(norm(y.t)) && (!c || (right[k + 1] && cases(right[k + 1]).has(c))));
  const calm = right => right.every(y => y.had.gov || isPrep(y) || BETWEEN.test(norm(y.t)) || /^(rano|wcześnie|późno|szybko|dopiero|zaraz|potem|wieczorem|dobrze|źle|razem|ładnie|ciepło|spać|trochę|strasznie|niedawno|ostatnio)$/.test(norm(y.t)) || measures(y));
  const SELF = {
    ożenić: (x, i, words, right) => calm(right),
    spotkać: (x, i, words, right) => prepAfter(right, /^ze?$/, 'INS'), spotykać: (x, i, words, right) => prepAfter(right, /^ze?$/, 'INS'),
    przeprowadzić: (x, i, words, right) => prepAfter(right, /^(do|na)$/) && calm(right), przeprowadzać: (x, i, words, right) => prepAfter(right, /^(do|na)$/) && calm(right),
    obudzić: (x, i, words, right) => I(x) && calm(right), budzić: (x, i, words, right) => I(x) && calm(right),
    położyć: (x, i, words, right) => I(x) && (has(right, /^spać$/) || (has(right, /^łóżka$/) && prepAfter(right, /^do$/))),
    urodzić: (x, i, words, right) => /past\.[123]sg\.m/.test(key(x)) && calm(right),
    nudzić: (x, i, words, right) => I(x) && calm(right), martwić: (x, i, words, right) => I(x) && calm(right), denerwować: (x, i, words, right) => I(x) && calm(right), cieszyć: (x, i, words, right) => I(x) && calm(right),
    zastanawiać: (x, i, words, right) => I(x) && calm(right), kąpać: (x, i, words, right) => I(x) && calm(right), myć: (x, i, words, right) => I(x) && right.length > 0 && calm(right), golić: (x, i, words, right) => I(x) && calm(right), ubierać: (x, i, words, right) => I(x) && calm(right),
    umówić: (x, i, words, right) => prepAfter(right, /^(ze?|na)$/) && calm(right), przygotowywać: (x, i, words, right) => prepAfter(right, /^do$/) && calm(right), przygotować: (x, i, words, right) => prepAfter(right, /^do$/) && calm(right),
    zapisać: (x, i, words, right) => I(x) && prepAfter(right, /^(na|do)$/) && calm(right),
    interesować: (x, i, words, right) => I(x) && right.some(y => !y.had.gov && cases(y).has('INS')), zajmować: (x, i, words, right) => I(x) && right.some(y => !y.had.gov && cases(y).has('INS') && !cases(y).has('ACC')),
  };

  // Się cieszę, Lubię się spacerować, Pracuję się w banku, Uczy się dzieci
  const ALONE = /^(spacerować|pracować|mieszkać|iść|pójść|chodzić|jechać|pojechać|jeździć|pływać|biegać|tańczyć|podróżować|zwiedzać|odpoczywać|odpocząć|śpiewać|jeść|pić|wiedzieć|studiować|myśleć|robić zakupy|spać|gotować|czekać|słuchać|oglądać|czytać|pisać|mówić)$/;
  function extraSie(x, i, words) {
    if (norm(x.t) !== 'się') return null;
    const N = next(words, i) ? words[i + 1] : null, P = x.breaks ? null : words[i - 1];
    if (x.starts && N && finite(N) && I(N) && onlyVerb(N) && !(next(words, i + 1) && key(words[i + 2]) === 'inf')) return { now: [], fix: instead(words, i, i + 1, `${norm(N.t)} się`), by: N.t, why: `*się* cannot open a sentence: *${norm(N.t)} się*`, rule: null };
    if (!P || P.readings.some(r => /^vn/.test(r.key || ''))) return null;                                                  // jej rozbieranie się
    const all = stretch(words, i), verbs = all.filter(y => is.verb(y.readings[0]) && sure(y)), V = verbs.find(finite), inf = verbs.find(y => key(y) === 'inf');
    if (!V || !I(V) || all.filter(y => norm(y.t) === 'się').length > 1 || verbs.length > 2) return null;
    const drop = why => ({ now: [], fix: instead(words, i - 1, i, said([P])), by: (inf || V).t, why, rule: 'SIE:self' });
    const knows = w => !!(PL.LEX[`${w} się`] || PL.meet && lex(`${w} się`));
    if (inf ? ALONE.test(word(inf)) && !/ się$/.test(word(inf)) && /^(lubić|chcieć|móc|musieć|umieć|woleć|potrafić|zamierzać|uwielbiać|iść)$/.test(word(V)) : ALONE.test(word(V)) && !/ się$/.test(word(V)) && (P === V || N === V) && !knows(word(V)) && !/^(pisać|czytać|słuchać|mówić|gotować)$/.test(word(V))) return drop(`*${PL.unnumbered(word(inf || V))}* goes without *się*`);
    return null;
  }
  // Moja ciocia uczy się dzieci angielskiego
  function teaches(x, i, words) {
    if (norm(x.t) !== 'się' || x.breaks || !words[i - 1] || !/^(uczyć|nauczyć)( się)?$/.test(word(words[i - 1])) || !finite(words[i - 1]) || !next(words, i)) return null;
    const NP = nounAt(words, i + 1), V = words[i - 1];
    if (!NP || !PL.isPerson(NP.N) && word(NP.N) !== 'dziecko' || /^(pan|pani|państwo)$/.test(NP.w) || capital(NP.N) || !(cases(NP.N).has('ACC') || cases(NP.N).has('GEN')) || (cases(NP.N).has('NOM') && person(V) === '3pl')) return null;
    return { now: [], fix: instead(words, i - 1, i, norm(V.t)), by: NP.N.t, why: '*uczyć się* is to learn, *uczyć* to teach somebody', rule: 'SIE:self' };
  }

  /* ── Time, tense, aspect ── */

  const HOUR = { jeden: 'pierwsza', dwa: 'druga', trzy: 'trzecia', cztery: 'czwarta', pięć: 'piąta', sześć: 'szósta', siedem: 'siódma', osiem: 'ósma', dziewięć: 'dziewiąta', dziesięć: 'dziesiąta', jedenaście: 'jedenasta', dwanaście: 'dwunasta' };
  function clock(x, i, words) {
    const w = norm(x.t), P = x.breaks ? null : words[i - 1], N = next(words, i) ? words[i + 1] : null;
    // Wstaję w siódmej → o siódmej
    if (/^we?$/.test(w) && isPrep(x) && N && /^(pierwszej|drugiej|trzeciej|czwartej|piątej|szóstej|siódmej|ósmej|dziewiątej|dziesiątej|jedenastej|dwunastej|trzynastej|czternastej|piętnastej|szesnastej|siedemnastej|osiemnastej|dziewiętnastej|dwudziestej)$/.test(norm(N.t)) && (!next(words, i + 1) || /^(rano|wieczorem|dokładnie)$/.test(at(words, i + 2)))) return { now: ['o'], by: N.t, why: `At an hour is *o*: *o ${norm(N.t)}*`, rule: 'NUM:hour' };
    if (!HOUR[w] || !P) return null;
    const late = N && /^(rano|wieczorem|po|w|i|a)$/.test(norm(N.t));
    // Jest już osiem; Jest godzina osiem
    const left = before(words, i), B = left.find(y => !/^(już|teraz|dopiero|prawie|dokładnie|godzina|pewnie|chyba)$/.test(norm(y.t)));
    if ((!N || late) && B && word(B) === 'być' && /\.3sg/.test(key(B)) && !B.had.negated && has(left.slice(0, left.indexOf(B)).concat(before(words, words.indexOf(B)), N && /^(rano|wieczorem)$/.test(norm(N.t)) ? [N] : []), /^(już|teraz|dopiero|prawie|dokładnie|godzina|rano|wieczorem)$/) && !left.some(y => is.nominal(y.readings[0]) && word(y) !== 'godzina')) return { now: [HOUR[w]], by: B.t, why: `${has(left, /^godzina$/) || late ? 'Hours' : 'If this is the time: hours'} are ordinals, “the ${NTH_EN[w]}”: *${norm(B.t)} ${HOUR[w]}*`, rule: 'NUM:hour' };
    // Pracuję od osiem do cztery
    const M = N && norm(N.t) === 'do' && words[i + 2] && HOUR[at(words, i + 2)] ? words[i + 2] : null;
    if ((norm(P.t) === 'od' && M && !(next(words, i + 2) && (is.nominal(words[i + 3].readings[0]) || measures(words[i + 3])))) || (norm(P.t) === 'do' && !N && words[i - 2] && !P.breaks && words[i - 3] && norm(words[i - 3].t) === 'od' && !words[i - 2].breaks && (HOUR[at(words, i - 2)] || /ej$/.test(at(words, i - 2))))) {
      const now = HOUR[w].replace(/ga$/, 'giej').replace(/a$/, 'ej');
      return { now: [now], by: P.t, why: `Hours are ordinals: *${norm(P.t)} ${now}*`, rule: 'NUM:hour' };
    }
    return null;
  }

  // Urodziłem się w 5 maja, w piątego maja → 5 maja
  const MONTH = /^(stycznia|lutego|marca|kwietnia|maja|czerwca|lipca|sierpnia|września|października|listopada|grudnia)$/;
  function onDate(x, i, words) {
    if (!/^we?$/.test(norm(x.t)) || !isPrep(x) || !next(words, i)) return null;
    const N = words[i + 1], day = MONTH.test(norm(N.t)) ? /^\D*\d{1,2}\D*$/.test(N.gap || '') : N.readings.some(r => r.pos === 'adj') && /ego$/.test(norm(N.t)) && MONTH.test(at(words, i + 2)) && !words[i + 2].breaks;
    return day ? { now: [], fix: instead(words, i, i + 1, `${N.gap || ''} ${norm(N.t)}`.trim()), by: N.t, why: 'A date stands in the genitive alone, without a preposition: *piątego maja*', rule: 'NUM:date' } : null;
  }

  // Dziś jest piąty maj → piąty maja
  const MONTHS = { styczeń: 'stycznia', luty: 'lutego', marzec: 'marca', kwiecień: 'kwietnia', maj: 'maja', czerwiec: 'czerwca', lipiec: 'lipca', sierpień: 'sierpnia', wrzesień: 'września', październik: 'października', listopad: 'listopada', grudzień: 'grudnia' };
  function ofMay(x, i, words) {
    const P = x.breaks ? null : words[i - 1], now = MONTHS[norm(x.t)];
    if (!now || !P || (next(words, i) && !words[i + 1].digits) || !/(szy|gi|ci|ty|my|sty)$/.test(norm(P.t)) || !P.readings.some(r => is.counts(r) || ORDINAL.test(r.word || '')) || /^(ostatni|następny)$/.test(word(P)) || !has(before(words, i - 1), /^(jest|był|będzie|dziś|dzisiaj|jutro|wczoraj)$/)) return null;
    return { now: [now], by: P.t, why: `In a date the month stands in the genitive, “of ${PL.gloss1((lex(norm(x.t)) || { m: 'May' }).m)}”: *${norm(P.t)} ${now}*`, rule: 'NUM:date' };
  }

  // Uczę się polskiego dla dwóch lat → od dwóch lat; Mieszkałem tam dla roku → przez rok
  const SPAN = /^(rok|lata|miesiąc|tydzień|dzień|godzina|minuta)$/;
  function howLong(x, i, words) {
    if (norm(x.t) !== 'dla' || !isPrep(x)) return null;
    let j = i + 1;
    while (words[j] && !words[j].breaks && (is.counts(words[j].readings[0]) || /^(kilku|paru|wielu|około|ponad)$/.test(norm(words[j].t)))) j++;
    const N = words[j], V = x.had.verb || after(words, i).find(finite);
    if (!N || N.breaks || !could(N).some(r => SPAN.test(r.word)) || !V || !sure(V)) return null;
    const was = /^past/.test(key(V)), to = was ? 'przez' : 'od';
    if (!was && !/^pres/.test(key(V)) || (lex(word(V)) || {}).asp === 'pf') return null;
    const one = j === i + 1 && was ? inCase(N, 'ACC')[0] : '';
    return { now: [to], ...(one ? { now: [], fix: instead(words, i, j, `przez ${one}`) } : {}), by: N.t, why: was ? 'How long something went on is *przez* and the accusative: *przez dwa lata*' : 'What has gone on since then and still does takes *od*: *od dwóch lat*', rule: null };
  }

  // Wczoraj jem rybę → jadłem; Jutro byłem w kinie → będę
  // Rok temu, w zeszłym tygodniu, wczoraj: [from, to] in the stretch l
  function ago(l) {
    let k = l.findIndex((y, n) => norm(y.t) === 'temu' && l[n - 1] && (measures(l[n - 1]) || could(l[n - 1]).some(is.time)));
    if (k > 0) { let a = k - 1; while (a && (is.counts(l[a - 1].readings[0]) || /^(kilka|parę|pół|około|dawno)$/.test(norm(l[a - 1].t)))) a--; return [a, k]; }
    k = l.findIndex((y, n) => /^(zeszł|ubiegł)/.test(norm(y.t)) && l[n + 1] && (measures(l[n + 1]) || could(l[n + 1]).some(is.time)));
    return k < 0 ? null : [k && /^we?$/.test(norm(l[k - 1].t)) ? k - 1 : k, k + 1];
  }
  const ONCE_THERE = { iść: 'pójść', jechać: 'pojechać', lecieć: 'polecieć', biec: 'pobiec', płynąć: 'popłynąć' };      // Wczoraj idę do kina: went, not was going
  function thenOrNow(x, i, words) {
    const k = key(x), L = lex(word(x));
    if (!onlyVerb(x) || !finite(x) || !L || x.had.verb) return null;
    const all = stretch(words, i), n = all.indexOf(x);
    if (all.some(y => y !== x && (is.verb(y.readings[0]) || WISH.test(norm(y.t)) || /^(że|jak|niż|to|niech|trzeba|można|który|co)$/.test(norm(y.t)) || /^(który|jaki)$/.test(word(y))))) return null;
    // First in its clause or right beside the verb. Not: dziewczyna poznana wczoraj, podróż zeszłego lata, chora od zeszłego czwartku
    const beside = ([a, b]) => !(a && (/^(od|do|na|z|za|przed|po|jak|dla)$/.test(norm(all[a - 1].t)) || all[a - 1].readings[0].pos === 'adj')) && (a === 0 || b === n - 1 || (a > n && all.slice(n + 1, a).every(y => BETWEEN.test(norm(y.t)))));
    const day = re => { const k = all.findIndex(y => re.test(norm(y.t))); return k >= 0 && beside([k, k]) ? all[k] : null; }, back = ago(all);
    const S = subjectOf(words, i), [t, p] = k.split('.');
    if (/^(pres|fut)$/.test(t) && (day(/^(przed)?wczoraj$/) || (back && beside(back)))) {
      const sex = S && S.who[0][1] ? S.who.map(s => s[1]) : /pl/.test(p) ? ['v', 'p'] : ['m', 'f'];
      const once = after(words, i).some(y => isPrep(y) && /^(do|na|nad)$/.test(norm(y.t))) && ONCE_THERE[word(x)], name = once || word(x);
      const now = [...new Set(sex.map(g => form(name, `past.${p}.${g}`) || form(name, `past.${p}.${{ v: 'm', p: 'f' }[g] || 'm'}`)))].filter(Boolean).slice(0, 2);
      const T = day(/^(przed)?wczoraj$/);
      return now.length ? { now, by: T ? T.t : 'temu', why: `${T ? `*${norm(T.t)}*` : 'That time'} is over, so the verb stands in the past${once ? `. For one trip there it is *${once}*; *${word(x)}* says that you were on the way` : ''}`, rule: 'PAST:sg' } : null;
    }
    const T = t === 'past' && day(/^(po)?jutro$/);
    if (!T || /^(mieć|chcieć|móc|musieć|planować|myśleć|zamierzać|wypadać)$/.test(word(x)) || (L.asp !== 'pf' && word(x) !== 'być')) return null;
    const now = form(word(x), word(x) === 'być' ? `fut.${p}` : `pres.${p}`);
    return now ? { now: [now], by: T.t, why: `*${norm(T.t)}* is still to come${word(x) === 'być' ? '' : ', and the present forms of a perfective verb mean the future'}`, rule: 'FUT:pf' } : null;
  }

  // Zawsze wstanę o szóstej, Co roku pojechaliśmy nad morze → wstaję, jeździliśmy
  const REPEAT = { pójść: 'chodzić', pojechać: 'jeździć', polecieć: 'latać', popłynąć: 'pływać', przyjść: 'przychodzić', wyjść: 'wychodzić' };
  const twinOf = w => { const L = lex(w) || {}, p = REPEAT[w] || L.pair; return p && (lex(p) || {}).asp === 'impf' ? p : ''; };
  function habit(x, i, words) {
    if (!onlyVerb(x) || !/^(pres|past)\./.test(key(x)) || (lex(word(x)) || {}).asp !== 'pf') return null;
    const all = stretch(words, i), n = all.indexOf(x);
    if (all.some(y => y !== x && (is.verb(y.readings[0]) || /^vn/.test(key(y)))) || has(all, WISH) || all.some((y, k) => /^(zwykle|zazwyczaj)$/.test(norm(y.t)) && k && /^(niż|jak|co)$/.test(norm(all[k - 1].t))) || has(all, /^(jeśli|jeżeli|gdyby|kiedyś|raz|nie)$/) && !has(all, /^kiedyś$/)) return null;
    const every = all.find((y, k) => /^(zwykle|zazwyczaj|codziennie|często|przeważnie)$/.test(norm(y.t)) || (norm(y.t) === 'co' && all[k + 1] && /^(roku|rok|tydzień|dzień|miesiąc|wieczór|rano|noc|godzinę|chwilę|niedzielę|sobotę|weekend|lato|zimę)$/.test(norm(all[k + 1].t))))
      || (has(all, /^zawsze$/) && all.some((y, k) => norm(y.t) === 'o' && all[k + 1] && /ej$/.test(norm(all[k + 1].t))) ? all.find(y => norm(y.t) === 'zawsze') : null);
    const twin = every && twinOf(word(x)), now = twin && (form(twin, key(x)) || form(twin, key(x).replace(/^past\.(.*)\.[mv]$/, 'past.$1.m')));
    if (!now || Math.abs(all.indexOf(every) - n) > 8 || (all.indexOf(every) > n && !I(x))) return null;
    return { now: [now], by: every.t, why: `What happens again and again is imperfective: *${PL.unnumbered(twin)}*, not *${PL.unnumbered(word(x))}*`, rule: 'ASP:choice' };
  }

  // Przez trzy godziny napisałem raport → pisałem
  function wholeTime(x, i, words) {
    if (!onlyVerb(x) || !/^past\.[12]/.test(key(x)) || (lex(word(x)) || {}).asp !== 'pf' || /^(po|prze)/.test(word(x))) return null;
    const all = stretch(words, i), k = all.findIndex(y => norm(y.t) === 'przez');
    if (k < 0 || all.some(y => y !== x && is.verb(y.readings[0])) || has(all, /^(nie|tylko|jeden|jedną|jedno|prawie|nic)$/)) return null;
    const T = all.slice(k + 1).find(y => could(y).some(r => /^(godzina|minuta|dzień|wieczór|popołudnie|ranek)$/.test(r.word)));
    const O = after(words, i).find(y => y !== T && !y.had.gov && onlyNoun(y) && cases(y).has('ACC') && /^sg/.test(key(y)));
    if (!T || !O || all.slice(k + 1, all.indexOf(T)).some(y => !(is.counts(y.readings[0]) || y.readings[0].pos === 'adj')) || is.counts(before(words, words.indexOf(O))[0].readings[0])) return null;
    const twin = twinOf(word(x)), now = twin && form(twin, key(x));
    return now ? { now: [now], by: T.t, why: `*przez* and a time says how long you were at it, so the verb is imperfective. Finished in that time would be *w*: *w trzy godziny ${norm(x.t)}*`, rule: 'ASP:choice' } : null;
  }

  // Kiedy jestem w Krakowie, zadzwonię → będę
  function whenIAm(x, i, words) {
    if (word(x) !== 'być' || !/^pres\./.test(key(x)) || !onlyVerb(x)) return null;
    const left = before(words, i), C = left[left.length - 1];
    if (!C || !/^(kiedy|gdy)$/.test(norm(C.t)) || !C.starts || left.length > 3 || /^(zawsze|często)$/.test(norm((left[0] || C).t))) return null;
    const S = sentence(words, i), rest = S.slice(S.indexOf(x) + 1), b = rest.findIndex(y => y.breaks), main = b < 0 ? null : rest.slice(b).find(finite);
    if (!main || !sure(main) || has(rest, /^(zawsze|często|zwykle)$/) || !(/^fut/.test(key(main)) || (/^pres/.test(key(main)) && (lex(word(main)) || {}).asp === 'pf')) || rest.slice(b, rest.indexOf(main)).some(y => JOINT.test(norm(y.t)))) return null;
    return { now: [form('być', key(x).replace('pres', 'fut'))], by: main.t, why: `Both halves are still to come, so both stand in the future: *${norm(C.t)} ${form('być', key(x).replace('pres', 'fut'))} …, ${norm(main.t)}*`, rule: 'SEN:when' };
  }

  /* ── Joining ── */

  // Myślę, masz rację → że masz rację
  function noThat(x, i, words) {
    if (!x.breaks || x.starts || !/^,/.test(x.gap || '') || JOINT.test(norm(x.t)) || /^(a|i|ale|lecz|więc|że|żeby|aby|albo|lub|ani|niż|proszę|jakby(m|ś|śmy|ście)?|tak|nie|no|oj|och|może|chyba|kochanie|panie|pani|prawda|dlatego|jednak|zatem|czyli|iż|by|niech|oczywiście|oraz|dobrze|niestety|bowiem|natomiast)$/.test(norm(x.t))) return null;
    const left = before(words, i - 1).reverse().concat(words[i - 1]), V = left[left.length - 1];
    const says = (/^(myśleć|sądzić|uważać|przypuszczać)$/.test(word(V)) && /^pres\.1/.test(key(V)) && left.length < 3 && left[0].starts && !has(left, /^(tak|nie|jak|co)$/)) || (left[0].starts && /^(mam|mamy) nadzieję$/.test(said(left).toLowerCase())) || (left[0].starts && /^wydaje mi się$/.test(said(left).toLowerCase()));
    if (!says) return null;
    const right = [x, ...after(words, i)], F = right.find(finite);
    if (!F || !sure(F) || (word(F) === word(V) && person(F) === person(V)) || /^(powiedzieć|mówić|odpowiedzieć|rzec|pomyśleć|zapytać|dodać|myśleć)$/.test(word(F)) || words.slice(i, words.length).some(y => !y.anew && y !== x && y.breaks && /^(więc|że|a|ale)$/.test(norm(y.t)))) return null;
    return { now: [`że ${capital(x) ? x.t : norm(x.t)}`], by: V.t, why: `The two halves are held together by *że*: *${norm(V.t)}, że …*`, rule: 'SEN:said' };
  }

  // Dużo się uczę, dla zdać egzamin → żeby; bez jeść → bez jedzenia
  function thenVerb(x, i, words) {
    const w = norm(x.t), V = next(words, i) ? words[i + 1] : null;
    if (!isPrep(x) || !V || key(V) !== 'inf' || !sure(V) || !/^(dla|bez|przed|po|do|za|od|przez|o)$/.test(w)) return null;
    if (w === 'dla') return { ...(x.breaks || !i ? { now: ['żeby'] } : { now: [], fix: instead(words, i - 1, i, `${said([words[i - 1]])}, żeby`) }), by: V.t, why: `What for, with a verb, is *żeby* and the infinitive: *żeby ${norm(V.t)}*`, rule: 'SEN:zeby' };
    const c = { bez: 'GEN', przed: 'INS', po: 'LOC', do: 'GEN', za: 'ACC', od: 'GEN', przez: 'ACC', o: 'LOC' }[w], base = form(word(V), 'vn'), vn = base && base.replace(/e$/, { GEN: 'a', LOC: 'u', INS: 'em', ACC: 'e' }[c]);
    return vn ? { x: V, now: [vn], by: x.t, why: `After a preposition a verb turns into a noun: *${w} ${vn}*`, rule: 'SEN:vn' } : null;
  }

  // Podczas gotowałam → Kiedy
  function during(x, i, words) {
    const N = next(words, i) ? words[i + 1] : null;
    if (norm(x.t) !== 'podczas' || !N || !(finite(N) && onlyVerb(N) || (/^(ja|ty|on|ona|ono|my|wy|oni|one)$/.test(norm(N.t)) && after(words, i).some(finite)))) return null;
    return { now: ['kiedy', 'podczas gdy'], by: N.t, why: '*podczas* goes with a noun: *podczas obiadu*. Before a whole sentence it is *kiedy*', rule: 'SEN:when' };
  }

  /* ── People ── */

  // Wszystkie studenci, Nasi polskie znajomi → wszyscy, polscy
  function allMen(x, i, words) {
    const N = next(words, i) ? words[i + 1] : null, C = y => y.readings.map(cell);
    if (!N || !sure(x) || !sure(N) || !x.readings.every(r => r.pos === 'adj') || is.counts(x.readings[0]) || !C(x).includes('p.NOM') || C(x).some(c => /^v\./.test(c)) || N.readings.some(r => r.things)) return null;
    const V = nearest(words, i);
    if (V && V !== x && finite(V) && PL.takesObject(word(V)) && !x.breaks) return null;                                    // odwiedzić twoje przyjaciele: twoich przyjaciół
    const men = could(N).every(r => (r.pos === 'noun' && is.slotOf(r) === 'v' && /NOM|VOC/.test(caseOf(r))) || (r.pos === 'adj' && cell(r) === 'v.NOM' && /^(znajomy|chory|dorosły|bezdomny|bliski|ranny|obcy|młody|stary|święty|narzeczony|uczony|służący|krewny|zakochany)$/.test(r.word)));
    const now = men && form(word(x), 'v.NOM');
    return now && now !== norm(x.t) ? { now: [now], by: N.t, why: `Men, and groups with a man among them, have a plural of their own: *${now} ${norm(N.t)}*`, rule: 'ADJ:virile' } : null;
  }

  // Dzień dobry, pan doktor! → panie doktorze
  function sir(x, i, words) {
    const lady = norm(x.t) === 'pani';
    if (!/^pani?$/.test(norm(x.t)) || x.starts || x.mark === '?' || !next(words, i) || next(words, i + 1)) return null;
    const S = sentence(words, i), greet = said(S.slice(0, S.indexOf(x))).toLowerCase(), N = words[i + 1], n = N.readings.find(r => r.pos === 'noun' && r.key === 'sg.NOM');
    if (!x.breaks && !/^(dzień dobry|dobry wieczór|do widzenia|dobranoc)$/.test(greet)) return null;                       // Dziękuję pani Annie has no comma
    if (!/^(dzień dobry|dobry wieczór|do widzenia|witam|przepraszam|proszę|dziękuję|dziękuję bardzo|bardzo dziękuję|bardzo przepraszam|cześć|halo|dobranoc|tak|nie)$/.test(greet) || !n || (lady && !(named(n) && /name/.test((lex(n.word) || {}).m || '')))) return null;
    const voc = capital(N) && !/name/.test((lex(n.word) || {}).m || '') ? N.t : form(n.word, 'sg.VOC');
    return voc && (!lady || voc !== N.t) ? { now: [], fix: instead(words, x.breaks ? i : i - 1, i + 1, `${x.breaks ? '' : `${said([words[i - 1]])}, `}${lady ? 'pani' : 'panie'} ${voc}`), by: x.t, why: `Whom you speak to stands in the vocative: *${lady ? 'pani' : 'panie'} ${voc}*`, rule: 'VOC:address' } : null;
  }

  // Dziewczyny, co robiliście? → robiłyście; Mamo, byłeś … → byłaś
  function spokenTo(x, i, words) {
    const m = /^(past|cond)\.2(sg|pl)\.([mfvp])$/.exec(key(x));
    if (!m || !onlyVerb(x)) return null;
    const S = sentence(words, i), b = S.findIndex((y, k) => k && y.breaks), N = S[b - 1];
    if (b < 1 || b > 3 || S.indexOf(x) < b || !/^,/.test(S[b].gap || '') || S.slice(b, S.indexOf(x)).some(y => word(y) === 'który') || !N || !N.readings.every(r => r.sure && !r.typed) || !S.slice(0, b - 1).every(y => y.readings.some(r => r.pos === 'adj'))) return null;
    const n = could(N).find(r => r.pos === 'noun' && /^(sg|pl)\.(VOC|NOM)$/.test(r.key || '')), L = n && lex(n.word);
    if (!n || !n.key.startsWith(m[2]) || !(PL.isPerson(N) || /name/.test(L.m || ''))) return null;
    const want = m[2] === 'sg' ? (L.g === 'f' ? 'f' : /^m1/.test(L.g) ? 'm' : '') : L.g === 'f' ? 'p' : PL.menOf(L) ? 'v' : '';
    const now = want && want !== m[3] && form(word(x), `${m[1]}.2${m[2]}.${want}`);
    return now ? { now: [now], by: N.t, why: `You are speaking to ${{ f: 'a woman', m: 'a man', p: 'women', v: 'men' }[want]}, and the past shows it: *${now}*`, rule: m[2] === 'sg' ? 'PAST:sg' : 'PAST:pl' } : null;
  }

  // Jaka jest godzina? → Która
  function whichHour(x, i, words) {
    if (!/^(jaka|co|jaki)$/.test(norm(x.t)) || !x.starts) return null;
    const right = after(words, i).filter(y => !/^(teraz|już)$/.test(norm(y.t)));
    return right.length === 2 && right.some(y => word(y) === 'być') && right.some(y => norm(y.t) === 'godzina') ? { now: ['która'], by: 'godzina', why: 'Hours are numbered, so you ask which one it is: *Która jest godzina?*', rule: 'NUM:hour' } : null;
  }

  Object.assign(PL.typical, { nounAt, put, join, place, WHOM, INTO, LANDS });      // for swap.js
  PL.typical.patterns.unshift(otherVerb);      // before “patrzeć goes with na”: Patrzę telewizję → Oglądam telewizję
  PL.typical.patterns.push(whereTo, isNotTo, noPreposition, onFoot, through, phone, wrongPartner, toWhom, twoObjects, marries, whoWeAre, whom, whomNoun, nieFirst, whomBefore, whomLater, that, asWhat, nobodyThere, thereAre, takesPlace, plays, goodTime, mayIHave, myName, looks, whatFor, wish, toThem, hurts, itIs, manyOfUs, howAmI, howOrWhat, lacksSie, extraSie, teaches, clock, onDate, ofMay, howLong, thenOrNow, habit, wholeTime, whenIAm, noThat, thenVerb, during, allMen, sir, spokenTo, whichHour);
})();
