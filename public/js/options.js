/* ═══════════════════════════════════════════════════════════════
   options.js — Wrong answers worth thinking about

   Builds the choices for a card, fresh each time it is shown. A good
   wrong option is tempting and still clearly wrong: the same word in
   another form, the same form of a sibling word, a meaning from the
   same family. Meanings that overlap are never offered together.

   Depends on: PL (core.js, compile.js), at run time after compile()
   Adds to PL: optionsFor(), otherPrefix(), shuffle()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const cap = w => /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(w);

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickDistinct(pool, n, exclude) {
    const ex = new Set(exclude.map(PL.norm));
    const out = [];
    shuffle(pool.slice()).forEach(x => {
      if (out.length >= n) return;
      const k = PL.norm(x);
      if (ex.has(k)) return;
      ex.add(k);
      out.push(x);
    });
    return out;
  }

  // Wrong answers for a phrase come from phrases of other kinds; for a picture (kupić kota w worku) from the other
  // pictures, which would stand out anywhere else.
  const shelf = rule => (rule === 'SW:idiom' ? 'pictures' : /^SIGN:/.test(rule) ? 'signs' : 'talk');
  const otherPhrases = (it, en) => PL.PHRASES.filter(p => shelf(p.rule) === shelf(it.rule) && (shelf(it.rule) === 'pictures' ? p !== it.phrase : p.rule !== it.rule) && unlike(p.en, en));

  // Returns the options (answer included, shuffled) for an item, or null.
  function optionsFor(it) {
    const n = 3;
    let wrong = [];
    const answers = [it.a].concat(it.alt || [], it.also || []);
    if (it.type === 'respond' || it.type === 'read') {
      wrong = it.opts.slice(0, 4);
    } else if (it.type === 'why') {
      wrong = pickDistinct(it.opts, n, answers);
    } else if (it.type === 'sense' && it.idKey === 'imps') {
      // znaleziono: the -o looks like "it did it", and English would say "they"
      wrong = pickDistinct(['past.3sg.n', 'past.3pl.v', 'past.3sg.m', 'inf'].map(k => PL.formSense(PL.LEX[it.lemma], k)), n, answers);
    } else if (it.type === 'sense') {
      // two other people in the same tense, and one other tense
      const L = PL.LEX[it.lemma];
      const [tense, person] = it.idKey.split('.');
      const keys = Object.keys(L.forms).filter(k => k.includes('.') && !L.forms[k].some(v => PL.norm(v) === PL.norm(it.word)));
      const senses = f => [...new Set(keys.filter(f).map(k => PL.formSense(L, k)))];
      wrong = pickDistinct(senses(k => k.startsWith(`${tense}.`)), 2, answers);
      const elsewhere = senses(k => !k.startsWith(`${tense}.`) && k.split('.')[1] === person);
      wrong = wrong.concat(pickDistinct(elsewhere, n - wrong.length, answers.concat(wrong)));
    } else if (it.kin) {
      wrong = kinDistractors(it, n);
    } else if (it.type === 'decode') {
      wrong = decodeDistractors(it, n);
      if (it.trap) wrong = [it.trap].concat(wrong.filter(w => PL.norm(w) !== PL.norm(it.trap)).slice(0, n - 1));      // what the word looks like: aktualny is not ‘actual’
    } else if (it.type === 'meaning') {
      wrong = pickDistinct(otherPhrases(it, it.a).map(p => p.en), n, answers);
    } else if (it.type === 'cloze') {
      wrong = clozeDistractors(it, n);
    } else if (it.type === 'build' && it.ipf) {
      // other imperfectives, preferably with the same prefix, so the prefix gives nothing away, and those that look
      // most like the answer: wywodzić and wychylać next to wychodzić
      const pfx = (it.seg || '').split('|')[0];
      const all = [];
      PL.NESTS.forEach(ns => ns.members.forEach(x => { if (x.ipf && x.ipf !== it.a) all.push(x); }));
      const same = all.filter(x => x.seg.split('|')[0] === pfx).map(x => x.ipf);
      wrong = pickDistinct(nearest(same, it.a, 6), 2, answers.concat([it.cue]));
      wrong = wrong.concat(pickDistinct([it.cue], 1, answers.concat(wrong)));
      if (wrong.length < n) wrong = wrong.concat(pickDistinct(nearest(all.map(x => x.ipf), it.a, 6), n - wrong.length, answers.concat(wrong)));
    } else if (it.type === 'build') {
      const nest = PL.NEST[it.nest];
      const me = nest.members[it.member];
      const alike = x => x.pos === me.pos && x.w !== it.cue && cap(x.w) === cap(me.w) && !bound(x);
      wrong = nest.build ? pickDistinct(lookalikes(nest, me, n, 'w'), n, answers)
        : pickDistinct(nest.members.filter(x => x.i !== it.member && alike(x)).map(x => x.w), n, answers.concat([it.cue]));
      // Then the family again, whatever the part of speech: the root gives nothing away, only the ending tells.
      // ręczny: ręcznie, ręcznik, rączka
      if (wrong.length < n && !nest.build) {
        const kin = nest.members.filter(x => x.i !== it.member && x.w !== it.cue && cap(x.w) === cap(me.w) && !bound(x) && x.pos !== me.pos && fairSibling(me, x));
        wrong = wrong.concat(pickDistinct(kin.map(x => x.w), n - wrong.length, answers.concat(wrong, [it.cue])));
      }
      if (wrong.length < n) {
        // words built by the same rule in other families, then any word of the same kind that ends in much the same way
        const same = [], any = [];
        PL.NESTS.forEach(ns => ns.members.forEach(x => {
          if (ns !== nest && alike(x)) (x.rules[0] === it.rule ? same : any).push(x.w);
        }));
        wrong = wrong.concat(pickDistinct(same, n - wrong.length, answers.concat(wrong, [it.cue])));
        if (wrong.length < n) wrong = wrong.concat(pickDistinct(nearest(any, it.a, 8), n - wrong.length, answers.concat(wrong, [it.cue])));
      }
    } else if (it.type === 'lemma' && it.root) {
      // What miejski is built from: not miejsce, not miesiąc. The traps are the bases of other families that look most
      // like the word. Not those of its own: podróż comes from droga, and podróżny from both.
      const kin = new Set([it.word, ...answers]), pool = [];
      const add = w => (PL.MEMBER[w] || []).forEach(m => {
        const ns = PL.NEST[m.nest], more = ns.kind === 'pattern' ? [m.from] : ns.members.flatMap(x => [x.w, x.from]);
        more.filter(x => x && !kin.has(x)).forEach(x => { kin.add(x); if (ns.kind === 'pattern') add(x); });
      });
      [it.word, it.a].forEach(add);
      PL.NESTS.forEach(ns => ns.members.forEach(x => {
        if (x.from && !kin.has(x.from) && !/ /.test(x.from) && !bound({ w: x.from }) && proper(x.from) === proper(it.a)) pool.push(x.from);
      }));
      wrong = pickDistinct(nearest(pool, it.word, 9), n, answers.concat([it.word]));
    } else if (it.type === 'lemma') {
      // the dictionary words that look most like the form: psem is neither poseł nor sen
      const L = PL.LEX[it.a], also = new Set((PL.FORM_INDEX[PL.norm(it.word)] || []).map(r => r.lemma)), sie = / się$/.test(it.a);
      const pool = Object.values(PL.LEX)
        .filter(x => x.pos === L.pos && !x.hidden && !x.extra && x.lemma !== L.lemma && !also.has(x.lemma) && proper(x.lemma) === proper(L.lemma))
        .filter(x => !sie || (!/ się$/.test(x.lemma) && PL.bySie(x.m).sie))
        .map(x => PL.unnumbered(x.lemma) + (sie ? ' się' : ''));
      wrong = pickDistinct(nearest(pool, it.word + (sie ? ' się' : ''), 9), n, answers.concat([it.word]));
    } else if (it.type === 'say') {
      wrong = pickDistinct(it.opts && it.opts.length ? it.opts : otherPhrases(it, it.tr).map(p => p.pl), n, answers);
    }
    if (!wrong.length) return null;
    // An answer that starts the sentence is capitalised; the wrong options must be too.
    if ((it.type === 'cloze' || it.type === 'build') && /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(it.a)) {
      wrong = wrong.map(w => w.charAt(0).toUpperCase() + w.slice(1));
    }
    return shuffle([it.a].concat(wrong.slice(0, n)));
  }

  // The words of a list that look most like this one, endings first.
  function nearest(words, w, n) {
    const end = x => { let k = 0; while (k < 4 && x[x.length - 1 - k] === w[w.length - 1 - k]) k++; return k; };
    return [...new Set(words)].map(x => [PL.wordDistance(x, w) - end(x), x]).sort((a, b) => a[0] - b[0]).slice(0, n).map(([, x]) => x);
  }

  // jrzeć, the root of spojrzeć, is no word of its own, and so no wrong answer either.
  const bound = x => !!(PL.LEX[x.w] || {}).bound;

  // The siblings of a family word in the form the sentence asks for: położyłeś → włożyłeś,
  // przedmieściach → przedszkolach. Names only among names.
  const proper = w => /^[A-ZĄĆĘŁŃÓŚŹŻ]/.test(w);
  function siblingForms(it, me, nest, which = () => true) {
    // zapiera, on the card of zaprzeć: next to it opiera and wspiera, not oprze and wesprze
    const partner = PL.partnerIn(it), word = x => (partner ? x.ipf || x.w : x.w);
    const L = PL.openWord(word(me)), key = PL.cellOf(it), others = nest.members.filter(x => x.i !== it.member && proper(x.w) === proper(me.w) && which(x));
    if (!L && me.fi) return others.filter(x => !PL.openWord(x.w)).map(x => x.w);      // też: zbyt, czy, albo
    if (!L || !key) return [];
    return others.flatMap(x => {
      const X = PL.openWord(word(x)), sie = me.fi && / się$/.test(x.w);      // the się is part of the answer there, and it stands where it stands in the answer
      return X && X.pos === L.pos && X.forms && !bound(x) ? (X.forms[key] || []).slice(0, 1).map(f => (!sie ? f : /^się /i.test(it.a) ? `się ${f}` : `${f} się`)) : [];
    });
  }

  const formAt = (w, key) => { const L = PL.openWord(w); return (L && L.forms && key && L.forms[key]) || []; };

  // "Which prefix?" may have two answers: zasnąć and usnąć are both to fall asleep. And podnieść and unieść both begin
  // with "to lift", but only one of them goes on "to raise".
  // → the word the other prefix makes, { w, m, same }, if its first meaning is the card's as well; otherwise null.
  // { own: true }: it makes the very same word. The w- of wstać is a short wz-, but it is a w-.
  function otherPrefix(it, key) {
    if (it.type !== 'stamp' || key === it.stamp) return null;
    if (PL.PREFIX_FAMILY[key][0] === it.a) return { own: true };
    const me = PL.NEST[it.nest].members[it.member], first = m => PL.norm(PL.brief(m));
    for (const p of PL.PREFIX_FAMILY[key]) {
      const w = p + it.word, m = ((PL.MEMBER[w] || [])[0] || PL.rowOf(w) || {}).m;
      if (p !== it.a && m && first(m) === first(me.m)) return { w, m, same: m === me.m };
    }
    return null;
  }

  // Other forms of the word itself: krajowych, krajowa for loty krajowe; of a noun only those of the same number.
  function otherForms(it, me) {
    const L = PL.openWord(me.w), key = PL.cellOf(it) || '';
    return L && L.forms ? Object.entries(L.forms).filter(([k]) => L.pos !== 'noun' || k.split('.')[0] === key.split('.')[0]).flatMap(([, v]) => v.slice(0, 1)) : [];
  }

  // czytać / przeczytać, iść / chodzić: which of the two it takes is what the card asks, so both are there, in the form
  // that fits and in one other. An infinitive has no other: there it is the nouns made from the two verbs.
  function ofTwo(it, answers) {
    const two = (it.cue || '').split(' / ').map(w => PL.openWord(w)), key = PL.cellOf(it);
    if (two.length !== 2 || two.some(L => !L || L.pos !== 'verb') || !key) return [];
    const at = (L, k) => (L.forms[k] || []).slice(0, 1), own = two.find(L => L.lemma === it.lemma) || two[0], other = two.find(L => L !== own);
    const said = new Set(answers.map(PL.norm)), like = k => k !== key && k.split('.')[0] === key.split('.')[0] && at(other, k).length && !said.has(PL.norm(at(own, k)[0]));
    const else_ = key === 'inf' ? 'vn' : shuffle(Object.keys(own.forms).filter(like))[0];
    return at(other, key).concat(pickDistinct([own, other].flatMap(L => at(L, else_)), 2, answers.concat(at(other, key))));
  }

  const PREPOSITIONS = ['na', 'o', 'za', 'w', 'z', 'od', 'do', 'nad', 'przed', 'po'];
  // Some forms have better neighbours than the rest of their own table.
  function betweenForms(L, it, kind, answers, n) {
    const f = k => (L.forms[k] || []).slice(0, 1), pick = (list, m = n) => pickDistinct(list, m, answers);
    if (kind === 'pp') {      // napisana: the other endings of the participle
      const w = f('pp')[0] || '';
      return pick([w, w.replace(/y$/, 'a'), w.replace(/y$/, 'e'), w.replace(/ony$/, 'eni').replace(/ny$/, 'ni').replace(/ty$/, 'ci')]);
    }
    if (kind === 'vn') {      // przed pójściem: the infinitive, and other cases of the noun
      const w = (f('vn')[0] || '').replace(/e$/, '');
      const plain = pick(f('inf'), 1);      // not after zabrania się, where palić is right as well
      return plain.concat(pick([`${w}e`, `${w}a`, `${w}u`, `${w}em`], n - plain.length));
    }
    if (kind === 'ap') return pick(['pa', 'inf', 'pres.3pl', 'fut.3pl'].flatMap(f));      // patrząc: patrzący, patrzeć, patrzą
    const who = kind === 'past' && !/(^| )będ/i.test(it.pre) && PL.movedIn(it);
    if (who) {      // żebyś był: the person a second time (byłeś), "would" a second time (byłbyś), and the plain tenses
      const [, num, g] = /^past\.\d(sg|pl)\.(.)/.exec(PL.cellOf(it)) || [];
      const twice = who === '3' ? [] : f(`past.${who}${num}.${g}`), rest = [`cond.${who}${num}.${g}`, `pres.${who}${num}`, `fut.${who}${num}`, 'inf'].flatMap(f);
      return twice.concat(pick(rest, n - twice.length));
    }
    return [];
  }

  function clozeDistractors(it, n) {
    const answers = [it.a].concat(it.alt || [], it.also || []);
    if (it.opts && it.opts.length) return pickDistinct(it.opts, n, answers);
    if (it.gov) {
      const takes = PL.asksOf(it.gov).map(x => x.split(' ')[0]), trap = it.trap ? [it.trap] : [];
      return trap.concat(pickDistinct(PREPOSITIONS.filter(p => !takes.includes(p)), n - trap.length, answers.concat(trap)));
    }
    const two = ofTwo(it, answers);
    if (two.length === n) return two;
    // znać, wiedzieć, umieć: English has one word for them, and the Finnish one says which it is
    const group = it.nest != null && PL.NEST[it.nest].members[it.member].set;
    if (group) {
      const nest = PL.NEST[it.nest], me = nest.members[it.member], sie = w => /(^| )się( |$)/i.test(w);
      let out = pickDistinct(siblingForms(it, me, nest, x => x.set === group), n, answers);
      const add = (count, which) => { out = out.concat(pickDistinct(siblingForms(it, me, nest, which), count, answers.concat(out))); };
      if (sie(it.a) && !out.some(sie)) { out = out.slice(0, n - 1); add(1, x => sie(x.w)); }      // zatrzymał się is not to be the only one with się
      add(n - out.length);
      return out;
    }
    const L = PL.LEX[it.lemma] || (it.nest == null ? PL.lexOf(it.lemma) : null);
    // Zgadnij, odgadnij: two words of a family that mean the same are not right and wrong. Nor are poparcie and wsparcie,
    // both “support” first of all. A word and the one it is made from may stand together: mierzyć, zmierzyć.
    if (it.nest != null) {
      const { members } = PL.NEST[it.nest], me = members[it.member], first = x => PL.norm(PL.brief(x.m));
      members.filter(x => x !== me && (x.m === me.m || (first(x) === first(me) && x.w !== me.from && me.w !== x.from)))
        .forEach(x => answers.push(...formAt(x.w, PL.cellOf(it)), x.w.replace(/ się$/, '')));
    }
    // Derived (prefixed) verb in a nest: offer the same form with sibling prefixes.
    if (it.nest != null && L && L.base) {
      const keys = PL.keysOf(L.lemma, it.a);
      const sibs = Object.values(PL.LEX).filter(x => x.base === L.base && x.lemma !== L.lemma && x.forms);
      const pool = [];
      sibs.forEach(x => keys.forEach(k => pool.push(...(x.forms[k] || []).slice(0, 1))));
      const got = pickDistinct(pool, n, answers);
      if (got.length >= 2) return got;
    }
    if (it.nest != null) {
      const nest = PL.NEST[it.nest];
      const me = nest.members[it.member];
      // 1. siblings in the same form; 2. the word's own dictionary form, if the answer is inflected;
      // 3. dictionary forms of words of the same kind — this family first, then the others.
      const bare = w => w.replace(/ się$/, '');
      const inflected = PL.norm(it.a) !== PL.norm(bare(me.w));
      let out = pickDistinct(siblingForms(it, me, nest), n, answers);
      if (out.length < n && inflected) out = out.concat(pickDistinct([bare(me.w)], 1, answers.concat(out)));
      if (out.length < n && (!inflected || out.length < 2)) {
        const alike = x => x.pos === me.pos && !/ /.test(bare(x.w)) && proper(x.w) === proper(me.w) && !bound(x);
        out = out.concat(pickDistinct(nest.members.filter(x => x.i !== it.member && alike(x)).map(x => bare(x.w)), n - out.length, answers.concat(out)));
        if (out.length < n && !inflected) {
          // from other families: words made the same way first, for zagrożenie zaskoczenie rather than listopad
          const others = PL.NESTS.filter(ns => ns !== nest).flatMap(ns => ns.members.filter(x => alike(x) && !overlaps(me.m, x.m)));
          [others.filter(x => x.rules[0] === me.rules[0]), others].forEach(more => { out = out.concat(pickDistinct(more.map(x => bare(x.w)), n - out.length, answers.concat(out))); });
        }
      }
      if (out.length < n) out = out.concat(pickDistinct(otherForms(it, me), n - out.length, answers.concat(out)));
      return out;
    }
    if (!L) return [];
    const keys = PL.keysOf(L.lemma, it.a);
    const first = keys[0] || '';
    const prefix = first.split('.')[0];
    const own = betweenForms(L, it, prefix, answers, n);
    if (own.length >= n) return own;
    const all = Object.entries(L.forms).filter(([k]) => k !== 'inf' && k !== 'vn' && k !== 'pa' && k !== 'pp' && k !== 'ap');
    // The usual form of each cell only: swojego, not swego.
    const near = all.filter(([k]) => k.split('.')[0] === prefix).flatMap(([, v]) => v.slice(0, 1));
    const far = all.flatMap(([, v]) => v.slice(0, 1));
    if (/(^| )się( |$)/i.test(it.a)) {      // uczę się: two other forms with się, and this one without it
      const core = it.a.replace(/(^| )(się|nie)(?= |$)/gi, ' ').trim(), dressed = w => it.a.replace(core, w);
      const others = pickDistinct(near.map(dressed), n - 1, answers);
      return others.concat(pickDistinct([it.a.replace(/(^| )się(?= |$)/i, '').trim()], 1, answers.concat(others)));
    }
    let out = two.concat(pickDistinct(near, n - two.length, answers.concat(two)));
    if (out.length < n) out = out.concat(pickDistinct(far, n - out.length, answers.concat(out)));
    return out;
  }

  // The separate glosses of a meaning, without bracketed notes:
  //   'to put, lay (pf.)' → ['put', 'lay'];  'to go (on foot), walk — now, one way' → ['go', 'walk']
  function glosses(m) {
    return m.toLowerCase().replace(/\s[—–]\s.*$/, '').replace(/\([^)]*\)/g, '')
      .split(/[;,]/).map(g => g.replace(/[!?.…]+/g, '').trim().replace(/^to /, '')).filter(Boolean);
  }

  // Two meanings share a gloss: as options, the learner could not tell them apart.
  function overlaps(m1, m2) {
    const b = glosses(m2);
    return glosses(m1).some(g => b.includes(g));
  }

  // Phrase meanings are short, so compare words: "See you (later)" and "See ya" are too close.
  const STOP = new Set(('a an the to of for in on at it is be am are was i me my you your we he she they ' +
    'them his her its and or with that this so as by do what how i\'m it\'s don\'t let\'s that\'s there\'s').split(' '));
  function sharesWord(m1, m2) {
    const words = m => m.toLowerCase().replace(/[^a-z\' ]+/g, ' ').split(/\s+/).filter(w => w && !STOP.has(w));
    const b = new Set(words(m2));
    return words(m1).some(w => b.has(w));
  }
  const unlike = (m1, m2) => !overlaps(m1, m2) && !sharesWord(m1, m2);

  // Is a family member's meaning a fair wrong option for `me`? Not if the meanings overlap —
  // unless telling them apart is the point: a verb against a non-verb ("to approach" /
  // "approach; attitude"), or a word against its own base when only a bracketed note or the
  // aspect differs ("to write" / "to write (and finish)", "Pole (man)" / "Pole (woman)").
  function fairSibling(me, x) {
    if (/\((only in prefixed|hardly used)/.test(x.m)) return false;      // a remark about grammar is no meaning to choose
    if (!overlaps(me.m, x.m)) return true;
    if (me.pos !== x.pos && (me.pos === 'v' || x.pos === 'v')) return true;
    const plain = m => m.replace(/\(się\) /g, '');
    if ((x.w !== me.from && me.w !== x.from) || /\((rare|less common|bookish|old-fashioned)/.test(x.m) || plain(me.m) === plain(x.m)) return false;
    return glosses(me.m).join('|') === glosses(x.m).join('|') || ([me, x].some(y => /^ASP:/.test(y.rules[0] || '')) && /\((im)?pf\.\)/.test(me.m + x.m));
  }

  function decodeDistractors(it, n) {
    const answers = [it.a];
    const nest = PL.NEST[it.nest];
    const me = nest.members[it.member];
    const sameNest = nest.members.filter(x => x.i !== it.member && x.m !== me.m && fairSibling(me, x));
    let out = pickDistinct(sameNest.filter(x => x.pos === me.pos).map(x => x.m), n, answers);
    if (out.length < n) out = out.concat(pickDistinct(sameNest.map(x => x.m), n - out.length, answers.concat(out)));
    if (out.length < n) {
      const pool = [];
      PL.NESTS.forEach(ns => ns.members.forEach(x => { if (ns.id !== nest.id && x.pos === me.pos && !overlaps(me.m, x.m)) pool.push(x.m); }));
      out = out.concat(pickDistinct(pool, n - out.length, answers.concat(out)));
    }
    return out;
  }

  // Which Finnish word goes with chleb? Not three at random, but those that sound most like leipä. First come the words of
  // its own group, if it has one (znać: wiedzieć, umieć), and one or two that share a part (tasa|paino: tasa|arvo, yli|paino).
  // Never a word that would do as well: one that means the same, or that Finnish has from the same word.
  function lookalikes(nest, me, n, what) {
    const same = (a, b) => a === b || (a && b && a.slice(0, Math.ceil(0.75 * Math.min(a.length, b.length))) === b.slice(0, Math.ceil(0.75 * Math.min(a.length, b.length))));
    const fits = x => !!me.not && me.not.split(' ').includes(x[what]);      // znać: a Finn says osata too, of a language
    const group = nest.members.filter(x => x !== me && me.set && x.set === me.set && !fits(x));
    const rest = nest.members.filter(x => x !== me && !group.includes(x) && !fits(x) && !same(x.fi, me.fi) && !(me.made && x.made === me.made) && !overlaps(me.m, x.m));
    const kind = rest.filter(x => x.pos === me.pos), pool = kind.length > n ? kind : rest;
    const unlike = x => PL.wordDistance(x[what], me[what]) + (x[what][0].toLowerCase() === me[what][0].toLowerCase() ? 0 : 2);
    const near = pool.map(x => [unlike(x), x]).sort((a, b) => a[0] - b[0]).slice(0, 2 * n).map(([, x]) => x);
    const share = pool.filter(x => me.bits && me.bits.length > 1 && x.bits.some(b => me.bits.includes(b)));
    return [...new Set([...shuffle(group.slice()), ...shuffle(share).slice(0, n - 1), ...shuffle(near)].map(x => x[what]))].slice(0, n);
  }
  const kinDistractors = (it, n) => lookalikes(PL.NEST[it.nest], PL.NEST[it.nest].members[it.member], n, 'fi').map(x => `_${x}_`);

  Object.assign(PL, { optionsFor, otherPrefix, shuffle });
})();
