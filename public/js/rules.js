/* ═══════════════════════════════════════════════════════════════
   rules.js — Every rule, with how well you know it

   The reference and the progress page in one: open a rule to read it,
   see it at work, and practise it alone.
     #rules                 all of them
     #rules/GEN:negation    one opened

   Above them, once there is something to tell: what the learner takes for
   what. Each pair shows both sides, the mistakes behind it, and can be
   practised by itself (see mixups.js).

   With a key for Claude, a rule can have new sentences written. They are
   checked against the site’s own tables and join the cards of the rule.

   Depends on: PL, SRS, UI, Stamps, Ask, Claude, Tutor
   Exports: Rules (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Rules = (() => {
  'use strict';

  const { esc, md } = PL;
  const of = f => PL.RULE_LIST.filter(r => SRS.shown(r) && f(r));
  let onPractise = () => {};

  function show(el, ruleId) {
    const c = SRS.counts(of(() => true).map(r => r.id));
    el.innerHTML = `
      <h1>Rules</h1>
      <p class="lead">${c.total} rules. You have met ${c.met}${c.met ? `; ${c.familiar} are familiar and ${c.mastered} mastered` : ''}.
        Three clean answers in a row make a rule familiar; six, spread over three days, make it mastered.</p>
      ${mixupsHTML()}
      <nav class="jump" aria-label="Sections">${PL.MODULES.map(m => `<a href="#rules/${m.id}">${esc(m.t)}</a>`).join('')}</nav>
      ${PL.MODULES.map(moduleHTML).join('')}`;
    el.onclick = e => {
      const b = e.target.closest('[data-practise]');
      if (b) { e.preventDefault(); const [kind, id] = b.dataset.practise.split('|'); onPractise(kind, id); }
      const m = e.target.closest('[data-more]');
      if (m) more(m);
      const h = e.target.closest('[data-habits]');
      if (h) behind(h.closest('.behind'));
    };
    // Bodies are drawn when they are opened: all of them at once would be slow on a phone.
    el.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => fill(d)));
    if (ruleId === 'mixups' && el.querySelector('.mixups')) el.querySelector('.mixups').scrollIntoView({ block: 'start' });
    const target = ruleId && document.getElementById(PL.RULES[ruleId] ? `rule-${ruleId}` : `section-${ruleId}`);
    if (target) {
      if (target.tagName === 'DETAILS') { target.open = true; fill(target); }
      target.scrollIntoView({ block: 'start' });
    }
  }

  function moduleHTML(m) {
    const groups = PL.GROUPS.filter(g => g.module === m.id && of(r => r.group === g.id).length);
    return `<section class="module" id="section-${m.id}">
      <h2>${esc(m.t)}</h2>${m.intro || m.blurb ? `<p class="text">${md(m.intro || m.blurb)}</p>` : ''}
      ${groups.map(g => `<section class="group">
        <header><h3>${esc(g.t)}</h3> <span class="soft" lang="pl">${esc(g.pl)}</span><button class="quiet" type="button" data-practise="group|${esc(g.id)}">Practise these</button></header>
        ${of(r => r.group === g.id).map(r => `<details id="rule-${esc(r.id)}" data-rule="${esc(r.id)}"><summary>${UI.level(r.id)}<span>${md(r.t)}</span></summary><div class="body"></div></details>`).join('')}
      </section>`).join('')}
    </section>`;
  }

  function fill(d) {
    const body = d.querySelector('.body');
    if (d.open && !body.innerHTML) body.innerHTML = d.dataset.mix ? mixHTML(SRS.mixups().find(m => m.key === d.dataset.mix)) : ruleHTML(PL.RULES[d.dataset.rule]);
  }

  /* ── What gets mixed up ── */

  const times = n => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
  const inPolish = x => !/^(why|sense|decode)$/.test(x.it.type);

  // A wrong form in its colours, if it is a form of the word at all.
  function given({ it, given: w, got }) {
    if (it.type === 'stamp') return `<span class="pfx pl" lang="pl">${esc(w)}-</span>`;
    const hit = (PL.FORM_INDEX[PL.norm(w)] || [])[0], lemma = hit && hit.lemma;
    return inPolish({ it }) ? `<span class="pl" lang="pl">${hit && !/ /.test(w) ? UI.word(PL.parts(w, { lemma, key: hit.key })) : esc(w)}</span>` : `‘${md(w)}’`;
  }

  function mixupsHTML() {
    const all = SRS.mixups(), now = all.filter(m => !m.settled).slice(0, 8), past = all.filter(m => m.settled);
    if (!all.length) return '';
    const face = m => { const x = m.eg.find(inPolish), p = x && PL.cardParts(x.it); return p ? `<span class="pl" lang="pl">${UI.word(p)}</span> <span class="soft">not</span> ${given(x)}` : ''; };
    return `<section class="mixups group"><header><h3>What you mix up</h3></header>
      ${now.map(m => `<details data-mix="${esc(m.key)}"><summary><span class="face">${face(m)}</span><span>${md(m.mix.t)}</span><span class="soft">${times(m.n)}${m.calm ? `, then ${m.calm} right` : ''}</span></summary><div class="body"></div></details>`).join('')}
      ${past.length ? `<p class="soft">${now.length ? 'Settled' : 'All settled'}: ${past.map(m => md(m.mix.t.toLowerCase())).join('; ')}.</p>` : ''}
      <div class="behind">${behindHTML()}</div></section>`;
  }

  // With a key for Claude: what lies behind the latest mistakes. The last answer stays until a new one is asked for.
  function behindHTML() {
    const was = Ask.recall('habits', 'last');
    const button = Claude.ready() && SRS.lastSlips().length >= 6 ? `<p><button class="quiet" type="button" data-habits>${was ? 'Ask Claude again what lies behind them' : 'Ask Claude what lies behind them'}</button></p>` : '';
    return `${was ? `<div class="said">${habitsHTML(was)}</div>` : ''}${button}`;
  }

  const habitsHTML = a => `${a.habits.map(h => `<h4>${md(h.title)}</h4><p class="text">${md(h.text)}</p>
      ${h.seen.length ? `<p class="soft">Seen in ${h.seen.map(w => `<span class="pl" lang="pl">${esc(w)}</span>`).join(', ')}.</p>` : ''}
      ${h.rules.length ? `<p>Practise ${h.rules.filter(id => PL.RULES[id]).map(id => `<button class="quiet" type="button" data-practise="rule|${esc(id)}">${md(PL.RULES[id].t)}</button>`).join(', ')}</p>` : ''}`).join('')
    || '<p>These mistakes have nothing in common that would be worth a rule.</p>'}${Ask.signed(a.by).replace('>', `>${esc(a.on)}. `)}`;

  async function behind(box) {
    await Ask.run(box, Tutor.habits(SRS.lastSlips()), {
      waiting: 'Claude is looking at your last mistakes',
      draw(d, by) {
        const on = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
        Ask.remember('habits', 'last', { on, by: { model: by.model, cost: by.cost }, habits: d.habits.map(h => ({ ...h, seen: h.seen.map(s => s.it.a).slice(0, 6) })) });
        box.innerHTML = behindHTML();
      },
    });
    if (!box.querySelector('[data-habits]')) box.insertAdjacentHTML('beforeend', '<p><button class="quiet" type="button" data-habits>Try again</button></p>');
  }

  // One example for each reason the side has; where a side has no rules of its own, cards that show it.
  function sideHTML(s) {
    const cards = PL.ITEMS.filter(it => it.type === 'cloze' && s.fits(it) && PL.cardParts(it));
    const line = (it, r) => `<li><span class="pl" lang="pl">${UI.sentence(it, UI.word(PL.cardParts(it)))}</span> <span class="soft">${r ? md(r) : esc(it.tr)}</span></li>`;
    const reasons = s.rules.filter(r => r.why).map(r => [cards.find(it => it.rule === r.id && it.hand), r.why]).filter(([it]) => it).slice(0, 6);
    const words = s.rules.length === 1 && !reasons.length ? UI.examples(s.rules[0].id, 6) : [];
    return `<section><h4>${md(s.t[0].toUpperCase() + s.t.slice(1))}</h4>${words.length ? UI.words(words)
      : `<ul class="examples">${reasons.length ? reasons.map(([it, why]) => line(it, why)).join('') : PL.shuffle(cards.slice()).slice(0, 5).map(it => line(it)).join('')}</ul>`}</section>`;
  }

  function mixHTML(m) {
    return `<div class="sides">${m.mix.sides.map(sideHTML).join('')}</div>
      <h4>Where it happened</h4>
      <ul class="examples">${m.eg.slice(0, 6).map(x => `<li><span class="pl" lang="pl">${x.it.pre || x.it.post ? UI.sentence(x.it, answerIn(x.it)) : answerIn(x.it)}</span> <span class="soft">not ${given(x)}</span></li>`).join('')}</ul>
      <p class="foot"><button class="btn" type="button" data-practise="mix|${esc(m.key)}">Practise ${m.mix.sides.length > 1 ? 'the two together' : 'these'}</button></p>`;
  }

  function ruleHTML(r) {
    const s = SRS.skill(r.id), g = PL.GROUP[r.group];
    const stamp = UI.stampOfRule(r);
    const sentences = (PL.BY_RULE[r.id] || []).filter(it => (it.type === 'cloze' && (it.hand || !PL.NEST[it.nest])) || (it.type === 'respond' && it.pre)).slice(0, 4);
    const family = UI.examples(r.id, 8), phrases = PL.PHRASES.filter(p => p.rule === r.id);
    const pattern = PL.PATTERNS[r.pattern] || PL.PATTERNS[g.pattern], list = PL.SIDE_NESTS.find(n => n.members[0].rules[0] === r.id);
    return `
      ${stamp ? Stamps.svg(stamp, 'big') : ''}<p>${md(r.x)}</p>${UI.finnish(r)}
      ${sentences.length ? `<ul class="examples">${sentences.map(it => `<li><span class="pl" lang="pl">${UI.sentence(it, answerIn(it))}</span> <span class="soft">${esc(it.tr)}</span></li>`).join('')}</ul>` : ''}
      ${family.length ? UI.words(family) : ''}
      ${phrases.length ? UI.phrases(phrases) : ''}
      ${pattern ? `<details class="more"><summary>${md(pattern.t)}</summary><div class="narrow">${UI.pattern(pattern, null, r.id).replace(/^<h2>.*?<\/h2>/, '')}</div></details>` : ''}
      <p class="foot"><button class="btn" type="button" data-practise="rule|${esc(r.id)}">Practise this rule</button>
        ${stamp ? `<a href="#table/${stamp}">All verbs with <span lang="pl">${PL.PREFIX_FAMILY[stamp][0]}-</span></a>` : ''}${list ? `<a href="#table/${list.id}">All ${list.members.length} words</a>` : ''}
        <span class="soft">${s && s.n ? `Answered ${s.n} time${s.n > 1 ? 's' : ''}, ${s.ok} right` : `${r.count} exercises`}</span></p>
      ${Claude.ready() && Tutor.canGrow(r) ? `<div class="grown"><p><button class="quiet" type="button" data-more="${esc(r.id)}">New sentences from Claude</button></p></div>` : ''}`;
  }

  /* ── New sentences ── */

  async function more(button) {
    const r = PL.RULES[button.dataset.more], box = button.closest('.grown'), again = button.parentElement.outerHTML;
    await Ask.run(box, Tutor.sentences(r, { known: SRS.lately() }), {
      waiting: 'Claude is writing',
      then: 'Claude is solving them without seeing the answers',
      draw(d, by) {
        const made = SRS.addOwn(d.cards.map(c => ({ ...c, from: 'claude' }))), n = made.length, said = box.firstElementChild;
        said.hidden = false;
        said.innerHTML = `<p>${!n ? 'None of the new sentences held up when they were checked.' : `${n === 1 ? 'One new sentence is' : `${n} new sentences are`} among the cards of this rule now.`}
          ${n && d.left ? `${d.left === 1 ? 'Another one' : `${d.left} others`} did not hold up when ${d.left === 1 ? 'it was' : 'they were'} checked.` : ''}</p>
          ${n ? `<details><summary>See ${n === 1 ? 'it' : 'them'} now, with the answers</summary><ul class="examples">${made.map(it => `<li><span class="pl" lang="pl">${UI.sentence(it, answerIn(it))}</span> <span class="soft">${esc(it.tr)}</span></li>`).join('')}</ul></details>` : ''}${Ask.signed(by)}`;
      },
    });
    box.insertAdjacentHTML('beforeend', again);
  }

  const answerIn = it => { const p = PL.cardParts(it); return p ? UI.word(p) : `<b>${esc(it.a)}</b>`; };

  return { show, set onPractise(fn) { onPractise = fn; } };
})();
