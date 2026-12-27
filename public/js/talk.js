/* ═══════════════════════════════════════════════════════════════
   talk.js — A conversation in Polish

     #talk     choose where it takes place, write, read the answer

   A line is looked at twice. The site itself goes first, before anything
   is sent, and costs nothing. Then Claude corrects the line and answers
   it. A mistake shows as a nudge with the right version behind it, and
   every word of an answer can be taken apart.

   Depends on: PL, UI, SRS, Speech, Input, Ask, Claude, Tutor, Apart
   Exports: Talk (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Talk = (() => {
  'use strict';

  const { esc, md } = PL;
  const $ = id => document.getElementById(id);
  const KEY = 'polski_talk', OWN = 'own';

  // One talk for each scene: { lines: [{ by: 'site' | 'claude' | 'you', t, en, fixes, aside }], who, cost, model }
  let all = null, scene = 'chat';
  let seen = '';           // the line the site has had its say about
  let busy = false;

  const sceneOf = id => PL.SCENES.find(s => s.id === id);
  const talk = () => all[scene];

  function begin(id, who) {
    const s = sceneOf(id);
    scene = id;
    all[id] = { who: who || s.who, lines: s ? [{ by: 'site', t: s.pl, en: s.en }] : [], cost: 0 };
    save();
  }

  function load() {
    try { ({ all, scene } = JSON.parse(localStorage.getItem(KEY))); } catch (e) { all = null; }
    if (!all || typeof all !== 'object') all = {};
    if (!all[scene]) begin(sceneOf(scene) ? scene : 'chat');
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify({ all, scene })); } catch (e) { /* it lasts as long as the page is open */ } }

  /* ── The page ── */

  function show(el) {
    if (!all) load();
    if (!Claude.ready()) {
      el.innerHTML = '<p class="up-link"><a href="#apart">Take apart</a></p><h1>Talk</h1><p class="lead">For a conversation in Polish the site needs a key for Claude. It goes under <a href="#settings">Settings</a>.</p>';
      return;
    }
    el.innerHTML = `
      <p class="up-link"><a href="#apart">Take apart</a></p>
      <h1>Talk</h1>
      <p class="lead">Write in Polish as well as you can, and leave a word in English if you must. Claude answers in Polish. Tap any word of an answer to take it apart.</p>
      <p class="scope"><label for="scene">We are at</label> <select id="scene">${PL.SCENES.map(s => `<option value="${s.id}">${esc(s.t)}</option>`).join('')}<option value="${OWN}">a place of your own…</option></select>
        <button class="quiet" type="button" id="anew">Start again</button></p>
      <form class="asking" id="where" hidden><input type="text" maxlength="200" aria-label="Where are we, and who am I?" placeholder="Where are we, and who am I?" autocomplete="off"><button class="btn plain" type="submit">Begin</button></form>
      <div class="talk" id="lines" aria-live="polite"></div>
      <div id="answering"></div>
      <form id="mine"><textarea id="myLine" lang="pl" rows="2" maxlength="${Tutor.LONGEST_LINE}" spellcheck="false" autocapitalize="sentences" aria-label="Your line, in Polish"></textarea>
        <div id="before"></div><div class="ctl"><button class="btn" type="submit" id="send">Say it</button></div></form>
      <p class="signed" id="sofar"></p>`;
    const say = $('myLine');
    Input.attach(say);
    $('mine').lastElementChild.append(Input.bar(say));
    $('scene').value = scene;
    $('scene').addEventListener('change', e => {
      const id = e.target.value;
      $('where').hidden = id !== OWN || !!all[OWN];
      if (id === OWN && !all[OWN]) { $('where').firstElementChild.focus(); return; }
      if (all[id]) { scene = id; save(); } else begin(id);
      draw();
    });
    $('where').addEventListener('submit', e => {
      e.preventDefault();
      const who = e.target.firstElementChild.value.trim();
      if (!who) return;
      begin(OWN, who);
      $('where').hidden = true;
      draw();
      say.focus();
    });
    $('anew').addEventListener('click', () => {
      if (scene === OWN) { delete all[OWN]; $('where').hidden = false; $('where').firstElementChild.focus(); scene = 'chat'; if (!all.chat) begin('chat'); $('scene').value = OWN; $('lines').innerHTML = ''; return; }
      begin(scene);
      draw();
    });
    $('mine').addEventListener('submit', e => { e.preventDefault(); send(); });
    say.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
    say.addEventListener('input', () => { if (say.value.trim() !== seen) quietAgain(); });
    $('lines').addEventListener('click', onLine);
    draw();
  }

  function draw() {
    $('lines').innerHTML = talk().lines.map(line).join('');
    const { cost, model } = talk();
    $('sofar').textContent = cost ? `${Claude.nameOf(model)}, ${Claude.money(cost)} so far. It can be wrong.` : '';
  }

  /* ── One line ── */

  const texts = new Map();
  const read = t => { if (!texts.has(t)) texts.set(t, PL.analyze(t)); return texts.get(t); };

  // Set as a dialogue is printed in a Polish book: every line begins with a dash.
  function line(l, i) {
    if (l.by === 'you') {
      return `<div class="line yours"><p class="spoken pl" lang="pl">– ${marked(l)}</p>${(l.fixes || []).length ? Ask.fixes(l.fixes, l.t) : ''}</div>`;
    }
    const words = PL.flow(read(l.t).tokens).map(({ x, i: k, lead, tail }) => `<span class="held">${esc(lead)}<button type="button" class="w" data-k="${k}">${UI.word(PL.readingParts(x))}</button>${esc(tail)}</span>`).join(' ');
    return `<div class="line theirs${l.by === 'claude' ? ' said' : ''}" data-i="${i}"><p class="spoken pl" lang="pl">– ${words}</p>
      <p class="ctl"><button class="quiet" type="button" data-en>In English</button>${Speech.available ? '<button class="quiet" type="button" data-hear>Listen</button>' : ''}</p>${l.aside ? `<p class="aside">${md(l.aside)}</p>` : ''}<div class="word"></div></div>`;
  }

  // The learner's own words, with those that have to change underlined.
  function marked(l) {
    const words = l.t.split(/\s+/), odd = k => (l.fixes || []).some(f => k >= f.first && k <= f.last);
    return words.map((w, k) => (odd(k) ? `<span class="odd">${esc(w)}</span>` : esc(w))).join(' ');
  }

  function onLine(e) {
    const box = e.target.closest('.theirs');
    if (!box) return;
    const l = talk().lines[+box.dataset.i], res = read(l.t), b = e.target.closest('button'), word = box.querySelector('.word');
    if (!b) return;
    if ('en' in b.dataset) b.outerHTML = `<span>${esc(l.en)}</span>`;
    else if ('hear' in b.dataset) Speech.say(l.t);
    else if ('keep' in b.dataset) Apart.keep(b.parentElement, { ...PL.cardFrom(res, res.tokens[+word.dataset.k]), from: 'claude' }, res.tokens.filter(x => /[.!?…]/.test(x.t)).length < 2 ? l.en : '');
    else if ('k' in b.dataset) {
      const same = word.dataset.k === b.dataset.k && word.innerHTML;
      $('lines').querySelectorAll('.w.here').forEach(x => x.classList.remove('here'));
      $('lines').querySelectorAll('.word').forEach(x => { x.innerHTML = ''; });
      if (same) return;
      b.classList.add('here');
      word.dataset.k = b.dataset.k;
      word.innerHTML = Apart.panel(res, res.tokens[+b.dataset.k]);
      UI.comeApart(word.querySelector('.open'));
    }
  }

  /* ── Saying something ── */

  function quietAgain() {
    seen = '';
    $('before').innerHTML = '';
    $('send').textContent = 'Say it';
  }

  async function send() {
    const say = $('myLine'), text = say.value.trim();
    if (!text || busy) return;
    if (text !== seen) {
      const odd = PL.proof(PL.analyze(text));
      seen = text;
      if (odd.length) {
        $('before').innerHTML = `<ul class="diffs">${odd.map(f => `<li><b class="pl" lang="pl">${esc(f.x.t)}</b> ${md(UI.cap(f.why))}.</li>`).join('')}</ul>`;
        $('send').textContent = 'Say it as it is';
        return;
      }
    }
    const here = talk(), before = here.lines.slice(), mine = { by: 'you', t: text };
    quietAgain();
    here.lines.push(mine);
    say.value = '';
    draw();
    busy = true;
    const answer = await Ask.run($('answering'), Tutor.turn({ scene: here.who, lines: before.map(l => ({ by: l.by === 'you' ? 'you' : 'claude', t: l.t })), text }), {
      waiting: 'Claude is answering',
      draw(d, by) {
        mine.fixes = d.fixes;
        here.lines.push({ by: 'claude', t: d.reply, en: d.en, aside: d.aside });
        here.cost += by.cost;
        here.model = by.model;
        SRS.nudge([...new Set(d.fixes.map(f => f.rule).filter(id => id && SRS.met(id)))]);
      },
    });
    busy = false;
    if (!answer) here.lines = before;
    save();
    if (!$('lines')) return;
    if (answer) $('answering').innerHTML = ''; else { say.value = text; seen = text; }
    if (here !== talk()) return;
    draw();
    if (!$('mine').closest('.view').hidden) { say.focus({ preventScroll: true }); $('mine').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }

  return { show };
})();
