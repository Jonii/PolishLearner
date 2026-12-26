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
    return /[yi]wać$/.test(ipf) && !rootVowel ? 'uje' : 'am';
  }

  const isVerb = w => PL.LEX[w] && PL.LEX[w].pos === 'verb';

  // The verb as prefix + known verb, or null.
  function onKnownBase(w, seg) {
    const first = seg ? seg.split('|')[0] : PL.PREFIX_SHAPES.map(p => `${p}-`).find(p => w.startsWith(p.slice(0, -1)) && isVerb(w.slice(p.length - 1)));
    if (!first || !/^[^-].*-$/.test(first)) return null;
    const p = first.slice(0, -1);
    return isVerb(w.slice(p.length)) ? [p, w.slice(p.length)] : null;
  }

  // Give every verb of every family a table, and every pair a shared meaning.
  function familyVerbs() {
    PL.NESTS.forEach(n => n.m.forEach(([word, seg, m, , , extra]) => {
      const w = bare(word), ipf = extra && extra.ipf && bare(extra.ipf);
      if (/^to /.test(m) && !PL.LEX[w]) {
        const from = onKnownBase(w, seg);
        if (from) PL.verb(w, { from, m, asp: 'pf' });
      }
      if (!ipf) return;
      if (!PL.LEX[ipf]) {
        const from = onKnownBase(ipf);
        PL.verb(ipf, Object.assign({ m: '', asp: 'impf' }, from ? { from } : regular(ipf, partnerClass(ipf, w))));
      }
      const I = PL.LEX[ipf];
      I.ipfOf = I.ipfOf || word;
      if (!I.m || /^\(impf/.test(I.m)) I.m = m;
    }));
    // Pairs written out in the lexicon only: "(impf. of …)".
    Object.values(PL.LEX).forEach(L => {
      const of = /^\(impf\. of (.+)\)$/.exec(L.m || '');
      if (of && PL.LEX[of[1]]) { L.ipfOf = of[1]; L.m = PL.LEX[of[1]].m; }
    });
  }

  Object.assign(PL, { regular, familyVerbs });
})();
