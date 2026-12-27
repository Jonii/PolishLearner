/* ═══════════════════════════════════════════════════════════════
   nearly.js — What was meant by a word that does not exist

     PL.nearly('hodzić')     → [{ t: 'chodzić', by: 'ear' }]
     PL.nearly('sklepa')     → [{ t: 'sklepu', by: 'ending', lemma: 'sklep', key: 'sg.GEN' }]
     PL.nearly('niewiem')    → [{ t: 'nie wiem', by: 'join' }]
     PL.nearly('lepiejszy')  → [{ t: 'lepszy', by: 'word', why: '…' }]
     PL.mistyped('dizękuję') → [{ t: 'dziękuję', by: 'slip' }]

   ear      it sounds the same or nearly so: ó and u, ch and h, rz and
            ż, ą and on; a voiced letter that is not heard at the end
            of a word; the pairs that learners mix up, sz and ś
   ending   the beginning belongs to a word, the ending to a word of
            another kind: do sklepa, on jedze, wzięłem
   join     two words written as one: wogóle, napewno, niewiem
   word     numbers and comparatives that go their own way
   slip     one letter missing, doubled, changed, or two of them the
            wrong way round. Looking for those takes longer, so only
            the search box and the page of an unknown word ask for it.

   Best first, twelve at most. The ending says which cells it can stand
   for; which of them fits the sentence, the proofreader decides.

   Depends on: PL (core.js, compile.js, dictionary.js, derive.js)
   Adds to PL: nearly(), nearlyWhy(), mistyped(), marksWhy()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const { norm } = PL;
  const formsLike = t => { PL.meet(t); return (PL.FORM_INDEX[t] || []).filter(f => !PL.LEX[f.lemma].hidden || PL.LEX[f.lemma].supOf || PL.LEX[f.lemma].compOf); };      // not the bound bierać
  const exists = t => !!(formsLike(t).length || PL.LITTLE[t] || PL.MEMBER[t] || PL.PREP[t]);
  const likely = t => !!(PL.LITTLE[t] || PL.MEMBER[t] || PL.PREP[t] || (formsLike(t).length && PL.sayable(t)));      // to be meant
  // The commonest first. The words of the site itself are common ones, most of them.
  const rank = w => { const L = PL.LEX[w]; return L && L.row ? L.row.rank + 500 : PL.LITTLE[w] || PL.PREP[w] ? 0 : 200 + (L ? PL.placeOf(L) / 4 : 0); };
  const rankOf = t => (PL.LITTLE[t] || PL.PREP[t] ? 0 : Math.min(...(PL.FORM_INDEX[t] || [{ lemma: t }]).map(f => rank(f.lemma))));

  /* ── By ear ── */

  const V = 'aeiouyąęó', C = `[^${V}]`;
  // [what is written, what may stand there, how far that is, where: before what, after what]
  const SWAPS = [];
  const both = (a, b, cost, before, after) => { SWAPS.push([a, b, cost, before, after], [b, a, cost, before, after]); };
  // one sound, two ways to write it
  both('ó', 'u', 1);
  both('ch', 'h', 1);
  both('rz', 'ż', 1);
  [['ą', 'on'], ['ą', 'om'], ['ą', 'oń'], ['ę', 'en'], ['ę', 'em'], ['ę', 'eń']].forEach(([a, b]) => both(a, b, 1, `[^${V}jl]`));
  [['oł', 'ął'], ['oł', 'ął'], ['eł', 'ęł'], ['el', 'ęl'], ['eł', 'ął']].forEach(([a, b]) => SWAPS.push([a, b, 1]));
  SWAPS.push(['sz', 'rz', 1, null, '[ptkh]'], ['ii', 'ji', 1], ['ji', 'ii', 1], ['i', 'ji', 1, null, '[csz]'], ['j', 'i', 1, `[${V}]`]);
  // not heard: at the end of the word, or beside a consonant of the other kind
  [['b', 'p'], ['d', 't'], ['g', 'k'], ['w', 'f'], ['z', 's'], ['ź', 'ś'], ['ż', 'sz'], ['rz', 'sz'], ['dź', 'ć'], ['dz', 'c']].forEach(([a, b]) => {
    both(a, b, 1.4, `(${C}|$)`);
    both(a, b, 1.4, null, C);
  });
  // near enough to be taken for one another
  [['ć', 'ci'], ['ś', 'si'], ['ź', 'zi'], ['ń', 'ni'], ['dź', 'dzi'], ['ci', 'cz'], ['si', 'sz'], ['zi', 'ż'], ['dzi', 'dż'], ['ć', 'cz'], ['ś', 'sz'], ['ź', 'ż'], ['trz', 'cz'], ['strz', 'szcz'], ['ci', 'czi'], ['si', 'szi'], ['zi', 'żi'], ['ks', 'x'], ['w', 'v'], ['j', 'y'], ['sz', 'sh'], ['cz', 'ch']].forEach(([a, b]) => both(a, b, 1.4));
  ['k', 'n', 's', 't', 'l', 'm', 'z', 'd'].forEach(c => both(c, c + c, 1.4));
  SWAPS.push(['łancz', 'łącz', 1], ['om', 'ą', 1, '$', '..'], ['on', 'ą', 1.5, '$', '..']);      // włanczać; mojom, piszom
  SWAPS.push(['e', 'ę', 0.5, '$'], ['a', 'ą', 0.7, '$']);      // szkołe: only the tail is missing
  both('i', 'y', 1.6);
  SWAPS.push(['ś', 'ć', 1.3, '$']);      // powiedzieś
  // told apart only by those who grew up with it: a voiced letter and its voiceless one, sz and s; and ł, which sounds like the English w
  [['b', 'p'], ['d', 't'], ['g', 'k'], ['w', 'f'], ['s', 'sz'], ['c', 'cz'], ['ł', 'w'], ['ł', 'u']].forEach(([a, b]) => both(a, b, 1.9));
  // a mark left out, or one too many
  [['a', 'ą'], ['c', 'ć'], ['e', 'ę'], ['l', 'ł'], ['n', 'ń'], ['o', 'ó'], ['s', 'ś'], ['z', 'ż'], ['z', 'ź']].forEach(([a, b]) => SWAPS.push([a, b, 0.95], [b, a, 1]));
  both('ż', 'ź', 1);
  const AT = {};
  SWAPS.forEach(([a, b, cost, before, after]) => { (AT[a[0]] = AT[a[0]] || []).push({ a, b, cost, before: before && new RegExp(`^${before}`), after: after && new RegExp(`${after}$`) }); });

  const FAR = 2.8;
  function byEar(w) {
    const out = new Map();
    const walk = (i, said, cost, swaps) => {
      if (i >= w.length) { if (cost && !(out.has(said) && out.get(said).cost <= cost)) out.set(said, { cost, swaps }); return; }
      walk(i + 1, said + w[i], cost, swaps);
      (AT[w[i]] || []).forEach(s => {
        if (cost + s.cost > FAR || !w.startsWith(s.a, i) || (s.before && !s.before.test(w.slice(i + s.a.length))) || (s.after && !s.after.test(w.slice(0, i)))) return;
        walk(i + s.a.length, said + s.b, cost + s.cost, [...swaps, [s.a, s.b, i]]);
      });
    };
    walk(0, '', 0, []);
    const all = [...out].sort((a, b) => a[1].cost - b[1].cost);
    const found = [];
    for (const [t, { cost, swaps }] of all) {
      if (found.length && cost > found[0].far + 0.5) break;
      if (t !== w && likely(t)) found.push({ t, by: 'ear', swaps, far: cost, cost: cost + Math.min(rankOf(t), 9000) / 9000 });
    }
    // rozumię, umię: hardly rozumie, for the -ę says I
    found.slice().forEach(f => {
      if (!w.endsWith('ę') || f.t !== `${w.slice(0, -1)}e`) return;
      formsLike(f.t).filter(x => x.key === 'pres.3sg').forEach(x => found.push({ t: PL.LEX[x.lemma].forms['pres.1sg'][0], by: 'ending', lemma: x.lemma, key: 'pres.1sg', cost: f.cost - 0.1 }));
    });
    return found.sort((a, b) => a.cost - b.cost);
  }

  /* ── Another ending ── */

  const spread = o => Object.entries(o).flatMap(([keys, ends]) => ends.split(' ').map(e => [e, keys.trim().split(' ')]));
  // What an ending says depends on the gender: -y is the plural of a man or a table, but also the genitive of a woman.
  const NOUN = Object.fromEntries(Object.entries({
    m: { 'sg.GEN pl.NOM': 'a ia', 'sg.GEN sg.LOC sg.DAT': 'u iu', 'sg.LOC pl.NOM pl.ACC': 'e ie', 'pl.NOM pl.ACC': 'y i', 'sg.ACC': 'ę ię', 'sg.INS': 'ą ią' },
    f: { 'sg.NOM': 'a ia', 'sg.ACC': 'u iu ę ię', 'sg.LOC sg.DAT pl.NOM pl.ACC': 'e ie', 'sg.GEN pl.NOM pl.ACC sg.DAT sg.LOC pl.GEN': 'y i', 'sg.INS sg.ACC': 'ą ią' },
    n: { 'sg.GEN pl.NOM pl.ACC': 'a ia', 'sg.DAT sg.LOC sg.GEN': 'u iu', 'sg.LOC sg.NOM sg.ACC': 'e ie', 'pl.NOM pl.ACC sg.GEN': 'y i', 'sg.ACC': 'ę ię', 'sg.INS': 'ą ią', 'sg.NOM sg.ACC': 'o io' },
  }).map(([g, own]) => [g, spread({ ...own, 'sg.DAT': 'owi iowi', 'sg.INS ': 'em iem', 'pl.GEN': 'ów iów', 'pl.DAT': 'om iom', 'pl.INS': 'ami iami mi', 'pl.LOC': 'ach iach', 'pl.NOM ': 'owie' })]));
  const VOWEL = ['', 'a', 'e', 'i', 'y', 'ą', 'ę', 'ia', 'ie', 'ną', 'nę', 'owa', 'ywa', 'iwa'];
  const PRESENT = spread({
    'pres.1sg': 'ę am em iem ię uję aję eję owam iam', 'pres.2sg': 'asz esz isz ysz iesz ujesz ajesz owasz iasz ejesz', 'pres.3sg': 'a e ie i y uje aje owa ia eje',
    'pres.1pl': 'amy emy imy ymy im ym iemy ujemy owamy ajemy iamy', 'pres.2pl': 'acie ecie icie ycie iecie ujecie owacie ajecie', 'pres.3pl': 'ą ają eją ują owają ią iają',
  });
  const PAST = Object.entries({ łem: '1sg.m', łam: '1sg.f', łeś: '2sg.m', łaś: '2sg.f', ł: '3sg.m', ła: '3sg.f', ło: '3sg.n', li: '3pl.v', ły: '3pl.p', liśmy: '1pl.v', łyśmy: '1pl.p', liście: '2pl.v', łyście: '2pl.p' })
    .flatMap(([e, k]) => VOWEL.map(v => [v + e, [`past.${k}`]]));
  const INF = VOWEL.flatMap(v => ['ć', 'ść', 'źć'].map(e => [v + e, ['inf']]));
  INF.push(['c', ['inf']]);
  const VERB = [...PRESENT, ...PAST, ...INF], OWN = { pres: PRESENT, past: PAST, inf: INF };
  const byLength = (a, b) => b[0].length - a[0].length;
  [...Object.values(NOUN), VERB].forEach(l => l.sort(byLength));
  const endsOf = L => (L.forms.inf ? VERB : NOUN[(L.g || 'pt')[0]] || NOUN.f);

  const HARD = { ń: 'n', ć: 'c', ś: 's', ź: 'z' };
  // miaści(e), książk(ie): the stem may have been softened, or not, against the rule
  const SOFT = [[/śc$/, 'st'], [/dz$/, 'd'], [/dz$/, 'g'], [/c$/, 't'], [/c$/, 'k'], [/rz$/, 'r'], [/sz$/, 'ch'], [/ż$/, 'g'], [/l$/, 'ł'], [/ś$/, 's'], [/ź$/, 'z'], [/n$/, 'ń']];
  // What a word's own forms begin with, once the endings are off: pis-, pisz-, pisa-
  const stems = new Map();
  function stemsOf(L) {
    if (!stems.has(L)) {
      const verb = !!L.forms.inf, out = new Set(), add = s => { if (s.length > 1) out.add(s); };
      Object.entries(L.forms).forEach(([k, list]) => {
        if (verb ? !/^(inf|(pres|past)\.)/.test(k) : !/^(sg|pl)\./.test(k)) return;
        list.map(norm).forEach(f => {
          const ends = (verb ? OWN[k.split('.')[0]] : endsOf(L)).filter(([e]) => f.endsWith(e));
          (verb ? ends : ends.slice(0, 1)).forEach(([e]) => add(f.slice(0, f.length - e.length)));      // telefon|owi, not telefonow|i
          if (!verb && !/[aeiouyąęó]$/.test(f)) { add(f); add(f.replace(/[ńćśź]$/, c => HARD[c])); }      // dzień: dzieni|a
        });
      });
      stems.set(L, out);
    }
    return stems.get(L);
  }

  // Words by their first two letters, without the marks: every form of the site's own words, the dictionary's by its rows.
  const start = w => PL.stripDiacritics(w).slice(0, 2).toLowerCase();
  let FIRST = null;
  function starting(w) {
    if (!FIRST) {
      FIRST = {};
      const add = (s, name) => (FIRST[s] = FIRST[s] || new Set()).add(name);
      Object.values(PL.LEX).forEach(L => { if (!L.extra && !L.hidden) Object.entries(L.forms).forEach(([k, list]) => { if (/^(sg|pl|inf|pres|past)/.test(k)) list.forEach(f => add(start(f), L.lemma)); }); });
      PL.rows().forEach(r => { if (r.p && /^[nv]$/.test(r.p.kind)) add(start(r.w), r.w); });
    }
    return FIRST[start(w)] || new Set();
  }

  // Learners' own creations that no stem leads to, or too many
  const ODD = { pieniądzy: ['pieniądz', 'pl.GEN'], pieniądzów: ['pieniądz', 'pl.GEN'], pieniądzmi: ['pieniądz', 'pl.INS'], pieniądzami: ['pieniądz', 'pl.INS'], pieniędze: ['pieniądz', 'pl.NOM'], pieniędzom: ['pieniądz', 'pl.DAT'], pieniędzach: ['pieniądz', 'pl.LOC'],
    jedę: ['jechać', 'pres.1sg'], jadziesz: ['jechać', 'pres.2sg'], jadzie: ['jechać', 'pres.3sg'], jadziemy: ['jechać', 'pres.1pl'], jadziecie: ['jechać', 'pres.2pl'], jedą: ['jechać', 'pres.3pl', 'jeść pres.3pl'],
    wziąść: ['wziąć', 'inf'], wziąśc: ['wziąć', 'inf'], możem: ['móc', 'pres.1sg', 'pres.1pl'], idłem: ['iść', 'past.1sg.m'], idłam: ['iść', 'past.1sg.f'], idł: ['iść', 'past.3sg.m'], idła: ['iść', 'past.3sg.f'], idli: ['iść', 'past.3pl.v'], roków: ['rok', 'pl.GEN'], roky: ['rok', 'pl.NOM'], roki: ['rok', 'pl.NOM'], latów: ['rok', 'pl.GEN'], jestę: ['być', 'pres.1sg'], jezdem: ['być', 'pres.1sg'], jezdeś: ['być', 'pres.2sg'], zjadnę: ['zjeść', 'pres.1sg'], zjadnie: ['zjeść', 'pres.3sg'], byłm: ['być', 'past.1sg.m'], tydzienie: ['tydzień', 'pl.NOM'], tydzieni: ['tydzień', 'pl.GEN'] };

  // Words that do not follow from their neighbours: what people make of them, and what they are
  const NUMBERS = { cztery: ['Four', 'sztery szteri czteri'], sześć: ['Six', 'szejść szeźć sześc'], siedem: ['Seven', 'siedm śedem'], osiem: ['Eight', 'ośm ośem'], jedenaście: ['Eleven', 'jedynaście jednaście jedennaście'], czternaście: ['Fourteen', 'czterynaście czternajście'],
    piętnaście: ['Fifteen', 'pięćnaście'], szesnaście: ['Sixteen', 'sześćnaście sześnaście szejsnaście'], dziewiętnaście: ['Nineteen', 'dziewięćnaście'], dwadzieścia: ['Twenty', 'dwadzieście dwadzieści dwudzieścia'], trzydzieści: ['Thirty', 'trzydzieście trzydzieścia'], czterdzieści: ['Forty', 'czterydzieści czterdzieście czterdzieścia'],
    siedemdziesiąt: ['Seventy', 'siedmdziesiąt'], osiemdziesiąt: ['Eighty', 'ośmdziesiąt'], dwieście: ['Two hundred', 'dwasto dwasta dwieste dwiesto'], trzysta: ['Three hundred', 'trzysto trzysty'], czterysta: ['Four hundred', 'czterysto'], pięćset: ['Five hundred', 'pięćsto pięćsta pięćsety'], sześćset: ['Six hundred', 'sześćsto sześćsta szejset'] };
  const NUMBER = {};
  Object.entries(NUMBERS).forEach(([t, [en, list]]) => list.split(' ').forEach(w => { NUMBER[w] = { t, why: `${en} is *${t}*` }; }));
  // łatwszy, drogszy, dobrzejszy, ładnieszy: a “more” that was made up. The adjective is found by its stem.
  const HARDER = [[/rz$/, 'r'], [/dz$/, 'd'], [/sz$/, 'ch'], [/cz$/, 'k'], [/c$/, 't'], [/l$/, 'ł'], [/ś$/, 's'], [/ź$/, 'z'], [/ń$/, 'n'], [/ż$/, 'g']];
  const ELSE = { lep: 'dobry', dobsz: 'dobry', gorz: 'zły', źl: 'zły', zl: 'zły', więc: 'duży', mniej: 'mały', mni: 'mały' };
  function byWord(w) {
    if (NUMBER[w]) return [{ ...NUMBER[w], by: 'word', cost: 0.8 }];
    const well = /^(naj)?(dobrzej|źlej|zlej|złej)$/.exec(w);
    if (well) { const good = well[2] === 'dobrzej', t = `${well[1] || ''}${good ? 'lepiej' : 'gorzej'}`; return [{ t, by: 'word', why: `*${good ? 'dobrze' : 'źle'}* goes its own way: ${good ? '“better” is *lepiej*' : '“worse” is *gorzej*'}`, cost: 0.9 }]; }
    const m = /^(naj)?(.{2,}?)(?:i?ej?)?s(?:z(y|a|e|ego|emu|ą|ym|ych|ymi)|i)$/.exec(w);
    if (!m) return [];
    for (const s of [m[2], ...HARDER.filter(([re]) => re.test(m[2])).map(([re, h]) => m[2].replace(re, h))]) for (const name of ELSE[s] ? [ELSE[s]] : ['y', 'i', 'ki', 'oki', 'eki'].map(e => s + e)) {
      const L = PL.LEX[name] || PL.openWord(name), full = L && L.pos === 'adj' && L[m[1] ? 'sup' : 'comp'];
      const t = full && (m[3] ? full.slice(0, -1) + m[3] : full.replace(/szy$/, 'si'));
      if (t && t !== w && exists(t)) return [{ t, by: 'word', why: `The ${m[1] ? 'superlative' : 'comparative'} of *${name}* is *${full}*`, cost: 0.9 + Math.min(rank(name), 9000) / 9000 }];
    }
    return [];
  }

  function byEnding(w, named) {
    if (ODD[w]) {
      const [name, ...keys] = ODD[w];
      return keys.map((k, i) => { const [key, other] = k.split(' ').reverse(), lemma = other || name, L = PL.LEX[lemma] || PL.openWord(lemma); return L && { t: L.forms[key][0], by: 'ending', lemma, key, cost: 0.8 + i / 10 }; }).filter(Boolean);
    }
    // idziem, jedziem, chodzim: “we” without its last letter
    const we = /[eiya]m$/.test(w) && formsLike(`${w}y`).find(f => f.key === 'pres.1pl');
    const out = we ? [{ t: `${w}y`, by: 'ending', lemma: we.lemma, key: we.key, cost: 1.2 }] : [];
    starting(w).forEach(name => {
      const L = PL.LEX[name] || PL.openWord(name);
      if (!L || L.made || (/^\p{Lu}/u.test(name) && (!named || /name|pet form/.test(L.m)))) return;      // Jane is no form of Jan
      const own = stemsOf(L);
      // swetr, siostr: the bare stem, where the word has a vowel in it (sweter) or another one (sióstr)
      const bare = !L.forms.inf && own.has(w) && (/^m/.test(L.g || '') ? 'sg.NOM' : 'pl.GEN'), [whole] = (bare && L.forms[bare]) || [];
      if (whole && norm(whole) !== w && /[^aeiouyąęó]$/.test(norm(whole))) { out.push({ t: whole, by: 'ending', lemma: name, key: bare, cost: 1.3 + Math.min(rank(name), 9000) / 4500 }); return; }
      const cuts = endsOf(L).filter(([e]) => w.endsWith(e) && w.length - e.length > 1).map(([e, keys]) => ({ s: w.slice(0, w.length - e.length), keys }));
      let cut = cuts.find(c => own.has(c.s)), far = 0;      // the longest ending that leaves a stem of it
      if (!cut && !L.forms.inf) { cut = cuts.find(c => c.s.length > 2 && SOFT.some(([re, h]) => re.test(c.s) && own.has(c.s.replace(re, h)))); far = 0.5; }
      if (!cut) return;
      cut.keys.forEach((key, i) => {
        const t = (L.forms[key] || [])[0];
        if (t && norm(t) !== w) out.push({ t, by: 'ending', lemma: name, key, cost: 1.4 + far + Math.min(PL.wordDistance(w, norm(t)), 4) / 4 - Math.min(cut.s.length, 5) / 5 + i * 0.35 + Math.min(rank(name), 9000) / 4500 + (/[iy]wać$|^(pijać|jadać|sypiać|mawiać)$/.test(name) ? 0.4 : 0) });
      });
    });
    return out.sort((a, b) => a.cost - b.cost);
  }

  /* ── Two words in one ── */

  const JOINED = { wogole: 'w ogóle', napewno: 'na pewno', narazie: 'na razie', poprostu: 'po prostu', conajmniej: 'co najmniej', conajwyzej: 'co najwyżej', naprzyklad: 'na przykład', odrazu: 'od razu', wkoncu: 'w końcu', pozatym: 'poza tym', napoczatku: 'na początku', zpowrotem: 'z powrotem', spowrotem: 'z powrotem', dziendobry: 'dzień dobry', dowidzenia: 'do widzenia', przedewszystkim: 'przede wszystkim', naszczescie: 'na szczęście', wmiedzyczasie: 'w międzyczasie', jaknajszybciej: 'jak najszybciej', nacodzien: 'na co dzień', napamiec: 'na pamięć', odczasu: 'od czasu', tymrazem: 'tym razem', zdala: 'z dala', zdaleka: 'z daleka', zbliska: 'z bliska', doniczego: 'do niczego', codzien: 'co dzień', corok: 'co rok', niema: 'nie ma', niebylo: 'nie było', wkoncu: 'w końcu', wogole: 'w ogóle', niedasie: 'nie da się', niewiadomo: 'nie wiadomo', niemozna: 'nie można', niewarto: 'nie warto', nietrzeba: 'nie trzeba', niewolno: 'nie wolno', narazie: 'na razie' };
  function split(w) {
    const known = JOINED[PL.stripDiacritics(w)], no = /^nie(.{2,})$/.exec(w);
    if (known) return [{ t: known, by: 'join', cost: 1 }];
    const not = no && (exists(no[1]) ? [no[1]] : PL.marked(no[1])).find(t => exists(t) && (PL.FORM_INDEX[t] || []).some(f => /^(pres|past|fut|cond|imp)\./.test(f.key)));
    if (not) return [{ t: `nie ${not}`, by: 'join', cost: 1 }];      // nielubię, niemoge; not nieciekawie
    const p = /^(w|z|do|na)(....+)$/.exec(w);
    if (p && exists(p[2]) && (PL.FORM_INDEX[p[2]] || []).some(f => (PL.LEX[f.lemma] || {}).pos === 'noun' && rank(f.lemma) < 3000 && Object.keys(PL.PREP[p[1]]).includes(f.key.split('.').pop()))) return [{ t: `${p[1]} ${p[2]}`, by: 'join', cost: 2.4 }];      // wdomu
    return [];
  }

  const pl = t => `*${t}*`;
  // Why it is written that way, in a sentence for the proofreader and the reader
  function nearlyWhy(word, f) {
    const w = norm(word);
    if (f.by === 'word') return f.why;
    if (f.by === 'slip') return f.what;
    if (f.by === 'join') return `These are ${f.t.split(' ').length > 2 ? 'three' : 'two'} words: ${pl(f.t)}`;
    if (f.by === 'ending') {
      const [t, who, sex] = f.key.split('.'), what = PL.CASE_NAME[who];
      if (f.key === 'sg.NOM' && /[^aeiouyąęó]$/.test(w)) return `Without an ending the word is ${pl(f.t)}`;
      if (f.key === 'inf') return `The infinitive is ${pl(f.t)}`;
      return what ? `The ${what}${t === 'pl' ? ' plural' : ''} of ${pl(f.lemma)} is ${pl(f.t)}` : `“${PL.whoIs([who, sex])}” of ${pl(f.lemma)} is ${pl(f.t)}${t === 'past' ? ' in the past' : ''}`;
    }
    if (f.swaps.every(([a, b]) => bareOf(a) === bareOf(b))) return marksWhy(w, f.t);
    const [a, b, i] = f.swaps.find(([x, y]) => bareOf(x) !== bareOf(y) || /^[óu]$/.test(x)) || f.swaps[0], rest = w.slice(i + a.length), last = w[i - 1] || '', written = `it is written ${pl(f.t)}, with ${pl(b)}`;
    if (a === 'w' && b === 'ł') return `The *w* is a “v” in Polish, and the sound of an English “w” is an *ł*: ${pl(f.t)}`;
    if (a === 'ł' && b === 'w') return `The *ł* is the sound of an English “w”, and a “v” is written *w*: ${pl(f.t)}`;
    const quiet = UNVOICED.has(`${a} ${b}`) && !/^[aeiouyąęó]/.test(rest);      // chlep: at the end of a word, or before a consonant, b and p are one
    if (APART.has(`${a} ${b}`) && !quiet) return `${pl(a)} and ${pl(b)} are two different sounds: ${written}`;
    if (b === 'rz' && a !== 'sz' && /[ptkh]/.test(last)) return `After ${pl(last === 'h' ? 'ch' : last)} it sounds like *sz*, but ${written}`;
    if (!rest && /^o[mn]$/.test(a) && b === 'ą') return `Some people say it like *-om*, but ${written}`;
    const nasal = /^[ąę]$/.test(a) !== /^[ąę]$/.test(b), same = nasal ? !/^([szśźżfwh]|ch|rz)/.test(rest) : SAME.has(`${a} ${b}`) || (!rest && quiet);      // mięso has a nasal e, pięta an en
    return `It sounds ${same ? 'the same' : 'nearly the same'} with ${pl(a)}, but ${written}`;
  }
  const bareOf = PL.stripDiacritics, MARK = { ż: 'a dot', ź: 'a stroke' };
  // książka, żle, szczegółnie: the right letters, but for their marks. The marks themselves are what is wrong.
  function marksWhy(word, t) {
    const w = norm(word), right = norm(t), off = [...w].map((c, i) => [c, right[i]]).filter(([a, b]) => a !== b), [a, b] = off[0] || ['', ''];
    if (bareOf(w) === w) return 'Its Polish letters are missing';
    if (off.length > 1) return `${off.every(([x]) => bareOf(x) === x) ? 'Some of its letters still need a mark' : 'Its marks are not on the right letters'}: ${pl(t)}`;
    return bareOf(a) === a ? `One of its letters still needs a mark: ${pl(t)}, with ${pl(b)}` : bareOf(b) === b ? `One of its letters has a mark too many: ${pl(t)}, with a plain ${pl(b)}` : `It is written ${pl(t)}, with ${pl(b)}${MARK[b] ? ` (${MARK[b]}), not ${pl(a)} (${MARK[a]})` : ''}`;
  }
  const pairs = l => new Set(l.split(', ').flatMap(p => { const [a, b] = p.split(' '); return [`${a} ${b}`, `${b} ${a}`]; }));
  const SAME = pairs('ó u, ch h, rz ż, sz rz'), UNVOICED = pairs('b p, d t, g k, w f, z s, ź ś, ż sz, rz sz, dź ć, dz c');
  const APART = pairs('s sz, c cz, cz ch, b p, d t, g k, w f');

  const memo = new Map();
  function nearly(word) {
    const w = norm(word);
    const name = /^\p{Lu}/u.test(word), k = `${w}${name}`;
    if (!memo.has(k)) {
      if (/^\p{Lu}{2,}$/u.test(word) || exists(w)) return [];      // FDA
      const apart = split(w), sure = !!apart[0] && apart[0].cost < 2, ear = sure || w.length < 3 ? [] : byEar(w), other = sure || w.length < 4 ? [] : byEnding(w, name);
      memo.set(k, [...apart, ...(sure ? [] : byWord(w)), ...ear, ...other].sort((a, b) => a.cost - b.cost).filter((f, i, all) => all.findIndex(g => g.t === f.t && g.key === f.key) === i).slice(0, 12));
    }
    return memo.get(k);
  }

  // dizękuję, przyjacel, chodzicć: a slip of the finger
  const LETTERS = [...'aąbcćdeęfghijklłmnńoóprsśtuwyzźż'];
  function mistyped(word) {
    const w = norm(word), out = new Map();
    if (w.length < 4 || w.length > 16 || !/^\p{L}+$/u.test(w)) return [];
    const keep = (t, what, cost) => { if (t !== w && !(out.has(t) && out.get(t).cost <= cost) && likely(t)) out.set(t, { t, by: 'slip', what, cost: cost + Math.min(rankOf(t), 9000) / 9000 }); };
    for (let i = 0; i <= w.length; i++) {
      const a = w.slice(0, i), b = w.slice(i);
      if (b.length > 1) keep(a + b[1] + b[0] + b.slice(2), 'Two letters have changed places', 2);
      if (b) keep(a + b.slice(1), 'There is one letter too many', 2.1);
      LETTERS.forEach(c => { keep(a + c + b, 'A letter is missing', 2.1); if (b) keep(a + c + b.slice(1), 'One letter is another', 2.4); });
      [2, 3].forEach(n => { if (b.length > n && b.slice(0, n) === b.slice(n, 2 * n)) keep(a + b.slice(n), 'A syllable is there twice', 1.9); });      // piętnaściecie
    }
    return [...out.values()].sort((a, b) => a.cost - b.cost).slice(0, 5);
  }

  Object.assign(PL, { nearly, nearlyWhy, mistyped, marksWhy });
})();
