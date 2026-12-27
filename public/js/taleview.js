/* ═══════════════════════════════════════════════════════════════
   taleview.js — The stories: a list, and one story at a time

   A story stands there whole, only its prefixes are missing. The
   learner puts them back, stamp by stamp (or types them); what the
   line says in English stands beside it. Above the story runs its
   border: one place for each gap, and every prefix found prints its
   stamp there, so that each story leaves a pattern of its own.

   As with the cards, nothing moves on by itself, and another prefix
   that makes sense is no mistake: the story then keeps that word.
   A gap whose word has a card “Which prefix?” counts as that card.

   Depends on: PL (tale.js), SRS, Stamps, UI
   Exports: Tales (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Tales = (() => {
  'use strict';

  const { esc, md, norm } = PL;
  const $ = id => document.getElementById(`tale-${id}`);
  const pl = t => `<span class="pl" lang="pl">${esc(t)}</span>`;
  const hasKeys = () => matchMedia('(pointer: fine)').matches;      // a mouse, so there is a keyboard too

  let T = null;           // the story on the page, see PL.tale
  let got = [];           // what became of each gap, see SRS.told
  let cur = null;         // the gap being asked: { g, state: 'ask' | 'done', misses, used: {hint: true}, near, off: [wrong stamps], few }
  let onAnswer = () => {};

  const own = g => (got[g.i] || '').split(':')[1] || '';      // the prefix the learner chose instead of ours
  const shape = g => PL.wordWith(g, own(g));
  const stampOf = g => (g.other ? aspectOf(g.word) : own(g) ? PL.stampOf(`${own(g)}-`) : g.stamp);
  const aspectOf = w => (!/^będ/i.test(w) && pairOf(w).asp === 'pf' ? 'pf' : 'ipf');
  const pairOf = w => { const r = PL.analyze(w).tokens[0].readings[0]; return PL.lexOf(r.word) || {}; };

  /* ── The list ── */

  const about = t => `${pl(UI.cite(t.root))}, ${esc(PL.gloss1(PL.glossOf(t.root) || PL.NEST[t.nest].gloss))}`;

  function drawList(el) {
    const shelves = [...new Set(PL.TALES.map(t => t.shelf))];
    el.innerHTML = `
      <h1>Stories</h1>
      <p class="lead">Short texts, most of them built on one word. Its prefixes have been taken out. Put them back, and see how far one word can go. The last four ask for the aspect instead.</p>
      ${shelves.map(s => `<section class="sense"><h2>${esc(s)}</h2><ul class="tales">${PL.TALES.filter(t => t.shelf === s).map(entry).join('')}</ul></section>`).join('')}`;
  }

  // The border of a story that is finished.
  function printed(t, g) {
    const marks = t.lines.flatMap(([s]) => s.match(/\{[^}]*\}/g) || []).map((s, i) => {
      const own = g[i].split(':')[1];
      return t.root ? PL.stampOf(`${own || s.slice(1, s.indexOf('-')).toLowerCase()}-`) : aspectOf(s.slice(1, s.indexOf('/')));
    });
    return `<p class="border${t.root ? '' : ' two'}" aria-hidden="true">${marks.map(k => `<i>${Stamps.svg(k)}</i>`).join('')}</p>`;
  }

  // The number of gaps can be counted without looking a single word up.
  const gapsIn = t => t.lines.reduce((n, [s]) => n + (s.match(/\{/g) || []).length, 0);
  function entry(t) {
    const { got: g, n } = SRS.told(t.id), all = gapsIn(t), found = g.filter(Boolean).length;
    const how = found && found < all ? `${found} of ${all} gaps` : `${all} gaps${n && !found ? ', told before' : ''}`;
    return `<li><a href="#stories/${t.id}"><b lang="pl">${esc(t.t)}</b> <span>${esc(t.en)}</span></a>
      <p class="soft">${t.root ? `${about(t)}. ` : ''}${how}.</p>${found === all ? printed(t, g) : ''}</li>`;
  }

  /* ── One story ── */

  function drawTale(el, id) {
    T = PL.tale(id);
    got = SRS.told(id).got.slice();
    cur = null;
    el.innerHTML = `
      <p class="up-link"><a href="#stories">All stories</a></p>
      <header class="tale-head"><h1 lang="pl">${esc(T.t)}</h1>
        <p class="lead">${esc(T.en)}. ${T.aspect ? 'Every gap is a choice between a verb and its partner: done, or going on?' : `Every gap is a prefix, and the word behind it always has the same root: ${about(T)}.`}</p></header>
      <p class="border${T.aspect ? ' two' : ''}" id="tale-border" aria-hidden="true"></p>
      <div class="desk telling"><article class="tale" id="tale-text" lang="pl"></article><aside class="margin bench" id="tale-bench" aria-label="The gap"></aside></div>`;
    $('text').addEventListener('click', tapped);
    $('text').addEventListener('keydown', e => { if (e.target.matches('[role=button]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.target.click(); } });
    const first = T.gaps.find(g => !got[g.i]);
    if (first) ask(first, true); else ending(true);
  }

  // Redrawn as a whole after every step: it is short, and nothing in it is being typed except the gap itself.
  function drawText() {
    $('text').innerHTML = T.paras.map(p => `<p${p[0].says ? ' class="speaks"' : ''}>${p.map(line).join(' ')}</p>`).join('');
    $('border').innerHTML = T.gaps.map(g => `<i${cur && cur.g === g ? ' class="now"' : ''}>${got[g.i] ? Stamps.svg(stampOf(g)) : ''}</i>`).join('');
  }

  function line(l) {
    let at = 0;
    const html = l.parts.map(p => { const from = at; at += (p.word || p).length; return p.word ? gap(p) : between(l, from, at); }).join('');
    return `<span class="ln${cur && cur.g.line === l ? ' now' : ''}" data-l="${l.i}">${html}</span>`;
  }

  // The text between two gaps. Each of its words can be tapped.
  function between(l, from, to) {
    let at = 0;
    return l.res.tokens.map((x, i) => {
      const start = at, end = at += x.t.length + (x.dot || '').length;
      if (end <= from || start >= to) return '';
      return x.readings ? `<span class="rw" data-x="${i}">${esc(l.text.slice(start, end))}</span>` : esc(l.text.slice(Math.max(start, from), Math.min(end, to)));
    }).join('');
  }

  function gap(g) {
    if (got[g.i]) {
      const { word } = shape(g), p = (own(g) || g.a || '').length;
      return `<span class="put" role="button" tabindex="0" data-g="${g.i}">${p ? `<span class="pfx">${esc(word.slice(0, p))}</span>${esc(word.slice(p))}` : esc(word)}</span>`;
    }
    const now = cur && cur.g === g && cur.state === 'ask';
    if (g.other) return `<span class="hole two${now ? ' now' : ''}" role="button" tabindex="0" data-g="${g.i}" aria-label="gap ${g.i + 1}"><i></i>\u2060</span>`;
    return now ? `<span class="hole now"><input id="tale-which" type="text" ${hasKeys() ? '' : 'inputmode="none" '}autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Which prefix?">${esc(g.rest)}</span>`
      : `<span class="hole" role="button" tabindex="0" data-g="${g.i}" aria-label="gap ${g.i + 1}: …${esc(g.rest)}"><i></i>${esc(g.rest)}</span>`;
  }

  function tapped(e) {
    const g = e.target.closest('[data-g]'), w = e.target.closest('.rw');
    if (g) {
      const it = T.gaps[+g.dataset.g];
      if (got[it.i]) look(it.line, { res: it.line.res, ...shape(it) }); else if (!cur || cur.g !== it) ask(it);
    } else if (w) {
      const l = T.lines[+w.closest('.ln').dataset.l];
      look(l, { x: l.res.tokens[+w.dataset.x], res: l.res, line: l });
    }
  }

  /* ── Beside the story ── */

  // quiet: the story has just been opened, so it stays where it is.
  function ask(g, quiet) {
    cur = { g, state: 'ask', misses: 0, used: {}, near: false, off: [], few: null, picks: g.other ? PL.shuffle([g.word, g.other]) : null };
    drawText();
    drawBench();
    if (!quiet) keepInView(document.querySelector('.hole.now'));
    if ($('which')) {
      Input.attach($('which'));
      if (hasKeys()) $('which').focus({ preventScroll: true });
    }
  }

  // On a narrow screen the bench lies over the foot of the story: the word it speaks of has to stay above it.
  function keepInView(el) {
    const bench = $('bench').getBoundingClientRect(), r = el.getBoundingClientRect();
    const foot = (bench.left < r.right ? Math.min(bench.top, innerHeight) : innerHeight) - 14;
    const by = r.bottom > foot ? r.bottom - foot : r.top < 14 ? r.top - 90 : 0;
    if (by) scrollBy({ top: by, behavior: 'smooth' });
  }

  const said = l => `<p class="means">${esc(l.en)}</p>`;

  function drawBench() {
    const { g } = cur;
    $('bench').innerHTML = `${said(g.line)}
      ${g.other ? `<div class="picks two" id="tale-picks">${cur.picks.map((w, i) => `<button class="pick" type="button" data-i="${i}"><kbd>${i + 1}</kbd><span class="pl" lang="pl">${esc(w)}</span></button>`).join('')}</div>`
    : `<div class="picks stamps" id="tale-picks">${stamps()}</div>`}
      <div class="say" id="tale-say" aria-live="polite"></div>
      <div id="tale-hints"></div>`;
    $('picks').onclick = e => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      if (g.other) choose(+b.dataset.i); else press(b.dataset.k);
    };
    drawHints();
  }

  const stamps = () => (cur.few || Stamps.ORDER).map(k => `<button class="stamp-key" type="button" data-k="${k}"${cur.off.includes(k) ? ' disabled' : ''}>${Stamps.svg(k)}<span lang="pl">${PL.PREFIX_FAMILY[k][0]}-</span></button>`).join('');

  const say = (verdict, html) => { $('say').innerHTML = `<b lang="pl">${verdict}</b> ${html}`; };

  function shake(el) {
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
  }

  /* ── Checking ── */

  const meansLine = (w, m) => `${UI.link(w)} is ‘${esc(PL.brief(m))}’.`;

  // A stamp was pressed, or its prefix typed.
  function press(key) {
    const { g } = cur, x = PL.withStamp(g, key);
    if (x && x.right) { finish(); return; }
    if (x && x.also) { finish(x.also); return; }
    if (!cur.misses && g.card) SRS.slip(g.card, PL.PREFIX_FAMILY[key][0]);
    cur.misses++;
    cur.off.push(key);
    $('picks').innerHTML = stamps();
    say('Jeszcze raz.', x ? meansLine(x.w, x.m) : `<span class="pfx pl" lang="pl">${PL.PREFIX_FAMILY[key][0]}-</span>: ${md(UI.ruleSense(PL.RULES[`PFX:${key}`]))}.`);
    shake($('picks'));
    if ($('which') && hasKeys()) $('which').select();
  }

  function check(text) {
    const { g } = cur, v = norm(text).replace(/\s*-\s*$/, '');
    if (!v) return;
    if (v === g.a || v === norm(g.word)) { finish(); return; }
    const also = g.also.find(p => v === p || v === p + g.rest);
    if (also) { finish(also); return; }
    const key = PL.stampOf(`${v}-`) || PL.stampOf(v);
    if (key === g.stamp && !cur.near) {
      cur.near = true;
      say('Prawie!', 'The right prefix, but it changes its spelling before this word.');
      $('which').select();
      return;
    }
    if (key && key !== g.stamp) { press(key); return; }
    cur.misses++;
    say('Jeszcze raz.', 'That is not one of the sixteen.');
    shake($('which'));
    $('which').select();
  }

  function choose(i) {
    const { g } = cur;
    if (cur.picks[i] === g.word) { finish(); return; }
    cur.misses++;
    document.querySelector(`#tale-picks [data-i="${i}"]`).disabled = true;
    say('Jeszcze raz.', md(PL.ASPECT_WHY[g.why][0]));
    shake($('picks'));
  }

  /* ── Help ── */

  const helps = m => !!m && !!m.p;
  // The word of a gap as it is in this line: zajść do piekarni, where za- is not “behind”.
  const wordOf = g => PL.inSense(g.member, PL.sensesOf(g)[0]);
  function steps() {
    const { g } = cur, m = wordOf(g);
    if (g.other) return [['look', 'What to look for', 'the question behind it'], ['answer', 'Answer', 'counts as a miss']];
    return [
      helps(m) && ['prefix', 'Prefix', 'what it adds here'],
      m && m.way.length && ['road', 'Literally', 'what the word said at first'],
      ['few', 'Four stamps', 'one of them is right'],
      ['answer', 'Answer', 'counts as a miss'],
    ].filter(Boolean);
  }

  function drawHints() {
    const { g, used } = cur, m = wordOf(g), left = steps().filter(([id]) => !used[id]);
    $('hints').innerHTML = `${used.look ? `<p>${md(PL.ASPECT_WHY[g.why][0])}</p>` : ''}
      ${used.prefix ? `<p>The prefix adds: <span class="pfx">${esc(m.p)}</span>.</p>` : ''}
      ${used.road ? `<p>${UI.cap(UI.way(m))}.</p>` : ''}
      <ul class="ladder">${left.map(([id, name, what]) => `<li><button type="button" data-step="${id}"><b>${name}</b> <span>${what}</span></button></li>`).join('')}</ul>`;
    $('hints').onclick = e => { const b = e.target.closest('[data-step]'); if (b) help(b.dataset.step); };
  }

  function help(step) {
    if (!cur || cur.state !== 'ask' || cur.used[step] || !steps().some(([id]) => id === step)) return;
    if (step === 'answer') { cur.shown = true; finish(); return; }
    cur.used[step] = true;
    if (step === 'few') {
      cur.few = few(cur.g);
      $('picks').classList.add('few');
      $('picks').innerHTML = stamps();
    }
    drawHints();
    if ($('which') && hasKeys()) $('which').focus({ preventScroll: true });
  }

  // The right one and three that make a word here too, in their usual order. None that would do as well.
  function few(g) {
    const word = Object.fromEntries(Stamps.ORDER.map(k => [k, PL.withStamp(g, k)]));
    const others = PL.shuffle(Stamps.ORDER.filter(k => !(word[k] && (word[k].right || word[k].also)) && !cur.off.includes(k))).sort((a, b) => !!word[b] - !!word[a]).slice(0, 3);
    return Stamps.ORDER.filter(k => k === g.stamp || others.includes(k));
  }

  /* ── After the answer ── */

  function finish(p = '') {
    const { g } = cur, result = cur.shown || cur.misses ? 'wrong' : cur.used.few ? 'choice' : Object.keys(cur.used).length ? 'hint' : 'clean';
    got[g.i] = { clean: 'c', hint: 'h', choice: 'h', wrong: 'w' }[result] + (p ? `:${p}` : '');
    cur.state = 'done';
    if (g.card && SRS.met(g.card.rule)) SRS.record(g.card, result);      // a rule nobody has met yet would lose its introduction
    if (g.other && result === 'wrong' && SRS.met('ASP:choice')) SRS.nudge(['ASP:choice']);
    const last = T.gaps.every(x => got[x.i]);
    SRS.tell(T.id, got, last);
    onAnswer();
    drawText();
    const verdict = p ? 'Też dobrze.' : cur.shown ? '' : cur.misses ? 'Udało się!' : result === 'clean' ? 'Dobrze!' : 'Dobrze.';
    $('bench').innerHTML = `${said(g.line)}
      <div class="found"><p class="say verdict">${verdict ? `<b lang="pl">${verdict}</b> ` : ''}${p ? `We had ${pl(g.word)}. The story keeps yours.` : ''}</p>${told({ res: g.line.res, ...shape(g) })}${g.other ? why(g) : ''}</div>
      <p class="ctl"><button class="btn" id="tale-on" type="button">${last ? 'The end' : 'Next'}</button></p>`;
    $('on').addEventListener('click', onward);
    $('on').focus({ preventScroll: true });
    keepInView(document.querySelector(`.put[data-g="${g.i}"]`));
    UI.comeApart($('bench').querySelector('.open'));
  }

  const aspect = L => ({ pf: 'perfective', impf: 'imperfective' }[L.asp] || '');
  function why(g) {
    const other = pairOf(/^będ/i.test(g.other) ? g.other.split(' ')[1] : g.other);
    return `<p>${md(PL.ASPECT_WHY[g.why][1])} <span class="soft">The ${/^będ/i.test(g.other) ? 'imperfective' : aspect(other)} would be ${pl(g.other.toLocaleLowerCase('pl'))}.</span></p>`;
  }

  // rozeszli się → a link to rozejść that says rozejść się.
  const nameOf = x => { const w = x.readings[0].word; return UI.link(w, `<span lang="pl">${esc(PL.unnumbered(w) + (x.sie && !/ się$/.test(w) ? ' się' : ''))}</span>`); };

  // What the story says of one of its words: its pieces, what it means here and elsewhere, the road it has come.
  function told({ x, res, line, member, sense, stamp, other }) {
    if (T.names && T.names[x.t]) return `<p>${pl(x.t)}: ${md(T.names[x.t])}</p>`;
    const r = x.readings[0], L = PL.lexOf(r.word) || {};
    const [here, more] = r.m ? PL.sensesOf({ x, line, sense }) : ['', ''], way = stamp && member && UI.way(PL.inSense(member, here));
    return `<div class="big-word">${UI.apart(PL.readingParts(x, { ...r, m: here }))}</div>
      <p>${r.word ? `${nameOf(x)}, ` : ''}${esc(UI.toDo(r, here))}${L.asp && !stamp && !other ? ` <span class="soft">(${aspect(L)})</span>` : ''}${more ? `<br><span class="soft">Also: ${esc(more)}</span>` : ''}</p>
      ${way ? `<p class="soft">${UI.cap(way)}.</p>` : ''}${UI.inPhrases(res, x).map(p => `<p>${UI.expression(p)}</p>`).join('')}${UI.inFinnish(r.word, !!x.sie)}`;
  }

  // Any word of the story, tapped.
  function look(l, w) {
    const back = cur && cur.state === 'ask' ? cur : null;
    document.querySelectorAll('.tale .here').forEach(b => b.classList.remove('here'));
    $('bench').innerHTML = `${said(l)}<div class="found">${told(w)}</div>
      <p class="ctl"><button class="btn plain" id="tale-on" type="button">${T.gaps.every(g => got[g.i]) ? 'Close' : 'Back to the gap'}</button></p>`;
    $('on').addEventListener('click', () => { if (back) { drawBench(); if ($('which') && hasKeys()) $('which').focus({ preventScroll: true }); } else onward(); });
    $('on').focus({ preventScroll: true });
    UI.comeApart($('bench').querySelector('.open'));
  }

  // The next open gap after this one, or the first; without any, the end.
  function onward() {
    const from = cur ? cur.g.i : -1, open = T.gaps.filter(g => !got[g.i]), next = open.find(g => g.i > from) || open[0];
    if (next) ask(next); else ending();
  }

  function ending(quiet) {
    cur = null;
    drawText();
    const clean = got.filter(r => r[0] === 'c').length, missed = T.gaps.filter(g => got[g.i][0] === 'w');
    const list = PL.TALES, i = list.findIndex(t => t.id === T.id), open = t => SRS.told(t.id).got.filter(Boolean).length < gapsIn(t);
    const next = [...list.slice(i + 1), ...list.slice(0, i)].find(open);
    $('bench').innerHTML = `<h2 lang="pl" tabindex="-1">Koniec</h2>
      <p>${clean === T.gaps.length ? `All ${clean} at the first try and without help.` : `${clean} of ${T.gaps.length} at the first try and without help.`}</p>
      ${missed.length ? `<p>To look at again: ${[...new Set(missed.map(g => nameOf(shape(g).x)))].join(', ')}.</p>` : ''}
      ${next ? `<p class="ctl"><a class="btn" href="#stories/${next.id}">Next: <span lang="pl">${esc(next.t)}</span></a></p>` : ''}
      <p class="ctl"><button class="quiet" id="tale-again" type="button">Once more</button> <button class="quiet" id="tale-apart" type="button">Take it apart</button>${Speech.available ? ' <button class="quiet" id="tale-aloud" type="button">Listen</button>' : ''}</p>
      <details><summary>The whole story in English</summary>${T.paras.map(p => `<p>${p.map(l => esc(l.en)).join(' ')}</p>`).join('')}</details>`;
    $('again').addEventListener('click', () => { got = []; SRS.tell(T.id, got); ask(T.gaps[0]); scrollTo({ top: 0, behavior: 'smooth' }); });
    $('apart').addEventListener('click', () => { try { localStorage.setItem('polski_text', text()); } catch (e) { /* then the reader opens empty */ } location.hash = 'apart'; });
    if ($('aloud')) $('aloud').addEventListener('click', () => Speech.say(text()));
    if (quiet) return;
    $('bench').querySelector('h2').focus({ preventScroll: true });
    $('bench').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  // As it stands now, with the learner's own words in it.
  const text = () => T.paras.map(p => p.map(l => l.parts.map(y => (y.word ? shape(y).word || y.word : y)).join('')).join(' ')).join('\n\n');

  /* ── Keys ── */

  function onKey(e) {
    if (!cur || cur.state !== 'ask' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter' && e.target.id === 'tale-which') { e.preventDefault(); check(e.target.value); return; }
    if (e.key === '?') { const next = steps().find(([id]) => !cur.used[id] && id !== 'answer'); if (next) { e.preventDefault(); help(next[0]); } return; }
    if (cur.picks && /^[12]$/.test(e.key) && $('picks')) { e.preventDefault(); choose(+e.key - 1); }
  }

  function show(el, id) {
    if (id && PL.TALES.some(t => t.id === id)) drawTale(el, id); else { T = cur = null; drawList(el); }
  }

  return { show, onKey, gapsIn, set onAnswer(fn) { onAnswer = fn; } };
})();
