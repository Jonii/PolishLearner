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

test('every colour and font that is used has a value', () => {
  const given = new Set([...css.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]));
  const used = new Set([...css.matchAll(/var\((--[\w-]+)/g)].map(m => m[1]));
  assert.deepEqual([...used].filter(v => !given.has(v)), []);
});
