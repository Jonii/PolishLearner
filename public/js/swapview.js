/* ═══════════════════════════════════════════════════════════════
   swapview.js — The list of other prefixes beside a verb

     Swaps.section(result, x)    the part of the margin about them ('' if there are none)

   A row is the learner's own sentence with another verb in it, where the
   rules can vouch for that, or else the form alone. What stayed as it
   was is grey, so that the prefix stands out, and with it whatever had
   to change because of it: do domu, z domu, przez dom. Behind the row:
   the reason, an example where the verb is at home, the way to its page.

   With a key, Claude puts all of them into the sentence at once, and
   writes another one for those that make no sense in it.

   Depends on: PL (swap.js), UI, Claude, Tutor, Ask
   Exports: Swaps (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Swaps = (() => {
  'use strict';

  const { esc, md, norm } = PL;
  const SHOWN = 5;

  /* ── A row ── */

  // Of a long sentence only the clause around the verb.
  const tail = t => { const c = t.lastIndexOf(', ') + 2, s = c > 1 ? t.slice(c) : t; return s.length > 26 ? `… ${s.slice(s.indexOf(' ', s.length - 16) + 1)}` : c > 1 ? `… ${s}` : s; };
  const head = t => { const c = t.search(/[,;:] /), s = c >= 0 ? t.slice(0, c) : t; return s.length > 26 ? `${s.slice(0, Math.max(s.lastIndexOf(' ', 18), 8))} …` : c >= 0 ? `${s} …` : s; };
  function around(said) {
    const at = said.map((p, i) => (p.verb || p.now ? i : -1)).filter(i => i >= 0), first = at[0], last = at[at.length - 1];
    return said.map((p, i) => (i < first ? { ...p, t: tail(p.t) } : i > last ? { ...p, t: head(p.t) } : p));
  }

  const inColours = (x, word) => UI.word(PL.readingParts(x, x.readings.find(r => (r.word || '').replace(/ się$/, '') === word)));
  const line = (said, x, word) => around(said).map(p => (p.verb ? inColours(x, word) : p.now ? `<b>${esc(p.t)}</b>` : esc(p.t))).join('');
  const form = s => UI.word(PL.parts(s.t, { lemma: PL.LEX[s.word] ? s.word : s.name, key: s.key }));

  // An example from the cards, if there is one: podrobić belongs to signatures, not to dinners.
  function example(s) {
    const it = PL.ITEMS.find(y => y.type === 'cloze' && (y.lemma === s.word || y.lemma === s.name) && y.tr && !y.pre.includes('\n'));
    return it ? `<p><span class="pl" lang="pl">${UI.sentence(it, UI.word(PL.cardParts(it)))}</span> <span class="soft">${esc(it.tr)}</span></p>` : '';
  }

  const row = ({ s, n, by }) => `<details class="swap"><summary><span class="pl" lang="pl">${by ? line(by.said, by.x, s.word) : n ? line(n.said, n.x, s.word) : form(s)}</span>
      <span class="soft">${by ? `${esc(by.en)}${by.fits ? '' : ' (this one needs another sentence)'}` : esc(s.m)}</span></summary>
    ${n && n.why ? `<p>${md(n.why)}.</p>` : ''}${by && by.does ? `<p>${md(by.does)}</p>` : s.does && !(n && /-\*, /.test(n.why)) ? `<p>Here <b class="pfx pl" lang="pl">${esc(s.prefix)}-</b> says “${esc(s.does)}”.</p>` : ''}
    ${by ? '' : example(s)}<p><a href="${UI.wordHref(s.word)}">Everything about <span lang="pl">${esc(s.word)}</span></a></p></details>`;

  /* ── The section ── */

  const about = (res, x) => { const { pre, post } = PL.sentenceAt(res, x); return `${pre}[${x.t}]${post}`; };

  function lead(x, list) {
    if (!list[0].s.from && list.every(r => r.s.asp === 'pf')) return `A prefix makes one finished act of it${/^pres/.test(x.readings[0].key) ? ', and so this form speaks of the future' : ''}.`;
    return list.some(r => r.n && / goes with /.test(r.n.why)) ? '<a href="#rules/ROAD%3Ago">The prefix also picks the preposition.</a>' : 'The same form, and what it means then.';
  }

  function rows(res, x) {
    const list = PL.swaps(res, x).map(s => ({ s, n: PL.swapped(res, x, s) })), answer = list.length ? Ask.recall('swap', about(res, x)) : null;
    if (!answer) return { list: [...list.filter(r => r.n), ...list.filter(r => !r.n)] };
    const said = Tutor.swap(res, x, list.map(r => r.s)).clean(answer.raw);
    return { list: list.map(r => ({ ...r, by: said.find(d => d.word === r.s.word) })), answer };
  }

  const waiting = new Map();      // what the buttons on the page are about
  let last = 0;

  function inside(res, x) {
    const { list, answer } = rows(res, x), shown = list.slice(0, SHOWN), more = list.slice(SHOWN);
    if (!list.length) return '';
    if (!answer && Claude.ready()) waiting.set(String(++last), [res, x]);
    const all = `${shown.map(row).join('')}${more.length ? `<details class="more"><summary>${more.length} more</summary>${more.map(row).join('')}</details>` : ''}`;
    return `<h2>${list[0].s.from ? 'With another prefix' : 'With a prefix'}</h2>
      <p class="soft">${lead(x, list)}</p>
      ${answer ? `<div class="said">${all}${Ask.signed(answer)}</div>` : `${all}${Claude.ready() ? `<div><button class="quiet" type="button" data-swap="${last}">See each of them in this sentence, with Claude</button></div>` : ''}`}`;
  }

  const section = (res, x) => { const html = inside(res, x); return html ? `<section class="swaps">${html}</section>` : ''; };

  document.addEventListener('click', async e => {
    const b = e.target.closest && e.target.closest('[data-swap]'), of = b && waiting.get(b.dataset.swap);
    if (!of) return;
    const [res, x] = of, el = b.closest('section'), box = b.parentElement, was = box.innerHTML;
    const answer = await Ask.run(box, Tutor.swap(res, x, PL.swaps(res, x)), { waiting: 'Claude is trying them out', draw: () => {} });
    if (!answer) { if (!box.innerHTML) box.innerHTML = was; return; }
    Ask.remember('swap', about(res, x), answer);
    el.innerHTML = inside(res, x);
  });

  return { section };
})();
