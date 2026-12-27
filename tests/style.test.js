// style.css: what can be seen without a browser. The rest is for tools/look.js.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const css = fs.readFileSync(path.join(__dirname, '../public/css/style.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(m => [m[1].trim(), m[2]]);

// A slot is as wide as what stands in it, so a percentage in the field counts as nothing. For a day the field of every
// “Build the word” card was four pixels wide, and no test knew.
test('the field in a gap has a width of its own', () => {
  const fields = rules.filter(([s]) => /\.slot[^,]*input/.test(s));
  assert.ok(fields.length > 2);
  fields.forEach(([s, body]) => assert.doesNotMatch(body, /min-width:[^;]*%/, s));
  assert.match(rules.find(([s]) => s === '.slot.wide')[1], /min-width:/);
});

// A page that has been left stays in the document, hidden. Two pages with one id: the second one writes into the first.
test('no two pages use the same id', () => {
  const dir = path.join(__dirname, '../public/js'), where = {};
  [...fs.readdirSync(dir).map(f => path.join(dir, f)), path.join(dir, '../index.html')].forEach(f => {
    new Set([...fs.readFileSync(f, 'utf8').matchAll(/\bid="([\w-]+)"/g)].map(m => m[1])).forEach(id => (where[id] = where[id] || []).push(path.basename(f)));
  });
  assert.ok(Object.keys(where).length > 60);
  assert.deepEqual(Object.entries(where).filter(([, files]) => files.length > 1), []);
});

test('every colour and font that is used has a value', () => {
  const given = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
  const used = new Set([...css.matchAll(/var\((--[\w-]+)/g)].map(m => m[1]));
  assert.deepEqual([...used].filter(v => !given.has(v)), []);
});

test('in an explanation a prefix has the look it has in a word, and Finnish is not taken for Polish', () => {
  const { PL } = require('../tools/load').content({ dictionary: false });
  assert.equal(PL.md('**przy-** here'), '<strong class="pl pfx" lang="pl">przy-</strong> here');
  assert.equal(PL.md('**two**: *dwa*, _kaksi_'), '<strong>two</strong>: <em class="pl">dwa</em>, <b class="suomi" lang="fi">kaksi</b>');
});
