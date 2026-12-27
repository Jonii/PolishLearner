/* ═══════════════════════════════════════════════════════════════
   derive.js — What a word is made of, and what it must mean then

   1. Cutting. Given a word and the word it was built from, find where the
      prefix ends and the suffix begins, and which of the site's rules
      explains the suffix:

        rozwiązanie ← rozwiązać      roz-|wiąza|-nie      NOM:vn

      The root may change on the way (ręka → ręcz|-ny), so pieces are
      compared by sound: k ~ cz ~ c, g ~ ż, o ~ ó … tools/dictionary/cut.js
      does this for the whole dictionary beforehand.

   2. Deriving. A form of a word that is in no list, piernikarzom, can
      still be understood by somebody who knows piernik. PL.derive(form)
      undoes the ending, takes off the suffix or the prefix and looks for
      the word that is left:

        piernikarzom ← piernikarz ← piernik      -arz: one who

      How words in -arz are declined, and what they are built from, it has
      learnt from the ones in the dictionary (lekarz, piekarz …). What comes
      out is a guess and is always shown as one.

   Depends on: PL (core.js, morph.js, compile.js, dictionary.js)
   Adds to PL: cutter(), derive(), madeOf(), prefixedVerb(), marked()
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const bare = w => w.replace(/ się$/, '');
  const member = w => (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || [])[0] || null;

  /* ── Comparing by sound ── */

  const sounds = s => s.toLowerCase().match(/ch|cz|dz|dź|dż|rz|sz|./g) || [];
  const SAME = ['k cz c', 'g ż dz', 'ch sz h ś', 'r rz', 't ć c', 'd dź dz', 's ś sz', 'z ź ż', 'n ń', 'l ł', 'ą ę'].map(x => new Set(x.split(' ')));
  const OFTEN = ['o ó'].map(x => new Set(x.split(' ')));
  const SOMETIMES = ['a o', 'e o', 'a e', 'i y', 'ó a', 'e i'].map(x => new Set(x.split(' ')));
  const together = (sets, a, b) => sets.some(s => s.has(a) && s.has(b));
  const change = (a, b) => (together(OFTEN, a, b) || together(SAME, a, b) ? 0.1 : together(SOMETIMES, a, b) ? 0.35 : 1);
  const CHANGE = {};
  const swap = (a, b) => (a === b ? 0 : (CHANGE[a + b] = CHANGE[a + b] || change(a, b)));
  const drop = x => (x === 'i' ? 0.1 : x === 'e' ? 0.3 : 1);

  // Give it `most`, and it stops as soon as they are further apart than that.
  function apart(a, b, most = Infinity) {
    if (typeof a === 'string') a = sounds(a);
    if (typeof b === 'string') b = sounds(b);
    let row = [0];
    for (let j = 0; j < b.length; j++) row[j + 1] = row[j] + drop(b[j]);
    for (const x of a) {
      const line = [row[0] + drop(x)];
      let least = line[0];
      for (let j = 0; j < b.length; j++) {
        line[j + 1] = Math.min(row[j + 1] + drop(x), line[j] + drop(b[j]), row[j] + swap(x, b[j]));
        if (line[j + 1] < least) least = line[j + 1];
      }
      if (least > most) return Infinity;
      row = line;
    }
    return row[b.length];
  }

  // `row(w)`: what a word list says about a word, { pos, sort, m }; `pieces(w)`: the pieces it has there.
  function cutter({ row, pieces }) {
    /* ── What a word looks like before a suffix ── */

    const kindOf = w => {
      const r = row(w), L = PL.LEX[w] || PL.LEX[`${w} się`], m = member(w);
      if (r) return r.pos;
      if (L) return L.pos;
      return m ? { n: 'noun', v: 'verb', adj: 'adj', adv: 'adv' }[m.pos] || 'other' : 'other';
    };

    function stems(w) {
      const k = kindOf(w);
      if (k === 'verb') {
        const s = [w.replace(/ć$/, '').replace(/(ść|źć|c)$/, ''), w.replace(/(owa|ywa|iwa|ną|[aeiyąu]|ie)?ć$/, ''), w.replace(/([aeiyą]|ie)?ć$/, ''), w.replace(/ść$/, 's'), w.replace(/ść$/, 'd'), w.replace(/c$/, 'k'), w.replace(/ąć$/, 'ę')];
        return [...new Set(s.filter(x => x.length > 1))];
      }
      if (k === 'adj' || k === 'num') return [w.replace(/[yi]$/, ''), w.replace(/(ny|ni|owy|ki|oki|eki)$/, '')].filter(x => x.length > 1);
      return [...new Set([w.replace(/[aoeęyi]$/, ''), w.replace(/(ja|ia|ka|ko|ek|um|ie|izm|yzm|or|us|ca|iec|ec|anin|ianin|in|a)$/, ''), w.replace(/ns$/, 'nc'), w])].filter(x => x.length > 1);
    }

    /* ── The suffixes, and which rule explains each ── */

    const woman = r => /\((a )?(woman|girl)\)|\(female\)|woman\b|\b(actress|waitress|princess|sister-in-law|granddaughter)\b/.test(r.m);
    const little = r => /\b(little|small|tiny)\b/.test(r.m);
    const place = w => /^[A-ZŁŚŻ]/.test(w || '');
    const able = r => /[ai]ble\b/.test(r.m);
    // sukienka, zegarek, miska: little ones once, the ordinary word today
    const person = w => (row(w) || PL.LEX[w] || {}).sort === 'm1' || (PL.LEX[w] || {}).g === 'm1';
    const small = (rule, r, b) => (little(r) || (b === 'noun' && r.sort !== 'm1' && !person(bare(r.from))) ? rule : b === 'verb' ? 'NOM:ek' : null);

    // [suffixes, the rule: an id, or a function of the word and the kind of word it comes from,
    //  what the suffix says when no rule does; not needed if PL.AFFIX has the shape]
    const NOUN = [
      ['-nie -enie -ienie -cie', (r, b) => (b === 'verb' ? 'NOM:vn' : null), '(noun)'],
      ['-ość', 'SFX:osc'],
      ['-stwo -ctwo -two -ostwo -nictwo -ownictwo -estwo -arstwo -eństwo -ieństwo', 'SFX:stwo'],
      ['-ciel -yciel -iciel -ca -owca', r => (r.sort === 'm1' ? 'SFX:agent' : null), 'thing for'],
      ['-ica -nica -ownica', null, 'thing'],
      ['-acz', r => (r.sort === 'm1' ? 'SFX:agent' : 'SFX:tool')],
      ['-arz -iarz -erz', 'SFX:arz'],
      ['-nik -ownik', 'SFX:nik'],
      ['-owiec', r => (r.sort === 'm1' ? 'SFX:agent' : null)],
      ['-anin -ianin -czyk -ijczyk -ejczyk -ańczyk', r => (place(r.from) ? 'SFX:inhab' : null), 'one who'],
      ['-ec -iec -ak -iak', r => (place(r.from) ? 'SFX:inhab' : r.sort === 'm1' ? 'SFX:agent' : null), 'thing'],
      ['-arnia -iarnia -alnia -ownia -nia -lnia', 'SFX:place'],
      ['-isko -owisko', 'SFX:isko'],
      ['-arka -iarka -dło -idło', (r, b) => (woman(r) ? 'SFX:fem' : b === 'verb' ? 'SFX:tool' : null), 'thing'],
      ['-ówka', null, 'thing'],
      ['-ka -anka -ini -yni -ynka', (r, b) => (woman(r) ? 'SFX:fem' : small('DIM:fn', r, b)), 'thing'],
      ['-ko -eczka -eczko -uszko', (r, b) => small('DIM:fn', r, b), 'thing'],
      ['-ek -ik -yk', (r, b) => (place(r.from) && r.sort === 'm1' ? 'SFX:inhab' : small('DIM:m', r, b)), r => (r.sort === 'm1' ? 'one who' : 'thing')],
      ['-unek -tek', (r, b) => (b === 'verb' ? 'NOM:ek' : null), 'thing'],
      ['-owa', r => (woman(r) ? 'SFX:fem' : null), '(noun)'],
      ['-ista -ysta -izm -yzm', 'INTL:ista'],
      ['-acja -cja -sja -zja -encja -ancja -ycja', 'INTL:cja', '-tion'],
      ['-ator -tor -or -er -ent -ant', null, r => (r.sort === 'm1' ? 'one who' : 'thing that')],
      ['-yka -ika -logia -grafia', 'INTL:yka', '-ics'],
      ['-log -graf', 'INTL:yka', 'who does it'],
      ['-ura', null, '-ure'],
      ['-aż', null, '-age'],
      ['-ja -ia -ota -oba -ba -twa -izna -yzna -ina -yna -nina -awa -la -iny -yny -iwo -ywo -ż', null, '(noun)'],
    ];
    const ADV = [['-o -e -ie', (r, b) => (b === 'adj' ? 'ADV:o' : null)]];
    const ADJ = [
      ['-owy', 'ADJ:owy'],
      ['-alny -elny -ialny -ualny -arny', (r, b) => (b === 'verb' && able(r) ? 'ADJ:alny' : 'INTL:alny')],
      ['-ywny', 'INTL:alny'],
      ['-iczny -yczny', 'INTL:yczny'],
      ['-yjny -ijny', 'INTL:yjny'],
      ['-ny -enny -owny', (r, b) => (b === 'verb' && able(r) ? 'ADJ:alny' : 'ADJ:ny')],
      ['-ski -cki -ki -eński -ański -iański -yński -iński', 'ADJ:ski'],
      ['-aty -isty -ysty -asty', 'ADJ:aty'],
      ['-liwy -ity -owity', 'ADJ:liwy'],
      ['-ony -any -ty -ęty', (r, b) => (b === 'verb' ? 'PART:ny' : null), r => (/\w(th|st)\b|second|third/.test(r.m) ? '-th' : '(adjective)')],
      ['-ący -ujący -ający', (r, b) => (b === 'verb' ? 'PART:acy' : null)],
      ['-ły', null, '…-ed'],
      ['-czy -niczy -awczy -ni -awy -iwy -ywy -omy', null, '(adjective)'],
      ['-szy -ejszy', null, 'of …'],
    ];
    const VERB = [
      ['-ować -izować -yzować', (r, b) => (b === 'noun' || b === 'adj' ? 'VRB:ować' : null), '(verb)'],
      ['-ić -yć', (r, b) => (b === 'adj' ? 'VRB:ić' : null), '(verb)'],
      ['-eć -ieć -nieć', (r, b) => (b === 'adj' ? 'VRB:eć' : null), '(verb)'],
      ['-ać -nąć', null, '(verb)'],
    ];
    const table = list => list.flatMap(([s, rule, gloss]) => s.split(' ').map(x => ({ s: x.slice(1), rule, gloss })));
    const SUFFIX = { noun: table(NOUN), adj: table(ADJ), adv: table(ADV), verb: table(VERB) };
    const ruleOf = (x, r, b) => (typeof x.rule === 'function' ? x.rule(r, b) : x.rule) || null;
    // '-ka' → '-ka:thing', where no rule and no PL.AFFIX explains it
    const explained = (x, r, rule) => {
      const g = typeof x.gloss === 'function' ? x.gloss(r) : x.gloss;
      return `-${x.s}${g && !rule && !(`-${x.s}` in PL.AFFIX && !/szy$/.test(x.s)) ? `:${g}` : ''}`;
    };

    /* ── Cutting ── */

    const isPrefix = p => /^[^-:]+-(:.*)?$/.test(p);
    const text = p => p.replace(/:.*$/, '').replace(/^-|-$/g, '');
    const SHAPES = PL.PREFIX_SHAPES.concat('anty', 'super', 'arcy', 'ultra', 'wice', 'eks').sort((a, b) => b.length - a.length);
    const OTHER_SHAPES = { ode: 'od', od: 'ode', roze: 'roz', roz: 'roze', ze: 'z', z: 'ze', s: 'ze', we: 'w', w: 'we', pode: 'pod', pod: 'pode', obe: 'ob', ob: 'obe', nade: 'nad', nad: 'nade', wez: 'wz', wze: 'wz' };

    // The families write the root as it sounds: czyść|-ić. Here it is czyśc|-ić, as spelt.
    const HARD = { ć: 'c', ś: 's', ń: 'n', ź: 'z' };
    const spelt = ps => ps.map((p, i) => (ps[i + 1] && /^-?i/.test(ps[i + 1]) && HARD[p.slice(-1)] ? p.slice(0, -1) + HARD[p.slice(-1)] : p));

    const done = {};
    // The pieces of any word the site or the dictionary knows; a word nobody took apart is one piece.
    function piecesOf(w) {
      const m = member(w);
      if (m && !/ /.test(m.seg)) return spelt(m.seg.split('|').filter(p => p !== 'się'));
      return pieces(w) || [w];
    }

    function cut(r) {
      if (done[r.w]) return done[r.w];
      done[r.w] = { pieces: [r.w], rule: null, cost: 0 };      // while we are at it: no going round in circles
      return (done[r.w] = aspect(r, find(r)));
    }

    // Between partners, the change only makes the verb perfective (za|tańczyć) or imperfective (wy|klucz|ać).
    function aspect(r, c) {
      if (r.pos !== 'verb' || !r.from || bare(r.pair || '') !== bare(r.from) || c.pieces.length < 2 || /~/.test(r.cut)) return c;
      if (r.sort === 'pf') return isPrefix(c.pieces[0]) && r.w.endsWith(bare(r.from)) && !/:/.test(c.pieces[0]) ? { ...c, rule: 'ASP:pf' } : c;
      const last = c.pieces[c.pieces.length - 1];
      return { ...c, rule: 'ASP:ipf', pieces: /^-.*ać$/.test(last) && !/^-[yi]wać$/.test(last) ? c.pieces.slice(0, -1).concat(`${last}:keep …ing`) : c.pieces };
    }

    function byHand(r) {
      const [cuts, rule] = r.cut.split('~');
      const pieces = cuts.split('|'), last = pieces[pieces.length - 1];
      const known = last[0] === '-' && (SUFFIX[r.pos] || []).find(x => x.s === last.slice(1));
      const roots = pieces.filter(p => !isPrefix(p) && p[0] !== '-').length;
      const own = rule || (roots > 1 ? 'CMP:compound' : known && ruleOf(known, r, r.from ? kindOf(bare(r.from)) : null)) || null;
      if (known) pieces[pieces.length - 1] = explained(known, r, own);
      return { pieces, rule: own === '-' ? null : own, cost: 0 };
    }

    function find(r) {
      const whole = { pieces: [r.w], rule: null, cost: 0 };
      if (r.cut === '!') return whole;
      if (/\|/.test(r.cut)) return byHand(r);
      const sense = r.cut[0] === ':' ? r.cut.slice(1) : null;
      if (!r.from || !SUFFIX[r.pos]) return whole;
      const base = bare(r.from), from = piecesOf(base), kind = kindOf(base);
      const withSense = p => (sense ? p.replace(/-$/, `-:${sense}`) : p);
      const plain = ps => ps.map(p => p.replace(/:.*$/, ''));

      // 1. A prefix on the whole word: na|pisać, nie|zależny, arcy|biskup
      const p = SHAPES.find(x => r.w.toLowerCase() === x + base.toLowerCase());
      if (p && r.pos === kind) {
        const rule = r.pos === 'verb' ? null : /^(nie|bez)$/.test(p) ? 'ADJ:neg' : null;
        return { pieces: [withSense(`${r.w.slice(0, p.length)}-`), ...plain(from)], rule, cost: 0 };
      }

      // 2. The base’s own prefixes stay (roz|wiązać → roz|wiązanie), or a new one comes (bez|domny ← dom).
      const own = from.filter(isPrefix).map(text), ways = [];
      let i = 0;
      const kept = [];
      for (const q of own) {
        const s = [q, OTHER_SHAPES[q]].filter(Boolean).find(x => r.w.toLowerCase().startsWith(x, i) && r.w.length > i + x.length + 1);
        if (!s) break;
        kept.push(`${r.w.slice(i, i + s.length)}-`);
        i += s.length;
      }
      const inside = own.reduce((s, q) => (s.startsWith(q) ? s.slice(q.length) : s), base);
      if (kept.length === own.length) ways.push({ pre: kept, rest: r.w.slice(i), cost: 0 });
      if (!own.length) SHAPES.filter(x => r.w.startsWith(x) && r.w.length > x.length + 2).forEach(x => ways.push({ pre: [withSense(`${x}-`)], rest: r.w.slice(x.length), cost: 0.25 }));

      // 3. What is left is the root, perhaps with a suffix.
      const heads = [...new Set(stems(base).map(s => own.reduce((x, q) => (x.startsWith(q) ? x.slice(q.length) : x), s)))].filter(Boolean);
      const near = root => Math.min(...heads.map(h => apart(root, h)));
      let best = null;
      const offer = (way, root, suffix, cost, rule) => {
        if (root.length < 2 && !(root.length && heads.includes(root))) return;
        const total = cost + way.cost;
        if (!best || total < best.cost - 1e-9) best = { pre: way.pre, root, suffix, cost: total, rule };
      };
      ways.forEach(way => {
        // zapis|ywać ← zapisać; dawać, wracać have no suffix worth showing
        if (r.pos === 'verb' && kind === 'verb') {
          const yw = /^(.{2,})([yi]wać|ować)$/.exec(way.rest);
          if (yw && !(yw[2] === 'ować' ? /([yi]w|ow)ać$/ : /[yi]wać$/).test(inside)) offer(way, yw[1], `-${yw[2]}`, near(yw[1]), yw[2] === 'ować' ? null : 'ASP:ipf');
          // do|ręcz|ać ← doręczyć, wy|cen|iać ← wycenić
          const on = r.sort === 'ipf' && /^[iy]ć$/.test(text(from[from.length - 1])) && /^(.{2,}?)(i?ać)$/.exec(way.rest);
          if (on) offer(way, on[1], `-${on[2]}:keep …ing`, near(on[1]), 'ASP:ipf');
          offer(way, way.rest, null, near(way.rest.replace(/([aeiyąu]|ie|wa)?ć$/, '')) + 0.01, null);
          return;
        }
        // radny, służący: nouns that are really adjectives
        const list = r.pos === 'noun' && /[yi]$/.test(r.w) ? SUFFIX.noun.concat(SUFFIX.adj) : SUFFIX[r.pos];
        list.forEach(x => {
          if (!way.rest.endsWith(x.s) || way.rest.length <= x.s.length) return;
          if (x.s === 'nica' && kind === 'adj' && /ny$|ni$/.test(base)) return;      // różn|ica ← różny
          const root = way.rest.slice(0, -x.s.length);
          let cost = near(root) - x.s.length * 0.001;
          if (/^(cki|ctwo)$/.test(x.s)) cost = Math.min(cost, ...['t', 'k', 'c'].map(c => near(root + c)));      // student + ski
          if (/^(ski|stwo)$/.test(x.s)) cost = Math.min(cost, ...['z', 'ż', 'g', 'ch', 's', 'sz', 't'].map(c => near(root + c)));      // Norweg + ski
          const rule = ruleOf(x, r, kind);
          offer(way, root, explained(x, r, rule), cost, rule);
        });
        // wyjazd ← wyjechać, rozmow|a ← rozmawiać, zł|y
        const open = r.pos === 'noun' || r.pos === 'adj' ? /^(.*?)([aeoyi]?)$/.exec(way.rest) : null;
        if (open) offer(way, open[1], open[2] ? `-${open[2]}` : null, near(open[1]) + 0.05, r.pos === 'noun' && kind === 'verb' && way.pre.length ? 'NOM:zero' : null);
      });
      if (!best) return { ...whole, cost: 9 };

      // 4. The base may have suffixes of its own: na|ucz|yciel → na|ucz|yciel|ka
      const mine = [...best.pre, ...inner(plain(from.filter(q => !isPrefix(q))), best.root)];
      if (best.suffix) mine.push(best.suffix);
      return { pieces: mine, rule: best.rule, cost: best.cost };
    }

    // Lay the base's root and suffixes over the new word's beginning.
    function inner(ps, root) {
      if (ps.length < 2 || /^-(ać|ić|yć|eć|ieć|ąć|nąć|ć|a|o|e|y|i)$/.test(ps[ps.length - 1]) && ps.length === 2) return [root];
      const out = [];
      let i = 0;
      ps.forEach((p, k) => {
        const t = text(p), last = k === ps.length - 1 || i + t.length >= root.length;
        if (i >= root.length) return;
        const piece = last ? root.slice(i) : root.slice(i, i + t.length);
        i += piece.length;
        out.push(/^-.*-$/.test(p) ? `-${piece}-` : p.startsWith('-') ? `-${piece}` : piece);
      });
      // Only if they are still there: a suffix that lost its shape goes back into the root.
      return out.every((p, k) => apart(text(p), text(ps[k])) < 0.6 + (k === out.length - 1 ? 1 : 0)) ? out : [root];
    }

    // The rule about a suffix, for a word whose meaning is known: { m, from, sort }
    const ruleFor = (pos, s, r) => { const x = SUFFIX[pos].find(y => y.s === s); return x ? ruleOf(x, r, kindOf(bare(r.from))) : null; };
    return { cut, stems, kindOf, ruleFor, SUFFIX };
  }

  /* ── 2. Deriving ── */

  // What may stand in front of a whole word: [the shape, what it says, what it stands before, the rule about it].
  const FRONT = [
    ['nie', 'not', 'adj adv noun', 'ADJ:neg'], ['bez', 'without', 'adj', 'ADJ:neg'],
    ['współ', 'fellow, joint', 'noun adj verb', 'NPFX:degree'], ['pra', 'great-, ancient', 'noun adj', 'NPFX:degree'], ['arcy', 'arch-, supremely', 'noun adj', 'NPFX:degree'],
    ['przeciw', 'against', 'noun adj', 'NPFX:degree'], ['prze', 'very', 'adj', null],
    ['przed', 'before', 'adj', 'NPFX:time'], ['po', 'after', 'adj', 'NPFX:time'], ['pod', 'under, below', 'adj', 'NPFX:place'], ['nad', 'above, beyond', 'adj', 'NPFX:place'],
    ['między', 'between', 'adj', 'NPFX:place'], ['poza', 'outside', 'adj', 'NPFX:place'], ['ponad', 'beyond, more than', 'adj', 'NPFX:place'], ['śród', 'in the middle of', 'adj', 'NPFX:place'],
    ['jedno', 'one', 'adj', 'CMP:number'], ['dwu', 'two', 'adj noun', 'CMP:number'], ['trój', 'three', 'adj noun', 'CMP:number'], ['trzy', 'three', 'adj', 'CMP:number'],
    ['cztero', 'four', 'adj', 'CMP:number'], ['pięcio', 'five', 'adj', 'CMP:number'], ['sześcio', 'six', 'adj', 'CMP:number'], ['siedmio', 'seven', 'adj', 'CMP:number'],
    ['ośmio', 'eight', 'adj', 'CMP:number'], ['dziewięcio', 'nine', 'adj', 'CMP:number'], ['dziesięcio', 'ten', 'adj', 'CMP:number'], ['dwudziesto', 'twenty', 'adj', 'CMP:number'],
    ...'jedenasto:eleven dwunasto:twelve trzynasto:thirteen czternasto:fourteen piętnasto:fifteen szesnasto:sixteen siedemnasto:seventeen osiemnasto:eighteen dziewiętnasto:nineteen trzydziesto:thirty czterdziesto:forty pięćdziesięcio:fifty sześćdziesięcio:sixty siedemdziesięcio:seventy osiemdziesięcio:eighty dziewięćdziesięcio:ninety stu:a_hundred dwustu:two_hundred trzystu:three_hundred tysiąc:a_thousand kilku:several kilkunasto:a_dozen_or_so kilkudziesięcio:several_dozen paru:a_few wielo:many'
      .split(' ').map(x => { const [s, g] = x.split(':'); return [s, g.replace(/_/g, ' '), 'adj', 'CMP:number']; }),
    ['pół', 'half', 'adj noun', 'CMP:number'],
    ['samo', 'self', 'noun adj', 'CMP:compound'], ['wszech', 'all', 'adj', 'CMP:compound'],
    ...'anty:anti- super:super- ultra:ultra- hiper:hyper- wice:vice- eks:ex- ekstra:extra mini:mini- mikro:micro- makro:macro- mega:mega- auto:self- tele:tele- foto:photo- wideo:video radio:radio elektro:electro- euro:Euro- eko:eco- bio:bio- geo:geo- neo:neo- post:post- pseudo:pseudo- kontr:counter- inter:inter- multi:multi- para:para- trans:trans- cyber:cyber- psycho:psycho-'
      .split(' ').map(x => { const [s, g] = x.split(':'); return [s, g, 'noun adj', null]; }),
  ];
  // Second halves that are no words by themselves: jasno|włosy, mięso|żerny, trzy|letni. # stands for what the first half says.
  const HALF = {
    a: {
      oki: '#-eyed', włosy: '#-haired', nogi: '#-legged', ręki: '#-handed', skrzydły: '#-winged', rogi: '#-horned', lubny: '#-loving', żerny: '#-eating', kątny: '#-angled', stronny: '#-sided', barwny: '#-coloured',
      mówny: '#-speaking', nośny: '#-carrying', dzielny: '#-dividing', chłonny: '#-absorbing', twórczy: '#-making', warstwowy: '#-layered', piętrowy: '#-storeyed',
      krotny: '# times', letni: '# years old, # years long', dniowy: '# days long', nocny: '# nights long',
    },
    n: { latek: '#-year-old', latka: '#-year-old (female)', lecie: '# years' },
  };
  // … and first halves: jasno|niebieski, długo|trwały, nowo|narodzony.
  const FIRST = /^(jasno|ciemno|blado|nowo|staro|długo|krótko|wysoko|nisko|średnio|drobno|różno|równo|ogólno|czarno|biało|czerwono|żółto|zielono|niebiesko|szaro|złoto|wielko|mało|pełno|prosto|ostro|wolno|szybko|cienko|grubo|głęboko|szeroko|wąsko|zimno|ciepło|północno|południowo|wschodnio|zachodnio)/;

  // The cutter for the finished site: its words come from the dictionary's rows.
  let own = null;
  const mine = () => own || (own = cutter({ row: PL.rowOf, pieces: w => { const r = PL.wordRow(w); return r && r.seg ? r.seg.split('|') : null; } }));

  // Learnt from the dictionary's words: ending → the patterns that have it; suffix → the patterns of words made with it
  // and what they are made from; beginning → stems.
  let ENDS = null, MODEL = null, FROM = null, HEADS = null;
  const POS = { n: 'noun', v: 'verb', a: 'adj' };
  const add = (map, k, v) => (map[k] = map[k] || []).push(v);
  const first = s => PL.stripDiacritics(s.slice(0, 3).toLowerCase());

  // How much of a word is gone from its stem, besides the last vowel: 0 in książk(a), 1 in książ(ka).
  const lost = (w, kind, s) => {
    const whole = kind === 'noun' ? w.replace(/[aoeęyi]$/, '').replace(/i$/, '') : kind === 'adj' ? w.replace(/[yi]$/, '') : s;
    return Math.max(0, whole.length - s.length);
  };
  const NO_SUFFIX = /^\p{Ll}.*[^a]in$/u;      // komin, termin: the -in is not that of Litwin

  function learn() {
    if (ENDS) return;
    ENDS = {}; MODEL = {}; FROM = {}; HEADS = {};
    const used = MODEL.used = new Map(), C = mine();
    const example = (seg, p, from) => {
      if (!seg || !/\|-[^|-]+$/.test(seg)) return;
      const s = seg.split('|').pop().slice(1), kind = p.kind === 'v' ? 'v' : p.kind + p.sort;
      const m = MODEL[`${s} ${kind}`] = MODEL[`${s} ${kind}`] || new Map();
      m.set(p, (m.get(p) || 0) + 1);
      if (from) { const f = FROM[`${s} ${p.kind}`] = FROM[`${s} ${p.kind}`] || {}, b = C.kindOf(bare(from)); f[b] = (f[b] || 0) + 1; }
    };
    PL.rows().forEach(r => { if (r.p) { used.set(r.p, (used.get(r.p) || 0) + 1); example(r.seg, r.p, r.from); } });
    used.forEach((n, p) => { if ('nav'.includes(p.kind)) PL.endingsOf(p).forEach(e => add(ENDS, e, p)); });
    // The families have the suffixes too (kwiac|iarnia), and tables, but no patterns: the one that would give the same table.
    PL.NESTS.flatMap(n => n.members).forEach(m => {
      const L = PL.LEX[m.w], kind = L && !L.hidden && { noun: 'n', adj: 'a' }[L.pos];
      if (!kind || !L.forms) return;
      const forms = Object.values(L.forms).flat().map(PL.norm), fits = p => { const stem = L.lemma.slice(0, L.lemma.length - p.end.length), ends = PL.endingsOf(p); return forms.every(f => f.startsWith(stem) && ends.has(f.slice(stem.length))); };
      const p = lemmas(L.lemma).filter(x => x.w === L.lemma && x.kind === kind && (kind === 'a' || x.sort === L.g)).flatMap(x => x.ps).find(fits);
      if (p) example(m.seg, p, m.from);
    });
    const seen = new Set();
    const known = (w, at) => {
      if (w.length < 3 || / /.test(w) || seen.has(w)) return;
      seen.add(w);
      const kind = C.kindOf(w);
      C.stems(w).forEach(s => { if (s.length > 1 && !(kind === 'noun' && NO_SUFFIX.test(w) && w === s + w.slice(-2))) add(HEADS, first(s), { s: s.toLowerCase(), w, kind, at, short: lost(w, kind, s) }); });
    };
    Object.values(PL.LEX).forEach(L => { if (!L.hidden && !L.row && !L.compOf && !L.num && /^(noun|verb|adj)$/.test(L.pos)) known(bare(L.lemma), 0); });
    Object.keys(PL.MEMBER).forEach(w => known(bare(w), 0));
    PL.rows().forEach(r => known(r.w, 0.02 + (r.rank || 0) / 1.1e5));
  }

  // Every dictionary form this could be a form of, whatever it means.
  function lemmas(k) {
    const out = new Map();
    for (let cut = Math.max(2, k.length - 12); cut <= k.length; cut++) {
      const end = k.slice(cut);
      (ENDS[end] || []).forEach(p => {
        const w = k.slice(0, cut) + p.end, id = `${w} ${p.kind}${p.kind === 'v' ? '' : p.sort}`;
        if (!POSSIBLE.test(w)) return;
        if (!out.has(id)) out.set(id, { w, kind: p.kind, sort: p.kind === 'v' ? '' : p.sort, ps: [] });
        out.get(id).ps.push(p);
      });
    }
    return [...out.values()];
  }
  // How Polish spells: no y after k, g or a soft consonant, no i after ł or sz.
  const POSSIBLE = /^(?!.*([kgćśźńlj]y|dźy|[łćśźńj]i|(sz|cz|rz|ż)i[^aeouóąę]?|[aeiouyąęó]yć|[iy]ek$|[aeouyąęó]ić$|ii.|[aeouyąęó]iec$|[ćśźń]ec$|([pbwmfnsdt]|[^rcs]z)ec$))/;

  // The known words whose stem sounds like this root. Only its end may sound different: the last vowel and what follows it.
  const near = new Map();
  const LIMIT = n => (n < 3 ? 0 : n === 3 ? 0.1 : n === 4 ? 0.35 : 0.5);
  // Sen, but snu: only an e can come and go like that, in verbs an o as well (zbierać → zbiór). So granit is no kind of grant.
  // (The i at the end of słoni|owy is only a sign, and mechan|izm goes with mechanik|a.)
  const vowels = s => sounds(s.replace(/i$/, '')).filter(x => /^[aeiouyąęó]$/.test(x)).join('');
  const comesAndGoes = (x, y, kind) => [y, y.replace(/[iy]k$/, '')].some(z => { const [a, b] = [vowels(x), vowels(z)].sort((p, q) => p.length - q.length); return a.length === b.length || (kind === 'verb' ? /[eoóęąi]/ : /e/).test(b.slice(-2)); });
  const body = s => /^(.*?)[aeiouyąęó]*[^aeiouyąęó]*$/.exec(s.replace(/([^aeiouyąęó])i$/, '$1'))[1];      // słoni(owy) is słoń
  function bases(root) {
    if (near.has(root)) return near.get(root);
    const out = [], most = LIMIT(root.length), heard = sounds(root), head = body(root);
    // in koć(iarz) the third letter may be another one: kot
    const last = root.slice(-1), firsts = new Set([root, ...(root.length === 3 && /[ćśź]/.test(last) ? SAME.filter(g => g.has(last)).flatMap(g => [...g]).map(x => root.slice(0, 2) + x) : [])].map(first));
    [...firsts].flatMap(f => HEADS[f] || []).forEach(h => {
      if (Math.abs(h.s.length - root.length) > 2) return;
      const c = h.s === root ? 0 : !h.s.startsWith(head) ? Infinity : apart(heard, h.x || (h.x = sounds(h.s)), most);
      if (c <= most && (!c || comesAndGoes(root, h.s, h.kind))) out.push({ w: h.w, kind: h.kind, at: h.at, c, s: h.s, short: h.short });
    });
    near.set(root, out);
    return out;
  }

  /* Which words a suffix really goes with. Without this, half of what sounds alike would do: granit|owy from granica,
     słow|ik from Słowianin, kur|acja from kura. */

  // The old suffixes stand behind a whole stem: książk|owy, never *książ|owy. (Kapital|izm and polit|yka may lose their own.)
  const WHOLE = new Set(`owy ny ować owiec ówka ownik owisko nik nica arz iarz ka ko ek ik yk uszek uszka uszko aszek ak iak acz isko
    any aty asty isty ysty liwy niczy ski cki ański eński iński yński stwo ctwo ostwo ina yna elny`.split(/\s+/));
  // Słowianin → słowiański, zwycięzca → zwycięstwo, staruszek → staruszka, ambicja → ambitny, maska → maseczka
  const LOSES = [[/anin$/, /ski$/], [/ca$/, /two$/], [/ek$/, /^ka$/], [/cja$/, /^(ny|cki)$/], [/(ka|ko|ek)$/, /^ecz(ka|ko|ek)$/]];
  const cutShort = (s, b) => b.short && (b.kind === 'noun' ? (WHOLE.has(s) || /[^iy]ka$|ek$|ko$/.test(b.w)) && !LOSES.some(([w, x]) => w.test(b.w) && x.test(s)) : b.kind === 'adj' && (/^(i?ec|ski|cki)$/.test(s) || /ki$/.test(b.w) && /^(ka|ko|ek)$/.test(s)));

  // How the last consonant of the base may look before them. Posada never gives *posadz|ka, nor burza *bur|ka.
  const TURNS = {};
  [
    ['owy ować owiec ówka ownik owisko ak acz', ''],
    ['ka ko ek eczka eczko eczek uszka uszko uszek aszek', 'k:cz c:cz g:ż dz:ż h:ż ch:sz ń:n ć:t ś:s ź:z dź:d', 'c:t dz:d rz:r s:sz z:ż'],
    ['ik yk', 'ł:l t:c d:dz r:rz k:cz ń:n ć:c ś:s ź:z dź:dz'],
    ['ny nik nica', 'k:cz g:ż ch:sz h:ż c:cz dz:ż ł:l ń:n ć:t ć:s ś:s ź:z dź:d s:ś z:ź rz:r c:t', 'c:t dz:d'],
  ].forEach(([list, noun, verb]) => list.split(' ').forEach(s => { TURNS[s] = { any: noun.split(' '), verb: `${noun.replace('dz:ż', '')} ${verb || ''}`.split(' ') }; }));
  const WRITTEN = { ci: 'ć', si: 'ś', zi: 'ź', ni: 'ń', dzi: 'dź' };      // koni(owaty): that n is a ń
  const lastOf = s => { const soft = /(dzi|[cszn]i)$/.exec(s); return soft ? WRITTEN[soft[1]] : sounds(s.replace(/i$/, '')).pop(); };
  const bones = s => sounds(s).filter(x => !/^[aeiouyąęó]$/.test(x));
  function turns(s, root, b) {
    const T = TURNS[s], to = lastOf(root), from = lastOf(b.s), way = `${from}:${to}`;
    // Only the last consonant changes, and those that lean on it (kość → kostny); koszt keeps its sz.
    // (In dworzec → dworcowy the vowel between them has gone.)
    if (to === from) { const x = bones(root), y = bones(b.s); return x.length !== y.length ? !T : x.slice(0, -1).every((c, i) => c === y[i] || /^(rrz|rzr|nń|ńn)$/.test(c + y[i])); }
    return !T || T[b.kind === 'verb' ? 'verb' : 'any'].includes(way) && (way !== 'c:t' || b.kind === 'verb' || /cja$/.test(b.w)) || way === 'rz:r' && /[ae]rz$/.test(b.w);      // kucharz → kucharka
  }

  // Little ones keep their gender: baran → baranek, broda → bródka, pióro → piórko.
  const genderOf = w => { const L = PL.LEX[w], r = L ? null : PL.rowOf(w), m = member(w); return L ? L.g : r ? r.sort : (m && m.g) || ''; };
  // And a test for some: of the word { w, kind, sort } and its base { w, kind, c }. It says what to add to the cost.
  const NEVER = () => 9;
  const men = g => g === 'm1', he = g => /^m/.test(g);
  const owac = b => b.kind === 'verb' && /ować$/.test(b.w), named = b => /^\p{Lu}/u.test(b.w);
  const only = (test, more) => (x, b) => (test(b, x) ? more || 0 : 9);
  // Only the smallest changes: g → ż, ó → o.
  const close = (kind, more) => only(b => b.kind === kind && b.c < 0.15, more);
  const COUNTED = /(naście|dziesty|nasty|dziesiąt|dzieści|dziesty)$/;      // trzydziestka, never trzydziestek
  const small = (x, b) => (COUNTED.test(b.w) ? 9 : b.kind === 'adj' && /ny$/.test(b.w) && /nik$/.test(x.w) ? -0.3 : b.kind !== 'noun' ? (b.c < 0.15 ? 0.2 : 9) : he(genderOf(b.w)) && (x.sort === genderOf(b.w) || (x.sort === 'm3' && !men(genderOf(b.w)))) && !harder(x, b) ? 0 : 9);
  // górka, never gorzka: before these k turns into cz, but r stays r
  const harder = (x, b) => /rz.{1,5}$/.test(x.w) && !/rz/.test(b.w);
  // Warszawa → warszawianin, but not every word before -anin is a place.
  const abroad = only(b => named(b) || b.kind === 'noun' && /^(miasto|wieś|wyspa|góra|parafia|dom)$/.test(b.w));
  // zakopać → zakopywać, przeczytać → przeczytywać: from verbs in -ać, wherever they got their prefix. Przerysować keeps its -ow-
  const again = (x, b) => (b.kind === 'verb' && /[^aąeęoóuy]ać$/.test(b.w) && /ować$/.test(b.w) === /owywać$/.test(x.w) && b.c < 0.45 && /[kgh].wać$/.test(x.w) === /iwać$/.test(x.w) ? -0.25 : 9);
  const perfective = w => ((PL.LEX[w] || PL.LEX[`${w} się`] || {}).asp || (PL.rowOf(w) || {}).sort) === 'pf';
  // dyrekcja → dyrektor, regulować → regulator
  const latin = (x, b) => (b.kind === 'verb' ? (owac(b) ? 0 : 9) : /[csz]ja$|kta$/.test(b.w) ? -0.1 : 9);
  // politka → polityczny rather than kom(in) → komiczny
  const greek = (x, b) => (b.kind !== 'noun' ? 0 : /(ia|[iy]ka|[iy]zm|[me]a)$/.test(b.w) ? -0.1 : /(k|ka|ko|ec)$/.test(b.w) ? 9 : b.w.length < 5 ? 0.2 : 0.1);
  const ofWhom = (x, b) => (b.kind === 'verb' ? 9 : named(b) || men(genderOf(b.w)) || b.kind === 'adj' ? 0 : 0.25);
  const CHECK = {
    n: {
      ek: small, ik: small, yk: small, uszek: small, aszek: small,
      ka: (x, b) => (b.kind === 'noun' ? ((genderOf(b.w) === 'f' || men(genderOf(b.w))) && !harder(x, b) ? 0 : 9) : b.c < 0.15 ? (b.kind === 'verb' ? 0.2 : 0.25) : 9),
      ko: only(b => genderOf(b.w) === 'n'), uszka: only(b => genderOf(b.w) === 'f'), uszko: only(b => genderOf(b.w) === 'n'),
      // maska → maseczka, kwiatek → kwiateczek: one little suffix behind another
      eczka: only(b => /ka$/.test(b.w) && genderOf(b.w) === 'f'), eczko: only(b => /ko$/.test(b.w) && genderOf(b.w) === 'n'), eczek: only(b => /ek$/.test(b.w) && he(genderOf(b.w))),
      acja: only(owac), cja: only(owac), ancja: only(owac), encja: only(owac), aż: only(owac), unek: only(b => b.kind === 'verb' && b.c === 0), or: latin, tor: latin, ator: latin,
      // znaw|ca, but jeźdź|ca is usually a form of jeździec
      ca: (x, b) => (b.kind === 'verb' ? (/wca$/.test(x.w) ? 0 : 0.35) : 9), acz: (x, b) => (b.kind === 'verb' ? (/[aiy]ć$/.test(b.w) && b.c < 0.15 ? 0 : 9) : 0.4),
      ownik: (x, b) => (b.kind === 'noun' ? 0.2 : 0), izna: only(b => b.kind === 'adj'), yzna: only(b => b.kind === 'adj'),
      er: (x, b) => (owac(b) ? 0 : b.kind === 'noun' && b.w === x.root && b.w.length > 3 ? 0.3 : 9),
      ant: (x, b) => (owac(b) ? 0 : b.kind === 'noun' && (/[csz]ja$/.test(b.w) || b.w.length > 4) ? 0.2 : 9), ent: (x, b) => (owac(b) ? 0 : b.kind === 'noun' && /[csz]ja$/.test(b.w) ? 0.2 : 9),
      ica: (x, b) => (b.kind !== 'verb' && b.c < 0.15 ? 0 : 9), tek: only(b => b.c === 0), ostwo: only(b => b.kind !== 'verb'),
      ota: close('adj'), anin: abroad, ianin: abroad, ura: only(b => men(genderOf(b.w)) && b.c < 0.15),
      nina: only(b => b.kind === 'verb' && b.c === 0),
      // hrabina, wieprzowina, głębina
      ina: (x, b) => (b.kind === 'adj' || /^m[12]$/.test(genderOf(b.w)) ? b.c * 2 : 9), yna: (x, b) => (b.kind === 'adj' || /^m[12]$/.test(genderOf(b.w)) ? b.c * 2 : 9),
      iec: only((b, x) => x.sort !== 'm3' && (b.kind === 'noun' ? named(b) : b.kind === 'adj' || owac(b))), ec: only((b, x) => x.sort !== 'm3' && (b.kind === 'noun' ? named(b) : b.kind === 'adj' || owac(b))),
      ak: (x, b) => (b.kind === 'adj' ? 0 : b.kind === 'verb' ? (/ać$/.test(b.w) && b.c < 0.05 ? 0 : 9) : b.s.length > 4 ? 0 : 9),
      yka: only(b => b.kind === 'adj'), ika: only(b => b.kind === 'adj'),
      ...Object.fromEntries('nie enie ienie cie nia owa la ia ja ywo iwo ż ba twa ta awa a i y o e iny yny iak erz ynka ość:'.split(' ').map(s => [s, NEVER])),
    },
    a: {
      owy: only(b => b.kind !== 'adj'), ny: (x, b) => (b.kind === 'noun' ? 0 : b.kind === 'verb' && b.c < 0.15 ? 0.2 : 9), iczny: greek, yczny: greek, ski: ofWhom, cki: ofWhom, ański: ofWhom, eński: ofWhom, iński: ofWhom, yński: ofWhom,
      czy: only(b => b.kind === 'noun' && /(k|ca?)$/.test(b.w)), aty: only((b, x) => b.kind === 'noun' && x.clear), ły: only((b, x) => b.kind === 'verb' && b.c === 0 && /([^iy]ć|być|c)$/.test(b.w) && perfective(b.w) && x.w.length > 5, 0.1),
      any: only((b, x) => b.kind === 'noun' && /(i|l)any$/.test(x.w)), alny: (x, b) => (b.kind === 'noun' ? (/ia$/.test(b.w) && !/i$/.test(x.root) ? 9 : 0.15) : owac(b) && !/(ow|jon)$/.test(x.root) ? 9 : 0), awy: (x, b) => (b.kind === 'adj' ? 0 : 0.3),
      iwy: only(b => b.kind === 'verb'), ywny: only(b => b.kind !== 'noun' || /ja$/.test(b.w) || b.w.length > 4),
      ...Object.fromEntries('ki ni omy ony ty ęty y szy ejszy ący ający ujący'.split(' ').map(s => [s, NEVER])),      // a known verb’s participles are known
    },
    v: {
      ować: (x, b) => (b.kind === 'verb' ? 9 : 0), izować: () => 0, yzować: () => 0,
      ywać: again, iwać: again,
    },
  };
  const VERBS = ['ować', 'izować', 'yzować', 'ywać', 'iwać'];
  // hitlerowiec, darwinizm; most other suffixes do not go with names
  const names = (b, s) => (!named(b) ? 0 : /^(owy|owiec|izm|yzm|ista|ysta)$/.test(s) ? 0.3 : 9);
  const OF_PLACES = /^(ski|cki|ański|eński|yński|iński|anin|ianin|czyk|ijczyk|ejczyk|ańczyk|ak|ka|anka|owski)$/;
  const CAPITAL = /^(ka|ak|czyk|ijczyk|ejczyk|ańczyk|i?ec)$/;      // Polka and Austriak have a capital letter, warszawianin has not

  // Written ci, si, zi, ni: which sound it is, and which consonants turn into it.
  const SOFT = { c: ['ć', /[tć]i?[aeouyąęó]?$/], s: ['ś', /[sś]i?[aeouyąęó]?$/], z: ['ź', /[zźd]i?[aeouyąęó]?$/], n: ['ń', /[nń]i?[aeouyąęó]?$/] };

  function bySuffix(k) {
    const C = mine(), found = [];
    lemmas(k).forEach(({ w, kind, sort, ps }) => {
      (kind === 'v' ? VERBS : C.SUFFIX[POS[kind]].map(x => x.s)).forEach(s => {
        if (!w.endsWith(s) || w.length < s.length + 3) return;
        const model = MODEL[`${s} ${kind}${kind === 'v' ? '' : sort}`];
        const fit = model && ps.filter(p => model.has(p)).sort((a, b) => model.get(b) - model.get(a))[0];
        if (!fit) return;
        const root = w.slice(0, -s.length), kinds = FROM[`${s} ${kind}`] || {}, total = Object.values(kinds).reduce((a, b) => a + b, 0) || 1;
        if (/[aeiouyąęó]$/.test(root) && !(/^(cki|ctwo|czy|ski|stwo|nina|tek|ły)$/.test(s) || (/i$/.test(root) && /^[aeouąęó]/.test(s)))) return;
        const roots = [root].concat(/^(cki|ctwo)$/.test(s) ? ['t', 'k', 'c'].map(c => root + c) : /^(ski|stwo)$/.test(s) ? ['z', 'ż', 'g', 'ch', 's', 'sz', 't'].map(c => root + c) : []);
        // -y, -a, -e could end anything: then the root has to be exactly right
        const clear = /(ego|emu|ych|ymi|ich|imi)$/.test(k), weak = k.length <= w.length && s.length < 3;
        const x = { w, kind, sort, clear, root }, check = (CHECK[kind] || {})[s] || (() => 0);
        // serek is rather a serek than some of many serki; przewidywalnie rather an adverb than a przewidywalnia
        const odd = (kind === 'n' && !/^m/.test(sort) && !/[aeiouyąęó]$/.test(k) ? 0.25 : 0) + (/^(al|ow)nia$/.test(s) && /nie?$/.test(k) ? (/e$/.test(k) ? 0.3 : 0.1) : 0);
        // koc|iarz: that c is a ć, so it comes from kot and not from koc
        const soft = /^i[aeouąęó]/.test(s) && SOFT[root.slice(-1)];
        roots.forEach((r, i) => bases(soft ? r.slice(0, -1) + soft[0] : r).forEach(b => {
          if (b.w.toLowerCase() === w || !kinds[b.kind]) return;
          if (weak && b.c > (s === 'ny' ? 0.31 : 0.11)) return;
          if (cutShort(s, b) || !i && !turns(s, root, b)) return;
          // alkoholowy ← alkohol, not alkoholizm; kociarz ← kot, not kocię
          const far = Math.max(0, b.w.length - r.length - 1) * 0.03 + (b.kind === 'noun' && /ę$/.test(b.w) ? 0.15 : 0) + (soft && !soft[1].test(b.w) ? 0.1 : 0);
          const cost = b.c + b.at + far + (i ? 0.1 : 0) + 0.3 * (1 - kinds[b.kind] / total) + (OF_PLACES.test(s) ? 0 : names(b, s)) + odd + check(x, b) - s.length * 0.02 - Math.min(0.2, Math.log(model.get(fit)) * 0.04);
          if (cost < 0.6) found.push({ w, kind, sort, p: fit, suffix: s, from: b.w, cost });
        }));
      });
    });
    return found;
  }

  // smutno ← smutny, wesoło ← wesoły, mądrze ← mądry: the adjectives an adverb could come from
  const adjectives = k => [
    [/([kg])o$/, '$1i'], [/o$/, 'y'], [/rze$/, 'ry'], [/dzie$/, 'dy'], [/cie$/, 'ty'], [/śle$/, 'sły'], [/le$/, 'ły'], [/ście$/, 'sty'], [/śnie$/, 'sny'], [/źnie$/, 'zny'], [/([nwbpmfsz])ie$/, '$1y'],
  ].filter(([re]) => re.test(k) && !/(ow|aw|[aeiouyąęó]n)ie$/.test(k)).map(([re, y]) => k.replace(re, y)).filter(a => !/śły$/.test(a));      // radośnie ← radosny, głośnie ← głośny
  const COMPARED = [[/rzej$/, 'ry'], [/dziej$/, 'dy'], [/ciej$/, 'ty'], [/lej$/, 'ły'], [/([nwbpmfsz])iej$/, '$1y']];
  function byAdjective(k) {
    const more = COMPARED.filter(([re]) => re.test(k)).flatMap(([re, y]) => {
      const a = k.replace(/^naj/, '').replace(re, y);
      PL.meet(a);
      return (PL.FORM_INDEX[a] || []).filter(({ lemma, key }) => key === 'm.NOM' && !PL.LEX[lemma].hidden).map(({ lemma }) => ({ w: k, kind: 'adv', from: lemma, more: true, most: /^naj/.test(k), cost: 0.05 }));
    });
    if (more.length) return more;
    const known = adjectives(k).flatMap(a => {
      PL.meet(a);
      const f = (PL.FORM_INDEX[a] || []).find(({ lemma, key }) => /^(m\.NOM|pa|pp)$/.test(key) && !PL.LEX[lemma].hidden);
      return f ? [{ w: k, kind: 'adv', from: f.key === 'm.NOM' ? f.lemma : a, cost: 0.02 }] : [];
    });
    if (known.length || /(iwo|isko)$/.test(k)) return known;      // paliwo, lotnisko: things
    return adjectives(k).flatMap(a => bySuffix(a).filter(x => x.w === a && x.kind === 'a').map(x => ({ w: k, kind: 'adv', from: a, via: x, cost: x.cost + 0.05 })));
  }

  const halves = rest => (rest.length < 3 ? [] : lemmas(rest).filter(x => (HALF[x.kind] || {})[x.w]).map(x => ({ ...x, p: x.ps.find(p => MODEL.used.get(p) > 5) || x.ps[0], cost: 0 })));
  // jasno|włosa, ciemno|zielony, mięso|żerny
  function byHalves(k) {
    const found = [];
    for (let i = 4; i <= k.length - 3; i++) {
      if (k[i - 1] !== 'o') continue;
      const head = k.slice(0, i), rest = k.slice(i), named = FIRST.exec(head), stem = head.slice(0, -1);
      const half = halves(rest);
      if (half.length) {
        const b = bases(stem).filter(x => x.c === 0 && x.kind !== 'verb')[0];
        if (b) half.forEach(x => found.push({ ...x, w: head + x.w, head, first: b.w, half: x.w, rule: 'CMP:compound', cost: 0 }));
      }
      if (!named || named[0] !== head) continue;
      PL.meet(rest);
      (PL.FORM_INDEX[rest] || []).forEach(({ lemma, key }) => {
        const L = PL.LEX[lemma], part = (/^(pp|pa)(?=\.|$)/.exec(key) || [null])[0], base = part ? (L.forms[part] || [])[0] : lemma;
        if (base && !L.hidden && (part || L.pos === 'adj')) found.push({ w: head + base, kind: 'front', head, first: adjectives(head).find(a => { PL.meet(a); return PL.FORM_INDEX[a]; }) || null, from: base, of: lemma, part, rule: 'CMP:compound', cost: 0 });
      });
    }
    return found;
  }

  // nie|uczciwego, dwu|pokojowe, za|importować: something in front of a known word, or of one that can be derived
  const FAR = new Set('anty super ultra hiper wice eks ekstra mini mikro makro mega auto tele foto wideo radio elektro euro eko bio geo neo post pseudo kontr inter multi para trans cyber psycho'.split(' '));
  const AS_WELL = /^(nie|współ|samo|przeciw)$/;      // these stand before participles too. Popieprzony is no po + pieprzony: it comes from popieprzyć
  function byFront(k) {
    const found = [];
    FRONT.forEach(([f, g, kinds, rule]) => {
      if (!k.startsWith(f) || k.length < f.length + 3) return;
      // geo|logiczny goes with geologia; autokary are no *auto|kary
      if (FAR.has(f) && (/^(log[ie]|graf|metr|nom[ie]|skop|fon|gram|krat|gen[ie])/.test(k.slice(f.length)) || k.length < f.length + (/^(auto|para|inter|trans|kontr)$/.test(f) ? 5 : 3))) return;
      const rest = k.slice(f.length), extra = f === 'prze' || f === 'po' ? 0.3 : f.length < 4 && f !== 'nie' && f !== 'bez' && f !== 'dwu' ? 0.15 : 0;
      PL.meet(rest);
      const seen = new Set();
      (PL.FORM_INDEX[rest] || []).forEach(({ lemma, key }) => {
        const L = PL.LEX[lemma], part = (/^(pp|pa|vn)(?=\.|$)/.exec(key) || [null])[0], pos = part ? (part === 'vn' ? 'noun' : 'adj') : L.pos, base = part ? (L.forms[part] || [])[0] : lemma;
        if (!base || L.hidden || L.num || seen.has(base) || !kinds.includes(pos) || (pos === 'noun' && L.lemma !== rest && f.length < 4 && f !== 'nie') || PL.LEX[lemma].pattern === 'det' || /^\p{Lu}/u.test(base)) return;
        if (part && !AS_WELL.test(f) || f === 'eks' && !men(genderOf(base)) && !/^(żona|dziewczyna|narzeczona)$/.test(base)) return;
        seen.add(base);
        found.push({ w: f + base, kind: 'front', front: f, says: g, rule, from: base, of: lemma, part, cost: extra - (f === 'współ' ? 0.1 : 0) + (f === 'nie' && pos === 'noun' && !part && !/ość$/.test(base) ? 0.2 : 0) });
      });
      if (kinds.includes('adj')) halves(rest).forEach(x => found.push({ ...x, w: f + x.w, front: f, says: g, rule, half: x.w, cost: -0.05 }));
      // czterokrotnie: four times
      if (rule === 'CMP:number') adjectives(rest).filter(a => HALF.a[a]).forEach(a => found.push({ w: k, kind: 'adv', from: f + a, via: { ...halves(a)[0], w: f + a, front: f, says: g, rule, half: a, cost: 0 }, cost: -0.05 }));
      if (seen.size) return;
      const adverb = byAdjective(rest).filter(x => !x.via && (PL.LITTLE[rest] || f === 'nie'))[0];
      if (adverb && kinds.includes('adv')) { found.push({ ...adverb, w: k, front: f, says: g, rule, cost: 0.03 }); return; }
      if (/^(prze|po|eks|pra)$/.test(f)) return;
      bySuffix(rest).filter(x => kinds.includes(POS[x.kind]) && !(x.kind === 'n' && (f === 'nie' ? !/(ość|stwo|ctwo)$/.test(x.suffix) : rule === 'CMP:number' && /[ćc]$/.test(x.from)))).forEach(x => found.push({ ...x, w: f + x.w, front: f, says: g, rule: rule, via: x, cost: x.cost + extra + 0.1 }));
      if (kinds.includes('adv')) byAdjective(rest).filter(x => x.via).forEach(x => found.push({ ...x, w: k, front: f, says: g, rule, cost: x.cost + 0.1 }));
    });
    PL.PREFIX_SHAPES.filter(p => PL.stampOf(p) && k.startsWith(p) && k.length > p.length + 5).forEach(p => {
      // zrujnuje may be a -ywać: zrujnywać
      bySuffix(k.slice(p.length)).filter(x => x.kind === 'v').forEach(x => found.push({ ...x, w: p + x.w, prefix: p, via: x, cost: x.cost + (/uj[^u]{0,4}$/.test(k) ? 0.35 : 0.15) }));
    });
    return found;
  }

  const cache = new Map();
  const TOO_FAR = 0.4;      // from here on more guesses are wrong than right (measured on the words whose base is known: tools/guesses.js)
  function derive(form) {
    learn();
    const k = PL.norm(form), small = /^\p{Ll}/u.test(form);
    if (!cache.has(k)) {
      const all = [...byFront(k), ...byHalves(k), ...byAdjective(k), ...bySuffix(k)].filter(x => x.cost < TOO_FAR).sort((a, b) => a.cost - b.cost), seen = new Map();
      cache.set(k, all.filter(x => {
        const id = `${x.w} ${x.kind}`, twin = seen.get(id);
        if (twin) { if (/m1|m3/.test(x.sort) && x.sort !== twin.sort && /^m/.test(twin.sort)) twin.both = true; return false; }      // ulicznik: a man or a thing
        seen.set(id, x);
        return true;
      }));
    }
    return cache.get(k).filter(x => !(small && x.kind === 'n' && CAPITAL.test(x.suffix || '') && /^\p{Lu}/u.test(x.from)));
  }

  /* ── 3. What it must mean, and its table ── */

  const say = w => PL.gloss1(PL.glossOf(w)) || participle(w) || w;
  const ahead = w => (/^jasn[yo]$/.test(w) ? 'light' : say(w));      // jasnozielony: light green, not bright
  // budujący has no entry of its own, budować has: building
  const participle = w => {
    const f = (PL.FORM_INDEX[PL.norm(w)] || []).find(x => /^p[ap]$/.test(x.key)), g = f && PL.gloss1(PL.glossOf(f.lemma));
    return g ? (f.key === 'pa' ? ing : done)(g) : '';
  };
  // an album, a uniform, an hour, the Bible
  const an = g => (/^(an?|the|one’s|some) /.test(g) ? g : /^([aio]|e(?!u)|u(?!ni|s[aeu]|ti|r[aeio])|hour|heir|honest)/i.test(g) ? `an ${g}` : `a ${g}`);
  const noArticle = g => g.replace(/^(an?|the) /, '');
  const head = (g, change) => g.replace(/^\S+/, change);
  // look after → looking after, sit → sitting; looks after, carries
  const ing = g => head(g, w => (w === 'be' ? 'being' : /ie$/.test(w) ? w.replace(/ie$/, 'ying') : /[^eoy]e$/.test(w) ? w.replace(/e$/, 'ing') : /^[^aeiou]*[aeiou][bdgklmnprt]$/.test(w) ? `${w}${w.slice(-1)}ing` : `${w}ing`));
  const does = g => head(g, w => ({ be: 'is', have: 'has' }[w] || (/[^aeiou]y$/.test(w) ? w.replace(/y$/, 'ies') : /(s|sh|ch|x|z|o)$/.test(w) ? `${w}es` : `${w}s`)));
  // finish → finished, carry out → carried out, be born → born
  const IRREGULAR = Object.fromEntries(`do done, make made, write written, see seen, know known, take taken, give given, eat eaten, buy bought, sell sold, find found, say said, tell told, think thought, bring brought, build built,
    pay paid, send sent, lose lost, hear heard, leave left, break broken, choose chosen, speak spoken, drink drunk, sing sung, begin begun, wear worn, steal stolen, hide hidden, beat beaten, win won, cut cut, put put, shut shut,
    hurt hurt, read read, set set, let let, hold held, keep kept, catch caught, teach taught, feel felt, mean meant, meet met, understand understood, forget forgotten, forgive forgiven, get got, go gone, come come, become become, run run,
    fly flown, draw drawn, throw thrown, grow grown, show shown, blow blown, drive driven, ride ridden, freeze frozen, shake shaken, tear torn, swear sworn, sew sewn, sweep swept, spend spent, lend lent, bend bent, dig dug,
    hang hung, stick stuck, strike struck, shoot shot, spread spread, split split, bind bound, wind wound, feed fed, lead led, light lit, lay laid, sleep slept, bite bitten, fall fallen, rise risen, stand stood, sit sat`.split(/,\s+/).map(x => x.split(' ')));
  const done = g => head(g.replace(/^be (?=\S)/, '# '), w => (w === '#' ? '' : IRREGULAR[w] || (/e$/.test(w) ? `${w}d` : /[^aeiou]y$/.test(w) ? w.replace(/y$/, 'ied') : /^[^aeiou]*[aeiou][bdgklmnprt]$/.test(w) ? `${w}${w.slice(-1)}ed` : `${w}ed`))).trim();
  // The noun inside an adjective: osoba for osobowy.
  const inside = w => { const from = (member(w) || PL.wordRow(w) || {}).from; return from && mine().kindOf(bare(from)) === 'noun' ? bare(from) : null; };

  // predictable, usable, forgettable; that one can turn on
  const able = g => (/ /.test(g) ? `that one can ${g}` : `${/^[^aeiou]*[aeiou][bdgklmnprt]$/.test(g) ? g + g.slice(-1) : /[^aeiou]y$/.test(g) ? g.replace(/y$/, 'i') : g.replace(/([^cge])e$/, '$1')}able`);
  // of a teacher, of a street, but of wood, of trousers, of happiness. (In compounds there is no such trouble: chip person, tea place.)
  const MASS = /^(water|air|fire|earth|sand|clay|mud|dust|smoke|gas|steam|ice|snow|rain|fog|wind|weather|wood|timber|stone|rock|metal|iron|steel|gold|silver|copper|bronze|tin|lead|glass|paper|cardboard|plastic|rubber|leather|wool|cotton|linen|silk|cloth|fur|straw|hay|grass|moss|food|bread|meat|beef|pork|fish|cheese|butter|cream|milk|yoghurt|honey|jam|sugar|salt|pepper|spice|flour|rice|pasta|fruit|corn|wheat|rye|barley|garlic|cabbage|tea|coffee|cocoa|chocolate|juice|wine|beer|vodka|alcohol|oil|petrol|fuel|coal|soap|blood|skin|hair|sweat|money|cash|gingerbread|ham|bacon|poultry|dough|vinegar|mustard|time|work|music|art|literature|history|science|knowledge|information|news|advice|education|law|trade|business|industry|agriculture|transport|traffic|sport|football|tennis|chess|luck|health|help|love|hate|anger|fear|joy|grief|hope|faith|peace|war|death|life|sleep|youth|age|old age|power|electricity|light|darkness|heat|cold|space|nature|society|spring|summer|autumn|winter|noon|midnight|dinner|lunch|breakfast|supper|Christmas|Easter)$/;
  const one = w => { const g = say(w).replace(/^a (?=pity$)/, ''); return MASS.test(g) || /^\p{Lu}/u.test(g) || /([^s]s|ness|ity|ism|ing|ship|hood|dom|ence|ance|ure|tion|sion)$/.test(g) && !/(station|nation|picture|creature|king|ring|thing|string|building|evening|morning|wedding|bus|circus)$/.test(g) ? g : an(g); };

  // eleventh, twelfth, thirtieth: eleven, twelve, thirty
  const counted = g => g.replace(/^twelfth$/, 'twelve').replace(/ieth$/, 'y').replace(/th$/, '');
  function nounSense({ suffix: s, sort, from, both }) {
    const g = noArticle(say(from)), kind = mine().kindOf(from), man = sort === 'm1', is = list => list.split(' ').includes(s);
    if (/(arnia|alnia|ownia|lnia)$/.test(s)) return kind === 'verb' ? `place for ${ing(g)}` : `${g} place`;
    if (kind === 'verb') {
      if (is('ek tek unek ka ik yk')) return `what comes of ${ing(g)}`;
      if (is('isko owisko')) return `place for ${ing(g)}`;
      if (is('acja cja ja sja zja encja ancja ycja ura aż nina')) return ing(g);
      return `${both || is('arka iarka ica nica ownica') ? 'one who or thing that' : man ? 'one who' : 'thing that'} ${does(g)}`;
    }
    if (COUNTED.test(from)) return `number ${counted(g)}, a group of ${counted(g)}`;
    if (kind === 'adj') return is('ość ota stwo ctwo ostwo izna yzna') ? `being ${g}` : man ? `one who is ${g}` : `something ${g}`;
    if (/^\p{Lu}/u.test(from) && (man || sort === 'f')) return `one from ${from === 'Polska' ? 'Poland' : g}${man ? '' : ' (female)'}`;
    if (sort === 'f' && genderOf(from) === 'm1') return `${g} (female)`;
    if (is('ek ik yk eczek uszek aszek ka eczka uszka ko eczko uszko')) return /^little /.test(g) ? g.replace('little', 'tiny') : `little ${g}`;
    if (is('isko owisko')) return `big ${g}, or a place with ${g}`;
    if (/(stwo|ctwo|two)$/.test(s)) return `what ${an(g)} does or is`;
    if (is('izm yzm')) return `${g}-ism`;
    if (is('ina yna nina')) return genderOf(from) === 'm2' ? `meat of ${an(g)}` : `something of ${g}`;
    return both ? `${g} person or thing` : man ? `${g} person, one who deals with it` : `${g} thing, something to do with it`;
  }

  function adjSense({ suffix: s, from }) {
    const g = say(from), kind = mine().kindOf(from), is = list => list.split(' ').includes(s);
    if (kind === 'verb') return s === 'ły' ? `that has ${done(g)}` : is('ny enny owny') ? `to do with ${ing(g)}` : is('liwy iwy ywy ywny awczy czy niczy') ? `given to ${ing(g)}` : able(g);
    if (kind === 'adj') return s === 'awy' ? `${g}-ish` : `rather ${g}`;
    return `${is('aty isty ysty asty ity owity') ? 'full of' : s === 'liwy' ? 'given to' : s === 'awy' ? 'rather like' : s === 'any' ? 'made of' : 'of'} ${s === 'any' ? g : one(from)}`;
  }

  // N: the noun inside the adjective (między|narod|owy: nation); A: what stands behind the prefix as a whole.
  const FRONT_ADJ = {
    nie: 'not A', bez: 'without N', przed: 'before N', po: 'after N', pod: 'under N', nad: 'above N', między: 'between N and N', poza: 'outside N', ponad: 'beyond N', śród: 'in the middle of N',
    przeciw: 'against N', prze: 'very A', współ: 'jointly A', pra: 'A since long ago', arcy: 'supremely A', wszech: 'all-A', samo: 'self-A', pół: 'half A',
  };
  const FAMILY = /^((grand)?(father|mother|dad|mum|son|daughter|parents?|child|children|ma|pa)|uncle|aunt|granny)$/;
  function frontSense(c, base, kind) {
    const f = c.front, g = say(base), n = kind === 'adj' && inside(base);
    if (c.part === 'vn') return `${f === 'nie' ? 'not' : c.says} ${ing(say(c.of))}`;
    if (c.part) return `${f === 'nie' ? 'not' : `${c.says}:`} ${(c.part === 'pa' ? ing : done)(say(c.of))}`;
    if (kind === 'verb') return `to ${g} together`;
    if (kind === 'noun') return f === 'nie' ? (genderOf(base) === 'm1' ? `no ${g}` : `lack of ${g}`) : f === 'pra' ? (FAMILY.test(g) ? `great-${g}` : `${g} of long ago`) : f === 'współ' ? `fellow ${g}` : f === 'pół' ? `half-${g}` : /-$/.test(c.says) ? `${c.says}${g}` : `${c.says}-${g}`;
    const t = FRONT_ADJ[f];
    if (f === 'nie' && /^that (one can|has) /.test(g)) return g.replace(/^that one can /, 'that one cannot ').replace(/^that has /, 'that has not ');
    if (t) return /N/.test(t) ? (n ? t.replace(/N/g, f === 'bez' || f === 'między' ? say(n) : one(n)) : `${t.replace(/ N.*/, '')}: ${g}`) : t.replace('A', g);
    return `${c.says.replace(/-$/, '')}-${n ? say(n) : g}`;
  }
  // without delay; in the way of a custom; in a way that one can tear apart; in a strict way
  const adverbSense = adj => { const g = say(adj); return /^(with|without|before|after|between|under|above|beyond|outside|against|in|at) /.test(g) ? g : /^of /.test(g) ? `in the way ${g}` : /^(that|given to|full of|made of|to do with|like|rather like) /.test(g) ? `in a way ${g}` : `in ${/^(more|most) /.test(g) ? `a ${g}` : an(g)} way`; };

  // The table of a word with something in front is that of the word itself.
  function borrowed({ w, of, part, from }, m) {
    const f = w.slice(0, w.length - from.length), B = PL.LEX[of], put = v => f + v;
    const cells = n => (B.forms[`${n}.NOM`] || B.forms[`${n}.GEN`] ? PL.CASES.map(c => (B.forms[`${n}.${c}`] || ['-']).map(v => (v === '-' ? v : put(v))).join('/')).join(' ') : null);
    if (part === 'vn') { const s = w.slice(0, -1); PL.noun(w, { g: 'n', m, extra: true, sg: `${w} ${s}a ${s}u ${w} ${w}m ${s}u ${w}` }); } else if (part) PL.adj(w, { m, extra: true, vir: PL.virile(w) });
    else if (B.pos === 'verb') { PL.verb(w, { from: [f, of], asp: B.asp, m, extra: true }); PL.resolveDerived(w, 0); }      // współtworzyć
    else if (B.pos === 'noun') PL.noun(w, { g: B.g, m, extra: true, sg: cells('sg'), pl: cells('pl') });
    else PL.adj(w, { m, extra: true, vir: put((B.forms['v.NOM'] || B.forms['m.NOM'])[0]) });
  }

  const colon = (t, g) => (g ? `${t}:${g}` : t);
  const piecesOf = w => { const r = PL.wordRow(w), m = member(w); return r ? r.seg.split('|').map((p, i) => colon(p, r.gl[i])) : m && !/ /.test(m.seg) ? m.seg.split('|') : [colon(w, say(w))]; };

  const ADVERBS = {};
  // The word itself, entered as the dictionary would have it: its pieces, its table, what it must mean. null if there is such a word already.
  function enter(c) {
    const { w } = c, old = ADVERBS[w] || PL.LEX[w];
    if (old) return old.made ? old : null;
    if (c.via && !c.prefix) enter(c.via);
    const row = { w, from: c.from || c.first || '', rank: 9999, rule: c.rule || null };
    const inner = c.via && !c.prefix ? c.via.w : c.from, same = w.slice((c.front || '').length);
    if (c.kind === 'adv') {
      row.pos = 'adv';
      if (c.via && c.via.half) row.m = PL.LEX[c.via.w].m.replace(/,.*/, '');
      else if (c.front) Object.assign(row, { from: PL.LITTLE[same] ? same : inner, m: `not ${PL.LITTLE[same] ? say(same) : adverbSense(inner)}` });
      else Object.assign(row, { m: c.more ? `in ${an(PL.graded(say(c.from), c.most)).replace(/^an? (?=most|\S+est\b)/, 'the ')} way` : adverbSense(c.from), rule: c.more ? 'ADV:comp' : 'ADV:o' });
      row.seg = c.front ? `${c.front}-|${w.slice(c.front.length)}` : c.more ? w.replace(/^naj/, 'naj-|').replace(/i?ej$/, '|-$&') : mine().cut({ w, pos: 'adv', from: c.from, pair: null, cut: '', m: '' }).pieces.map(p => p.replace(/:.*$/, '')).join('|');
      if (c.front) row.says = `${c.says}|${PL.LITTLE[same] ? say(same) : adverbSense(inner)}`;
      PL.newRow(row);
      return (ADVERBS[w] = { lemma: w, pos: 'adv', m: row.m, made: { from: row.from, rule: row.rule, cost: c.cost } });
    }
    let pieces = null;
    const lead = c.front || c.prefix;
    if (c.half) {
      const h = HALF[c.kind][c.half], first = c.front ? c.says : ahead(c.first), one = first === 'one';
      row.m = h.replace(/#/g, first).replace(/(time|year|day|night)s/g, one ? '$1' : '$&');
      pieces = [...(c.front ? [colon(`${c.front}-`, first)] : [colon(c.head.slice(0, -1), first), '-o-']), colon(c.half, h.replace(/^(in )?#[- ]/, '').replace(/,.*/, ''))];
      row.rule = c.rule;
    } else if (c.kind === 'front' || (c.front && c.via)) {
      const kind = c.kind === 'front' ? (c.part ? (c.part === 'vn' ? 'noun' : 'adj') : mine().kindOf(c.from)) : POS[c.kind];
      row.from = inner;
      row.m = c.head ? `${c.first ? ahead(c.first) : '…'}${/^(jasn|ciemn)[yo]$/.test(c.first) && !c.part ? ' ' : '-'}${c.part ? (c.part === 'pp' ? done : ing)(say(c.of)) : say(inner)}` : frontSense(c, inner, kind);
      const rest = c.part ? [colon(c.from, (c.part === 'pp' ? done : ing)(say(c.of)))] : piecesOf(inner);
      pieces = c.head ? [colon(c.head.slice(0, -1), c.first ? ahead(c.first) : ''), '-o-', ...rest] : [colon(`${c.front}-`, c.says), ...rest];
    } else {
      const base = c.from, { pieces: ps, rule } = mine().cut({ w, pos: POS[c.kind], sort: c.sort, from: base, pair: null, cut: lead ? `:${PL.AFFIX[`${lead}-`] || ''}` : '', m: '' });
      pieces = ps;
      if (c.kind === 'v') {
        const again = /[yi]wać$/.test(c.suffix), g = say(base);
        row.m = again ? `to ${c.prefix ? `${g} (${PL.AFFIX[`${c.prefix}-`]})` : g}` : mine().kindOf(base) === 'adj' ? `to make ${g}` : `to “${g}”`;
        row.rule = again ? (c.prefix ? `PFX:${PL.stampOf(`${c.prefix}-`)}` : 'ASP:ipf') : 'VRB:ować';
      } else {
        row.m = (c.kind === 'n' ? nounSense : adjSense)(c);
        row.rule = mine().ruleFor(POS[c.kind], c.suffix, { m: row.m, from: base, sort: c.sort }) || rule;      // -ka: a little one, or a woman
        if (row.rule) pieces = pieces.map((p, i) => (i && i === pieces.length - 1 ? p.replace(/:.*$/, '') : p));      // which says what the suffix says
      }
    }
    Object.assign(row, { seg: pieces.length > 1 ? pieces.map(p => p.replace(/:.*$/, '')).join('|') : null, says: pieces.map(p => (/:/.test(p) ? p.replace(/^[^:]*:/, '') : '')).join('|'), pos: { n: 'n', v: 'v', a: 'adj' }[c.kind] || (c.part ? (c.part === 'vn' ? 'n' : 'adj') : { noun: 'n', verb: 'v' }[PL.LEX[c.of].pos] || 'adj') });
    if (c.p) row.p = c.p;
    PL.newRow(row);
    if (c.p) PL.tableOf(row); else borrowed(c, row.m);
    return Object.assign(PL.LEX[w], { made: { from: row.from, rule: row.rule, cost: c.cost }, row });
  }
  // podkopać: a known verb with a prefix the dictionary does not have on it. The reader finds these by itself; this gives one its table.
  function prefixedVerb({ word, prefix, base, asp }) {
    const old = PL.LEX[word];
    if (old) return old.made ? old : null;
    const says = PL.AFFIX[`${prefix}-`] || '', m = `to ${say(base)}${says ? ` (${says})` : ''}`, inner = piecesOf(base);
    PL.verb(word, { from: [prefix, base], asp, m, extra: true });
    PL.resolveDerived(word, 0);
    const row = { w: word, from: base, m, pos: 'v', rank: 9999, rule: `PFX:${PL.stampOf(`${prefix}-`)}`, seg: [`${prefix}-`, ...inner.map(p => p.replace(/:.*$/, ''))].join('|'), says: [says, ...inner.map(p => (/:/.test(p) ? p.replace(/^[^:]*:/, '') : ''))].join('|') };
    PL.newRow(row);
    return Object.assign(PL.LEX[word], { made: { from: base, rule: row.rule, cost: 0 }, row });
  }

  // Some of its Polish letters are there, others are not: ksiażka. (With none of them, the reader has found the word already.)
  const MARKED = { a: 'aą', c: 'cć', e: 'eę', l: 'lł', n: 'nń', o: 'oó', s: 'sś', z: 'zźż', ą: 'ąa', ć: 'ćc', ę: 'ęe', ł: 'łl', ń: 'ńn', ó: 'óo', ś: 'śs', ź: 'źżz', ż: 'żźz' };
  function marked(w) {
    let all = [['', 0]];      // up to three letters may be wrong. A mark is left out sooner than put in: pięc is pięć, and hardly piec
    const cost = (c, ch) => (c === ch ? 0 : c === PL.stripDiacritics(ch) ? 1.1 : 1);
    for (const ch of PL.norm(w)) all = all.flatMap(([t, n]) => [...(MARKED[ch] || ch)].filter(c => c === ch || n < 2.5).map(c => [t + c, n + cost(c, ch)]));
    return all.sort((a, b) => a[1] - b[1]).map(([t]) => t).slice(1).filter(t => PL.sayable(t) || PL.LITTLE[t] || PL.MEMBER[t]).slice(0, 2);
  }

  // The best ways to take an unknown word, three at most (głupka: głupek, głupka), as entries with tables; `made` is how each came
  // about. Which of them it is, the sentence decides. name: it has a capital letter in the middle of a sentence. Then it is a name,
  // unless it is somebody from somewhere.
  function madeOf(form, name) {
    if (marked(form).length) return [];
    let found = derive(form);
    if (name) found = found.filter(c => OF_PLACES.test(c.suffix || '') && c.kind === 'n' && /^\p{Lu}/u.test(c.from)).map(c => ({ ...c, w: c.w[0].toUpperCase() + c.w.slice(1) }));
    return found.filter((c, i) => c.cost < found[0].cost + 0.3 && found.findIndex(d => d.w === c.w) === i).slice(0, 3).map(enter).filter(Boolean);
  }

  Object.assign(PL, { cutter, derive, madeOf, prefixedVerb, marked });
})();
