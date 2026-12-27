/* ═══════════════════════════════════════════════════════════════
   tale.js — Stories with their prefixes missing

   Reads the stories of data/tales.js: what is missing in each gap,
   which word stands there, which card asks for the same. And it
   says what another prefix would have made of that word.

     PL.tale('kot')           { id, t, en, root, nest, shelf, lines, gaps, paras, aspect }
       line    { i, en, says, text, parts: ['Rano kot ', gap, ' z domu…'], res: the line as PL.analyze reads it }
       gap     { i, line, word, a, rest, stamp, also, sense, x, lemma, cell, member, card }      a prefix
               { i, line, word, other, why }                                              a choice of aspect
     PL.wordWith(gap, 'przy') the gap as it is with another prefix that fits
     PL.sensesOf(gap)         [what the word means here, what else it can mean]
     PL.withStamp(gap, 'od')  the word with that prefix instead: { right } or { also: 'przy' } or { w, m } or null

   The words are looked up when a story is opened, not before: reading
   all of them would hold up the start of the page.

   Depends on: PL (core.js, morph.js, dictionary.js, analyze.js, options.js)
   Adds to PL: tale(), sensesOf(), withStamp(), wordWith()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const opened = {};

  // 'Wy-szłam|po' → a prefix; 'ob-chodzi=concern' → with its sense; 'czytał/przeczytał:going' → an aspect
  function gapOf(src) {
    const two = /^([^/:]+)\/([^/:]+):(\p{L}+)$/u.exec(src);
    if (two) return { word: two[1], other: two[2], why: two[3] };
    const [forms, sense = ''] = src.split('='), [own, ...also] = forms.split('|'), [a, rest] = own.split('-');
    return { word: a + rest, a: PL.norm(a), rest, stamp: PL.stampOf(`${PL.norm(a)}-`), also, sense };
  }

  function lineOf([src, en], i, gaps) {
    const line = { i, en, says: /^¶?– /.test(src), starts: src.startsWith('¶'), parts: [] };
    let at = 0;
    src = src.replace(/^¶/, '');
    src.replace(/\{([^}]+)\}/g, (whole, inside, from) => {
      const gap = Object.assign(gapOf(inside), { i: gaps.length, line });
      if (from > at) line.parts.push(src.slice(at, from));
      line.parts.push(gap);
      gaps.push(gap);
      at = from + whole.length;
    });
    if (at < src.length) line.parts.push(src.slice(at));
    line.text = line.parts.map(p => p.word || p).join('');
    return line;
  }

  const stampCard = m => m && PL.ITEMS.find(it => it.type === 'stamp' && it.nest === m.nest && it.member === m.i);

  // The word in its family. An imperfective stands there with its perfective: wychodzić with wyjść.
  function memberOf({ lemma, x }) {
    const L = PL.LEX[lemma], names = [lemma, L && L.ipfOf].filter(Boolean).flatMap(w => (x && x.sie ? [`${w} się`, w] : [w, `${w} się`]));
    const all = names.map(w => PL.MEMBER[w]).find(Boolean) || [];
    return all.find(stampCard) || all[0] || null;
  }

  // Which token of the line each gap is, and the word behind it.
  function lookUp(line) {
    line.res = PL.analyze(line.text);
    const starts = [];
    let at = 0;
    line.res.tokens.forEach(x => { starts.push([at, x]); at += x.t.length + (x.dot || '').length; });
    at = 0;
    line.parts.forEach(p => {
      if (p.word) {
        p.x = starts.filter(([n, x]) => n >= at && n < at + p.word.length && x.readings).map(([, x]) => x).pop();      // będę wstawać: its second word
        const r = p.x && p.x.readings[0];
        p.lemma = r && r.word ? r.word : '';
        p.cell = (r && r.key) || '';
        p.member = memberOf(p);
        p.card = (p.stamp && stampCard(p.member)) || null;
      }
      at += (p.word || p).length;
    });
  }

  function tale(id) {
    if (opened[id]) return opened[id];
    const src = PL.TALES.find(t => t.id === id);
    if (!src) return null;
    const gaps = [], lines = src.lines.map((l, i) => lineOf(l, i, gaps)), paras = [];
    // A new paragraph: where the mark stands, where somebody begins to speak, and after what they said.
    lines.forEach((l, i) => { if (!i || l.starts || l.says || lines[i - 1].says) paras.push([l]); else paras[paras.length - 1].push(l); });
    lines.forEach(lookUp);
    return (opened[id] = { ...src, lines, gaps, paras, aspect: gaps.some(g => g.other) });
  }

  // wyjść → jść. The dictionary form may spell its prefix in another way than the form in the text: z-szedł, ze-jść.
  function restOf(gap) {
    const w = gap.lemma.replace(/ się$/, ''), p = PL.PREFIX_FAMILY[gap.stamp].slice().sort((a, b) => b.length - a.length).find(q => w.startsWith(q) && w.length - q.length > 2);
    return p ? w.slice(p.length) : '';
  }

  function withStamp(gap, key) {
    if (key === gap.stamp) return { right: true };
    const also = gap.also.find(p => PL.stampOf(`${p}-`) === key), rest = restOf(gap);
    if (also) return { also };
    for (const p of rest ? PL.PREFIX_FAMILY[key] : []) {
      const w = p + rest, family = (gap.x.sie && PL.MEMBER[`${w} się`]) || PL.MEMBER[w] || PL.MEMBER[`${w} się`], { own, sie } = PL.bySie(family ? family[0].m : PL.glossOf(w) || '');
      const reflexive = !!sie && (gap.x.sie || !own) || !!family && / się$/.test(family[0].w), m = (reflexive && sie) || own;
      if (m) return { w: reflexive ? `${w} się` : w, m };
    }
    return null;
  }

  // What the word means in its line, and what it can mean elsewhere: ['to celebrate', 'to walk around; to concern'].
  function sensesOf(gap) {
    const { own, sie } = PL.bySie(gap.x.readings[0].m), all = (own || sie).split(/;\s*(?![^(]*\))/), said = gap.sense || PL.senseIn(own || sie, gap.line.en);
    const here = said && all.find(s => s.replace(/\([^)]*\)/g, ' ').split(',').some(t => PL.gloss1(t) === said));
    return here ? [here, all.filter(s => s !== here).join('; ')] : [all.join('; '), ''];
  }

  // The word in its line, with another prefix that fits as well: { x, res, lemma, member }
  function wordWith(gap, p) {
    if (!p) return gap;
    const w = p + gap.rest, word = /^\p{Lu}/u.test(gap.word) ? w[0].toLocaleUpperCase('pl') + w.slice(1) : w;
    const line = { parts: gap.line.parts.map(y => (y === gap ? { ...gap, word } : typeof y === 'string' ? y : { ...y })) };
    line.text = line.parts.map(y => y.word || y).join('');
    lookUp(line);
    const own = line.parts.find(y => y.i === gap.i);
    return { ...own, sense: '', res: line.res, line: gap.line };
  }

  Object.assign(PL, { tale, withStamp, wordWith, sensesOf });
})();
