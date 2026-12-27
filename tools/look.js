#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   tools/look.js — Goes through the site in a real browser

     node tools/look.js              cards, pages and stories, on a wide screen and a narrow one
     node tools/look.js cards        only the cards; pages, stories: only those
     node tools/look.js cards PFX    only the rules that begin with PFX

   The tests know what is on a card. They do not know what it looks like:
   for a day the field of every “Build the word” card was four pixels
   wide, and all of them were green. So this draws cards of every rule
   and kind (the first one, and the longest), opens every hint, answers,
   opens every page, and plays every story. It complains about

     errors on the page, and a card that cannot be answered
     a field too narrow to write in, a button too small to hit
     anything that sticks out at the side
     text squeezed into a column of single letters
     marks that should have become letters: *się*, **przy-**, undefined

   What is ugly but legible it does not see. Look at a card yourself.

   Needs Playwright with a Chromium, which this project does not bring
   along: `npm install -g playwright && playwright install chromium`.
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const path = require('path');
const { execSync } = require('child_process');

function browser() {
  const places = ['playwright', () => path.join(execSync('npm root -g').toString().trim(), 'playwright')];
  for (const p of places) { try { return require(typeof p === 'string' ? p : p()).chromium; } catch (e) { /* the next one */ } }
  console.log('This needs Playwright, which is not here. See the top of the file.');
  process.exit(2);
}

const [what = 'all', only = ''] = process.argv.slice(2);
const WIDTHS = [1240, 360], PARTS = 2;      // two pages for each width, side by side
const HOME = `file://${path.join(__dirname, '..', 'public', 'index.html')}`;

/* ── In the page ── */

// Measures what is on the screen. → [complaint, …]
function tools() {
  const shown = el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const own = el => [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join('').trim();
  window.complaints = (root, field) => {
    const out = [], wide = document.documentElement.scrollWidth - innerWidth;
    if (wide > 0) out.push(`something sticks out by ${wide} px`);
    root.querySelectorAll('*').forEach(el => {
      const text = own(el), raw = shown(el) && !/^(TEXTAREA|SCRIPT|STYLE)$/.test(el.tagName) && /\*[^\s*]|[^\s*]\*|\bundefined\b|\bNaN\b|\[object|\$\{/.exec(text.replace(/-\p{L}+\*/gu, ''));      // -e* in a table of endings has a footnote
      if (raw) out.push(`marks in “${text.slice(Math.max(0, raw.index - 20), raw.index + 25)}”`);
      if (text.length < 5 || !shown(el)) return;
      const r = el.getBoundingClientRect(), line = parseFloat(getComputedStyle(el).lineHeight) || 20;
      if (r.width < 22 && r.height > 3 * line) out.push(`“${text.slice(0, 30)}” is squeezed into ${Math.round(r.width)} px`);
    });
    if (field) {
      const r = field.getBoundingClientRect(), least = field.closest('.pfx') ? 80 : 150;
      if (r.width < least || r.height < 20) out.push(`the field is ${Math.round(r.width)} × ${Math.round(r.height)} px`);
    }
    root.querySelectorAll('.btn, .pick, .stamp-key, .ladder button').forEach(b => {
      const r = b.getBoundingClientRect();
      if (r.width < 24 || r.height < 20) out.push(`the button “${b.textContent.trim().slice(0, 20)}” is ${Math.round(r.width)} × ${Math.round(r.height)} px`);
    });
    return [...new Set(out)];
  };
}

// The first card of each rule and kind, the longest one, and one with the whole sentence to write.
function pickCards(only) {
  const text = it => [it.pre, it.a, it.word, it.post, it.tr, it.q].filter(Boolean).join(' ').length, kinds = {};
  PL.ITEMS.filter(it => it.rule.startsWith(only)).forEach(it => { const k = `${it.rule} ${it.type}${it.kin ? ' kin' : ''}${it.ctx ? ' ctx' : ''}`; (kinds[k] = kinds[k] || []).push(it); });
  const out = [];
  Object.values(kinds).forEach(list => {
    const long = list.reduce((a, b) => (text(b) > text(a) ? b : a));
    out.push({ id: list[0].id, isNew: true });
    if (long !== list[0]) out.push({ id: long.id });
    if (PL.canWrite && PL.canWrite(long)) out.push({ id: long.id, whole: true });
  });
  return out;
}

async function lookAtCards(list) {
  const $ = id => document.getElementById(id), out = [], next = SRS.next;
  if (location.hash !== '#practice') { location.hash = '#practice'; await new Promise(r => setTimeout(r, 50)); }
  for (const { id, isNew, whole } of list) {
    const it = PL.ITEMS.find(x => x.id === id), name = `${it.rule} ${it.type}${whole ? ' (whole)' : ''} “${(it.pre !== undefined ? `${it.pre}{${it.a}}${it.post}` : it.word || it.a).replace(/\n/g, ' ')}”`;
    const say = (when, list) => list.forEach(c => out.push(`${name}, ${when}: ${c}`));
    try {
      SRS.next = () => ({ item: it, rule: PL.RULES[it.rule], isNew: !!isNew, level: 0, whole: !!whole });
      Practice.refresh();
      Practice.enter();
      const root = $('view-practice');
      say('at first', window.complaints(root, $('answer')));
      if (!$('stage').textContent.trim() && !$('answer') && !$('picks').textContent.trim()) say('at first', ['nothing on it']);
      for (const step of [...document.querySelectorAll('.ladder button')].map(b => b.dataset.step).filter(s => s !== 'answer' && s !== 'gap')) {
        const b = document.querySelector(`.ladder button[data-step="${step}"]`);
        if (!b) continue;
        b.click();
        say(`with ${step} open`, window.complaints(root, $('answer')));
        if (document.querySelector(`.ladder button[data-step="${step}"]`)) say(step, ['the hint does nothing']);
      }
      const field = $('answer'), right = it.type === 'stamp' ? it.a : whole ? `${it.pre}${it.a}${it.post}` : it.a;
      if (field) { field.value = right; $('check').click(); }
      else {
        const b = [...document.querySelectorAll('.pick')].find((x, i) => x.querySelector('span').innerHTML === PL.md(it.a));
        if (b) b.click(); else say('at the end', ['the answer is not among the choices']);
      }
      if (!$('next')) say('at the end', ['the right answer is not taken']);
      else say('answered', window.complaints(root));
    } catch (e) { say('error', [e.message]); }
    SRS.next = next;
  }
  return out;
}

// Every address of the site, and some hundred words.
function pickPages() {
  const some = (list, n) => list.filter((x, i) => i % Math.ceil(list.length / n) === 0);
  const words = some(Object.keys(PL.LEX).filter(w => !PL.LEX[w].hidden), 60).concat(some(Object.keys(PL.MEMBER), 60), some(Object.keys(PL.LITTLE), 15), Object.keys(PL.KIN).filter((w, i) => i % 40 === 0));
  return ['#practice', '#stories', '#table', '#apart', '#talk', '#rules', '#settings']
    .concat(Object.keys(PL.PREFIX_FAMILY).map(k => `#table/${k}`), PL.NESTS.concat(PL.SIDE_NESTS).map(n => `#table/${n.id}`),
      PL.RULE_LIST.map(r => `#rules/${encodeURIComponent(r.id)}`), [...new Set(words)].map(w => `#apart/${encodeURIComponent(w)}`));
}

async function lookAtPages(list) {
  const out = [];
  for (const hash of list) {
    const name = decodeURIComponent(hash);
    location.hash = hash;
    await new Promise(r => setTimeout(r, 12));
    const view = document.querySelector('.view:not([hidden])');
    if (!view || view.textContent.trim().length < 40) out.push(`${name}: the page is empty`);
    else window.complaints(view).forEach(c => out.push(`${name}: ${c}`));
  }
  return out;
}

// Each story from its first gap to its end: a wrong answer first, then every hint, then the right one.
async function lookAtStories(ids) {
  const out = [], $ = id => document.getElementById(id);
  for (const id of ids) {
    location.hash = `#stories/${id}`;
    for (let i = 0; i < 50 && !(($('view-stories').querySelector('h1') || {}).textContent === PL.TALES.find(t => t.id === id).t); i++) await new Promise(r => setTimeout(r, 20));
    const T = PL.tale(id), say = (g, when, list) => list.forEach(c => out.push(`story ${id}, ${g ? `“${g.word}”` : 'the end'}, ${when}: ${c}`));
    try {
      for (const g of T.gaps) {
        const root = $('view-stories'), keys = () => [...document.querySelectorAll('#tale-picks button')], text = b => b.querySelector('.pl').textContent;
        say(g, 'at first', window.complaints(root));
        const right = b => (g.other ? text(b) === g.word : b.dataset.k === g.stamp), fits = b => !g.other && !!(PL.withStamp(g, b.dataset.k) || {}).also;
        if (g.i % 2) keys().find(b => !right(b) && !fits(b)).click();
        document.querySelectorAll('.ladder button').forEach(b => { if (b.dataset.step !== 'answer') { const x = document.querySelector(`.ladder [data-step="${b.dataset.step}"]`); if (x) x.click(); } });
        say(g, 'with every hint', window.complaints(root));
        keys().find(right).click();
        if (!$('tale-on')) say(g, 'answered', ['the right answer is not taken']);
        say(g, 'answered', window.complaints(root));
        $('tale-on').click();
      }
      say(null, 'then', window.complaints($('view-stories')));
      if (!$('tale-again')) say(null, 'then', ['the story does not end']);
    } catch (e) { say(null, 'error', [e.message]); }
  }
  return out;
}

/* ── From outside ── */

(async () => {
  const b = await browser().launch(), found = [], seen = { cards: 0, pages: 0, stories: 0 }, part = kind => what === 'all' || what === kind;
  await Promise.all(WIDTHS.flatMap(w => Array.from({ length: PARTS }, async (x, nth) => {
    const page = await (await b.newContext({ viewport: { width: w, height: 800 } })).newPage();
    const note = text => found.push(`${w} px  ${text}`);
    page.on('pageerror', e => note(`error on the page: ${e.message} ${((e.stack || '').split('\n')[1] || '').trim()}`));
    page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') note(`console: ${m.text()}`); });
    await page.goto(HOME);
    await page.evaluate(tools);
    const mine = list => list.filter((y, i) => i % PARTS === nth);
    if (part('cards')) {
      const list = mine(await page.evaluate(pickCards, only));
      if (w === WIDTHS[0]) seen.cards += list.length;
      for (let i = 0; i < list.length; i += 60) (await page.evaluate(lookAtCards, list.slice(i, i + 60))).forEach(note);
    }
    if (part('pages')) {
      const list = mine(await page.evaluate(pickPages));
      if (w === WIDTHS[0]) seen.pages += list.length;
      (await page.evaluate(lookAtPages, list)).forEach(note);
    }
    if (part('stories')) {
      const list = mine(await page.evaluate(() => PL.TALES.map(t => t.id)));
      if (w === WIDTHS[0]) seen.stories += list.length;
      (await page.evaluate(lookAtStories, list)).forEach(note);
    }
  })));
  await b.close();
  const all = [...new Set(found)];
  all.slice(0, 60).forEach(x => console.log(x));
  if (all.length > 60) console.log(`… and ${all.length - 60} more`);
  console.log(`${all.length ? '\n' : ''}${['cards', 'pages', 'stories'].filter(k => seen[k]).map(k => `${seen[k]} ${k}`).join(', ')}, at ${WIDTHS.join(' and ')} px. ${all.length ? `${all.length} complaints.` : 'No complaints.'}`);
  process.exitCode = all.length ? 1 : 0;
})();
