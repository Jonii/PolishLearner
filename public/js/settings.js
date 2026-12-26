/* ═══════════════════════════════════════════════════════════════
   settings.js — Pace, sections, and the learner's own data

   Depends on: PL, SRS, UI, Ask
   Exports: Settings (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Settings = (() => {
  'use strict';

  const { esc, md } = PL;
  const $ = id => document.getElementById(id);
  let onChange = () => {};

  const PACES = [
    ['gentle', 'Gentle', 'a new rule now and then, more repetition'],
    ['steady', 'Steady', 'a new rule every few cards while the old ones settle'],
    ['brisk', 'Brisk', 'as much variety as possible'],
  ];

  function show(el) {
    const S = SRS.state, { stats, prefs } = S;
    const flagged = Object.keys(S.flags).map(id => PL.ITEM[id]).filter(Boolean), own = SRS.ownCards();
    el.innerHTML = `
      <h1>Settings</h1>
      <section class="set">
        <h2>New rules</h2>
        ${PACES.map(([id, name, what]) => `<label class="row"><input type="radio" name="pace" value="${id}"${prefs.pace === id ? ' checked' : ''}><span><b>${name}</b> <span class="soft">${what}</span></span></label>`).join('')}
      </section>
      <section class="set">
        <h2>In mixed practice</h2>
        ${PL.MODULES.map(m => `<label class="row"><input type="checkbox" data-module="${m.id}"${S.off[m.id] ? '' : ' checked'}><span><b>${esc(m.t)}</b> <span class="soft">${md(m.blurb)}</span></span></label>`).join('')}
      </section>
      <section class="set">
        <h2>Help</h2>
        <label class="row"><input type="checkbox" id="setTable"${prefs.table ? ' checked' : ''}><span><b>Keep the endings table open</b> <span class="soft">answers then earn half credit, as with any hint</span></span></label>
        <label class="row"><input type="checkbox" id="setFinnish"${prefs.finnish ? ' checked' : ''}><span><b>Compare with Finnish</b> <span class="soft">for those who speak it: a good part of Polish grammar is no news to a Finn, and the rules then say how Finnish does it. There is also a rule about words that both languages have</span></span></label>
      </section>
      <section class="set" id="setClaude"></section>
      ${own.length ? `<section class="set" id="setOwn">
        <h2>Your own cards</h2>
        <p>${own.length === 1 ? 'One sentence' : `${own.length} sentences`}${own.some(it => it.own.from === 'text') ? `, ${own.every(it => it.own.from === 'text') ? 'all ' : ''}from texts you brought` : ''}${own.some(it => it.own.from === 'claude') ? `${own.some(it => it.own.from === 'text') ? ' or' : ','} written by Claude` : ''}. They come up among the others.</p>
        <details><summary>See ${own.length === 1 ? 'it' : 'them all'}</summary><ul class="examples">${own.map(it => `<li><span class="pl" lang="pl">${esc(lineOf(it))}</span> <span class="soft">${esc(it.tr)}</span> <button class="quiet" type="button" data-drop="${it.id}">Remove</button></li>`).join('')}</ul></details>
      </section>` : ''}
      <section class="set">
        <h2>Doubtful cards</h2>
        ${flagged.length ? `<p>You marked ${flagged.length}. Copy the list to whoever looks after the content.</p>
          <ul class="examples">${flagged.map(it => `<li><span class="pl" lang="pl">${esc(lineOf(it))}</span> <span class="soft">${esc(it.rule)}</span></li>`).join('')}</ul>
          <p class="foot"><button class="btn" type="button" id="copyFlags">Copy the list</button><button class="quiet" type="button" id="clearFlags">Clear it</button></p>`
    : '<p class="soft">None yet. “Something off?” under an answer puts a card here.</p>'}
      </section>
      <section class="set">
        <h2>Your progress</h2>
        <p>${stats.total ? `${stats.total} cards on ${stats.days} day${stats.days === 1 ? '' : 's'}, ${Math.round(100 * stats.ok / stats.total)}% right.` : 'No cards yet.'}
          It is kept in this browser and nowhere else${SRS.storageOk ? '' : ', <b>and this browser refuses to keep it: everything will be gone when you close the page</b>'}. Save a copy now and then, or to move to another device.</p>
        <p class="foot"><button class="btn" type="button" id="save">Save a copy</button>
          <label class="btn plain">Load a copy<input type="file" id="load" accept="application/json,.json" hidden></label>
          <button class="quiet" type="button" id="reset">Erase everything</button></p>
      </section>`;

    Ask.settings($('setClaude'));
    el.querySelectorAll('[name=pace]').forEach(r => r.addEventListener('change', () => { SRS.setPref('pace', r.value); onChange(); }));
    el.querySelectorAll('[data-module]').forEach(b => b.addEventListener('change', () => { b.checked = SRS.setModule(b.dataset.module, b.checked); onChange(); }));
    $('setTable').addEventListener('change', e => { SRS.setPref('table', e.target.checked); onChange(); });
    $('setFinnish').addEventListener('change', e => { SRS.setPref('finnish', e.target.checked); onChange(); });
    $('save').addEventListener('click', saveCopy);
    $('load').addEventListener('change', e => loadCopy(e.target.files[0], el));
    $('reset').addEventListener('click', () => {
      if (!confirm('Erase all progress in this browser? This cannot be undone.')) return;
      SRS.reset();
      onChange();
      show(el);
    });
    if (own.length) $('setOwn').addEventListener('click', e => {
      const b = e.target.closest('[data-drop]');
      if (!b) return;
      SRS.removeOwn(b.dataset.drop);
      b.closest('li').remove();
      onChange();
    });
    if (flagged.length) {
      $('copyFlags').addEventListener('click', () => copy(flagged.map(it => `${it.id}\t${it.rule}\t${it.type}\t${lineOf(it)}\t${it.tr || it.a}`).join('\n')));
      $('clearFlags').addEventListener('click', () => { flagged.forEach(it => SRS.flag(it.id)); show(el); });
    }
  }

  const lineOf = it => (it.pre || it.post ? `${it.pre}[${it.word || it.a}]${it.post}`.replace(/\n/g, ' / ') : PL.wordOf(it) || it.a);

  function copy(text) {
    navigator.clipboard.writeText(text).then(() => UI.toast('Copied.'), () => UI.toast('This browser did not allow copying.'));
  }

  function saveCopy() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([SRS.exportJSON()], { type: 'application/json' }));
    a.download = `polski-${new Date().toLocaleDateString('sv')}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  function loadCopy(file, el) {
    if (!file) return;
    file.text().then(text => {
      SRS.importJSON(text);
      onChange();
      show(el);
      UI.toast('Progress loaded.');
    }).catch(err => UI.toast(`That did not work: ${err.message}.`));
  }

  return { show, set onChange(fn) { onChange = fn; } };
})();
