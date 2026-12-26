/* ═══════════════════════════════════════════════════════════════
   analyze.js — Reads any Polish text, without a server

     PL.analyze('Nie mam czasu na kawę.')
       → { tokens: [{ t, readings: [best, …] } | { t }], phrases: [{ from, to, phrase }] }

   A reading says which word this is a form of, which form, and why it
   was preferred here. Sources, most certain first:
     little  words that never change (data/little.js)
     form    the full tables of the lexicon
     family  words from the word families, in any case
     guess   nothing known but the shape: prefix, suffix, ending.
             Always marked as a guess (sure: false).

   Forms are ambiguous (domu: of the house / in the house), so the
   words around them vote: a preposition asks for its cases, an
   adjective agrees with its noun, a negated verb likes the genitive.

   Depends on: PL (core.js, morph.js, compile.js)
   Adds to PL: analyze(), prepositions(), little()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const PREP = {};       // word → { CASE: meaning }
  const LITTLE = {};     // word → meaning
  const bare = w => w.replace(/ się$/, '');
  const caseIn = key => (key ? key.split('.').pop() : '');
  const isCase = c => PL.CASES.includes(c);

  /* ── Endings by gender, for words that have no table ── */

  const ENDS = {
    m: { 'sg.NOM': [''], 'sg.GEN': ['a', 'u'], 'sg.DAT': ['owi'], 'sg.ACC': ['', 'a'], 'sg.INS': ['em'], 'sg.LOC': ['e', 'u'],
      'pl.NOM': ['y', 'i', 'e', 'owie'], 'pl.GEN': ['ów', 'y', 'i'], 'pl.DAT': ['om'], 'pl.ACC': ['y', 'i', 'e', 'ów'], 'pl.INS': ['ami'], 'pl.LOC': ['ach'] },
    f: { 'sg.NOM': ['a'], 'sg.GEN': ['y', 'i'], 'sg.DAT': ['e', 'y', 'i'], 'sg.ACC': ['ę'], 'sg.INS': ['ą'], 'sg.LOC': ['e', 'y', 'i'], 'sg.VOC': ['o'],
      'pl.NOM': ['y', 'i', 'e'], 'pl.GEN': ['', 'i', 'y'], 'pl.DAT': ['om'], 'pl.ACC': ['y', 'i', 'e'], 'pl.INS': ['ami'], 'pl.LOC': ['ach'] },
    c: { 'sg.NOM': [''], 'sg.GEN': ['i', 'y'], 'sg.DAT': ['i', 'y'], 'sg.ACC': [''], 'sg.INS': ['ą'], 'sg.LOC': ['i', 'y'],
      'pl.NOM': ['i', 'y', 'e'], 'pl.GEN': ['i', 'y'], 'pl.DAT': ['om'], 'pl.ACC': ['i', 'y', 'e'], 'pl.INS': ['ami'], 'pl.LOC': ['ach'] },
    n: { 'sg.NOM': ['o', 'e'], 'sg.GEN': ['a'], 'sg.DAT': ['u'], 'sg.ACC': ['o', 'e'], 'sg.INS': ['em'], 'sg.LOC': ['e', 'u'],
      'pl.NOM': ['a'], 'pl.GEN': [''], 'pl.DAT': ['om'], 'pl.ACC': ['a'], 'pl.INS': ['ami'], 'pl.LOC': ['ach'] },
  };
  const kindOf = w => (/a$/.test(w) ? 'f' : /[oeę]$/.test(w) ? 'n' : /(ość|yzna)$/.test(w) ? 'c' : 'm');

  // How a stem looks before a softening ending: podpis → podpisi(e), szkoł → szkol(e), piekark → piekarc(e).
  const SOFTEN = [[/ch$/, 'sz'], [/k$/, 'c'], [/g$/, 'dz'], [/r$/, 'rz'], [/ł$/, 'l'], [/st$/, 'ści'], [/t$/, 'ci'], [/d$/, 'dzi'], [/([bpwfmnsz])$/, '$1i']];
  function stemsOf(w) {
    const s = w.replace(/[aoeę]$/, '');
    const out = new Set([s]);
    if (/[^aeiouyąęó]ek$/.test(s)) out.add(s.replace(/ek$/, 'k'));
    if (/iec$/.test(s)) out.add(s.replace(/iec$/, 'c')); else if (/ec$/.test(s)) out.add(s.replace(/ec$/, 'c'));
    if (/ó[^aeiouyąęó]+$/.test(s)) out.add(s.replace(/ó([^ó]*)$/, 'o$1'));
    [...out].forEach(x => {
      const r = SOFTEN.find(([re]) => re.test(x));
      if (r) out.add(x.replace(r[0], r[1]));
      if (/[kg]$/.test(x)) out.add(`${x}i`);
    });
    // zero ending with a vowel slipped in: kawiark(a) → kawiarek
    if (/[^aeiouyąęó][kn]$/.test(s)) out.add(s.replace(/([kn])$/, 'e$1'));
    return out;
  }

  let stems = null;      // stem → [family word]
  function stemIndex() {
    if (stems) return stems;
    stems = {};
    PL.NESTS.forEach(n => n.members.forEach(m => {
      if (m.pos !== 'n' || / /.test(m.w) || PL.LEX[m.w]) return;
      stemsOf(PL.norm(m.w)).forEach(s => { (stems[s] = stems[s] || []).push(m); });
    }));
    return stems;
  }

  /* ── Readings of one word ── */

  function readingsOf(w) {
    const k = PL.norm(w);
    const out = [];
    if (PREP[k]) out.push({ kind: 'prep', word: k, cases: PREP[k], sure: true });
    if (LITTLE[k]) out.push({ kind: 'little', word: k, m: LITTLE[k], sure: true });
    (PL.FORM_INDEX[k] || []).forEach(({ lemma, key }) => {
      const L = PL.LEX[lemma];
      if (!L.hidden || !(PL.FORM_INDEX[k] || []).some(x => !PL.LEX[x.lemma].hidden)) out.push({ kind: 'form', word: lemma, key, pos: L.pos, m: L.m, sure: true });
    });
    (PL.MEMBER[k] || []).forEach(m => {
      if (!out.some(r => r.word === bare(m.w))) out.push({ kind: 'family', word: m.w, key: m.pos === 'n' ? 'sg.NOM' : null, pos: m.pos, m: m.m, member: m, sure: true });
    });
    if (!out.length) out.push(...familyForms(k));
    if (!out.length) out.push(...prefixed(k));
    if (!out.length) out.push(...guesses(w));
    return out;
  }

  function familyForms(k) {
    const out = [], index = stemIndex();
    for (let cut = 0; cut <= 4 && cut < k.length - 2; cut++) {
      const end = k.slice(k.length - cut);
      (index[k.slice(0, k.length - cut)] || []).forEach(m => {
        Object.entries(ENDS[kindOf(m.w)]).forEach(([key, ends]) => {
          if (ends.includes(end) && !out.some(r => r.member === m && r.key === key)) out.push({ kind: 'family', word: m.w, key, pos: 'n', m: m.m, member: m, sure: true });
        });
      });
    }
    return out;
  }

  // A known verb with a prefix we have no entry for: do + czytała.
  function prefixed(k) {
    const out = [];
    PL.PREFIX_SHAPES.filter(p => PL.stampOf(p) && k.startsWith(p) && k.length > p.length + 2).forEach(p => {
      (PL.FORM_INDEX[k.slice(p.length)] || []).forEach(({ lemma, key }) => {
        const L = PL.LEX[lemma];
        if (L.pos !== 'verb' || L.base || (L.hidden && out.length)) return;
        out.push({ kind: 'prefixed', word: p + lemma, key, pos: 'v', prefix: p, base: lemma, m: '', sure: false });
      });
    });
    return out.slice(0, 3);
  }

  /* ── Guessing from the shape alone ── */

  // [shape, table cell, what the endings are, how sure]. The first group is the root.
  const PAST = { m: 'I', ś: 'you', śmy: 'we', ście: 'you all' };
  const SHAPES = [
    ['v', /^(.{2,}?)(ł|l)(a|o|i|y)?(by)(m|śmy|ś|ście)?$/, 5, g => [[g[2], 'past'], g[3] && [g[3], { a: 'she', o: 'it', i: 'men', y: 'no men' }[g[3]]], ['by', 'would'], g[5] && [g[5], PAST[g[5]]]]],
    ['v', /^(.{2,}?)(ł|l)(a|i|y)(m|śmy|ś|ście)$/, 5, g => [[g[2], 'past'], [g[3], { a: 'she', i: 'men', y: 'no men' }[g[3]]], [g[4], PAST[g[4]]]]],
    ['v', /^(.*[aeiouyąęó])(ł)(e)(m|ś)$/, 3, g => [['ł', 'past'], ['e', 'he'], [g[4], PAST[g[4]]]]],
    ['v', /^(.*[aeiyąęu])(ł)(a|o)?$/, 2.2, g => [['ł', g[3] ? 'past' : 'past: he'], g[3] && [g[3], { a: 'she', o: 'it' }[g[3]]]]],
    ['v', /^(.*[aeiyąęu])(l)(i)$/, 2.2, () => [['l', 'past'], ['i', 'they (men)']]],
    ['v', /^(.*[aeiyąęu])(ł)(y)$/, 1.8, () => [['ł', 'past'], ['y', 'they (no men)']]],
    ['v', /^(.{2,})(uj)(ę|ą|e|esz|emy|ecie)$/, 4, g => [[g[2], '(verb)', 'sfx'], [g[3], { ę: 'I', ą: 'they', e: 'he, she', esz: 'you', emy: 'we', ecie: 'you all' }[g[3]]]]],
    ['v', /^(.{2,})(owa)(ć)$/, 5, () => [['owa', '(verb)', 'sfx'], ['ć', 'to']]],
    ['v', /^(.{2,}[aeiyąu])(ć)$/, 3, () => [['ć', 'to']]],
    ['v', /^(.{2,}(?:aj|[^aeiouyąęó]ij|yj))(cie|my)$/, 4, g => [[g[2], g[2] === 'my' ? 'let’s' : 'you all!']]],
    ['v', /^(.{2,}[aeiy])(sz|cie|my)$/, 2.4, g => [[g[2], { sz: 'you', cie: 'you all', my: 'we' }[g[2]]]]],
    ['a', /^(.{2,})(ąc)(y|a|e|ego|ej|ą|ym|ych|ymi|emu)$/, 4, g => [['ąc', '…-ing', 'sfx'], [g[3], ADJ[g[3]]]]],
    ['v', /^(.{2,})(ąc)$/, 4, () => [['ąc', 'while …-ing', 'sfx']]],
    ['n', /^(.{2,})(ość|ości|ością)$/, 4.5, g => [['ość', '-ness', 'sfx', 'ośc'], [g[2].slice(3), { '': '', i: 'of', ą: 'with' }[g[2].slice(3)]]]],
    ['n', /^(.{2,}?)(a|e|ie)(ni)(e|a|u|em|ach|ami|om)$/, 3.4, g => [[g[2] + g[3], '…-ing', 'sfx'], [g[4], NOUN[g[4]] || '']]],
    ['a', /^(.{2,}?)(sk|ck)(i|a|ie|iego|iej|ą|im|ich|imi|iemu)$/, 4, g => [[g[2], 'of', 'sfx'], [g[3], ADJ[g[3].replace(/^i(?=.)/, '')] || ADJ[g[3]]]]],
    ['a', /^(.{2,}?)(ow)(y|a|e|ego|ej|ą|ym|ych|ymi|emu)$/, 3, g => [['ow', 'of, for', 'sfx'], [g[3], ADJ[g[3]]]]],
    ['a', /^(.{3,})(ego|emu|ych|ich|ymi|imi)$/, 4, g => [[g[2], ADJ[g[2]]]]],
    ['n', /^(.{2,})(ami|ach|om|owi|ów|owie)$/, 3.8, g => [[g[2], NOUN[g[2]]]]],
    ['a', /^(.{3,})(ej|ym|im)$/, 2.2, g => [[g[2], ADJ[g[2]]]]],
    ['n', /^(.{2,})(em)$/, 2, () => [['em', 'with, by']]],
    ['a', /^(.{3,}(?:n|aln|liw))(y|e)$/, 1.9, g => [[g[2], ADJ[g[2]]]]],
    ['n', /^(.{2,})(ę|ą)$/, 1.6, g => [[g[2], { ę: 'object', ą: 'with' }[g[2]]]]],
    ['v', /^(.{2,})(ę|ą)$/, 1.6, g => [[g[2], { ę: 'I', ą: 'they' }[g[2]]]]],
    ['n', /^(.{3,})(a|o|e|y|i|u)$/, 0.6, g => [[g[2], '']]],
    ['n', /^(.{3,})()$/, 0.3, () => []],
  ];
  const NOUN = { ami: 'with, plural', ach: 'place, plural', om: 'to, plural', owi: 'to', ów: 'of, plural', owie: 'men, plural', em: 'with, by', a: 'of', u: 'place' };
  const ADJ = { y: '', i: '', a: 'fem.', e: 'neut. or plural', ą: 'fem., object or with', ego: 'of', emu: 'to', ej: 'fem., of or to', ym: 'with, at', im: 'with, at', ych: 'of, plural', ich: 'of, plural', ymi: 'with, plural', imi: 'with, plural' };
  const CELL = { ami: 'pl.INS', ach: 'pl.LOC', om: 'pl.DAT', owi: 'sg.DAT', ów: 'pl.GEN', owie: 'pl.NOM', em: 'sg.INS', ę: 'sg.ACC', ą: 'sg.INS' };

  function guesses(w) {
    const k = PL.norm(w), out = [];
    SHAPES.forEach(([pos, re, weight, split]) => {
      const g = re.exec(k);
      if (!g || out.length > 1) return;
      const tail = split(g).filter(Boolean).filter(([t], i, a) => t || i === a.length - 1);
      const parts = [...prefixGuess(g[1], pos), ...tail.map(([t, gl, r]) => ({ t, r: r || 'end', g: gl || '' }))].filter(p => p.t);
      const sum = parts.map(p => p.t).join('');
      if (sum.length !== k.length) return;
      let i = 0;
      const ps = parts.map(p => { const t = w.slice(i, i + p.t.length); i += p.t.length; return { ...p, t }; });
      const end = tail.length ? tail[tail.length - 1][0] : '';
      out.push({ kind: 'guess', word: null, key: pos === 'n' ? CELL[end] || null : null, pos, m: '', parts: ps, weight, sure: false });
    });
    return out.length ? out : [{ kind: 'guess', word: null, key: null, pos: '', m: '', parts: [{ t: w, r: 'root', g: '' }], weight: 0, sure: false }];
  }

  // Prefixes long enough to trust on an unknown verb.
  function prefixGuess(root, pos) {
    const p = pos === 'v' && ['prze', 'przy', 'roz', 'pod', 'wy', 'od'].find(x => root.startsWith(x) && /[aeiouyąęó]/.test(root.slice(x.length)) && root.length > x.length + 2);
    return p ? [{ t: p, r: 'pfx', g: PL.AFFIX[`${p}-`] || '' }, { t: root.slice(p.length), r: 'root', g: '' }] : [{ t: root, r: 'root', g: '' }];
  }

  /* ── Choosing among readings: the neighbours vote ── */

  const PRIOR = { NOM: 1.2, ACC: 1, GEN: 0.9, INS: 0.7, DAT: 0.5, LOC: 0.1, VOC: -1.5 };
  const POSSESSIVE = /^(jej|jego|ich)$/;
  const nominal = r => r.pos === 'noun' || r.pos === 'adj' || r.pos === 'pron' || r.pos === 'n' || r.pos === 'a';
  const isVerb = r => r.pos === 'verb' || r.pos === 'v';
  const MANY = /^(dużo|mało|ile|tyle|wiele|więcej|mniej|kilka|trochę|parę|pięć|sześć|siedem|osiem|dziewięć|dziesięć|\S+naście|\S+dzieści|\S+dziesiąt|sto|mnóstwo|szklank[aęi]|kilo|butelk[aęi])$/;

  function score(words) {
    let gov = null;                 // cases asked for by the last preposition
    let verb = null, negated = false, subject = false;
    words.forEach((x, i) => {
      const k = PL.norm(x.t), prev = words[i - 1];
      const nextUp = words[i + 1] && !words[i + 1].breaks ? words[i + 1] : null;
      if (x.breaks) { gov = null; verb = null; negated = subject = false; }
      x.readings.forEach(r => {
        const c = caseIn(r.key);
        let s = { prep: 3.6, little: gov ? 1.6 : 3.6, form: 2, family: 1.6, prefixed: 1.4, guess: 0 }[r.kind] + (r.weight || 0) * 0.4;
        // jej mąż: her husband; widzę ją / nie widzę jej: her, a pronoun
        if (r.kind === 'little' && POSSESSIVE.test(k)) s += nextUp && nextUp.readings.some(nominal) ? 3 : -3;
        if (nominal(r) && isCase(c)) {
          s += PRIOR[c] - (r.key.startsWith('pl') ? 0.15 : 0);
          if (gov) s += gov.includes(c) ? 4 : -3;
          else {
            if (c === 'LOC') s -= 4;
            if (verb) s += c === 'NOM' ? (subject ? -0.6 : 0.2) : c === 'ACC' ? (negated ? -1 : 0.7) : c === 'GEN' && negated ? 1.3 : 0;
            else if (c === 'NOM' && !subject) s += 0.8;
            if (r.pos === 'adj' && r.key === 'm.ACC' && /ego$/.test(k)) s -= 0.6;     // only before a living noun
            if (prev && prev.noun && c === 'GEN') s += 0.6;
          }
          if (prev && MANY.test(PL.norm(prev.t)) && c === 'GEN') s += 3;
        }
        if (isVerb(r)) s += gov ? -3 : verb || r.key === 'inf' ? 0.2 : 1.2;
        if (isVerb(r) && nextUp && PL.norm(nextUp.t) === 'się') s += 2;
        if (r.kind === 'prep') s += nextUp ? 0.5 : -2;
        r.score = s;
      });
      rank(x);
      const best = x.readings[0];
      if (best.kind === 'prep') gov = Object.keys(best.cases);
      else if (isVerb(best)) { verb = best; negated = !!prev && PL.norm(prev.t) === 'nie'; gov = null; }
      else if (nominal(best) && best.pos !== 'adj' && best.pos !== 'a') { x.gov = gov; gov = null; x.noun = true; }
      else if (nominal(best)) x.gov = gov;
      if (nominal(best) && caseIn(best.key) === 'NOM') subject = true;
    });
    agree(words);
  }

  const rank = x => x.readings.sort((a, b) => b.score - a.score);

  // An adjective and the noun beside it stand in the same case, number and gender.
  const SLOT = { m1: 'm', m2: 'm', m3: 'm', f: 'f', n: 'n' };
  function agree(words) {
    words.forEach((x, i) => {
      const y = words[i + 1];
      if (!y || y.breaks) return;
      const isAdj = r => r.pos === 'adj', isNoun = r => r.pos === 'noun';
      const [A, N] = x.readings.some(isAdj) && y.readings.some(isNoun) ? [x, y] : x.readings.some(isNoun) && y.readings.some(isAdj) ? [y, x] : [];
      if (!A) return;
      let best = null;
      A.readings.filter(isAdj).forEach(a => N.readings.filter(isNoun).forEach(n => {
        const [slot, c] = a.key.split('.'), [num, d] = n.key.split('.'), g = PL.LEX[n.word].g;
        const fits = c === d && (num === 'sg' ? slot === SLOT[g] : slot === (g === 'm1' ? 'v' : 'p'));
        const s = a.score + n.score;
        if (fits && (!best || s > best.s)) best = { a, n, s };
      }));
      if (best) { best.a.score += 5; best.n.score += 5; rank(A); rank(N); }
    });
  }

  // Which meaning of the preposition: "in" before a locative, "into" before an accusative.
  function settlePrepositions(words) {
    words.forEach((x, i) => {
      const r = x.readings[0];
      if (r.kind !== 'prep') return;
      for (let j = i + 1; j < words.length && j < i + 5 && !words[j].breaks; j++) {
        const n = words[j].readings[0], c = caseIn(n.key);
        if (nominal(n) && r.cases[c]) { r.case = c; r.m = r.cases[c]; words[j].after = PL.norm(x.t); if (n.pos !== 'adj') break; }
        else if (!nominal(n)) break;
      }
      if (!r.m) r.m = Object.values(r.cases).join('; ');
    });
  }

  /* ── Whole texts ── */

  let phraseIndex = null;
  function phrasesIn(words) {
    if (!phraseIndex) {
      phraseIndex = {};
      PL.PHRASES.forEach(p => {
        const ws = PL.norm(p.pl).split(' ');
        if (ws.length > 1) (phraseIndex[ws[0]] = phraseIndex[ws[0]] || []).push({ ws, p });
      });
      Object.values(phraseIndex).forEach(l => l.sort((a, b) => b.ws.length - a.ws.length));
    }
    const out = [];
    for (let i = 0; i < words.length; i++) {
      const hit = (phraseIndex[PL.norm(words[i].t)] || []).find(({ ws }) => ws.every((w, k) => words[i + k] && PL.norm(words[i + k].t) === w));
      if (hit) { out.push({ from: words[i], to: words[i + hit.ws.length - 1], phrase: hit.p }); i += hit.ws.length - 1; }
    }
    return out;
  }

  function analyze(text) {
    const tokens = (String(text).normalize('NFC').match(/[\p{L}\p{M}]+(?:-[\p{L}\p{M}]+)*|[^\p{L}\p{M}]+/gu) || []).map(t => ({ t }));
    const words = [];
    let gap = '';
    tokens.forEach(x => {
      if (!/\p{L}/u.test(x.t)) { gap = x.t; return; }
      x.readings = readingsOf(x.t);
      x.breaks = /[.,;:!?…()"„”\n]/.test(gap);
      gap = '';
      words.push(x);
    });
    score(words);
    reflexives(words);
    settlePrepositions(words);
    return { tokens, phrases: phrasesIn(words) };
  }

  // A się nearby belongs to the verb: uczy się is "learns", not "teaches".
  function reflexives(words) {
    words.forEach((x, i) => {
      if (PL.norm(x.t) !== 'się') return;
      const near = [i - 1, i + 1, i - 2, i + 2].map(j => words[j]).find(y => y && isVerb(y.readings[0]));
      if (!near) return;
      near.sie = true;
      const r = near.readings[0], full = r.word && (PL.LEX[`${r.word} się`] || (PL.MEMBER[`${r.word} się`] || [])[0]);
      if (full) r.m = full.m;
    });
  }

  // The parts of a word in this reading, each with its meaning here.
  function partsOf(x, r = x.readings[0]) {
    if (r.parts) return r.parts;
    if (r.kind === 'prep' || r.kind === 'little') return [{ t: x.t, r: 'root', g: PL.gloss1(r.m) }];
    if (r.kind === 'prefixed') {
      const rest = PL.parts(x.t.slice(r.prefix.length), { lemma: r.base, key: r.key });
      return [{ t: x.t.slice(0, r.prefix.length), r: 'pfx', g: PL.AFFIX[`${r.prefix}-`] || '' }, ...rest];
    }
    return PL.parts(x.t, { lemma: r.word, key: r.key, eg: x.after ? `after ${x.after}` : '', ...(r.member ? { nest: r.member.nest, member: r.member.i } : {}) });
  }

  Object.assign(PL, {
    analyze, readingParts: partsOf, LITTLE, PREP,
    prepositions: map => Object.assign(PREP, map),
    little: map => Object.assign(LITTLE, map),
  });
})();
