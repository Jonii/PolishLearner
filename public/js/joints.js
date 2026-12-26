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
   Adds to PL: relate(), joints()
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
  const WOMEN = /^(kobieta|dziewczyna|dziewczynka|matka|mama|babcia|babka|siostra|córka|żona|ciocia|ciotka|pani|panna|osoba|narzeczona|wdowa|królowa|księżniczka|teściowa|synowa|wnuczka|bratowa|gospodyni|sprzedawczyni|mistrzyni|dziecko|niemowlę|ludzie|dzieci|rodzeństwo|gwiazda)$/;

  function isPerson(x) {
    const r = best(x), w = r.word || '', L = PL.LEX[w] || {};
    if (L.g === 'm1' || WOMEN.test(w) || x.name) return true;
    if (L.g === 'f') return /^\p{Lu}.*a$/u.test(w) ? /name/.test(L.m || '') : (PL.MEMBER[w] || []).some(m => m.rules.includes('SFX:fem'));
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

  const HOLDS = /^(to|tego|temu|tym)$/, FOR = /^(że|czy|co|kto|jak|gdzie|kiedy|ile|dlaczego|skąd|dokąd|czego|czemu|czym|kogo|komu|kim|(że|a)by(m|ś|śmy|ście)?)$/;
  const KNOWS = /^(wiedzieć|(za|s)?pytać|(po)?wiedzieć|sprawdz(ić|ać)|(z)?decydować|wybrać|wybierać|zgadnąć|zgadywać|(za)?pamiętać|pokazać|ciekaw(y)?)$/;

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
      const at = i > 0 && !x.breaks && best(words[i - 1]).kind === 'prep' ? i - 1 : i;
      if (!at || !words[at].breaks || words[at].anew || (x.with && isNoun(x.with))) return;      // Który autobus …?, and: nie wiem, która sukienka
      const before = words.slice(0, at), from = before.length - 1 - [...before].reverse().findIndex(y => y.anew);
      if (isVerb(best(words[at - 1])) && before.slice(from).some(y => isVerb(best(y)) && KNOWS.test(lemma(y)))) return;      // Nie wiem, który wybrać.
      const end = words.findIndex((y, k) => k > i && y.breaks), rest = words.slice(i + 1, end < 0 ? undefined : end);
      const V = rest.find(y => finite(best(y)) || best(y).key === 'imps') || rest.find(isInf), found = nounFor(mine, words, at, V);
      if (!found) return;
      const fit = mine.filter(r => agrees(r, found.want)), has = c => fit.some(r => caseOf(r) === c);
      const w = V ? lemma(V) : '', own = V && rest.some(y => t(y) === 'się') ? `${w} się` : w;
      const asks = V ? PL.asksOf(own).length ? PL.asksOf(own) : PL.asksOf(w) : [];
      const denied = V && t(words[words.indexOf(V) - 1]) === 'nie', takes = V && !!w && PL.takesObject(w) && own === w;
      const free = rest.filter(y => !y.had.gov && (isNoun(y) || best(y).pos === 'pron')), object = free.find(y => caseOf(best(y)) === (denied ? 'GEN' : 'ACC') && y !== rest[0]);
      const n = rest.find((y, k) => isNoun(y) && rest.slice(0, k).every(isAdj)), gov = x.had.gov;

      // Kobieta, której syn …; człowiek, o którego synu mówiłem: whose
      let whose = null;
      if (n && has('GEN')) {
        if (gov) whose = gov.cases.includes(caseOf(best(n))) && (caseOf(best(n)) === 'GEN' || !fit.some(r => gov.cases.includes(caseOf(r)))) ? n : null;
        else if (caseOf(best(n)) === 'DAT' && !asks.includes('DAT')) whose = null;      // rzeczy, których kotom nie wolno
        else whose = asks.includes('GEN') || (denied && takes && !object) || (has('ACC') && takes && !object) || (has('DAT') && asks.includes('DAT')) ? null : n;
      }
      const other = free.find(y => caseOf(best(y)) === 'NOM' && !y.readings.some(r => r.word === best(y).word && caseOf(r) === 'ACC'));      // somebody else is the subject
      const c = whose ? 'GEN' : gov ? gov.cases.find(k => gov.own.includes(k) && has(k)) || gov.cases.find(k => caseOf(best(x)) === k && has(k)) || gov.cases.find(has)
        : ['DAT', 'INS', 'GEN'].find(k => asks.includes(k) && has(k) && !(has('NOM') && couldDo(V, found.want)))
          || (has('NOM') && (!V || (couldDo(V, found.want) && !(other && takes && !object && has('ACC')))) ? 'NOM' : denied && takes && has('GEN') ? 'GEN' : ['ACC', 'DAT', 'GEN', 'NOM', 'INS', 'LOC'].find(has));      // osoba, której dałem słownik
      const pick = fit.find(r => caseOf(r) === c) || fit[0];
      if (!pick) return;
      pick.score = best(x).score + 10;
      x.readings.sort((a, b) => b.score - a.score);
      x.stands = { ...found, whose };
      const who = isPerson(found.to[0]), either = !who && best(found.to[0]).pos === 'adj';      // ten, który
      x.root = whose ? 'whose' : `${who || either ? (c === 'NOM' ? 'who' : 'whom') : ''}${either ? ', ' : ''}${who ? '' : 'which'}`;
      if (whose) Object.assign(x, { asked: 'of', after: null, eg: 'of' });
    });
  }

  /* ── swój: whose? ── */

  const asp = w => { if (!PL.LEX[w]) PL.meet(w); return (PL.LEX[w] || {}).asp; };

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

  const SAID = /^(powiedzieć|mówić|myśleć|pomyśleć|wiedzieć|sądzić|twierdzić|stwierdzić|uważać|obieca(ć|ywać)|(za|s)?pytać|widzieć|zobaczyć|zauważyć|(u)?słyszeć|(po)?czuć|(na)?pisać|odpowied(zieć|ać)|odpowiadać|(za)?dzwonić|przypomnieć|wyjaśnić|dowiedzieć|zapomnieć|pamiętać|okazać|(z)?rozumieć|wydawać|wierzyć|ogłosić|poinformować)$/;
  const NOBODY = /^(trzeba|można|warto|widać|słychać)$/;
  const ONCE = { zanim: 'before', dopóki: 'as long as', odkąd: 'ever since', aż: 'until', gdy: 'when', kiedy: 'when' };
  const LIES = /^(być|leżeć|stać|siedzieć|wisieć|rosnąć|mieszkać|żyć|znajdować|wejść|wchodzić|wyjść|wyjechać|przyjść|przyjechać|przylecieć|podejść|wybiec|wbiec|pojawić|zjawić|stanąć|płynąć|jechać|iść|spać)$/;
  const known = x => (PL.LEX[best(x).word] || {}).pos === 'noun' && !/^\p{Lu}/u.test(best(x).word);

  function joints(words) {
    const tie = (x, rule, why, to = []) => { if (x && !x.joint) x.joint = { rule, why, to: to.filter(Boolean) }; };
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
        if (V && /^past/.test(best(V).key) && !V.moved && SAID.test(lemma(V))) {
          const later = /^fut/.test(r.key) || asp(r.word) === 'pf';
          tie(x, 'SEN:said', `It keeps the tense it was ${/^(widzieć|zobaczyć|zauważyć|(u)?słyszeć|(po)?czuć|wiedzieć|myśleć|pomyśleć|sądzić|pamiętać|okazać|(z)?rozumieć|wydawać|wierzyć|uważać|dowiedzieć|zapomnieć)$/.test(lemma(V)) ? 'thought' : 'said'} in. English mostly moves it back and says “${later ? 'would' : 'was, did'}”`, [V]);
        }
      }
      if (w === 'niech') {
        const V = c.after.find(y => finite(best(y))), you = c.clause.find(y => /^(pan|pani|państwo)$/.test(lemma(y)) && caseOf(best(y)) === 'NOM' && /^you/.test(best(y).m || ''));
        const S = c.after.find(y => isNoun(y) && caseOf(best(y)) === 'NOM' && !y.had.gov);
        if (V) tie(x, 'SEN:niech', you ? `This is how you ask somebody you call *${you.t.toLowerCase()}*: *niech* and the “he, she” or “they” form` : person(V)[0] === '1' ? 'With “I” it asks for a moment: let me …' : `It is about somebody who is not “you”: let ${S ? `*${S.t}*` : person(V)[1] === 'pl' ? 'them' : 'him, her, it'} …`, [V]);
      }
      if (NOBODY.test(w) || (/^(wolno|wypada|należy)$/.test(w) && (c.clause.some(isInf) || t(c.prev) === 'nie'))) {
        const inf = c.after.find(isInf), when = c.clause.find(y => /^(było|będzie|byłoby)$/.test(t(y)));
        const whom = /^(wolno|wypada)$/.test(w) && c.clause.find(y => caseOf(best(y)) === 'DAT' && !y.had.gov);
        if (inf || /^(widać|słychać)$/.test(w)) tie(x, 'SEN:trzeba', `Nobody is the subject here${when ? `, and *${when.t.toLowerCase()}* says the time` : ''}${whom ? `. Whom it is about is in the dative: *${whom.t}*` : ''}`, [inf, when]);
      }
      if (/^(da|dało)$/.test(w) && r.word === 'dać' && c.clause.some(y => t(y) === 'się') && c.clause.some(isInf)) tie(x, 'SEN:trzeba', '*da się* with an infinitive: it can be done', [c.clause.find(isInf)]);

      // than, the … the, more and more
      if (w === 'niż') tie(x, 'SEN:than', '*niż* changes nothing: a word after it keeps the case of what it is compared with', [[...c.earlier, ...c.before].reverse().find(more)]);
      else if (r.kind === 'prep' && r.m === 'than') tie(x, 'SEN:than', `After a comparative *${w}* is “than”, with the genitive`, [c.prev]);
      else if (w === 'coraz' && c.next) tie(x, 'SEN:than', 'With a comparative: more and more', [c.next]);
      else if (/^(im|tym)$/.test(w) && r.kind === 'little' && r.m === 'the') {
        const other = sentence(c).find(y => y !== x && /^(im|tym)$/.test(t(y)) && best(y).m === 'the');
        if (other) tie(x, 'SEN:than', '*im … tym …* with two comparatives: the more, the better', [other]);
      } else if (w === 'jak' && most(c.next)) tie(x, 'SEN:than', '*jak* before a superlative: as … as possible', [c.next]);

      // ani … ani, albo … albo
      const twin = re => sentence(c).filter(y => re.test(t(y)));
      if (/^(ani|albo|raz)$/.test(w)) {
        const all = twin(new RegExp(`^${w}$`)).filter(y => w !== 'raz' || y.breaks || y.anew);
        if (all.length > 1 && all.includes(x)) tie(x, 'SEN:pairs', { ani: '*ani … ani*: neither … nor, and the verb is denied as well', albo: '*albo … albo*: either … or', raz: '*raz … raz*: one moment … the next' }[w], all.filter(y => y !== x));
      }
      if (w === 'zarówno') tie(x, 'SEN:pairs', '*zarówno … jak i*: both … and', twin(/^jak$/));
      if (w === 'tylko' && t(c.prev) === 'nie') { const but = c.later.find(y => /^(ale|lecz)$/.test(t(y))); if (but) { tie(x, 'SEN:pairs', '*nie tylko … ale*: not only … but', [but]); tie(but, 'SEN:pairs', '*nie tylko … ale*: not only … but', [x]); } }

      // and, but
      if (w === 'a' && r.kind === 'little' && c.opens && !x.starts && c.next) {
        const V = c.after.find(y => finite(best(y))), asked = c.earlier.some(y => /^imp/.test(best(y).key || ''));
        tie(x, 'SEN:and', t(c.next) === 'nie' ? '*a nie*: and not' : asked && V && (/^fut/.test(best(V).key) || asp(lemma(V)) === 'pf') ? 'Do this, *a* that will follow' : '*a* sets two things side by side: and, while', []);
      }
      if (/^(tylko|lecz)$/.test(w) && c.opens && c.earlier.some(y => t(y) === 'nie')) { r.m = 'but'; tie(x, 'SEN:and', `*nie … ${w} …*: not this but that`, [[...c.earlier].reverse().find(y => t(y) === 'nie')]); }

      // when, before, until
      if (ONCE[w] && c.opens && (w !== 'aż' || i) && !(x.mark === '?' && c.first) && c.clause.some(y => finite(best(y)))) {
        const V = c.after.find(y => finite(best(y))), later = /^(fut|pres)/.test(best(V).key) && (best(V).word === 'być' ? /^fut/.test(best(V).key) : /^fut/.test(best(V).key) || asp(best(V).word) === 'pf'), back = c.earlier.some(y => /^past/.test(best(y).key || ''));
        const asked = c.earlier.length && KNOWS.test(lemma([...c.earlier].reverse().find(y => isVerb(best(y))) || c.earlier[0])) && w === 'kiedy';
        const not = w === 'dopóki' && c.after.slice(0, 5).some(y => t(y) === 'nie');
        if (not) r.m = 'until';
        if (!asked && (later || !/^(gdy|kiedy)$/.test(w))) tie(x, 'SEN:when', not ? `*dopóki nie*: until. The *nie* denies nothing here` : later ? `Still to come${back ? ' at that moment' : ''}, so *${V.t}* is in the future, where English has a ${back ? 'past' : 'present'}` : `*${w}*: ${ONCE[w]}`, [V]);
      }

      // żeby, gdyby, jeśli
      if (/^(że|a)by(m|ś|śmy|ście)?$/.test(w) && c.next) {
        const V = c.after.find(y => /^past/.test(best(y).key || '')), inf = !V && c.after.find(isInf), end = /by(m|ś|śmy|ście)$/.exec(w);
        if (V) tie(x, 'SEN:zeby', `Somebody ${c.i && c.earlier.some(y => finite(best(y))) ? 'else ' : ''}is to do it, so the form in *-ł* follows${end ? `. The *${end[1]}* says who: ${{ m: 'I', ś: 'you', śmy: 'we', ście: 'you' }[end[1]]}` : ''}`, [V]);
        else if (inf) tie(x, 'SEN:zeby', 'Nobody else comes in, so the infinitive is enough: to, in order to', [inf]);
      }
      if (/^(gdyby|jakby)(m|ś|śmy|ście)?$/.test(w)) tie(x, 'SEN:gdyby', /^gdy/.test(w) ? 'It is not so, or hardly: hence *by*, here and in the other half' : 'As if it were so', [c.after.find(y => y.moved)]);
      if (/^(jeśli|jeżeli)$/.test(w)) { const V = c.after.find(y => finite(best(y))); if (V) tie(x, 'SEN:gdyby', /^fut/.test(best(V).key) || (/^pres/.test(best(V).key) && asp(best(V).word) === 'pf') ? `It may well happen, so nothing here is “would”. It is still to come: *${V.t}* is in the future` : 'It may well be so, and nothing here is “would”', [V]); }

      // został zamknięty, jest zamknięty
      if (/^pp/.test(r.key || '') && x.had.verb && /^(być|zostać|zostawać)$/.test(lemma(x.had.verb)) && !isInf(x.had.verb) && !x.with && caseOf(r) === 'NOM') {
        const by = c.after.find(y => t(y) === 'przez'), be = x.had.verb.t;
        tie(x, 'SEN:passive', lemma(x.had.verb) !== 'być' ? `With *${be}* it tells what was done${by ? ', and *przez* says by whom' : ''}`
          : asp(r.word) === 'impf' ? `An imperfective verb with *${be}*: it is going on, or it is so in general` : `With *${be}* it tells how things are, not what happened`, [x.had.verb, by]);
      }
      // przed wyjściem, po przeczytaniu listu
      if (x.asked === 'prep' && /^(po|przed|przez|bez|podczas|od|zamiast)$/.test(PL.norm(x.after || '')) && r.word !== 'życie' && (/^vn/.test(r.key || '') || (PL.MEMBER[r.word] || []).some(m => m.rules.includes('NOM:vn') && /ing\b/.test(m.m)))) {
        const en = { po: 'after', przed: 'before', przez: 'by', bez: 'without', podczas: 'while', od: 'from', zamiast: 'instead of' }[PL.norm(x.after)];
        tie(x, 'SEN:vn', `*${PL.norm(x.after)}* and the noun of an action: “${en} …ing”${/^(po|przed)$/.test(PL.norm(x.after)) ? `, or a whole sentence with “${en}”` : ''}`, []);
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
      if (S.readings.some(r => r.kind === 'little' || r.key === 'adv') || /^(księżyc|słońce|koniec|początek|środek)$/.test(lemma(S))) return;
      if (O && PL.takesObject(lemma(V)) && c.before.length < 4) tie(S, 'SEN:order', `It comes last because it is the news here: *${O.t}* was the topic already, and this is who or what did it`, [O]);
      else if (place && LIES.test(lemma(V)) && known(S) && c.after.length === 1 && c.before.length < 4) tie(S, 'SEN:the', `It comes last because it is new here. English would not say “the ${/^pl/.test(slot(best(S))) ? '…s' : '…'}”`, [place]);
    });
  }

  Object.assign(PL, { relate, joints });
})();
