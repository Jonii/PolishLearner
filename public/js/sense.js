/* ═══════════════════════════════════════════════════════════════
   sense.js — Which of its meanings has this word here?

   A small word means what its neighbours let it mean. tak is "so" before
   an adjective and "yes" on its own; jak is "how", "like", "as" or "when";
   to joins two parts of a sentence that has no verb: Życie to nie bajka,
   life is no fairy tale. analyze() has settled by now which word it is and
   which form; here the meaning is chosen.

   And set expressions: mieć ochotę, "to feel like". Their words need not
   stand together, and the verb can have any form (zwrócił na to uwagę).
   They are listed in data/idioms.js.

   Depends on: PL (core.js, analyze.js)
   Adds to PL: senses(); idioms(), sayings(), compounds(), expressions()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { nominal, finite, verb: isVerb, counts, caseOf, time: isTime } = PL.is;
  const t = x => (x ? PL.norm(x.t) : '');
  const best = x => (x ? x.readings[0] : {});
  const lemma = x => (best(x).word || '').replace(/ się$/, '');
  const is = (x, re) => !!x && re.test(t(x));
  const inCase = (x, c) => nominal(best(x)) && caseOf(best(x)) === c;
  const isAdj = x => best(x).pos === 'adj';
  const isInf = x => best(x).key === 'inf';
  const person = x => (/^(?:pres|past|fut|cond|imp)\.(\d)(sg|pl)/.exec(best(x).key || '') || ['', '', '']).slice(1).join('');
  const more = x => !!x && (!!(PL.LEX[lemma(x)] || {}).compOf || is(x, /^(lepiej|gorzej|więcej|mniej|bardziej|dalej|dłużej|później|wcześniej|szybciej|wolniej|częściej|łatwiej|trudniej|taniej|drożej|wyżej|niżej|bliżej|ciszej|głośniej)$/));
  const most = x => !!x && (!!(PL.LEX[lemma(x)] || {}).supOf || /^naj.*(szy|ej)$/.test(lemma(x)));

  // The words around word i: its neighbours, unless a comma or a new clause lies between; the clause it stands in; and
  // the whole sentence.
  function around(words, i) {
    const x = words[i];
    let from = i, to = i + 1, start = i, end = i + 1;
    while (from > 0 && !words[from].breaks) from--;
    while (to < words.length && !words[to].breaks) to++;
    while (start > 0 && !words[start].anew) start--;
    while (end < words.length && !words[end].anew) end++;
    return {
      x, i, words, r: best(x), prev: i > from ? words[i - 1] : null, next: i + 1 < to ? words[i + 1] : null,
      clause: words.slice(from, to), before: words.slice(from, i), after: words.slice(i + 1, to),
      earlier: words.slice(start, from), later: words.slice(to, end), first: i === start, opens: i === from,
    };
  }
  const has = (list, re) => list.some(y => re.test(t(y)));
  const verbIn = list => list.find(y => finite(best(y)));

  const KNOWS = /^(wiedzieć|znać|poznać|pokaz(ać|ywać)|powiedzieć|mówić|(wy)?tłumaczyć|wyjaśni(ć|ać)|(na)?uczyć|(za)?pamiętać|zapom(nieć|inać)|(z)?rozumieć|widzieć|zobaczyć|zastan(awiać|owić)|(za|s)?pytać|(u)?słyszeć|(po)?słuchać|(po)?patrzeć|opis(ać|ywać)|sprawdz(ić|ać)|dowi(edzieć|adywać)|wyobra(zić|żać)|opowi(edzieć|adać)|(po|wy)?myśleć|obserwować|(z)?decydować|przypom(nieć|inać))$/;
  const WANTS = /^(chcieć|woleć|(po)?prosić|błagać|żądać|(za)?żądać|kazać|(po)?radzić|(za)?proponować|życzyć|pragnąć|marzyć|(za)?leżeć|wymagać|nalegać|(po)?wiedzieć|mówić|(na)?pisać|pilnować|uważać|bać|zgodzić|doprowadzić|sprawić|spowodować|(po)?móc|czekać|poczekać|nie ma mowy)$/;
  const OF = /^(jeden|jedna|jedno|nikt|każdy|kto|ktoś|ktokolwiek|żaden|który|któryś|niektóry|większość|mniejszość|część|połowa|reszta|jedyny|ostatni|pierwszy|drugi|trzeci|kolejny|inny|wiele|kilka|parę|mnóstwo|dużo|mało|niewiele)$/;
  // What things are made of, where people work and what they go to: English says "of wood", "at work", "at a party".
  const MADE_OF = /^(drewno|papier|szkło|metal|złoto|srebro|plastik|wełna|skóra|kamień|cegła|stal|żelazo|bawełna|beton|glina|len|jedwab|brąz|marmur|guma|karton|tektura|futro|mąka|mleko|czekolada)$/;
  const AT = /^(praca|szkoła)$/;
  const ON_IS_AT = /^(egzamin|lekcja|uniwersytet|politechnika|uczelnia|zajęcia|impreza|spotkanie|koncert|wesele|ślub|pogrzeb|lotnisko|dworzec|poczta|stacja|przystanek|parking|targ|zebranie|konferencja|kurs|wykład|trening|mecz|festiwal|przyjęcie|obiad|kolacja|śniadanie|basen|siłownia|policja|wystawa|kongres|olimpiada)$/;
  const ON_IS_IN = /^(zdjęcie|obraz|obrazek|fotografia|świat|wieś|ulica|rynek|plac|niebo|północ|południe|wschód|zachód|węgry|ukraina|litwa|słowacja|łotwa|białoruś|śląsk|mazury|kuba|malta|cypr|hawaje|korytarz|deszcz|słońce|mróz|studia|emigracja|miejsce|oddział|kampus|krzesło|fotel|wojna|wolność|sala|język|przedmieście|podwórko|pustynia|dwór|zewnątrz|łono)$/;
  const MONEY = /^(złoty|grosz|euro|dolar|funt|cent|korona|frank|sto|tysiąc|zł)$/;
  const WATER = /^(morze|ocean|jezioro|rzeka|staw|woda|brzeg|bałtyk|wisła|odra|zalew|strumień)$/;
  const BUILDING = /^(dom|szkoła|kino|sklep|teatr|kościół|blok|hotel|dworzec|szpital|drzwi|brama|okno|budynek|sąd|urząd|muzeum|restauracja)$/;
  const LASTS = /^(sekunda|minuta|godzina|kwadrans|doba|dzień|tydzień|miesiąc|rok|chwila|moment|wiek|stulecie|dekada)$/;
  const TITLE = /^(doktor|profesor|dyrektor|prezydent|prezes|minister|premier|magister|inżynier|redaktor|mecenas|sędzia|kierownik|komisarz|kapitan|generał|major|pułkownik|marszałek|poseł|posłanka|senator|ambasador|prokurator|ksiądz|jan|anna|maria|marek|ewa|adam|piotr)$/;
  const YOU = { pan: 'you (to a man)', pani: 'you (to a woman)', państwo: 'you (to several people)' }, MR = { pan: 'Mr', pani: 'Mrs, Ms', państwo: 'Mr and Mrs' };

  // The passive: został wybrany, jest pisana
  const participle = y => /^pp/.test(best(y).key || '') || (best(y).kind === 'guess' && /(an|on|ęt)[yaei]$|(an|on|ęt)e$/.test(t(y))) || (isAdj(y) && /(any|ony|ęty|ty|ana|ona|ęta|ta|ane|one|ęte|te|ani|eni|ęci)$/.test(t(y)) && y.readings.some(r => /^pp/.test(r.key || '')));
  // It joins two parts, or says what something is: a noun or an adjective in the nominative, or an infinitive.
  const part = y => !!y && (inCase(y, 'NOM') || isInf(y));
  const skip = list => { let k = 0; while (list[k] && is(list[k], /^(nie|już|tylko|też|także|również|zawsze|właśnie|chyba|po prostu|jedynie|prawdziw.*|bardzo)$/)) k++; return list[k]; };

  /* ── Words that do not change ── */

  const SMALL = {
    // mów wolno: slowly; tu nie wolno palić: one is allowed, and nothing slow in it
    wolno(c) {
      if (c.clause.some(y => isVerb(best(y)) && !isInf(y) && !/^(było|będzie|byłoby)$/.test(t(y)))) return 'slowly';
      c.r.whole = true;
      return 'one is allowed';
    },
    tak: c => (c.next ? 'so' : c.prev && !is(c.prev, /^(że|chyba|pewnie|raczej|może|i|albo|czy)$/) ? 'like this' : 'yes'),
    nie: c => (!c.prev && !c.next ? 'no' : ''),
    czy(c) {
      if (c.first || (c.prev && c.words[c.i - 1].anew && is(c.prev, /^(a|i|ale|no|więc|ej|hej)$/))) return 'yes or no?';
      if (c.prev) return 'or';
      const V = [...c.earlier].reverse().find(y => isVerb(best(y)));      // Żartujesz, czy mówisz na serio? but: Wiesz, czy przyjdzie?
      return c.x.mark === '?' && !(V && (KNOWS.test(lemma(V)) || /^(powiedzieć|mówić|sprawdzić)$/.test(lemma(V)))) ? 'or' : has(c.earlier, /^czy$/) && !verbIn(c.after) ? 'or' : 'whether';
    },
    jak(c) {
      const { next, prev, after, earlier, before } = c, verb = after.find(y => finite(best(y)) || isInf(y));
      if (most(next)) return 'as … as possible';                                        // jak najszybciej
      if (after.slice(0, 3).some(isInf) && !verbIn(after) && !c.first) return 'how';      // nie wiem, jak to zrobić
      if (has(after.slice(0, 5), /^(imię|nazywa.*|nazwisko)$/)) return 'what';               // Jak masz na imię?
      if (is(next, /^(zwykle|zawsze|dotąd|wcześniej|dawniej|wiadomo|widać|widzisz|mówią|mówi|donosi|donoszą|podaje|podają|twierdzi|twierdzą)$/)) return 'as';
      if (!verb && after.length) return isAdj(prev) || has(before.concat(earlier).slice(-6), /^(tak|taki|taka|takie|tacy|takim|takich|takiego|takiej|taką)$/) ? 'as' : c.first && c.x.mark === '?' ? 'how' : 'like';
      if (c.first) return /[?!]/.test(c.x.mark) || (!c.later.length && after.filter(y => finite(best(y))).length < 2) ? 'how' : 'when';          // Jak byłem mały, …
      const V = [...earlier, ...before].reverse().find(y => isVerb(best(y)));
      return (V && KNOWS.test(lemma(V))) || c.x.mark === '?' ? 'how' : 'when, as';
    },
    aż: c => (is(c.next, /^do$/) ? 'all the way' : c.opens && c.i ? 'until' : 'as much as'),
    już: c => (is(c.prev, /^nie$/) || is(c.next, /^nie$/) ? 'any more' : 'already'),
    jeszcze(c) {
      if (is(c.prev, /^nie$/) || is(c.next, /^nie$/)) return 'yet';
      if (more(c.next)) return 'even';
      if ([c.prev, c.next].some(y => is(y, /^(kto|co|kogo|komu|gdzie|kiedy)$|^(kto|kogo|komu|kim|co|czego|czym|gdzie|jaki|jakie|jakaś|jakiś)(ś|kolwiek)?$/))) return 'else';
      return is(c.next, /^(raz|jeden|jedna|jedno|jedną|jednego|jednej|dwa|dwie|trzy|trochę|chwilę|chwilkę|kilka|parę|minutę)$/) || (c.words[c.i + 1] || {}).digits ? 'more' : 'still';
    },
    ani(c) {
      const all = c.earlier.concat(c.clause, c.later).filter(y => t(y) === 'ani');
      if (all.length > 1) return all[0] === c.x ? 'neither' : 'nor';
      return has(c.earlier.concat(c.before), /^(nie|nikt|nic|nigdy|nigdzie|żad.*|bez)$/) && !is(c.next, /^(jeden|jedna|jedno|jednego|jednej|razu|słowa|trochę|odrobiny)$/) ? 'nor, or' : 'not even';
    },
    // Brat właśnie dzwonił: just now; to właśnie on, właśnie dlatego: exactly
    właśnie(c) {
      const V = c.after.slice(0, 3).find(y => finite(best(y))), close = V && c.after.slice(0, c.after.indexOf(V)).every(y => is(y, /^(się|mi|ci|mu|go|ją|jej|im|nam|wam)$/));
      return (close && !is(c.prev, /^(to|tak|ten|ta|taki|taka|o|i|dlatego|tu|tutaj|tam|wtedy|tego|tym)$/)) || is(c.next, /^(przed|teraz|w|wróci.*)$/) || (c.prev && finite(best(c.prev)) && best(c.prev).word !== 'być') ? 'just' : 'exactly';
    },
    lekko: c => (isAdj(c.next) ? 'slightly' : ''),
    dobrze(c) {
      if (!c.prev && !c.next && c.first) return 'all right';
      const be = [c.prev, c.next].some(y => is(y, /^(jest|było|będzie|byłoby|to)$/));
      return be && !c.clause.some(y => y !== c.x && inCase(y, 'NOM') && t(y) !== 'to') ? 'good' : '';
    },
    źle: c => ([c.prev, c.next].some(y => is(y, /^(jest|było|będzie|byłoby|to)$/)) && !c.clause.some(y => y !== c.x && inCase(y, 'NOM') && t(y) !== 'to') ? 'bad' : ''),
    // Chcę, żebyś przyszedł: that; Uczę się, żeby zdać: in order to
    żeby(c) {
      const V = [...c.earlier].reverse().find(y => isVerb(best(y)));
      return c.after.some(isInf) && !verbIn(c.after) ? 'in order to' : V && WANTS.test(lemma(V)) && !more(c.earlier[c.earlier.length - 1]) ? 'that' : 'so that';      // Mów głośniej, żebym słyszał
    },
    ale: c => (c.first && c.x.mark === '!' && isAdj(c.next) ? 'how, what a' : ''),
    a: c => (c.opens && has(c.after.slice(0, 1), /^nie$/) ? 'and' : ''),
  };
  SMALL.aby = SMALL.żeby;

  /* ── Forms that mean something else here ── */

  // Returns a meaning for the word as it stands, whatever it is a form of.
  const HERE = {
    // Motyl to owad: is. To nieprawda: this is. Jeśli pada, to zostaję: then. To ja: it is.
    to(c) {
      const { r, x, earlier, before, after, clause } = c;
      if (r.word !== 'ten' || x.had.gov) return '';
      const verb = verbIn(clause), said = skip(after);
      if (c.opens && c.i && earlier.length && verb && /^(jeśli|jeżeli|gdy|gdyby.*|kiedy|skoro|jak)$/.test(t(earlier[0]))) return 'then';
      if (c.opens && is(c.next, /^(ja|ty|on|ona|my|wy|oni|one|dzięki|przez|dlatego)$/) && !(is(c.next, /^przez$/) && verb)) return 'it is';
      if (verb || !after.length) return '';
      const told = part(said) || (said && /^(dobrze|źle|prawda|nieprawda|dzięki)$/.test(t(said)));
      if (!told) return '';
      const quantity = before.some(y => counts(best(y)) || is(y, /^(około|ponad|prawie|dużo|wiele|niewiele|większość|połowa)$/));
      const S = [...before].reverse().find(y => (part(y) && !(y.with && before.includes(y.with))) || (/^\p{Lu}/u.test(y.t) && best(y).kind === 'guess'));
      if (quantity) return 'is';
      if (S) return /^pl|^[vp]\./.test(best(S).slot || best(S).key || '') || before.some((y, k) => t(y) === 'i' && k && part(before[k - 1])) ? 'are' : 'is';
      // Słowo, które widzę, to …; Być szczęśliwym, to jest to
      if (c.opens && earlier.some(y => is(y, /^(któr|jaki|jaka|jakie|co$|kto$)/)) && part(earlier.find(y => part(y) || finite(best(y)))) && !verbIn(earlier.slice(0, earlier.findIndex(y => y.breaks)))) return 'is';
      if (c.opens && c.i && earlier.length) return 'it is';
      if (c.later.length && !/^(że|żeby|bo|ale|a|więc|i|gdyż|ponieważ)$/.test(t(c.later[0]))) return '';      // To dziecko, które śpi, …
      return c.later.length ? 'it is' : 'this is';
    },
    temu: c => (best(c.x).word === 'ten' && c.prev && (isTime(best(c.prev)) || is(c.prev, /^(dawno|niedawno|lat|lata|czas|chwilę|wieki)$/)) ? 'ago' : ''),
    // co roku, co drugi dzień, co 5 minut: every
    co: c => (has(c.before, /^(sam|sama|samo|same|sami|samą|samego|samej|samym|samych|tyle)$/) && !verbIn(c.after) ? 'as' : c.next && ((isTime(best(c.next)) && !is(c.next, /^czas/)) || ((c.next.digits || /^(drugi|druga|drugą|trzeci|kilka|parę|jakiś|dwa|dwie|trzy)$/.test(t(c.next))) && c.after.slice(0, 3).some(y => isTime(best(y))))) ? 'every' : ''),
  };

  /* ── Words with forms: the meaning of the word itself ── */

  function polite(c) {
    const w = c.r.word, next = c.words[c.i + 1], num = (c.r.key || '').slice(0, 2);
    if (w !== 'państwo' && num === 'pl') return '';
    if (next && !next.breaks && ((/^\p{Lu}/u.test(next.t) && !is(next, /^b[oó]g/)) || TITLE.test(lemma(next)))) return MR[w];
    if (is(c.prev, /^proszę$/) && /GEN|ACC/.test(caseOf(c.r)) && !is(next, /^o$/)) return w === 'pan' ? 'sir' : w === 'pani' ? 'madam' : 'ladies and gentlemen';
    if (w === 'państwo') return c.clause.some(y => /3pl/.test(best(y).key || '')) && caseOf(c.r) === 'NOM' ? YOU[w] : '';
    if (c.prev && (isAdj(c.prev) || is(c.prev, /^(jakiś|ten|tego|temu|tym|ta|tej|tą|tę|jakaś|jakaś|pewien)$/))) return '';      // starszy pan: a gentleman
    return next && !next.breaks && is(next, /^(młody|domu|młoda)$/) ? '' : YOU[w];
  }

  const WORDS = {
    pan: polite, pani: polite, państwo: polite,
    zostać(c) {
      const near = c.clause.filter(y => y !== c.x && !y.had.gov);
      if (near.some(participle)) return 'be (done)';                                        // został wybrany
      return near.some(y => inCase(y, 'INS') && y.asked === 'verb') ? 'become' : 'stay';
    },
    // mam przyjść o ósmej: I am to come
    mieć: c => (c.after.some(isInf) && !/^cond/.test(c.r.key || '') && !c.clause.some(y => y !== c.x && (/^(co|gdzie|kiedy|jak|kogo|czego|komu|czym|kim)$/.test(t(y)) || (best(y).pos === 'noun' && /ACC|GEN/.test(caseOf(best(y))) && c.words.indexOf(y) < c.words.indexOf(c.after.find(isInf))))) ? 'be supposed to' : ''),
    wszyscy: c => (/^[12]pl/.test(person(verbIn(c.clause) || c.x)) || [c.prev, c.next].some(y => y && y !== c.x && /noun|pron|adj/.test(best(y).pos || '') && caseOf(best(y)) === caseOf(c.r)) ? 'all' : ''),
    sam(c) {
      if (is(c.prev, /^(ten|ta|to|te|ci|tego|tej|temu|tym|tą|tę|tych|tymi|taki|taka|takie|tacy|takim|takich|tak|tyle)$/)) return 'same';
      return c.prev && best(c.prev).kind === 'prep' && c.next && best(c.next).pos === 'noun' ? 'very' : '';      // na samym końcu
    },
    iść: c => (c.after.some(isInf) || has(c.after, /^(łóżka|spać)$/) ? 'go' : ''),
  };
  WORDS.zostawać = WORDS.zostać;
  Object.assign(WORDS, {
    // Dał mu spać: let; daj mi książkę: give
    dać: c => (c.after.some(isInf) && c.clause.some(y => inCase(y, 'DAT')) && !c.clause.some(y => inCase(y, 'ACC') && !y.had.gov && c.words.indexOf(y) < c.words.indexOf(c.after.find(isInf))) && !has(c.after, /^znać$/) ? 'let' : ''),
    uważać: c => (is(c.words[c.i + 1], /^(że|za)$/) ? 'think, consider' : ''),
    południe: c => (is(c.prev, /^(na|z)$/) || (c.next && inCase(c.next, 'GEN')) ? 'south' : 'noon'),
    północ: c => (is(c.prev, /^(o|po|przed|do)$/) && !(c.next && inCase(c.next, 'GEN')) ? 'midnight' : 'north'),
    środek: c => (/^pl/.test(c.r.key || '') ? 'means' : ''),
    badanie: c => (/^pl/.test(c.r.key || '') && !has(c.clause, /^(krwi|lekarz.*|szpital.*|pacjent.*)$/) ? 'research, studies' : ''),
  });
  WORDS.dawać = WORDS.dać;

  /* ── Prepositions, where only the case has spoken so far ── */

  const FEELS = /^(radość|strach|wstyd|zazdrość|złość|ciekawość|miłość|rozpacz|głód|zimno|ból|zmęczenie|szczęście|żal|wściekłość|zachwyt|wdzięczność|przyzwyczajenie|litość|lęk|nuda|śmiech)$/;
  const CHANGES = /^(z|za|wy|prze|roz|po|u)?(mienić|mieniać|dzielić|kroić|ciąć|robić|łamać|siekać|tłumaczyć|kładać|piłować|rąbać|rżnąć|drzeć|bić|sypać|paść|padać|cinać|łożyć)$/;

  const PREPS = {
    z(c, n, k) {
      if (k !== 'GEN') return '';
      if (FEELS.test(lemma(n))) return 'out of';                                       // podskoczył z radości
      const p = c.prev, whole = p && (OF.test(lemma(p)) || OF.test(t(p)) || counts(best(p)) || most(p) || (best(p).pos === 'noun' && c.words[c.i - 2] && most(c.words[c.i - 2])));
      return whole || MADE_OF.test(lemma(n)) ? 'of' : '';
    },
    od: c => ([c.prev, ...c.before.slice(-3)].some(more) ? 'than' : ''),
    o: (c, n, k) => (k === 'ACC' && (c.before.slice(-2).some(more) || c.after.slice(1, 4).some(more)) ? 'by' : ''),
    po: (c, n, k) => (k === 'ACC' && c.after.slice(0, 3).some(y => MONEY.test(lemma(y)) || MONEY.test(t(y))) ? 'at … each' : ''),
    na(c, n, k) {
      const w = lemma(n).toLowerCase(), V = c.before.concat(c.after).find(y => isVerb(best(y)));
      if (k === 'LOC') return ON_IS_AT.test(w) ? 'at' : ON_IS_IN.test(w) ? 'in' : 'on';
      const goes = V && PL.isMotion(V.readings[0].word), p = c.prev;
      if (LASTS.test(w) && p && (/^razy?$/.test(t(p)) || (inCase(p, 'GEN') && !p.had.gov && best(p).pos === 'noun'))) return 'per';      // dwa razy na dzień
      if (V && CHANGES.test(V.readings[0].word)) return 'into';                                                             // zmienić na, pokroić na
      return ON_IS_AT.test(w) || ON_IS_IN.test(w) ? (goes || /^(węgry|ukraina|litwa|słowacja|łotwa|białoruś|śląsk|mazury|kuba|malta|cypr|hawaje|północ|południe|wschód|zachód)$/.test(w) ? 'to' : 'for') : goes ? 'onto' : 'for';
    },
    w: (c, n, k) => (k === 'LOC' && AT.test(lemma(n)) ? 'at' : ''),
    pod(c, n, k) {
      if (k !== 'INS') return '';
      return /^\p{Lu}/u.test(n.t) ? 'near' : BUILDING.test(lemma(n)) ? 'outside' : '';
    },
    nad: (c, n, k) => (WATER.test(lemma(n).toLowerCase()) ? (k === 'INS' ? 'by' : 'to') : ''),
    // przed rokiem: a year ago; dwa dni przed świętami: before
    przed: (c, n, k) => (k === 'INS' && LASTS.test(lemma(n)) && !(c.after.some(y => /^(ósm|szóst|siódm|piąt)/.test(t(y)))) ? 'ago' : ''),
    przez(c, n) {
      if (c.clause.some(participle) || c.clause.some(y => /^zosta(ć|wać)$/.test(lemma(y))) || c.earlier.concat(c.before).slice(-2).some(participle)) return 'by';
      const who = PL.LEX[lemma(n)] || {};
      return who.g === 'm1' || /^(ja|ty|on|ona|my|wy|oni|one|to|ten|kto|co)$/.test(lemma(n)) ? 'because of' : /^(telefon|internet|radio|przypadek|pomyłka|omyłka|głośnik)$/.test(lemma(n)) ? 'by, over' : '';
    },
  };
  Object.assign(PREPS, { ze: PREPS.z, we: PREPS.w });

  /* ── będzie grał, żebyś zrozumiał: the -ł form is no past there ── */

  function notPast(words, i) {
    const x = words[i], r = best(x), c = around(words, i);
    if (!/^past\./.test(r.key || '')) return;
    const will = [...c.before, ...c.after.slice(0, 3)].find(y => /^fut\./.test(best(y).key || '') && best(y).word === 'być');
    if (will && (PL.LEX[lemma(x)] || {}).asp !== 'pf') { Object.assign(x, { moved: best(will).key[4], after: t(will) }); return; }
    const link = c.clause.slice(0, 3).find(y => /^(żeby|gdyby|aby|oby|jakby|choćby|by)(m|ś|śmy|ście)?$/.test(t(y)));
    if (link && words.indexOf(link) < i) Object.assign(x, { moved: /(m|śmy)$/.test(t(link)) ? '1' : /(ś|ście)$/.test(t(link)) ? '2' : '3', after: t(link) });
  }

  // tego lata, następnego dnia: when it happened. A genitive that nobody asks for.
  function sometime(words, i) {
    const x = words[i], near = [];
    for (let j = i - 1; j >= 0 && !words[j + 1].breaks && isAdj(words[j]) && inCase(words[j], 'GEN'); j--) near.push(words[j]);
    if (near.length && !(words[i - near.length - 1] && !words[i - near.length].breaks && (words[i - near.length - 1].had.gov || words[i - near.length - 1].noun))) [x, ...near].forEach(y => { if (!y.eg) y.eg = 'when'; });
  }

  function senses(words) {
    words.forEach((x, i) => {
      const r = best(x);
      if (r.fixed || r.kind === 'guess' || r.kind === 'prefixed') return;
      const c = around(words, i), w = t(x);
      if (r.kind === 'prep') {
        const m = r.plain && r.noun && PREPS[r.word] && PREPS[r.word](c, r.noun, r.case);
        if (m) r.m = m;
        return;
      }
      if (HERE[w]) {
        const m = HERE[w](c);
        if (m) { x.readings.unshift({ kind: 'little', word: w, m, sure: true, score: 50 }); return; }
      }
      const link = /^(żeby|aby)(m|ś|śmy|ście)$/.exec(w);
      if (link) { r.link = SMALL[link[1]](c); return; }
      if (/^(na)$/.test(t(c.prev)) && /^(dzisiaj|dziś|jutro|pojutrze|wczoraj|teraz|potem|później|zawsze|kiedy)$/.test(w) && best(c.prev).kind === 'prep') best(c.prev).m = 'for';      // na jutro
      const here = r.kind === 'little' || r.kind === 'family' ? SMALL[w] : null, m = here ? here(c) : WORDS[lemma(x)] ? WORDS[lemma(x)](c) : '';
      if (m) r.m = m;
      if (nominal(r) && caseOf(r) === 'GEN' && isTime(r) && !x.had.gov && !x.asked && !x.eg && !x.denied) sometime(words, i);
      notPast(words, i);
    });
  }

  /* ── Expressions of several words (data/idioms.js) ── */

  const IDIOMS = {};      // zwrócić → [{ words: [['uwagę', 'uwagi']], pl: 'zwrócić uwagę (na coś)', en }]
  const SAID = {};        // raz → [{ words: ['raz', 'na', 'ruski', 'rok'], pl, en }]
  const NAMED = {};       // straż → [{ words: ['straż', 'pożarna'], pl, en }]
  const ANYTHING = /^(coś|czegoś|czemuś|czymś|kogoś|komuś|kimś)$/;
  const by = (map, key, e) => { (map[key] = map[key] || []).push(e); map[key].sort((a, b) => b.words.length - a.words.length); };

  // A meaning, or [meaning, literally, in Finnish]: that one is worth a card.
  function entry(pl, what) {
    const [en, lit, fi] = [].concat(what);
    if (lit) PL.phrases('SW:idiom', [[pl, en, { lit, fi }]]);
    return { pl, en, lit, fi };
  }

  const idioms = map => Object.entries(map).forEach(([key, what]) => {
    const denied = /^nie /.test(key), forms = key.replace(/^nie /, '').replace(/\([^)]*\)/g, ' ').trim().split(/\s+/).map(w => w.split('/')), [verbs, ...rest] = forms;
    const e = { ...entry(key.replace(/\/[^\s)]+/g, '').replace(/_/g, ' '), what), denied, words: rest.filter(l => !ANYTHING.test(l[0])).map(l => l.map(w => w.split('_'))) };
    verbs.forEach(v => by(IDIOMS, v, e));
  });
  const sayings = map => Object.entries(map).forEach(([pl, what]) => { const words = pl.replace(/,/g, '').split(' '); by(SAID, words[0], { ...entry(pl, what), words, commas: pl.includes(',') }); });
  const compounds = map => Object.entries(map).forEach(([pl, en]) => { const words = PL.norm(pl).split(' '); by(NAMED, words[0], { pl, en, words, lemmas: null }); });

  // Do these words stand side by side from word i on?
  const stands = (words, i, list, commas) => list.every((w, k) => t(words[i + k]) === w && (!k || commas || !words[i + k].breaks));

  // Where the words of an idiom are, near its verb: zwrócił na to uwagę. The nearest that fits, word by word.
  function around1(words, i, e) {
    const { clause } = around(words, i), at = clause.map(y => words.indexOf(y)), used = [i];
    if (e.denied && !is(words[i - 1], /^nie$/)) return null;
    const ok = e.words.every(forms => {
      const last = used[used.length - 1];
      const hit = at.filter(j => !used.includes(j) && Math.abs(j - last) < 6 && forms.some(f => stands(words, j, f))).sort((a, b) => Math.abs(a - last) - Math.abs(b - last) || b - a)[0];
      if (hit == null) return false;
      forms.find(f => stands(words, hit, f)).forEach((w, k) => used.push(hit + k));
      return true;
    });
    // mam dość dużo pracy: quite a lot
    const quite = used.find(j => is(words[j], /^(dość|dosyć)$/));
    if (!ok || (quite && words[quite + 1] && !words[quite + 1].breaks && /adj/.test(best(words[quite + 1]).pos || '')) || (quite && is(words[quite + 1], /^(dużo|mało|często|rzadko|długo|dobrze|źle|daleko|blisko|późno|wcześnie)$/))) return null;
    return (e.denied ? [i - 1, ...used] : used).sort((a, b) => a - b).map(j => words[j]);
  }

  // [{ from, to, words: [tokens], phrase: { pl, en, lit, fi } }] for a text. An idiom's words need not stand together.
  function expressions(words) {
    const out = [], taken = new Set();
    const add = (e, list, loose) => { list.forEach(x => taken.add(x)); out.push({ from: list[0], to: list[list.length - 1], words: loose ? list : null, phrase: e }); };
    words.forEach((x, i) => {
      if (taken.has(x)) return;
      const said = (SAID[t(x)] || []).find(e => stands(words, i, e.words, e.commas));
      if (said) { add(said, words.slice(i, i + said.words.length)); return; }
      const named = [].concat(NAMED[t(x)] || [], NAMED[lemma(x)] || [], ...PL.lemmasOf(x.t).map(w => NAMED[w] || [])).find(e => {
        e.lemmas = e.lemmas || e.words.map(w => PL.lemmasOf(w));
        return e.words.every((w, k) => words[i + k] && (!k || !words[i + k].breaks) && (t(words[i + k]) === w || e.lemmas[k].some(l => words[i + k].readings.some(r => r.word === l))));
      });
      if (named) { add(named, words.slice(i, i + named.words.length), true); return; }
      const e = isVerb(best(x)) && (IDIOMS[lemma(x)] || []).map(f => [f, around1(words, i, f)]).find(([, list]) => list);
      if (e) add(e[0], e[1], true);
    });
    return out;
  }

  Object.assign(PL.is, { around, best, lemma, more, most });      // for joints.js
  Object.assign(PL, { senses, idioms, sayings, compounds, expressions });
})();
