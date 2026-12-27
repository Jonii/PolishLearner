/* ═══════════════════════════════════════════════════════════════
   table.js — The multiplication table of Polish verbs

   Sixteen prefixes across, the common verbs down. The word in each
   square is predictable; the meaning often is not, so the squares
   hold the meanings, and dots show how far each one has travelled
   from the sum of its parts.
     #table          the whole table
     #table/prze     one prefix: everything it does
     #table/pisac    one family: every word grown from one root
     #table/questions   the other table: kto, ktoś, nikt …; and #table/numbers: dwa, dwanaście, drugi …

   Depends on: PL, SRS, UI, Stamps
   Exports: Table (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Table = (() => {
  'use strict';

  const { esc, md } = PL;
  let onPractise = () => {};

  /* ── What goes where ── */

  // The column of a family word: the prefix its rule is about, else its first one.
  function columnOf(m) {
    const first = m.seg.split('|')[0];
    if (m.pos !== 'v' || !/^[^-].*-$/.test(first)) return null;
    const r = /^PFX:(\w+)$/.exec(m.rules[0] || '');
    return r ? r[1] : PL.stampOf(first, m.rules[0]);
  }

  // One row per verb family, shelf by shelf: { nest, shelf, cells: { prze: [members] } }
  let rows = null;
  function grid() {
    if (rows) return rows;
    rows = PL.SHELVES.flatMap(shelf => shelf.ids.map(id => {
      const nest = PL.NEST[id], cells = {};
      nest.members.forEach(m => { const k = columnOf(m); if (k && Stamps.has(k)) (cells[k] = cells[k] || []).push(m); });
      return { nest, shelf, cells };
    }));
    return rows;
  }

  const short = m => m.s || PL.gloss1(m.m);

  /* ── The whole table ── */

  function show(el, id) {
    if (Stamps.has(id)) { prefixPage(el, id); return; }
    if (PL.NEST[id]) { familyPage(el, PL.NEST[id]); return; }
    if (PL.PATTERNS[id] && PL.PATTERNS[id].kind === 'grid') { gridPage(el, PL.PATTERNS[id]); return; }
    const all = grid(), n = all.reduce((s, r) => s + Object.values(r.cells).flat().length, 0);
    const others = PL.NESTS.filter(x => !x.cue);
    const roots = others.filter(x => x.kind !== 'pattern'), kinds = others.filter(x => x.kind === 'pattern').concat(PL.SIDE_NESTS.filter(SRS.wanted));
    const chips = list => `<ul class="chips">${list.map(x => `<li><a href="#table/${x.id}"><span class="pl" lang="pl">${esc(x.root)}</span> <span class="soft">${esc(x.gloss)}</span></a></li>`).join('')}</ul>`;
    el.innerHTML = `
      <h1>The table</h1>
      <p class="lead">${n} verbs from ${all.length} roots and 16 prefixes. You can work out the word in any square: it is the prefix and the verb. You cannot always work out the meaning, so that is what the squares show. A dot <span class="drift"><i></i></span> is one step away from the literal meaning.</p>
      <p><a href="#table/questions">Question words have a table of their own</a>: <span class="pl" lang="pl">kto, ktoś, nikt, ktokolwiek</span>. So do <a href="#table/numbers">numbers</a>: <span class="pl" lang="pl">dwa, dwanaście, dwadzieścia, drugi</span>.</p>
      <div class="phone-only">
        <h2>By prefix</h2>
        <ul class="stamp-list">${Stamps.ORDER.map(k => `<li><a href="#table/${k}">${Stamps.svg(k)}<b class="pfx pl" lang="pl">${PL.PREFIX_FAMILY[k][0]}-</b><span>${Stamps.SENSE[k]}</span></a></li>`).join('')}</ul>
        <h2>By verb</h2>${PL.SHELVES.map(s => `<h3>${esc(s.t)}</h3>${chips(s.ids.map(id => PL.NEST[id]))}`).join('')}
      </div>
      <p class="wide-only shelves">${PL.SHELVES.map((s, i) => `<a href="#table" data-shelf="${i}">${esc(s.t)}</a>`).join(' ')}</p>
      <div class="matrix"><table>
        <thead><tr><td></td>${Stamps.ORDER.map(k => `<th scope="col"><a href="#table/${k}">${Stamps.svg(k)}<b class="pfx" lang="pl">${PL.PREFIX_FAMILY[k][0]}-</b><span>${Stamps.SENSE[k]}</span></a></th>`).join('')}</tr></thead>
        ${PL.SHELVES.map(s => `<tbody><tr class="shelf"><th scope="rowgroup" colspan="${Stamps.ORDER.length + 1}">${esc(s.t)}</th></tr>
          ${all.filter(r => r.shelf === s).map(({ nest, cells }) => `<tr><th scope="row"><a href="#table/${nest.id}"><b lang="pl">${esc(UI.cite(nest.cue))}</b><span>${esc(nest.gloss)}</span></a></th>
          ${Stamps.ORDER.map(k => `<td>${(cells[k] || []).map(m => `<button type="button" tabindex="-1" data-m="${nest.id}|${m.i}">${UI.drifted(short(m), m)}</button>`).join('')}</td>`).join('')}</tr>`).join('')}</tbody>`).join('')}
      </table></div>
      <div class="dock" id="dock" aria-live="polite"><p class="soft">Point at a square to see its word.</p></div>
      <h2>Families that start from a noun or an adjective</h2>${chips(roots)}
      <h2>Words made the same way</h2>${chips(kinds)}`;
    el.querySelectorAll('[data-shelf]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      el.querySelectorAll('.matrix .shelf')[+a.dataset.shelf].scrollIntoView({ block: 'start', behavior: 'smooth' });
    }));
    wireMatrix(el.querySelector('.matrix'));
  }

  // Pointing, tabbing and arrow keys all pick a square; the word appears below the table.
  function wireMatrix(box) {
    const all = [...box.querySelectorAll('button')], lines = [...box.querySelectorAll('tbody tr:not(.shelf)')];
    let here = null;
    const pick = b => {
      if (!b || b === here) return;
      if (here) { here.classList.remove('here'); here.tabIndex = -1; }
      here = b;
      b.classList.add('here');
      b.tabIndex = 0;
      const [id, i] = b.dataset.m.split('|');
      dock(PL.NEST[id].members[+i]);
    };
    all[0].tabIndex = 0;
    box.addEventListener('pointerover', e => { if (e.pointerType === 'mouse') pick(e.target.closest('button')); });
    box.addEventListener('focusin', e => pick(e.target.closest('button')));
    box.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick(b); if (e.detail > 1 || e.detail === 0) location.hash = UI.wordHref(memberOf(b).w); } });
    box.addEventListener('keydown', e => {
      const step = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[e.key];
      if (!step || !here) return;
      e.preventDefault();
      let td = here.closest('td'), next = null;
      while (td && !next) {
        const tr = lines[lines.indexOf(td.parentElement) + step[1]];
        td = step[1] ? tr && tr.cells[td.cellIndex] : td[step[0] > 0 ? 'nextElementSibling' : 'previousElementSibling'];
        next = td && td.querySelector('button');
      }
      if (next) next.focus();
    });
  }

  const memberOf = b => { const [id, i] = b.dataset.m.split('|'); return PL.NEST[id].members[+i]; };

  function dock(m) {
    const key = columnOf(m);
    document.getElementById('dock').innerHTML = `
      ${key ? Stamps.svg(key) : ''}
      <div class="dock-word">${UI.apart(PL.parts(m.w, { nest: m.nest, member: m.i, lemma: m.w }))}</div>
      <div class="dock-text"><p><b>${esc(m.m)}</b>${m.way.length ? ` <span class="soft">${UI.way(m)}</span>` : ''}</p>
        <p class="soft">${m.ipf ? `Ongoing or repeated: <span class="pl" lang="pl">${esc(m.ipf)}</span>. ` : ''}<a href="${UI.wordHref(m.w)}">All its forms</a></p></div>`;
  }

  /* ── One prefix ── */

  function prefixPage(el, key) {
    const rule = PL.RULES[`PFX:${key}`], shapes = PL.PREFIX_FAMILY[key];
    const list = grid().flatMap(r => r.cells[key] || []);
    // Grouped by what the prefix does in each word, the commonest sense first.
    // A word whose prefix does different things in its different meanings stands under each of them, its note only once.
    const senses = {};
    list.flatMap(m => (m.other ? PL.bySense(m).map(x => (x.p === m.p ? x : { ...x, again: true })) : [m])).forEach(m => { const s = senseIn(m); (senses[s] = senses[s] || []).push(m); });
    const groups = Object.entries(senses).sort((a, b) => b[1].length - a[1].length);
    el.innerHTML = `
      <p class="up-link"><a href="#table">The table</a></p>
      <header class="page-head">${Stamps.svg(key, 'big')}<div><h1><span class="pfx" lang="pl">${shapes.map(s => `${s}-`).join(', ')}</span></h1><p class="lead">${md(UI.ruleSense(rule))}</p></div></header>
      <p class="text">${md(rule.x)}</p>${UI.finnish(rule)}
      <p class="foot"><button class="btn" type="button" data-practise="rule|PFX:${key}">Practise it</button>${UI.level(rule.id)}<span class="soft">${UI.LEVELS[SRS.level(rule.id)]}</span></p>
      ${groups.map(([s, ms]) => `<section class="sense"><h2>${esc(UI.cap(s))}</h2>${entries(ms)}</section>`).join('')}
      ${neighbours(key)}`;
    wire(el);
  }

  // What the prefix stands for in this word.
  function senseIn(m) {
    return m.p || (m.rules[0] === 'ASP:pf' ? 'done' : (PL.wordParts(m)[0] || {}).g || '');
  }

  const neighbours = key => `<nav class="frieze-nav" aria-label="Other prefixes">${Stamps.ORDER.map(k => `<a href="#table/${k}"${k === key ? ' aria-current="page"' : ''}>${Stamps.svg(k)}<span lang="pl">${PL.PREFIX_FAMILY[k][0]}-</span></a>`).join('')}</nav>`;

  /* ── The other table: words that go in rows and columns by themselves ── */

  function gridPage(el, p) {
    const group = PL.GROUPS.find(g => PL.PATTERNS[g.pattern] === p);
    el.innerHTML = `
      <p class="up-link"><a href="#table">The table of verbs</a></p>
      <h1>${md(p.t)}</h1>
      ${group && group.intro ? `<p class="lead">${md(group.intro)}</p>` : ''}
      ${UI.pattern(p).replace(/^<h2>.*?<\/h2>/, '')}
      ${group ? `<p class="foot"><button class="btn" type="button" data-practise="group|${esc(group.id)}">Practise these</button></p>` : ''}`;
    wire(el);
  }

  /* ── One family ── */

  function familyPage(el, nest) {
    const verbs = nest.members.filter(m => m.pos === 'v'), rest = nest.members.filter(m => m.pos !== 'v');
    const both = verbs.length && rest.length && nest.cue;
    const list = grid(), i = list.findIndex(r => r.nest === nest), titles = [...new Set(nest.members.map(m => m.title))].filter(Boolean);
    const tales = PL.TALES.filter(t => t.nest === nest.id);
    el.innerHTML = `
      <p class="up-link"><a href="#table">The table</a></p>
      <header class="page-head"><div><h1><span lang="pl">${esc(nest.root)}</span></h1><p class="lead">${esc(nest.gloss)}</p></div></header>
      ${nest.intro ? `<p class="text">${md(nest.intro)}</p>` : ''}
      ${tales.length ? `<p>${tales.length > 1 ? 'Stories' : 'A story'} with these words: ${tales.map(t => `<a href="#stories/${t.id}"><span class="pl" lang="pl">${esc(t.t)}</span></a>`).join(', ')}</p>` : ''}
      ${titles.length ? titles.map(t => `<section class="sense"><h2>${md(t)}</h2>${entries(nest.members.filter(m => m.title === t))}</section>`).join('')
    : both ? `<section class="sense"><h2>Verbs</h2>${entries(verbs)}</section><section class="sense"><h2>And what grew from them</h2>${entries(rest)}</section>` : entries(nest.members)}
      ${i >= 0 ? `<p class="foot">${[list[i - 1], list[i + 1]].filter(Boolean).map(r => `<a href="#table/${r.nest.id}"><span class="pl" lang="pl">${esc(UI.cite(r.nest.cue))}</span> ${esc(r.nest.gloss)}</a>`).join('')}</p>` : ''}`;
    wire(el);
  }

  // Dictionary entries: the word, what it means, what its parts add up to, and how it got from there.
  function entries(list) {
    return `<ul class="entries">${list.map(m => {
      const sum = PL.wordParts(m).filter(p => p.g && p.r !== 'end').map(p => `<span class="${p.r}">${esc(p.g)}</span>`);
      const from = [sum.length > 1 ? sum.join(' + ') : '', UI.way(m)].filter(Boolean).join(', '), fi = m.fi || m.again ? '' : UI.inFinnish(m.w, / się$/.test(m.w));
      return `<li><p class="head">${UI.link(m.w, UI.member(m))}${m.ipf || m.pf ? `<span class="soft pl" lang="pl">, ${esc(m.ipf || m.pf)}</span>` : ''}</p>
        <div><p>${m.fi ? `${md(UI.inOneWord(m))}: ` : ''}${UI.drifted(m.m, m)}</p>${from ? `<p class="sum">${from}</p>` : ''}${fi}${m.n && !m.again ? `<p class="how">${md(m.n)}</p>` : ''}</div></li>`;
    }).join('')}</ul>`;
  }

  function wire(el) {
    el.onclick = e => {
      const b = e.target.closest('[data-practise]');
      if (b) { const [kind, id] = b.dataset.practise.split('|'); onPractise(kind, id); }
    };
  }

  return { show, columnOf, grid, set onPractise(fn) { onPractise = fn; } };
})();
