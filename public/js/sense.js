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
  const isInf = x => best(x).key === 'inf' || (best(x).kind === 'guess' && best(x).pos === 'v' && /ć$/.test(t(x)));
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

  const KNOWS = /^(wiedzieć|znać|poznać|pokaz(ać|ywać)|powiedzieć|mówić|(wy)?tłumaczyć|wyjaśni(ć|ać)|(na)?uczyć|(za)?pamiętać|zapom(nieć|inać)|(z)?rozumieć|widzieć|zobaczyć|zastan(awiać|owić)|(za|s)?pytać|(u)?słyszeć|(po)?słuchać|(po)?patrzeć|o(glądać|bejrzeć)|podziwiać|śledzić|przy(glądać|jrzeć)|(po)?czuć|opis(ać|ywać)|sprawdz(ić|ać)|dowi(edzieć|adywać)|wyobra(zić|żać)|opowi(edzieć|adać)|(po|wy)?myśleć|obserwować|(z)?decydować|przypom(nieć|inać)|zależeć|przewi(dzieć|dywać))$/;
  const WANTS = /^(chcieć|woleć|(po)?prosić|błagać|żądać|(za)?żądać|kazać|(po)?radzić|(za)?proponować|życzyć|pragnąć|marzyć|(za)?leżeć|wymagać|nalegać|(po)?wiedzieć|mówić|(na)?pisać|pilnować|uważać|bać|zgodzić|doprowadzić|sprawić|spowodować|(po)?móc|czekać|poczekać|nie ma mowy)$/;
  const OF = /^(jeden|jedna|jedno|nikt|każdy|kto|ktoś|ktokolwiek|żaden|który|któryś|niektóry|większość|mniejszość|część|połowa|reszta|jedyny|ostatni|pierwszy|drugi|trzeci|kolejny|inny|wiele|kilka|parę|mnóstwo|dużo|mało|niewiele)$/;
  // What things are made of, where people work and what they go to: English says "of wood", "at work", "at a party".
  const MADE_OF = /^(drewno|papier|szkło|metal|złoto|srebro|plastik|wełna|skóra|kamień|cegła|stal|żelazo|bawełna|beton|glina|len|jedwab|brąz|marmur|guma|karton|tektura|futro|mąka|mleko|czekolada)$/;
  const AT = /^(praca|szkoła)$/;
  const ON_IS_AT = /^(egzamin|lekcja|uniwersytet|politechnika|uczelnia|zajęcia|impreza|spotkanie|koncert|wesele|ślub|pogrzeb|lotnisko|dworzec|poczta|stacja|przystanek|parking|targ|zebranie|konferencja|kurs|wykład|trening|mecz|festiwal|przyjęcie|obiad|kolacja|śniadanie|basen|siłownia|policja|wystawa|kongres|olimpiada|obóz|kolonie|cmentarz|stadion|działka|rozprawa|rozmowa|wizyta|sesja|bal|premiera|pokaz|jarmark|kemping)$/;
  const ON_IS_IN = /^(zdjęcie|obraz|obrazek|fotografia|świat|wieś|ulica|rynek|plac|niebo|północ|południe|wschód|zachód|węgry|ukraina|litwa|słowacja|łotwa|białoruś|śląsk|mazury|kuba|malta|cypr|hawaje|korytarz|deszcz|słońce|mróz|studia|emigracja|miejsce|oddział|kampus|fotel|wojna|wolność|sala|język|przedmieście|podwórko|pustynia|dwór|zewnątrz|łono|pole|łąka)$/;
  // What one goes for (na grzyby, na kawę), goes on (na urlop) and simply goes to (na plażę).
  const GO_FOR = /^(ryba|grzyb|jagoda|spacer|spoczynek|zakupy|kawa|herbata|piwo|wino|lody|lód|pizza|obiad|kolacja|śniadanie|narty|narta|sanki|łyżwy|polowanie|przejażdżka)$/;
  const GO_ON = /^(wakacje|urlop|wycieczka|randka|rejs|pielgrzymka|delegacja|emerytura|dieta)$/;
  const GO_TO = /^(plaża|boisko|wyspa|strych|peron|rynek|podwórko|korytarz|góra)$/;
  // chodzić po ulicy: along; po dachu, po węglach: over
  const ALONG = /^(ulica|droga|ścieżka|linia|chodnik|most|brzeg|szlak|trasa|tor|szosa|aleja|korytarz|plaża)$/, SURFACE = /^(węgiel|dach|lód|śnieg|trawa|piasek|ściana|sufit|powierzchnia|szkło|błoto|kałuża)$/;
  const BODY = /^(ręka|włos|włosy|noga|szyja|ucho|ramię|kołnierz|rękaw|gardło|łapa|dłoń|palec|nos|serce|głowa|ogon)$/;
  const FRONT = /^(lustro|telewizor|komputer|ekran|kamera|samochód|tablica|ołtarz|kominek|pomnik|publiczność|wejście|garaż|apteka|bank|kawiarnia|pałac|zamek|ratusz|stadion|biuro|mieszkanie)$/;
  const MONEY = /^(złoty|grosz|euro|dolar|funt|cent|korona|frank|sto|tysiąc|zł)$/;
  const WATER = /^(morze|ocean|jezioro|rzeka|staw|woda|brzeg|bałtyk|wisła|odra|zalew|strumień)$/;
  const BUILDING = /^(dom|szkoła|kino|sklep|teatr|kościół|blok|hotel|dworzec|szpital|drzwi|brama|okno|budynek|sąd|urząd|muzeum|restauracja)$/;
  const LASTS = /^(sekunda|minuta|godzina|kwadrans|doba|dzień|tydzień|miesiąc|rok|chwila|moment|wiek|stulecie|dekada)$/;
  const TITLE = PL.TITLES;
  const YOU = { pan: 'you (to a man)', pani: 'you (to a woman)', państwo: 'you (to several people)' }, MR = { pan: 'Mr', pani: 'Mrs, Ms', państwo: 'Mr and Mrs' };

  // The passive: został wybrany, jest pisana
  const participle = y => /^pp/.test(best(y).key || '') || (best(y).kind === 'guess' && /(an|on|ęt)[yaei]$|(an|on|ęt)e$/.test(t(y))) || (isAdj(y) && /(any|ony|ęty|ty|ana|ona|ęta|ta|ane|one|ęte|te|ani|eni|ęci)$/.test(t(y)) && y.readings.some(r => /^pp/.test(r.key || '')));
  // It joins two parts, or says what something is: a noun or an adjective in the nominative, or an infinitive.
  const part = y => !!y && (inCase(y, 'NOM') || isInf(y));
  const skip = list => { let k = 0; while (list[k] && is(list[k], /^(nie|już|tylko|też|także|również|zawsze|właśnie|chyba|po prostu|jedynie|prawdziw.*|bardzo)$/)) k++; return list[k]; };

  /* ── Words that do not change ── */

  // film pt. „Ida”, konkurs pn. Moje miasto: a noun before it, and a name after it
  const named = c => !!c.prev && best(c.prev).pos === 'noun' && !isTime(best(c.prev)) && !!c.words[c.i + 1] && /^\p{Lu}/u.test(c.words[c.i + 1].t);
  const digit = x => !!x && /\d$/.test(x.gap || '');
  const SMALL = {
    // Abbreviations that stand for two things
    pt: c => (named(c) ? 'entitled (pod tytułem)' : ''),
    pn: c => (named(c) ? 'called (pod nazwą)' : ''),
    śr: c => (c.next && !c.x.had.gov && best(c.next).pos === 'noun' ? 'average (średni)' : ''),
    pow: c => (is(c.prev, /^o$/) ? 'area (powierzchnia)' : digit(c.words[c.i + 1]) ? 'over (powyżej)' : ''),
    ha: c => (digit(c.x) || (c.prev && counts(best(c.prev))) ? 'hectare (hektar)' : ''),
    // mów wolno: slowly; tu nie wolno palić: one is allowed, and nothing slow in it
    wolno(c) {
      if (!is(c.prev, /^nie$/) && c.clause.some(y => isVerb(best(y)) && !isInf(y) && !/^(było|będzie|byłoby)$/.test(t(y)))) return 'slowly';
      c.r.whole = true;
      return 'one is allowed';
    },
    ok: c => (digit(c.words[c.i + 1]) || (c.next && counts(best(c.next))) ? 'about (około)' : 'OK'),
    trzeba: c => (!c.clause.some(isInf) && c.clause.some(y => y !== c.x && inCase(y, 'GEN') && !y.had.gov) ? 'one needs, is needed' : ''),      // Reszty nie trzeba
    tak: c => (c.next ? 'so' : c.prev && !is(c.prev, /^(że|chyba|pewnie|raczej|może|i|albo|czy)$/) ? 'like this' : 'yes'),
    nie: c => (!c.prev && !c.next ? 'no' : ''),
    czy(c) {
      if (c.first || (c.prev && c.words[c.i - 1].anew && is(c.prev, /^(a|i|ale|no|więc|ej|hej)$/))) return 'yes or no?';
      if (c.prev) return 'or';
      const V = [...c.earlier].reverse().find(y => isVerb(best(y)));      // Żartujesz, czy mówisz na serio? but: Wiesz, czy przyjdzie?
      if (c.x.mark === '?' && c.earlier.length && c.earlier.every(y => /^(hej|ej|halo|no|cześć|przepraszam|proszę|słuchaj|słuchajcie)$/.test(t(y)))) return 'yes or no?';      // Hej, czy wszystko w porządku?
      if (c.x.mark === '?' && !V && verbIn(c.after)) return 'yes or no?';      // Mario, czy masz czas?
      return c.x.mark === '?' && !(V && (KNOWS.test(lemma(V)) || /^(powiedzieć|mówić|sprawdzić)$/.test(lemma(V)))) ? 'or' : has(c.earlier, /^czy$/) && !verbIn(c.after) ? 'or' : 'whether';
    },
    jak(c) {
      const { next, prev, after, earlier, before } = c, verb = after.find(y => finite(best(y)) || isInf(y));
      const said = c.words[c.i - 1], V = [...earlier, ...before].reverse().find(y => isVerb(best(y)));
      if (most(next)) return 'as … as possible';                                        // jak najszybciej
      if (is(said, /^(tak|taki|taka|takie|tacy|takim|takich|takiego|takiej|taką|takimi)$/)) return 'as';      // ryby takie jak karp
      if (is(c.words[c.i - 2], /^tak$/) || most(said) || (c.first && is(c.later[0], /^tak$/))) return 'as';      // tak długo, jak zechcesz; najszybciej, jak się da; Jak posiejesz, tak zbierzesz
      if (verb && (is(next, /^(długo|daleko|często|wysoko|głęboko|bardzo|dużo|wiele|mało|blisko|późno|wcześnie)$/)
        || (isAdj(next) && caseOf(best(next)) === 'NOM' && !/^(ten|tamten|mój|twój|swój|nasz|wasz|jakiś|każdy|żaden|jeden|cały|sam|inny|który|pierwszy|ostatni|następny|wszystek|jakikolwiek)$/.test(lemma(next))))) return 'how';
      if (has(c.words.slice(Math.max(0, c.i - 2), c.i), /^(inaczej|inny|innego|inna|inne|innej)$/)) return 'than';      // nic innego jak
      // Rób, jak chcesz: the way you like. But: Co robiłeś, jak spałem?
      if (V && c.i && (/^(postępować|postąpić|zachow(ywać|ać))$/.test(lemma(V)) || (/^(z?robić|żyć|działać|mówić|wyglądać|brzmieć)$/.test(lemma(V)) && after.some(y => /^(chcieć|podobać|kazać|powiedzieć|prosić|radzić|umieć|móc|uważać|woleć|lubić|należeć|trzeba)$/.test(lemma(y)))))) return 'as';
      if (after.slice(0, 3).some(isInf) && !verbIn(after) && !c.first) return 'how';      // nie wiem, jak to zrobić
      if (has(after.slice(0, 5), /^(imię|nazywa.*|nazwisko)$/)) return 'what';               // Jak masz na imię?
      if (is(next, /^(zwykle|zawsze|dotąd|wcześniej|dawniej|wiadomo|widać|widzisz|mówią|mówi|donosi|donoszą|podaje|podają|twierdzi|twierdzą)$/)) return 'as';
      if (!verb && after.length) return isAdj(prev) || has(before.concat(earlier).slice(-6), /^(tak|taki|taka|takie|tacy|takim|takich|takiego|takiej|taką)$/) ? 'as' : c.first && c.x.mark === '?' ? 'how' : 'like';
      if (c.first) return /[?!]/.test(c.x.mark) || (!c.later.length && after.filter(y => finite(best(y))).length < 2) ? 'how' : 'when';          // Jak byłem mały, …
      // Obejrzymy to, jak dzieci zasną; Powiem ci, jak wrócę: it has its object already, or the verb tells when. But: Zobaczysz, jak urośnie
      const later = verb && !isInf(verb) && (/^fut/.test(best(verb).key || '') || (/^pres/.test(best(verb).key || '') && (PL.LEX[lemma(verb)] || {}).asp === 'pf'));
      if (later && has(earlier.concat(before), /^znać$/) && earlier.concat(before).some(y => lemma(y) === 'dać' || lemma(y) === 'dawać')) return 'when';      // Daj znać, jak dojedziesz
      if (later && V && !has(earlier.concat(before), /^(pytanie|sposobu|sposób|znaczenia|pojęcia)$/) && !(c.x.mark === '?' && has(earlier, /^(jeśli|jeżeli|gdy|kiedy)$/))) {
        if (!KNOWS.test(lemma(V)) || earlier.some(y => y !== V && inCase(y, 'ACC') && !y.had.gov && !isTime(best(y)))) return 'when';
        if (/^(wrócić|przyjść|przyjechać|skończyć|dojechać|dotrzeć|dorosnąć|wyzdrowieć)$/.test(lemma(verb)) && !has(after, /^się$/)) return 'when';
      }
      return (V && KNOWS.test(lemma(V))) || c.x.mark === '?' ? 'how' : 'when, as';
    },
    aż(c) {
      if (is(c.next, /^do$/)) return 'all the way';
      const many = c.next && (c.next.digits || counts(best(c.next)) || is(c.next, /^(tyle|tylu|kilka|kilkanaście|kilkadziesiąt|tak|dwa|dwie|trzy)$/));
      return many ? 'as much as' : c.first || is(c.prev, /^(że|bo)$/) ? 'even' : c.opens && c.i ? 'until' : 'as much as';      // tak nieśmiali, że aż wydają się niegrzeczni
    },
    // Już go nie ma; Nic już nie mówię. But: Już wtedy nie lubiłem mleka
    już(c) {
      const no = c.after.findIndex(y => t(y) === 'nie');
      const over = is(c.prev, /^nie$/) || (no >= 0 && c.after.slice(0, no).every(y => is(y, /^(się|mi|ci|mu|go|ją|jej|ich|im|nam|wam|was|nas|tam|tu|tutaj|to|tego)$/))) || (has(c.clause, /^nie$/) && has(c.clause, /^(nic|nikt|nikogo|nikomu|nigdy|nigdzie|więcej|żad.*)$/));
      return over ? 'any more' : 'already';
    },
    jeszcze(c) {
      if (is(c.prev, /^nie$/) || is(c.next, /^nie$/)) return 'yet';
      if (more(c.next)) return 'even';
      if (!c.next && c.prev && /^imp/.test(best(c.prev).key || '')) return 'some more';      // Popatrz jeszcze.
      if (c.next && best(c.next).pos === 'noun' && !isTime(best(c.next)) && !verbIn(c.clause) && (inCase(c.next, 'GEN') || is(c.prev, /^może$/))) return inCase(c.next, 'GEN') ? 'some more' : 'another';      // Jeszcze herbaty? Może jeszcze kawałek?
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
    lekko: c => (is(c.next, /^ubran/) ? 'lightly' : isAdj(c.next) ? 'slightly' : ''),
    słono: c => (c.clause.some(y => /^(za)?(płacić|kosztować)$/.test(lemma(y))) ? 'dearly, a lot' : ''),
    zaocznie: c => (c.clause.some(y => /^(skaz(yw)?ać|o?sądzić)$/.test(lemma(y))) ? 'in one’s absence' : ''),
    niedobrze: c => (c.clause.some(y => inCase(y, 'DAT') && !y.had.gov) ? '(to feel) sick' : ''),      // Niedobrze mi. But: Niedobrze jest o tym mówić
    dobrze(c) {
      if (!c.prev && !c.next && c.first) return is(c.words[c.i + 1], /^że$/) ? 'good' : 'all right';
      if (c.clause.some(y => TASTES.test(lemma(y)))) return 'good';                            // To smakuje dobrze.
      const be = [c.prev, c.next].some(y => is(y, /^(jest|było|będzie|byłoby|to)$/));
      return be && !c.clause.some(y => y !== c.x && inCase(y, 'NOM') && t(y) !== 'to') ? 'good' : '';
    },
    źle: c => (c.clause.some(y => /^(zrozumieć|(po|ob|prze|w)?liczyć|odczytać|(na|za|prze)pisać|usłyszeć|ocenić|zinterpretować|odpowiedzieć|wybrać|zapamiętać|przetłumaczyć)$/.test(lemma(y))) ? 'wrongly' : [c.prev, c.next].some(y => is(y, /^(jest|było|będzie|byłoby|to)$/)) && !c.clause.some(y => y !== c.x && inCase(y, 'NOM') && t(y) !== 'to') ? 'bad' : ''),
    // Chcę, żebyś przyszedł: that; Uczę się, żeby zdać: in order to
    żeby(c) {
      const V = [...c.earlier, ...c.before].reverse().find(y => isVerb(best(y)));
      return c.after.some(isInf) && !verbIn(c.after) ? 'in order to' : V && WANTS.test(lemma(V)) && !more(c.words[c.i - 1]) ? 'that' : 'so that';      // Mów głośniej, żebym słyszał
    },
    // Ale słaby film! Ale zimno!
    ale(c) {
      if (!c.first || c.x.mark !== '!' || verbIn(c.after)) return '';
      const N = c.after.slice(0, 3).find(y => best(y).pos === 'noun' && inCase(y, 'NOM'));
      return N ? (/^pl/.test(best(N).key || '') ? 'what' : 'what a') : c.next ? 'how' : '';
    },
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
      if (verb || !after.length || before.some(y => /^imp\./.test(best(y).key || ''))) return '';      // Zrób to sam!
      const told = part(said) || (said && said.digits) || (said && /^(dobrze|źle|prawda|nieprawda|dzięki)$/.test(t(said)));
      if (!told) return '';
      const quantity = said.digits || before.some(y => counts(best(y)) || is(y, /^(około|ponad|prawie|dużo|wiele|niewiele|większość|połowa)$/));
      const S = [...before].reverse().find(y => (part(y) && !(y.with && before.includes(y.with))) || (/^\p{Lu}/u.test(y.t) && best(y).kind === 'guess'));
      if (quantity || before.some(isInf)) return 'is';      // Kochać i być kochanym to największe szczęście
      if (S) return /^pl|^[vp]\./.test(best(S).slot || best(S).key || '') || before.some((y, k) => t(y) === 'i' && k && part(before[k - 1])) ? 'are' : 'is';
      // Słowo, które widzę, to …; Być szczęśliwym, to jest to
      if (c.opens && earlier.some(y => is(y, /^(któr|jaki|jaka|jakie|co$|kto$)/)) && part(earlier.find(y => part(y) || finite(best(y)))) && !verbIn(earlier.slice(0, earlier.findIndex(y => y.breaks)))) return 'is';
      if (c.opens && c.i && earlier.length) return 'it is';
      if (c.later.length && !/^(że|żeby|bo|ale|a|więc|i|gdyż|ponieważ)$/.test(t(c.later[0]))) return '';      // To dziecko, które śpi, …
      return c.later.length ? 'it is' : 'this is';
    },
    temu: c => (best(c.x).word === 'ten' && c.prev && (isTime(best(c.prev)) || is(c.prev, /^(dawno|niedawno|lat|lata|czas|chwilę|wieki)$/)) ? 'ago' : ''),
    // co roku, co drugi dzień, co 5 minut: every
    // co piąty uczeń
    co: c => (c.next && /^(drug[ia]|trzeci[a]?|(czwart|piąt|szóst|siódm|ósm|dziewiąt|dziesiąt|setn|tysięczn)[ya])$/.test(t(c.next)) && c.words[c.i + 2] && !c.words[c.i + 2].breaks && best(c.words[c.i + 2]).pos === 'noun' && /^sg/.test(best(c.words[c.i + 2]).key || '') ? 'every' : has(c.before, /^(sam|sama|samo|same|sami|samą|samego|samej|samym|samych|tyle)$/) && !verbIn(c.after) ? 'as' : c.next && ((isTime(best(c.next)) && !is(c.next, /^czas/)) || ((c.next.digits || counts(best(c.next)) || /^(drugi|druga|drugą|drugie|trzeci|trzecia|trzecią|czwarty|piąty|dziesiąty|kilka|kilkanaście|parę|jakiś|dwa|dwie|trzy|cztery)$/.test(t(c.next))) && c.after.slice(0, 3).some(y => isTime(best(y)) || /^(metr|kilometr|centymetr|krok|strona|linijka|stopień)$/.test(lemma(y))))) ? 'every' : ''),
  };

  /* ── Words with forms: the meaning of the word itself ── */

  function polite(c) {
    const w = c.r.word, next = c.next, num = (c.r.key || '').slice(0, 2), C = caseOf(c.r);
    if (c.x.yours && C === 'GEN') return 'your';
    if (num === 'pl') return '';
    // pan Kowalski, pani Nowak; not: Czy przeczyta pan Tomowi bajkę?
    const goes = y => best(y).kind === 'guess' || y.readings.some(r => nominal(r) && (caseOf(r) === C || (w === 'pani' && caseOf(r) === 'NOM')));
    if (next && ((/^\p{Lu}/u.test(next.t) && !is(next, /^b[oó]g/) && goes(next)) || next.readings.some(r => TITLE.test(r.word || '')))) return MR[w];
    if (C === 'VOC') return w === 'pani' ? 'madam' : !c.x.starts && /^P/.test(c.x.t) && !c.prev ? 'Lord' : 'sir';           // Daj pokój, Panie.
    if (is(c.prev, /^(szanown|drog|mił|łaskaw)/)) return w === 'pan' ? 'sir' : w === 'pani' ? 'madam' : 'ladies and gentlemen';
    if (w === 'pan' && is(c.prev, /^swoj/)) return 'master';                                                               // Pies znał swojego pana.
    if (is(c.prev, /^proszę$/) && /GEN|ACC/.test(C) && !is(next, /^o$/)) return w === 'pan' ? 'sir' : w === 'pani' ? 'madam' : 'ladies and gentlemen';
    if (w === 'państwo' && t(c.x) === 'państwa' && C === 'ACC') return YOU[w];                                             // zapraszam państwa
    if (w === 'państwo') return C === 'NOM' && (c.clause.some(y => /3pl/.test(best(y).key || '')) || (c.first && c.x.mark === '?' && !verbIn(c.clause))) ? YOU[w] : '';      // Państwo do kogo?
    if (is(c.prev, /^jak(i|a)$/) && next && finite(best(next))) return YOU[w];                                             // Jaki pan był w młodości?
    if (c.prev && (isAdj(c.prev) || is(c.prev, /^(jakiś|ten|tego|temu|tym|ta|tej|tą|tę|jakaś|jakaś|pewien)$/))) return '';      // starszy pan: a gentleman
    return next && is(next, /^(młody|domu|młoda)$/) ? '' : YOU[w];
  }

  // What there can be, without anybody having done it: do wypadku doszło, jak do tego doszło
  const COMES_TO = /^(wypadek|kolizja|zderzenie|pożar|wybuch|eksplozja|awaria|katastrofa|tragedia|zdarzenie|bójka|kłótnia|sprzeczka|starcie|zamieszki|porozumienie|ugoda|zgoda|spotkanie|rozmowa|wojna|konflikt|incydent|zabójstwo|morderstwo|kradzież|napad|włamanie|sytuacja|ślub|małżeństwo|rozwód|transakcja|zakażenie|infekcja|strzelanina|pomyłka|utrata|zmiana|wymiana|zerwanie|przerwanie|uszkodzenie|przestępstwo|tego|to|co|ten)$/;
  function comesAbout(c) {
    if (c.x.sie || !/3sg(\.n)?$|^inf$/.test(best(c.x).key || '') || c.clause.some(y => y !== c.x && !y.had.gov && nominal(best(y)) && !isAdj(y) && inCase(y, 'NOM'))) return '';
    return c.clause.some(y => y.had.gov && y.had.gov.word === 'do' && COMES_TO.test(lemma(y))) ? 'come to (do: a crash, an agreement), happen' : '';
  }
  // Firma zwolniła stu pracowników: sacked them; zwolnić z opłaty, pokój: from a fee, a room. And with nobody to let go it is to slow down
  function letsGo(c) {
    if (c.x.sie || (c.x.with && /^(tempo|film|ruch|tętno|oddech)$/.test(lemma(c.x.with)))) return '';      // w zwolnionym tempie
    const whom = c.clause.some(y => y !== c.x && !y.had.gov && /ACC|GEN/.test(caseOf(best(y)) || '') && (somebody(y) || /^(załoga|personel|ekipa|kadra|zespół|osoba|dyrekcja|część|połowa)$/.test(lemma(y)))), hers = /^pp/.test(best(c.x).key || '');
    if (c.clause.some(y => y.had.gov && /^ze?$/.test(y.had.gov.word || '') && /^(opłata|podatek|obowiązek|areszt|więzienie|lekcja|egzamin|szpital|wf|służba|tajemnica|cło|czynsz)$/.test(lemma(y)))) return 'release, let off, exempt (from: z)';
    return whom || hers || c.clause.some(y => y.had.gov && /^ze?$/.test(y.had.gov.word || '') && JOBS.test(lemma(y))) ? 'sack, dismiss' : c.clause.some(y => y !== c.x && !y.had.gov && best(y).pos === 'noun' && inCase(y, 'ACC') && !isTime(best(y)) && !/^(tempo|krok|bieg|trochę|nieco|odrobina)$/.test(lemma(y))) ? 'free, vacate, let go of' : '';
  }

  const SUMS = /^(czynsz|cena|koszt|kwota|suma|opłata|dług|kara|grzywna|zysk|strata|podatek|dochód|pensja|płaca|zarobek|wynagrodzenie|rachunek|temperatura|odległość|długość|szerokość|wysokość|głębokość|powierzchnia|waga|masa|prędkość|liczba|ilość|średnia|różnica|wiek|pojemność|napięcie|wartość|populacja|ludność|inflacja|procent|wynik|frekwencja|bezrobocie|zapas|zadłużenie|budżet|rata)$/;
  const isSum = y => y.digits || counts(best(y)) || /^(tysiąc|milion|miliard|zero|połowa|tyle|ile|kilka|kilkaset|kilkanaście)$/.test(lemma(y)) || /^(tyle|ile)$/.test(t(y));
  const amounts = c => (c.clause.some(isSum) && (c.clause.some(y => SUMS.test(lemma(y)) && inCase(y, 'NOM')) || c.after.some(y => (isSum(y) && c.clause.some(z => MONEY.test(lemma(z)) || /^(stopień|procent|metr|kilometr|centymetr|litr|kilogram|gram|tona|hektar)$/.test(lemma(z)))))) ? 'come to, amount to' : '');
  const HOW_WELL = /^(dobrze|źle|świetnie|nieźle|fatalnie|pięknie|ładnie|słabo|kiepsko|doskonale|fajnie|super|okropnie|najlepiej|lepiej|gorzej|cudownie|wspaniale|zgrabnie|marnie|pysznie)$/;
  const RESULTS = /^(zdjęcie|fotografia|ciasto|tort|obiad|zupa|sernik|chleb|danie|potrawa|rysunek|obraz|film|egzamin|impreza|przedstawienie|sos|ciastko|pierogi|pieróg|kolacja|tekst|wypracowanie|żart|plan|projekt|ten|wszystko|nic|coś|co)$/;
  function turnsOut(c) {
    const to = c.clause.some(y => y !== c.x && !y.had.gov && inCase(y, 'DAT') && !/^siebie$/.test(lemma(y))), well = c.clause.some((y, k) => HOW_WELL.test(t(y)) && !(c.clause[k + 1] && best(c.clause[k + 1]).pos === 'adj')), subject = c.clause.find(y => y !== c.x && !y.had.gov && inCase(y, 'NOM') && (best(y).pos !== 'adj' || is(y, /^(to|wszystko)$/)));
    if (!/^(past|pres|fut|cond)\.3|^(inf)$/.test(best(c.x).key || '') || c.x.sie || c.clause.some(y => best(y).kind === 'prep' && !/^(w|na|po|przez)$/.test(t(y))) || has(c.clause, /^(naprzeciw|naprzeciwko|spotkanie|mąż)$/)) return '';
    return subject && RESULTS.test(lemma(subject)) && (well || (to && !c.after.some(y => best(y).kind === 'prep'))) ? 'turn out (well, badly), work' : '';
  }

  const WORDS = {
    pan: polite, pani: polite, państwo: polite,
    zostać(c) {
      const near = c.clause.filter(y => y !== c.x && !y.had.gov);
      if (near.some(participle)) return 'be (done)';                                        // został wybrany
      return near.some(y => inCase(y, 'INS') && y.asked === 'verb') ? 'become' : 'stay';
    },
    // mam przyjść o ósmej: I am to come
    mieć: c => (c.after.some(isInf) && !/^cond/.test(c.r.key || '') && !c.clause.some(y => y !== c.x && ((/^(co|gdzie|kiedy|jak|kogo|czego|komu|czym|kim)$/.test(t(y)) && !(c.before.includes(y) && y === c.clause[0])) || (best(y).pos === 'noun' && /ACC|GEN/.test(caseOf(best(y))) && c.words.indexOf(y) < c.words.indexOf(c.after.find(isInf))))) ? 'be supposed to' : ''),
    // wszyscy wiemy, wszystkie jego późne obrazy: all; wszyscy wiedzą: everyone
    wszyscy(c) {
      const near = [c.prev, ...c.after.slice(0, 4)].some(y => y && /noun|pron|adj/.test(best(y).pos || '') && caseOf(best(y)) === caseOf(c.r) && (y === c.prev || y === c.next || !verbIn(c.after.slice(0, c.after.indexOf(y)))));
      return near || /^p\./.test(c.r.slot || c.r.key || '') || (caseOf(c.r) === 'NOM' && /^[12]pl/.test(person(verbIn(c.clause) || c.x))) ? 'all' : '';
    },
    sam(c) {
      const SAME = { sam: /^(ten|taki)$/, sama: /^(ta|taka)$/, samo: /^(to|takie|tak|tyle)$/, sami: /^(ci|tacy)$/, same: /^(te|takie)$/ };      // but Dokonał tego sam
      if (is(c.prev, SAME[t(c.x)] || /^(t|tak)(iego|ego|iej|ej|iemu|emu|im|ym|ą|ę|ich|ych|imi|ymi)$/)) return 'same';
      const V = verbIn(c.clause), N = c.next && best(c.next).pos === 'noun' && caseOf(best(c.next)) === caseOf(c.r);
      if (c.x.had.gov && c.x.had.gov.cases.includes(caseOf(c.r))) return N ? 'very' : '';      // na samym końcu
      if (t(c.x) === 'sami' && /^S/.test(c.x.t) && V && /3sg/.test(best(V).key || '')) return 'a man’s name';
      if (N && /^[vp]\./.test(c.r.slot || c.r.key || '')) return 'nothing but';                                             // sami kretyni
      return is(c.prev, /^a$/) ? { m: 'himself, itself', f: 'herself, itself', n: 'itself' }[(c.r.slot || c.r.key || '')[0]] || 'themselves' : '';      // a sam smoli
    },
    iść: c => (c.after.some(isInf) || has(c.after, /^(łóżka|spać)$/) ? 'go' : ''),
    śpiący: c => (c.x.with ? 'sleeping' : ''),      // śpiący kot; jestem śpiąca: sleepy
    // Jestem ci winien sto złotych: owing. Kto jest winny, winny wypadku: at fault.
    winny: c => (c.clause.some(y => y !== c.x && !y.had.gov && (/^(co|ile|nic|coś|wiele|tyle|komu|nikomu|komuś|mi|ci|mu|jej|im|nam|wam)$/.test(t(y)) || inCase(y, 'DAT') || MONEY.test(lemma(y)) || MONEY.test(t(y)))) ? 'owing' : c.x.with ? 'guilty' : 'at fault'),
  };
  WORDS.zostawać = WORDS.zostać;
  // Czy to miejsce jest wolne? Jestem wolny: free. But a slow step, a slow connection
  const SLOW = /^(krok|tempo|ruch|taniec|proces|gra|jazda|muzyka|melodia|rytm|bieg|internet|komputer|serwer|łącze|połączenie|pociąg|autobus|samochód|żółw|ślimak|kierowca|piosenka|walc|utwór|film|czytelnik|uczeń|rozwój|wzrost|postęp|oddech|procesor|ogień|reakcja|piłka|mowa|pas|obrót|spadek|transport|poczta|obsługa|kelner|metoda|spacer|marsz)$/;
  Object.assign(WORDS, {
    wolny: c => (/^(comp|sup)/.test(best(c.x).key || '') || c.clause.some(y => y !== c.x && is(y, /^(bardzo|zbyt|za|dość|taki|taka|takie|strasznie|okropnie|coraz)$/) && y === c.prev) || (c.x.with ? SLOW.test(lemma(c.x.with)) : c.clause.some(y => SLOW.test(lemma(y)) && inCase(y, 'NOM'))) ? 'slow' : 'free'),
    // dziesięć złotych, 5 złotych; but: dwa złote pierścionki
    złoty: c => (c.prev && !c.x.with && (c.prev.digits || counts(best(c.prev))) ? 'zloty (the currency)' : ''),
    // Ile kosztuje bilet? But: kosztował zupy
    kosztować: c => (c.clause.some(y => y !== c.x && (is(y, /^(ile|tyle|dużo|mało|wiele|drogo|tanio|słono|więcej|mniej|coś|nic|niewiele|sporo|fortunę|majątek|mnie|cię|nas|go|ją|ich)$/) || y.digits || counts(best(y)) || MONEY.test(lemma(y)))) || !/^(pres|past|fut)\.([12]|3sg\.[mf]$|3pl\.v)|^imp/.test(best(c.x).key || '') || !c.clause.some(y => y.had.verb === c.x && !y.had.gov && /ACC|GEN/.test(caseOf(best(y)))) ? 'cost' : 'taste, to try'),
    godzina: c => (has(c.before, /^któr(a|ej|ą)$/) ? 'time (of day), hour' : ''),
    który: c => (c.prev && best(c.prev).kind === 'prep' && whatTime(c.x, around(c.words, c.i - 1)) ? 'what time, which hour' : ''),
  });
  Object.assign(WORDS, {
    // Dał mu spać: let; daj mi książkę: give
    dać: c => (c.after.some(isInf) && c.clause.some(y => inCase(y, 'DAT')) && !c.clause.some(y => inCase(y, 'ACC') && !y.had.gov && c.words.indexOf(y) < c.words.indexOf(c.after.find(isInf))) && !has(c.after, /^znać$/) ? 'let' : ''),
    uważać: c => (is(c.words[c.i + 1], /^(że|za)$/) ? 'think, consider' : ''),
    południe: c => (is(c.prev, /^(na|z)$/) || (c.next && inCase(c.next, 'GEN')) ? 'south' : 'noon'),
    północ: c => (is(c.prev, /^(o|po|przed|do|około|koło|okolicach|jest|była|wybiła|minęła|dochodzi|dochodziła|nadeszła)$/) && !(c.next && inCase(c.next, 'GEN')) ? 'midnight' : 'north'),
    środek: c => (/^pl/.test(c.r.key || '') ? 'means' : is(c.prev, /^(w|do)$/) && !(c.next && inCase(c.next, 'GEN')) ? 'inside' : ''),
    badanie: c => (/^pl/.test(c.r.key || '') && !has(c.clause, /^(krwi|lekarz.*|szpital.*|pacjent.*)$/) ? 'research, studies' : ''),
  });
  WORDS.dawać = WORDS.dać;
  // The first meaning of these is the one their family begins with; in most sentences they mean the other.
  const LOCK = /^(klucz|wytrych|drzwi|drzwiczki|kłódka|brama|sejf|szuflada|walizka|plecak|kurtka|spodnie|sukienka|spódnica|torebka|bluza|namiot|błyskawiczny|włamywacz|złodziej|ślusarz|zepsu(ć|ty)|(wy|za|z)?mieni(ć|ać)|(za|z)?cią(ć|gnąć)|zacina(ć|jący)|naprawi(ć|ać)|(ot|z)wierać|(roz|za)pi(ąć|nać)|zamontować|włamać)$/;
  const WRITTEN = /^(słow(o|ko)|wyraz|zdanie|liter(a|ka)|czasownik|rzeczownik|przymiotnik|przysłówek|podmiot|orzeczenie|końcówka|błąd|tekst|fragment|akapit|tytuł|nazwisko|linia|kreska|ołówek|długopis|flamaster|czerwony|czerwono|kolor|odpowiedź)$/;
  const MADE = /^(wybór|odkrycie|zakup|zmiana|postęp|pomiar|wpłata|rezerwacja|płatność|wynalazek|obliczenie|korekta|poprawka|wpis|podział|ocena|analiza|przelew|zgłoszenie)$/, CRIME = /^(zbrodnia|morderstwo|zabójstwo|kradzież|napad|zamach|przestępstwo|włamanie|oszustwo|gwałt)$/;
  const LEANS = /^(łok(ieć|ciach)|ręka|dłoń|noga|ramię|bark|kolano|bok|plecy|laska|kula|poduszka|krzesło|stół|biurko|balustrada|poręcz|kierownica|parapet|ściana)$/;
  const somebody = y => PL.isPerson(y) || /^(ja|ty|on|ona|my|wy|oni|one|kto|ktoś|nikt|siebie)$/.test(lemma(y));
  const among = (c, set) => c.clause.some(y => y !== c.x && set.test(lemma(y)));
  Object.assign(WORDS, {
    // Chodź tu! Chodźmy do kina. But: Nie chodź tam sama
    chodzić(c) {
      const key = best(c.x).key || '';
      return c.x.sie || is(c.prev, /^nie$/) || has(c.clause, /^(codziennie|zawsze|często|częściej|nigdy|regularnie|do szkoły)$/) ? '' : /^imp\.2/.test(key) ? 'come (on), come (here)' : key === 'imp.1pl' ? 'let’s go' : '';
    },
    // Doszło do wypadku. But: doszło do nas, że …
    dojść: comesAbout, dochodzić: comesAbout,
    zwolnić: letsGo, zwalniać: letsGo,
    // Ile ci wiszę za bilety? Wisi mi stówę
    wisieć: c => (c.clause.some(y => y !== c.x && !y.had.gov && inCase(y, 'DAT')) && c.clause.some(y => y !== c.x && (y.digits || counts(best(y)) || /^(ile|pieniądze|kasa|stówa|dycha|piwo|obiad|przysługa|złoty)$/.test(lemma(y)))) ? 'owe (informal)' : ''),
    dobry: c => (t(c.x) === 'dobra' && !c.next && ((!c.prev && c.words[c.i + 1]) || is(c.prev, /^(no|a|ok)$/)) ? 'OK, all right (informal)' : ''),      // Dobra, to pa!
    // Czynsz wynosi dwa tysiące złotych. But: wynosi dwa krzesła do ogrodu
    wynosić: amounts, wynieść: amounts,
    // Ciasto mi nie wyszło. Zdjęcia wyszły świetnie
    wyjść: turnsOut, wychodzić: turnsOut,
    // Pogoda nam dopisała. Szczęście mu nie dopisało
    dopisać: c => (c.clause.some(y => inCase(y, 'NOM') && /^(pogoda|szczęście|zdrowie|humor|apetyt|frekwencja|publiczność|aura)$/.test(lemma(y))) ? 'be good, be on somebody’s side (weather, luck)' : ''),
    dopisywać: c => (c.clause.some(y => inCase(y, 'NOM') && /^(pogoda|szczęście|zdrowie|humor|apetyt|frekwencja|publiczność|aura)$/.test(lemma(y))) ? 'be good, be on somebody’s side (weather, luck)' : ''),
    zamek: c => (t(c.x) === 'zamka' || among(c, LOCK) ? '' : 'castle'),
    podkreślić: c => (among(c, WRITTEN) ? '' : 'emphasise'),
    dokonać: c => (among(c, CRIME) ? 'commit' : among(c, MADE) ? 'make' : c.clause.some(y => y !== c.x && !y.had.gov && best(y).pos === 'noun' && inCase(y, 'GEN') && !/^(cud|rzecz|dzieło|czyn|wyczyn|życie|żywot|to|co)$/.test(lemma(y))) ? 'carry out' : ''),
    zaczepić: c => (!c.x.sie && c.clause.some(y => y !== c.x && !y.had.gov && (inCase(y, 'ACC') || (inCase(y, 'GEN') && is(c.prev, /^nie$/))) && somebody(y)) ? 'accost' : ''),
    // Teoria opiera się na badaniach: is based on them; oparł się na łokciach
    oprzeć: c => (c.after.some(y => is(y, /^na$/) && best(y).noun && best(y).case === 'LOC' && !LEANS.test(lemma(best(y).noun))) ? (c.x.sie ? 'be based' : 'base') : c.x.sie && (c.clause.some(y => y !== c.x && !y.had.gov && inCase(y, 'DAT')) || (isInf(c.x) && !has(c.clause, /^(o|na|w|we|za|wygodnie|plecami)$/))) ? 'resist' : ''),
    // Jesteś kochany: you’re a dear. But: chcę być kochany, byłam kochana
    kochany: c => (!c.x.with && c.clause.some(y => lemma(y) === 'być' && !/^pres\.[12]sg$/.test(best(y).key || '')) ? 'loved' : ''),
    podejrzany: c => (!c.x.with && !c.clause.some(y => /^(być|wydawać|coś|nic|niczego|czegoś|wyglądać|zdawać)$/.test(lemma(y)) || is(y, /^(niczego|czegoś|nic|coś)$/)) ? 'suspect' : ''),
  });
  Object.assign(WORDS, { podkreślać: WORDS.podkreślić, dokonywać: WORDS.dokonać, zaczepiać: WORDS.zaczepić, opierać: WORDS.oprzeć });

  const WINDS = /^(wiatr|wicher|wichura|burza|huragan|sztorm|zawierucha|zamieć)$/, LESSONS = /^(szkoła|lekcja|zajęcia|wykład|budowa)$/, JOBS = /^(praca|robota|posada|firma|szkoła|uczelnia|studia)$/;
  const TIES = /^(umowa|kontakt|kontrakt|stosunek|zaręczyny|rozmowa|negocjacje|współpraca|połączenie|więź|sojusz|układ|relacja|znajomość|przyjaźń|małżeństwo)$/, GROWS = /^(kwiat|kwiatek|jabłko|owoc|gruszka|wiśnia|śliwka|róża|stokrotka|truskawka|liść)$/;
  const PREMISES = /^(sklep|apteka|muzeum|basen|biuro|urząd|poczta|kasa|restauracja|bar|kawiarnia|bank|galeria|wystawa|winda|infolinia|kino|biblioteka|sekretariat|recepcja|lokal|bufet|toaleta|siłownia|zoo|park|supermarket|market|stacja|punkt|kantor|gabinet|przychodnia|piekarnia|księgarnia|kiosk|klub|pub|bankomat|parking|zakład|hurtownia|stołówka|szatnia|pływalnia|lodowisko|kąpielisko)$/;
  const TAPES = /^(film|taśma|kaseta|płyta|nagranie|utwór|piosenka|strona|ekran|odcinek|reklama)$/;
  // the doer is a thing: a noun in the nominative that is no person
  const thing = c => c.clause.some(y => y !== c.x && !y.had.gov && best(y).pos === 'noun' && inCase(y, 'NOM') && !PL.isPerson(y));
  // Tak się złożyło; złożyliśmy się na prezent; na sukces złożyło się wiele czynników; szafa się złożyła
  function folds(c) {
    if (!c.x.sie) return '';
    const far = y => Math.abs(c.words.indexOf(y) - c.i), who = c.clause.filter(y => y !== c.x && !y.had.gov && !isAdj(y) && inCase(y, 'NOM')).sort((a, b) => far(a) - far(b))[0], one = who && somebody(who);
    if (c.clause.some(y => is(y, /^(tak|dobrze|źle|fatalnie|idealnie|świetnie|akurat)$/)) || (is(c.clause[0], /^jak$/) && !(who && best(who).pos === 'noun'))) return 'turn out, to happen';
    if (c.clause.some(y => is(y, /^w?pół$/))) return one ? 'double up' : 'fold up, to collapse';
    if (one || /\.[12](sg|pl)|\.3pl\.v/.test(best(c.x).key || '')) return 'chip in (for: na), to club together';
    return c.clause.some(y => is(y, /^na$/) && best(y).case === 'ACC') ? 'contribute (to: na), to make up' : who && best(who).pos === 'noun' ? 'fold up, to collapse' : '';
  }
  Object.assign(WORDS, {
    // Uczyniłeś mnie szczęśliwą; co ze mnie uczyniło tego, kim jestem. But: uczynił to z uprzejmości
    uczynić: c => (c.clause.some((y, i) => y !== c.x && ((!y.had.gov && inCase(y, 'INS')) || (isAdj(y) && (!y.with || i > c.clause.indexOf(y.with)) && inCase(y, 'ACC') && !/^(ten|tamten|taki)$/.test(lemma(y))) || (is(y, /^ze?$/) && c.clause[i + 1] && somebody(c.clause[i + 1])))) ? 'make' : 'do'),
    złożyć: folds,
    składać: c => (c.clause.some((y, i) => is(y, /^ze?$/) && c.clause[i + 1] && inCase(c.clause[i + 1], 'GEN')) ? '' : folds(c)),      // składa się z trzech części
    // Zerwał mi się guzik; zerwał się wiatr; zerwała się z łóżka; zerwał z nią; zerwali umowę; zerwać kwiatek
    zerwać: c => (c.x.sie ? (among(c, WINDS) ? 'spring up' : among(c, LESSONS) ? 'skive off (informal)' : thing(c) ? '' : 'jump up')
      : among(c, TIES) ? 'break off' : !c.after.some(y => !y.had.gov && best(y).pos === 'noun' && inCase(y, 'ACC')) && c.clause.some((y, i) => is(y, /^ze?$/) && (!y.had.verb || y.had.verb === c.x) && c.clause[i + 1] && inCase(c.clause[i + 1], 'INS')) ? (c.clause.some(y => y !== c.x && somebody(y) && inCase(y, 'INS')) ? 'break up' : 'break (with)') : among(c, GROWS) ? 'pick' : ''),
    // Sklep jest czynny od ósmej; brać czynny udział
    czynny: c => (among(c, PREMISES) || (!c.x.with && has(c.after, /^(od|do|w|całą)$/)) ? 'open' : 'active'),
    przewinąć: c => (among(c, TAPES) || has(c.clause, /^(przodu|tyłu|dół|górę|wstecz)$/) ? 'rewind, scroll' : ''),
    wylecieć: c => (c.clause.some((y, i) => is(y, /^ze?$/) && c.clause[i + 1] && c.clause.slice(i + 1, i + 3).some(N => JOBS.test(lemma(N)))) ? 'get fired, get thrown out (informal)' : ''),
  });
  Object.assign(WORDS, {
    // Nie ruszaj moich rzeczy! But: pociąg ruszył; ruszyli w kierunku stawu
    ruszyć: c => (!c.x.sie && c.clause.some(y => y.had.verb === c.x && !y.had.gov && y.asked !== 'of' && /noun|pron/.test(best(y).pos) && /ACC|GEN/.test(caseOf(best(y))) && !isTime(best(y))) ? 'touch, move' : ''),
    // Zatkało mnie: I was speechless. But: coś zatkało zlew
    zatkać: c => (/^past\.3sg\.n$/.test(best(c.x).key || '') && c.clause.some(y => y !== c.x && !y.had.gov && somebody(y) && inCase(y, 'ACC')) && !c.clause.some(y => y !== c.x && best(y).key && inCase(y, 'NOM')) ? 'leave speechless (informal)' : ''),
    zawinąć: c => (c.clause.some((y, i) => is(y, /^do$/) && c.clause.slice(i + 1, i + 4).some(N => /^(port|przystań|zatoka|brzeg|nabrzeże)$/.test(lemma(N)))) ? 'put in, call (at a port)' : ''),
  });
  const MUSIC = /^(muzy|muzyk|rock|jazz|metalow|ludow|taneczn|taniec$|płyta$|album$|piosenk|utwór$|wokal|perkus|gitar|basist|koncert|hit$|przebój$|nagra|śpiew|zaśpiew)/, SPORT = /^(mecz|piłk|lig|gol|bramk|trener|mistrz|obron|atak|sezon|punkt|boisk|przeciwn|rywal)/;
  Object.assign(WORDS, {
    // W tym tkwi problem: lies, is not stuck
    tkwić: c => (c.clause.some(y => /^(problem|przyczyna|sedno|istota|sekret|tajemnica|siła|sęk|diabeł|źródło|błąd|haczyk|klucz|różnica|urok|niebezpieczeństwo|wina|rozwiązanie|odpowiedź)$/.test(lemma(y)) && inCase(y, 'NOM')) ? 'lie (in)' : ''),
    zespół: c => (is(c.next, /^(downa|aspergera|tourette.*|napięcia|jelita|stresu)$/) ? 'syndrome' : among(c, MUSIC) || (among(c, /^(za)?grać$/) && !among(c, SPORT)) ? 'band' : ''),
    wzruszyć: c => (among(c, /^ramię$/) ? 'shrug' : ''),
    zatrzeć: c => (among(c, /^(ręka|dłoń)$/) ? 'rub' : ''),
  });
  const WET = /^(deszcz|deszczyk|śnieg|śnieżek|grad|mżawka|ulewa)$/;
  // the doer that is named
  const doer = c => c.clause.find(y => y !== c.x && !y.had.gov && !isAdj(y) && nominal(best(y)) && caseOf(best(y)) === 'NOM' && !isTime(best(y)));
  // Pada. Zaczęło padać, może padać: nobody does it. But: zaczął padać ze zmęczenia, zaczyna lać beton
  const NOBODY = /^(pres|fut)\.3sg$|^(past|cond)\.3sg\.n$/;
  const wet = says => c => {
    const N = doer(c), by = isInf(c.x) ? c.clause.filter(y => y !== c.x && finite(best(y))) : [c.x];
    if (N) return WET.test(lemma(N)) ? says : '';
    if (c.x.sie || !by.length || !by.every(y => NOBODY.test(best(y).key || ''))) return '';
    return isInf(c.x) && c.clause.some(y => !y.had.gov && nominal(best(y)) && !isAdj(y) && inCase(y, 'ACC') && !isTime(best(y))) ? '' : says;
  };
  Object.assign(WORDS, {
    // Pada; padało cały dzień; pada deszcz. But: Tom pada na ziemię
    padać: wet('rain, to snow'), lać: wet('pour with rain'),
    // Udał się do lekarza. But: udało mu się, operacja się udała
    // Udali się do Paryża. But: udało się do czasu, udaje mi się, uda się na egzaminie
    udać: c => (c.x.sie && c.clause.some(y => is(y, /^(do|ku)$/) || (is(y, /^(na|w|we|za)$/) && best(y).case === 'ACC')) && !/3sg\.n$/.test(best(c.x).key || '') && !thing(c) && !c.after.some(isInf) && !c.clause.some(y => !y.had.gov && somebody(y) && inCase(y, 'DAT')) ? 'go (formal)' : ''),
    // Policja zatrzymała sprawcę; zatrzymano dwie osoby
    zatrzymać: c => (!c.x.sie && (best(c.x).key === 'imps' || c.clause.some(y => /^(policja|policjant|straż|strażnik|celnik|żandarm)$/.test(lemma(y)))) && c.clause.some(y => !y.had.gov && PL.isPerson(y) && !/^(policja|policjant|straż|strażnik|celnik|żandarm)$/.test(lemma(y))) ? 'detain' : ''),
    // Zamknij się! But: zamknij się w pokoju
    zamknąć: c => (c.x.sie && /^imp\.2/.test(best(c.x).key || '') && !c.clause.some(y => y !== c.x && (y.had.gov || best(y).kind === 'prep')) ? 'shut up (rude)' : ''),
    odczepić: c => (c.x.sie && /^imp/.test(best(c.x).key || '') ? 'leave alone (informal)' : ''),
  });
  Object.assign(WORDS, { udawać: WORDS.udać, wzruszać: WORDS.wzruszyć, zatrzymywać: WORDS.zatrzymać, odczepiać: WORDS.odczepić, zacierać: WORDS.zatrzeć, zrywać: WORDS.zerwać, przewijać: WORDS.przewinąć, wylatywać: WORDS.wylecieć, ruszać: WORDS.ruszyć, zatykać: WORDS.zatkać, zawijać: WORDS.zawinąć });

  /* ── Prepositions, where only the case has spoken so far ── */

  const FEELS = /^(radość|strach|wstyd|zazdrość|złość|ciekawość|miłość|rozpacz|głód|zimno|ból|zmęczenie|szczęście|żal|wściekłość|zachwyt|wdzięczność|przyzwyczajenie|litość|lęk|nuda|śmiech)$/;
  // What becomes something else, or falls into parts: pokroić na kawałki, przerobić na sukienkę. Of what is laid, only where the parts are named: rozłożyć na raty, but koc na trawę
  const CHANGES = /^(z|prze|od)?mieni(a)?ć$|^(po|prze|roz)?(dzielić|dzielać|kroić|ciąć|cinać|łamać|siekać|piłować|rąbać|rżnąć|drzeć)$|^(prze)?tłumaczyć$|^roz(bić|bijać|sypać|sypywać|paść|padać)$|^(prze|roz)r(obić|abiać)$/;
  const LAYS = /^(prze|roz|z|s|u)(łożyć|kładać)$/, PARTS = /^(część|kawałek|kawałeczek|połowa|plaster|plasterek|kostka|rata|grupa|czynnik|etap|sylaba|litera|głos|polski|angielski|język|\p{L}+ski)$/u;
  const DISTANCE = /^(metr|kilometr|centymetr|milimetr|mila|stopa|cal)$/;
  // wstać o 5, o 17.30 z Krakowa, o 7 wieczorem: at. But o 5 minut, o 2 punkty: by
  const CLOCK = /^\s*([01]?\d|2[0-4])([:.][0-5]\d)?\s*($|[.,;!?…)”"–-])/;
  const grows = c => c.clause.some(y => BY_HOW_MUCH.test(lemma(y)));
  function clock(c) {
    if (!CLOCK.test(c.x.behind || '') || grows(c)) return false;
    const r = c.next && best(c.next);
    return !r || !PL.is.nominal(r) || r.word === 'ten' || !/^((sg|pl|[mfnpv])\.(NOM|ACC)|(pl|[pv])\.GEN)$/.test(r.slot || r.key || '');
  }
  const BY_HOW_MUCH = /^((wz|u|ob|prze)?ros(nąć)|wzrastać|(s|o)pa(ść|dać)|z?maleć|z(mniejsz|więksk?sz)(yć|ać)|(pod|ob)nie?(ść|osić)|(ob)niż(yć|ać)|podwyższ(yć|ać)|skr(ócić|acać)|(wy|prze)dłuż(yć|ać)|przesu(nąć|wać)|(s|o)późni(ć|ać)|wyprzedz(ić|ać)|przekr(oczyć|aczać)|(po)?mylić|(z|po)?drożeć|(po|s)?tanieć|powiększ(yć|ać)|przewyższ(yć|ać)|popraw(ić|iać)|(pod)?sk(oczyć|akiwać))$/;
  const FALLS = /^(s|u|o)?pa(ść|dać)$/, TASTES = /^(smakować|pachnieć|brzmieć|wyglądać)$/;

  const verb = (c, set) => c.clause.some(y => isVerb(best(y)) && set.test(lemma(y))), title = y => /^\p{Lu}/u.test(y.t);
  // po: with a place where one moves about, a sign by which one knows, a price, what one gets each, what is stroked
  const ROAMS = /^(miasto|las|góra|park|ogród|kraj|świat|pokój|mieszkanie|sklep|dom|jezioro|morze|ocean|rzeka|woda|niebo|pole|podwórko|scena|pustynia|wieś|wioska|okolica|muzeum|rynek|dzielnica|wyspa|plac|kuchnia|kawiarnia|bar|internet|zamek|budynek|sala|klasa)$/;
  const SIGNS = /^(imię|nazwisko|głos|wygląd|zapach|oko|mina|twarz|ubranie|kolor|ślad|akcent|osobowość|zachowanie|okładka|owoc|niebo|chód|styl)$/, KNOWN_BY = /^((roz)?pozna(ć|wać)|oceni(ć|ać)|os[ąa]dz(ić|ać)|sądzić|widać|mówić|zwracać|nazywać|wołać|wnioskować)$/;
  const STROKES = /^(po|wy)?(klepać|głaskać|drapać|całować|bić|smyrać|gładzić)$/, UP = /^(w(ejść|chodzić|biec|biegać|jechać|jeżdżać|spiąć|spinać|nieść|nosić|drapać|drapywać|czołgać))$/, DOWN = /^(z(ejść|biec|biegać|jechać|jeżdżać|sunąć|suwać|nieść|nosić)|schodzić|s(paść|padać|łynąć|pływać|toczyć))$/;
  // przez: what is in the way of something, or lasts
  const CAUSES = /^(hałas|korek|pogoda|deszcz|śnieg|mróz|ruch|zaniedbanie|nieuwaga|lenistwo|głupota|choroba|błąd|brak|strajk|awaria|zazdrość|nieporozumienie|burza|upał|ból|stres|katar|kłótnia|pośpiech|gapiostwo|roztargnienie|wypadek|remont|wojna|pandemia|alkohol|palenie|picie|gadanie)$/;
  const LASTING = /^(życie|czas|okres|reszta|debata|film|sezon|podróż|droga|część|większość|połowa|dzieciństwo|młodość|pobyt|rozmowa|impreza|spotkanie|lekcja|koncert|wykład|kolacja|obiad|mecz)$/;
  const BEHIND = /^(siebie|miasto|dom|drzewo|szafa|drzwi|morze|burta|brama|płot|mur|las|góra|rzeka|horyzont|chmura|zasłona|kurtyna|lada|ogrodzenie|kanapa|fotel|łóżko|most|krzak|budynek|kierownica)$/, PUTS = /^(s?chować|ukryć|wyrzuc(ić|ać)|rzuc(ić|ać)|(po)?patrz(eć|yć)|spo(jrzeć|glądać)|ob(ejrzeć|glądać)|oglądać|wychyl(ić|ać)|wpaść|wypaść)$/;
  // o ścianę: against; o niebieskich oczach: with
  const HITS = /^(op(rzeć|ierać)|(roz|ob|od)bi(ć|jać)|uderz(yć|ać)|pot(knąć|ykać)|zahacz(yć|ać)|zaczep(ić|iać)|(o|po)c?ier(ać)|(o|po|wy)trzeć|wycierać|zranić|skaleczyć|zadrapać|(s|roz)tłuc|walnąć|trzasnąć|zawadz(ić|ać)|(za)?stukać)$/;
  const FEATURES = /^(oko|włosy|włos|kształt|kolor|barwa|smak|zapach|wysokość|długość|szerokość|głębokość|powierzchnia|pojemność|wartość|znaczenie|charakter|wzrost|cera|nos|twarz|głos|skóra|serce|noga|ręka|waga|masa|prędkość|moc|siła|średnica|liść|temperatura|budowa|sylwetka|treść|zawartość|gust|pogląd|ustrój|populacja|zasięg)$/;
  const SPEAKS_OF = /^(rozmowa|książka|film|artykuł|informacja|wiadomość|opowieść|historia|piosenka|wiersz|mowa|myśl|marzenie|dyskusja|wykład|program|plotka|pamięć|wiedza|opinia|zdanie|prawda|sen|legenda|bajka|baśń|teoria|nauka|ustawa|decyzja|bzdura|coś|nic|to|wszystko)$/;
  // w kinie: in or at; w lesie: in. W nocy, w tej chwili, w wieku pięciu lat, w cenie dziesięciu złotych: at
  const IN_OR_AT = /^(dom|biuro|kino|teatr|opera|filharmonia|restauracja|kawiarnia|bar|pub|klub|bank|sklep|supermarket|hotel|kościół|szpital|urząd|muzeum|zoo|piekarnia|firma|fabryka|przedszkole|liceum|gimnazjum|instytut|biblioteka|sąd|ambasada|apteka|księgarnia|hostel|stołówka|cyrk|laboratorium|ośrodek|centrum|zakład|siedziba|punkt|warsztat|redakcja|kancelaria|akademia|uniwersytet|konkurs|wyścig|zawody|konferencja|spotkanie|miejsce|telewizja|radio)$/;
  const LOOKS_AT = /^((po|s)?patrz(eć|yć)|spo(jrzeć|glądać)|gapić|wpatr(zyć|ywać)|zapatrz(yć|ony)|wpatrzony)$/, AIMS = /^((wy)?celować|(wy)?mierzyć|(rzuc|(wy)?strzel)(ić|ać)|cis(nąć|kać))$/;
  const STRIKES = /^((u|pod)?gryźć|uderz(yć|ać)|(wal|palm|kop|klep|dźg|stuk|szturch|szczyp|pal|trzas)nąć|(po)?całować|z?ranić|(po|o)parzyć|postrzelić|trafi(ć|ać)|drapać|łaskotać|(za)?pukać|bić|kopać|ukłuć|użądlić|skaleczyć|dostać|oberwać|chwycić)$/;
  // woda do picia, but: nalał wody do wanny. Klucz do domu, but: włożył klucz do zamka
  const HOLDERS = /^(coś|nic|co|cokolwiek|woda|papier|pole|ręcznik|olej|stół|sala|worek|torba|taśma|kubek|garnek|wózek|kosz|pudełko|miejsce|dom|pokój|mieszkanie|książka|tekst|lista|praca)$/;
  const INTO = /^((w|do|za|przy|prze|na|pod|od|u|wy|s)?(łożyć|kładać|sadz(ić|ać)|su(nąć|wać)|l(ać|ewać)|n(ieść|osić)|rzuc(ić|ać)|pch(nąć|ać)|tyk(ać)|tknąć|puścić|puszczać|brać|staw(ić|iać)|wieźć|wozić|pakować|dać|dawać|mieścić|chować|sypać|mierzyć)|dać|dawać|dodać|dodawać|oddać|kołować|obrócić|obracać|schować)$/;
  // wino robi się z winogron, zrobił ze mnie wariata. But: zadanie z angielskiego, zrobił to z własnej woli
  const NOT_MADE = /^(okazja|wola|siła|nienawiść|miłość|lista|strona|pobudka|powód|matematyka|fizyka|chemia|biologia|historia|geografia|literatura|\p{L}+(ski|cki)|praca|zagranica|dzień|rok|rana|pewność|szkoła|dom|góra|początek|ciekawość|nuda|nudy|przyjemność|konieczność|zasada|reguła|supermarket|sklep|miasto)$/u;
  const TOOLS = /^(maszyn(k)?a|urządzenie|but|płyn|krem|deska|narzędzie|przyrząd|balsam|gumka|aparat|proszek|pasta|szczot(ecz)?ka|nożyczki|nóż|strój|worek|torba|sala|program|aplikacja|lampa|okulary|szmatka|szmata|ścierka|mydło|olejek|preparat|środek|piła|klej|zestaw|rękawic(zk)?a|spodnie|kask|szampon|lakier|tusz|igła|gąbka|żel|maść|syrop|odżywka|klucz)$/;
  const doing = y => /^vn/.test(best(y).key || '') || /^(picie|jedzenie|mycie|pranie|czytanie|pisanie|gotowanie|spanie|granie)$/.test(lemma(y)), aName = y => /\bname\b/.test(best(y).m || '');

  const PREPS = {
    z(c, n, k) {
      if (k !== 'GEN') return '';
      if (FEELS.test(lemma(n))) return 'out of';                                       // podskoczył z radości
      const p = c.prev, whole = p && (OF.test(lemma(p)) || OF.test(t(p)) || counts(best(p)) || most(p) || (best(p).pos === 'noun' && c.words[c.i - 2] && most(c.words[c.i - 2])));
      if (/^(powód|przyczyna)$/.test(lemma(n))) return c.next && is(c.next, /^(powodu|mojego|twojego|jego|jej|ich|naszego|waszego)$/) ? 'because of' : 'for';      // z tego powodu
      if (/^(charakter|wygląd|usposobienie)$/.test(lemma(n))) return 'in';                                                   // z charakteru przypomina ojca
      if (/^(zawód|nazwisko|imię|natura|pochodzenie|wykształcenie|widzenie|powołanie)$/.test(lemma(n))) return 'by';         // z zawodu nauczyciel
      if (whole || MADE_OF.test(lemma(n))) return 'of';
      return !NOT_MADE.test(lemma(n)) && c.clause.some(y => /^((z|prze|wy)?robić|zbudować|wykonać|ulepić|lepić|uszyć)$/.test(lemma(y)) || is(y, /^(zrobion|wykonan|zbudowan|ulepion|uszyt|utkan|złożon)/)) ? 'of, from' : 'from, out of';
    },
    // do wieczora has been settled by the word of time. Pasta do zębów, maszyna do pisania: for. Coś do zrobienia: to
    do(c, n) {
      const p = c.prev ? lemma(c.prev) : '';
      return (doing(n) && HOLDERS.test(p)) || (TOOLS.test(p) && (doing(n) || (!title(n) && !PL.isPerson(n) && !verb(c, INTO)))) ? 'for' : 'to, into';
    },
    // od czasu wojny: since; od początku, od momentu narodzin: from
    od: (c, n) => ([c.prev, ...c.before.slice(-3)].some(more) ? 'than' : lemma(n) === 'czas' && !has(c.after, /^do$/) ? 'since' : /^(początek|narodziny|urodzenie)$/.test(lemma(n)) ? 'from' : /^(wieków|stuleci|dekad|dzieciństwa|młodości|dziecka|małego|urodzenia|zawsze|niedawna|dawna)$/.test(t(n)) ? 'since' : 'from'),
    // o rok starszy, wzrosnąć o połowę, spóźnić się o 10 minut: by how much
    o(c, n, k) {
      const w = lemma(n);
      if (whatTime(n, c)) return 'at';
      if (k === 'LOC') return clock(c) || isTime(best(n)) ? '' : c.prev && best(c.prev).pos === 'noun' && !SPEAKS_OF.test(lemma(c.prev)) ? (/^(imię|nazwa|nazwisko)$/.test(w) ? 'by' : FEATURES.test(w) ? 'with' : 'about') : 'about';
      if (k !== 'ACC' || clock(c)) return '';
      if (c.before.slice(-2).some(more) || c.after.slice(1, 4).some(more) || grows(c) || LASTS.test(w) || w === 'włos' || n.digits) return 'by';
      return c.clause.some(y => HITS.test(lemma(y)) || is(y, /^opart/)) ? 'against, on' : c.prev && /^(hałas|kłótnia|spór|sprzeczka|zakład)$/.test(lemma(c.prev)) ? 'about, over' : '';
    },
    // po dwa złote: at; dostali po 5 jabłek: each. But: iść po dwa piwa
    po(c, n, k) {
      const w = lemma(n).toLowerCase();
      if (k === 'LOC') return /^(strona|lewy|prawy)$/.test(w) ? 'on' : w === 'cena' ? 'at' : (MONEY.test(w) && !/^(sto|tysiąc)$/.test(w)) || (w === 'jeden' && !c.clause.some(y => is(y, /^drugi/))) ? '… each' : SIGNS.test(w) && c.clause.some(y => KNOWN_BY.test(lemma(y)) || is(y, /^sądząc$/)) ? 'by'
        : /^(schody|drabina|lina)$/.test(w) ? (verb(c, UP) ? 'up' : verb(c, DOWN) ? 'down' : 'on') : verb(c, STROKES) ? 'on' : /^(twarz|policzek|szyba|ściana|plecy)$/.test(w) && verb(c, /^(s|po)?(płynąć|pływać|ciec|ciekać|lecieć)$/) ? 'down'
        : w === 'niebo' || WATER.test(w) ? 'across' : ROAMS.test(w) || (title(n) && !c.x.starts && !c.x.breaks && !PL.isPerson(n) && !aName(n) && !/^(boże|wielkanoc|sylwester)/i.test(n.t) && !c.clause.some(y => /^(drugi|trzeci|pierwszy|największy|najdłuższy)$/.test(lemma(y)))) ? 'around' : 'after';
      if (k !== 'ACC') return '';
      if (c.after.slice(0, 3).some(y => MONEY.test(lemma(y)) || MONEY.test(t(y)))) return 'at … each';
      return (n.digits || (c.next && counts(best(c.next)))) && !c.clause.some(y => PL.isMotion(lemma(y))) ? '… each' : '';
    },
    na(c, n, k) {
      const w = lemma(n).toLowerCase(), verbs = c.before.concat(c.after).filter(y => isVerb(best(y))).map(lemma);
      if (k === 'LOC') return ON_IS_AT.test(w) ? 'at' : ON_IS_IN.test(w) ? 'in' : 'on';
      if (n.digits && digit(c.x)) return DISTANCE.test(w) ? 'by' : 'out of';                                                // 3 na 4 metry; 9 na 10 lekarzy
      if (n.digits && DISTANCE.test(w)) return 'over';                                                                       // bieg na 100 metrów
      if (c.clause.some(y => y.sie && /^dosta(wa)?ć$/.test(lemma(y)))) return 'to';
      const goes = verbs.some(v => PL.isMotion(v)) || c.clause.some(y => y.sie && /^uda(wa)?ć$/.test(lemma(y)) && WORDS.udać(around(c.words, c.words.indexOf(y)))), p = c.prev;      // będziesz mógł przyjść; udać się na północ
      if (LASTS.test(w) && p && (/^razy?$/.test(t(p)) || (inCase(p, 'GEN') && !p.had.gov && best(p).pos === 'noun'))) return 'per';      // dwa razy na dzień
      if (verbs.some(v => CHANGES.test(v) || (LAYS.test(v) && PARTS.test(w)))) return 'into';                                                                   // zmienić na, pokroić na
      const share = c.clause.find(y => y.sie && /^(złożyć|składać|zrzucić|zrzucać)$/.test(lemma(y)));                          // złożyliśmy się na prezent
      if (share) return /^zrzuc/.test(lemma(share)) || !/^contribute/.test(folds(around(c.words, c.words.indexOf(share)))) ? 'for' : 'to';
      if (verbs.some(v => FALLS.test(v))) return 'onto';
      if (ON_IS_AT.test(w) && verbs.some(v => /(łożyć|kładać|kłaść)$/.test(v))) return 'for';                                 // założyć sukienkę na imprezę
      if (goes && GO_FOR.test(w)) return 'for';                                                                             // pójść na ryby
      if (goes && GO_ON.test(w)) return 'on';
      if (goes && GO_TO.test(w)) return 'to';
      return ON_IS_AT.test(w) || ON_IS_IN.test(w) ? (goes || /^(węgry|ukraina|litwa|słowacja|łotwa|białoruś|śląsk|mazury|kuba|malta|cypr|hawaje|północ|południe|wschód|zachód)$/.test(w) ? 'to' : 'for') : goes ? 'onto' : 'for';
    },
    w(c, n, k) {
      const w = lemma(n).toLowerCase(), beyond = c.words[c.words.indexOf(n) + 1];
      if (k === 'LOC') return AT.test(w) || (/^(chwila|moment)$/.test(w) && !/^pl/.test(best(n).key || '')) || /^(temperatura|cena|odległość|odstęp|prędkość|tempo)$/.test(w) || (w === 'noc' && c.next === n)
        || (w === 'wiek' && ((c.next === n && beyond && !beyond.breaks && (beyond.digits || counts(best(beyond)))) || is(c.next, /^(mo|two|swo|na|wa|jego|jej|ich)/))) ? 'at' : IN_OR_AT.test(w) ? '' : 'in';
      if (k !== 'ACC') return '';
      const does = c.clause.find(y => isVerb(best(y)) && [LOOKS_AT, AIMS, STRIKES].some(set => set.test(lemma(y))));
      if (does && LOOKS_AT.test(lemma(does))) return 'into, at';
      if (does && !(does.sie && /^(rzuc|dosta)/.test(lemma(does))) && !/^(kosmos|powietrze|niebo|kłopot)$/.test(w)) return AIMS.test(lemma(does)) ? 'at' : 'on, in';
      return /^(sposób|imię|nieskończoność|pojedynka|to|co|ten|jaki)$/.test(w) ? 'in' : 'into';
    },
    pod(c, n, k) {
      if (k === 'ACC') return /^(wieczór|koniec|ranek)$/.test(lemma(n)) ? 'towards' : verb(c, /^po(d|de)(ejść|jść|chodzić|jechać|jeżdżać|biec|biegać|płynąć|pływać|prowadzić)$/) || title(n) || BUILDING.test(lemma(n)) ? 'up to' : '(to) under';
      if (k !== 'INS') return '';
      return title(n) ? 'near' : BUILDING.test(lemma(n)) ? 'outside' : 'under';
    },
    nad: (c, n, k) => (WATER.test(lemma(n).toLowerCase()) ? (k === 'INS' ? 'by' : 'to') : 'over'),
    // przed rokiem: a year ago; dwa dni przed świętami: before
    przed: (c, n, k) => (k !== 'INS' ? '' : LASTS.test(lemma(n)) && !(c.after.some(y => /^(ósm|szóst|siódm|piąt)/.test(t(y)))) ? 'ago' : BUILDING.test(lemma(n)) || FRONT.test(lemma(n)) ? 'in front of' : ''),
    przy: (c, n) => (lemma(n) === 'siebie' && c.clause.some(y => /^(mieć|nosić|zabrać|wziąć|trzymać|znaleźć)$/.test(lemma(y))) ? 'on' : /^(intencja|pomoc|wysiłek|chęć|odrobina|użycie|wsparcie|udział)$/.test(lemma(n)) ? 'with' : ''),        // przy najlepszych chęciach
    przez(c, n) {
      if (c.clause.some(participle) || c.clause.some(y => /^zosta(ć|wać)$/.test(lemma(y))) || c.earlier.concat(c.before).slice(-2).some(participle)) return 'by';
      // malowanie domu przez syna, odkrycie Ameryki przez Kolumba
      if (PL.isPerson(n) && (c.before.slice(-3).some(y => /^vn/.test(best(y).key || '')) || (c.prev && best(c.prev).pos === 'noun' && inCase(c.prev, 'GEN') && !c.prev.had.gov && !c.before.some(y => finite(best(y)))))) return 'by';
      const who = PL.LEX[lemma(n)] || {}, w = lemma(n);
      if (who.g === 'm1' || /^(ja|ty|on|ona|my|wy|oni|one|to|ten|kto|co|palić|pić)$/.test(w) || CAUSES.test(w)) return 'because of';
      if (/^(telefon|internet|radio|przypadek|pomyłka|omyłka|głośnik)$/.test(w)) return 'by, over';
      if (doing(n) || (verb(c, /^(po)?(dziel|mnoż)(ić|yć)$/) && (n.digits || counts(best(n))))) return 'by';
      if (LASTING.test(w) || c.clause.some(y => /^cał/.test(t(y)) && y.with === n && ON_IS_AT.test(w))) return /^(czas|okres|reszta|część|większość|połowa)$/.test(w) ? 'for' : 'throughout';
      return w === 'sen' ? 'in' : 'through, across';
    },
  };
  Object.assign(PREPS, { ze: PREPS.z, we: PREPS.w });

  // These look at the noun even where the verb or a word of time has spoken: iść po linii; dwa dolary za godzinę; wziąć
  // kogoś za Amerykankę, but za rękę.
  // O której się spotkamy? Do której jest otwarte? What time, unless a noun goes with it: do której szkoły; dziewczyna, o której mówisz
  function whatTime(n, c) {
    if (t(n) !== 'której' || !c) return false;
    const N = c.words[c.words.indexOf(n) + 1];
    if (N && best(N).key === 'inf') return false;      // Mam dwie książki. Od której zacząć?
    const P = c.x.breaks || !c.prev ? c.words[c.i - 1] : c.prev;
    return !(N && !N.breaks && N.readings.some(r => nominal(r) && /^(sg|f)\.(GEN|DAT|LOC)$/.test(r.slot || r.key || '') && (PL.LEX[r.word] || {}).g === 'f'))
      && (!!c.x.starts || !P || !P.readings.some(r => r.pos === 'noun' && /^sg/.test(r.key || r.slot || '') && (PL.LEX[r.word] || {}).g === 'f'));
  }
  // trzecia, dwunasta: an hour, if no noun goes with it
  const HOURS = /^(pierwszy|drugi|trzeci|czwarty|piąty|szósty|siódmy|ósmy|dziewiąty|dziesiąty|jedenasty|dwunasty|trzynasty|czternasty|piętnasty|szesnasty|siedemnasty|osiemnasty|dziewiętnasty|dwudziesty|północ|południe)$/;
  const hour = (y, cell) => !y.with && y.readings.some(r => HOURS.test(r.word || '') && ((r.slot || r.key || '') === cell || r.pos === 'noun'));

  const RATHER = {
    od: (c, n) => (/^(moment|chwila)$/.test(lemma(n)) && c.words[c.words.indexOf(n) + 1] && inCase(c.words[c.words.indexOf(n) + 1], 'GEN') ? 'from' : ''),      // od momentu narodzin
    po: (c, n, k) => (k !== 'LOC' ? '' : ALONG.test(lemma(n)) ? 'along' : SURFACE.test(lemma(n)) ? 'over'
      : hour(n, 'f.LOC') && c.prev && (c.prev.digits || is(c.prev, /^(kwadrans|minut[ay]?)$/) || PL.is.number(best(c.prev))) ? 'past' : ''),      // dziesięć po drugiej
    za(c, n, k) {
      if (k === 'ACC' && c.clause.some(y => /^kciuk$/.test(lemma(y)))) return 'for';      // Trzymam za ciebie kciuki
      if (k === 'INS') return /^(okazan|potwierdzen|pokwitowan|zgod|zezwolen|pozwolen|wynagrodzen)/.test(t(n)) ? 'on, with' : '';      // wstęp za okazaniem biletu, za zgodą lekarza
      if (k !== 'ACC') return '';
      if ((is(n, /^kwadrans$/) || n.digits || PL.is.number(best(n))) && [c.words[c.words.indexOf(n) + 1], c.words[c.words.indexOf(n) + 2]].some(y => y && !y.breaks && hour(y, 'f.NOM'))) return 'to (the hour)';      // za pięć dwunasta
      if ((/^vn/.test(best(n).key || '') && !c.clause.some(y => /^(uważać|uznać|uznawać|wziąć|brać|uchodzić|mieć|poczytywać)$/.test(lemma(y)))) || (c.prev && /^(mandat|grzywna|kara|nagroda|rachunek|opłata)$/.test(lemma(c.prev)) && !isTime(best(n)))) return 'for';      // mandat za parkowanie
      if (isTime(best(n)) && c.before.some(y => MONEY.test(lemma(y)) || MONEY.test(t(y)))) return 'per';
      if (BEHIND.test(lemma(n)) && c.clause.some(y => isVerb(best(y)) && (PL.isMotion(lemma(y)) || PUTS.test(lemma(y))))) return '(to) behind';
      return c.clause.some(y => /^(brać|wziąć)$/.test(lemma(y))) && !BODY.test(lemma(n)) && !isTime(best(n)) ? 'for' : '';
    },
  };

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

  /* ── Adverbs that say how things are ── */

  // Jest cicho, zrobiło się głośno, łatwo powiedzieć, bądź cicho: nobody is said to do anything quietly. Polish has the adverb
  // there, English the adjective. Not so with adverbs that belong to the rest of the sentence: prawdopodobnie jest w domu.
  const SIMPLY_IS = /^(być|bywać|robić|zrobić|wydawać|zdawać)$/, MAY = /^(można|trzeba|warto|należy|wolno|proszę|powinno|sposób|okazja)$/;
  const LEADS = /^(nie|bardzo|tak|jak|jakże|za|zbyt|trochę|dość|dosyć|całkiem|naprawdę|i|a|ale|to|że|bo|czy|więc|też|już|zawsze|wcale|niezbyt|tu|tutaj|tam|dziś|dzisiaj|mi|ci|mu|jej|nam|wam|im)$/;
  const ABOUT_THE_REST = new RegExp(`^(${'usual current recent late probab possib real actual practical virtual especial particular exceptional unusual extreme absolute complete total entire full part considerab additional exact precise necessar thorough previous final eventual immediate direct public joint regular free quick slow strong fresh relative general main constant temporar apparent obvious certain supposed equal definite unfortunate fortunate sincere personal official formal theoretical simp frequent proper correct common original similar gradual sudden short brief poor independent'.split(' ').join('|')})(l?ly|ily|y)$`);
  const howOrMuch = y => !!y && (!!PL.adjectiveOf(t(y)) || more(y) || is(y, /^(gorąco|niedobrze|dużo|mało|sporo|pełno|ciemno|duszno)$/));
  // Jest zimno i pada deszcz: two statements, each with a verb of its own
  function ownPart(c) {
    let from = c.clause.indexOf(c.x), to = from + 1;
    while (from > 0 && !is(c.clause[from - 1], /^(i|a|ale|lub|albo|oraz)$/)) from--;
    while (to < c.clause.length && !is(c.clause[to], /^(i|a|ale|lub|albo|oraz)$/)) to++;
    const part = c.clause.slice(from, to), k = part.indexOf(c.x);
    return part.length < c.clause.length && verbIn(part) ? { ...c, clause: part, before: part.slice(0, k), after: part.slice(k + 1) } : c;
  }
  function itIs(all, w) {
    const c = ownPart(all);
    const said = c.r.m || PL.LITTLE[w] || '', made = PL.adjectiveOf(w);
    const own = (/\((?:it’s|it is)\) [^;]+/.exec(said) || [''])[0].replace('it is', 'it’s'), first = said.split(/[,;(]/)[0].trim();
    if (!made || !(own || /ly$|^in an? .* way$/.test(first)) || ABOUT_THE_REST.test(first) || c.clause.some(y => MAY.test(t(y)))) return '';
    const V = c.clause.find(y => finite(best(y)) || /^imp/.test(best(y).key || '')), key = V ? best(V).key : '', bid = /^imp/.test(key);
    if (V ? !(bid ? /^być$/ : SIMPLY_IS).test(lemma(V)) || !(bid || /^(pres|fut)\.3sg$|^(past|cond)\.3sg\.n$/.test(key)) : !c.before.every(y => LEADS.test(t(y))) || !(c.after.some(isInf) || c.clause.some(y => best(y).pos === 'pron' && inCase(y, 'DAT') && !y.had.gov))) return '';
    if (c.next && (isAdj(c.next) || participle(c.next) || is(c.next, /^(po|do|w)$/))) return '';
    // Strasznie mi przykro: terribly. But: ciasno i niewygodnie; łatwo brzmieć naturalnie. And to nie będzie brzmieć poważnie
    const other = c.after.findIndex(howOrMuch);
    if (other >= 0 && !c.after.slice(0, other).some(y => isInf(y) || is(y, /^(i|oraz|a|ale|lub)$/))) return '';
    if (c.before.slice(c.before.indexOf(V) + 1).some(y => isVerb(best(y)) && !SIMPLY_IS.test(lemma(y)))) return '';      // but Krytykować jest łatwo
    if (c.clause.some(y => inCase(y, 'NOM') && !is(y, /^(to|wszystko|co)$/) && !(y === c.next && isTime(best(y))))) return '';
    const not = /^nie/.test(w) && !own && !/^nie/.test(made) ? 'not ' : '';
    const plain = own ? own.replace('(it’s) ', '') : (PL.glossOf(made) || '').split(not ? /[,;]/ : ';')[0];
    return !plain || /-( |$)/.test(plain) ? '' : bid ? not + plain : `(it’s) ${not}${plain}`;
  }

  /* ── What a meaning says itself ── */

  // “to drop (prices, temperature)”, “to rely (on: na)”, “to undress (somebody)”: a gloss names what stands beside a verb
  // when it means this. What the glosses do not name stands in data/beside.js.
  const ITS_CASE = { na: 'ACC', w: 'ACC', o: 'ACC LOC', za: 'ACC INS', pod: 'ACC INS', nad: 'INS', przed: 'INS', między: 'INS' };
  const JOINS = /^(to|on|with|for|from|in|of|at|by|against|about|into|as|after|without|towards|among|in favour of|with somebody|somebody|something|someone)$/, ANYBODY = /^(somebody|someone|something|somewhere|others?|people|thing)$/;
  const singular = w => w.replace(/ies$/, 'y').replace(/(s|x|ch|sh)es$/, '$1').replace(/([^s])s$/, '$1');
  const PLACED = /^(a lot of|of|in|at|on|by|with|from|to|for|into|under|among):? /;
  const name = s => singular(s.toLowerCase().replace(PLACED, '').replace(/^(an?|the|one’s|some) /, '').trim());
  const names = m => (m || '').replace(/\([^)]*\)/g, ' ').split(/[;,]/).map(s => name(s.trim())).filter(Boolean);

  const LABEL = /^(in)?formal$|^(less common|literary|bookish|old-fashioned|rare|offensive|contemptuous|slang|crude|vulgar|rude|pf\.)$/;

  // A gloss → for each of its meanings { m, beside: words from the table, never: words that rule it out, words: English ones,
  // kind: Polish ones of that kind (true: also behind a preposition), of: said of those, company: [{ p, cases, who, word,
  // n }], person: its object is somebody }
  const READ = new Map();
  function besides(m, w) {
    const key = `${w}|${m}`;
    if (READ.has(key)) return READ.get(key);
    const L = PL.LEX[w] || {}, table = PL.BESIDE[w] || PL.BESIDE[L.ipfOf] || PL.BESIDE[(L.pair || '').split(' ')[0]] || {};
    const all = PL.eachSense(m).map(s => {
      const one = { m: s, beside: new Set(), never: new Set(), words: new Map(), kind: new Map(), of: /\(of /.test(s), company: [], person: / \((somebody|someone)( somewhere)?\)$/.test(s) };
      Object.entries(table).forEach(([k, list]) => {
        if (PL.begins(s, k)) list.forEach(v => {
          const [, p, what] = /^(\p{L}+):(.+)$/u.exec(v) || [];
          if (p) one.company.push({ p, n: 3, ...(what === 'WHO' ? { who: true } : /^[A-Z]+$/.test(what) ? { cases: [what] } : { word: what }) });
          else if (v[0] === '-') one.never.add(v.slice(1));
          else one.beside.add(v);
        });
      });
      const noun = (item, held) => {
        const n = name(item);
        if (ANYBODY.test(n) || LABEL.test(item)) return;
        one.words.set(n, held);
        (KIND[n] || []).forEach(v => one.kind.set(v, held));
      };
      (s.match(/\([^)]*\)/g) || []).forEach(b => b.slice(1, -1).split(/[,;] /).forEach(item => {
        const [, en, p, C] = /^(?:([a-z’ ]+): )?([a-ząćęłńóśźż]+)?(?: ?(GEN|DAT|ACC|INS|LOC))?$/u.exec(item) || [];
        const goes = p && PL.PREP[p] ? { p, n: 2, cases: C ? [C] : p === 'z' ? [/with/.test(en) ? 'INS' : 'GEN'] : (ITS_CASE[p] || 'GEN').split(' ') } : C && !p ? { n: 2, cases: [C] } : null;
        if (goes && /\b(somebody|someone)$/.test(en)) one.company.push({ ...goes, who: true });
        else if (goes && en && !JOINS.test(en)) noun(en, true);                                      // an idea: na
        else if (goes && (en || C || p !== 'to')) one.company.push(goes);
        else if (!/:/.test(item)) noun(item, PLACED.test(item) && !/^(of|a lot of) /.test(item));
      }));
      return one;
    });
    READ.set(key, all);
    return all;
  }
  const KIND = {}, AS_PEOPLE = /^(nie)?znajomy$|^(krewny|chory|dorosły|bezdomny|ranny|zmarły|ukochany|niewidomy|służący|przełożony|podwładny|poszkodowany)$/;

  function byItsGloss(c, w) {
    if (!KIND.clothe) Object.entries(PL.KINDS).forEach(([k, list]) => { KIND[name(k)] = list; });
    const all = besides(c.r.m, w);
    if (all.length < 2) return '';
    const { x, words } = c, at = y => words.indexOf(y), free = y => !y.had.gov;
    // Zerwałem papier i z westchnieniem włożyłem: that belongs to the other verb
    const apart = y => finite(best(x)) && words.slice(Math.min(at(y), c.i) + 1, Math.max(at(y), c.i)).some(v => finite(best(v)));
    const near = c.clause.filter(y => y !== x && !apart(y));
    // in the garden, at five: where and when it was says nothing about the verb
    const aside = y => !free(y) && y.had.gov.cases.includes(caseOf(best(y))) && caseOf(best(y)) === 'LOC';
    const its = y => { const p = words[at(y) - 1]; return !(at(y) < c.i && p && !y.breaks && best(p).pos === 'noun'); };      // niechęć do głosowania
    const person = y => !!y && (somebody(y) || (isAdj(y) && !y.with && AS_PEOPLE.test(lemma(y))) || (!y.starts && /^\p{Lu}/u.test(y.t) && best(y).kind === 'guess'));
    const goes = ({ p, cases, who, word }) => near.some(y => {
      if (!p) return free(y) && inCase(y, cases[0]) && y.had.verb === x;
      if (best(y).kind !== 'prep' || best(y).word.replace(/^([wz])e$/, '$1') !== p || !its(y) || (cases && !cases.includes(best(y).case))) return false;
      const N = words.slice(at(y) + 1, at(y) + 4).find(v => (!isAdj(v) && !/^(jej|jego|ich)$/.test(t(v))) || AS_PEOPLE.test(lemma(v)));
      return who ? person(N) : word ? !!N && (lemma(N) === word || t(N) === word) : true;
    });
    const inf = c.after.some(isInf), that = c.later.length && is(c.later[0], /^że$/), acts = !x.sie && PL.takesObject(lemma(x));
    // podniosła pudło ręką: a means, where the object is something else
    const tool = y => free(y) && inCase(y, 'INS') && near.some(z => z !== y && free(z) && nominal(best(z)) && !isAdj(z) && inCase(z, 'ACC'));
    // rzucać zaklęcia w szkole: what is thrown decides, not where
    const object = near.some(z => free(z) && nominal(best(z)) && !isAdj(z) && z.had.verb === x && (inCase(z, 'ACC') || (z.had.negated && inCase(z, 'GEN'))) && !isTime(best(z)));
    const points = all.map(one => (near.some(y => one.never.has(lemma(y)) || one.never.has(t(y))) ? 0 : near.reduce((n, y) => {
      const r = best(y);
      if (t(y) !== 'że' && (one.beside.has(lemma(y)) || one.beside.has(t(y)))) return n + (tool(y) ? 0 : aside(y) && r.pos === 'noun' ? (object ? 0 : 1) : 3);
      if (isVerb(r) || isAdj(y) || (acts && !one.of && free(y) && inCase(y, 'NOM'))) return n;      // Kot chowa pazury
      const held = one.kind.has(lemma(y)) ? one.kind.get(lemma(y)) : names(r.m).map(s => one.words.get(s)).find(v => v != null);
      return held == null || (!held && aside(y)) ? n : n + 2;
    }, 0)
      + (that && one.beside.has('że') ? 3 : 0) + (inf ? 0 : Math.max(0, ...one.company.filter(goes).map(a => a.n)))
      + (one.person && near.some(y => free(y) && y.had.verb === x && somebody(y) && (inCase(y, 'ACC') || inCase(y, 'GEN'))) ? 1 : 0)));
    const top = Math.max(...points), k = points.indexOf(top);
    return top && k ? all[k].m : '';
  }

  function senses(words) {
    words.forEach((x, i) => {
      const r = best(x);
      if (r.fixed || r.kind === 'guess' || r.kind === 'prefixed') return;
      const c = around(words, i), w = t(x);
      if (r.kind === 'prep') {
        const m = (r.noun && r.m !== 'too' && ((RATHER[r.word] && RATHER[r.word](c, r.noun, r.case)) || (r.plain && PREPS[r.word] && PREPS[r.word](c, r.noun, r.case)))) || (r.word !== 'o' ? '' : is(c.next, /^ile$/) || (/\d/.test(x.behind || '') && grows(c)) ? 'by' : clock(c) ? 'at' : '');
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
      // od kiedy, od wczoraj: since; do kiedy, do teraz: until
      if (is(c.prev, /^(od|do)$/) && best(c.prev).kind === 'prep' && /^(kiedy|wczoraj|przedwczoraj|dzisiaj|dziś|jutr[oa]|pojutrze|teraz|zawsze|dawna|niedawna)$/.test(w)) best(c.prev).m = t(c.prev) === 'do' ? 'until' : /^(dzisiaj|dziś|jutr[oa]|pojutrze|teraz)$/.test(w) ? 'from' : 'since';
      if (is(c.prev, /^za$/) && /^(wczoraj|dzisiaj|dziś|wszystko|to|tamto)$/.test(w) && best(c.prev).kind === 'prep' && c.clause.some(y => /^(przepr(osić|aszać)|(po)?dzięk(ować|uję)|przepraszam)$/.test(lemma(y)) || is(y, /^(dzięki|przepraszam|dziękuję|sorry)$/))) best(c.prev).m = 'for';
      const here = r.kind === 'little' || r.kind === 'family' ? SMALL[w] : null, m = here ? here(c) : WORDS[lemma(x)] ? WORDS[lemma(x)](c) : '';
      const own = !m && isVerb(r) && byItsGloss(c, lemma(x));
      if (m) r.m = m;
      else if (own) r.m = [own, ...PL.eachSense(r.m).filter(s => s !== own)].join('; ');
      else if (r.kind === 'little' || r.kind === 'family') r.m = itIs(c, w) || r.m;
      if (nominal(r) && caseOf(r) === 'GEN' && isTime(r) && !x.had.gov && !x.asked && !x.eg && !x.denied) sometime(words, i);
      notPast(words, i);
    });
  }

  /* ── Expressions of several words (data/idioms.js) ── */

  const IDIOMS = {};      // zwrócić → [{ words: [['uwagę', 'uwagi']], pl: 'zwrócić uwagę (na coś)', en }]
  const SAID = {};        // raz → [{ words: ['raz', 'na', 'ruski', 'rok'], pl, en }]
  const LOOSE = [];       // those that begin with a word in any form: ~zdrowy jak ~ryba
  const NAMED = {};       // straż → [{ words: ['straż', 'pożarna'], pl, en }]
  const ANYTHING = /^(coś|czegoś|czemuś|czymś|kogoś|komuś|kimś)$/;
  const by = (map, key, e) => { (map[key] = map[key] || []).push(e); map[key].sort((a, b) => b.words.length - a.words.length); };

  // A meaning, or [meaning, literally, in Finnish]: that one is worth a card. Or meanings that hang on what stands around it:
  // { GEN: 'at the end of', else: 'finally' }, see data/idioms.js.
  function entry(pl, what) {
    const when = what && !Array.isArray(what) && typeof what === 'object' ? Object.entries(what).filter(([k]) => k !== 'else') : null;
    const [en, lit, fi] = [].concat(when ? what.else || '' : what);
    if (lit) PL.phrases('SW:idiom', [[pl, en, { lit, fi }]]);
    return { pl, en, lit, fi, when };
  }

  // Does it happen, or is it there? Of what happens Polish says that it “has place”: wypadek miał miejsce.
  const HAPPENS = new RegExp('^(to|co|nic|coś|wypadek|zdarzenie|wydarzenie|katastrofa|pożar|wybuch|eksplozja|trzęsienie|protest|zamieszki|pokaz|rozmowa|zmiana|początek|koniec|bitwa|wojna|walka|atak|zamach|napad|kradzież|'
    + 'morderstwo|zabójstwo|przestępstwo|incydent|sytuacja|proces|historia|przypadek|uroczystość|ceremonia|ślub|premiera|wystawa|turniej|rewolucja|powstanie|strajk|demonstracja|kolizja|awaria|burza|powódź|zjawisko|akcja|'
    + 'dyskusja|debata|wybory|rozprawa|narada|cud|odkrycie|podróż|wizyta|obrady|kongres|zawody|igrzyska|finał|rekonstrukcja|egzekucja|inwazja|operacja|dostawa|awantura|bójka|kłótnia|zderzenie)$');
  const happens = y => !!y && (HAPPENS.test(lemma(y)) || /^vn/.test(best(y).key || '') || PL.placeSort(y) === 'event');

  // What the words of an expression (list) mean here; '' where they only stand together by chance.
  function meaningHere(e, words, list) {
    if (!e.when) return e.en;
    const from = words.indexOf(list[0]), to = words.indexOf(list[list.length - 1]), c = around(words, from), after = around(words, to).after, up = after[0];
    const one = (x, names) => names.includes(t(x)) || names.includes(lemma(x));
    const tests = {
      GEN: () => { const n = after.find(y => !isAdj(y)); return !!up && !up.had.gov && inCase(up, 'GEN') && (!n || inCase(n, 'GEN')); },
      INF: () => c.clause.some(y => !list.includes(y) && isInf(y)),
      DAT: () => c.clause.some(y => !list.includes(y) && !y.had.gov && inCase(y, 'DAT')),
      ADJ: () => [words[from - 1], ...list, up].some((y, k, all) => y && isAdj(y) && all.some(n => n && best(n).pos === 'noun' && list.includes(n) && caseOf(best(n)) === caseOf(best(y)))),
      NOUN: () => best(up).pos === 'noun',
      NOM: () => { const n = after.find(y => !isAdj(y)); return best(n).pos === 'noun' && inCase(n, 'NOM'); },
      EVENT: () => c.clause.some(y => !list.includes(y) && (!y.had.gov || y.had.many) && (happens(y) || (lemma(y) === 'który' && happens(((y.joint || {}).to || [])[0])))),
      PART: () => c.clause.some(y => !list.includes(y) && (isAdj(y) || /^pp/.test(best(y).key || '')) && inCase(y, 'NOM')),
      I: () => list.some(y => /^(pres|past|fut|cond)\.[12]/.test(best(y).key || '')),
      NAME: () => !!up && /^\p{Lu}/u.test(up.t),
      ADV: () => (isAdj(up) && !inCase(up, 'NOM')) || best(up).key === 'adv' || (/^(little|family)$/.test(best(up).kind) && /[oe]$/.test(t(up))),
      '?': () => c.x.mark === '?' && !c.before.length,
      next: names => !!up && one(up, names),
      before: names => !!words[from - 1] && one(words[from - 1], names),
      after: names => c.earlier.concat(c.before).some(y => one(y, names)),
      with: names => c.clause.concat(after).some(y => !list.includes(y) && one(y, names)),
    };
    const hit = e.when.find(([k]) => { const [, name, names] = /^(\S+)(?: (.*))?$/.exec(k); return tests[name]((names || '').split('|')); });
    return hit ? hit[1] : e.en;
  }

  // Denied, the object goes into the genitive: podłożyć świnię, nie podłożę świni.
  const genitives = {};
  function genitiveOf(w) {
    if (!genitives[w]) {
      PL.meet(w);
      genitives[w] = [...new Set((PL.FORM_INDEX[w] || []).filter(h => /(^|\.)ACC$/.test(h.key)).flatMap(h => PL.LEX[h.lemma].forms[h.key.replace('ACC', 'GEN')] || []).map(PL.norm))];
    }
    return genitives[w];
  }

  const idioms = map => Object.entries(map).forEach(([key, what]) => {
    const denied = /^nie /.test(key), forms = key.replace(/^nie /, '').replace(/\([^)]*\)/g, ' ').trim().split(/\s+/).map(w => w.split('/')), [verbs, ...rest] = forms;
    const e = { ...entry(key.replace(/\/[^\s)]+/g, '').replace(/_/g, ' '), what), denied, words: rest.filter(l => !ANYTHING.test(l[0])).map(l => l.map(w => w.split('_'))), key };
    verbs.forEach(v => by(IDIOMS, v, e));
  });

  // The words that were chosen: rzucić/rzucać palenie/pracę → rzucać pracę. A genitive goes back to what it comes from (nie mam racji: mieć rację).
  const sameWord = (a, b) => (PL.FORM_INDEX[a] || []).some(h => (PL.FORM_INDEX[b] || []).some(k => k.lemma === h.lemma));
  function chosen(e, verb, picks) {
    const list = picks.slice();
    let first = true;
    return e.key.replace(/^nie /, '').match(/\([^)]*\)|\S+/g).map(w => {
      const forms = w.split('/');
      if (w[0] === '(') return w.replace(/\/[^\s)]+/g, '');
      if (first) { first = false; return forms.includes(verb) ? verb : forms[0]; }
      if (ANYTHING.test(forms[0])) return forms[0];
      const f = list.shift().join('_'), pick = forms.find(a => a === f) || forms.find(a => !a.includes('_') && genitiveOf(a).includes(f)) || forms[0];
      return (sameWord(pick, forms[0]) ? forms[0] : pick).replace(/_/g, ' ');                                      // kilka pytań: zadać pytanie
    }).join(' ').replace(/^/, e.denied ? 'nie ' : '');
  }
  const sayings = map => Object.entries(map).forEach(([key, what]) => {
    const words = key.replace(/,/g, '').toLowerCase().split(' '), e = { ...entry(key.replace(/~/g, ''), what), words, commas: key.includes(',') };
    if (words[0][0] === '~') LOOSE.push(e); else by(SAID, words[0], e);
  });
  const compounds = map => Object.entries(map).forEach(([pl, en]) => { const words = PL.norm(pl).split(' '); by(NAMED, words[0], { pl, en, words, lemmas: null }); });

  // Do these words stand side by side from word i on?
  const fits = (x, w, denied) => (w[0] === '~' ? !!x && x.readings.some(r => (r.word || '') === w.slice(1)) : t(x) === w || (denied && !!x && genitiveOf(w).includes(t(x))));
  const stands = (words, i, list, commas, denied) => list.every((w, k) => fits(words[i + k], w, denied) && (!k || commas || !words[i + k].breaks));

  // Where the words of an idiom are, near its verb: zwrócił na to uwagę. The nearest that fits, word by word.
  function around1(words, i, e) {
    const { clause } = around(words, i), at = clause.map(y => words.indexOf(y)), used = [i], picks = [];
    if (e.denied && !is(words[i - 1], /^nie$/)) return null;
    const denied = words.slice(Math.max(0, i - 5), i).some(y => is(y, /^nie$/)) || words.slice(Math.max(0, i - 3), i).some(y => counts(best(y)) || is(y, /^(tyle|dużo|wiele|mało|bez)$/));
    const ok = e.words.every(forms => {
      const last = used[used.length - 1];
      const hit = at.filter(j => !used.includes(j) && Math.abs(j - last) < 6 && forms.some(f => stands(words, j, f, false, denied))).sort((a, b) => Math.abs(a - last) - Math.abs(b - last) || b - a)[0];
      if (hit == null) return false;
      picks.push(forms.find(f => stands(words, hit, f, false, denied)));
      picks[picks.length - 1].forEach((w, k) => used.push(hit + k));
      return true;
    });
    // mam dość dużo pracy: quite a lot
    const quite = used.find(j => is(words[j], /^(dość|dosyć)$/));
    if (!ok || (quite && words[quite + 1] && !words[quite + 1].breaks && isAdj(words[quite + 1]) && !inCase(words[quite + 1], 'GEN')) || (quite && is(words[quite + 1], /^(dużo|mało|często|rzadko|długo|dobrze|źle|daleko|blisko|późno|wcześnie)$/))) return null;
    return { list: (e.denied ? [i - 1, ...used] : used).sort((a, b) => a - b).map(j => words[j]), picks };
  }

  // [{ from, to, words: [tokens], phrase: { pl, en, lit, fi } }] for a text. An idiom's words need not stand together.
  function expressions(words) {
    const out = [], taken = new Set();
    const add = (e, list, loose, shown) => {
      const { lit, fi } = e, pl = shown || e.pl, en = meaningHere(e, words, list);
      if (!en) return false;
      list.forEach(x => taken.add(x));
      out.push({ from: list[0], to: list[list.length - 1], words: loose ? list : null, phrase: { pl, en, lit, fi } });
      return true;
    };
    words.forEach((x, i) => {
      if (taken.has(x)) return;
      if ((SAID[t(x)] || []).concat(LOOSE).some(e => stands(words, i, e.words, e.commas) && add(e, words.slice(i, i + e.words.length)))) return;
      // nie do naprawienia: with a noun of action, what cannot be done
      const what = t(x) === 'nie' && words[i + 1] && t(words[i + 1]) === 'do' && words[i + 2] && !words[i + 1].breaks && !words[i + 2].breaks && words[i + 2].readings.find(r => r.key === 'vn.sg.GEN' && r.word);
      if (what && add({ pl: `nie do ${t(words[i + 2])}`, en: `impossible to ${PL.gloss1(what.m)}` }, words.slice(i, i + 3))) return;
      const named = [].concat(NAMED[t(x)] || [], NAMED[lemma(x)] || [], ...PL.lemmasOf(x.t).map(w => NAMED[w] || [])).find(e => {
        e.lemmas = e.lemmas || e.words.map(w => PL.lemmasOf(w));
        return e.words.every((w, k) => words[i + k] && (!k || !words[i + k].breaks) && (t(words[i + k]) === w || e.lemmas[k].some(l => words[i + k].readings.some(r => r.word === l))));
      });
      if (named) { add(named, words.slice(i, i + named.words.length), true); return; }
      if (isVerb(best(x))) (IDIOMS[lemma(x)] || []).some(f => { const hit = around1(words, i, f); return !!hit && add(f, hit.list, true, chosen(f, lemma(x), hit.picks)); });
    });
    return out;
  }

  Object.assign(PL.is, { around, best, lemma, more, most });      // for joints.js
  Object.assign(PL, { senses, idioms, sayings, compounds, expressions });
})();
