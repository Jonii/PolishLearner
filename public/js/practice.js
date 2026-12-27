/* ═══════════════════════════════════════════════════════════════
   practice.js — One card at a time

   ask   the learner types, stamps or picks; a wrong answer stays on
         the card with an explanation of what it would have meant
   done  the word comes apart where it stands, with a one-line reason;
         the margin shows its table or its family
   Nothing moves on by itself: Enter or Next does.

   Help is a ladder in the margin, smallest step first. Rule, table
   and translation still earn half credit, choices a little less, the
   answer counts as a miss.

   A card with a sentence can also be written whole (the second choice
   above the card): then the English is given, whole.js shows what is
   off, and the ladder leads back to the sentence with one gap.

   Depends on: PL, SRS, UI, Speech, Stamps, Input, Ask, Claude, Tutor, Whole
   Exports: Practice (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Practice = (() => {
  'use strict';

  const { esc, md, norm } = PL;
  const $ = id => document.getElementById(id);
  const bare = w => (w || '').replace(/ się$/, '');
  const pl = w => `<em class="pl" lang="pl">${esc(w)}</em>`;

  let cur = null;          // the card on the table
  let stale = true;        // settings changed elsewhere: draw a new card when the view returns
  let onAnswer = () => {};

  const memberOf = it => (it.nest != null ? PL.NEST[it.nest].members[it.member] : null);
  const lexOf = it => PL.lexOf(it.ipf ? it.a : it.lemma);
  const isPhrase = it => /^(meaning|say|respond|read)$/.test(it.type);

  /* ── Drawing a card ── */

  function next() {
    const pick = SRS.next();
    stale = false;
    drawBar();
    if (!pick) {
      cur = null;
      $('intro').innerHTML = $('help').innerHTML = '';
      $('card').innerHTML = '<p class="ask">Nothing to practise here. Choose something else above.</p>';
      return;
    }
    cur = Object.assign(pick, { it: pick.item, state: 'ask', misses: 0, tried: [], near: false, shown: false, used: {}, opts: null, doneAt: 0, slips: new Set(), judged: null, other: false });
    draw();
  }

  // The meaning of the word in the cue, without the finer points in brackets.
  const cueMeaning = it => {
    const w = bare(it.cue), m = PL.brief(it.cueM || (w && ((PL.LEX[w] || {}).m || PL.LITTLE[w])) || '');
    return m.replace(/\s*\([^)]*\)/g, '') || m;
  };

  // Where there are stamps to press, a phone must not cover them with its keyboard.
  const quietKeys = size => (size === 'pfx' && !matchMedia('(pointer: fine)').matches ? ' inputmode="none"' : '');

  const blank = (it, size = '') => {
    const cue = it.like ? `<span class="under">${md(it.like)}</span>`
      : it.cue && it.type !== 'say' && it.type !== 'stamp' ? `<span class="under">${pl(UI.cite(it.cue))} ${esc(cueMeaning(it))}</span>` : '';
    return `<span class="slot ${size}"><input id="answer" type="text"${quietKeys(size)} lang="pl" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="Your answer">${cue}</span>`;
  };

  const GAP = '<span class="gap" aria-label="missing"></span>';      // where nothing is typed

  // The big line of the card. `done`: with the answer in it, taken apart.
  function stage(it, done) {
    const parts = PL.cardParts(it);
    const open = () => UI.apart(parts);
    // While the meaning is being asked, only the root is explained.
    // What the root means, unless that is all there is to it: kran, tap
    const tells = p => p.r === 'root' && !(parts.every(q => q === p || q.r === 'end') && norm(it.a).includes(norm(p.g)));
    const rootOnly = () => UI.apart(parts.map(p => (tells(p) ? p : { ...p, g: '' })));
    const mark = () => `<span class="mark">${UI.word(parts)}</span>`;
    // "What is się doing here?" underlines that word and not the verb beside it.
    const about = w => it.word.split(' ').map(t => (norm(t) === w ? `<span class="mark"><span class="w">${esc(t)}</span></span>` : esc(t))).join(' ');
    switch (it.type) {
      case 'cloze': return UI.sentence(it, done ? open() : it.fmt === 'type' ? blank(it) : GAP);
      case 'build': return done ? open() : blank(it, 'wide');
      case 'stamp': return done ? open() : `${blank(it, 'pfx')}<span class="rest"><span lang="pl">${esc(it.word)}</span><span class="under">${esc(cueMeaning(it))}</span></span>`;
      case 'say': return done ? `<span lang="pl">${esc(it.a)}</span>` : blank(it, 'wide');
      case 'decode': {
        // Its meaning would say which Finnish word it is; afterwards it stands in the line below.
        const w = it.kin && (!done || parts.length < 2) ? UI.word(parts) : done ? open() : rootOnly();
        return it.ctx ? UI.sentence(it, w) : w;
      }
      case 'why': case 'sense': return UI.sentence(it, done ? open() : PL.RULES[it.rule].about ? about(PL.RULES[it.rule].about) : mark());
      case 'lemma': {
        const line = it.root ? '' : UI.sentence(it, done ? open() : mark());
        const from = `<span class="from">${it.root ? (done ? open() : mark()) : pl(it.word)} <span class="says">${it.root ? 'is built from' : 'is a form of'}</span> ${
          done ? UI.link(it.a) : blank({ type: 'lemma' })}</span>`;
        return line + from;
      }
      case 'meaning': case 'read': return `<span lang="pl">${UI.nl(it.word)}</span>`;
      default: return it.pre || it.post ? UI.sentence(it, done ? `<b>${esc(it.a)}</b>` : GAP) : done ? `<b lang="pl">${esc(it.a)}</b>` : '';
    }
  }

  // Would the translation give the answer away?
  const secretTr = it => it.type === 'why' || it.type === 'sense' || it.type === 'read' || (it.type === 'decode' && (it.ctx || it.kin)) || (it.type === 'respond' && !it.showTr);
  const question = it => it.q || (it.type === 'cloze' && PL.RULES[it.rule].q) || (it.nest == null ? 'Which form fits?' : PL.NEST[it.nest].kind === 'pattern' ? 'Which word fits?' : 'Which word of this family fits?');
  const translation = it => (it.type === 'decode' && !it.ctx && !it.kin ? '' : it.tr);

  function draw() {
    const { it, rule, isNew, whole } = cur;
    const typed = whole || it.fmt === 'type';
    $('card').className = `card is-${whole ? 'whole' : it.type}`;
    $('card').innerHTML = `
      <p class="ask" id="ask">${whole ? 'Say it in Polish, the whole sentence.' : md(question(it))}</p>
      ${whole ? `<div class="stage talk" id="stage" lang="en">${UI.nl(it.tr)}</div>
      <textarea id="answer" lang="pl" rows="1" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="The sentence in Polish"></textarea>`
    : `<div class="stage ${isPhrase(it) && it.type !== 'say' ? 'talk' : ''}" id="stage" lang="pl">${stage(it, false)}</div>`}
      <p class="tr" id="tr"${whole || secretTr(it) || !translation(it) ? ' hidden' : ''}>${UI.nl(translation(it))}</p>
      <div class="picks" id="picks"></div>
      <div class="say" id="say" role="status"></div>
      <div class="ctl" id="ctl">${typed ? '<button class="btn" id="check" type="button">Check</button>' : ''}</div>`;

    const input = $('answer');
    if (input) {
      Input.attach(input);
      $('ctl').append(Input.bar(input));
      $('check').addEventListener('click', () => check(input.value));
      input.addEventListener('input', () => {
        input.classList.remove('wrong');
        if (cur.whole) { input.style.height = 'auto'; input.style.height = `${input.scrollHeight + 3}px`; }
      });
    }
    if (it.type === 'stamp') drawStamps();
    else if (!typed) drawChoices();
    if (whole && SRS.state.prefs.words) cur.used.words = true;

    $('intro').innerHTML = isNew ? introHTML(rule, it) : '';
    if (!whole && SRS.state.prefs.table && tableKind(it) === 'pattern') cur.used.table = true;
    drawHelp();
    arrive(input);
  }

  function introHTML(rule, it) {
    const stamp = UI.stampOfRule(rule);
    return `${stamp ? Stamps.svg(stamp, 'big') : ''}<p class="soft">New rule</p><h2>${md(rule.t)}</h2><p>${md(rule.x)}</p>${UI.finnish(rule, it)}`;
  }

  // Put the card in view and the cursor where the answer goes.
  function arrive(input) {
    if ($('card').getBoundingClientRect().top < 0) $('desk').scrollIntoView({ block: 'start' });
    (input || $('card')).focus({ preventScroll: true });
  }

  /* ── Choices and stamps ── */

  // Drawn once a card, so that the ladder can say how many there will be.
  const choicesOf = card => (card.choices === undefined ? (card.choices = PL.optionsFor(card.it)) : card.choices);
  const NUMBER = { 2: 'two', 3: 'three', 4: 'four' };

  function drawChoices() {
    if (cur.opts) return true;
    cur.opts = choicesOf(cur);
    if (!cur.opts) return false;
    const polish = cur.it.fmt === 'type' || cur.it.type === 'respond' || cur.it.type === 'cloze';
    $('picks').className = 'picks';
    $('picks').innerHTML = cur.opts.map((o, i) => `<button class="pick" type="button" data-i="${i}"><kbd>${i + 1}</kbd><span${polish ? ' class="pl" lang="pl"' : ''}>${md(o)}</span></button>`).join('');
    $('picks').onclick = e => { const b = e.target.closest('.pick'); if (b) choose(+b.dataset.i); };
    return true;
  }

  function choose(i) {
    const b = document.querySelector(`.pick[data-i="${i}"]`);
    if (!cur || cur.state !== 'ask' || !cur.opts || !b || b.disabled) return;
    const value = cur.opts[i];
    if (isRight(value)) finish();
    else { b.disabled = true; wrong(value); miss(whyNot(value, true)); }
  }

  function drawStamps(only) {
    $('picks').className = `picks stamps${only ? ' few' : ''}`;
    $('picks').innerHTML = (only || Stamps.ORDER).map(k => `<button class="stamp-key" type="button" data-k="${k}">${Stamps.svg(k)}<span lang="pl">${PL.PREFIX_FAMILY[k][0]}-</span></button>`).join('');
    $('picks').onclick = e => {
      const b = e.target.closest('.stamp-key');
      if (!b || b.disabled || cur.state !== 'ask') return;
      if (b.dataset.k === cur.it.stamp) { finish(); return; }
      b.disabled = true;
      if (thisPrefixToo(b.dataset.k)) return;
      wrong(PL.PREFIX_FAMILY[b.dataset.k][0]);
      miss(notThisPrefix(b.dataset.k));
    };
  }

  /* ── Checking ── */

  const answers = it => [it.a].concat(it.alt || []);
  const isRight = v => answers(cur.it).some(a => norm(a) === norm(v));

  function check(value) {
    if (!cur || cur.state !== 'ask' || !norm(value)) return;
    if (cur.whole) { checkWhole(value); return; }
    if (cur.it.type === 'stamp') { checkStamp(norm(value)); return; }
    const { is, hint } = PL.filled(cur.it, value);
    if (is === 'right') { cur.mine = value.trim(); finish(); return; }
    if (is === 'also') { say('Też dobrze.', md(hint)); $('answer').select(); return; }      // costs nothing, and the card goes on
    if (is !== 'wrong' && !cur.near) { almost(md(hint)); return; }
    wrong(value);
    miss(is === 'order' ? md(hint) : whyNot(value, false), true);
  }

  // A whole sentence. The rule is judged by its own word; what goes wrong around it is worth half a point,
  // and the rules behind that come back sooner.
  function checkWhole(text) {
    const j = PL.judge(cur.it, text), wrong = j.diffs.filter(d => d.wrong), letters = wrong.every(d => d.kind === 'letters');
    cur.judged = j;
    if (j.also) { alsoWhole(j.also); return; }
    if (!wrong.length && !j.diffs.some(d => d.wrong === null)) { finish(); return; }
    if (!cur.tried.includes(text.trim())) cur.tried.push(text.trim());
    if (!wrong.length) { otherWords(j); return; }
    if (letters && !cur.near) cur.near = true;
    else {
      if (j.own === 'wrong') { cur.misses++; mixed(j.blank.map(y => ((j.diffs.find(d => d.y === y) || {}).x || y).t).join(' ')); }
      else cur.used.slip = true;
      wrong.forEach(d => { if (d.rule && d.rule !== cur.it.rule) cur.slips.add(d.rule); });
    }
    say(letters ? 'Prawie!' : 'Jeszcze raz.', Whole.marked(j));
    $('answer').focus({ preventScroll: true });
  }

  // Right, but without what the card is about. The learner may leave it at that.
  function alsoWhole(hint) {
    say('Też dobrze.', `${md(hint)}<p class="ctl"><button class="btn plain" id="keep" type="button">Keep it and see ours</button></p>`);
    $('keep').addEventListener('click', () => { cur.other = true; finish(); });
  }

  // No mistake in it, but not our words: does it say the same? The learner may leave it at that.
  function otherWords(j) {
    say('Innymi słowami.', `There is no mistake to be seen, but these are not our words, so it may say the same or not.${Whole.maybe(j)}
      <div id="opinion"></div>
      <p class="ctl"><button class="btn plain" id="keep" type="button">Keep it and see ours</button>${Claude.ready() ? '<button class="quiet" id="askWhole" type="button">Ask Claude whether it works</button>' : ''}</p>`);
    $('keep').addEventListener('click', () => { cur.other = true; finish(); });
    if ($('askWhole')) $('askWhole').addEventListener('click', e => {
      e.target.remove();
      Ask.run($('opinion'), Tutor.check(cur.tried[cur.tried.length - 1], { meant: cur.it.tr, ours: cur.it.pre + cur.it.a + cur.it.post }), { waiting: 'Claude is reading yours', draw: Ask.checked($('opinion'), false) });
    });
  }

  // The prefix alone, with its hyphen, or the whole word.
  function checkStamp(v) {
    const { it } = cur, whole = norm(it.a + it.word);
    const typed = v.replace(/\s*-\s*$/, '');
    if (typed === norm(it.a) || v === whole || v === bare(whole)) { finish(); return; }
    const key = PL.stampOf(typed);
    if (key === it.stamp && !cur.near) { almost('The right prefix, but it changes its spelling before this verb.'); return; }
    if (key && thisPrefixToo(key)) { if (cur.state === 'ask') $('answer').select(); return; }
    wrong(typed);
    miss(key && key !== it.stamp ? notThisPrefix(key) : 'Not this time.', true);
  }

  // Another prefix that makes a word with the same meaning, or one that begins the same: no mistake, but the card goes on.
  function thisPrefixToo(key) {
    const x = PL.otherPrefix(cur.it, key);
    if (!x) return false;
    if (x.own) { finish(); return true; }
    say(x.same ? 'Też dobrze.' : 'Prawie!', `${UI.link(x.w)} is ‘${esc(x.m)}’. ${x.same ? 'Which other prefix does it?' : `This one is ‘${esc(PL.NEST[cur.it.nest].members[cur.it.member].m)}’.`}`);
    return true;
  }

  // Right idea, wrong letters: one free correction.
  function almost(text) {
    cur.near = true;
    say('Prawie!', text);
    $('answer').focus();
  }

  // What was given instead. Only the first wrong answer to a card is counted: the next ones are half guesses.
  function wrong(value) { cur.tried.push(value); mixed(value); }
  function mixed(value) { if (!cur.slipped) cur.slipped = { ...SRS.slip(cur.it, value) }; }

  function miss(html, typed) {
    cur.misses++;
    say('Jeszcze raz.', html);
    const input = $('answer');
    if (typed) { input.classList.add('wrong'); input.select(); }
    const shaken = typed ? input : $('picks');
    shaken.classList.remove('shake');
    void shaken.offsetWidth;
    shaken.classList.add('shake');
  }

  const say = (verdict, html) => { $('say').innerHTML = `<b lang="pl">${verdict}</b> ${html}`; };

  /* ── What the wrong answer would have meant ── */

  const hasSie = s => /(^| )się( |$)/.test(norm(s));

  const colour = (form, lemma, key) => UI.word(PL.parts(form, { lemma, key }));
  const meansLine = m => `${UI.member(m)} is ‘${esc(PL.brief(m.m))}’${m.fi ? `, ${md(`_${m.fi}_`)}` : ''}.`;

  function whyNot(value, picked) {
    const { it } = cur, v = norm(value);
    if (it.type === 'why') return wrongReason(value);
    const known = it.whyNot && Object.keys(it.whyNot).find(k => norm(k) === v);
    if (known) return md(it.whyNot[known]);
    if (it.type === 'sense') {
      const L = lexOf(it), key = Object.keys(L.forms).find(k => k.includes('.') && PL.formSense(L, k) === value);
      return key ? `That would be ${colour(L.forms[key][0], L.lemma, key)}.` : 'Not this one.';
    }
    if (it.kin) {
      const other = PL.NEST[it.nest].members.find(m => `_${m.fi}_` === value);
      return `${md(value)} goes with ${UI.member(other)}, ‘${esc(PL.brief(other.m))}’.`;
    }
    if (it.type === 'decode') {
      const other = PL.NEST[it.nest].members.find(m => m.m === value) || PL.NESTS.flatMap(n => n.members).find(m => m.m === value);
      return other ? `That is ${UI.member(other)}.` : 'Not this one.';
    }
    if (it.type === 'meaning') {
      const p = PL.PHRASES.find(x => x.en === value);
      return p ? `That is ${pl(p.pl)}.` : 'Not this one.';
    }
    if (isPhrase(it)) {
      const p = PL.PHRASES.find(x => norm(x.pl) === v);
      return p ? `${pl(p.pl)} means ‘${esc(p.en)}’.` : 'Not this one.';
    }
    if (it.type === 'lemma') {
      if (PL.LEX[v] || PL.MEMBER[v]) return `${pl(value)} is a word, but not the one behind ${pl(it.word)}.`;
      return it.root ? 'Look for a shorter word inside it. Sounds may have changed.' : 'The dictionary has verbs in <span class="pl">-ć</span> and nouns in the singular, as the subject of a sentence.';
    }
    PL.meet(v);      // the dictionary may know the word
    const hits = PL.FORM_INDEX[v.replace(/^się | się$/, '')] || [], L = lexOf(it), beside = it.nest != null && besides(it, value, hits);
    if (beside) return meansLine(beside);
    const relative = (PL.MEMBER[value] || PL.MEMBER[v] || [])[0];
    if (it.nest != null && relative) return meansLine(relative);
    const own = L && hits.filter(h => h.lemma === L.lemma);
    const j = own && own.length && joinedWrong(it, own, value.trim());
    if (j) return j;
    const goes = hits.map(h => PL.goesWith(PL.LEX[h.lemma], PL.cellOf(it), v)).find(Boolean);
    if (goes) return `${colour(value.trim(), hits[0].lemma, PL.cellOf(it))} goes with ${goes}.`;
    if (own && own.length && hasSie(it.a) && !hasSie(v)) return `Without ${pl('się')} it is ${UI.link(L.lemma)}, ${esc(PL.brief(L.m))}.`;
    if (own && own.length) {
      const labels = [...new Set(own.map(h => PL.formLabel(L, h.key)))].slice(0, 2);
      return `${colour(value.trim(), L.lemma, own[0].key)} is the ${esc(labels.join(' or '))}.`;
    }
    if (hits.length) {
      const H = PL.LEX[hits[0].lemma];
      return `${colour(value.trim(), H.lemma, hits[0].key)} is a form of ${UI.link(H.lemma)}, ${esc(PL.brief(H.m))}.`;
    }
    return picked ? 'Not this one.' : 'Not a form I know.';
  }

  // Wiem for znam, _tietää_ for _tuntea_: another word of the same comparison with Finnish.
  function besides(it, value, hits) {
    const nest = PL.NEST[it.nest], me = nest.members[it.member], own = w => w === value || hits.some(h => h.lemma === bare(w));
    return me.fi && !own(me.w) ? nest.members.find(m => own(m.w) && hasSie(m.w) === hasSie(value)) : null;
  }

  // The right word in the wrong form, where the reason lies in another part of the sentence.
  function joinedWrong(it, own, value) {
    const L = lexOf(it), said = PL.movedIn(it);
    if (said && own.every(h => /^past\.[12]/.test(h.key))) return `The ending that says who is on ${pl((it.pre.match(/\p{L}*by\p{L}*|będ\p{L}+/giu) || ['the word before']).pop())} already.`;
    if (it.rule !== 'SEN:ktory') return '';
    const j = PL.jointIn(it), want = PL.cellOf(it).split('.')[0], sorts = [...new Set(own.map(h => h.key.split('.')[0]))];
    if (!j || !j.stands) return '';
    const fits = sorts.includes(want) || (/[pv]/.test(want) && sorts.some(s => /[pv]/.test(s)) && !/NOM|ACC/.test(PL.caseOf(it)));
    if (!fits) return `${colour(value, L.lemma, own[0].key)} is ${esc(sorts.map(s => PL.ADJ_SLOT_WORDS[s]).join(' or '))}, but it stands for ${j.stands.to.map(x => pl(x.t)).join(' and ')}.`;
    return `The gender is right, the case is not. Look at what its own half of the sentence needs.`;
  }

  // "It receives something" → "Then it would be gazecie."
  function wrongReason(value) {
    const { it, rule } = cur, L = lexOf(it), key = PL.cellOf(it) || '';
    const other = rule.not.map(id => PL.RULES[id]).find(r => r.why === value);
    if (rule.about && other) {
      const eg = PL.BY_RULE[other.id].find(x => x.type === 'cloze');
      return eg ? `That is what it does in ${pl(eg.pre + eg.a + eg.post)}` : 'Not this one.';
    }
    const cell = other && key.replace(/[A-Z]+$/, other.kind);
    const form = cell && L.forms[cell] && L.forms[cell][0];
    if (!form) return 'Not this one.';
    if (norm(form) === norm(it.word)) return 'The form would be the same, but look at the words around it.';
    return `Then it would be ${colour(form, L.lemma, cell)}.`;
  }

  function notThisPrefix(key) {
    const { it } = cur;
    const made = PL.PREFIX_FAMILY[key].map(p => PL.MEMBER[p + it.word]).find(Boolean);
    return made ? meansLine(made[0]) : `<span class="pfx pl" lang="pl">${PL.PREFIX_FAMILY[key][0]}-</span>: ${md(UI.ruleSense(PL.RULES[`PFX:${key}`]))}.`;
  }

  /* ── Help ── */

  const patternOf = rule => PL.PATTERNS[rule.pattern] || PL.PATTERNS[PL.GROUP[rule.group].pattern];
  const isGrid = rule => { const p = patternOf(rule); return !!p && p.kind === 'grid' && p.rules.includes(rule.id); };

  function tableKind(it) {
    if (isPhrase(it)) return it.type !== 'meaning' && PL.PHRASES.some(p => p.rule === it.rule) ? (it.type === 'say' ? 'among' : 'phrases') : null;
    if (it.type === 'lemma') return 'alternations';
    if (isGrid(cur.rule)) return 'grid';
    if (it.nest != null) return cur.rule.pattern ? 'pattern' : /:STORY$/.test(cur.rule.group) ? null : 'affixes';      // no pattern to show there
    return PL.patternFor(it) ? 'pattern' : null;
  }

  function tableHTML(it) {
    switch (tableKind(it)) {
      case 'phrases': return `<h2>${md(PL.RULES[it.rule].t)}</h2>${UI.phrases(PL.PHRASES.filter(p => p.rule === it.rule))}`;
      case 'among': return `<h2>One of these</h2><ul class="plain pl" lang="pl">${among(it).map(p => `<li>${esc(p.pl)}</li>`).join('')}</ul>`;
      case 'alternations': return UI.pattern(PL.PATTERNS.alternations);
      case 'affixes': return UI.affixes(cur.rule, memberOf(it));
      case 'grid': {
        const own = (memberOf(it) || {}).w || PL.norm(it.a);
        return UI.pattern(patternOf(cur.rule), it.type === 'decode' ? null : own, cur.rule.id, own);
      }
      default: return UI.pattern(PL.patternFor(it), bare(it.lemma));
    }
  }

  // The phrase among others of its kind, without what they mean. Once drawn, the list stays as it is.
  const among = it => (cur.among = cur.among || PL.shuffle([it.phrase, ...PL.shuffle(PL.PHRASES.filter(p => p.rule === it.rule && p !== it.phrase)).slice(0, 8)]));

  const TABLE_IS = { phrases: 'the phrases of this kind', among: 'a few phrases, and it is one of them', alternations: 'sounds that change', affixes: 'what each piece does', grid: 'others made the same way', pattern: 'how words like it change' };

  // Knowing that the prefix means "over again" here narrows it down without giving the word away.
  // Not when the cue shows the prefix already (przepisać → przepis).
  const prefixHelps = it => { const m = PL.memberIn(it); return !!m && !!m.p && !it.ipf && it.type !== 'lemma' && (it.type !== 'build' || /^(PFX|ASP):/.test(it.rule)); };

  // “The sultan’s council, the room where it met …”: the road a word has come, up to the last step. For a phrase, what it
  // says word for word. Not where that is the answer.
  const roadOf = it => (isPhrase(it) ? (it.lit ? [it.lit] : []) : it.type === 'decode' && memberOf(it) ? PL.memberIn(it).way : []);
  const roadHelps = it => {
    const a = norm(isPhrase(it) ? PL.gloss1(it.phrase ? it.phrase.en : it.a) : PL.brief(it.a)).replace(/^(to|a|an|the) /, ''), way = roadOf(it);
    return way.length > 0 && !way.some(w => norm(w).includes(a));
  };

  // Which Finnish word is built like it: the pieces, but not yet the meaning.
  const piecesHelp = it => !!it.kin && !!memberOf(it).pieces && !memberOf(it).set && PL.cardParts(it).length > 1;

  // The noun a który stands for gives its gender and number; the case is left to find.
  const standsFor = it => { const j = it.rule === 'SEN:ktory' && it.fmt === 'type' ? PL.jointIn(it) : null; return j && j.stands ? j.stands.to : null; };

  // The steps this card offers, smallest help first.
  // A list says what it lists: “telling the time”. The rest are tables of forms.
  function tableIs(it, kind) {
    const p = kind === 'pattern' && PL.patternFor(it);
    return p && p.kind === 'list' ? md(p.t.replace(/^\p{Lu}(?=\p{Ll}| )/u, c => c.toLowerCase())) : TABLE_IS[kind];
  }
  function steps() {
    const { it, isNew } = cur, kind = tableKind(it);
    if (cur.whole) {
      return [['words', 'Words', 'as in the dictionary; costs nothing'], ['rule', 'Rule', 'what to look for'],
        ['gap', 'One gap', 'the sentence, with one word left to you'], ['answer', 'Answer', 'counts as a miss']];
    }
    return [
      prefixHelps(it) && ['prefix', 'Prefix', 'what it adds here'],
      roadHelps(it) && ['road', 'Literally', isPhrase(it) ? 'what it says word for word' : 'what it said at first'],
      standsFor(it) && ['stands', 'Stands for', 'where it takes its gender from'],
      !isNew && it.type !== 'why' && it.type !== 'stamp' && ['rule', 'Rule', 'what to look for'],
      kind && ['table', 'Table', tableIs(it, kind)],
      (it.type === 'why' || it.type === 'sense') && ['tr', 'Translation', 'what the sentence says'],
      piecesHelp(it) && ['pieces', 'Pieces', 'what the parts of the word say'],
      it.kin && ['tr', 'Meaning', 'what the Polish word means'],
      it.fmt === 'type' && (it.type === 'stamp' || choicesOf(cur)) && ['choices', 'Choices', `pick one of ${it.type === 'stamp' ? 'four' : NUMBER[choicesOf(cur).length]}`],
      ['answer', 'Answer', 'counts as a miss'],
    ].filter(Boolean);
  }

  function drawHelp() {
    const { it, rule, used } = cur;
    const left = steps().filter(([id]) => !used[id]);
    const pinnable = used.table && tableKind(it) === 'pattern';
    $('help').innerHTML = `
      ${used.words && cur.whole ? `<section><h2>The words</h2>${Whole.words(it)}<label class="pin"><input type="checkbox" id="pinWords"${SRS.state.prefs.words ? ' checked' : ''}> Always show the words</label></section>` : ''}
      ${used.prefix ? `<section><h2>What the prefix adds here</h2><p><b class="pfx">${esc(PL.memberIn(it).p)}</b></p></section>` : ''}
      ${used.road ? `<section><h2>Literally</h2><p>${roadOf(it).map(w => `‘${esc(w)}’`).join(', then ')}</p></section>` : ''}
      ${used.pieces ? `<section><h2>The pieces</h2><p class="opened">${UI.apart(PL.cardParts(it))}</p></section>` : ''}
      ${used.stands ? `<section><h2>Stands for</h2><p>${standsFor(it).map(x => pl(x.t)).join(' and ')}</p></section>` : ''}
      ${used.rule ? `<section><h2>${md(rule.t)}</h2><p>${md(rule.x)}</p>${UI.finnish(rule, it)}</section>` : ''}
      ${used.table ? `<section class="hint-table">${tableHTML(it)}${pinnable ? `<label class="pin"><input type="checkbox" id="pin"${SRS.state.prefs.table ? ' checked' : ''}> Keep tables like this open</label>` : ''}</section>` : ''}
      <ul class="ladder">${left.map(([id, name, what]) => `<li><button type="button" data-step="${id}"><b>${name}</b> <span>${what}</span></button></li>`).join('')}</ul>`;
    if (pinnable) $('pin').addEventListener('change', e => SRS.setPref('table', e.target.checked));
    if ($('pinWords')) $('pinWords').addEventListener('change', e => SRS.setPref('words', e.target.checked));
  }

  function help(step) {
    if (!cur || cur.state !== 'ask' || cur.used[step] || !steps().some(([id]) => id === step)) return;
    if (step === 'answer') { cur.shown = true; finish(); return; }
    if (step === 'choices') {
      if (cur.it.type === 'stamp') drawStamps(fourStamps(cur.it.stamp));
      else if (!drawChoices()) return;
    }
    cur.used[step] = true;
    if (step === 'gap') { cur.whole = false; cur.near = false; draw(); return; }
    if (step === 'tr') $('tr').hidden = false;
    drawHelp();
    if ($('answer')) $('answer').focus({ preventScroll: true });
  }

  // The right stamp and three that also make a real verb here, in their usual order.
  function fourStamps(right) {
    const exists = k => PL.PREFIX_FAMILY[k].some(p => PL.MEMBER[p + cur.it.word]);
    const others = PL.shuffle(Stamps.ORDER.filter(k => k !== right && !PL.otherPrefix(cur.it, k))).sort((a, b) => exists(b) - exists(a)).slice(0, 3);
    return Stamps.ORDER.filter(k => k === right || others.includes(k));
  }

  /* ── After the answer ── */

  function resultOf() {
    if (cur.shown || cur.misses) return 'wrong';
    if (cur.other && cur.judged.own !== 'right') return 'other';
    if (cur.used.choices) return 'choice';
    return Object.keys(cur.used).some(k => k !== 'words') ? 'hint' : 'clean';
  }

  function finish() {
    const { it, rule, whole } = cur;
    cur.state = 'done';
    cur.doneAt = Date.now();
    cur.result = resultOf();
    const step = SRS.record(it, cur.result);
    const verdict = cur.shown ? '' : cur.other ? 'Innymi słowami.' : cur.misses ? 'Udało się!' : cur.result === 'clean' ? 'Dobrze!' : 'Dobrze.';
    const slips = [...cur.slips].filter(id => id !== rule.id && SRS.met(id));
    if (slips.length) SRS.nudge(slips);
    if (whole && !cur.judged) cur.judged = PL.judge(it, it.pre + it.a + it.post);

    $('ask').innerHTML = `${verdict ? `<b lang="pl">${verdict}</b> ` : ''}${step.to > step.from && step.to > 1 ? `<span class="up">${UI.level(rule.id)} This rule is now ${UI.LEVELS[step.to]}.</span>` : ''}` || '&nbsp;';
    $('stage').innerHTML = whole ? Whole.open(cur.judged, it.tr) : stage(it, true);
    if (whole) { $('stage').lang = 'pl'; $('answer').remove(); }
    $('tr').hidden = !translation(it);
    document.querySelectorAll('.pick').forEach(b => { b.disabled = true; b.classList.toggle('right', isRight(cur.opts[+b.dataset.i])); });
    if (it.type === 'stamp') { $('picks').innerHTML = ''; }
    if (it.fmt === 'type' && it.type !== 'stamp') $('picks').innerHTML = '';
    $('say').innerHTML = '';
    $('ctl').innerHTML = `<button class="btn" id="next" type="button">Next</button>
      ${Speech.available ? '<button class="quiet" id="listen" type="button">Listen</button>' : ''}
      ${Claude.ready() ? '<button class="quiet" id="askClaude" type="button">Ask Claude</button>' : ''}
      ${it.own ? '<button class="quiet" id="drop" type="button">Remove this card</button>'
    : '<button class="quiet" id="flag" type="button" aria-pressed="false" title="Remember this card as doubtful; the list is under Settings">Something off?</button>'}`;
    $('ctl').insertAdjacentHTML('beforebegin', `<div class="after" id="after">${!whole ? '' : cur.shown && cur.tried.length ? Whole.last(cur.judged) : Whole.yours(cur.judged)}${afterHTML()}${againHTML()}${slips.length ? `<p class="soft">Back sooner after this: ${slips.map(id => `<a href="#rules/${encodeURIComponent(id)}">${md(PL.RULES[id].t)}</a>`).join(', ')}.</p>` : ''}</div>`);
    $('intro').innerHTML = '';
    $('help').innerHTML = marginHTML();

    $('next').addEventListener('click', next);
    const again = document.querySelector('.again [data-mix]');
    if (again) again.addEventListener('click', () => { SRS.setScope('mix', again.dataset.mix); next(); });
    if ($('askClaude')) $('askClaude').addEventListener('click', e => {
      e.target.remove();
      $('ctl').insertAdjacentHTML('afterend', '<div class="talk-box" id="talk"></div>');
      Ask.talk($('talk'), { it, tried: cur.tried });
    });
    if ($('listen')) $('listen').addEventListener('click', () => Speech.say(spoken(it)));
    if ($('drop')) $('drop').addEventListener('click', e => { SRS.removeOwn(it.id); e.target.replaceWith('Removed.'); $('next').focus({ preventScroll: true }); });
    if ($('flag')) $('flag').addEventListener('click', e => {
      const on = SRS.flag(it.id);
      e.target.setAttribute('aria-pressed', on);
      e.target.textContent = on ? 'Noted, thank you' : 'Something off?';
    });
    UI.comeApart(document.querySelector('#stage .open'));
    $('next').focus({ preventScroll: true });
    if ($('next').getBoundingClientRect().bottom > innerHeight) $('next').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    addTrail(it, cur.result);
    drawBar();
    onAnswer();
  }

  // A sentence often has more than one right answer. If the learner found another than ours, say what it is.
  function alsoRight() {
    const { it, mine } = cur;
    if (!mine || it.type !== 'cloze' || norm(mine) === norm(it.a)) return '';
    if (PL.inOrder(mine) === PL.inOrder(it.a)) {
      return / się$/.test(norm(mine)) && /^\s*([.,;:!?…]|$)/.test(it.post) ? `<p>Yours is possible too, but ${pl('się')} would rather go before the verb.</p>` : `<p>Yours is just as right: ${pl('się')} can stand on either side of the verb here.</p>`;
    }
    if (/(^| )pani?( |$)/.test(norm(mine)) && !/(^| )pani?( |$)/.test(norm(it.a))) return '<p>Yours is just as right, and polite: it is what you say to a stranger.</p>';
    PL.meet(norm(mine));
    const L = lexOf(it), hits = PL.FORM_INDEX[norm(mine)] || [], own = hits.find(h => L && h.lemma === L.lemma), hit = own || hits[0];
    if (!hit) return '<p>Yours is just as right.</p>';
    const H = PL.LEX[hit.lemma], word = colour(mine, H.lemma, hit.key);
    const sense = (PL.glossIn(H.m, it.tr) || PL.brief(H.m)).replace(/^(?!to )/, H.pos === 'verb' ? 'to ' : '');
    if (!own) return `<p>Yours is just as right: ${H.lemma === norm(mine) ? UI.link(H.lemma, word) : `${word}, from ${UI.link(H.lemma)}`}, ${esc(sense)}.</p>`;
    return `<p>Yours is just as right: ${word}, ${H.pos === 'verb' ? `‘${esc(PL.formSense(H, hit.key))}’` : esc(PL.formLabel(H, hit.key))}.</p>`;
  }

  // One or two lines on why the word looks the way it does; the whole rule only while it is young
  // or was just missed.
  function afterHTML() {
    const { it, rule, isNew, level, result, used } = cur;
    const m = memberOf(it), L = lexOf(it), key = PL.cellOf(it);
    const lines = [alsoRight()];
    if (m) {
      const from = it.ipf ? m.w : m.from;
      const bits = [UI.way(PL.memberIn(it)), from && `from ${UI.link(from)}${from !== it.cue && !it.ipf ? `, ${esc(PL.brief(m.fm || PL.meaningOf(from, PL.NEST[m.nest])))}` : ''}`].filter(Boolean);
      // In a sentence the translation shows one meaning; the word has others.
      const whole = it.type === 'cloze' || (it.type === 'decode' && it.ctx) ? `${UI.link(m.w)}: ${esc(m.m)}.` : '';
      lines.push(`<p>${whole} <span class="soft">${UI.cap(bits.join(', '))}${bits.length ? '.' : ''}</span></p>`);
    } else if (isPhrase(it)) {
      if (it.lit) lines.push(`<p>Literally ‘${esc(it.lit)}’.</p>`);
      if (it.phrase && it.phrase.fi && SRS.state.prefs.finnish) lines.push(`<p class="fi">In Finnish: ${md(it.phrase.fi)}</p>`);
    } else if (L && key) {
      const cs = PL.caseOf(it), verb = L.pos === 'verb';
      const why = it.type === 'why' || it.type === 'lemma' ? '' : verb ? PL.formSense(L, key) : rule.why;
      const label = `${UI.cap(PL.formLabel(L, key))}${cs && L.pos !== 'verb' ? ` (<span lang="pl">${PL.CASE_PL[cs]}</span>)` : ''} of ${UI.link(L.lemma)}, ${esc(PL.brief(L.m))}.`;
      lines.push(`<p>${why ? `<b>${md(UI.cap(why))}.</b> ` : ''}<span class="soft">${label}</span></p>`);
    }
    const joint = PL.jointIn(it);
    if (joint) lines.push(`<p>${md(joint.why)}.</p>`);
    if (it.note) lines.push(`<p>${md(it.note)}</p>`);
    lines.push(inFinnish(it, m));
    if (it.own) lines.push(`<p class="soft">${it.own.from === 'claude' ? 'Claude wrote this sentence for you. The site has checked the form and nothing else.' : `From a text of yours${it.own.by === 'claude' ? ', corrected by Claude' : ''}.${it.own.was ? ` You had written <span class="pl" lang="pl">${esc(it.own.was)}</span>.` : ''}`}</p>`);
    const full = !isNew && !used.rule && (result === 'wrong' || level <= 1);
    const title = `<a href="#rules/${encodeURIComponent(rule.id)}">${md(rule.t)}</a>`;
    lines.push(full ? `<div class="therule"><p>${title}</p><p>${md(rule.x)}</p>${UI.finnish(rule)}</div>` : `<p class="soft">Rule: ${title}</p>`);
    return lines.join('');
  }

  // How Finnish has the word, unless the card has just told. On a card of the comparison itself, that one word alone.
  function inFinnish(it, m) {
    if (isPhrase(it)) return '';
    const w = m ? m.w : (lexOf(it) || {}).lemma || '', x = it.pre || it.post ? PL.tokenOf(it) : null;
    return UI.inFinnish(w, hasSie(w) || !!(x && x.sie), k => (m && m.fi ? k === m : !(it.note || '').includes(`_${k.fi}_`)));
  }

  // The same two things have changed places before. Said the third time, and now and then after that.
  function againHTML() {
    const { slipped } = cur, m = slipped && slipped.n >= 3 && slipped.n % 2 && PL.mixup(slipped.key), { scope } = SRS.state;
    if (!m || (scope && scope.kind === 'mix' && scope.id === m.key)) return '';
    return `<p class="again"><a href="#rules/mixups">${md(m.t)}</a>: that makes ${slipped.n} times. <button class="quiet" type="button" data-mix="${esc(m.key)}">Practise ${m.sides.length > 1 ? 'the two together' : 'these'}</button></p>`;
  }

  // The word's own table with this form marked, or its relatives.
  function marginHTML() {
    const { it, rule } = cur, m = memberOf(it), L = lexOf(it);
    if (m) {
      const nest = PL.NEST[m.nest], i = nest.members.indexOf(m);
      const near = nest.members.filter((x, k) => k === 0 || Math.abs(k - i) <= 3 || (i < 4 && k < 8));
      const same = nest.kind === 'pattern' ? [] : UI.examples(rule.id, 5, m);
      return `<section><h2>${nest.others || (nest.kind === 'pattern' ? 'Others made like it' : `The family of ${pl(nest.root)}`)}</h2>${UI.words(near, m)}<p><a href="#table/${nest.id}">All ${nest.members.length} words</a></p></section>
        ${same.length ? `<section><h2>${UI.stampOfRule(rule) ? `More with <span class="pfx pl" lang="pl">${PL.PREFIX_FAMILY[UI.stampOfRule(rule)][0]}-</span>` : 'Built the same way'}</h2>${UI.words(same)}</section>` : ''}`;
    }
    if (isPhrase(it)) {
      const list = PL.PHRASES.filter(p => p.rule === it.rule);
      return list.length ? `<section><h2>${md(rule.t)}</h2>${UI.phrases(PL.shuffle(list.filter(p => p !== it.phrase)).slice(0, it.lit && list.length > 20 ? 3 : 5).concat(it.phrase || []), it.phrase)}</section>` : '';
    }
    if (!L) return '';
    const table = UI.around(L, PL.cellOf(it));
    return `<section><h2>${UI.link(L.lemma, UI.lemmaWord(L))} <span class="soft">${esc(PL.brief(L.m))}</span></h2>${table}<p><a href="${UI.wordHref(L.lemma)}">Everything about this word</a></p></section>`;
  }

  function spoken(it) {
    if (it.type === 'cloze' || it.type === 'respond') return `${it.pre}${it.a}${it.post}`;
    if (it.type === 'build' || it.type === 'say') return it.a;
    return it.pre || it.post ? `${it.pre}${it.word}${it.post}` : PL.wordOf(it);
  }

  /* ── Around the card ── */

  // What to practise: everything, a section, a group, or (chosen under Rules) a single rule. And how.
  function drawBar() {
    const { scope, off } = SRS.state;
    const now = scope ? `${scope.kind}|${scope.id}` : 'all|';
    const opt = (v, t) => `<option value="${esc(v)}"${v === now ? ' selected' : ''}>${esc(t)}</option>`;
    const has = f => PL.RULE_LIST.some(r => r.count && f(r));
    const left = PL.MODULES.filter(m => off[m.id]).map(m => m.t.toLowerCase());
    $('scope').innerHTML = `${opt('all|', left.length ? `everything but ${left.join(', ')}` : 'everything')}
      ${scope && scope.kind === 'rule' ? opt(now, PL.RULES[scope.id].t.replace(/\*/g, '')) : ''}
      ${scope && scope.kind === 'mix' ? opt(now, `${PL.mixup(scope.id).t.replace(/\*/g, '')} (mixed up)`) : ''}
      ${PL.MODULES.map(m => `<optgroup label="${esc(m.t)}">${opt(`module|${m.id}`, `all of ${m.t.toLowerCase()}`)}${PL.GROUPS.filter(g => g.module === m.id && has(r => r.group === g.id)).map(g => opt(`group|${g.id}`, g.t.replace(/\*/g, ''))).join('')}</optgroup>`).join('')}`;
    const can = SRS.activeRules().some(r => PL.BY_RULE[r.id].some(PL.canWrite));
    $('how').innerHTML = `<option value="gap">one word at a time</option><option value="whole"${can ? '' : ' disabled'}>in whole sentences${can ? '' : ' (none here)'}</option>`;
    $('how').value = can && SRS.state.prefs.whole ? 'whole' : 'gap';
    const { n, ok } = SRS.today();
    $('tally').textContent = n ? `${n} today, ${ok} right` : '';
  }

  function addTrail(it, result) {
    const m = memberOf(it), parts = PL.cardParts(it);
    const w = parts ? UI.word(parts) : `<span lang="pl">${esc(it.recog && it.word ? it.word : it.a)}</span>`;
    const inSentence = it.pre || it.post;
    const line = inSentence ? UI.sentence(it, w).replace(/<br>/g, ' ') : w;
    const en = m && !inSentence ? m.m : it.type === 'meaning' || it.type === 'read' ? it.a : it.tr;
    $('trail').insertAdjacentHTML('afterbegin', `<li class="${result}"><i class="dot" role="img" aria-label="${result === 'wrong' ? 'missed' : 'right'}"></i><span class="pl" lang="pl">${line}</span><span class="soft">${esc((en || '').replace(/\n/g, ' '))}</span></li>`);
    while ($('trail').children.length > 12) $('trail').lastElementChild.remove();
  }

  function onKey(e) {
    if (!cur || e.ctrlKey || e.metaKey) return;
    const step = { F1: 'table', F2: 'rule', F3: 'choices' }[e.key];
    if (step) { e.preventDefault(); help(step); return; }
    if (cur.state === 'ask') {
      if (e.key === 'Enter' && e.target === $('answer')) { e.preventDefault(); check(e.target.value); }
      else if (e.key === '?' && !cur.whole) {
        e.preventDefault();
        const up = steps().map(([id]) => id).find(id => !cur.used[id]);
        if (up) help(up);
      } else if (/^[1-9]$/.test(e.key) && cur.opts && !e.altKey) { e.preventDefault(); choose(+e.key - 1); }
    } else if (e.key === 'Enter' && (e.target === $('next') || e.target === document.body || e.target === $('card'))) {
      e.preventDefault();
      // Not on a held key or a double tap: the answer deserves a look.
      if (!e.repeat && Date.now() - cur.doneAt > 350) next();
    }
  }

  function init() {
    $('scope').addEventListener('change', e => {
      const [kind, id] = e.target.value.split('|');
      SRS.setScope(kind, id);
      next();
    });
    $('how').addEventListener('change', e => { SRS.setPref('whole', e.target.value === 'whole'); next(); });
    $('help').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) help(b.dataset.step); });
  }

  // The view is shown again: go on where the learner left off, unless the choice of rules changed.
  function enter() {
    if (stale || !cur) next();
    else { drawBar(); (cur.state === 'done' ? $('next') : $('answer') || $('card')).focus({ preventScroll: true }); }
  }

  return { init, enter, onKey, refresh() { stale = true; }, set onAnswer(fn) { onAnswer = fn; } };
})();
