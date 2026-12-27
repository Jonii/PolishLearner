/* ═══════════════════════════════════════════════════════════════
   apart.js — Take any Polish apart

     #apart                 paste a text or write one, read it part by
                            part, see what may be wrong in it; or look
                            a word up, in Polish or English
     #apart/przepisać       everything about one word: its pieces, all
                            its forms, its relatives, sentences with it

   A sentence of the text can be kept as a card, with one of its words
   left out: it joins the cards of the rule behind that word’s form.

   With a key for Claude, a text can also be translated and what the
   dictionary does not know filled in, the learner's own Polish be
   corrected, a text be written to order or copied from a photo, and an
   unknown word gets a page.

   Depends on: PL, UI, SRS, Speech, Practice, Ask, Claude, Tutor
   Exports: Apart (IIFE module), with panel() and keep() for one word of any analysed text (talk.js)
   ═══════════════════════════════════════════════════════════════ */

const Apart = (() => {
  'use strict';

  const { esc, md, norm } = PL;
  const $ = id => document.getElementById(id);
  const bare = w => w.replace(/ się$/, '');
  const KEY = 'polski_text';

  const SAMPLES = [
    'Chciałabym przepisywać stare książki w cichym domu nad morzem.',
    'Nie ma sprawy, podpiszę to jutro i odeślę pocztą.',
    'Wczoraj poszliśmy z przyjaciółmi do kina i oglądaliśmy film o wojnie.',
    'W przedszkolu dzieci rysowały psy i koty.',
  ];

  let result = null;       // what is on the page: { tokens, phrases }

  function show(el, word) {
    if (word) wordPage(el, word); else reader(el);
  }

  /* ── Reading a text ── */

  function reader(el) {
    let text = '';
    try { text = localStorage.getItem(KEY) || ''; } catch (e) { /* storage is blocked: start empty */ }
    el.innerHTML = `
      <h1>Take apart</h1>
      <p class="lead">Paste Polish from anywhere: a message, a sign, the news. Or write your own. You get back what each word is built from, what its ending is doing there, and what looks wrong.</p>
      <textarea id="text" lang="pl" rows="3" spellcheck="false" placeholder="${esc(SAMPLES[0])}" aria-label="Polish text">${esc(text)}</textarea>
      <p class="samples" id="samples">Or try: ${SAMPLES.map((s, i) => `<button class="quiet" type="button" data-sample="${i}" lang="pl">${esc(s.split(' ').slice(0, 3).join(' '))}…</button>`).join('')}</p>
      ${Claude.ready() ? `<div class="order"><form class="asking" id="order"><input type="text" maxlength="200" aria-label="What the text should be about" placeholder="About anything" autocomplete="off"><button class="btn plain" type="submit">Write me a text</button></form>
        <p class="photo"><label class="btn plain">Read a photo<input type="file" id="photo" accept="image/*"></label> <span class="soft">A sign, a menu, a letter. You can also paste a picture into the field above.</span></p>
        <div id="writing"></div><p><a href="#talk">Talk with Claude in Polish</a></p></div>` : ''}
      <div class="desk"><div><div class="reading" id="reading" lang="pl"></div><section id="odd"></section><div id="byClaude"></div></div><aside class="margin" id="picked" aria-live="polite"></aside></div>
      <section class="at-work" id="atWork"></section>
      <section class="lookup"><h2><label for="find">Look a word up</label></h2>
        <input type="search" id="find" placeholder="In Polish, in any form, or in English" autocomplete="off" autocapitalize="none" spellcheck="false">
        <ul class="chips" id="found" aria-live="polite"></ul></section>`;
    $('text').addEventListener('input', () => read($('text').value));
    $('samples').addEventListener('click', e => {
      const b = e.target.closest('[data-sample]');
      if (b) { $('text').value = SAMPLES[+b.dataset.sample]; read($('text').value); }
    });
    $('reading').addEventListener('click', e => { const b = e.target.closest('.tok'); if (b) pick(+b.dataset.i); });
    $('picked').addEventListener('click', e => { const b = e.target.closest('[data-keep]'); if (b) keep(b.parentElement, { ...cardOf(result, picked), from: source() }, english(result.tokens.indexOf(picked))); });
    if ($('order')) $('order').addEventListener('submit', e => { e.preventDefault(); order(e.target.firstElementChild.value); });
    if ($('photo')) {
      $('photo').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) photo(f); });
      $('text').addEventListener('paste', e => { const f = [...e.clipboardData.files].find(x => /^image\//.test(x.type)); if (f) { e.preventDefault(); photo(f); } });
    }
    $('odd').addEventListener('click', e => {
      const b = e.target.closest('[data-odd]');
      if (b) b.outerHTML = b.dataset.odd === 'all' ? putRight() : rightForm(result.places[+b.dataset.odd]);
    });
    $('atWork').addEventListener('click', e => {
      if (!e.target.closest('#bring')) return;
      SRS.nudge([...new Set(result.odd.map(f => f.rule).filter(Boolean).concat(PL.rulesAt(result).filter(({ rule }) => SRS.level(rule.id) < 3).map(({ rule }) => rule.id)))]);
      Practice.refresh();
      location.hash = '#practice';
    });
    $('find').addEventListener('input', lookUp);
    lookUp();
    read(text || SAMPLES[0], !text);
  }

  function lookUp() {
    const q = $('find').value.trim(), hits = PL.find(q);
    $('found').innerHTML = hits.map(e => `<li>${UI.link(e.w)} <span class="soft">${esc(PL.brief(sieFirst(e.m)))}</span></li>`).join('')
      || meantBy(q).map(f => `<li>Perhaps ${UI.link(f.lemma || f.t, pl(f.t))}. <span class="soft">${md(PL.nearlyWhy(q, f))}.</span></li>`).join('')
      || `<li class="soft">${q ? 'Nothing found. Is it a name, or a word from another language?' : `${PL.wordCount().toLocaleString('en')} words, with every form they have.`}</li>`;
  }

  // hodzić, sklepa, wogóle: no such words, but it is not hard to say what was meant (nearly.js). If nothing comes near, a slip of the finger.
  const meantBy = w => {
    if (/ /.test(w)) return [];
    const near = PL.nearly(w), all = near.length && near[0].cost < 1.9 ? near : [...near, ...PL.mistyped(w)].sort((a, b) => a.cost - b.cost);
    return all.filter((f, i) => f.cost < Math.min(2.5, all[0].cost + 0.9) && all.findIndex(g => g.t === f.t) === i).slice(0, 3);
  };
  const pl = w => `<span class="pl" lang="pl">${esc(w)}</span>`;

  // "to shake; (się) to wobble": the meaning the verb has together with się.
  const sieFirst = m => (m || '').replace(/^\(się\)\s*/, '').replace(/\(się\)\s*/g, 'with się: ');

  function read(text, example) {
    if (!example) try { localStorage.setItem(KEY, text); } catch (e) { /* not kept, still read */ }
    const box = $('text');
    box.style.height = 'auto';
    box.style.height = `${Math.min(box.scrollHeight + 2, innerHeight * 0.5)}px`;
    result = PL.analyze(text || SAMPLES[0]);
    result.text = text || SAMPLES[0];
    result.odd = PL.proof(result);
    draw();
    offer();
  }

  function draw(keep) {
    const flow = PL.flow(result.tokens);
    let met = [];      // the expressions of a sentence, explained below it: first its words, then what they mean together
    $('reading').innerHTML = flow.map(({ x, i, lead, tail, turn }, n) => {
      met.push(...result.phrases.filter(p => p.from === x));
      const next = flow[n + 1], notes = !next || next.turn || /[.!?…]/.test(tail) ? met : [], kind = [x.readings[0].sure ? '' : ' unsure', inPhrases(result, x).length ? ' tied' : '', result.odd.some(f => f.x === x) ? ' odd' : ''].join('');
      if (notes.length) met = [];
      return `${turn ? '<span class="turn"></span>' : ''}<button type="button" class="tok${kind}" data-i="${i}">${UI.read(x, english(i), lead, tail)}</button>${notes.length ? `<ul class="plain expressions">${notes.map(p => `<li>${expression(p)}</li>`).join('')}</ul>` : ''}${translated(x)}`;
    }).join('');
    drawOdd();
    drawRules();
    if (keep != null) { pick(keep, true); return; }
    // Open on what may be wrong, or else on a word with something to see.
    const first = [x => result.odd.length && x === result.odd[0].x, x => PL.readingParts(x).length > 2, () => true].map(test => result.tokens.findIndex(x => x.readings && test(x))).find(i => i >= 0);
    pick(first == null ? -1 : first, true);
  }

  // zwrócić uwagę (na coś): to pay attention to, notice
  const { expression, inPhrases } = UI;

  const translated = x => { const t = (result.translations || []).find(y => y.after === x); return t ? `<p class="whole" lang="en">${esc(t.en)}</p>` : ''; };

  // What the sentence around word i means, if anybody has said so. A text written to order brings that along: it helps to
  // choose between the meanings of a word even before it is shown.
  const english = i => ((result.translations || result.known || []).find(t => result.tokens.indexOf(t.after) >= i) || {}).en;

  /* ── What may be wrong ── */

  const nudge = f => `${md(UI.cap(f.why))}.`;
  // The form it should have, or the few words around it as they should be, and the rule behind it.
  function rightForm(fs) {
    const [f] = fs, pl = t => `<b class="pl" lang="pl">${esc(t)}</b>`, R = PL.RULES[f.rule];
    const now = f.fix ? pl(f.fix.text) : fs.every(g => g.now.length) ? pl(fs.map(g => g.now[0]).join(' ')) + (fs.length === 1 && f.now[1] ? ` or ${pl(f.now[1])}` : '') : '<span class="soft">Its forms are on its own page.</span>';
    const card = cardOfOdd(fs);
    return `<span class="right">${now}${R ? ` <a class="soft" href="#rules/${encodeURIComponent(f.rule)}">${md(R.t)}</a>` : ''}</span>${card ? Ask.cardButton(card) : ''}`;
  }
  // The sentence as it should be, with the blank where the mistake was: of moim bratem the noun.
  function cardOfOdd(fs) {
    const pieces = PL.putRight(result.text), said = f => (f.fix ? result.tokens.slice(result.tokens.indexOf(f.fix.from), result.tokens.indexOf(f.fix.to) + 1).map(x => x.t).join('') : f.x.t);
    for (const f of [...fs].reverse()) {
      const piece = pieces.find(p => p.now && p.of === result.tokens.indexOf(f.x)), card = piece && PL.cardOfFix(pieces, piece, said(f), f.rule);
      if (card) return card;
    }
    return null;
  }
  const putRight = () => `<p class="mine" lang="pl">${PL.putRight(result.text).map(y => (y.now ? `<b>${esc(y.t)}</b>` : esc(y.t))).join('').replace(/\n/g, '<br>')}</p>`;

  // mój brat after z: two words, one reason
  function together(odd) {
    const words = result.tokens.filter(x => x.readings), out = [];
    odd.forEach(f => {
      const last = out[out.length - 1], before = last && last[last.length - 1];
      if (before && before.why === f.why && words.indexOf(f.x) === words.indexOf(before.x) + 1) last.push(f); else out.push([f]);
    });
    return out;
  }

  function drawOdd() {
    const places = result.places = together(result.odd), n = places.length;
    $('odd').innerHTML = !n ? '' : `<h2>${n === 1 ? 'One place' : `${n} places`} to look at again</h2>
      <ul class="diffs">${places.map((fs, i) => `<li><b class="pl" lang="pl">${esc(fs.map(f => f.x.t).join(' '))}</b> ${nudge(fs[0])} <button class="quiet" type="button" data-odd="${i}">Show it</button></li>`).join('')}</ul>
      ${result.odd.some(f => f.now.length || f.fix) ? '<button class="quiet" type="button" data-odd="all">Show the text with this put right</button>' : ''}
      <p class="soft">That is, if the text is yours. If it is not, I have probably misread it.</p>`;
  }

  /* ── What Claude adds to the reading ── */

  function offer() {
    const box = $('byClaude'), words = result.tokens.filter(x => x.readings), open = words.filter(x => !x.readings[0].sure && !x.name).length;
    box.innerHTML = '';
    if (!words.length) return;
    const before = Ask.recall('read', result.text), written = Ask.recall('story', result.text);
    if (before) { filledIn(before); return; }
    if (written) { byOrder(written); return; }
    if (!Claude.ready()) {
      if (open) box.innerHTML = `<p class="soft">${open === 1 ? 'One word here is' : `${open} words here are`} not in the dictionary. With a key for Claude, under <a href="#settings">Settings</a>, such gaps can be filled and texts translated.</p>`;
      return;
    }
    if (result.text.length > Tutor.LONGEST) { box.innerHTML = `<p class="soft">Too long to ask Claude about in one go. Up to ${Tutor.LONGEST.toLocaleString('en')} characters work.</p>`; return; }
    box.innerHTML = `<p class="ctl"><button class="btn plain" type="button" id="translate">${open ? 'Translate and fill the gaps with Claude' : 'Translate with Claude'}</button>
      <button class="quiet" type="button" id="correct">I wrote this: correct it</button></p>`;
    $('translate').addEventListener('click', async () => {
      const text = result.text, answer = await Ask.run(box, Tutor.read(result), { waiting: 'Claude is reading', draw: () => {} });
      if (!answer) { if (!box.innerHTML) offer(); return; }
      Ask.remember('read', text, answer);
      if (result.text === text && $('byClaude')) filledIn(answer);
    });
    $('correct').addEventListener('click', async () => {
      const text = result.text, answer = await Ask.run(box, Tutor.check(text), { waiting: 'Claude is reading yours', draw: Ask.checked(box) });
      if (!answer && !box.innerHTML) { offer(); return; }
      // The rules behind the mistakes, among those already met, come back sooner.
      if (answer && result.text === text) SRS.nudge([...new Set(Tutor.check(text).clean(answer.raw).fixes.map(f => f.rule).filter(id => id && SRS.met(id)))]);
    });
  }

  /* ── A text written to order ── */

  // Rules that need practice: met and shaky ones first, then some that are still new.
  function shaky() {
    const common = PL.RULE_LIST.filter(r => r.count && r.f > 1 && !/^(SW|ROOT|LEM|STORY):/.test(r.id)), at = l => common.filter(r => SRS.level(r.id) === l);
    const some = (list, n) => list.map(r => [Math.random(), r.id]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
    return [...some(at(1), 3), ...some(at(2), 2), ...some(at(0), 2)].slice(0, 6);
  }

  async function order(wish) {
    let text = '';
    const answer = await Ask.run($('writing'), Tutor.story({ about: wish, rules: shaky(), words: SRS.lately() }), { waiting: 'Claude is writing', draw: d => { text = d.text; } });
    if (!answer || !text) return;
    Ask.remember('story', text, answer);
    if (!$('writing')) return;
    $('writing').innerHTML = '';
    $('order').reset();
    $('text').value = text;
    read(text);
    $('text').scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  /* ── A text from a photo ── */

  const SIDE = 2000;      // pixels along the longer side: a page of print is still legible, and costs about two cents

  async function shrunk(file) {
    const img = await createImageBitmap(file), k = Math.min(1, SIDE / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.width * k));
    c.height = Math.max(1, Math.round(img.height * k));
    const g = c.getContext('2d');
    g.fillStyle = '#fff';      // where a screenshot is transparent
    g.fillRect(0, 0, c.width, c.height);
    g.drawImage(img, 0, 0, c.width, c.height);
    return { type: 'image/jpeg', data: c.toDataURL('image/jpeg', 0.85).split(',')[1] };
  }

  async function photo(file) {
    const box = $('writing');
    let image, d;
    try { image = await shrunk(file); } catch (e) { box.innerHTML = '<p class="soft">This browser cannot open that picture. A JPEG or PNG will do.</p>'; return; }
    const answer = await Ask.run(box, Tutor.photo(image), { waiting: 'Claude is copying the text', draw: x => { d = x; } });
    if (!answer || !$('writing')) return;
    const by = `${esc(Claude.nameOf(answer.model))}, ${Claude.money(answer.cost)}`;
    if (!d.text) { $('writing').innerHTML = `<p>There is no Polish to be read in this picture.</p><p class="signed">${by}. It can be wrong.</p>`; return; }
    $('writing').innerHTML = `<p class="signed">${d.what ? `${esc(UI.cap(d.what))}. ` : ''}Copied by ${by}. It can be wrong${d.unsure.length ? `; hard to read: ${d.unsure.map(w => `<span class="pl" lang="pl">${esc(w)}</span>`).join(', ')}` : ''}.</p>`;
    $('text').value = d.text;
    read(d.text);
  }

  // Such a text brings its translation along, but reading comes first.
  function byOrder(answer) {
    const box = $('byClaude'), here = result.tokens.indexOf(picked);
    result.known = Tutor.inPlace(result, Tutor.story().clean(answer.raw));
    draw(here);
    box.innerHTML = `<p class="ctl"><button class="btn plain" type="button">Show the translation</button></p>
      <p class="signed">Written for you by ${esc(Claude.nameOf(answer.model))}, ${Claude.money(answer.cost)}. It can be wrong.</p>`;
    box.querySelector('button').addEventListener('click', () => {
      result.translations = result.known;
      draw(result.tokens.indexOf(picked));
      box.firstElementChild.outerHTML = MAKE_CARDS;
      cardsButton();
    });
  }

  const MAKE_CARDS = '<p id="keepAll"><button class="quiet" type="button">Make cards of these sentences</button></p>';
  function cardsButton() {
    $('keepAll').firstElementChild.addEventListener('click', () => {
      const made = keepAll();
      $('keepAll').innerHTML = made.length ? `${made.length === 1 ? 'One card' : `${made.length} cards`}, for ${made.map(it => ruleLink(it.rule)).join(', ')}.` : 'There is nothing here that would make a new card.';
    });
  }

  // Puts Claude's answer into the text: translations under the sentences, corrected words in their place.
  function filledIn(answer) {
    let d;
    try { d = Tutor.read(result).clean(answer.raw); } catch (e) { Ask.forgetAnswer('read', result.text); return; }
    result.translations = d.translations;
    d.words.forEach(w => {
      const x = w.token;
      x.readings = [{ kind: 'claude', word: w.base, m: w.means, form: w.form, sure: w.sure, parts: w.pieces || [{ t: x.t, r: 'root', g: w.means }] }, ...x.readings.filter(r => r.sure)];
    });
    const now = result.tokens.findIndex((x, i) => { const b = document.querySelector(`.tok[data-i="${i}"]`); return b && b.classList.contains('here'); });
    draw(now);
    $('byClaude').innerHTML = `${d.notes.length ? `<div class="said">${d.notes.map(n => `<p><b class="pl" lang="pl">${esc(n.words.map(x => x.t).join(' '))}</b> ${md(n.text)}</p>`).join('')}</div>` : ''}
      ${MAKE_CARDS}
      <p class="signed">Translated ${d.words.length ? `and ${d.words.length === 1 ? 'one word' : `${d.words.length} words`} explained ` : ''}by ${esc(Claude.nameOf(answer.model))}, ${Claude.money(answer.cost)}. It can be wrong.</p>`;
    cardsButton();
  }

  // Which rules of the course this text uses: the least known first.
  function drawRules() {
    const all = PL.rulesAt(result).map(e => ({ ...e, l: SRS.level(e.rule.id) })).sort((a, b) => b.odd - a.odd || a.l - b.l || b.words.length - a.words.length);      // mistakes first
    const row = ({ rule, words }) => `<li>${ruleLink(rule.id)} <span class="soft pl" lang="pl">${words.slice(0, 4).map(esc).join(', ')}${words.length > 4 ? '…' : ''}</span></li>`;
    $('atWork').innerHTML = !all.length ? '' : `<h2>The rules at work here</h2><ul class="plain">${all.slice(0, 8).map(row).join('')}</ul>
      ${all.length > 8 ? `<details><summary>${all.length - 8} more</summary><ul class="plain">${all.slice(8).map(row).join('')}</ul></details>` : ''}
      ${all.some(e => e.l < 3) ? '<p><button class="btn" type="button" id="bring">Practise these first</button></p>' : ''}`;
  }

  function pick(i, quiet) {
    if (i < 0) { $('picked').innerHTML = ''; return; }
    picked = result.tokens[i];
    const ends = picked.joint ? picked.joint.to.map(y => result.tokens.indexOf(y)) : [];
    document.querySelectorAll('.tok').forEach(b => { b.classList.toggle('here', +b.dataset.i === i); b.classList.toggle('other-end', ends.includes(+b.dataset.i)); });
    $('picked').innerHTML = panel(result, picked);
    if (!quiet) UI.comeApart($('picked').querySelector('.open'));
  }

  let picked = null;       // the word in the margin

  // Everything there is to say about one word of an analysed text.
  function panel(res, x) {
    const [r, ...others] = x.readings, odd = (res.odd || []).find(f => f.x === x), whole = inPhrases(res, x);
    return `${whole.length ? `<section class="whole-phrase"><h2>Part of an expression</h2>${whole.map(p => `<p>${expression(p)}${p.phrase.fi && SRS.state.prefs.finnish ? `<br><span class="soft">In Finnish: ${md(p.phrase.fi)}</span>` : ''}</p>`).join('')}</section>` : ''}<section><div class="big-word">${UI.apart(PL.readingParts(x))}</div>${odd ? `<p class="odd-note">${nudge(odd)}</p>` : ''}${about(res, x, r)}${cardOf(res, x) ? '<div><button class="quiet" type="button" data-keep>Keep the sentence as a card</button></div>' : ''}</section>
      ${odd ? '' : Swaps.section(res, x)}
      ${others.length && (r.sure || r.made) ? `<section><h2>It could also be</h2><ul class="plain">${dedupe(others, r).slice(0, 5).map(o => `<li>${label(o)}</li>`).join('')}</ul></section>` : ''}`;
  }

  /* ── Cards from a text ── */

  // Not from a sentence with a mistake in it: that one makes a card once it is put right.
  const cardOf = (res, x) => ((res.odd || []).length && PL.sentenceAt(res, x).words.some(y => res.odd.some(f => f.x === y)) ? null : PL.cardFrom(res, x));

  // A text written to order is Claude's, any other the learner's.
  const source = () => (Ask.recall('story', result.text) ? 'claude' : 'text');

  // Asks for the translation in `box`, then keeps the card (PL.cardFrom, PL.cardOfFix).
  function keep(box, card, en) {
    box.innerHTML = `<p class="soft">It asks for <b class="pl" lang="pl">${esc(/\{([^}|]*)/.exec(card.s)[1])}</b> and joins the cards of ${ruleLink(card.rule)}.</p>
      <form class="asking"><input type="text" required maxlength="300" aria-label="The sentence in English" placeholder="The sentence in English" value="${esc(en || '')}"><button class="btn" type="submit">Keep it</button></form>`;
    const form = box.lastElementChild;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const made = SRS.addOwn([{ ...card, t: form.firstElementChild.value.trim() }]);
      if (made.length && card.was) SRS.slip(made[0], card.was);      // it counts among the things mixed up
      box.innerHTML = `<p class="soft">${made.length ? 'Kept. It comes up among the others, and you can remove it there.' : 'This card is there already.'}</p>`;
    });
    form.firstElementChild.focus();
  }

  // One card for each translated sentence, on the word whose rule is known least.
  function keepAll() {
    const used = new Set(), cards = [];
    result.translations.forEach(({ after, en }) => {
      const best = PL.sentenceAt(result, after).words.map(x => [cardOf(result, x), x]).filter(([c]) => c && !used.has(c.rule) && SRS.level(c.rule) < 3).sort(([a], [b]) => SRS.level(a.rule) - SRS.level(b.rule) || PL.RULES[b.rule].f - PL.RULES[a.rule].f)[0];
      if (best && en) { used.add(best[0].rule); cards.push({ ...best[0], t: en, from: source() }); }
    });
    return SRS.addOwn(cards);
  }

  const dedupe = (list, first) => {
    const seen = new Set([label(first)]);
    return list.filter(r => { const l = label(r); if (seen.has(l) || (!r.sure && first.sure)) return false; seen.add(l); return true; });
  };

  const everything = w => `<p><a href="${UI.wordHref(w)}">Everything about <span lang="pl">${esc(w)}</span></a></p>`;

  // podkopać: what can be said of a verb that is not in the dictionary, though it is with other prefixes
  function prefixedVerb(r) {
    const rule = `PFX:${PL.stampOf(`${r.prefix}-`)}`, future = r.asp === 'pf' && /^pres/.test(r.key);
    return `<p>Not in my dictionary, but it is ${UI.link(r.base)}, ${esc(PL.brief(PL.LEX[r.base].m))}, with <span class="pfx pl" lang="pl">${esc(r.prefix)}-</span>. What that prefix can say:</p>
      <ul class="plain"><li>${ruleLink(rule)}</li></ul>
      <p>${r.asp === 'pf' ? `Most likely perfective: it gets done${future ? ', and this form is about the future' : ''}.` : 'Most likely imperfective: going on, or again and again.'}</p>
      ${everything(r.word)}`;
  }

  // piernikarzom: a word that is not in the dictionary, worked out from one that is (derive.js)
  const madeFrom = ({ from }) => (from ? `it can be worked out from ${UI.link(from)}, ${esc(PL.brief(sieFirst(PL.glossOf(from))))}` : 'its pieces are');
  function workedOut(res, x, r) {
    const { rule } = r.made;
    return `<p>${because(res, x)}<span class="soft">${label(r)}?</span></p>
      <p>Not in my dictionary, but ${madeFrom(r.made)}.</p>
      ${rule && PL.RULES[rule] && PL.RULES[rule].count ? `<ul class="plain"><li>${ruleLink(rule)}</li></ul>` : ''}
      ${r.kind === 'little' ? '' : everything(r.word)}`;
  }

  // "Genitive singular of dom, house"
  function label(r) {
    if (r.kind === 'prep') return `<span class="pl" lang="pl">${esc(r.word)}</span>, ${Object.entries(r.cases).map(([c, m]) => `${esc(m)} (+ ${PL.CASE_NAME[c]})`).join(', ')}`;
    if (r.kind === 'little') return `<span class="pl" lang="pl">${esc(r.word)}</span>, ${esc(r.m)}`;
    if (r.kind === 'claude') return `${r.form ? `${UI.cap(esc(r.form))} of ` : ''}${UI.link(r.word)}, ${esc(r.m)}`;
    const L = PL.lexOf(r.word);
    if (L) return `${UI.cap(PL.formLabel(L, r.key))} of ${UI.link(L.lemma)}, ${esc(PL.brief(UI.toDo(r, sieFirst(r.m || L.m))))}`;
    return r.kind === 'family' ? `${UI.link(r.word)}, ${esc(PL.brief(r.m))}` : '';
  }

  function about(res, x, r) {
    if (r.split) return `<p>There is no ${pl(x.t)}. ${md(PL.nearlyWhy(x.t, { by: 'join', t: r.split }))}.</p>`;
    if (r.kind === 'guess') {
      return x.name ? '<p>Not in my dictionary. The capital letter says it is a name, and Polish names take endings too.</p>'
        : `<p>Not in my dictionary, so this is read from its shape alone${r.pos ? `: it looks like ${{ v: 'a verb', n: 'a noun', a: 'an adjective' }[r.pos]}` : ''}.</p>`;
    }
    if (r.kind === 'claude') return `<p class="soft">${label(r)}.</p><p class="signed">Explained by Claude${r.sure ? '' : ', who is not certain about it'}.</p>${everything(r.word)}`;
    if (r.kind === 'prefixed') return prefixedVerb(r);
    if (r.made) return workedOut(res, x, r);
    if (r.near) {
      const said = (res.odd || []).some(f => f.x === x);      // the note above has the reason already
      return `<p>There is no ${pl(x.t)}, so it is read as ${pl(r.near.t)}${said ? '' : `. ${md(PL.nearlyWhy(x.t, r.near))}`}.</p>${joint(res, x)}<p>${because(res, x)}<span class="soft">${label(r)}.</span></p>${rules(res, x)}${everything(r.word)}`;
    }
    const mem = PL.inSense(r.member || (PL.MEMBER[r.word] || PL.MEMBER[`${r.word} się`] || [])[0], r.m);
    const typed = r.typed ? `<p>Typed without its marks. In full: <span class="pl" lang="pl">${esc(r.typed)}</span>.</p>` : '';
    return `${joint(res, x)}<p>${because(res, x)}<span class="soft">${label(r)}.</span></p>${typed}${mem && mem.way.length ? `<p>${UI.cap(UI.way(mem))}.</p>` : ''}${UI.inFinnish(r.word, !!x.sie)}
      ${rules(res, x)}
      ${r.word && r.kind !== 'prep' && r.kind !== 'little' ? everything(r.word) : ''}`;
  }

  // What a wrong form would do if it were right is no help: the note above it says what is asked for.
  const because = (res, x) => { const why = PL.wrongForm(res, x) ? '' : PL.reason(x, res); return why ? `<b>${md(UI.cap(why))}.</b> ` : ''; };

  // What it holds together. For a word like żeby that is all there is to say.
  const joint = (res, x) => (x.joint && !PL.wrongForm(res, x) ? `<p><b>${md(x.joint.why)}.</b></p>` : '');

  function rules(res, x) {
    const ids = PL.rulesOf(res, x);
    return ids.length ? `<ul class="plain">${ids.map(id => `<li>${ruleLink(id)}</li>`).join('')}</ul>` : '';
  }

  const ruleLink = id => `${UI.level(id)} <a href="#rules/${encodeURIComponent(id)}">${md(PL.RULES[id].t)}</a>`;

  /* ── One word ── */

  function wordPage(el, w) {
    let L = PL.openWord(w);
    const mem = (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || PL.MEMBER[bare(w)] || [])[0];
    if (!L && !mem && (PL.PREP[norm(w)] || PL.LITTLE[norm(w)])) { smallWord(el, norm(w)); return; }
    if (!L && !mem) {
      const best = PL.analyze(w).tokens.find(x => x.readings);
      const r = best && best.readings[0], other = r && r.word && norm(r.word) !== norm(w), made = r && (r.made || r.kind === 'prefixed') && r.kind !== 'little';
      if (other && (r.sure || made) && r.kind !== 'prep' && r.kind !== 'little') { wordPage(el, r.word); return; }
      L = made && !Ask.recall('word', w) ? (r.made ? PL.LEX[r.word] : PL.prefixedVerb(r)) : null;
      if (!L) { unknownWord(el, w); return; }
    }
    const twin = L && PL.NESTS.flatMap(n => n.members).find(m => [m.ipf, m.pf].some(x => x && bare(x) === L.lemma));
    const family = mem || twin, nest = family && PL.NEST[family.nest];
    const name = mem ? mem.w : L.lemma;
    const parts = PL.parts(PL.unnumbered(name), mem ? { nest: mem.nest, member: mem.i, lemma: mem.w } : { lemma: L.lemma });
    // The lexicon's meaning where it says more. "(impf. of …)" is a note for a verb listed without its family.
    const reflexive = / się$/.test(name), { own, sie } = PL.bySie(L && L.m && !/^\(impf/.test(L.m) ? L.m : ''), [its, others] = reflexive && !PL.LEX[name] ? [sie, own] : [own || sie, own && sie];
    const mine = mem ? (others && !reflexive && PL.bySie(mem.m).own) || mem.m : '';      // what it means with się is told apart
    const m = (its && its.length >= mine.length && its) || mine || (twin && `${twin.m} (ongoing, or again and again)`) || its;
    const near = nest ? nest.members.filter(x => x !== mem) : [];
    const inSentence = it => (it.type === 'cloze' || (it.type === 'decode' && it.ctx)) && (it.lemma === name || (L && it.lemma === L.lemma) || (mem && it.nest === mem.nest && it.member === mem.i));
    const sentences = [...new Map(PL.ITEMS.filter(inSentence).map(it => [it.pre + PL.wordOf(it) + it.post, it])).values()].slice(0, 6);
    el.innerHTML = `
      <p class="up-link"><a href="#apart">Take apart</a></p>
      <h1 class="big-word">${parts.length > 1 ? UI.apart(parts) : UI.word(parts)}</h1>
      <p class="lead">${esc(m)}${L && L.made ? '?' : ''}</p>
      ${L && L.made ? `<p>This word is not in my dictionary, but ${madeFrom(L.made)}. So the meaning is a guess, and the table shows how such words go.</p>` : ''}
      ${others ? `<p>${reflexive ? 'Without' : 'With'} <span class="pl" lang="pl">się</span>: ${esc(others)}</p>` : ''}
      <p class="soft">${facts(L, mem, twin).join('. ')}${Speech.available ? ` <button class="quiet" type="button" id="hear">Listen</button>` : ''}</p>
      ${way(family, mem, L)}${labels(family, others && !reflexive ? `${m}; (się) ${others}` : m)}${family && family.n ? `<p class="text">${md(family.n)}</p>` : ''}${L && L.note ? `<p class="text">${md(L.note)}</p>` : ''}
      ${cousin(name)}
      ${company(name)}
      ${L ? `<section class="sense"><h2>All its forms</h2>${UI.paradigm(L)}</section>` : ''}
      ${sentences.length ? `<section class="sense"><h2>In sentences</h2><ul class="examples">${sentences.map(it => `<li><span class="pl" lang="pl">${UI.sentence(it, UI.word(PL.cardParts(it)))}</span> <span class="soft">${esc(it.tr)}</span></li>`).join('')}</ul></section>` : ''}
      ${built(name)}
      ${mem ? '' : otherwise(L)}
      ${spelt(name)}
      ${near.length ? relatives(nest, near) : ''}
      ${L ? alsoSmall(norm(bare(name))) : ''}
      ${L && L.made ? offerPage() : ''}`;
    if ($('hear')) $('hear').addEventListener('click', () => Speech.say(name));
    if (L && L.made) pageByClaude(el, name);
  }

  // The prefix of zajść is “behind” when the sun does it, and “to a place” when somebody drops in. Where a word's prefix
  // says one thing in one of its meanings and another in the next, each with its own.
  function labels(family, m) {
    if (!family || !family.other) return '';
    const piece = family.seg.split('|')[PL.prefixAt(family)], rows = PL.bySense(family, m);
    return rows.length > 1 ? `<section class="sense"><h2>What <span class="pfx" lang="pl">${esc(piece)}</span> says in each meaning</h2><dl class="uses labels">${rows.map(x => `<dt class="pfx">${esc(x.p)}</dt><dd>${esc(x.m)}</dd>`).join('')}</dl></section>` : '';
  }

  // A verb without a family of its own: zakopać, and what odkopać and wykopać are.
  function otherwise(L) {
    const mem = L && L.pos === 'verb' && PL.wordRow(L.lemma), prefix = mem && (/^([^|-]+)-\|/.exec(mem.seg) || [])[1];
    if (!prefix) return '';
    const rest = bare(L.lemma).slice(prefix.length), list = PL.PREFIX_SHAPES.filter(p => PL.stampOf(p) && p !== prefix).map(p => p + rest).filter(w => PL.glossOf(w)).map(PL.openWord).filter(B => B && B.pos === 'verb' && !B.made);
    return list.length ? `<section class="sense"><h2>With other prefixes</h2><table class="words"><tbody>${list.map(B => `<tr><th scope="row">${UI.link(B.lemma, UI.lemmaWord(B))}</th><td>${esc(PL.brief(sieFirst(B.m)))}</td></tr>`).join('')}</tbody></table></section>` : '';
  }

  // A word the dictionary lacks: Claude can write its page.
  function unknownWord(el, w) {
    const before = Ask.recall('word', w);
    if (before) { claudePage(el, w, before); return; }
    const meant = meantBy(w);
    el.innerHTML = `<p class="up-link"><a href="#apart">Take apart</a></p><h1 lang="pl">${esc(w)}</h1><p class="lead">This word is not in the dictionary.</p>
      ${meant.length ? `<section class="sense"><h2>Perhaps you mean</h2><ul class="plain">${meant.map(f => `<li>${UI.link(f.lemma || f.t, pl(f.t))}. <span class="soft">${md(PL.nearlyWhy(w, f))}.</span></li>`).join('')}</ul></section>` : ''}${offerPage()}`;
    pageByClaude(el, w);
  }

  const offerPage = () => (Claude.ready() ? '<div id="byClaude"><p><button class="btn plain" type="button">Ask Claude about it</button></p></div>' : '<p class="soft">With a key for Claude, under <a href="#settings">Settings</a>, pages for such words can be written on the spot.</p>');

  function pageByClaude(el, w) {
    const box = $('byClaude');
    if (box) box.querySelector('button').addEventListener('click', async () => {
      // the sentence it was met in, if it is in the text on the desk
      const met = result ? Tutor.sentencesOf(result).find(s => s.some(x => norm(x.t) === norm(w) || x.readings[0].word === w)) : null;
      const answer = await Ask.run(box, Tutor.word(w, met && met.map(x => x.t).join(' ')), { waiting: 'Claude is writing the page', draw: () => {} });
      if (!answer) { if (!box.innerHTML && box.isConnected) unknownWord(el, w); return; }
      Ask.remember('word', w, answer);
      if (box.isConnected) claudePage(el, w, answer);
    });
  }

  function claudePage(el, w, answer) {
    const d = Tutor.word(w).clean(answer.raw), parts = d.pieces || [{ t: d.w, r: 'root', g: '' }];
    const kind = [{ noun: 'Noun', verb: 'Verb', adjective: 'Adjective', adverb: 'Adverb' }[d.kind], d.kind === 'noun' && d.gender].filter(Boolean).join(', ');
    const said = [kind, d.kind === 'verb' && d.pf != null && (d.pf ? 'Perfective: the thing gets done' : 'Imperfective: ongoing, or again and again'),
      d.partner && `${d.pf ? 'For ongoing or repeated' : 'For once and done'}: ${UI.link(d.partner)}`, d.from && `From ${UI.link(d.from)}`].filter(Boolean);
    el.innerHTML = `
      <p class="up-link"><a href="#apart">Take apart</a></p>
      <h1 class="big-word">${parts.length > 1 ? UI.apart(parts) : UI.word(parts)}</h1>
      ${d.known ? `<p class="lead">${esc(d.m)}</p><p class="soft">${said.join('. ')}.</p>` : ''}
      ${d.steps.length ? `<p class="text">${UI.cap(UI.way({ way: d.steps }))}.</p>` : ''}${d.note ? `<p class="text">${md(d.note)}</p>` : ''}
      ${d.examples.length ? `<section class="sense"><h2>In sentences</h2><ul class="examples">${d.examples.map(e => `<li><span class="pl" lang="pl">${esc(plainText(e.pl))}</span> <span class="soft">${esc(e.en)}</span></li>`).join('')}</ul></section>` : ''}
      ${d.relatives.length ? `<section class="sense"><h2>Relatives</h2><table class="words"><tbody>${d.relatives.map(r => `<tr><th scope="row">${UI.link(plainText(r.w))}</th><td>${esc(r.m)}</td></tr>`).join('')}</tbody></table></section>` : ''}
      <p class="signed">Written by ${esc(Claude.nameOf(answer.model))}, ${Claude.money(answer.cost)}. Nobody has checked it. <button class="quiet" type="button" id="again">Throw it away</button></p>`;
    $('again').addEventListener('click', () => { Ask.forgetAnswer('word', w); unknownWord(el, w); });
  }

  // How Finnish has the word, for those who want to know (data/finnish.js, data/alike.js).
  function cousin(w) {
    const all = UI.cousins(w);
    return all.length ? `<section class="sense"><h2>In Finnish</h2>${all.map(({ m, text }) => `<p class="text">${md(`${UI.cap(text)}. ${m.n || ''}`)} <a class="soft" href="#table/${m.nest}">More like it</a></p>`).join('')}</section>` : '';
  }

  const plainText = s => s.replace(/\*/g, '');

  // The rest of its family, or, for words that only share a suffix, others made the same way.
  function relatives(nest, near) {
    const [title, more] = nest.kind === 'pattern' ? ['Made the same way', `All ${esc(nest.gloss)}`] : ['Relatives', `The whole family of <span class="pl" lang="pl">${esc(nest.root)}</span>`];
    return `<section class="sense"><h2>${title}</h2>${UI.words(near.slice(0, 12))}${near.length > 12 || nest.kind !== 'pattern' ? `<p><a href="#table/${nest.id}">${more}</a></p>` : ''}</section>`;
  }

  // Dictionary words that say they are built from this one.
  function built(w) {
    const partner = B => B.pair && bare(B.pair) === bare(w);      // unieważniać is on the line above already
    const list = PL.builtFrom(w).map(PL.openWord).filter(B => B && !partner(B)).slice(0, 16);
    return list.length ? `<section class="sense"><h2>Built from it</h2><table class="words"><tbody>${list.map(B => `<tr><th scope="row">${UI.link(B.lemma, UI.lemmaWord(B))}</th><td>${esc(PL.brief(sieFirst(B.m)))}</td></tr>`).join('')}</tbody></table></section>` : '';
  }

  // How the meaning got here; a word without steps of its own shows those of the word it is built from.
  function way(family, mem, L) {
    if (family && family.way.length) return `<p class="text">${UI.cap(UI.way(family))}.</p>`;
    let from = (mem && mem.from) || (L && L.row && L.row.from);
    for (let i = 0; from && i < 4; i++) {
      const B = (PL.MEMBER[from] || PL.MEMBER[`${from} się`] || [])[0];
      if (B && B.way.length) return `<p class="text">${UI.link(B.w)}: ${UI.way(B)}.</p>`;
      const next = B ? B.from : (PL.wordRow(from) || {}).from;
      from = next && next !== from ? next : null;
    }
    return '';
  }

  const cases = w => (PL.PREP[w] ? `<dl class="uses">${Object.entries(PL.PREP[w]).map(([c, m]) => `<dt>${esc(m)}</dt><dd>with the ${PL.CASE_NAME[c]}</dd>`).join('')}</dl>` : '');

  // koło is a wheel, and also "near".
  // piec is to bake, piec² a stove: another word with the same spelling
  function spelt(name) {
    const w = PL.unnumbered(name), other = PL.openWord(name === w ? `${w}²` : w);
    return other && !other.hidden && other.lemma !== name ? `<section class="sense"><h2>Spelt the same</h2><p>${UI.link(other.lemma)} <span class="soft">${esc(other.m)}</span></p></section>` : '';
  }

  function alsoSmall(w) {
    const m = PL.PREP[w] ? cases(w) : PL.LITTLE[w] && PL.LITTLE[w] !== (PL.LEX[w] || {}).m ? `<p class="lead">${esc(PL.LITTLE[w])}</p>` : '';
    return m ? `<section class="sense"><h2>Also a small word</h2>${m}</section>` : '';
  }

  // Prepositions, linking words and others that never change.
  function smallWord(el, w) {
    const row = PL.wordRow(w);
    el.innerHTML = `<p class="up-link"><a href="#apart">Take apart</a></p>${row ? `<h1 class="big-word">${UI.apart(PL.wordParts(row))}</h1>` : `<h1 lang="pl">${esc(w)}</h1>`}
      ${cases(w)}
      ${PL.LITTLE[w] ? `<p class="lead">${esc(PL.LITTLE[w])}</p>` : ''}<p class="soft">${/a woman is/.test(PL.LITTLE[w]) ? '' : 'It never changes its form.'}${row && row.from ? ` ${from(row.from)}.` : ''}</p>${row ? way(null, row, null) : ''}${cousin(w)}${built(w)}`;
  }

  // What kind of word it is, in a few plain facts.
  function facts(L, mem, twin) {
    const out = [];
    if (L) {
      if (L.pos === 'noun') out.push(`Noun, ${{ m1: 'masculine (a man)', m2: 'masculine (an animal)', m3: 'masculine (a thing)', f: 'feminine', n: 'neuter', pt: 'plural only' }[L.g] || ''}`);
      if (L.pos === 'adj') out.push('Adjective');
      if (L.pos === 'pron') out.push(L.num ? 'Number' : 'Pronoun');
      if (L.pos === 'verb' && !L.now) {
        const pair = L.pair || (mem && (mem.ipf || mem.pf)) || (twin && twin.w);
        out.push(L.asp === 'pf' ? 'Perfective: the thing gets done' : 'Imperfective: ongoing, or again and again');
        if (pair) out.push(`${L.asp === 'pf' ? 'For ongoing or repeated' : 'For once and done'}: ${UI.link(pair)}`);
      }
    } else if (mem) out.push({ n: 'Noun', v: 'Verb', adj: 'Adjective', adv: 'Adverb' }[mem.pos] || '');
    const base = (mem && mem.from) || (L && L.row && L.row.from);
    if (base && !(L && L.made)) out.push(from(base));
    return out.filter(Boolean);
  }

  // What it brings along, the way Polish dictionaries show it: czekać na coś, życzyć komuś czegoś.
  const SOME = { GEN: 'czegoś', DAT: 'komuś', ACC: 'coś', INS: 'czymś', LOC: 'czymś' };
  const WHAT = { kogoś: 'accusative for whom', komuś: 'dative for whom', coś: 'accusative for what', czegoś: 'genitive for what', czymś: 'instrumental for what' };
  // Verbs of motion need no rule for their prepositions, but the English word is another one than usual
  const GOING = { 'na ACC': 'to something, for something', 'po LOC': 'along something; after something' };
  function company(name) {
    const names = [name, ...(/ się$/.test(name) ? [] : [`${name} się`, `${name} sobie`])].filter(w => PL.asksOf(w).length);
    const line = (w, tail, m) => `<dt class="pl" lang="pl">${esc(w)} <b>${esc(tail)}</b></dt><dd>${esc(m)}</dd>`;
    const lines = names.flatMap(w => {
      const frame = PL.frameOf(w), cases = frame ? Object.keys(SOME).filter(c => ({ 'kogoś czegoś': 'ACC GEN', 'komuś czegoś': 'DAT GEN', 'komuś coś': 'DAT ACC', 'komuś czymś': 'DAT INS' }[frame]).includes(c)) : [];
      return [...(frame ? [line(w, frame, frame.split(' ').map(t => WHAT[t]).join(', '))] : []), ...PL.asksOf(w).filter(a => !cases.includes(a)).map(a => {
        const [c, prep] = a.split(' ').reverse(), some = a === 'z INS' ? 'kimś' : SOME[c];
        const own = prep && PL.meansWith(w, a), en = prep && (own === undefined ? PL.gloss1(PL.PREP[prep][c]) : own);
        const going = own === undefined && PL.isMotion(w) && GOING[a];
        return line(w, `${prep ? `${prep} ` : ''}${some}`, `${going ? `${going}: ` : en ? `${en} ${some === 'kimś' ? 'somebody' : 'something'}: ` : ''}${PL.CASE_NAME[c]}`);
      })];
    });
    const notes = [...new Set(names.map(PL.companyNote))].filter(Boolean);
    return lines.length ? `<section class="sense"><h2>What goes with it</h2><dl class="uses">${lines.join('')}</dl>${notes.map(n => `<p class="text">${md(n)}</p>`).join('')}</section>` : '';
  }

  // From rozwiązać, to untie; to solve
  function from(w) {
    const m = PL.brief(sieFirst(PL.glossOf(w)));
    return `From ${UI.link(w)}${m ? `, ${esc(m)}` : ''}`;
  }

  return { show, panel, keep };
})();
