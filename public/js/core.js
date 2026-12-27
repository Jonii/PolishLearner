/* ═══════════════════════════════════════════════════════════════
   core.js — Content registry and Polish morphology helpers

   Pure logic, no DOM. Loaded first. The files in data/ register
   content through the functions exported here; compile.js then
   turns everything into practice items (PL.compile()).

   Content model (see CONTENT.md for the authoring guide):
     module  — a practice section (Cases, Verbs, Prefixes, …)
     group   — a heading inside a module (Genitive, Past tense, …)
     rule    — the unit of progress: one grammar / word-building rule
     lexeme  — a dictionary word with its full paradigm
     item    — one exercise; always practises exactly one rule
     nest    — a word family around one root (podpisać, przepis, …)
     phrase  — a small word / everyday expression

   Exports: PL (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const PL = (() => {
  'use strict';

  /* ── Grammar vocabulary ── */

  const CASES = ['NOM', 'GEN', 'DAT', 'ACC', 'INS', 'LOC', 'VOC'];
  const CASE_NAME = {
    NOM: 'nominative', GEN: 'genitive', DAT: 'dative', ACC: 'accusative',
    INS: 'instrumental', LOC: 'locative', VOC: 'vocative',
  };
  const CASE_PL = {
    NOM: 'mianownik', GEN: 'dopełniacz', DAT: 'celownik', ACC: 'biernik',
    INS: 'narzędnik', LOC: 'miejscownik', VOC: 'wołacz',
  };
  const CASE_Q = {
    NOM: 'kto? co?', GEN: 'kogo? czego?', DAT: 'komu? czemu?', ACC: 'kogo? co?',
    INS: '(z) kim? (z) czym?', LOC: 'o kim? o czym?', VOC: 'o!',
  };
  const PERSONS = ['1sg', '2sg', '3sg', '1pl', '2pl', '3pl'];
  const PERSON_EN = {
    '1sg': 'I', '2sg': 'you', '3sg': 'he / she / it',
    '1pl': 'we', '2pl': 'you (pl.)', '3pl': 'they',
  };
  const PERSON_PL = { '1sg': 'ja', '2sg': 'ty', '3sg': 'on / ona / ono', '1pl': 'my', '2pl': 'wy', '3pl': 'oni / one' };
  const GENDER_EN = {
    m1: 'masc. personal', m2: 'masc. animate', m3: 'masc. inanimate',
    f: 'feminine', n: 'neuter', pt: 'plural only',
  };
  // Adjective cell keys: gender/number slot + case.
  //   m = masc. sg, f = fem. sg, n = neut. sg, v = virile pl (groups with a man), p = non-virile pl
  const ADJ_SLOTS = ['m', 'f', 'n', 'v', 'p'];
  const ADJ_SLOT_EN = { m: 'masc. sg.', f: 'fem. sg.', n: 'neut. sg.', v: 'pl. virile', p: 'pl. non-virile' };

  /* ── Registries ── */

  const modules = [];
  const moduleById = {};
  const groups = [];
  const groupById = {};
  const rules = {};
  const ruleList = [];
  const lex = {};
  const pendingDerived = [];
  const patterns = {};
  const rawItems = [];
  const nests = [];
  const sideNests = [];      // nests that are only cards, with `only`: their words belong to no family
  const phrases = [];
  const tales = [];          // stories with their prefixes missing
  const aspectWhy = {};      // why a story takes this aspect and not the other
  const affix = {};          // 'pod-' → 'under; up to',  '-arnia' → 'place where … is sold'
  const warnings = [];

  function warn(msg) { warnings.push(msg); }

  /* ── Text helpers ── */

  const DIACRITICS = { 'ą': 'a', 'ć': 'c', 'ę': 'e', 'ł': 'l', 'ń': 'n', 'ó': 'o', 'ś': 's', 'ź': 'z', 'ż': 'z' };

  function stripDiacritics(s) {
    return s.replace(/[ąćęłńóśźż]/g, ch => DIACRITICS[ch]);
  }

  // Normalise a typed or stored answer for comparison:
  // lowercase, unify quotes/dashes, drop punctuation, collapse spaces.
  const PLAIN = /^[a-ząćęłńóśźż]*$/;      // most of what comes in: nothing to do
  function norm(s) {
    if (typeof s === 'string' && PLAIN.test(s)) return s;
    return String(s)
      .normalize('NFC')
      .toLocaleLowerCase('pl')
      .replace(/[‘’`´]/g, "'")
      .replace(/[.,!?;:…"„”“«»()\[\]—–]/g, ' ')
      .replace(/²/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Two words may be spelt alike: piec is to bake, piec² a stove. Like a printed dictionary the lexicon numbers the
  // second one, so that both have an entry and a table. The number is never part of a form, a clue or an answer.
  const unnumbered = w => w.replace(/²/, '');

  // The table of a word: uczyć się has that of uczyć, but bać się has only its own, and stać się is not stać.
  const lexOf = w => PL.LEX[w] || PL.LEX[(w || '').replace(/ się$/, '')] || null;

  // Small stable hash (FNV-1a) → base36, used for item ids.
  function hash(s) {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(36);
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Tiny markup for explanations: *polski*, _suomi_, **bold**, **przy-** a prefix, line breaks kept.
  // Everything else is escaped.
  function md(s) {
    if (!s) return '';
    return esc(s)
      .replace(/(^|[^\p{L}])-(?=\p{L})/gu, '$1-\u2060')     // never break a line inside "-ach"
      .replace(/\*\*(\p{L}+-)\*\*/gu, '<strong class="pl pfx" lang="pl">$1</strong>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em class="pl">$1</em>')
      .replace(/_(.+?)_/g, '<b class="suomi" lang="fi">$1</b>')
      .replace(/\n/g, '<br>');
  }

  /* ── Modules, groups, rules ── */

  // PL.module('cases', { t: 'Cases', pl: 'Przypadki', blurb: '…' })
  function module(id, def) {
    if (moduleById[id]) { warn(`module "${id}" registered twice`); return; }
    const m = { id, t: def.t, pl: def.pl || '', blurb: def.blurb || '', intro: def.intro || '' };
    modules.push(m);
    moduleById[id] = m;
  }

  // PL.groups('cases', [{ id: 'GEN', t: 'Genitive', pl: 'dopełniacz', intro: '…' }, …])
  function groupList(moduleId, list) {
    list.forEach(g => {
      const id = `${moduleId}:${g.id}`;
      if (groupById[id]) { warn(`group "${id}" registered twice`); return; }
      const grp = { id, key: g.id, module: moduleId, t: g.t, pl: g.pl || '', intro: g.intro || '', pattern: g.pattern || null };
      const next = g.before ? groups.findIndex(x => x.id === `${moduleId}:${g.before}`) : -1;
      groups.splice(next < 0 ? groups.length : next, 0, grp);
      groupById[id] = grp;
    });
  }

  // PL.rules('cases', 'GEN', { 'GEN:negation': { t, x, f, ex } , … })
  //   t  = short title, x = explanation (mini-markup), f = frequency 1..3,
  //   ex = optional pattern line shown in tables, e.g. "nie mam *czasu*"
  function ruleSet(moduleId, groupKey, defs) {
    const groupId = `${moduleId}:${groupKey}`;
    if (!groupById[groupId]) warn(`rules: unknown group "${groupId}"`);
    Object.entries(defs).forEach(([id, d]) => {
      if (rules[id]) { warn(`rule "${id}" registered twice`); return; }
      const r = {
        id, module: moduleId, group: groupId,
        t: d.t, x: d.x || '', f: d.f || 2, ex: d.ex || '',
        kind: d.kind || null,     // e.g. the case a case-rule belongs to
        num: d.num || null,       // 'pl' for rules about plural forms
        pattern: d.pattern || null,
        q: d.q || '',             // the question on its sentences, if not the usual one
        wants: d.wants || '',     // said to an answer that is right too: "this card is after …"
        only: d.only || null,     // a preference it hangs on: 'finnish'
        // teaching order inside the module: o if given, else declaration order
        ord: d.o != null ? d.o : 100 + ruleList.length,
      };
      rules[id] = r;
      ruleList.push(r);
    });
  }

  // PL.reasons({ 'GEN:nie-ma': ['nie ma: it isn’t there', 'none', ['NOM:subject', …]], … })
  //   why = the reason for the ending, eg = its gloss (or the prepositions that trigger it),
  //   not = rules whose reasons are tempting wrong answers
  //   about = the word the question is about, if that is not the answer itself: się
  function reasons(map) {
    Object.entries(map).forEach(([id, [why, eg, not, about]]) => {
      if (!rules[id]) { warn(`reasons: unknown rule "${id}"`); return; }
      Object.assign(rules[id], { why: why || null, eg: eg || '', not: not || [], about: about || null });
    });
  }

  // PL.finnish({ 'GEN:negation': 'text', 'INS:place': { x: 'text', head: ['where', …], rows: [['cell', …], …] } })
  //   how Finnish does it, shown under the rule to those who want it (data/finnish.js)
  function finnish(map) {
    Object.entries(map).forEach(([id, d]) => {
      if (!rules[id]) { warn(`finnish: unknown rule "${id}"`); return; }
      if (rules[id].fi) warn(`finnish: "${id}" twice`);
      rules[id].fi = typeof d === 'string' ? { x: d } : d;
    });
  }

  /* ── Lexicon ── */

  function splitTokens(s, n, what) {
    const toks = String(s).trim().split(/\s+/);
    if (n && toks.length !== n) warn(`${what}: expected ${n} forms, got ${toks.length} ("${s}")`);
    return toks.map(t => (t === '-' ? [] : t.split('/')));
  }

  function addLex(lemma, L) {
    if (lex[lemma]) { warn(`lexeme "${lemma}" registered twice`); return; }
    L.lemma = lemma;
    lex[lemma] = L;
  }

  // PL.noun('dom', { g: 'm3', m: 'house, home', sg: '7 forms', pl: '7 forms', cls: 'm-hard' })
  // Forms in case order NOM GEN DAT ACC INS LOC VOC; variants with "/", missing with "-".
  function noun(lemma, d) {
    const forms = {};
    if (d.sg) splitTokens(d.sg, 7, `noun ${lemma} sg`).forEach((f, i) => { if (f.length) forms[`sg.${CASES[i]}`] = f; });
    if (d.pl) splitTokens(d.pl, 7, `noun ${lemma} pl`).forEach((f, i) => { if (f.length) forms[`pl.${CASES[i]}`] = f; });
    addLex(lemma, { pos: 'noun', g: d.g, m: d.m, cls: d.cls || null, note: d.note || '', forms, hidden: !!d.hidden, extra: !!d.extra, rank: d.rank || 0 });
  }

  // Do its plural forms go with men? rodzice have no singular to show it, but their accusative is their genitive.
  // Of such a noun, the plural that things have: te dzieciaki, te anioły, beside ci chłopcy.
  const LIKE_THINGS = /[kg]i$|(ch|[tdrnbpwmłs])y$|[^rd]zy$/;
  const asThings = (L, key, form) => /^pl\.(NOM|ACC|VOC)$/.test(key) && menOf(L) && LIKE_THINGS.test(norm(form));
  function menOf(L) {
    const [n, g, a] = ['NOM', 'GEN', 'ACC'].map(c => (L.forms[`pl.${c}`] || [])[0]);
    return L.g === 'm1' || (L.g === 'pt' && !!a && a === g && a !== n);
  }

  // Pronouns use the same layout as nouns (sg = the only row).
  function pronoun(lemma, d) {
    const forms = {};
    splitTokens(d.forms, 7, `pronoun ${lemma}`).forEach((f, i) => { if (f.length) forms[CASES[i]] = f; });
    addLex(lemma, { pos: 'pron', m: d.m, note: d.note || '', forms, hidden: !!d.hidden, extra: !!d.extra });
  }

  // Adjective paradigm generated from the masc. nominative and the virile plural.
  //   hard:  nowy  → nowego, nowemu, nowym; nowa, nowej, nową; nowe; nowych, nowymi
  //   k/g:   polski→ polskiego, polskiemu, polskim; polska, polskiej, polską; polskie
  //   soft:  tani  → taniego …; tania, taniej, tanią; tanie
  function adjForms(lemma, vir) {
    let base, y, e, a;
    if (lemma.endsWith('y')) { base = lemma.slice(0, -1); y = 'y'; e = 'e'; a = 'a'; }
    else if (/[kg]i$/.test(lemma)) { base = lemma.slice(0, -1); y = 'i'; e = 'ie'; a = 'a'; }
    else if (lemma.endsWith('i')) { base = lemma.slice(0, -1); y = 'i'; e = 'ie'; a = 'ia'; }
    else { warn(`adjective "${lemma}" must end in -y or -i`); return {}; }
    const ego = e + 'go', emu = e + 'mu', ej = e + 'j';
    const ych = y + 'ch', ym = y + 'm', ymi = y + 'mi';
    const aa = a.slice(0, -1) + 'ą';   // a → ą, ia → ią
    const f = {};
    const put = (slot, cs, form) => { f[`${slot}.${cs}`] = [form]; };
    put('m', 'NOM', lemma);      put('m', 'GEN', base + ego);   put('m', 'DAT', base + emu);
    put('m', 'ACC', lemma);      put('m', 'INS', base + ym);    put('m', 'LOC', base + ym);
    f['m.ACC'] = [lemma, base + ego];  // inanimate = NOM, animate = GEN
    put('f', 'NOM', base + a);   put('f', 'GEN', base + ej);    put('f', 'DAT', base + ej);
    put('f', 'ACC', base + aa);  put('f', 'INS', base + aa);    put('f', 'LOC', base + ej);
    put('n', 'NOM', base + e);   put('n', 'GEN', base + ego);   put('n', 'DAT', base + emu);
    put('n', 'ACC', base + e);   put('n', 'INS', base + ym);    put('n', 'LOC', base + ym);
    put('v', 'NOM', vir);        put('v', 'GEN', base + ych);   put('v', 'DAT', base + ym);
    put('v', 'ACC', base + ych); put('v', 'INS', base + ymi);   put('v', 'LOC', base + ych);
    put('p', 'NOM', base + e);   put('p', 'GEN', base + ych);   put('p', 'DAT', base + ym);
    put('p', 'ACC', base + e);   put('p', 'INS', base + ymi);   put('p', 'LOC', base + ych);
    return f;
  }

  // zmęczony → zmęczeni, ubrany → ubrani, otwarty → otwarci: a participle said of men
  const virile = w => [[/ony$/, 'eni'], [/ny$/, 'ni'], [/ty$/, 'ci']].reduce((v, [re, e]) => (v === w ? w.replace(re, e) : v), w);

  // What a verb's table leaves out because hardly anybody says it, and what still follows from the verb's own stems:
  // uwielbiając, siedziano, objeżdżanie, zrobiwszy (having done), and byłom, zrobiłobyś, the neuter of I and you, which stands
  // in fairy tales and with people who are neither he nor she. A reader may meet any of them.
  const FOLLOWS = /^(ap|pa|pp|vn|imps|ant|(past|cond)\.[12]sg\.n)$/;
  function follows(L, key) {
    const f = L.forms || {}, first = k => (f[k] || [])[0] || '', inf = first('inf'), was = first('past.3sg.n'), he = first('past.3sg.m'), they = first('pres.3pl'), I = first('pres.1sg');
    if (L.lends && L.lends.includes(key)) return [];
    if (key === 'ap' || key === 'pa') return L.asp !== 'pf' && /ą$/.test(they) ? [`${they.slice(0, -1)}ąc${key === 'pa' ? 'y' : ''}`] : [];
    if (/\.n$/.test(key)) return was ? [was + (key.startsWith('cond') ? 'by' : '') + (key.includes('1sg') ? 'm' : 'ś')] : [];
    if (key === 'ant') return L.asp !== 'pf' || !/ł$/.test(he) ? [] : [he.replace(/ł$/, /[aeiouyąęó]ł$/.test(he) ? 'wszy' : 'łszy')];
    // The stem of czytan|y, chodzon|y, stanięt|y: a participle in the table has it, otherwise the shape of the verb says it.
    const pp = first('pp').replace(/y$/, ''), short = /[iy]ję$/.test(I) || /([uó]|by)ć$/.test(inf);
    const stem = pp || (/nąć$/.test(inf) ? inf.replace(/nąć$/, 'nięt').replace(/snięt$/, 'śnięt') : /ąć$/.test(inf) ? inf.replace(/ąć$/, 'ęt') : /rzeć$/.test(inf) && /rł$/.test(he) ? he.replace(/ł$/, 't')
      : /[ae]ć$/.test(inf) && /ało$/.test(was) ? was.replace(/ało$/, 'an') : /[iyuó]ć$/.test(inf) && short ? inf.replace(/ć$/, 't') : /[iy]ć$/.test(inf) && /ę$/.test(I) ? I.replace(/ę$/, 'on') : '');
    if (!stem) return [];
    if (key !== 'vn') return [stem + (key === 'pp' ? 'y' : 'o')];
    // widzieć → widzenie, łysieć → łysienie: those in -eć have an e before it, whatever their participle has
    if (/eć$/.test(inf) && /an$/.test(stem)) return [/wiedzieć$/.test(inf) ? inf.replace(/ieć$/, 'enie') : /[^jn]ę$/.test(I) ? I.replace(/ę$/, 'enie') : inf.replace(/ć$/, 'nie')];
    return [/t$/.test(stem) ? stem.replace(/t$/, 'cie') : /on$/.test(stem) ? stem.replace(/(dz|c)ion$/, '$1on').replace(/on$/, 'enie') : `${stem}ie`];
  }

  // The forms in a cell. A verb's table has only the first form of zrobiony and czytanie, for they go like any other
  // adjective and noun: pp.f.ACC → zrobioną, vn.sg.INS → czytaniem.
  const DECLINED = /^(pp|pa|vn)\.(.+)$/;
  function formsAt(L, key) {
    if (!L) return [];
    if (L.forms[key]) return L.forms[key];
    if (L.pos !== 'verb') return [];
    if (FOLLOWS.test(key)) return follows(L, key);
    const [, part, cell] = DECLINED.exec(key) || [], [w] = part ? formsAt(L, part) : [];
    if (!w) return [];
    if (part !== 'vn') return adjForms(w, virile(w))[cell] || [];
    const s = w.slice(0, -1), end = { sg: { NOM: 'e', GEN: 'a', DAT: 'u', ACC: 'e', INS: 'em', LOC: 'u', VOC: 'e' }, pl: { NOM: 'a', DAT: 'om', ACC: 'a', INS: 'ami', LOC: 'ach', VOC: 'a' } }, [n, c] = cell.split('.');
    return cell === 'pl.GEN' ? [s.replace(/ni$/, 'ń').replace(/ci$/, 'ć')] : [s + end[n][c]];
  }

  // PL.adj('dobry', { m: 'good', vir: 'dobrzy', comp: 'lepszy', adv: 'dobrze' })
  // or with an explicit table for irregular words (ten, mój): { forms: { 'm.NOM': 'ten', … } }
  // or like another adjective but for the nominative (sam, samego, samo): { like: 'samy', vir: 'sami', n: 'samo' }
  function adj(lemma, d) {
    let forms;
    if (d.forms) {
      forms = {};
      Object.entries(d.forms).forEach(([k, v]) => { forms[k] = String(v).split('/'); });
    } else {
      if (!d.vir) warn(`adjective "${lemma}" needs vir (virile plural)`);
      forms = adjForms(d.like || lemma, d.vir || lemma);
      if (d.like) { forms['m.NOM'] = [lemma]; forms['m.ACC'][0] = lemma; }
      if (d.n) forms['n.NOM'] = forms['n.ACC'] = [d.n];
    }
    // mego, twą, swych: short forms of mój, twój, swój, for books and songs. They are read and accepted, but stand below
    // the table. short: { swoją: 'swą', … }
    const short = {};
    if (d.short) {
      Object.entries(forms).forEach(([k, all]) => all.slice().forEach(w => {
        const s = w.replace(/oj(?=.)/, '').replace(/oi(?=.)/, 'y');
        if (s === w || s === 'ma') return;
        all.push(s); short[w] = s;
      }));
    }
    addLex(lemma, {
      pos: 'adj', m: d.m, comp: d.comp || null, sup: d.comp ? 'naj' + d.comp : null,
      adv: d.adv || null, advM: d.advM || null, note: d.note || '', forms, short, hidden: !!d.hidden, extra: !!d.extra,
    });
    if (d.comp && !lex[d.comp]) {
      // comparative: -szy → -si (lepszy → lepsi, ładniejszy → ładniejsi)
      const cvir = d.comp.replace(/szy$/, 'si');
      addLex(d.comp, { pos: 'adj', m: d.compM || graded(d.m), compOf: lemma, forms: adjForms(d.comp, cvir), hidden: true });
    }
  }

  // English for a comparative: tall, high → taller, higher; expensive → more expensive.
  // sup: the superlative. adv: the glosses are adverbs, so quickly → more quickly.
  const GRADES = {
    good: 'better best', well: 'better best', bad: 'worse worst', badly: 'worse worst', far: 'further furthest', 'a long way': 'further furthest',
    'a lot': 'more most', much: 'more most', many: 'more most', 'a little': 'less least', little: 'less least', few: 'fewer fewest',
    'a long time': 'longer longest', 'for a long time': 'longer longest', 'long ago': 'longer|ago longest|ago', early: 'earlier earliest', often: 'more|often most|often',
    quiet: 'quieter quietest', clever: 'cleverer cleverest', 'close to': 'closer|to closest|to', worth: 'more|worth most|worth',
  };
  const PLAIN_MORE = /^(wrong|right|real|just|damn|apt|main|chief|ill|false|front|top|fun|prone|like|alike|alive|any|all|whole|single|naive|pious|fluent|changeable|Dear|.{2,}ed|.{2,}[ai]ble)$/;

  function graded(m, sup = false, adv = false) {
    const one = w => {
      if (GRADES[w]) return GRADES[w].split(' ')[+sup].replace('|', ' ');
      const end = sup ? 'est' : 'er', beats = w.replace(/e$/, '').match(/[aeiou]+|(?<![aeiou])y(?![aeiou])/g) || [];
      const short = !/[ -]/.test(w) && (w === 'stable' || !PLAIN_MORE.test(w)) && !(adv && /ly$/.test(w)) && (beats.length < 2 || (beats.length === 2 && /([^aeiou]y|ow|[bdpt]le)$/.test(w)));
      if (!short) return `${sup ? 'most' : 'more'} ${w}`;
      if (/[^aeiou]y$/.test(w) && !/^shy$/.test(w)) return w.replace(/y$/, `i${end}`);
      return (/e$/.test(w) ? w.slice(0, -1) : w.replace(/([^aeiou][aeiou])([bdgmnpt])$/, '$1$2$2')) + end;
    };
    // brackets stay as they are: strong (of a drink) → stronger (of a drink)
    return m.split(/(\s*[,;]\s*|\s*\([^)]*\)\s*)/).map((x, i) => (i % 2 || !x ? x : one(x))).join('');
  }

  // Verb forms from compact strings.
  //   pres:  'czytam czytasz czyta czytamy czytacie czytają' (the future for perfective verbs)
  //   past:  'czytał czytała czytało czytali czytały'  (3rd person m f n virile non-virile; variants with "/")
  //   past1: masc. stem for 1st/2nd sg if it differs (mógł → mogł-em, niósł → niosł-em)
  //   imp:   'czytaj czytajmy czytajcie'
  //   fut:   only for być: 'będę będziesz …'
  function verbForms(lemma, d) {
    const f = { inf: [unnumbered(lemma)] };
    if (d.pres) splitTokens(d.pres, 6, `verb ${lemma} pres`).forEach((x, i) => { if (x.length) f[`pres.${PERSONS[i]}`] = x; });
    if (d.fut) splitTokens(d.fut, 6, `verb ${lemma} fut`).forEach((x, i) => { if (x.length) f[`fut.${PERSONS[i]}`] = x; });
    if (d.past) {
      const [m, fem, n, v, p] = splitTokens(d.past, 5, `verb ${lemma} past`);
      const m1 = d.past1 ? d.past1.split('/') : m;
      const put = (k, stems, end) => { if (stems.length) f[k] = stems.map(x => x + end); };
      [['1sg', 'm', m1, 'em', m, 'bym'], ['2sg', 'm', m1, 'eś', m, 'byś'], ['3sg', 'm', m, '', m, 'by'],
        ['1sg', 'f', fem, 'm', fem, 'bym'], ['2sg', 'f', fem, 'ś', fem, 'byś'], ['3sg', 'f', fem, '', fem, 'by'],
        ['3sg', 'n', n, '', n, 'by'],
        ['1pl', 'v', v, 'śmy', v, 'byśmy'], ['2pl', 'v', v, 'ście', v, 'byście'], ['3pl', 'v', v, '', v, 'by'],
        ['1pl', 'p', p, 'śmy', p, 'byśmy'], ['2pl', 'p', p, 'ście', p, 'byście'], ['3pl', 'p', p, '', p, 'by'],
      ].forEach(([per, slot, st, end, cst, cend]) => {
        put(`past.${per}.${slot}`, st, end);
        put(`cond.${per}.${slot}`, cst, cend);
      });
    }
    if (d.imp) {
      const [s2, p1, p2] = splitTokens(d.imp, 3, `verb ${lemma} imp`);
      if (s2.length) f['imp.2sg'] = s2;
      if (p1.length) f['imp.1pl'] = p1;
      if (p2.length) f['imp.2pl'] = p2;
    }
    // optional derived forms
    if (d.vn) f.vn = d.vn.split('/');        // verbal noun: czytanie
    if (d.pa) f.pa = d.pa.split('/');        // active participle: czytający
    if (d.pp) f.pp = d.pp.split('/');        // passive participle: czytany
    if (d.ap) f.ap = d.ap.split('/');        // adverbial participle: czytając
    if (d.imps) f.imps = d.imps.split('/');  // impersonal past: czekano, for verbs that have no passive participle
    return impersonal(f);
  }

  // The others make it from the participle: czytany → czytano, somebody read
  function impersonal(f) {
    if (f.pp && !f.imps) f.imps = f.pp.map(x => x.replace(/y$/, 'o'));
    return f;
  }

  // PL.verb('czytać', { m: 'to read', asp: 'impf', pair: 'przeczytać', cls: 'am', pres, past, imp })
  // Prefixed verbs can be derived:  { from: ['prze', 'czytać'], m: 'to read (through)', asp: 'pf' }
  //   'ze/z' = long prefix (infinitive, past) / short prefix (present, imperative): zebrać, zbiorę
  function verb(lemma, d) {
    const L = {
      pos: 'verb', m: d.m, asp: d.asp || null, pair: d.pair || null, cls: d.cls || null,
      refl: !!d.refl, note: d.note || '', hidden: !!d.hidden, extra: !!d.extra, from: d.from || null,
      bound: d.hidden === 'bound',   // lives only inside prefixed verbs: -jąć
      base: d.base || null,      // for irregular prefixed verbs given in full (wyjść ← iść)
      lends: d.lends || null,    // forms only its prefixed verbs have: zapięty, zapięcie, but nobody says pięty for piąć
      now: !!d.now,              // powinien: a past tense in shape, a present in meaning, and nothing else
    };
    if (d.from) {
      L.forms = null;
      L.def = d;
      pendingDerived.push(lemma);
      if (!L.cls) L.inheritCls = true;
    } else {
      L.forms = verbForms(lemma, d);
      if (d.now) Object.keys(L.forms).forEach(k => { if (!k.startsWith('past')) delete L.forms[k]; });
    }
    addLex(lemma, L);
  }

  function resolveDerived(lemma, depth) {
    const L = lex[lemma];
    if (!L || L.forms) return L;
    if (depth > 5) { warn(`derived verb loop at "${lemma}"`); return L; }
    const [pfx, baseLemma] = L.from;
    const base = resolveDerived(baseLemma, (depth || 0) + 1);
    if (!base || !base.forms) { warn(`verb "${lemma}" derives from unknown "${baseLemma}"`); L.forms = { inf: [lemma] }; return L; }
    const [long, short] = pfx.includes('/') ? pfx.split('/') : [pfx, pfx];
    const f = {};
    Object.entries(base.forms).forEach(([k, vals]) => {
      // perfective verbs have no present participles (czytający, czytając)
      if ((k === 'pa' || k === 'ap') && L.asp === 'pf') return;
      const p = (k.startsWith('pres.') || k.startsWith('imp.')) ? short : long;
      f[k] = vals.map(v => p + v);
    });
    f.inf = [lemma];
    // explicit overrides in the derived definition win
    const own = verbForms(lemma, L.def);
    Object.entries(own).forEach(([k, v]) => { if (k !== 'inf') f[k] = v; });
    if (`${long}${baseLemma}` !== lemma) warn(`derived verb "${lemma}" ≠ "${long}" + "${baseLemma}"`);
    L.forms = f;
    if (L.inheritCls) L.cls = base.cls;
    L.base = baseLemma;
    return L;
  }

  // Declension / conjugation pattern tables used by the "table" hint and the reference.
  // PL.pattern('f-a', { t, kind: 'noun'|'verb'|'adj', rows: [[label, ending], …], models: ['kobieta', 'szkoła'], note })
  function pattern(id, d) {
    if (patterns[id]) { warn(`pattern "${id}" registered twice`); return; }
    patterns[id] = Object.assign({ id }, d);
  }

  /* ── Items, nests, phrases ── */

  // PL.items('GEN:negation', [ [cue, 'Nie mam {czasu}.', 'I have no time.', extra?], {…}, … ])
  function items(ruleId, list) {
    list.forEach(entry => rawItems.push({ rule: ruleId, entry }));
  }

  // PL.nest({ id, root, gloss, base, intro, m: [ [word, seg, meaning, rule, from, extra?], … ] })
  function nest(def) {
    if (nests.concat(sideNests).some(n => n.id === def.id)) { warn(`nest "${def.id}" registered twice`); return; }
    (def.only ? sideNests : nests).push(def);
  }

  // PL.phrases('SW:polite', [ ['Nie ma za co', "You're welcome", { lit, use }], … ])
  function phraseList(ruleId, list) {
    list.forEach(p => {
      const [pl, en, extra] = p;
      phrases.push(Object.assign({ rule: ruleId, pl, en }, extra || {}));
    });
  }

  // Stories with their prefixes missing (data/tales.js; read by js/tale.js), shelf by shelf.
  // PL.tales({ 'On the way': [ { id, t, en, root, nest, lines: [ [pl, en], … ] }, … ] }, { habit: [what to look for, why], … })
  function taleList(shelves, aspects) {
    Object.entries(shelves).forEach(([shelf, list]) => list.forEach(t => {
      if (tales.some(x => x.id === t.id)) { warn(`story "${t.id}" registered twice`); return; }
      tales.push(Object.assign({ shelf }, t));
    }));
    Object.assign(aspectWhy, aspects);
  }

  // What a word's prefix says in its other meanings (data/families-labels.js; read by compile.js and morph.js).
  // PL.otherwise({ zajść: { 'drop in': 'to a place', … }, … })
  const labels = {};
  function otherwise(map) {
    Object.entries(map).forEach(([w, means]) => {
      if (labels[w]) warn(`"${w}" has its other meanings twice`);
      labels[w] = means;
    });
  }

  // PL.kinds({ clothes: 'but kurtka …' }), PL.beside({ zajść: { set: 'słońce księżyc', … } }): what goes with a meaning,
  // see data/beside.js. PL.KINDS, PL.BESIDE
  const kinds = {}, beside = {};
  const wordsOf = list => list.split(/\s+/).filter(Boolean);
  const kindsOf = map => Object.entries(map).forEach(([k, list]) => { kinds[k] = wordsOf(list); });
  function besideOf(map) {
    Object.entries(map).forEach(([w, says]) => {
      if (beside[w]) warnings.push(`beside: ${w} is there twice`);
      beside[w] = Object.fromEntries(Object.entries(says).map(([m, list]) => [m, wordsOf(list)]));
    });
  }

  // Glosses shown under word-anatomy chips.
  // PL.affixes({ 'pod-': 'under', '-arnia': 'shop / place', 'pis': 'write' })
  function affixes(map) {
    Object.entries(map).forEach(([k, v]) => {
      if (affix[k] && affix[k] !== v) warn(`affix "${k}" glossed twice`);
      affix[k] = v;
    });
  }

  /* ── Labels ── */

  // What a form of a number is used with: dwa things, dwie with feminine words, dwóch for men. '' if that makes no difference.
  const GOES = { t: 'masculine and neuter words', f: 'feminine words', v: 'men', x: 'all but men' };
  const goesWith = (L, key, form) => (L && L.goes && GOES[L.goes[`${key}.${form}`]]) || '';

  function formLabel(L, key) {
    if (!L) return key;
    // zrobionego: a participle with an adjective's endings; czytaniem: a verbal noun with a noun's.
    const declined = DECLINED.exec(key);
    if (declined) return `${formLabel(L, declined[1])}, ${formLabel({ pos: declined[1] === 'vn' ? 'noun' : 'adj' }, declined[2])}`;
    if (L.pos === 'noun') {
      const [num, cs] = key.split('.');
      return `${CASE_NAME[cs]} ${num === 'sg' ? 'singular' : 'plural'}`;
    }
    if (L.pos === 'pron') return CASE_NAME[key] || key;
    if (L.pos === 'adj') {
      if (key === 'po') return 'after po, “in the … way”';
      const [slot, cs] = key.split('.');
      return `${CASE_NAME[cs]}, ${ADJ_SLOT_EN[slot]}`;
    }
    if (L.pos === 'verb') {
      if (key === 'inf') return 'infinitive';
      if (key === 'vn') return 'verbal noun';
      if (key === 'pa') return 'active participle (-ący)';
      if (key === 'pp') return 'passive participle';
      if (key === 'ap') return 'adverbial participle (-ąc)';
      if (key === 'imps') return 'impersonal past';
      if (key === 'ant') return 'adverbial participle (-wszy)';
      const [t, p, g] = key.split('.');
      let tense = { pres: 'present', fut: 'future', past: 'past', cond: 'conditional', imp: 'imperative' }[t];
      if (t === 'pres' && L.asp === 'pf') tense = 'future (perfective)';
      if (L.now) tense = 'present';
      let who = PERSON_EN[p] || p;
      if (t === 'imp') who = { '2sg': 'you', '1pl': "let's", '2pl': 'you (pl.)' }[p];
      if (p === '3sg' && g) who = { m: 'he', f: 'she', n: 'it' }[g];
      if (p === '3pl' && g) who = 'they';
      let gl = '';
      if (g === 'm' && p !== '3sg') gl = ' (m.)';
      if (g === 'f' && p !== '3sg') gl = ' (f.)';
      if (g === 'n' && p !== '3sg') gl = ' (n., rare)';
      if (g === 'v') gl = ' (men / mixed)';
      if (g === 'p') gl = ' (women / things)';
      return `${tense}: ${who}${gl}`;
    }
    return key;
  }

  // What a verb form says, in plain words: "I did it (a woman speaking)".
  const DOER = { '1sg': 'I', '2sg': 'you', '3sg': 'he or she', '1pl': 'we', '2pl': 'you all', '3pl': 'they' };
  const DOING = { '1sg': 'I’m doing it', '2sg': 'you’re doing it', '3sg': 'he or she is doing it', '1pl': 'we’re doing it', '2pl': 'you’re all doing it', '3pl': 'they’re doing it' };
  const WILL_DO = { '1sg': 'I’ll do it', '2sg': 'you’ll do it', '3sg': 'he or she will do it', '1pl': 'we’ll do it', '2pl': 'you’ll all do it', '3pl': 'they’ll do it' };
  const SPEAKER = {
    '1sg.m': '(a man speaking)', '1sg.f': '(a woman speaking)', '1sg.n': '(neither a man nor a woman speaking; rare)',
    '2sg.m': '(said to a man)', '2sg.f': '(said to a woman)', '2sg.n': '(said to neither a man nor a woman; rare)',
    '1pl.v': '(a man among us)', '1pl.p': '(women only)', '2pl.v': '(a man among you)', '2pl.p': '(women only)',
    '3pl.v': '(a man among them)', '3pl.p': '(no man among them)',
  };
  function formSense(L, key) {
    const be = L.lemma === 'być';      // which is no doing
    const other = (be ? { inf: 'to be', vn: 'being, as a thing', pa: 'the one being it', ap: 'while being', ant: 'having been' }
      : { inf: 'to do it', vn: 'the doing of it, as a thing', pa: 'the one doing it', pp: 'the one it was done to', ap: 'while doing it', ant: 'having done it, in books', imps: 'someone did it, but we are not told who' })[key.split('.')[0]];
    if (other) return other;
    const [t, p, g] = key.split('.');
    if (t === 'imp') { const act = be ? 'be' : 'do it'; return { '2sg': `${act}!`, '1pl': `let’s ${act}!`, '2pl': `${act}, all of you!` }[p]; }
    const who = p === '3sg' && g ? { m: 'he', f: 'she', n: 'it' }[g] : DOER[p], said = SPEAKER[`${p}.${g}`] ? ` ${SPEAKER[`${p}.${g}`]}` : '';
    if (be) return `${who} ${{ fut: 'will be', cond: 'would be', pres: { '1sg': 'am', '3sg': 'is' }[p] || 'are' }[t] || (/^[13]sg$/.test(p) ? 'was' : 'were')}${said}`;
    if (t === 'fut' || (t === 'pres' && L.asp === 'pf')) return WILL_DO[p];
    if (t === 'pres') return DOING[p];
    return `${who} ${t === 'cond' ? 'would do it' : 'did it'}${said}`;
  }

  return {
    // vocabulary
    CASES, CASE_NAME, CASE_PL, CASE_Q, PERSONS, PERSON_EN, PERSON_PL, GENDER_EN, ADJ_SLOTS, ADJ_SLOT_EN,
    // registries (read by compile.js and the UI)
    MODULES: modules, MODULE: moduleById, GROUPS: groups, GROUP: groupById,
    RULES: rules, RULE_LIST: ruleList, LEX: lex, PATTERNS: patterns,
    RAW_ITEMS: rawItems, NESTS: nests, SIDE_NESTS: sideNests, SHELVES: [], PHRASES: phrases, SCENES: [], TALES: tales, ASPECT_WHY: aspectWhy, LABELS: labels, KINDS: kinds, BESIDE: beside, AFFIX: affix, WARNINGS: warnings,
    warn, pendingDerived, resolveDerived,
    // registration API (used by data/*.js)
    module, groups: groupList, rules: ruleSet, reasons, finnish, noun, pronoun, adj, verb, pattern, items, nest,
    shelves: list => { PL.SHELVES.push(...list.map(([t, ids]) => ({ t, ids: ids.split(' ') }))); },
    phrases: phraseList, scenes: list => { PL.SCENES.push(...list); }, tales: taleList, otherwise, kinds: kindsOf, beside: besideOf, affixes,
    // helpers
    norm, unnumbered, lexOf, menOf, asThings, stripDiacritics, hash, esc, md, formLabel, goesWith, formSense, adjForms, virile, follows, formsAt, verbForms, impersonal, graded,
  };
})();

if (typeof module !== 'undefined') module.exports = PL;
