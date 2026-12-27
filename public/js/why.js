/* ═══════════════════════════════════════════════════════════════
   why.js — Which of the site's rules is at work in a word of a text

     const text = PL.analyze('Nie mam czasu.');
     PL.whyOf(text.tokens[4])   → { form: 'GEN:negation', make: null, word: null, joint: null }
     PL.rulesAt(text)           → [{ rule, words: ['czasu'], odd }, …]; odd: the rule a mistake belongs to
     PL.rulesOf(text, x)        → the ids of the rules at work in one word

   form   what asked for this form: the negated verb, the preposition …
   make   how the form is made, where that has a rule of its own (plurals)
   word   how the word itself is built: its prefix or suffix
   joint  what it holds together: który, żeby, swój … (joints.js)

   This is what ties any Polish the learner brings to what they are
   practising here.

   PL.reason(word, text) says it in a sentence: "After *do* comes the genitive".

   Depends on: PL (core.js, compile.js, morph.js, analyze.js)
   Adds to PL: whyOf(), reason(), rulesAt(), affixRule(), prepRule(), dictionaryForm(), flow(), sentenceAt(), cardFrom(), cardOfFix()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const bare = w => (w || '').replace(/ się$/, '');

  /* ── Cases ── */

  // 'do GEN' → 'GEN:do-z-od', from the prepositions each rule names; the rest fall to the broadest rule of the case.
  let byPrep = null;
  const OTHER = { GEN: 'GEN:bez-dla', DAT: 'DAT:prep', ACC: 'ACC:prep', INS: 'INS:place', LOC: 'LOC:po-przy' };
  function prepRule(prep, c) {
    if (!byPrep) {
      byPrep = {};
      PL.RULE_LIST.filter(r => !/^GOV:/.test(r.id)).forEach(r => { if (Array.isArray(r.eg) && PL.CASES.includes(r.kind)) r.eg.forEach(p => { const k = `${p} ${r.kind}`; byPrep[k] = byPrep[k] || r.id; }); });
    }
    return byPrep[`${prep} ${c}`] || OTHER[c] || null;
  }

  const ASKED = { many: 'GEN:quantity', of: 'GEN:of', be: 'INS:byc', none: 'GEN:nie-ma', not: 'GEN:negation', wish: 'SW:wish', call: 'GEN:verbs' };
  const PARTNER = { ACC: 'GOV:acc', GEN: 'GOV:gen', INS: 'GOV:ins', LOC: 'GOV:loc' };

  // czekać na, zależeć od: the preposition belongs to the verb. Not wracać do, wyjmować z, where it means what it always does;
  // such a verb counts only if there is a card about it.
  let taught = null;
  function isPartner(x, c) {
    const g = x.had.gov;
    if (!g || !g.own.includes(c) || PL.isMotion(g.name)) return false;
    taught = taught || new Set(PL.ITEMS.filter(it => /^GOV:/.test(it.rule) && it.gov).map(it => it.gov));
    return PL.meansWith(g.name, `${g.word} ${c}`) !== undefined || taught.has(g.name);
  }

  function caseRule(x, r, c) {
    const L = PL.lexOf(r.word) || {};
    if (x.asked === 'prep' && isPartner(x, c)) return PARTNER[c];
    if (c === 'ACC' && PL.is.time(r) && (!x.asked || /^wo?e?$|^na$/.test(x.after || ''))) return 'ACC:time';
    if (x.asked === 'prep' && c === 'ACC' && /^(we?|na)$/.test(x.after)) return x.had.verb && PL.isMotion(x.had.verb.readings[0].word) ? 'ACC:motion' : 'ACC:prep';
    if (x.asked === 'prep') return prepRule(x.after, c);
    if (x.asked === 'verb') return `${c}:verbs`;
    if (x.asked) return ASKED[x.asked];
    return {
      NOM: x.toJest ? 'NOM:to-jest' : 'NOM:subject', GEN: 'GEN:of', DAT: 'DAT:to-whom', INS: 'INS:means', VOC: 'VOC:address',
      ACC: (L.g === 'm1' || (L.g === 'm2' && r.key === 'sg.ACC')) ? 'ACC:anim' : 'ACC:object',
    }[c] || null;
  }

  /* ── Verbs ── */

  // Verbs a rule lists by hand (irregular pasts and commands, modals), and those built on them.
  const listed = {};
  function isListed(id, L) {
    if (!listed[id]) listed[id] = new Set((PL.BY_RULE[id] || []).filter(it => it.type === 'cloze').map(it => bare(it.lemma)));
    for (let B = L, i = 0; B && i < 4; B = PL.LEX[B.base], i++) if (listed[id].has(B.lemma)) return true;
    return false;
  }

  // The present-tense class, from the word's table or, for a dictionary verb, from its forms.
  function presentRule(L) {
    const f = k => ((L.forms || {})[k] || [''])[0], i = f('pres.1sg'), you = f('pres.2sg');
    if (/^(być|mieć)$/.test(L.lemma)) return 'PRES:byc-miec';
    if (isListed('PRES:modal', L)) return 'PRES:modal';
    if (/ować$/.test(L.lemma) && /uję$/.test(i)) return 'PRES:uje';
    if (/awać$/.test(L.lemma) && /aję$/.test(i)) return 'PRES:aje';
    if (/am$/.test(i)) return 'PRES:am';
    if (/em$/.test(i)) return 'PRES:em';
    if (/[iy]sz$/.test(you)) return /[szc](ić|ieć)$/.test(L.lemma) ? 'PRES:alt' : 'PRES:isz';      // proszę, but prosisz
    return /esz$/.test(you) ? 'PRES:esz' : null;
  }

  function verbRule(L, key) {
    const [t, who] = key.split('.');
    if (t === 'inf') return null;
    if (t === 'cond') return 'COND:by';
    if (t === 'fut') return 'FUT:bede';
    if (t === 'imp') return who !== '2sg' ? 'IMP:pl' : isListed('IMP:irr', L) ? 'IMP:irr' : 'IMP:sg';
    if (t === 'past') return isListed('PAST:irr', L) ? 'PAST:irr' : /pl$/.test(who) ? 'PAST:pl' : /eć$/.test(L.lemma) ? 'PAST:e-a' : 'PAST:sg';
    if (t === 'pres') return L.now ? null : L.asp === 'pf' ? 'FUT:pf' : presentRule(L);
    return { pp: 'PART:ny', pa: 'PART:acy', ap: 'SEN:ac', ant: 'SEN:ac', vn: 'NOM:vn', imps: 'PAST:no' }[t] || null;
  }

  /* ── How the word is built ── */

  // '-ość' → the rule most words that end in that piece belong to. A piece further in has no say: the
  // rule of niesłych|-an|-ie is about its -ie.
  let byAffix = null;
  function affixRule(piece) {
    if (!byAffix) {
      const votes = {};
      PL.NESTS.forEach(n => n.members.forEach(m => {
        if (!m.rules[0]) return;
        const p = m.seg.split('|').filter(x => /^-/.test(x) && !x.endsWith('-')).pop();
        if (/^-.{2,}/.test(p || '')) { const v = votes[p] = votes[p] || {}; v[m.rules[0]] = (v[m.rules[0]] || 0) + 1; }
      }));
      byAffix = {};
      Object.entries(votes).forEach(([p, v]) => { byAffix[p] = Object.keys(v).sort((a, b) => v[b] - v[a])[0]; });
    }
    return byAffix[piece] || null;
  }

  // zapłacić ← płacić, a pair of the site's own verb tables
  function partnerRule(L) {
    const pair = L && L.pos === 'verb' && L.pair && bare(L.pair);
    if (!pair) return null;
    return L.asp === 'pf' && L.lemma.length > pair.length && L.lemma.endsWith(pair) ? 'ASP:pf' : null;
  }

  function wordRule(r, sie) {
    const mem = r.member || (PL.MEMBER[r.word] || (sie && PL.MEMBER[`${r.word} się`]) || [])[0] || PL.wordRow(r.word || '');
    if (!mem) return partnerRule(PL.lexOf(r.word));
    if (mem.rules[0]) return /^SIE:/.test(mem.rules[0]) ? null : mem.rules[0];      // that is the się's to tell
    const pieces = mem.seg.split('|'), last = [...pieces].reverse().find(p => affixRule(p));
    if (mem.pos !== 'v') return /^(nie|bez)-$/.test(pieces[0]) ? 'ADJ:neg' : last ? affixRule(last) : null;
    const k = /^[^-].*-$/.test(pieces[0]) && PL.stampOf(pieces[0]);
    return k && PL.RULES[`PFX:${k}`] ? `PFX:${k}` : null;
  }

  /* ── One word, and a whole text ── */

  // będzie grał, żebyś zagrał, gdybym zagrał: the -ł form belongs to the word before it.
  const NO_PAST = [[/^będ/, 'FUT:bede'], [/^ż?eby|^aby/, 'SEN:zeby'], [/^gdyby|^jakby/, 'SEN:gdyby'], [/^by/, 'COND:by']];

  function whyOf(x) {
    const r = x.readings && x.readings[0], out = { form: null, make: null, word: null, joint: x.joint ? x.joint.rule : null };
    if (!r || !r.sure || r.kind === 'prep') return out;
    const L = PL.lexOf(r.word), key = r.key;
    out.word = r.fixed ? null : r.does || wordRule(r, x.sie || !PL.LEX[r.word]);
    if (r.kind === 'little' || !L || !key) return known(out);
    const cell = r.slot || key, c = cell.split('.').pop();
    if (r.pos === 'verb') out.form = x.moved ? (NO_PAST.find(([before]) => before.test(x.after)) || [])[1] : verbRule(L, key);
    else if (/^(pp|pa|ap|vn|imps)/.test(key)) { out.form = c in PL.CASE_NAME && r.pos === 'noun' ? caseRule(x, r, c) : null; out.word = verbRule(L, key.split('.')[0]); }
    else if (x.stands || (x.joint && x.joint.rule === 'SEN:to-ze')) out.form = c === 'ACC' && /ego$/i.test(x.t) ? 'ACC:anim' : caseRule(x, r, c);      // który: its case comes from its own half
    else if (r.pos === 'adj') out.form = L.compOf || L.supOf ? 'ADJ:comp' : key === 'po' ? 'ADV:po' : cell === 'v.NOM' ? 'ADJ:virile' : 'ADJ:agree';
    else if (L.lemma === 'siebie') out.form = 'PRON:sie';
    else if (L.pos === 'pron' && /^(on|ona|ono|oni|one)$/.test(L.lemma) && c !== 'NOM') out.form = /^n/i.test(x.t) ? 'PRON:n-forms' : 'PRON:short';
    else if (PL.CASE_NAME[c]) {
      out.form = caseRule(x, r, c);
      if (r.pos === 'noun' && cell === 'pl.NOM') out.make = 'PL:nom';
      if (r.pos === 'noun' && cell === 'pl.GEN') out.make = 'PL:gen';
    }
    return known(out);
  }

  // Only rules that have cards.
  function known(out) {
    Object.keys(out).forEach(k => { if (out[k] && !(PL.RULES[out[k]] && PL.RULES[out[k]].count)) out[k] = null; });
    return out;
  }

  /* ── The same in words ── */

  const caseOf = r => (r.slot || r.key || '').split('.').pop();

  // szukam → szukać; boję (się) → bać się
  const dictionaryForm = x => { const w = x.readings[0].word; return x.sie && !/ się$/.test(w) ? `${w} się` : w; };

  // Why the word stands in this form, or '' where there is nothing to say. *…* is Polish.
  function reason(x, text) {
    const r = x.readings[0], L = PL.lexOf(r.word), c = caseOf(r), name = PL.CASE_NAME[c];
    if (!r.key || !L) return '';
    const words = text.tokens.filter(y => y.readings), rule = PL.RULES[whyOf(x).form];
    if (x.asked === 'prep') {
      const { gov } = x.had;
      return gov && gov.own.includes(c) ? `*${gov.name} ${x.after}* wants the ${name}` : `After *${x.after}* comes the ${name}`;
    }
    if (x.asked === 'verb') { const v = words.find(y => y.t === x.after); return `*${v ? dictionaryForm(v) : x.after}* wants the ${name}`; }
    if (x.asked === 'wish' || x.asked === 'call') return `An unspoken *${x.asked === 'wish' ? 'życzę* (I wish you' : 'potrzebuję* (I need'}) wants the ${name}`;
    if (x.moved) return `*${x.after}* says when and who, and wants the form in *-ł*`;
    if (r.pos === 'verb') return r.key === 'inf' ? '' : PL.formSense(L, r.key) || '';
    if (r.pos === 'adj' && !x.stands && !(x.joint && x.joint.rule === 'SEN:to-ze')) {
      // the noun it took its form from: the one beside it
      const i = words.indexOf(x), noun = [words[i + 1], words[i - 1], words[i + 2]].find(y => y && y.readings[0].pos === 'noun' && caseOf(y.readings[0]) === c);
      return noun ? `It takes its form from *${noun.t}*` : '';
    }
    return (rule && rule.why) || '';
  }

  // kobieta … której: both ends of a joint, in the order of the text
  function tied(text, x) {
    const at = [x, ...x.joint.to].map(y => text.tokens.indexOf(y)).sort((a, b) => a - b);
    return at.map((i, k) => (k ? (at[k - 1] === i - 2 && text.tokens[i - 1].t === ' ' ? ' ' : ' … ') : '') + text.tokens[i].t).join('');
  }

  // Every rule at work in a text, with the words that show it.
  // Where the proofreader has found something (text.odd), the rule of the mistake counts, not that of the wrong form.
  // A slip of spelling leaves the form what it is.
  const wrongForm = (text, x) => (text.odd || []).find(f => f.x === x && !/^(letter|sound)$/.test(f.kind));
  const rulesOf = (text, x) => {
    const { form, make, word, joint } = whyOf(x), odd = wrongForm(text, x);
    return [...new Set(odd ? [odd.rule, make] : [form, make, word, joint])].filter(id => PL.RULES[id]);
  };
  function rulesAt(text) {
    const by = {};
    text.tokens.filter(x => x.readings).forEach(x => {
      rulesOf(text, x).forEach(id => {
        const e = by[id] = by[id] || { rule: PL.RULES[id], words: [], odd: false }, r = x.readings[0], odd = wrongForm(text, x);
        if (odd && odd.rule === id) e.odd = true;
        const shown = odd ? x.t : x.joint && x.joint.rule === id ? tied(text, x) : r.does === id && r.beside ? `${r.beside} ${x.t}` : x.t;
        if (!e.words.some(w => w === shown || w.split(' ').includes(shown))) e.words.push(shown);
      });
    });
    return Object.values(by);
  }

  /* ── Words with their punctuation ── */

  // [{ x, i, lead: '„', tail: '”,', turn }]: a comma belongs to the word before it, an opening quote to the word
  // after it, so that neither ends up alone at the edge of a line. turn: a new line of the text begins here.
  function flow(tokens) {
    const out = [];
    let lead = '', turn = false;
    tokens.forEach((x, i) => {
      if (x.readings) { out.push({ x, i, lead, tail: '', turn }); lead = ''; turn = false; return; }
      const [here, ...below] = x.t.split('\n'), next = below.length ? below[below.length - 1] : here, last = out[out.length - 1];
      const open = /(?:^|\s)([„“"«‘(\[]+)$/.exec(next), rest = open ? next.slice(0, -open[1].length) : next;
      if (last && !turn) last.tail += (below.length ? here : rest).trimEnd();
      if (below.length || !last) lead = rest.trim() ? `${rest.trim()} ` : '';
      turn = turn || below.length > 0;
      if (open) lead += open[1];
    });
    return out;
  }

  /* ── A card made from a text ── */

  // The sentence around a word, as it stands there: what comes before the word, what comes after it, its words.
  function sentenceAt(text, x) {
    const all = text.tokens, i = all.indexOf(x), ends = t => !!t && !t.readings && /[.!?…]|\n/.test(t.t);
    const raw = list => list.map(t => t.t + (t.dot || '')).join(''), quote = t => (t ? (/(?:^|\s)([„“"«‘(\[]+)$/.exec(t.t) || ['', ''])[1] : '');
    let from = i, to = i;
    while (from > 0 && !ends(all[from - 1])) from--;
    while (to < all.length && !ends(all[to])) to++;
    const stop = all[to] ? all[to].t.replace(/\s[\s\S]*$/, '') : '';
    return { pre: (quote(all[from - 1]) + raw(all.slice(from, i))).replace(/^[\s–—-]+/, ''), post: ((x.dot || '') + raw(all.slice(i + 1, to)) + stop).trimEnd(), words: all.slice(from, to).filter(t => t.readings) };
  }

  // { rule, cue, s: 'Nie mam {czasu}.' }, or null: nothing to ask about a word that stands in its dictionary form.
  function cardFrom(text, x) {
    const r = x.readings[0], L = PL.lexOf(r.word), why = whyOf(x), rule = why.form || why.make;
    if (!L || !rule || r.typed || r.fixed || PL.norm(x.t) === PL.norm(L.lemma)) return null;
    const at = y => text.tokens.indexOf(y);
    if (text.phrases.some(p => !p.words && at(p.from) <= at(x) && at(x) <= at(p.to))) return null;      // w końcu: one expression, not an ending
    const { pre, post, words } = sentenceAt(text, x);
    if (words.length < 2 || words.length > 20 || /[{}|]/.test(pre + post)) return null;
    return { rule, cue: L.compOf || L.supOf || L.lemma, s: `${pre}{${x.t}}${post}`, from: 'text' };      // lepsza: from dobry
  }

  // A mistake put right makes a card as well: the text in pieces, as PL.putRight gives it, the piece that has changed, what
  // stood there before, and the rule behind it. The blank is the word whose form was wrong, with its się if that was missing,
  // or the preposition a verb brings along. Null where only the order changed, or a word that has no forms.
  function cardOfFix(pieces, piece, was, rule) {
    const text = PL.analyze(pieces.map(p => p.t).join('')), words = text.tokens.filter(x => x.readings), from = pieces.slice(0, pieces.indexOf(piece)).reduce((n, p) => n + p.t.length, 0), here = [];
    text.tokens.reduce((n, x) => { if (x.readings && n >= from && n < from + piece.t.length) here.push(x); return n + x.t.length + (x.dot || '').length; }, 0);
    const old = was.split(/\s+/).map(w => PL.norm(w.replace(/^[^\p{L}\d]+|[^\p{L}\d]+$/gu, ''))), fresh = x => !old.includes(PL.norm(x.t)), sie = here.find(x => PL.norm(x.t) === 'się' && fresh(x));
    const said = x => (old.length === here.length ? old[here.indexOf(x)] : old.join(' ')), sound = c => { const it = PL.addOwn({ ...c, t: '…' }); if (it) PL.dropOwn(it.id); return it ? c : null; };
    const prep = here.find(x => x.readings[0].kind === 'prep' && fresh(x)), led = prep && words.slice(words.indexOf(prep) + 1).filter(y => y.had.gov && y.had.gov.by && y.had.gov.word === PL.norm(prep.t) && y.had.gov.own.length), N = led && led.find(y => /^GOV:/.test(whyOf(y).form || ''));      // na mojego brata
    if (N) {
      const { pre, post } = sentenceAt(text, prep), c = sound({ rule: whyOf(N).form, v: N.had.gov.name, s: `${pre}{${prep.t}}${post}`, from: 'text', was: here.length === 1 || old.length === here.length ? said(prep) : '' });
      if (c) return c;
    }
    const all = here.map(x => [x, cardFrom(text, x)]).filter(([x, c]) => c && (fresh(x) || (sie && x.sie))), [x, c] = all.find(([y]) => y.readings[0].pos === 'verb') || all[0] || [];
    if (!c) return null;
    if (/^NUM:/.test(rule || '') && PL.is.counts(x.readings[0])) c.rule = rule;
    const { pre, post } = sentenceAt(text, x), after = /^ się(?!\p{L})/u.test(post), before = /(^|\s)się $/i.test(pre);
    if (sie && x.sie && (after || before)) return sound({ ...c, rule: /^SIE:/.test(rule || '') ? rule : c.rule, was: said(x), s: after ? `${pre}{${x.t} się}${post.slice(4)}` : `${pre.slice(0, -4)}{${pre.slice(-4)}${x.t}}${post}` });
    return sound({ ...c, was: said(x) });
  }

  Object.assign(PL, { whyOf, reason, rulesAt, rulesOf, wrongForm, affixRule, prepRule, dictionaryForm, flow, sentenceAt, cardFrom, cardOfFix });
})();
