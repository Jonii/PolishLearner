/* ═══════════════════════════════════════════════════════════════
   compile.js — Turns registered content into practice items

   Runs once after all data/*.js files are loaded:
     1. finishes the lexicon (verbs from the families, prefixed verbs,
        reverse form index)
     2. compiles hand-written items (sentences with a {blank})
     3. generates extra items automatically:
          why      — "what is this ending doing here?"      (nouns in sentences)
          sense    — "what does czytałam tell you?"        (verbs in sentences)
          lemma    — "what is the dictionary form?"        (from sentences)
          stamp    — "which prefix? __pisać 'to sign'"     (from nests)
          build    — "pisać → ? 'writer'"                  (from nests)
          decode   — "what does przepisać mean?"           (from nests)
          meaning  — "what does 'Trudno' mean?"            (from phrases)
          say      — "someone sneezes: you say …"          (from phrases)
     4. builds indexes and collects warnings

   Depends on: PL (core.js, morph.js, conjugate.js)
   Adds to PL: compile(), ITEMS, ITEM, BY_RULE, FORM_INDEX, NEST, MEMBER,
     patternFor(), cardParts(), cellOf(), …
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const ITEMS = [];
  const ITEM = {};
  const BY_RULE = {};
  const FORM_INDEX = {};     // norm(form) → [{ lemma, key }]
  const NEST = {};           // nest id → nest
  const MEMBER = {};         // word → [{ nest, member }]
  const KIN = {};            // word → how Finnish has it: the members of the nests that hang on the comparison

  const RECOGNITION = new Set(['decode', 'why', 'sense', 'meaning', 'respond', 'read']);

  function addItem(it) {
    if (!PL.RULES[it.rule]) { PL.warn(`item for unknown rule "${it.rule}": ${it.pre || ''}{${it.a}}${it.post || ''}`); return null; }
    it.module = PL.RULES[it.rule].module;
    it.id = it.id || `${it.type[0]}${PL.hash(`${it.rule}|${it.type}|${it.pre || ''}|${it.a}|${it.post || ''}|${it.word || ''}`)}`;
    if (ITEM[it.id]) { PL.warn(`duplicate item ${it.rule}: ${it.pre || ''}{${it.a}}${it.post || ''}`); return null; }
    it.recog = RECOGNITION.has(it.type);
    ITEMS.push(it);
    ITEM[it.id] = it;
    (BY_RULE[it.rule] = BY_RULE[it.rule] || []).push(it);
    return it;
  }

  /* ── Lexicon ── */

  function finishLexicon() {
    PL.pendingDerived.forEach(lemma => PL.resolveDerived(lemma, 0));
    PL.siteTables();
    Object.values(PL.LEX).forEach(L => (L.lends || []).forEach(key => { delete L.forms[key]; }));
    Object.values(PL.LEX).forEach(indexForms);
  }

  // Some 130,000 forms go through here each time the site opens.
  function indexForms(L) {
    const { lemma, forms } = L;
    for (const key in forms || {}) {
      for (const v of forms[key]) {
        const k = v.endsWith(' się') ? PL.norm(v).slice(0, -4) : PL.norm(v);      // bać się: the się may stand elsewhere (nie ma się czego bać)
        const list = FORM_INDEX[k];
        if (!list) FORM_INDEX[k] = [{ lemma, key }];
        else if (!list.some(x => x.lemma === lemma && x.key === key)) list.push({ lemma, key });
      }
    }
    // gotów, beside gotowy
    const short = L.pos === 'adj' && PL.shortOf(L.lemma), list = short && (FORM_INDEX[short] = FORM_INDEX[short] || []);
    if (short && !list.some(x => x.lemma === L.lemma)) list.push({ lemma: L.lemma, key: 'm.NOM' });
  }

  // All forms of a lexeme as a flat list of distinct strings.
  function formsOf(lemma) {
    const L = PL.LEX[lemma];
    if (!L || !L.forms) return [];
    const out = [];
    Object.values(L.forms).forEach(vals => vals.forEach(v => { if (!out.includes(v)) out.push(v); }));
    return out;
  }

  // An answer may take a small word along: kończy się, się nie pali, byle czego. This is the word in it that has forms.
  const verbIn = w => PL.norm(w).replace(/^(się|sobie) (nie )?|^byle | (się|sobie)$/g, '');

  // Keys under which `form` appears in lexeme `lemma`.
  function keysOf(lemma, form) {
    return (FORM_INDEX[verbIn(form)] || []).filter(x => x.lemma === lemma).map(x => x.key);
  }

  // Lexemes (other than via prefixes) that a form could belong to.
  function lemmasOf(form) {
    return [...new Set((FORM_INDEX[verbIn(form)] || []).map(x => x.lemma))];
  }

  // Does lexeme `lemma` derive (through prefixes) from `base`?
  function derivesFrom(lemma, base) {
    let L = PL.LEX[lemma];
    for (let i = 0; L && i < 6; i++) {
      if (L.lemma === base) return true;
      L = L.base ? PL.LEX[L.base] : null;
    }
    return false;
  }

  /* ── Parsing "text with {blank}" ── */

  function parseBlank(text) {
    const m = /^([\s\S]*?)\{([^}]+)\}([\s\S]*)$/.exec(text);
    if (!m) return null;
    const answers = m[2].split('|').map(s => s.trim());
    return { pre: m[1], a: answers[0], alt: answers.slice(1), post: m[3] };
  }

  /* ── Hand-written items ── */

  function compileRaw() {
    PL.RAW_ITEMS.forEach(({ rule, entry }) => {
      if (Array.isArray(entry)) {
        const [cue, text, tr, extra] = entry;
        compileCloze(rule, Object.assign({ cue, s: text, t: tr }, extra || {}));
      } else if (entry.type === 'respond') {
        compileRespond(rule, entry);
      } else if (entry.type === 'say') {
        compileSay(rule, entry);
      } else if (entry.type === 'choice') {
        compileChoice(rule, entry);
      } else if (entry.type === 'read') {
        compileRead(rule, entry);
      } else if (entry.type === 'gov') {
        compileGov(rule, entry);
      } else {
        compileCloze(rule, entry);
      }
    });
  }

  function compileCloze(rule, d) {
    const b = parseBlank(d.s);
    if (!b) { PL.warn(`${rule}: no {blank} in "${d.s}"`); return null; }
    [d.lem, ...String(d.cue || '').split(' / ')].forEach(w => { if (w && !PL.LEX[bare(w)] && !PL.LEX[w]) PL.openWord(w); });      // the dictionary may have it
    const alt = b.alt.concat(d.alt || []), o = (d.o || []).map(x => [].concat(x));
    const it = {
      type: 'cloze', fmt: 'type', rule,
      cue: d.cue || '', lemma: d.lem || d.cue || '',
      pre: b.pre, a: b.a, alt, post: b.post,
      tr: d.t || '', note: d.n || '', c: d.c || null, num: d.num || null, opts: o.length ? o.map(x => x[0]) : null,
      hand: true,
    };
    if (o.some(x => x[1])) it.whyNot = Object.fromEntries(o.filter(x => x[1]));      // the mistakes one is bound to make
    if (d.q) it.q = d.q;
    if (d.pick) it.fmt = 'choice';             // to be picked, not typed
    if (d.also) it.also = d.also.slice();      // right too, but not what the card is about
    if (d.wants) it.wants = d.wants;           // … which is this, if the rule does not say it
    // For the rules on się: what it says here, if not what the rule says; no question about it; reasons one could argue for
    ['sie', 'why', 'arguable'].forEach(k => { if (d[k] != null) it[k] = d[k]; });
    validateCloze(it, d);
    otherReadings(it);
    bothOrders(it);
    withShort(it.alt, [it.a].concat(it.alt));
    if (it.also) withShort(it.also, it.also.slice());
    return addItem(it);
  }

  // swoją żonę = swą żonę: the short forms of mój, twój, swój count as well.
  function withShort(list, words) {
    words.forEach(w => ['mój', 'twój', 'swój'].forEach(l => {
      const s = PL.LEX[l] && PL.LEX[l].short[PL.norm(w)], as = s && (/^\p{Lu}/u.test(w) ? s[0].toUpperCase() + s.slice(1) : s);
      if (as && !words.includes(as)) list.push(as);
    }));
  }

  // Film kończy się nagle = Film się kończy nagle. But się opens no clause and never follows nie, and it comes last only
  // after a noun, or where no word could carry it. Kawa skończyła się, trzeba rozebrać się: that will do. Jak nazywasz się? will not.
  function bothOrders(it) {
    const before = clauseOf(it.pre).replace(/(^|\s)(i|a|ale|oraz|lub|albo|więc|czyli)$/i, ''), ends = /^\s*([.,;:!?…]|$)/.test(it.post);
    const pair = /^((się|sobie) \S+|\S+ (się|sobie))$/, all = [it.a].concat(it.alt).filter(w => pair.test(w));
    if (!all.length) return;
    const is = (w, test) => { PL.meet(w); return (FORM_INDEX[PL.norm(w)] || []).some(x => test(x, PL.LEX[x.lemma])); };
    const last = before.split(' ').pop(), carried = ends && before && (PL.LITTLE[PL.norm(last)] || !is(last, (x, L) => L.pos === 'noun'));
    if (!clauseOf(it.pre) || /(^|\s)nie$/i.test(before)) return;
    all.forEach(w => {
      const m = w.split(' ');
      if (m[0] === 'się' && carried && !is(m[1], x => /^(inf|imp\.)/.test(x.key))) return;
      it.alt.push(`${m[1]} ${m[0]}`);
    });
  }
  // What stands before the blank in its own clause.
  const clauseOf = pre => pre.split(/[.,;:!?…–—„”]/).pop().trim();

  // Whose form is it, with this clue? większy ← duży, jadę ← iść / jechać, zaproszeni ← zaprosić, się powtórzy ← powtórzyć.
  // Returns the word, or null if it is no form of the clue.
  function ownerOf(cue, form) {
    for (const c of cue.split(' / ')) {
      const w = PL.LEX[c] ? c : bare(c);
      if (!PL.LEX[w] && !PL.openWord(w)) continue;
      if (!lemmasOf(form).includes(w)) PL.meet(verbIn(form));
      const all = lemmasOf(form), graded = o => (PL.LEX[o].compOf || PL.LEX[o].supOf) === w;
      const own = all.find(o => o === w) || all.find(graded) || all.find(o => derivesFrom(o, w));
      if (own) return own;
    }
    return null;
  }

  /* ── Cards of the learner's own ── */

  // { rule, cue, s: 'Nie mam {czasu}.', t, from: 'text' or 'claude' }, or with a verb in place of the cue, { rule, v: 'czekać',
  // s: 'Czekam {na} autobus.', … }. `was`: what the learner had written there. They are kept with the progress (srs.js).
  // Returns the exercise, or null: the answer is no form of its word, or the site has this very card.
  function addOwn(card) {
    const R = PL.RULES[card.rule], b = card.s && parseBlank(card.s), lem = b && (card.v ? PL.PREP[PL.norm(b.a)] && card.v : ownerOf(card.cue || '', b.a)), before = PL.WARNINGS.length;
    if (!R || !lem) return null;
    const it = card.v ? compileGov(card.rule, card) : compileCloze(card.rule, { cue: card.cue, lem, s: card.s, t: card.t });
    const sound = PL.WARNINGS.length === before;
    PL.WARNINGS.length = before;
    if (!it) return null;
    if (!sound) { drop(it); return null; }
    it.own = card;
    count(R);
    return it;
  }

  function drop(it) {
    delete ITEM[it.id];
    [ITEMS, BY_RULE[it.rule]].forEach(list => list.splice(list.indexOf(it), 1));
    count(PL.RULES[it.rule]);
  }

  const dropOwn = id => { if (ITEM[id] && ITEM[id].own) drop(ITEM[id]); };
  const clearOwn = () => ITEMS.filter(it => it.own).forEach(drop);

  function count(r) {
    const list = BY_RULE[r.id] || [];
    r.count = list.length;
    r.handCount = list.filter(x => x.hand || x.type === 'build' || x.type === 'decode' || x.type === 'meaning').length;
  }

  // A verb and the preposition it brings along: { type: 'gov', v: 'czekać', s: 'Czekam {na} autobus.', t }.
  // `o`: a preposition that goes with this verb in another sense, so it has to be among the choices; or all the wrong
  // choices, with a remark where one is needed: ['z', ['od', 'why not']].
  function compileGov(rule, d) {
    const b = parseBlank(d.s);
    if (!b) { PL.warn(`${rule}: no {blank} in "${d.s}"`); return null; }
    const o = Array.isArray(d.o) ? d.o.map(x => [].concat(x)) : [];
    const it = {
      type: 'cloze', fmt: 'type', rule, gov: d.v, cue: '', lemma: '', c: d.c || null,
      pre: b.pre, a: b.a, alt: b.alt, post: b.post, tr: d.t || '', note: d.n || '', trap: o.length ? null : d.o || null, hand: true,
      q: `Which little word goes with *${d.v}* here?`,
    };
    if (o.length) it.opts = o.map(x => x[0]);
    if (o.some(x => x[1])) it.whyNot = Object.fromEntries(o.filter(x => x[1]));
    return addItem(it);
  }

  /* ── What the English leaves open ── */

  // "You" can be one person or several, a friend or a stranger, "we" and "they" men or women. A Polish verb has
  // to choose; the English does not say. Where the card is not about that choice, every reading of it is right;
  // where it is, the others are “right as well”, and the card says which one it is after.
  const ABOUT_THE_FORM = /^(PRES|PAST|FUT|IMP|COND|PRON|VOC|IMPS):/;
  const TO_ONE = /^(ty|ci|cię|ciebie|tobie|tobą|twój|twoj\p{L}*|twoi\p{L}*|twym|sam|sama)$/u;
  // zgaś, masz: only to one person. Kup, sól and pal are nouns as well, so they count where a clause begins.
  const speaksToOne = text => [...PL.norm(text).matchAll(/\p{L}+/gu)].some(({ 0: w, index }) => {
    if (TO_ONE.test(w)) return true;
    if (/[aeiouyąęó]$/.test(w)) return false;      // masz, byłeś, zgaś, daj: none of these forms ends in a vowel
    PL.meet(w);
    const hits = FORM_INDEX[w] || [], opens = /(^|[^\p{L}\s]\s*)$/u.test(text.slice(0, index));
    return hits.length > 0 && (opens ? hits.some(x => /2sg/.test(x.key)) : hits.every(x => /2sg/.test(x.key)));
  });

  // usiedli, wszyscy: the rest of the sentence has chosen already
  const saysMen = text => (PL.norm(text).match(/\p{L}+/gu) || []).some(w => {
    if (/^(wszyscy|oni|obaj|sami)$/.test(w)) return true;
    if (!/li(by)?(śmy|ście)?$/.test(w)) return false;
    PL.meet(w);
    return (FORM_INDEX[w] || []).length > 0 && FORM_INDEX[w].every(x => /^(past|cond)\.\dpl\.v$/.test(x.key));
  });

  // To a stranger "you" is pan or pani with the "he, she" form, to a couple państwo with "they". The verb often goes
  // first, and after nie it has to: Czego się pan boi? Nie ma pan psa?
  function politely(it, L, own) {
    const key = own.find(k => /^((pres|fut|imp)\.2sg|(past|cond)\.2sg\.[mf])$/.test(k)), opens = !clauseOf(it.pre);
    if (!key || (key === 'imp.2sg' && !opens) || /\((to (one|a friend|a child|a boy|a girl)\b|[^)]*\byou know well)/.test(it.tr)) return [];
    const sie = /(^| )się( |$)/.test(PL.norm(it.a)), denied = /(^|\s)nie\s*$/i.test(it.pre), inside = /(^| )nie /i.test(it.a), base = key === 'imp.2sg' ? 'pres.2sg' : key;
    const form = k => ((L.forms[k] || [])[0] || '').replace(/ się$/, ''), many = base.replace(/2sg(\.[mf])?$/, (all, g) => (g ? '3pl.v' : '3pl'));
    const who = [['pan', base.replace('2sg', '3sg')], ['pani', base.replace('2sg', '3sg')], ['państwo', many]]
      .filter(([p]) => !(p === 'pan' && /f$/.test(key)) && !(p === 'pani' && /m$/.test(key)) && !(p === 'państwo' && /\(to (an? )?(man|woman|girl|boy)/.test(it.tr)))
      .map(([p, k]) => [p, form(k)]).filter(([, v]) => v);
    if (key === 'imp.2sg') return who.length ? [`Proszę ${sie ? 'się ' : ''}${bare(L.lemma)}`].concat(...who.map(([p, v]) => (sie ? [`Niech się ${p} ${v}`, `Niech ${p} się ${v}`] : [`Niech ${p} ${v}`]))) : [];
    if (inside) return [].concat(...who.map(([p, v]) => (sie ? [`${p} się nie ${v}`, `się ${p} nie ${v}`, `nie ${v} się ${p}`] : [`${p} nie ${v}`, `nie ${v} ${p}`])));
    return [].concat(...who.map(([p, v]) => (sie ? (denied ? [`${v} się ${p}`] : [`${p} się ${v}`, `${v} się ${p}`].concat(opens ? [] : [`się ${p} ${v}`])) : denied ? [`${v} ${p}`] : [`${p} ${v}`, `${v} ${p}`])));
  }

  // zniknęły, znikły: two forms with one place in the table are one answer.
  function sameCell(it) {
    [it.a].concat(it.alt).forEach(answer => {
      const [, before = '', w, after = ''] = /^((?:się|sobie|nie) )?(.+?)( (?:się|sobie))?$/.exec(answer);
      (FORM_INDEX[PL.norm(w)] || []).filter(x => PL.LEX[x.lemma].pos === 'verb').forEach(x => (PL.LEX[x.lemma].forms[x.key] || []).forEach(f => {
        const twin = f.replace(/ się$/, ''), all = before + (/^\p{Lu}/u.test(w) ? twin[0].toUpperCase() + twin.slice(1) : twin) + after;
        if (!it.alt.concat(it.a).some(a => PL.norm(a) === PL.norm(all))) it.alt.push(all);
      }));
    });
  }

  function otherReadings(it) {
    const L = PL.lexOf(it.lemma);
    if (!L || L.pos !== 'verb') return;
    sameCell(it);
    const own = keysOf(L.lemma, it.a), rest = `${it.pre} ${it.post}`, open = own.some(k => /2sg/.test(k)) && !speaksToOne(rest);
    const strict = ABOUT_THE_FORM.test(it.rule), into = strict ? { ...it, alt: it.alt.slice() } : it;
    if (strict && !open) return;
    const polite = open ? politely(it, L, own) : [];
    manyOrWomen(into, own, rest, open);
    into.alt.push(...polite);
    if (!strict) return;
    const others = into.alt.filter(a => !it.alt.includes(a));
    if (!others.length) return;
    it.also = [...new Set((it.also || []).concat(others))];
    if (!it.wants) it.wants = 'the form for one person you call *ty*';
  }

  // `open`: it says "you", and nothing else in the sentence tells whether that is one person.
  function manyOrWomen(it, own, rest, open) {
    let from, to, spelt;
    if (open && own.some(k => /^(pres|fut|imp)\.2sg$/.test(k)) && !/\(to (a|one)\b/.test(it.tr)) {
      from = /^(pres|fut|imp)\.2sg$/; to = k => k.replace('2sg', '2pl');
      spelt = w => (/sz$/.test(w) ? w.replace(/sz$/, 'cie') : `${w}cie`);
    } else if (open && own.some(k => /^(past|cond)\.2sg\.[mf]$/.test(k)) && !/\(to (an?|one)\b/.test(it.tr)) {
      // Where did you buy it? One bought it, or several
      const L = PL.lexOf(it.lemma), key = own.find(k => /^(past|cond)\.2sg/.test(k)), sie = /^((?:się|sobie) )?.+?( (?:się|sobie))?$/.exec(it.a);
      ['2pl.v', '2pl.p'].map(k => ((L.forms[key.replace(/2sg\.[mf]$/, k)] || [])[0] || '').replace(/ się$/, '')).filter(Boolean)
        .forEach(w => { const all = (sie[1] || '') + (/^\p{Lu}/u.test(it.a) ? w[0].toUpperCase() + w.slice(1) : w) + (sie[2] || ''); if (!it.alt.includes(all)) it.alt.push(all); });
      return;
    } else if (!saysMen(rest) && (own.some(k => /^past\.[12]pl\.v$/.test(k)) || (own.includes('past.3pl.v') && /\bthey\b/i.test(it.tr)))) {
      from = /^past\.[123]pl\.v$/; to = k => k.replace(/v$/, 'p');
      spelt = w => (/li(śmy|ście)?$/.test(w) ? w.replace(/li(śmy|ście)?$/, 'ły$1').replace(/eły(śmy|ście)?$/, 'ały$1') : null);
    } else return;
    const twin = all => {
      const [, before = '', w, after = ''] = /^((?:się|sobie) )?(.+?)( (?:się|sobie))?$/.exec(all);
      const hits = FORM_INDEX[PL.norm(w)] || [], hit = hits.find(x => from.test(x.key));
      const form = hit ? ((PL.LEX[hit.lemma].forms[to(hit.key)] || [])[0] || '').replace(/ się$/, '') : hits.length ? null : spelt(w);
      return form && before + (/^\p{Lu}/u.test(w) ? form[0].toUpperCase() + form.slice(1) : form) + after;
    };
    const add = (list, words) => words.map(twin).forEach(w => { if (w && w !== it.a && !it.alt.includes(w) && !list.includes(w)) list.push(w); });
    add(it.alt, [it.a].concat(it.alt));
    if (it.also) add(it.also, it.also);
  }

  // The answer must be a real form of the cue word (or of a prefixed verb built on it).
  function validateCloze(it, d) {
    if (d.free) return;
    // Only the main answer: another that is accepted may come from any word (Włóż / Załóż kurtkę). tools/check-content.js looks those up.
    const cueL = PL.LEX[it.cue];
    let owners = lemmasOf(it.a);
    // zaproszeni, do zrobienia: declined participles and verbal nouns are looked up as they are needed
    if (cueL && !owners.includes(cueL.lemma)) { PL.meet(verbIn(it.a)); owners = lemmasOf(it.a); }
    if (!owners.length) {
      if (cueL || PL.LEX[it.lemma]) PL.warn(`${it.rule}: "${it.a}" is not a known form (cue "${it.cue}") in "${it.pre}{…}${it.post}"`);
    } else if (cueL) {
      const lem = (it.lemma || '').replace(/ się$/, '');
      const related = o => {
        const L = PL.LEX[o] || {};
        return o === it.cue || derivesFrom(o, it.cue) || PL.norm(o) === PL.norm(lem) || L.compOf === it.cue || (!!lem && bare(L.ipfOf || '') === lem);
      };
      if (!owners.some(related)) PL.warn(`${it.rule}: "${it.a}" is a form of ${owners.join('/')}, not of cue "${it.cue}"`);
    }
    // Remember which lexeme the answer belongs to, for hints and diagnostics.
    if (!PL.LEX[it.lemma] || !keysOf(it.lemma, it.a).length) {
      const owners = lemmasOf(it.a);
      const lem = (it.lemma || '').replace(/ się$/, '');
      const best = owners.find(o => o === lem) || owners.find(o => o === it.cue) || owners.find(o => derivesFrom(o, it.cue)) || owners[0];
      if (best && PL.norm(best) !== PL.norm(lem)) it.lemma = best;      // finka (a knife) is not Finka (a Finn)
    }
  }

  function compileRespond(rule, d) {
    const b = parseBlank(d.s);
    if (!b) { PL.warn(`${rule}: respond item without {blank}: "${d.s}"`); return; }
    const opts = (d.o || []).filter(o => PL.norm(o) !== PL.norm(b.a));
    if (opts.length < 2) PL.warn(`${rule}: respond item needs 2+ distractors: "${d.s}"`);
    addItem({
      type: 'respond', fmt: 'choice', rule,
      pre: b.pre, a: b.a, alt: b.alt, post: b.post, opts,
      tr: d.t || '', note: d.n || '', q: d.q || 'Choose the best reply', hand: true,
      showTr: !!d.showTr,       // dialogues hide the translation (it would give the reply away)
    });
  }

  // Free multiple-choice item: { type:'choice', q, s (optional sentence with {blank}), a, o: [distractors], t, n }
  // A distractor may bring its own comment: ['dwa ptaki', 'Then it would be *siedzą*.']
  function compileChoice(rule, d) {
    const b = d.s ? parseBlank(d.s) : null, o = (d.o || []).map(x => [].concat(x));
    addItem({
      type: 'respond', fmt: 'choice', rule,
      pre: b ? b.pre : '', a: b ? b.a : d.a, alt: [], post: b ? b.post : '',
      opts: o.map(x => x[0]), whyNot: Object.fromEntries(o.filter(x => x[1])), tr: d.t || '', note: d.n || '', q: d.q || 'Choose the word that fits', hand: true,
      showTr: d.showTr !== false,   // fill-the-gap choices need the translation to be unambiguous
    });
  }

  // What does it say?  { type:'read', q: 'What time is it?', s: 'Wpół do ósmej.', a: '7:30', o: [['8:30', 'wpół do dziewiątej'], …], t, n }
  // Each wrong answer brings the Polish for it, which is what the learner gets to see on picking it.
  function compileRead(rule, d) {
    addItem({
      type: 'read', fmt: 'choice', rule, word: d.s, a: d.a, alt: [], opts: d.o.map(x => x[0]),
      whyNot: Object.fromEntries(d.o.map(([en, pl]) => [en, `That is *${pl.replace(/\.$/, '')}*${/[?!]$/.test(pl) ? '' : '.'}`])),
      tr: d.t || '', note: d.n || '', q: d.q || 'What does it say?', hand: true,
    });
  }

  // Situation → type the phrase.  { type:'say', q: 'Someone sneezes. You say:', a: 'Na zdrowie', alt, o, t, n }
  function compileSay(rule, d) {
    addItem({
      type: 'say', fmt: 'type', rule,
      q: d.q, a: d.a, alt: d.alt || [], opts: d.o || null,
      tr: d.t || '', note: d.n || '', hand: true,
    });
  }

  /* ── The word a card is about ── */

  const bare = w => (w || '').replace(/ się$/, '');

  function caseOf(it) {
    if (it.c) return it.c;
    const r = PL.RULES[it.rule];
    if (r.kind && PL.CASES.includes(r.kind)) return r.kind;
    const L = PL.lexOf(it.lemma);
    if (!L || (L.pos !== 'noun' && L.pos !== 'pron' && L.pos !== 'adj')) return null;
    const cs = [...new Set(keysOf(L.lemma, wordOf(it)).map(k => k.split('.').pop()))];
    return cs.length === 1 ? cs[0] : null;
  }

  // The form in question: what the learner produces, or what the card asks about.
  // Would this text give the card away? It does if an answer stands in it, or the word the card asks about.
  // Not if it names another of the choices too: "*i* adds, *a* sets apart" helps, and leaves the choosing to the learner.
  function tells(text, it) {
    const said = ` ${PL.norm(text.replace(/[*_→]/g, ' '))} `, has = w => !!w && said.includes(` ${PL.norm(w)} `);
    const mine = [it.a, ...(it.alt || []), it.word, wordOf(it)];
    // The clue is jeść and the gap wants a form of najeść: then najeść is the answer, whatever its ending.
    if (it.type === 'cloze' && it.lemma && !(it.cue || '').split(' / ').includes(it.lemma)) mine.push(PL.unnumbered(it.lemma).replace(/ się$/, ''));
    if (!mine.some(has)) return false;
    const L = PL.LEX[it.lemma], others = (it.opts || []).concat(it.type === 'cloze' && L && /^(adj|pron)$/.test(L.pos) ? Object.values(L.forms).flat() : []);
    return !others.some(w => has(w) && !mine.some(m => m && PL.norm(m) === PL.norm(w)));
  }

  function wordOf(it) {
    if (it.type === 'stamp') return PL.NEST[it.nest].members[it.member].w;
    return it.type === 'cloze' || it.type === 'build' || it.type === 'say' ? it.a : it.word;
  }

  // The dictionary form of the word a card is about.
  const memberOf = it => (it.nest != null && !it.ipf ? NEST[it.nest].members[it.member] : null);
  const lemmaOf = it => {
    const mem = memberOf(it), w = mem ? partnerIn(it) || mem.w : it.ipf ? it.a : it.lemma || '';
    return PL.LEX[w] ? w : bare(w);      // bać się has no table without it
  };

  // Its imperfective partner, if the sentence has that one: zapiera dech, on the card of zaprzeć. Otherwise null.
  function partnerIn(it) {
    const mem = memberOf(it), w = mem && mem.ipf ? wordOf(it) : null;
    return w && !keysOf(bare(mem.w), w).length && keysOf(bare(mem.ipf), w).length ? mem.ipf : null;
  }

  // Which cell of its table the word sits in. One form often fills several (kawy: of coffee, or
  // coffees); the case the card is about decides, and `num` in the data where that is not enough.
  // A card that is not about a case has its sentence read (or `cell` in the data says it).
  function cellOf(it) {
    const L = PL.LEX[lemmaOf(it)];
    if (!L || !L.forms) return null;
    const keys = keysOf(L.lemma, wordOf(it)), cs = memberOf(it) ? null : caseOf(it);
    if (it.cell) return it.cell;
    if (!cs && (L.pos !== 'verb' || /^(p[pa]|vn)\./.test(keys[0])) && keys.length > 1 && (it.pre || it.post)) return cellInSentence(it, L.lemma) || keys[0];
    const num = it.num || PL.RULES[it.rule].num;
    const fits = keys.filter(k => (!cs || k.split('.').pop() === cs) && (!num || k.startsWith(`${num}.`)));
    if (fits.length > 1 && L.pos === 'adj' && (it.pre || it.post)) {      // dzięki temu, że: masculine or neuter?
      const here = cellInSentence(it, L.lemma);
      if (fits.includes(here)) return here;
    }
    return fits[0] || keys[0] || null;
  }

  function cellInSentence(it, lemma) {
    const here = tokenOf(it), r = here && here.readings.find(y => y.word === lemma);
    return r ? r.key : null;
  }

  // The card's word as the reader sees it among its neighbours.
  function tokenOf(it) {
    let at = 0;
    return PL.analyze(`${it.pre}${wordOf(it)}${it.post}`).tokens.find((t, i) => { const hit = at >= it.pre.length; at += t.t.length + (t.dot || '').length; if (hit && t.readings) t.at = i; return hit && t.readings; });
  }

  // żebyś przyszedł, będzie grał: the word before the -ł form says who and when.
  const SAYS_WHEN = /(^|[ „])(ż?eby|aby|gdyby|jakby|oby|by|będ)\p{L}*/iu;
  function movedIn(it) {
    if (!SAYS_WHEN.test(it.pre || '') || !/^past\./.test(cellOf(it) || '')) return null;
    return (tokenOf(it) || {}).moved || null;
  }

  // What joins this word to another, for a card about that: { rule, why, to, stands } (see joints.js), or null.
  function jointIn(it) {
    const road = /^(ROAD|GOV|PFX):/.test(it.rule);      // odszedł od okna
    if (it.type !== 'cloze' || !(road || /^SEN:/.test(it.rule))) return null;
    const x = tokenOf(it);
    if (!x) return null;
    const here = z => z.joint && (road ? /^ROAD:/.test(z.joint.rule) : z.joint.rule === it.rule || z.joint.also === it.rule);
    if (here(x)) return { ...x.joint, stands: x.stands };
    const all = PL.analyze(`${it.pre}${wordOf(it)}${it.post}`).tokens, y = all.find(z => here(z) && z.joint.to.some(w => all.indexOf(w) === x.at));
    if (y) return { ...y.joint };
    // Rzuciłam palenie: nothing asks for it, it is simply there as a noun
    return it.rule === 'SEN:vn' && /^vn/.test(x.readings[0].key || '') ? { rule: it.rule, why: `*${x.readings[0].word}* made into a noun: “…ing”. It stands wherever a noun can, in any case`, to: [] } : null;
  }

  // What the case ending stands for in this sentence: "after do", or the rule's own gloss.
  function endingSense(it) {
    const eg = PL.RULES[it.rule].eg;
    if (!eg && it.type === 'cloze') { const x = tokenOf(it); return x && x.asked === 'prep' ? x.eg : ''; }      // dla czterech osób
    if (!Array.isArray(eg)) return eg || '';
    const before = PL.norm(it.pre || '').split(' ').reverse();
    const hit = before.find(w => eg.includes(w));
    return hit ? `after ${hit}` : '';
  }

  // Which of its meanings the word of a card has in its sentence: by the translation or, where that puts it in words of
  // its own (Zeszli się, they got back together), as the reader takes it. '' where nothing tells.
  function meantBy(it) {
    if (!(it.type === 'cloze' || it.ctx)) return '';
    const mem = memberOf(it), L = mem ? null : PL.lexOf(lemmaOf(it));
    const said = PL.meantIn(mem ? mem.m : (L || {}).m, it.tr);
    if (said || !(mem || PL.memberOf(lemmaOf(it)) || {}).other) return said;
    const x = tokenOf(it), r = x && x.readings.find(y => y.word === lemmaOf(it).replace(/ się$/, ''));
    return (r && r.m) || '';
  }

  // The family word of a card, with what its prefix says in this sentence.
  const memberIn = it => (it.nest != null ? PL.inSense(NEST[it.nest].members[it.member], meantBy(it)) : null);

  // The word taken apart, every part with its meaning in this sentence.
  function cardParts(it) {
    const form = wordOf(it);
    if (!form || /^(say|meaning|respond|read)$/.test(it.type)) return null;
    const own = memberOf(it) && { nest: it.nest, member: it.member, lemma: lemmaOf(it), key: cellOf(it), said: meantBy(it) };
    if (own && it.type !== 'cloze') return PL.parts(form, own);
    const [, before = '', w, after = ''] = /^((?:się|sobie) (?:nie )?|byle )?(.+?)( (?:się|sobie))?$/.exec(form);
    const rule = PL.RULES[it.rule];
    const aside = t => (t ? [{ t, r: 'aside', g: t === 'byle ' ? PL.AFFIX.byle : rule.about && /się/.test(t) ? it.sie || rule.eg : '' }] : []);
    if (own) return aside(before).concat(PL.parts(w, own), aside(after));
    const here = /^SEN:(ktory|swoj|to-ze)$/.test(it.rule) && tokenOf(it), root = here && here.root;      // whose, his own, that
    const parts = PL.parts(w, { lemma: lemmaOf(it), key: it.ipf ? null : cellOf(it), said: meantBy(it), eg: rule.about ? '' : endingSense(it), moved: movedIn(it) });
    return aside(before).concat(root ? parts.map(p => (p.r === 'root' ? { ...p, g: root } : p)) : parts, aside(after));
  }

  // A meaning short enough to stand under a word: 'to go (on foot), walk — now' → 'to go (on foot)'.
  function brief(m) {
    if (!m) return '';
    let depth = 0, cut = m.length;
    for (let i = 0; i < m.length && cut === m.length; i++) {
      if (m[i] === '(') depth++;
      else if (m[i] === ')') depth--;
      else if (!depth && (/[,;]/.test(m[i]) || /^\s[—–]\s/.test(m.slice(i, i + 3)))) cut = i;
    }
    return m.slice(0, cut).trim();
  }

  /* ── Generated: what is this form doing here? ── */

  // "Why gazetę?" for nouns, "what does czytałam tell you?" for verbs. The answers say what the
  // ending does, not what it is called: knowing that -ę means "something is done to it" is
  // reading Polish, knowing the word "accusative" is not.
  const nominal = L => L.pos === 'noun' || L.pos === 'pron' || L.pos === 'adj';

  // Of an answer in several words the one with forms; the rest goes back into the sentence: Dawno się nie |widzieliśmy|!
  function formOnly(src, L) {
    const words = src.a.split(' '), i = words.length > 1 ? words.findIndex(w => keysOf(L.lemma, w).length) : -1;
    if (i < 0) return { pre: src.pre, word: src.a, post: src.post };
    return { pre: src.pre + words.slice(0, i).map(w => `${w} `).join(''), word: words[i], post: words.slice(i + 1).map(w => ` ${w}`).join('') + src.post };
  }

  function genReading() {
    ITEMS.filter(it => it.type === 'cloze' && it.hand).forEach(src => {
      const L = PL.LEX[src.lemma], rule = PL.RULES[src.rule];
      if (!L) return;
      const shared = {
        fmt: 'choice', rule: src.rule, src: src.id, pre: src.pre, word: src.a, post: src.post,
        tr: src.tr, lemma: src.lemma, note: src.note, c: src.c, num: src.num,
      };
      if (src.why === false) return;
      if (rule.why && (nominal(L) || rule.about)) {
        const wrong = rule.not.filter(id => !(src.arguable || []).includes(id)).map(id => PL.RULES[id] && PL.RULES[id].why).filter(Boolean);
        if (wrong.length < 3) PL.warn(`${rule.id}: needs 3+ rules with reasons in "not"`);
        addItem({ type: 'why', ...shared, a: rule.why, opts: wrong, idCase: caseOf(src), q: `What is *${rule.about || src.a}* doing here?` });
      } else if (src.module === 'verbs' && L.pos === 'verb') {
        const keys = keysOf(L.lemma, src.a);
        const senses = [...new Set(keys.map(k => PL.formSense(L, k)))];
        if (senses.length !== 1 || keys[0] === 'inf') return;
        const only = formOnly(src, L);
        addItem({ type: 'sense', ...shared, ...only, a: senses[0], idKey: keys[0], q: `What does the form *${only.word}* tell you?` });
      }
    });
  }

  /* ── Generated: find the dictionary form ── */

  function stemOf(lemma) {
    return PL.norm(lemma)
      .replace(/ się$/, '')
      .replace(/(ować|ywać|iwać|awać|nąć|ąć|ać|eć|ić|yć|uć|ść|źć|c|ć)$/, '')
      .replace(/[aeiouyąęó]+$/, '');
  }

  function nontrivial(form, lemma) {
    const f = PL.norm(form), l = PL.norm(lemma).replace(/ się$/, '');
    if (f === l) return false;
    const st = stemOf(lemma);
    return st.length < 2 || !f.startsWith(st);
  }

  function genLemma() {
    const nounRule = PL.RULES['LEM:noun'], verbRule = PL.RULES['LEM:verb'], pverbRule = PL.RULES['LEM:pverb'];
    const seen = new Set();
    ITEMS.filter(it => it.type === 'cloze' && (it.hand || it.nest != null)).forEach(src => {
      const L = PL.LEX[src.lemma] || (/ /.test(src.lemma) ? null : PL.openWord(src.lemma));
      if (!L || L.hidden) return;
      let rule = null;
      if (L.pos === 'noun' && nounRule) rule = nounRule.id;
      if (L.pos === 'verb') rule = (L.base && pverbRule) ? pverbRule.id : (verbRule ? verbRule.id : null);
      const { pre, word, post } = formOnly(src, L);
      if (!rule || !nontrivial(word, L.lemma)) return;
      const key = `${PL.norm(word)}>${L.lemma}`;
      if (seen.has(key)) return;   // one item per form is plenty
      seen.add(key);
      // Reflexive verbs: accept the dictionary entry with or without "się".
      const alt = [];
      if (/ się$/.test(L.lemma)) alt.push(L.lemma.replace(/ się$/, ''));
      else if (L.pos === 'verb' && ` ${PL.norm(pre + post)} `.includes(' się ')) alt.push(L.lemma + ' się');
      addItem({
        type: 'lemma', fmt: 'type', rule, src: src.id,
        pre, word, post, tr: src.tr, c: caseOf(src), num: src.num,
        a: PL.unnumbered(L.lemma), alt, lemma: L.lemma,
        q: `Which dictionary word is *${word}* a form of?`,
        note: L.note || '',
      });
    });
  }

  /* ── Nests: build + decode ── */

  function memberPos(m) {
    if (m.pos) return m.pos;
    const r = m.rules[0] || '';
    if (/^(ADJ|PART):/.test(r)) return 'adj';
    if (/^ADV:/.test(r)) return 'adv';
    return /^to /.test(m.m) ? 'v' : 'n';
  }

  // A nest that only says how Finnish has the words: fi: [['Over and under', { nadmiar: 'yli|määrä', … }], …], and after
  // a < what the Finnish word is made from: przystanek: 'pysäkki < pysähtyä'. The words themselves stand in their families
  // or in the dictionary. That is where they are cut and explained (`home`).
  function finnishRows(nest) {
    return nest.fi.flatMap(([title, words]) => Object.entries(words).map(([w, d]) => {
      const { fi, ...more } = typeof d === 'string' ? { fi: d } : d, [said, made] = fi.split(' < '), sie = / się$/.test(w);
      const own = (MEMBER[w] || [])[0], L = PL.openWord(w);
      const home = own || (MEMBER[sie ? bare(w) : `${w} się`] || [])[0] || PL.wordRow(w);
      if (!L && !home && !PL.LITTLE[w]) { PL.warn(`nest ${nest.id}: "${w}" is not a word of the site`); return null; }
      const { seg, from, fm, pos } = home || { seg: w, pos: { noun: 'n', verb: 'v', adj: 'adj' }[L && L.pos] || 'adv' };
      const halves = PL.bySie(L ? L.m : home ? home.m : PL.LITTLE[w]);      // zatrzymać and zatrzymać się mean two things
      const m = own ? own.m : sie ? halves.sie : halves.own;
      return [w, seg, m, nest.rule, from, { home, fm, pos, ...(own ? { lit: own.lit, via: own.via } : {}),
        title, fi: said.replace(/\|/g, ''), bits: said.split('|'), pieces: said.replace(/\|/g, '·').replace('-·', '-'), made, ...more }];
    })).filter(Boolean);
  }

  function compileNests() {
    const every = PL.NESTS.concat(PL.SIDE_NESTS);
    every.forEach(nest => {
      NEST[nest.id] = nest;
      nest.members = (nest.m || finnishRows(nest)).map((row, i) => {
        const [w, seg, m, rule, from, extra] = row;
        const mem = Object.assign({ w, seg, m, from: from || null, i }, nest.pos ? { pos: nest.pos } : {}, extra || {});
        if (mem.fi && !mem.like) mem.like = `Finnish _${mem.fi}_`;
        mem.rules = !rule ? [] : Array.isArray(rule) ? rule : [rule];
        mem.pos = memberPos(mem);
        mem.nest = nest.id;
        mem.way = [mem.lit].concat(mem.via || []).filter(Boolean);   // from the sum of the parts to today’s meaning
        if (!nest.only) (MEMBER[w] = MEMBER[w] || []).push(mem);
        else if (mem.fi) (KIN[bare(w)] = KIN[bare(w)] || []).push(mem);
        mem.rules.forEach(r => { if (!PL.RULES[r]) PL.warn(`nest ${nest.id}: unknown rule "${r}" for ${w}`); });
        return mem;
      });
    });
    prefixSenses();
    every.forEach(nest => {
      nest.members.forEach(mem => {
        if (mem.from && !mem.fm && !mem.fi && !meaningOf(mem.from, nest)) PL.warn(`nest ${nest.id}: base "${mem.from}" of ${mem.w} has no meaning (add fm, or add it to the nest or the lexicon)`);
        const rule = mem.rules[0], word = PL.unnumbered(mem.w);
        if (!rule || !PL.RULES[rule]) return;
        if (mem.from && !mem.nobuild && !mem.fi) {
          const made = {
            fmt: 'type', rule, nest: nest.id, member: mem.i, cue: mem.from, cueM: mem.fm || meaningOf(mem.from, nest) || '',
            tr: mem.m, lit: mem.lit || '', note: mem.n || '', seg: mem.seg,
          };
          const slot = prefixSlot(mem, rule);
          addItem(slot ? { type: 'stamp', ...made, ...slot, q: 'Which prefix?' }
            : { type: 'build', ...made, a: word, alt: withoutSie(mem.w).concat(mem.alt || []), q: 'Build the word' });
        }
        // Perfective member with an imperfective partner: "make it imperfective".
        if (mem.ipf && PL.RULES['ASP:ipf'] && !(BY_RULE['ASP:ipf'] || []).some(x => x.ipf && x.a === mem.ipf)) {      // najeść się stands in two families
          // zdać to pass, zdawać to take an exam: it may have a meaning of its own
          const own = / się$/.test(mem.ipf) ? '' : ((PL.LEX[mem.ipf] || {}).m || '').replace(/;? ?\(się\).*$/, '').replace(/ \(impf\.\)/, '');
          addItem({
            type: 'build', fmt: 'type', rule: 'ASP:ipf', nest: nest.id, member: mem.i, ipf: true,
            cue: mem.w, cueM: mem.m,
            a: mem.ipf, alt: withoutSie(mem.ipf), tr: own || mem.m,
            q: `Make *${mem.w}* imperfective: ongoing, or again and again`, note: mem.n || '', seg: mem.seg,
          });
        }
        if (mem.fi) {
          addItem({
            type: 'decode', fmt: 'choice', rule, nest: nest.id, member: mem.i, kin: true,
            word, seg: mem.seg, a: `_${mem.fi}_`, tr: mem.m, q: nest.ask || 'Which Finnish word is its relative?', note: mem.n || '',
          });
          // tasa·paino: and the Polish word from the same parts
          if (nest.build) {
            addItem({
              type: 'build', fmt: 'type', rule, nest: nest.id, member: mem.i, cue: '', like: `_${mem.pieces}_`,
              tr: mem.m, a: word, alt: mem.alt || [], also: mem.also || [], q: nest.build, note: mem.n || '', seg: mem.seg,
            });
          }
        } else if (!mem.nodecode) {
          addItem({
            type: 'decode', fmt: 'choice', rule, nest: nest.id, member: mem.i,
            word, seg: mem.seg, a: mem.m, lit: mem.lit || '', trap: mem.trap || null,
            q: 'What does it mean?', note: mem.n || '',
          });
        }
        const exs = !mem.ex ? [] : Array.isArray(mem.ex[0]) ? mem.ex : [mem.ex];
        exs.forEach(([text, tr, more]) => {
          const { cell, o: opts } = typeof more === 'string' ? { cell: more } : more || {};
          const b = parseBlank(text);
          if (!b) { PL.warn(`nest ${nest.id}: example without {blank}: ${text}`); return; }
          // in context, read it …
          if (!mem.fi) addItem({
            type: 'decode', fmt: 'choice', rule, nest: nest.id, member: mem.i, ctx: true,
            pre: b.pre, word: b.a, post: b.post, tr, cell, seg: mem.seg, a: mem.m, lit: mem.lit || '', trap: mem.trap || null,
            q: `What does *${b.a}* mean here?`, note: mem.n || '', base: mem.w,
          });
          // … and produce it (unless the hint would be the word itself)
          const cue = rootCue(mem, nest);
          if (!mem.nobuild && bare(cue) !== bare(mem.w)) {
            const it = {
              type: 'cloze', fmt: 'type', rule, nest: nest.id, member: mem.i,
              cue: mem.like || nest.like ? '' : cue, like: mem.like || nest.like || '', lemma: mem.w,
              pre: b.pre, a: b.a, alt: b.alt, post: b.post, tr, cell, note: mem.n || '', seg: mem.seg, q: nest.q || '', ...(opts ? { opts } : {}),
            };
            if (lemmasOf(b.a).length) validateCloze(it, {});
            otherReadings(it);
            bothOrders(it);
            if (nest.only) kinOnly(it);
            addItem(it);
          }
        });
      });
    });
  }

  // The card is after the relative of a Finnish word. Another word that fits the sentence is right too, but not that.
  function kinOnly(it) {
    const own = a => { PL.meet(a); return lemmasOf(a).some(l => bare(l) === bare(it.lemma)); };
    it.also = it.alt.filter(a => !own(a));
    it.alt = it.alt.filter(own);
  }

  // What each prefix of a family word says, by piece: mem.ps = { 0: 'back', 1: 'done' }. The word's
  // own label (`p`, or `gl`) comes first; otherwise the prefix says what it says in the word this
  // one is built on. The prze- of przepis is that of przepisać, the po- of odpowiedzieć that of powiedzieć.
  function prefixSenses() {
    const all = [].concat(...PL.NESTS.map(n => n.members)), made = {};
    all.forEach(m => [m.w, m.ipf, m.pf].filter(Boolean).forEach(w => { made[bare(w)] = made[bare(w)] || m; }));
    const pieces = m => m.seg.split('|').map((t, i) => ({ i, id: PL.stampOf(t) || t })).filter(p => /^[^-].*-$/.test(m.seg.split('|')[p.i]));
    const sense = m => {
      if (m.ps) return m.ps;
      m.ps = {};
      const src = made[bare(m.from)], mine = pieces(m).reverse();
      if (src && src !== m) {
        const theirs = pieces(src).reverse(), from = sense(src);
        mine.forEach((p, k) => { if (theirs[k] && theirs[k].id === p.id && from[theirs[k].i]) m.ps[p.i] = from[theirs[k].i]; });
      }
      if (m.gl) mine.forEach(p => { m.ps[p.i] = m.gl[p.i] || ''; });
      const own = PL.prefixAt(m);
      if (m.p) m.ps[own] = m.p; else m.p = m.ps[own] || '';
      return m.ps;
    };
    all.forEach(sense);
    // In another meaning it may say something else (data/families-labels.js); PL.inSense() asks for it.
    Object.entries(PL.LABELS).forEach(([w, means]) => [w, `${w} się`].flatMap(x => MEMBER[x] || []).forEach(m => {
      m.other = Object.entries(means).map(([sense, p]) => ({ sense, p, ps: { ...m.ps, [PL.prefixAt(m)]: p }, way: [] }));
    }));
  }

  // Prefix rules ask for the prefix alone: __pisać 'to sign'. Not when the rule is about an
  // inner prefix (s-prze-dać): there is no slot at the front to fill.
  function prefixSlot(mem, rule) {
    const m = /^PFX:(\w+)$/.exec(rule);
    const first = mem.seg.split('|')[0];
    if (!m || PL.stampOf(first, rule) !== m[1]) return null;
    const a = first.slice(0, -1);
    return { a, alt: [], word: mem.w.slice(a.length), stamp: m[1] };
  }

  function withoutSie(w) {
    return / się$/.test(w) ? [w.replace(/ się$/, '')] : [];
  }

  // The hint word for a family sentence: the family's main word (nest.cue) if the member is built
  // on it, otherwise the plainest real word the member is built on (popatrzeć → patrzeć, not oglądać).
  // The way back ends at a word nobody could build: krajowy comes from kraj, whatever kraj comes from.
  function rootCue(mem, nest) {
    if (!nest.cue) return mem.from || nest.base || nest.root;
    const bare = w => w.replace(/ się$/, '');
    const onCue = w => bare(w) === nest.cue || derivesFrom(bare(w), nest.cue);
    if (onCue(mem.w)) return nest.cue;
    let plainest = mem.from;
    let w = mem.from;
    for (let i = 0; w && i < 8; i++) {
      if (onCue(w)) return nest.cue;
      const L = PL.lexOf(w);
      if (!(L && L.hidden)) plainest = w;
      const m = nest.members.find(x => x.w === w);
      if (m && m.nobuild) break;
      w = m && m.from ? m.from : (L && L.base) || null;
    }
    return plainest || nest.cue;
  }

  function meaningOf(word, nest) {
    const inNest = nest && nest.members && nest.members.find(x => x.w === word);
    if (inNest) return inNest.m;
    const other = MEMBER[word] && MEMBER[word][0];
    if (other) return other.m;
    const L = PL.LEX[word];
    return (L && L.m) || PL.LITTLE[word] || '';
  }

  /* ── Generated: find the base word (rączka → ręka) ── */

  // Is the base hidden by a sound change? A prefix the base lacks doesn't count:
  // przedszkole ← szkoła (ł → l) is, współpraca ← praca and bezdomny ← dom are not.
  function disguised(mem) {
    let pre = '';
    for (const p of mem.seg.split('|')) {
      if (p.endsWith('-') && !p.startsWith('-')) pre += p.slice(0, -1).toLowerCase(); else break;
    }
    const w = mem.w.replace(/ się$/, '');
    if (pre && w.toLowerCase().startsWith(pre) && !nontrivial(w.slice(pre.length), mem.from)) return false;
    return nontrivial(w, mem.from);
  }

  // Where a word comes from in the end: liczebnik ← liczba, and that ← liczyć.
  function furtherBack(w, seen = []) {
    const up = (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || []).map(m => m.from).find(f => f && f !== w && !seen.includes(f));
    return up ? furtherBack(up, [...seen, up]) : seen;
  }

  function genRoots() {
    const rule = PL.RULES['ROOT:base'];
    if (!rule) return;
    PL.NESTS.forEach(nest => nest.members.forEach(mem => {
      if (!mem.from || mem.noroot || !mem.rules.length) return;
      const r = PL.RULES[mem.rules[0]];
      if (!r || r.module !== rule.module) return;
      if (/ /.test(mem.from) || !disguised(mem)) return;
      addItem({
        type: 'lemma', fmt: 'type', rule: rule.id, nest: nest.id, member: mem.i, root: true,
        pre: '', word: mem.w, post: '', tr: mem.m,
        a: mem.from, alt: mem.rootAlt || [], lemma: mem.from,
        also: furtherBack(mem.from).filter(w => !(mem.rootAlt || []).includes(w)), wants: 'the word it is made from directly',
        q: `Which word is *${mem.w}* built from?`,
        note: mem.n || '', seg: mem.seg,
      });
    }));
  }

  /* ── Phrases: meaning + say ── */

  function compilePhrases() {
    PL.PHRASES.forEach(p => {
      if (!PL.RULES[p.rule]) { PL.warn(`phrase for unknown rule ${p.rule}: ${p.pl}`); return; }
      if (!p.nomeaning) {
        addItem({
          type: 'meaning', fmt: 'choice', rule: p.rule, word: p.pl, a: p.en,
          lit: p.lit || '', q: 'What does it mean?', note: p.use || '', phrase: p,
        });
      }
      if (p.say) {
        addItem({
          type: 'say', fmt: 'type', rule: p.rule, q: p.say,
          a: p.pl, alt: p.alt || [], tr: p.en, lit: p.lit || '', note: p.use || '', phrase: p,
        });
      }
    });
  }

  /* ── Hint data ── */

  // The declension / conjugation pattern table for an item's word, if any.
  // The present-tense class of a verb. One written by hand names it; of the others “I” and “you” tell.
  function classOf(L) {
    if (L.cls || L.pos !== 'verb') return L.cls;
    const [me, you] = ['pres.1sg', 'pres.2sg'].map(k => (L.forms[k] || [])[0] || ''), inf = bare(L.lemma);
    const hit = [['v-am', /am$/, me], ['v-em', /em$/, me], ['v-uje', /[oiy]wać .*uję$/, `${inf} ${me}`], ['v-aje', /awać .*aję$/, `${inf} ${me}`], ['v-isz', /isz$/, you], ['v-ysz', /ysz$/, you], ['v-esz', /esz$/, you]].find(([, end, w]) => end.test(w));
    return hit ? hit[0] : null;
  }

  function patternFor(it) {
    const L = PL.LEX[it.lemma];
    const r = PL.RULES[it.rule];
    const g = r && PL.GROUP[r.group];
    // The table of być is no help where być is asked for, it is the answer. `instead` names one that is, and where all
    // its models are the word itself there is none.
    const table = id => {
      const p = id && PL.PATTERNS[id], other = p && p.instead && p.instead[it.lemma];
      return other ? table(other) : p && (!p.models || p.models.some(m => m !== it.lemma && PL.LEX[m])) ? p : null;
    };
    // Past, future, imperative, conditional: the tense's table, not the verb's present-tense class.
    const tense = r && /^(past|fut|imp|cond)$/.test(r.kind || '');
    return table(r && r.pattern) || (tense && table(g && g.pattern)) || table(L && classOf(L)) || table(g && g.pattern);
  }

  /* ── Compile ── */

  function compile() {
    PL.familyVerbs();
    finishLexicon();
    compileRaw();
    compileNests();
    compilePhrases();
    genReading();
    genLemma();
    genRoots();
    PL.RULE_LIST.forEach(r => {
      count(r);
      if (!r.count) PL.warn(`rule "${r.id}" has no items`);
    });
    return { items: ITEMS.length, warnings: PL.WARNINGS.length };
  }

  Object.assign(PL, {
    compile, ITEMS, ITEM, BY_RULE, FORM_INDEX, NEST, MEMBER, KIN, indexForms,
    patternFor, formsOf, keysOf, lemmasOf, ownerOf, verbIn, derivesFrom, parseBlank, nontrivial, meaningOf,
    caseOf, cellOf, wordOf, partnerIn, tells, memberIn, meantBy, cardParts, movedIn, jointIn, tokenOf, brief, addOwn, dropOwn, clearOwn,
  });
})();
