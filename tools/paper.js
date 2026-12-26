/* ═══════════════════════════════════════════════════════════════
   tools/paper.js — What the command-line tools that ask Claude share

     onPaper(q)            a question of the tutor as a text, to be read, or to be answered by hand
     connect(Claude, …)    the key from the environment, the model and the limit in dollars
   ═══════════════════════════════════════════════════════════════ */

'use strict';

const onPaper = q => `=== WHO YOU ARE ===\n${q.system}\n\n${q.image ? `=== THE PICTURE ===\nin the file ${q.image.file}\n\n` : ''}=== THE QUESTION ===\n${q.user}\n\n=== THE ANSWER ===\n${q.schema ? `One JSON object of this shape, and nothing else:\n${JSON.stringify(q.schema, null, 1)}` : 'Plain text, and nothing around it.'}\n`;

function connect(Claude, { model, limit }) {
  const key = process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN;
  if (!key) { console.error('Set ANTHROPIC_API_KEY first (or ANTHROPIC_AUTH_TOKEN, from `ant auth print-credentials --access-token`).'); process.exit(1); }
  Claude.set({ key, model, limit });
}

module.exports = { onPaper, connect };
