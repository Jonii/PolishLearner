/* ═══════════════════════════════════════════════════════════════
   dictionary.js — Tables for thousands of words, opened when met

   data/dictionary.js has one short line per word and a list of the
   patterns they share. Two uses:

   1. What the site's own words lacked: full tables for the family words
      and participles for the verbs. These join PL.LEX at the start.
   2. Some fifteen thousand more words, for reading. Written out,
      they would be a quarter of a million forms, so a word joins PL.LEX
      only when it is needed, marked `extra`: the exercises leave it alone.

     PL.meet('kanapkach')     a form in a text: opens kanapka
     PL.openWord('kanapka')   the same, by its dictionary form

   meet() also teaches FORM_INDEX the forms no table lists: zrobionego
   (← zrobiony), czytaniem (← czytanie), najlepszych.

     PL.find('borrow')        looks a word up: English, or any Polish form

   Depends on: PL (core.js, morph.js, compile.js)
   Adds to PL: dictionary(), siteTables(), meet(), sayable(), openWord(), wordRow(), glossOf(), builtFrom(), find(), wordCount(), takesObject(),
     adjectiveOf(), and for derive.js rows(), rowOf(), placeOf(), endingsOf(), newRow(), tableOf()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  let data = null;           // the file as it came
  let unread = false;        // its word list has not been split yet
  const PATTERNS = [];
  const WORDS = [];          // { w, seg, p, m, from, pair, rule, says, rank }, the commonest first
  const ROW = {};            // word → row; those that never change have one too, without a pattern
  const STEMS = {};          // beginning of the word (lower case) → rows
  const MADE = {};           // word → words built from it

  const bare = w => w.replace(/ się$/, '');
  const lines = s => s.trim().split('\n').filter(Boolean);
  const lower = s => s.toLocaleLowerCase('pl');

  // 'roz-|wiąza|-nie 12 solution <rozwiązać ~NOM:vn' and, for a word that never changes, the same without the number
  const LINE = /^(\S+) (?:(\d+) )?(.*?)(?: <(\S+))?(?: =(\S+))?(?: ~(\S+))?(?: #(.*))?$/;
  function rowOf(line, numbered) {
    const [, seg, n, m, from, pair, rule, says] = LINE.exec(numbered ? line : line.replace(' ', ' 0 '));
    const cut = /\|/.test(seg);      // the hyphen of an uncut word is its own: e-mail
    return { w: cut ? seg.replace(/[|-]/g, '') : seg, seg: cut ? seg : null, p: numbered ? PATTERNS[+n] : null, m, from, pair, rule, says };
  }

  function dictionary(d) {
    data = d;
    unread = true;
    PATTERNS.push(...lines(d.patterns).map(text => {
      const [head, ...cells] = text.split('|');
      const end = (head === 'a' ? cells[0].split(' ')[0] : cells[0]).replace(/^0$/, '');
      return { kind: head[0], sort: head.slice(1), cells, end };
    }));
  }

  // Can this verb be done to something? czytać can, spać cannot. A few that lack the participle still take an object
  // (wolę kawę), and a few that have one in the books hardly ever do. Pęknięty, zamarznięty: that says what has become of the
  // doer, there is no object (pękło lustro).
  const YET = /^(woleć|umieć|prze(jść|chodzić)|obejść|najść|(za)?ryzykować|odpowiedzieć)$/;
  const HARDLY = new Set(`kosztować czekać głosować zerknąć wyglądać zasłużyć zadbać pomyśleć gadać marzyć zatęsknić żartować wracać wrócić wyjeżdżać docierać dotrzeć dochodzić
    zrezygnować zwlekać telefonować odpocząć zwątpić panować dominować decydować zadecydować
    pęknąć popękać zamarznąć przemarznąć przemarzać zmarznąć zmoknąć przemoknąć przesiąknąć schnąć uschnąć wyschnąć zaschnąć zwiędnąć ostygnąć wystygnąć zastygnąć zmięknąć
    zakrzepnąć opuchnąć spuchnąć zakwitnąć rozkwitnąć dorosnąć odrosnąć urosnąć wyrosnąć przyrosnąć zrosnąć rozrosnąć zatonąć wyginąć skonać spełznąć wpełznąć nadciągnąć nadciągać
    opadać odstawać wystawać wezbrać ruszyć wyruszyć wyruszać zmierzać wylatywać sunąć szybować zboczyć zsiąść nadepnąć wdepnąć przebrnąć machnąć kiwnąć ochrypnąć ochłonąć
    odchrząknąć pisnąć piać zapiać krwawić łzawić śnieżyć lśnić obowiązywać uczęszczać asystować protestować zaprotestować zapłakać kłamać spanikować ześwirować zbankrutować
    wypocząć wypoczywać zaspać stacjonować pudłować potańczyć ucierpieć zasmakować zapracować wymięknąć handlować władać żonglować dyskutować zawinić`.split(/\s+/));
  let alone = null;
  function passive(w) {
    alone = alone || new Set(data && data.alone ? data.alone.trim().split(/\s+/) : []);
    return !alone.has(bare(w));
  }
  function takesObject(w) {
    const v = bare(w);
    return YET.test(v) || (passive(v) && !HARDLY.has(v) && !/(lecieć|paść)$/.test(v));
  }

  /* ── From pattern to table ── */

  const stemOf = r => r.w.slice(0, r.w.length - r.p.end.length);

  // 'u/a' on kot → 'kotu/kota'; 0 adds nothing; - is a missing form
  const put = (stem, cell) => (cell === '-' ? '-' : cell.split('/').map(e => stem + (e === '0' ? '' : e)).join('/'));
  const all = (stem, cells) => (cells ? cells.split(' ').map(c => put(stem, c)).join(' ') : null);

  // What PL.noun, PL.verb, PL.adj and PL.pronoun want to be told.
  function definition(p, stem) {
    if (p.kind === 'n') return { g: p.sort, sg: all(stem, p.cells[1]), pl: all(stem, p.cells[2]) };
    if (p.kind === 'q') {
      // 'a;t/ie;f/óch;v': dwa for masculine and neuter things, dwie for feminine ones, dwóch for men
      const goes = {};
      p.cells[1].split(' ').forEach((c, i) => c.split('/').forEach(e => { const [end, sort] = e.split(';'); if (sort) goes[`${PL.CASES[i]}.${put(stem, end)}`] = sort; }));
      return { forms: all(stem, p.cells[1].replace(/;[a-z]/g, '')), goes };
    }
    if (p.kind === 'v') {
      const [, pres, imp, past, ...rest] = p.cells;
      const [vn, pp, pa, ap, past1, imps] = rest.map(c => (c && c !== '-' ? put(stem, c) : null));
      return { asp: p.sort === 'pf' ? 'pf' : 'impf', pres: all(stem, pres), imp: all(stem, imp), past: all(stem, past), vn, pp, pa, ap, past1, imps };
    }
    const [, vir, comp] = p.cells[0].split(' ');
    return { vir: put(stem, vir), comp: comp ? (comp[0] === '=' ? comp.slice(1) : put(stem, comp)) : null };
  }

  function enter(row, more) {
    if (PL.LEX[row.w]) return PL.LEX[row.w];
    const d = Object.assign(definition(row.p, stemOf(row)), { m: row.m }, more);
    ({ n: PL.noun, v: PL.verb, a: PL.adj, q: PL.pronoun })[row.p.kind](row.w, d);
    const L = PL.LEX[row.w], comp = d.comp && PL.LEX[d.comp];
    if (row.p.kind === 'q') Object.assign(L, { num: true, goes: d.goes });
    if (comp && comp.compOf === row.w) comp.extra = L.extra;
    return L;
  }

  /* ── 1. What the site's own words lacked ── */

  // Called by PL.compile(), before the forms are indexed.
  function siteTables() {
    if (!data) return;
    const meaning = {}, more = {}, both = PL.bothWays();
    PL.NESTS.forEach(n => n.m.forEach(([w, , m, , , x]) => { meaning[bare(w)] = meaning[bare(w)] || m; more[bare(w)] = { ...x, ...more[bare(w)] }; }));
    lines(data.families).forEach(line => {
      const [w, n, place] = line.split(' '), { pair = null, pf } = more[w] || {};
      if (!meaning[w]) return;
      const L = enter({ w, p: PATTERNS[+n], m: both(w) || meaning[w] }, { pair });
      L.rank = L.rank || place * 100;
      if (pf && L.pos === 'verb') L.ipfOf = pf;
    });
    lines(data.rare).forEach(line => {
      const [w, place] = line.split(' '), L = PL.lexOf(w);
      if (L && !L.rank) L.rank = place * 100;
    });
    lines(data.verbs).forEach(line => {
      const [w, ...cells] = line.split(' ');
      const L = PL.LEX[w.replace('_', ' ')];
      if (!L) return;
      cells.forEach(c => { const [k, v] = c.split('='); if (!L.forms[k]) L.forms[k] = v.split('/'); });
      PL.impersonal(L.forms);
    });

    const little = {}, grades = [];
    Object.values(PL.LEX).forEach(L => { if (L.adv) little[L.adv] = L.advM || `${PL.gloss1(L.m)} (how)`; });
    lines(data.little).forEach(line => {
      const grade = /^(\S+) =(com|sup) (.*)$/.exec(line);
      if (grade) { grades.push(grade); return; }
      const row = rowOf(line, false);
      little[row.w] = row.m;
      if (row.seg) ROW[row.w] = row;
    });
    grades.forEach(([, w, how, from]) => { GRADE[w] = from; if (!little[w]) little[w] = PL.graded(PL.gloss1(PL.LITTLE[from] || meaning[from] || little[from]), how === 'sup', true); });
    Object.keys(meaning).forEach(w => { delete little[w]; });       // a family says it better
    Object.keys(little).forEach(w => { if (!PL.LITTLE[w]) PL.LITTLE[w] = little[w]; });
    Object.entries(data.prepositions).forEach(([w, cases]) => { if (!PL.PREP[w]) PL.prepositions({ [w]: cases }); });
  }

  /* ── 2. The other words, one at a time ── */

  function read() {
    if (!unread) return;
    unread = false;
    // The place of a word among all words: those that stand in a family are counted in, so that it does not matter to the
    // others where a word has its line.
    const taken = lines(data.families).map(line => line.split(' ')[2] * 100).sort((a, b) => a - b);
    let rank = 0, met = 0;
    lines(data.words).forEach(line => {
      while (taken[met] <= rank) { met++; rank++; }
      const row = Object.assign(rowOf(line, true), { rank: rank++ });
      WORDS.push(row);
      ROW[row.w] = row;
      const stem = lower(stemOf(row));
      (STEMS[stem] = STEMS[stem] || []).push(row);
      if (row.from) (MADE[row.from] = MADE[row.from] || []).push(row.w);
    });
    // Comparatives with a stem of their own (=lepszy) cannot be found from the adjective's.
    WORDS.filter(r => r.p.kind === 'a' && / =/.test(r.p.cells[0])).forEach(open);
  }

  // Its place in the order of all words, the commonest being 0. What the site has written out by hand is common, too,
  // unless the data says otherwise.
  const placeOf = L => (L.row ? L.row.rank : L.rank || 0);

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
    if (PL.AFTER_VERB[k]) openWord(PL.AFTER_VERB[k].of);
    superlative(k);
    followed(k);
    declined(k);
    twofold(k);
  }

  // Would anybody say it? tarzań, “of wallowings”, and dozo, “O dose!”, are in the tables, and no one who typed tarzan or
  // dożo meant them.
  function sayable(form) {
    meet(form);
    return (PL.FORM_INDEX[PL.norm(form)] || []).some(({ lemma, key }) => {
      const L = PL.LEX[lemma];
      return !/^vn\.pl/.test(key) && !(key === 'sg.VOC' && L.g !== 'm1' && placeOf(L) > 3000 && !/(ko|ku|[scn]iu)$/.test(form));
    });
  }

  // uwielbiając, siedziano, zrobiwszy: in no table, but the verb is known and its stems say the rest. From each such form
  // the way back to one that is in the table: uwielbiają, siedziało, zrobił. And the verb found has to make the word again.
  const WAY_BACK = [[/łom$/, 'ło', 'past.1sg.n'], [/łoś$/, 'ło', 'past.2sg.n'], [/łobym$/, 'ło', 'cond.1sg.n'], [/łobyś$/, 'ło', 'cond.2sg.n'], [/ąc$/, 'ą', 'ap'], [/ący$/, 'ą', 'pa'], [/wszy$/, 'ł', 'ant'], [/łszy$/, 'ł', 'ant'],
    ...[['o', 'imps'], ['y', 'pp']].flatMap(([e, key]) => [[`an${e}`, 'ało'], [`on${e}`, 'ę'], [`ięt${e}`, 'ąć'], [`ęt${e}`, 'ąć'], [`rt${e}`, 'rł'], [`t${e}`, 'ć']].map(([from, to]) => [new RegExp(`${from}$`), to, key])),
    [/anie$/, 'ało', 'vn'], [/enie$/, 'ę', 'vn'], [/enie$/, 'eć', 'vn'], [/ięcie$/, 'ąć', 'vn'], [/ęcie$/, 'ąć', 'vn'], [/rcie$/, 'rł', 'vn'], [/cie$/, 'ć', 'vn'], [/enie$/, 'ony', 'vn'], [/anie$/, 'any', 'vn']];
  function followed(k) {
    if (k.length < 5 || PL.FORM_INDEX[k]) return;
    WAY_BACK.forEach(([end, back, key]) => {
      if (!end.test(k)) return;
      const f = k.replace(end, back);
      if (f === k) return;
      meet(f);
      (PL.FORM_INDEX[f] || []).forEach(({ lemma }) => { const L = PL.LEX[lemma]; if (L && L.pos === 'verb' && !L.now && !L.bound && !L.forms[key] && (key !== 'pp' || passive(lemma)) && PL.follows(L, key).includes(k)) note(k, lemma, key); });
    });
  }

  // najlepszych ← lepszy
  function superlative(k) {
    if (!/^naj...../.test(k) || PL.FORM_INDEX[k]) return;
    const rest = k.slice(3);
    meet(rest);
    const L = (PL.FORM_INDEX[rest] || []).map(x => PL.LEX[x.lemma]).find(x => x.compOf);
    if (!L) return;
    const w = `naj${L.lemma}`;
    PL.adj(w, { vir: w.replace(/szy$/, 'si'), m: PL.graded(PL.LEX[L.compOf].m, true), hidden: true });
    PL.LEX[w].supOf = L.compOf;
    PL.indexForms(PL.LEX[w]);
  }

  // polsko-angielskiego: two adjectives side by side. The first ends in -o, the second is declined for both.
  // Beside another adjective some have one of their meanings only: społeczno-kulturalny is no question of manners.
  const BESIDE = { kulturalny: 'cultural', słowny: 'verbal', jasny: 'light', ciemny: 'dark' };
  function twofold(k) {
    const [, first, second] = /^(\p{L}{2,}o)-(\p{L}{3,})$/u.exec(k) || [];
    if (!first) return;
    const adjective = w => { meet(w); return (PL.LEX[w] || {}).pos === 'adj' ? PL.LEX[w] : null; }, stem = first.slice(0, -1);
    const A = adjective(`${stem}y`) || adjective(`${stem}i`);
    meet(second);
    if (A) [...new Set((PL.FORM_INDEX[second] || []).map(x => x.lemma))].map(w => PL.LEX[w]).filter(B => B.pos === 'adj' && !B.hidden).forEach(B => {
      const w = `${first}-${B.lemma}`, [a, b] = [A, B].map(L => BESIDE[L.lemma] || PL.gloss1(L.m));
      if (PL.LEX[w]) return;
      const m = /^(północ|połud)/.test(first) && /^(wsch|zach)/.test(B.lemma) ? `${a.replace(/ern$/, '')}-${b}` : /^\p{Lu}/u.test(a) && /^\p{Lu}/u.test(b) ? `${a}-${b}` : /^(jasn|ciemn)o$/.test(first) ? `${a} ${b} (properly one word: ${first}${B.lemma})` : `${a} and ${b}`;
      PL.adj(w, { vir: `${first}-${B.forms['v.NOM'][0]}`, m, extra: true });
      ROW[w] = { w, m, p: { kind: 'a' }, from: B.lemma, seg: `${stem}|-o--|${B.lemma}`, says: `${a}||${b}`, rule: 'CMP:compound' };
      PL.indexForms(PL.LEX[w]);
    });
  }

  // zrobionego ← zrobiony, czytającej ← czytający, czytaniem ← czytanie
  const ADJ = Object.entries(PL.adjForms('~y', '~i')).filter(([key]) => key !== 'v.NOM').flatMap(([key, vals]) => vals.map(v => [v.slice(1), key]));
  const VN = Object.entries({ 'sg.GEN': 'a', 'sg.DAT': 'u', 'sg.INS': 'em', 'sg.LOC': 'u', 'pl.NOM': 'a', 'pl.ACC': 'a', 'pl.DAT': 'om', 'pl.INS': 'ami', 'pl.LOC': 'ach' }).map(([key, e]) => [e, key]);
  const MEN = [[/dzeni$/, 'dziony'], [/eni$/, 'ony'], [/ni$/, 'ny'], [/ci$/, 'ty'], [/ący$/, 'ący']];

  function declined(k) {
    const from = (base, kinds, key) => {
      if (base === k) return;
      meet(base);
      (PL.FORM_INDEX[base] || []).filter(x => kinds.includes(x.key)).forEach(x => note(k, x.lemma, `${x.key}.${key}`));
    };
    ADJ.forEach(([e, key]) => { const s = k.slice(0, k.length - e.length); if (k.endsWith(e) && s.length > 3 && /[ntc]$/.test(s)) from(`${s}y`, ['pp', 'pa'], key); });
    MEN.forEach(([re, y]) => { if (re.test(k)) from(k.replace(re, y), ['pp', 'pa'], 'v.NOM'); });
    VN.forEach(([e, key]) => { const s = k.slice(0, k.length - e.length); if (k.endsWith(e) && /[nc]i$/.test(s)) from(`${s}e`, ['vn'], key); });
    if (/[ńć]$/.test(k)) from(k.replace(/ń$/, 'nie').replace(/ć$/, 'cie'), ['vn'], 'pl.GEN');
    if (/([sc]|dz)ku$/.test(k)) {       // po polsku, po szwedzku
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

  const bareMember = w => (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || [])[0] || null;
  // Any word's meaning, from wherever the site knows it.
  const glossOf = w => { read(); const b = bare(w); return (PL.LEX[w] || PL.LEX[b] || ROW[b] || bareMember(b) || {}).m || PL.LITTLE[b] || Object.values(PL.PREP[b] || {})[0] || ''; };
  const senseOf = w => PL.gloss1(glossOf(w));
  const role = p => (/^-.+-$/.test(p) ? 'link' : p.endsWith('-') ? 'pfx' : p[0] === '-' ? 'sfx' : 'root');

  // Any word in pieces, each with its meaning; a word nobody took apart is all root.
  function piecesOf(w) {
    const mem = bareMember(w) || wordRow(w);
    return mem ? PL.wordParts(mem) : [{ t: w, r: 'root', g: senseOf(w) }];
  }

  // The same suffix in the longer word: ość – ości, ownik – ownicz(ka)
  const alike = (a, b) => PL.wordDistance(a, b) < 2 || a.replace(/[kc]$/, 'cz') === b;

  // What each piece says. The list has it where it is not obvious; otherwise a piece says what it
  // says in the word this one is built from: roz- and wiąz- in rozwiązanie as in rozwiązać.
  // The rule of a word speaks for its last piece, unless it is about the prefix: schudnąć ends as chudnąć does.
  const ABOUT_THE_PREFIX = /^(ASP:pf|ADJ:neg)$/;
  function meanings(row, raw) {
    const own = (row.says || '').split('|'), base = bare(row.from || '');
    const theirs = base ? piecesOf(base) : [], has = r => theirs.filter(p => p.r === r);
    const same = { pfx: has('pfx').reverse(), root: has('root'), sfx: has('sfx') };
    const mine = r => raw.map((p, i) => i).filter(i => role(raw[i]) === r);
    const at = { pfx: mine('pfx').reverse(), root: mine('root'), sfx: mine('sfx') };
    const L = PL.LEX[base], twin = row.pair === row.from || (L && L.pair && bare(L.pair) === row.w) || (ROW[base] && ROW[base].pair === row.w);
    return raw.map((p, i) => {
      const r = role(p);
      if (own[i]) return own[i];
      if (r === 'link') return '';
      const q = same[r][at[r].indexOf(i)], last = i === raw.length - 1 && !(row.p && ABOUT_THE_PREFIX.test(row.rule || ''));
      if (r === 'root') return q ? q.g : senseOf(row.w);
      if (r === 'pfx') return q && PL.stampOf(q.t) === PL.stampOf(p) ? q.g : twin && row.p && row.p.kind === 'v' ? 'done' : PL.AFFIX[p] || '';
      if (q && q.g && !(last && row.rule) && !/^-[aeiouy]$/.test(p) && alike(q.t, p.slice(1))) return q.g;      // -a in odnowa is no -ić
      if (last && !row.p && /^-(o|e|ie)$/.test(p)) return PL.AFFIX['ADV:o'];
      if (last && /ć$/.test(p) && !(p in PL.AFFIX) && /^(NPFX|CMP):/.test(row.rule || '')) return '';      // współ|ży|ć: the rule is about its beginning
      const about = !(row.rule === 'CMP:compound' || (row.rule === 'ADJ:neg' && row.p && row.p.kind === 'n'));      // niewiedza: the rule is about nie-
      return p in PL.AFFIX ? PL.AFFIX[p] : PL.AFFIX[(last && about && row.rule) || PL.affixRule(p)] || '';
    });
  }

  // The same shape as a word of a family, so that everything drawn from families works here too.
  function wordRow(word) {
    read();
    const row = ROW[bare(word)] || adverb(bare(word)) || graded(bare(word));
    if (!row || !row.seg) return null;
    if (row.member) return row.member;
    const raw = row.seg.split('|');
    const m = row.member = {
      w: row.w, seg: row.seg, gl: raw.map(() => ''), m: row.m, from: row.from, fm: '', rules: row.rule ? [row.rule] : [], way: [],
      pos: row.pos || (row.p ? { n: 'n', v: 'v', a: 'adj' }[row.p.kind] : 'adv'),
    };
    m.gl = meanings(row, raw);
    m.ps = Object.fromEntries(m.gl.map((g, i) => [i, g]).filter(([i]) => role(raw[i]) === 'pfx'));
    return m;
  }

  // szybko ← szybki, for the site's own adjectives
  const adverbs = () => {
    if (!ADVERB) { ADVERB = {}; Object.values(PL.LEX).forEach(L => { if (L.adv && !L.hidden) ADVERB[L.adv] = L.lemma; }); }
    return ADVERB;
  };
  // cicho → cichy, nieładnie → ładnie → ładny
  const adjectiveOf = w => {
    const row = ROW[w], mem = (PL.MEMBER[w] || []).find(y => y.rules[0] === 'ADV:o');
    const from = mem ? mem.from : row && !row.p && /-(o|e|ie)$/.test(row.seg || '') ? row.from || '' : '';
    return adverbs()[w] || (mem || /[yi]$/.test(from) ? from : from && w === 'nie' + from ? adjectiveOf(from) : '');
  };
  function adverb(w) {
    const from = adverbs()[w], cut = from && /^(.{2,}?)(ie|o|e)$/.exec(w);
    return cut ? (ROW[w] = { w, seg: `${cut[1]}|-${cut[2]}`, m: PL.LITTLE[w] || '', from, rule: 'ADV:o' }) : null;
  }
  let ADVERB = null;

  // spokojniej, najspokojniej ← spokojnie: cut where the adverb is, as long as its stem has kept its length
  const GRADE = {};
  function graded(w) {
    const from = GRADE[w], cut = from && /^(naj)?(.+?)(i?ej)$/.exec(w);
    if (!cut) return null;
    const base = wordRow(from), pieces = base ? base.seg.split('|').slice(0, -1) : [];
    if (cut[3] === 'iej' && pieces.length) pieces.push(pieces.pop().replace(/i$/, ''));      // odpowiedni|o, odpowiedn|iej
    let at = 0;
    const seg = pieces.map(p => p.replace(/[^-]+/, t => cut[2].slice(at, at += t.length))).join('|');
    return (ROW[w] = { w, seg: `${cut[1] ? 'naj-|' : ''}${at === cut[2].length ? seg : cut[2]}|-${cut[3]}`, m: PL.LITTLE[w] || '', from, rule: 'ADV:comp' });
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

  const openWord = w => { read(); const row = ROW[bare(w)]; return row && row.p && !row.made ? open(row) : PL.LEX[w] || PL.LEX[bare(w)] || null; };
  const builtFrom = w => { read(); return MADE[w] || []; };
  const wordCount = () => everything().length;

  // For derive.js: every row, one row as { pos, sort, m, from }, and the endings of a pattern; and the way back, a row for
  // a word that was worked out, and the table its pattern gives. Its forms stay out of FORM_INDEX: a guess is a guess the next time too.
  const KIND = { n: 'noun', v: 'verb', a: 'adj', q: 'num' };
  const rows = () => { read(); return WORDS; };
  const rowNamed = w => { read(); const r = ROW[w]; return r ? { w, pos: r.p ? KIND[r.p.kind] : { n: 'noun', v: 'verb', adj: 'adj' }[r.pos] || 'other', sort: r.p ? r.p.sort : (PL.LEX[w] || {}).g || '', m: r.m, from: r.from } : null; };
  const newRow = row => { read(); ROW[row.w] = { ...row, made: true }; };
  const tableOf = row => enter(row, { extra: true });

  Object.assign(PL, { dictionary, siteTables, meet, sayable, placeOf, openWord, wordRow, glossOf, builtFrom, find, wordCount, takesObject, rows, adjectiveOf, rowOf: rowNamed, endingsOf: endings, newRow, tableOf });
})();
