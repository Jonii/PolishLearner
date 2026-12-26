/* ═══════════════════════════════════════════════════════════════
   dictionary.js — Tables for thousands of words, opened when met

   data/dictionary.js has one short line per word and a list of the
   patterns they share. Two uses:

   1. What the site's own words lacked: full tables for the family words
      and participles for the verbs. These join PL.LEX at the start.
   2. Some five thousand more common words, for reading. Written out,
      they would be a quarter of a million forms, so a word joins PL.LEX
      only when it is needed, marked `extra`: the exercises leave it alone.

     PL.meet('kanapkach')     a form in a text: opens kanapka
     PL.openWord('kanapka')   the same, by its dictionary form

   meet() also teaches FORM_INDEX the forms no table lists: zrobionego
   (← zrobiony), czytaniem (← czytanie), zrobiono, najlepszych.

     PL.find('borrow')        looks a word up: English, or any Polish form

   Depends on: PL (core.js, morph.js, compile.js)
   Adds to PL: dictionary(), siteTables(), meet(), openWord(), wordRow(), builtFrom(), find(), wordCount()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  let data = null;           // the file as it came
  let unread = false;        // its word list has not been split yet
  const PATTERNS = [];
  const WORDS = [];          // { w, p, m, from, pair, seg, rank }, the commonest first
  const ROW = {};            // word → row
  const STEMS = {};          // beginning of the word (lower case) → rows
  const MADE = {};           // word → words built from it

  const bare = w => w.replace(/ się$/, '');
  const lines = s => s.trim().split('\n').filter(Boolean);
  const lower = s => s.toLocaleLowerCase('pl');

  function dictionary(d) {
    data = d;
    unread = true;
    PATTERNS.push(...lines(d.patterns).map(text => {
      const [head, ...cells] = text.split('|');
      const end = (head === 'a' ? cells[0].split(' ')[0] : cells[0]).replace(/^0$/, '');
      return { kind: head[0], sort: head.slice(1), cells, end };
    }));
  }

  /* ── From pattern to table ── */

  const stemOf = r => r.w.slice(0, r.w.length - r.p.end.length);

  // 'u/a' on kot → 'kotu/kota'; 0 adds nothing; - is a missing form
  const put = (stem, cell) => (cell === '-' ? '-' : cell.split('/').map(e => stem + (e === '0' ? '' : e)).join('/'));
  const all = (stem, cells) => (cells ? cells.split(' ').map(c => put(stem, c)).join(' ') : null);

  // What PL.noun, PL.verb, PL.adj and PL.pronoun want to be told.
  function definition(p, stem) {
    if (p.kind === 'n') return { g: p.sort, sg: all(stem, p.cells[1]), pl: all(stem, p.cells[2]) };
    if (p.kind === 'q') return { forms: all(stem, p.cells[1]) };
    if (p.kind === 'v') {
      const [, pres, imp, past, ...rest] = p.cells;
      const [vn, pp, pa, ap, past1] = rest.map(c => (c && c !== '-' ? put(stem, c) : null));
      return { asp: p.sort === 'pf' ? 'pf' : 'impf', pres: all(stem, pres), imp: all(stem, imp), past: all(stem, past), vn, pp, pa, ap, past1 };
    }
    const [, vir, comp] = p.cells[0].split(' ');
    return { vir: put(stem, vir), comp: comp ? (comp[0] === '=' ? comp.slice(1) : put(stem, comp)) : null };
  }

  function enter(row, more) {
    if (PL.LEX[row.w]) return PL.LEX[row.w];
    const d = Object.assign(definition(row.p, stemOf(row)), { m: row.m }, more);
    ({ n: PL.noun, v: PL.verb, a: PL.adj, q: PL.pronoun })[row.p.kind](row.w, d);
    const L = PL.LEX[row.w], comp = d.comp && PL.LEX[d.comp];
    if (row.p.kind === 'q') L.num = true;
    if (comp && comp.compOf === row.w) { comp.m = `more ${PL.gloss1(row.m)}`; comp.extra = L.extra; }
    return L;
  }

  /* ── 1. What the site's own words lacked ── */

  // Called by PL.compile(), before the forms are indexed.
  function siteTables() {
    if (!data) return;
    const meaning = {};
    PL.NESTS.forEach(n => n.m.forEach(([w, , m]) => { meaning[bare(w)] = meaning[bare(w)] || m; }));
    lines(data.families).forEach(line => {
      const [w, n] = line.split(' ');
      if (meaning[w]) enter({ w, p: PATTERNS[+n], m: meaning[w] });
    });
    lines(data.verbs).forEach(line => {
      const [w, ...cells] = line.split(' ');
      const L = PL.LEX[w.replace('_', ' ')];
      if (L) cells.forEach(c => { const [k, v] = c.split('='); if (!L.forms[k]) L.forms[k] = v.split('/'); });
    });

    const adverbs = {};
    Object.values(PL.LEX).forEach(L => { if (L.adv) adverbs[L.adv] = `${PL.gloss1(L.m)} (how)`; });
    const say = w => PL.gloss1(PL.LITTLE[w] || meaning[w] || '') || adverbs[w] || w;
    const little = {};
    Object.keys(adverbs).forEach(w => { if (!meaning[w]) little[w] = adverbs[w]; });
    lines(data.little).forEach(line => {
      const [, w, m] = /^(\S+) (.*)$/.exec(line);
      const grade = /^=(com|sup) (.*)$/.exec(m);
      little[w] = grade ? `${grade[1] === 'com' ? 'more' : 'most'} ${say(grade[2])}` : m;
    });
    Object.keys(little).forEach(w => { if (!PL.LITTLE[w]) PL.LITTLE[w] = little[w]; });
    Object.entries(data.prepositions).forEach(([w, cases]) => { if (!PL.PREP[w]) PL.prepositions({ [w]: cases }); });
  }

  /* ── 2. The other words, one at a time ── */

  function read() {
    if (!unread) return;
    unread = false;
    lines(data.words).forEach((line, rank) => {
      const [, w, n, m, from, pair, seg] = /^(\S+) (\d+) (.*?)(?: <(\S+))?(?: =(\S+))?(?: #(\S+))?$/.exec(line);
      const row = { w, p: PATTERNS[+n], m, from, pair, seg, rank };
      WORDS.push(row);
      ROW[w] = row;
      const stem = lower(stemOf(row));
      (STEMS[stem] = STEMS[stem] || []).push(row);
      if (from) (MADE[from] = MADE[from] || []).push(w);
    });
    // Comparatives with a stem of their own (=lepszy) cannot be found from the adjective's.
    WORDS.filter(r => r.p.kind === 'a' && / =/.test(r.p.cells[0])).forEach(open);
  }

  // Every ending a pattern can put on a stem, for recognising forms.
  function endings(p) {
    if (p.ends) return p.ends;
    const d = definition(p, '~'), out = new Set();
    const take = forms => Object.values(forms).forEach(vals => vals.forEach(v => v.startsWith('~') && out.add(v.slice(1))));
    if (p.kind === 'v') take(PL.verbForms(`~${p.end}`, d));
    else if (p.kind === 'a') {
      take(PL.adjForms(`~${p.end}`, d.vir));
      if (d.comp) take(PL.adjForms(d.comp, d.comp.replace(/szy$/, 'si')));
    } else [d.sg, d.pl, d.forms].filter(Boolean).forEach(s => s.split(/[ /]/).forEach(v => v !== '-' && out.add(v.slice(1))));
    p.ends = out;
    return out;
  }

  function open(row) {
    if (PL.LEX[row.w]) return PL.LEX[row.w];
    const L = enter(row, { extra: true, pair: row.pair || null });
    L.row = row;
    PL.indexForms(L);
    if (L.comp && PL.LEX[L.comp]) PL.indexForms(PL.LEX[L.comp]);
    return L;
  }

  const met = new Set();

  function meet(form) {
    read();
    const k = PL.norm(form);
    if (met.has(k)) return;
    met.add(k);
    for (let cut = k.length; cut >= 0; cut--) {
      (STEMS[k.slice(0, cut)] || []).forEach(row => { if (endings(row.p).has(k.slice(cut))) open(row); });
    }
    superlative(k);
    declined(k);
  }

  // najlepszych ← lepszy
  function superlative(k) {
    if (!/^naj...../.test(k) || PL.FORM_INDEX[k]) return;
    const rest = k.slice(3);
    meet(rest);
    const L = (PL.FORM_INDEX[rest] || []).map(x => PL.LEX[x.lemma]).find(x => x.compOf);
    if (!L) return;
    const w = `naj${L.lemma}`;
    PL.adj(w, { vir: w.replace(/szy$/, 'si'), m: `the most ${PL.gloss1(PL.LEX[L.compOf].m)}`, hidden: true });
    PL.LEX[w].supOf = L.compOf;
    PL.indexForms(PL.LEX[w]);
  }

  // zrobionego ← zrobiony, czytającej ← czytający, czytaniem ← czytanie, zrobiono ← zrobiony
  const ADJ = Object.entries(PL.adjForms('~y', '~i')).filter(([key]) => key !== 'v.NOM').flatMap(([key, vals]) => vals.map(v => [v.slice(1), key]));
  const VN = Object.entries({ 'sg.GEN': 'a', 'sg.DAT': 'u', 'sg.INS': 'em', 'sg.LOC': 'u', 'pl.NOM': 'a', 'pl.ACC': 'a', 'pl.DAT': 'om', 'pl.INS': 'ami', 'pl.LOC': 'ach' }).map(([key, e]) => [e, key]);
  const MEN = [[/eni$/, 'ony'], [/ni$/, 'ny'], [/ci$/, 'ty'], [/ący$/, 'ący']];

  function declined(k) {
    const from = (base, kinds, key) => {
      if (base === k) return;
      meet(base);
      (PL.FORM_INDEX[base] || []).filter(x => kinds.includes(x.key)).forEach(x => note(k, x.lemma, key === 'imps' ? key : `${x.key}.${key}`));
    };
    ADJ.forEach(([e, key]) => { const s = k.slice(0, k.length - e.length); if (k.endsWith(e) && s.length > 3 && /[ntc]$/.test(s)) from(`${s}y`, ['pp', 'pa'], key); });
    MEN.forEach(([re, y]) => { if (re.test(k)) from(k.replace(re, y), ['pp', 'pa'], 'v.NOM'); });
    VN.forEach(([e, key]) => { const s = k.slice(0, k.length - e.length); if (k.endsWith(e) && /[nc]i$/.test(s)) from(`${s}e`, ['vn'], key); });
    if (/[ńć]$/.test(k)) from(k.replace(/ń$/, 'nie').replace(/ć$/, 'cie'), ['vn'], 'pl.GEN');
    if (/[nt]o$/.test(k)) from(k.replace(/o$/, 'y'), ['pp'], 'imps');
    if (/[sc]ku$/.test(k)) {       // po polsku
      const adj = k.replace(/u$/, 'i');
      meet(adj);
      (PL.FORM_INDEX[adj] || []).filter(x => x.key === 'm.NOM').forEach(x => note(k, x.lemma, 'po'));
    }
  }

  function note(k, lemma, key) {
    const list = PL.FORM_INDEX[k] = PL.FORM_INDEX[k] || [];
    if (!list.some(x => x.lemma === lemma && x.key === key)) list.push({ lemma, key });
  }

  /* ── How a dictionary word is built ── */

  const senseOf = w => PL.gloss1(((PL.LEX[w] || ROW[w] || (PL.MEMBER[w] || [])[0]) || {}).m);
  const baseOf = w => (ROW[w] && ROW[w].from) || ((PL.MEMBER[w] || [])[0] || {}).from || null;

  // The same shape as a word of a family, so that everything drawn from families works here too.
  function wordRow(word) {
    read();
    const row = ROW[bare(word)];
    if (!row || !row.seg) return null;
    if (row.member) return row.member;
    const raw = row.seg.split('|'), isPrefix = p => /^[^-].*-$/.test(p);
    const first = isPrefix(raw[0]) ? raw[0].slice(0, -1) : '';
    // The root says what the word under the prefix says: wyjazd ← wyjechać ← jechać, go.
    let base = row.from;
    while (first && base && base.startsWith(first) && baseOf(base) && baseOf(base) !== base) base = baseOf(base);
    const plain = row.pair === row.from && !raw.slice(1).some(p => p.startsWith('-') && PL.AFFIX[p]);
    const gl = raw.map(p => (isPrefix(p) ? (plain ? 'done' : PL.AFFIX[p] || '') : p.startsWith('-') ? PL.AFFIX[p] || '' : senseOf(base)));
    row.member = {
      w: row.w, seg: row.seg, gl, ps: Object.fromEntries(gl.map((g, i) => [i, g]).filter(([i]) => isPrefix(raw[i]))),
      m: row.m, from: row.from, fm: '', rules: [], way: [], pos: { n: 'n', v: 'v', a: 'adj' }[row.p.kind],
    };
    return row.member;
  }

  /* ── Looking a word up ── */

  // Everything that can be found: { w, m, at (how common, 0 for the site's own), pl, en }
  let entries = null;
  const english = m => lower(m).split(/[,;:]/).map(x => x.replace(/\([^)]*\)/g, ' ').replace(/^\s*(to|a|an|the)\s/, '').trim());
  function everything() {
    if (entries) return entries;
    read();
    const seen = new Set();
    entries = [];
    const add = (w, m, at) => {
      if (!m) return;
      if (seen.has(w)) {       // koło: near, and also a wheel
        const e = entries.find(x => x.w === w);
        if (at >= 1000 && e.at < 1000 && PL.LITTLE[w] !== m) { e.m += `; ${m}`; e.en.push(...english(m)); }
        return;
      }
      seen.add(w);
      entries.push({ w, m, at, pl: PL.stripDiacritics(PL.norm(w)), en: english(m) });
    };
    PL.NESTS.forEach(n => n.members.forEach(m => add(m.w, m.m, 0)));
    Object.values(PL.LEX).forEach(L => { if (!L.hidden && !L.extra && !seen.has(`${L.lemma} się`)) add(L.lemma, L.m, 0); });
    Object.values(PL.LEX).forEach(L => { if (!L.hidden && L.extra && !L.row) add(L.lemma, L.m, 0); });
    Object.entries(PL.PREP).forEach(([w, cases]) => add(w, Object.values(cases).join('; '), 0));
    Object.entries(PL.LITTLE).forEach(([w, m]) => add(w, m, 100));
    WORDS.forEach(r => add(r.w, r.m, 1000 + r.rank));
    return entries;
  }

  // With or without the marks, in either language; the closest and commonest first.
  function find(query, limit = 40) {
    const typed = PL.norm(query), q = PL.stripDiacritics(typed), en = typed.replace(/^(to|a|an|the) (?=\S)/, '');
    if (!q) return [];
    const first = PL.analyze(typed).tokens.find(x => x.readings);
    const formOf = new Set(first ? first.readings.filter(r => r.sure).map(r => r.word) : []);
    const score = e => {
      if (PL.norm(e.w) === typed || formOf.has(e.w)) return 0;
      if (e.pl === q) return 1;
      if (e.en.includes(en)) return 2;
      if (e.pl.startsWith(q)) return 3;
      if (en.length > 1 && e.en.some(x => x.startsWith(en))) return 4;
      if (en.length > 2 && e.en.some(x => x.includes(` ${en}`))) return 5;
      return q.length > 2 && e.pl.includes(q) ? 6 : 9;
    };
    return everything().map(e => ({ e, s: score(e) })).filter(x => x.s < 9)
      .sort((a, b) => a.s - b.s || a.e.at - b.e.at || a.e.w.length - b.e.w.length || a.e.w.localeCompare(b.e.w, 'pl'))
      .slice(0, limit).map(x => x.e);
  }

  const openWord = w => { read(); return ROW[bare(w)] ? open(ROW[bare(w)]) : PL.LEX[w] || PL.LEX[bare(w)] || null; };
  const builtFrom = w => { read(); return MADE[w] || []; };
  const wordCount = () => everything().length;

  Object.assign(PL, { dictionary, siteTables, meet, openWord, wordRow, builtFrom, find, wordCount });
})();
