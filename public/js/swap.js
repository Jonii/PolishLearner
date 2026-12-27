/* ═══════════════════════════════════════════════════════════════
   swap.js — The same word with another prefix

     Wczoraj wyszedł z domu.       He left the house.
     Wczoraj wszedł do domu.       He went in.
     Wczoraj przeszedł przez dom.  He walked through it.

   A verb in a text has relatives that differ from it by nothing but
   the prefix. Here they stand in the very same form.

     PL.siblings('przepisać')    → ['napisać', 'zapisać', 'opisać', …]
     PL.swaps(text, x)           → [{ word, t: 'podpisała', key, m: 'to sign', does: 'under', prefix: 'pod' }, …]
     PL.swapped(text, x, swap)   → { said: [{ t: 'Wczoraj ' }, { t: 'wszedł', verb }, { t: ' ' }, { t: 'do domu', now }, …],
                                     why: '*w-*, into something, goes with *do* …', text, x }, or null

   The whole sentence is made only where the rules can answer for it:
   for verbs of motion, whose prefix chooses the preposition, and for
   the aspect partner (Czytam książkę, Przeczytam książkę). Whether one
   could forge a dinner or whip a glass they cannot tell; with a key,
   Claude can (Tutor.swap).

   Depends on: PL (core.js, conjugate.js, dictionary.js, morph.js, analyze.js, why.js, proof.js, typical.js, wording.js)
   Adds to PL: siblings(), swaps(), swapped(), placeSort(), prefixOf()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { norm } = PL, bare = w => (w || '').replace(/ się$/, '');

  /* ── The relatives ── */

  // What is left of a verb without its prefix. iść is -jść after one: wy-jść.
  const rest = (w, prefix) => w.slice(prefix.length).replace(/^jść$/, 'iść');
  function prefixOf(w) {
    const L = PL.LEX[w], at = L && L.base ? w.length - (L.base === 'iść' ? 3 : L.base.length) : 0;
    if (at > 0 && rest(w, w.slice(0, at)) === L.base) return w.slice(0, at);
    const mem = (PL.MEMBER[w] || []).find(m => m.pos === 'v' && PL.NEST[m.nest].kind !== 'pattern') || PL.wordRow(w);
    return (/^([^|-]+)-\|/.exec((mem && mem.seg) || '') || [])[1] || '';
  }
  const stamp = w => { const p = prefixOf(w); return p ? PL.stampOf(`${p}-`) : ''; };      // we-, w- → w

  // Every verb by what follows its prefix: { pisać: ['przepisać', …], pisywać: [ … ] }
  let index = null;
  function families() {
    if (index) return index;
    index = {};
    const verbs = new Set([...Object.values(PL.LEX).filter(L => L.pos === 'verb' && !L.hidden && !L.made).map(L => bare(L.lemma)), ...PL.rows().filter(r => r.p && r.p.kind === 'v').map(r => r.w)]);
    verbs.forEach(w => { const p = prefixOf(w); if (p && PL.PREFIX_SHAPES.includes(p) && PL.stampOf(`${p}-`)) (index[rest(w, p)] = index[rest(w, p)] || []).push(w); });
    return index;
  }

  const entry = w => PL.LEX[w] || PL.openWord(w) || PL.LEX[`${w} się`];

  // The verbs that differ from this one by their prefix, the commonest first. Without one of its own: those built on it.
  function siblings(name) {
    const w = bare(name), p = prefixOf(w), all = families(), own = p ? rest(w, p) : w;
    const list = (all[own] || []).filter(v => v !== w).map(v => [v, entry(v)]).filter(([, L]) => L && L.pos === 'verb' && !L.made && !L.hidden && !CRUDE.test(PL.bySie(L.m).own || L.m));
    return list.sort((a, b) => PL.placeOf(a[1]) - PL.placeOf(b[1])).map(([v]) => v);
  }

  /* ── Where a prefix takes you ── */

  const GOES = /(iść|jść|chodzić|jechać|jeżdżać|biec|biegać|lecieć|latywać|płynąć|pływać)$/, RIDES = /(jechać|jeżdżać|lecieć|latywać|płynąć|pływać)$/, CARRIES = /(nieść|nosić|wieźć|wozić|prowadzić|prowadzać)$/;

  // The usual company of each prefix, by what kind of place it is. A prefix that is missing does not go with such a place.
  const DO = 'do GEN', NA = 'na ACC', Z = 'z GEN', OD = 'od GEN', PRZEZ = 'przez ACC';
  const WAYS = {
    room: { '': DO, po: DO, w: DO, wy: Z, przy: DO, od: OD, do: DO, prze: PRZEZ, pod: DO, za: DO, o: 'ACC' },      // dom, sklep, Kraków
    open: { '': NA, po: NA, w: NA, wy: Z, przy: NA, od: Z, do: DO, prze: PRZEZ, pod: DO, za: NA, o: 'ACC' },       // poczta, lotnisko
    land: { '': NA, po: NA, w: NA, wy: Z, przy: NA, prze: PRZEZ, za: NA, do: NA, o: 'ACC' },                      // Węgry
    spot: { '': DO, po: DO, przy: DO, od: OD, do: DO, pod: DO },                                                  // okno, stół
    line: { '': PRZEZ, prze: PRZEZ, do: DO, pod: DO, od: OD },                                                    // most, rzeka
    top: { '': NA, po: NA, w: NA, wy: NA, z: Z },                                                                 // góra, dach
    event: { '': NA, po: NA, wy: NA, przy: NA },                                                                  // koncert, spacer
    person: { '': DO, po: DO, w: DO, wy: OD, przy: DO, od: OD, do: DO, pod: DO, za: DO },
  };
  const LOADS = { od: DO, prze: DO, pod: '', o: '', z: '', po: '', do: '' };      // odnieść, przenieść książkę do biblioteki
  const SOMEWHERE = /^(|po|w|wy|przy|od|do|prze|z|pod|za|o)$/;                     // the rest are said of the sun, of time, of a mood
  const SORT = {
    room: /^(pokój|kuchnia|łazienka|sypialnia|salon|ogród|las|miasto|miasteczko|wieś|centrum|klasa|sala|pałac|zamek|mieszkanie|garaż|piwnica|budynek|przychodnia|gabinet|urząd|fabryka|galeria|klub|bar|pub|woda|jezioro|jaskinia|schronisko|akademik|toaleta|hala|wioska|przedszkole|gospoda|pizzeria|cukiernia|warsztat)$/,
    open: /^(poczta|lotnisko|dworzec|uniwersytet|uczelnia|politechnika|basen|plaża|stadion|rynek|parking|targ|działka|cmentarz|policja|podwórko|plac|boisko)$/,
    spot: /^(okno|stół|drzwi|brama|łóżko|tablica|biurko|kasa|lada|okienko|furtka|ściana|ognisko|fontanna|pomnik|samochód|przystanek)$/,
    line: /^(most|ulica|rzeka|granica|jezdnia|droga|skrzyżowanie|mostek|strumień|potok)$/,
    top: /^(góra|dach|scena|wieża|szczyt|wzgórze|drzewo|piętro|drabina)$/,
    event: /^(koncert|mecz|impreza|wesele|spacer|wycieczka|lekcja|wykład|obiad|kolacja|śniadanie|konferencja|zakupy|przyjęcie|pogrzeb|trening|randka|zebranie|festiwal|dyskoteka|spotkanie|piwo|kawa|lody|egzamin)$/,
  };
  const SAYS = {
    '': 'Without a prefix it only says where to, with', po: '*po-*, off to a place, goes with', w: '*w-*, into something, goes with', wy: '*wy-*, out of something, goes with', przy: '*przy-*, arriving, goes with',
    od: '*od-*, away from something, goes with', do: '*do-*, as far as a place, goes with', prze: '*prze-*, across or through, goes with', z: '*z-*, down from something, goes with',
    pod: '*pod-*, up to something, goes with', za: '*za-*, calling in somewhere, goes with', o: '*ob-*, around something, takes',
  };
  const SAYS_LOADS = { ...SAYS, od: '*od-*, back to where it belongs, goes with', prze: '*prze-*, from one place to another, goes with', za: '*za-*, over to a place, goes with' };

  // Without its goal dojść is no way of walking, and nobody orders a coffee with zechcieć.
  const RARE = /^zechcieć$/, CRUDE = /\((slang|vulgar|crude|offensive|rude)\)/, ASKS_WHERE_TO = /^(do|pod)/;
  const goes = w => (GOES.test(w) || CARRIES.test(w)) && w !== 'pochodzić';      // to come from: nobody moves
  function wayOf(w, sort) {
    const p = stamp(w);
    if (CARRIES.test(w) && p in LOADS && sort !== 'event') return p === 'prze' && sort === 'line' ? PRZEZ : LOADS[p] && (WAYS[sort] || {}).przy;
    return p === 'od' && RIDES.test(w) && sort === 'room' ? Z : (WAYS[sort] || {})[p] || '';      // odjechać z Krakowa
  }

  // What kind of place a noun names: 'room' (do), 'open', 'land', 'event' (na) …, or ''.
  function placeSort(N) {
    const { place, INTO, LANDS } = PL.typical, n = N.readings[0], w = n.word || '';
    if (n.pos !== 'noun') return '';
    return PL.isPerson(N) ? 'person' : INTO.test(w) || (place(n) && !LANDS.test(w)) ? 'room' : LANDS.test(w) ? 'land' : Object.keys(SORT).find(s => SORT[s].test(w)) || '';
  }

  // The words after a verb of motion that say where: { from, to, sort, put: case → the phrase in it }. None if there are two of
  // them (from one place to another), or one that is no place known here (doszedł do wniosku).
  function goal(words, x) {
    const { nounAt, put, WHOM } = PL.typical, { pron, measures } = PL.proof, found = [];
    words.forEach((P, i) => {
      if (P.readings[0].kind !== 'prep' || !P.had || P.had.verb !== x || !/^(do|na|ze?|ode?|przez|po)$/.test(norm(P.t)) || !words[i + 1] || words[i + 1].breaks) return;
      const who = WHOM[norm(words[i + 1].t)], NP = who ? null : nounAt(words, i + 1), prep = norm(P.t).replace(/^(z|od)e$/, '$1');
      if (who) { if (!/^(na|po)$/.test(prep) && !(prep === 'z' || /^(nim|nią|nami|wami|nimi)$/.test(norm(words[i + 1].t)))) found.push({ from: P, to: words[i + 1], sort: 'person', put: c => pron(who, c, true) }); return; }
      if (NP && (PL.is.caseOf(NP.n) === (/^(na|po)$/.test(prep) ? 'LOC' : 'INS') || measures(NP.N))) return;      // na poczcie, z siostrą, na tydzień
      if (!NP || prep === 'po') { found.push(null); return; }                                                       // po dzieci: to fetch them
      const sort = placeSort(NP.N);
      found.push(sort ? { from: P, to: NP.N, sort, put: c => put(NP, c) } : null);
    });
    return found.length === 1 ? found[0] : null;
  }

  /* ── In the form the word stands in ── */

  const MOVING = 'go come walk drive ride run fly sail swim lead carry take bring move leave arrive reach enter cross pull drop set in out up down off away around across back through along far as for towards while';
  // One crosses a street and goes through a house. Water flows down, people drift.
  const moving = (v, key, where) => (where && stamp(v) === 'prze' && where.sort !== 'line' && /go through/.test(entry(v).m) ? 'go through' : /(płynąć|pływać)$/.test(v) && /\.[12]/.test(key) ? 'drift sail swim off down away in out up' : MOVING);
  const firstOf = (m, words) => m.replace(/\([^)]*\)/g, ' ').split(/[;,]/).map(s => PL.senseIn(s, words)).find(Boolean) || PL.gloss1(m);
  const nameOf = x => { const w = bare(x.readings[0].word); return x.sie || / się$/.test(x.readings[0].word) ? `${w} się` : w; };

  // mogę przyjść, kazał czekać: another verb hangs on this one, and few take one
  function doing(text, x) {
    const { words } = PL.sentenceAt(text, x), i = words.indexOf(x), after = words.slice(i + 1, i + 5), end = after.findIndex(y => y.breaks);
    return x.readings[0].key !== 'inf' && !/(kazać|kazywać|radzić|radzać|zwolić|zwalać|bronić|braniać|chcieć)$/.test(bare(x.readings[0].word)) && after.slice(0, end < 0 ? 5 : end).some(y => y.readings[0].key === 'inf');
  }

  // Part of something fixed, or of nie stać mnie na to, where nobody stands
  const inPhrase = (text, x) => { const at = y => text.tokens.indexOf(y); return text.phrases.some(p => (p.words ? p.words.includes(x) && x.readings[0].word === 'stać' : at(p.from) <= at(x) && at(x) <= at(p.to))); };

  // A verb with a prefix is compared with those of its own aspect, for only they can take its place. The one without
  // any comes last: { word: 'pisać', bare: true }.
  function swaps(text, x) {
    const r = x.readings[0], L = r && r.word && entry(bare(r.word));
    if (!L || L.pos !== 'verb' || !r.key || r.kind === 'guess') return [];
    if (/^(być|mieć|zostać)$/.test(bare(r.word)) || doing(text, x) || inPhrase(text, x)) return [];
    const w = bare(r.word), p = prefixOf(w), sie = / się$/.test(nameOf(x)), where = goes(w) && !sie ? goal(PL.sentenceAt(text, x).words, x) : null;
    const time = goes(w) && PL.sentenceAt(text, x).words.some((y, i, all) => i && norm(all[i - 1].t) === 'na' && PL.proof.measures(y));      // na tydzień
    const made = v => {
      if (RARE.test(v) || (GOES.test(w) && !where && ASKS_WHERE_TO.test(stamp(v)) && /^imp/.test(r.key)) || (time && /^(o|prze)$/.test(stamp(v)))) return null;
      const B = entry(v), t = PL.formsAt(B, r.key)[0], { own, sie: withSie } = PL.bySie(B.m), always = / się$/.test(B.lemma);
      const m = sie ? withSie || (always ? own : '') : always ? '' : own;
      if (!t || !m || CRUDE.test(m) || (where && !wayOf(v, where.sort))) return null;
      if (GOES.test(w) && !sie && (!SOMEWHERE.test(stamp(v)) || (stamp(v) === 'po' && B.asp === 'impf'))) return null;      // pochodzić is to come from
      const says = goes(w) && prefixOf(v) ? `to ${firstOf(m, moving(v, r.key, where))}` : m;
      const does = PL.parts(t, { lemma: B.lemma, key: r.key, said: PL.eachSense(m).find(s => s.includes(says)) || says }).filter(q => q.r === 'pfx').map(q => q.g).filter(Boolean)[0] || '';
      return { word: v, name: sie ? `${v} się` : v, t, key: r.key, m: says, does, prefix: prefixOf(v), from: p, asp: B.asp };
    };
    const beside = siblings(w).filter(v => !p || entry(v).asp === L.asp).map(made).filter(Boolean);
    // powiedzieć has none beside it, but opowiedzieć and odpowiedzieć are built on it
    const list = beside.length || !p ? beside : (families()[w] || []).filter(v => { const E = entry(v); return E && !E.made && !E.hidden && E.asp === L.asp; }).sort((a, b) => PL.placeOf(entry(a)) - PL.placeOf(entry(b))).map(made).filter(Boolean);
    const alone = beside.length && p ? PL.LEX[rest(w, p)] : null, plain = alone && !alone.hidden ? made(rest(w, p)) : null;
    return list.length ? [...list, ...(plain ? [{ ...plain, bare: true }] : [])] : [];
  }

  /* ── The sentence with it ── */

  // What can stand beside a verb without tying it down: Goście już poszli.
  const LIGHT = /^(nie|już|jeszcze|też|także|również|tylko|dopiero|zaraz|teraz|potem|później|wtedy|wczoraj|dzisiaj|dziś|jutro|rano|wieczorem|nagle|w|końcu|wreszcie|nareszcie|szybko|powoli|wcześnie|późno|czy|kto|i|a|ale|no|znowu|znów|razem|pewnie|chyba|może|niestety)$/;
  const RIDE = /^(tramwaj|autobus|pociąg|samochód|auto|taksówka|statek|prom|samolot|karetka|metro)$/;
  const mover = y => { const r = y.readings[0]; return PL.is.caseOf(r) === 'NOM' && (r.pos !== 'noun' || PL.isPerson(y) || RIDE.test(r.word)); };      // but: Nadeszła wiosna
  const alone = (words, x) => clause(words, x).every(y => y === x || LIGHT.test(norm(y.t)) || mover(y));
  // The words between the commas around x.
  function clause(words, x) {
    let from = words.indexOf(x), to = from;
    while (from > 0 && !words[from].breaks) from--;
    while (words[to + 1] && !words[to + 1].breaks) to++;
    return words.slice(from, to + 1);
  }

  // Words that speak of a habit or of something going on, and those that speak of one moment: the other aspect does not go with them.
  const GOING = /^(zawsze|często|codziennie|zwykle|zazwyczaj|czasem|czasami|rzadko|ciągle|wciąż|stale|długo|właśnie|teraz|co|nigdy|przeważnie|nieraz|coraz|kiedy|gdy|podczas|od|cały|całą|całe|nadal|dotychczas|nieustannie|regularnie|wiecznie|przerwy|razy|lubi\p{L}*|uwielbia\p{L}*|zacz\p{L}*|zaczyna\p{L}*|przesta\p{L}*|skończy\p{L}*|kończ\p{L}*|ucz\p{L}*|naucz\p{L}*)$/u;
  const ONCE = /^(nagle|wreszcie|nareszcie|końcu|natychmiast|razu|wtem|raz|zaraz|w|za|kiedy|gdy|jeśli|jeżeli|jak|aż|dopóki)$/;
  // A finished act of these needs what it was done to: umie czytać, but przeczytać książkę.
  const NEEDS = /^(przeczytać|ugotować|napisać|namalować|narysować|upiec|wyprać|uprać|uszyć|umyć|wymieszać|zmieszać|zamieszać|policzyć|przetłumaczyć|zbudować|nauczyć|pozmywać|zmyć)$/;
  const complete = (words, x) => clause(words, x).some(y => y !== x && y.had.verb === x && /ACC|GEN|DAT/.test(PL.is.caseOf(y.readings[0]) || '') && (!y.had.gov || y.had.gov.word === 'do')) || !!(words[words.indexOf(x) + 1] || {}).breaks;      // or what follows the comma: że …
  function partner(words, x, s) {
    const w = bare(x.readings[0].word), L = entry(w), B = entry(s.word), pair = [L, B].some((V, i) => bare(V.pair || '') === [s.word, w][i]);
    if (!pair || /^(studiować|tłumaczyć|uczyć)$/.test(nameOf(x))) return false;      // to be a student, to explain, to be a teacher: the partner says something else
    const { key } = x.readings[0], V = x.had.verb;
    if (/^imp/.test(key) && L.asp === 'impf' && words[words.indexOf(x) - 1] && norm(words[words.indexOf(x) - 1].t) === 'nie') return false;      // Nie złość się: what must not be done is imperfective
    if (key === 'inf' && L.asp === 'pf' && V && /^(móc|mieć)$/.test(V.readings[0].word) && /\.2/.test(V.readings[0].key)) return false;      // Możesz mi wytłumaczyć …? asks for it once
    if (L.asp === 'impf' && NEEDS.test(s.name) && !complete(words, x)) return false;      // umie czytać, nie chce mi się gotować
    return !words.some(y => y !== x && ((L.asp === 'impf' ? GOING : ONCE).test(norm(y.t)) || (L.asp === 'impf' && stamp(s.word) !== 'po' && PL.proof.measures(y) && PL.is.caseOf(y.readings[0]) === 'ACC')));
  }

  const [A, Z_] = ['\u0001', '\u0002'], plain = v => v.replace(/[\u0001\u0002]/g, '');      // around what has changed
  const upper = v => v.replace(/^([^\p{L}]*)(\p{L})/u, (_, a, b) => a + b.toLocaleUpperCase('pl'));

  function swapped(text, x, s) {
    const { words } = PL.sentenceAt(text, x), all = text.tokens, at = y => all.indexOf(y), motion = goes(bare(x.readings[0].word)) && goes(s.word) && !x.sie, where = motion ? goal(words, x) : null, way = where && wayOf(s.word, where.sort);
    if (!way && !(motion && GOES.test(s.word) && /^(|po|w|wy|przy|od|z)$/.test(stamp(s.word)) && alone(words, x)) && !partner(words, x, s)) return null;
    let t = s.t, why = '';
    const edits = [];
    if (way) {
      const [prep, c] = way.includes(' ') ? way.split(' ') : ['', way], phrase = PL.typical.join(prep, where.put(c));
      if (!phrase) return null;
      edits.push({ from: where.from, to: where.to, text: phrase });
      // do domu, na pocztę: with these the place decides, not the prefix
      const p = stamp(s.word), open = /^(do|na)$/.test(prep) && /^(|po|w|przy|za)$/.test(p), says = p === 'wy' && prep === 'na' ? '*wy-*, out to something, goes with' : (CARRIES.test(s.word) ? SAYS_LOADS : SAYS)[p];
      if (norm(phrase) !== norm(all.slice(at(where.from), at(where.to) + 1).map(y => y.t).join(''))) why = `${says} ${open ? '*do* or *na*, whichever the place wants: here ' : ''}${prep ? `*${prep}* and ` : ''}the ${PL.CASE_NAME[c]}${prep ? '' : ', without a preposition'}`;
    }
    // będę czytać → przeczytam: a finished act has its future in this form
    const F = s.asp === 'pf' && /^(inf|past\.3)/.test(s.key) && words.find(y => y.readings[0].word === 'być' && /^fut\./.test(y.readings[0].key || '') && Math.abs(words.indexOf(y) - words.indexOf(x)) < 5);
    if (F) {
      t = PL.formsAt(entry(s.word), F.readings[0].key.replace('fut', 'pres'))[0];
      if (!t) return null;
      edits.push({ from: F, to: F, text: '' });
      why = `One finished act needs no *${norm(F.t)}*: *${t}* is the future already`;
    }
    const was = e => all.slice(at(e.from), at(e.to) + 1).map(y => y.t).join(''), real = edits.filter(e => norm(e.text) !== norm(was(e)));
    const now = { tokens: all.map(y => {
      const e = y === x ? null : real.find(e => at(y) >= at(e.from) && at(y) <= at(e.to));
      return e ? { ...y, t: y === e.from && e.text ? A + e.text + Z_ : '' } : y;
    }) };
    let { pre, post } = PL.sentenceAt(now, x);
    const big = /^\p{Lu}/u.test(words[0].t), space = v => v.replace(/ {2,}/g, ' ');
    pre = space(pre).trimStart(); post = space(post);
    t = /^\p{Lu}/u.test(x.t) || (big && !plain(pre).trim()) ? upper(t) : t;
    if (big && pre) pre = pre[0] === A ? A + upper(pre.slice(1)) : upper(pre);
    const a = PL.analyze(plain(pre) + t + plain(post)), before = PL.analyze(plain(pre)).tokens.filter(y => y.readings).length, old = new Set((text.odd || PL.proof(text)).map(f => norm(f.x.t)));
    if (PL.proof(a).some(f => !old.has(norm(f.x.t)))) return null;      // more would have to change than is known here
    const pieces = v => v.split(/(\u0001[^\u0002]*\u0002)/).filter(Boolean).map(q => (q[0] === A ? { t: plain(q), now: true } : { t: q }));
    return { said: [...pieces(pre), { t, verb: true }, ...pieces(post)], why, text: a, x: a.tokens.filter(y => y.readings)[before] };
  }

  Object.assign(PL, { siblings, swaps, swapped, placeSort, prefixOf: w => prefixOf(bare(w)) });
})();
