/* ═══════════════════════════════════════════════════════════════
   rules.js — Every rule, with how well you know it

   The reference and the progress page in one: open a rule to read it,
   see it at work, and practise it alone.
     #rules                 all of them
     #rules/GEN:negation    one opened

   Depends on: PL, SRS, UI, Stamps
   Exports: Rules (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Rules = (() => {
  'use strict';

  const { esc, md } = PL;
  const of = f => PL.RULE_LIST.filter(r => r.count && f(r));
  let onPractise = () => {};

  function show(el, ruleId) {
    const c = SRS.counts(of(() => true).map(r => r.id));
    el.innerHTML = `
      <h1>Rules</h1>
      <p class="lead">${c.total} rules. You have met ${c.met}${c.met ? `; ${c.familiar} are familiar and ${c.mastered} mastered` : ''}.
        Three clean answers in a row make a rule familiar; six, spread over three days, make it mastered.</p>
      <nav class="jump" aria-label="Sections">${PL.MODULES.map(m => `<a href="#rules/${m.id}">${esc(m.t)}</a>`).join('')}</nav>
      ${PL.MODULES.map(moduleHTML).join('')}`;
    el.onclick = e => {
      const b = e.target.closest('[data-practise]');
      if (b) { e.preventDefault(); const [kind, id] = b.dataset.practise.split('|'); onPractise(kind, id); }
    };
    // Bodies are drawn when they are opened: 133 of them at once would be slow on a phone.
    el.querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => fill(d)));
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
    if (d.open && !body.innerHTML) body.innerHTML = ruleHTML(PL.RULES[d.dataset.rule]);
  }

  function ruleHTML(r) {
    const s = SRS.skill(r.id), g = PL.GROUP[r.group];
    const stamp = UI.stampOfRule(r);
    const sentences = (PL.BY_RULE[r.id] || []).filter(it => (it.type === 'cloze' && (it.hand || !PL.NEST[it.nest])) || (it.type === 'respond' && it.pre)).slice(0, 4);
    const family = UI.examples(r.id, 8), phrases = PL.PHRASES.filter(p => p.rule === r.id);
    const pattern = PL.PATTERNS[r.pattern] || PL.PATTERNS[g.pattern];
    return `
      ${stamp ? Stamps.svg(stamp, 'big') : ''}<p>${md(r.x)}</p>
      ${sentences.length ? `<ul class="examples">${sentences.map(it => `<li><span class="pl" lang="pl">${UI.sentence(it, answerIn(it))}</span> <span class="soft">${esc(it.tr)}</span></li>`).join('')}</ul>` : ''}
      ${family.length ? UI.words(family) : ''}
      ${phrases.length ? UI.phrases(phrases) : ''}
      ${pattern ? `<details class="more"><summary>${md(pattern.t)}</summary><div class="narrow">${UI.pattern(pattern, null, r.id).replace(/^<h2>.*?<\/h2>/, '')}</div></details>` : ''}
      <p class="foot"><button class="btn" type="button" data-practise="rule|${esc(r.id)}">Practise this rule</button>
        ${stamp ? `<a href="#table/${stamp}">All verbs with <span lang="pl">${PL.PREFIX_FAMILY[stamp][0]}-</span></a>` : ''}
        <span class="soft">${s && s.n ? `Answered ${s.n} time${s.n > 1 ? 's' : ''}, ${s.ok} right` : `${r.count} exercises`}</span></p>`;
  }

  const answerIn = it => { const p = PL.cardParts(it); return p ? UI.word(p) : `<b>${esc(it.a)}</b>`; };

  return { show, set onPractise(fn) { onPractise = fn; } };
})();
