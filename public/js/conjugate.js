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
   Adds to PL: regular(), familyVerbs()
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
    // ukry-wać, uży-wać: the -y- belongs to the root, and the verb goes like czytać.
    const rootVowel = `${pf.slice(0, -1)}wać` === ipf || /pływać$/.test(ipf);
    return /[yio]wać$/.test(ipf) && !rootVowel ? 'uje' : 'am';
  }

  // zebrać but zbiorę, zdjąć but zdejmę: the extra -e- comes and goes with the vowel of the root.
  // What the prefix turns into before the present and the imperative of these verbs:
  const PRESENT_PREFIX = {
    'brać': { ze: 'z', ode: 'od', roze: 'roz', pode: 'pod', nade: 'nad', wez: 'wz' },
    'jąć': { zd: 'zde', od: 'ode', ob: 'obe', pod: 'pode' },
    'ciąć': { ś: 'ze', w: 'we', od: 'ode', ob: 'obe', pod: 'pode', roz: 'roze' },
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

  // Give every verb of every family a table, and every pair a shared meaning.
  function familyVerbs() {
    PL.NESTS.forEach(n => n.m.forEach(([word, seg, gloss, , , extra]) => {
      const { ipf, pf, asp } = extra || {}, w = bare(word);
      const m = w === word ? gloss : `(się) ${gloss}`;      // the lexicon lists verbs without their się
      if (/^to /.test(gloss) && !PL.LEX[w]) {
        const from = onKnownBase(w, seg);
        if (from) PL.verb(w, { from, m, asp: asp || (pf ? 'impf' : 'pf') });
      }
      if (ipf) pair(bare(ipf), word, m, () => {
        const from = onKnownBase(bare(ipf));
        return Object.assign({ m: '', asp: 'impf' }, from ? { from } : regular(bare(ipf), partnerClass(bare(ipf), w)));
      });
      if (pf) {
        if (!PL.LEX[bare(pf)]) PL.verb(bare(pf), { from: onKnownBase(bare(pf)), m, asp: 'pf' });
        PL.LEX[w].ipfOf = pf;
      }
    }));
    // Pairs written out in the lexicon only: "(impf. of …)".
    Object.values(PL.LEX).forEach(L => {
      const of = /^\(impf\. of (.+)\)$/.exec(L.m || '');
      if (of && PL.LEX[of[1]]) { L.ipfOf = of[1]; L.m = PL.LEX[of[1]].m; }
    });
  }

  // An imperfective partner: its table if it has none, and the meaning of the pair.
  function pair(ipf, word, m, make) {
    if (!PL.LEX[ipf]) PL.verb(ipf, make());
    const I = PL.LEX[ipf];
    I.ipfOf = I.ipfOf || word;
    if (!I.m || /^\(impf/.test(I.m)) I.m = m;
  }

  Object.assign(PL, { regular, familyVerbs });
})();
