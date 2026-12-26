/* ═══════════════════════════════════════════════════════════════
   proof.js — What cannot be right in a Polish text

     PL.proof(PL.analyze('Idę do sklep.'))
       → [{ x, kind: 'case', want: ['GEN'], now: ['sklepu'], why: 'After *do* comes the genitive', rule: 'GEN:do-z-od' }]

   Every form of every word is in the site's own tables, so a word
   whose forms all fail what its neighbours ask for is a mistake:
     case     sklep after do, praca after szukać, czas after nie mam
     agree    nowy before książka
     which    który after książka, którego widziałem after film
     person   idzie after ja, poszedł after Ania
     count    koty after pięć, dwa before siostry, czekały after pięć osób
     sound    w wtorek for we wtorek
     place    Jak nazywasz się? for Jak się nazywasz?
     letter   zólty for żółty
   It speaks up only when nothing the word could be would fit. Much
   goes unnoticed that way, but a learner is never told that good
   Polish is wrong; the tests hold it to that on every sentence of
   the site.

   Depends on: PL (core.js, morph.js, compile.js, analyze.js, why.js)
   Adds to PL: proof(), sieLast(), whoIs()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { norm, CASE_NAME } = PL;
  const is = PL.is, caseOf = is.caseOf;
  const bare = w => (w || '').replace(/ się$/, '');
  const cell = r => r.slot || r.key || '';
  const capital = x => /^\p{Lu}/u.test(x.t);
  const list = (words, join = 'or') => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} ${join} ${words[words.length - 1]}`);

  /* ── What a word could be ── */

  // All it could be; a small letter rules out the names (idzie is no form of Ida). An adjective that has found its
  // noun is one: dobra praca has nothing to do with dobro.
  const paired = x => x.readings[0].pos === 'adj' && x.readings[0].paired;
  const could = x => { const l = x.readings.filter(r => (capital(x) || !/^\p{Lu}/u.test(r.word || '')) && (r.pos !== 'noun' || !paired(x))); return l.length ? l : x.readings; };
  // Is it certain what the word is? A rare form (mango, the vocative of manga), or a name in small letters, is more likely a word I lack.
  const sure = x => x.readings.every(r => r.sure && !r.typed) && (capital(x) || could(x).some(r => !/^\p{Lu}/u.test(r.word || ''))) && !could(x).every(r => is.nominal(r) && caseOf(r) === 'VOC');
  const onlyNominal = x => sure(x) && could(x).every(r => is.nominal(r) && CASE_NAME[caseOf(r)]);
  const onlyNoun = x => onlyNominal(x) && could(x).every(r => r.pos === 'noun' && PL.LEX[r.word]);
  // A verb's table has only the first form of czytanie or czytany; it serves as an accusative too.
  const casesOf = r => (/^(vn|pp|pa)$/.test(r.key) ? ['NOM', 'ACC', 'VOC'] : [caseOf(r)]);
  const cases = x => new Set(could(x).flatMap(casesOf));
  const none = (x, wanted) => !wanted.some(c => cases(x).has(c));
  const only = (x, allowed) => [...cases(x)].every(c => allowed.includes(c));

  // Gender and number of a noun as the adjective beside it shows them: 'f', 'v' …
  const slotOf = n => { const { g } = PL.LEX[n.word]; return cell(n).startsWith('sg') ? { m1: 'm', m2: 'm', m3: 'm', f: 'f' }[g] || 'n' : g === 'm1' ? 'v' : 'p'; };
  const matches = (a, n) => { const [s, c] = cell(a).split('.'); return s === slotOf(n) && (c === caseOf(n) || (c === 'NOM' && caseOf(n) === 'VOC')); };

  // The same word in another case: sklep → ['sklepu']. An adjective takes the gender from the noun after it.
  function inCase(x, c, N) {
    const r = x.readings[0], L = PL.LEX[bare(r.word)];
    if (!L) return [];
    const slots = r.pos === 'noun' ? [cell(r).split('.')[0]] : r.pos !== 'adj' ? [] : N && onlyNoun(N) ? [slotOf(N.readings[0])] : [...new Set(could(x).map(y => cell(y).split('.')[0]))];
    const prefix = /^(vn|pp|pa)\./.test(r.key || '') ? `${r.key.split('.')[0]}.` : '';
    const keys = slots.length ? slots.map(s => `${prefix}${s}.${c}`) : [c];
    return [...new Set(keys.flatMap(k => (r.pos === 'adj' ? (L.forms[k] || []).slice(0, 1) : L.forms[k] || [])))].slice(0, 2);      // twoją, not twą
  }

  // Is this adjective made from a verb? Those bring words of their own along: ludzie piszący listy.
  function fromVerb(r) {
    if (/^(pp|pa)/.test(r.key || '')) return true;
    const m = PL.wordRow(r.word) || (PL.MEMBER[r.word] || [])[0];
    return /(ący|[aeoę][nt]y|ły)$/.test(r.word) && !!m && /ć$|c$|ć się$/.test(m.from || '');
  }

  /* ── The checks ──
     Each gets a word, its place among the words of the text, and returns a finding or null. */

  // What may stand between a preposition and its noun besides adjectives: w bardzo dużym domu.
  const DEGREE = /^(bardzo|tak|dość|dosyć|całkiem|zupełnie|prawie|zbyt|niezbyt|nie|coraz|ponad|około|jeszcze|też|tylko)$/;
  const TIME = /^(sekunda|minuta|minutka|godzina|godzinka|dzień|noc|tydzień|miesiąc|rok|lata|chwila|chwilka|chwileczka|moment|momencik|raz|kwadrans|doba|wieczór|ranek|poranek|wiek|poniedziałek|wtorek|środa|czwartek|piątek|sobota|niedziela|weekend|kilometr|metr|złoty|euro|kilo|kilogram|litr|procent|krok|styczeń|luty|marzec|kwiecień|maj|czerwiec|lipiec|sierpień|wrzesień|październik|listopad|grudzień|wiosna|lato|jesień|zima)$/;
  const measures = x => could(x).some(r => TIME.test(r.word));
  // They point and ask, join clauses, or stand by themselves: no telling what they belong to.
  const LOOSE = /^(ten|to|tamten|taki|jaki|który|czyj|sam|jeden|co|kto|cokolwiek|ktokolwiek|nic|wszystko|wszystek|wszyscy|państwo|pan|pani|oba|obydwa|plus|minus)$/;
  const loose = x => could(x).some(r => LOOSE.test(r.word));
  // Right before a noun they belong to it after all: ten książka, taki pogoda, Jaki książka …?
  const points = x => !/^(tam)?(to|tego|temu|tym)$/.test(norm(x.t)) && could(x).every(r => /^(ten|tamten|taki)$/.test(r.word) || (x.starts && r.word === 'jaki'));

  // The cases a preposition can want here. With w and na it depends on the verb: mieszkać w domu, jechać w góry.
  const STAYS = { w: /^(mieszkać|zamieszkać|być|siedzieć|leżeć|spać|pracować|studiować|żyć|przebywać|znajdować się|urodzić się)$/, na: /^(mieszkać|zamieszkać|siedzieć|leżeć|znajdować się)$/ };
  const WAY = /^(sposób|strona|kierunek|raz|nieskończoność|zachód|wschód|północ|południe|kratka|krata|pasek|pas|kropka|groszek|plama|kwiat|kwiatek|prążek|łata|wzór|miara)$/;      // koszula jest w kratkę
  function casesAfter(x, i, words) {
    const { gov, verb } = x.had, k = gov.word.replace(/^we$/, 'w'), name = verb && verb.readings[0].sure ? PL.dictionaryForm(verb) : '';
    if (gov.own.length) return gov.own;
    if (!STAYS[k] || !STAYS[k].test(name) || [x, words[i + 1]].some(y => y && (measures(y) || could(y).some(r => WAY.test(r.word))))) return gov.cases;
    // dobry w tenisa, zamieszany w coś: there the adjective wants it, not the verb
    let j = i - 1;
    while (j > 0 && norm(words[j].t) !== gov.word) j--;
    for (let m = j - 1; m >= 0 && !words[m + 1].breaks; m--) if (words[m].readings[0].pos === 'adj' && (!words[m].with || fromVerb(words[m].readings[0]))) return gov.cases;
    return ['LOC'];
  }

  // Of several, the one most likely meant: w and na with the accusative where something moves. Otherwise they are all named.
  function likelyAfter(x, i, words) {
    const { gov, verb } = x.had, cs = casesAfter(x, i, words);
    return cs.length > 1 && !gov.own.length && /^(we?|na)$/.test(gov.word) && verb && PL.isMotion(verb.readings[0].word) ? ['ACC'] : cs;
  }

  function afterPreposition(x, i, words) {
    const { gov } = x.had;
    if (!gov || !onlyNominal(x) || is.counts(x.readings[0])) return null;
    const allowed = [...new Set([...casesAfter(x, i, words), ...(gov.own.length ? gov.cases : [])])];
    if (!none(x, allowed)) return null;
    if (PL.LITTLE[gov.word] || x.era) return null;                                                                   // stojący wokół ludzie: an adverb; za komunizmu
    if (/^(tysiąc|milion)/.test(norm(x.t)) && next(words, i) && words[i + 1].readings.some(r => is.counts(r) || FREE.test(r.word))) return null;      // w tysiąc dziewięćset osiemdziesiątym roku
    if (capital(x) && !(could(x).every(r => /^\p{Lu}/u.test(r.word)) && !(next(words, i) && capital(words[i + 1])))) return null;      // names of my own only: w Warszawa
    let j = i - 1;
    for (; norm(words[j].t) !== gov.word; j--) {
      const y = words[j];
      if (DEGREE.test(norm(y.t)) || (norm(y.t) === 'jak' && /^naj/.test(norm(words[j + 1].t)))) continue;
      // It has to be an adjective or a number, and none that brings a noun of its own: na nieświadomego | konfliktu.
      if (!is.passes(y.readings[0]) || !y.readings[0].sure || FREE.test(y.readings[0].word) || fromVerb(y.readings[0]) || measures(x)) return null;
      // What stands between is in order. Then only a noun it could go with was meant to follow it: not ku temu | dobre powody.
      const fine = y.readings.filter(a => allowed.includes(caseOf(a)));
      if (fine.length && (loose(y) || LANGUAGE.test(y.readings[0].word) || !onlyNoun(x) || !could(x).some(n => fine.some(a => cell(a).split('.')[0] === slotOf(n))))) return null;
    }
    if (norm(words[i - 1].t) === 'to') return null;                                                                    // Nie jesteś w to dobry.
    if (/^we?$/.test(gov.word) && /^((za|wy|prze)?gra|dobry$)/.test(gov.name) && cases(x).has('GEN')) return null;            // grać w kosza, w berka
    if (gov.word === 'zamiast' && !only(x, ['NOM', 'ACC', 'VOC'])) return null;                                        // Pisze ołówkiem zamiast długopisem.
    const N = next(words, i) ? words[i + 1] : null;
    if (N && /^(pana|pani|państwa)$/.test(norm(x.t)) && allowed.some(c => cases(N).has(c))) return null;                  // w państwa grupie: whose
    if (N && !onlyNoun(x) && onlyNoun(N) && allowed.some(c => cases(N).has(c)) && adjective(x, i, words)) return null;      // Na twoja brzydotę: its noun knows better
    if (gov.word === 'po' && /emu$/.test(norm(x.t))) return null;                                                     // po swojemu
    if (gov.word === 'za' && words.slice(Math.max(0, j - 3), j).some(y => /^co(ś|kolwiek)?$|^cóż$/.test(norm(y.t)))) return null;      // Co to za dom?
    if (gov.word === 'o' && words[j].starts && cases(x).has('NOM')) return null;                                       // O cholera!
    if (gov.word === 'ze' && cases(x).has('NOM')) return { x: words[j], kind: 'letter', now: ['że'], why: 'Its Polish letters are missing', rule: null };      // ze ona
    const want = likelyAfter(x, i, words);
    const meaning = c => (want.length > 1 ? ` (${PL.gloss1((PL.PREP[gov.word] || {})[c] || '')})` : '');
    return { kind: 'case', want, by: gov.word, why: `After *${gov.word}* comes the ${list(want.map(c => CASE_NAME[c] + meaning(c)))}`, rule: PL.prepRule(gov.word, want[0]) };
  }

  // Both somebody and something: Kupiłem przewodnik.
  const EITHER = /^(przewodnik|pilot|informator|organizator)$/;
  const LINK = /^(jak|jako|jakby|niż|to|i|a|oraz|lub|albo|ale|lecz|czy|że|iż|ani|tylko|także|też|co|jest|skąd|gdzie|dokąd|kiedy|dlaczego|czemu|ile|gdy|gdyby|bo|ponieważ|więc|aby|żeby|by|nie|zanim|dopóki|chociaż|choć|jeśli|jeżeli|niech)$/;
  const mine = v => /^(pres|past|fut|cond|imp)\.[12]/.test(v.key || '');      // I, you, we: a noun beside it is no subject
  // Verbs whose subject likes to come after them: Podoba mi się ta książka, Skończyła się wojna.
  const LATER = /^(odpowiadać|odpowiedzieć|pachnieć|śmierdzieć|smakować|zasmakować|grozić|zagrozić|zagrażać|służyć|posłużyć|brakować|zabraknąć|(wy)?starcz(ać|yć)|dotyczyć|dolegać|przysługiwać|wybuch(ać|nąć)|(za|s)?kończyć się|(s)?podobać się|przyda(wa)?ć się|uda(wa)?ć się|wyda(wa)?ć się|okaz(yw)?ać się|sta(wa)?ć się|zosta(wa)?ć|(przy)?śnić się|(przy)?zdarz(ać|yć) się|przydarzyć się|przytrafić się|opłac(ać|ić) się|należeć się|powodzić się)$/;
  // What two partners at once are: życzyć komuś czegoś
  const PART = { kogoś: ['ACC', 'whom'], komuś: ['DAT', 'whom'], coś: ['ACC', 'what'], czegoś: ['GEN', 'what'], czymś: ['INS', 'with what'] };
  // Going by something: Jadę autobusem. With another verb these are ordinary things.
  const VEHICLE = /^(autobus|tramwaj|trolejbus|pociąg|samochód|auto|taksówka|rower|motor|motocykl|skuter|hulajnoga|metro|kolejka|samolot|helikopter|statek|prom|łódź|łódka|kajak|winda|autokar|ciężarówka|bus|żaglówka|sanki)$/;

  function afterVerb(x, i, words) {
    const { verb, gov, asks, be, negated, many, ofNoun } = x.had;
    if (!verb || gov || many || !onlyNominal(x) || could(x).some(r => r.pos === 'pron') || measures(x) || capital(x)) return null;
    if (loose(x) && !(mine(verb.readings[0]) && could(x).every(r => /^pani?$/.test(r.word)))) return null;              // Nie zna pan …; but not: nie znam pan
    if (/^cał/.test(norm(x.t)) || /^cał/.test(norm(words[i - 1].t))) return null;                                       // cały czas, całą drogę
    // An adjective counts together with its noun: nie mam nowy samochód. By itself it may say how: nie zrób się gruby.
    if (!onlyNoun(x) && !(next(words, i) && onlyNoun(words[i + 1]) && !measures(words[i + 1]) && [...cases(words[i + 1])].some(c => cases(x).has(c)))) return null;
    const v = verb.readings[0], name = x.had.name || PL.dictionaryForm(verb), at = words.indexOf(verb), between = words.slice(at + 1, i);
    if (!v.sure || v.kind !== 'form' || (norm(x.t) === 'prawda' && !next(words, i))) return null;                        // Kłamiesz, prawda?
    if (between.some(y => !y.readings[0].sure || y.readings[0].kind === 'prep' || LINK.test(norm(y.t)))) return null;
    if (between.some(y => is.nominal(y.readings[0]) && caseOf(y.readings[0]) !== 'DAT' && !(y === words[i - 1] && is.passes(y.readings[0])))) return null;      // it has its object already
    const lead = i - 1 > at && words[i - 1].readings[0].pos === 'adj' ? words[i - 1] : null;
    if (lead && !(onlyNoun(x) && none(lead, wantedHere(x, i, words)) && none(x, wantedHere(x, i, words)))) return null;                    // the adjective before it says enough, unless both are wrong
    if (could(x).every(r => EITHER.test(r.word))) return null;
    const objects = ['ACC', 'VOC', ...(mine(v) ? ['NOM'] : [])], asked = asks.filter(c => CASE_NAME[c]);
    // Tu się łapie taksówkę: nobody in particular does it, and what it is done to stays the object
    if (/ się$/.test(name) && /\.3sg(\.n)?$/.test(v.key) && PL.takesObject(v.word) && only(x, ['ACC']) && !words.slice(0, i).some((y, k) => is.nominal(y.readings[0]) && caseOf(y.readings[0]) === 'NOM' && !words.slice(k + 1, i + 1).some(z => z.breaks))) return null;
    if (asked.length) {
      if ((LATER.test(name) && !mine(v)) || !only(x, objects) || !none(x, asked)) return null;
      // Whom it is done to stands there already: Życzę ci | szczęście
      const parts = (PL.frameOf(name) || '').split(' ').map(t => PART[t]).filter(Boolean), given = between.map(y => caseOf(y.readings[0]));
      const want = parts.length ? parts.filter(([c]) => !given.includes(c)) : asked.map(c => [c]);
      if (!want.length) return null;
      return { kind: 'case', want: want.map(([c]) => c), by: name, why: `*${name}* wants the ${list(want.map(([c, who]) => CASE_NAME[c] + (parts.length > 1 ? ` (${who})` : '')))}`, rule: `${(want.find(([c]) => c !== 'ACC') || want[0])[0]}:verbs` };
    }
    if (be) {
      return /^(pres|past|fut|cond)\.1/.test(v.key) && onlyNoun(x) && only(x, ['NOM', 'VOC']) ? { kind: 'case', want: ['INS'], by: 'być', why: 'What somebody is stands in the instrumental', rule: 'INS:byc' } : null;
    }
    if (/^(iść|jecha|jeździć|lecieć|lata|płyną|pływać|wraca|wróci|podróżować)|(jecha|jeżdża)ć$/.test(v.word) && could(x).every(r => VEHICLE.test(r.word)) && only(x, objects)) {
      return { kind: 'case', want: ['INS'], by: name, why: 'What you travel by stands in the instrumental', rule: 'INS:means' };
    }
    // Verbs with się, and those that nothing is done to, have no object: uśmiechać się, mieszkać.
    if (/ się$/.test(name) || !PL.takesObject(v.word) || /^(być|nazywać|mieć na)$/.test(name)) return null;
    if (negated) {
      const said = words.slice(Math.max(0, at - 2), at).map(y => norm(y.t));
      const denied = v.key !== 'inf' ? said[said.length - 1] === 'nie' : said[0] === 'nie' && is.verb(words[at - 1].readings[0]);
      return denied && only(x, objects) ? { kind: 'case', want: ['GEN'], by: 'nie', why: 'After *nie* the object turns into the genitive', rule: 'GEN:negation' } : null;
    }
    const both = onlyNoun(x) || (onlyNoun(words[i + 1]) && only(words[i + 1], ['NOM', 'VOC']));      // polska kuchnia: two nominatives
    if (/^(pres|past|fut|cond)\.1/.test(v.key) && both && only(x, ['NOM', 'VOC']) && !ofNoun) return { kind: 'case', want: ['ACC'], by: name, why: `The object of *${name}* stands in the accusative`, rule: /^m[12]$/.test((PL.LEX[bare(x.readings[0].word)] || {}).g) ? 'ACC:anim' : 'ACC:object' };
    return null;
  }

  const next = (words, i) => words[i + 1] && !words[i + 1].breaks;

  // nowy książka: no way for the two to stand in the same case, number and gender. Left out are adjectives
  // that bring something of their own (pełny wody) and those that stand alone (o szóstej).
  const FREE = /^(przydatny|pomocny|przychylny|bliższy|zadowolony|pełny|pełen|wart|warty|pewny|pewien|ciekawy|ciekaw|świadomy|świadom|godny|głodny|syty|podobny|równy|bliski|wolny|chory|winny|winien|dany|zdolny|gotowy|gotów|wierny|obcy|znany|drogi|miły|wdzięczny|posłuszny|bogaty|ubogi|pierwszy|drugi|trzeci|czwarty|piąty|szósty|siódmy|ósmy|dziewiąty|dziesiąty|.*nasty|.*dziesty|wspólny|przeciwny|właściwy|typowy|potrzebny|niezbędny|możliwy|dostępny|przyjazny|szczęśliwy|dumny)$/;
  const LANGUAGE = /^(polski|angielski|niemiecki|francuski|rosyjski|hiszpański|włoski|fiński|szwedzki|norweski|duński|czeski|słowacki|ukraiński|węgierski|portugalski|łaciński|grecki|turecki|arabski|japoński|chiński|koreański)$/;
  const ALONE = /^((inn|niektó|niejedn|poszczegó).*(i|ych|ym|ymi|rzy)|każdego|każdemu|żadnego|innego|innemu)$/;
  function adjective(x, i, words) {
    const N = words[i + 1], P = x.breaks ? null : words[i - 1];
    if (!next(words, i) || !sure(x) || (loose(x) && !points(x)) || !could(x).every(r => r.pos === 'adj' && PL.LEX[bare(r.word)] && r.key !== 'po') || !onlyNoun(N) || loose(N) || (x.had.be && !x.had.gov && caseOf(N.readings[0]) !== 'NOM') || capital(N) || N.digits) return null;
    if (could(x).some(r => FREE.test(r.word) || is.counts(r) || fromVerb(r))) return null;
    if (ALONE.test(norm(x.t)) || caseOf(N.readings[0]) === 'INS' && measures(N) || /^czasy$/.test(norm(N.t))) return null;      // inni autobusem; stare jesienią; ostatnimi czasy
    if (x.had.gov && LANGUAGE.test(x.readings[0].word)) return null;                                                    // w niemieckim: in German
    if (P && norm(P.t) === 'za' && norm(x.t) === 'złe') return null;                                                  // mieć komuś za złe
    if (/(ych|ym|ymi|ich|im|imi)$/.test(norm(x.t)) && ![...cases(N)].some(c => cases(x).has(c))) return null;             // wyślij znajomym zdjęcie: people
    // w dni szkolne wieczorami; sieci informacyjnej i komunikacyjnej świat …
    const after = P && /^(i|oraz|lub|albo|czy|ani)$/.test(norm(P.t)) && !P.breaks ? words[i - 2] : null;
    if (after && after.readings.some(a => a.pos === 'adj' && x.readings.some(b => cell(a) === cell(b)))) return null;
    if (P && P.readings.some(n => n.pos === 'noun' && PL.LEX[n.word] && x.readings.some(a => matches(a, n)))) return null;
    if (could(N).some(n => could(x).some(a => matches(a, n)))) return null;
    // Which of the two is wrong? The one that is not in the case the words before them ask for.
    const wanted = wantedHere(x, i, words), right = could(N).filter(r => wanted.includes(caseOf(r))), n = right[0] || N.readings[0];
    if (wanted.length && !right.length && could(x).some(a => wanted.includes(caseOf(a)) && [slotOf(n), slotOf(n) === 'p' ? 'v' : null].includes(cell(a).split('.')[0]))) return null;      // nowy samochodu: see matching()
    if (norm(x.t) === 'tą' && caseOf(n) === 'ACC') return { kind: 'agree', by: N.t, now: ['tę'], why: 'Written Polish has *tę* before an accusative; *tą* is common in speech', rule: 'ADJ:agree' };
    // na stary biuro: na takes the accusative too, so the noun may be right as it stands
    const asItIs = right.length || !wanted.length || (x.had.gov && x.had.gov.cases.includes(caseOf(n)) && !afterPreposition(N, i + 1, words));
    const c = asItIs ? caseOf(n) : wanted[0], key = `${slotOf(n)}.${c}`, L = PL.LEX[bare(x.readings[0].word)];
    return { kind: 'agree', by: N.t, noun: N, now: (L.forms[key] || []).slice(0, 1), why: `It has to match *${asItIs ? N.t : bare(N.readings[0].word)}*: ${PL.ADJ_SLOT_WORDS[key.split('.')[0]]}, ${CASE_NAME[c]}`, rule: 'ADJ:agree' };
  }

  // What the words before it ask for, where that is certain.
  function wantedHere(x, i, words) {
    const { gov, verb, asks, negated, be, many, ofNoun } = x.had;
    if (gov) return likelyAfter(x, i, words);
    if (!verb || many || ofNoun || be || !mine(verb.readings[0]) || !verb.readings[0].sure) return [];
    const asked = asks.filter(c => CASE_NAME[c]);
    return asked.length ? asked : [negated ? 'GEN' : 'ACC'];
  }

  // nową książka, nowy samochodu: the adjective is in order, the noun after it is not
  function matching(x, i, words) {
    const A = x.breaks ? null : words[i - 1], wanted = wantedHere(x, i, words);
    if (!A || !wanted.length || !onlyNoun(x) || loose(x) || capital(x) || measures(x) || !none(x, wanted) || loose(A) || !sure(A)) return null;
    if (x.had.gov && LANGUAGE.test(A.readings[0].word)) return null;
    if (!could(A).every(r => r.pos === 'adj' && PL.LEX[bare(r.word)] && r.key !== 'po' && !is.counts(r) && !FREE.test(r.word) && !fromVerb(r)) || ALONE.test(norm(A.t))) return null;
    if (could(x).some(n => could(A).some(a => matches(a, n)))) return null;
    const c = wanted.find(w => could(A).some(a => caseOf(a) === w));
    if (!c) return null;
    const right = could(A).filter(a => caseOf(a) === c).map(a => cell(a).split('.')[0]);
    if (!could(x).some(n => right.includes(slotOf(n)) || (right.includes('v') && slotOf(n) === 'p'))) return null;
    return { kind: 'agree', want: [c], by: A.t, why: `It has to match *${A.t}*: ${CASE_NAME[c]}`, rule: x.had.gov ? PL.prepRule(x.had.gov.word, c) : c === 'ACC' ? 'ACC:object' : c === 'GEN' && x.had.negated ? 'GEN:negation' : `${c}:verbs` };
  }

  /* ── The verb and who does it ── */

  const WHO = { ja: ['1sg'], ty: ['2sg'], my: ['1pl'], wy: ['2pl'], on: ['3sg', 'm'], ona: ['3sg', 'f'], ono: ['3sg', 'n'], oni: ['3pl', 'v'], one: ['3pl', 'p'] };
  const fits = (r, [who, g]) => { const [, p, sex] = (r.key || '').split('.'); return p === who && (!g || !sex || sex === g); };

  function person(x, i, words) {
    if (x.breaks || !sure(x) || !could(x).every(r => is.finite(r) && PL.LEX[r.word])) return null;
    let j = i - 1;
    while (j >= 0 && !words[j + 1].breaks && /^(nie|się|już|też|zawsze|nigdy|często|teraz|bardzo|jeszcze|dziś|dzisiaj|jutro|wczoraj)$/.test(norm(words[j].t))) j--;
    if (j < 0 || words[j + 1].breaks) return null;
    // the rest of the clause: mój kolega i ja; gdzieś ty był (the person sits on another word)
    const S = words[j], before = [];
    for (let k = j; k > 0 && !words[k].breaks; k--) before.push(norm(words[k - 1].t));
    if (before.some(w => /^(i|a|oraz|lub|albo|z|ze|ani|czy|niż|jak|jako|to|co|plus|gdyby)$/.test(w))) return null;
    const p = norm(S.t), r = x.readings[0], L = PL.LEX[r.word];
    if (j > 0 && !S.breaks && is.counts(words[j - 1].readings[0])) return null;      // trzy kot śpią: the noun is wrong, not the verb
    let who = WHO[p];
    if (r.word === 'być' && !who && words.slice(0, j).some((y, k) => is.finite(y.readings[0]) && !words.slice(k + 1, j + 1).some(z => z.breaks))) return null;      // ludzie, którzy łamią prawo | są karani
    if (!who && onlyNoun(S) && !loose(S) && !measures(S) && only(S, r.word === 'być' ? ['NOM', 'ACC', 'VOC'] : ['NOM', 'VOC']) && cases(S).has('NOM') && could(S).every(y => /^sg\./.test(y.key)) && !S.had.gov) who = ['3sg', slotOf(S.readings[0])];
    if (!who || could(x).some(y => fits(y, who))) return null;
    const [t, , sex] = r.key.split('.');
    // Książka czytasz: hardly a subject, rather an object left in its dictionary form
    const name = PL.dictionaryForm(x), c = PL.asksOf(name).find(a => CASE_NAME[a]) || (/ się$/.test(name) || !PL.takesObject(r.word) || r.word === 'być' ? null : 'ACC');
    if (!WHO[p] && mine(r) && !/^m[12]$/.test(PL.LEX[S.readings[0].word].g) && c && !PL.isMotion(r.word) && !LATER.test(name)) {
      return { x: S, kind: 'case', want: [c], by: name, why: `With *${norm(x.t)}* it is the object of *${name}* and stands in the ${CASE_NAME[c]}`, rule: c === 'ACC' ? 'ACC:object' : `${c}:verbs` };
    }
    if (/^[12]/.test(who[0]) && /^(past|cond)\.3/.test(r.key) && before.some(w => /(ś|m|śmy|ście)$/.test(w))) return null;
    const slot = sex ? `.${who[1] || (who[0].endsWith('pl') ? 'v' : 'm')}` : '';
    const now = (L.forms[`${t}.${who[0]}${slot}`] || L.forms[`${t}.${who[0]}`] || []).slice(0, 1);
    return { kind: 'person', by: S.t, now, why: `It has to match *${S.t}*: ${PL.whoIs(who)}`, rule: PL.whyOf({ ...x, readings: [{ ...r, key: `${t}.${who[0]}${slot}` }] }).form };
  }

  // pięć koty, pięć książki, dużo czas
  const FIVE_UP = /^(pięć|sześć|siedem|osiem|dziewięć|dziesięć|sto|parę|kilka.*|.+(naście|dzieścia|dzieści|dziesiąt|sta|ście|set))$/;
  const counts = w => !!w && sure(w) && (FIVE_UP.test(w.readings[0].word) || !!w.readings[0].men) && is.counts(w.readings[0]) && could(w).some(r => caseOf(r) === 'NOM');      // pięć, dwóch
  function counted(x, i, words) {
    const { many } = x.had, amount = many && /^(dużo|mało|wiele|mnóstwo)$/.test(norm(many.t));
    const years = many && norm(x.t) === 'lata';                        // which is "flies" as well
    const plural = many && !many.had.gov && counts(many) && (onlyNoun(x) || years) && !could(x).some(r => cell(r) === 'pl.GEN');
    if (!many || !(onlyNoun(x) || years) || x.breaks || !(plural || only(x, ['NOM', 'ACC', 'VOC'])) || capital(x) || loose(x)) return null;
    if (!amount && !(sure(many) && is.number(many.readings[0]) && many.readings.every(r => !is.counts(r) || /NOM|ACC|VOC/.test(caseOf(r))))) return null;
    if (words[i - 2] && !many.breaks && words[i - 2].readings[0].pos === 'noun') return null;      // metr osiemdziesiąt wzrostu
    if (years && plural) return { kind: 'count', want: ['GEN'], by: many.t, now: ['lat'], why: `After *${norm(many.t)}* comes the genitive plural`, rule: 'NUM:form' };
    if (/^ob(oje|ydwoje)$/.test(norm(many.t)) || (!many.breaks && words[i - 2] && /^(nie|na|o)$/.test(norm(words[i - 2].t)))) return null;      // oboje rodzice; nie tyle brak …, co …
    const verb = next(words, i) && words[i + 1].readings[0];
    if (norm(many.t) === 'ile' && verb && /^(pres|past|fut|cond)\.3sg/.test(verb.key || '') && could(x).some(r => cell(r) === 'sg.NOM')) return null;      // Ile bilet kosztuje?
    const { forms } = PL.LEX[x.readings[0].word];
    return { kind: 'count', want: ['GEN'], by: many.t, now: [...(amount ? forms['sg.GEN'] || [] : []), ...(forms['pl.GEN'] || [])].slice(0, 2), why: `After *${norm(many.t)}* comes ${amount ? 'the genitive' : 'the genitive plural'}`, rule: 'GEN:quantity' };
  }

  // dwa siostry, dwie koty, trzy książek. What stands before the number could be what it numbers: rozdział dwa.
  const FEW = /^(dwa|dwie|trzy|cztery|oba|obie|obydwa|obydwie)$/;
  function few(x, i, words) {
    const N = next(words, i) ? words[i + 1] : null, before = x.breaks ? null : words[i - 1];
    if (!FEW.test(norm(x.t)) || !N || !onlyNoun(N) || capital(N) || loose(N) || could(N).some(r => r.word === 'procent') || only(N, ['INS']) || (before && before.readings[0].pos === 'noun')) return null;
    const L = PL.LEX[x.readings[0].word], sex = [...new Set(could(N).map(r => ({ f: 'f', m1: 'v' }[PL.LEX[r.word].g] || 't')))];
    if (sex.length > 1) return null;
    const noun = PL.LEX[N.readings[0].word], fit = (L.forms.NOM || []).filter(f => { const g = L.goes[`NOM.${f}`]; return !g || g === sex[0] || (g === 'x' && sex[0] !== 'v'); });
    if (noun.lemma === 'dziecko') return { kind: 'count', now: [{ dwa: 'dwoje', dwie: 'dwoje', trzy: 'troje', cztery: 'czworo' }[norm(x.t)] || 'oboje'], by: N.t, why: 'Children are counted with *dwoje, troje, czworo*', rule: 'NUM:two' };
    if (!fit.includes(norm(x.t)) && sex[0] === 'v') {
      // dwa studenci → dwaj; trzy brata → trzech braci
      const all = could(N).some(r => cell(r) === 'pl.NOM'), now = fit.find(f => (all ? /j$/ : /(ch|u)$/).test(f));
      return now ? { kind: 'count', now: [now], by: N.t, why: `Men have a number form of their own${all ? '' : `: *${now} ${(noun.forms['pl.GEN'] || [''])[0]}*`}`, rule: 'NUM:two' } : null;
    }
    if (!fit.includes(norm(x.t))) return { kind: 'count', now: fit.slice(0, 1), by: N.t, why: `*${noun.lemma}* is ${sex[0] === 'f' ? 'feminine' : 'not feminine'}`, rule: 'NUM:two' };
    if (could(N).some(r => cell(r) === 'pl.NOM') || !noun.forms['pl.NOM']) return null;
    return { x: N, kind: 'count', want: ['NOM'], now: noun.forms['pl.NOM'].slice(0, 1), by: x.t, why: `After *${norm(x.t)}* comes the ordinary plural`, rule: 'NUM:form' };
  }

  // Pięć osób czekały, Dwa koty śpi: a number for a subject. Only verbs that take no object, or it might be one.
  const noObject = v => { const asks = PL.asksOf(v); return !PL.takesObject(v) || (asks.length > 0 && asks.every(a => / /.test(a))); };
  function countedSubject(x, i, words) {
    if (!sure(x) || !could(x).every(r => is.finite(r) && PL.LEX[r.word] && /\.3/.test(r.key) && noObject(r.word))) return null;
    const S = x.breaks ? null : words[i - 1], num = S && !S.breaks ? words[i - 2] : null, r = x.readings[0], [t, p] = r.key.split('.');
    if (!num || !onlyNoun(S) || measures(S) || num.had.gov || (words[i - 3] && !num.breaks)) return null;
    const lump = counts(num) && could(S).some(n => cell(n) === 'pl.GEN'), several = FEW.test(norm(num.t)) && could(S).some(n => cell(n) === 'pl.NOM');
    if (!(lump ? p === '3pl' : several && p === '3sg') || could(x).some(y => y.key.split('.')[1] !== p)) return null;
    const now = PL.LEX[r.word].forms[`${t}.${lump ? '3sg' : '3pl'}`] || PL.LEX[r.word].forms[`${t}.${lump ? '3sg.n' : '3pl.p'}`];
    return now && { kind: 'count', now: now.slice(0, 1), by: `${num.t} ${S.t}`, why: lump ? `*${num.t} ${S.t}* counts as one lump, so the verb is singular` : `*${num.t} ${S.t}* is plural`, rule: 'NUM:verb' };
  }

  /* ── Sounds and letters ── */

  // Two that will not go together get an e between them: we wtorek, ze szkoły, ze mną.
  const CONS = '[bcćdfghjklłmnńprsśtwzźż]';
  const NEEDS_E = {
    w: new RegExp(`^(w${CONS}|fr|mnie$)`), z: new RegExp(`^([sśzźż]${CONS}(?!i?[aeouyąęó]?$)|wsz|wsi|wsch|wsp|wzg|mną$|mnie$|lwow)`),
    od: /^mnie$/, bez: /^mnie$/, przed: /^mną$/, nad: /^mną$/, pod: /^mną$/,
  };
  const SOFT = /^(sz|rz|cz|dz|dź|dż|si|zi|sh)[aeiouyąęó]/;      // sz and rz are one sound: z szefem, but ze szkoły
  function sound(x, i, words) {
    const N = words[i + 1], k = norm(x.t);
    if (!N || N.breaks || N.digits || !NEEDS_E[k] || x.readings[0].kind !== 'prep') return null;
    const n = norm(N.t);
    if (!NEEDS_E[k].test(n) || SOFT.test(n)) return null;
    return { kind: 'sound', by: N.t, now: [`${x.t}e`], why: `Before *${N.t}* it is easier to say with an *e*`, rule: null };
  }

  // Jak nazywasz się? A się at the very end, though the word before the verb could have carried it. After one of these,
  // which want it at once, that is 'odd'. Elsewhere it is only a little 'stiff': Kawa skończyła się.
  const WANTS_SIE = new RegExp(`^(${[
    'jak|gdzie|skąd|dokąd|kiedy|dlaczego|czemu|kto|co|kogo|komu|kim|czego|czym|czy|ile|jak[iaą]|jakie|któr[yaą]|które|której|którego|którym|których',
    'gdy|jeśli|jeżeli|żeby|aby|zanim|niż|gdyby|bo|że|aż', 'mi|ci|mu|go|ją|jej|im|nam|wam|cię|mnie|nic|nikt|to|tego|tu|tak',
    'już|jeszcze|bardzo|nigdy'].join('|')})$`);
  function sieLast(words, i) {
    if (i < 2 || norm(words[i].t) !== 'się' || words[i].breaks || (words[i + 1] && !words[i + 1].anew) || !is.finite(words[i - 1].readings[0])) return null;
    let k = i - 1;
    if (!words[k].breaks && norm(words[k - 1].t) === 'nie') k--;
    if (k < 1 || words[k].breaks || /^(i|a|ale|oraz|lub|albo|więc|czyli)$/.test(norm(words[k - 1].t))) return null;      // Usiadł i uśmiechnął się: no better place there
    const before = words[k - 1], w = norm(before.t);
    return WANTS_SIE.test(w) && (w !== 'czy' || before.anew) ? 'odd' : 'stiff';      // Pracujesz czy uczysz się?
  }

  // książka, który mi dałaś; film, którego widziałem
  function which(x, i, words) {
    const f = PL.misfit(words, i);
    return f && { kind: 'which', by: f.noun.t, now: f.now, rule: 'SEN:ktory', why: f.want ? `It stands for *${f.noun.t}*, which is ${PL.ADJ_SLOT_WORDS[f.want]}` : `It stands for *${f.noun.t}*, and *${f.V.t}* wants the ${CASE_NAME[f.case]} here` };
  }

  function place(x, i, words) {
    if (norm(x.t) !== 'się' || !i) return null;
    if (norm(words[i - 1].t) === 'nie' && !x.breaks && words[i + 1] && !words[i + 1].breaks && is.finite(words[i + 1].readings[0])) return { kind: 'place', now: [], why: '*się* never comes straight after *nie*: it goes before it, or after the verb', rule: null };
    return sieLast(words, i) === 'odd' ? { kind: 'place', now: [], why: '*się* does not like to come last: here it goes before the verb', rule: null } : null;
  }

  // Some of its Polish letters are there, others are not: ksiażka. (With none of them, the reader has found the word already.)
  const MARKED = { a: 'aą', c: 'cć', e: 'eę', l: 'lł', n: 'nń', o: 'oó', s: 'sś', z: 'zźż', ą: 'ąa', ć: 'ćc', ę: 'ęe', ł: 'łl', ń: 'ńn', ó: 'óo', ś: 'śs', ź: 'źżz', ż: 'żźz' };
  function marked(w) {
    let all = [''];
    for (const ch of norm(w)) { all = all.flatMap(t => [...(MARKED[ch] || ch)].map(c => t + c)); if (all.length > 3000) return []; }
    return all.filter(t => { PL.meet(t); return t !== norm(w) && (PL.FORM_INDEX[t] || PL.LITTLE[t] || PL.MEMBER[t]); }).slice(0, 2);
  }

  function letter(x) {
    const r = x.readings[0];
    if (r.typed && capital(x) && (!x.starts || /^\p{Lu}/u.test(r.word || ''))) return null;      // Anne: a name, not Annę
    if (r.typed) return { kind: 'letter', now: [...new Set(x.readings.map(y => y.typed))].slice(0, 2), why: 'Its Polish letters are missing', rule: null };
    if (r.sure || r.kind === 'prefixed' || x.name || norm(x.t).length < 4) return null;
    const now = marked(x.t);
    return now.length ? { kind: 'letter', now, why: 'One of its letters needs a mark, or has one too many', rule: null } : null;
  }

  /* ── All of it ── */

  function proof(text) {
    const words = text.tokens.filter(x => x.readings);
    return words.map((x, i) => {
      if (x.digits) return null;      // 10 lat: what the number asks for is not in the words
      const f = letter(x) || sound(x, i, words) || person(x, i, words) || afterPreposition(x, i, words) || matching(x, i, words) || counted(x, i, words) || few(x, i, words) || countedSubject(x, i, words) || adjective(x, i, words) || afterVerb(x, i, words) || which(x, i, words) || place(x, i, words);
      if (!f) return null;
      const y = f.x || x;
      return { now: f.now || [...new Set(f.want.flatMap(c => inCase(y, c, next(words, words.indexOf(y)) ? words[words.indexOf(y) + 1] : null)))], ...f, x: y };
    }).filter(Boolean).filter((f, i, all) => all.findIndex(g => g.x === f.x) === i)      // one finding a word
      .map((f, i, all) => {
        // Jaki książka czytasz: the noun turns into książkę, and the adjective follows it.
        const g = f.noun && all.find(h => h.x === f.noun && h.want), L = PL.LEX[bare(f.x.readings[0].word)];
        const now = g ? L.forms[`${slotOf(g.x.readings[0])}.${g.want[0]}`] : null;
        return now ? { ...f, now: now.slice(0, 1), why: `It has to match *${g.now[0] || g.x.t}*: ${CASE_NAME[g.want[0]]}` } : f;
      });
  }

  // "she", "I", "they (men)": who a verb form is about
  const whoIs = ([p, g]) => (p === '3sg' && g ? { m: 'he', f: 'she', n: 'it' }[g] : { '1sg': 'I', '2sg': 'you', '3sg': 'he or she', '1pl': 'we', '2pl': 'you all', '3pl': 'they' }[p]);

  Object.assign(PL, { proof, sieLast, whoIs, ADJ_SLOT_WORDS: { m: 'masculine', f: 'feminine', n: 'neuter', v: 'men, plural', p: 'plural' } });
})();
