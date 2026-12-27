/* ═══════════════════════════════════════════════════════════════
   srs.js — Scheduler and progress (pure logic, no DOM)

   Progress is tracked per RULE ("GEN after negation", "wy- = out"),
   never per sentence: sentences are fresh examples of a rule.

   A rule comes due in two ways, whichever happens first:
     - by cards: after a growing number of other cards, so a long
       session keeps mixing things;
     - by days: after a growing number of days, so a break of a week
       or a season is noticed.

   Levels: new → learning → familiar (3 clean answers in a row)
           → mastered (6 in a row, on at least 3 different days).
   One sitting can make a rule familiar, never mastered.

   Choosing the next card:
     1. something you missed a few cards ago, if it is time for it
     2. otherwise a rule: due ones first, plus a trickle of new ones
        while not too many are still being learned
     3. then an exercise for that rule: least seen first; recognising
        while the rule is young, producing once it is known

   Wrong answers are kept, and what was taken for what is counted
   (mixups.js): the accusative for the instrumental, przy- for wy-.
   Such a pair can be practised by itself, its two sides in turn, and is
   settled after eight clean answers in a row on cards of either side.

   Depends on: PL (core.js + compile.js)
   Exports: SRS (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const SRS = (() => {
  'use strict';

  const KEY = 'polski_v5';
  const OLD_KEY = 'polski_v4';
  const DAY = 86400000;
  const FAMILIAR = 3;
  const MASTERED = 6;
  const MASTER_DAYS = 3;
  // Days a rule can rest, by streak: 0, 1, 2, 3 …
  const REST = [0.5, 1, 1, 2, 4, 8, 16, 30, 60];
  // learning: how many rules may be "learning" at once; p: chance of a new rule while others wait
  const PACE = {
    gentle: { learning: 5, p: 0.2 },
    steady: { learning: 10, p: 0.35 },
    brisk: { learning: 20, p: 0.55 },
  };
  const REDO_AFTER = 6;      // cards until a missed exercise comes back
  const SETTLED = 8;         // clean answers until two things count as told apart
  const SLIPS = 200;         // how many wrong answers are kept

  let st = null;
  let storageOk = true;
  let clock = () => Date.now();

  /* ── State ── */

  function fresh() {
    return {
      v: 5,
      pos: 0,                // cards answered so far
      skills: {},            // rule id → { n, ok, bad, st, ease, ivl, due, t, days, day }
      items: {},             // exercise id → { n, bad, last }
      redo: [],              // missed exercises waiting to return: { id, at }
      flags: {},             // exercises the learner doubts: { id: when }
      slips: [],             // the last wrong answers: { i: exercise id, g: what was given, d: day }
      mix: {},               // what was taken for what: { key: { n: how often, calm: clean answers since, d: last day } }
      own: [],               // cards the learner added: { rule, cue, s, t, from, day }, see PL.addOwn
      tales: {},             // stories: { id: { got: [per gap: c clean, h with help, w missed; c:przy with that prefix instead], n: times finished } }
      off: {},               // sections left out of mixed practice: { module id: true }
      scope: null,           // what is being practised: null (everything) or { kind, id }; kind: module, group, rule, mix
      prefs: { pace: 'steady', finnish: true, table: false, whole: false, words: false },
      stats: { total: 0, ok: 0, day: '', dayN: 0, dayOk: 0, days: 0 },
      lastRule: null,
      lastLemma: null,
      recent: [],
    };
  }

  // The learner's own calendar day, not UTC: 1 a.m. in Helsinki is already tomorrow.
  function dayKey(ms) {
    const d = new Date(ms);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // Progress saved by the previous version (no dates, sections and drilling stored differently).
  function fromV4(old) {
    const s = fresh();
    const now = clock();
    s.pos = old.pos || 0;
    Object.entries(old.skills || {}).forEach(([id, k]) => {
      if (k.n) s.skills[id] = { n: k.n, ok: k.ok, bad: k.bad, st: k.st, ease: k.ease, ivl: k.ivl, due: k.due, t: now, days: 1, day: dayKey(now) };
    });
    Object.entries(old.items || {}).forEach(([id, k]) => { s.items[id] = { n: k.n, bad: k.bad, last: k.last }; });
    Object.entries((old.off && old.off.modules) || {}).forEach(([id, off]) => { if (off) s.off[id] = true; });
    s.prefs.pace = { fewer: 'gentle', normal: 'steady', more: 'brisk' }[old.newRate] || 'steady';
    s.stats = Object.assign(s.stats, { total: (old.stats || {}).total || 0, ok: (old.stats || {}).ok || 0 });
    return s;
  }

  function adopt(data) {
    if (data && data.v === 4 && data.skills) data = fromV4(data);
    if (!data || data.v !== 5 || typeof data.skills !== 'object') throw new Error('this is not a Polski progress file');
    const base = fresh();
    st = Object.assign(base, data, {
      prefs: Object.assign(base.prefs, data.prefs), stats: Object.assign(base.stats, data.stats),
      off: Object.assign({}, data.off), flags: Object.assign({}, data.flags), own: Array.isArray(data.own) ? data.own : [],
      slips: Array.isArray(data.slips) ? data.slips : [], mix: Object.assign({}, data.mix), tales: Object.assign({}, data.tales),
    });
    delete st.exported;
    bringOwn();
    st.redo = (data.redo || []).filter(r => PL.ITEM[r.id]);
    if (!PACE[st.prefs.pace]) st.prefs.pace = 'steady';
    if (st.scope && !rulesIn(st.scope).length) st.scope = null;
  }

  /* ── Cards the learner added ── */

  // The state holds what they say; the exercises are made from it, anew whenever another state moves in.
  function bringOwn() {
    PL.clearOwn();
    st.own = st.own.filter(c => c && PL.addOwn(c));
  }

  // Returns the exercises that were made of the cards; a card that does not hold up is left out.
  function addOwn(cards) {
    const made = cards.map(c => ({ ...c, day: dayKey(clock()) })).map(c => PL.addOwn(c)).filter(Boolean);
    st.own = st.own.concat(made.map(it => it.own));
    save();
    return made;
  }

  function removeOwn(id) {
    const it = PL.ITEM[id];
    if (!it || !it.own) return;
    st.own = st.own.filter(c => c !== it.own);
    PL.dropOwn(id);
    delete st.items[id];
    delete st.flags[id];
    st.redo = st.redo.filter(r => r.id !== id);
    st.recent = st.recent.filter(x => x !== id);
    save();
  }

  const ownCards = () => PL.ITEMS.filter(it => it.own);

  // Words of the last cards, so that new sentences and texts bring some of them back.
  const lately = () => [...new Set(st.recent.map(id => (PL.ITEM[id] || {}).lemma).filter(Boolean))].slice(-12);

  function load() {
    st = fresh();
    try {
      const raw = localStorage.getItem(KEY) || localStorage.getItem(OLD_KEY);
      if (raw) adopt(JSON.parse(raw));
    } catch (e) {
      if (e instanceof SyntaxError || /not a Polski/.test(e.message)) st = fresh();
      else storageOk = false;
    }
    return st;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(st));
      storageOk = true;
    } catch (e) {
      storageOk = false;
    }
  }

  const skill = id => st.skills[id] || null;
  const met = id => !!(st.skills[id] && st.skills[id].n);

  function level(id) {
    const s = st.skills[id];
    if (!s || !s.n) return 0;
    if (s.st >= MASTERED && s.days >= MASTER_DAYS) return 3;
    return s.st >= FAMILIAR ? 2 : 1;
  }

  /* ── Coming due ── */

  const rest = s => REST[Math.min(Math.max(0, Math.floor(s.st)), REST.length - 1)] * DAY;

  function isDue(id) {
    const s = st.skills[id];
    return !!s && s.n > 0 && (s.due <= st.pos || clock() - s.t >= rest(s));
  }

  // How far past due, on a scale of 0 (just now) to about 6 (long ago).
  function lateness(id) {
    const s = st.skills[id];
    const cards = Math.max(0, Math.min(st.pos - s.due, 40)) / 7;
    const days = Math.max(0, Math.min((clock() - s.t) / rest(s) - 1, 6));
    return Math.max(cards, days);
  }

  /* ── What is being practised ── */

  // Some rules, and collections of words, hang on a preference: those about Finnish.
  const wanted = x => !x.only || !!st.prefs[x.only];
  const shown = r => !!r.count && wanted(r);

  function rulesIn(scope) {
    const all = PL.RULE_LIST.filter(shown);
    if (!scope) return all.filter(r => !st.off[r.module]);
    if (scope.kind === 'module') return all.filter(r => r.module === scope.id);
    if (scope.kind === 'group') return all.filter(r => r.group === scope.id);
    if (scope.kind === 'mix') { const m = PL.mixup(scope.id); return m ? having(all, m.fits) : []; }
    return all.filter(r => r.id === scope.id);
  }

  const having = (rules, fits) => rules.filter(r => (PL.BY_RULE[r.id] || []).some(fits));
  const activeRules = () => rulesIn(st.scope);

  function setScope(kind, id) {
    st.scope = kind && kind !== 'all' ? { kind, id } : null;
    if (st.scope && !rulesIn(st.scope).length) st.scope = null;
    st.lastRule = null;
    save();
  }

  // Leave a section out of mixed practice (or bring it back). The last one always stays.
  function setModule(id, on) {
    if (on) delete st.off[id]; else st.off[id] = true;
    if (!rulesIn(null).length) delete st.off[id];
    save();
    return !st.off[id];
  }

  /* ── Picking ── */

  function weighted(list, weightFn) {
    const ws = list.map(x => Math.max(0, weightFn(x)));
    const total = ws.reduce((a, b) => a + b, 0);
    if (total <= 0) return list[Math.floor(Math.random() * list.length)];
    let r = Math.random() * total;
    for (let i = 0; i < list.length; i++) {
      r -= ws[i];
      if (r <= 0) return list[i];
    }
    return list[list.length - 1];
  }

  // A rule with a card the learner has added and not seen yet should not keep them waiting for long.
  const unseenOwn = it => it.own && !st.items[it.id];
  function brought(r) {
    const s = st.skills[r.id];
    return (PL.BY_RULE[r.id] || []).some(unseenOwn) && (!met(r.id) || st.pos - (s.due - s.ivl) >= 8);
  }

  function pickFresh(rules) {
    const first = rules.filter(brought);
    if (first.length) return weighted(first, r => r.f);
    // Balance sections: favour the one that is behind. Each rule that a section is ahead makes it three times less
    // likely, so that nobody goes sixty cards without seeing one of them at all. A section with four times as many
    // rules moves twice as fast.
    const byMod = {};
    rules.forEach(r => { (byMod[r.module] = byMod[r.module] || []).push(r); });
    const mods = Object.keys(byMod).map(m => {
      const all = PL.RULE_LIST.filter(r => r.module === m && shown(r)), pace = Math.sqrt(all.length);
      return { m, pace, way: all.filter(r => met(r.id)).length / pace };
    });
    const least = Math.min(...mods.map(x => x.way));
    const mod = weighted(mods, x => 3 ** -((x.way - least) * x.pace)).m;
    // Roughly in teaching order, but not strictly: any of the next few.
    return weighted(byMod[mod].slice().sort((a, b) => a.ord - b.ord).slice(0, 3), r => r.f);
  }

  const weakness = r => { const s = st.skills[r.id]; return s ? 1 + 2 * s.bad / (s.n + 2) : 1; };
  const common = r => 0.55 + 0.15 * r.f;

  // Practising whole sentences: only rules that have some, if there are any here.
  const writable = r => (PL.BY_RULE[r.id] || []).some(PL.canWrite);
  function pool() {
    const all = activeRules(), able = st.prefs.whole ? all.filter(writable) : all;
    return able.length ? able : all;
  }

  function pickRule() {
    const act = pool();
    if (act.length < 2) return act[0] || null;
    const seen = act.filter(r => met(r.id));
    const unseen = act.filter(r => !met(r.id));
    const notLast = r => r.id !== st.lastRule;
    const learning = seen.filter(r => level(r.id) < 2).length;
    const due = seen.filter(r => (isDue(r.id) || brought(r)) && notLast(r));
    const pace = PACE[st.prefs.pace];

    if (unseen.length && learning < pace.learning && (!due.length || Math.random() < pace.p)) return pickFresh(unseen);
    if (due.length) return weighted(due, r => (1 + lateness(r.id)) * weakness(r) * common(r) * (brought(r) ? 4 : 1));
    if (unseen.length && learning < pace.learning * 1.5) return pickFresh(unseen);
    // Nothing is due: one of the soonest, favouring weak ones.
    const soon = seen.filter(notLast).sort((a, b) => st.skills[a.id].due - st.skills[b.id].due).slice(0, 6);
    if (!soon.length) return unseen.length ? pickFresh(unseen) : act[0];
    return weighted(soon, r => weakness(r) * common(r));
  }

  function pickItem(rule, fits) {
    const all = (PL.BY_RULE[rule.id] || []).filter(it => !fits || fits(it));
    if (!all.length) return null;
    const isNew = !met(rule.id);
    // A new rule still introduces itself with one of its ordinary cards.
    let list = st.prefs.whole && !isNew && writable(rule) ? all.filter(PL.canWrite) : all;
    if (brought(rule)) list = list.filter(unseenOwn).length ? list.filter(unseenOwn) : list;
    const young = level(rule.id) <= 1;
    const recent = new Set(st.recent);
    return weighted(list, it => {
      const seen = st.items[it.id];
      let w = 1 / (1 + 1.5 * (seen ? seen.n : 0));
      if (seen && seen.bad) w *= 1.3;
      if (recent.has(it.id)) w *= 0.05;
      if (it.lemma && it.lemma === st.lastLemma) w *= 0.5;
      if (it.recog) w *= young ? 1.25 : 0.6;
      else w *= young ? 0.9 : 1.3;
      if (it.type === 'why' || it.type === 'sense' || it.type === 'lemma') w *= 0.6;
      // A new rule introduces itself first, so these questions would answer themselves.
      if (isNew && (it.type === 'why' || it.type === 'stamp')) w *= 0.0001;
      return w;
    });
  }

  function next() {
    const card = pick();
    return card && { ...card, whole: st.prefs.whole && !card.isNew && PL.canWrite(card.item) };
  }

  // Two things that get mixed up: mostly the other side than last time, but not so strictly that the turn gives it away.
  let lastSide = null;
  function pickMixed(mix) {
    const all = activeRules(), sides = mix.sides.filter(s => having(all, s.fits).length);
    const side = weighted(sides, s => (s.id === lastSide ? 1 : 2));
    lastSide = side.id;
    const rules = having(all, side.fits), rule = weighted(rules, r => (r.id === st.lastRule && rules.length > 1 ? 0.2 : 1) * weakness(r) * common(r));
    return { rule, item: pickItem(rule, side.fits) };
  }

  function pick() {
    const on = new Set(activeRules().map(r => r.id)), mix = st.scope && st.scope.kind === 'mix' ? PL.mixup(st.scope.id) : null;
    const again = st.redo.find(r => r.at <= st.pos && PL.ITEM[r.id] && on.has(PL.ITEM[r.id].rule) && (!mix || mix.fits(PL.ITEM[r.id])));
    if (again) {
      const item = PL.ITEM[again.id];
      return { item, rule: PL.RULES[item.rule], level: level(item.rule), isNew: false, again: true };
    }
    const { rule, item } = mix ? pickMixed(mix) : (rule => ({ rule, item: rule && pickItem(rule) }))(pickRule());
    return item ? { item, rule, level: level(rule.id), isNew: !met(rule.id), again: false } : null;
  }

  /* ── Recording an answer ──
     result: 'clean'  — right first time, no hints
             'hint'   — right, but after the rule or the table
             'choice' — right, but picked from options
             'wrong'  — a wrong attempt, or the answer was shown
             'other'  — a whole sentence said in other words: the card counts, but it
                        tells nothing about the rule, which stays as it was  */

  function record(item, result) {
    const now = clock(), today = dayKey(now), pos = st.pos;
    const before = level(item.rule);
    if (result === 'other') { exercise(item, result, today, pos); return { from: before, to: before }; }
    const s = st.skills[item.rule] || (st.skills[item.rule] = { n: 0, ok: 0, bad: 0, st: 0, ease: 2.3, ivl: 0, due: 0, t: 0, days: 0, day: '' });
    s.n++;
    if (result === 'wrong') {
      s.bad++;
      // One level down, not back to zero: a slip on a known rule is not a rule forgotten.
      s.st = before === 3 || s.st >= MASTERED ? FAMILIAR : before === 2 ? 1 : 0;
      s.ease = Math.max(1.3, s.ease - 0.2);
      s.ivl = 2;
    } else {
      s.ok++;
      if (result === 'clean') {
        s.st += 1;
        s.ease = Math.min(3, s.ease + 0.1);
        s.ivl = s.ivl < 3 ? 4 : s.ivl * s.ease;
        if (s.day !== today) { s.days++; s.day = today; }
      } else if (result === 'hint') {
        s.st += 0.5;
        s.ivl = Math.max(3, s.ivl * 1.3);
      } else s.ivl = 3;
    }
    s.ivl = Math.min(s.ivl, 400);
    s.due = pos + Math.max(2, Math.round(s.ivl * (0.85 + Math.random() * 0.3)));
    s.t = now;
    exercise(item, result, today, pos);
    return { from: before, to: level(item.rule) };
  }

  // The first wrong answer to a card. Returns what was taken for what, and how many times by now, or null.
  function slip(item, given) {
    const d = dayKey(clock()), g = String(given || '').trim().slice(0, 60);
    if (!g) return null;
    st.slips = st.slips.concat({ i: item.id, g, d }).slice(-SLIPS);
    const x = PL.slipOf(item, g), was = x && st.mix[x.key];
    if (x) st.mix[x.key] = { n: was && was.calm < SETTLED ? was.n + 1 : 1, calm: 0, d };
    save();
    return x && { ...x, n: st.mix[x.key].n };
  }

  // The last wrong answers, the newest first: [{ it, given }]
  const lastSlips = () => st.slips.map(s => ({ it: PL.ITEM[s.i], given: s.g })).filter(s => s.it).reverse();

  // What has been mixed up more than once: { key, n, calm, d, settled, mix: the pair, eg: [{ it, given, d, want, got }] },
  // those still going on first.
  function mixups() {
    const eg = {};
    st.slips.forEach(s => {
      const it = PL.ITEM[s.i], x = it && PL.slipOf(it, s.g);
      if (x) (eg[x.key] = eg[x.key] || []).unshift({ it, given: s.g, d: s.d, want: x.want, got: x.got });
    });
    return Object.entries(st.mix).map(([key, t]) => ({ ...t, key, settled: t.calm >= SETTLED, mix: PL.mixup(key), eg: eg[key] || [] }))
      .filter(m => m.mix && m.n > 1)
      .sort((a, b) => a.settled - b.settled || b.d.localeCompare(a.d) || b.n - a.n);
  }

  // The exercise itself: missed ones come back until they are answered cleanly.
  function exercise(item, result, today, pos) {
    const x = st.items[item.id] || (st.items[item.id] = { n: 0, bad: 0, last: -1 });
    const waiting = st.redo.some(r => r.id === item.id);
    x.n++;
    x.last = pos;
    if (result === 'wrong') x.bad++;
    if (result === 'clean') Object.entries(st.mix).forEach(([key, t]) => { const m = PL.mixup(key); if (m && m.fits(item)) t.calm++; });
    st.redo = st.redo.filter(r => r.id !== item.id);
    if (result === 'wrong') st.redo.push({ id: item.id, at: pos + REDO_AFTER });
    else if (waiting && result !== 'clean') st.redo.push({ id: item.id, at: pos + 2 * REDO_AFTER });
    st.redo = st.redo.slice(-15);

    st.pos++;
    st.lastRule = item.rule;
    st.lastLemma = item.lemma || null;
    st.recent = st.recent.concat(item.id).slice(-25);

    const S = st.stats;
    if (S.day !== today) { S.day = today; S.dayN = 0; S.dayOk = 0; S.days++; }
    S.total++;
    S.dayN++;
    if (result !== 'wrong') { S.ok++; S.dayOk++; }
    save();
  }

  /* ── Stories ── */

  // How far a story has got: { got, n }.
  const told = id => ({ got: [], n: 0, ...st.tales[id] });
  function tell(id, got, finished) {
    st.tales[id] = { got, n: told(id).n + (finished ? 1 : 0) };
    save();
  }

  // "Something is off with this card": kept with the progress, for whoever maintains the content.
  function flag(id) {
    if (st.flags[id]) delete st.flags[id]; else st.flags[id] = dayKey(clock());
    save();
    return !!st.flags[id];
  }

  // Evidence from outside the cards (free writing): these rules went wrong, bring them forward.
  function nudge(ruleIds) {
    ruleIds.filter(id => PL.RULES[id] && PL.RULES[id].count).forEach(id => {
      const s = st.skills[id] || (st.skills[id] = { n: 0, ok: 0, bad: 0, st: 0, ease: 2.3, ivl: 0, due: 0, t: clock(), days: 0, day: '' });
      if (!s.n) { s.n = 1; s.bad = 1; }
      s.due = st.pos;
      s.st = Math.max(0, s.st - 1);
    });
    save();
  }

  /* ── Summaries ── */

  function counts(ruleIds) {
    const c = { total: 0, met: 0, familiar: 0, mastered: 0 };
    ruleIds.forEach(id => {
      if (!PL.RULES[id] || !PL.RULES[id].count) return;
      const l = level(id);
      c.total++;
      if (l >= 1) c.met++;
      if (l >= 2) c.familiar++;
      if (l >= 3) c.mastered++;
    });
    return c;
  }

  const today = () => (st.stats.day === dayKey(clock()) ? { n: st.stats.dayN, ok: st.stats.dayOk } : { n: 0, ok: 0 });

  /* ── Export / import / reset ── */

  function exportJSON() {
    return JSON.stringify(Object.assign({ exported: new Date(clock()).toISOString() }, st), null, 1);
  }

  function importJSON(text) {
    const keep = st;
    try { adopt(JSON.parse(text)); } catch (e) { st = keep; bringOwn(); throw e; }
    save();
  }

  function reset() {
    const prefs = st.prefs;
    st = Object.assign(fresh(), { prefs });
    bringOwn();
    try { localStorage.removeItem(KEY); localStorage.removeItem(OLD_KEY); } catch (e) { /* nothing to remove */ }
    save();
  }

  return {
    get state() { return st; },
    get storageOk() { return storageOk; },
    set clock(fn) { clock = fn; },          // for tests
    PACE, load, save, skill, met, level, isDue, activeRules, rulesIn, setScope, setModule,
    addOwn, removeOwn, ownCards, lately,
    next, pickItem, record, slip, mixups, lastSlips, flag, nudge, told, tell, counts, today, exportJSON, importJSON, reset,
    wanted, shown,
    setPref(k, v) { st.prefs[k] = v; if (st.scope && !rulesIn(st.scope).length) st.scope = null; save(); },
  };
})();
