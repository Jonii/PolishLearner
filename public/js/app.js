/* ═══════════════════════════════════════════════════════════════
   app.js — Start-up, routes and the header

   Every view has an address, so Back always works:
     #practice   #stories[/story]   #table[/prefix or family]
     #apart[/word]   #talk   #rules[/rule or section]   #settings
   The practice card stays on its page while others are open.

   Depends on: everything else
   ═══════════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const VIEWS = { practice: null, stories: Tales, table: Table, apart: Apart, talk: Talk, rules: Rules, settings: Settings };
  let now = '';

  function route() {
    const [path, ...rest] = decodeURIComponent(location.hash.slice(1)).split('/');
    const view = { progress: 'rules', reference: 'rules' }[path] || (path in VIEWS ? path : 'practice');
    const arg = rest.join('/');
    document.querySelectorAll('.view').forEach(el => { el.hidden = el.id !== `view-${view}`; });
    document.querySelectorAll('nav [data-view]').forEach(a => { if (a.dataset.view === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    fillFrieze();
    const same = now === location.hash;
    now = location.hash;
    if (view === 'practice') { Practice.enter(); return; }
    const el = $(`view-${view}`);
    VIEWS[view].show(el, arg);
    if (!same && !(view === 'rules' && arg)) scrollTo(0, 0);
    const h = el.querySelector('h1');
    document.title = `${h ? h.textContent.trim() : 'Polski'} · Polski`;
  }

  // The band of stamps: each one fills in as its prefix becomes familiar.
  function drawFrieze() {
    $('frieze').innerHTML = Stamps.ORDER.map(k => {
      const name = `${PL.PREFIX_FAMILY[k][0]}-: ${Stamps.SENSE[k]}`;
      return `<a href="#table/${k}" data-k="${k}" title="${name}" aria-label="${name}">${Stamps.svg(k)}</a>`;
    }).join('');
    fillFrieze();
  }
  const fillFrieze = () => $('frieze').childNodes.forEach(a => { a.dataset.l = SRS.level(`PFX:${a.dataset.k}`); });

  function practise(kind, id) {
    SRS.setScope(kind, id);
    Practice.refresh();
    location.hash = 'practice';
  }

  function start() {
    PL.compile();
    if (PL.WARNINGS.length) console.warn(`${PL.WARNINGS.length} content warnings, see tools/check-content.js`, PL.WARNINGS.slice(0, 20));
    SRS.load();
    drawFrieze();
    Practice.init();
    Practice.onAnswer = Tales.onAnswer = fillFrieze;
    Rules.onPractise = Table.onPractise = practise;
    Settings.onChange = Practice.refresh;
    addEventListener('hashchange', route);
    addEventListener('keydown', e => { if (!$('view-practice').hidden) Practice.onKey(e); else if (!$('view-stories').hidden) Tales.onKey(e); });
    route();
  }

  start();
})();
