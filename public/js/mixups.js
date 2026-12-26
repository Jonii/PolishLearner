/* ═══════════════════════════════════════════════════════════════
   mixups.js — What a wrong answer says about the one who gave it

   Most wrong answers are a right form in the wrong place: the
   instrumental where the accusative belongs, przy- where it was wy-.
   This file names the two things that were taken for each other and
   finds the cards that tell them apart. The scheduler counts them
   (SRS.slip, SRS.mixups), the Rules page shows them, and the pair can
   be practised by itself, one side after the other.

     PL.slipOf(it, given)   what a wrong answer to a card was: { key, want, got }, or null if it says nothing
     PL.mixup(key)          the pair: { key, t, sides: [{ id, t, rules, fits(it) }], fits(it) }, or null

   The keys:  case:ACC+INS   number:sg+pl   gender:m+f   person:1sg+3sg
              time:pres+past   aspect:pf+impf   rule:PFX:wy+PFX:przy
              sound   ending:sg.GEN   sie

   Depends on: PL (core, compile, morph)
   Adds to PL: slipOf, mixup
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { norm, CASES, CASE_NAME } = PL;
  const bare = w => (w || '').replace(/ się$/, '');
  const memberOf = it => (it.nest != null ? PL.NEST[it.nest].members[it.member] : null);
  const lexOf = it => PL.LEX[bare(it.ipf ? it.a : it.lemma)] || null;

  /* ── A cell of a table: sg.ACC, f.GEN, ACC, past.1sg.m, pres.3pl ── */

  const SLOTS = ['m', 'f', 'n', 'v', 'p'], PLURAL = /^(pl|v|p)$/;
  const isCase = c => CASES.includes(c);
  const caseIn = key => key.split('.').find(isCase) || '';
  const slotIn = key => key.split('.').find(s => /^(sg|pl)$/.test(s) || SLOTS.includes(s)) || '';
  const personIn = key => (key.match(/\.([123](?:sg|pl))/) || [])[1] || '';
  const timeIn = key => (/^(pp|pa|ap|vn)\b/.test(key) ? 'part' : key.split('.')[0]);

  // kawy fills five cells of its table. The one meant is taken to be the nearest to the right one: the same number,
  // then the case that is most often in people's way.
  const OFTEN = ['NOM', 'GEN', 'ACC', 'INS', 'LOC', 'DAT', 'VOC'];
  const many = key => PLURAL.test(slotIn(key));
  function nearest(want, keys) {
    const far = k => (caseIn(want)
      ? (caseIn(k) !== caseIn(want) ? 10 + OFTEN.indexOf(caseIn(k)) : 0) + (many(k) !== many(want) ? 11 : slotIn(k) !== slotIn(want) ? 5 : 0)
      : (timeIn(k) !== timeIn(want) ? 20 : 0) + (personIn(k) !== personIn(want) ? 10 : 0) + (slotIn(k) !== slotIn(want) ? 5 : 0));
    return keys.slice().sort((a, b) => far(a) - far(b))[0];
  }

  /* ── What a wrong answer was ── */

  const ORDER = { case: CASES, gender: SLOTS, person: ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'], time: ['inf', 'pres', 'past', 'fut', 'cond', 'imp'], number: ['sg', 'pl'], aspect: ['impf', 'pf'] };
  function pair(kind, want, got) {
    if (!want || !got || want === got) return null;
    const at = x => (ORDER[kind] ? ORDER[kind].indexOf(x) : PL.RULE_LIST.indexOf(PL.RULES[x]));
    if (at(want) < 0 || at(got) < 0) return null;
    return { key: `${kind}:${[want, got].sort((a, b) => at(a) - at(b)).join('+')}`, want, got };
  }

  // Two ways of building words are worth telling apart if they are of one kind: two prefixes, two suffixes.
  const kindOf = id => id.split(':')[0].replace(/^(SFX|DIM|NOM)$/, 'noun').replace(/^(ADJ|PART)$/, 'adj').replace(/^(PFX|ASP)$/, 'verb');
  function rules(a, b) {
    const [A, B] = [PL.RULES[a], PL.RULES[b]];
    if (!A || !B || a === b) return null;
    if (isCase(A.kind) && isCase(B.kind)) return pair('case', A.kind, B.kind);
    return kindOf(a) === kindOf(b) || A.about ? pair('rule', a, b) : null;
  }

  function between(want, got) {
    if (caseIn(want)) {
      if (caseIn(want) !== caseIn(got)) return pair('case', caseIn(want), caseIn(got));
      const [a, b] = [slotIn(want), slotIn(got)];
      return many(want) !== many(got) ? pair('number', many(want) ? 'pl' : 'sg', many(got) ? 'pl' : 'sg') : pair('gender', a, b);
    }
    if (timeIn(want) !== timeIn(got)) return pair('time', timeIn(want), timeIn(got));
    if (personIn(want) !== personIn(got)) return pair('person', personIn(want), personIn(got));
    return pair('gender', slotIn(want), slotIn(got));
  }

  // A form nobody uses. Is the ending right and the stem left as it was (na półke), or the stem right and
  // the ending from other words (w domie)?
  function madeUp(it, L, key, v) {
    if (!key || /\s/.test(v)) return null;
    const cut = PL.parts(norm(it.a), { lemma: L.lemma, key }), end = cut.filter(p => p.r === 'end').map(p => p.t).join(''), stem = norm(it.a).slice(0, norm(it.a).length - end.length);
    if (!stem) return null;
    const root = norm(L.lemma).replace(/(ować|ić|yć|ać|eć|ąć|ć|[aeoyią])$/, '');
    if (end && v.endsWith(end) && v !== norm(it.a)) {
      const mine = v.slice(0, v.length - end.length), plain = s => PL.stripDiacritics(s).replace(/i$/, '');
      if (mine !== stem && (plain(mine) === plain(root) || plain(mine) === plain(stem))) return { key: 'sound', want: it.a, got: v };
    }
    if (v.startsWith(stem.slice(0, Math.max(2, stem.length - 1))) && v.length - stem.length <= 4) return { key: `ending:${caseIn(key) ? key : timeIn(key)}`, want: it.a, got: v };
    return null;
  }

  // The family member a wrong answer is, in whatever form (przynieś, zamówiłaś), or whose meaning it is.
  function relative(v, m) {
    PL.meet(v);
    const all = [v, ...(PL.FORM_INDEX[v] || []).map(h => h.lemma)].flatMap(w => PL.MEMBER[w] || PL.MEMBER[`${w} się`] || []);
    return all.find(x => x.nest === m.nest) || all[0] || null;
  }
  const meant = (it, given) => { const is = x => x.m === given || PL.brief(x.m) === given; return PL.NEST[it.nest].members.find(is) || PL.NESTS.flatMap(n => n.members).find(is) || null; };

  function slipOf(it, given) {
    const v = norm(given || '');
    if (!v || [it.a, ...(it.alt || [])].some(a => norm(a) === v)) return null;
    const R = PL.RULES[it.rule];
    if (it.type === 'why') { const other = (R.not || []).map(id => PL.RULES[id]).find(r => r.why === given); return other ? rules(R.id, other.id) : null; }
    if (it.type === 'stamp') { const k = PL.stampOf(v.replace(/\s*-\s*$/, '')); return k ? rules(`PFX:${it.stamp}`, `PFX:${k}`) : null; }
    if (/^(lemma|meaning|say|respond|read)$/.test(it.type)) return null;
    const L = lexOf(it);
    if (it.type === 'sense') {
      const want = PL.cellOf(it), got = L && Object.keys(L.forms).filter(k => k.includes('.') && PL.formSense(L, k) === given);
      return want && got && got.length ? between(want, nearest(want, got)) : null;
    }
    const m = memberOf(it);
    if (m) {
      const other = it.type === 'decode' ? meant(it, given) : relative(v, m);
      if (!other) return null;
      const O = PL.LEX[bare(other.w)];
      if (L && O && (L.pair === O.lemma || O.pair === L.lemma)) return pair('aspect', L.asp, O.asp);
      return rules(m.rules[0], other.rules[0]);
    }
    if (!L || !L.forms) return null;
    const sie = s => /(^| )się( |$)/.test(norm(s));
    if (sie(it.a) !== sie(v)) return { key: 'sie', want: it.a, got: given };
    const word = v.replace(/(^| )się(?= |$)/g, '').trim(), want = PL.cellOf(it);
    PL.meet(word);
    const hits = PL.FORM_INDEX[word] || [], all = hits.filter(h => h.lemma === L.lemma).map(h => h.key);
    // Nobody means to call out to the house: w domie has the ending of other words.
    const own = all.filter(k => caseIn(k) !== 'VOC' || caseIn(want || '') === 'VOC');
    if (all.length && !own.length) return caseIn(want || '') ? { key: `ending:${want}`, want: it.a, got: given } : null;
    if (own.length) {
      const got = want && !own.includes(want) && nearest(want, own);
      // The dictionary form says: I did not know what to do.
      return got && !/^(inf|sg\.NOM|m\.NOM|NOM)$/.test(got) ? between(want, got) : null;
    }
    const partner = hits.map(h => PL.LEX[h.lemma]).find(H => H && H.pos === 'verb' && L.pos === 'verb' && (H.lemma === L.pair || H.pair === L.lemma));
    if (partner) return pair('aspect', L.asp, partner.asp);
    return hits.length ? null : madeUp(it, L, want, word);
  }

  /* ── The two sides of a mix-up ── */

  const SLOT_T = { m: 'masculine', f: 'feminine', n: 'neuter', v: 'men', p: 'women and things' };
  const WHO = { '1sg': 'I', '2sg': 'you', '3sg': 'he, she, it', '1pl': 'we', '2pl': 'you all', '3pl': 'they' };
  const TIME = { inf: 'infinitive', pres: 'present', past: 'past', fut: 'future', cond: 'would', imp: 'imperative' };
  const cap = s => s[0].toUpperCase() + s.slice(1);

  // Which cell a card is about, once for each card: some have to be read for it.
  const cells = new Map();
  const cell = it => { if (!cells.has(it.id)) cells.set(it.id, PL.cellOf(it) || ''); return cells.get(it.id); };
  const typed = it => it.type === 'cloze' && it.nest == null;
  const inRules = (re, f) => it => re.test(it.rule) && typed(it) && f(it);
  const VERBS = /^(PRES|PAST|FUT|COND|IMP|MOT):/, AGREE = /^(ADJ:(agree|virile)|PAST:|COND:|NUM:two|PL:nom|SEN:(ktory|swoj))/;

  const SIDES = {
    case: c => ({ t: CASE_NAME[c], rules: PL.RULE_LIST.filter(r => r.kind === c && r.module === 'cases'), fits: it => !it.gov && (typed(it) || it.type === 'why') && PL.RULES[it.rule].kind === c && PL.RULES[it.rule].module === 'cases' }),
    number: n => ({ t: n === 'pl' ? 'many' : 'one', rules: [], fits: inRules(/^(PL|ACC|GEN|INS|LOC|DAT):/, it => !!caseIn(cell(it)) && many(cell(it)) === (n === 'pl')) }),
    gender: s => ({ t: SLOT_T[s], rules: [], fits: inRules(AGREE, it => slotIn(cell(it)) === s) }),
    person: p => ({ t: WHO[p], rules: [], fits: inRules(VERBS, it => personIn(cell(it)) === p) }),
    time: x => ({ t: TIME[x], rules: [], fits: inRules(VERBS, it => timeIn(cell(it)) === x) }),
    aspect: a => ({ t: a === 'pf' ? 'perfective' : 'imperfective', rules: PL.RULE_LIST.filter(r => (a === 'pf' ? /^(ASP:pf|FUT:pf)$/ : /^(ASP:ipf|FUT:bede)$/).test(r.id)),
      fits: it => /^(ASP|FUT|IMP):/.test(it.rule) && it.type === 'cloze' && (PL.LEX[bare(it.ipf ? it.a : it.lemma)] || {}).asp === a }),
    rule: id => ({ t: PL.RULES[id].t, rules: [PL.RULES[id]], fits: it => it.rule === id && it.type !== 'lemma' }),
  };

  // Mistakes that are not a choice between two things have one side.
  const changes = it => typed(it) && /^(LOC|DAT|PL|GEN|INS|ACC|PRES|IMP|PAST|VOC):/.test(it.rule) && (() => {
    const L = lexOf(it), key = L && L.forms && cell(it);
    if (!key) return false;
    const end = PL.parts(it.a, { lemma: L.lemma, key }).filter(p => p.r === 'end').map(p => p.t).join(''), stem = norm(it.a).slice(0, it.a.length - end.length).replace(/i$/, '');
    return !norm(L.lemma).startsWith(stem);
  })();
  const ALONE = {
    sound: () => ({ t: 'The sounds before the ending', rules: [], fits: changes }),
    ending: c => ({ t: caseIn(c) ? `Which ending: ${CASE_NAME[caseIn(c)]} ${many(c) ? 'plural' : 'singular'}` : `Which ending: ${TIME[c] || 'verbs'}`, rules: [],
      fits: caseIn(c) ? it => typed(it) && PL.RULES[it.rule].module === 'cases' && cell(it) === c : inRules(VERBS, it => timeIn(cell(it)) === c) }),
    sie: () => ({ t: 'With or without *się*', rules: PL.RULE_LIST.filter(r => r.module === 'verbs' && /^SIE:/.test(r.id)), fits: it => /^SIE:/.test(it.rule) && it.type !== 'lemma' }),
  };

  // Asked for every card again and again, so each answer is kept.
  const once = f => { const seen = new Map(); return it => { if (!seen.has(it.id)) seen.set(it.id, !!f(it)); return seen.get(it.id); }; };

  const made = {};
  function mixup(key) {
    if (key in made) return made[key];
    const at = key.indexOf(':'), kind = at < 0 ? key : key.slice(0, at), rest = at < 0 ? '' : key.slice(at + 1), ids = rest.split('+');
    let sides = null;
    if (ALONE[kind]) sides = [{ id: rest || kind, ...ALONE[kind](rest) }];
    else if (SIDES[kind] && ids.length === 2 && ids.every(x => (kind === 'rule' ? PL.RULES[x] : ORDER[kind].includes(x)))) sides = ids.map(id => ({ id, ...SIDES[kind](id) }));
    if (sides) sides.forEach(s => { s.fits = once(s.fits); });
    return (made[key] = sides && { key, kind, sides, t: kind === 'rule' ? sides.map(s => s.t).join(' / ') : cap(sides.map(s => s.t).join(' or ')), fits: it => sides.some(s => s.fits(it)) });
  }

  Object.assign(PL, { slipOf, mixup });
})();
