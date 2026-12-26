/* ═══════════════════════════════════════════════════════════════
   apart.js — Take any Polish apart

     #apart                 paste a text, read it part by part; or look
                            a word up, in Polish or English
     #apart/przepisać       everything about one word: its pieces, all
                            its forms, its relatives, sentences with it

   Depends on: PL, UI, SRS, Speech, Practice
   Exports: Apart (IIFE module)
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
      <p class="lead">Paste Polish from anywhere: a message, a sign, the news. You get back what each word is built from and what its ending is doing there.</p>
      <textarea id="text" lang="pl" rows="3" spellcheck="false" placeholder="${esc(SAMPLES[0])}" aria-label="Polish text">${esc(text)}</textarea>
      <p class="samples" id="samples">Or try: ${SAMPLES.map((s, i) => `<button class="quiet" type="button" data-sample="${i}" lang="pl">${esc(s.split(' ').slice(0, 3).join(' '))}…</button>`).join('')}</p>
      <div class="desk"><div class="reading" id="reading" lang="pl"></div><aside class="margin" id="picked" aria-live="polite"></aside></div>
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
    $('atWork').addEventListener('click', e => {
      if (!e.target.closest('#bring')) return;
      SRS.nudge(PL.rulesAt(result).filter(({ rule }) => SRS.level(rule.id) < 3).map(({ rule }) => rule.id));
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
      || `<li class="soft">${q ? 'Nothing found. Is it a name, or a word from another language?' : `${PL.wordCount().toLocaleString('en')} words, with every form they have.`}</li>`;
  }

  // "to shake; (się) to wobble": the meaning the verb has together with się.
  const sieFirst = m => (m || '').replace(/^\(się\)\s*/, '').replace(/\(się\)\s*/g, 'with się: ');

  function read(text, example) {
    if (!example) try { localStorage.setItem(KEY, text); } catch (e) { /* not kept, still read */ }
    const box = $('text');
    box.style.height = 'auto';
    box.style.height = `${Math.min(box.scrollHeight + 2, innerHeight * 0.5)}px`;
    result = PL.analyze(text || SAMPLES[0]);
    $('reading').innerHTML = result.tokens.map((x, i) => {
      if (!x.readings) return `<span class="gap-text">${UI.nl(x.t)}</span>`;
      const parts = PL.readingParts(x), r = x.readings[0];
      const mine = meaning(x, r), ends = parts.filter(p => p.r === 'end' && p.g && p.g !== 'to').map(p => p.g).join(', ');
      const ph = result.phrases.find(p => p.from === x);
      return `${ph ? `<span class="phrase-note">${esc(ph.phrase.en)}</span>` : ''}<button type="button" class="tok${r.sure ? '' : ' unsure'}" data-i="${i}">${UI.word(parts)}<span class="g" lang="en">${esc(mine) || '?'}</span><span class="g end" lang="en">${esc(ends)}</span></button>`;
    }).join('');
    drawRules();
    const first = result.tokens.findIndex(x => x.readings && PL.readingParts(x).length > 2);
    pick(first >= 0 ? first : result.tokens.findIndex(x => x.readings), true);
  }

  // Which rules of the course this text uses: the least known first.
  function drawRules() {
    const all = PL.rulesAt(result).map(e => ({ ...e, l: SRS.level(e.rule.id) })).sort((a, b) => a.l - b.l || b.words.length - a.words.length);
    const row = ({ rule, words }) => `<li>${ruleLink(rule.id)} <span class="soft pl" lang="pl">${words.slice(0, 4).map(esc).join(', ')}${words.length > 4 ? '…' : ''}</span></li>`;
    $('atWork').innerHTML = !all.length ? '' : `<h2>The rules at work here</h2><ul class="plain">${all.slice(0, 8).map(row).join('')}</ul>
      ${all.length > 8 ? `<details><summary>${all.length - 8} more</summary><ul class="plain">${all.slice(8).map(row).join('')}</ul></details>` : ''}
      ${all.some(e => e.l < 3) ? '<p><button class="btn" type="button" id="bring">Practise these first</button></p>' : ''}`;
  }

  // One short meaning for the whole word (the parts have their own).
  function meaning(x, r) {
    if (r.kind === 'guess' || r.kind === 'prefixed') return '';
    if (r.kind === 'little') return PL.readingParts(x, r)[0].g;
    const L = PL.LEX[bare(r.word)];
    if (L && L.pos === 'pron') return PL.readingParts(x, r)[0].g;
    return PL.gloss1(r.m) || (r.m ? r.m.replace(/[()]/g, '') : '');
  }

  function pick(i, quiet) {
    if (i < 0) { $('picked').innerHTML = ''; return; }
    document.querySelectorAll('.tok').forEach(b => b.classList.toggle('here', +b.dataset.i === i));
    const x = result.tokens[i], [r, ...others] = x.readings;
    const parts = PL.readingParts(x);
    $('picked').innerHTML = `
      <section><div class="big-word">${UI.apart(parts)}</div>${about(x, r)}</section>
      ${others.length && r.sure ? `<section><h2>It could also be</h2><ul class="plain">${dedupe(others, r).slice(0, 5).map(o => `<li>${label(o)}</li>`).join('')}</ul></section>` : ''}`;
    if (!quiet) UI.comeApart($('picked').querySelector('.open'));
  }

  const dedupe = (list, first) => {
    const seen = new Set([label(first)]);
    return list.filter(r => { const l = label(r); if (seen.has(l) || (!r.sure && first.sure)) return false; seen.add(l); return true; });
  };

  // "Genitive singular of dom, house"
  function label(r) {
    if (r.kind === 'prep') return `<span class="pl" lang="pl">${esc(r.word)}</span>, ${Object.entries(r.cases).map(([c, m]) => `${esc(m)} (+ ${PL.CASE_NAME[c]})`).join(', ')}`;
    if (r.kind === 'little') return `<span class="pl" lang="pl">${esc(r.word)}</span>, ${esc(r.m)}`;
    const L = PL.LEX[bare(r.word || '')];
    if (L) return `${UI.cap(PL.formLabel(L, r.key))} of ${UI.link(L.lemma)}, ${esc(PL.brief(sieFirst(r.m || L.m)))}`;
    return r.kind === 'family' ? `${UI.link(r.word)}, ${esc(PL.brief(r.m))}` : '';
  }

  function about(x, r) {
    if (r.kind === 'guess') {
      return x.name ? '<p>Not in my dictionary. The capital letter says it is a name, and Polish names take endings too.</p>'
        : `<p>Not in my dictionary, so this is read from its shape alone${r.pos ? `: it looks like ${{ v: 'a verb', n: 'a noun', a: 'an adjective' }[r.pos]}` : ''}.</p>`;
    }
    if (r.kind === 'prefixed') return `<p>Not in my dictionary, but it is ${UI.link(r.base)}, ${esc(PL.brief(PL.LEX[r.base].m))}, with <span class="pfx pl" lang="pl">${esc(r.prefix)}-</span>.</p>`;
    const mem = r.member || (PL.MEMBER[r.word] || PL.MEMBER[`${r.word} się`] || [])[0];
    const typed = r.typed ? `<p>Typed without its marks. In full: <span class="pl" lang="pl">${esc(r.typed)}</span>.</p>` : '';
    return `<p>${because(x, r)}<span class="soft">${label(r)}.</span></p>${typed}${mem && mem.way.length ? `<p>${UI.cap(UI.way(mem))}.</p>` : ''}
      ${rules(x)}
      ${r.word && r.kind !== 'prep' && r.kind !== 'little' ? `<p><a href="${UI.wordHref(r.word)}">Everything about <span lang="pl">${esc(r.word)}</span></a></p>` : ''}`;
  }

  // Why this form: "After do comes the genitive.", "The verb is negated."
  function because(x, r) {
    const L = PL.LEX[bare(r.word || '')], why = PL.whyOf(x), rule = PL.RULES[why.form], c = (r.slot || r.key || '').split('.').pop();
    const pl = w => `<span class="pl" lang="pl">${esc(w)}</span>`;
    const say = !L || !r.key ? '' : x.asked === 'prep' ? `After ${pl(x.after)} comes the ${PL.CASE_NAME[c]}`
      : x.asked === 'verb' ? `${pl(dictionaryForm(x.after))} wants the ${PL.CASE_NAME[c]}`
        : r.pos === 'verb' && r.key !== 'inf' ? UI.cap(PL.formSense(L, r.key) || '')
          : r.pos === 'adj' ? agreesWith(x) : rule && rule.why ? md(UI.cap(rule.why)) : '';
    return say ? `<b>${say}.</b> ` : '';
  }

  const dictionaryForm = form => { const x = result.tokens.find(y => y.t === form && y.readings); return x ? `${x.readings[0].word}${x.sie ? ' się' : ''}` : form; };

  // The noun an adjective took its form from: the one beside it.
  function agreesWith(x) {
    const words = result.tokens.filter(y => y.readings), i = words.indexOf(x), c = y => { const r = y.readings[0]; return (r.slot || r.key || '').split('.').pop(); };
    const noun = [words[i + 1], words[i - 1], words[i + 2]].find(y => y && y.readings[0].pos === 'noun' && c(y) === c(x));
    return noun ? `It takes its form from <span class="pl" lang="pl">${esc(noun.t)}</span>` : '';
  }

  function rules(x) {
    const ids = [...new Set(Object.values(PL.whyOf(x)).filter(Boolean))];
    return ids.length ? `<ul class="plain">${ids.map(id => `<li>${ruleLink(id)}</li>`).join('')}</ul>` : '';
  }

  const ruleLink = id => `${UI.level(id)} <a href="#rules/${encodeURIComponent(id)}">${md(PL.RULES[id].t)}</a>`;

  /* ── One word ── */

  function wordPage(el, w) {
    const L = PL.openWord(w), mem = (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || PL.MEMBER[bare(w)] || [])[0];
    if (!L && !mem && (PL.PREP[norm(w)] || PL.LITTLE[norm(w)])) { smallWord(el, norm(w)); return; }
    if (!L && !mem) {
      const best = PL.analyze(w).tokens.find(x => x.readings);
      const r = best && best.readings[0];
      if (r && r.sure && r.word && norm(r.word) !== norm(w) && r.kind !== 'prep' && r.kind !== 'little') { wordPage(el, r.word); return; }
      el.innerHTML = `<p class="up-link"><a href="#apart">Take apart</a></p><h1 lang="pl">${esc(w)}</h1><p class="lead">There is no page for this word yet.</p>`;
      return;
    }
    const twin = L && PL.NESTS.flatMap(n => n.members).find(m => [m.ipf, m.pf].some(x => x && bare(x) === L.lemma));
    const family = mem || twin, nest = family && PL.NEST[family.nest];
    const name = mem ? mem.w : L.lemma;
    const parts = PL.parts(name, mem ? { nest: mem.nest, member: mem.i, lemma: mem.w } : { lemma: L.lemma });
    // The lexicon's meaning where it says more. "(się) …" and "(impf. of …)" are notes for a verb listed without its family.
    const m = (L && !/^\((impf|się)/.test(L.m || '') && (!mem || L.m.length >= mem.m.length) && L.m) || (mem && mem.m) || (twin && `${twin.m} (ongoing, or again and again)`) || (L && L.m) || '';
    const near = nest ? nest.members.filter(x => x !== mem) : [];
    const sentences = [...new Map(PL.ITEMS.filter(it => it.type === 'cloze' && (it.lemma === name || (L && it.lemma === L.lemma) || (mem && it.nest === mem.nest && it.member === mem.i))).map(it => [it.pre + it.a + it.post, it])).values()].slice(0, 6);
    el.innerHTML = `
      <p class="up-link"><a href="#apart">Take apart</a></p>
      <h1 class="big-word">${parts.length > 1 ? UI.apart(parts) : UI.word(parts)}</h1>
      <p class="lead">${esc(sieFirst(m))}</p>
      <p class="soft">${facts(L, mem, twin).join('. ')}${Speech.available ? ` <button class="quiet" type="button" id="hear">Listen</button>` : ''}</p>
      ${way(family, mem, L)}${family && family.n ? `<p class="text">${md(family.n)}</p>` : ''}${L && L.note ? `<p class="text">${md(L.note)}</p>` : ''}
      ${L ? `<section class="sense"><h2>All its forms</h2>${UI.paradigm(L)}</section>` : ''}
      ${sentences.length ? `<section class="sense"><h2>In sentences</h2><ul class="examples">${sentences.map(it => `<li><span class="pl" lang="pl">${UI.sentence(it, UI.word(PL.cardParts(it)))}</span> <span class="soft">${esc(it.tr)}</span></li>`).join('')}</ul></section>` : ''}
      ${built(name)}
      ${near.length ? relatives(nest, near) : ''}
      ${L ? alsoSmall(norm(bare(name))) : ''}`;
    if ($('hear')) $('hear').addEventListener('click', () => Speech.say(name));
  }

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
  function alsoSmall(w) {
    const m = PL.PREP[w] ? cases(w) : PL.LITTLE[w] && PL.LITTLE[w] !== (PL.LEX[w] || {}).m ? `<p class="lead">${esc(PL.LITTLE[w])}</p>` : '';
    return m ? `<section class="sense"><h2>Also a small word</h2>${m}</section>` : '';
  }

  // Prepositions, linking words and others that never change.
  function smallWord(el, w) {
    const row = PL.wordRow(w);
    el.innerHTML = `<p class="up-link"><a href="#apart">Take apart</a></p>${row ? `<h1 class="big-word">${UI.apart(PL.wordParts(row))}</h1>` : `<h1 lang="pl">${esc(w)}</h1>`}
      ${cases(w)}
      ${PL.LITTLE[w] ? `<p class="lead">${esc(PL.LITTLE[w])}</p>` : ''}<p class="soft">It never changes its form.${row && row.from ? ` ${from(row.from)}.` : ''}</p>${row ? way(null, row, null) : ''}${built(w)}`;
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
    const asks = L && L.pos === 'verb' ? PL.asksOf((mem && mem.w) || L.lemma).concat(mem ? [] : PL.asksOf(`${L.lemma} się`).map(a => `się ${a}`)) : [];
    if (asks.length) out.push(`Goes with ${asks.map(company).join(', or ')}`);
    const base = (mem && mem.from) || (L && L.row && L.row.from);
    if (base) out.push(from(base));
    return out.filter(Boolean);
  }

  // What a verb brings along: the genitive; na + accusative
  function company(a) {
    const words = a.split(' '), c = words.pop();
    return words.length ? `<span class="pl" lang="pl">${esc(words.join(' '))}</span> + ${PL.CASE_NAME[c]}` : `the ${PL.CASE_NAME[c]}`;
  }

  // From rozwiązać, to untie; to solve
  function from(w) {
    const m = PL.brief(sieFirst(PL.glossOf(w)));
    return `From ${UI.link(w)}${m ? `, ${esc(m)}` : ''}`;
  }

  return { show };
})();
