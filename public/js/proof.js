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
     typical  Muszę pracuję, Idę do poczty: the patterns in typical.js and wording.js
   It speaks up only when nothing the word could be would fit. Much
   goes unnoticed that way, but a learner is never told that good
   Polish is wrong; the tests hold it to that on every sentence of
   the site.

   Depends on: PL (core.js, morph.js, compile.js, nearly.js, analyze.js, why.js)
   Adds to PL: proof(), putRight(), sieLast(), whoIs()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { norm, CASE_NAME } = PL;
  const is = PL.is, { caseOf, slotOf } = is;      // slotOf: a noun's gender and number as the adjective beside it shows them, 'f', 'v' …
  const bare = w => (w || '').replace(/ się$/, '');
  const cell = r => r.slot || r.key || '';
  // A capital that says it is a name. Not one of politeness: Dziękuję za Twój list.
  const POLITE = /^(ty|ciebie|cię|tobie|ci|tobą|wy|was|wam|wami|twój|tw(oja|oje|ojego|ojej|ojemu|oją|oim|oi|oich|oimi)|wasz|wasz(a|e|ego|ej|emu|ą|ym|ych|ymi)|wasi)$/;
  const upper = x => /^\p{Lu}/u.test(x.t), capital = x => upper(x) && !POLITE.test(norm(x.t));
  const list = (words, join = 'or') => (words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} ${join} ${words[words.length - 1]}`);

  /* ── What a word could be ── */

  // All it could be; a small letter rules out the names (idzie is no form of Ida). An adjective that has found its
  // noun is one: dobra praca has nothing to do with dobro. And without a preposition nothing is a locative: ludzie, of lud.
  const paired = x => x.readings[0].pos === 'adj' && x.readings[0].paired;
  const could = x => { const l = x.readings.filter(r => (capital(x) || !/^\p{Lu}/u.test(r.word || '')) && (r.pos !== 'noun' || !paired(x)) && !(x.placeless && caseOf(r) === 'LOC')); return l.length ? l : x.readings; };
  // Is it certain what the word is? A rare form (mango, the vocative of manga), or a name in small letters, is more likely a word I lack.
  const sure = x => x.readings.every(r => r.sure && !r.typed) && (capital(x) || could(x).some(r => !/^\p{Lu}/u.test(r.word || ''))) && !could(x).every(r => is.nominal(r) && caseOf(r) === 'VOC');
  const onlyNominal = x => sure(x) && could(x).every(r => is.nominal(r) && CASE_NAME[caseOf(r)]);
  const onlyNoun = x => onlyNominal(x) && could(x).every(r => r.pos === 'noun' && PL.LEX[r.word]);
  // A verb's table has only the first form of czytanie or czytany; it serves as an accusative too.
  const casesOf = r => (/^(vn|pp|pa)$/.test(r.key) ? ['NOM', 'ACC', 'VOC'] : [caseOf(r)]);
  const cases = x => new Set(could(x).flatMap(casesOf));
  const none = (x, wanted) => !wanted.some(c => cases(x).has(c));
  const only = (x, allowed) => [...cases(x)].every(c => allowed.includes(c));

  // Is it alive, so that its accusative is its genitive? Of a word used both ways, papieros, there is no telling.
  const alive = n => { const L = PL.LEX[n.word] || {}; return /^m[12]$/.test(L.g) && !(L.forms['sg.ACC'] || []).includes((L.forms['sg.NOM'] || [])[0]); };
  // The cases an adjective and the noun after it can have together: mój brat is no accusative, mój dom may be one.
  const beside = (A, N) => new Set(could(N).flatMap(n => could(A).filter(a => a.pos === 'adj' && matches(a, n) && !(cell(a) === 'm.ACC' && alive(n) && !/ego$/.test(norm(A.t)))).map(caseOf)));
  const matches = (a, n) => { const [s, c] = cell(a).split('.'); return s === slotOf(n) && (c === caseOf(n) || (c === 'NOM' && caseOf(n) === 'VOC')); };

  // The same word in another case: sklep → ['sklepu']. An adjective takes the gender from the noun after it. And a noun
  // that stands as in the dictionary is that word: muzyka is music here, not something of a musician.
  function inCase(x, c, N) {
    const [as] = x.readings, r = (!capital(x) && could(x).find(y => y.pos === 'noun' && y.word === norm(x.t)))
      || (as.pos === 'noun' && /LOC|VOC/.test(caseOf(as)) && !capital(x) && could(x).find(y => y.pos === 'noun' && y.word !== as.word && caseOf(y) === 'NOM')) || as, L = PL.lexOf(r.word);      // z tymi ludzie: people, not a folk
    if (!L) return [];
    const one = r.pos === 'noun' && /^pl\.(NOM|ACC|VOC)$/.test(cell(r)) && could(x).some(y => y.word === r.word && cell(y) === 'sg.GEN');
    const slots = one ? ['sg', 'pl'] : r.pos === 'noun' ? [cell(r).split('.')[0]] : r.pos !== 'adj' ? [] : N && onlyNoun(N) ? [slotOf(N.readings[0])] : [...new Set(could(x).map(y => cell(y).split('.')[0]))];
    const prefix = /^(vn|pp|pa)(\.|$)/.test(r.key || '') ? `${r.key.split('.')[0]}.` : '';
    const keys = slots.length ? slots.map(s => `${prefix}${s}.${c}`) : [c];
    const pick = k => { const all = PL.formsAt(L, k); return r.pos !== 'adj' ? all : k.endsWith('m.ACC') && N && onlyNoun(N) && alive(N.readings[0]) ? all.filter(f => /ego$/.test(f)).slice(0, 1) : all.slice(0, 1); };      // twoją, not twą
    return [...new Set(keys.flatMap(pick))].slice(0, 2);
  }

  // -om and -ą sound alike: mamom, and the mamą that may have been meant; kolegą, and kolegom
  function sounds(x, c) {
    const w = norm(x.t), t = c === 'INS' ? /om$/.test(w) && `${w.slice(0, -2)}ą` : /ą$/.test(w) && `${w.slice(0, -1)}om`;
    return t && (PL.meet(t), PL.FORM_INDEX[t] || []).some(g => could(x).some(r => r.pos === 'noun' && r.key === (c === 'INS' ? 'pl.DAT' : 'sg.INS')) && PL.LEX[g.lemma].pos === 'noun' && g.key === (c === 'INS' ? 'sg.INS' : 'pl.DAT')) ? t : null;
  }

  // Is this adjective made from a verb, or like one that is? Those bring words of their own along: ludzie piszący listy, zniesmaczona ludźmi.
  function fromVerb(r) {
    if (/^(pp|pa)/.test(r.key || '')) return true;
    const m = PL.wordRow(r.word) || (PL.MEMBER[r.word] || [])[0];
    return /(ący|[aeoę][nt]y|ły)$/.test(r.word) && !!m && (/ć$|c$|ć się$/.test(m.from || '') || (m.rule || (m.rules || [])[0]) === 'PART:ny');
  }

  const next = (words, i) => words[i + 1] && !words[i + 1].breaks;
  // chłopaki, dzieciaki: men who are spoken of like things, były as well as byli
  const jolly = x => could(x).some(n => n.things);
  // Right before a noun left in its dictionary form an adjective has only the cases the two can share. If they share
  // none, they do not match at all; and an adjective that brings a noun of its own is on its own: uznali go za winnego kradzieży.
  function casesHere(x, i, words) {
    const N = words[i + 1], r = x.readings[0];
    if (!next(words, i) || r.pos !== 'adj' || (loose(x) && !points(x) && !ONE.test(norm(x.t))) || FREE.test(r.word) || fromVerb(r) || !onlyNoun(N) || N.digits || !only(N, ['NOM', 'ACC', 'VOC'])) return cases(x);
    const both = beside(x, N);
    return both.size ? both : cases(x);
  }

  /* ── Who does it, and is there room for somebody else? ── */

  const WHO = { ja: ['1sg'], ty: ['2sg'], my: ['1pl'], wy: ['2pl'], on: ['3sg', 'm'], ona: ['3sg', 'f'], ono: ['3sg', 'n'], oni: ['3pl', 'v'], one: ['3pl', 'p'], nikt: ['3sg', 'm'], ktoś: ['3sg', 'm'] };
  const fits = (r, [who, g]) => { const [, p, sex] = (r.key || '').split('.'); return p === who && (!g || !sex || sex === g); };
  const mine = v => /^(pres|past|fut|cond|imp)\.[12]/.test(v.key || '');      // I, you, we: a noun beside it is no subject
  // Only verbs that take no object leave a noun beside them no choice.
  const noObject = v => { const asks = PL.asksOf(v); return !PL.takesObject(v) || (asks.length > 0 && asks.every(a => / /.test(a))); };
  // What may stand between the two, what may join the subject to others, and where a genitive is in order: Dzieci jest dużo.
  const BETWEEN = /^(nie|się|już|też|także|zawsze|nigdy|często|teraz|bardzo|jeszcze|dziś|dzisiaj|jutro|wczoraj|codziennie|ciągle|chyba|naprawdę|zwykle|rzadko|czasem|czasami|właśnie|również|tu|tutaj|tam)$/;
  const JOINED = /^(i|a|oraz|lub|albo|z|ze|ani|czy|niż|jak|jako|to|co|plus|gdyby)$/;
  const AMOUNT = /^(dużo|mało|wiele|wielu|pełno|mnóstwo|trochę|więcej|mniej|najwięcej|coraz|dość|dosyć|ile|ilu|tyle|tylu|kilkoro|żal|szkoda|brak|trzeba|można|widać|słychać|czuć|znać|stać|po|bez)$/;

  // The subject before the verb, if it can be nothing else: ona, moja mama, te dzieci. → { x, who: [['3sg', 'f']], before }
  function subjectOf(words, at) {
    let j = at - 1;
    while (j >= 0 && !words[j + 1].breaks && BETWEEN.test(norm(words[j].t))) j--;
    if (j < 0 || words[j + 1].breaks) return null;
    // the rest of the clause: mój kolega i ja; gdzieś ty był (the person sits on another word)
    const S = words[j], before = [], after = [], v = words[at].readings[0], be = v.word === 'być';
    for (let k = j; k > 0 && !words[k].breaks; k--) before.push(words[k - 1]);
    for (let k = at + 1; words[k] && !words[k].breaks; k++) after.push(words[k]);
    if (before.some(y => JOINED.test(norm(y.t)) || /^(my|wy)$/.test(norm(y.t)))) return null;                            // My Polacy jesteśmy …
    if (WHO[norm(S.t)]) return { x: S, who: [WHO[norm(S.t)]], before };
    const lady = /^pani?$/.test(norm(S.t)) && /\.3sg/.test(v.key || '') && !before.length;      // Pani był …
    if (!onlyNoun(S) || (loose(S) && !lady) || measures(S) || could(S).some(is.time) || /^cał/.test(before[0] ? norm(before[0].t) : '') || S.had.gov || S.digits) return null;      // Cały dzień padało
    if (before.length && !S.breaks && is.counts(before[0].readings[0])) return null;                                     // trzy kot śpią: the noun is wrong, not the verb
    if (be && before.some(y => is.finite(y.readings[0]))) return null;                                                    // ludzie, którzy łamią prawo | są karani
    // At the head of the clause, and beside a verb without an object, it is no accusative, and a genitive needs its reason.
    const heads = before.every(y => BETWEEN.test(norm(y.t)) || y.readings.some(a => a.pos === 'adj' && could(S).some(n => caseOf(n) === 'NOM' && matches(a, n))));
    const idle = heads && (be || (!PL.takesObject(v.word) && v.word !== 'należeć' && !LATER.test(PL.dictionaryForm(words[at])))) && !after.some(y => y.readings[0].key === 'inf');      // Meble mogę sam złożyć.
    const partly = words.slice(j + 1, at).concat(before, after).some(y => y.digits || AMOUNT.test(norm(y.t)) || is.counts(y.readings[0]) || (be && norm(y.t) === 'nie'));
    const left = could(S).filter(n => { const c = caseOf(n); return c !== 'VOC' && !(c === 'ACC' && idle) && !(/GEN|DAT/.test(c) && ((idle && !partly) || lady)); });
    if (!left.length || !left.every(n => caseOf(n) === 'NOM')) return null;
    const title = before[0] && !S.breaks && norm(before[0].t) === 'pani';                                                 // pani doktor
    const who = [...new Set(left.map(n => `${cell(n).startsWith('sg') ? '3sg' : '3pl'} ${slotOf(n)}`).concat(title ? ['3sg f'] : jolly(S) ? ['3pl v'] : []))].map(s => s.split(' '));
    return { x: S, who, before };
  }

  // Does this verb leave no room for a subject after it? I, you and we sit in its ending; she stands before it; and
  // whoever lubię is about drinks the coffee, too: Lubię pić kawa.
  const NOBODY = /^(trzeba|można|warto|należy|wolno|wypada)$/;
  function settled(words, verb) {
    const v = verb.readings[0], at = words.indexOf(verb);
    if (mine(v)) return true;
    if (v.key === 'inf') return verb.had.verb ? settled(words, verb.had.verb) : !!words[at - 1] && !verb.breaks && NOBODY.test(norm(words[at - 1].t));
    const S = is.finite(v) ? subjectOf(words, at) : null;
    return !!S && S.who.some(w => fits(v, w));
  }

  /* ── The checks ──
     Each gets a word, its place among the words of the text, and returns a finding or null. */

  // What may stand between a preposition and its noun besides adjectives: w bardzo dużym domu.
  const DEGREE = /^(bardzo|tak|dość|dosyć|całkiem|zupełnie|prawie|zbyt|niezbyt|nie|coraz|ponad|około|jeszcze|też|tylko)$/;
  const TIME = /^(sekunda|minuta|minutka|godzina|godzinka|dzień|noc|tydzień|miesiąc|rok|lata|chwila|chwilka|chwileczka|moment|momencik|raz|kwadrans|doba|wieczór|ranek|poranek|popołudnie|przedpołudnie|wiek|poniedziałek|wtorek|środa|czwartek|piątek|sobota|niedziela|weekend|kilometr|metr|złoty|euro|kilo|kilogram|litr|procent|krok|styczeń|luty|marzec|kwiecień|maj|czerwiec|lipiec|sierpień|wrzesień|październik|listopad|grudzień|wiosna|lato|jesień|zima)$/;
  const measures = x => could(x).some(r => TIME.test(r.word));
  // They point and ask, join clauses, or stand by themselves: no telling what they belong to.
  const LOOSE = /^(ten|to|tamten|taki|jaki|który|czyj|sam|jeden|co|cóż|kto|cokolwiek|ktokolwiek|nic|wszystko|wszystek|wszyscy|państwo|pan|pani|oba|obydwa|plus|minus)$/;
  const loose = x => could(x).some(r => LOOSE.test(r.word));
  const ONE = /^jed(en|n[ao])$/, BIG = /^(tysiąc|milion|miliard)$/;
  // Right before a noun they belong to it after all: ten książka, taki pogoda, Jaki książka …?
  const points = x => !/^(tam)?(to|tego|temu|tym)$/.test(norm(x.t)) && could(x).every(r => /^(ten|tamten|taki)$/.test(r.word) || (x.starts && r.word === 'jaki'));

  // The cases a preposition can want here. With w and na it depends on the verb: mieszkać w domu, jechać w góry.
  const STAYS = { w: /^(mieszkać|zamieszkać|być|siedzieć|leżeć|spać|pracować|studiować|żyć|przebywać|znajdować się|urodzić się)$/, na: /^(mieszkać|zamieszkać|siedzieć|leżeć|znajdować się)$/ };
  const WAY = /^(sposób|strona|kierunek|raz|nieskończoność|zachód|wschód|północ|południe|kratka|krata|pasek|pas|kropka|groszek|plama|kwiat|kwiatek|prążek|łata|wzór|miara)$/;      // koszula jest w kratkę
  const MONTH = /^(styczeń|luty|marzec|kwiecień|maj|czerwiec|lipiec|sierpień|wrzesień|październik|listopad|grudzień)$/, DAY = /^(poniedziałek|wtorek|środa|czwartek|piątek|sobota|niedziela)$/;
  const WAITS = /^(czekać|poczekać|zaczekać|stać|siedzieć|leżeć|mieszkać|spać|wisieć|spotkać się|spotykać się|znajdować się)$/, BESIDE = /^(przed|nad|pod|między|pomiędzy)$/;
  const TURNS = /^(przejście|przemiana|zmiana|zamiana|przekształcenie|przeobrażenie|przeistoczenie|przemienienie|podział|podróż|wycieczka|wejście|wjazd|skok|krok|spojrzenie|wgląd|wiara|gra|cios|strzał|uderzenie|kopniak|inwestycja|ingerencja)$/;      // przejście w stan stały
  // What one can only be before in time: przed obiadem. przed dom would be a direction
  const EVENT = /^(śniadanie|obiad|kolacja|posiłek|jedzenie|lekcja|egzamin|sen|wyjazd|wyjście|podróż|wakacje|święto|lot|mecz|koncert|spotkanie|rozmowa|wojna|zima|lato|jesień|wiosna|ślub|trening|operacja|zabieg|przerwa|film|spektakl|wizyta|północ|południe|urodziny|weekend|urlop)$/;
  function casesAfter(x, i, words) {
    const { gov, verb } = x.had, k = gov.word.replace(/^we$/, 'w'), name = verb && verb.readings[0].sure ? PL.dictionaryForm(verb) : '';
    if (gov.own.length) return gov.own;
    if (k === 'w' && could(x).every(r => MONTH.test(r.word))) return ['LOC'];                                              // w styczniu, but: w poniedziałek
    if (k === 'w' && could(x).every(r => DAY.test(r.word)) && gov.cases.includes('ACC')) return ['ACC'];
    if (k === 'przed' && could(x).every(r => EVENT.test(r.word) || /^vn/.test(r.key || ''))) return ['INS'];
    if (BESIDE.test(k) && WAITS.test(name) && gov.cases.includes('INS') && ![x, words[i + 1]].some(y => y && measures(y))) return ['INS'];      // czekam przed domem
    if (!STAYS[k] || !STAYS[k].test(name) || [x, words[i + 1]].some(y => y && (measures(y) || could(y).some(r => WAY.test(r.word))))) return gov.cases;
    // dobry w tenisa, zamieszany w coś: there the adjective wants it, not the verb
    let j = i - 1;
    while (j > 0 && norm(words[j].t) !== gov.word) j--;
    for (let m = j - 1; m >= 0 && !words[m + 1].breaks; m--) if ((words[m].readings[0].pos === 'adj' && (!words[m].with || fromVerb(words[m].readings[0]))) || (k === 'w' && words[m].readings.some(r => TURNS.test(r.word || '')))) return gov.cases;
    return ['LOC'];
  }

  // Of several, the one most likely meant: w and na with the accusative where something moves. Otherwise they are all named.
  function likelyAfter(x, i, words) {
    const { gov, verb } = x.had, cs = casesAfter(x, i, words);
    if (/^ze?$/.test(gov.word) && could(x).some(r => r.word === 'powód')) return ['GEN'];
    if (/^ze?$/.test(gov.word) && verb && !gov.own.length && capital(x) && !PL.isPerson(x) && outOf(x, i, words) && /^(być|pochodzić|przyjechać|przyjeżdżać|wrócić|wracać|przylecieć)$/.test(PL.dictionaryForm(verb))) return ['GEN'];
    if (/^ze?$/.test(gov.word) && cs.includes('GEN') && cs.includes('INS') && PL.isMotion(verb && verb.readings[0].word) && could(x).every(r => r.pos !== 'noun' || PL.isPerson(x))) return ['INS'];      // back from a person is od
    if (/^ze?$/.test(gov.word) && cs.includes('GEN') && cs.includes('INS')) return (outOf(x, i, words) ? ['GEN', 'INS'] : ['INS', 'GEN']).concat(cs.filter(c => !/GEN|INS/.test(c)));
    return cs.length > 1 && !gov.own.length && /^(we?|na)$/.test(gov.word) && verb && PL.isMotion(verb.readings[0].word) ? ['ACC'] : cs;
  }
  // Is it z “from” or z “with”? Out of a place, and after verbs of coming back; with somebody, and with whatever else.
  const COMES = /^((w|przy|z|s|od|wy|u|po)?chodzić|(przy|wy|ze|od)jść|wr(acać|ócić)|(przy|wy)je(chać|żdżać)|wsta(wa)?ć|spa(ść|dać)|(za)?dzwonić|wy(jąć|jmować|ciągnąć|ciągać|paść|lecieć|brać|bierać)|wziąć|uciec|uciekać|zrobić|być|składać się|śmiać się|pochodzić)$/;
  function outOf(x, i, words) {
    const N = !onlyNoun(x) && next(words, i) ? words[i + 1] : x, n = N.readings[0], place = /^\p{Lu}/u.test(n.word || '') && !PL.isPerson(N);
    if (PL.isPerson(N) || (n.pos === 'noun' && alive(n))) return false;
    return place || (!!x.had.verb && COMES.test(PL.dictionaryForm(x.had.verb)) && !(words[i - 2] && !words[i - 1].breaks && words[i - 2].readings[0].pos === 'noun'));      // kawa z mlekiem
  }

  const INSTRUMENT = /^(skrzypce|gitara|fortepian|pianino|flet|trąbka|perkusja|akordeon|saksofon|wiolonczela|harfa|keyboard|organy|klarnet|kontrabas|bas|bęben|harmonijka|ukulele|obój|puzon|cymbały|instrument)$/;
  // All it can take. What a verb wants its preposition with is only one of the ways, for the phrase may say where or when
  // instead: czekać na autobus, czekać na przystanku. But not with myśleć o, nor with a person after rozmawiać z.
  function casesFor(x, i, words) {
    const { gov, verb } = x.had, own = casesAfter(x, i, words), N = next(words, i) ? words[i + 1] : null;
    if (!gov.own.length) return own;
    let j = i - 1;
    while (j > 0 && norm(words[j].t) !== gov.word) j--;
    const at = verb ? words.indexOf(verb) : -1, right = at >= 0 && at < j && !words.slice(at + 1, j + 1).some(y => y.breaks || (y !== words[j] && !BETWEEN.test(norm(y.t))));
    const loosely = right && (verb.readings[0].word === 'chodzić' || [x, words[i - 1]].some(y => ONE.test(norm(y.t))) || words.slice(0, at).some((y, k) => is.verb(y.readings[0]) && !words.slice(k + 1, at + 1).some(z => z.breaks)));      // chodzi o kulach; o jedno słowo za dużo; Opowiedz mi proszę o tym
    if (gov.word === 'na' && right && /^(za)?grać$/.test(verb.readings[0].word) && could(x).some(r => INSTRUMENT.test(r.word))) return own;
    const certain = right && !loosely && ![x, N].some(y => y && measures(y)) && (gov.word === 'o' || (/^ze?$/.test(gov.word) && own.join('') === 'INS' && PL.isPerson(N && !onlyNoun(x) ? N : x)));
    return certain ? own : [...new Set([...own, ...gov.cases])];
  }

  // z doktor Kowalską, do doktor Nowak: before a woman's name such a title stays as it is
  const TITLE = /^(doktor|profesor|minister|prezydent|premier|prezes|dyrektor|kierownik|redaktor|magister|inżynier|mecenas|sędzia|poseł|senator|burmistrz|ambasador|rektor|psycholog|dyrygent|detektyw|inspektor|komisarz|sierżant|kapitan|generał|adwokat|architekt)$/;
  // A pronoun in a case: after a preposition the long form, or the one with n- (ciebie, niego), elsewhere the short one
  function pron(w, c, prep) {
    const all = (PL.LEX[w] || { forms: {} }).forms[c] || [];
    return prep ? all.find(f => (/^(ja|ty)$/.test(w) ? !/^(mi|ci|cię)$/.test(f) : f[0] === 'n')) || all[0] : all.find(f => /^(mi|ci|cię|go|mu)$/.test(f)) || all.find(f => f[0] !== 'n') || all[0];
  }
  const titled = (x, i, words) => next(words, i) && capital(words[i + 1]) && could(x).every(r => TITLE.test(r.word));
  function afterPreposition(x, i, words) {
    const { gov } = x.had;
    if (!gov || !onlyNominal(x) || is.counts(x.readings[0])) return null;
    const allowed = casesFor(x, i, words);
    if (allowed.some(c => casesHere(x, i, words).has(c))) return null;                                                   // na mój | brat: no accusative beside a person
    const N = next(words, i) ? words[i + 1] : null;
    if (PL.LITTLE[gov.word] || x.era || (N && N.era)) return null;                                                                   // stojący wokół ludzie: an adverb; za komunizmu
    if (/^(tysiąc|milion)/.test(norm(x.t)) && next(words, i) && words[i + 1].readings.some(r => is.counts(r) || FREE.test(r.word))) return null;      // w tysiąc dziewięćset osiemdziesiątym roku
    if (capital(x) && !(could(x).every(r => /^\p{Lu}/u.test(r.word)) && !(next(words, i) && capital(words[i + 1])))) return null;      // names of my own only: w Warszawa
    let j = i - 1;
    for (; norm(words[j].t) !== gov.word; j--) {
      const y = words[j];
      if (DEGREE.test(norm(y.t)) || (norm(y.t) === 'jak' && /^naj/.test(norm(words[j + 1].t)))) continue;
      // It has to be an adjective or a number, and none that brings a noun of its own: na nieświadomego | konfliktu.
      if (!is.passes(y.readings[0]) || !y.readings[0].sure || (FREE.test(y.readings[0].word) && !(ORDINAL.test(y.readings[0].word) && y === words[i - 1] && could(x).some(n => y.readings.some(a => matches(a, n))))) || fromVerb(y.readings[0]) || measures(x)) return null;
      // What stands between is in order. Then only a noun it could go with was meant to follow it: not ku temu | dobre powody.
      const fine = y.readings.filter(a => allowed.includes(caseOf(a)));
      if (fine.length && !(sounds(x, 'INS') && fine.some(a => cell(a) === 'f.INS')) && (loose(y) || LANGUAGE.test(y.readings[0].word) || !onlyNoun(x) || !could(x).some(n => fine.some(a => cell(a).split('.')[0] === slotOf(n))))) return null;
    }
    if (norm(words[i - 1].t) === 'to') return null;                                                                    // Nie jesteś w to dobry.
    if (/^we?$/.test(gov.word) && j && words[j - 1].readings.some(a => could(x).some(b => a.pos === 'noun' && a.word === b.word))) return null;      // twarzą w twarz
    if (/^we?$/.test(gov.word) && /^((za|wy|prze)?gra|dobry$)/.test(gov.name) && cases(x).has('GEN')) return null;            // grać w kosza, w berka
    if (/^(wokół|dookoła|naokoło|obok|blisko|niedaleko|naprzeciwko)$/.test(gov.word) && cases(x).has('NOM') && j && !words[j].breaks && words[j - 1].readings[0].pos === 'adj' && cases(words[j - 1]).has('NOM')) return null;      // stojący wokół ludzie
    if (/^we?$/.test(gov.word) && cases(x).has('GEN') && j && !words[j].breaks && could(words[j - 1]).some(r => /^(gracz|zawodnik|gra|mecz|mistrz|mistrzyni|turniej|partia|mistrzostwa)$/.test(r.word))) return null;      // gracz w golfa
    if (gov.word === 'zamiast' && !only(x, ['NOM', 'ACC', 'VOC'])) return null;                                        // Pisze ołówkiem zamiast długopisem.
    if (N && /^(pana|pani|państwa)$/.test(norm(x.t)) && allowed.some(c => cases(N).has(c))) return null;                  // w państwa grupie: whose
    if (N && !onlyNoun(x) && onlyNoun(N) && allowed.some(c => cases(N).has(c)) && adjective(x, i, words)) return null;      // Na twoja brzydotę: its noun knows better
    if (titled(x, i, words)) return null;
    if (gov.word === 'po' && /emu$/.test(norm(x.t))) return null;                                                     // po swojemu
    if (gov.word === 'za' && words.slice(Math.max(0, j - 3), j).some(y => /^co(ś|kolwiek)?$|^cóż$/.test(norm(y.t)))) return null;      // Co to za dom?
    if (gov.word === 'o' && words[j].starts && cases(x).has('NOM')) return null;                                       // O cholera!
    if (gov.word === 'ze' && cases(x).has('NOM')) return { x: words[j], kind: 'letter', now: ['że'], why: 'Its Polish letters are missing', rule: null };      // ze ona
    const want = likelyAfter(x, i, words);
    const money = gov.word === 'na' && /^(zar[ao]biać|zarobić|(za)?oszczędz(ać|ić))$/.test(gov.name || '') && { ACC: 'what it is for', LOC: 'where it comes from' };
    const cases_ = money || PL.PREP[gov.word] || {}, meaning = c => (want.length > 1 || (!gov.own.length && Object.keys(cases_).length > 1) ? ` (${money ? cases_[c] : PL.gloss1(cases_[c] || '')})` : '');
    if (/^ze?$/.test(gov.word) && norm(x.t) === 'powody' && words[i - 1] === words[j] && !(N && N.readings.some(a => cell(a) === 'p.GEN') && !(next(words, i + 1) && is.nominal(words[i + 2].readings[0])))) return { kind: 'case', now: ['powodu'], by: gov.word, why: 'Because of something is *z powodu*, one reason, and then the genitive', rule: 'GEN:do-z-od' };
    const day = /^we?$/.test(gov.word) && could(x).some(r => DAY.test(r.word)), me = could(x).find(r => WHO[r.word] && r.word !== 'nikt' && r.word !== 'ktoś');
    const why = day ? 'With a day of the week *w* takes the accusative: *w poniedziałek, w środę*' : `After *${gov.own.length && gov.name && want.every(c => gov.own.includes(c)) ? `${gov.name} ${gov.word.replace(/^([wz])e$/, '$1')}` : gov.word}* comes the ${list(want.map(c => CASE_NAME[c] + meaning(c)))}`, rule = PL.prepRule(gov.word, want[0]);
    // w tobą: English “with” has got into it
    if (/^we?$/.test(gov.word) && !gov.own.length && words[i - 1] === words[j] && only(x, ['INS']) && (me || (onlyNoun(x) && PL.isPerson(x)))) return { kind: 'case', now: [], fix: { from: words[j], to: x, text: `${withE('z', norm(x.t))} ${capital(x) ? x.t : norm(x.t)}` }, by: gov.word, why: '*w* is “in”. “With”, in somebody’s company, is *z* and the instrumental', rule: PL.prepRule('z', 'INS') };
    if (me && words[i - 1] === words[j]) {      // dla ty → dla ciebie, never cię; od ja → ode mnie
      const now = [...new Set(want.map(c => pron(me.word, c, true)))].filter(Boolean), P = now[0] && withE(gov.word, now[0]);
      if (now[0]) return { kind: 'case', want, by: gov.word, why, rule, now, ...(P !== gov.word ? { now: [], fix: { from: words[j], to: x, text: `${P} ${now[0]}` } } : {}) };
    }
    return { kind: 'case', want, by: gov.word, why, rule };
  }

  // Both somebody and something: Kupiłem przewodnik.
  const EITHER = /^(przewodnik|pilot|informator|organizator|golf|papieros|grafik|wąż)²?$/;
  const LINK = /^(jak|jako|jakby|niż|to|i|a|oraz|lub|albo|ale|lecz|czy|że|iż|ani|tylko|także|też|co|jest|skąd|gdzie|dokąd|kiedy|dlaczego|czemu|ile|gdy|gdyby|bo|ponieważ|więc|aby|żeby|by|nie|zanim|dopóki|chociaż|choć|jeśli|jeżeli|niech)$/;
  // Verbs whose subject likes to come after them: Podoba mi się ta książka, Skończyła się wojna.
  const LATER = /^(odpowiadać|odpowiedzieć|pachnieć|śmierdzieć|smakować|zasmakować|grozić|zagrozić|zagrażać|służyć|posłużyć|brakować|zabraknąć|(wy)?starcz(ać|yć)|dotyczyć|dolegać|przysługiwać|wybuch(ać|nąć)|(za|s)?kończyć się|(s)?podobać się|przyda(wa)?ć się|uda(wa)?ć się|wyda(wa)?ć się|okaz(yw)?ać się|sta(wa)?ć się|zosta(wa)?ć|(przy)?śnić się|(przy)?zdarz(ać|yć) się|przydarzyć się|przytrafić się|opłac(ać|ić) się|należeć się|powodzić się)$/;
  // What two partners at once are: życzyć komuś czegoś
  const PART = { kogoś: ['ACC', 'whom'], komuś: ['DAT', 'whom'], coś: ['ACC', 'what'], czegoś: ['GEN', 'what'], czymś: ['INS', 'with what'] };
  // Going by something: Jadę autobusem. With another verb these are ordinary things.
  const PAID_WITH = /^(karta|gotówka|przelew|blik|czek|banknot|moneta|telefon|zegarek)$/;
  const VEHICLE = /^(autobus|tramwaj|trolejbus|pociąg|samochód|auto|taksówka|rower|motor|motocykl|skuter|hulajnoga|metro|kolejka|samolot|helikopter|statek|prom|łódź|łódka|kajak|winda|autokar|ciężarówka|bus|żaglówka|sanki)$/;

  // dać, kupić, powiedzieć komuś coś: the thing is an object like any other, and whom it is for is a question of its own
  const GIFTS = 'komuś coś', TOLD = /^(powiedzieć|mówić|opowiadać|opowiedzieć|tłumaczyć|wytłumaczyć|wyjaśniać|wyjaśnić|obiecywać|obiecać|dawać|dać|kupować|kupić|radzić|poradzić|doradzać|doradzić)$/;
  const plainCases = (asks, name) => (PL.frameOf(name) === GIFTS ? [] : asks.filter(c => CASE_NAME[c]));
  function afterVerb(x, i, words) {
    const { verb, gov, asks, be, negated, none: absent, many, ofNoun } = x.had;
    const N = next(words, i) && onlyNoun(words[i + 1]) ? words[i + 1] : null, wish = !!verb && verb.readings[0].word === 'życzyć';
    if (!verb || gov || many || !onlyNominal(x) || could(x).some(r => r.pos === 'pron') || (measures(x) && !wish) || capital(x)) return null;
    if (titled(x, i, words)) return null;
    if (loose(x) && !(N && (points(x) || ONE.test(norm(x.t)))) && !(mine(verb.readings[0]) && could(x).every(r => /^pani?$/.test(r.word)))) return null;      // Nie zna pan …; but not: nie znam pan
    if (/^cał/.test(norm(x.t)) || /^cał/.test(norm(words[i - 1].t))) return null;                                       // cały czas, całą drogę
    // An adjective counts together with its noun: nie mam nowy samochód. By itself it may say how: nie zrób się gruby.
    const here = casesHere(x, i, words), within = allowed => [...here].every(c => allowed.includes(c)), lacks = wanted => !wanted.some(c => here.has(c));
    if ((is.counts(x.readings[0]) && !ONE.test(norm(x.t))) || BIG.test(x.readings[0].word)) return null;                     // nauczyć się tysiąc słów
    if (!onlyNoun(x) && !(N && (wish || !measures(N)) && !fromVerb(x.readings[0]) && beside(x, N).size)) return null;
    const v = verb.readings[0], name = x.had.name || PL.dictionaryForm(verb), at = words.indexOf(verb), between = words.slice(at + 1, i);
    if (!v.sure || v.kind !== 'form' || (norm(x.t) === 'prawda' && !next(words, i))) return null;                        // Kłamiesz, prawda?
    const own = between.filter(y => y.readings[0].kind !== 'prep' && !y.had.gov);      // Mam w domu pies: the place is on its own
    if (between.some(y => !y.readings[0].sure || LINK.test(norm(y.t))) || (own.length < between.length && !only(x, ['NOM', 'VOC']))) return null;
    if (own.some(y => is.nominal(y.readings[0]) && caseOf(y.readings[0]) !== 'DAT' && !(y === words[i - 1] && is.passes(y.readings[0])))) return null;      // it has its object already
    const lead = i - 1 > at && words[i - 1].readings[0].pos === 'adj' ? words[i - 1] : null, wanted = lead ? wantedHere(x, i, words) : [];
    if (lead && !(onlyNoun(x) && wanted.length && lacks(wanted) && !wanted.some(c => casesHere(lead, i - 1, words).has(c)))) return null;      // the adjective before it says enough, unless both are wrong
    if (could(x).every(r => EITHER.test(r.word))) return null;
    const alone = settled(words, verb), objects = ['ACC', 'VOC', ...(alone ? ['NOM'] : [])], asked = asks.filter(c => CASE_NAME[c]);
    // Interesuję się muzykom, Jestem lekarkom: written as it sounds. Pomagam siostrą: the same the other way round, or simply the wrong case
    if (onlyNoun(x) && between.every(y => BETWEEN.test(norm(y.t)))) {
      if (sounds(x, 'INS') && only(x, ['DAT']) && !asked.includes('DAT') && (be ? !words.slice(i + 1, i + 3).some(y => y.readings[0].pos === 'adj') : asked.includes('INS'))) return { kind: 'case', want: ['INS'], by: be ? 'być' : name, why: be ? 'What somebody is stands in the instrumental' : `*${name}* wants the instrumental`, rule: be ? 'INS:byc' : 'INS:verbs' };
      if (sounds(x, 'DAT') && only(x, ['INS']) && asked.includes('DAT') && !asked.includes('INS') && PL.isPerson(x)) return { kind: 'case', want: ['DAT'], by: name, why: `*${name}* wants the dative`, rule: 'DAT:verbs' };
    }
    // Powiedziałem mama: whom you tell
    if (PL.frameOf(name) === GIFTS && TOLD.test(name) && onlyNoun(x) && PL.isPerson(x) && only(x, ['NOM', 'VOC']) && alone && between.every(y => BETWEEN.test(norm(y.t)))) return { kind: 'case', want: ['DAT'], by: name, why: `With *${name}* the person stands in the dative`, rule: 'DAT:to-whom' };
    // Tu się łapie taksówkę: nobody in particular does it, and what it is done to stays the object
    if (/ się$/.test(name) && /\.3sg(\.n)?$/.test(v.key) && PL.takesObject(v.word) && only(x, ['ACC']) && !words.slice(0, i).some((y, k) => is.nominal(y.readings[0]) && caseOf(y.readings[0]) === 'NOM' && !words.slice(k + 1, i + 1).some(z => z.breaks))) return null;
    if (plainCases(asks, name).length) {
      // Interesuję się muzyka (klasyczna): of a musician? A genitive needs something it belongs to.
      const likes = y => y.readings.some(a => a.pos === 'adj' && could(x).some(n => caseOf(n) === 'NOM' && matches(a, n)));
      const stray = onlyNoun(x) && !asked.some(c => /GEN|ACC/.test(c)) && between.every(y => BETWEEN.test(norm(y.t))) && !(next(words, i) && is.nominal(words[i + 1].readings[0]) && !likes(words[i + 1])) && !(next(words, i) && words[i + 1].readings[0].key === 'inf');
      if ((LATER.test(name) && !mine(v) && !(v.key === 'inf' && only(x, ['NOM', 'VOC']))) || !within(stray && alone ? [...objects, 'GEN'] : objects) || !lacks(asked)) return null;
      // Whom it is done to stands there already: Życzę ci | szczęście
      const parts = (PL.frameOf(name) || '').split(' ').map(t => PART[t]).filter(Boolean), given = between.map(y => caseOf(y.readings[0]));
      const open = parts.length ? parts.filter(([c]) => !given.includes(c)) : asked.map(c => [c]);
      // uczyć dzieci matematyki: a person is whom, a thing is what. And what one pays with is no bill.
      const who = PL.isPerson(onlyNoun(x) ? x : N), apt = open.filter(([c, part]) => (part ? (part === 'whom') === who : !(/^(za)?płacić$/.test(name) && could(onlyNoun(x) ? x : N).some(r => PAID_WITH.test(r.word))) || c === 'INS'));
      const want = apt.length ? apt : open;
      if (!want.length) return null;
      return { kind: 'case', want: want.map(([c]) => c), by: name, why: `*${name}* wants the ${list(want.map(([c, who]) => CASE_NAME[c] + (parts.length > 1 ? ` (${who})` : '')))}`, rule: `${(want.find(([c]) => c !== 'ACC') || want[0])[0]}:verbs` };
    }
    // Nie ma mleko. But: Nie ma mama czasu, where what she lacks comes after her
    if (absent) return ofNoun || /^(gorąco|zimno|ciepło|ciemno|jasno|sporo)$/.test(norm(x.t)) || words.slice(Math.max(0, at - 4), at).some(y => norm(y.t) === 'to') || !within(['NOM', 'ACC', 'VOC']) || words.slice(i + 1).some((y, k) => !words.slice(i + 1, i + 2 + k).some(z => z.breaks) && y !== N && is.nominal(y.readings[0]) && !y.had.gov && caseOf(y.readings[0]) === 'GEN') ? null
      : { kind: 'case', want: ['GEN'], by: `nie ${verb.t}`, why: `What there is none of stands in the genitive after *nie ${norm(verb.t)}*`, rule: 'GEN:nie-ma' };
    if (be) {
      const who = subjectOf(words, at), said = !negated || /\.[12]/.test(v.key) || (who && /^(on|ona|oni|one)$/.test(norm(who.x.t)));
      return alone && said && onlyNoun(x) && only(x, ['NOM', 'VOC', ...(/^(dziecko|niemowlę)$/.test(x.readings[0].word) ? ['ACC'] : [])]) && (/^(pres|past|fut|cond)\.1/.test(v.key) || PL.isPerson(x)) ? { kind: 'case', want: ['INS'], by: 'być', why: 'What somebody is stands in the instrumental', rule: 'INS:byc' } : null;
    }
    if (/^(iść|jecha|jeździć|lecieć|lata|płyną|pływać|wraca|wróci|podróżować)|(jecha|jeżdża)ć$/.test(v.word) && could(x).every(r => VEHICLE.test(r.word)) && only(x, objects)) {
      return { kind: 'case', want: ['INS'], by: name, why: 'What you travel by stands in the instrumental', rule: 'INS:means' };
    }
    // Verbs with się, and those that nothing is done to, have no object: uśmiechać się, mieszkać.
    if (/ się$/.test(name) || !PL.takesObject(v.word) || /^(być|nazywać|mieć na)$/.test(name)) return null;
    if (negated) {
      const said = words.slice(Math.max(0, at - 2), at).map(y => norm(y.t));
      const denied = v.key !== 'inf' ? said[said.length - 1] === 'nie' : said[0] === 'nie' && is.verb(words[at - 1].readings[0]);
      return denied && within(objects) ? { kind: 'case', want: ['GEN'], by: 'nie', why: 'After *nie* the object turns into the genitive', rule: 'GEN:negation' } : null;
    }
    // Lubię kawa. You might be spoken to in the middle of it: Słyszysz mama
    const said = !/\.2/.test(v.key) || !PL.isPerson(N || x) || v.word === 'mieć';
    if (alone && said && within(['NOM', 'VOC']) && !ofNoun) return { kind: 'case', want: ['ACC'], by: name, why: `The object of *${name}* stands in the accusative`, rule: alive((N || x).readings[0]) ? 'ACC:anim' : 'ACC:object' };
    return null;
  }

  // Lubię kawę i herbata; Kupuję chleb, masło i woda: what is joined on stands in the same case. Unless it does
  // something itself: Mam psa i kot śpi.
  function joined(x, i, words) {
    const still = only(x, ['NOM', 'VOC']), named = capital(x) && still && !next(words, i);
    let a = i;
    while (!words[a].breaks && words[a - 1] && words[a - 1].readings[0].pos === 'adj' && !is.counts(words[a - 1].readings[0]) && words[a - 1].readings.some(r => caseOf(r) === 'NOM')) a--;      // czarnego kota i duży pies
    if (words[a].breaks || !words[a - 1] || !/^(i|oraz|lub|albo|ani)$/.test(norm(words[a - 1].t)) || !(onlyNoun(x) || named && sure(x)) || !(still || cases(x).size && none(x, ['NOM', 'ACC']) && !next(words, i)) || loose(x) || measures(x) || (capital(x) && !named)) return null;
    for (let k = i + 1; words[k] && !words[k].starts; k++) if (is.verb(words[k].readings[0]) || /^(też|także|również|nie|tak)$/.test(norm(words[k].t))) return null;      // Lubię kawę i mój brat też
    let k = a - 2;
    while (words[k] && onlyNoun(words[k]) && words[k].gap === ',' && words[k - 1] && onlyNoun(words[k - 1])) k--;
    const A = words[k];
    if (A && A !== words[a - 2] && [...cases(words[a - 2])].some(c => /DAT|INS|LOC/.test(c) && cases(x).has(c))) return null;      // w tym sezonie, aksamitowi i welurowi: those two are a pair
    if (!A || !onlyNoun(A) || caseOf(A.readings[0]) === 'NOM' && !cases(A).has('ACC') && !(afterVerb(A, k, words) || afterPreposition(A, k, words))) return null;
    const { gov, verb } = A.had;
    let b = k;
    while (b > 0 && !words[b].breaks && words[b - 1].readings[0].pos === 'adj') b--;
    if (words[a - 1].gap === ',' && norm((words[b - 1] || { t: '' }).t) !== norm(words[a - 1].t)) return null;      // Albo ty jesteś w błędzie, albo twój brat
    // Wszedł chłopak z psem i dziewczyna: she may have come in with him
    let p = k;
    while (gov && p > 0 && !words[p].breaks && words[p].readings[0].kind !== 'prep') p--;
    const H = gov && !words[p].breaks && words[p - 1];
    if (H && is.nominal(H.readings[0]) && cases(x).has(caseOf(H.readings[0]))) return null;
    const f = afterVerb(A, k, words) || afterPreposition(A, k, words) || matching(A, k, words);
    if (f && f.want) return { ...f, why: `It is joined to *${A.t}* and takes the same case, the ${CASE_NAME[f.want[0]]}` };
    const c = gov ? caseOf(A.readings[0]) : verb && settled(words, verb) ? wantedHere(A, k, words)[0] : null;
    if (!c || c === 'NOM' || !cases(A).has(c) || (gov && !gov.cases.includes(c)) || (!still && ([...cases(A)].some(y => cases(x).has(y)) || (verb && !gov && !mine(verb.readings[0]))))) return null;
    const c2 = H && H.readings[0].pos === 'noun' && !PL.isPerson(x) && caseOf(H.readings[0]), or = c2 && c2 !== c && c2 !== 'NOM' ? [c2] : [];      // kawę z mlekiem i woda: with water, or a water too
    return { kind: 'case', want: [c, ...or], by: A.t, why: `It is joined to *${A.t}* and takes the same case, the ${CASE_NAME[c]}${or.length ? `, or to *${H.t}*, which is ${CASE_NAME[c2]}` : ''}`, rule: gov ? PL.prepRule(gov.word, c) : c === 'ACC' ? (alive(x.readings[0]) ? 'ACC:anim' : 'ACC:object') : c === 'GEN' && A.had.negated ? 'GEN:negation' : `${c}:verbs` };
  }

  // Kocham ty, Widzę on, Pomagam ona: a pronoun left as the dictionary has it. Idę ja: that is emphasis.
  const SHORT = { ja: 'mnie mnie mi mną', ty: 'cię cię ci tobą', on: 'go go mu nim', ona: 'jej ją jej nią', ono: 'go je mu nim', my: 'nas nas nam nami', wy: 'was was wam wami', oni: 'ich ich im nimi', one: 'ich je im nimi' };
  function pronoun(x, i, words) {
    const w = norm(x.t), { verb, gov, asks, be, negated, many } = x.had, N = next(words, i) ? words[i + 1] : null;
    // Idę do go, dla jego: after a preposition the longer form, with its n-
    // But: lepszy od jego, his; zamiast mi pomóc; grać w go.
    const his = /^(jego|jej|ich)$/.test(w);
    if (gov && !/^(zamiast|w)$/.test(gov.word) && /^(go|jego|mu|jemu|jej|ją|ich|im|cię|ci|mi)$/.test(w) && words[i - 1].readings[0].kind === 'prep' && !(his && (/^(od|z|na|niż)$/.test(gov.word) || (N && (is.nominal(N.readings[0]) || !N.readings[0].sure))))) {
      const L = PL.LEX[(x.readings.find(r => r.pos === 'pron') || {}).word], want = L ? likelyAfter(x, i, words) : [];
      const now = [...new Set(want.flatMap(c => (L.forms[c] || []).filter(f => (/^(ja|ty)$/.test(L.lemma) ? !/^(mi|ci|cię)$/.test(f) : f[0] === 'n')).slice(0, 1)))].slice(0, 2);
      return now.length && !now.includes(w) ? { kind: 'case', now, by: gov.word, why: `After *${gov.word}* a pronoun takes its longer form`, rule: /^n/.test(now[0]) ? 'PRON:n-forms' : 'PRON:short' } : null;
    }
    if (!SHORT[w] || !verb || gov || be || many || !verb.readings[0].sure || verb.readings[0].kind !== 'form' || !settled(words, verb)) return null;
    const v = verb.readings[0], at = words.indexOf(verb), name = x.had.name || PL.dictionaryForm(verb), who = (v.key === 'inf' && verb.had.verb ? verb.had.verb.readings[0].key : v.key).split('.')[1];
    if (who === WHO[w][0] || words.slice(at + 1, i).some(y => !BETWEEN.test(norm(y.t)))) return null;
    for (let k = i + 1; words[k] && !words[k].breaks; k++) if (is.finite(words[k].readings[0])) return null;              // Myślę on wie: a comma is missing, no case
    const asked = asks.filter(c => CASE_NAME[c]), c = asked.find(y => y !== 'ACC') || (/ się$/.test(name) || !PL.takesObject(v.word) ? asked[0] : negated ? 'GEN' : 'ACC');
    if (!c || c === 'NOM') return null;
    return { kind: 'case', now: [SHORT[w].split(' ')[['GEN', 'ACC', 'DAT', 'INS'].indexOf(c)]].filter(Boolean), by: name, why: c === 'GEN' && negated ? 'After *nie* the object turns into the genitive' : `The object of *${name}* stands in the ${CASE_NAME[c]}`, rule: 'PRON:short' };
  }

  // nowy książka: no way for the two to stand in the same case, number and gender. Left out are adjectives
  // that bring something of their own (pełny wody) and those that stand alone (o szóstej).
  const FREE = /^(przydatny|pomocny|przychylny|bliższy|zadowolony|pełny|pełen|wart|warty|pewny|pewien|ciekawy|ciekaw|(nie)?świadomy|(nie)?świadom|godny|głodny|syty|podobny|równy|bliski|wolny|chory|winny|winien|dany|zdolny|gotowy|gotów|wierny|obcy|znany|drogi|miły|wdzięczny|posłuszny|bogaty|ubogi|pierwszy|drugi|trzeci|czwarty|piąty|szósty|siódmy|ósmy|dziewiąty|dziesiąty|.*nasty|.*dziesty|wspólny|przeciwny|właściwy|typowy|potrzebny|niezbędny|możliwy|dostępny|przyjazny|szczęśliwy|dumny)$/;
  const ORDINAL = /^(pierwszy|drugi|trzeci|czwarty|piąty|szósty|siódmy|ósmy|dziewiąty|dziesiąty|ostatni|następny)$/;
  const LANGUAGE = /^(polski|angielski|niemiecki|francuski|rosyjski|hiszpański|włoski|fiński|szwedzki|norweski|duński|czeski|słowacki|ukraiński|węgierski|portugalski|łaciński|grecki|turecki|arabski|japoński|chiński|koreański)$/;
  const ALONE = /^((inn|niektó|niejedn|poszczegó).*(i|ych|ym|ymi|rzy)|każdego|każdemu|żadnego|innego|innemu)$/;
  function adjective(x, i, words) {
    const N = words[i + 1], P = x.breaks ? null : words[i - 1];
    if (next(words, i) && sounds(N, 'INS') && could(x).some(r => cell(r) === 'f.INS')) return null;                      // z moją siostrom: it is the noun
    if (!next(words, i) || !sure(x) || !onlyNoun(N) || loose(N) || capital(N) || N.digits) return null;
    if (/\//.test(x.gap) || (words[i + 2] && /\//.test(words[i + 2].gap))) return null;                                   // na twojego/twoją partnera/partnerkę
    if (x.breaks && !x.starts && x.readings.some(r => r.word === 'ten')) for (let k = i; k > 0 && !words[k].starts; k--) if (/^(kto|kogo|komu|kim|czyj.*)$/.test(norm(words[k - 1].t))) return null;      // Kto rózeg żałuje, ten dziecię popsuje: he
    // długi włosy: right before a noun that is no genitive it can hardly be a noun itself, debts
    const those = x.starts && norm(x.t) === 'ci';      // Ci koty: at the start it is hardly "to you"
    const mostly = those || (x.readings[0].pos === 'adj' && !cases(N).has('GEN')) ? could(x).filter(r => r.pos === 'adj') : could(x), one = ONE.test(norm(x.t)) && (x.had.gov || x.had.verb) && !(P && is.counts(P.readings[0]));      // trzydzieści jeden dni
    if ((loose(x) && !points(x) && !one && !those) || !mostly.length || !mostly.every(r => r.pos === 'adj' && PL.lexOf(r.word) && r.key !== 'po')) return null;
    if (x.had.be && !x.had.gov && caseOf(N.readings[0]) !== 'NOM') {      // Jest dobry lekarzem
      return only(N, ['INS']) && PL.isPerson(N) && none(x, ['INS']) && !FREE.test(x.readings[0].word) && !fromVerb(x.readings[0]) ? { kind: 'case', want: ['INS'], by: N.t, why: `It has to match *${N.t}*: ${CASE_NAME.INS}`, rule: 'INS:byc' } : null;
    }
    if (mostly.some(r => FREE.test(r.word) || (is.counts(r) && !one) || fromVerb(r))) return null;
    if (ALONE.test(norm(x.t)) || caseOf(N.readings[0]) === 'INS' && measures(N) || /^czasy$/.test(norm(N.t))) return null;      // inni autobusem; stare jesienią; ostatnimi czasy
    if (x.had.gov && LANGUAGE.test(x.readings[0].word)) return null;                                                    // w niemieckim: in German
    if (x.readings[0].word === 'złoty' && P && (P.digits || is.counts(P.readings[0]))) return null;                    // od stu złotych wstęp jest wolny: money
    if (P && norm(P.t) === 'za' && norm(x.t) === 'złe') return null;                                                  // mieć komuś za złe
    if (/(ych|ym|ymi|ich|im|imi)$/.test(norm(x.t)) && ![...cases(N)].some(c => cases(x).has(c))) return null;             // wyślij znajomym zdjęcie: people
    // w dni szkolne wieczorami; sieci informacyjnej i komunikacyjnej świat …
    const after = P && /^(i|oraz|lub|albo|czy|ani)$/.test(norm(P.t)) && !P.breaks ? words[i - 2] : null;
    if (after && after.readings.some(a => a.pos === 'adj' && x.readings.some(b => cell(a) === cell(b)))) return null;
    if (P && P.readings.some(n => n.pos === 'noun' && PL.LEX[n.word] && x.readings.some(a => matches(a, n)))) return null;
    const goes = (a, n) => matches(a, n) && !(cell(a) === 'm.ACC' && alive(n) && !/ego$/.test(norm(x.t)));                // mój psa: mojego
    if (could(N).some(n => mostly.some(a => goes(a, n)))) return null;
    if (could(N).some(n => mostly.some(a => matches(a, n))) && next(words, i + 1) && onlyNoun(words[i + 2]) && could(words[i + 2]).some(n => mostly.some(a => goes(a, n)))) return null;      // ten brata samochód
    // Mam dużą sypialnie: the noun has lost its tail. Młodzi ludzi wiedzą: the verb says that they are its subject.
    const tail = norm(N.t).replace(/e$/, 'ę'), whole = tail !== norm(N.t) && mostly.some(a => cell(a) === 'f.ACC') && (PL.FORM_INDEX[tail] || []).find(f => f.key === 'sg.ACC' && could(N).some(n => n.word === f.lemma));
    if (whole) return { x: N, kind: 'letter', now: [tail], why: `${PL.marksWhy(N.t, tail)}. *${norm(x.t)}* is the accusative of one thing`, rule: 'ACC:object' };
    const V = next(words, i + 1) ? words[i + 2] : null;
    if (V && sure(V) && is.finite(V.readings[0]) && /\.3pl/.test(V.readings[0].key) && mostly.some(a => cell(a) === 'v.NOM') && could(N).every(n => slotOf(n) === 'v' || slotOf(n) === 'p') && !cases(N).has('NOM') && !x.had.gov) return { x: N, kind: 'agree', want: ['NOM'], by: x.t, why: `It has to match *${x.t}*: nominative, for it is they who do it`, rule: 'NOM:subject' };
    // Which of the two is wrong? The one that is not in the case the words before them ask for.
    const wanted = wantedHere(x, i, words), right = could(N).filter(r => wanted.includes(caseOf(r))), n = right[0] || N.readings[0];
    if (wanted.length && !right.length && mostly.some(a => wanted.includes(caseOf(a)) && [slotOf(n), slotOf(n) === 'p' ? 'v' : null].includes(cell(a).split('.')[0]))) return null;      // nowy samochodu: see matching()
    if (norm(x.t) === 'tą' && caseOf(n) === 'ACC') return { kind: 'agree', by: N.t, now: ['tę'], why: 'Written Polish has *tę* before an accusative; *tą* is common in speech', rule: 'ADJ:agree' };
    // na stary biuro: na takes the accusative too, so the noun may be right as it stands
    const asItIs = right.length || !wanted.length || (x.had.gov && x.had.gov.cases.includes(caseOf(n)) && !afterPreposition(N, i + 1, words));
    const c = asItIs ? caseOf(n) : wanted[0], key = `${slotOf(n)}.${c}`, L = PL.lexOf(x.readings[0].word);
    const forms = (L.forms[key] || []).filter(f => key !== 'm.ACC' || !alive(n) || /ego$/.test(f));
    return { kind: 'agree', by: N.t, noun: N, cell: key, now: forms.slice(0, 1), why: `It has to match *${asItIs ? N.t : bare(N.readings[0].word)}*: ${key.startsWith('p.') && x.readings.some(r => /^v\./.test(cell(r))) ? 'plural, no men' : PL.ADJ_SLOT_WORDS[key.split('.')[0]]}, ${CASE_NAME[c]}`, rule: 'ADJ:agree' };
  }

  // What the words before it ask for, where that is certain.
  function wantedHere(x, i, words) {
    const { gov, verb, asks, negated, be, none: absent, many, ofNoun } = x.had;
    if (gov) return likelyAfter(x, i, words);
    if (absent && !many) return ['GEN'];
    if (!verb || many || ofNoun || be || !verb.readings[0].sure || !settled(words, verb)) return [];
    const asked = plainCases(asks, x.had.name || PL.dictionaryForm(verb));
    return asked.length ? asked : [negated ? 'GEN' : 'ACC'];
  }

  // Znam tych studenci. But: Do tego pies szczeka; Z tym student miał kłopot; Nie powiedział tego lekarz. The word may stand alone,
  // so somebody must have done something already and nobody may do anything after it.
  function shows(A, x, i, words) {
    if (!could(A).every(r => /^(ten|tamten|taki)$/.test(r.word)) || !only(x, ['NOM', 'VOC'])) return false;
    let k = i, V = null;
    while (next(words, k)) if (is.verb(words[++k].readings[0])) return false;
    for (let b = i; b > 0 && !V && !words[b].breaks; b--) if (is.verb(words[b - 1].readings[0])) V = words[b - 1];
    return !!V && settled(words, V);
  }

  // nową książka, nowy samochodu: the adjective is in order, the noun after it is not
  function matching(x, i, words) {
    const A = x.breaks ? null : words[i - 1], wanted = wantedHere(x, i, words);
    if (!A || !wanted.length || !onlyNoun(x) || loose(x) || capital(x) || measures(x) || !none(x, wanted) || (loose(A) && !shows(A, x, i, words)) || !sure(A)) return null;
    if (x.had.gov && LANGUAGE.test(A.readings[0].word)) return null;
    if (!could(A).every(r => r.pos === 'adj' && PL.lexOf(r.word) && r.key !== 'po' && !is.counts(r) && !FREE.test(r.word) && !fromVerb(r)) || ALONE.test(norm(A.t))) return null;
    if (could(x).some(n => could(A).some(a => matches(a, n)))) return null;
    const c = wanted.find(w => could(A).some(a => caseOf(a) === w));
    if (!c) return null;
    const right = could(A).filter(a => caseOf(a) === c).map(a => cell(a).split('.')[0]);
    if (!could(x).some(n => right.includes(slotOf(n)) || (right.includes('v') && slotOf(n) === 'p'))) return null;
    return { kind: 'agree', want: [c], by: A.t, why: `It has to match *${A.t}*: ${CASE_NAME[c]}`, rule: x.had.gov ? PL.prepRule(x.had.gov.word, c) : c === 'ACC' ? 'ACC:object' : c === 'GEN' && x.had.negated ? 'GEN:negation' : `${c}:verbs` };
  }

  /* ── The verb and who does it ── */

  // Is it a finite verb and nothing else? Był could be "former", but hardly right after a subject.
  const onlyVerb = x => sure(x) && is.finite(x.readings[0]) && could(x).every(r => (is.finite(r) && PL.LEX[r.word]) || r.word === 'były');
  const doing = x => could(x).filter(is.finite);
  function person(x, i, words) {
    if (x.breaks || !onlyVerb(x)) return null;
    const doer = subjectOf(words, i);
    if (!doer || doing(x).some(y => doer.who.some(w => fits(y, w)))) return null;
    const S = doer.x, p = norm(S.t), r = x.readings[0], L = PL.LEX[r.word], [who] = doer.who, [t, , sex] = r.key.split('.');
    // Książka czytasz: hardly a subject, rather an object left in its dictionary form
    const name = PL.dictionaryForm(x), c = plainCases(PL.asksOf(name), name)[0] || (/ się$/.test(name) || !PL.takesObject(r.word) || r.word === 'być' ? null : 'ACC');
    if (!WHO[p] && mine(r) && !/^m[12]$/.test(PL.LEX[S.readings[0].word].g) && c && !PL.isMotion(r.word) && !LATER.test(name)) {
      return { x: S, kind: 'case', want: [c], by: name, why: `With *${norm(x.t)}* it is the object of *${name}* and stands in the ${CASE_NAME[c]}`, rule: c === 'ACC' ? 'ACC:object' : `${c}:verbs` };
    }
    if (/^[12]/.test(who[0]) && /^(past|cond)\.3/.test(r.key) && doer.before.some(y => /(ś|m|śmy|ście)$/.test(norm(y.t)))) return null;
    const slot = sex ? `.${who[1] || (who[0].endsWith('pl') ? 'v' : 'm')}` : '';
    const now = (L.forms[`${t}.${who[0]}${slot}`] || L.forms[`${t}.${who[0]}`] || []).slice(0, 1);
    return { kind: 'person', by: S.t, now, why: matchWhy(S, who, r), rule: PL.whyOf({ ...x, readings: [{ ...r, key: `${t}.${who[0]}${slot}` }] }).form };
  }

  // Mój zegarek są: singular. Pociąg przyjechała: masculine. Of people, and of several together, it says who they are.
  function matchWhy(S, who, r) {
    const n = S.readings[0], [p, g] = who, own = n.pos === 'noun' && (slotOf(n) === 'p' || slotOf(n) === 'v' ? '3pl' : '3sg') === p;
    const said = !own ? null : r.key.split('.')[1] !== p ? (p === '3pl' ? 'plural' : 'singular') : p === '3sg' && !PL.isPerson(S) ? PL.ADJ_SLOT_WORDS[g] : null;
    return said ? `It has to match *${S.t}*, which is ${said}` : `It has to match *${S.t}*: ${PL.whoIs(who)}`;
  }

  const FEW = /^(dwa|dwie|trzy|cztery|oba|obie|obydwa|obydwie)$/;

  // Gdzie jest moje okulary? To jest moi rodzice. Boli mnie nogi. The subject comes after these, and they have to match it.
  const AFTER = /^(kosztować|(roz)?boleć|(s)?podobać się|(za)?smakować|przyda(wa)?ć się|(przy)?śnić się|zdarz(ać|yć) się|(za|s)?kończyć się|zacząć się|zaczynać się|wybuch(ać|nąć)|przyjść|przyjechać|należeć się)$/;
  const UNIT = /^(.*metr|cal|stopa|mila|gram|dekagram|tona|stopień|piętro|przecznica|dolar|funt|jen|grosz|punkt|dekada|pokolenie)$/;
  const PASS = /^(się|mi|ci|mu|jej|nam|wam|im|mnie|cię|go|ją|nas|was|ich|jego|to|tu|tutaj|tam|już|jeszcze|też|teraz|bardzo|dziś|dzisiaj|zawsze)$/;
  function comesAfter(x, i, words) {
    if (!onlyVerb(x) || !doing(x).every(r => /\.3(sg|pl)/.test(r.key)) || !(x.readings[0].word === 'być' || AFTER.test(PL.dictionaryForm(x)))) return null;
    const r = x.readings[0], be = r.word === 'być', [t, p] = r.key.split('.');
    for (let k = i; k > 0 && !words[k].breaks; k--) {
      const y = words[k - 1];
      if (/^(co|kto|kim|czym|z|ze|i|oraz|albo|lub)$/.test(norm(y.t)) || is.verb(y.readings[0])) return null;
      if (be ? /^(nie|ile|ilu)$/.test(norm(y.t)) || AMOUNT.test(norm(y.t)) || (is.nominal(y.readings[0]) && !y.had.gov && norm(y.t) !== 'to') : norm(y.t) !== 'ile' && is.nominal(y.readings[0]) && !y.had.gov && caseOf(y.readings[0]) === 'NOM') return null;
    }
    let j = i + 1;
    while (words[j] && !words[j].breaks && PASS.test(norm(words[j].t))) j++;
    const from = j;
    while (words[j] && !words[j].breaks && sure(words[j]) && (FEW.test(norm(words[j].t)) || (words[j].readings[0].pos === 'adj' && !is.counts(words[j].readings[0])))) j++;
    const N = words[j], some = words.slice(from, j);
    if (!N || N.breaks || !onlyNoun(N) || loose(N) || measures(N) || could(N).some(is.time) || N.digits || UNIT.test(N.readings[0].word) || BIG.test(N.readings[0].word) || /^(wstyd|żal|szkoda|strach|brak|czas|pora)$/.test(N.readings[0].word)) return null;      // Było mi wstyd.
    if (some.some(a => FREE.test(a.readings[0].word) || fromVerb(a.readings[0])) || (be && !some.length && cases(N).has('GEN')) || (words[j + 1] && norm(words[j + 1].t) === 'temu')) return null;      // To jest warte uwagi.
    if (jolly(N)) return null;
    const subjects = could(N).filter(n => caseOf(n) === 'NOM' && some.every(a => is.counts(a.readings[0]) || a.readings.some(b => matches(b, n))));
    if (!subjects.length || subjects.some(n => doing(x).some(y => fits(y, [cell(n).startsWith('sg') ? '3sg' : '3pl', slotOf(n)])))) return null;
    // Są mama i tata; Była mama z dziećmi
    for (let k = j + 1; words[k] && !words[k].starts; k++) if (/^(i|oraz|z|ze|a|albo|lub|ani)$/.test(norm(words[k].t)) || words[k].breaks) return null;
    const n = subjects[0], who = [cell(n).startsWith('sg') ? '3sg' : '3pl', slotOf(n)], forms = PL.LEX[r.word].forms;
    return { kind: 'person', by: N.t, now: (forms[`${t}.${who.join('.')}`] || forms[`${t}.${who[0]}`] || []).slice(0, 1), why: matchWhy(N, who, r), rule: PL.whyOf({ ...x, readings: [{ ...r, key: forms[`${t}.${who.join('.')}`] ? `${t}.${who.join('.')}` : `${t}.${who[0]}` }] }).form };
  }

  // Ona jest głodny, Dom jest duża, Byłem zmęczona: what is said of somebody takes their gender.
  const STATE = /^(być|czuć się|poczuć się|wydawać się|zrobić się|zostać)$/;
  // Where only the verb says who it is about
  const SAID = { '1sg.m': 'is said by a man', '1sg.f': 'is said by a woman', '2sg.m': 'is said to a man', '2sg.f': 'is said to a woman', '3sg.m': 'is about a “he”', '3sg.f': 'is about a “she”',
    '1pl.v': 'is said by men, or with a man among them', '1pl.p': 'is said by women', '2pl.v': 'is said to men, or with a man among them', '2pl.p': 'is said to women', '3pl.v': 'is about men, or people with a man among them', '3pl.p': 'is about women, or things' };
  const HOW = /^(bardzo|tak|dość|dosyć|całkiem|zupełnie|prawie|zbyt|za|trochę|naprawdę|strasznie|okropnie|coraz|bardziej|najbardziej|równie|wciąż|nadal|wczoraj|kiedyś)$/;
  function predicate(x, i, words) {
    const V = x.had.verb, N = next(words, i) ? words[i + 1] : null;
    if (x.breaks || !V || x.had.gov || x.had.many || !sure(x) || !could(x).every(r => r.pos === 'adj') || !cases(x).has('NOM') || is.counts(x.readings[0]) || /^(ten|to|taki|jaki|który|czyj)$/.test(x.readings[0].word) || norm(x.t) === 'samo') return null;
    const v = V.readings[0], at = words.indexOf(V), name = PL.dictionaryForm(V);
    if (!v.sure || !is.finite(v) || !STATE.test(name) || (N && (is.nominal(N.readings[0]) || !N.readings[0].sure))) return null;
    if (words.slice(at + 1, i).some(y => !HOW.test(norm(y.t)) && !BETWEEN.test(norm(y.t)))) return null;
    const S = subjectOf(words, at), [t, p, g] = v.key.split('.');
    const from = S && S.who.some(w => w[0] === p) ? S.who.filter(w => w[0] === p && w[1]).map(w => w[1]) : [];
    const slots = from.length ? from : g ? [g] : /pl/.test(p) ? ['v', 'p'] : /^3/.test(p) ? [] : ['m', 'f'];
    if (!slots.length || (g === 'n' && !from.length) || could(x).some(a => slots.includes(cell(a).split('.')[0]) && caseOf(a) === 'NOM')) return null;
    if (!from.length && words.slice(0, at).some((y, k) => !words.slice(k + 1, at + 1).some(z => z.breaks) && is.nominal(y.readings[0]) && !y.had.gov)) return null;      // who it is about stands there after all, only not clearly
    const L = PL.lexOf(x.readings[0].word), prefix = /^(pp|pa)\./.test(x.readings[0].key || '') ? `${x.readings[0].key.split('.')[0]}.` : '';
    const now = [...new Set(slots.flatMap(s => (L && L.forms[`${prefix}${s}.NOM`] || []).slice(0, 1)))].slice(0, 2);
    const own = `*${norm(V.t)}* ${SAID[`${p}.${g}`] || (/pl/.test(p) ? 'is about several' : 'is about one person')}: ${now.length > 1 ? `*${now[0]}* for ${/pl/.test(p) ? 'men, or with a man among them' : 'a man'}, *${now[1]}* for ${/pl/.test(p) ? 'women' : 'a woman'}` : `*${now[0]}*`}`;
    const other = !from.length && /^[12]sg$/.test(p) && { m: 'f', f: 'm' }[g], twin = other && could(x).some(a => cell(a) === `${other}.NOM`) && (PL.lexOf(v.word).forms[`${t}.${p}.${other}`] || [])[0];
    const also = twin ? `. A ${other === 'f' ? 'woman' : 'man'} ${p === '1sg' ? 'says' : 'hears'} *${twin} ${norm(x.t)}*` : '';
    return now.length ? { kind: 'agree', by: from.length ? S.x.t : V.t, now, why: from.length ? `It is said of *${S.x.t}*: ${list(slots.map(s => PL.ADJ_SLOT_WORDS[s]))}` : own + also, rule: 'ADJ:agree' } : null;
  }

  // pięć koty, pięć książki, dużo czas
  const FIVE_UP = /^(pięć|sześć|siedem|osiem|dziewięć|dziesięć|sto|parę|kilka.*|.+(naście|dzieścia|dzieści|dziesiąt|sta|ście|set))$/;
  // Much of these, not many: dużo czasu. Many times, many waters is something else.
  const MASS = /^(czas|woda|mleko|kawa|herbata|cukier|sól|masło|mięso|ryż|makaron|chleb|śnieg|deszcz|piasek|powietrze|światło|praca|szczęście|energia|radość|miłość|wiedza|gotówka|kasa|alkohol|wino|jedzenie|picie|zdrowie|hałas|kurz|krew|olej|benzyna|prąd|ruch|złoto|cierpliwość|odwaga|pomoc)$/;
  const counts = w => !!w && sure(w) && (FIVE_UP.test(w.readings[0].word) || !!w.readings[0].men) && is.counts(w.readings[0]) && could(w).some(r => caseOf(r) === 'NOM');      // pięć, dwóch
  function counted(x, i, words) {
    const { many } = x.had, amount = many && /^(dużo|mało|wiele|mnóstwo)$/.test(norm(many.t));
    if (many && norm(x.t) === 'złote' && counts(many) && !many.had.gov) return { kind: 'count', want: ['GEN'], by: many.t, now: ['złotych'], why: `After *${norm(many.t)}* comes the genitive plural`, rule: 'NUM:form' };
    const years = many && norm(x.t) === 'lata';                        // which is "flies" as well
    if (norm(x.t) === 'lata' && x.had.verb && x.had.verb.readings[0].word === 'mieć' && !x.had.gov && words.some((y, k) => k < i && norm(y.t) === 'ile' && !words.slice(k + 1, i + 1).some(z => z.breaks))) return { kind: 'count', want: ['GEN'], by: 'ile', now: ['lat'], why: 'After *ile* comes the genitive plural', rule: 'GEN:quantity' };
    const plural = many && !many.had.gov && counts(many) && (onlyNoun(x) || years) && !could(x).some(r => cell(r) === 'pl.GEN');
    if (!many || !(onlyNoun(x) || years) || x.breaks || !(plural || only(x, ['NOM', 'ACC', 'VOC'])) || capital(x) || loose(x)) return null;
    if (!amount && !(sure(many) && is.number(many.readings[0]) && many.readings.every(r => !is.counts(r) || /NOM|ACC|VOC/.test(caseOf(r))))) return null;
    if (words[i - 2] && !many.breaks && words[i - 2].readings[0].pos === 'noun') return null;      // metr osiemdziesiąt wzrostu
    if (years && plural) return { kind: 'count', want: ['GEN'], by: many.t, now: ['lat'], why: `After *${norm(many.t)}* comes the genitive plural`, rule: 'NUM:form' };
    if (/^ob(oje|ydwoje)$/.test(norm(many.t)) || (!many.breaks && words[i - 2] && /^(nie|na|o)$/.test(norm(words[i - 2].t)))) return null;      // oboje rodzice; nie tyle brak …, co …
    const verb = next(words, i) && words[i + 1].readings[0];
    if (norm(many.t) === 'ile' && verb && /^(pres|past|fut|cond)\.3sg/.test(verb.key || '') && could(x).some(r => cell(r) === 'sg.NOM')) return null;      // Ile bilet kosztuje?
    const { forms } = PL.LEX[x.readings[0].word];
    if (amount && MASS.test(x.readings[0].word)) return { kind: 'count', want: ['GEN'], by: many.t, now: forms['sg.GEN'].slice(0, 1), why: `After *${norm(many.t)}* comes the genitive`, rule: 'GEN:quantity' };
    return { kind: 'count', want: ['GEN'], by: many.t, now: [...(amount && !(alive(x.readings[0]) || PL.isPerson(x)) ? forms['sg.GEN'] || [] : []), ...(forms['pl.GEN'] || [])].slice(0, 2), why: `After *${norm(many.t)}* comes ${amount ? 'the genitive' : 'the genitive plural'}`, rule: 'GEN:quantity' };
  }

  // od pięć lat, z dwa siostry: a number has cases like any other word, and what it numbers follows it: od pięciu lat,
  // z dwiema siostrami. With what is measured *z* is "about": z pięć minut; and *około* people use both ways.
  function numberAfter(x, i, words) {
    const { gov } = x.had, number = y => !!y && sure(y) && is.counts(y.readings[0]) && could(y).every(r => is.counts(r) || cell(r) === 'v.NOM') && !!PL.LEX[y.readings[0].word].goes;      // trzydzieści: the thirtieth men, too
    if (!gov || x.breaks || !number(x) || ONE.test(norm(x.t)) || words[i - 1].readings[0].kind !== 'prep' || /^(około|ponad|plus|minus)$/.test(gov.word)) return null;
    let k = i + 1;
    while (words[k] && !words[k].breaks && number(words[k])) k++;
    const from = k;
    while (words[k] && !words[k].breaks && words[k].readings[0].pos === 'adj' && !FREE.test(words[k].readings[0].word)) k++;
    const N = words[k], some = words.slice(from, k), numbers = words.slice(i, from), last = numbers[numbers.length - 1];
    if (!N || N.breaks || N.digits || !onlyNoun(N) || N.name || BIG.test(N.readings[0].word) || (/^ze?$/.test(gov.word) && (measures(N) || (!gov.own.length && !FEW.test(norm(x.t)))))) return null;
    if (casesFor(x, i, words).some(c => cases(x).has(c))) return null;
    const [c] = likelyAfter(x, i, words), L = PL.LEX[N.readings[0].word], sex = { f: 'f', m1: 'v' }[L.g] || 't', cellOf = `${sex === 'v' ? 'v' : 'p'}.${c}`;
    const shape = y => { const { forms, goes } = PL.LEX[y.readings[0].word]; return (forms[c] || []).find(f => goes[`${c}.${f}`] === sex) || (forms[c] || []).find(f => !goes[`${c}.${f}`]); };
    const now = [...numbers.map(shape), ...some.map(y => ((PL.lexOf(y.readings[0].word) || {}).forms || {})[cellOf]?.[0]), (L.forms[`pl.${c}`] || [])[0]];
    if (now.some(f => !f)) return null;
    const why = `Numbers have cases too: after *${gov.word}* comes the ${CASE_NAME[c]}`;
    return { kind: 'case', want: [c], by: gov.word, now: [], why, rule: 'NUM:case', fix: norm(N.t) === now[now.length - 1] && !some.length ? { from: x, to: last, text: now.slice(0, numbers.length).join(' ') } : { from: x, to: N, text: now.join(' ') } };
  }

  // dwa siostry, dwie koty, trzy książek. What stands before the number could be what it numbers: rozdział dwa.
  function few(x, i, words) {
    const N = next(words, i) ? words[i + 1] : null, before = x.breaks ? null : words[i - 1];
    if (/^(dwóch|dwu|trzech|czterech)$/.test(norm(x.t)) && N && onlyNoun(N) && !capital(N) && !loose(N) && could(N).every(r => /^(pl\.(NOM|ACC|VOC)|sg\.(NOM|GEN|ACC|VOC))$/.test(cell(r)))) {
      // Nie mam dwóch siostry → sióstr; Mam dwóch siostry → dwie
      const n = N.readings[0], men = could(N).every(r => PL.LEX[r.word].g === 'm1'), asked = wantedHere(x, i, words), gen = x.had.gov ? casesFor(x, i, words).includes('GEN') : men || asked.includes('GEN');
      const now = PL.formsAt(PL.LEX[n.word], 'pl.GEN')[0], few = { dw: ['dwa', 'dwie'], tr: ['trzy', 'trzy'], cz: ['cztery', 'cztery'] }[norm(x.t).slice(0, 2)][PL.LEX[n.word].g === 'f' ? 1 : 0];
      if (gen) return { x: N, kind: 'count', now: [now], by: x.t, why: `After *${norm(x.t)}* comes the genitive plural`, rule: 'NUM:two' };
      return asked.includes('ACC') && !x.had.gov ? { kind: 'count', now: [], fix: { from: x, to: N, text: `${few} ${PL.LEX[n.word].forms['pl.NOM'][0]}` }, by: N.t, why: `*${norm(x.t)}* is for men, or for the genitive. Here it is *${few}*`, rule: 'NUM:two' } : null;
    }
    if (!FEW.test(norm(x.t)) || !N || !onlyNoun(N) || capital(N) || loose(N) || could(N).some(r => r.word === 'procent') || only(N, ['INS']) || (before && before.readings[0].pos === 'noun')) return null;
    const L = PL.LEX[x.readings[0].word], sex = [...new Set(could(N).map(r => (r.things ? 't' : { f: 'f', m1: 'v' }[PL.LEX[r.word].g] || 't')))];      // dwa dzieciaki
    if (sex.length > 1) return null;
    const noun = PL.LEX[N.readings[0].word], both = (now, k) => { const f = (noun.forms[k] || [])[0]; return !f || could(N).some(r => cell(r) === k) ? { now: [now] } : { now: [], fix: { from: x, to: N, text: `${now} ${f}` } }; };
    const fit = (L.forms.NOM || []).filter(f => { const g = L.goes[`NOM.${f}`]; return !g || g === sex[0] || (g === 'x' && sex[0] !== 'v'); });
    if (noun.lemma === 'dziecko') return { kind: 'count', now: [{ dwa: 'dwoje', dwie: 'dwoje', trzy: 'troje', cztery: 'czworo' }[norm(x.t)] || 'oboje'], by: N.t, why: 'Children are counted with *dwoje, troje, czworo*', rule: 'NUM:two' };
    if (!fit.includes(norm(x.t)) && sex[0] === 'v') {
      // dwa studenci → dwaj; trzy brata → trzech braci; Mam dwa bracia → dwóch
      const all = could(N).some(r => cell(r) === 'pl.NOM') && !wantedHere(x, i, words).some(c => c !== 'NOM'), now = fit.find(f => (all ? /j$/ : /(ch|u)$/).test(f));
      return now ? { kind: 'count', ...both(now, all ? 'pl.NOM' : 'pl.GEN'), by: N.t, why: `Men have a number form of their own${all ? '' : `: *${now} ${(noun.forms['pl.GEN'] || [''])[0]}*`}`, rule: 'NUM:two' } : null;
    }
    if (!fit.includes(norm(x.t))) return { kind: 'count', ...both(fit[0], 'pl.NOM'), by: N.t, why: `*${noun.lemma}* is ${sex[0] === 'f' ? 'feminine' : 'not feminine'}`, rule: 'NUM:two' };
    if (could(N).some(r => cell(r) === 'pl.NOM') || !noun.forms['pl.NOM']) return null;
    return { x: N, kind: 'count', want: ['NOM'], now: noun.forms['pl.NOM'].slice(0, 1), by: x.t, why: `After *${norm(x.t)}* comes the ordinary plural`, rule: 'NUM:form' };
  }

  // Pięć osób czekały, Dwa koty śpi: a number for a subject. Only verbs that take no object, or it might be one.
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
    w: new RegExp(`^(w${CONS}|fr|mnie$)`), z: new RegExp(`^([sśzźż]${CONS}(?!i?[aeouyąęó]?$)|wszystk|wszech|wsi|wsch|wsp|wzg|mną$|mnie$|lwow)`),
    od: /^mnie$/, bez: /^mnie$/, przed: /^mną$/, nad: /^mną$/, pod: /^mną$/,
  };
  const SOFT = /^(sz|rz|cz|dz|dź|dż|si|zi|sh)[aeiouyąęó]/;      // sz and rz are one sound: z szefem, but ze szkoły
  // z szkoły → ze szkoły
  const withE = (k, n) => (NEEDS_E[k] && NEEDS_E[k].test(n) && !SOFT.test(n) ? `${k}e` : k);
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
    const V = words[i + 1], order = !!V && /^imp/.test(V.readings[0].key || '');
    if (norm(words[i - 1].t) === 'nie' && !x.breaks && V && !V.breaks && (order || is.finite(V.readings[0]))) return { kind: 'place', now: [], fix: { from: words[i - 1], to: V, text: order || words[i - 1].starts || words[i - 1].breaks ? `nie ${norm(V.t)} się` : `się nie ${norm(V.t)}` }, why: '*się* never comes straight after *nie*: it goes before it, or after the verb', rule: null };
    const from = !words[i - 1].breaks && words[i - 2] && norm(words[i - 2].t) === 'nie' ? i - 2 : i - 1;
    return sieLast(words, i) === 'odd' ? { kind: 'place', now: [], fix: { from: words[from], to: x, text: ['się', ...words.slice(from, i).map(y => norm(y.t))].join(' ') }, why: '*się* does not like to come last: here it goes before the verb', rule: null } : null;
  }

  // hodzić, do sklepa: no such word. What was meant has to fit where it stands, the more so the further it is.
  function meant(x, i, words) {
    const r = x.readings[0], f = r.near, { gov, asks, many, negated, verb } = x.had, c = caseOf(r);
    const S = is.finite(r) ? subjectOf(words, i) : null;
    const good = is.finite(r) ? (S ? S.who.some(w => fits(r, w)) : mine(r)) : gov ? c in gov.cases : asks.includes(c) || (many && c === 'GEN') || (negated && c === 'GEN') || (verb && c === 'ACC');
    if (f.cost > (f.by === 'ear' ? (capital(x) ? 1.25 : 1.45) : capital(x) ? (good ? 1.25 : 0.95) : good ? 9 : 1.1) || /\//.test((x.gap || '') + ((words[i + 1] || {}).gap || ''))) return null;      // mieszkałe/am
    const all = x.readings.filter(y => y.near && y.score > r.score - 0.5), going = next(words, i) && norm(words[i + 1].t) === 'do' ? all.filter(y => PL.isMotion(y.word)) : [];
    const best = going.length ? going : all;      // Rodzice jedą do Gdańska: they go there, whatever they eat
    return { kind: 'letter', now: [...new Set(best.map(y => y.near.t))].slice(0, 2), why: PL.nearlyWhy(x.t, f), rule: null };
  }

  // Names from elsewhere that would make a Polish word with its marks on: bób, dań, bił, piętro
  const GUEST = /^(bob|dan|bil|don|ron|ben|ken|pietro|goro|luna|helen|rose|pawłow)$/;
  const urged = w => /..że$/.test(w) && (PL.FORM_INDEX[w.slice(0, -2)] || []).some(f => /^imp\./.test(f.key));      // poproś-że, chodź-że
  function letter(x, i, words) {
    const r = x.readings[0];
    if (r.near) return meant(x, i, words);
    if (r.typed && capital(x) && (!x.starts || /^\p{Lu}/u.test(r.word || '') || GUEST.test(norm(x.t)))) return null;      // Anne: a name, not Annę
    const split = r.typed && (x.had.verb || (next(words, i) && norm(words[i + 1].t) === 'od')) ? PL.nearly(x.t).find(f => f.by === 'join' && f.cost <= 1) : null;
    if (split) return { kind: 'letter', now: [split.t], why: PL.nearlyWhy(x.t, split), rule: null };              // zdala: z dala, sooner than zdała
    if (r.typed) return { kind: 'letter', now: [...new Set(x.readings.map(y => y.typed))].slice(0, 2), why: PL.marksWhy(x.t, r.typed), rule: null };
    if (r.sure || r.kind === 'prefixed' || x.name || norm(x.t).length < 4 || GUEST.test(norm(x.t)) || urged(norm(x.t))) return null;
    const [f] = PL.nearly(x.t), now = PL.marked(x.t);
    if (f && f.by === 'join' && f.cost < 2) return { kind: 'letter', now: [f.t], why: PL.nearlyWhy(x.t, f), rule: null };      // niewiem
    return now.length ? { kind: 'letter', now, why: PL.marksWhy(x.t, now[0]), rule: null } : null;
  }

  /* ── All of it ── */

  // Dziękuję wszyscy goście: with goście → gościom, wszyscy has to become wszystkim. And with niebieski → niebieska before
  // koszula, ten becomes ta. Whatever adjective agreed with the word as it was comes along.
  function alongWith(f, i, words, taken) {
    const x = f.x, n = x.readings[0], out = [];
    if (f.fix || !f.now.length || !/^(case|agree|count|typical)$/.test(f.kind) || !(f.noun || n.pos === 'noun')) return out;
    let to = f.cell;
    if (!f.noun) {
      const L = PL.LEX[n.word], k = L && Object.keys(L.forms).find(c => (!f.want || c.endsWith(f.want[0])) && L.forms[c].includes(f.now[0]));
      if (!k) return out;
      to = `${slotOf({ ...n, key: k, slot: k })}.${k.split('.')[1]}`;
    }
    const goes = a => (cell(a) === to && !(to === 'm.ACC' && !f.noun && alive(n) !== /ego$/.test(a.form))) || (to.startsWith('v') && cell(a) === to.replace('v', 'p') && !/NOM|ACC/.test(to));
    const agreed = a => (f.noun ? could(x).some(b => b.pos === 'adj' && cell(a) === cell(b)) : could(x).some(b => b.pos === 'noun' && matches(a, b)));
    const take = A => {
      if (!A || taken.has(A) || !sure(A) || A.t === f.by) return false;                                               // zainteresowana historia: it asks for the case and does not follow it
      const all = A.readings.filter(y => y.pos === 'adj' && !is.counts(y) && agreed(y)), a = all.find(y => (PL.lexOf(y.word) || {}).pos === 'adj') || all[0], L = a && PL.lexOf(a.word);      // udany: the adjective, if there is one
      if (!a || A.readings.some(y => goes({ ...y, form: norm(A.t) })) || !L) return false;
      const part = (/^(pp|pa)\b/.exec(a.key || '') || [])[0], at = c => PL.formsAt(L, part ? `${part}.${c}` : c), forms = at(to).length ? at(to) : at(to.replace(/^v/, 'p'));
      const now = to === 'm.ACC' && !f.noun && alive(n) ? forms.find(w => /ego$/.test(w)) : forms[0];
      if (!now || now === norm(A.t)) return false;
      const N = f.noun ? f.noun.t : f.now[0];
      out.push({ x: A, kind: 'agree', by: N, now: [now], why: `It goes with *${N}* and has to match it: ${PL.ADJ_SLOT_WORDS[to.split('.')[0]]}, ${CASE_NAME[to.split('.')[1]]}`, rule: 'ADJ:agree' });
      return true;
    };
    for (let k = i; k > 0 && !words[k].breaks && words[k - 1].readings.some(a => a.pos === 'adj'); k--) take(words[k - 1]);
    if (!f.noun && next(words, i) && words[i + 1].readings[0].pos === 'adj' && !(next(words, i + 1) && is.nominal(words[i + 2].readings[0]))) take(words[i + 1]);      // język polski
    return out;
  }

  function proof(text) {
    const words = text.tokens.filter(x => x.readings);
    const found = (f, x) => {
      if (!f) return null;
      const y = f.x || x, k = words.indexOf(y);
      const res = { now: f.now || [...new Set(f.want.flatMap(c => inCase(y, c, next(words, k) ? words[k + 1] : null)))], ...f, x: y };
      const one = f.want && f.want.includes('INS') && sounds(y, 'INS'), many = f.want && f.want.includes('DAT') && sounds(y, 'DAT');
      if (one) return { ...res, now: [one], why: `${res.why}. Some people say it like *-om*, but it is written *${one}*` };
      if (many) return { ...res, now: [...new Set([...res.now, many])].slice(0, 2) };
      return res;
    };
    // Up to here in the sentence, has anything been said that a locative could hang on?
    // miłe złego początki: said like that for ever, whatever the rules think of it
    const frozen = (text.phrases || []).filter(p => !p.words).flatMap(p => words.slice(words.indexOf(p.from), words.indexOf(p.to) + 1));
    words.reduce((held, x) => { const on = (held && !x.starts) || (x.readings[0].kind === 'prep' && 'LOC' in (x.readings[0].cases || {})); x.placeless = !on; return on; }, false);
    return words.map((x, i) => {
      if (x.digits || frozen.includes(x)) return found(PL.typical(x, i, words), x);      // 10 lat: what the number asks for is not in the words
      const f = letter(x, i, words) || sound(x, i, words) || PL.typical(x, i, words) || person(x, i, words) || comesAfter(x, i, words) || predicate(x, i, words) || pronoun(x, i, words) || afterPreposition(x, i, words) || matching(x, i, words) || counted(x, i, words) || numberAfter(x, i, words) || few(x, i, words) || countedSubject(x, i, words) || adjective(x, i, words) || afterVerb(x, i, words) || joined(x, i, words) || which(x, i, words) || place(x, i, words);
      return found(f, x);
    }).filter(f => f && !(f.now.length && f.now[0] === norm(f.x.t))).filter((f, i, all) => all.findIndex(g => g.x === f.x) === i)      // one finding a word
      .flatMap((f, i, all) => { const more = alongWith(f, words.indexOf(f.x), words, new Set(all.map(g => g.x))); return [...more.filter(m => !all.slice(0, i).some(g => g.now.length && g.x === m.x)), f]; })
      .filter((f, i, all) => !all.some(g => g !== f && g.fix && !f.fix && words.indexOf(f.x) >= words.indexOf(g.fix.from) && words.indexOf(f.x) <= words.indexOf(g.fix.to)))      // that one puts it right already
      .map((f, i, all) => {
        // Jaki książka czytasz: the noun turns into książkę, and the adjective follows it.
        const g = f.noun && all.find(h => h.x === f.noun && h.want), L = PL.lexOf(f.x.readings[0].word);
        const now = g ? L.forms[`${slotOf(g.x.readings[0])}.${g.want[0]}`] : null;
        const to = now && slotOf(g.x.readings[0]), sex = to && !could(f.x).some(a => slotOf(a) === to) ? `${PL.ADJ_SLOT_WORDS[to]}, ` : '';
        return now ? { ...f, now: now.slice(0, 1), why: `It has to match *${g.now[0] || g.x.t}*: ${sex}${CASE_NAME[g.want[0]]}` } : f;
      });
  }

  // The text with the first suggestion of every finding put in, and then read again: with its nie back, Nikt zna odpowiedź
  // still wants another case. → [{ t, now }], now where it has changed
  function putRight(said) {
    let t = said.normalize('NFC'), marks = [];      // [from, to, which word of the text stood there]
    for (let round = 0; round < 3; round++) {
      const text = PL.analyze(t), edits = [], at = new Map();
      text.tokens.reduce((n, x) => { at.set(x, n); return n + x.t.length + (x.dot || '').length; }, 0);
      const put = (f, x, y, now) => {
        const from = at.get(x), to = at.get(y) + y.t.length;
        if (now && !edits.some(e => from < e.to && e.from < to)) edits.push({ from, to, of: round ? -1 : text.tokens.indexOf(f.x), now: upper(x) && (x.starts || norm(now)[0] === norm(x.t)[0]) ? now[0].toLocaleUpperCase('pl') + now.slice(1) : now });      // Dziękuję za Twoja pomoc; but: Jadę Kraków → do Krakowa
      };
      const odd = proof(text);
      odd.filter(f => !f.fix).forEach(f => put(f, f.x, f.x, f.now[0]));
      odd.filter(f => f.fix).forEach(f => put(f, f.fix.from, f.fix.to, f.fix.text));
      if (!edits.length) break;
      edits.sort((e, f) => f.from - e.from).forEach(({ from, to, now, of }) => {
        const more = now.length - (to - from), [under] = marks.filter(([a, b]) => b > from && a < to);      // put right a second time
        t = t.slice(0, from) + now + t.slice(to);
        marks = marks.filter(([a, b]) => b <= from || a >= to).map(([a, b, k]) => (a >= to ? [a + more, b + more, k] : [a, b, k])).concat([[from, from + now.length, under ? under[2] : of]]);
      });
    }
    const out = [];
    let n = 0;
    marks.sort((a, b) => a[0] - b[0]).forEach(([a, b, of]) => { out.push({ t: t.slice(n, a) }, { t: t.slice(a, b), now: true, of }); n = b; });
    return out.concat({ t: t.slice(n) }).filter(y => y.t);
  }

  // "she", "I", "they (men)": who a verb form is about
  const whoIs = ([p, g]) => (p === '3sg' && g ? { m: 'he', f: 'she', n: 'it' }[g] : { '1sg': 'I', '2sg': 'you', '3sg': 'he or she', '1pl': 'we', '2pl': 'you all', '3pl': { v: 'they, with a man among them', p: 'they, no men' }[g] || 'they' }[p]);

  // What typical.js and wording.js look with.
  Object.assign(proof, { matches, could, sure, cases, only, onlyNoun, loose, measures, inCase, subjectOf, settled, next, onlyVerb, capital, pron, withE, cell, BETWEEN, ORDINAL, INSTRUMENT, VEHICLE });
  Object.assign(PL, { proof, putRight, sieLast, whoIs, ADJ_SLOT_WORDS: { m: 'masculine', f: 'feminine', n: 'neuter', v: 'men, plural', p: 'plural' } });
})();
