/* ═══════════════════════════════════════════════════════════════
   conjugate.js — Full tables for verbs nobody typed in

   Families mention hundreds of verbs, and each one should open into
   its complete conjugation. Most need no data of their own:

     zajechać     za + jechać: every form of jechać with za- in front
     wymyślać     the ongoing partner of wymyślić: regular, -am
     wykupywać    the ongoing partner of wykupić: regular, -uję

   A verb that is in the lexicon already is left alone, so anything
   irregular is simply written out in data/.

   Depends on: PL (core.js)
   Adds to PL: regular(), familyVerbs(), sie(), bySie(), onlyPeople()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const bare = w => w.replace(/ się$/, '');
  const add = (stem, ends) => ends.split(' ').map(e => stem + e.replace('-', '')).join(' ');

  // Forms of a regular verb: 'am' czytać, 'uje' kupować and pokazywać, 'aje' dawać, 'eje' siwieć.
  function regular(inf, cls) {
    const s = inf.slice(0, -1);
    const past = add(s, 'ł ła ło li ły'), imp = add(s, 'j jmy jcie'), vn = `${s}nie`;
    switch (cls) {
      case 'uje': {
        const r = s.replace(/[oiy]wa$/, '');
        return { cls: 'v-uje', pres: add(r, 'uję ujesz uje ujemy ujecie ują'), past, imp: add(r, 'uj ujmy ujcie'), vn, pa: `${r}ujący`, ap: `${r}ując` };
      }
      case 'aje': {
        const r = s.replace(/wa$/, '');
        return { cls: 'v-aje', pres: add(r, 'ję jesz je jemy jecie ją'), past, imp, vn, pa: `${r}jący`, ap: `${r}jąc` };
      }
      case 'eje':
        return { cls: 'v-esz', pres: add(s, 'ję jesz je jemy jecie ją'), past: add(s.slice(0, -1), 'ał ała ało eli ały'), imp, vn, pa: `${s}jący`, ap: `${s}jąc` };
      default:
        return { cls: 'v-am', pres: add(s, 'm sz - my cie ją'), past, imp, vn, pa: `${s}jący`, ap: `${s}jąc` };
    }
  }

  // Which regular type the ongoing partner of a perfective verb belongs to.
  function partnerClass(ipf, pf) {
    if (/(st|d|zn)awać$/.test(ipf)) return 'aje';
    // ukry-wać, uży-wać, zryw-ać: the -y- belongs to the root, and the verb goes like czytać.
    const rootVowel = `${pf.slice(0, -1)}wać` === ipf || /pływać$/.test(ipf) || /rwać$/.test(pf);
    return /[yio]wać$/.test(ipf) && !rootVowel ? 'uje' : 'am';
  }

  // zebrać but zbiorę, zdjąć but zdejmę: the extra -e- comes and goes with the vowel of the root.
  // What the prefix turns into before the present and the imperative of these verbs:
  const PRESENT_PREFIX = {
    'brać': { ze: 'z', ode: 'od', roze: 'roz', pode: 'pod', nade: 'nad', wez: 'wz' },
    'jąć': { zd: 'zde', od: 'ode', ob: 'obe', pod: 'pode' },
    'ciąć': { ś: 'ze', w: 'we', od: 'ode', ob: 'obe', pod: 'pode', roz: 'roze' },
    'piąć': { s: 'ze', w: 'we', ws: 'wes', od: 'ode', pod: 'pode', roz: 'roze' },
  };

  const isVerb = w => PL.LEX[w] && PL.LEX[w].pos === 'verb';

  // The verb as prefix + known verb, or null.
  function onKnownBase(w, seg) {
    const first = seg ? seg.split('|')[0] : PL.PREFIX_SHAPES.map(p => `${p}-`).find(p => w.startsWith(p.slice(0, -1)) && isVerb(w.slice(p.length - 1)));
    if (!first || !/^[^-].*-$/.test(first)) return null;
    const p = first.slice(0, -1), base = w.slice(p.length);
    if (!isVerb(base)) return null;
    const other = (PRESENT_PREFIX[base] || {})[p];
    return [other ? `${p}/${other}` : p, base];
  }

  // What verbs mean without their się where the families have them only with it, and the other way round.
  const WITHOUT = {}, WITH = {}, PEOPLE = {};
  const sie = map => { Object.assign(WITHOUT, map.without); Object.assign(WITH, map.with); (map.people || '').split(/\s+/).filter(Boolean).forEach(w => { PEOPLE[w] = true; }); };
  const partners = w => { const L = PL.LEX[w] || {}; return [w, L.ipfOf, L.pair].filter(Boolean); };
  const onlyPeople = w => partners(w).some(v => PEOPLE[v]);

  // The lexicon lists a verb once, without się, and tells its two meanings apart: "to take apart; (się) to undress".
  function meanings() {
    const own = {}, sie = { ...WITH };
    PL.NESTS.forEach(n => n.m.forEach(([word, , gloss]) => {
      if (!/^to /.test(gloss)) return;
      const w = bare(word), m = w === word ? own : sie, half = bySie(gloss).sie;
      m[w] = m[w] || gloss;
      if (half) sie[w] = sie[w] || half;
    }));
    return (w, m = own[w] || WITHOUT[w]) => (!sie[w] || /\(się\)/.test(m || '') ? m : m ? `${m}; (się) ${sie[w]}` : `(się) ${sie[w]}`);
  }

  const bothHalves = (own, sie) => [own, sie && `(się) ${sie}`].filter(Boolean).join('; ');

  // … and apart again: { own: 'to take apart', sie: 'to undress' }
  function bySie(m = '') {
    const at = m.indexOf('(się) ');
    return at < 0 ? { own: m, sie: '' } : { own: m.slice(0, at).replace(/;\s*$/, ''), sie: m.slice(at + 6) };
  }

  // Give every verb of every family a table, and every pair a shared meaning.
  function familyVerbs() {
    const both = meanings(), members = new Set(PL.NESTS.flatMap(n => n.m.map(([word]) => bare(word))));
    PL.NESTS.forEach(n => n.m.forEach(([word, seg, gloss, , , extra]) => {
      const { ipf, pf, asp } = extra || {}, w = bare(word);
      if (PL.LEX[w] && PL.LEX[w].pos === 'verb') PL.LEX[w].m = both(w, PL.LEX[w].m);
      const m = PL.LEX[w] && PL.LEX[w].pos === 'verb' ? PL.LEX[w].m : both(w) || gloss;
      if (/^to /.test(gloss) && !PL.LEX[w]) {
        const from = onKnownBase(w, seg);
        if (from) PL.verb(w, { from, m, asp: asp || (pf ? 'impf' : 'pf') });
      }
      if (ipf) pair(bare(ipf), word, m, () => {
        // The partner has the same prefix: wspinać goes with wspiąć (ws-), it is not w- on spinać.
        const pfx = seg.split('|')[0];
        const from = onKnownBase(bare(ipf), pfx.endsWith('-') && ipf.startsWith(pfx.slice(0, -1)) ? pfx : '');
        return Object.assign({ m: '', asp: 'impf' }, from ? { from } : regular(bare(ipf), partnerClass(bare(ipf), w)));
      });
      if (pf) {
        // skakać names skoczyć: that is a member itself, and has its own table coming
        if (!PL.LEX[bare(pf)] && !members.has(bare(pf))) PL.verb(bare(pf), { from: onKnownBase(bare(pf)), m, asp: 'pf' });
        if (PL.LEX[w]) PL.LEX[w].ipfOf = pf;      // the others get theirs with their tables, in dictionary.js
      }
    }));
    // Pairs written out in the lexicon only: "(impf. of …)".
    Object.values(PL.LEX).forEach(L => {
      const of = /^\(impf\. of (.+)\)$/.exec(L.m || '');
      if (of && PL.LEX[of[1]]) { L.ipfOf = of[1]; L.m = PL.LEX[of[1]].m; }
    });
    // What PL.sie() says of a verb goes for its imperfective partner too, unless that has a meaning of its own.
    Object.entries(PL.LEX).forEach(([w, L]) => {
      const m = L.pos === 'verb' && (WITH[w] || (L.asp === 'impf' && !bySie(L.m).sie && (WITH[L.ipfOf] || WITH[L.pair])));
      if (m) L.m = bothHalves(bySie(L.m).own, m);
    });
  }

  // An imperfective partner: its table if it has none, and the meaning of the pair.
  function pair(ipf, word, m, make) {
    if (!PL.LEX[ipf]) PL.verb(ipf, make());
    const I = PL.LEX[ipf];
    I.ipfOf = I.ipfOf || word;
    if (!I.m || /^\(impf/.test(I.m)) I.m = WITHOUT[ipf] ? bothHalves(WITHOUT[ipf], bySie(m).sie) : m;
  }

  Object.assign(PL, { regular, familyVerbs, sie, bySie, bothWays: meanings, onlyPeople });
})();
