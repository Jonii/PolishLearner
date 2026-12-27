/* ═══════════════════════════════════════════════════════════════
   joints.js — What holds this sentence together?

   why.js explains an ending by the word beside it. Some words reach
   further. który takes its gender from a noun on the other side of the
   comma; swój belongs to whoever the sentence is about; the tego in
   "zależy od tego, czy…" keeps a place for a whole sentence. Here they
   find their other end.

     PL.relate(words)   while the readings are being settled: which noun
                        a który stands for, and which form it is then
     PL.joints(words)   at the end: x.joint = { rule: 'SEN:ktory',
                        why: 'It stands for *kobietę* …', to: [tokens] }

   Both are called by analyze(). Nothing is said where it is not clear.

   Depends on: PL (core.js, analyze.js, sense.js)
   Adds to PL: relate(), joints(), misfit()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { finite, verb: isVerb, caseOf, around, best, lemma, slotOf, more, most } = PL.is;
  const t = x => (x ? PL.norm(x.t) : '');
  const isNoun = x => best(x).pos === 'noun';
  const isAdj = x => best(x).pos === 'adj';
  const isInf = x => best(x).key === 'inf';
  const slot = r => (r.slot || r.key || '').split('.')[0];
  const person = x => (/^(?:pres|past|fut|cond|imp)\.(\d)(sg|pl)(?:\.(.))?/.exec(best(x).key || '') || []).slice(1);
  const list = xs => (xs.length > 1 ? `${xs.slice(0, -1).map(x => `*${x.t}*`).join(', ')} and *${xs[xs.length - 1].t}*` : `*${xs[0].t}*`);

  /* ── który: which noun, and which form ── */

  const HEADS = /^(ten|tamten|taki|wszyscy|wszystek|każdy|jeden|pierwszy|drugi|trzeci|ostatni|jedyny|następny|inny|niektóry|żaden|sam|nikt|ktoś|ktokolwiek)$/;
  const AND = /^(i|oraz|a|lub|albo|ani)$/;
  const WOMEN = /^(kobieta|dziewczyna|dziewczynka|matka|mama|babcia|babka|siostra|córka|żona|ciocia|ciotka|pani|panna|osoba|narzeczona|wdowa|królowa|księżniczka|teściowa|synowa|wnuczka|bratowa|gospodyni|sprzedawczyni|mistrzyni|nauczycielka|zakonnica|dziecko|niemowlę|ludzie|dzieci|rodzeństwo|gwiazda)$/;

  function isPerson(x) {
    const r = best(x), w = r.word || '', L = PL.LEX[w] || {};
    if ((L.g && PL.menOf(L)) || WOMEN.test(w) || x.name) return true;
    if (L.g === 'f') return /^\p{Lu}.*a$/u.test(w) ? /name/.test(L.m || '') : (PL.MEMBER[w] || [PL.wordRow(w)]).some(m => m && (m.rules || []).includes('SFX:fem'));      // aktorka
    return /^(nikt|ktoś|ktokolwiek)$/.test(w) || (r.pos === 'adj' && slot(r) === 'v');
  }

  // książka, którą: do they agree? Outside the nominative and accusative there is one plural for all.
  function agrees(r, want) {
    const s = slot(r);
    return s === want || (/^[pv]$/.test(s) && /^[pv]$/.test(want) && !/NOM|ACC|VOC/.test(caseOf(r)));
  }

  // The noun it stands for: the nearest one before the comma that has its gender and number; two of them joined by
  // "and" where only the plural fits.
  function nounFor(mine, words, at, V) {
    const near = words[at - 1], head = !isNoun(near) && near.readings.find(r => HEADS.test(r.word || '') && mine.some(m => agrees(m, slot(r))));
    if (head) {      // Ci, którzy czekali: no "to you" there
      if (head !== best(near)) { head.score = best(near).score + 1; near.readings.sort((a, b) => b.score - a.score); }
      return { to: [near], want: slot(head) };
    }
    for (let j = at - 1; j >= 0; j--) {
      const y = words[j], better = j === at - 1 && !isNoun(y) && y.readings.find(r => r.pos === 'noun' && mine.some(m => agrees(m, slotOf(r))));
      if (better) { better.score = best(y).score + 1; y.readings.sort((a, b) => b.score - a.score); }      // w połowie drogi, która …
      if (isNoun(y) && best(y).word !== 'godzina') {
        const n = best(y), want = slotOf(n);
        if (mine.some(m => agrees(m, want))) return { to: [y], want };
        let k = j - 1;
        while (k > 0 && !words[k].breaks && isAdj(words[k])) k--;
        const other = k > 0 && AND.test(t(words[k])) ? words[k - 1] : null;
        const both = other && isNoun(other) && caseOf(best(other)) === caseOf(n) ? ([y, other].some(z => (PL.LEX[best(z).word] || {}).g === 'm1') ? 'v' : 'p') : null;
        if (both && mine.some(m => agrees(m, both))) return { to: [other, y], want: both };
      } else if (j === at - 1 && (y.name || !y.readings.length || best(y).kind === 'guess')) {      // Marcina, którego; muffinów, które: a word I don't know
        const its = j && !words[j].breaks && isAdj(words[j - 1]) && mine.find(m => agrees(m, slot(best(words[j - 1]))));
        const could = [...new Set(mine.map(slot))].sort((a, b) => (y.name ? 1 : -1) * (/[pv]/.test(a) - /[pv]/.test(b)));
        return { to: [y], want: its ? slot(best(words[j - 1])) : could.find(s => V && couldDo(V, s)) || could[0], unknown: !its };
      }
      if (y.anew) break;
    }
    return null;
  }

  // Can it be the subject of this verb? książki, które napisał: he wrote them.
  function couldDo(V, want) {
    const [p, num, g] = person(V);
    if (!p) return false;      // które trzeba naprawić, które mu obiecano
    if (p !== '3' || (num === 'pl') !== /^[pv]$/.test(want)) return false;
    return !g || g === want;
  }

  const SEES = /^(znać|poznać|widzieć|zobaczyć|lubić|kochać|spotkać|spotykać|pamiętać|słyszeć|mieć|czytać|przeczytać|jeść|zjeść|pić|oglądać|obejrzeć|znaleźć|zgubić)$/;
  const HOLDS = /^(to|tego|temu|tym)$/, FOR = /^(że|czy|co|kto|jak|gdzie|kiedy|ile|dlaczego|skąd|dokąd|czego|czemu|czym|kogo|komu|kim|(że|a)by(m|ś|śmy|ście)?)$/;
  const KNOWS = /^(wiedzieć|wskazać|spytać|zapytać|(za|s)?pytać|(po)?wiedzieć|sprawdz(ić|ać)|(z)?decydować|wybrać|wybierać|zgadnąć|zgadywać|(za)?pamiętać|pokazać|ciekaw(y)?|przewi(dzieć|dywać)|ustal(ić|ać)|określić|dowiedzieć|zastanawiać|zależeć|zdradzić)$/;

  // Where the half with który begins: at the word itself, its preposition, or: …, z powodu którego. -1: it asks a question.
  function opening(words, i) {
    const x = words[i], prep = y => y && best(y).kind === 'prep';
    const far = !x.breaks && i > 1 && !words[i - 1].breaks && isNoun(words[i - 1]) && prep(words[i - 2]), at = far ? i - 2 : !x.breaks && i && prep(words[i - 1]) ? i - 1 : i;
    return at && words[at].breaks && !words[at].anew && !(x.with && isNoun(x.with) && !(far && x.with === words[i - 1])) ? at : -1;
  }

  // Its own half of the sentence: the words after it, their verb, and what that verb asks for.
  function halfOf(words, i) {
    const end = words.findIndex((y, k) => k > i && y.breaks), rest = words.slice(i + 1, end < 0 ? undefined : end);
    const V = rest.find(y => finite(best(y)) || best(y).key === 'imps') || rest.find(isInf), G = V && (rest.slice(rest.indexOf(V)).find(isInf) || V);      // którą chcę kupić
    const w = V ? lemma(G) : '', own = V && G === V && rest.some(y => t(y) === 'się') ? `${w} się` : w;
    const asks = V ? PL.asksOf(own).length ? PL.asksOf(own) : PL.asksOf(w) : [];
    const denied = !!V && [V, G].some(y => t(words[words.indexOf(y) - 1]) === 'nie'), takes = !!V && !!w && PL.takesObject(w) && own === w;
    const free = rest.filter(y => !y.had.gov && (isNoun(y) || best(y).pos === 'pron' || (best(y).word === 'ten' && !y.with))), object = free.find(y => caseOf(best(y)) === (denied ? 'GEN' : 'ACC') && y !== rest[0]);
    const n = rest.find((y, k) => isNoun(y) && rest.slice(0, k).every(isAdj));
    const other = free.find(y => caseOf(best(y)) === 'NOM' && !y.readings.some(r => r.word === best(y).word && caseOf(r) === 'ACC'));      // somebody else is the subject
    return { rest, V, G, asks, denied, takes, object, n, other };
  }

  // The case który has there. `has`: which ones its form can be. sure: no other would do.
  function job(x, { rest, V, asks, denied, takes, object, n, other }, want, has) {
    const gov = x.had.gov, nCase = n && caseOf(best(n));
    // Kobieta, której syn …; człowiek, o którego synu mówiłem: whose
    let whose = null;
    if (n && has('GEN')) {
      if (gov) whose = gov.cases.includes(nCase) && (nCase === 'GEN' || !gov.cases.some(has)) ? n : null;
      else if (nCase === 'DAT' && !asks.includes('DAT')) whose = null;      // rzeczy, których kotom nie wolno
      else whose = asks.includes('GEN') || (denied && takes && !object) || (has('ACC') && takes && !object) || (has('DAT') && asks.includes('DAT')) ? null : n;
    }
    if (whose) return { c: 'GEN', whose };
    if (gov) return { c: gov.cases.find(k => gov.own.includes(k) && has(k)) || gov.cases.find(k => caseOf(best(x)) === k && has(k)) || gov.cases.find(has) };
    const does = V && couldDo(V, want), asked = ['DAT', 'INS', 'GEN'].find(k => asks.includes(k) && has(k));
    if (asked && !(has('NOM') && does)) return { c: asked, sure: !takes && !does };
    if (has('NOM') && (!V || (does && !(other && takes && !object && has('ACC'))))) return { c: 'NOM' };
    if (denied && takes && has('GEN')) return { c: 'GEN', sure: !object && !does };
    return { c: ['ACC', 'DAT', 'GEN', 'NOM', 'INS', 'LOC'].find(has), sure: takes && !object && !does && !denied };      // osoba, której dałem słownik
  }

  function relate(words) {
    // zależy od tego, czy …: what it stands in for has no gender, so it is neuter
    words.forEach((x, i) => {
      const r = best(x), up = words[i + 1];
      if (r.word !== 'ten' || !HOLDS.test(t(x)) || !up || !up.breaks || up.anew || !FOR.test(t(up))) return;
      const c = t(x) === 'tego' ? 'GEN' : caseOf(r), it = x.readings.find(y => y.word === 'ten' && slot(y) === 'n' && caseOf(y) === c);
      if (it && it !== r) { it.score = r.score + 1; x.readings.sort((a, b) => b.score - a.score); }
    });
    words.forEach((x, i) => {
      const mine = x.readings.filter(r => r.word === 'który');
      if (!mine.length) return;
      const at = opening(words, i);
      if (at < 0) return;      // Który autobus …?, and: nie wiem, która sukienka
      const before = words.slice(0, at), from = before.length - 1 - [...before].reverse().findIndex(y => y.anew);
      if (isVerb(best(words[at - 1])) && before.slice(from).some(y => isVerb(best(y)) && KNOWS.test(lemma(y)))) return;      // Nie wiem, który wybrać.
      const its = halfOf(words, i), found = nounFor(mine, words, at, its.V);
      if (!found) return;
      const far = at === i - 2;      // z powodu którego: of which
      const fit = mine.filter(r => agrees(r, found.want)), { c, whose } = far ? { c: 'GEN' } : job(x, its, found.want, k => fit.some(r => caseOf(r) === k));
      const pick = fit.find(r => caseOf(r) === c && slot(r) === found.want) || fit.find(r => caseOf(r) === c) || fit[0];
      if (!pick) return;
      pick.score = best(x).score + 10;
      x.readings.sort((a, b) => b.score - a.score);
      x.stands = { ...found, whose };
      const who = isPerson(found.to[0]), either = !who && best(found.to[0]).pos === 'adj';      // ten, który
      x.root = whose ? 'whose' : `${who || either ? (c === 'NOM' ? 'who' : 'whom') : ''}${either ? ', ' : ''}${who ? '' : 'which'}`;
      if (far || whose) Object.assign(x, { asked: 'of', after: null, eg: 'of' });
      if (far) x.with = null;
    });
  }

  // książka, który …; film, którego widziałem: a który that has the form of no noun before it, or not the one its half of
  // the sentence asks for. Returns { now, noun, want }, or null where it is right or not certain.
  function misfit(words, i) {
    const x = words[i], mine = x.readings.filter(r => r.word === 'który'), at = mine.length ? opening(words, i) : -1;
    if (at < 0) return null;
    const N = words[at - 1], n = best(N), L = PL.LEX[n.word], forms = PL.LEX['który'].forms, its = halfOf(words, i);
    if (!isNoun(N) || !n.sure || n.typed || !L || N.name || N.readings.some(r => caseOf(r) !== 'VOC' && r.score > n.score - 1.4 && (r.pos !== 'noun' && r.key !== 'vn' || slotOf(r) !== slotOf(n))) || !its.V || !best(its.V).sure) return null;
    if (at === i - 2 || /^(znaczenie|różnica|pytanie)$/.test(n.word) || its.rest.some(y => lemma(y) === 'godzina') || (t(words[i - 1]) === 'o' && t(x) === 'której')) return null;      // która jest godzina, o której
    const third = person(its.V)[0] === '3';
    if (x.stands) {
      if (x.stands.to[0] !== N || x.stands.to[1] || x.stands.whose || x.had.gov) return null;
      const { want } = x.stands, { c, sure, whose } = job(x, its, want, () => true), can = k => mine.some(r => slot(r) === want && caseOf(r) === k);
      if (!sure || whose || its.n || (third && !its.other)) return null;
      if (c === 'ACC' && (can('INS') || (can('DAT') && !SEES.test(lemma(its.G))))) return null;      // język, którym mówię; osoba, której opowiadałem
      if (c === 'ACC' && L.g === 'm2') return null;      // mail, który or którego
      const now = (forms[`${want}.${c}`] || []).filter(f => want !== 'm' || c !== 'ACC' || /ego$/.test(f) === (L.g === 'm1'));
      return now.length && !now.includes(t(x)) ? { now, noun: N, case: c, V: its.G } : null;
    }
    // no word before it has that gender and number
    let from = at; while (from > 0 && !words[from].anew) from--;
    const said = words.slice(from, at), many = mine.every(r => /^[pv]$/.test(slot(r)));
    if (said.some(y => KNOWS.test(lemma(y)) || y.readings.some(r => /^(pan|pani|państwo)$/.test(r.word || '')))) return null;      // Pokaż palcem, które ci się podoba.
    if (many && (said.filter(isNoun).length > 1 || !/^3?$/.test(person(its.V)[0] || ''))) return null;      // chłopiec z pieskiem, którzy idą
    if (said.some(y => !y.readings.length || y.readings.some(r => r.kind === 'guess' || (/^(noun|adj|pron|num)$/.test(r.pos) && mine.some(m => agrees(m, r.pos === 'noun' ? slotOf(r) : slot(r))))))) return null;
    const want = slotOf(n), all = job(x, its, want, () => true), can = job(x, its, want, k => mine.some(r => caseOf(r) === k)), c = all.sure ? all.c : can.c;
    const now = (forms[`${want}.${c}`] || []).filter(f => want !== 'm' || c !== 'ACC' || /ego$/.test(f) === (L.g === 'm1' || L.g === 'm2'));
    return now.length ? { now, noun: N, want } : null;
  }

  /* ── swój: whose? ── */

  const asp = w => { if (!PL.LEX[w]) PL.meet(w); return (PL.LEX[w] || {}).asp; };
  const aspectOf = y => best(y).asp || asp(lemma(y));      // przepełnisz: see prefixed() in analyze.js

  const MINE = { ja: 'my', ty: 'your', my: 'our', wy: 'your', on: 'his', ona: 'her', ono: 'its', oni: 'their', one: 'their', kto: 'their', ktoś: 'their', nikt: 'their', każdy: 'their', wszyscy: 'their' };
  const BY = { '1sg': 'my', '2sg': 'your', '1pl': 'our', '2pl': 'your', '3pl': 'their' };

  function owner(words, i) {
    const c = around(words, i), V = [...c.before].reverse().find(y => finite(best(y)) || /^imp/.test(best(y).key || '')) || c.after.find(y => finite(best(y)) || /^imp/.test(best(y).key || ''));
    if (!V) return null;
    const [p, num, g] = person(V);
    const S = p === '3' && c.clause.find(y => y !== c.x && c.x.with !== y && caseOf(best(y)) === 'NOM' && !y.had.gov && (isNoun(y) || best(y).pos === 'pron' || HEADS.test(lemma(y))));
    if (!S) return { S: null, of: BY[p + num] || (g && { m: 'his', f: 'her', n: 'its' }[g]) || 'his or her' };
    const w = lemma(S), s = slot(best(S)) === 'pl' || num === 'pl' ? 'pl' : (PL.LEX[w] || {}).g;
    const of = /^you/.test(best(S).m || '') ? 'your' : MINE[w] || (s === 'pl' ? 'their' : !isPerson(S) && !/^m2/.test(s || '') ? 'its' : /^f/.test(s || '') ? 'her' : w === 'dziecko' ? 'its' : 'his');
    return { S, of };
  }

  /* ── The rest ── */

  const SAID = /^(powiedzieć|mówić|myśleć|pomyśleć|wiedzieć|sądzić|twierdzić|stwierdzić|uważać|obieca(ć|ywać)|(za|s)?pytać|widzieć|zobaczyć|zauważyć|(u)?słyszeć|(po)?czuć|(na)?pisać|odpowied(zieć|ać)|odpowiadać|(za)?dzwonić|przypomnieć|wyjaśnić|dowiedzieć|zapomnieć|pamiętać|okazać|(z)?rozumieć|wydawać|wierzyć|ogłosić|poinformować|zastanawiać|spodziewać|bać|przewi(dzieć|dywać)|domyśl(ić|ać)|przypuszczać|liczyć|odkryć|zapewni(ć|ać)|dodać|zda(wa)?ć)$/;
  const NOBODY = /^(trzeba|można|warto|widać|słychać)$/;
  const ONCE = { zanim: 'before', dopóki: 'as long as', odkąd: 'ever since', aż: 'until', gdy: 'when', kiedy: 'when' };
  const AFTER = { po: 'after', przed: 'before', przez: 'by', bez: 'without', podczas: 'while', zamiast: 'instead of' };
  const FOR_IT = /^(czas|ochota|sposób|zgoda|pozwolenie|szansa|nadzieja|pora|pomysł|pieniądze|chwila|siła|(po)?dziękować|przepraszać|przeprosić|wdzięczny)$/;      // czas na, dziękować za
  const THING = /^(mieszkanie|ubranie|zdanie|zadanie|pytanie|danie|zdjęcie|życie|podanie|wydanie|urządzenie|ogrodzenie|opakowanie|nagranie|ogłoszenie|przedstawienie|zebranie|wezwanie|wyzwanie|pranie|przyjęcie|zajęcie|kazanie|wydarzenie|wrażenie|zdarzenie|ćwiczenie|sumienie|znaczenie|więzienie|położenie|skrzyżowanie|oparcie|zejście|pochodzenie|uczucie|pojęcie|świadczenie|powietrze|jedzenie|picie|rozwiązanie|zaproszenie|zamówienie|oświadczenie|stworzenie|pokolenie|powiedzenie|spotkanie|badanie|zachowanie|zgłoszenie|uzależnienie|zainteresowanie|doświadczenie|przeznaczenie|powołanie|wykształcenie|zaufanie|opóźnienie|szkolenie|oprogramowanie|trzęsienie|poczucie|przeżycie|przekonanie|zamieszanie|ustawienie|rozdanie|wyrażenie|postanowienie|założenie|schronienie|odkrycie|złudzenie|marzenie|otoczenie|życzenie)$/;
  const GOING = /^(powrót|przyjazd|wyjazd|odjazd|przylot|odlot)$/;
  // The verb a noun of action comes from (true if there is no telling), or false.
  function action(r) {
    if (/^vn/.test(r.key || '')) return r.word;
    if (r.pos !== 'noun' || !r.word || /^(widzenie)$/.test(r.word)) return false;
    if (GOING.test(r.word)) return true;
    const hit = /[nc]ie$/.test(r.word) && !THING.test(r.word) && (PL.FORM_INDEX[r.word] || []).find(h => h.key === 'vn');
    return hit ? hit.lemma : false;
  }
  // zamknięty, otwarty: adjectives by now, and still what somebody has done to the thing
  const DONE = /^(zamknięty|otwarty|zepsuty|złamany|rozbity|zniszczony|włączony|wyłączony|ukryty|zakazany|zabroniony|używany|napisany|ugotowany|pomalowany|posprzątany|zarezerwowany|sprzedany|zrobiony|skończony)$/;
  function wasDone(r, any) {
    const hit = r.pos === 'adj' && r.word && (any || DONE.test(r.word)) && (PL.FORM_INDEX[r.word] || []).find(h => /^pp(\.m\.NOM)?$/.test(h.key));
    return hit ? hit.lemma : null;
  }
  // szczerze mówiąc, sądząc po minie: these go with the speaker, whoever the sentence is about.
  const SPEAKING = /^(szczerze|ściśle|krótko|ogólnie|prawdę|inaczej|delikatnie|łagodnie|(naj)?prościej|dokładniej|otwarcie)$/;
  function setPhrase(words, i) {
    const [prev, w, next, more] = [-1, 0, 1, 2].map(k => t(words[i + k]));
    if (w === 'mówiąc') return SPEAKING.test(prev) ? `${prev} mówiąc` : SPEAKING.test(next) ? `mówiąc ${next}` : prev === 'nie' && (next === 'o' || more === 'o') ? 'nie mówiąc o' : null;
    if (w === 'sądząc' && next === 'po') return 'sądząc po';
    if (w === 'biorąc' && next === 'pod') return 'biorąc pod uwagę';
    if (/^(licząc|wspominając)$/.test(w) && prev === 'nie') return `nie ${w}`;
    return w === 'pomijając' ? w : null;
  }
  // The noun or pronoun a verb is about, if it is said.
  const subjectOf = (words, V) => around(words, words.indexOf(V)).clause.find(y => y !== V && caseOf(best(y)) === 'NOM' && !y.had.gov && (isNoun(y) || best(y).pos === 'pron')) || null;
  // Is that about now, about the past, or still to come?
  const tenseOf = V => { const k = best(V).key || ''; return V.moved || /^(cond|imp)/.test(k) ? 'would' : /^past/.test(k) ? 'past' : /^fut/.test(k) || (/^pres/.test(k) && aspectOf(V) === 'pf') ? 'fut' : 'pres'; };
  const OUTCOME = { past: 'what was done', pres: 'what is done, again and again', fut: 'what will be done', would: 'what would be done' };
  const LASTS = { past: 'it went on for a time, or happened again and again', pres: 'it is going on, or it is so in general', fut: 'it will go on, or happen again and again', would: 'it would go on, or happen again and again' };
  const STATE = { past: 'how things were, not what happened', pres: 'how things are, not what happened', fut: 'how things will be', would: 'how things would be' };
  const WISH = /^(żyć|spoczywać|błogosławić)$/;
  const AND_SO = { nawet: 'and even: one more thing, and a stronger one', potem: 'and then', później: 'and later', następnie: 'and then', także: 'and also', też: 'and also', również: 'and also', więc: 'and so', jednak: 'and yet', przecież: 'and yet, after all', zwłaszcza: 'and especially', szczególnie: 'and especially', przynajmniej: 'or at least' };
  // The verb of the sentence a czytając belongs to: in the next half that is no "that" or "which", or the last one before.
  const UNDER = /^(że|żeby\p{L}*|co|kto|jak|gdzie|kiedy|czy|bo|gdy|aby\p{L}*|jeśli|jaki\p{L}*|któr\p{L}*)$/u, says = y => finite(best(y)) || /^imp/.test(best(y).key || '');
  function mainVerb(c) {
    let under = false;
    for (const y of c.later) {
      if (y.breaks) under = UNDER.test(t(y));
      if (under) continue;
      if (NOBODY.test(t(y))) return null;
      if (says(y)) return y;
    }
    for (const y of [...c.earlier, ...c.before].reverse().concat(c.after)) {
      if (NOBODY.test(t(y)) || (t(y) === 'się' && c.clause.includes(y))) return null;
      if (says(y)) return y;
    }
    return null;
  }
  const LIES = /^(być|leżeć|stać|siedzieć|wisieć|rosnąć|mieszkać|żyć|znajdować|wejść|wchodzić|wyjść|wyjechać|przyjść|przyjechać|przylecieć|podejść|wybiec|wbiec|pojawić|zjawić|stanąć|płynąć|jechać|iść|spać)$/;
  const known = x => (PL.LEX[best(x).word] || {}).pos === 'noun' && !/^\p{Lu}/u.test(best(x).word);

  // Gdy tylko usiądę, dzwoni telefon. Kiedy się spotkają, zawsze się kłócą: every time. But: Gdy tylko skończę, wracam do domu
  const EVER = /^(zawsze|zwykle|zazwyczaj|przeważnie|często|codziennie|dziennie|nigdy|ciągle|wciąż)$/, SOON = /^((wy|przy|od|po|do|prze|za|w)?(chodzić|jeżdżać|latać|biegać)|iść|jechać|lecieć|biec|wracać|zaczynać|kończyć|rezygnować|spotykać)$/;
  function everyTime(c, V) {
    const main = c.later.find(y => finite(best(y)) && y !== V);
    if (!main || !/^pres/.test(best(main).key || '') || aspectOf(main) === 'pf') return false;
    if (/^(być|mieć|móc|musieć|chcieć|powinien|zamierzać|planować|wystarczać|starczać)$/.test(lemma(main))) return false;      // Kiedy dorośnie, może zostać pianistką
    return c.later.some(y => EVER.test(t(y))) || (person(main)[0] === '3' && !SOON.test(lemma(main)));
  }
  // As a word stands inside a sentence of ours, with its się: Zaciąłem się → zaciąłem się
  const quoted = V => (V.name ? V.t : V.t[0].toLowerCase() + V.t.slice(1)) + (V.sie ? ' się' : '');

  /* ── The prefix and its preposition ── */

  // odszedł od okna: what the prefix says is said once more before the noun. prefix → what it has to mean → preposition → in English
  const TWICE = {
    w: [/^in(to)?$/, { 'do GEN': 'into', 'w ACC': 'into', 'na ACC': 'onto' }],
    wy: [/^out$/, { 'z GEN': 'out of, from' }],
    przy: [/^(arriving|on(to)?|to|to, onto|close( by)?|to somebody|towards)$/, { 'do GEN': 'to' }],
    od: [/^(away|away, back|off|apart|un-)$/, { 'od GEN': (g, verb) => (PL.isMotion(verb) || HANDS.test(verb) ? 'away from' : 'from'), 'z GEN': 'away from' }],
    do: [/^(as far as|up to|extra|to fit)$/, { 'do GEN': g => (/^(extra|to fit)$/.test(g) ? 'to' : 'to, as far as') }],
    prze: [/^(across|through|over|past)$/, { 'przez ACC': 'across, through' }],
    z: [/^(down|off)$/, { 'z GEN': 'down from, off' }],
    pod: [/^(up to|under|under, up to)$/, { 'do GEN': 'up to', 'pod ACC': 'right up to' }],
    na: [/^onto$/, { 'na ACC': 'onto' }],
  };
  // Where English takes another word, or where the two only look alike ('')
  const OTHERWISE = {
    w: { 'wpatrywać, wpatrzyć, wgapiać': 'at', 'wsłuchiwać, wsłuchać': 'to', 'wtrącać, wtrącić': 'in, into' },
    na: {
      'wpływać, wpłynąć, nacisnąć, naciskać, nadepnąć': 'on', 'napaść, napadać, natknąć, natykać, natrafić, natrafiać': 'on, upon', 'włamać, włamywać, namówić, namawiać': 'into',
      'narazić, narażać, nawrócić, nawracać': 'to', 'nadać, nadawać, nakryć, nakrywać, naciągnąć, naciągać, nakrzyczeć, najechać, najeżdżać': '',
    },
    do: { 'podwieźć, podwozić, podrzucić, podrzucać, podłączyć, podłączać': 'to' },
    przez: { 'przechadzać, przemawiać': '' },
    z: { 'wyśmiewać, wyśmiać, wyzywać, wydawać': '' },
  };
  const HOUSE = /^(wpaść|wpadać|wstąpić|wstępować|wejść|wchodzić|wskoczyć|wprowadzić|wprowadzać|wprosić)$/, UP = /^(piętro|poddasze|strych|szczyt)$/, CLIMB = /^(góra|schody|drabina|drzewo|wieża)$/;
  function inEnglish(verb, prep, N, usual) {
    const row = Object.entries(OTHERWISE[prep] || {}).find(([verbs]) => verbs.split(', ').includes(verb)), n = lemma(N);
    if (row) return row[1];
    if (prep === 'do' && HOUSE.test(verb) && (isPerson(N) || /^(ja|ty|on|ona|my|wy|oni|one|kto|ktoś|nikt)$/.test(n))) return 'in, to somebody’s place';
    if (prep === 'na' && /^wpa(ść|dać)$/.test(verb)) return /^(pomysł|trop|ślad|to|rozwiązanie)$/.test(n) ? 'on, upon (an idea hits you)' : 'into (by chance)';
    if (prep === 'na' && UP.test(n)) return 'up to';
    if (prep === 'na' && CLIMB.test(n)) return 'up';
    return usual;
  }
  const HANDS = /(jąć|jmować|łożyć|kładać|lać|lewać|sypać|sypywać|sunąć|suwać|wiązać|wiązywać|piąć|pinać|kleić|klejać|szyć|szywać|pisać|pisywać|nieść|nosić|ciągnąć|ciągać|trzeć|cierać|ciąć|cinać|bić|bijać|rzucić|rzucać|wieźć|wozić|stawić|stawiać|wiesić|wieszać|kręcić|kręcać|drapać|puścić|puszczać|mocować|dać|dawać|brać|bierać|kroić|krajać|łączyć|łączać|kopać|pchnąć|pychać|rwać|rywać)$/;
  const ONE_OF = /^(każd|jed[ne]|któr|niektór|żad[ne]|inn|wiel|kilk|nikt|ktoś|częś|większość|razem|wraz|dw[aóiu]|trz[ey]|trój|obaj|obie|oba)/;
  const WHY = /^(powód|przyczyna|wzgląd|okazja|zazdrość|radość|strach|ciekawość|zimno|złość|nuda|głód|miłość|rozpacz|wrażenie)$/;
  const senses = {};
  function firstPiece(verb) {      // spaść → { stamp: 'z', g: 'down', shape: 's' }
    if (!senses[verb]) { const p = (PL.parts(verb, { lemma: verb, key: 'inf' }) || [])[0]; const stamp = p && p.r === 'pfx' && PL.stampOf(`${p.t}-`); senses[verb] = stamp ? { stamp, g: p.g || '', shape: /^[sś]/.test(p.t) ? p.t : stamp } : {}; }
    return senses[verb];
  }
  function saidTwice(x, c) {
    const V = x.had && x.had.verb, r = V && best(V), N = c.next && c.next.with ? c.next.with : c.next;
    if (!V || !r.word || r.kind === 'prefixed' || !N || N.breaks || PL.is.time(best(N)) || PL.is.counts(best(N)) || x.breaks) return null;
    const verb = r.word.replace(/ się$/, ''), { stamp, g, shape } = firstPiece(verb), prep = t(x).replace(/^(z|od|pod)e$/, '$1').replace(/^we$/, 'w');
    const [means, says] = TWICE[stamp] || [], usual = says && says[`${prep} ${caseOf(best(c.next))}`], between = c.before.slice(c.before.indexOf(V) + 1);
    const said = usual && inEnglish(verb, prep, N, typeof usual === 'function' ? usual(g, verb) : usual);
    if (!said || !means.test(g) || (stamp === 'od' && prep === 'z' && !PL.isMotion(verb)) || (stamp === 'prze' && /^pp/.test(r.key || ''))) return null;
    if (stamp === 'z' && /^(zdać|zdawać|sprowadzić|sprowadzać|złożyć|składać)$/.test(verb)) return null;      // zdała egzamin z fizyki
    if (between.some(y => action(best(y)) || isInf(y) || /^p[ap](\.|$)/.test(best(y).key || '')) || t(c.prev) === 'co') return null;      // podejmują wysiłki zmierzające do, co do
    if (between.length && prep === 'do' && (action(best(N)) || /^(jedzenie|picie)$/.test(lemma(N)))) return null;                       // przynieś coś do picia
    if (prep === 'z' && WHY.test(lemma(N))) return null;                                                                                // spadł z powodu
    if (prep === 'pod' && !PL.isMotion(verb)) return null;                                                                              // poddać pod głosowanie
    if (prep === 'z' && c.prev && (ONE_OF.test(t(c.prev)) || most(c.prev))) return null;                            // każdy z nas, razem z Mary
    if (prep === 'na' && (stamp === 'na' ? between.some(y => best(y).kind === 'prep') : /^(open|land|event)$/.test(PL.placeSort(N)))) return null;      // wstąpić na uniwersytet: it is the place that asks for na
    const hands = HANDS.test(verb) && (PL.takesObject(verb) || V.sie), moves = /(sunąć|suwać|rzucić|rzucać)$/.test(verb);
    return { rule: hands && (!V.sie || moves) ? 'ROAD:put' : PL.isMotion(verb) && !hands ? 'ROAD:go' : 'ROAD:mind', why: `*${t(x)}* goes with the *${shape}-* of *${quoted(V)}*: ${said}` };
  }

  function joints(words) {
    const tie = (x, rule, why, to = [], also) => {      // `also`: a second rule it would do for
      if (!x || x.joint) return;
      x.joint = { rule, why, to: to.filter(Boolean), also };
      if (rule === 'SEN:to-ze') x.root = 'that';
    };
    const sentence = c => c.earlier.concat(c.clause, c.later);

    words.forEach((x, i) => {
      const r = best(x), w = t(x);
      if (r.fixed || r.kind === 'guess') return;
      const c = around(words, i);

      if (x.stands) {
        const { to, want, whose, unknown } = x.stands, gender = { m: 'masculine', f: 'feminine', n: 'neuter', v: 'the form for men', p: 'plural' }[want], own = !!to[1];
        tie(x, 'SEN:ktory', `It stands for ${list(to)}${unknown ? '' : own ? ', so it is plural' : want === 'v' ? ' and has the form for men' : ` and is ${gender} like it`}${whose ? `, and says whose *${whose.t}* it is` : ''}`, whose ? to.concat(whose) : to);
      }
      if (r.word === 'swój') {
        const o = owner(words, i);
        if (o) { x.root = `${o.of} own`; tie(x, 'SEN:swoj', o.S ? `It points back to *${o.S.t}*, the subject: here “${o.of}”` : `It points back to whoever the verb is about: here “${o.of}”`, [o.S]); }
      }
      // zależy od tego, czy …
      if (HOLDS.test(w) && r.word === 'ten' && words[i + 1] && words[i + 1].breaks && !words[i + 1].anew && FOR.test(t(words[i + 1]))) {
        const who = x.had.gov ? x.had.gov.word : x.asked === 'verb' ? PL.norm(x.after) : '';
        const that = t(words[i + 1]), what = /^(co|czego|czemu|czym)$/.test(that);
        tie(x, 'SEN:to-ze', what ? `*${w}, ${that}* is “what”. *${w}* has the case this half of the sentence asks for, *${that}* the case the other half does`
          : who ? `*${who}* needs a word in its case, and a whole sentence has none. So *${w}* stands in for what comes after the comma` : 'It keeps a place for what comes after the comma', [words[i + 1]]);
      }
      // Powiedział, że jest chory.
      if (/^(pres|fut)\./.test(r.key || '') && c.earlier.length && FOR.test(t(c.clause[0])) && !/by/.test(t(c.clause[0]))) {
        const V = [...c.earlier].reverse().find(y => finite(best(y)));
        if (V && /^past/.test(best(V).key) && !V.moved && (SAID.test(lemma(V)) || (lemma(V) === 'mieć' && c.earlier.some(y => t(y) === 'nadzieję')))) {
          const later = tenseOf(x) === 'fut';
          tie(x, 'SEN:said', `It keeps the tense it had at the time. English mostly moves it back and says “${later ? 'would' : 'was, did'}”`, [V]);
        }
      }
      if (w === 'niech') {
        const V = c.after.find(y => finite(best(y))), you = c.clause.find(y => /^(pan|pani|państwo)$/.test(lemma(y)) && caseOf(best(y)) === 'NOM' && /^you/.test(best(y).m || ''));
        const S = c.after.find(y => isNoun(y) && caseOf(best(y)) === 'NOM' && !y.had.gov);
        const many = V && person(V)[1] === 'pl', wish = V && (WISH.test(lemma(V)) || (S && /^(bóg|allah)$/i.test(lemma(S))));
        if (V) {
          tie(x, 'SEN:niech', you ? `This is how you ask ${lemma(you) === 'państwo' ? 'people' : 'somebody'} you call *${you.t.toLowerCase()}*: *niech* and the “${lemma(you) === 'państwo' ? 'they' : 'he, she'}” form`
            : person(V)[0] === '1' ? 'With “I” it asks for a moment: let me …'
              : t(V) === 'będzie' && c.after.every(y => y === V || /^(ci|tak|już|mu|jej|wam|im)$/.test(t(y))) ? '*niech będzie* is a set phrase: all right then, so be it'
                : wish ? `A wish: may ${S ? `*${S.t}*` : many ? 'they' : 'he, she'} …` : `It is about somebody or something that is not “you”: let ${S ? `*${S.t}*` : many ? 'them' : 'him, her or it'} …`, [V]);
        }
      }
      if (NOBODY.test(w) || (/^(wolno|wypada|należy)$/.test(w) && r.m !== 'slowly' && (c.clause.some(isInf) || t(c.prev) === 'nie'))) {
        const inf = c.after.find(isInf), when = c.clause.find(y => /^(było|będzie|byłoby)$/.test(t(y)));
        const whom = /^(wolno|wypada)$/.test(w) && c.clause.find(y => caseOf(best(y)) === 'DAT' && !y.had.gov && (best(y).pos === 'pron' || isPerson(y)));
        if (inf || /^(widać|słychać)$/.test(w)) tie(x, 'SEN:trzeba', `Nobody is the subject here${when ? `, and *${when.t.toLowerCase()}* says the time` : ''}${whom ? `. Whom it is about is in the dative: *${whom.t}*` : ''}`, [inf, when]);
      }
      if (/^(da|dało)$/.test(w) && r.word === 'dać' && c.clause.some(y => t(y) === 'się') && c.clause.some(isInf)) tie(x, 'SEN:trzeba', '*da się* with an infinitive: it can be done', [c.clause.find(isInf)]);

      // than, the … the, more and more
      if (w === 'niż') {
        const V = c.after.find(y => finite(best(y))), inf = c.after.find(isInf), one = inf && [...c.earlier, ...c.before].reverse().find(isInf);
        tie(x, 'SEN:than', V ? '*niż* is “than”. A whole sentence follows, and there only *niż* will do, not *od*' : one ? `*niż* is “than”. Here it stands between two infinitives, *${one.t}* and *${inf.t}*`
          : '*niż* is “than”, and what follows stays as it would be by itself', [[...c.earlier, ...c.before].reverse().find(more), V || inf || (c.next && best(c.next).pos === 'pron' ? c.next : c.after.find(isNoun)) || c.next]);
      } else if (r.kind === 'prep' && r.m === 'than') tie(x, 'SEN:than', `After a comparative *${w}* is “than”, with the genitive`, [c.prev, best(c.next).pos === 'pron' ? c.next : c.after.find(isNoun) || c.next]);
      else if (w === 'od' && r.kind === 'prep' && c.before.some(y => lemma(y) === 'woleć') && c.next) { r.m = 'than, rather than'; tie(x, 'SEN:than', '*woleć … od …*: to like the one better than the other', [c.before.find(y => lemma(y) === 'woleć'), c.next]); }
      else if (w === 'coraz' && c.next) tie(x, 'SEN:than', 'With a comparative: more and more', [c.next]);
      else if (/^(im|tym)$/.test(w) && r.kind === 'little' && r.m === 'the') {
        const other = sentence(c).find(y => y !== x && /^(im|tym)$/.test(t(y)) && best(y).m === 'the');
        if (other) tie(x, 'SEN:than', '*im … tym …* with two comparatives: the more, the better', [other, more(c.next) && c.next]);
      } else if (w === 'jak' && most(c.next)) tie(x, 'SEN:than', '*jak* before a superlative: as … as possible', [c.next]);

      // ani … ani, albo … albo
      const twin = re => sentence(c).filter(y => re.test(t(y)));
      if (/^(ani|albo|raz)$/.test(w)) {
        const all = twin(new RegExp(`^${w}$`)).filter(y => w !== 'raz' || y.breaks || y.anew);
        if (all.length > 1 && all.includes(x)) tie(x, 'SEN:pairs', { ani: `*ani … ani*: neither … nor${sentence(c).some(y => t(y) === 'nie') ? ', and the verb is denied as well' : ''}`, albo: '*albo … albo*: either … or', raz: '*raz … raz*: one moment … the next' }[w], all.filter(y => y !== x));
      }
      if (w === 'zarówno') tie(x, 'SEN:pairs', '*zarówno … jak i*: both … and', twin(/^jak$/));
      if (w === 'tylko' && t(c.prev) === 'nie') { const but = c.later.find(y => /^(ale|lecz)$/.test(t(y))); if (but) { tie(x, 'SEN:pairs', '*nie tylko … ale*: not only … but', [but]); tie(but, 'SEN:pairs', '*nie tylko … ale*: not only … but', [x]); } }

      // and, but
      if (w === 'a' && r.kind === 'little' && c.opens && !x.starts && c.next) {
        const V = c.after.find(y => finite(best(y))), asked = c.earlier.some(y => /^imp/.test(best(y).key || '')), first = c.earlier.find(y => finite(best(y))), up = t(c.next);
        const anew = up === 'nie' && first && c.after[1] === V && !/^imp/.test(best(V).key) && (t(words[words.indexOf(first) - 1]) === 'nie' || person(first)[0] !== person(V)[0]);      // Nie rozumiem, a nie przywykłem …
        const same = c.after.findIndex((y, k) => t(y) === 'i' && t(c.after[k + 1]) === 'tak') >= 0;
        const already = up === 'już' || (c.after.slice(0, 3).some(y => t(y) === 'już') && c.earlier.some(y => /^(dopiero|ledwo|zaledwie|niedawno)$/.test(t(y))));
        // Tom skręcił kostkę, a ona spuchła: "she" is the ankle
        const about = /^(on|ona|ono|one)$/.test(up) && V && !c.earlier.some(y => best(y).pos === 'pron' && caseOf(best(y)) === 'NOM') && c.earlier.find(y => isNoun(y) && caseOf(best(y)) !== 'NOM' && { on: 'm', ona: 'f', ono: 'n', one: 'p' }[up] === slotOf(best(y)));
        tie(x, 'SEN:and', AND_SO[up] ? `*a ${up}*: ${AND_SO[up]}` : same ? '*a … i tak*: and … all the same' : anew ? `*a* adds something that bears on what was said: and. The *nie* belongs to *${V.t}*` : up === 'nie' ? '*a nie*: and not'
          : already ? '*a … już*: and yet, already. It comes sooner than one would think' : asked && V && tenseOf(V) === 'fut' ? 'Do this, *a* that will follow'
            : about ? `*a* carries the story on: and. *${c.next.t}* is *${about.t}*` : '*a* sets two things side by side: and, while', about && !AND_SO[up] ? [about] : []);
      }
      if (/^(tylko|lecz)$/.test(w) && c.opens && c.earlier.some(y => t(y) === 'nie')) { r.m = 'but'; tie(x, 'SEN:and', `*nie … ${w} …*: not this but that`, [[...c.earlier].reverse().find(y => t(y) === 'nie')]); }

      // when, before, until
      if (/^(jak|gdy|kiedy)$/.test(w) && t(c.next) === 'tylko' && c.after.some(y => finite(best(y)))) {
        const V = c.after.find(y => finite(best(y))), later = tenseOf(V) === 'fut', each = later && everyTime(c, V);
        tie(x, 'SEN:when', `*${w} tylko*: ${(later && !each) || tenseOf(V) === 'past' ? 'as soon as' : 'as soon as, whenever'}${each ? `. It happens again and again: the perfective *${V.t}* is each single time, not the future` : later ? `. Still to come, so *${V.t}* is in the future, where English has a present` : ''}`, [c.next, V]);
      }
      if (w === 'jak' && c.opens && /^when/.test(r.m || '') && !c.clause.some(y => /^(chodzi|mówić)$/.test(t(y)))) {
        const V = c.after.find(y => finite(best(y)));
        if (V && tenseOf(V) === 'fut') tie(x, 'SEN:when', `*jak* is “when, if” in everyday speech. ${everyTime(c, V) ? `The perfective *${V.t}* is each single time, not the future` : `Still to come, so *${V.t}* is in the future, where English has a present`}`, [V], 'SEN:gdyby');
      }
      if (ONCE[w] && c.opens && (w !== 'aż' || i) && !(x.mark === '?' && c.first) && c.clause.some(y => finite(best(y)))) {
        const V = c.after.find(y => finite(best(y))), later = /^(fut|pres)/.test(best(V).key) && (/^fut/.test(best(V).key) || (best(V).word !== 'być' && aspectOf(V) === 'pf')), back = c.earlier.some(y => /^past/.test(best(y).key || ''));
        const asked = c.earlier.length && KNOWS.test(lemma([...c.earlier].reverse().find(y => isVerb(best(y))) || c.earlier[0])) && w === 'kiedy';
        const not = w === 'dopóki' && c.after.slice(0, 5).some(y => t(y) === 'nie');
        // Kiedy się spotkają, zawsze się kłócą: every time
        const habit = later && /^(gdy|kiedy)$/.test(w) && /^pres/.test(best(V).key) && everyTime(c, V);
        if (not) r.m = 'until';
        if (habit && !asked) tie(x, 'SEN:when', `A habit, “whenever”: the perfective *${V.t}* is each single time, not the future`, [V]);
        if (!asked && (later || !/^(gdy|kiedy)$/.test(w))) tie(x, 'SEN:when', not ? `*dopóki nie*: until. The *nie* denies nothing here` : later ? `Still to come${back ? ' at that moment' : ''}, so *${V.t}* is in the future, where English has a ${back ? 'past' : 'present'}` : `*${w}*: ${ONCE[w]}`, [V]);
      }

      // żeby, gdyby, jeśli
      if (/^(że|a)by(m|ś|śmy|ście)?$/.test(w) && c.next) {
        const V = c.after.find(y => /^past/.test(best(y).key || '')), inf = !V && c.after.find(isInf), end = /by(m|ś|śmy|ście)$/.exec(w);
        const alone = !c.earlier.length && !c.later.length && (x.starts || (t(c.prev) === 'tylko' && c.before.length === 1));      // Żeby tylko nie padało! Tylko żebyś nie zapomniał.
        if (V && alone) tie(x, 'SEN:zeby', end && /^ś/.test(end[1]) && c.after.some(y => t(y) === 'nie') ? 'A warning, with the “I want” left out: mind you don’t …' : 'On its own it is a wish: if only …', [V]);
        else if (V) tie(x, 'SEN:zeby', `This half has a ${end ? 'person' : 'subject'} of its own, so the form in *-ł* follows${end ? `. The *${end[1]}* says who: ${{ m: 'I', ś: 'you', śmy: 'we', ście: 'you' }[end[1]]}` : ''}`, [V]);
        else if (inf) tie(x, 'SEN:zeby', 'Nobody else comes in, so the infinitive is enough: to, in order to', [inf]);
      }
      // chcę wyjść
      if (isInf(x)) {
        const V = [...c.before].reverse().find(y => finite(best(y)) || isInf(y));
        if (V && finite(best(V)) && /^(chcieć|woleć)$/.test(lemma(V))) tie(x, 'SEN:zeby', 'The same person wants it and does it: an infinitive, and no *żeby*', [V]);
      }
      if (/^(gdyby|jakby)(m|ś|śmy|ście)?$/.test(w)) {
        const V = c.after.find(y => y.moved || /^past/.test(best(y).key || '')), other = c.earlier.concat(c.later).find(y => /^cond/.test(best(y).key || '') || (y.moved && /^by/.test(y.after || '')));
        tie(x, 'SEN:gdyby', !/^gdy/.test(w) ? 'As if it were so' : w === 'gdyby' && t(c.next) === 'nie' && !V ? '*gdyby nie*: if it weren’t for, but for' : `It is only imagined: hence *by*${other ? ', here and in the other half' : ''}`, [V, /^gdy/.test(w) && other]);
      }
      const chodzi = /^(jeśli|jeżeli)$/.test(w) && c.after.some(y => t(y) === 'o') && c.after.find(y => t(y) === 'chodzi');      // jeśli o mnie chodzi
      if (chodzi) tie(x, 'SEN:gdyby', '*jeśli chodzi o …* is a set phrase: as for …, when it comes to …. Nothing depends on an “if”', [chodzi]);
      if (/^(jeśli|jeżeli)$/.test(w)) { const V = c.after.find(y => finite(best(y))); if (V) tie(x, 'SEN:gdyby', tenseOf(V) === 'fut' ? `It may well happen, so nothing here is “would”. It is still to come: *${V.t}* is in the future` : 'It may well be so, and nothing here is “would”', [V]); }

      // został zamknięty, jest zamknięty
      if ((/^pp/.test(r.key || '') || wasDone(r, x.had.verb && lemma(x.had.verb) !== 'być')) && x.had.verb && /^(być|zostać|zostawać)$/.test(lemma(x.had.verb)) && !isInf(x.had.verb) && !x.with && caseOf(r) === 'NOM') {
        const by = c.after.find(y => t(y) === 'przez'), be = x.had.verb, when = tenseOf(be), are = lemma(be) === 'być';
        // Jesteś bardzo otwarta: frank. Najpiękniejsze jest to wykonane po polsku: "is" belongs to najpiękniejsze.
        const quality = are && (/^(podejrzany|opanowany|zrównoważony|oddany)$/.test(PL.norm(r.word || '')) || /^podejrzan|^(oddan|opanowan)/.test(w) || (/^(otwart|zamknięt)/.test(w) && /^[12]$/.test(person(be)[0] || '')));
        const theOne = words.indexOf(be) < i && /^(to|ten|ta|te|ci)$/.test(t(c.prev)) && caseOf(best(c.prev)) === 'NOM' && (t(c.prev) !== 'to' || c.before.slice(0, c.before.indexOf(be)).some(isAdj));
        if (!quality && !theOne) {
          tie(x, 'SEN:passive', !are ? `With *${quoted(be)}* it tells ${OUTCOME[when]}${by ? ', and *przez* says by whom' : ''}`
            : asp(wasDone(r) || r.word) === 'impf' ? `An imperfective verb with *${quoted(be)}*: ${LASTS[when]}` : `With *${quoted(be)}* it tells ${STATE[when]}`, [be, by]);
        }
      }
      if (x.asked === 'prep' && PL.norm(x.after || '') === 'przez' && isNoun(x) && !PL.is.time(r) && c.before.some(y => /^pp/.test(best(y).key || '') || wasDone(best(y)))) tie(x, 'SEN:passive', '*przez* says by whom it was done', [c.before.find(y => /^pp/.test(best(y).key || '') || wasDone(best(y)))]);

      // przed wyjściem, po przeczytaniu listu, dużo do zrobienia
      const before = x.asked === 'prep' && PL.norm(x.after || ''), act = action(r) || (/^(jedzenie|picie|pranie)$/.test(r.word) && /^(po|przed|podczas)$/.test(before));
      const wants = x.had.gov && x.had.gov.own.length, asker = words[i - 2], chief = t(asker) === 'się' ? words[i - 3] : asker;      // przyzwyczajać się do
      const itsOwn = (before === 'do' && r.word === 'czynić') || (chief && !/^(być|mieć|zostać|pozostać|pozostawać)$/.test(lemma(chief)) && (isVerb(best(chief)) || isAdj(chief) || /^vn/.test(best(chief).key || '') || PL.asksOf(lemma(chief)).includes(`${before} GEN`)));      // but: mam coś do powiedzenia, dom jest do kupienia
      if (act && /^(na|za)$/.test(before) && asker && [asker, words[i - 3]].some(y => y && FOR_IT.test(lemma(y)))) tie(x, 'SEN:vn', `*${before}* and the noun of an action: “for …ing”`);
      else if (act && before === 'do' && !wants && t(asker) === 'nie') tie(x, 'SEN:vn', '*nie do* and the noun of an action: not to be done, un…able');
      else if (act && before === 'do' && !wants && asker && !asker.breaks && !itsOwn) tie(x, 'SEN:vn', '*do* and the noun of an action: to do, to be done');
      else if (act && AFTER[before] && !(before === 'przed' && (wants || r.word === 'wejście'))) tie(x, 'SEN:vn', `*${before}* and the noun of an action: “${AFTER[before]} …ing”${/^(po|przed)$/.test(before) ? `, or a whole sentence with “${AFTER[before]}”` : ''}`);
      // czytanie książki: the reading of the book
      if (isNoun(x) && x.asked === 'of' && c.prev && caseOf(r) === 'GEN' && !isPerson(x)) {
        const V = action(best(c.prev));
        if (V && V !== true && PL.takesObject(V)) tie(x, 'SEN:vn', `What would be the object of *${V}* stands in the genitive after the noun *${c.prev.t.toLowerCase()}*`, [c.prev]);
      }

      // odszedł od okna
      if (r.kind === 'prep' && !x.joint) { const s = saidTwice(x, c); if (s) tie(x, s.rule, s.why, [x.had.verb]); }

      // Idąc do pracy, kupiłem gazetę.
      if (r.key === 'ap') {
        const phrase = setPhrase(words, i), V = mainVerb(c), not = t(c.prev) === 'nie', S = V && /^(patrząc|spoglądając)$/.test(w) ? subjectOf(words, V) : null;
        const thing = S && isNoun(S) && known(S) && !isPerson(S) && !/^m[12]$/.test((PL.LEX[best(S).word] || {}).g);
        if (!(t(c.next) === 'nie' && w === 'chcąc') && !(not && w === 'chcąc' && t(words[i - 2]) === 'chcąc')) {
          tie(x, 'SEN:ac', phrase ? `*${phrase}* is a set phrase: it goes with the speaker, whoever the sentence is about`
            : thing ? `Loosely hung on: it isn’t *${S.t}* that looks, but somebody who isn’t named. Careful Polish avoids that`
              : `${not ? 'With *nie* it is “not …ing, without …ing”. ' : ''}${V ? `The subject of *${quoted(V)}*` : 'The same person'} does both things at the same time`, phrase ? [] : [thing ? S : V]);
        }
      }
    });

    // Tort zjadł Marek: what is new comes last. Na stole leży książka: a book, not the book.
    words.forEach((V, i) => {
      if (!finite(best(V)) || V.moved || V.mark === '?') return;
      const c = around(words, i), last = c.after[c.after.length - 1], S = last && isNoun(last) && caseOf(best(last)) === 'NOM' && !last.had.gov ? last : null;
      if (!S || c.later.length || !c.before.length || c.after.length > 3 || !c.after.slice(0, -1).every(y => isAdj(y) || /^(mi|ci|mu|nam|wam|im|się|jej|go|ją|jego|ich|mój|moja|moje|twój|twoja)$/.test(t(y)))) return;
      if (c.before.some(y => !y.had.gov && caseOf(best(y)) === 'NOM' && (isNoun(y) || best(y).pos === 'pron'))) return;
      const O = c.before.find(y => isNoun(y) && !y.had.gov && caseOf(best(y)) === 'ACC' && y.asked !== 'time' && !PL.is.time(best(y)));
      const place = c.before.find(y => isNoun(y) && y.had.gov && y.asked === 'prep' && !PL.is.time(best(y)) && /^(w|we|na|pod|nad|za|obok|koło|przy|u|między|przed|z|do|przez)$/.test(PL.norm(y.after || '')));
      if (/^(być|znaczyć|oznaczać|stanowić|przypominać)$/.test(lemma(V)) && O) return;      // wyraz 'chat' znaczy 'kot'
      if (S.readings.some(r => r.kind === 'little' || r.key === 'adv') || /^(księżyc|słońce|koniec|początek|środek)$/.test(lemma(S))) return;
      if (O && PL.takesObject(lemma(V)) && c.before.length < 4) tie(S, 'SEN:order', `It comes last because it is the news here: *${O.t}* was the topic already, and this is the subject`, [O]);
      else if (place && LIES.test(lemma(V)) && known(S) && c.after.length === 1 && c.before.length < 4) tie(S, 'SEN:the', `It comes last because it is new here. English would not say “the ${/^pl/.test(slot(best(S))) ? '…s' : '…'}”`, [place]);
    });
  }

  Object.assign(PL, { relate, joints, misfit, isPerson });
})();
