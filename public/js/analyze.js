/* ═══════════════════════════════════════════════════════════════
   analyze.js — Reads any Polish text, without a server

     PL.analyze('Nie mam czasu na kawę.')
       → { tokens: [{ t, readings: [best, …] } | { t }], phrases: [{ from, to, phrase }] }

   A reading says which word this is a form of, which form, and why it
   was preferred here. Sources, most certain first:
     little    words that never change (data/little.js)
     form      the full tables of the lexicon and the dictionary
     family    family words that never change (po polsku, głównie)
     prefixed  a known verb with a prefix: do + czytała
     form, with `made`: worked out from a known word, piernikarzom ← piernik (derive.js)
     guess     nothing known but the shape: prefix, suffix, ending
   The last three are marked as guesses (sure: false). A word typed without
   its marks (sie, zeby) is read as the word it stands for (typed: 'się').

   Forms are ambiguous (domu: of the house / in the house), so the
   words around them vote: a preposition asks for its cases, so do some
   verbs (szukać: the genitive), an adjective agrees with its noun, a
   clause wants one verb. The word that asked is kept in x.after.
   Frozen expressions (z daleka, na oślep) have readings of their own.

   Depends on: PL (core.js, morph.js, compile.js)
   Adds to PL: analyze(), prepositions(), little(), abbreviations(), linking(), together(), fixed(), governs(), companyNotes(),
   asksOf(), meansWith(), frameOf(), companyNote()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const PREP = {};       // word → { CASE: meaning }
  const LITTLE = {};     // word → meaning
  const SHORT = new Set();   // abbreviations written with a dot
  const AFTER_VERB = {};     // gotów: { of: gotowy, m }
  const LINKED = {};     // żebym → { t: 'żeby', g: 'so that', who: 'I' }
  const ASKS = {};       // szukać → ['GEN'], czekać → ['na ACC'], bać się → ['GEN', 'o ACC']; with 'ACC' where that is right as well
  const FRAME = {};      // uczyć → 'kogoś czegoś'
  const SOMEBODY = { kogoś: 'ACC', komuś: 'DAT', coś: 'ACC', czegoś: 'GEN', czymś: 'INS' };
  const MEANS = {};      // 'czekać na ACC' → 'for'; '' where English has no word for it
  const NOTE = {};       // chcieć → when the genitive, when the accusative
  const TOGETHER = {};   // 'na liście' → 'lista'
  const FIXED = {};      // z → [{ words: ['z', 'daleka'], g: ['from', 'far'], m: 'from afar', of: 'daleki' }]
  const bare = w => w.replace(/ się$/, '');
  const caseIn = r => { const cell = r.slot || r.key; return cell ? cell.split('.').pop() : ''; };
  const isCase = c => PL.CASES.includes(c);

  /* ── Readings of one word ── */

  // A participle is read like an adjective, a verbal noun like a noun: { pos, key } for the neighbours' vote.
  const DECLINED = /^(pp|pa|vn)\.(.+)$/;
  function placed(key, pos) {
    const [, form, cell] = DECLINED.exec(key) || /^(pp|pa|vn)$/.exec(key) || [];
    return !form ? { key, slot: key, pos } : form === 'vn' ? { key, slot: cell || 'sg.NOM', pos: 'noun' } : { key, slot: cell || 'm.NOM', pos: 'adj' };
  }
  // How rare a word is: its place in the dictionary. Among the rarer half the places say less and less: they must not
  // cost a word more only because the dictionary has grown.
  function rarity(L) {
    const place = PL.placeOf(L);
    return place > 6000 ? 6000 + (place - 6000) / 2 : place;
  }
  function formReading(lemma, key) {
    const L = PL.LEX[lemma];
    return { kind: 'form', word: lemma, ...placed(key, L.pos), m: L.m, rank: rarity(L), sure: true };
  }

  // name: it has a capital letter in the middle of a sentence
  function readingsOf(w, name) {
    const out = known(PL.norm(w));
    if (!out.length) out.push(...unmarked(w));
    if (!out.length && !name) out.push(...prefixed(PL.norm(w)));
    if (!out.length) out.push(...meant(w, name, true));
    if (!out.length) out.push(...joined(w, 1));
    if (!out.length) out.push(...worked(PL.norm(w), name));
    if (!out.length) out.push(...meant(w, name));
    if (!out.length) out.push(...joined(w));
    if (!out.length) out.push(...guesses(w));
    return out;
  }

  function known(k) {
    const out = [];
    PL.meet(k);
    if (PREP[k]) out.push({ kind: 'prep', word: k, cases: PREP[k], sure: true });
    if (LITTLE[k]) out.push({ kind: 'little', word: k, m: LITTLE[k], sure: true });
    (PL.FORM_INDEX[k] || []).forEach(({ lemma, key }) => {
      const L = PL.LEX[lemma];
      if (L.hidden && !Object.values(TOGETHER).includes(lemma) && (PL.FORM_INDEX[k] || []).some(x => !PL.LEX[x.lemma].hidden)) return;
      const r = formReading(lemma, key);
      if (PL.shortOf(lemma) === k) r.m = PL.AFTER_VERB[k].m;      // ciekaw is curious, never interesting
      const things = L.pos === 'noun' && PL.asThings(L, key, k);
      if (things) r.things = true;      // te dzieciaki
      if (L.goes && !/[ae]j$/.test(k)) r.men = PL.goesWith(L, key, k) === 'men';      // dwóch panów stoi, like pięć
      out.push(r, ...twice(r));
      if (things && key === 'pl.NOM' && !(L.forms['pl.ACC'] || []).some(f => PL.norm(f) === k)) out.push({ ...formReading(lemma, 'pl.ACC'), things });      // Znam te chłopaki, beside tych chłopaków
    });
    (PL.MEMBER[k] || []).forEach(m => {
      if (!out.some(r => r.word === bare(m.w))) out.push({ kind: 'family', word: m.w, key: null, pos: m.pos, m: m.m, member: m, sure: true });
    });
    return out.some(counts) ? out.filter(r => !/^vn\.pl/.test(r.key || '')) : out;      // pięć: five, not many climbings
  }

  // spóźnienie, zepsuty (samochód): the same as the object; czekający: and the same of several people
  const twice = r => (/^(vn|pp|pa)$/.test(r.key) ? [{ ...r, slot: r.slot.replace('NOM', 'ACC') }, ...(r.key === 'pa' ? [{ ...r, slot: 'v.NOM' }] : [])] : []);

  // piernikarzom: in no list, but it can be worked out from piernik (derive.js)
  function worked(k, name) {
    const all = PL.madeOf(k, name), best = Math.min(...all.map(L => L.made.cost));
    return all.flatMap(L => {
      const as = { m: L.m, sure: false, made: L.made, weight: (best - L.made.cost) * 8 };
      if (L.pos === 'adv') return [{ kind: 'little', word: k, ...as }];
      return Object.keys(L.forms).filter(key => L.forms[key].some(f => PL.norm(f) === k)).flatMap(key => { const r = { ...formReading(L.lemma, key), ...as }; return [r, ...twice(r)]; });
    });
  }

  // hodzić, do sklepa: there is no such word, but it is clear which one was meant (nearly.js). Before a word is taken for a new
  // one (książków: the plural of a książek), only a wrong ending of a plural counts, on a word everybody knows, and what nearly.js has in its lists (dobrzej).
  function meant(w, name, plural) {
    const all = PL.nearly(w).filter(f => f.by !== 'join' && (!name || /^\p{Lu}/u.test(f.lemma || (PL.FORM_INDEX[f.t] || [{ lemma: '' }])[0].lemma)) && f.cost < FAR
      && (!plural || f.by === 'word' || (f.by === 'ending' && f.cost < 1.25 && /^pl\.(GEN|DAT|INS|LOC)$/.test(f.key) && !PL.LEX[f.lemma].extra)));
    return all.filter(f => f.cost < all[0].cost + 0.9).flatMap(f => {
      const as = { sure: false, near: f, weight: (all[0].cost - f.cost) * 3 };
      return (f.key ? [formReading(f.lemma, f.key)] : known(f.t)).map(r => ({ ...r, ...as }));
    });
  }
  const FAR = 1.7;

  // niewiem, wogóle: two words in one. A guess all the same, with the pieces of the two and the form of the last.
  function joined(w, cost = 3) {
    const f = PL.nearly(w).find(g => g.by === 'join' && g.cost <= cost);
    if (!f || f.t.replace(/ /g, '').length !== w.length) return [];
    const { tokens, phrases } = analyze(f.t), words = tokens.filter(y => y.readings), r = words[words.length - 1].readings[0];
    let i = 0;
    const parts = words.flatMap(y => partsOf(y)).map(p => { i += p.t.length; return { ...p, t: w.slice(i - p.t.length, i) }; });
    const [own] = phrases, m = own ? PL.gloss1(own.phrase.en) : words.map(y => (y === words[0] ? partsOf(y)[0].g : PL.gloss1(y.readings[0].m || ''))).join(' ');
    return [{ kind: 'guess', word: null, key: own ? null : r.key || null, pos: own ? '' : { verb: 'v', noun: 'n', adj: 'a' }[r.pos] || '', m, parts, split: f.t, weight: 0, sure: false }];
  }

  // Typed without the marks, as people do on a phone: sie → się, zeby → żeby, bedziesz → będziesz.
  const MARKS = { a: ['ą'], c: ['ć'], e: ['ę'], l: ['ł'], n: ['ń'], o: ['ó'], s: ['ś'], z: ['ż', 'ź'] };
  function unmarked(w) {
    const k = PL.norm(w);
    if (k.length < 3 || k !== PL.stripDiacritics(k)) return [];
    let tries = [[k, 0]];
    for (let marks = 1; marks <= 3; marks++) {
      // each try carries the place after its last mark, so that no spelling comes up twice
      tries = tries.flatMap(([t, from]) => [...t].flatMap((ch, i) => (i < from ? [] : (MARKS[ch] || []).map(m => [t.slice(0, i) + m + t.slice(i + 1), i + 1]))));
      const hit = tries.map(([t]) => t).filter(t => known(t).length && (PL.sayable(t) || known(t).some(r => r.kind !== 'form')));
      if (hit.length) return hit.flatMap(t => known(t).map(r => ({ ...r, typed: t })));
    }
    return [];
  }

  // Its aspect is most likely that of the same verb with other prefixes: dorzucać is one with wyrzucać, wrzucać, odrzucać,
  // podkopać with zakopać, wykopać. Only po- makes nearly any verb perfective.
  const aspects = {};
  function aspectWith(p, base) {
    if (p === 'po') return 'pf';
    if (!aspects[base]) {
      const n = aspects[base] = { pf: 0, impf: 0 };
      PL.PREFIX_SHAPES.filter(q => q !== 'po').forEach(q => { PL.meet(q + base); const L = PL.LEX[q + base]; if (L && L.asp in n) n[L.asp]++; });
    }
    const { pf, impf } = aspects[base];
    return impf > pf || (impf === pf && /[iy]wać$/.test(base)) ? 'impf' : 'pf';
  }

  // A known verb with a prefix we have no entry for: do + czytała.
  function prefixed(k) {
    const out = [];
    PL.PREFIX_SHAPES.filter(p => PL.stampOf(p) && k.startsWith(p) && k.length > p.length + 2).forEach(p => {
      PL.meet(k.slice(p.length));
      (PL.FORM_INDEX[k.slice(p.length)] || []).forEach(({ lemma, key }) => {
        const L = PL.LEX[lemma];
        if (L.pos !== 'verb' || L.base || (L.hidden && out.length)) return;
        out.push({ kind: 'prefixed', word: p + lemma, ...placed(key, 'v'), prefix: p, base: lemma, asp: aspectWith(p, lemma), m: '', sure: false });
      });
    });
    return out.slice(0, 4).flatMap(r => [r, ...twice(r)]);
  }

  /* ── Guessing from the shape alone ── */

  // [shape, table cell, what the endings are, how sure]. The first group is the root.
  const PAST = { m: 'I', ś: 'you', śmy: 'we', ście: 'you all' };
  const SHAPES = [
    ['v', /^(.{2,}?)(ł|l)(a|o|i|y)?(by)(m|śmy|ś|ście)?$/, 5, g => [[g[2], 'past'], g[3] && [g[3], { a: 'she', o: 'it', i: 'men', y: 'no men' }[g[3]]], ['by', 'would'], g[5] && [g[5], PAST[g[5]]]]],
    ['v', /^(.{2,}?)(?=ła[mś]$|(?:ły|li)(?:śmy|ście)$)(ł|l)(a|i|y)(m|śmy|ś|ście)$/, 5, g => [[g[2], 'past'], [g[3], { a: 'she', i: 'men', y: 'no men' }[g[3]]], [g[4], PAST[g[4]]]]],
    ['v', /^(.*[aeiouyąęó])(ł)(e)(m|ś)$/, 3, g => [['ł', 'past'], ['e', 'he'], [g[4], PAST[g[4]]]]],
    ['v', /^(.*[aeiyąęu])(ł)(a|o)?$/, 2.2, g => [['ł', g[3] ? 'past' : 'past: he'], g[3] && [g[3], { a: 'she', o: 'it' }[g[3]]]]],
    ['v', /^(.*[aeiyąęu])(l)(i)$/, 2.2, () => [['l', 'past'], ['i', 'they (men)']]],
    ['v', /^(.*[aeiyąęu])(ł)(y)$/, 1.8, () => [['ł', 'past'], ['y', 'they (no men)']]],
    ['v', /^(.{2,})(uj)(ę|ą|e|esz|emy|ecie)$/, 4, g => [[g[2], '(verb)', 'sfx'], [g[3], { ę: 'I', ą: 'they', e: 'he, she, it', esz: 'you', emy: 'we', ecie: 'you all' }[g[3]]]]],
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
  const finite = r => isVerb(r) && /^(pres|past|fut|cond)\./.test(r.key || '');
  // After these, w and na say "into, onto" (accusative); elsewhere they say "in, on" (locative).
  const MOVES = /(iść|jść|chodzić|jechać|jeżdżać|jeździć|nieść|nosić|wieźć|wozić|biec|biegać|lecieć|latać|latywać|płynąć|pływać|łożyć|kłaść|kładać|stawić|stawiać|siąść|siadać|wracać|wrócić|prowadzić|prowadzać|słać|syłać|rzucić|rzucać|wspinać|spieszyć)( się)?$/;
  // What an infinitive goes with, and what turns "please" into "I ask": proszę o kawę, proszę go.
  const MODAL = /^(móc|musieć|chcieć|woleć|umieć|potrafić|zacząć|zaczynać|przestać|przestawać|powinien|zamierzać|próbować|spróbować|lubić|wypadać|wystarczyć|wystarczać|udać|zdążyć|boleć|pozwolić|pozwalać|kazać|pomóc|pomagać)$/;
  const ASKED_FOR = /^(o|cię|ciebie|go|ją|was|ich|jego)$/;
  // What lets a second verb into a clause: czyta i pisze.
  const JOINS = /^(i|a|oraz|lub|albo|ani|czy|ale|że|bo|jak|gdy|co|kto|gdzie|kiedy|jeśli|to|niech)$/;
  const next = (words, i) => (words[i + 1] && !words[i + 1].breaks ? words[i + 1] : null);

  // Words that count something want it in the genitive: pięć kotów, dużo czasu. Not dwa, trzy, cztery.
  const MANY = /^(dużo|mało|ile|tyle|wiele|więcej|mniej|trochę|mnóstwo|szklank[aęi]|kilo|butelk[aęi]|dość|dosyć)$/;
  const FEW = /^(dwa|trzy|cztery|oba|obydwa)$/;
  const counts = r => r.kind === 'form' && !!PL.LEX[r.word].num;
  const isFew = r => r.kind === 'form' && FEW.test(r.word) && !r.men;
  const isNumber = r => counts(r) && !isFew(r);
  // śpi cały dzień, jeden dzień: an accusative after any verb at all
  const TIME = /^(poniedziałek|wtorek|środa|czwartek|piątek|sobota|niedziela|weekend|sekunda|minuta|godzina|dzień|noc|tydzień|miesiąc|rok|chwila|moment|raz|kwadrans|doba|wieczór|ranek|święta|czas|popołudnie|przedpołudnie|poranek|godzinka|minutka|chwilka|sekundka|momencik)$/;
  // 100 ton, 10–15 minut: from five on, what is counted stands in the genitive plural. Not after 2, 3, 4, nor after 2,5 or 5.
  const fiveOn = x => { const n = /(?:^|[^\d.,])(\d[\d ]*)$/.exec(x.gap || ''); return !!n && /([05-9]|1[1-4])$/.test(n[1].replace(/ /g, '')); };
  const isCounted = x => !!x.digits && /^pl?\.GEN$/.test(x.readings[0].slot || x.readings[0].key || '') && fiveOn(x);
  const isTime = r => TIME.test(r.word || '');
  // Two words with one spelling: jest grafikiem is about the designer, not about the rota.
  const twin = (r, x) => x.readings.some(y => y.word && y.word !== r.word && PL.unnumbered(y.word) === PL.unnumbered(r.word));
  // But time itself comes and goes: minęły dwa lata
  const COMES = /^(minąć|mijać|upłynąć|upływać|na(dejść|dchodzić|stać|stawać)|przy(jść|chodzić)|zbliż(ać|yć)|zacz(ąć|ynać)|(s|za)?kończyć|(po)?zosta(ć|wać))$/;
  // Świeci słońce, bije serce, uderzył piorun, gra zespół: the verbs can have an object, but not that one
  const NATURE = [[/świecić$/, /^(słońce|księżyc|gwiazda)$/], [/^(za|wy)?bić$/, /^(serce|dzwon|zegar|północ|południe)$/], [/^(uderzyć|strzelić|trzasnąć|walnąć)$/, /^piorun$/],
    [/^prze(jść|chodzić)$/, /^(burza|nawałnica|wichura|huragan|tornado|deszcz|ulewa|mróz|fala|front|ból|gorączka|katar|kaszel|dreszcz|ochota|złość)$/],
    [/^(za)?(grać|śpiewać)$/, /^(zespół|chór|radio|skrzypce|organy|ptak|słowik)$/]];
  const howLong = (r, nextUp) => isTime(r) || (r.pos !== 'noun' && !!nextUp && nextUp.readings.some(isTime));
  // What a preposition or a verb asks for goes on past these to the noun: z dwoma nowymi kolegami; not past na pięć | minut.
  const passes = r => r.pos === 'adj' || r.pos === 'a' || (counts(r) && !(isNumber(r) && /NOM|ACC/.test(caseIn(r))));

  // The word under which data/governs.js lists what this one brings along: bać się, radzić sobie, czekać, zadowolony; '' for most.
  function listedAs(words, i, r) {
    const w = bare(r.word || ''), [t] = (r.key || '').split('.'), L = PL.LEX[w];
    // zadowolony has a line of its own; ubrany w, wyposażony w, zmęczony czymś are as ubrać się, wyposażyć, zmęczyć się
    if (/^p[pa]$/.test(t) && L) return [(L.forms[t] || [''])[0], `${w} się`, w].find(n => ASKS[n]) || '';
    for (const own of isVerb(r) ? ['się', 'sobie'].filter(o => ASKS[`${w} ${o}`]) : []) {
      for (let j = Math.max(0, i - 2); j <= i + 3 && j < words.length; j++) {
        if (PL.norm(words[j].t) !== own || words.slice(Math.min(i, j) + 1, Math.max(i, j) + 1).some(y => y.breaks)) continue;      // chwycił klamkę, urwała się
        // postara się skończyć pracę, Ucz dzieci się dzielić: that się belongs to the other verb
        const before = j > 0 && j - 1 !== i ? words[j - 1].readings[0] : null, after = j > i + 1 && next(words, j);
        if ((before && (isVerb(before) || /^vn/.test(before.key || '')) && withSie(before)) || (after && after.readings.some(y => y.key === 'inf' && withSie(y)))) continue;
        return `${w} ${own}`;
      }
    }
    return ASKS[w] ? w : '';
  }
  // A się beside the verb: ułamał mi się ząb. Not across another verb that has a się of its own.
  // Nor one that follows another verb, unless that verb asks for this one: Muszę się uczyć. But: uwija się obsługując gości, zda zbliżający się egzamin
  const isDoing = r => /^pa(\.|$)/.test(r.key || '');      // zbliżający
  const sieBy = (words, i) => [i - 1, i + 1, i - 2, i + 2].some(j => words[j] && PL.norm(words[j].t) === 'się' && !words.slice(Math.min(i, j) + 1, Math.max(i, j) + 1).some(y => y.breaks)
    && !(j < i && j > 0 && isVerb(words[j - 1].readings[0]) && (withSie(words[j - 1].readings[0]) || !words[i].readings.some(r => r.key === 'inf')))
    && !(j > i + 1 && (isDoing(words[j - 1].readings[0]) || words[j - 1].readings.every(finite))));      // produkcję stali szacuje się
  // Co się ze mną stanie? A się further off, and no other verb that could have it.
  const onlySie = (words, i) => { const list = clauseAt(words, i); return list.some(y => PL.norm(y.t) === 'się') && !list.some(y => y !== words[i] && y.readings.some(r => isVerb(r) && r.word !== 'być')); };
  const infinitiveAfter = (words, i) => { for (let j = i + 1; j < words.length && !words[j].breaks; j++) if (words[j].readings.some(r => r.key === 'inf')) return true; return false; };
  const plain = prep => prep.replace(/^(w|z|od|nad|przed|pod)e$/, '$1');      // we wtorek, ze mną
  const ownCases = (asks, prep) => asks.filter(a => a.startsWith(`${plain(prep)} `)).map(a => a.split(' ')[1]);
  // Does it want its object in another case than the accusative?
  const wantsObject = asks => asks.some(isCase) && !asks.includes('ACC');
  // dać, kupić, powiedzieć komuś coś: an object like any other, and perhaps somebody it is for. Czy pokazała pani bilet? Either way
  const gives = name => FRAME[name] === 'komuś coś';
  const receives = (x, r, N, prev) => (r.pos === 'adj' ? (N && N.readings.some(y => y.pos === 'noun') ? PL.isPerson(N) : /^v/.test(r.slot || r.key || '') && /^(inny|każdy|żaden|niektóry|wszystek|jeden|drugi)$/.test(r.word) && !(prev && nominal(prev.readings[0]))) : PL.isPerson(x)) && !/^(pan|pani|państwo)$/.test(r.word || '');

  // Myślę że masz rację, Nie wiem o co chodzi: people leave the comma out, but a new clause opens there all the same.
  const OPENS = /^(że|bo|gdy|gdyż|jeśli|jeżeli|ponieważ|skoro|odkąd|dopóki|chociaż|choć|zanim|czy|gdzie|kiedy|jak|skąd|dokąd|dlaczego|ile|(że|a|gdy)by(m|ś|śmy|ście)?)$/;
  function markClauses(words) {
    const verb = x => x.readings.some(r => finite(r) || r.key === 'inf');
    const which = x => x.readings.some(r => r.word === 'który'), noun = x => x.readings.some(r => r.pos === 'noun');
    const behind = (list, at) => at > 1 && list[at - 2].breaks && list[at - 2].readings[0].kind === 'prep';      // …, z powodu którego
    let said = false;      // a verb since the clause began
    words.forEach((x, i) => {
      if (x.breaks) said = false;
      const at = i > 0 && !x.breaks && words[i - 1].readings[0].kind === 'prep' ? i - 1 : i, prev = words[at - 1];
      if ((said || (prev && which(x) && noun(prev) && !behind(words, at))) && prev && !words[at].breaks && (OPENS.test(PL.norm(x.t)) || x.readings.some(r => /^(kto|co|jaki|który|czyj)$/.test(r.word || '')))) {
        let j = i + 1;
        while (j < words.length && !words[j].breaks && !verb(words[j])) j++;
        if (j < words.length && !words[j].breaks) { words[at].breaks = true; said = false; }
      }
      if (verb(x) && !x.readings.some(r => r.kind === 'little' || r.kind === 'prep')) said = true;
    });
  }

  // The only word of its clause that could be a verb probably is one: Mamy mały domek; Czy może mi pan pomóc?
  // And where there is none, the only infinitive: Jak dojść do dworca?
  // After który or że there has to be one: o których wolę nie mówić, które piekła mama.
  const WANTS_A_VERB = /^(że|bo|gdy|jeśli|jeżeli|ponieważ|gdyż|skoro|zanim|kiedy|choć|chociaż|dopóki|(gdy|jak|że|a)by(m|ś|śmy|ście)?)$/, NO_VERB_NEEDED = /^(to|trzeba|można|warto|wolno|widać|słychać|brak|by)$/;
  function markSoleVerbs(words) {
    let clause = [];
    const isInf = r => r.key === 'inf', isOrder = r => /^imp\./.test(r.key || '');
    const close = () => {
      const sie = clause.some(x => PL.norm(x.t) === 'się'), here = r => finite(r) && (sie || !neverWithout(r));      // stara kobieta: nobody tries anything without się
      // mój były mąż, ta stała praca: between such a word and its noun nothing is a verb, as long as there is another one
      const framed = (x, i) => { const B = clause[i - 1], N = clause[i + 1], cells = x.readings.filter(r => r.pos === 'adj').map(r => r.slot || r.key); return !!B && !!N && OWNER.test(PL.norm(B.t)) && N.readings.some(n => n.pos === 'noun' && cells.includes(`${slotFor(n)}.${caseIn(n)}`)); };
      // Motyl to dorosła postać gąsienicy, to stały klient: nor after the "to" that says what something is
      const thatIs = x => {
        const i = clause.indexOf(x), N = clause[i + 1], one = !!N && x.readings.some(a => a.pos === 'adj' && (a.slot || a.key) === 'm.NOM') && N.readings.some(n => n.pos === 'noun' && caseIn(n) === 'NOM' && slotFor(n) === 'm');
        return i > 0 && PL.norm(clause[i - 1].t) === 'to' && !!N && N.readings.some(n => n.pos === 'noun') && x.readings.some(r => r.word !== 'być' && ((i > 1 && LOOKS.test(r.key || '')) || (one && r.key === 'past.3pl.p')));
      };
      // osiedli nad rzeką: nor is anything that the preposition before it can have
      const held = x => { const i = clause.indexOf(x), p = i > 0 && clause[i - 1].readings.find(r => r.kind === 'prep'); return !!p && x.readings.some(r => nominal(r) && caseIn(r) in p.cases); };
      const verbs = clause.filter(x => x.readings.some(here) && !held(x)), free = verbs.filter(x => !framed(x, clause.indexOf(x)) && !thatIs(x));
      verbs.forEach(x => { if (free.length ? !free.includes(x) : thatIs(x)) x.noVerb = true; });
      const inf = clause.filter(x => x.readings.some(isInf));
      canOrMaybe(clause, inf);
      const could = (free.length ? free : verbs).filter(x => !x.noVerb);
      if (could.length === 1) could[0].soleVerb = here;
      // Siostra przyszła i usiadła. Stała przy oknie, ale nie patrzyła: the only verb of its stretch, though it looks like an adjective too
      const part = x => { let i = clause.indexOf(x), j = i + 1; while (i > 0 && !STRETCH.test(PL.norm(clause[i].t))) i--; while (j < clause.length && !STRETCH.test(PL.norm(clause[j].t))) j++; return clause.slice(i, j); };
      if (could.length > 1) could.forEach(x => {
        const v = x.readings.find(r => here(r) && LOOKS.test(r.key)), own = v && x.readings.some(r => r.pos === 'adj') ? part(x) : null;
        if (!own || could.some(y => y !== x && own.includes(y))) return;
        const before = clause.indexOf(own[0]) - 1, whole = [own[0], clause[clause.indexOf(own[own.length - 1]) + 1]].some(y => y && /^(a|ale|lecz|więc|bo)$/.test(PL.norm(y.t)));
        if (own[1] === x && before >= 0 && clause[before].readings.some(r => r.pos === 'adj')) return;      // była stała i trwała
        if (whole || could.some(y => y !== x && y.readings.some(r => r.key === v.key && r.word !== 'być'))) x.soleVerb = here;
      });
      const first = clause[0] && clause[0].readings[0].kind === 'prep' ? clause[1] : clause[0];
      if (could.length === 1 && first && first !== could[0] && (WANTS_A_VERB.test(PL.norm(first.t)) || first.readings.some(r => r.word === 'który'))
        && !(/^(że|a)by/.test(PL.norm(first.t)) && inf.some(x => x !== could[0])) && !(/^(gdy|jak)by/.test(PL.norm(first.t)) && clause[1] && PL.norm(clause[1].t) === 'nie') && !clause.some(x => x.readings[0].kind === 'guess' || !x.readings[0].word || x.readings.some(r => r.key === 'imps') || NO_VERB_NEEDED.test(PL.norm(x.t)))) could[0].must = true;
      else if (!could.length && inf.length === 1) inf[0].soleVerb = isInf;
      // Pokrój marchewkę: with an object after it, the word that opens the clause is a command, not some rare noun.
      if (!could.length && clause[0] && clause[0].readings.some(isOrder) && !clause[0].readings.some(r => /^(little|prep)$/.test(r.kind)) && clause.slice(1, 4).some((y, k) => y.readings.some(r => (k ? nominal(r) : r.pos === 'noun' || r.pos === 'pron') && caseIn(r) === 'ACC') && !y.readings.some(r => (k ? /NOM|GEN/ : /GEN/).test(caseIn(r))))) clause[0].soleVerb = isOrder;
      // Dopiero co je miałam: one of the two is a verb and nothing else. But: będę miał, będzie piła.
      const surely = could.filter(x => x.readings.every(r => finite(r) || isInf(r)));
      if (could.length > 1 && surely.length === 1 && !clause.some((x, i) => i && OPENS.test(PL.norm(x.t)) || /^(i|a|oraz|lub|albo|ani|ale|czy|to|niech|aż)$/.test(PL.norm(x.t)))) {
        const will = surely[0].readings.some(r => r.word === 'być' && /^fut/.test(r.key));
        // je: them. A noun or an adjective (była, minie, pali) says too little.
        could.filter(x => x !== surely[0] && x.readings.some(r => r.pos === 'pron') && !(will && x.readings.some(r => /^past\.3/.test(r.key || '')))).forEach(x => { x.noVerb = true; });
      }
      clause = [];
    };
    words.forEach(x => { if (x.breaks) close(); clause.push(x); });
    close();
  }

  // Może is “can” with an infinitive of its own, and otherwise “maybe”: Może kawy? A może jutro? Może lepiej zadzwoń. Może warto spróbować.
  // But: nie może, robi co może, Bóg może wszystko
  const SHORT_WORDS = /^(się|mi|ci|mu|jej|go|ją|je|ich|im|nam|wam|nas|was|mnie|cię|to|tego|temu|pan|pani|państwo|on|ona|ono|oni|one|tam|tu|już|jeszcze|też|także|nawet|tylko|sobie|nie|jutro|dziś|dzisiaj|teraz)$/, ITS_INF = /^(warto|trzeba|można|wolno|należy|lepiej|by|czas|pora|szkoda)$/;
  function canOrMaybe(clause, inf) {
    clause.forEach((x, i) => {
      if (PL.norm(x.t) !== 'może' || (i && PL.norm(clause[i - 1].t) === 'być')) return;
      const after = clause.slice(i + 1), k = after.findIndex(y => inf.includes(y)), rest = after.slice(0, Math.max(k, 0)).map(y => PL.norm(y.t)), others = clause.filter(y => y !== x && y.readings.some(finite));
      if ((i && PL.norm(clause[i - 1].t) === 'nie') || (k >= 0 && rest.every(w => SHORT_WORDS.test(w)) && !clause.slice(0, i).some(y => y.readings.every(r => finite(r) && WITH_INF.test(r.word || ''))))) { x.must = true; return; }      // but: Chcesz może iść z nami?
      const told = !after.length && !others.length && clause.slice(0, i).some(y => /^(jak|gdzie|ile|kiedy|skąd|dokąd)$/.test(PL.norm(y.t)) || y.readings.some(r => nominal(r) && caseIn(r) === 'NOM'));      // Tom też może.
      if ((k < 0 && !inf.length && !told && !(after.length === 1 && /^(wszystko|wiele|więcej|tyle)$/.test(PL.norm(after[0].t)))) || (k >= 0 && rest.some(w => ITS_INF.test(w)))) x.noVerb = true;
    });
  }

  // Forms of the past that can be an adjective as well: siostra przyszła, moja przyszła żona; goście przyszli, przyszli goście
  const LOOKS = /^past\.3(sg\.f|pl\.v)$/, STRETCH = /^(i|oraz|lub|albo|a|ale|lecz|więc|bo)$/;
  const MOSTLY = /^(tam|zaraz|ani|mile|gorąco|razem)$/;
  const OWNER = /^(ten|ta|ci|mój|moja|moi|twój|twoja|twoi|swój|nasz|nasza|nasi|wasz|wasza|wasi|jego|jej|ich|pewien|pewna|każdy|każda|jakiś|jakaś)$/;

  // A noun is no subject of "I" or "you", nor is coś or nic, and the number has to agree. Returns how much to hold against it.
  const THIRD = /^(kto|co|nikt|nic)$|^(kto|co)(ś|kolwiek)$/;
  const AMOUNT = /^(większość|mniejszość|część|reszta|połowa|mnóstwo|para|szereg|tuzin|setka|dziesiątka|tysiąc|milion|miliard|masa|ilość|liczba)$/;      // Większość ludzi zostało w domu.
  function mismatch(v, r) {
    const who = /^(?:pres|past|fut|cond)\.(\d)(sg|pl)/.exec(v.key || ''), thing = THIRD.test(r.word || '');
    if (!who || (r.pos !== 'noun' && !thing)) return 0;
    if (/^(co|nic)(ś|kolwiek)?$/.test(r.word) && v.word !== 'być' && /^(past|cond)\.3sg\.[mf]$/.test(v.key)) return 2;      // co uknuła: somebody else did it; but: Co to był za hałas?
    if (who[1] !== '3' || (thing && who[2] === 'pl') || (who[2] === 'sg' && (r.slot || r.key).startsWith('pl'))) return 2;
    // Czy pokazał pani zdjęcie? He showed it to her.
    const g = /\.3sg\.([mfn])$/.exec(v.key);
    return g && v.word !== 'być' && r.pos === 'noun' && !counts(r) && !(g[1] === 'n' && AMOUNT.test(r.word || '')) && slotFor(r) !== g[1] ? 1.5 : 0;
  }

  // Na co jesteś zły? Czy jest pan na coś uczulony? What an adjective asks for may stand before it.
  function askedBefore(words, i, name) {
    const asks = ASKS[name] || [], its = caseIn(words[i].readings[0]), up = next(words, i);
    if (its !== 'NOM' || (up && up.readings.some(r => r.pos === 'noun' && caseIn(r) === its))) return;      // w zespole dobrego negocjatora
    for (let j = i - 1; asks.length && j >= 0 && !words[j + 1].breaks; j--) {
      const x = words[j], g = x.had && x.had.gov, what = x.readings[0].word || '', own = g && !g.own.length && (/^(co|kto|który|coś|ktoś|nic|nikt|wszystko)$/.test(what) || (j === i - 1 && (what === 'ten' || x.readings.some(r => r.pos === 'pron') || (words[j - 1] && (j === 1 || words[j - 1].breaks) && what !== 'natura')))) ? ownCases(asks, g.word) : [];
      if (!own.length || !x.readings.some(r => nominal(r) && own.includes(caseIn(r)))) continue;
      x.readings.filter(nominal).forEach(r => { if (own.includes(caseIn(r))) r.score += 3; });
      rank(x);
      x.had = { ...x.had, gov: { ...g, own, by: words[i], name } };
      return;
    }
  }

  // Trzeba czasu. Reszty nie trzeba: without an infinitive, trzeba takes its thing in the genitive
  function needed(words, i) {
    const clause = clauseAt(words, i);
    return clause.some(y => PL.norm(y.t) === 'trzeba') && !clause.some(y => y.readings.some(r => r.key === 'inf'));
  }

  // Może kawy? Jeszcze herbaty? Some of it, in the genitive: somebody is being offered something.
  const SERVED = /^(kawa|kawka|herbata|herbatka|woda|wódka|wino|piwo|mleko|sok|zupa|rosół|barszcz|chleb|ser|szynka|kiełbasa|mięso|wołowina|wieprzowina|ryba|ryż|makaron|sałata|sałatka|ciasto|tort|sernik|cukier|sól|pieprz|masło|sos|musztarda|ketchup|śmietana|śmietanka|cytryna|miód|dżem|kompot|lemoniada|kakao|czekolada|koniak|whisky|likier|lód²)$/;
  function offered(words, i) {
    const clause = clauseAt(words, i), at = clause.indexOf(words[i]);
    const before = clause.slice(0, Math.max(at, 0)).map(y => PL.norm(y.t));
    return clause.length < 5 && before.some(w => /^(może|jeszcze)$/.test(w)) && before.every(w => /^(a|to|no|może|jeszcze|trochę)$/.test(w));
  }

  // The verb is known now: what stood before it may be its subject, or what it asks for (Kasi podoba się…, Mamy nie ma).
  function lookBack(words, i, name, none, negated) {
    let subject = false, before = false;
    // They do it: Zwiedzający mogą robić zdjęcia, of several; Ten sklep otwierają jutro, the shop does nothing; cały czas się kłócą
    const many = /\.3pl/.test(words[i].readings[0].key || '') && !words[i].readings.some(r => r.pos === 'adj' && (r.slot || r.key) === 'm.NOM' && r.word !== 'były'), clause = many ? clauseAt(words, i) : [], ahead = clause.slice(0, clause.indexOf(words[i])).map(y => PL.norm(y.t));
    const JOINS = /^(i|oraz|albo|lub|ani|ze?|aby|żeby|by)$/, pair = ahead.some(w => JOINS.test(w));
    const notOne = (x, j) => {
      const r = x.readings[0], [slot, c] = (r.slot || r.key || '').split('.'), as = s => x.readings.find(q => q !== r && q.word === r.word && q.pos === r.pos && (q.slot || q.key) === s);
      if (c !== 'NOM' || counts(r) || /^(państwo|który|jaki)$/.test(r.word) || (slot === 'n' && words[j + 1] && /^(czy|co|kto|jak|gdzie|kiedy|ile|dlaczego|skąd|że)$/.test(PL.norm(words[j + 1].t)))) return;      // Ciekawe co robią
      const y = r.pos === 'adj' && PL.norm(x.t) !== 'to' ? as(slot === 'm' ? 'v.NOM' : slot === 'n' ? 'p.NOM' : '') : (r.pos === 'noun' ? slot === 'sg' : j > 0 && !x.breaks) && (isTime(r) ? ![j - 1, j + 1].some(k => words[k] && JOINS.test(PL.norm(words[k].t))) : (!pair || PL.norm(x.t) === 'to') && PL.takesObject(words[i].readings[0].word || '')) ? as(`${slot}.ACC`) : null;
      if (y) { y.score = r.score + (r.pos === 'noun' ? 2 : 1); rank(x); }      // more than the adjective before it can make up for
    };
    const asks = ASKS[name] || [], v = words[i].readings[0], denies = negated && !!v.word && PL.takesObject(v.word) && !wantsObject(asks) && !sieBy(words, i);
    for (let j = i - 1; j >= 0 && !words[j + 1].breaks; j--) {
      const x = words[j];
      const another = before;      // a verb between the two
      before = before || (finite(x.readings[0]) && !(/^fut/.test(x.readings[0].key) && /^(past|inf)/.test(v.key)));      // będzie robił is one verb
      const led = x.had.gov && x.had.verb && finite(v) && finite(x.had.verb.readings[0]) && !words.slice(words.indexOf(x.had.verb) + 1, j).some(y => AND.test(PL.norm(y.t)));      // Odwrócił się na pięcie i wyszedł
      if (x.had.gov && !led) {      // Na mnie nie licz.
        const own = ownCases(asks, x.had.gov.word);
        if (own.length) {
          x.readings.filter(r => nominal(r) && PL.norm(x.t) !== 'nie').forEach(r => { if (own.includes(caseIn(r))) r.score += 3; });
          rank(x);
          x.had = { ...x.had, gov: { ...x.had.gov, own, by: words[i], name }, verb: words[i] };
        }
      }
      if (x.had.gov || x.had.verb) continue;
      const couldBeSubject = x.readings.some(r => caseIn(r) === 'NOM'), fits = x.readings.some(r => caseIn(r) === 'NOM' && !mismatch(v, r));
      x.readings.filter(nominal).forEach(r => {
        const c = caseIn(r);
        if (c === 'NOM') r.score -= ((another && r.pos === 'noun') || (r.word === 'co' && PL.norm(words[j + 1].t) === 'za') ? 0 : mismatch(v, r)) + (none ? 1 : 0);      // co za idiota mógł dzwonić
        else if (none && c === 'GEN') { r.score += 2.2; r.denied = 'none'; }      // Mamy nie ma w domu.
        else if (none && c === 'ACC' && !howLong(r, next(words, j))) r.score -= 2;      // Ten dom nie ma okien.
        else if (denies && c === 'GEN' && !fits) { r.score += 2.4; r.denied = 'not'; }      // Kawy nie piję.
        else if (asks.includes(c) && !gives(name) && !couldBeSubject && !(negated && c === 'ACC')) r.score += 2.5;
      });
      rank(x);
      if (many && !another) notOne(x, j);
      if (nominal(x.readings[0]) && !couldBeSubject && caseIn(x.readings[0]) !== 'ACC' && asks.includes(caseIn(x.readings[0]))) x.asker = words[i];
      if (x.readings[0].denied) x.denied = { by: words[i], how: x.readings[0].denied };
      if (nominal(x.readings[0]) && caseIn(x.readings[0]) === 'NOM') subject = x.readings[0].word === 'ile' ? 'ile' : true;
    }
    return subject;
  }

  // Frozen expressions. Where a word has a form of its own there (daleka in z daleka), that is one more reading of it.
  function markFixed(words) {
    const here = [];
    words.forEach((x, i) => {
      const e = (FIXED[PL.norm(x.t)] || []).find(f => f.words.every((w, k) => words[i + k] && PL.norm(words[i + k].t) === w && (!k || !words[i + k].breaks)));
      if (!e) return;
      const own = e.words.map((w, k) => (k && e.g ? { kind: 'little', word: w, m: e.g[k], fixed: e, sure: true } : null));
      own.forEach((r, k) => { if (r) words[i + k].readings.unshift(r); });
      here.push({ e, i });
    });
    return here;
  }

  // na stałe łącze, na prawo jazdy: there the word belongs to the noun after it.
  function heldBy(x, nextUp) {
    const nouns = nextUp ? nextUp.readings.filter(r => r.pos === 'noun') : [];
    if (!nouns.length || nouns.length < nextUp.readings.length) return false;
    return nouns.some(n => x.readings.some(a => a.pos === 'adj' && caseIn(a) === caseIn(n) && caseIn(n) === 'ACC' && (a.slot || a.key).split('.')[0] === slotFor(n)))
      || (x.readings.some(r => r.pos === 'noun') && nouns.every(n => caseIn(n) === 'GEN'));
  }

  const onlyPlural = r => r.pos === 'noun' && !!PL.LEX[r.word] && PL.LEX[r.word].pos === 'noun' && !PL.LEX[r.word].forms['sg.NOM'];
  const HALF = /^(pół|półtora|ćwierć|jednego|około|o)$/, WHO = /^(kto|co|nikt|nic|ktoś|coś|ktokolwiek|cokolwiek)$/, WHOM = /^(ja|ty|on|ona|ono|my|wy|oni|one|pan|pani|państwo)$/;
  // Places that seldom belong to the noun after them: w telewizji reklamy, na stole ciastka. But: w domu babci, w centrum miasta
  // Two words that do the work of one preposition: w ciągu dwóch tygodni, w kierunku drzwi. The genitive follows.
  const AS_ONE = /^(w (ciągu|czasie|trakcie|kierunku|stronę|celu|wyniku|imieniu|imię|sprawie|obliczu|przypadku|razie|obronie|obecności|miejsce|zakresie)|na (temat|rzecz|skutek|podstawie|widok|mocy|czele|skraju)|u (stóp|podstaw|boku|progu)|z (powodu|okazji)|ze strony|za pomocą|przy pomocy|pod (wpływem|koniec|względem))$/;
  const KEEPS = /^(telewizja|internet|radio|szafa|szafka|lodówka|praca|szkoła|kuchnia|łazienka|stół|torba|torebka|plecak|kieszeń|piwnica|targ|sklep|lotnisko|dworzec|ogród|las|samochód|pociąg|tramwaj|autobus|taksówka|szuflada|koszyk|pudełko|walizka|garaż|strych|piekarnik|talerz|miska|dywan|tydzień|weekend|głowa)$|^\p{Lu}/u;
  const AND = /^(i|oraz|lub|albo|ani|czy)$/, HIM = /^(on|ona|ono|oni|one)$/;

  // it costs a fortune, lasted a century: To kosztuje majątek
  const MEASURED = /^(kosztować|trwać|ważyć|mierzyć|mieszkać|czekać)$/;
  const BETWEEN = /^(tu|tutaj|tam|jest|było|będzie|mam|masz|ma|mamy|macie|mają)$/;

  // Pronouns that own nothing: dla mnie czasu is no "time of me".
  const SELF = /^(ja|ty|on|ona|ono|my|wy|oni|one|siebie|się)$/;

  // zwrócić na to uwagę, nie mieć na to czasu: *to* does not go with the noun after it. It was all that the preposition had.
  function byItself(prev, x) {
    return !!prev && /^(to|tego|temu|tym|co|czego|czym)$/.test(PL.norm(prev.t)) && !!prev.had.gov && x.readings.some(r => r.pos === 'noun')
      && !x.readings.some(r => r.pos === 'noun' && prev.readings.some(a => a.pos === 'adj' && (a.slot || a.key) === `${slotFor(r)}.${caseIn(r)}`));
  }

  // An adjective that asks for a case of its own, said about a noun before it: ręce pełne roboty, jest godny uwagi. But: pełne szklanki;
  // and są pewne rzeczy, where the noun after it could be the one it belongs to.
  const FULL_OF = /^(pełny|pełen|godny|wart|świadomy|wierny|posłuszny)$/;
  function takesCase(words, i) {
    const a = words[i].readings[0], asks = a.pos === 'adj' && a.kind === 'form' && !/^pp/.test(a.key || '') ? (ASKS[a.word] || []).filter(isCase) : [];
    if (!asks.length || asks.includes('ACC') || words[i].breaks) return null;
    const N = words[i - 1], M = next(words, i), cells = words[i].readings.filter(r => r.word === a.word).map(r => r.slot || r.key), goes = w => w.readings.some(n => n.pos === 'noun' && cells.includes(`${slotFor(n)}.${caseIn(n)}`));
    if (!FULL_OF.test(a.word) && !isDoing(a) && M && goes(M)) return null;
    return N && ((words[i].had && words[i].had.be) || goes(N)) ? asks : null;
  }

  // dom, w którym mój brat mieszka; jesteś w tym bardzo dobry: the preposition has had its word, and what follows is another.
  // But w tym duży domu is a mistake, and the proofreader has to see it.
  function hadItsWord(words, i, gov) {
    const x = words[i];
    const no = y => PL.norm(y.t) === 'nie';
    if (x.breaks || no(x) || !x.readings.some(nominal)) return false;
    let j = i - 1;
    while (j > 0 && !words[j + 1].breaks && (no(words[j]) || !words[j].readings.some(nominal))) j--;
    const H = words[j], h = H && H.readings[0], P = words[j - 1];
    if (!h || !/^(który|ten)$/.test(h.word || '') || !P || H.breaks || P.readings[0].kind !== 'prep' || P.readings[0].word !== gov.word) return false;
    const cases = H.readings.filter(r => r.word === h.word).map(caseIn).filter(c => gov.cases.includes(c));
    if (!cases.length || x.readings.some(r => nominal(r) && cases.includes(caseIn(r)))) return false;
    if (h.word === 'który') return !P.starts;      // a question: w którym domu?
    if (words.slice(j + 1, i).some(no)) return true;
    const M = next(words, i);
    return !x.readings.some(r => r.pos === 'noun') && !(M && M.readings.some(r => r.pos === 'noun' && cases.includes(caseIn(r))));
  }

  // Tom był chory cały ubiegły tydzień: with something said of him already, this is how long. But: to był cały tydzień.
  function allThat(words, i, verb) {
    let j = i;
    while (words[j] && words[j] !== verb && !/^cał/.test(PL.norm(words[j].t))) j--;
    return !!words[j] && words[j] !== verb && words.slice(j + 1, i + 3).some(y => y.readings.some(isTime)) && words.slice(words.indexOf(verb) + 1, j).some(y => y.readings[0].pos === 'adj' || !!y.had.gov);
  }

  // The polite “your”: pani mąż, pana numer, państwa stolik. The word itself is a genitive, and the noun after it stands
  // in a case of its own. But the lady may be the one who does it, or who gets it: Ma pani samochód? Jest pani lekarką?
  // Powiem pani prawdę. And she may be called something: pani doktor.
  const TITLES = /^(doktor|profesor|dyrektor|prezydent|prezes|minister|premier|magister|inżynier|redaktor|mecenas|sędzia|kierownik|komisarz|kapitan|generał|major|pułkownik|marszałek|poseł|posłanka|senator|ambasador|prokurator|ksiądz|jan|anna|maria|marek|ewa|adam|piotr)$/;
  const MOVED_BY = /^((za)?interesować|czekać|(za)?boleć|swędzieć|(u)?cieszyć|(z)?martwić|(z)?dziwić|zaskoczyć|zaskakiwać|(z)?denerwować|obchodzić|(za)?niepokoić|(z)?nudzić|(z)?męczyć|dotyczyć)$/;
  function yours(words, i, gov, object) {
    const x = words[i], k = PL.norm(x.t), prev = i && !x.breaks ? words[i - 1] : null;
    if (!/^(pan[ai]|państwa)$/.test(k) || (prev && PL.norm(prev.t) === 'proszę')) return false;
    let j = i + 1;
    while (words[j] && !words[j].breaks && words[j].readings.length && words[j].readings.every(r => r.pos === 'adj' || counts(r))) j++;
    const N = words[j], nouns = N && !N.breaks ? N.readings.filter(r => r.pos === 'noun' && isCase(caseIn(r))) : [], can = c => nouns.some(r => caseIn(r) === c);
    if (!nouns.length || N.readings.some(r => r.kind === 'little') || nouns.some(isTime) || /^\p{Lu}/u.test(N.t) || nouns.some(r => TITLES.test(r.word)) || /^(domu|prawa)$/.test(PL.norm(N.t))) return false;
    if (/^zdaniem$/.test(PL.norm(N.t))) return true;
    if (gov) return gov.cases.some(can);                                                                // do pani córki; but: dla pani kawa
    const around = clauseAt(words, i), saying = y => (words.indexOf(y) < i ? finite(y.readings[0]) : y.readings.some(finite) && !y.readings.some(nominal));
    if (N.readings.some(finite) && !around.some(y => y !== N && saying(y))) return false;             // Co pani myśli? Obywatele państwa płacą podatki.
    if (k !== 'pani' && !object && around.some(y => !y.readings.some(nominal) && y.readings.some(r => MOVED_BY.test(r.word || '')))) return false;      // Czeka pana operacja. Interesują pana kwiaty?
    if (k === 'państwa') return !can('GEN') || (j === i + 1 && !(prev && prev.noun));                   // and not the states: obywatele państwa
    if (k === 'pana') return true;
    if (prev && prev.readings.some(r => r.pos === 'adj' && /^f\.(NOM|GEN|DAT)$/.test(r.slot || r.key || ''))) return false;      // ta pani, starsza pani
    if (prev && prev.noun && can('GEN')) return true;                                                 // temat pani wykładu
    const V = around.find(saying), v = V && V.readings.find(finite), first = V && words.indexOf(V) < i, she = v && /^(pres|fut|cond|past)\.3sg(\.f)?$/.test(v.key || '');
    if (!V) return true;
    if (!first) return nouns.some(r => caseIn(r) === 'NOM' && !mismatch(v, r)) || (!she && !receiving(around));      // Pani dzieci lubią; but: Pani dzieci lubi?
    if (she) return can('NOM') && !(can('ACC') && PL.takesObject(v.word || '')) && !(receiving(around) && !around.some(y => y !== x && caseIn(y.readings[0]) === 'DAT'));
    return !receiving(around) || can('DAT');
  }
  const FOR_HER = /^(podobać|smakować|(prze|po)sł?(ać|yłać)|przepis(ać|ywać)|przekaz(ać|ywać)|zam(ówić|awiać)|nal(ać|ewać)|przygotować|podarować|sprzeda(ć|wać)|doręcz(yć|ać)|dostarcz(yć|ać)|wręcz(yć|ać)|zapakować|zrobić|zaparzyć|ugotować|upiec|gratulować)$/;
  // Is there a verb in it that somebody gets something from? Proszę podać pani adres is said to the lady herself.
  const receiving = around => !around.some(y => PL.norm(y.t) === 'proszę') && around.some(y => { const w = y.readings[0].word || ''; return isVerb(y.readings[0]) && (gives(w) || FOR_HER.test(w) || (PL.asksOf(w) || []).includes('DAT')); });

  // Co pani poleca? Jaki film pani ogląda? Ile pani zarabia? It is the lady who is asked, and what stands before her is the
  // object. But she may be the one it happens to: Co się pani podoba? Kto pani pomógł? Co pani jest? Coś pani podać?
  function lady(words, i) {
    const around = clauseAt(words, i), at = around.indexOf(words[i]), V = around.slice(at + 1).find(y => y.readings.some(finite));
    if (!at) return '';
    if (!V) return !around.some(y => finite(y.readings[0])) && around.slice(at + 1).some(y => y.readings.some(r => r.key === 'inf' && gives(r.word))) ? 'DAT' : '';
    if (!asksFirst(around)) return '';
    const v = V.readings.find(finite), w = v.word || '', before = around.slice(0, at).filter(y => y.readings.some(nominal) && !y.had.gov), can = c => before.some(y => y.readings.some(r => caseIn(r) === c));
    const her = gives(w) || /^(podobać|smakować)$/.test(w) || (PL.asksOf(w) || []).includes('DAT') || (w === 'być' && PL.norm(around[0].t) === 'co');
    if (!/\.3sg(\.f)?$/.test(v.key || '')) return her ? 'DAT' : '';
    if (her && !gives(w) && (can('NOM') || around.slice(at + 1).some(y => y.readings.some(r => r.pos === 'noun' && caseIn(r) === 'NOM')))) return 'DAT';      // Jak pani smakuje zupa?
    return before.every(y => !y.readings.some(r => caseIn(r) === 'NOM') || y.readings.some(r => caseIn(r) === 'ACC')) ? 'NOM' : her ? 'DAT' : '';
  }

  function score(words) {
    markSoleVerbs(words);
    // What has been said so far in this clause: the last preposition with its cases (and the one the verb
    // before it wants there), the verb and what it wants.
    let gov = null, verb = null, name = '', asks = [], be = false, none = false, negated = false, subject = false, alone = false, object = false, whom = false, given = false, who = null;
    words.forEach((x, i) => {
      const k = PL.norm(x.t), prev = x.breaks ? null : words[i - 1], nextUp = next(words, i);
      if (x.breaks) { gov = verb = who = null; name = ''; asks = []; be = none = negated = subject = alone = object = whom = given = false; }
      if (gov && hadItsWord(words, i, gov)) gov = null;
      if (gov && byItself(prev, x) && verb && !object && PL.takesObject(verb.readings[0].word || '') && x.readings.some(r => r.pos === 'noun' && caseIn(r) === (negated ? 'GEN' : 'ACC'))) gov = null;
      const counted = y => MANY.test(PL.norm(y.t)) || isNumber(y.readings[0]) || /^(mln|mld|tys|tysi(ąc|ące|ęcy)|mili(on|ard)(y|ów)?)$/.test(PL.norm(y.t));
      const many = prev && counted(prev) ? prev : prev && !prev.breaks && BETWEEN.test(PL.norm(prev.t)) && words[i - 2] && MANY.test(PL.norm(words[i - 2].t)) && !x.readings.some(counts) ? words[i - 2] : null;      // Dużo tu słoni.
      const few = prev && isFew(prev.readings[0]) ? prev : null;
      // centrum miasta. But in: nie widzę w lodówce mleka, the milk is what I don't see
      const denied = negated && !object && prev && prev.had.gov && !prev.had.gov.own.length && !!verb.readings[0].word && (none || (PL.takesObject(verb.readings[0].word) && !wantsObject(asks)));
      const N = prev && !prev.breaks && !prev.noun && words[i - 2] && words[i - 2].noun && words[i - 2].readings[0].pos === 'noun' ? words[i - 2] : null;
      // smak jego dłoni. But: po jego śmierci jego obrazy wystawiono, w większości przypadków jego odpowiedzi są dobre
      const does = nextUp && nextUp.readings[0], anew = does && !subject && (does.key === 'imps' || (finite(does) && x.readings.some(r => r.pos === 'noun' && caseIn(r) === 'NOM' && !mismatch(does, r))))
        && !words.slice(i + 2).some((y, j, rest) => y.readings.some(r => r.pos === 'noun' && caseIn(r) === 'NOM') && !rest.slice(0, j + 1).some(z => z.breaks || z.readings[0].kind === 'prep'));
      const whose = N && !anew && prev.readings[0].kind === 'little' && POSSESSIVE.test(PL.norm(prev.t));
      const past = whose ? N : N && prev.readings[0].pos === 'adj' && prev.readings[0].word !== 'ten' && !isDoing(prev.readings[0]) && prev.readings.some(a => a.pos === 'adj' && (a.slot || a.key) === `${slotFor(N.readings[0])}.${caseIn(N.readings[0])}`)
        && !(genderOf(N.readings[0]) === 'm3' && caseIn(N.readings[0]) === 'ACC' && /ego$/.test(PL.norm(prev.t))) ? N : prev;      // w życiu kulturalnym społeczeństwa
      const ofNoun = past && past.noun && !past.yours && !(/^(pan|pani)$/.test(past.readings[0].word || '') && !/^(domu|życia|śmierci)$/.test(k) && !x.readings.some(y => TITLES.test(y.word || ''))) && !denied && caseIn(past.readings[0]) !== 'DAT';
      const asOne = !!prev && !!words[i - 2] && AS_ONE.test(`${PL.norm(words[i - 2].t)} ${PL.norm(prev.t)}`);
      // czytam książkę znanego pisarza, numer mojego starszego brata: the verb has its object, so this is whose
      let owned = false;
      if (!gov && object === 'ACC' && x.readings.some(y => /ACC$/.test(y.slot || y.key || '') && x.readings.some(z => z.word === y.word && (z.slot || z.key) === (y.slot || y.key).replace('ACC', 'GEN')))) {
        let j = i - 1;
        while (j > 0 && !words[j + 1].breaks && !words[j].breaks && /ego$/.test(PL.norm(words[j].t)) && words[j].readings.some(y => y.pos === 'adj' && !isDoing(y))) j--;
        const N = words[j], n = j >= 0 && !words[j + 1].breaks ? N.readings[0] : null;
        owned = !!n && !x.readings.some(isDoing) && n.pos === 'noun' && caseIn(n) === 'ACC' && !N.had.gov && !howLong(n, words[j + 1]) && (j < i - 1 || (/ego$/.test(PL.norm(x.t)) && !!words[i + 1] && !words[i + 1].breaks && words[i + 1].readings.some(y => y.pos === 'noun' && caseIn(y) === 'GEN')));
      }
      const byWhich = prev && !prev.breaks && takesCase(words, i - 1);
      const joined = prev && AND.test(PL.norm(prev.t)) && !(prev.breaks && (PL.norm(prev.t) === 'czy' || /\)/.test(prev.gap))) && words[i - 2] && nominal(words[i - 2].readings[0]) && words[i - 2].readings[0].pos !== 'adj' ? words[i - 2] : null;
      x.had = { gov, verb, name, asks, be, none, negated, many, ofNoun };
      x.yours = yours(words, i, gov, object);
      const her = k !== 'pani' || x.yours || gov ? '' : prev && PL.norm(prev.t) === 'proszę' ? 'GEN' : lady(words, i);
      x.readings.forEach(r => {
        const c = caseIn(r), cell = r.slot || r.key || '';
        let s = { prep: 3.6, little: gov ? 1.6 : 3.6, form: 2, family: 1.6, prefixed: 1.4, guess: 0 }[r.kind] + (r.weight || 0) * 0.4 - (r.rank || 0) / 6000;
        // zajęty, śpiący, interesujący: an adjective that has an entry of its own comes before the participle of its verb.
        // But: kochany przez rodziców, został zamknięty
        const byWhom = nextUp && PL.norm(nextUp.t) === 'przez' && !words.slice(i + 2, i + 5).some(y => y.readings.some(isTime)), wasDone = verb && /^zosta(ć|wać)$/.test(verb.readings[0].word || '');
        if (/^p[pa](\.|$)/.test(r.key || '') && !byWhom && !(wasDone && caseIn(r) === 'NOM') && x.readings.some(y => y.pos === 'adj' && y.word !== r.word && !/^p[pa](\.|$)/.test(y.key || ''))) s -= 1.2;
        if (r.fixed) s += heldBy(x, nextUp) ? -6 : gov && gov.own.length ? 9 : 6;
        // spotkanie: a meeting, before "the act of meeting"; krążenie, which has an entry of its own, all the more
        if (/^vn/.test(r.key || '')) s -= x.readings.some(y => y.kind === 'form' && y.pos === 'noun' && !/^vn/.test(y.key || '') && y.slot === r.slot) ? 1 : 0.6;
        // jej mąż: her husband; widzę ją / nie widzę jej: her, a pronoun
        // na jego film: "him" would be niego there
        if (r.kind === 'little' && POSSESSIVE.test(k)) s += prev && prev.readings[0].kind === 'prep' ? 7 : nextUp && nextUp.readings.some(nominal) ? 3 : -3;
        if (nominal(r) && isCase(c)) {
          if (x.yours && c === 'GEN') s += gov ? 20 : 6;
          s += PRIOR[c] - (/^vn\.pl/.test(r.key || '') ? 1.5 : cell.startsWith('pl') ? (WISHED.test(r.word || '') ? 2 : 0.15) : 0);      // Szczęścia nie da się kupić: there is only one of it
          if (gov) {
            s += gov.cases.includes(c) || (c === 'GEN' && gov.word === 'za' && ERA.test(r.word || '')) ? 4 : -3;
            if (gov.own.length) s += gov.own.includes(c) ? 3 : 0;                                                          // Czekaj na mnie.
            else if (c === 'LOC' && gov.cases.includes('ACC') && !(verb && MOVES.test(verb.readings[0].word || ''))) s += 1.5;      // w centrum
          }
          else {
            if (c === 'LOC') s -= 4;
            // Ile kosztuje bilet? Here *ile* is the measure, not who does it
            const measured = !!verb && MEASURED.test(verb.readings[0].word || ''), doer = subject && !(measured && subject === 'ile');
            // budzą mnie dzwony: the verb has its object already, so this is who does it
            const second = whom && !subject && !joined && !ofNoun && !howLong(r, nextUp) && !counts(r) && !/^(wszyscy|sam|co|kto|nieco)$/.test(r.word || '') && x.readings.some(y => caseIn(y) === 'NOM');
            if (second && /ACC|NOM/.test(c)) s += c === 'ACC' ? -1.5 : 1;
            else if (gives(name) ? c === 'DAT' && !given && receives(x, r, nextUp, prev) : asks.includes(c) && !(negated && c === 'ACC')) s += gives(name) ? 1.8 : 2.5;
            else if (none) s += { GEN: 2.2, NOM: -1, ACC: -2 }[c] || 0;
            else if (!verb && !ofNoun && (needed(words, i) || (SERVED.test(r.word || '') && offered(words, i)))) s += { GEN: 2.2, NOM: -1, ACC: -1 }[c] || 0;
            else if (be) s += ((allThat(words, i, verb) ? { NOM: -1, ACC: 1 } : { NOM: 1, ACC: -2.5, INS: 1 })[c] || 0) + (c === 'INS' && r.pos === 'noun' && twin(r, x) && (PL.LEX[r.word] || {}).g === 'm1' ? 0.3 : 0)
              - (r.pos === 'adj' && c === 'NOM' && /^[mfn]\./.test(cell) && /\.\dpl/.test(verb.readings[0].key || '') ? 1.2 : 0);      // Zamknięte są drogi: the roads, and nothing dear
            else if (verb) s += c === 'NOM' ? (doer ? -0.6 : 0.2) : c === 'ACC' ? (negated ? -1 : wantsObject(asks) || (alone && !(doer && measured) && r.pos !== 'pron' && !howLong(r, nextUp)) ? -0.8 : 0.7) : c === 'GEN' ? (negated ? 1.3 : -0.9) : 0;
            else if (c === 'NOM' && !subject) s += 0.85;
            else if (c === 'GEN' && !prev) s -= 0.8;
            if (r.pos === 'adj' && cell === 'm.ACC' && /ego$/.test(k)) s -= 0.6;     // only before a living noun
            if (asOne && c === 'GEN' && !HIM.test(r.word || '')) s += 4;
            // ta myśl mnie przeraziła. And nothing hangs on co and kto: Co pani poleca?
            if (ofNoun && c === 'GEN' && (past === prev || r.pos === 'noun') && !/^(ja|ty|my|wy)$/.test(r.word || '') && !(r.pos === 'noun' && WHO.test(past.readings[0].word || ''))) s += 1.6;
            if (her && r.word === 'pani' && c === her) s += 3.5;
            if (ofNoun && object && c === 'ACC' && r.pos === 'noun' && !howLong(r, nextUp) && caseIn(prev.readings[0]) === 'ACC' && x.readings.some(y => y.word === r.word && caseIn(y) === 'GEN')) s -= 1;      // zrozumieli humor autora
            if (owned && c === 'ACC') s -= 1.5;
            if (owned && c === 'GEN' && !ofNoun) s += 1.6;
            // przedmioty zawierające metal: what the participle takes
            if (r.pos === 'noun' && prev && isDoing(prev.readings[0]) && !!prev.readings[0].word && PL.takesObject(prev.readings[0].word) && !wantsObject(ASKS[prev.readings[0].word] || []) && !x.readings.some(y => y.pos === 'noun' && prev.readings.some(a => a.pos === 'adj' && (a.slot || a.key) === `${slotFor(y)}.${caseIn(y)}`))) s += { ACC: 1.5, NOM: -1 }[c] || 0;
            if (r.pos !== 'adj' && byWhich && byWhich.includes(c)) s += 2.5;      // ręce pełne roboty
            if (c === 'DAT' && r.pos === 'noun' && prev && prev.noun && caseIn(prev.readings[0]) === 'DAT') s -= 1.5;      // poddany transfuzji krwi
            if (cell === 'sg.DAT' && !asks.includes('DAT') && isTime(r)) s -= 1;      // Tej nocy nie spałem: that night, not to it
            if (cell === 'pl.DAT' && !asks.includes('DAT') && !gives(name)) s -= 0.8;      // Uderzył grom: a thunderbolt, not “to the games”
            if (c === 'DAT' && /m$/.test(k) && clauseAt(words, i).some(y => /^(wz|za)broni/.test(PL.norm(y.t)))) s += 4;      // Nieupoważnionym wstęp wzbroniony: whom it is forbidden to
            // Położyłem na stole ciastka: what the verb still lacks. But: w centrum miasta
            if (ofNoun && c === 'ACC' && cell === 'pl.ACC' && prev.had.gov && verb && !object && !negated && !wantsObject(asks) && PL.takesObject(verb.readings[0].word || '') && KEEPS.test(prev.readings[0].word || '')) s += 0.6;
          }
          // Jelenie są płochliwe: the noun, if no other noun is near. But: drogi dom, ten dom jest drogi, on został oskarżony
          if (r.pos === 'adj' && r.kind === 'form' && !be && !(verb && /^(zosta(ć|wać)|wyglądać|wydawać|okazać|stać|robić|zrobić|czuć)$/.test(verb.readings[0].word || '')) && !/^(dobra|piękna)$/.test(k)
            && x.readings.some(y => y.pos === 'noun' && y.kind === 'form' && caseIn(y) === c) && !(nextUp && nextUp.readings.some(y => (y.pos === 'noun' && (cell === `${slotFor(y)}.${caseIn(y)}` || caseIn(y) === 'VOC')) || (y.pos === 'adj' && (y.slot || y.key) === cell)))) s -= /^p[pa]/.test(r.key || '') ? 1 : 0.4;
          // produkcja stali: of steel, no steady people
          if (r.pos === 'adj' && c === 'NOM' && ofNoun && !be && !gov && x.readings.some(y => y.pos === 'noun' && caseIn(y) === 'GEN') && !(nextUp && nextUp.readings.some(y => y.pos === 'noun' && caseIn(y) === 'NOM'))) s -= 0.6;
          // Znalazłam żółwia: a tortoise, not “a tortoise’s”
          if (r.pos === 'adj' && r.kind === 'form' && c === 'NOM' && !gov && !be && verb && !object && !negated && !wantsObject(asks) && PL.takesObject(verb.readings[0].word || '') && x.readings.some(y => y.pos === 'noun' && y.kind === 'form' && caseIn(y) === 'ACC') && !(nextUp && nextUp.readings.some(y => y.pos === 'noun' && cell === `${slotFor(y)}.NOM`))) s -= 1;
          if (few && r.pos !== 'pron') s += /^p[l]?\.|^v\./.test(cell) && c === caseIn(few.readings[0]) ? 3 : -1;      // dwa koła
          // Wielu myśli, że …: many people think, and not “of many thoughts”
          const they = many && /u$/.test(PL.norm(many.t)) && (many.breaks || many === words[0]) && slotFor(r) !== 'v' && x.readings.some(y => finite(y) && /3sg/.test(y.key));
          if (many && c === 'GEN' && !they) s += 3 + (/^pl?\./.test(cell) ? 0.5 : 0);
          if (x.digits && /^pl?\.GEN$/.test(cell) && fiveOn(x)) s += !gov ? 3.5 : gov.own.includes('ACC') ? 11 : gov.cases.includes('ACC') ? 8 : 3.5;
          if (r.word === 'ten' && cell === 'v.NOM' && !(nextUp && nextUp.readings.some(y => /^(pl|v)\.NOM$/.test(y.slot || y.key || '')))) s -= 4;     // ci: to you
          if (k === 'nie' && !(prev && prev.readings[0].kind === 'prep')) s -= 8;                               // "them" only right after a preposition
          if (k === 'mam' && !gov && !many && !few) s -= 6;                                                       // I have, hardly ever “of mums”
          // Drogi panie; Panie, co pan robi? But: panie i panowie, te panie
          if (k === 'panie' && c === 'VOC' && r.word === 'pan') s += (!prev && !nextUp && words.length > 1) || (prev && /^(drogi|szanowny|mój|kochany|dobry|łaskawy|miły)$/.test(PL.norm(prev.t))) ? 6 : 0;
          if (k === 'państwo' && c === 'NOM' && verb && /\.3pl(\.v)?$/.test(verb.readings[0].key || '') && !subject) s += 3;       // Przeczytaliby państwo …?
          // zapraszam państwa: you; jednoczy państwa Europy: the states
          if (k === 'państwa' && cell === 'sg.ACC') s += verb && (/\.1/.test(verb.readings[0].key || '') || /^((za|prze)?pr(osić|aszać)|(po)?witać|(po)?żegnać|(po)?informować|(za|o)?prowadzić|obsłu(żyć|giwać)|zachęca[ćj]|(za|s)?pytać)$/.test(verb.readings[0].word || '')) && !(nextUp && nextUp.readings.some(y => /^p\.ACC$/.test(y.slot || y.key || ''))) ? 1 : -1;
          // Za późno ci to mówię: to you. These people come first, or before their noun: ci ludzie
          if (k === 'ci' && r.word === 'ten' && prev && !AND.test(PL.norm(prev.t)) && !(nextUp && (/^(dwaj|trzej|czterej|obaj|sami)$/.test(PL.norm(nextUp.t)) || nextUp.readings.some(y => caseIn(y) === 'NOM' && (y.pos === 'noun' ? slotFor(y) === 'v' : /^v\./.test(y.slot || y.key || '')))))) s -= 5;
          if (k === 'mamy' && nextUp && /^prze(rąba|chlapa|sra|jeba)ne$/.test(PL.norm(nextUp.t))) s -= 6;         // we are in trouble
          if (k === 'mamy' && !gov && !none && !ofNoun) s -= prev && PL.norm(prev.t) === 'nie' ? 6 : nextUp && PL.norm(nextUp.t) === 'nie' ? 0 : 1.5;      // we have, more often than “of Mum”; but: Mamy nie ma
          if (gov && HIM.test(r.word || '') && k[0] !== 'n') s -= 8;                                           // na jego film: “him” would be niego there
          // psów i ludzi; o miłości i nienawiści: the preposition is meant for both
          const both = joined && joined.had.gov && (r.pos !== 'pron' || joined.readings[0].pos === 'pron') && !(nextUp && PL.norm(nextUp.t) === joined.had.gov.word);      // czas na mówienie i czas na …
          if (joined && r.pos !== 'adj' && c === caseIn(joined.readings[0])) s += !both ? 1.5 : c === 'LOC' ? 8 : 4;
          if (c === 'NOM' && prev && PL.norm(prev.t) === 'jak' && r.pos === 'noun') s += 1;                      // jak gnój na polu
          if (prev && PL.norm(prev.t) === 'jako') s += c === (object || 'NOM') ? 1.5 : 0;         // sprzedani jako niewolnicy; traktuję go jako przyjaciela
          if (k === 'boże' && r.word === 'bóg') s += 4.6;                                                       // Boże, jaki wstyd! But: Boże Narodzenie, which agree() puts right
          if (cell === 'sg.VOC' && nextUp && nextUp.readings.every(y => /VOC|LOC/.test(caseIn(y)))) s += 5;     // panie doktorze
          if (r.word === 'wszystko' && c === 'INS' && !gov && !asks.includes('INS')) s -= 1;                    // wszystkim: to everybody
          if (r.word === 'metr' && /^sg\.(GEN|INS|LOC)$/.test(cell) && !many && !(prev && HALF.test(PL.norm(prev.t))) && !(nextUp && /^(kwadrat|sześcien|nad|pod)/.test(PL.norm(nextUp.t)))) s -= 1.2;      // blisko metra
          const passive = verb && /^(być|zosta(ć|wać))$/.test(verb.readings[0].word || '');
          // To gra dla dzieci, To gra planszowa: a game. But: To gra ważną rolę
          if (r.pos === 'noun' && c === 'NOM' && !gov && prev && !x.breaks && prev.starts && PL.norm(prev.t) === 'to' && x.readings.some(finite) && (!nextUp || PL.norm(nextUp.t) === 'dla' || nextUp.readings.some(y => y.pos === 'adj' && (y.slot || y.key) === `${slotFor(r)}.NOM`))) s += 2.5;
          if (onlyPlural(r) && !x.readings.some(y => isVerb(y) || (passive && y.pos === 'adj'))) s += x.readings.some(y => y.word !== r.word && y.pos === 'noun' && y.slot === r.slot && !/^\p{Lu}/u.test(y.word)) ? 1.6 : 0.6;       // lody: ice cream, not pieces of ice
          // Tom to fizyk: a physicist, not “of physics”
          if (/^(NOM|GEN)$/.test(c) && r.pos === 'noun' && !gov && !verb && prev && PL.norm(prev.t) === 'to' && x.readings.every(y => y.pos === 'noun') && x.readings.some(y => y.word !== r.word) && words[i - 2] && !prev.breaks && words[i - 2].noun && caseIn(words[i - 2].readings[0]) === 'NOM') s += c === 'NOM' ? 1 : -1;
          if (k === 'nią' && c === 'ACC' && !gov) s -= 4;                                                       // with her; “her” is ją
          if (r.word === 'ono' && c === 'ACC') s -= 0.3;                                                        // je: them, more often than it
          if (verb && c === 'NOM' && !(joined && caseIn(joined.readings[0]) === 'NOM')) s -= mismatch(verb.readings[0], r);
        }
        if (x.noVerb && finite(r)) s -= 3;
        if (k === 'zdecydowanie' && nominal(r)) s += prev && (/^(moje|twoje|swoje|nasze|wasze|jego|jej|ich)$/.test(PL.norm(prev.t)) || (prev.readings[0].pos === 'adj' && prev.readings[0].word !== 'ten')) ? 4 : -5;      // To zdecydowanie zły pomysł: by far
        if (isVerb(r)) s += x.must && finite(r) ? 12 : (gov ? -3 : verb || r.key === 'inf' ? 0.2 : 1.2) + (x.soleVerb && x.soleVerb(r) ? (prev && !verb && prev.had.gov && nominal(prev.readings[0]) ? 4 : 2.1) : 0)      // Na stole stała zupa.
          + (x.soleVerb && x.soleVerb(r) && who && !verb && /^past\.3/.test(r.key || '') && r.key.slice(6, 8) === (who.slot || who.key || '').slice(0, 2) && !mismatch(r, who) ? 0.5 : 0);      // Członkowie plemienia osiedli tu: no housing estates
        if (isVerb(r) && nextUp && PL.norm(nextUp.t) === 'się') s += 2;
        if (finite(r) && verb && verb.readings[0].key === r.key && prev && AND.test(PL.norm(prev.t))) s += 1.5;      // siedzi i gada: no reptile
        if (/^imp\./.test(r.key || '') && prev && !x.breaks) {
          if (verb && verb.readings[0].key === r.key && AND.test(PL.norm(prev.t))) s += 1.5;      // Zakryj oczy i podstaw dłoń: no foundations
          if (prev.readings.some(a => a.pos === 'adj' && x.readings.some(n => n.pos === 'noun' && `${slotFor(n)}.${caseIn(n)}` === (a.slot || a.key)))) s -= 2;      // jaka myśl: a thought
        }
        if (/^past\.3/.test(r.key || '') && verb && verb.readings[0].word === 'być' && verb.readings[0].key.startsWith('fut') && verb.readings[0].key.endsWith(r.key.slice(6, 8))) s += 6;      // będzie żył: no veins
        if (k === 'mieć' && /^imp/.test(r.key || '')) s -= 6;      // to have, no order to sweep
        // Nie płacz! Nie myśl o tym: an order, where nothing else in the clause is a verb. But: nie śmiech, a płacz
        if (r.key === 'imp.2sg' && prev && !x.breaks && PL.norm(prev.t) === 'nie' && !(words[i - 2] && !prev.breaks && PL.norm(words[i - 2].t) === 'to') && !verb && x.readings.some(n => n.pos === 'noun' && caseIn(n) === 'NOM')
          && !clauseAt(words, i).some(y => y !== x && y.readings.some(q => finite(q) || q.key === 'inf')) && !(nextUp && /^(a|ale|lecz|tylko)$/.test(PL.norm(nextUp.t)))) s += 2;
        if (k === 'trzecie' && isVerb(r)) s -= 3;      // the third, hardly ever “you rub”
        if (r.word === 'zwyknąć' && !infinitiveAfter(words, i)) s -= 8;      // zwykły dzień; but: zwykł mawiać
        if (r.key === 'inf' && verb && MODAL.test(verb.readings[0].word || '')) s += 2;      // nie mogę odkryć
        if (/^(przepraszam|dziękuję)$/.test(k)) s += (r.kind === 'little') === politeness(words, i) ? 2.5 : -2.5;
        if (k === 'proszę') s += (r.kind === 'little') === !(nextUp && (ASKED_FOR.test(PL.norm(nextUp.t)) || (/^(pana|panią|państwa)$/.test(PL.norm(nextUp.t)) && words[i + 2] && PL.norm(words[i + 2].t) === 'o'))) ? 3 : -3;      // please; but proszę o ciszę, proszę cię
        // powieść: a novel, unless there is a się somewhere to make it a success; powódź: a flood
        if ((/ się$/.test(r.word) || /^\(się\)/.test(r.m || '')) && isVerb(r) && x.readings.some(y => !isVerb(y)) && !clauseAt(words, i).some(y => PL.norm(y.t) === 'się')) s -= 6;
        // Jest ciepło, ubierz się ciepło: warm, warmly. The warmth has to do something, or something is done to it.
        if (k === 'ciepło' && r.pos === 'noun' && (!gov || gov.word === 'za') && !(prev && !x.breaks && prev.readings.some(a => a.pos === 'adj' && caseIn(a) === c))) {
          const near = clauseAt(words, i), after = near.slice(near.indexOf(x) + 1);
          const does = !verb && after.find(y => y.readings.some(finite)), said = /^(być|robić|zrobić|wydawać)$/;
          const taken = near.some(y => (after.includes(y) ? /^(się|mnie|cię|go|ją|nas|was|je)$/ : /^(się|mnie|cię|ciebie|go|jego|ją|nas|was|ich|je)$/).test(PL.norm(y.t)));
          s += (verb ? PL.takesObject(verb.readings[0].word || '') && !said.test(verb.readings[0].word) && !taken : does ? !said.test(does.readings[0].word || '') : after.some(y => PL.norm(y.t) === 'to')) ? 0.4 : gov ? -8 : -1.5;
        }
        // "of dams", "plagues" and "to Annie" have to be asked for; otherwise these are there, at once and nor
        if (r.pos === 'noun' && (!gov || (k === 'gorąco' && gov.word === 'za')) && (MOSTLY.test(k) || (k === 'potem' && !prev)) && !(prev && !x.breaks && (counts(prev.readings[0]) || (prev.readings[0].pos === 'adj' && caseIn(prev.readings[0]) === caseIn(r))))) s -= gov ? 6 : 3;
        // Nie odważył się wyjść, nie mam ochoty wyjść: to go out, hardly “of exits”. But: nie ma wyjść, liczba wyjść, szukam przejść
        if (cell === 'pl.GEN' && /ć$/.test(k) && !gov && !many && !few && !(x.digits && fiveOn(x)) && (!ofNoun || TO_DO.test(prev.readings[0].word || '')) && x.readings.some(y => y.key === 'inf')) s -= none || (asks.includes('GEN') && !/^(potrzebować|bać|(na)?uczyć|od(mówić|mawiać)|za(bronić|braniać|kazać|kazywać))( się)?$/.test(name)) ? 1.5 : 4;
        if (k === 'je' && finite(r) && nextUp && nextUp.readings[0].key === 'inf') s -= 4;      // je realizować: them
        if (/^pp/.test(r.key || '') && c === 'NOM' && verb && /^zosta(ć|wać)$/.test(verb.readings[0].word || '')) s += 0.6;      // został oskarżony: was accused, no defendant yet
        // stało się: happened; stało: stood
        if (/ się$/.test(r.word) && x.readings.some(y => y.key === r.key && isVerb(y) && !/ się$/.test(y.word))) s += sieBy(words, i) || onlySie(words, i) ? 2.5 : -6;
        // On się myli: he is wrong. The other reading, they washed, is not about him, and myć has no meaning of its own with się
        if (finite(r) && !verb && x.readings.some(y => finite(y) && y.word !== r.word)) {
          if (who) s -= mismatch(r, who);
          if (sieBy(words, i) && !PL.bySie(r.m).sie && x.readings.some(y => finite(y) && y.word !== r.word && PL.bySie(y.m).sie)) s -= 0.5;
        }
        if (finite(r) && verb && verb.readings[0].key !== 'inf' && !words.slice(words.indexOf(verb) + 1, i).some(y => JOINS.test(PL.norm(y.t)))) s -= 2;      // Przypraw zupę solą
        // Łódź and łódź: a small letter is no city, a capital inside the sentence hardly a boat
        if (r.word && /^\p{Lu}/u.test(r.word)) s += /^\p{Lu}/u.test(x.t) ? (prev ? 2 : 0.4) : x.readings.some(o => o.sure && o.word && !/^\p{Lu}/u.test(o.word)) ? -6 : -3;      // idę is hardly Ida
        // stolica Polska: with a capital it is the country, unless the words before or after it say it is part of a name: Poczta Polska
        if (r.pos === 'adj' && prev && !x.breaks && /^\p{Lu}/u.test(x.t) && !/^\p{Lu}/u.test(prev.t) && !(nextUp && /^\p{Lu}/u.test(nextUp.t)) && x.readings.some(y => y.sure && /^\p{Lu}/u.test(y.word || ''))) s -= 6;
        if (r.word && ((prev && TOGETHER[`${PL.norm(prev.t)} ${k}`] === r.word) || (nextUp && TOGETHER[`${k} ${PL.norm(nextUp.t)}`] === r.word))) s += 3;      // na liście: the list, not a letter; staw czoła: no pond
        if (r.word === 'były' && (x.soleVerb || (prev && (PL.norm(prev.t) === 'to' || /^(noun|pron)$/.test(prev.readings[0].pos))))) s -= 8;                       // "was", unless another verb leaves room for "former"
        if (r.kind === 'prep') s += nextUp && !(x.readings.some(y => y.pos === 'noun' || y.kind === 'little') && nextUp.readings.every(y => y.kind === 'prep')) ? 0.5 : -2;      // Narysował koło za pomocą kompasu. Dzięki za pomoc!
        if (r.key === 'inf' && verb && !gov && WITH_INF.test(verb.readings[0].word || '') && (!object || /uczyć$/.test(verb.readings[0].word))) s += 5;      // chcę wyjść: no exits; nauczę cię piec
        if (r.key === 'inf' && verb && !gov && verb.readings[0].word === 'dać' && /3sg/.test(verb.readings[0].key || '') && words.slice(Math.max(0, i - 5), i).some(y => PL.norm(y.t) === 'się')) s += 5;      // nie da się przejść
        if (r.key === 'inf' && prev && /^(jak|gdzie|dokąd|kiedy|czy|czym)$/.test(PL.norm(prev.t)) && !finite(x.readings[0])) s += 3;      // jak piec ciasto: how to
        if (r.key === 'po') s += prev && PL.norm(prev.t) === 'po' ? 7.5 : -6;
        if (r.near && counts(r) && ((prev && counts(prev.readings[0])) || (nextUp && caseIn(nextUp.readings[0]) === 'GEN'))) s += 2;      // dwadzieścia pięc lat: not to bake
        // Dzieci nie jedą warzyw: of two verbs that may be meant, the one that takes what comes next
        if (r.near && finite(r) && !PL.takesObject(r.word) && x.readings.some(y => y.near && y.word !== r.word) && nextUp && nextUp.readings.some(y => y.pos === 'noun' && caseIn(y) === (prev && PL.norm(prev.t) === 'nie' ? 'GEN' : 'ACC') && !isTime(y))) s -= 1;
        r.score = s;
      });
      rank(x);
      const best = x.readings[0];
      // od ponad pięciu lat: more than; the preposition before it goes on asking
      if (best.kind === 'prep' && best.word === 'ponad' && nextUp && (nextUp.digits || counts(nextUp.readings[0]))) best.over = true;
      else if (best.kind === 'prep') {
        // ochota na, zadowolony z: the word right before it may want it, or else the verb
        const near = prev && nominal(prev.readings[0]) ? listedAs(words, i - 1, prev.readings[0]) : '', own = ownCases(ASKS[near] || [], best.word);
        const usual = Object.keys(best.cases).filter(c => c !== 'GEN' || best.word !== 'za');      // za komuny: only with such words, see ERA
        gov = { word: best.word, cases: usual, ...(own.length ? { own, by: prev, name: near } : { own: ownCases(asks, best.word), by: verb, name }) };
      }
      else if (isVerb(best)) {
        negated = (!!prev && PL.norm(prev.t) === 'nie') || (negated && !!verb && best.key === 'inf');
        be = best.word === 'być';
        none = negated && /^(mieć pres\.3sg|być past\.3sg\.n|być fut\.3sg)$/.test(`${best.word} ${best.key}`);      // nie ma, nie było, nie będzie
        name = listedAs(words, i, best);
        asks = ASKS[name] || [];
        // ustał wiatr, ułamał się ząb: no object, so the subject. But: muszę to zrobić
        const lent = best.key === 'inf' && !!verb && /^(u?dać|dawać)$/.test(verb.readings[0].word || '');      // da się złapać dwie sroki
        alone = !!best.word && (!PL.takesObject(best.word) || (sieBy(words, i) && !lent)) && !infinitiveAfter(words, i);
        verb = x;
        gov = null;
        object = whom = false;
        subject = lookBack(words, i, name, none, negated);
      } else if (nominal(best) && !x.yours) {
        if (!gov && /ACC|GEN/.test(caseIn(best)) && best.pos !== 'adj' && (verb || !many)) object = object || caseIn(best);
        if (!gov && caseIn(best) === 'ACC' && WHOM.test(best.word || '') && !x.readings.some(r => caseIn(r) === 'NOM')) whom = true;
        // o dwa złote tańsze: the money, and the phrase is over. But: dwa złote pierścionki
        const coins = best.word === 'złoty' && (x.digits || (!!prev && counts(prev.readings[0]))) && !(nextUp && nextUp.readings.some(y => y.pos === 'noun' && `${slotFor(y)}.${caseIn(y)}` === (best.slot || best.key)));
        if (!passes(best) || coins) { gov = null; x.noun = !counts(best) && !SELF.test(best.word || ''); }
        if (caseIn(best) === 'NOM') { subject = best.word === 'ile' ? 'ile' : true; who = (best.pos === 'noun' && !joined) || /^(on|ona|ono|kto|ktoś|nikt)$/.test(best.word || '') ? best : null; }
        if (!gov && caseIn(best) === 'DAT' && best.pos !== 'adj') given = true;
        if (best.pos === 'adj' && !gov) askedBefore(words, i, best.word);
      } else if (gov && prev && prev.readings[0].kind === 'prep' && /^(kiedy|wczoraj|przedwczoraj|dziś|dzisiaj|jutro|pojutrze|teraz|zawsze|dawna|niedawna|tam|tu|tutaj|gdzie|zewnątrz|wewnątrz|razie)$/.test(k) && !(nextUp && /^(wieczór|wieczora|rano|rana|południe|południa|popołudnie|popołudnia)$/.test(PL.norm(nextUp.t)))) gov = null;      // Od kiedy pana boli gardło?
      else if (best.fixed) { gov = null; x.noun = /^(brak)$/.test(best.fixed.of || ''); }                                                           // od razu przyjść, przy tym broń: the preposition has had its word
      else if (OPENS.test(k)) whom = false;                                                       // zapytaj ich czy coś zjedzą
    });
    agree(words);
    subjects(words);
    objects(words);
    objectFirst(words);
    doerAfter(words);
    withoutDoer(words);
    thingsNotQualities(words);
    toHer(words);
    meantBefore(words);
    // dwie paczki: the number stands in the case of its noun
    words.forEach((x, i) => {
      const r = x.readings[0], n = (isFew(r) || isNumber(r)) && words.slice(i + 1, i + 4).find((y, k, l) => y.readings[0].pos === 'noun' && !l.slice(0, k + 1).some(z => z.breaks));
      // w wieku osiemdziesięciu lat: with a thing, this form is never what one sees or has
      const does = r => caseIn(r) === 'NOM' && clauseAt(words, i).some(y => /3sg(\.n)?$/.test(y.readings[0].key || '')) && !clauseAt(words, i).some(y => y !== x && nominal(y.readings[0]) && !y.had.gov && caseIn(y.readings[0]) === 'NOM');      // Siedmiu krasnoludków miało
      const old = n && isNumber(r) && /u$/.test(PL.norm(x.t)) && /NOM|ACC/.test(caseIn(r)) && !does(r) && n.readings[0].key === 'pl.GEN' && slotFor(n.readings[0]) !== 'v' && x.readings.find(y => y.word === r.word && caseIn(y) === 'GEN');
      if (old) { old.score = r.score + 0.1; rank(x); return; }
      const same = n && (isFew(r) || /DAT|INS|LOC/.test(caseIn(n.readings[0]))) && x.readings.find(y => y.word === r.word && caseIn(y) === caseIn(n.readings[0]));
      if (same && same !== r) { same.score = r.score + 0.1; rank(x); }
    });
  }

  // Nouns that go on with an infinitive: ochota wyjść
  const TO_DO = /^(odwaga|zamiar|rada|ochota|czas|siła|prawo|sposób|szansa|okazja|możliwość|chęć|potrzeba|obowiązek|zwyczaj|pozwolenie|zgoda|pomysł|powód|zakaz|nakaz|rozkaz|nadzieja|obietnica|decyzja)$/;
  const WITH_INF = /^(chcieć|móc|musieć|powinien|woleć|umieć|potrafić|lubić|uwielbiać|zamierzać|próbować|spróbować|zacząć|zaczynać|przestać|przestawać|zdążyć|pozwolić|kazać|bać|uczyć|nauczyć|iść|pójść|pomóc|pomagać|śmieć²|obiecać|postanowić|zapomnieć)$/;
  const TELLS = /^(donosić|donieść|podawać|podać|twierdzić|mówić|pisać|informować|poinformować|pokazywać|wskazywać|wynikać|zauważyć|przewidywać|głosić|uczyć)$/;

  // After a verb that takes no object comes its subject: ustał wiatr, ułamał mi się ząb, stoi pięć książek. So it does in
  // jak donoszą gazety, and in jak mają na imię twoje dzieci.
  function subjects(words) {
    words.forEach((V, i) => {
      const v = V.readings[0];
      if (!finite(v) || !/\.3/.test(v.key) || !v.word) return;
      const opens = words.slice(0, i + 1).reverse().find(y => y.breaks || y === words[0]);
      const said = (PL.norm(opens.t) === 'jak' && TELLS.test(v.word)) || (v.word === 'mieć' && words.slice(i, i + 4).some(y => PL.norm(y.t) === 'imię'));
      const comes = COMES.test(v.word), never = said || !PL.takesObject(v.word) || sieBy(words, i), own = (NATURE.find(([verb]) => verb.test(v.word)) || [])[1];
      if ((!never && !comes && !own) || (/^(u?dać|dawać)$/.test(v.word) && infinitiveAfter(words, i))) return;      // da się złapać dwie sroki
      const cut = words.findIndex((y, k) => k > i && y.breaks), rest = words.slice(i + 1, cut < 0 ? undefined : cut);
      const from = i - words.slice(0, i + 1).reverse().findIndex(y => y.breaks), clause = words.slice(from > i ? 0 : from, i).concat(rest);
      if (clause.some(y => nominal(y.readings[0]) && caseIn(y.readings[0]) === 'NOM')) return;
      const raise = (y, r) => { r.score = y.readings[0].score + 1; rank(y); };
      const nom = y => { const b = y.readings[0]; return y.readings.find(r => r.word === b.word && r.pos === b.pos && caseIn(r) === 'NOM' && !mismatch(v, r)); };
      // Mogli przegapić pociąg: the infinitive takes it. But: Na ten bilet mogą wejść dwie osoby; może ją pokryć kurz; zaczyna się wyłaniać zarys
      const taken = clause.some(y => !y.had.gov && nominal(y.readings[0]) && caseIn(y.readings[0]) === 'ACC' && ((y.readings[0].pos === 'pron' && !counts(y.readings[0])) || words.indexOf(y) < i) && !howLong(y.readings[0])) || (!neverWithout(v) && clause.some(y => PL.norm(y.t) === 'się'));
      // Zasnął za kierownicą i miał wypadek: nor what the next verb takes
      const itsOwn = y => { const W = y.had.verb; return !W || W === V || !PL.takesObject(W.readings[0].word || '') || (W.readings[0].key === 'inf' ? taken : !finite(W.readings[0])); };
      const N = rest.find((y, k) => { const b = y.readings[0]; return !y.had.gov && !y.with && itsOwn(y) && caseIn(b) === 'ACC' && (b.pos === 'noun' || (isNumber(b) && !/^past.*[mf]$/.test(v.key))) && (howLong(b, rest[k + 1]) ? comes : never || (own && own.test(b.word))) && nom(y); });
      if (!N) return;
      raise(N, nom(N));
      rest.filter(y => y.with === N && nom(y)).forEach(y => raise(y, y.readings.find(r => r.word === y.readings[0].word && caseIn(r) === 'NOM' && (r.slot || r.key).split('.')[0] === slotFor(N.readings[0])) || nom(y)));
    });
  }

  // Co lubi jej brat? With the brother for a subject, co is what he likes.
  function objects(words) {
    words.forEach((x, i) => {
      const r = x.readings[0], acc = x.readings.find(y => y.word === r.word && caseIn(y) === 'ACC');
      if (!/^co|^nic$/.test(r.word || '') || r.pos !== 'pron' || caseIn(r) !== 'NOM' || !acc) return;
      const cut = words.findIndex((y, k) => k > i && y.breaks), rest = words.slice(i + 1, cut < 0 ? undefined : cut);
      const V = rest.find(y => finite(y.readings[0]));
      if (!V || !V.readings[0].word || !PL.takesObject(V.readings[0].word)) return;
      const doer = rest.find(y => { const n = y.readings[0]; return nominal(n) && caseIn(n) === 'NOM' && !y.readings.some(z => z.word === n.word && caseIn(z) === 'ACC'); });
      if (doer) { acc.score = r.score + 1; rank(x); }
    });
  }

  // Obiad ugotowała babcia: what looks like a subject cannot be one if the verb has another gender, or if somebody else
  // in the sentence can be nothing but the subject.
  function objectFirst(words) {
    words.forEach((V, i) => {
      const v = V.readings[0], [, num, g] = /^(?:pres|past|fut|cond)\.3(sg|pl)(?:\.(.))?/.exec(v.key || '') || [];
      if (!num || !v.word || !PL.takesObject(v.word) || sieBy(words, i)) return;
      const from = i - words.slice(0, i + 1).reverse().findIndex(y => y.breaks), end = words.findIndex((y, k) => k > i && y.breaks);
      const before = words.slice(from > i ? 0 : from, i), clause = before.concat(words.slice(i + 1, end < 0 ? undefined : end));
      const isNoun = y => y.readings[0].pos === 'noun' && !y.had.gov, sort = y => slotFor(y.readings[0]);
      const either = y => y.readings.find(r => r.word === y.readings[0].word && r.pos === 'noun' && caseIn(r) === 'ACC' && (r.key || '').split('.')[0] === (y.readings[0].key || '').split('.')[0]);
      if (clause.some(y => !y.had.gov && nominal(y.readings[0]) && caseIn(y.readings[0]) === 'ACC' && !howLong(y.readings[0]))) return;
      const could = y => caseIn(y.readings[0]) === 'NOM' && !mismatch(v, y.readings[0]) && (!g || (num === 'pl' ? sort(y) === g : sort(y) === g)) && (num === 'pl') === /^[pv]$/.test(sort(y));
      before.forEach((x, k) => {
        if (!isNoun(x) || caseIn(x.readings[0]) !== 'NOM' || !either(x) || isTime(x.readings[0])) return;
        if ([before[k - 1], before[k + 1]].some(y => y && AND.test(PL.norm(y.t)))) return;      // Pies i kot jedzą.
        const doer = clause.find(y => y !== x && isNoun(y) && could(y) && !either(y));
        if (!doer && (!g || could(x) || num === 'pl')) return;
        const acc = either(x);
        acc.score = x.readings[0].score + 1;
        rank(x);
        clause.filter(y => y.with === x).forEach(y => { const r = y.readings.find(z => z.word === y.readings[0].word && caseIn(z) === 'ACC' && (z.slot || z.key).split('.')[0] === slotFor(acc)); if (r) { r.score = y.readings[0].score + 1; rank(y); } });
      });
    });
  }

  // Staw otaczały drzewa, Samochód zatrzymało dziecko: the pond is what they stand around, so what comes after the verb and agrees with it does it.
  function doerAfter(words) {
    words.forEach((V, i) => {
      const v = V.readings[0], [, num, g] = /^(?:pres|past|fut|cond)\.3(sg|pl)(?:\.(.))?/.exec(v.key || '') || [];
      if (!num || !v.word || !PL.takesObject(v.word) || sieBy(words, i)) return;
      const clause = clauseAt(words, i), at = clause.indexOf(V), free = y => !y.had.gov && y.readings[0].pos === 'noun', is = (y, c) => caseIn(y.readings[0]) === c;
      // Terry Tate wpisywała odpowiedź: a name that does not change may be the subject; and two verbs are too many: Wbił gwóźdź i powiesił obraz
      const asked = y => free(y) && is(y, 'ACC') && y.readings[0].sure && !howLong(y.readings[0]) && !y.digits && !y.had.many && (!nom(y) || clause.some(z => z.with === y && !z.readings.some(r => caseIn(r) === 'NOM'))) && !(/^\p{Lu}/u.test(y.t) && y !== words[0] && y.readings.some(r => caseIn(r) === 'NOM')) && !(g === 'n' && num === 'sg' && /^pl/.test(y.readings[0].key || ''));
      const nom = y => y.readings.find(r => (r.word === y.readings[0].word || (g === 'v' && r.sure)) && r.pos === 'noun' && caseIn(r) === 'NOM' && (num === 'pl' ? /^pl/ : /^sg/).test(r.slot || r.key) && (!g || slotFor(r) === g));      // Dom kupili Niemcy: the Germans, not Germany
      if (!clause.slice(0, at).some(asked) || clause.some(y => y !== V && ((!y.had.gov && nominal(y.readings[0]) && is(y, 'NOM')) || finite(y.readings[0])))) return;
      const N = clause.slice(at + 1).find(y => free(y) && is(y, 'ACC') && !howLong(y.readings[0]) && nom(y));
      if (!N || clause.some(y => y.with === N && !y.readings.some(r => caseIn(r) === 'NOM'))) return;      // Toma ma czerwoną twarz
      const does = nom(N);
      does.score = N.readings[0].score + 1;
      rank(N);
      clause.filter(y => y.with === N).forEach(y => { const r = y.readings.find(z => z.word === y.readings[0].word && (z.slot || z.key) === `${slotFor(does)}.NOM`); if (r) { r.score = y.readings[0].score + 1; rank(y); } });
    });
  }

  // Bilet można kupić w automacie. Klucz proszę zostawić w recepcji: nobody is named who does it, so what stands first is the object.
  function withoutDoer(words) {
    words.forEach((V, i) => {
      if (V.readings[0].key !== 'inf' || !V.readings[0].word || !PL.takesObject(V.readings[0].word) || wantsObject(ASKS[V.readings[0].word] || []) || sieBy(words, i)) return;
      const clause = clauseAt(words, i), at = clause.findIndex(y => /^(można|trzeba|warto|wolno|należy|proszę)$/.test(PL.norm(y.t)));
      if (at < 1 || at > clause.indexOf(V) || clause.some((y, k) => finite(y.readings[0]) && k !== at && !(y.readings[0].word === 'być' && Math.abs(k - at) === 1))) return;      // można było, będzie można
      if (clause.some(y => !y.had.gov && nominal(y.readings[0]) && caseIn(y.readings[0]) === 'ACC' && !howLong(y.readings[0]))) return;
      const twinOf = y => y.readings.find(z => z.word === y.readings[0].word && caseIn(z) === 'ACC' && (z.slot || z.key).split('.')[0] === (y.readings[0].slot || y.readings[0].key).split('.')[0]);
      const x = clause.slice(0, at).find(y => !y.had.gov && nominal(y.readings[0]) && (y.readings[0].pos === 'noun' || PL.norm(y.t) === 'to') && caseIn(y.readings[0]) === 'NOM' && !isTime(y.readings[0]) && twinOf(y));
      if (!x) return;
      const own = clause.filter(y => y.with === x);
      [x, ...own].forEach(y => { const r = twinOf(y); if (r) { r.score = y.readings[0].score + 1; rank(y); } });
    });
  }

  // Jego długi wynoszą tysiąc złotych: his debts, not “long”. An adjective alone cannot be what several do.
  function thingsNotQualities(words) {
    words.forEach((x, i) => {
      const r = x.readings[0], up = next(words, i);
      if (r.pos !== 'adj' || caseIn(r) !== 'NOM' || x.had.gov || x.with || !/^m\./.test(r.slot || r.key) || (up && up.readings.some(y => nominal(y) && caseIn(y) === 'NOM' && !/^(on|kto|co)$/.test(y.word || '')))) return;
      if ([words[i - 1], words[i + 1], words[i + 2]].some(y => y && y.readings.some(z => z.pos === 'adj' && /^m\.NOM/.test(z.slot || z.key || '')))) return;      // francuski, włoski i hiszpański
      const noun = x.readings.find(y => y.pos === 'noun' && y.kind === r.kind && y.key === 'pl.NOM'), clause = clauseAt(words, i);
      if (!noun || clause.some(y => y !== x && y.readings[0].pos === 'adj' && /^m\.NOM/.test(y.readings[0].slot || y.readings[0].key || '')) || !clause.some(y => /^(pres|fut)\.3pl|^(past|cond)\.3pl\.p/.test(y.readings[0].key || '')) || clause.some(y => y !== x && !y.had.gov && nominal(y.readings[0]) && caseIn(y.readings[0]) === 'NOM' && /^(pl|p|v)/.test(y.readings[0].slot || y.readings[0].key || ''))) return;
      noun.score = r.score + 1;
      rank(x);
    });
  }

  const rank = x => x.readings.sort((a, b) => b.score - a.score);

  // An adjective and the noun beside it stand in the same case, number and gender.
  const SLOT = { m1: 'm', m2: 'm', m3: 'm', f: 'f', n: 'n' };
  // Daj jej książkę: give her a book. Znam jej brata: her brother. Daj mi jej numer: somebody else gets it.
  const GIVES = /^((od|po|wy|prze|roz|za)?da(ć|wać)|przekaz(ać|ywać)|(po)?darować|(za)?ofiarować|kup(ić|ować)|przyn(ieść|osić)|(wy|po|prze)(słać|syłać)|pożycz(yć|ać)|(po|wy|u)?kaz(ać|ywać)|(o|od|prze|pod)?powi(edzieć|adać)|mówić|wyjaśni(ć|ać)|(wy)?tłumaczyć|(za)?proponować|polec(ić|ać)|(do|po)?radzić|obiec(ać|ywać)|zostawi(ć|ać)|wręcz(yć|ać)|zwr(ócić|acać)|(u)?kraść|zab(rać|ierać)|załatwi(ć|ać)|wybacz(yć|ać)|(z)?robić|(u)?gotować|życzyć|przypomnieć)$/;
  function toHer(words) {
    words.forEach((x, i) => {
      if (PL.norm(x.t) !== 'jej' || x.had.gov) return;
      const from = i - words.slice(0, i + 1).reverse().findIndex(y => y.breaks), end = words.findIndex((y, k) => k > i && y.breaks);
      const before = words.slice(from > i ? 0 : from, i), after = words.slice(i + 1, end < 0 ? undefined : end), her = x.readings.find(r => r.word === 'ona' && caseIn(r) === 'DAT');
      const gives = y => !!y && isVerb(y.readings[0]) && GIVES.test(y.readings[0].word || ''), taken = y => y !== x && nominal(y.readings[0]) && caseIn(y.readings[0]) === 'DAT';
      const what = after.find(y => nominal(y.readings[0]) && y.readings[0].pos !== 'adj'), said = before.filter(y => isVerb(y.readings[0])).pop();
      if (!her || !what || what.had.gov || !(gives(said) || gives(after[0])) || before.concat(after).some(taken) || !(caseIn(what.readings[0]) === 'ACC' || (x.had.negated && caseIn(what.readings[0]) === 'GEN')) || (after[0] && AND.test(PL.norm(after[0].t)))) return;
      her.score = x.readings[0].score + 1;
      rank(x);
    });
  }

  // Kupiłam buty, ale nie umiem w nich chodzić: of two pronouns that look the same, the one that fits the last noun it could stand for.
  const STANDS_FOR = { m: 'on', n: 'ono', v: 'oni', p: 'one' };
  function meantBefore(words) {
    words.forEach((x, i) => {
      const r = x.readings[0], same = r.pos === 'pron' && /^(on|ono|oni|one)$/.test(r.word || '') ? x.readings.filter(y => y.pos === 'pron' && /^(on|ono|oni|one)$/.test(y.word || '') && caseIn(y) === caseIn(r)) : [];
      if (same.length < 2) return;
      for (let j = i - 1, apart = x.breaks; j >= 0 && j > i - 25; j--) {
        const n = words[j].readings[0];
        if (!apart) { apart = words[j].breaks || JOINS.test(PL.norm(words[j].t)); continue; }      // not in its own clause: Znam to miasto lepiej od niego
        // Nie mam pojęcia, co się z nim stało; na twoim miejscu nie rozmawiałbym z nim: him all the same
        if (r.word === 'on' && (words[j].had.gov || words[j].had.ofNoun || /^vn/.test(n.key || '') || /[nc]ie$/.test(n.word || ''))) continue;
        const fits = n.sure && n.pos === 'noun' && !isTime(n) && same.find(y => y.word === STANDS_FOR[slotFor(n)]);
        if (!fits) continue;
        if (fits !== r) { fits.score = r.score + 0.1; rank(x); }
        return;
      }
    });
  }

  const genderOf = n => (PL.LEX[n.word] || {}).g || 'n';      // a noun of action has none of its own
  const slotFor = n => { const [num] = (n.slot || n.key).split('.'), g = genderOf(n); return num === 'sg' ? SLOT[g] : !n.things && PL.LEX[n.word] && PL.menOf(PL.LEX[n.word]) ? 'v' : 'p'; };
  // na błędach innych, w oczach dorosłych: of other people, of the adults
  const AS_PEOPLE = /^(inny|wszyscy|dorosły|mądry|chory|zmarły|umarły|starszy|biedny|bogaty|niewidomy|głuchy|niewinny|głodny|bezdomny)$/;
  function agree(words) {
    const isAdj = r => r.pos === 'adj' && !!(r.slot || r.key), isNoun = r => r.pos === 'noun';
    // uczniowie piszący egzamin, dziecko jedzące jabłko: what comes after belongs to the doing, not to the word that does it
    const doesIt = i => {
      let k = i + 1;
      while (words[k] && !words[k].breaks && PL.norm(words[k].t) !== 'to' && words[k].readings.some(isAdj) && !words[k].readings.some(isNoun)) k++;      // jedzące czerwone jabłko
      const a = words[i].readings[0], N = words[i - 1], M = words[k];
      return !!N && !!M && !M.breaks && !words[i].breaks && a.key && /^pa/.test(a.key) && PL.takesObject(a.word) && M.readings.some(n => isNoun(n) && caseIn(n) === 'ACC') && N.readings.some(n => isNoun(n) && words[i].readings.some(r => isAdj(r) && (r.slot || r.key) === `${slotFor(n)}.${caseIn(n)}`));
    };
    // na łasce srogiej burzy: an adjective with a noun after it belongs there
    const goesOn = i => { const M = next(words, i); return !!M && !takesCase(words, i) && !doesIt(i) && M.readings.some(n => isNoun(n) && words[i].readings.some(a => isAdj(a) && (a.slot || a.key) === `${slotFor(n)}.${caseIn(n)}`)); };
    // Siostra przyszła. Przyszła wiosna: the noun has done it, unless something before both belongs to the noun (moja przyszła żona)
    // or they are no sentence (osoba dorosła).
    const does = (N, A, i, at) => {
      if (N.had.gov || !A.readings.some(r => A.soleVerb(r) && LOOKS.test(r.key) && N.readings.some(n => isNoun(n) && caseIn(n) === 'NOM' && slotFor(n) === (/f$/.test(r.key) ? 'f' : 'v')))) return false;
      const lead = Math.min(i, at), B = lead && !words[lead].breaks ? words[lead - 1] : null;
      if (words.length === 2 && !A.mark && !N.mark) return false;
      return at > i || !B || !(/^(jej|jego|ich)$/.test(PL.norm(B.t)) || B.readings.some(r => isAdj(r) && /^[fv]\.NOM$/.test(r.slot || r.key) && A.readings.some(a => isAdj(a) && (a.slot || a.key) === (r.slot || r.key))));
    };
    // znajomość prawa, granica dobra i zła: behind a noun this is “of the law”, unless the noun has a left and a right
    const ofLaw = i => i > 0 && !words[i].breaks && /^(prawa|dobra|zła)$/.test(PL.norm(words[i].t)) && words[i - 1].readings.some(isNoun) && !words[i - 1].readings.some(r => /^(strona|ręka|noga|dłoń|stopa|połowa|kieszeń|nerka|półkula)$/.test(r.word));
    words.forEach((N, i) => {
      if (N.must || !N.readings.some(isNoun)) return;
      // the adjectives before it, past other adjectives and numbers (moje dwie młodsze siostry), and one after it
      const near = [];
      const itself = j => j > 1 && !words[j - 1].breaks && PL.norm(words[j - 1].t) === 'się' && words[j - 2].readings.some(isDoing);      // zbliżającą się burzę
      const ends = j => j < i && /^cał/.test(PL.norm(words[j].t)) && !/^(ten|mój|twój|swój|nasz|wasz)$/.test(words[j - 1].readings[0].word || '');      // był chory | cały dzień
      for (let j = i; j > 0 && !words[j].breaks && !ends(j) && (words[j - 1].readings.some(isAdj) || counts(words[j - 1].readings[0]) || itself(j)); j--) if (words[j - 1].readings.some(isAdj)) near.push(words[j - 1]);
      if (words[i + 1] && !words[i + 1].breaks && words[i + 1].readings.some(isAdj) && !goesOn(i + 1) && !ofLaw(i + 1) && !(PL.norm(words[i + 1].t) === 'to' && words[i + 2] && !words[i + 2].breaks && words[i + 2].readings.some(r => r.key === 'inf'))) near.push(words[i + 1]);      // not: w stanie | to zrobić
      near.forEach(A => {
        // Widzowie śmiali się: nobody bold; dostaną dużą zniżkę: they will get, no participle
        const at = words.indexOf(A), asks = at < i ? takesCase(words, at) : null;
        if (asks && N.readings.some(n => isNoun(n) && asks.includes(caseIn(n)))) return;
        if (at < i && A.with && doesIt(at)) {
          const its = N.readings.find(n => isNoun(n) && caseIn(n) === 'ACC' && n.word === N.readings[0].word);
          if (its && caseIn(N.readings[0]) === 'NOM') {
            its.score = N.readings[0].score + 1;
            rank(N);
            near.forEach(y => { const r = y.with === N && y.readings.find(z => isAdj(z) && z.word === y.readings[0].word && (z.slot || z.key) === `${slotFor(its)}.ACC`); if (r) { r.score = y.readings[0].score + 1; rank(y); } });
          }
          return;
        }
        if (A.soleVerb && isVerb(A.readings[0]) && at && !A.breaks && words[at - 1].had.gov) return;      // Przed nami stała śmiejąca się dziewczyna.
        if (words[at + 1] && !words[at + 1].breaks && PL.norm(words[at + 1].t) === 'się' && A.readings.some(r => finite(r) && r.word && withSie(r))) return;      // Metoda okazała się dobra: not the imposing one
        if (A.soleVerb && does(N, A, i, at)) return;
        if (A.soleVerb && A.readings.some(A.soleVerb) && (sieBy(words, words.indexOf(A)) || A.readings.filter(isAdj).every(r => DECLINED.test(r.key)))) return;
        let best = null;
        A.readings.filter(isAdj).forEach(a => N.readings.filter(isNoun).forEach(n => {
          const [slot, c] = (a.slot || a.key).split('.'), s = a.score + n.score;
          if (slot === 'm' && c === 'ACC' && /ego$/.test(PL.norm(A.t)) !== /^m[12]$/.test(genderOf(n))) return;      // mojego brata, but mój dom
          if (slot === 'p' && c === 'LOC' && at > i && AS_PEOPLE.test(a.word || '')) return;
          if (c === caseIn(n) && slot === slotFor(n) && (!best || s > best.s)) best = { a, n, s };
        }));
        if (!best) return;
        A.with = N;
        // w szkole średniej: it has no preposition of its own, but that of its noun, so it is neither “of” nor what the verb asks for
        if (caseIn(best.a) === 'LOC' && !A.had.gov && N.had.gov) best.a.score = Math.max(best.a.score + 9, A.readings[0].score + 1);
        else best.a.score += 5;
        best.n.score += 5;
        best.a.paired = true;
        rank(A);
        rank(N);
      });
    });
    // Domy są stare: the adjective after być goes with the subject.
    words.forEach((x, i) => {
      if (!x.had.be || x.with || !x.readings.some(isAdj) || ofLaw(i)) return;
      const from = i - words.slice(0, i + 1).reverse().findIndex(y => y.breaks);
      const S = words.slice(from > i ? 0 : from, i).find(y => isNoun(y.readings[0]) && caseIn(y.readings[0]) === 'NOM');
      const many = /pl/.test(x.had.verb.readings[0].key || ''), slot = S ? slotFor(S.readings[0]) : null;
      x.readings.filter(isAdj).forEach(a => { const [t, c] = (a.slot || a.key).split('.'); if (c === 'NOM') a.score += t === slot ? 2 : !slot && /[pv]/.test(t) === many ? 1 : 0; });
      rank(x);
    });
    // pewna kobieta: a certain woman. Jestem pewna, kobieta pewna siebie: sure.
    words.forEach((x, i) => {
      const is = w => x.readings.some(r => r.word === w), top = x.readings[0];
      if (!is('pewny') || !is('pewien')) return;
      const N = x.with && x.with.readings[0], after = next(words, i);
      const some = N || (after && after.readings.some(r => isAdj(r) && (r.slot || r.key) === (top.slot || top.key)));      // pewnego wielkiego męża stanu
      const sure = !some || PL.norm((words[i + 1] || x).t) === 'siebie' || (N && /^(śmierć|zwycięstwo|wygrana|porażka|klęska|zguba|sukces|zysk)$/.test(N.word));
      const best = x.readings.find(r => r.word === (sure ? 'pewny' : 'pewien') && (r.slot || r.key) === (top.slot || top.key));
      if (best && best !== top) { best.score = top.score + 1; rank(x); }
    });
    // Zrobił to sam: he, not what he did
    words.forEach((x, i) => {
      const top = x.readings[0], himself = /^sam[ei]?$/.test(PL.norm(x.t)) && top.word === 'sam' && caseIn(top) === 'ACC' && !x.with && !x.had.gov
        && !(words[i - 1] && !x.breaks && words[i - 1].readings[0].pos === 'adj' && caseIn(words[i - 1].readings[0]) === 'ACC' && (words[i - 1].readings[0].slot || words[i - 1].readings[0].key) === (top.slot || top.key));
      const best = himself && x.readings.find(r => r.word === 'sam' && caseIn(r) === 'NOM');
      if (best) { best.score = top.score + 1; rank(x); }
    });
  }

  /* ── Why is it in that case? ──
     x.asked says who asked for it, x.after which word that was, x.eg what the ending stands for:
     szukam pracy → verb, szukam, "after szukam"; nie mam czasu → not, "after nie"; jest lekarzem → be, "as". */

  function askers(words) {
    words.forEach((x, i) => {
      const r = x.readings[0], c = caseIn(r), h = x.had, prev = x.breaks ? null : words[i - 1];
      x.toJest = c === 'NOM' && h.be && words.slice(Math.max(0, i - 4), i).some(y => PL.norm(y.t) === 'to');      // To jest dom.
      if (isCounted(x) && !x.asked) { Object.assign(x, { asked: 'many', after: /\d[\d ]*$/.exec(x.gap)[0], eg: '' }); return; }
      if (!nominal(r) || !isCase(c) || x.asked || h.gov) return;
      const set = (asked, word, eg) => Object.assign(x, { asked, after: word ? word.t : null, eg: eg || '' });
      // The adjective before it was asked first: szukam dobrego lekarza.
      const lead = prev && prev.readings[0].pos === 'adj' && caseIn(prev.readings[0]) === c ? prev : null;
      if (lead) { if (lead.asked) Object.assign(x, { asked: lead.asked, after: lead.after, eg: lead.eg }); return; }
      if (prev && x.with === prev) { if (prev.asked) Object.assign(x, { asked: prev.asked, after: prev.after, eg: prev.eg }); return; }      // językami obcymi
      if (x.asker) set('verb', x.asker, c === 'DAT' ? '' : `with ${x.asker.t}`);      // Czego się boisz?
      else if (c === 'GEN' && h.many) set('many', h.many);
      else if (c === 'GEN' && x.denied) set(x.denied.how, x.denied.by, x.denied.how === 'none' ? 'none' : 'after nie');
      else if (c === 'GEN' && h.negated && h.asks.includes('ACC') && !gives(h.name) && !h.ofNoun) set('not', h.verb, 'after nie');      // Nie chcę kawy.
      else if (c === 'GEN' && h.ofNoun && FRAME[h.name] !== 'kogoś czegoś') set('of');                              // but: uczyć siostrę matematyki
      else if (c !== 'ACC' && h.asks.includes(c)) set('verb', h.verb, c === 'DAT' ? '' : `after ${h.verb.t}`);
      else if (prev && prev.readings[0].pos === 'adj' && c !== 'ACC' && (ASKS[listedAs(words, i - 1, prev.readings[0])] || []).includes(c)) set('verb', prev, `after ${prev.t}`);      // pełen ludzi
      else if (h.be && c === 'INS') set('be', h.verb, 'as');
      else if (h.none && c === 'GEN') set('none', h.verb, 'none');
      else if (h.negated && c === 'GEN') set('not', h.verb, 'after nie');
    });
  }

  // za duży, za późno: "too"
  const SIZE = /^(duży|mały|wielki|drogi|tani|trudny|łatwy|ciężki|lekki|wysoki|niski|długi|krótki|szeroki|wąski|gruby|cienki|gorący|zimny|głośny|cichy|stary|młody|późny|wczesny|szybki|wolny|słodki|słony|ostry|mocny|słaby)$/;
  function tooMuch(words, i) {
    const x = words[i], r = x.readings[0], after = next(words, i), { gov, verb, be } = x.had;
    if (PL.norm(x.t) === 'blisko') return !(after && (after.digits || counts(after.readings[0])));      // but: za blisko dwa tygodnie
    if (x.breaks) return false;
    if (r.pos === 'adj' && ((gov && gov.word === 'za' && gov.own.length && verb && !be) || !x.readings.some(y => caseIn(y) === 'NOM') || !PL.lexOf(r.word) || counts(r) || /^(ten|tamten|taki|inny|cały|sam|mój|twój|swój|nasz|wasz|czyj|czyjś|jego|jej|ich|jeden|który|jaki|jakiś|każdy|to)$/.test(r.word))) return false;      // Dziękuję za taka pomoc
    if (after && after.readings[0].pos === 'noun' && caseIn(after.readings[0]) === caseIn(r)) {
      // To za duża kwota, Za mała ta sala: nothing here could be behind it or paid for. To jest za duży dom: that is said of a size
      const only = c => !x.readings.some(y => c.includes(caseIn(y))), P = words[i - 2];
      return (!verb || be) && !after.readings.some(isTime) && (only(['ACC', 'INS']) || (SIZE.test(r.word) && !!P && !words[i - 1].breaks && /^(to|jest|są|był|była|było|były|nie)$/.test(PL.norm(P.t))));
    }
    return r.pos === 'adj' ? true : r.kind === 'little' && /[oe]$/.test(x.t) && !/^(to|tyle|ile|tego|jego|nie|także|tamto)$/.test(PL.norm(x.t));
  }

  // Co za pech! Co to za hałas?: what a …, what sort of …. The noun is in the nominative, as if there were no za.
  // But Co za to chcesz?, Co za nim stoi?, Co za rok będziemy robić?
  function sortOf(words, i) {
    let j = i;
    while (j > 0 && !words[j].breaks && (j === i || /^(to|jest|są|był|była|było|były|byli|będzie|będą)$/.test(PL.norm(words[j].t)))) j--;
    const x = words[i + 1], says = words.slice(i + 2).some(y => /^(pres|past|fut)/.test(y.readings[0].key || ''));
    if (j === i || words[j + 1].breaks || PL.norm(words[j].t) !== 'co' || !x || x.breaks) return false;
    if (x.readings[0].kind === 'guess') return !says;
    return x.readings.some(r => caseIn(r) === 'NOM' && /^(noun|adj)$/.test(r.pos) && !/^(ten|tamten)$/.test(r.word)) && !(says && x.readings.some(isTime));
  }

  // o ósmej, przed szóstą: an hour, unless a noun follows that the number describes (o drugiej żonie).
  const HOUR = { o: 'at', na: 'by, for', do: 'until', od: 'from', po: 'after', przed: 'before', około: 'around', koło: 'around', między: 'between', za: 'in' };
  const ORDINAL = /^(pierwszy|drugi|trzeci|czwarty|piąty|szósty|siódmy|ósmy|dziewiąty|dziesiąty|(jede|dwu|trzy|czter|pięt|szes|siedem|osiem|dziewięt)nasty|dwudziesty)$/;
  function hourAfter(words, i) {
    const x = words[i + 1], hour = x && !x.breaks && x.readings.find(r => ORDINAL.test(r.word || '') && /^f\./.test(r.slot || r.key || ''));
    if (!hour) return false;
    for (let j = i + 2; j < words.length && !words[j].breaks; j++) {
      const n = words[j].readings.filter(r => r.pos === 'adj' || r.pos === 'noun');
      if (n.some(r => r.word === 'godzina')) return true;
      if (n.some(r => caseIn(r) === caseIn(hour) && (r.pos === 'noun' ? (PL.LEX[r.word] || {}).g === 'f' : !ORDINAL.test(r.word) && /^f\./.test(r.slot || r.key || '')))) return false;
      if (!n.some(r => ORDINAL.test(r.word))) return true;
    }
    return true;
  }

  // w piątek, za dwa dni, przez godzinę: with a word of time some prepositions say something else than with a place.
  const AT_TIME = {
    w: { ACC: 'on' }, we: { ACC: 'on' }, na: { ACC: 'for' }, za: { ACC: 'in' }, przez: { ACC: 'for' },
    do: { GEN: 'until' }, od: { GEN: 'since' }, o: { LOC: 'at' },
  };
  const WHEN = /^(święto|styczeń|luty|marzec|kwiecień|maj|czerwiec|lipiec|sierpień|wrzesień|październik|listopad|grudzień|wiosna|lato|jesień|zima|północ|południe|świt|zmierzch|pora|kwartał|semestr|wakacje|ferie|dziś|jutra|jutro|teraz|wtedy|rano|zawsze)$/;
  // za komuny, za czasów szkolnych, za życia: with the genitive of a time, za is “in the days of”
  const ERA = /^(czas|życie|dzień|komuna|komunizm|okupacja|zabór|rząd|panowanie|kadencja|młodość)$/;
  const LASTS = /^(sekunda|minuta|godzina|kwadrans|doba|tydzień|miesiąc|rok|chwila|moment|godzinka|minutka|chwilka|sekundka|momencik)$/;
  function timeAfter(words, i, r) {
    const senses = AT_TIME[r.word];
    let noun = false;
    if (r.word === 'do' && words[i + 1] && /^(zobaczenia|widzenia|usłyszenia)$/.test(PL.norm(words[i + 1].t))) return 'until';
    for (let j = i + 1; senses && j < words.length && j < i + 5 && !words[j].breaks; j++) {
      const n = words[j].readings[0], c = caseIn(n);
      if (noun && c !== 'GEN') break;      // do końca miesiąca, but do Krakowa raz w miesiącu
      if (r.word === 'na' && /^(północ|południe)$/.test(n.word || '') && !words.some(y => /^(umówić|umawiać|przełożyć|zaplanować|planować|wyznaczyć)$/.test(y.readings[0].word || ''))) return null;      // Ptaki lecą na południe: to the south, not for noon
      if ((isTime(n) && n.word !== 'czas') || WHEN.test(n.word || '')) {
        const got = senses[r.case] || (((words[j].digits && !r.case) || n.kind === 'little') && Object.values(senses)[0]);      // od jutra
        if (got === 'on' && LASTS.test(n.word)) return 'in, within';                       // w piątek, but zrobić coś w godzinę
        const later = y => { const v = y.readings[0]; return /^fut/.test(v.key || '') || (/^pres/.test(v.key || '') && (PL.LEX[v.word] || {}).asp === 'pf'); };
        return got === 'since' && (words.slice(j + 1, j + 3).some(y => PL.norm(y.t) === 'do') || clauseAt(words, i).some(later)) ? 'from' : got;      // od środy do piątku; od jesieni będę studiować
      }
      if (!nominal(n) || n.word === 'co' || (n.pos === 'noun' && c !== 'GEN')) break;      // do dentysty co drugi dzień
      noun = noun || n.pos === 'noun';
    }
    return null;
  }

  const ASKING = /^(kto|co|jaki|który|czyj|gdzie|kiedy|jak|skąd|dokąd|ile|którędy)$/;

  // czekać na, dumny z: the preposition belongs to the word before it, and means what English puts there: wait for, proud of.
  // But chodzić po pracy, and pracować nad morzem, are only when and where.
  const PLAIN = {
    po: /^(praca|szkoła|śniadanie|obiad|kolacja|lekcja|zajęcia|spotkanie|film|koncert|mecz|trening|egzamin|studia|wakacje|urlop|święta|ślub|wojna|śmierć|powrót|południe|północ)$/,
    nad: /^(morze|ocean|bałtyk|jezioro|rzeka|staw|woda|wisła|odra)$/,
  };
  function broughtAlong(prep, n, asked) {
    // patrzył na Mary, martwić się o jutro: these show no case, but the verb has only one to give
    const { gov } = n.had, r = n.readings[0], c = asked || (gov && gov.own.length === 1 && (r.kind === 'guess' || (r.kind === 'little' && WHEN.test(r.word))) ? gov.own[0] : caseIn(r));
    if (!gov || gov.word !== prep || !gov.own.includes(c) || (PLAIN[prep] && PLAIN[prep].test(PL.norm(r.word || '')))) return null;
    const en = PL.meansWith(gov.name, `${prep} ${c}`);
    return en === '' ? `goes with ${PL.norm(gov.by.t)}` : en;
  }

  // What else stands in that case with the noun at j: the adjective behind it, and more of the same after "and":
  // w kategoriach materialnych, na mokrą i mglistą.
  function alsoHeld(words, j, c) {
    const out = [], here = k => words[k] && !words[k].breaks && nominal(words[k].readings[0]) && caseIn(words[k].readings[0]) === c;
    for (let k = j + 1; k < words.length && k < j + 8; k++) {
      if (here(k) && (words[k].with === words[k - 1] || out.includes(words[k - 1]))) out.push(words[k]);
      else if (words[k].breaks || !/^(i|oraz|lub|albo|ani)$/.test(PL.norm(words[k].t)) || !here(k + 1)) break;
      else { k++; out.push(words[k]); }
    }
    return out;
  }

  // Which meaning of the preposition: "in" before a locative, "into" before an accusative.
  function settlePrepositions(words) {
    words.forEach((x, i) => {
      const r = x.readings[0], next = words[i + 1];
      if (r.word === 'byle' && next && !next.breaks && ASKING.test((next.readings[0].word || '').normalize('NFC'))) r.m = 'any old';      // byle co, byle jaki
      if (r.kind !== 'prep') return;
      if (r.over) { r.m = 'more than'; return; }
      const f = next && next.readings[0].fixed;
      if (f && f.words[0] === r.word) { r.m = f.g[0]; return; }                                              // z daleka
      if (next && (next.readings[0].key === 'po' || (r.word === 'po' && !next.breaks && next.readings.some(y => y.pos === 'adj' && caseIn(y) === 'DAT') && /emu$/.test(PL.norm(next.t))))) {      // po polsku, po swojemu
        r.m = 'in the … way';
        return;
      }
      if (HOUR[r.word] && hourAfter(words, i)) r.hour = HOUR[r.word];
      const sort = r.word === 'za' && sortOf(words, i);
      if (sort || (r.word === 'za' && next && tooMuch(words, i + 1))) {
        r.m = sort ? 'sort of' : 'too';
        const much = !sort && MANY.test(PL.norm(next.t));      // za dużo kawy
        for (let j = i + 1; words[j] && !words[j].breaks && (j === i + 1 || (words[j].had.gov && words[j].had.gov.word === 'za')); j++) {      // Nie za krótka ta spódniczka?
          words[j].had.gov = null;
          words[j].readings.forEach(y => { if (caseIn(y) === (much ? 'GEN' : 'NOM') && (sort || !(y.pos === 'noun' && /^(gorąco|ciepło)$/.test(y.word)))) y.score += sort ? 16 : 8; });
          const N = words[j].with;      // Co za piękne kobiety!
          if (N) words[j].readings.forEach(y => { if (y.pos === 'adj' && N.readings.some(n => n.pos === 'noun' && caseIn(n) === 'NOM' && (y.slot || y.key) === `${slotFor(n)}.NOM`)) y.score += 1; });
          rank(words[j]);
        }
        return;
      }
      let own = null, held = null;      // held: the noun it stands with
      const byIt = y => Object.assign(y, { asked: 'prep', after: PL.norm(x.t), eg: `after ${PL.norm(x.t)}` });
      for (let j = i + 1; j < words.length && j < i + 6 && !words[j].breaks; j++) {
        const n = words[j].readings[0], up = words[j + 1];
        if (((n.kind === 'little' && POSSESSIVE.test(PL.norm(words[j].t))) || words[j].yours) && up && !up.breaks && up.readings.some(nominal)) continue;      // w jego domu, za pana pomoc
        // na 5 osób, za 10 minut: the preposition asks the number, and the number the noun
        const c = isCounted(words[j]) && (!r.cases.GEN || r.word === 'za') ? 'ACC' : caseIn(n);
        if (r.word === 'około' && c !== 'GEN' && (counts(n) || ORDINAL.test(n.word || ''))) break;      // około jedną trzecią powierzchni
        if (r.word === 'za' && c === 'GEN' && ERA.test(n.word)) {
          Object.assign(r, { case: c, hour: n.word === 'dzień' ? 'by' : 'in the days of' });
          Object.assign(words[j], { asked: 'prep', after: 'za', eg: 'after za', era: true });
          break;
        }
        if (nominal(n) && r.cases[c]) {
          r.case = c;
          r.m = r.cases[c];
          own = broughtAlong(r.word, words[j], c);
          if (c === caseIn(n)) byIt(words[j]);
          held = words[j];
          if (!passes(n)) { alsoHeld(words, j, c).forEach(byIt); break; }
        } else if ((n.kind === 'guess' || !nominal(n)) && j === i + 1 && (own = broughtAlong(r.word, words[j]))) break;      // patrzył na Mary
        else if (!nominal(n) && !(up && !up.breaks && /^(little|family)$/.test(n.kind) && n.word !== 'nie' && up.readings[0].pos === 'adj')) break;      // po tak długim marszu
      }
      if (held && passes(held.readings[0])) alsoHeld(words, words.indexOf(held), r.case).forEach(byIt);
      const about = r.word === 'o' && !(held && /^(północ|południe|świt|zmierzch|zmrok|pora)$/.test(held.readings[0].word));      // martwić się o jutro, mówić o świętach
      const special = r.hour || (about && own) || timeAfter(words, i, r) || own;
      Object.assign(r, { plain: !special, noun: held });      // for sense.js: nothing but the case has spoken
      r.m = special || r.m;
      if (!r.m) r.m = Object.values(r.cases).join('; ');
    });
  }

  /* ── Whole texts ── */

  // Some phrases sit inside a sentence (na pewno); the others are something to say: Na razie! is “bye for now”
  // only where nothing else belongs to it.
  const INSIDE = /^SW:(when|link|particles)$/;
  const alone = (words, i, n) => (i === 0 || words[i].breaks) && (!words[i + n] || words[i + n].breaks);

  let phraseIndex = null;
  function phrasesIn(words) {
    if (!phraseIndex) {
      phraseIndex = {};
      PL.PHRASES.forEach(p => {
        const ws = PL.norm(p.pl).split(' ');
        if (ws.length > 1 && p.rule !== 'SW:idiom') (phraseIndex[ws[0]] = phraseIndex[ws[0]] || []).push({ ws, p });
      });
      Object.values(phraseIndex).forEach(l => l.sort((a, b) => b.ws.length - a.ws.length));
    }
    const out = [];
    for (let i = 0; i < words.length; i++) {
      const hit = (phraseIndex[PL.norm(words[i].t)] || []).find(({ ws, p }) => ws.every((w, k) => words[i + k] && PL.norm(words[i + k].t) === w) && (INSIDE.test(p.rule) || alone(words, i, ws.length)));
      if (hit) { out.push({ from: words[i], to: words[i + hit.ws.length - 1], phrase: hit.p }); i += hit.ws.length - 1; }
    }
    return out;
  }

  // Words and what stands between them. The dot of an abbreviation (np., ul., m.in.) belongs to it and ends no sentence.
  const NTH = '\\d+-?(?:go|ego|tego|szego|giego|ciego|mu|emu|ty|ta|te|tej|ej|ą|tą|my|ma|ci|cia|cie|szy|sza|sze|szej|gi|ga|gie|giej|tym|ym|szym|gim|cim|tych|ych|tka|tki|tkę)(?!\\p{L})';      // 25go, 5-ty
  const TOKEN = new RegExp(`m\\.in(?!\\p{L})|${NTH}|[\\p{L}\\p{M}]+(?:-[\\p{L}\\p{M}]+)*|(?:(?!(?<!\\d)${NTH})[^\\p{L}\\p{M}])+`, 'gu');
  function tokenize(text) {
    const out = [];
    (String(text).normalize('NFC').match(TOKEN) || []).forEach(t => {
      const last = out[out.length - 1];
      if (t[0] === '.' && last && SHORT.has(PL.norm(last.t))) { last.dot = '.'; t = t.slice(1); }
      if (t) out.push({ t });
    });
    return out;
  }

  function analyze(text) {
    const tokens = tokenize(text);
    const words = [];
    let gap = '';
    tokens.forEach(x => {
      if (!/\p{L}/u.test(x.t) || /^\d/.test(x.t) || /^(?!li$|il$)[ivxl]{2,}$/i.test(x.t)) { gap += x.t; if (words.length) words[words.length - 1].behind = gap; return; }      // XIX wiek, 25go grudnia
      x.name = /^\p{Lu}/u.test(x.t) && words.length > 0 && !/[.!?…\n]/.test(gap);
      x.readings = readingsOf(x.t, x.name);
      x.name = x.name && !x.readings[0].sure && !x.readings[0].made && !x.readings[0].near;
      x.breaks = /[.,;:!?…()"„”\n/–—]| -|- /.test(gap);
      x.digits = /\d/.test(gap);      // 10 lat
      x.starts = !words.length || /[.!?…\n„"]/.test(gap);
      x.anew = !words.length || /[.!?…\n]/.test(gap);      // the same without the quotation marks
      x.gap = gap.trim();
      gap = '';
      words.push(x);
    });
    // ?, ! or . : what the sentence around the word ends in
    for (let i = tokens.length - 1, mark = ''; i >= 0; i--) if (tokens[i].readings) tokens[i].mark = mark; else mark = (/[.!?…]/.exec(tokens[i].t) || [/\n/.test(tokens[i].t) ? '' : mark])[0];
    // poważnym, ogólnoświatowym problemem: two adjectives of one noun, no new clause
    words.forEach((x, i) => {
      const N = x.gap === ',' && i && !x.readings.some(r => r.word === 'który') && words.slice(i).find(y => !y.readings.some(r => r.pos === 'adj'));
      const cells = y => y.readings.filter(r => r.pos === 'adj').map(r => r.slot || r.key);
      if (N && !words.slice(i + 1, words.indexOf(N) + 1).some(y => y.breaks) && N.readings.some(r => r.pos === 'noun') && cells(words[i - 1]).some(c => cells(x).includes(c))) x.breaks = false;
    });
    markClauses(words);
    exclaims(words);
    wishes(words);
    const frozen = markFixed(words);
    score(words);
    PL.relate(words);
    theMore(words);
    reflexives(words);
    settlePrepositions(words);
    askers(words);
    PL.senses(words);
    PL.joints(words);
    const phrases = phrasesIn(words);
    frozen.forEach(({ e, i }) => {
      const [from, to] = [words[i], words[i + e.words.length - 1]];
      if (e.m && (!e.g || to.readings[0].fixed) && !phrases.some(p => words.indexOf(p.from) <= i && words.indexOf(p.to) >= i)) phrases.push({ from, to, phrase: { pl: e.words.join(' '), en: e.m, of: e.of } });
    });
    PL.expressions(words).forEach(e => { if (!phrases.some(p => p.from === e.from && !p.words)) phrases.push(e); });
    return { tokens, phrases: phrases.sort((a, b) => words.indexOf(a.from) - words.indexOf(b.from)) };
  }

  // O nie! O rany! O Boże!: oh. But: Chodzi o nie.
  // Jaką kawę …? Z kim …?
  const asksFirst = clause => clause.slice(0, clause[0].readings[0].kind === 'prep' ? 2 : 1).some(y => ASKING.test(y.readings[0].word || PL.norm(y.t)));

  // Przepraszam, nie mam czasu: sorry. Bardzo dziękuję! But: Zawsze przepraszam. Dziękuję ci za pomoc.
  const POLITELY = /^(bardzo|najmocniej|serdecznie|ślicznie|pięknie|uprzejmie|ogromnie|strasznie|ale|i|a|o|oj|no|również|też)$/;
  function politeness(words, i) {
    const around = clauseAt(words, i), at = around.indexOf(words[i]), next = around.slice(at + 1).filter(y => !POLITELY.test(PL.norm(y.t)))[0];
    return around.slice(0, at).every(y => POLITELY.test(PL.norm(y.t))) && (!next || /^(czy|gdzie|kiedy|jak|która|którędy|ile|co|kto|nie|że)$/.test(PL.norm(next.t)));
  }

  function exclaims(words) {
    words.forEach((x, i) => {
      const N = words[i + 1], after = words[i + 2];
      if (PL.norm(x.t) !== 'o' || !(x.breaks || !i) || !N || N.breaks || (after && !after.breaks)) return;
      const k = PL.norm(N.t);
      if (!/[!…]/.test(N.mark || '') && !/^(boże|jezu|matko|mamo|rany|ludzie)$/.test(k)) return;
      const called = N.readings.filter(r => caseIn(r) === 'VOC' && r.pos === 'noun');
      if (/^(nie|tak|proszę)$/.test(k)) N.readings = N.readings.filter(r => r.kind === 'little');
      else if (called.length) N.readings = called;
      else return;
      x.readings = [{ kind: 'little', word: 'o', m: 'oh', sure: true }];
    });
  }

  // Powodzenia! Zdrowia i szczęścia! Cierpliwości! Pomocy! A genitive that hangs on what is not said: życzę, potrzebuję.
  const WISHED = /^(powodzenie|szczęście|zdrowie|pomyślność|odwaga|cierpliwość|wytrwałość|spokój)$/, CALLED = /^(pomoc|ratunek)$/;
  function wishes(words) {
    words.forEach((x, i) => {
      if (!(x.starts || !i)) return;
      const end = words.findIndex((y, k) => k > i && y.starts), said = words.slice(i, end < 0 ? undefined : end);
      if (said.some(y => y.readings.length && y.readings.every(r => /^(pres|past|fut|cond|imp|inf)/.test(r.key || '')))) return;
      for (const y of said) {
        const of = y.readings.filter(r => (r.key === 'sg.GEN' && (WISHED.test(r.word) || CALLED.test(r.word))) || (r.word === 'smaczny' && (r.slot || r.key) === 'n.GEN' && said.length === 1));
        if (of.length) Object.assign(y, { readings: of, asked: CALLED.test(of[0].word) ? 'call' : 'wish', after: null, eg: '' });
        else if (!/^(i|oraz|dużo|wiele)$/.test(PL.norm(y.t))) return;
      }
    });
  }

  // Does the word take się: bać się, uczyć (się)?
  const withSie = r => !!(PL.LEX[`${r.word} się`] || PL.MEMBER[`${r.word} się`] || ASKS[`${r.word} się`]) || / się$/.test(r.word || '') || /\(się\)/.test(r.m || '');

  // A się nearby belongs to a verb: uczy się is "learns", not "teaches". Chcę się uczyć: to the verb that takes one.
  const clauseAt = (words, i) => {
    const from = i - words.slice(0, i + 1).reverse().findIndex(y => y.breaks), to = words.findIndex((y, k) => k > i && y.breaks);
    return words.slice(from > i ? 0 : from, to < 0 ? undefined : to);
  };
  const neverWithout = r => (/ się$/.test(r.word || '') && !!(PL.LEX[r.word] || !PL.LEX[bare(r.word)])) || /^\(się\)/.test(r.m || '');

  // Verbs that lend themselves to another one and never have a się of their own then: Co się może stać?
  const LENDS = /^(być|móc|musieć|powinien|umieć|potrafić|woleć|zacząć|zaczynać|przestać|przestawać|zdążyć|zamierzać|próbować|spróbować|lubić|kazać|pozwolić|skończyć|kończyć)$/;
  // … and verbs that hardly ever stand without an object, so that a się further off must be theirs as well: Udało nam się spotkać
  const ALSO = new RegExp(`^(${'spot(kać|ykać) przyzna(wa)?ć zatrzym(yw)?ać odwr(ócić|acać) rusz[ya]ć poprawi(a)?ć zbliż[ya]ć zachow(yw)?ać martwić bawić przeprowadz(i|a)ć streszczać s?kontaktować zgubić oddal[ia]ć witać zwr(ócić|acać) ożenić pobrać tłumaczyć ubrać umyć dostać przygotować położyć schować ukryć pokazać przedstawić uwolnić przenieść zapisać umówić rozebrać przebrać wykąpać opanować wydostać'.split(' ').join('|')})$`);
  const isSie = y => PL.norm(y.t) === 'się', inClause = (y, c) => !y.had.gov && nominal(y.readings[0]) && caseIn(y.readings[0]) === c;

  function reflexives(words) {
    // śmiał się comes from śmiać, nie śmiał from śmieć: a verb that is never without its się needs one in its clause,
    // and nobody nearer who has it (się zepsuła i nie działa) or who cannot do without it (nie śmiał się odezwać)
    words.forEach((x, i) => {
      const [r] = x.readings, two = isVerb(r) && x.readings.find(y => isVerb(y) && neverWithout(y) !== neverWithout(r) && r.score - y.score < 3);
      if (!two) return;
      const clause = clauseAt(words, i), me = clause.indexOf(x), far = Math.min(...clause.map((y, j) => (isSie(y) ? Math.abs(j - me) : 99))), at = clause.findIndex((y, j) => isSie(y) && Math.abs(j - me) === far);
      const its = at >= 0 && !(clause[at - 1] && clause[at - 1] !== x && /^(pa|vn)(\.|$)/.test(clause[at - 1].readings[0].key || '') && withSie(clause[at - 1].readings[0]))      // śmiejąca się dziewczyna
        && !clause.some((y, j) => y !== x && isVerb(y.readings[0]) && !(LENDS.test(y.readings[0].word) && r.key === 'inf') && y.readings[0].word !== 'być' && (Math.abs(j - at) < far || (y.readings[0].key === 'inf' && neverWithout(y.readings[0]))));
      if (neverWithout(r) ? !its : its && !withSie(r)) x.readings = [two, ...x.readings.filter(y => y !== two)];
    });
    words.forEach((x, i) => {
      if (!isSie(x)) return;
      const inside = j => words.slice(Math.min(i, j) + 1, Math.max(i, j) + 1).every(y => !y.breaks);
      const some = [i - 1, i + 1, i - 2, i + 2, i + 3].filter(j => words[j] && isVerb(words[j].readings[0])), here = some.filter(inside);
      const verbs = (here.some(j => !/^(być|mieć)$/.test(words[j].readings[0].word)) ? here : some).map(j => words[j]);      // Nie było się czym chwalić
      const tell = (V, m, does) => { V.sie = true; x.readings.unshift({ kind: 'little', word: 'się', m, does: does || null, beside: V.t, sure: true, score: 50 }); };
      // bez przykładania się, po zalogowaniu się: a noun of action keeps its się, and so does a participle: kończący się dzień. But: Pranie się suszy
      const P = words[i - 1], N = words[i + 1], act = P && !x.breaks && P.readings.find(y => /^vn(\.|$)/.test(y.key || '') && withSie(y) && caseIn(y) === caseIn(P.readings[0]));
      // skłonność do wahania się: not the noun “hesitation”. But: Przedstawienie się skończyło
      if (act && !(N && !N.breaks && isVerb(N.readings[0]) && withSie(N.readings[0]) && !(P.had.gov && neverWithout(act)))) P.readings = [act, ...P.readings.filter(y => y !== act)];
      const part = P && /^(pa|vn)(\.|$)/.exec(P.readings[0].key || ''), then = N && !N.breaks ? N.readings[0] : {};
      const sure = part && isVerb(then) && (neverWithout(P.readings[0]) || (withSie(P.readings[0]) && LENDS.test(then.word)));      // Uczenie się jest trudne
      const itsOwn = part && !x.breaks && (!isVerb(then) || sure) && (sure || part[1] === 'pa' || (P.had.gov ? !here.some(j => withSie(words[j].readings[0]) && !withSie(P.readings[0]))
        : (then.kind === 'prep' || /^(GEN|INS|DAT)$/.test(caseIn(then) || '')) && (withSie(P.readings[0]) || !clauseAt(words, i).some(y => isVerb(y.readings[0]) && withSie(y.readings[0])))));
      if (itsOwn) {
        P.readings[0].m = PL.bySie(P.readings[0].m).sie || P.readings[0].m;
        return tell(P, `goes with ${PL.norm(P.t)}`);
      }
      const ends = words.findIndex((y, k) => k > i && (y.breaks || isSie(y))), later = words.slice(i + 1, ends < 0 ? undefined : ends).find(y => isVerb(y.readings[0]) && withSie(y.readings[0]));
      const list = clauseAt(words, i), always = y => neverWithout(y.readings[0]);
      const line = (table, y) => (table[y.readings[0].word] || []).find(([when]) => when(y.readings[0], beside(list, y), y));
      // zaczyna mi się podobać: to the one that never goes without
      const lends = y => LENDS.test(y.readings[0].word) && (y.readings[0].word === 'być' ? list.some(z => z !== y && isVerb(z.readings[0]) && z.readings[0].word !== 'być') : !!verbFor(list, y));      // Zaczyna się ściemniać: nothing “begins by itself”
      const near = verbs.find(y => (y.readings[0].key !== 'inf' || TAKES[y.readings[0].word] === LET) && line(TAKES, y)) || verbs.find(always) || (later && always(later) && later)
        || verbs.find(y => !lends(y) && (withSie(y.readings[0]) || line(TURNS, y))) || later || verbs.find(y => !lends(y)) || verbs[0];
      if (!near) return;
      const r = near.readings[0], { own, sie } = PL.bySie(r.m), only = line(TAKES, near) || line(TURNS, near);
      if (only) {
        const [, m, does] = only;
        r.m = m || (does ? own : sie);
        tell(near, does ? PL.RULES[does].eg : `goes with ${PL.norm(near.t)}`, does);
      } else {
        const full = r.word && (PL.LEX[`${r.word} się`] || (PL.MEMBER[`${r.word} się`] || [])[0]), rule = sieDoes(near, words);
        r.m = rule === 'SIE:one' && own ? own : full ? full.m : sie || r.m;
        tell(near, rule === 'SIE:always' || (!rule && (full || sie)) ? `goes with ${PL.norm(near.t)}` : (rule && !(rule === 'SIE:itself' && someone(near, list)) && PL.RULES[rule].eg) || 'oneself', rule || (full || sie ? null : 'PRON:sie'));
      }
      // Boję się odezwać, Udało mi się dostać do środka: one się for two verbs, since Polish does not say it twice
      if (r.key !== 'inf') list.slice(list.indexOf(near) + 1).forEach(y => {
        const v = y.readings[0], its = PL.bySie(v.m).sie, free = !list.some(z => ['ACC', 'GEN'].some(c => inClause(z, c) && !isSie(z) && !howLong(z.readings[0])));
        const taught = /^(na|wy)?uczyć$/.test(v.word) && !list.some(z => ['ACC', 'GEN'].some(c => inClause(z, c)) && !isSie(z) && (/^m[12]$/.test((PL.LEX[z.readings[0].word] || {}).g || '') || PL.isPerson(z)));      // nauczyć się pływać; but: nauczyć psa siadać
        if (y.sie || v.key !== 'inf' || !(neverWithout(v) || taught || (its && free && !/^(dać|dawać)$/.test(r.word) && ALSO.test(v.word)))) return;
        y.sie = true;
        v.m = its || v.m;
        if (/^goes with /.test(x.readings[0].m)) x.readings[0].m += `, and with ${PL.norm(y.t)} too`;
      });
    });
    // Without a się it is the other meaning: przedstawić plan is to present it.
    words.filter(x => !x.sie).forEach(x => x.readings.forEach(r => { if (/\(się\)/.test(r.m || '') && !/ się$/.test(r.word || '')) r.m = PL.bySie(r.m).own || r.m; }));
  }

  // Nadchodzi lato | i robi się gorąco: the words of a clause that are this verb’s, where an “i” joins two of them
  function beside(list, V) {
    const v = list.indexOf(V), cut = k => AND.test(PL.norm(list[k].t)), done = part => part.some(y => finite(y.readings[0]));
    let a = v, b = v;
    while (a > 0 && !(cut(a - 1) && done(list.slice(0, a - 1)))) a--;
    while (b < list.length - 1 && !(cut(b + 1) && done(list.slice(b + 2)))) b++;
    return list.slice(a, b + 1);
  }

  // Two tables of verbs that się makes into others, but only in such company. Each line: when (its reading, the words of
  // the clause, the verb), what it means then (left out: what it always means with się; or, if the third says what się
  // does there, what it means without).
  const it3 = r => /\.3sg(\.n)?$/.test(r.key || ''), some = (list, c) => list.some(y => inClause(y, c) && !isSie(y));
  const after = (list, prep, c) => list.some(y => y.had.gov && plain(y.had.gov.word) === prep && caseIn(y.readings[0]) === c);
  const verbFor = (list, V) => list.find(y => y !== V && y.readings[0].key === 'inf');
  const things = list => list.some(y => inClause(y, 'ACC') && !isSie(y) && !howLong(y.readings[0]));
  // zimno, późno, gorąco; not tak, inaczej, często
  const stateOf = y => y.readings.some(r => (/^(little|family)$/.test(r.kind) || r.key === 'adv' || r.pos === 'adv') && !(r.word || '').includes(' ')) && /([oe]|ej)$/.test(PL.norm(y.t)) && !/^(nie|to|bo|ale|że|no|jako|inaczej|może|jeszcze|ponoć|właśnie|zawsze|zwykle|często|znowu|teraz|tylko|bardzo|dlaczego)$/.test(PL.norm(y.t));
  const MUCH = /^(wiele|dużo|mało|sporo|niewiele|tyle|ile)$/;
  const doer = list => list.some(y => inClause(y, 'NOM') && !stateOf(y) && !MUCH.test(PL.norm(y.t)));

  // Chce mi się spać, To się da zrobić, Udało mi się wstać: here the się is this verb’s, whatever the other one could do with it.
  const LET = [
    [(r, list, V) => { const W = verbFor(list, V); return W && !neverWithout(W.readings[0]) && (r.key === 'inf' || someone(V, list) || (/^past\.3sg\.[mf]/.test(r.key) && !doer(list))) && !some(list, 'DAT'); }, 'to let oneself be (dał się namówić: he let himself be talked into it)'],
    [(r, list, V) => { const W = verbFor(list, V); return W ? !neverWithout(W.readings[0]) && (it3(r) || doer(list)) : it3(r) && !doer(list) && !things(list); }, 'to be possible (to się da zrobić: it can be done)'],
  ];
  const MANAGE = [[(r, list, V) => it3(r) && (!!verbFor(list, V) || some(list, 'DAT'))]];
  const TAKES = {
    chcieć: [[(r, list) => /\.3sg/.test(r.key || '') && some(list, 'DAT'), 'to feel like it (chce mi się: I feel like it)']],
    mieć: [[(r, list, V) => !verbFor(list, V), 'to be (well, badly); to be related (to: do)']],      // Mam się uczyć: there it goes with the learning
    dać: LET, dawać: LET, udać: MANAGE, udawać: MANAGE,
    ważyć: [[(r, list, V) => !!verbFor(list, V), 'to dare (nie waż się!)']],
  };
  // Robi się zimno, Zna się na tym, Widzę się w lustrze
  const BECOME = [
    [(r, list) => it3(r) && !doer(list) && !things(list.filter(y => !stateOf(y))) && list.some(stateOf), 'to get, to become (cold, late)'],
    [(r, list) => !things(list) && list.some((y, k) => y.readings[0].pos === 'adj' && caseIn(y.readings[0]) === 'NOM' && !/^(ten|sam)$/.test(y.readings[0].word) && !(list[k + 1] && list[k + 1].readings[0].pos === 'noun')), 'to get, to become (red, fat)'],
    // Zrobił się korek. But: Jak się robi ten sos?
    [(r, list, V) => !things(list) && !after(list, 'z', 'GEN') && !list.some(y => /^(jak|kto|co|gdzie|kiedy|to)$/.test(PL.norm(y.t))) && list.slice(list.indexOf(V) + 1).some(y => inClause(y, 'NOM') && y.readings[0].pos === 'noun' && !PL.isPerson(y)), 'to form, to come about'],
  ];
  const SEE = [[(r, list) => !/pl(\.|$)/.test(r.key || '') && !after(list, 'z', 'INS') && !verbFor(list), '', 'SIE:self']];
  const TURNS = {
    robić: BECOME, zrobić: BECOME,
    znać: [[(r, list) => after(list, 'na', 'LOC'), 'to know all about, to be good (at: na)']],
    kochać: [[(r, list) => after(list, 'w', 'LOC'), 'to be in love (with: w)']],
    widzieć: SEE, zobaczyć: SEE,
    wydawać: [[(r, list) => it3(r) && !some(list, 'DAT') && list.some(y => y.had.many && caseIn(y.readings[0]) === 'GEN') && !list.some(y => y.readings[0].pos === 'adj' && caseIn(y.readings[0]) === 'NOM'), '', 'SIE:one']],      // Wydaje się dużo pieniędzy
  };

  // zatrzymaliśmy się, chłopiec się przewrócił: people do that, no door does it “by itself”
  const someone = (V, list) => /\.[12]|3pl\.v/.test(V.readings[0].key || '') || list.some(y => inClause(y, 'NOM') && ((PL.LEX[y.readings[0].word] || {}).g === 'm1' || /^(kto|on|ona)$/.test(y.readings[0].word || '')));

  // What się does beside this verb, as one of the rules about it; null where the sentence leaves it open.
  let sieVerbs = null;      // myć → [SIE:self], from the sentences and pairs of those rules
  function sieDoes(V, words) {
    const r = V.readings[0], w = bare(r.word || ''), L = PL.LEX[w], list = clauseAt(words, words.indexOf(V));
    // powinno się mówić: the helping verb shows who
    const [t, who, g] = (((r.key === 'inf' && list.map(y => y.readings[0]).find(y => LENDS.test(y.word) && (y.word !== 'być' || /^fut/.test(y.key)) && finite(y))) || r).key || '').split('.');
    if (!sieVerbs) {
      sieVerbs = {};
      PL.RULE_LIST.filter(rule => rule.about === 'się').forEach(rule => (PL.BY_RULE[rule.id] || []).filter(it => it.type === 'cloze' || it.nest === 'się').forEach(it => {
        const v = bare(it.nest === 'się' ? it.word : it.lemma), list = sieVerbs[v] = sieVerbs[v] || [];
        if (!list.includes(rule.id)) list.push(rule.id);
      }));
    }
    if (/ się$/.test(r.word) || (L && /^\(się\)/.test(L.m))) return 'SIE:always';
    const does = sieVerbs[w] || (L && (sieVerbs[bare(L.pair || '')] || sieVerbs[L.base])) || [], own = does.find(id => id !== 'SIE:one');
    const means = PL.bySie((L || {}).m).sie || !!PL.LEX[`${w} się`];
    // mówi się, pisało się: he or it, and nobody there who could be meant. Listy pisało się piórem: they did not write it
    const it = who === '3sg' && (!g || g === 'n') && t !== 'imp', many = y => /^(pl|p|v)\./.test(y.readings[0].slot || y.readings[0].key || '');
    const named = y => inClause(y, 'NOM') && !(it && many(y)) && !(y.readings[0].pos === 'adj' && (list[list.indexOf(y) + 1] || y).readings[0].pos === 'noun') && !(does.includes('SIE:one') && /^(to|co)$/.test(PL.norm(y.t))) && !MUCH.test(PL.norm(y.t));      // Jak to się pisze? Wiele się buduje
    const called = y => y.name || (/^\p{Lu}/u.test(y.readings[0].word || '') && /\bname\b/.test((PL.LEX[y.readings[0].word] || {}).m || ''));      // Mary, Tom
    const thing = y => y.readings[0].pos === 'noun' && !!PL.LEX[y.readings[0].word] && !called(y) && !PL.isPerson(y) && !howLong(y.readings[0]);
    const together = list.some((y, k) => y.had.gov && plain(y.had.gov.word) === 'z' && caseIn(y.readings[0]) === 'INS' && !thing(y) && !(y.readings[0].pos === 'adj' && list[k + 1] && list[k + 1].had.gov));      // z nim; not: z pełną buzią
    if ((/pl$/.test(who || '') || r.key === 'inf') && list.some(y => /^(wzajemnie|nawzajem)$/.test(PL.norm(y.t)))) return 'SIE:each';
    if (it && means && !/GEN/.test(typeof means === 'string' ? means : '') && !(ASKS[`${w} się`] || []).some(c => isCase(c)) && !list.some(y => named(y) && !(PL.onlyPeople(w) && thing(y)))) {
      // Kupuje się wodę, Nie rzuca się pereł przed wieprze: here is what it is done to. Jak się obsługuje komputer? No computer serves itself
      const nie = list.slice(0, list.indexOf(V)).some(y => PL.norm(y.t) === 'nie');
      if (list.some(y => (inClause(y, 'ACC') && !isSie(y) && !howLong(y.readings[0]) && !(y.had.many && PL.isPerson(y))) || (nie && inClause(y, 'GEN') && !y.had.ofNoun && thing(y)) || (PL.onlyPeople(w) && !y.had.gov && thing(y) && /^(NOM|GEN)$/.test(caseIn(y.readings[0]))))) return 'SIE:one';
    }
    // uda się, chce mi się: the verb means something of its own with się, and nothing happens by itself
    if (!own && !does.includes('SIE:one') && means) return null;
    if (it && !list.some(named) && (!own || own === 'SIE:each' || does.includes('SIE:one')) && !together) return L && L.asp === 'pf' && r.key !== 'inf' ? 'SIE:itself' : 'SIE:one';      // zrobiło się zimno
    if (own === 'SIE:each' && !/pl$/.test(who || '') && !together) return null;
    // Zupa się robi, Szklanka się stłukła: a thing does nothing to itself
    if (!own && /^3/.test(who || '') && list.some(y => named(y) && thing(y) && !/^m2/.test((PL.LEX[y.readings[0].word] || {}).g || ''))) return it && L && (L.asp === 'impf' || r.key === 'inf') ? 'SIE:one' : 'SIE:itself';
    // Tom i Mary się nie znoszą
    if (!own && who === '3pl' && list.some((y, k) => PL.norm(y.t) === 'i' && [k - 1, k + 1].every(j => list[j] && called(list[j])))) return 'SIE:each';
    return own || null;
  }

  // Im dalej, tym gorzej: the further, the worse. Tym lepiej: so much the better.
  const MORE = /^(?!.*(?:raczej|inaczej|trzej|czterej|swej|ojej|wyżej$))..+ej$/;
  function theMore(words) {
    words.forEach((x, i) => {
      const w = PL.norm(x.t), next = words[i + 1], before = words[i - 1];
      const first = !before || x.breaks || /^(i|a|że|bo|ale)$/.test(PL.norm(before.t));      // but: Daj im więcej czasu
      if (!next || next.breaks || !(w === 'im' ? first : w === 'tym' && (first || before.readings[0].kind !== 'prep'))) return;
      if (next.readings.some(r => (PL.LEX[r.word] || {}).compOf || (/^(little|family)$/.test(r.kind) && MORE.test(r.word)))) x.readings.unshift({ kind: 'little', word: w, m: 'the', sure: true, score: 50 });
    });
  }

  // The parts of a word in this reading, each with its meaning here.
  function partsOf(x, r = x.readings[0]) {
    if (r.parts) return r.parts;
    if (r.whole) return [{ t: x.t, r: 'root', g: PL.gloss1(r.m) }];      // wolno: one is allowed, and nothing slow in it
    if (r.typed) {      // the same number of letters, so the cuts fall in the same places
      let i = 0;
      return partsOf({ ...x, t: r.typed }, { ...r, typed: null }).map(p => { i += p.t.length; return { ...p, t: x.t.slice(i - p.t.length, i) }; });
    }
    const linked = r.kind === 'little' && LINKED[PL.norm(x.t)];
    if (linked) return [{ t: x.t.slice(0, linked.t.length), r: 'root', g: r.link || linked.g }, { t: x.t.slice(linked.t.length), r: 'end', g: linked.who }];
    if (r.kind === 'little' && !x.dot) {      // szybk|o, szczegól|n|ie, gdzie|ś
      const k = PL.norm(x.t), mem = (PL.MEMBER[k] || [])[0], built = !mem && PL.wordRow(k);
      const ps = mem ? PL.parts(k, { nest: mem.nest, member: mem.i, lemma: k }) : built && PL.wordParts(built);
      if (ps) { let i = 0; return ps.map(p => { i += p.t.length; return { ...p, t: x.t.slice(i - p.t.length, i) }; }); }
    }
    if (r.kind === 'prep' || r.kind === 'little') return [{ t: x.t + (x.dot || ''), r: 'root', g: PL.gloss1(r.m) }];
    if (r.kind === 'prefixed') {
      const rest = PL.parts(x.t.slice(r.prefix.length), { lemma: r.base, key: r.key });
      return [{ t: x.t.slice(0, r.prefix.length), r: 'pfx', g: PL.AFFIX[`${r.prefix}-`] || '' }, ...rest];
    }
    const root = ps => (x.root ? ps.map(p => (p.r === 'root' ? { ...p, g: x.root } : p)) : ps);      // whose, his own: see joints.js
    return root(PL.parts(x.t, { lemma: r.word, key: r.key, said: r.m, eg: x.eg || '', moved: x.moved, held: !!(x.had && x.had.gov), ...(r.member ? { nest: r.member.nest, member: r.member.i } : {}) }));
  }

  Object.assign(PL, {
    analyze, readingParts: partsOf, LITTLE, PREP, TITLES, isMotion: w => MOVES.test(w || ''),
    // What kind of reading is it? For what else looks at texts (why.js, proof.js).
    is: { nominal, verb: isVerb, finite, passes, counts, number: isNumber, caseOf: caseIn, time: isTime, slotOf: slotFor },
    prepositions: map => Object.assign(PREP, map),
    little: map => Object.assign(LITTLE, map),
    afterVerb: map => Object.entries(map).forEach(([w, s]) => { const [of, m] = s.split(' | '); AFTER_VERB[w] = { of, m }; }),
    AFTER_VERB, shortOf: lemma => Object.keys(AFTER_VERB).find(w => AFTER_VERB[w].of === lemma) || '',
    abbreviations: map => { Object.assign(LITTLE, map); Object.keys(map).forEach(w => SHORT.add(w)); },
    linking: map => Object.entries(map).forEach(([t, m]) => Object.entries(PAST).forEach(([end, who]) => {
      LITTLE[t + end] = `${PL.gloss1(m)} ${who}`;
      LINKED[t + end] = { t, g: PL.gloss1(m), who };
    })),
    // Two words that settle each other's meaning: { 'na liście': 'lista' }
    together: map => Object.assign(TOGETHER, map),
    // Frozen expressions: { 'z daleka': 'from | far | from afar | daleki' }, a meaning for each word, then the whole, then
    // the word it comes from. Where all the words stand there as usual, the whole is enough: { 'w górę': 'up, upwards' }
    fixed: map => Object.entries(map).forEach(([pl, def]) => {
      const words = pl.split(' '), d = def.split('|').map(t => t.trim());
      const e = d.length > 1 ? { words, g: d.slice(0, words.length), m: d[words.length], of: d[words.length + 1] } : { words, g: null, m: d[0] };
      (FIXED[words[0]] = FIXED[words[0]] || []).push(e);
      FIXED[words[0]].sort((a, b) => b.words.length - a.words.length);
    }),
    // What a word brings along (data/governs.js): ['GEN', 'o ACC'] for bać się; the English for its preposition; two partners at once; a note
    asksOf: w => ASKS[w] || [],
    meansWith: (w, asked) => { const [prep, c] = asked.split(' '); return MEANS[`${w} ${plain(prep)} ${c}`]; },
    frameOf: w => FRAME[w] || null,
    companyNote: w => NOTE[w] || '',
    governs: map => Object.entries(map).forEach(([what, lists]) => Object.entries(typeof lists === 'string' ? { usual: lists } : lists).forEach(([en, list]) => list.split(',').map(w => w.trim()).forEach(w => {
      const asks = ASKS[w] = ASKS[w] || [];
      if (/^(kog|kom)/.test(what)) FRAME[w] = what;
      what.split(' ').map(t => SOMEBODY[t]).filter(Boolean).concat(/\p{Lu}+$/u.test(what) ? [what] : []).forEach(c => { if (!asks.includes(c)) asks.push(c); });
      if (en !== 'usual') MEANS[`${w} ${what}`] = en === 'nothing' ? '' : en;
    }))),
    companyNotes: map => Object.entries(map).forEach(([list, note]) => list.split(',').forEach(w => { NOTE[w.trim()] = note; })),
  });
})();
