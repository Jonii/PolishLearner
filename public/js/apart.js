/* ═══════════════════════════════════════════════════════════════
   apart.js — Take any Polish apart

     #apart                 paste a text, read it part by part
     #apart/przepisać       everything about one word: its pieces, all
                            its forms, its relatives, sentences with it

   Depends on: PL, UI, SRS, Speech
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
      <details class="all-words"><summary>All ${Object.values(PL.LEX).filter(L => !L.hidden).length} words with full tables</summary><div id="allWords"></div></details>`;
    $('text').addEventListener('input', () => read($('text').value));
    $('samples').addEventListener('click', e => {
      const b = e.target.closest('[data-sample]');
      if (b) { $('text').value = SAMPLES[+b.dataset.sample]; read($('text').value); }
    });
    $('reading').addEventListener('click', e => { const b = e.target.closest('.tok'); if (b) pick(+b.dataset.i); });
    el.querySelector('.all-words').addEventListener('toggle', e => { if (!$('allWords').innerHTML) allWords($('allWords')); });
    read(text || SAMPLES[0], !text);
  }

  function read(text, example) {
    if (!example) try { localStorage.setItem(KEY, text); } catch (e) { /* not kept, still read */ }
    result = PL.analyze(text || SAMPLES[0]);
    $('reading').innerHTML = result.tokens.map((x, i) => {
      if (!x.readings) return `<span class="gap-text">${UI.nl(x.t)}</span>`;
      const parts = PL.readingParts(x), r = x.readings[0];
      const mine = meaning(x, r), ends = parts.filter(p => p.r === 'end' && p.g && p.g !== 'to').map(p => p.g).join(', ');
      const ph = result.phrases.find(p => p.from === x);
      return `${ph ? `<span class="phrase-note">${esc(ph.phrase.en)}</span>` : ''}<button type="button" class="tok${r.sure ? '' : ' unsure'}" data-i="${i}">${UI.word(parts)}<span class="g" lang="en">${esc(mine) || '?'}</span><span class="g end" lang="en">${esc(ends)}</span></button>`;
    }).join('');
    const first = result.tokens.findIndex(x => x.readings && PL.readingParts(x).length > 2);
    pick(first >= 0 ? first : result.tokens.findIndex(x => x.readings), true);
  }

  // One short meaning for the whole word (the parts have their own).
  function meaning(x, r) {
    if (r.kind === 'guess' || r.kind === 'prefixed') return '';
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
    const L = PL.LEX[bare(r.word || '')], key = r.key;
    if (L) return `${UI.cap(PL.formLabel(L, key))} of ${UI.link(L.lemma)}, ${esc(PL.brief(r.m || L.m))}`;
    if (r.kind === 'family') return `${r.key && PL.norm(r.word) !== '' ? `${UI.cap(PL.formLabel({ pos: 'noun' }, r.key))} of ` : ''}${UI.link(r.word)}, ${esc(PL.brief(r.m))}`;
    return '';
  }

  function about(x, r) {
    if (r.kind === 'guess') {
      return `<p>Not in my dictionary, so this is read from its shape alone${r.pos ? `: it looks like ${{ v: 'a verb', n: 'a noun', a: 'an adjective' }[r.pos]}` : ''}.</p>`;
    }
    if (r.kind === 'prefixed') return `<p>Not in my dictionary, but it is ${UI.link(r.base)}, ${esc(PL.brief(PL.LEX[r.base].m))}, with <span class="pfx pl" lang="pl">${esc(r.prefix)}-</span>.</p>`;
    const mem = r.member || (PL.MEMBER[r.word] || PL.MEMBER[`${r.word} się`] || [])[0];
    const why = x.after && r.key ? `<p>After <span class="pl" lang="pl">${esc(x.after)}</span> comes the ${PL.CASE_NAME[r.key.split('.').pop()]} here.</p>` : '';
    return `<p>${label(r)}.</p>${why}${mem && mem.way.length ? `<p>${UI.cap(UI.way(mem))}.</p>` : ''}
      ${r.word && r.kind !== 'prep' && r.kind !== 'little' ? `<p><a href="${UI.wordHref(r.word)}">Everything about <span lang="pl">${esc(r.word)}</span></a></p>` : ''}`;
  }

  /* ── One word ── */

  function wordPage(el, w) {
    const L = PL.LEX[w] || PL.LEX[bare(w)], mem = (PL.MEMBER[w] || PL.MEMBER[`${w} się`] || PL.MEMBER[bare(w)] || [])[0];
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
    const m = (L && !/^\((impf|się)/.test(L.m || '') && (!mem || L.m.length >= mem.m.length) && L.m) || (mem && mem.m) || (twin && `${twin.m} (ongoing, or again and again)`) || '';
    const near = nest ? nest.members.filter(x => x !== mem) : [];
    const sentences = [...new Map(PL.ITEMS.filter(it => it.type === 'cloze' && (it.lemma === name || (L && it.lemma === L.lemma) || (mem && it.nest === mem.nest && it.member === mem.i))).map(it => [it.pre + it.a + it.post, it])).values()].slice(0, 6);
    el.innerHTML = `
      <p class="up-link"><a href="#apart">Take apart</a></p>
      <h1 class="big-word">${UI.apart(parts)}</h1>
      <p class="lead">${esc(m)}</p>
      <p class="soft">${facts(L, mem, twin).join('. ')}${Speech.available ? ` <button class="quiet" type="button" id="hear">Listen</button>` : ''}</p>
      ${family && family.way.length ? `<p class="text">${UI.cap(UI.way(family))}.</p>` : ''}${family && family.n ? `<p class="text">${md(family.n)}</p>` : ''}${L && L.note ? `<p class="text">${md(L.note)}</p>` : ''}
      ${L ? `<section class="sense"><h2>All its forms</h2>${UI.paradigm(L)}</section>` : ''}
      ${sentences.length ? `<section class="sense"><h2>In sentences</h2><ul class="examples">${sentences.map(it => `<li><span class="pl" lang="pl">${UI.sentence(it, UI.word(PL.cardParts(it)))}</span> <span class="soft">${esc(it.tr)}</span></li>`).join('')}</ul></section>` : ''}
      ${near.length ? `<section class="sense"><h2>Relatives</h2>${UI.words(near.slice(0, 12))}<p><a href="#table/${nest.id}">The whole family of <span class="pl" lang="pl">${esc(nest.root)}</span></a></p></section>` : ''}`;
    if ($('hear')) $('hear').addEventListener('click', () => Speech.say(name));
  }

  // What kind of word it is, in a few plain facts.
  function facts(L, mem, twin) {
    const out = [];
    if (L) {
      if (L.pos === 'noun') out.push(`Noun, ${{ m1: 'masculine (a man)', m2: 'masculine (an animal)', m3: 'masculine (a thing)', f: 'feminine', n: 'neuter', pt: 'plural only' }[L.g] || ''}`);
      if (L.pos === 'adj') out.push('Adjective');
      if (L.pos === 'pron') out.push('Pronoun');
      if (L.pos === 'verb') {
        const pair = L.pair || (mem && (mem.ipf || mem.pf)) || (twin && twin.w);
        out.push(L.asp === 'pf' ? 'Perfective: the thing gets done' : 'Imperfective: ongoing, or again and again');
        if (pair) out.push(`${L.asp === 'pf' ? 'For ongoing or repeated' : 'For once and done'}: ${UI.link(pair)}`);
      }
    } else if (mem) out.push({ n: 'Noun', v: 'Verb', adj: 'Adjective', adv: 'Adverb' }[mem.pos] || '');
    if (mem && mem.from) out.push(`From ${UI.link(mem.from)}`);
    return out.filter(Boolean);
  }

  /* ── The dictionary ── */

  function allWords(box) {
    const kinds = [['verb', 'Verbs'], ['noun', 'Nouns'], ['adj', 'Adjectives'], ['pron', 'Pronouns']];
    const list = pos => Object.values(PL.LEX).filter(L => L.pos === pos && !L.hidden).sort((a, b) => a.lemma.localeCompare(b.lemma, 'pl'));
    box.innerHTML = `<input type="search" id="find" placeholder="Find a word, in Polish or English" autocomplete="off">
      ${kinds.map(([pos, t]) => `<section><h2>${t}</h2><ul class="chips">${list(pos).map(L => `<li data-find="${esc(PL.stripDiacritics(norm(`${L.lemma} ${L.m || ''}`)))}">${UI.link(L.lemma)} <span class="soft">${esc(PL.brief((L.m || '').replace(/^\((impf\. of .*)\)$/, '$1')))}</span></li>`).join('')}</ul></section>`).join('')}`;
    $('find').addEventListener('input', e => {
      const q = PL.stripDiacritics(norm(e.target.value)).replace(/^-/, '');
      box.querySelectorAll('[data-find]').forEach(li => { li.hidden = q && !li.dataset.find.includes(q); });
    });
  }

  return { show };
})();
