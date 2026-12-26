/* ═══════════════════════════════════════════════════════════════
   ask.js — How asking Claude looks on the page

     Ask.run(box, question, …)   asks, says in `box` that the answer is on its way, then draws it
     Ask.recall / remember       answers already paid for, so that nobody pays twice
     Ask.checked(box)            draws what Claude makes of the learner's own Polish (Tutor.check)
     Ask.fixes(list, text)       the corrections alone, each behind a nudge; with the text they were made in, each can be kept as a card
     Ask.cardButton(card, en)    “Keep it as a card”, for a place put right
     Ask.talk(box, card)         questions and answers about an exercise
     Ask.settings(el)            the key, the model, the monthly limit

   Whatever comes from Claude stands beside a dotted line and is signed:
   the rest of the site has been checked, this has not.

   Depends on: PL, SRS, UI, Claude, Tutor
   Exports: Ask (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Ask = (() => {
  'use strict';

  const { esc, md } = PL;
  const $ = id => document.getElementById(id);
  Tutor.speaksFinnish = () => SRS.state.prefs.finnish;

  /* ── Answers already paid for ── */

  const MEMORY = 'polski_answers', KEEP = 80;

  function kept() { try { return JSON.parse(localStorage.getItem(MEMORY)) || []; } catch (e) { return []; } }
  const same = (kind, about) => x => x.kind === kind && x.about === about;
  const recall = (kind, about) => (kept().find(same(kind, about)) || {}).answer || null;
  function remember(kind, about, answer) {
    const list = [{ kind, about, answer }, ...kept().filter(x => !same(kind, about)(x))].slice(0, KEEP);
    try { localStorage.setItem(MEMORY, JSON.stringify(list)); } catch (e) { /* then it is asked again next time */ }
  }
  function forgetAnswer(kind, about) { try { localStorage.setItem(MEMORY, JSON.stringify(kept().filter(x => !same(kind, about)(x)))); } catch (e) { /* nothing was kept */ } }

  /* ── One question ── */

  const prose = text => text.trim().split(/\n{2,}/).map(p => `<p>${md(p)}</p>`).join('');
  const signed = by => `<p class="signed">${esc(Claude.nameOf(by.model))}, ${Claude.money(by.cost)}. It can be wrong.</p>`;

  // draw(data, by) returns HTML for a checked answer; without it the text is shown as it is being written.
  // Resolves to the answer { raw, model, cost }, or null if nothing came of it.
  async function run(box, q, { waiting = 'Claude is thinking', then = 'Claude is checking', draw } = {}) {
    const stop = new AbortController();
    box.innerHTML = `<div class="said" hidden></div>
      <p class="soft waiting" role="status">${esc(waiting)}<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span> <button class="quiet" type="button">Stop</button></p>`;
    const said = box.firstElementChild, wait = box.lastElementChild;
    wait.querySelector('button').addEventListener('click', () => stop.abort());
    const write = html => { said.hidden = false; said.innerHTML = html; };
    try {
      const a = await Claude.ask({ ...q, signal: stop.signal, onText: q.schema ? null : t => write(prose(t)) });
      const answer = { raw: q.schema ? a.data : a.text, model: a.model, cost: a.cost };
      let made = q.clean ? q.clean(answer.raw) : answer.raw;
      for (let p = q.next && q.next(made); p; p = p.next && p.next(made)) {      // a second question about the first answer
        wait.firstChild.data = then;
        const b = await Claude.ask({ ...p, signal: stop.signal });
        answer.cost += b.cost;
        made = p.clean(b.data);
      }
      wait.remove();
      if (draw) draw(made, answer);
      else write(prose(answer.raw) + signed(answer));
      return answer;
    } catch (e) {
      if (e.name === 'AbortError') box.innerHTML = '';
      else {
        if (!(e instanceof Claude.Trouble)) console.error(e);
        if (e.text) write(prose(e.text));
        wait.innerHTML = esc(e instanceof Claude.Trouble ? e.message : 'Something in Claude’s answer did not fit. Try again.');
      }
      return null;
    }
  }

  /* ── The learner's own Polish, corrected ── */

  // Each place first with a nudge; what should stand there is behind it.
  const bareOf = s => s.replace(/^[„“"(]+|[.,!?;:…”")]+$/g, '') || s;
  const fixes = (list, text) => {
    const pieces = text ? mended(text.match(/\S+/g) || [], list) : [];
    return `<ul class="fixes">${list.map(f => {
      const piece = pieces.find(p => p.of === f), card = piece && PL.cardOfFix(pieces, piece, f.was, f.rule);
      return `<li><details><summary><b class="pl" lang="pl">${esc(bareOf(f.was))}</b> ${md(f.hint)}</summary>
    <p>${f.now ? `<b class="pl" lang="pl">${esc(bareOf(f.now))}</b> ` : 'It goes. '}${md(f.why)}${f.rule ? ` <a href="#rules/${encodeURIComponent(f.rule)}">${md(PL.RULES[f.rule].t)}</a>` : ''}</p>${card ? cardButton({ ...card, by: 'claude' }, f.en) : ''}</details></li>`;
    }).join('')}</ul>`;
  };
  // The text with every correction in its place, in pieces as PL.putRight gives them.
  function mended(words, list) {
    const out = [], say = t => { if (t) out.push({ t: `${t} ` }); };
    let k = 0;
    list.filter(f => f.first >= 0).forEach(f => {
      if (f.first < k) return;      // two corrections of the same words
      say(words.slice(k, f.first).join(' '));
      if (f.now) out.push({ t: f.now, now: true, of: f }, { t: ' ' });
      k = f.last + 1;
    });
    say(words.slice(k).join(' '));
    return out;
  }

  /* ── A mistake put right, kept as a card ── */

  // What the button needs stands in the button, for lists like these are drawn again and again.
  const cardButton = (card, en = '') => `<div class="keep"><button class="quiet" type="button" data-card="${esc(JSON.stringify({ card, en }))}">Keep it as a card</button></div>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-card]');
    if (!b) return;
    const { card, en } = JSON.parse(b.dataset.card);
    Apart.keep(b.parentElement, card, en);
  });

  // For run(box, …, { draw: checked(box) }).
  const checked = (box, cards = true) => (d, by) => {
    const said = box.firstElementChild;
    said.hidden = false;
    said.innerHTML = `${d.fixes.length ? fixes(d.fixes, cards ? d.words.join(' ') : '') : '<p>It is right as it stands.</p>'}${d.says ? `<p>A Pole reads: “${esc(d.says)}”</p>` : ''}${signed(by)}`;
  };

  /* ── Talking about an exercise ── */

  // card: { it, tried }
  function talk(box, card) {
    const before = [];
    const tried = [...new Set((card.tried || []).map(t => t.trim()).filter(Boolean))].slice(-2);
    const ready = [
      ...tried.map(t => [`Why not *${t}*?`, `Why is “${t}” not right here? Or would it be right too?`]),
      ['How could I have known?', 'How could I have found this answer myself? What in the sentence or in the word should I look at first?'],
      ['More examples', 'Give me three more short everyday sentences where the same thing happens, each with its translation, and say in a few words what is the same.'],
    ];
    box.innerHTML = `<div class="answers"></div>
      <form class="asking"><input type="text" aria-label="Your question about this card" placeholder="Ask about this card" autocomplete="off" maxlength="600"><button class="btn" type="submit">Ask</button></form>
      <p class="samples">${ready.map(([t], i) => `<button class="quiet" type="button" data-i="${i}">${md(t)}</button>`).join('')}</p>`;
    const [answers, form, quick] = box.children, input = form.firstElementChild;
    const ask = async (shown, q) => {
      if (box.classList.contains('busy')) return;
      box.classList.add('busy');
      answers.insertAdjacentHTML('beforeend', `<div class="answer"><p class="asked">${md(shown)}</p><div></div></div>`);
      input.value = '';
      const a = await run(answers.lastElementChild.lastElementChild, Tutor.card({ ...card, tried, before }, q));
      box.classList.remove('busy');
      if (a) before.push({ q, a: a.raw });
      else if (!answers.lastElementChild.lastElementChild.innerHTML) answers.lastElementChild.remove();      // stopped
    };
    form.addEventListener('submit', e => { e.preventDefault(); const q = input.value.trim(); if (q) ask(esc(q), q); });
    quick.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { b.hidden = true; ask(...ready[+b.dataset.i]); } });
    input.focus({ preventScroll: true });
    if (box.getBoundingClientRect().bottom > innerHeight) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  /* ── Settings ── */

  function settings(el) {
    const s = Claude.get();
    el.innerHTML = `<h2>Claude</h2>
      <p>With your own key for the Claude API you can have a text translated and its odd words explained, one written for you, or one copied from a photo; <a href="#talk">talk in Polish</a> and have your own Polish corrected; ask about any card, or a word this site does not know; see a sentence with every prefix its verb can take; get new sentences for a rule; and hear what lies behind your mistakes. Everything else works without it.</p>
      ${s.key ? withKey(s) : `<form id="keyForm" class="asking"><input type="password" id="key" aria-label="Your API key" placeholder="sk-ant-…" autocomplete="off" spellcheck="false"><button class="btn" type="submit">Use this key</button></form>
        <p class="soft" id="keySays" role="status"></p>
        <p class="soft">Keys are made in the <a href="https://platform.claude.com/keys/api-keys" target="_blank" rel="noopener">Claude Console</a> and paid for there, a cent or a few for each question. Make one just for this site, with a spending limit of its own: it is kept in this browser as plain text, so anyone who can use this browser can read it.</p>`}
      <p class="soft">What goes to Anthropic, and only when you press a button that says so: the text, the photo, the word or the card you ask about, the answers you tried on it, and what you say in a conversation. When Claude writes something for you, also a few of the rules and words you are practising, and your last wrong answers if you ask what lies behind them${SRS.state.prefs.finnish ? ', and every time that you speak Finnish' : ''}. Anthropic keeps it for up to 30 days and does not train on it.</p>`;
    if (!s.key) { $('keyForm').addEventListener('submit', e => { e.preventDefault(); useKey(el, $('key').value.trim()); }); return; }
    el.querySelectorAll('[name=model]').forEach(r => r.addEventListener('change', () => { Claude.set({ model: r.value }); }));
    $('limit').addEventListener('change', e => { const n = Math.min(1000, Math.max(0, +e.target.value || 0)); e.target.value = n; Claude.set({ limit: n }); });
    $('forgetKey').addEventListener('click', () => { Claude.forget(); settings(el); UI.toast('The key is gone from this browser.'); });
  }

  const withKey = s => `
      ${Object.entries(Claude.MODELS).map(([id, m]) => `<label class="row"><input type="radio" name="model" value="${id}"${s.model === id ? ' checked' : ''}><span><b>${m.name}</b> <span class="soft">${esc(m.what)}</span></span></label>`).join('')}
      <p class="limit"><label for="limit">Stop asking after $</label><input type="number" id="limit" min="0" max="1000" step="1" value="${s.limit}"> a month.
        <span class="soft">${s.asked ? `This month: ${s.asked} question${s.asked === 1 ? '' : 's'}, ${Claude.money(s.spent)}.` : 'Nothing asked this month.'}</span></p>
      <p class="foot"><button class="quiet" type="button" id="forgetKey">Forget the key</button></p>`;

  async function useKey(el, key) {
    const says = $('keySays');
    if (!/^sk-ant-/.test(key)) { says.textContent = 'A key for the Claude API begins with sk-ant-.'; return; }
    says.textContent = 'Checking the key…';
    try {
      await Claude.verify(key, Claude.get().model);
    } catch (e) { says.textContent = e.status === 401 ? 'Claude does not accept this key.' : e.message; return; }
    if (!Claude.set({ key })) { says.textContent = 'This browser refuses to keep anything, so the key cannot be used.'; return; }
    settings(el);
    UI.toast('The key works.');
  }

  return { run, recall, remember, forgetAnswer, prose, signed, fixes, cardButton, checked, talk, settings };
})();
