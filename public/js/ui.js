/* ═══════════════════════════════════════════════════════════════
   ui.js — Drawing words, tables and families

   One visual rule for the whole site: colour means structure, and
   nothing else. Prefix cobalt, root ink, word-building suffix green,
   ending rust. Every table and list is drawn through here so that
   the rule holds everywhere.

   Functions return HTML strings; the views put them on the page.

   Depends on: PL, SRS, Stamps
   Exports: UI, Speech (IIFE modules)
   ═══════════════════════════════════════════════════════════════ */

const UI = (() => {
  'use strict';

  const { esc, md } = PL;
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const nl = s => esc(s || '').replace(/\n/g, '<br>');

  /* ── Words ── */

  // A whole word in its colours. gap: what stands between the parts, e.g. a place where a long word may break.
  const word = (parts, gap = '') => `<span class="w" lang="pl">${parts.map(p => `<span class="${p.r}">${esc(p.t)}</span>`).join(gap)}</span>`;

  // The same word taken apart, each part above its meaning. An ending can be nothing at all
  // (książek: "of, plural"); then the empty place is what carries the meaning, so it is drawn.
  const apart = parts => `<span class="open" lang="pl">${parts.map(p => (p.t.trim() || p.g
    ? `<span class="pt ${p.r}"><span class="t">${p.t ? esc(p.t.trim()) : '<i class="zero"></i>'}</span><span class="g" lang="en">${p.g ? `<span>${esc(p.g)}</span>` : ''}</span></span>` : '')).join('')}</span>`;

  // Let a drawn word come apart: the parts start where the whole word had them and slide outwards.
  function comeApart(el) {
    if (!el || !el.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const texts = [...el.querySelectorAll('.pt > .t')].map(t => ({ t, box: t.getBoundingClientRect() }));
    if (texts.length < 2) return;
    const move = { duration: 460, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' };
    let x = texts[0].box.left;
    texts.forEach(({ t, box }) => {
      if (Math.abs(box.top - texts[0].box.top) < 4) t.animate([{ transform: `translateX(${x - box.left}px)` }, { transform: 'none' }], move);
      x += box.width;
      t.nextElementSibling.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 220, fill: 'backwards' });
    });
  }

  const wordHref = w => `#apart/${encodeURIComponent(w)}`;
  const member = m => word(PL.parts(m.w, { nest: m.nest, member: m.i, lemma: m.w }));
  const lemmaWord = L => word(PL.parts(L.lemma, { lemma: L.lemma }));
  // A verb that only lives inside prefixed ones gets a hyphen, as in dictionaries: -jąć.
  const cite = w => (PL.LEX[w] && PL.LEX[w].bound ? `-${w}` : w);
  const link = (w, html) => `<a class="wl" href="${wordHref(w)}">${html || `<span lang="pl">${esc(cite(w))}</span>`}</a>`;

  // A sentence with something in place of its blank. The comma after it must not start the next line.
  function sentence(it, middle) {
    const [, tail, post] = /^([.,;:!?…”)]*)([^]*)$/.exec(it.post || '');
    return `${nl(it.pre)}${tail ? `<span class="tight">${middle}${esc(tail)}</span>` : middle}${nl(post)}`;
  }

  /* ── A text, word by word ── */

  // One short meaning for a word of a text (its parts have their own); said: the text in English, if it is known.
  function meaning(x, said) {
    const r = x.readings[0];
    if (x.root) return x.root;      // whose, his own (joints.js)
    if (r.kind === 'guess') return r.split ? `${r.m}?` : '';      // niewiem: not know?
    if (r.kind === 'prefixed') return `${PL.glossIn(PL.LEX[r.base].m, said) || PL.gloss1(PL.LEX[r.base].m)}?`;      // podkopać: dig?
    if (r.kind === 'claude') return r.m;
    if (r.made) return `${PL.brief(r.m)}?`;      // piernikarz: gingerbread person?
    if (r.near) return `${PL.glossIn(r.m, said) || PL.gloss1(r.m || '')}?`;      // sklepa: shop?
    const L = PL.LEX[(r.word || '').replace(/ się$/, '')];
    if (r.kind === 'little' || (L && L.pos === 'pron')) {
      // ktoś, potem: a word in several pieces means more than the first of them
      const parts = PL.readingParts(x, r).filter(p => p.r !== 'end');
      return parts.length < 2 ? parts[0].g : r.kind === 'little' ? PL.gloss1(r.m) : PL.pronounGloss(L, x.had && x.had.gov && r.key !== 'NOM' ? 'ACC' : r.key);
    }
    return PL.glossIn(r.m, said) || (r.m ? r.m.replace(/[()]/g, '') : '');
  }

  const expression = ({ phrase: p }) => `<span class="pl" lang="pl">${esc(p.pl.toLocaleLowerCase('pl').replace(/[.!?…]+$/, ''))}</span> ${esc(p.en)}${p.lit ? ` <span class="lit">literally ‘${esc(p.lit)}’</span>` : ''}`;

  // What sense.js chose for a verb comes without its “to”.
  const toDo = (r, m) => (/^(inf|(pres|past|fut|cond|imp)\b)/.test(r.key || '') && m && !/^(to |\()/.test(m) ? `to ${m}` : m);

  // The expressions a word is part of, whether their words stand together or apart.
  function inPhrases(res, x) {
    const at = y => res.tokens.indexOf(y);
    return res.phrases.filter(p => (p.words ? p.words.includes(x) : at(p.from) <= at(x) && at(x) <= at(p.to)));
  }

  // The word in its colours, what it means, and what its endings say. lead, tail: the punctuation around it (PL.flow).
  function read(x, said, lead = '', tail = '') {
    const parts = PL.readingParts(x), made = { pp: '-ed', pa: '-ing', vn: '-ing', ap: 'while …-ing' }[(x.readings[0].key || '').split('.')[0]];
    const ends = [made, atOnce(parts.filter(p => p.r === 'end' && p.g && p.g !== 'to').map(p => p.g))].filter(Boolean).join(', ');
    return `<span class="big">${esc(lead)}${word(parts)}${esc(tail)}</span><span class="g" lang="en">${esc(meaning(x, said)) || '?'}</span><span class="g end" lang="en">${esc(ends)}</span>`;
  }

  // The endings of a verb form as one phrase: past, he, I → past: I (a man); past, she, would, I → I would (a woman).
  const SEX = { he: ' (a man)', she: ' (a woman)', 'no men': ' (no men)' }, PERSONAL = { ...SEX, men: '' };
  function atOnce(list) {
    if (list.length === 2 && list[0] in PERSONAL) return `${list[1]}${PERSONAL[list[0]]}`;      // powinieneś: you (a man)
    if (list[0] !== 'past') return list.join(', ');
    const rest = list.slice(1).filter(g => g !== 'would'), who = rest[rest.length - 1] || '', sex = rest.length > 1 ? SEX[rest[0]] || '' : '';
    return list.includes('would') || /would$/.test(who) ? `${who.replace(/ would$/, '')} would${sex}` : `past: ${who}${sex}`;
  }

  /* ── Progress marks ── */

  const LEVELS = ['new', 'learning', 'familiar', 'mastered'];
  const level = id => {
    const l = SRS.level(id);
    return `<span class="lv" data-l="${l}" role="img" aria-label="${LEVELS[l]}" title="${LEVELS[l]}"><i></i><i></i><i></i></span>`;
  };

  /* ── Full tables of one word ── */

  const shortOf = L => [...new Set(Object.values(L.short || {}))];
  const usual = (L, key) => ((L.forms || {})[key] || []).filter(v => !shortOf(L).includes(v));      // swoją; swą stands below the table
  function cell(L, key, mark, extra = '') {
    const vals = L.forms && L.forms[key] && usual(L, key);
    const html = vals ? vals.map(v => word(PL.parts(v, { lemma: L.lemma, key }), L.pos === 'adj' ? '' : '<wbr>')).join('<span class="or"> / </span>') : '<span class="none">–</span>';
    return `<td${key === mark ? ' class="here"' : ''}>${html}${extra}</td>`;
  }

  const caseHead = c => `<th scope="row">${PL.CASE_NAME[c]}<small lang="pl">${esc(PL.CASE_Q[c])}</small></th>`;
  const table = (cls, head, rows) => `<div class="tw"><table class="forms ${cls}">${head ? `<thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.join('')}</tbody></table></div>`;

  // ends: the pattern's endings for each number, shown where words of this kind differ (-u / -a)
  function nounTable(L, mark, ends = {}) {
    const nums = ['sg', 'pl'].filter(n => PL.CASES.some(c => L.forms[`${n}.${c}`]));
    const others = (n, i) => { const e = ends[n] && ends[n][i]; return e && e.includes('/') ? `<small class="ends">${esc(e)}</small>` : ''; };
    const longest = Math.max(...Object.values(L.forms).map(v => v[0].length));
    return table(`noun${longest > 9 ? ' long' : ''}`, [''].concat(nums.map(n => (n === 'sg' ? 'singular' : 'plural'))),
      PL.CASES.map((c, i) => `<tr>${caseHead(c)}${nums.map(n => cell(L, `${n}.${c}`, mark, others(n, i))).join('')}</tr>`));
  }

  const pronTable = (L, mark) => (L.goes && Object.keys(L.goes).length ? numTable(L, mark)
    : table('pron', null, PL.CASES.filter(c => L.forms[c]).map(c => `<tr>${caseHead(c)}${cell(L, c, mark)}</tr>`)));

  // dwa: what it counts decides, in some of the cases. Columns that say the same are one.
  function numTable(L, mark) {
    const sorts = { t: 'm. and n.', f: 'feminine', v: 'men' };
    const fits = (c, s) => L.forms[c].filter(f => { const g = L.goes[`${c}.${f}`]; return !g || g === s || (g === 'x' && s !== 'v'); });
    const split = Object.values(L.goes).some(g => g === 't' || g === 'f');
    const cols = split ? ['t', 'f', 'v'] : ['t', 'v'];
    return table('pron', ['', ...cols.map(s => (split ? sorts[s] : s === 'v' ? 'men' : 'all others'))], PL.CASES.filter(c => L.forms[c] && c !== 'VOC').map(c => {
      const cells = [];
      cols.forEach(s => {
        const list = fits(c, s), last = cells[cells.length - 1];
        if (last && last.list.join() === list.join()) last.n++;
        else cells.push({ list, n: 1 });
      });
      return `<tr>${caseHead(c)}${cells.map(x => `<td${x.n > 1 ? ` colspan="${x.n}"` : ''}${c === mark ? ' class="here"' : ''}>${x.list.map(v => word(PL.parts(v, { lemma: L.lemma, key: c }))).join('<span class="or"> / </span>')}</td>`).join('')}</tr>`;
    }));
  }

  const ADJ_HEAD = { m: 'masculine', f: 'feminine', n: 'neuter', v: 'men, plural', p: 'others, plural' };
  const ADJ_SHORT = { m: 'm.', f: 'f.', n: 'n.', v: '<abbr title="plural, with at least one man">men</abbr>', p: '<abbr title="plural, women and things">pl.</abbr>' };
  const slotsOf = L => PL.ADJ_SLOTS.filter(s => L.forms[`${s}.NOM`]);
  function adjTable(L, mark) {
    const slots = slotsOf(L);
    return table('adj', [''].concat(slots.map(s => ADJ_HEAD[s])),
      PL.CASES.slice(0, 6).map(c => `<tr>${caseHead(c)}${slots.map(s => cell(L, `${s}.${c}`, mark)).join('')}</tr>`));
  }

  // Five columns do not fit a phone, but the endings do: "-ego replaces the -y". null: this one is not that regular.
  function adjShort(L) {
    const stem = L.lemma.replace(/[yi]$/, ''), men = (L.forms['v.NOM'] || [''])[0];
    if (stem === L.lemma || Object.entries(L.forms).some(([k, vals]) => PL.ADJ_SLOTS.includes(k[0]) && k !== 'v.NOM' && vals.some(v => !v.startsWith(stem)))) return null;
    const end = v => (v.startsWith(stem) ? `<span class="end">-${esc(v.slice(stem.length))}</span>` : '*');
    return `<p class="soft">Each ending stands where <span class="end pl" lang="pl">-${esc(L.lemma.slice(stem.length))}</span> does.${men.startsWith(stem) ? '' : ` * About men the word changes: <span class="pl" lang="pl">${esc(men)}</span>.`}</p>
      ${table('adj ends-only', [''].concat(slotsOf(L).map(s => ADJ_SHORT[s])),
    PL.CASES.slice(0, 6).map(c => `<tr>${caseHead(c)}${slotsOf(L).map(s => `<td lang="pl">${(L.forms[`${s}.${c}`] || []).map(end).join('<br>')}</td>`).join('')}</tr>`))}`;
  }

  // The endings alone, for the narrow margin: every adjective shares them.
  function adjEndings(L, mark) {
    const end = key => {
      const all = usual(L, key).map(v => {
        const e = PL.parts(v, { lemma: L.lemma, key }).filter(p => p.r === 'end').map(p => p.t).join('');
        return `<span class="end">${e ? `-${esc(e)}` : '–'}</span>`;
      });
      return `<td${key === mark ? ' class="here"' : ''} lang="pl">${[...new Set(all)].join('<br>')}</td>`;
    };
    return table('adj ends-only', [''].concat(PL.ADJ_SLOTS.map(s => ADJ_SHORT[s])),
      PL.CASES.slice(0, 6).map(c => `<tr>${caseHead(c)}${PL.ADJ_SLOTS.map(s => end(`${s}.${c}`)).join('')}</tr>`));
  }

  const who = p => `<th scope="row" lang="pl">${{ '3sg': 'on, ona, ono', '3pl': 'oni, one' }[p] || PL.PERSON_PL[p]}</th>`;

  // One tense of one or more verbs side by side. t: pres fut imp past cond
  function tense(t, verbs, mark) {
    const head = verbs.length > 1 ? [''].concat(verbs.map(L => link(L.lemma, lemmaWord(L)))) : null;
    if (t === 'imp') {
      return table('verb', head, [['2sg', 'ty'], ['1pl', 'my'], ['2pl', 'wy']]
        .map(([p, w]) => `<tr><th scope="row"><span lang="pl">${w}</span>${p === '1pl' ? ' <small>let’s</small>' : ''}</th>${verbs.map(L => cell(L, `imp.${p}`, mark)).join('')}</tr>`));
    }
    if (t === 'pres' || t === 'fut') {
      return table('verb', head, PL.PERSONS.map(p => `<tr>${who(p)}${verbs.map(L => cell(L, `${t}.${p}`, mark)).join('')}</tr>`));
    }
    const L = verbs[0], k = (p, g) => cell(L, `${t}.${p}.${g}`, mark);
    const row = (w, cells) => `<tr><th scope="row" lang="pl">${w}</th>${cells}</tr>`;
    return table('verb past', ['', 'a man', 'a woman'], [
      row('ja', k('1sg', 'm') + k('1sg', 'f')), row('ty', k('2sg', 'm') + k('2sg', 'f')), row('on, ona', k('3sg', 'm') + k('3sg', 'f')),
      row('ono', `<td></td>${k('3sg', 'n')}`),
      '<tr class="sub"><td></td><th scope="col">with a man</th><th scope="col">no men</th></tr>',
      row('my', k('1pl', 'v') + k('1pl', 'p')), row('wy', k('2pl', 'v') + k('2pl', 'p')), row('oni, one', k('3pl', 'v') + k('3pl', 'p')),
    ]);
  }

  const TENSES = [['pres', 'Present'], ['imp', 'Imperative'], ['past', 'Past'], ['cond', 'Conditional'], ['fut', 'Future']];
  // Perfective verbs have no present: their "present" endings speak of the future. powinien is the other way round.
  const tenseName = (L, t) => (L.now ? 'Present' : t === 'pres' && L.asp === 'pf' ? 'Future' : TENSES.find(x => x[0] === t)[1]);

  function verbTables(L) {
    const has = t => Object.keys(L.forms).some(k => k.startsWith(`${t}.`));
    const more = [['vn', 'the doing'], ['pa', 'doing'], ['ap', 'while doing'], ['pp', 'done'], ['imps', 'somebody did it']].filter(([k]) => L.forms[k]);
    return `<div class="tenses">${TENSES.filter(([t]) => has(t)).map(([t]) => `<section><h3>${tenseName(L, t)}</h3>${tense(t, [L])}</section>`).join('')}
      ${more.length ? `<section><h3>As a noun or adjective</h3>${table('verb', null, more.map(([k, name]) => `<tr><th scope="row">${name}</th>${cell(L, k)}</tr>`))}</section>` : ''}</div>`;
  }

  // Everything one word can become.
  function paradigm(L) {
    if (L.pos === 'noun') return nounTable(L);
    if (L.pos === 'pron') return pronTable(L);
    if (L.pos === 'verb') return verbTables(L);
    const extra = [L.comp && `more: ${link(L.comp)}`, L.sup && `most: <span lang="pl" class="pl">${esc(L.sup)}</span>`, L.adv && `adverb: <span lang="pl" class="pl">${esc(L.adv)}</span>`].filter(Boolean);
    if (shortOf(L).length) extra.push(`short forms, for books and songs: <span lang="pl" class="pl">${shortOf(L).map(esc).join(', ')}</span>`);
    const brief = PL.shortOf(L.lemma);
    if (brief) extra.push(`of him or something masculine, after a verb, also <span lang="pl" class="pl">${esc(brief)}</span>`);
    const short = adjShort(L);
    return (short ? `<div class="wide-only">${adjTable(L)}</div><div class="phone-only">${short}</div>` : adjTable(L)) + (extra.length ? `<p class="soft">${cap(extra.join(', '))}</p>` : '');
  }

  // The same, narrow enough for the margin.
  const compact = L => (L.pos === 'adj' ? adjEndings(L) : paradigm(L));

  // The part of it that matters for one form.
  function around(L, key) {
    if (L.pos === 'noun') return nounTable(L, key);
    if (L.pos === 'pron') return pronTable(L, key);
    if (L.pos === 'adj') return adjEndings(L, key);
    const t = (key || '').split('.')[0];
    return TENSES.some(x => x[0] === t) ? `<p class="soft">${tenseName(L, t)}</p>${tense(t, [L], key)}` : '';
  }

  /* ── Pattern tables: how words of this kind behave, shown on other words ── */

  // avoid: a word the card is asking for. rule: which part of a grid belongs to it; own: the card's word, if it is in there.
  function pattern(p, avoid, rule, own) {
    const models = (p.models || []).filter(m => m !== avoid && PL.LEX[m]).map(m => PL.LEX[m]);
    const title = `<h2>${md(p.t)}</h2>`;
    const also = list => (list.length ? `<p class="soft">The same way: ${list.map(L => link(L.lemma)).join(', ')}.</p>` : '');
    let body = '';
    if (p.kind === 'noun') body = nounTable(models[0], null, { sg: p.sg, pl: p.pl }) + also(models.slice(1));
    else if (p.kind === 'verb') {
      const t = p.tense || 'pres', n = { pres: 2, imp: 2 }[t] || 1;
      body = (n === 1 ? `<p class="soft">${link(models[0].lemma, lemmaWord(models[0]))}</p>` : '') + tense(t, models.slice(0, n)) + also(models.slice(n));
    } else if (p.kind === 'adj') body = `<p class="soft">On ${link(models[0].lemma)}:</p>${adjEndings(models[0])}`;
    else if (p.kind === 'pron') body = pronouns(models);
    else if (p.kind === 'grid') body = grid(p, avoid, rule, own);
    else if (p.kind === 'list') body = table(`changes${p.rows.some(([a]) => a.length > 18) ? ' phrases' : ''}`, null, p.rows.map(([a, b]) => `<tr><th scope="row"${p.en ? '' : ' class="pl"'}>${p.en ? md(a) : esc(a)}</th><td>${md(b)}</td></tr>`));
    return title + body + (p.note ? `<p class="note">${md(p.note)}</p>` : '');
  }

  // Any word in its colours, wherever the site has it cut up.
  const drawn = w => { const m = (PL.MEMBER[w] || [])[0], L = PL.LEX[w]; return m ? member(m) : L ? lemmaWord(L) : `<span class="w" lang="pl">${esc(w)}</span>`; };

  // Rows of words built alike: kto, ktoś, nikt … With a rule, its column alone, which fits beside a card.
  function grid(p, avoid, rule, word) {
    const mine = p.rules.map((r, i) => (r === rule ? i : 0)).filter(Boolean);
    const own = mine.find(i => p.rows.some(r => (r[i + 1] || '').split(', ').includes(word))) || mine[0];
    const cols = own ? [own] : p.head.map((h, i) => i).slice(1);
    const cell = list => (list || '').split(', ').filter(Boolean).map(w => (w === avoid ? '<span class="none">?</span>' : link(w, drawn(w)))).join('<br>');
    return table(own ? 'grid narrow-grid' : 'grid', p.head.map(md).filter((h, i) => !i || cols.includes(i)),
      p.rows.filter(r => cols.some(i => r[i + 1])).map(r => `<tr><th scope="row">${link(r[0], drawn(r[0]))}<small>${esc(r[1])}</small></th>${cols.map(i => `<td>${cell(r[i + 1])}</td>`).join('')}</tr>`));
  }

  const pronouns = list => table('pronouns', [''].concat(['of', 'to', 'object', 'with', 'about']), list.map(L =>
    `<tr><th scope="row">${link(L.lemma)}</th>${PL.CASES.slice(1, 6).map(c => `<td lang="pl">${(L.forms[c] || ['–']).map(esc).join('<br>')}</td>`).join('')}</tr>`));

  /* ── Families, affixes, phrases ── */

  // Where a meaning came from: what the parts add up to, then each step since. dostać: literally
  // ‘get as far as’, then ‘reach’. The dots say how many steps there are to today’s meaning.
  const way = m => (m.way.length ? `literally ${m.way.map(x => `‘${esc(x)}’`).join(', then ')}` : '');
  const drift = m => (m.way.length ? `<span class="drift" role="img" aria-label="${m.way.length === 1 ? 'one step' : `${m.way.length} steps`} from the literal meaning">${'<i></i>'.repeat(m.way.length)}</span>` : '');

  // A meaning with its dots, which never wrap onto a line of their own.
  const drifted = (text, m) => {
    if (!m.way.length) return esc(text);
    const at = text.lastIndexOf(' ') + 1;
    return `${esc(text.slice(0, at))}<span class="nowrap">${esc(text.slice(at))}${drift(m)}</span>`;
  };

  // Words with their meanings; `now` marks the one the card is about.
  const words = (members, now) => `<table class="words"><tbody>${members.map(m => `<tr${m === now ? ' class="here"' : ''}><th scope="row">${link(m.w, member(m))}</th><td>${m.fi ? `${md(`_${m.pieces || m.fi}_`)}, ` : ''}${esc(PL.brief(m.m))}</td></tr>`).join('')}</tbody></table>`;

  const phrases = (list, now) => `<table class="words phrases"><tbody>${list.map(p => `<tr${p === now ? ' class="here"' : ''}><th scope="row" lang="pl">${esc(p.pl)}</th><td>${esc(p.en)}${p.lit ? `<small>literally: ${esc(p.lit)}</small>` : ''}${p.fi && SRS.state.prefs.finnish ? `<small>in Finnish: ${md(p.fi)}</small>` : ''}</td></tr>`).join('')}</tbody></table>`;

  // How Finnish does it (data/finnish.js). Nothing for those who have switched it off, and nothing beside
  // a card that it would give away.
  function finnish(rule, card) {
    const f = SRS.state.prefs.finnish && rule.fi;
    if (!f || (card && PL.tells([f.x, ...(f.rows || []).flat()].join(' '), card))) return '';
    const rows = f.rows ? table('suomi', f.head.map(esc), f.rows.map(r => `<tr>${r.map(c => `<td>${md(c.replace('_ *', '_\n*'))}</td>`).join('')}</tr>`)) : '';     // the Polish on a line of its own
    return `<div class="fi"><p>${md(f.x)}</p>${rows}</div>`;
  }

  // What Finnish has for a word, and how far the two agree (data/finnish.js, data/alike.js): _tasa·paino_, from the same
  // parts. A verb and its partner share one Finnish word. `sie`: only what holds with się, or without it; left out: both, and
  // which is which (zatrzymać is _pidättää_, zatrzymać się _pysähtyä_). Nothing for those who have switched it off.
  const inOneWord = m => (m.made ? `_${m.fi}_, from _${m.made}_` : PL.NEST[m.nest].build ? `_${m.pieces}_` : m.like.replace('Finnish ', ''));
  const cousin = m => inOneWord(m) + (PL.NEST[m.nest].build ? ', from the same parts' : m.pieces ? '' : ', the same word');
  function cousins(w, sie) {
    if (!w || !SRS.state.prefs.finnish) return [];
    const bare = v => v.replace(/ się$/, ''), has = m => / się$/.test(m.w), L = PL.LEX[bare(w)] || PL.LEX[w] || {};
    const all = [w, L.ipfOf, L.pair].filter(Boolean).map(v => PL.KIN[bare(v)]).find(Boolean) || [];
    return all.filter(m => sie === undefined || has(m) === sie).map(m => ({ m, text: `${sie === undefined && has(m) !== / się$/.test(w) ? `${has(m) ? 'with' : 'without'} *się*: ` : ''}${cousin(m)}` }));
  }
  const inFinnish = (w, sie, which = () => true) => { const all = cousins(w, sie).filter(x => which(x.m)); return all.length ? `<p class="fi">In Finnish ${md(all.map(x => x.text).join('; '))}.</p>` : ''; };

  // What each prefix does, with its stamp.
  const stampOfRule = r => (/^PFX:/.test(r.id) ? r.id.slice(4) : null);
  const ruleSense = r => r.t.replace(/^[^:]*:\s*/, '');
  const prefixes = () => `<table class="words stamps-key"><tbody>${Stamps.ORDER.map(k => `<tr><th scope="row">${Stamps.svg(k)}<span lang="pl" class="pfx">${esc(PL.PREFIX_FAMILY[k][0])}-</span></th><td>${md(ruleSense(PL.RULES[`PFX:${k}`]))}</td></tr>`).join('')}</tbody></table>`;

  // Every rule of a group, each with a few words that do not give away the one being asked about (own).
  function affixes(rule, own) {
    const g = PL.GROUP[rule.group];
    if (g.key === 'PFX') return `<h2>What each prefix does</h2>${prefixes()}`;
    const rows = PL.RULE_LIST.filter(r => r.group === rule.group).map(r => {
      const eg = examples(r.id, 3, own);
      return !eg.length ? '' : `<tr><th scope="row">${md(r.t)}</th><td>${eg.map(m => `${link(m.w, member(m))} ${esc(PL.brief(m.m))}`).join('<br>')}</td></tr>`;
    });
    return `<h2>${md(g.t)}</h2><table class="words affixes"><tbody>${rows.join('')}</tbody></table>`;
  }

  // Family words that show a rule, from as many different families as possible. Not from the family of `own`;
  // where that is only a collection of words with one ending, not the word itself or its base.
  function examples(ruleId, n, own) {
    const kin = m => own && m.nest === own.nest && (PL.NEST[m.nest].kind !== 'pattern' || [m.w, m.from].some(w => w && (w === own.w || w === own.from)));
    const byNest = {};
    PL.NESTS.concat(PL.SIDE_NESTS).forEach(ns => ns.members.forEach(m => { if (m.rules[0] === ruleId && !kin(m)) (byNest[ns.id] = byNest[ns.id] || []).push(m); }));
    const lists = PL.shuffle(Object.values(byNest)).map(l => PL.shuffle(l));
    const out = [];
    for (let i = 0; out.length < n && lists.some(l => l[i]); i++) lists.forEach(l => { if (l[i] && out.length < n) out.push(l[i]); });
    return out;
  }

  /* ── Messages ── */

  let timer = null;
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => t.classList.remove('show'), 3600);
  }

  return {
    cap, nl, word, apart, comeApart, member, lemmaWord, cite, link, wordHref, sentence, read, toDo, expression, inPhrases, level, LEVELS,
    paradigm, compact, around, pattern, finnish, cousins, inFinnish, inOneWord, way, drift, drifted, words, phrases, prefixes, affixes, examples, stampOfRule, ruleSense, toast,
  };
})();

/* ── Speech: the browser's own voices, offered only if one of them is Polish ── */

const Speech = (() => {
  'use strict';
  const synth = window.speechSynthesis;
  let voice = null;
  const pick = () => { voice = synth.getVoices().find(v => /^pl(-|_|$)/i.test(v.lang)) || null; };
  if (synth) {
    pick();
    synth.addEventListener('voiceschanged', pick);
  }
  return {
    get available() { return !!voice; },
    say(text) {
      if (!voice || !text) return;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(PL.unnumbered(text).replace(/[—–]/g, ',').replace(/\n/g, ' '));
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.9;
      synth.speak(u);
    },
  };
})();
