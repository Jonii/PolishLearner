/* ═══════════════════════════════════════════════════════════════
   compare.js — The learner's answer beside ours

     PL.filled(card, 'nazywasz się')   what was typed into the gap
       → { is: 'order', hint: 'The words are right, but …' }   is: right, also, letters, order, start, wrong

     PL.compare(PL.analyze('Nie mam czas.'), PL.analyze('Nie mam czasu.'))
       → [{ kind: 'form', x, y, wrong: true, hint: 'After *nie* …', rule: 'GEN:negation' }]

     x      the learner's word, y ours; one is null where a word is missing or extra
     wrong  true   it has to change
            false  as good as ours: another order, byłam for byłem, a ja we left out
            null   no telling: simply other words, which may well be fine
     hint   what to look at, never the word itself. *…* is Polish
     at     where in the learner's sentence: the number of the word, or of the one a missing word belongs before

     PL.judge(card, 'Nie mam czas')   the same for a card, against every answer it takes
       → { mine, ours, diffs, blank, own }   blank: the card's own words in ours; own: did they come out right?
                                'right', 'near' (its marks only), 'wrong', or null: not there to judge
          also: a hint, where the sentence is right as well but without what the card is about
     PL.canWrite(card)   is it a sentence to write whole?

   Words are paired by what they are, not by where they stand, because
   Polish order is free: first the equal ones, then the same without its
   marks, another form of the same word, its aspect partner, a slip of
   the pen, and last whatever stands in the same place.

   Depends on: PL (core.js, morph.js, compile.js, analyze.js, why.js, proof.js)
   Adds to PL: compare(), judge(), canWrite(), filled(), inOrder()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { norm, CASE_NAME } = PL;
  const is = PL.is, caseOf = is.caseOf;
  const bare = w => (w || '').replace(/ się$/, '');
  const lex = PL.lexOf;
  const plain = x => PL.stripDiacritics(norm(x.t));
  const read = x => x.readings[0];
  const words = text => text.tokens.filter(x => x.readings);
  const cell = r => r.slot || r.key || '';
  const known = x => x.readings.some(r => r.sure && !r.typed);
  const q = x => `*${typeof x === 'string' ? x : x.t}*`;
  // "to lead, to run" → ‘to lead’
  const means = x => { const r = read(x), m = r.kind === 'prep' ? Object.values(r.cases)[0] : r.m || PL.glossOf(r.word || ''); return m ? `‘${PL.gloss1(m)}’` : ''; };

  // Do two words share a meaning? praca, robota: work
  const senses = x => { const r = read(x); return new Set(String(r.m || PL.glossOf(r.word || '')).toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;]/).map(s => s.replace(/^\s*(to|a|an|the) /, '').trim()).filter(Boolean)); };
  const alike = (x, y) => { const s = senses(y); return [...senses(x)].some(m => s.has(m)); };

  /* ── Pairing the words ── */

  const LONGER = { w: 'we', z: 'ze', od: 'ode', pod: 'pode', nad: 'nade', przed: 'przede', bez: 'beze', przez: 'przeze' };
  const twins = (a, b) => LONGER[a] === b || LONGER[b] === a;

  // The learner's word read as a form of our word.
  const asForm = (x, y) => { const w = bare(read(y).word); return w && read(y).key ? x.readings.find(r => r.key && bare(r.word) === w) : null; };
  // robić and zrobić, lepszy and dobry
  function partners(w) {
    const L = lex(w) || {}, m = (PL.MEMBER[w] || PL.MEMBER[`${bare(w)} się`] || [])[0] || {};
    return [L.pair, m.ipf, m.pf].filter(Boolean).map(bare);
  }
  const asPartner = (x, y) => (read(y).pos === 'verb' ? x.readings.find(r => r.pos === 'verb' && r.word && (partners(r.word).includes(bare(read(y).word)) || partners(read(y).word).includes(bare(r.word)))) : null);
  const base = w => { const L = PL.LEX[w] || {}; return L.compOf || L.supOf || w; };
  const asGrade = (x, y) => (read(y).pos === 'adj' ? x.readings.find(r => r.pos === 'adj' && r.word !== read(y).word && base(r.word) === base(read(y).word)) : null);
  const slip = (x, y) => !known(x) && PL.wordDistance(norm(x.t), norm(y.t)) <= Math.max(1, Math.floor(y.t.length / 4));
  const kindOf = x => { const r = read(x); return r.kind === 'prep' ? 'prep' : is.verb(r) ? 'verb' : is.nominal(r) ? (r.pos === 'adj' ? 'adj' : 'noun') : 'other'; };

  function pairUp(X, Y) {
    const to = new Map(), taken = new Set();
    const pass = (kind, test) => Y.forEach((y, i) => {
      if (to.has(y)) return;
      const x = X.filter(z => !taken.has(z) && test(z, y)).sort((a, b) => Math.abs(X.indexOf(a) - i) - Math.abs(X.indexOf(b) - i))[0];
      if (x) { to.set(y, { x, kind }); taken.add(x); }
    });
    pass('same', (x, y) => norm(x.t) === norm(y.t));
    pass('sound', (x, y) => twins(norm(x.t), norm(y.t)));
    pass('letters', (x, y) => plain(x) === plain(y) && !(known(x) && asForm(x, y)));
    pass('form', asForm);
    pass('partner', asPartner);
    pass('grade', asGrade);
    pass('self', (x, y) => norm(y.t) === 'się' && read(x).pos === 'pron');
    pass('slip', slip);
    // What is left stands for each other if it stands in the same place, or is at least the same kind of word.
    const between = (x, y) => {
      const i = Y.indexOf(y), j = X.indexOf(x), at = z => (to.has(z) ? X.indexOf(to.get(z).x) : -1);
      const before = Y.slice(0, i).map(at).filter(k => k >= 0), after = Y.slice(i + 1).map(at).filter(k => k >= 0);
      return (!before.length || j > before[before.length - 1]) && (!after.length || j < after[0]);
    };
    pass('word', (x, y) => kindOf(x) === kindOf(y) && between(x, y));
    pass('word', (x, y) => kindOf(x) === kindOf(y) && kindOf(y) !== 'other');
    pass('word', (x, y) => between(x, y) && !/^(prep|other)$/.test(kindOf(x)) && !/^(prep|other)$/.test(kindOf(y)));
    return { to, extra: X.filter(x => !taken.has(x)) };
  }

  /* ── What to say ── */

  const SUBJECT = /^(ja|ty|my|wy|on|ona|ono|oni|one)$/;
  const LEANS = /^(się|mi|ci|mu|go)$/;           // never the first word
  const CLOSED = /^(w|na|do|z|od|u|o|po|za|przez|dla|bez|pod|nad|przed|między)$/;      // near and by are a matter of taste, these are not
  const GENDERED = /\((?:[^)]*[\s,])?(?:[mf]\.|(?:man|woman|men|women|guys|sir|madam|gentlemen|ladies|boy|girl|mixed)\b)/i;

  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const number = r => (r.pos === 'noun' ? cell(r).split('.')[0] : r.pos === 'adj' ? ({ v: 'pl', p: 'pl' }[cell(r).split('.')[0]] || 'sg') : null);

  // byłem and byłam: they differ only in who is speaking or spoken to.
  function sameButWho(a, b, Y) {
    const [t, p, g] = (a.key || '').split('.'), [u, r, h] = (b.key || '').split('.');
    if (a.pos === 'verb') {
      if (t !== u || p !== r || !g || !h || p === '3sg') return false;
      return p !== '3pl' || !Y.some(y => /^(noun|pron)$/.test(read(y).pos) && caseOf(read(y)) === 'NOM');
    }
    // jestem zmęczony, zmęczona
    return a.pos === 'adj' && b.pos === 'adj' && caseOf(a) === 'NOM' && caseOf(b) === 'NOM' && number(a) === number(b)
      && Y.some(y => bare(read(y).word) === 'być' && /\.[12]/.test(read(y).key)) && !Y.some(y => read(y).pos === 'noun' && caseOf(read(y)) === 'NOM');
  }

  const WHO = { m: 'a man', f: 'a woman', v: 'a group with a man in it', p: 'a group without men' };
  function whoSays(r) {
    const [t, p, g] = (r.key || '').split('.');
    if (r.pos === 'adj') return `is said about ${WHO[t]}`;
    return /^1/.test(p) ? `is what ${WHO[g]} says` : /^2/.test(p) ? `is said to ${WHO[g]}` : `is said about ${WHO[g]}`;
  }

  const verbSays = (r, L) => { const s = PL.formSense(L, r.key); return s && r.key !== 'inf' ? `‘${s.replace('he or she', 'he, she or it')}’` : ''; };

  // kupię chleba: some bread, where we wrote kupię chleb
  const PORTION = /^(chleb|ser|cukier|ryż|makaron|miód|sok|sos|woda|mleko|herbata|kawa|sól|mąka|zupa|masło|piwo|wino|mięso|ciasto|lekarstwo|olej)$/;
  const HANDS = /^(kupić|dać|podać|nalać|dolać|dodać|dosypać|przynieść|wziąć|napić się|zjeść|pożyczyć|poprosić|prosić)$/;
  const someOf = (r, s, y) => r.key === 'sg.GEN' && s.key === 'sg.ACC' && PORTION.test(s.word) && y.had.verb && !y.had.gov && HANDS.test(read(y.had.verb).word);

  const unchanged = r => /^(sg\.|m\.)?NOM$/.test(cell(r)) || (/^(sg|m)\.ACC$/.test(cell(r)) && lex(r.word).forms[cell(r)].includes(norm(lex(r.word).lemma)));

  // Why our word has the form it has, and what the learner's form is instead.
  function formHint(r, y, ours) {
    const s = read(y), L = lex(s.word), mine = (lex(r.word) || L), Y = words(ours);
    if (s.pos === 'verb') {
      if (s.key === 'inf') return `Here the verb stays in its dictionary form. ${cap(verbSays(r, mine) ? `yours says ${verbSays(r, mine)}` : 'yours is another form')}.`;
      if (r.key === 'inf') return `The verb has to say who does it, and when. Here: ${verbSays(s, L)}.`;
      return r.pos === 'verb' ? `Yours says ${verbSays(r, mine)}. Here it is ${verbSays(s, L)}.` : `Here it has to be a verb: ${verbSays(s, L)}.`;
    }
    const [c, d] = [caseOf(s), caseOf(r)], [n, m] = [number(s), number(r)];
    const several = n && m && n !== m ? (n === 'pl' ? 'There is more than one here.' : 'There is only one here.') : '';
    if (s.pos === 'adj') {
      const noun = [Y[Y.indexOf(y) + 1], Y[Y.indexOf(y) - 1], Y[Y.indexOf(y) + 2]].find(z => z && read(z).pos === 'noun' && caseOf(read(z)) === c);
      if (s.key === 'po') return 'After *po* a language takes a form of its own.';
      // Only what is different: ‘feminine’, or ‘accusative’, or both. Men have a plural of their own in two cases only.
      const slot = z => { const k = cell(z).split('.')[0]; return PL.ADJ_SLOT_WORDS[k === 'v' && !/NOM|ACC/.test(caseOf(z)) ? 'p' : k] || ''; };
      const [g, h] = [slot(s), slot(r)], told = (a, b) => [g !== h && a, c !== d && CASE_NAME[b]].filter(Boolean).join(', ');
      return `It has to match ${noun ? 'its noun' : 'the one it speaks about'}: ${told(g, c)}. ${told(h, d) ? `Yours is ${told(h, d)}.` : ''}`.trim();
    }
    const why = PL.reason(y, ours), name = CASE_NAME[c];
    if (c === d) return several || (why ? `${cap(why)}.` : 'Another form of it is needed here.');
    return [!why ? `Here it is in the ${name}.` : why.includes(name) ? `${cap(why)}.` : `${cap(why)}, so it is in the ${name}.`, unchanged(r) ? 'Yours is still the dictionary form.' : CASE_NAME[d] ? `Yours is the ${CASE_NAME[d]}.` : '', several].filter(Boolean).join(' ');
  }

  const ruleOf = y => { const w = PL.whyOf(y); return w.make || w.form || w.word; };
  const makeRule = (r, y) => { const w = PL.whyOf(y); return caseOf(r) === caseOf(read(y)) && w.make ? w.make : w.form; };

  function pairDiff({ x, kind }, y, ours, said) {
    const out = (wrong, hint, more) => ({ kind, x, y, wrong, hint, rule: null, ...more });
    switch (kind) {
      case 'same': return null;
      case 'sound': return out(true, y.t.length > x.t.length ? `Before the next word ${q(x)} takes an extra *e*, or it could not be said.` : `${cap(q(x))} needs its extra *e* only before a cluster that is hard to say.`);
      case 'letters': return out(true, 'Right, except for its Polish letters.');
      case 'slip': return out(true, 'Not a word I know. Is it spelt right?');
      case 'form': {
        const r = asForm(x, y), s = read(y);
        if (r.key === s.key) return out(PL.whyOf(y).form === 'PRON:n-forms' || x.asked === 'prep' || y.asked === 'prep', 'This word has two forms for the same case, and here the other one is wanted.', { kind: 'variant', rule: ruleOf(y) });
        if (someOf(r, s, y)) return out(false, `${cap(q(x))}, in the genitive, is ‘some of it’: just as good here.`, { kind: 'some' });
        if (sameButWho(r, s, words(ours))) return out(GENDERED.test(said), `${cap(q(x))} ${whoSays(r)}.`, { kind: 'who' });
        return out(true, formHint(r, y, ours), { rule: makeRule(r, y) });
      }
      case 'partner': {
        const r = asPartner(x, y), s = read(y), pf = (lex(r.word) || {}).asp === 'pf', who = z => (z.key || '').replace(/^(pres|fut)\b/, 'now').split('.').slice(0, 2).join('.');
        if (who(r) !== who(s) && !(who(r).startsWith('now') && /^now|^inf/.test(who(s)) && s.key !== 'inf')) return out(true, formHint(r, y, ours), { rule: makeRule(r, y) });
        return out(null, `${cap(q(x))} is the ${pf ? 'perfective: it speaks of one whole action, done or to be done' : 'imperfective: it speaks of something going on, or done again and again'}. Ours is its partner.`, { rule: 'ASP:choice' });
      }
      case 'grade': return out(true, PL.LEX[read(y).word].compOf ? 'Here it is more so: the comparative.' : 'Here it is the plain adjective.', { rule: 'ADJ:comp' });
      // Myję mnie: every other language in the learner's head says it that way
      case 'self': return out(true, 'Polish has one small word for ‘myself’, ‘yourself’ and ‘himself’: the same for everybody.');
      default: {
        const mine = means(x), pp = kindOf(y) === 'prep' && kindOf(x) === 'prep';
        if (!known(x)) return out(true, 'Not a word I know.');
        if (pp && CLOSED.test(norm(x.t)) && CLOSED.test(norm(y.t))) return out(true, `Another preposition belongs here. ${cap(q(x))} is ${mine}.`);
        const [M, O] = [x, y].map(z => lex(read(z).word) || {});
        if (alike(x, y)) return M.g !== O.g && [M.g, O.g].includes('m1') && [M.g, O.g].includes('f')
          ? out(GENDERED.test(said) || null, `${cap(q(x))} is ${M.g === 'f' ? 'a woman' : 'a man'}. Here it is ${O.g === 'f' ? 'a woman' : 'a man'}.`)
          : out(null, `${cap(q(x))} is ${mine} as well, so it may be just as good. We have another word here.`);
        return out(null, `${cap(q(x))} is ${mine || 'another word'}. We have another word here.`);
      }
    }
  }

  // Uczę polskiego: "I teach". What the verb says without its się, or that there is no such verb.
  function withoutSie(y, all) {
    const V = all.find(z => z.sie && y.readings[0].beside === z.t), w = V && bare(read(V).word), L = w && PL.LEX[w];
    const alone = L && !/^\(się\)/.test(L.m) ? PL.brief(L.m.replace(/;? ?\(się\).*$/, '')) : '';
    return alone ? `A small word is missing. Without it the verb is ‘${alone}’.` : 'A small word is missing, one this verb never goes without.';
  }

  function missingDiff(y, pairs, ours) {
    const w = norm(y.t), Y = words(ours), i = Y.indexOf(y), next = Y[i + 1], r = read(y);
    const out = (wrong, hint, rule = null) => ({ kind: 'missing', x: null, y, wrong, hint, rule });
    if (SUBJECT.test(w) && [next, Y[i + 2]].some(z => z && is.finite(read(z)))) return null;      // the verb says who
    if (w === 'czy' && i === 0) return null;
    if (w === 'się') return out(true, withoutSie(y, Y), y.readings[0].does);
    if (w === 'nie') return out(true, Y.some(z => /^(nikt|nic|nigdy|nigdzie|żaden|niczego|nikogo|nikomu)/.test(norm(z.t))) ? 'The verb still needs its ‘not’: in Polish the two go together.' : 'It should say ‘not’.');
    if (r.kind === 'prep') { const z = next && pairs.get(next); return out(true, `A preposition is missing${z ? ` before ${q(z.x)}` : ''}.`); }
    if (bare(r.word) === 'być' && is.finite(r)) return out(true, 'The verb is missing: Polish does not leave out ‘is’ and ‘are’.');
    return out(true, `A word is missing: ${means(y) || 'one more'}.`);
  }

  function extraDiff(x, mine) {
    const w = norm(x.t), X = words(mine), i = X.indexOf(x);
    const out = (wrong, hint) => ({ kind: 'extra', x, y: null, wrong, hint, rule: null });
    if (SUBJECT.test(w)) return out(false, `${cap(q(x))} can go: the ending of the verb says who.`);
    if (w === 'czy' && i === 0) return null;
    if (w === 'się') return out(true, 'Here the verb goes without *się*.');
    if (/^(jeden|jedna|jedno|ten|ta|to)$/.test(w) && X[i + 1] && /^(noun|adj)$/.test(read(X[i + 1]).pos)) return out(null, `Polish has no ‘a’ and no ‘the’, so ${q(x)} can go unless you mean ‘${w[0] === 'j' ? 'one' : 'this'}’.`);
    if (!known(x)) return out(true, 'Not a word I know.');
    return out(null, `${cap(q(x))}, ${means(x) || 'this word'}, is not in ours.`);
  }

  // Free as it is, the order has its limits: nie clings to its verb, a preposition to its noun, and się cannot open the sentence.
  function orderDiff(X, Y, to) {
    const at = y => (to.has(y) ? X.indexOf(to.get(y).x) : -1);
    const out = (x, wrong, hint) => ({ kind: 'order', x, y: null, wrong, hint, rule: null });
    if (LEANS.test(norm(X[0].t)) && !LEANS.test(norm(Y[0].t))) return out(X[0], true, `${cap(q(X[0]))} leans on the word before it, so it cannot come first.`);
    for (let i = 0; i < Y.length - 1; i++) {
      const j = at(Y[i]), k = at(Y[i + 1]);
      if (j < 0 || k < 0) continue;
      if (norm(Y[i].t) === 'nie' && k !== j + 1) return out(X[j], true, '*nie* stands right before the word it denies.');
      if (read(Y[i]).kind === 'prep' && (k < j || k > j + 2)) return out(X[j], true, `${cap(q(X[j]))} has to stand before its noun.`);
    }
    // Jak nazywasz się?
    const sie = Y.findIndex(y => norm(y.t) === 'się'), late = sie >= 0 && at(Y[sie]) > 0 && PL.sieLast(X, at(Y[sie]));
    if (late && (!sie || at(Y[sie - 1]) !== at(Y[sie]) - 1)) return out(X[at(Y[sie])], late === 'odd', '*się* does not like to come last: it goes before the verb.');
    const line = Y.map(at).filter(k => k >= 0);
    return line.some((k, i) => i && k < line[i - 1]) ? out(null, false, 'Your order is not ours. Polish is free here, and most orders work.') : null;
  }

  /* ── Comparing ── */

  // said: the English, which may tell who is speaking
  function compare(mine, ours, said = '') {
    const X = words(mine), Y = words(ours);
    if (!X.length) return Y.map(y => ({ kind: 'missing', x: null, y, wrong: true, hint: '', rule: null }));
    // Przepraszam is “sorry” first of all. Next to przepraszamy it is a form of a verb.
    Y.filter(y => read(y).kind === 'little' && !X.some(x => norm(x.t) === norm(y.t))).forEach(y => {
      const at = y.readings.findIndex(r => is.verb(r) && X.some(x => x.readings.some(o => o.key && o.word === r.word)));
      if (at > 0) y.readings.unshift(...y.readings.splice(at, 1));
    });
    const { to, extra } = pairUp(X, Y);
    const diffs = Y.map(y => (to.has(y) ? pairDiff(to.get(y), y, ours, said) : missingDiff(y, to, ours))).concat(extra.map(x => extraDiff(x, mine)), orderDiff(X, Y, to)).filter(Boolean);
    // Where the words are the learner's own, only the proofreader can say something about their forms.
    PL.proof(mine).forEach(f => {
      const d = diffs.find(e => e.x === f.x);
      if (d && d.wrong !== null) return;
      if (!d && [...to.values()].some(p => p.x === f.x && p.kind === 'same')) return;      // as in ours, so it is right
      diffs.push({ kind: 'proof', x: f.x, y: d ? d.y : null, wrong: true, hint: `${f.why}.`, rule: f.rule });
    });
    // A missing word belongs after the one it follows in ours.
    const after = y => { const i = Y.indexOf(y); for (let k = i - 1; k >= 0; k--) if (to.has(Y[k])) return X.indexOf(to.get(Y[k]).x); return -1; };
    diffs.forEach(d => { d.at = d.x ? X.indexOf(d.x) : d.y ? after(d.y) + 1 : null; });
    const place = d => (d.at == null ? 99 : d.x ? d.at : d.at - 0.5);
    return diffs.sort((a, b) => place(a) - place(b));
  }

  /* ── A gap filled in ── */

  // What is this answer? { is, hint }, where is = right
  //   also      right as well, but not what the card is about: Znaleźli, where it is after znaleziono
  //   letters   only the Polish letters differ
  //   order     our words, in an order nobody uses: Jak nazywasz się?
  //   start     the word the card starts from, where one made from it is wanted
  //   wrong     anything else; practice.js says what it would mean
  const answers = it => [it.a].concat(it.alt || []);
  const inOrder = s => norm(s).split(' ').sort().join(' ');
  const alsoHint = it => `That is right as well. This card is after ${it.wants || PL.RULES[it.rule].wants || 'another way to say it'}.`;
  function filled(it, typed) {
    const v = norm(typed), plain = PL.stripDiacritics(v);
    if (answers(it).some(a => norm(a) === v)) return { is: 'right', hint: '' };
    if ((it.also || []).some(a => norm(a) === v)) return { is: 'also', hint: alsoHint(it) };
    if (answers(it).some(a => PL.stripDiacritics(norm(a)) === plain)) return { is: 'letters', hint: 'Only the Polish letters differ. Look again at ą ę ó ł ś ć ń ź ż.' };
    if (v.includes(' ') && answers(it).some(a => inOrder(a) === inOrder(v))) return { is: 'order', hint: orderHint(it, v.split(' ')) };
    if (startsFrom(it, v)) return { is: 'start', hint: `That is where it starts from. This card is after a word made from *${it.cue}*.` };
    return { is: 'wrong', hint: '' };
  }

  function orderHint(it, said) {
    const before = it.pre.trim(), but = 'The words are right, but *się*';
    if (said[0] === 'się' && /(^|\s)nie$/i.test(before)) return `${but} never comes straight after *nie*.`;
    if (said[0] === 'się' && (!before || /[.,;:!?…–—]$/.test(before))) return `${but} never comes first.`;
    if (said[said.length - 1] === 'się') return `${but} does not like to come last. Here it goes before the verb.`;
    return 'The words are right. Try them in another order.';
  }

  // The word under the gap itself, or a form of it: good Polish perhaps, but not what the card is about.
  function startsFrom(it, v) {
    if (it.type !== 'cloze' || it.nest == null || !it.cue) return false;
    const cue = norm(bare(it.cue));
    if (v === cue) return true;
    PL.meet(v);
    return PL.lemmasOf(v).some(w => norm(bare(w)) === cue) && norm(bare(it.lemma)) !== cue;
  }

  /* ── A card written as a whole sentence ── */

  // Its English has to say what to write, and nobody writes ten words to practise one.
  const LONGEST = 9;
  const canWrite = it => it.type === 'cloze' && !!it.tr && !/[\n—–]/.test(it.pre + it.post) && norm(it.pre + it.a + it.post).split(' ').length <= LONGEST && norm(it.pre + it.post) !== '';

  // The words that fill the card's blank.
  function blankOf(ours, from, to) {
    let at = 0;
    return ours.tokens.filter(x => { const start = at; at += x.t.length; return x.readings && start < to && at > from; });
  }

  function judge(it, typed) {
    const mine = PL.analyze(typed);
    if ((it.also || []).some(a => norm(it.pre + a + it.post) === norm(typed))) return { mine, ours: PL.analyze(it.pre + it.a + it.post), a: it.a, diffs: [], blank: [], own: null, also: alsoHint(it) };
    const tries = [it.a].concat(it.alt || []).map(a => {
      const ours = PL.analyze(it.pre + a + it.post);
      return { ours, a, diffs: compare(mine, ours, it.tr) };
    });
    // Another word is further from ours than the right word in a wrong form.
    const cost = t => t.diffs.reduce((s, d) => s + (d.wrong === false ? 0.1 : { order: 0.5, letters: 1, sound: 1, proof: 1, slip: 1.5, form: 2, partner: 2, grade: 2, self: 2 }[d.kind] || 4), 0);
    const best = tries.sort((a, b) => cost(a) - cost(b))[0];
    const blank = blankOf(best.ours, it.pre.length, it.pre.length + best.a.length);
    const verdicts = blank.map(y => verdict(it, y, best.diffs.find(d => d.y === y)));
    return { mine, ...best, blank, own: ['wrong', null, 'near'].find(v => verdicts.includes(v)) || (verdicts.length && !verdicts.includes(null) ? 'right' : null) };
  }

  function verdict(it, y, d) {
    if (!d || d.wrong === false) return 'right';
    if (d.kind === 'letters' || d.kind === 'sound') return 'near';
    if (/^(form|who|slip|variant|grade|self)$/.test(d.kind)) return 'wrong';
    if (d.kind === 'partner') return /^ASP/.test(it.rule) ? 'wrong' : null;
    if (!/^(noun|adj|verb)$/.test(read(y).pos)) return 'wrong';      // już for jeszcze: these small words were the question
    // podpisać where the family card asks for przepisać
    if (d.x && it.nest != null && d.x.readings.some(r => (PL.MEMBER[r.word] || PL.MEMBER[`${r.word} się`] || []).some(m => m.nest === it.nest))) return 'wrong';
    return null;
  }

  Object.assign(PL, { compare, judge, canWrite, filled, inOrder });
})();
