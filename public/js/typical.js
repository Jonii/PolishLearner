/* ═══════════════════════════════════════════════════════════════
   typical.js — Mistakes that follow a pattern

     Muszę pracuję · Będę zrobić obiad · Nikt wie · Mówię po polski
     Jestem dwadzieścia lat · Czekam autobus · Jadę z autobusem

   proof.js compares each form with what its neighbours ask for.
   Here every form may be in order, and yet nobody would say it,
   because the sentence was put together the way English or Finnish
   does it. Each pattern works like the checks in proof.js: a word,
   its place among the words of the text → a finding or null. What
   is in `now` goes in the place of that word. Where a word has to
   go, or to move, `now` is empty and `fix` has the stretch as it
   should be: { from, to, text }, from one word to another.

   Most patterns have a rule of their own on the site, and the
   finding points there.

   Depends on: PL (core.js, analyze.js, joints.js, why.js, proof.js)
   Adds to PL: typical()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { norm, CASE_NAME } = PL;
  const { matches, could, sure, cases, only, onlyNoun, loose, measures, inCase, subjectOf, settled, next, onlyVerb, capital, BETWEEN } = PL.proof;
  const is = PL.is, { caseOf } = is;
  const word = x => (x && x.readings[0].word) || '';
  const key = x => (x && x.readings[0].key) || '';
  const person = x => key(x).split('.')[1] || '';
  const lex = w => { if (!PL.LEX[w]) PL.openWord(w); return PL.LEX[w]; };
  const form = (w, k) => ((lex(w) || { forms: {} }).forms[k] || [])[0];
  // The words of the same stretch, up to a comma: those before word i, nearest first, and those after it.
  const before = (words, i) => { const out = []; for (let k = i; k > 0 && !words[k].breaks; k--) out.push(words[k - 1]); return out; };
  const after = (words, i) => { const out = []; for (let k = i + 1; words[k] && !words[k].breaks; k++) out.push(words[k]); return out; };
  const has = (list, re) => list.some(y => re.test(norm(y.t)));
  // The word before this one, past adverbs, nie and się.
  const nearest = (words, i) => { let j = i - 1; while (j >= 0 && !words[j + 1].breaks && BETWEEN.test(norm(words[j].t))) j--; return j >= 0 && !words[j + 1].breaks ? words[j] : null; };
  // Where a word has to go or to move, the whole stretch as it should be: from word a to word b.
  const instead = (words, a, b, text) => ({ from: words[a], to: words[b], text });
  const said = list => list.map(y => (capital(y) && !y.starts ? y.t : norm(y.t))).join(' ');
  const JOINT = /^(jak|jeśli|jeżeli|kiedy|gdy|gdyby|co|kto|gdzie|dokąd|skąd|ile|że|bo|skoro|choć|chociaż|dopóki|póki|czy|(któr|jak|czyj)(y|a|e|i|ego|ej|emu|ą|ym|im|ich|ych|imi|ymi))$/;
  // widziałem/widziałam, starałem (starałam): both are offered
  const either = (words, i) => /[/(]/.test((words[i].gap || '') + ((words[i + 1] || {}).gap || ''));

  /* ── Two verbs ── */

  // Muszę pracuję → pracować
  const WANTS = /^(chcieć|móc|musieć|umieć|potrafić|woleć|lubić|uwielbiać|zamierzać|próbować|spróbować|zacząć|zaczynać|przestać|przestawać|powinien)$/;
  function twoVerbs(x, i, words) {
    const V = nearest(words, i);
    if (!V || !onlyVerb(x) || !onlyVerb(V) || !WANTS.test(word(V)) || WANTS.test(word(x)) || !/^(pres|fut)\./.test(key(x)) || person(V) !== person(x)) return null;
    const at = words.indexOf(V);
    if (has(before(words, at), JOINT) || (/^3/.test(person(V)) && !subjectOf(words, at))) return null;                    // Jeśli chcesz idziesz; Kto chce może
    const inf = form(word(x), 'inf') || PL.unnumbered(word(x)).replace(/ się$/, '');
    return { now: [inf], by: V.t, why: `After *${norm(V.t)}* the second verb is an infinitive: *${norm(V.t)} ${inf}*`, rule: 'PRES:modal' };
  }

  // Jestem pracuję, Ona jest mieszka: "I am working" is one word
  function noAm(x, i, words) {
    if (word(x) !== 'być' || !/^(pres|past)\./.test(key(x)) || !onlyVerb(x)) return null;
    let j = i + 1;
    while (words[j] && !words[j].breaks && BETWEEN.test(norm(words[j].t))) j++;
    const V = words[j];
    if (!V || V.breaks || !onlyVerb(V) || word(V) === 'być' || (/^pres/.test(key(V)) && (lex(word(V)) || {}).asp === 'pf') || person(V) !== person(x) || key(V).split('.')[0] !== key(x).split('.')[0] || has(before(words, i), JOINT)) return null;
    if (/^3/.test(person(x)) && !(j === i + 1 && subjectOf(words, i))) return null;
    return { now: [], fix: instead(words, i, j, said(words.slice(i + 1, j + 1))), by: V.t, why: `Leave *${norm(x.t)}* out: *${norm(V.t)}* says it all, ${key(V).startsWith('past') ? '“I worked” as well as “I was working”' : '“I work” as well as “I am working”'}`, rule: null };
  }

  // Będziemy zrobimy: the perfective is a future already
  function noWill(x, i, words) {
    if (word(x) !== 'być' || !/^fut\./.test(key(x)) || !onlyVerb(x)) return null;
    let j = i + 1;
    while (words[j] && !words[j].breaks && BETWEEN.test(norm(words[j].t))) j++;
    const V = words[j];
    if (!V || V.breaks || !onlyVerb(V) || !/^pres/.test(key(V)) || person(V) !== person(x) || has(before(words, i), JOINT) || (/^3/.test(person(x)) && !subjectOf(words, i))) return null;
    const pf = (lex(word(V)) || {}).asp === 'pf', inf = form(word(V), 'inf');
    return pf ? { now: [], fix: instead(words, i, j, said(words.slice(i + 1, j + 1))), by: V.t, why: `Leave *${norm(x.t)}* out: *${norm(V.t)}* is perfective, and its present forms mean the future`, rule: 'FUT:pf' }
      : { x: V, now: [inf], by: x.t, why: `After *${norm(x.t)}* the verb is an infinitive, or the form in *-ł*`, rule: 'FUT:bede' };
  }

  // Będę zrobić obiad, Jutro będę kupił chleb
  function willDo(x, i, words) {
    const V = x.had.verb, L = lex(word(x));
    if (!V || word(V) !== 'być' || !/^fut\./.test(key(V)) || x.breaks || !sure(x) || !L) return null;
    const [t, p, g] = key(x).split('.'), between = words.slice(words.indexOf(V) + 1, i);
    if (!(t === 'inf' || (t === 'past' && could(x).every(is.finite))) || between.some(y => y.breaks || !(BETWEEN.test(norm(y.t)) || /^(to|go|ją|je|ich|mi|ci|mu|jej|im|wam|nam|sobie)$/.test(norm(y.t)) || (caseOf(y.readings[0]) === 'NOM' && y.readings[0].pos !== 'adj')))) return null;
    if (/^3/.test(person(V)) && !subjectOf(words, words.indexOf(V))) return null;                                         // Lepiej będzie zrobić to jutro.
    if (L.asp !== 'pf') {
      // będę robiłem: the person is said already
      const now = t === 'past' && /^[12]/.test(p) ? form(word(x), `past.3${p.slice(1)}.${g}`) : '';
      return now ? { now: [now], by: V.t, why: `*${norm(V.t)}* says already who it is`, rule: 'FUT:bede' } : null;
    }
    const twin = L.pair && lex(L.pair) && !L.pair.includes(' się') ? L.pair : '', own = form(word(x), `pres.${person(V)}`);
    const now = twin && form(twin, t === 'inf' ? 'inf' : `past.3${person(V).slice(1)}.${g || 'm'}`);
    return { now: now ? [now] : [], fix: !now && own ? instead(words, words.indexOf(V), i, [...between.map(y => norm(y.t)), own].join(' ')) : null, by: V.t, why: `*${norm(V.t)}* goes only with imperfective verbs. The perfective *${PL.unnumbered(word(x))}* has a future of its own${own ? `: *${own}*` : ''}`, rule: 'FUT:pf' };
  }

  // Zaczynam napisać → pisać
  function goingOn(x, i, words) {
    const V = nearest(words, i), L = lex(word(x));
    if (!V || key(x) !== 'inf' || !sure(x) || !L || L.asp !== 'pf' || !/^(zacząć|zaczynać|przestać|przestawać|skończyć|kończyć|kontynuować)$/.test(word(V)) || !sure(V)) return null;
    const now = L.pair && lex(L.pair) ? form(L.pair, 'inf') : '';
    return { now: now ? [now] : [], by: V.t, why: 'What starts or stops is still going on, so the verb is imperfective', rule: 'ASP:choice' };
  }

  // Nikt wie, Nic mam, Mam nic
  const NEVER = /^(nikt|nikogo|nikomu|nikim|nic|niczego|niczemu|niczym|nigdy|nigdzie|żaden|żadn(a|e|ego|ej|emu|ą|ym|ych|i|ymi))$/;
  function noNie(x, i, words) {
    if (!sure(x) || !could(x).every(r => is.finite(r) || /^imp\./.test(r.key || '') || (norm(x.t) === 'mam' && r !== x.readings[0]))) return null;
    const left = before(words, i), right = after(words, i);
    if (has([...left, ...right], /^(nie|bez|niż|ani|jakby|jako|zamiast|albo|lub|czyli|tylko|oprócz|prócz|poza)$/)) return null;
    const verb = left.findIndex(y => is.verb(y.readings[0])), near = verb < 0 ? left : left.slice(0, verb);
    let N = near.find(y => NEVER.test(norm(y.t)));
    if (N && has(near.slice(0, near.indexOf(N)), JOINT)) return null;                                                     // Nic dziwnego że wiedzą
    if (!N && verb < 0 && word(x) !== 'być') N = right.slice(0, 2).find((y, k) => NEVER.test(norm(y.t)) && !/^(nikim|niczym)$/.test(norm(y.t)) && (!k || BETWEEN.test(norm(right[0].t))));      // Jesteś nikim.
    if (!N || (N.had.gov && /^nic/.test(norm(N.t))) || (norm(N.t) === 'niczego' && !N.breaks && words[words.indexOf(N) - 1] && words[words.indexOf(N) - 1].readings[0].pos === 'noun') || (words[words.indexOf(N) - 1] && norm(words[words.indexOf(N) - 1].t) === 'jak')) return null;      // zdało się na nic; jak nigdy
    return { now: [`nie ${norm(x.t)}`], by: N.t, why: `With *${norm(N.t)}* the verb still needs its *nie*`, rule: 'QW:none' };
  }

  /* ── żeby ── */

  const ENDS = { '1sg': 'm', '2sg': 'ś', '1pl': 'śmy', '2pl': 'ście' };
  const lForms = (w, p, slot) => (/pl/.test(p) ? ['v', 'p'] : ['m', 'f']).filter(s => !slot || slot === s || (slot === 'n' && s === 'm')).map(s => form(w, `past.3${p.slice(1)}.${slot === 'n' ? 'n' : s}`)).filter(Boolean);

  // Chcę, żeby on przyjdzie → przyszedł
  function soThat(x, i, words) {
    if (x.breaks || !sure(x) || !could(x).every(r => /^(pres|fut)\./.test(r.key || ''))) return null;
    const left = before(words, i), C = left.find(y => /^(że|a)by(m|ś|śmy|ście)?$/.test(norm(y.t)));
    if (!C || (norm(C.t) === 'aby' && (words.slice(0, i).some(y => norm(y.t) === 'czy') || left.some(y => norm(y.t) === 'pewno'))) ||      // Czy aby na pewno?
       left.slice(0, left.indexOf(C)).some(y => is.verb(y.readings[0]) || JOINT.test(norm(y.t))) || (word(x) === 'wiedzieć' && norm(left[0].t) === 'nie')) return null;      // żeby nie wiem co
    const p = person(x), S = subjectOf(words, i), now = lForms(word(x), p, S && S.who[0][1]), conj = norm(C.t).replace(/(m|ś|śmy|ście)$/, '');
    return now.length ? { now: now.slice(0, 2), by: C.t, why: `After *${conj}* comes the form in *-ł*${ENDS[p] ? `, and the person moves to the front: *${conj}${ENDS[p]} ${now[0]}*` : ''}`, rule: 'SEN:zeby' } : null;
  }

  // Chcę, że przyjdziesz → żebyś
  function wantThat(x, i, words) {
    if (norm(x.t) !== 'że' || !words[i - 1] || !/^(chcieć|woleć)$/.test(word(words[i - 1])) || has(before(words, i - 1), /^(tak|tyle|taki|taka|takie)$/)) return null;
    const V = after(words, i).find(y => is.finite(y.readings[0]));
    if (!V || !sure(V) || !/^(pres|fut)\./.test(key(V))) return null;
    const p = person(V), now = `żeby${ENDS[p] || ''}`, past = lForms(word(V), p)[0];
    return past ? { now: [now], by: words[i - 1].t, why: `What somebody wants comes after *żeby*, with the form in *-ł*: *${now} ${past}*`, rule: 'SEN:zeby' } : null;
  }

  /* ── Numbers ── */

  // Jestem dwadzieścia lat, On jest 30 lat → mam, ma
  function age(x, i, words) {
    if (word(x) !== 'być' || !/^pres\./.test(key(x))) return null;
    const right = after(words, i).filter(y => !/^(już|teraz|dopiero|tylko|prawie)$/.test(norm(y.t))), Y = right[right.length - 1];
    if (!Y || !/^(lat|lata|rok)$/.test(norm(Y.t)) || !right.slice(0, -1).every(y => is.counts(y.readings[0])) || (right.length < 2 && !Y.digits)) return null;
    const now = form('mieć', key(x));
    return { now: [now], by: Y.t, why: `Age is something you have: *${now} ${right.map(y => norm(y.t)).join(' ')}*`, rule: 'PRES:byc-miec' };
  }

  // Wstaję o siedem → siódmej
  const HOURS = { jeden: 'pierwszej', dwa: 'drugiej', trzy: 'trzeciej', cztery: 'czwartej', pięć: 'piątej', sześć: 'szóstej', siedem: 'siódmej', osiem: 'ósmej', dziewięć: 'dziewiątej', dziesięć: 'dziesiątej', jedenaście: 'jedenastej', dwanaście: 'dwunastej' };
  const DAILY = /^(być|wsta(wa)?ć|(o)?budzić|spotkać|spotykać|zacząć|zaczynać|(s)?kończyć|przyjść|przychodzić|przyjechać|przyjeżdżać|wyjść|wychodzić|wyjechać|wyjeżdżać|iść|pójść|chodzić|jechać|pojechać|jeść|zjeść|kłaść|położyć|wrócić|wracać|zadzwonić|dzwonić|pracować|mieć|otwierać|zamykać|odjeżdżać|odjechać)$/;
  function hour(x, i, words) {
    const w = norm(x.t), N = words[i + 1];
    if (!HOURS[w] || x.breaks || !i || norm(words[i - 1].t) !== 'o') return null;
    if (!before(words, i).concat(after(words, i)).some(y => DAILY.test(word(y)))) return null;
    if (next(words, i) && !(/^(rano|wieczorem|wieczór|dokładnie|jutro|dziś|dzisiaj)$/.test(norm(N.t)) || (norm(N.t) === 'po' && words[i + 2] && /^południu$/.test(norm(words[i + 2].t))))) return null;      // o pięć minut, o pięć po trzeciej
    return { now: [HOURS[w]], by: 'o', why: `Hours are ordinals, “at the seventh”: *o ${HOURS[w]}*`, rule: 'NUM:hour' };
  }

  // Mam 25 lata, Mam 2 kotów, Kupiłem 5 książki, Dziś jest 5 maj
  const MONTH = /^(styczeń|luty|marzec|kwiecień|maj|czerwiec|lipiec|sierpień|wrzesień|październik|listopad|grudzień)$/;
  function digits(x, i, words) {
    const n = +((/(?:^|[^\d.,:/$€£-])(\d+)$/.exec(x.gap || '') || [])[1] || 0), { gov, negated, asks } = x.had, w = norm(x.t), L = PL.LEX[word(x)];
    const P = x.breaks ? null : words[i - 1];
    if (n < 2 || n > 999 || !sure(x) || capital(x) || (P && is.nominal(P.readings[0]) && P.readings[0].pos !== 'pron')) return null;      // strona 5 książki
    const few = n % 10 > 1 && n % 10 < 5 && !(n % 100 > 11 && n % 100 < 15), cells = could(x).map(r => r.slot || r.key), money = w === 'złote', years = /^lata?$/.test(w);
    if (could(x).every(r => MONTH.test(r.word))) return n < 32 && cells.includes('sg.NOM') ? { want: ['GEN'], by: String(n), why: 'In a date the month stands in the genitive: the fifth of May', rule: 'NUM:date' } : null;
    if (!(onlyNoun(x) || money || years)) return null;
    if (few) {
      const wants = negated || asks.includes('GEN') || (gov && (gov.cases.includes('GEN') || !gov.cases.includes('ACC')));      // od 2 lat, nie mam 2 kotów
      if (wants || w === 'lata' || PL.menOf(L) || !cells.every(c => c === 'pl.GEN') || !L.forms['pl.NOM']) return null;
      return { now: L.forms['pl.NOM'].slice(0, 1), by: String(n), why: `After *${n}* comes the ordinary plural, as after every number that ends in 2, 3 or 4, except 12, 13 and 14`, rule: 'NUM:form' };
    }
    const now = years ? ['lat'] : money ? ['złotych'] : L.forms['pl.GEN'], one = cells.every(c => /^sg/.test(c));
    if (!now || w === 'lat' || !(money || years || cells.every(c => /^((sg|pl)\.(NOM|ACC|VOC)|sg\.GEN)$/.test(c))) || (one && (!x.had.verb || gov || measures(x) || cells.includes('sg.ACC')))) return null;      // 5 dzień, 5 sezon: the fifth
    return { want: ['GEN'], now: now.slice(0, 1), by: String(n), why: `After *${n}* comes the genitive plural`, rule: 'NUM:form' };
  }

  /* ── Languages ── */

  const TONGUE = /^(polski|angielski|niemiecki|francuski|rosyjski|hiszpański|włoski|fiński|szwedzki|norweski|duński|czeski|słowacki|ukraiński|węgierski|portugalski|grecki|turecki|arabski|japoński|chiński|koreański)$/;
  function inPolish(x, i, words) {
    const r = x.readings.find(y => TONGUE.test(y.word || '') && y.pos === 'adj'), P = x.breaks ? null : words[i - 1], N = next(words, i) ? words[i + 1] : null;
    if (/^polsku$/.test(norm(x.t)) && P && /^(w|z|do)$/.test(norm(P.t)) && capital(x)) return { now: [{ w: 'Polsce' }[norm(P.t)] || 'Polski'], by: P.t, why: 'The country is *Polska*; *po polsku* is the language', rule: 'LOC:w-na' };
    if (!r || (capital(x) && !x.starts)) return null;                                                                     // mapa Polski
    const manner = r.word.replace(/i$/, 'u');
    if (P && norm(P.t) === 'po' && r.key !== 'po' && caseOf(r) !== 'LOC' && !(N && is.nominal(N.readings[0]))) return { now: [manner], by: 'po', why: `To say it in a language takes *po* and a form in *-u*: *po ${manner}*`, rule: 'ADV:po' };
    // Mówię polsku; Mówię polski
    const V = nearest(words, i), speaks = V && is.verb(V.readings[0]) && /^(mówić|rozmawiać|porozmawiać|pisać|czytać|rozumieć)$/.test(word(V));
    if (r.key === 'po' ? speaks : speaks && /^(mówić|(po)?rozmawiać)$/.test(word(V)) && /^(NOM|ACC)$/.test(caseOf(r)) && !(N && is.nominal(N.readings[0]))) return { now: [`po ${manner}`], by: V ? V.t : '', why: `To say it in a language takes *po* and a form in *-u*: *po ${manner}*`, rule: 'ADV:po' };
    // Uczę się polski, Uczę się język polski
    const J = P && word(P) === 'język' ? P : null, asker = J || x;
    if (r.key !== 'po' && /^m\.(NOM|ACC)$/.test(r.slot || r.key) && !/ego$/.test(norm(x.t)) && !(N && is.nominal(N.readings[0])) && !asker.had.gov && asker.had.asks.includes('GEN') && asker.had.verb && (!J || !cases(J).has('GEN'))) {
      return { want: ['GEN'], now: [form(r.word, 'm.GEN')], by: asker.had.name, why: `*${asker.had.name}* wants the genitive`, rule: 'GEN:verbs' };
    }
    return null;
  }

  /* ── This is, who is ── */

  // Ten jest mój brat → To jest mój brat. But: Ten jest lepszy.
  function thisIs(x, i, words) {
    if (!/^(ten|ta|te|ci)$/.test(norm(x.t)) || !(x.starts || x.breaks) || !next(words, i) || word(words[i + 1]) !== 'być' || !/\.3(sg|pl)/.test(key(words[i + 1]))) return null;
    const right = after(words, i + 1), k = right.findIndex(y => y.readings[0].pos !== 'adj'), N = right[k < 0 ? right.length : k];
    if (!N || !onlyNoun(N) || !only(N, ['NOM', 'ACC', 'VOC', 'GEN']) || caseOf(N.readings[0]) !== 'NOM' || measures(N)) return null;
    return { now: ['to'], by: N.t, why: '“This is …” is *to jest*, whatever comes after it: *To jest mój brat, moja siostra*', rule: 'NOM:to-jest' };
  }

  // Człowiek, kto mieszka obok → który
  function whoThat(x, i, words) {
    if (norm(x.t) !== 'kto' || !x.breaks || x.starts || !words[i - 1]) return null;
    const N = words[i - 1], n = N.readings[0], left = [N, ...before(words, i - 1)], V = left.find(y => is.verb(y.readings[0]));
    if (!onlyNoun(N) || loose(N) || !PL.isPerson(N) || (V && !/^(być|mieć|znać|poznać|spotkać|szukać|potrzebować|lubić|kochać)$/.test(word(V))) || !after(words, i).some(y => is.finite(y.readings[0]))) return null;
    return { now: [form('który', `${is.slotOf(n)}.NOM`)], by: N.t, why: `After a noun “who” is *który*: *${norm(N.t)}, ${form('który', `${is.slotOf(n)}.NOM`)} …*`, rule: 'SEN:ktory' };
  }

  // Kto jest to? Co jest to? → Co to jest?
  function whatIsThis(x, i, words) {
    if (norm(x.t) !== 'to' || i < 2 || x.breaks || next(words, i) || word(words[i - 1]) !== 'być' || !/\.3/.test(key(words[i - 1])) || !/^(co|kto)$/.test(norm(words[i - 2].t)) || !words[i - 2].starts) return null;
    return { now: [], fix: instead(words, i - 2, i, `${norm(words[i - 2].t)} to ${norm(words[i - 1].t)}`), by: words[i - 1].t, why: `*to* comes before the verb: *${norm(words[i - 2].t) === 'co' ? 'Co' : 'Kto'} to ${norm(words[i - 1].t)}?*`, rule: 'NOM:to-jest' };
  }

  // Co jest twoje imię? → Jakie jest twoje imię?
  function whatIsYour(x, i, words) {
    if (norm(x.t) !== 'co' || !x.starts || !next(words, i) || word(words[i + 1]) !== 'być' || !/\.3sg/.test(key(words[i + 1]))) return null;
    const right = after(words, i + 1), N = right.find(y => y.readings[0].pos === 'noun');
    if (!N || right[right.length - 1] !== N || !onlyNoun(N) || !right.slice(0, -1).every(y => /^(twój|wasz|mój|nasz)$/.test(word(y)) || /^(jego|jej|ich|pana|pani)$/.test(norm(y.t))) || right.length < 2 || caseOf(N.readings[0]) !== 'NOM') return null;
    const now = form('jaki', `${is.slotOf(N.readings[0])}.NOM`);
    return { now: [now], by: N.t, why: `Asking which one it is takes *jaki, jaka, jakie*: *${now} jest …*${word(N) === 'imię' ? '. For a name: *Jak masz na imię?*' : ''}`, rule: null };
  }

  /* ── What the verb needs ── */

  // Czekam autobus → na autobus. The first partner of each.
  const PARTNER = { czekać: 'na ACC', poczekać: 'na ACC', zaczekać: 'na ACC', patrzeć: 'na ACC', popatrzeć: 'na ACC', spojrzeć: 'na ACC', myśleć: 'o LOC', pomyśleć: 'o LOC', marzyć: 'o LOC', dbać: 'o ACC', zadbać: 'o ACC', tęsknić: 'za INS', rozmawiać: 'z INS', porozmawiać: 'z INS', polegać: 'na LOC', narzekać: 'na ACC' };
  function partner(x, i, words) {
    const V = x.had.verb, frame = V && PARTNER[word(V)];
    if (!frame || !sure(V) || /^(oko|ramię|życzenie|twarz)$/.test(word(x)) || x.had.gov || x.breaks || !settled(words, V) || nearest(words, i) !== V || measures(x) || could(x).some(is.time) || loose(x) || is.counts(x.readings[0]) || x.digits) return null;
    const N = next(words, i) && x.readings[0].pos === 'adj' ? words[i + 1] : null;
    if (!(onlyNoun(x) || (N && onlyNoun(N) && !measures(N) && !could(N).some(is.time) && could(x).every(r => r.pos === 'adj'))) || !only(N || x, ['NOM', 'ACC', 'VOC']) || (after(words, i).some(y => is.finite(y.readings[0])))) return null;
    const [prep, c] = frame.split(' '), now = inCase(x, c, N).map(f => `${prep} ${capital(x) ? f : norm(f)}`).slice(0, 1);
    return now.length ? { want: [c], now, by: V.t, why: `*${word(V)}* takes a preposition along: *${word(V)} ${prep}* with the ${CASE_NAME[c]}`, rule: PL.prepRule(prep, c) && `GOV:${c.toLowerCase()}` } : null;
  }

  // Jestem zainteresowany muzyka, Szklanka jest pełna woda: some adjectives want a case, like verbs
  function takenWith(x, i, words) {
    const A = x.breaks ? null : words[i - 1], a = A && A.readings[0];
    if (!a || a.pos !== 'adj' || !sure(A) || !onlyNoun(x) || capital(x) || loose(x) || measures(x) || (next(words, i) && is.nominal(words[i + 1].readings[0]))) return null;
    const name = /^pp/.test(a.key || '') ? ((lex(a.word) || { forms: {} }).forms.pp || [])[0] : a.word, asks = PL.asksOf(name || '');
    if (!asks.length || !asks.every(c => /^(GEN|INS)$/.test(c)) || !cases(x).has('NOM') || !only(x, ['NOM', 'VOC', 'ACC', ...(asks[0] === 'INS' ? ['GEN'] : [])]) || /^(winny|winien)$/.test(name) || /^(majątek|fortuna)$/.test(word(x))) return null;
    // zajęte miejsce, a taken seat; but in Jestem zajęta praca it is me who is busy
    const V = A.had.verb, about = V && word(V) === 'być' && (/^[12]/.test(person(V)) || !!subjectOf(words, words.indexOf(V)));
    if (!about && could(A).some(b => could(x).some(n => matches(b, n)))) return null;
    return { want: [asks[0]], by: A.t, why: `*${name}* wants the ${CASE_NAME[asks[0]]}`, rule: `${asks[0]}:verbs` };
  }

  // Jadę z autobusem, Piszę z długopisem: z is "together with"
  const VEHICLE = /^(autobus|tramwaj|trolejbus|pociąg|taksówka|metro|samolot|helikopter|statek|prom|autokar)$/;
  const TOOL = { pisać: /^(długopis|ołówek|pióro|kreda|mazak|flamaster|kredka)$/, napisać: /^(długopis|ołówek|pióro|kreda)$/, rysować: /^(ołówek|kredka|mazak|kreda|długopis)$/, jeść: /^(łyżka|łyżeczka|widelec|nóż|pałeczka)$/, kroić: /^nóż$/, pokroić: /^nóż$/, ciąć: /^(nóż|nożyczki)$/, płacić: /^karta$/, zapłacić: /^karta$/ };
  const TRAVEL = /^(jechać|pojechać|jeździć|przyjechać|przyjeżdżać|dojechać|dojeżdżać|podróżować|lecieć|polecieć|latać|płynąć|wracać|wrócić)$/;
  function byMeans(x, i, words) {
    if (!/^ze?$/.test(norm(x.t)) || x.readings[0].kind !== 'prep' || !next(words, i)) return null;
    const N = words[i + 1], V = x.had.verb;
    if (!V || !onlyNoun(N) || !cases(N).has('INS') || !could(N).every(r => (TRAVEL.test(word(V)) ? VEHICLE : TOOL[word(V)] || /^$/).test(r.word))) return null;
    return { now: [], fix: instead(words, i, i + 1, N.t), by: N.t, why: `Leave *${norm(x.t)}* out: what you do it with stands in the instrumental alone, and *z* means in the company of`, rule: 'INS:means' };
  }

  // Boję psa, Podoba mi ten film: a verb that is never without się. Nazywam Anna. Czuję dobrze.
  function noSie(x, i, words) {
    if (!sure(x) || !is.finite(x.readings[0]) || x.had.gov || x.had.verb) return null;                                      // z bali
    const w = word(x);
    let from = i, to = i;
    while (from > 0 && !words[from].starts) from--;
    while (words[to + 1] && !words[to + 1].starts) to++;
    if (words.slice(from, to + 1).some(y => /^(się|siebie|sobie)$/.test(norm(y.t)))) return null;
    const N = next(words, i) ? words[i + 1] : null, always = / się$/.test(w) && could(x).every(r => / się$/.test(r.word || ''));
    const named = /^nazywać( się)?$/.test(w) && /^[12]sg$/.test(person(x)) && N && capital(N) && ![...before(words, i), ...after(words, i + 1).filter((y, k, l) => !l.slice(0, k + 1).some(z => /^(i|a|ale|oraz)$/.test(norm(z.t))))].some(y => is.nominal(y.readings[0]) && caseOf(y.readings[0]) !== 'NOM') && (!N.readings[0].sure || caseOf(N.readings[0]) === 'NOM'), feels = w === 'czuć' && N && !next(words, i + 1) && (/^(dobrze|źle|lepiej|gorzej|świetnie|okropnie|fatalnie|doskonale)$/.test(norm(N.t)) || (N.readings.every(r => r.pos === 'adj') && caseOf(N.readings[0]) === 'NOM'));
    if (!always && !named && !feels) return null;
    return { now: [`${norm(x.t)} się`], by: x.t, why: always ? `This verb never goes without *się*: *${w}*` : named ? '“My name is” is *nazywam się*, “I call myself”' : '“I feel well” is *czuję się dobrze*; *czuć* alone is to feel or smell a thing', rule: always ? 'SIE:always' : 'SIE:self' };
  }

  // Wiem Polskę → Znam; Znam, że → Wiem
  function known(x, i, words) {
    const w = word(x), k = key(x);
    if (!sure(x) || !/^(pres|past|cond|fut)\./.test(k) || !words[i + 1]) return null;
    const N = words[i + 1], about = N.readings[0].pos === 'adj' && next(words, i + 1);
    if (w === 'znać' && N.breaks && !N.starts && /^(że|gdzie|jak|kiedy|czy|dlaczego|co|kto|ile|skąd|dokąd)$/.test(norm(N.t))) return { now: [form('wiedzieć', k)], by: N.t, why: '*znać* is to be acquainted with somebody or something; what you know as a fact is *wiedzieć, że …*', rule: null };
    if (w !== 'wiedzieć' || N.breaks || (loose(N) && !about) || !/^[12]/.test(person(x))) return null;
    const M = about ? words[i + 2] : N;
    if (!onlyNoun(M) || loose(M) || measures(M) || could(M).some(r => is.time(r) || /^(rzecz|sprawa)$/.test(r.word)) || !cases(M).has('ACC') || caseOf(M.readings[0]) !== 'ACC' || after(words, i).some(y => is.finite(y.readings[0]))) return null;
    return { now: [form('znać', k)], by: M.t, why: '*wiedzieć* is to know a fact; a person, a place or a thing you *know* is *znać*', rule: null };
  }

  // Lubię cię dużo → bardzo
  function much(x, i, words) {
    if (norm(x.t) !== 'dużo' || next(words, i) || !x.had.verb && !before(words, i).length) return null;
    const left = before(words, i), V = left.find(y => is.verb(y.readings[0]));
    if (!V || !/^((po)?lubić|(po)?kochać|uwielbiać|dziękować|podobać( się)?|cieszyć|tęsknić|przepraszać|interesować)$/.test(word(V)) || (left[0] && norm(left[0].t) === 'bardzo')) return null;
    return { now: ['bardzo'], by: V.t, why: 'How strongly is *bardzo*; *dużo* is how many or how often', rule: null };
  }

  /* ── Better, colder, me ── */

  // bardziej dobra, więcej duży → lepsza, większy
  const OWN = /^(dobry|duży|mały|stary|młody|nowy|wysoki|niski|długi|krótki|ładny|łatwy|trudny|szybki|tani|silny|słaby|gruby|chudy|szeroki|wąski|ciepły|zimny|bogaty|biedny|ciężki|lekki|głośny|cichy|mądry)$/;
  function moreGood(x, i, words) {
    const P = x.breaks ? null : words[i - 1], r = x.readings[0];
    if (!P || !/^(bardziej|więcej)$/.test(norm(P.t)) || r.pos !== 'adj' || !OWN.test(r.word || '') || (norm(P.t) === 'więcej' && caseOf(r) !== 'NOM') || (next(words, i) && norm(words[i + 1].t) === 'niż' && words[i + 2] && words[i + 2].readings[0].pos === 'adj')) return null;      // bardziej stary niż mądry
    const comp = (PL.LEX[r.word] || {}).comp, now = comp && form(comp, r.slot || r.key);
    return now ? { now: [], fix: instead(words, i - 1, i, now), by: P.t, why: `*${r.word}* has a comparative of its own, without *${norm(P.t)}*: *${comp}*`, rule: 'ADJ:comp' } : null;
  }

  // Jest wyższy niż mnie → niż ja
  function thanMe(x, i, words) {
    const mine = { mnie: 'ja', ciebie: 'ty', nas: 'my', was: 'wy', ją: 'ona' }[norm(x.t)];
    if (!mine || x.breaks || !i || norm(words[i - 1].t) !== 'niż' || next(words, i)) return null;
    const left = before(words, i - 1), V = left.find(y => is.verb(y.readings[0]));
    if (!V || word(V) !== 'być' || !left[0] || left[0].readings[0].pos !== 'adj' || caseOf(left[0].readings[0]) !== 'NOM') return null;
    return { now: [mine], by: 'niż', why: `After *niż* stands the same case as before it: *niż ${mine}*. After *od* it would be *ode mnie, od ciebie*`, rule: 'ADJ:comp' };
  }

  // Jest mi zimny → zimno; Jestem zimno → jest mi
  const FEELING = /^(zimny|gorący|ciepły|smutny|przykry|wesoły|miły|niedobry|głupi|nudny|duszny|ciężki|lekki|wygodny|niewygodny|dobry)$/;
  const TO = { '1sg': 'mi', '2sg': 'ci', '1pl': 'nam', '2pl': 'wam' };
  function feeling(x, i, words) {
    const V = x.had.verb, r = x.readings[0], v = key(V);
    if (V && word(V) === 'być' && /\.3sg/.test(v) && r.pos === 'adj' && FEELING.test(r.word || '') && caseOf(r) === 'NOM' && !next(words, i)) {
      const near = [...before(words, i)], to = near.find(y => /^(mi|ci|mu|jej|nam|wam|im)$/.test(norm(y.t)));
      if (!to || near.some(y => y.readings[0].pos === 'noun' || /^(on|ona|to|ten|ta)$/.test(norm(y.t)))) return null;
      const now = (PL.LEX[r.word] || {}).adv;
      return now ? { now: [now], by: to.t, why: `Nobody is ${PL.gloss1(PL.LEX[r.word].m)} here, it is a state: *${norm(V.t)} ${norm(to.t)} ${now}*`, rule: 'DAT:feel' } : null;
    }
    if (word(x) === 'być' && TO[person(x)] && /^pres/.test(key(x)) && next(words, i) && /^(zimno|gorąco|ciepło|smutno|nudno|przykro|wesoło|duszno|głupio)$/.test(norm(words[i + 1].t)) && !next(words, i + 1)) {
      return { now: [`jest ${TO[person(x)]}`], by: words[i + 1].t, why: `States and feelings come to you: *Jest ${TO[person(x)]} ${norm(words[i + 1].t)}*`, rule: 'DAT:feel' };
    }
    return null;
  }

  // Jestem zmęczona, bo pracowałem: one person, two genders
  function oneVoice(x, i, words) {
    const sex = y => (/^(past|cond)\.1sg\.(m|f)$/.exec(key(y)) || [])[2] || (y.readings.every(r => r.pos === 'adj') && caseOf(y.readings[0]) === 'NOM' && y.had.verb && /^pres\.1sg$/.test(key(y.had.verb)) && word(y.had.verb) === 'być' && /^[mf]\./.test(y.readings[0].slot || y.readings[0].key || '') ? (y.readings[0].slot || y.readings[0].key)[0] : '');
    const own = sex(x);
    if (!own || !sure(x) || either(words, i)) return null;
    let from = i;
    while (from > 0 && !words[from].starts) from--;
    const other = words.slice(from, i).find(y => sure(y) && sex(y) && sex(y) !== own && !next(words, words.indexOf(y) + (y.readings[0].pos === 'adj' ? 0 : -1)) === (y.readings[0].pos === 'adj'));
    if (!other || words.slice(from, i + 1).some(y => /["„”“]/.test(y.gap || ''))) return null;
    const r = x.readings[0], k = key(x), now = is.verb(r) ? form(r.word, k.replace(/[mf]$/, own === 'm' ? 'f' : 'm')) : form(r.word, `${own === 'm' ? 'f' : 'm'}.NOM`);
    return now ? { now: [now], by: other.t, why: `*${norm(other.t)}* is said by a ${own === 'm' ? 'woman' : 'man'}, *${norm(x.t)}* by a ${own === 'm' ? 'man' : 'woman'}`, rule: 'PAST:sg' } : null;
  }

  // Dobry dzień! Dobra noc!
  function greeting(x, i, words) {
    if (!x.starts || !next(words, i) || (words[i + 2] && !words[i + 2].breaks)) return null;
    const both = `${norm(x.t)} ${norm(words[i + 1].t)}`;
    if (both === 'dobry dzień') return { now: [], fix: instead(words, i, i + 1, 'dzień dobry'), by: words[i + 1].t, why: 'The greeting has the other order: *Dzień dobry*', rule: 'SW:greet' };
    return both === 'dobra noc' ? { now: [], fix: instead(words, i, i + 1, 'dobranoc'), by: words[i + 1].t, why: 'The wish is one word: *Dobranoc*', rule: 'SW:greet' } : null;
  }

  const ALL = [digits, twoVerbs, noAm, noWill, willDo, goingOn, noNie, soThat, wantThat, age, hour, inPolish, thisIs, whoThat, whatIsThis, whatIsYour, partner, takenWith, byMeans, noSie, known, much, moreGood, thanMe, feeling, oneVoice, greeting];
  function typical(x, i, words) {
    for (const check of x.digits ? [digits] : ALL) {
      const f = check(x, i, words);
      if (f) return { kind: 'typical', pattern: check.name, ...f };
    }
    return null;
  }

  Object.assign(PL, { typical });
})();
