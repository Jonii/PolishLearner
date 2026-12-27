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
  const form = (w, k) => PL.formsAt(lex(w), k)[0];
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

  // The whole stretch x stands in, and the whole sentence.
  const stretch = (words, i) => [...before(words, i).reverse(), words[i], ...after(words, i)];
  const sentence = (words, i) => { let a = i, b = i; while (a > 0 && !words[a].starts) a--; while (words[b + 1] && !words[b + 1].starts) b++; return words.slice(a, b + 1); };
  const cell = r => r.slot || r.key || '';
  const nominative = y => caseOf(y.readings[0]) === 'NOM' && is.nominal(y.readings[0]);

  /* ── Two verbs ── */

  // Muszę pracuję → pracować
  const WANTS = /^(chcieć|móc|musieć|umieć|potrafić|woleć|lubić|kochać|uwielbiać|zamierzać|próbować|spróbować|zacząć|zaczynać|przestać|przestawać|powinien)$/;
  function twoVerbs(x, i, words) {
    const V = nearest(words, i);
    if (!V || !onlyVerb(x) || !onlyVerb(V) || !WANTS.test(word(V)) || WANTS.test(word(x)) || !/^(pres|fut)\./.test(key(x)) || person(V) !== person(x)) return null;
    const at = words.indexOf(V);
    if (has(before(words, at), JOINT) || (/^3/.test(person(V)) && !subjectOf(words, at))) return null;                    // Jeśli chcesz idziesz; Kto chce może
    const inf = form(word(x), 'inf') || PL.unnumbered(word(x)).replace(/ się$/, ''), L = lex(word(x)) || {}, twin = L.asp === 'impf' && L.pair && !/ /.test(L.pair) ? L.pair : '';
    const once = twin && /^(chcieć|móc|musieć)$/.test(word(V)) && after(words, i).some(y => /^sg\.ACC$/.test(key(y)) || (y.readings[0].pos === 'adj' && caseOf(y.readings[0]) === 'ACC')) && !has(stretch(words, i), /^(zawsze|często|codziennie|zwykle|teraz|czasem|czasami|nie|co)$/);
    return { now: once ? [twin, inf] : [inf], by: V.t, why: `After *${norm(V.t)}* the second verb is an infinitive: *${norm(V.t)} ${once ? twin : inf}*${once ? ` for one time, *${inf}* for something that goes on` : ''}`, rule: 'PRES:modal' };
  }

  // Idę śpię, Trzeba kupię chleb → spać, kupić: right after these, too
  function thenInfinitive(x, i, words) {
    const P = x.breaks ? null : words[i - 1], goes = P && /^(iść|pójść|jechać|pojechać)$/.test(word(P)) && person(P) === person(x);
    if (!P || !onlyVerb(x) || !/^(pres|fut)\.[12]/.test(key(x)) || WANTS.test(word(x)) || word(x) === 'być' || !(goes || /^(trzeba|można|warto|należy|wypada)$/.test(norm(P.t)))) return null;                                    // Wolno czytam: slowly
    const now = form(word(x), 'inf') || PL.unnumbered(word(x)).replace(/ się$/, '');
    return { now: [now], by: P.t, why: `After *${norm(P.t)}* comes an infinitive: *${norm(P.t)} ${now}*`, rule: 'PRES:modal' };
  }

  // Jestem pracuję, Ona jest mieszka: "I am working" is one word
  function noAm(x, i, words) {
    if (word(x) !== 'być' || !/^(pres|past)\./.test(key(x)) || !onlyVerb(x)) return null;
    let j = i + 1;
    while (words[j] && !words[j].breaks && BETWEEN.test(norm(words[j].t))) j++;
    const V = words[j];
    if (!V || V.breaks || !onlyVerb(V) || word(V) === 'być' || (/^pres/.test(key(V)) && (lex(word(V)) || {}).asp === 'pf') || person(V) !== person(x) || key(V).split('.')[0] !== key(x).split('.')[0] || has(before(words, i), JOINT)) return null;
    if (/^3/.test(person(x)) && !(j === i + 1 && subjectOf(words, i))) return null;
    return { now: [], fix: instead(words, i, j, said(words.slice(i + 1, j + 1))), by: V.t, why: `Leave *${norm(x.t)}* out: the Polish ${key(V).startsWith('past') ? 'past is both “I did it” and “I was doing it”' : 'present is both “I do it” and “I am doing it”'}`, rule: null };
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

  // Będę zrobić obiad, Jutro będę kupił chleb → Zrobię, kupię: whoever takes the perfective verb means one time
  const LIGHT = /^(się|to|tego|go|ją|je|ich|mi|ci|mu|jej|im|wam|nam|sobie)$/;
  function willDo(x, i, words) {
    const V = x.had.verb, L = lex(word(x));
    if (!V || word(V) !== 'być' || !/^fut\./.test(key(V)) || x.breaks || !sure(x) || !L) return null;
    const [t, p, g] = key(x).split('.'), between = words.slice(words.indexOf(V) + 1, i);
    if (!(t === 'inf' || (t === 'past' && could(x).every(is.finite))) || between.some(y => y.breaks || !(BETWEEN.test(norm(y.t)) || LIGHT.test(norm(y.t)) || (caseOf(y.readings[0]) === 'NOM' && y.readings[0].pos !== 'adj')))) return null;
    if (/^3/.test(person(V)) && !subjectOf(words, words.indexOf(V))) return null;                                         // Lepiej będzie zrobić to jutro.
    if (L.asp !== 'pf') {
      // będę robiłem: the person is said already
      const now = t === 'past' && /^[12]/.test(p) ? form(word(x), `past.3${p.slice(1)}.${g}`) : '';
      return now ? { now: [now], by: V.t, why: `*${norm(V.t)}* says already who it is`, rule: 'FUT:bede' } : null;
    }
    const twin = L.pair && lex(L.pair) && !L.pair.includes(' się') ? L.pair : '', own = form(word(x), `pres.${person(V)}`);
    const now = twin && form(twin, t === 'inf' ? 'inf' : `past.3${person(V).slice(1)}.${g || 'm'}`);
    const v = words.indexOf(V), denied = v > 0 && !V.breaks && norm(words[v - 1].t) === 'nie', again = has(stretch(words, i), /^(zawsze|codziennie|często|zwykle|zazwyczaj|regularnie)$/);
    const why = `*${norm(V.t)}* goes only with imperfective verbs. The perfective *${PL.unnumbered(word(x)).replace(/ się$/, '')}* has a future of its own${own ? `: *${own}*` : ''}`, name = said(between.concat({ ...x, t: now || '' })).trim();
    if (!own || (again && now)) return { now: now ? [now] : [], by: V.t, why, rule: 'FUT:pf' };
    // Będę to zrobić → Zrobię to; Jutro będę to zrobić → Jutro to zrobię; Nie będę tego zrobić → Nie zrobię tego
    const light = between.filter(y => LIGHT.test(norm(y.t))).map(y => norm(y.t)), more = between.filter(y => !LIGHT.test(norm(y.t))).map(y => norm(y.t));
    const text = denied ? [own, ...light, ...more] : V.starts || V.breaks ? (more.length ? [...more, ...light, own] : [own, ...light]) : [...light, ...more, own];
    return { now: [], fix: instead(words, v, i, text.join(' ')), by: V.t, why: `${why}${now ? `. What goes on for a while, or happens again, would be *${norm(V.t)} ${name}*` : ''}`, rule: 'FUT:pf' };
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

  // Niema mleka → nie ma. But: Ona jest niema, niema rozpacz.
  function noMa(x, i, words) {
    if (norm(x.t) !== 'niema') return null;
    const N = next(words, i) ? words[i + 1] : null;
    if (before(words, i).some(y => is.verb(y.readings[0])) || (N && could(N).some(r => r.pos === 'noun' && cell(r) === 'sg.NOM' && is.slotOf(r) === 'f'))) return null;
    return { now: ['nie ma'], by: 'nie', why: '*niema* means “silent, mute”. What is not there takes two words: *nie ma*', rule: 'GEN:nie-ma' };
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
    const main = sentence(words, i).filter(y => words.indexOf(y) < words.indexOf(C) && is.finite(y.readings[0])).pop(), inf = form(word(x), 'inf') || norm(word(x)).replace(/ się$/, '');
    if (main && /^[12]/.test(person(x)) && person(main) === person(x)) return { now: [inf], by: C.t, why: `When both halves are about the same person, *${norm(C.t)}* takes an infinitive: *${norm(C.t)} ${inf}*`, rule: 'SEN:zeby' };
    const p = person(x), S = subjectOf(words, i), now = lForms(word(x), p, S && S.who[0][1]), conj = norm(C.t).replace(/(m|ś|śmy|ście)$/, '');
    if (!now.length) return null;
    const why = `After *${conj}* comes the form in *-ł*${ENDS[p] ? `, and the person moves to the front: *${conj}${ENDS[p]} ${now[0]}*${now[1] ? ` or *${now[1]}*` : ''}` : ''}`, a = words.indexOf(C);
    return ENDS[p] && conj === norm(C.t) ? { now: [], fix: instead(words, a, i, [conj + ENDS[p], said(words.slice(a + 1, i)), now[0]].filter(Boolean).join(' ')), by: C.t, why, rule: 'SEN:zeby' } : { now: now.slice(0, 2), by: C.t, why, rule: 'SEN:zeby' };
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
    return { now: [now], by: Y.t, why: `Age is something you have: *${now} ${right.map(y => `${y.digits ? `${(y.gap || '').trim()} ` : ''}${norm(y.t)}`).join(' ')}*`, rule: 'PRES:byc-miec' };
  }

  // Wstaję o siedem → siódmej
  const HOURS = { jeden: 'pierwszej', dwa: 'drugiej', trzy: 'trzeciej', cztery: 'czwartej', pięć: 'piątej', sześć: 'szóstej', siedem: 'siódmej', osiem: 'ósmej', dziewięć: 'dziewiątej', dziesięć: 'dziesiątej', jedenaście: 'jedenastej', dwanaście: 'dwunastej' };
  const NTH_EN = { jeden: 'first', dwa: 'second', trzy: 'third', cztery: 'fourth', pięć: 'fifth', sześć: 'sixth', siedem: 'seventh', osiem: 'eighth', dziewięć: 'ninth', dziesięć: 'tenth', jedenaście: 'eleventh', dwanaście: 'twelfth' };
  const DAILY = /^(być|wsta(wa)?ć|(o)?budzić|spotkać|spotykać|zacząć|zaczynać|(s)?kończyć|przyjść|przychodzić|przyjechać|przyjeżdżać|wyjść|wychodzić|wyjechać|wyjeżdżać|iść|pójść|chodzić|jechać|pojechać|jeść|zjeść|kłaść|położyć|wrócić|wracać|zadzwonić|dzwonić|pracować|mieć|otwierać|zamykać|odjeżdżać|odjechać)$/;
  const NTH = /^(pierwszy|drugi|trzeci|czwarty|piąty|szósty|siódmy|ósmy|dziewiąty|dziesiąty|jedenasty|dwunasty|(trzy|czter|pięt|szes|siedem|osiem|dziewięt)nasty|dwudziesty)$/;
  function hour(x, i, words) {
    const w = norm(x.t), N = words[i + 1];
    // Wstaję o siódmy, Spotkamy się o ósma → siódmej, ósmej
    if (i && !x.breaks && norm(words[i - 1].t) === 'o' && !next(words, i) && x.readings.every(r => NTH.test(r.word || '')) && !x.readings.some(r => cell(r) === 'f.LOC') && before(words, i).some(y => DAILY.test(word(y)))) {
      const now = form(word(x), 'f.LOC');
      return { now: [now], by: 'o', why: `At an hour is *o* and the locative, and *godzina* is feminine: *o ${now}*`, rule: 'NUM:hour' };
    }
    if (!HOURS[w] || x.breaks || !i || norm(words[i - 1].t) !== 'o') return null;
    if (!before(words, i).concat(after(words, i)).some(y => DAILY.test(word(y)))) return null;
    if (next(words, i) && !(/^(rano|wieczorem|wieczór|dokładnie|jutro|dziś|dzisiaj)$/.test(norm(N.t)) || (norm(N.t) === 'po' && words[i + 2] && /^południu$/.test(norm(words[i + 2].t))))) return null;      // o pięć minut, o pięć po trzeciej
    return { now: [HOURS[w]], by: 'o', why: `Hours are ordinals, “at the ${NTH_EN[w]}”: *o ${HOURS[w]}*`, rule: 'NUM:hour' };
  }

  // Mam 25 lata, Mam 2 kotów, Kupiłem 5 książki, Dziś jest 5 maj
  const MONTH = /^(styczeń|luty|marzec|kwiecień|maj|czerwiec|lipiec|sierpień|wrzesień|październik|listopad|grudzień)$/;
  function digits(x, i, words) {
    const n = +((/(?:^|[^\d.,:/$€£-])(\d+)$/.exec(x.gap || '') || [])[1] || 0), { gov, negated, asks } = x.had, w = norm(x.t), L = PL.LEX[word(x)];
    const P = x.breaks ? null : words[i - 1];
    if (n < 2 || n > 999 || !sure(x) || capital(x) || (P && is.nominal(P.readings[0]) && P.readings[0].pos !== 'pron')) return null;      // strona 5 książki
    const few = n % 10 > 1 && n % 10 < 5 && !(n % 100 > 11 && n % 100 < 15), cells = could(x).map(r => r.slot || r.key), money = w === 'złote', years = /^lata?$/.test(w);
    if (could(x).every(r => MONTH.test(r.word))) return n < 32 && cells.includes('sg.NOM') ? { want: ['GEN'], by: String(n), why: `In a date the month stands in the genitive, “of ${PL.gloss1(L.m)}”: *${n} ${form(word(x), 'sg.GEN')}*`, rule: 'NUM:date' } : null;
    if (!(onlyNoun(x) || money || years)) return null;
    if (few) {
      const wants = negated || asks.includes('GEN') || (P && /^(ok|pow|pon)$/.test(norm(P.t))) || (gov && (gov.cases.includes('GEN') || !gov.cases.includes('ACC')));      // od 2 lat, nie mam 2 kotów
      if (wants || w === 'lata' || PL.menOf(L) || !cells.every(c => c === 'pl.GEN') || !L.forms['pl.NOM']) return null;
      return { now: L.forms['pl.NOM'].slice(0, 1), by: String(n), why: `After *${n}* comes the ordinary plural, as after every number that ends in 2, 3 or 4, except 12, 13 and 14`, rule: 'NUM:form' };
    }
    const now = years ? ['lat'] : money ? ['złotych'] : L.forms['pl.GEN'], one = cells.every(c => /^sg/.test(c));
    if (!now || w === 'lat' || !(money || years || cells.every(c => /^((sg|pl)\.(NOM|ACC|VOC)|sg\.GEN)$/.test(c))) || (one && (!x.had.verb || gov || measures(x) || cells.includes('sg.ACC')))) return null;      // 5 dzień, 5 sezon: the fifth
    return { want: ['GEN'], now: now.slice(0, 1), by: String(n), why: `After *${n}* comes the genitive plural`, rule: 'NUM:form' };
  }

  /* ── One noun after another ── */

  // The words between a noun and what it holds: butelkę (zimny) sok. → the noun before them
  function holder(words, i) {
    let j = i;
    while (j > 0 && !words[j].breaks && words[j - 1].readings[0].pos === 'adj' && !is.counts(words[j - 1].readings[0])) j--;
    if (j < i && /^pa\b/.test(key(words[i - 1])) && PL.takesObject(word(words[i - 1]))) return null;      // środek odstraszający komary
    return j > 0 && !words[j].breaks ? words[j - 1] : null;
  }
  const plain = x => sure(x) && onlyNoun(x) && !loose(x) && !measures(x) && !x.digits && only(x, ['NOM', 'ACC', 'VOC']);

  // Kup butelkę sok, paczka papierosy → soku, papierosów
  const HOLDS = /^(butelka|butla|szklanka|filiżanka|kubek|kufel|kieliszek|paczka|pudełko|puszka|słoik|talerz|miska|garnek|dzbanek|torba|worek|kawałek|plasterek|kromka|porcja|łyżka|łyżeczka|garść|kropla|kilo|kilogram|deko|dekagram|gram|litr|tona|tabliczka|bochenek|karton|skrzynka|kosz|koszyk|bukiet|grupa|stado|tłum|para|odrobina|szczypta|łyk|wiadro|rodzaj|tuzin)$/;
  function inside(x, i, words) {
    const P = plain(x) && !capital(x) ? holder(words, i) : null, W = words[i + 1];
    if (!P || !onlyNoun(P) || !HOLDS.test(word(P)) || (P.had.gov && nominative(x) && has(before(words, words.indexOf(P)), /^(jest|są|był|była|było|byli|były|będzie|będą|ma)$/)) || (PL.isPerson(x) && !/^(grupa|para|tłum)$/.test(word(P))) || !/^(NOM|ACC|INS|LOC)$/.test(caseOf(P.readings[0]))) return null;
    if (caseOf(P.readings[0]) === 'NOM' && nominative(x) && next(words, i) && is.finite(W.readings[0]) && PL.takesObject(word(W))) return null;      // Kubek robot umył.
    return { want: ['GEN'], by: P.t, why: `What is in it, or what it is made of, stands in the genitive: *${norm(P.t)}* of what?`, rule: 'GEN:quantity' };
  }

  // zapach świeży chleb, stolica Polska, nauczyciel matematyka → chleba, Polski, matematyki
  const HAS = /^(zapach|smak|kolor|cena|koniec|początek|środek|nazwa|adres|numer|imię|nazwisko|właściciel(ka)?|autor(ka)?|dyrektor(ka)?|stolica|historia|część|połowa|mapa|zdjęcie|nauczyciel(ka)?|lekcja|student(ka)?|dźwięk|tytuł|bohater|rozmiar|waga|wysokość|długość|kultura|znajomość|nauka|brak|centrum|ulica|prezydent|król|mistrz)$/;
  function ofWhat(x, i, words) {
    const country = capital(x) && !x.starts && /^\p{Lu}/u.test(word(x)) && key(x) === 'sg.NOM' && x.readings.every(r => r.pos === 'adj' || /^sg\.(NOM|VOC)$/.test(r.key || ''));      // Polska is an adjective, too
    if (!sure(x) || !(onlyNoun(x) || country) || loose(x) || measures(x) || x.digits || /^(odrobinę|chwilę|trochę|raz)$/.test(norm(x.t)) || !(country || only(x, ['NOM', 'ACC', 'VOC', ...(norm(x.t) === 'matematyka' ? ['GEN'] : [])])) || next(words, i)) return null;
    const P = holder(words, i), j = words.indexOf(P);
    if (!P || !sure(P) || !onlyNoun(P) || !HAS.test(word(P)) || caseOf(P.readings[0]) === 'DAT' || (P.had.gov && (/^(na|za|o|w|pod|przez)$/.test(P.had.gov.word) || (P.had.gov.word === 'do' && word(P) === 'koniec') || (P.had.gov.word === 'z' && /^(kolor|kształt|wygląd|charakter|twarz|zachowanie|nazwa)$/.test(word(P))))) || PL.isPerson(x) !== false && capital(x) && PL.isPerson(P)) return null;      // na koniec film; król Artur
    if (capital(x) && (/^(ulica|imię|nazwisko|nazwa|tytuł|centrum|zdjęcie|bohater|autor(ka)?)$/.test(word(P)) || x.name)) return null;                      // ulica Polna, imię Anna
    if (PL.isPerson(P) && P.had.verb && /^komuś/.test(PL.frameOf(PL.dictionaryForm(P.had.verb)) || '')) return null;           // Dał nauczycielkę kwiaty: two things given, see twoObjects() in wording.js
    if (words.slice(j + 1, i).some(y => !y.readings[0].sure)) return null;                                                 // Koniec wieńczy dzieło: if wieńczy were unknown
    if (norm(x.t) === 'e-mail' || (/^(nazwa|tytuł)$/.test(word(P)) && /^pl/.test(key(x)))) return null;                    // adres e-mail; stąd nazwa stawonogi
    if (P.had.gov && nominative(x) && has(before(words, j), /^(jest|są|był|była|było|byli|były|będzie|będą|ma)$/)) return null;                              // Czy jest w grupie osoba …
    if (words.slice(Math.max(0, j - 3), j).some(y => /^(to|jak|jako|niż)$/.test(norm(y.t)))  && nominative(x) && PL.isPerson(x)) return null;
    return { want: ['GEN'], by: P.t, why: `*${norm(P.t)}* of what? What it belongs to stands in the genitive`, rule: 'GEN:of' };
  }

  // To jest rower moja siostra, To jest dom babcia → mojej siostry, babci
  function whose(x, i, words) {
    if (!sure(x) || !onlyNoun(x) || !PL.isPerson(x) || !only(x, ['NOM', 'VOC', ...(word(x) === 'dziecko' ? ['ACC'] : [])]) || next(words, i)) return null;
    const P = holder(words, i), V = P && nearest(words, words.indexOf(P)), at = V ? words.indexOf(V) : -1;
    const W = V && V.readings[0].pos === 'adj' ? nearest(words, at) : V;      // To jest nowy rower …
    if (!P || !W || !onlyNoun(P) || PL.isPerson(P) || P.had.gov || word(W) !== 'być' || !before(words, words.indexOf(W)).some(y => norm(y.t) === 'to') || /^(film|książka|piosenka|serial|program|restauracja|hotel|statek|sklep|kawiarnia|kino|teatr|zespół|ulica|pies|kot|koń|obraz|portret|rzeka|miasto)$/.test(capital(x) ? word(P) : '')) return null;
    return { want: ['GEN'], by: P.t, why: `Whose *${norm(P.t)}*? The owner stands in the genitive`, rule: 'GEN:of' };
  }

  /* ── The object of a verb, once more ── */

  // Zwiedziliśmy starego zamku: only somebody has an accusative like the genitive. A thing looks as in the dictionary.
  const SEES = /^(widzieć|zobaczyć|oglądać|obejrzeć|zwiedzić|zwiedzać|znać|poznać|kochać|lubić|mieć|czytać|przeczytać|pisać|napisać|sprzeda(wa)?ć|(z|od)?budować|otw(orzyć|ierać)|zam(knąć|ykać)|znaleźć|zgubić|napraw(ić|iać)|wyna(jąć|jmować)|odwiedz(ić|ać)|pokaz(ać|ywać)|pamiętać|(po)?sprzątać|(u)?myć|(po)?malować|prowadzić|wyb(rać|ierać))$/;
  function asIfAlive(x, i, words) {
    const { verb, gov, asks, be, negated, none, many, ofNoun } = x.had, n = x.readings.find(r => r.key === 'sg.GEN'), L = n && lex(n.word);
    if (!verb || gov || be || negated || none || many || ofNoun || !L || L.g !== 'm3' || !/u$/.test(norm(x.t)) || !sure(x) || !onlyNoun(x) || !only(x, ['GEN', 'LOC', 'VOC', 'DAT']) || capital(x) || measures(x)) return null;
    if (!SEES.test(word(verb)) || !sure(verb) || asks.includes('GEN') || !settled(words, verb) || has(stretch(words, i), /^(nie|bez|ani|ile|tyle|trochę|dużo|mało|więcej|mniej|dość|zamiast)$/)) return null;
    if (/^(czas|typ|rodzaj|wzrost|gatunek|koloru|spokój)$/.test(n.word) || !words.slice(words.indexOf(verb) + 1, i).every(y => BETWEEN.test(norm(y.t)) || y.readings.some(a => a.pos === 'adj' && cell(a) === 'm.GEN'))) return null;
    return { want: ['ACC'], by: x.had.name, why: 'Only people and animals have an accusative like the genitive. For a thing it looks like the dictionary form', rule: 'ACC:object' };
  }

  // Zaproś Monika i Marek, Znam Anna, Kocham Polska
  const KNOWS = /^(zapr(osić|aszać)|odwiedz(ić|ać)|spot(kać|ykać)|pozna(wa)?ć|znać|(po)?kochać|(po)?lubić|widzieć|zobaczyć|pamiętać|przytul(ić|ać)|(po)?całować|(na)?uczyć|(z)?wiedz(ić|ać)|zwiedz(ić|ać)|(za)?pytać|przepr(osić|aszać)|pozdr(owić|awiać)|szukać|(o)?budzić)$/;
  function names(x, i, words) {
    const V = x.had.verb, named = x.readings.filter(r => /^\p{Lu}/u.test(r.word || ''));
    if (x.starts || x.breaks || !capital(x) || !named.length || !named.every(r => r.key === 'sg.NOM' || r.key === 'sg.VOC') || !V || x.had.gov || !KNOWS.test(word(V)) || !sure(V) || !settled(words, V)) return null;
    if (key(V) === 'inf' && x.had.many) return null;
    const at = words.indexOf(V), N = words[i + 1];
    if (/^['’]/.test((N || {}).gap || '')) return null;                                                                   // Tom'a
    // Odwiedź babcię Monika; Zaproś Monika i Marek
    if (stretch(words, i).some(y => y !== x && !y.had.gov && is.nominal(y.readings[0]) && (/ACC|GEN|DAT/.test(caseOf(y.readings[0])) || (nominative(y) && words.indexOf(y) > i && !(capital(y) && /^(i|oraz)$/.test(norm(words[words.indexOf(y) - 1].t))))))) return null;
    if (words.slice(at + 1, i).some(y => !BETWEEN.test(norm(y.t)) && !(/^(i|oraz)$/.test(norm(y.t)) || (capital(y) && nominative(y))))) return null;
    const c = x.had.asks.find(a => CASE_NAME[a]) || (x.had.negated ? 'GEN' : 'ACC'), now = form(named[0].word, `sg.${c}`);
    return now && now !== x.t ? { want: [c], now: [now], by: x.had.name, why: `Names have cases too: the object of *${x.had.name || word(V)}* stands in the ${CASE_NAME[c]}`, rule: c === 'ACC' ? 'ACC:anim' : c === 'GEN' && x.had.negated ? 'GEN:negation' : `${c}:verbs` } : null;
  }

  // Jutro nie będą lekcje, W lodówce nie jest mleko → nie będzie lekcji, nie ma mleka
  function noThere(x, i, words) {
    if (word(x) !== 'być' || !/^(pres|past|fut)\.3/.test(key(x)) || !onlyVerb(x) || x.breaks || !words[i - 1] || norm(words[i - 1].t) !== 'nie') return null;
    let j = i + 1;
    while (words[j] && !words[j].breaks && words[j].readings[0].pos === 'adj' && !loose(words[j])) j++;
    const N = words[j], t = key(x).split('.')[0], some = words.slice(i + 1, j);
    if (!N || N.breaks || !onlyNoun(N) || loose(N) || /^(zimno|ciepło|gorąco|ciemno|jasno|duszno|cicho|głośno|źle|dobrze|dobro|pusto|zło)$/.test(norm(N.t)) || capital(N) || !only(N, ['NOM', 'ACC', 'VOC']) || PL.isPerson(N) || could(N).some(is.time) || /^(prawda|problem|sprawa|kwestia|powód|sposób|pytanie|sztuka|żart|przypadek|fakt|błąd|raj|bajka|kara|koniec)$/.test(word(N))) return null;
    if (before(words, i).some(y => /^(to|kto|co|czy)$/.test(norm(y.t)) || (is.nominal(y.readings[0]) && !y.had.gov && !measures(y) && !(y.readings[0].pos === 'adj' && next(words, words.indexOf(y)) && measures(words[words.indexOf(y) + 1]))))) return null;
    if (after(words, j).some(y => is.nominal(y.readings[0]) && !y.had.gov) || !before(words, i).some(y => norm(y.t) !== 'nie')) return null;      // Nie były te lekcje łatwe
    const n = N.readings.find(r => caseOf(r) === 'NOM'), L = lex(n.word), num = n.key.split('.')[0], sex = is.slotOf(n), be = { pres: 'ma', past: 'było', fut: 'będzie' }[t], noun = (L.forms[`${num}.GEN`] || [])[0];
    const adjs = some.map(a => form(word(a), `${sex}.GEN`));
    if (!noun || adjs.some(a => !a)) return null;
    return { now: [], fix: instead(words, i, j, [be, ...adjs, noun].join(' ')), by: 'nie', why: `What is not there stands in the genitive, with a verb that never changes: *nie ${be} ${noun}*`, rule: 'GEN:nie-ma' };
  }

  // Mama i tata pracuje → pracują; Ja i mój brat są → jesteśmy
  function twoDoers(x, i, words) {
    if (x.breaks || !onlyVerb(x) || !/\.3/.test(key(x))) return null;
    const left = before(words, i).filter(y => !BETWEEN.test(norm(y.t))).reverse(), k = left.findIndex(y => /^(i|oraz)$/.test(norm(y.t)));
    if (k < 1 || !left[0].starts || left.some(y => is.verb(y.readings[0]) || y.had.gov || y.readings[0].kind === 'prep' || y.digits)) return null;
    const A = left.slice(0, k), B = left.slice(k + 1), who = l => { const y = l[l.length - 1]; return { ja: '1', ty: '2', my: '1', wy: '2' }[norm(y.t)] || (sure(y) && (onlyNoun(y) || (capital(y) && y.readings.some(r => /^\p{Lu}/u.test(r.word || '')))) && y.readings.some(r => r.key === 'sg.NOM' || r.key === 'pl.NOM') && (PL.isPerson(y) || l === B && /^(on|ona)$/.test(norm(y.t))) && l.slice(0, -1).every(a => a.readings[0].pos === 'adj') ? '3' : /^(on|ona)$/.test(norm(y.t)) ? '3' : ''); };
    const a = B.length && who(A), b = a && who(B);
    if (!a || !b) return null;
    const p = [a, b].includes('1') ? '1pl' : [a, b].includes('2') ? '2pl' : '3pl', [t, was, sex] = key(x).split('.');
    if (was === p || (was === '3pl' && p === '3pl')) return null;
    const men = A.concat(B).some(y => /^(ja|ty|on)$/.test(norm(y.t)) || y.readings.some(r => PL.LEX[r.word] && PL.menOf(PL.LEX[r.word]))), now = form(word(x), `${t}.${p}`) || form(word(x), `${t}.${p}.${men ? 'v' : 'p'}`);
    return now ? { now: [now], by: said(left), why: `Two of them do it: ${PL.whoIs([p])}`, rule: t === 'past' ? 'PAST:pl' : null } : null;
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
    if (left.slice(1).some(y => /^(ten|tamten)$/.test(word(y)) && !(words[words.indexOf(y) + 1].readings[0].pos === 'adj' || words[words.indexOf(y) + 1] === N))) return null;      // Nie ten jest mistrzem, kto …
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
    if (!asks.length || !asks.every(c => /^(GEN|INS)$/.test(c)) || !cases(x).has('NOM') || !only(x, ['NOM', 'VOC', 'ACC', ...(asks[0] === 'INS' ? ['GEN'] : [])]) || /^(winny|winien)$/.test(name) || /^(majątek|fortuna|milion|miliard|tysiąc|grosz)$/.test(word(x))) return null;      // wart milion: what it costs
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
    if (!V || !onlyNoun(N) || !(cases(N).has('INS') || only(N, ['NOM', 'ACC', 'VOC'])) || !could(N).every(r => (TRAVEL.test(word(V)) ? VEHICLE : TOOL[word(V)] || /^$/).test(r.word))) return null;
    const now = cases(N).has('INS') ? N.t : inCase(N, 'INS')[0];                                                                // Jem zupę z łyżka
    return now && { now: [], fix: instead(words, i, i + 1, now), by: N.t, why: `Leave *${norm(x.t)}* out: what you do it with stands in the instrumental alone, and *z* means in the company of`, rule: 'INS:means' };
  }

  // Piszę długopis, Jem łyżka → długopisem, łyżką. But: Jem łyżkę zupy
  function withTool(x, i, words) {
    const V = x.breaks || x.had.gov ? null : nearest(words, i);
    if (!V || !sure(V) || !onlyVerb(V) || !TOOL[word(V)] || !onlyNoun(x) || next(words, i) && is.nominal(words[i + 1].readings[0]) || !could(x).every(r => TOOL[word(V)].test(r.word)) || !only(x, ['NOM', 'ACC', 'VOC']) || !settled(words, V)) return null;
    const now = inCase(x, 'INS')[0];
    return now ? { now: [now], by: V.t, why: 'What you do it with stands in the instrumental, without a preposition', rule: 'INS:means' } : null;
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
    const named = /^nazywać( się)?$/.test(w) && /^[12]sg$/.test(person(x)) && N && capital(N) && ![...before(words, i), ...after(words, i + 1).filter((y, k, l) => !capital(y) && !l.slice(0, k + 1).some(z => /^(i|a|ale|oraz)$/.test(norm(z.t))))].some(y => is.nominal(y.readings[0]) && caseOf(y.readings[0]) !== 'NOM') && (!N.readings[0].sure || caseOf(N.readings[0]) === 'NOM'), feels = w === 'czuć' && N && !next(words, i + 1) && (/^(dobrze|źle|lepiej|gorzej|świetnie|okropnie|fatalnie|doskonale)$/.test(norm(N.t)) || (N.readings.every(r => r.pos === 'adj') && caseOf(N.readings[0]) === 'NOM'));
    if (!always && !named && !feels) return null;
    return { now: [`${norm(x.t)} się`], by: x.t, why: always ? `This verb never goes without *się*: *${w}*` : named ? `“My name is” is *nazywam się*, “I call myself”${next(words, i + 1) && capital(words[i + 2]) ? '' : `. With a first name alone people rather say *${key(x) === 'pres.2sg' ? 'masz' : 'mam'} na imię ${N.t}*`}` : '“I feel well” is *czuję się dobrze*; *czuć* alone is to feel or smell a thing', rule: always ? 'SIE:always' : 'SIE:self' };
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
    return { now: ['bardzo'], by: V.t, why: 'How strongly is *bardzo*; *dużo* is how much or how many', rule: null };
  }

  /* ── Better, colder, me ── */

  // bardziej lepszy, najbardziej dobry, bardziej szybko → lepszy, najlepszy, szybciej
  const FASTER = { dobrze: 'lepiej', źle: 'gorzej', szybko: 'szybciej', wolno: 'wolniej', często: 'częściej', rzadko: 'rzadziej', łatwo: 'łatwiej', trudno: 'trudniej', tanio: 'taniej', drogo: 'drożej', wcześnie: 'wcześniej', późno: 'później', daleko: 'dalej', blisko: 'bliżej', długo: 'dłużej', krótko: 'krócej', głośno: 'głośniej', cicho: 'ciszej', ciepło: 'cieplej', zimno: 'zimniej', wysoko: 'wyżej', nisko: 'niżej', ładnie: 'ładniej' };
  function twiceMore(x, i, words) {
    const P = x.breaks ? null : words[i - 1], p = P ? norm(P.t) : '', most = p === 'najbardziej', w = norm(x.t), r = x.readings[0];
    if (!/^(bardziej|więcej|najbardziej)$/.test(p) || (next(words, i) && norm(words[i + 1].t) === 'niż' && words[i + 2] && !words[i + 2].breaks && FASTER[norm(words[i + 2].t)])) return null;
    const put = (now, why, rule) => ({ now: [], fix: instead(words, i - 1, i, now), by: P.t, why, rule });
    if (FASTER[w] && !(p === 'więcej' && /^(często|dobrze|ciepło|zimno)$/.test(w))) return put(`${most ? 'naj' : ''}${FASTER[w]}`, `*${w}* has a comparative of its own, without *${p}*: *${FASTER[w]}*`, 'ADV:comp');
    if (Object.values(FASTER).includes(w) || Object.values(FASTER).includes(w.replace(/^naj/, ''))) return put(w, `*${w}* says “more” already`, 'ADV:comp');
    if (r.pos !== 'adj') return null;
    const own = Object.values(PL.LEX).find(L => L.pos === 'adj' && (L.comp === r.word || L.sup === r.word) && OWN.test(L.lemma));
    if (own) return put(w, `*${w}* says “${own.sup === r.word ? 'most' : 'more'}” already`, 'ADJ:comp');
    const sup = most && OWN.test(r.word || '') && (PL.LEX[r.word] || {}).sup, now = sup && form(sup, r.slot || r.key);
    return now ? put(now, `*${r.word}* has a superlative of its own, without *najbardziej*: *${sup}*`, 'ADJ:comp') : null;
  }

  // bardziej dobra, więcej duży → lepsza, większy
  const OWN = /^(dobry|duży|mały|stary|młody|nowy|wysoki|niski|długi|krótki|ładny|łatwy|trudny|szybki|tani|silny|słaby|gruby|chudy|szeroki|wąski|ciepły|zimny|bogaty|biedny|ciężki|lekki|głośny|cichy|mądry)$/;
  function moreGood(x, i, words) {
    const P = x.breaks ? null : words[i - 1], r = x.readings[0];
    if (!P || !/^(bardziej|więcej)$/.test(norm(P.t)) || r.pos !== 'adj' || !OWN.test(r.word || '') || (norm(P.t) === 'więcej' && caseOf(r) !== 'NOM') || (next(words, i) && norm(words[i + 1].t) === 'niż' && words[i + 2] && words[i + 2].readings[0].pos === 'adj')) return null;      // bardziej stary niż mądry
    const comp = (PL.LEX[r.word] || {}).comp, now = comp && form(comp, r.slot || r.key);
    return now ? { now: [], fix: instead(words, i - 1, i, now), by: P.t, why: `*${r.word}* has a comparative of its own, without *${norm(P.t)}*: *${comp}*`, rule: 'ADJ:comp' } : null;
  }

  const more = y => !!(lex(word(y)) || {}).compOf || Object.values(FASTER).includes(norm(y.t));
  // wyższa jak ja → niż ja. A Finn says kuin for both.
  function thanAs(x, i, words) {
    const P = x.breaks ? null : words[i - 1], N = next(words, i) ? words[i + 1] : null;
    if (norm(x.t) !== 'jak' || !P || !sure(P) || !more(P) || !N || has(before(words, i), /^(nie|im|coraz|tak|taki|taka|takie)$/)) return null;
    let j = i + 1;
    while (words[j].readings[0].pos === 'adj' && next(words, j)) j++;
    if (next(words, j) || !is.nominal(words[j].readings[0]) || !(nominative(words[j]) || cases(words[j]).has('NOM')) || measures(words[j])) return null;
    return { now: ['niż'], by: P.t, why: `“Than” is *niż*, or *od* with the genitive. *jak* is “as”: *tak samo … jak ${said(words.slice(i + 1, j + 1))}*`, rule: is.nominal(P.readings[0]) ? 'ADJ:comp' : 'ADV:comp' };
  }

  // Jestem stary niż ty, Biega szybko niż ja → starszy, szybciej
  function needsMore(x, i, words) {
    if (!next(words, i) || norm(words[i + 1].t) !== 'niż' || !sure(x) || more(x)) return null;
    const left = before(words, i), r = x.readings[0], w = norm(x.t);
    if (left.some(y => more(y) || /^(bardziej|mniej|więcej|raczej|prędzej|inn(y|a|e|ego|ej|ych)|inaczej|woleć|najbardziej|najmniej)$/.test(is.verb(y.readings[0]) ? word(y) : norm(y.t)))) return null;
    const comp = r.pos === 'adj' && (lex(r.word) || {}).comp, now = FASTER[w] || (comp && form(comp, cell(r)));
    return now ? { now: [now], by: 'niż', why: `Before *niż* stands the form that says “more”: *${now} niż*`, rule: FASTER[w] ? 'ADV:comp' : 'ADJ:comp' } : null;
  }

  // Jest wyższy niż mnie → niż ja
  function thanMe(x, i, words) {
    const mine = { mnie: 'ja', ciebie: 'ty', nas: 'my', was: 'wy', ją: 'ona' }[norm(x.t)];
    if (!mine || x.breaks || !i || norm(words[i - 1].t) !== 'niż' || next(words, i)) return null;
    const left = before(words, i - 1), V = left.find(y => is.verb(y.readings[0]));
    if (!V || word(V) !== 'być' || !left[0] || left[0].readings[0].pos !== 'adj' || caseOf(left[0].readings[0]) !== 'NOM') return null;
    return { now: [mine], by: 'niż', why: `After *niż* stands the same case as before it: *niż ${mine}*. After *od* it would be *ode mnie, od ciebie*`, rule: 'ADJ:comp' };
  }

  // Na dworze jest zimny, W pokoju było ciemny → zimno, ciemno: it is said of the weather or a place, and of nobody
  const WEATHER = { zimny: 'zimno', gorący: 'gorąco', ciepły: 'ciepło', ciemny: 'ciemno', jasny: 'jasno', chłodny: 'chłodno', duszny: 'duszno', śliski: 'ślisko', słoneczny: 'słonecznie', wietrzny: 'wietrznie', pochmurny: 'pochmurno', mroźny: 'mroźno' };
  function outside(x, i, words) {
    const V = x.had.verb, r = x.readings[0];
    if (!V || word(V) !== 'być' || !/\.3sg/.test(key(V)) || x.had.negated || x.breaks || next(words, i) || !sure(x) || !WEATHER[r.word] || !could(x).every(a => a.pos === 'adj') || !/^[mn]\.NOM$/.test(cell(r))) return null;
    const left = before(words, i).filter(y => y !== V && !/^(bardzo|dość|dosyć|za|zbyt|tak|trochę|naprawdę|już|znowu|zawsze|często|jeszcze)$/.test(norm(y.t)));
    const where = y => y.had.gov || y.readings[0].kind === 'prep' || (measures(y) && !cases(y).has('NOM')) || /^(dziś|dzisiaj|wczoraj|jutro|teraz|tu|tutaj|tam|rano|wieczorem|nocą|latem|zimą|jesienią|wiosną|zewnątrz)$/.test(norm(y.t));
    const now = WEATHER[r.word];
    return left.length && left[left.length - 1].starts && left.every(where) ? { now: [now], by: V.t, why: `Nothing is named that is ${PL.gloss1(lex(r.word).m)}, it is just so there: *${norm(V.t)} ${now}*`, rule: 'ADV:o' } : null;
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
      return now ? { now: [now], by: to.t, why: `Nothing here is ${PL.gloss1(PL.LEX[r.word].m)}, it is how somebody feels: *${norm(V.t)} ${norm(to.t)} ${now}*`, rule: 'DAT:feel' } : null;
    }
    if (word(x) === 'być' && TO[person(x)] && /^pres/.test(key(x)) && next(words, i) && /^(zimno|gorąco|ciepło|smutno|nudno|przykro|wesoło|duszno|głupio)$/.test(norm(words[i + 1].t)) && !next(words, i + 1)) {
      return { now: [`jest ${TO[person(x)]}`], by: words[i + 1].t, why: `States and feelings come to you: *Jest ${TO[person(x)]} ${norm(words[i + 1].t)}*`, rule: 'DAT:feel' };
    }
    // Jestem zimny: that is said of a stone, or of a heart
    if (V && word(V) === 'być' && TO[person(V)] && /^pres/.test(v) && /^(zimny|gorący)$/.test(r.word || '') && /^[mf]\.NOM$/.test(cell(r)) && stretch(words, i).every(y => y === x || y === V || /^(ja|ty|bardzo|teraz|dziś|dzisiaj|trochę|naprawdę|tak)$/.test(norm(y.t)))) {
      const cold = r.word === 'zimny', how = cold ? 'zimno' : 'gorąco', a = words.indexOf(V), says = `jest ${TO[person(V)]}`;
      return { now: [], fix: instead(words, a, i, [says, ...words.slice(a + 1, i).map(y => norm(y.t)), how].join(' ')), by: V.t, why: `To feel cold or hot is a state that comes to you: *${says} ${how}*. *${norm(x.t)}* is what ${cold ? 'a stone is, or a heart' : 'soup is, or a lover'}`, rule: 'DAT:feel' };
    }
    return null;
  }

  // Jestem zmęczona, bo pracowałem: one person, two genders
  function oneVoice(x, i, words) {
    // byłem: a man is speaking; jestem zmęczona: a woman
    const sex = y => (/^(past|cond)\.1sg\.(m|f)$/.exec(key(y)) || [])[2] || (y.readings.every(r => r.pos === 'adj') && caseOf(y.readings[0]) === 'NOM' && y.had.verb && /^pres\.1sg$/.test(key(y.had.verb)) && word(y.had.verb) === 'być' && /^[mf]\./.test(y.readings[0].slot || y.readings[0].key || '') ? (y.readings[0].slot || y.readings[0].key)[0] : '');
    const own = sex(x);
    if (!own || !sure(x) || either(words, i)) return null;
    let from = i;
    while (from > 0 && !words[from].starts) from--;
    const alone = y => { const j = words.indexOf(y); return !next(words, j) || /^(i|a|ale|więc|lecz|bo)$/.test(norm(words[j + 1].t)); };      // zmęczona i …, not zmęczona praca
    const other = words.slice(from, i).find(y => sure(y) && sex(y) && sex(y) !== own && (y.readings[0].pos !== 'adj' || alone(y)));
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

  const ALL = [digits, inside, ofWhat, whose, asIfAlive, names, noThere, twoDoers, twoVerbs, thenInfinitive, noAm, noWill, willDo, goingOn, noNie, noMa, soThat, wantThat, age, hour, inPolish, thisIs, whoThat, whatIsThis, whatIsYour, partner, takenWith, byMeans, withTool, noSie, known, much, twiceMore, moreGood, thanAs, needsMore, thanMe, outside, feeling, oneVoice, greeting];
  function typical(x, i, words) {
    for (const check of x.digits ? [digits] : ALL) {
      const f = check(x, i, words);
      if (f) return { kind: 'typical', pattern: check.name, ...f };
    }
    return null;
  }

  // What wording.js looks with, and where it adds its patterns.
  Object.assign(typical, { patterns: ALL, NTH_EN, word, key, person, lex, form, before, after, has, nearest, instead, said, stretch, sentence, nominative, JOINT });
  Object.assign(PL, { typical });
})();
