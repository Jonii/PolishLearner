/* ═══════════════════════════════════════════════════════════════
   tools/load.js — Loads the site's scripts in Node

   Reads the script list from public/index.html, so tools and tests
   always see exactly what the page sees. No dependencies.

     const { PL } = require('./load').content();      lexicon + exercises
     const { PL, SRS } = require('./load').content({ extra: ['js/srs.js'], store });
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..', 'public');
const LOGIC = new Set(['js/core.js', 'js/morph.js', 'js/conjugate.js', 'js/compile.js', 'js/options.js', 'js/dictionary.js', 'js/derive.js', 'js/nearly.js', 'js/analyze.js', 'js/sense.js', 'js/joints.js', 'js/why.js', 'js/proof.js', 'js/typical.js', 'js/wording.js', 'js/swap.js', 'js/compare.js', 'js/mixups.js', 'js/tale.js']);

function pageScripts() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  return [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
}

// extra: further page scripts to run (e.g. 'js/srs.js'); store: a plain object used as localStorage;
// dictionary: false leaves out the generated dictionary (what builds it must not read it).
function content({ extra = [], store = {}, globals = {}, dictionary = true } = {}) {
  const localStorage = {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; },
  };
  const ctx = vm.createContext(Object.assign({ console, localStorage }, globals));
  pageScripts()
    .filter(src => src.startsWith('data/') || LOGIC.has(src) || extra.includes(src))
    .filter(src => dictionary || src !== 'data/dictionary.js')
    .forEach(src => vm.runInContext(fs.readFileSync(path.join(ROOT, src), 'utf8'), ctx, { filename: src }));
  const PL = vm.runInContext('PL', ctx);
  PL.compile();
  const out = { PL, ctx };
  if (extra.includes('js/srs.js')) out.SRS = vm.runInContext('SRS', ctx);
  return out;
}

module.exports = { ROOT, pageScripts, content };
