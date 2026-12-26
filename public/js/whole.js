/* ═══════════════════════════════════════════════════════════════
   whole.js — A card as a whole sentence to write

   The card shows the English, the learner writes the Polish, and
   PL.judge() compares it with ours word by word. This file draws what
   the learner gets to see of that:

     Whole.words(card)     the words needed, in their dictionary form, each with all its forms
     Whole.marked(judged)  the learner's sentence with the places to look at, and a nudge for each
     Whole.maybe(judged)   other words than ours: what they mean
     Whole.yours(judged)   once ours is on the table: how the learner's differs
     Whole.last(judged)    … and the last try of one who gave up
     Whole.open(judged, english)   our sentence, taken apart

   Depends on: PL, UI
   Exports: Whole (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Whole = (() => {
  'use strict';

  const { esc, md } = PL;
  const bare = w => (w || '').replace(/ się$/, '');
  const AT_ONCE = 3;      // nudges: more than that nobody reads

  /* ── The words, as a dictionary has them ── */

  // The card's own word stays as open as on its ordinary card: the cue, not the word itself.
  function wordsOf(it) {
    const text = PL.analyze(it.pre + it.a + it.post), rows = [];
    let at = 0, asked = false;
    text.tokens.forEach(x => {
      const from = at;
      at += x.t.length;
      if (!x.readings) return;
      if (from < it.pre.length + it.a.length && at > it.pre.length) {
        if (!asked) rows.push(it.like ? { names: [''], like: it.like } : { names: it.cue.split(' / '), family: it.nest != null && bare(it.cue) !== bare(it.lemma) });
        asked = true;
        return;
      }
      const r = x.readings[0];
      if (PL.norm(x.t) === 'się') { if (!text.tokens.some(y => y.sie)) rows.push({ names: ['się'], m: r.m }); return; }
      rows.push({ names: [r.word && !r.fixed ? bare(r.word) + (x.sie ? ' się' : '') : PL.norm(x.t)], m: r.kind === 'prep' ? r.m : r.m || PL.glossOf(r.word) });
    });
    return rows.filter((r, i) => rows.findIndex(o => o.names[0] === r.names[0]) === i);
  }

  const tableOf = w => PL.openWord(bare(w));
  function words(it) {
    return `<ul class="wordlist">${wordsOf(it).map(({ names, m, family, like }) => {
      if (like) return `<li><span class="soft">${PL.md(like)}</span></li>`;
      const L = names.map(tableOf).filter(Boolean), means = m || (L[0] && L[0].m) || PL.glossOf(names[0]) || '';
      const line = `<span class="pl" lang="pl">${names.map(n => esc(UI.cite(n))).join(' / ')}</span> <span class="soft">${esc(PL.brief(means))}${family ? '; a word of its family is needed' : ''}</span>`;
      return `<li>${L.length ? `<details data-words="${esc(names.join('/'))}"><summary>${line}</summary></details>` : line}</li>`;
    }).join('')}</ul>`;
  }

  // The tables are drawn when they are opened.
  document.addEventListener('toggle', e => {
    const names = e.target.dataset && e.target.dataset.words;
    if (!names || !e.target.open || e.target.children.length > 1) return;
    e.target.insertAdjacentHTML('beforeend', names.split('/').map(tableOf).filter(Boolean).map((L, i, all) => (all.length > 1 ? `<h3>${UI.link(L.lemma, UI.lemmaWord(L))}</h3>` : '') + UI.compact(L)).join(''));
  }, true);

  /* ── The learner's sentence ── */

  function mine(j) {
    const lacks = k => j.diffs.filter(d => d.kind === 'missing' && d.wrong && d.at === k).map(() => '<i class="lacks" role="img" aria-label="a word is missing here"></i> ').join('');
    let i = -1;
    const text = j.mine.tokens.map(x => {
      if (!x.readings) return esc(x.t);
      i++;
      const d = j.diffs.find(e => e.x === x && e.wrong !== false);
      return lacks(i) + (d ? `<mark${d.wrong ? '' : ' class="maybe"'}>${esc(x.t)}</mark>` : esc(x.t));
    }).join('');
    const end = lacks(i + 1);
    return `<p class="mine" lang="pl">${text}${end ? ` ${end}` : ''}</p>`;
  }

  // The nudge says which word it is about, unless it names it anyway.
  const line = d => `<li>${d.x && !d.hint.includes(`*${d.x.t}*`) && !d.hint.includes(`*${UI.cap(d.x.t)}*`) ? `<b class="pl" lang="pl">${esc(d.x.t)}</b> ` : ''}${md(d.hint)}</li>`;
  const list = ds => (ds.length ? `<ul class="diffs">${ds.map(line).join('')}</ul>` : '');

  function marked(j) {
    const wrong = j.diffs.filter(d => d.wrong && d.hint), more = wrong.length - AT_ONCE;
    return `${mine(j)}${list(wrong.slice(0, AT_ONCE))}${more > 0 ? `<p class="soft">And ${more === 1 ? 'one more thing' : `${more} more things`} after that.</p>` : ''}`;
  }

  const maybe = j => mine(j) + list(j.diffs.filter(d => d.wrong === null));

  function yours(j) {
    const notes = j.diffs.filter(d => !d.wrong && d.hint);
    return notes.length ? `<p>Yours: <span class="pl" lang="pl">${esc(j.mine.tokens.map(x => x.t).join('').trim())}</span></p>${list(notes)}` : '';
  }

  const last = j => `<p>Your last try:</p>${mine(j)}${list(j.diffs.filter(d => d.hint && d.wrong !== false))}`;

  /* ── Ours, taken apart ── */

  const open = (j, said) => `<div class="reading">${j.ours.tokens.map(x => (!x.readings ? `<span class="gap-text">${esc(x.t)}</span>`
    : `<a class="tok${j.blank.includes(x) ? ' here' : ''}" href="${UI.wordHref(x.readings[0].word || x.t)}">${UI.read(x, said)}</a>`)).join('')}</div>`;

  return { words, marked, maybe, yours, last, open };
})();
