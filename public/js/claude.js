/* ═══════════════════════════════════════════════════════════════
   claude.js — Questions to Claude, with the learner's own API key

   The site works without this. It is for what a fixed site cannot do:
   read any text, answer a question, look at what you wrote yourself.

   The key is kept in this browser and sent to api.anthropic.com only.
   Every answer is counted at the API's prices, and the monthly limit
   the learner set stops further questions.

   Plain HTTP instead of Anthropic's SDK, because the site has no
   dependencies. What a question says is up to tutor.js.

   Depends on: nothing
   Exports: Claude (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Claude = (() => {
  'use strict';

  const KEY = 'polski_claude';
  const API = 'https://api.anthropic.com/v1';
  const VERSION = '2026-10-21';
  const FALLBACK = 'server-side-fallback-2026-07-01';

  // Dollars for a million tokens: fresh input, input written to the cache, input read from it, output.
  // `again`: a declined question is passed on to another model by the API itself.
  const MODELS = {
    'claude-opus-5-6': { name: 'Opus 5.6', what: 'the most careful', price: [4, 5, 0.2, 20], again: true },
    'claude-sonnet-5-6': { name: 'Sonnet 5.6', what: 'quicker, for half the price', price: [2, 2.5, 0.1, 10], again: true },
    'claude-haiku-5-5': { name: 'Haiku 5.5', what: 'the quickest, for a fraction of a cent; worth a second look', price: [0.1, 0.125, 0.01, 0.5] },
  };
  const UNKNOWN = [5, 6.25, 0.5, 25];      // a stand-in model that is not in the list
  const DEFAULTS = { key: '', model: 'claude-opus-5-6', limit: 5, month: '', spent: 0, asked: 0 };

  // Where the browser blocks storage, the mere mention of it throws, and that must not take the site down.
  function storage() { try { return typeof localStorage === 'undefined' ? null : localStorage; } catch (e) { return null; } }

  // Replaced in tests and in the command-line tools.
  const env = {
    fetch: (...a) => fetch(...a),
    storage: storage(),
    now: () => new Date(),
    wait: ms => new Promise(done => { setTimeout(done, ms); }),
  };

  /* ── What is remembered ── */

  const thisMonth = () => { const d = env.now(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; };

  // Read afresh each time: another tab may have asked something meanwhile.
  function get() {
    let kept = {};
    try { kept = JSON.parse(env.storage.getItem(KEY)) || {}; } catch (e) { /* nothing kept, or storage is blocked */ }
    const s = { ...DEFAULTS, ...kept };
    if (!MODELS[s.model]) s.model = DEFAULTS.model;
    return s.month === thisMonth() ? s : { ...s, month: thisMonth(), spent: 0, asked: 0 };
  }

  function set(change) {
    const s = { ...get(), ...change };
    try { env.storage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; }
  }

  function forget() { try { env.storage.removeItem(KEY); } catch (e) { /* there was nothing to forget */ } }

  const ready = () => !!get().key;

  /* ── Money ── */

  const priceOf = model => (MODELS[model] || { price: UNKNOWN }).price;

  function costOf(u, model) {
    const [fresh, write, read, out] = priceOf(model);
    return ((u.input_tokens || 0) * fresh + (u.cache_creation_input_tokens || 0) * write
      + (u.cache_read_input_tokens || 0) * read + (u.output_tokens || 0) * out) / 1e6;
  }

  // One question can take several attempts, each at its own model's price.
  const costOfAll = (usage, model) => (usage.iterations && usage.iterations.length
    ? usage.iterations.reduce((sum, a) => sum + costOf(a, a.model || model), 0) : costOf(usage, model));

  function spend(cost) {
    const s = get();
    set({ month: s.month, spent: s.spent + cost, asked: s.asked + 1 });
  }

  // $0.03; under a cent it says so
  const money = x => (x > 0 && x < 0.01 ? 'under 1¢' : x < 1 ? `${Math.round(x * 100)}¢` : `$${x.toFixed(2)}`);

  /* ── Trouble, in plain words ── */

  class Trouble extends Error {
    constructor(message, more = {}) { super(message); Object.assign(this, more); }
  }

  const SAYS = {
    400: 'Claude could not take this question. The site may need an update.',
    401: 'Claude does not accept this key. Check it under Settings.',
    402: 'The account behind this key has no credit left.',
    403: 'This key is not allowed to do that.',
    404: 'This key has no access to the model chosen under Settings.',
    413: 'That is too much text for one question.',
    429: 'Too many questions at once, or the key has reached its own limit. Try again in a minute.',
  };
  const BUSY = 'Claude is busy just now. Try again in a minute.';
  const OFFLINE = 'No connection to Claude. Everything else on this site works without one.';
  const STATUS = { invalid_request_error: 400, authentication_error: 401, billing_error: 402, permission_error: 403, not_found_error: 404, request_too_large: 413, rate_limit_error: 429, api_error: 500, timeout_error: 504, overloaded_error: 529 };

  function trouble(status, detail, retryAfter) {
    return new Trouble(SAYS[status] || BUSY, { status, detail, again: status === 429 ? retryAfter > 0 && retryAfter <= 20 : status >= 500, after: retryAfter });
  }

  async function troubleFrom(response) {
    let detail = '';
    try { detail = ((await response.json()).error || {}).message || ''; } catch (e) { /* no JSON, no detail */ }
    return trouble(response.status, detail, +response.headers.get('retry-after') || 0);
  }

  /* ── One request ── */

  // An access token from `ant auth` (command line only) goes in another header than a key.
  const headers = (key, more) => ({
    ...(/^sk-ant-oat/.test(key) ? { authorization: `Bearer ${key}` } : { 'x-api-key': key }),
    'anthropic-version': VERSION,
    'anthropic-dangerous-direct-browser-access': 'true',
    ...more,
  });

  // image: { type: 'image/jpeg', data: base64 }, shown before the question
  function bodyOf({ system, user, image, schema, effort = 'medium', maxTokens = 16000 }, model) {
    const picture = image && { type: 'image', source: { type: 'base64', media_type: image.type, data: image.data } };
    return {
      model,
      max_tokens: maxTokens,
      stream: true,
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }],      // the same for every question, so it is cheap from the second one on
      messages: [{ role: 'user', content: picture ? [picture, { type: 'text', text: user }] : user }],
      output_config: { effort, ...(schema ? { format: { type: 'json_schema', schema } } : {}) },
      ...(MODELS[model] && MODELS[model].again ? { fallbacks: 'default' } : {}),
    };
  }

  // The events of a stream, one by one.
  async function* eventsOf(response) {
    const reader = response.body.getReader(), decoder = new TextDecoder();
    let text = '';
    for (;;) {
      const { value, done } = await reader.read();
      text += done ? decoder.decode() : decoder.decode(value, { stream: true });
      const blocks = text.split(/\r?\n\r?\n/);
      text = done ? '' : blocks.pop();
      for (const b of blocks) {
        const data = b.split(/\r?\n/).filter(l => l.startsWith('data:')).map(l => l.slice(5)).join('\n').trim();
        if (data) yield JSON.parse(data);
      }
      if (done) return;
    }
  }

  // Sends the question once. Resolves to { text, last, stop, model, cost }.
  async function send(q, s) {
    let response;
    try {
      response = await env.fetch(`${API}/messages`, {
        method: 'POST',
        headers: headers(s.key, { 'content-type': 'application/json', ...(MODELS[s.model].again ? { 'anthropic-beta': FALLBACK } : {}) }),
        body: JSON.stringify(bodyOf(q, s.model)),
        signal: q.signal,
      });
    } catch (e) {
      throw e.name === 'AbortError' ? e : new Trouble(OFFLINE, { again: true });
    }
    if (!response.ok) throw await troubleFrom(response);

    const texts = [];
    let model = s.model, stop = null, usage = {}, ended = false;
    const cost = () => costOfAll(usage, model);
    try {
      for await (const e of eventsOf(response)) {
        if (e.type === 'message_start') { model = e.message.model || model; usage = { ...e.message.usage }; }
        else if (e.type === 'content_block_start') {
          if (e.content_block.type === 'text') texts.push(e.content_block.text || '');
          else if (e.content_block.type === 'fallback' && e.content_block.to) model = e.content_block.to.model;
        } else if (e.type === 'content_block_delta' && e.delta.type === 'text_delta') {
          texts[texts.length - 1] += e.delta.text;
          if (q.onText) q.onText(texts.join(''));
        } else if (e.type === 'message_delta') { stop = e.delta.stop_reason; usage = { ...usage, ...e.usage }; }
        else if (e.type === 'message_stop') ended = true;
        else if (e.type === 'error') throw trouble(STATUS[e.error.type] || 500, e.error.message, 0);
      }
      if (!ended) throw new Trouble('The connection broke off before the answer was complete.', { again: true });
    } catch (e) {
      // What was written so far is paid for. Its exact size comes only at the end, so this is a guess.
      if (usage.input_tokens != null) spend(costOf({ ...usage, output_tokens: Math.max(usage.output_tokens || 0, texts.join('').length / 2) }, model));
      if (e.name === 'AbortError' || e instanceof Trouble) throw Object.assign(e, { started: texts.join('').length > 0 });
      throw new Trouble('The connection broke off before the answer was complete.', { again: true, started: texts.join('').length > 0 });
    }
    spend(cost());
    return { text: texts.join(''), last: texts[texts.length - 1] || '', stop, model, cost: cost() };
  }

  /* ── A question, with what can go wrong ── */

  // ask({ system, user, schema, effort, maxTokens, onText, signal })
  // Resolves to { text, model, cost } or, with a schema, { data, model, cost }. Rejects with a Trouble whose message can be shown.
  async function ask(q) {
    const s = get();
    if (!s.key) throw new Trouble('There is no key yet. Settings has a place for one.');
    if (s.spent >= s.limit) throw new Trouble(`This month’s limit of ${money(s.limit)} is used up. You can raise it under Settings.`);
    let cost = 0, odd = 0;
    for (let tries = 0; ; tries++) {
      try {
        const a = await send(q, s);
        cost += a.cost;
        if (a.stop === 'refusal') throw new Trouble('Claude declined to answer this one.');
        if (a.stop === 'schema_enforcement_failed') { if (odd++) throw new Trouble('Claude’s answer came back garbled. Try again.'); continue; }
        if (a.stop === 'max_tokens') throw new Trouble(q.schema ? 'That was too much for one answer. Try a shorter text.' : 'The answer grew too long and was cut off.', { text: a.text });
        if (!q.schema) return { text: a.text.trim(), model: a.model, cost };
        try { return { data: JSON.parse(a.last), model: a.model, cost }; } catch (e) { throw new Trouble('Claude’s answer came back garbled. Try again.'); }
      } catch (e) {
        if (!e.again || e.started || tries >= 2) throw e;
        await env.wait(e.after ? e.after * 1000 : 800 * 2 ** tries);
        if (q.signal && q.signal.aborted) throw e;
      }
    }
  }

  // Is the key good for this model? Costs nothing. Resolves to true or rejects with a Trouble.
  async function verify(key, model) {
    let response;
    try { response = await env.fetch(`${API}/models/${model}`, { headers: headers(key) }); } catch (e) { throw new Trouble(OFFLINE); }
    if (!response.ok) throw await troubleFrom(response);
    return true;
  }

  const nameOf = model => (MODELS[model] ? `Claude ${MODELS[model].name}` : 'Claude');

  return { ask, verify, ready, get, set, forget, money, nameOf, MODELS, Trouble, env };
})();
