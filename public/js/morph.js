/* ═══════════════════════════════════════════════════════════════
   morph.js — Takes Polish words apart

     PL.parts('przepisywałabym', { lemma: 'przepisywać', key: 'cond.1sg.f' })
       → prze|pis|ywa|ł|a|by|m
         through · write · keep …ing · past · she · would · I

   Every part is { t: text, r: role, g: gloss }. The texts always add
   back up to the word (tests check this for the whole lexicon).
   Roles:  pfx prefix · root · sfx word-building suffix ·
           link joining vowel · end inflection (person, case, tense)

   Endings follow the pattern tables: a softening "i" belongs to the
   stem (kobieci-e, roki-em, mówi-ę), not to the ending.

   Depends on: PL (core.js); uses PL.keysOf / NEST / MEMBER at run
   time, i.e. after PL.compile().
   Adds to PL: parts(), wordParts(), segParts(), gloss1(), senseIn(), glossIn(), eachSense(), meantIn(), begins(), inSense(), bySense(), stampOf(), prefixAt(), PREFIX_FAMILY
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const bare = w => w.replace(/ się$/, '');

  /* ── Comparing stems ──
     Used to choose between possible cuts: the stem that looks most like the dictionary stem wins. */

  function distance(a, b) {
    a = a.toLowerCase(); b = b.toLowerCase();
    let row = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const next = [i];
      for (let j = 1; j <= b.length; j++) {
        const same = a[i - 1] === b[j - 1] ? 0 : PL.stripDiacritics(a[i - 1]) === PL.stripDiacritics(b[j - 1]) ? 0.4 : 1;
        next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + same);
      }
      row = next;
    }
    return row[b.length];
  }

  // Cut `form` into [stem, ending]: of the endings that fit, the one leaving the stem closest to `ref`.
  // `noZero`: how much to hold against "no ending" (plural forms nearly always have one).
  function cut(form, endings, ref, noZero = 0) {
    let best = null;
    endings.forEach(e => {
      if (!form.endsWith(e) || form.length <= e.length) return;
      const stem = form.slice(0, form.length - e.length);
      const cost = distance(stem, ref) - e.length * 0.01 + (e ? 0 : noZero);   // on a tie, the longer ending
      if (!best || cost < best.cost) best = { cost, stem, end: e };
    });
    return best ? [best.stem, best.end] : [form, ''];
  }

  /* ── Nouns and adjectives ── */

  const NOUN_END = {
    'sg.NOM': ['', 'a', 'o', 'e', 'ę', 'i', 'y', 'um'],
    'sg.GEN': ['a', 'u', 'y', 'i', 'ego', 'ej', 'um'],
    'sg.DAT': ['owi', 'u', 'e', 'y', 'i', 'emu', 'ej', 'um'],
    'sg.ACC': ['', 'a', 'ę', 'ą', 'o', 'e', 'i', 'y', 'ego', 'um'],
    'sg.INS': ['em', 'ą', 'ym', 'im', 'um'],
    'sg.LOC': ['e', 'u', 'y', 'i', 'ym', 'im', 'ej', 'um'],
    'sg.VOC': ['', 'e', 'u', 'o', 'y', 'i', 'a', 'ę', 'um'],
    'pl.NOM': ['y', 'i', 'e', 'owie', 'a'],
    'pl.GEN': ['', 'ów', 'y', 'i', 'ych', 'ich', 'u'],
    'pl.DAT': ['om', 'ym', 'im'],
    'pl.ACC': ['', 'y', 'i', 'e', 'a', 'ów', 'ych', 'ich', 'u'],
    'pl.INS': ['ami', 'mi', 'ymi', 'imi', 'oma', 'yma'],
    'pl.LOC': ['ach', 'ech', 'ych', 'ich'],
    'pl.VOC': ['y', 'i', 'e', 'owie', 'a'],
  };
  const ADJ_END = ['', 'y', 'i', 'a', 'e', 'ą', 'ę', 'ego', 'emu', 'ej', 'ym', 'im', 'ych', 'ich', 'ymi', 'imi'];

  // The dictionary form without its ending: kaw(a), okn(o), dom, now(y).
  function nounStem(numbered, g) {
    const lemma = PL.unnumbered(numbered);
    if (/um$/.test(lemma)) return lemma.slice(0, -2);
    if (g === 'n' || g === 'f' || /a$/.test(lemma)) return lemma.replace(/[aoeęiy]$/, '');
    if (g === 'pt') return lemma.replace(/[yaei]$/, '');
    return lemma;
  }
  const adjStem = lemma => {
    const own = /^(tam|ow)?(t)en$|^((?:nie)?jed)en$|^([mts]w?)ój$/.exec(lemma);      // t|ego, tamt|ej, jedn|o, moj|a
    return !own ? lemma.replace(/[yi]$/, '') : own[2] ? (own[1] || '') + own[2] : own[3] ? `${own[3]}n` : `${own[4]}oj`;
  };

  /* ── Verbs ──
     The vowel before the ending stays with the stem, so one small set of endings serves every
     verb: czyta-m, czyta-sz, czyta, czyta-my, czyta-cie, czytaj-ą; mówi-ę, mówi-sz …
     The past tense and "być" share another: czytał-a-m, czytał-a-ś; jeste-m, jeste-ś. */

  const PRES_END = { '1sg': ['m', 'ę'], '2sg': ['sz', 'ś'], '3sg': [''], '1pl': ['śmy', 'my'], '2pl': ['ście', 'cie'], '3pl': ['ą'] };
  const PAST_TAIL = {
    '1sg.m': ['ł', 'e', 'm'], '2sg.m': ['ł', 'e', 'ś'], '3sg.m': ['ł'],
    '1sg.f': ['ł', 'a', 'm'], '2sg.f': ['ł', 'a', 'ś'], '3sg.f': ['ł', 'a'], '3sg.n': ['ł', 'o'], '1sg.n': ['ł', 'o', 'm'], '2sg.n': ['ł', 'o', 'ś'],
    '1pl.v': ['l', 'i', 'śmy'], '2pl.v': ['l', 'i', 'ście'], '3pl.v': ['l', 'i'],
    '1pl.p': ['ł', 'y', 'śmy'], '2pl.p': ['ł', 'y', 'ście'], '3pl.p': ['ł', 'y'],
  };
  const COND_TAIL = {
    '1sg.m': ['ł', 'by', 'm'], '2sg.m': ['ł', 'by', 'ś'], '3sg.m': ['ł', 'by'],
    '1sg.f': ['ł', 'a', 'by', 'm'], '2sg.f': ['ł', 'a', 'by', 'ś'], '3sg.f': ['ł', 'a', 'by'], '3sg.n': ['ł', 'o', 'by'], '1sg.n': ['ł', 'o', 'by', 'm'], '2sg.n': ['ł', 'o', 'by', 'ś'],
    '1pl.v': ['l', 'i', 'by', 'śmy'], '2pl.v': ['l', 'i', 'by', 'ście'], '3pl.v': ['l', 'i', 'by'],
    '1pl.p': ['ł', 'y', 'by', 'śmy'], '2pl.p': ['ł', 'y', 'by', 'ście'], '3pl.p': ['ł', 'y', 'by'],
  };
  // "men": a group with at least one man in it
  const TAIL_GLOSS = { m: 'I', ś: 'you', śmy: 'we', ście: 'you all', by: 'would', a: 'she', e: 'he', o: 'it', i: 'men', y: 'no men' };
  const WHO = { '1sg': 'I', '2sg': 'you', '3sg': 'he, she, it', '1pl': 'we', '2pl': 'you all', '3pl': 'they' };
  const WHO_WILL = { '1sg': 'I’ll', '2sg': 'you’ll', '3sg': 'he, she, it will', '1pl': 'we’ll', '2pl': 'you’ll all', '3pl': 'they’ll' };

  // Is this an "again and again" verb in -ywać / -iwać built on another verb (pisywać ← pisać)?
  // Returns the root, or ''. Not pływać, bywać: there the -yw- is part of the root.
  function ywRoot(lemma) {
    const m = /^(.+?)(yw|iw)ać$/.exec(lemma);
    if (!m) return '';
    return ['ać', 'ić', 'yć', 'nąć', 'eć'].some(e => PL.LEX[m[1] + e]) ? m[1] : '';
  }

  // Split a verb stem into root + verb-making suffix: prac|owa, prac|uj, pis|ywa, pis|uje. If the word
  // has been taken apart, as it is there: łatw|i, waż|n|i.
  function stemParts(stem, plain, g, mem, home, prefixed) {
    const ps = mem ? segParts(mem.seg, home, mem).filter(p => p.r !== 'pfx') : [];
    if (ps.length > 2 && ps.map(p => p.t).join('') === plain) {
      ps.pop();       // the ć
      const last = ps.pop(), fixed = ps.map(p => p.t).join(''), rest = stem.slice(fixed.length);
      if (PL.norm(stem).startsWith(PL.norm(fixed)) && rest.length <= last.t.length + 1) return recase(ps, stem).concat(rest ? { ...last, t: rest } : []);
    }
    const yw = ywRoot(plain);
    if (yw && stem.startsWith(yw) && /^(yw|iw|uj)/.test(stem.slice(yw.length))) {
      return [{ t: yw, r: 'root', g }, { t: stem.slice(yw.length), r: 'sfx', g: prefixed ? 'keep …ing' : 'now and then' }];
    }
    const ow = /^(.{2,})ować$/.exec(plain);
    if (ow && stem.startsWith(ow[1]) && /^(owa|uj)/.test(stem.slice(ow[1].length))) {
      return [{ t: ow[1], r: 'root', g }, { t: stem.slice(ow[1].length), r: 'sfx', g: '(verb)' }];
    }
    return [{ t: stem, r: 'root', g }];
  }

  /* ── Prefixes ── */

  const PREFIXES = ['przed', 'przeciw', 'współ', 'prze', 'przy', 'roze', 'pode', 'nade', 'arcy', 'roz', 'pod', 'nad', 'ode', 'obe', 'wze', 'wez', 'bez', 'pro', 'pra', 'wes', 'wsz', 'zde', 'obo', 'nie',
    'wy', 'we', 'wz', 'ws', 'zd', 'od', 'ob', 'do', 'za', 'ze', 'na', 'po', 'pó', 'w', 'z', 's', 'ś', 'o', 'u'];

  // The family row of a word, or, for an aspect partner without a row, of its twin.
  let twins = null;
  function memberOf(lemma) {
    const w = bare(lemma);
    if (w !== lemma && PL.LEX[lemma]) return ((PL.MEMBER || {})[lemma] || [])[0] || null;      // powieść się is no novel, stać się does not stand
    const own = PL.MEMBER && (PL.MEMBER[w] || PL.MEMBER[`${w} się`]);
    if (own) return own[0];
    if (!twins && PL.MEMBER && Object.keys(PL.MEMBER).length) {
      twins = {};
      PL.NESTS.forEach(n => n.members.forEach(m => [m.ipf, m.pf].filter(Boolean).forEach(x => { twins[bare(x)] = twins[bare(x)] || m; })));
    }
    return (twins && twins[w]) || PL.wordRow(w);
  }

  // The prefixes of a verb, each with the shapes it can take: rozebrać → [['roze', 'roz']].
  function prefixesOf(L) {
    const mem = memberOf(L.lemma);
    let list = null;
    if (mem) list = mem.seg.split('|').filter(p => /^[^-].*-$/.test(p)).map(p => p.slice(0, -1));
    else if (L.from) list = [L.from[0].split('/')[0]].concat(nestedPrefixes(L.from[1]));
    else if (L.base) {
      const p = PREFIXES.find(x => L.lemma.startsWith(x) && L.lemma.length > x.length + 1 && plausible(L.lemma.slice(x.length), L.base));
      list = p ? [p] : [];
    }
    return (list || []).map(p => shapes(p));
  }

  function nestedPrefixes(lemma) {
    const B = PL.LEX[lemma];
    if (!B) return [];
    const mem = PL.MEMBER && PL.MEMBER[lemma];
    if (mem) return mem[0].seg.split('|').filter(p => /^[^-].*-$/.test(p)).map(p => p.slice(0, -1));
    return B.from ? [B.from[0].split('/')[0]].concat(nestedPrefixes(B.from[1])) : [];
  }

  // The shapes of each prefix: we-, w- are one prefix, z-, s-, ś-, ze- another. The keys are the
  // ids of the prefix rules and of the stamps.
  const PREFIX_FAMILY = {
    w: ['w', 'we'], wy: ['wy'], przy: ['przy'], od: ['od', 'ode'], do: ['do'], prze: ['prze'], z: ['z', 's', 'ś', 'ze', 'zd', 'zde'],
    roz: ['roz', 'roze'], za: ['za'], po: ['po', 'pó'], pod: ['pod', 'pode'], nad: ['nad', 'nade'], na: ['na'],
    wz: ['wz', 'ws', 'wze', 'wes', 'wez', 'wsz'], o: ['o', 'ob', 'obe', 'obo'], u: ['u'], przed: ['przed'],
  };

  // Which prefix is this shape? 'ode-' → 'od'. In wstać the w- is a worn-down wz-, as its rule says.
  function stampOf(shape, rule) {
    const p = shape.toLowerCase().replace(/-$/, '');
    if (p === 'w' && rule === 'PFX:wz') return 'wz';
    return Object.keys(PREFIX_FAMILY).find(k => PREFIX_FAMILY[k].includes(p)) || null;
  }

  const plausible = (rest, base) => rest === base || distance(rest, base) <= Math.max(2, base.length / 2);

  function shapes(p) {
    const alt = {
      ze: ['ze', 'z', 's', 'ś'], z: ['ze', 'z', 's', 'ś'], s: ['ze', 's', 'z', 'ś'], ś: ['ze', 'ś', 's', 'z'],
      we: ['we', 'w'], w: ['we', 'w'], ode: ['ode', 'od'], od: ['ode', 'od'], roze: ['roze', 'roz'], roz: ['roze', 'roz'],
      pode: ['pode', 'pod'], pod: ['pode', 'pod'], nade: ['nade', 'nad'], nad: ['nade', 'nad'],
      obe: ['obe', 'ob', 'o'], ob: ['obe', 'ob', 'o'], wze: ['wze', 'wz', 'ws', 'wes'], wz: ['wze', 'wz', 'ws', 'wes', 'wez'], wez: ['wez', 'wz'], ws: ['wze', 'ws', 'wz'],
      pó: ['pó', 'po'], zd: ['zde', 'zd'],
    }[p];
    // The dictionary's own shape first, then the longer ones.
    return alt ? [p].concat(alt.filter(x => x !== p)) : [p];
  }

  // Take the prefixes off a form; returns { pre: ['prze'], rest }.
  function peel(form, L) {
    const pre = [];
    let rest = form;
    prefixesOf(L).forEach((opts, i, all) => {
      // Prefer the shape that leaves a remainder resembling the base verb's.
      const fits = opts.filter(p => rest.toLowerCase().startsWith(p) && rest.length > p.length + 1);
      if (!fits.length) return;
      let best = fits[0];
      if (fits.length > 1 && i === all.length - 1) {
        const known = p => (PL.FORM_INDEX && PL.FORM_INDEX[PL.norm(rest.slice(p.length))] ? 0 : 1);
        best = fits.slice().sort((a, b) => known(a) - known(b) || b.length - a.length)[0];
      }
      pre.push(rest.slice(0, best.length));
      rest = rest.slice(best.length);
    });
    return { pre, rest };
  }

  // The plain verb a prefixed one is built on: przepisywać → pisywać.
  function plainVerb(L) {
    let B = L;
    for (let i = 0; i < 5 && B && B.base && PL.LEX[B.base]; i++) B = PL.LEX[B.base];
    return B;
  }

  /* ── Glosses ── */

  // The first, shortest meaning: 'to put, lay (pf.)' → 'put'; 'house, home' → 'house'.
  function gloss1(m) {
    if (!m) return '';
    const first = m.replace(/\s[—–]\s.*$/, '').replace(/\([^)]*\)/g, ' ').split(/[;,]/).map(x => x.trim()).filter(Boolean)[0] || '';
    return first.replace(/^to /, '').replace(/\s+/g, ' ').trim();
  }

  // The meaning a translation has settled on: założyć, 'to put on; to set up, found; to assume', is
  // 'found' in “My grandad founded this company”. If several fit, the one that says most: “looks out of
  // the window” is 'look out', not 'look'. senseIn: '' if none does; glossIn then takes the first.
  const SMALL = /^(a|an|the|of|sth|sb|be|to)$/;
  const PAST = Object.fromEntries(`ate eat, beaten beat, became become, began begin, begun begin, bent bend, bit bite, bitten bite, blew blow, blown blow,
    bore bear, born bear, bought buy, bound bind, broke break, broken break, brought bring, built build, burnt burn, came come, caught catch, chose choose, chosen choose,
    crept creep, did do, does do, done do, drank drink, drawn draw, dreamt dream, drew draw, driven drive, drove drive, drunk drink, dug dig, eaten eat, fallen fall,
    fed feed, fell fall, felt feel, fled flee, flew fly, flown fly, forgot forget, forgotten forget, fought fight, found find, froze freeze, frozen freeze, gave give,
    given give, goes go, gone go, got get, grew grow, grown grow, had have, has have, heard hear, held hold, hid hide, hidden hide, hung hang, kept keep, knew know,
    known know, laid lay, lain lie, led lead, left leave, lent lend, lit light, lost lose, made make, meant mean, met meet, paid pay, ran run, rang ring, ridden ride,
    risen rise, rode ride, rose rise, rung ring, said say, sang sing, sank sink, sat sit, saw see, seen see, sent send, shaken shake, shone shine, shook shake,
    shot shoot, shown show, shrank shrink, slept sleep, slid slide, smelt smell, sold sell, spent spend, spilt spill, spoke speak, spoken speak, sprang spring,
    stole steal, stolen steal, stood stand, struck strike, stuck stick, sung sing, swam swim, swept sweep, swore swear, sworn swear, swum swim, taken take,
    taught teach, thought think, threw throw, thrown throw, told tell, took take, tore tear, torn tear, understood understand, went go, wept weep, woke wake,
    woken wake, won win, wore wear, worn wear, written write, wrote write`.split(',').map(s => s.trim().split(' ')));
  const stemOf = w => w.replace(/(’s|'s|ies|ied|es|ed|ing|s)$/, '').replace(/[ey]$/, '').replace(/(.)\1$/, '$1');
  const wordsIn = s => (s.toLowerCase().match(/[a-z’']+/g) || []);
  function senseIn(m, said) {
    const there = new Set(wordsIn(said || '').flatMap(w => (PAST[w] ? [stemOf(w), stemOf(PAST[w])] : [stemOf(w)])));
    const senses = (m || '').replace(/\([^)]*\)/g, ' ').split(/[;,]/).map(s => s.replace(/\s+/g, ' ').trim().replace(/^to /, '')).filter(Boolean);
    const weight = s => { const ws = wordsIn(s).filter(w => !SMALL.test(w)); return ws.length && ws.every(w => there.has(stemOf(w))) ? ws.length : 0; };
    return senses.reduce((best, s) => (weight(s) > (best ? weight(best) : 0) ? s : best), '');
  }
  const glossIn = (m, said) => senseIn(m, said) || gloss1(m);

  // Meanings are set apart by semicolons. The one a translation has settled on, with all that stands beside it:
  // 'to set up, found'. '' if none fits.
  const eachSense = m => (m || '').split(/;\s*(?![^(]*\))/);
  function meantIn(m, said) {
    const s = senseIn(m, said);
    return (s && eachSense(m).find(x => x.replace(/\([^)]*\)/g, ' ').split(',').some(t => gloss1(t) === s))) || '';
  }

  // Does a meaning begin like this, without its “to”, or one of the words between its commas? 'to set up, found': found.
  const begins = (sense, how) => `, ${sense.replace(/^(\([^)]*\) )+/, '').replace(/(^|, )to /g, '$1')}`.includes(`, ${how}`);

  // A family word in one of its meanings. The za- of zajść is “behind” when the sun goes there, and “to a place” when
  // somebody drops in: { …, p, ps, way } as they are then. `said` is the meaning as it stands in the gloss, first of all.
  function inSense(mem, said) {
    if (!mem || !mem.other || !said) return mem;
    const own = mem.other.find(o => begins(eachSense(said)[0], o.sense));
    return own ? { ...mem, ...own } : mem;
  }

  // The same word once for each thing its prefix says: zajść “to set (of the sun)” with “behind”, zajść “to drop in; to go
  // (too) far” with “to a place”. m: only these of its meanings.
  function bySense(mem, m = mem.m) {
    const { own, sie } = PL.bySie(m), rows = [];
    [[own, ''], [sie, '(się) ']].forEach(([half, mark]) => half && eachSense(half).forEach(s => {
      const x = inSense(mem, s), row = rows.find(y => y.x.p === x.p);
      if (row) row.list.push([s, mark]); else rows.push({ x, list: [[s, mark]] });
    }));
    // The mark stands once, before the first meaning that has it.
    return rows.map(({ x, list }) => ({ ...x, m: list.map(([s, mark], i) => (mark && (!i || !list[i - 1][1]) ? mark : '') + s).join('; ') }));
  }

  const CASE_GLOSS = { NOM: '', GEN: 'of', DAT: 'to', ACC: 'object', INS: 'with', LOC: 'place', VOC: 'hey!' };
  const SLOT_GLOSS = { m: 'masc.', f: 'fem.', n: 'neut.', v: 'men', p: 'plural' };

  function caseGloss(L, key, ctx) {
    const [num, cs] = L.pos === 'pron' ? ['', key] : key.split('.');
    const g = ctx.eg || CASE_GLOSS[cs] || '';
    if (L.pos === 'adj') return [num === 'v' && !/NOM|ACC|VOC/.test(cs) ? 'plural' : SLOT_GLOSS[num], g].filter(Boolean).join(', ');      // młodych: men or not
    if (num === 'pl') return g ? `${g}, plural` : 'plural';
    return g;
  }

  // jemu is "to him", not "he".
  const OBJECT = { ja: 'me', on: 'him', ona: 'her', my: 'us', oni: 'them', one: 'them', kto: 'whom' };
  function pronounGloss(L, key) {
    const g = key === 'NOM' ? gloss1(L.m) : OBJECT[L.lemma] || gloss1(L.m);
    return { DAT: `to ${g}`, INS: `with ${g}`, LOC: `about ${g}` }[key] || g;
  }

  /* ── Family words (from their segmentation) ── */

  // Which piece of a family word its `p` (the prefix's job here) belongs to: the prefix its rule
  // is about (s|PRZE|da|ć), else the first one.
  function prefixAt(mem) {
    const raw = mem.seg.split('|'), k = /^PFX:(\w+)$/.exec((mem.rules && mem.rules[0]) || '');
    const is = raw.map(p => /^[^-].*-$/.test(p));
    const own = k ? raw.findIndex((p, i) => is[i] && stampOf(p, mem.rules[0]) === k[1]) : -1;
    return own >= 0 ? own : is.indexOf(true);
  }

  // What a prefix or suffix says: by its shape, or by the rule the word belongs to (-ka is "little"
  // in rączka, "woman" in studentka).
  const affixGloss = (id, mem) => (id in PL.AFFIX ? PL.AFFIX[id] : (id.startsWith('-') && mem && PL.AFFIX[mem.rules[0]]) || '');

  // What the root says: from the family's list, or from the word this one is built on (kwiac|iarnia ← kwiat, flower).
  function rootSense(id, nest, mem, alone) {
    if (nest && nest.roots && nest.roots[id]) return nest.roots[id];
    if (nest && nest.root.replace(/-/g, '') === id) return gloss1(nest.gloss);
    if (!mem || !alone) return '';
    return gloss1(mem.fm || (mem.from ? PL.meaningOf(mem.from, nest) : mem.m));
  }

  const SOFT = { ć: 'c', ś: 's', ń: 'n', ź: 'z' };

  // 'czyść|-ić' → parts with the real spelling (czyśc + ić). Role of the last piece of a verb: "to".
  function segParts(seg, nest, mem) {
    const raw = seg.split('|');
    const own = mem && mem.gl ? mem.gl : null;
    const alone = raw.filter(p => !/^-|-$|^się$/.test(p.trim())).length === 1;   // compounds list their roots by hand
    const list = raw.map((p, i) => {
      let r = 'root', t = p.trim();
      if (t.length > 2 && t.startsWith('-') && t.endsWith('-')) { r = 'link'; t = t.slice(1, -1); }
      else if (t.endsWith('-')) { r = 'pfx'; t = t.slice(0, -1); }
      else if (t.startsWith('-')) { r = 'sfx'; t = t.slice(1); }
      const id = p.trim();
      let g = own ? (own[i] || '') : '';
      if (!own) {
        if (r === 'root') g = rootSense(id, nest, mem, alone);
        else if (r !== 'link') g = affixGloss(id, mem);
      }
      if (r === 'pfx' && mem && mem.ps && i in mem.ps) g = mem.ps[i];
      if (r === 'sfx' && /^[aoeęyi]$/.test(t) && !(mem && mem.pos === 'adv')) { r = 'end'; if (!own) g = ''; }
      if (raw[i + 1] && /^-?i/.test(raw[i + 1]) && SOFT[t.slice(-1)]) t = t.slice(0, -1) + SOFT[t.slice(-1)];
      return { t, r, g };
    }).filter((p, i) => p.t && (p.t !== 'się' || i < raw.length - 1));      // przed|się|wziąć
    const last = list[list.length - 1];
    // Verbs: -ć is the ending, the vowel before it belongs to the stem (pod|pisa|ć, prze|pis|ywa|ć),
    // unless that vowel is what makes the verb (siw|ie|ć: grey, become, to).
    if (mem && mem.pos === 'v' && /[ćc]$/.test(last.t) && (last.t.length > 1 || last.r === 'sfx')) {
      const v = last.t.slice(0, -1), c = last.t.slice(-1);
      if (last.r === 'sfx' && !last.g && v.length <= 2 && list.length > 1) { list.pop(); list[list.length - 1].t += v; }
      else if (v) last.t = v;
      list.push({ t: c, r: 'end', g: 'to' });
      return list;
    }
    // Nouns and adjectives: the last vowel is the ending (kaw|iarni|a, dom|ow|y).
    if (mem && (mem.pos === 'n' || mem.pos === 'adj') && last.r === 'sfx' && last.t.length > 1 && /[aoeęyi]$/.test(last.t)) {
      const v = last.t.slice(-1);
      last.t = last.t.slice(0, -1);
      if (last.t === 'i' && list.length > 1) { list.pop(); list[list.length - 1].t += 'i'; }   // Kasi|a, not Kas|i|a
      list.push({ t: v, r: 'end', g: '' });
    }
    return list;
  }

  /* ── The main entry ── */

  // ctx: { lemma, key, nest, member, said (which of its meanings the word has here), eg (what the case ending means in this
  // sentence), held (a preposition stands before it),
  // moved (the person of będę or żebyś, where the time and the person are said by another word) }
  function parts(form, ctx = {}) {
    if (/ się$/i.test(form)) return parts(form.slice(0, -4), ctx).concat({ t: form.slice(-4), r: 'root', g: 'self' });
    const L = ctx.lemma ? PL.lexOf(ctx.lemma) : null;
    // jakiegoś, kimkolwiek: a question word with something added after its ending
    const some = L && /^(kto|co|jaki|który|czyj|ile)(ś|kolwiek)$/.exec(L.lemma);
    if (some && form.endsWith(some[2])) {
      return parts(form.slice(0, -some[2].length), { key: ctx.key, eg: ctx.eg, lemma: some[1] }).concat({ t: some[2], r: 'sfx', g: PL.AFFIX[`-${some[2]}`] });
    }
    // nikogo, niczym: the other way round. (nikt and nic have lost the end of kto and co.)
    const none = L && { nikt: 'kto', nic: 'co' }[L.lemma], rest = form.slice(2);
    if (none && PL.keysOf(none, rest).length) return [{ t: form.slice(0, 2), r: 'pfx', g: PL.AFFIX['ni-'] }].concat(parts(rest, { key: ctx.key, eg: ctx.eg, lemma: none }));
    const nest = ctx.nest != null ? PL.NEST[ctx.nest] : null;
    let mem = nest && ctx.member != null ? nest.members[ctx.member] : null;
    if (mem && mem.home) mem = mem.home;      // it only visits that nest
    if (!mem && ctx.lemma) mem = memberOf(ctx.lemma);
    mem = inSense(mem, ctx.said);
    const home = (mem && PL.NEST[mem.nest]) || nest || null;
    let out = null;

    if (mem && PL.norm(bare(mem.w)) === PL.norm(form)) out = recase(segParts(mem.seg, home, mem), form);
    else if (L && L.forms) {
      const key = ctx.key || (PL.keysOf(L.lemma, form)[0] || null);
      if (key) {
        if (L.pos === 'verb') out = verbParts(L, key, form, home, mem, ctx);
        else if (L.pos === 'noun' || L.pos === 'adj') out = nominalParts(L, key, form, home, mem, ctx);
        else out = (L.num && numberParts(L, key, form, mem, ctx)) || [{ t: form, r: 'root', g: pronounGloss(L, ctx.held && key !== 'NOM' ? 'ACC' : key) }];
      }
    }
    if (!out && mem) out = memberForm(form, mem, home, ctx);
    if (!out) out = [{ t: form, r: 'root', g: gloss1(L ? L.m : PL.LITTLE[PL.norm(form)] || '') }];
    return check(out, form);
  }

  // Whatever happens above, the pieces must add up to the word.
  function check(out, form) {
    return out.map(p => p.t).join('') === form ? out : [{ t: form, r: 'root', g: (out.find(p => p.r === 'root') || {}).g || '' }];
  }

  // Give the pieces the capital letters of the form as written.
  function recase(ps, form) {
    let i = 0;
    return ps.map(p => { const t = form.slice(i, i + p.t.length); i += p.t.length; return PL.norm(t) === PL.norm(p.t) ? { ...p, t } : p; });
  }

  function nominalParts(L, key, form, home, mem, ctx) {
    if (key === 'po') return [{ t: form.slice(0, -1), r: 'root', g: gloss1(L.m) }, { t: form.slice(-1), r: 'end', g: '' }];     // po polsk|u
    const ends = L.pos === 'noun' ? NOUN_END[key] || [''] : /^n\./.test(key) ? [...ADJ_END, 'o'] : ADJ_END;      // t|o, jedn|o, sam|o
    let ref = L.pos === 'noun' ? nounStem(L.lemma, L.g) : adjStem(L.lemma);
    if (Object.values(L.short || {}).includes(PL.norm(form))) ref = ref.slice(0, -2);      // sw|ą, tw|ego
    // człowiek / ludzie, rok / lata: compare plural forms with the plural stem
    if (L.pos === 'noun' && key.startsWith('pl.') && L.forms['pl.NOM']) {
      const pl = L.forms['pl.NOM'][0];
      if (pl.slice(0, 2).toLowerCase() !== L.lemma.slice(0, 2).toLowerCase()) ref = pl.replace(/(owie|[yiea])$/, '');
    }
    const [stem, end] = cut(form, ends, ref, key.startsWith('pl.') ? 1.5 : 0);
    const out = mem ? overlay(stem, mem, home) : L.compOf || L.supOf ? gradeParts(L, stem) : [{ t: stem, r: 'root', g: gloss1(L.m) }];
    const g = caseGloss(L, key, ctx);
    if (end || (g && key === 'pl.GEN')) out.push({ t: end, r: 'end', g });
    else if (g && key !== 'sg.NOM') out.push({ t: '', r: 'end', g });
    return out;
  }

  // dwó|ch, trz|ema, pięci|u; dwu|na|st|u, dwu|dziest|u, trzy|st|u, pięciu|set. Null: this form shows no ending (dwa, dwie).
  function numberParts(L, key, form, mem, ctx) {
    const f = PL.norm(form), men = PL.goesWith(L, key, f) === 'men';
    const g = men ? 'men' : caseGloss(L, key, ctx), root = (mem && mem.gl && mem.gl[0]) || gloss1(L.m);
    const [, a, on, ten, end] = /^(.{3,})(na)(st)(u|oma)$/.exec(f) || /^(.{3,})()(dziest|dziesięci|st)(u|oma)$/.exec(f) || /^(.{3,}u)()(set)()$/.exec(f)
      || /^(.+?)()()(ch|[óo]?m|i?e?ma|oma|[eo]?ch|u|j|g[au]|giem)$/.exec(f) || [];
    if (!a || (!men && /NOM|ACC|VOC/.test(key))) return null;
    let i = 0;
    const say = ten === 'st' && !on ? 'hundreds' : ten === 'set' ? 'hundreds' : on ? 'ten' : 'tens';
    return [[a, 'root', root], [on, 'link', 'on'], [ten, 'sfx', say], [end, 'end', g]].filter(p => p[0])
      .map(([t, r, gl]) => { i += t.length; return { t: form.slice(i - t.length, i), r, g: gl }; });
  }

  // cieńsz|ych, najcieńsz|e: naj|cień|sz. The adjective they come from has the meaning.
  function gradeParts(L, stem) {
    if (L.supOf) {
      const comp = PL.LEX[L.lemma.slice(3)], mem = comp && memberOf(comp.lemma), rest = stem.slice(3);
      return [{ t: stem.slice(0, 3), r: 'pfx', g: PL.AFFIX['naj-'] }].concat(mem ? overlay(rest, mem, PL.NEST[mem.nest]) : comp ? gradeParts(comp, rest) : [{ t: rest, r: 'root', g: gloss1(L.m) }]);
    }
    const [, root, more] = /^(.+?)(i?ejsz?|sz?)$/.exec(stem) || [null, stem, ''], g = gloss1(PL.LEX[L.compOf].m);
    return more ? [{ t: root, r: 'root', g }, { t: more, r: 'sfx', g: PL.AFFIX['-szy'] }] : [{ t: stem, r: 'root', g }];
  }

  // Lay a family word's segmentation over an inflected stem: 'przedszkol' + przed-|szkol|-e.
  function overlay(stem, mem, home) {
    const ps = segParts(mem.seg, home, mem);
    const out = [];
    let i = 0;
    for (let k = 0; k < ps.length && i < stem.length; k++) {
      const last = k === ps.length - 1 || i + ps[k].t.length >= stem.length;
      const t = last ? stem.slice(i) : stem.slice(i, i + ps[k].t.length);
      if (ps[k].r === 'end' && out.length) { out[out.length - 1].t += t; i += t.length; continue; }
      out.push({ ...ps[k], t });
      i += t.length;
    }
    if (i < stem.length) out[out.length - 1].t += stem.slice(i);
    return out;
  }

  // An inflected family word that has no table of its own (przedszkola, przeciwbólową).
  function memberForm(form, mem, home, ctx) {
    const w = bare(mem.w);
    const isAdj = mem.pos === 'adj';
    const ends = isAdj ? ADJ_END : [...new Set(Object.values(NOUN_END).flat())];
    const ref = isAdj ? adjStem(w) : nounStem(w, /[aoeęi]$/.test(w) ? 'n' : 'm');
    const [stem, end] = cut(form, ends, ref);
    const out = overlay(stem, mem, home);
    if (end) out.push({ t: end, r: 'end', g: ctx.eg || '' });
    return out;
  }

  function verbParts(L, key, form, home, mem, ctx) {
    const { pre, rest } = peel(form, L), { moved, eg } = ctx;
    const B = pre.length ? plainVerb(L) : L;
    const plain = pre.length ? stripKnown(B) : bare(B.lemma);
    const g = rootGloss(L, B, home, mem);
    const [t, person] = key.split('.');
    const out = pre.map((p, i) => ({ t: p, r: 'pfx', g: prefixGloss(p, mem, i, L) }));
    const cutStem = x => stemParts(x, plain, g, mem, home, pre.length > 0);
    if (person && t in SUFFIX) return out.concat(declinedParts(rest, t, key.slice(t.length + 1), cutStem, eg));
    const stem = x => out.push(...cutStem(x));
    const end = (x, g) => out.push({ t: x, r: 'end', g });
    const ends = x => rest.endsWith(x) && rest.length > x.length;

    if (L.now) {      // powin|na|m
      const [, r, a, b] = /^(powin)(ien|na|no|ni|ny)(.*)$/i.exec(rest) || [null, rest, '', ''];
      stem(r);
      if (a) end(a, { ien: 'he', na: 'she', no: 'it', ni: 'men', ny: 'no men' }[a]);
      if (b) end(b, TAIL_GLOSS[b.replace(/^e(?=.)/, '')]);
      return out;
    }
    if (t === 'past' || t === 'cond') {
      const who = key.slice(5), tail = (t === 'past' ? PAST_TAIL : COND_TAIL)[who] || [];
      if (!tail.length || !ends(tail.join(''))) { stem(rest); return out; }
      stem(rest.slice(0, rest.length - tail.join('').length));
      tail.forEach((x, i) => {
        const alone = i === tail.length - 1 && person[0] === '3';      // no person ending: he / they
        if (moved) end(x, i < tail.length - 1 ? '' : (moved === '3' ? { m: 'he', f: 'she', n: 'it', v: 'they (men)', p: 'they (no men)' } : { m: 'a man', f: 'a woman', n: '', v: 'men', p: 'no men' })[who.slice(-1)]);
        else if (i === 0) end(x, tail.length === 1 ? 'past: he' : 'past');
        else if (x === 'by') end(x, who === '3sg.m' ? 'he would' : who.startsWith('3pl') ? 'they would' : 'would');
        else end(x, alone && who === '3pl.v' ? 'they (men)' : alone && who === '3pl.p' ? 'they (no men)' : TAIL_GLOSS[x]);
      });
      return out;
    }
    if (t === 'pres' || t === 'fut') {
      const x = PRES_END[person].find(e => ends(e)) || '';
      stem(x ? rest.slice(0, -x.length) : rest);
      end(x, (L.asp === 'pf' || t === 'fut' ? WHO_WILL : WHO)[person]);
      return out;
    }
    if (t === 'imp') {
      const x = person === '1pl' ? 'my' : person === '2pl' ? 'cie' : '';
      stem(x && ends(x) ? rest.slice(0, -x.length) : rest);
      end(x, { '1pl': 'let’s', '2pl': 'you all!', '2sg': 'you!' }[person]);
      return out;
    }
    if (t === 'inf') { stem(rest.slice(0, -1)); end(rest.slice(-1), 'to'); return out; }
    if (t === 'imps') {       // zamknię|t|o: closed, by somebody
      const m = /(on|n|t)o$/.exec(rest);
      if (m) { stem(rest.slice(0, -m[0].length)); out.push({ t: m[1], r: 'sfx', g: '…-ed' }); end('o', 'past, by someone'); } else stem(rest);
      return out;
    }
    // verbal noun and participles: czyta|ni|e, zrobi|on|y, czytaj|ąc|y, czytaj|ąc
    const [re, sg] = {
      vn: [/(?:(en|n)(i)|(c)(i))(e)$/, '…-ing'], pp: [/(on|n|t)(y)$/, '…-ed'], pa: [/(ąc)(y)$/, '…-ing'], ap: [/(ąc)$/, 'while …-ing'], ant: [/(wszy|łszy)$/, 'having …-ed'],
    }[t] || [];
    const m = re && re.exec(rest);
    if (!m || m[0].length >= rest.length) { stem(rest); return out; }
    stem(rest.slice(0, rest.length - m[0].length));
    const v = t !== 'ant' && /[ey]$/.test(m[0]) ? m[0].slice(-1) : '';
    out.push({ t: v ? m[0].slice(0, -1) : m[0], r: 'sfx', g: sg });
    if (v) end(v, t === 'vn' ? eg || '' : eg === undefined ? '' : caseGloss({ pos: 'adj' }, 'm.NOM', {}));      // on its own a dictionary form, in a sentence "masc."
    return out;
  }

  // zrobi|on|ego, czytaj|ąc|ej, czyta|ni|em: the participle's or verbal noun's suffix, then an ending.
  const SUFFIX = { pp: /(on|en|n|t|c)$/, pa: /(ąc)$/, vn: /(eni|ni|ci|eń|ń|ć)$/ };
  function declinedParts(rest, t, cell, cutStem, eg) {
    const noun = t === 'vn', ends = noun ? NOUN_END[cell] : ADJ_END;
    const end = ends.filter(e => rest.endsWith(e)).sort((a, b) => b.length - a.length).find(e => SUFFIX[t].test(rest.slice(0, rest.length - e.length))) || '';
    const body = rest.slice(0, rest.length - end.length), m = SUFFIX[t].exec(body);
    const say = caseGloss({ pos: noun ? 'noun' : 'adj' }, cell, { eg });
    if (!m) return cutStem(rest);
    return cutStem(body.slice(0, m.index)).concat({ t: m[0], r: 'sfx', g: t === 'pp' ? '…-ed' : '…-ing' }, end || say ? { t: end, r: 'end', g: say } : []);
  }

  // Base verbs can carry a prefix of their own (powiedzieć, prowadzić): drop it, it was peeled already.
  function stripKnown(B) {
    let w = bare(B.lemma);
    prefixesOf(B).forEach(opts => { const p = opts.find(x => w.startsWith(x)); if (p) w = w.slice(p.length); });
    return w;
  }

  // L.pair without a family row: the prefix only makes it perfective (zapłacić, zatańczyć).
  function prefixGloss(p, mem, i, L) {
    if (mem) {
      const k = mem.seg.split('|').map((x, j) => [x, j]).filter(([x]) => /^[^-].*-$/.test(x))[i];
      if (k && mem.ps && k[1] in mem.ps) return mem.ps[k[1]];
    } else if (L.pair && L.asp === 'pf') return 'done';
    return PL.AFFIX[`${p.toLowerCase()}-`] || '';
  }

  function rootGloss(L, B, home, mem) {
    if (mem) {
      const root = mem.seg.split('|').findIndex(p => !p.startsWith('-') && !p.endsWith('-'));
      if (root >= 0) {
        if (mem.gl && mem.gl[root]) return mem.gl[root];
        const id = mem.seg.split('|')[root];
        if (home && home.roots && home.roots[id]) return home.roots[id];
        if (home && home.root.replace(/-/g, '') === id) return gloss1(home.gloss);
      }
    }
    return gloss1(B.m);
  }

  // A family word in its dictionary form.
  function wordParts(mem) {
    const m = mem.home || mem;
    return segParts(m.seg, PL.NEST[m.nest], m);
  }

  Object.assign(PL, { parts, wordParts, segParts, pronounGloss, gloss1, senseIn, glossIn, eachSense, meantIn, begins, inSense, bySense, memberOf, stampOf, prefixAt, wordDistance: distance, PREFIX_FAMILY, PREFIX_SHAPES: PREFIXES });
})();
