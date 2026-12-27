/* ═══════════════════════════════════════════════════════════════
   stamps.js — One small picture per prefix

   Bolesławiec pottery is decorated with a handful of stamps, pressed
   over and over in new combinations. Polish verbs work the same way,
   so every prefix has a stamp here. All of them are built from four
   marks: a petal (which way it goes), dots (where it came from), a
   ring (a place) and a band (a line, a wall, a surface).

   Drawn on a 48 × 48 field in currentColor. The keys are those of
   PL.PREFIX_FAMILY and of the PFX rules; two more (ipf, pf) are for the
   aspects.

   Exports: Stamps (IIFE module)
   ═══════════════════════════════════════════════════════════════ */

const Stamps = (() => {
  'use strict';

  /* ── The four marks ── */

  const f = n => +n.toFixed(2);
  const rad = d => d * Math.PI / 180;
  const dot = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}"/>`;
  const band = (x1, y1, x2, y2) =>
    `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="currentColor" stroke-width="5.2" stroke-linecap="round"/>`;
  const ring = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="4.6"/>`;
  // A ring with a gap facing `at` degrees: somewhere you can go into or out of.
  function openRing(cx, cy, r, at) {
    const p = d => `${f(cx + r * Math.cos(rad(d)))} ${f(cy + r * Math.sin(rad(d)))}`;
    return `<path d="M${p(at + 46)}A${r} ${r} 0 1 1 ${p(at - 46)}" fill="none" stroke="currentColor" stroke-width="4.8" stroke-linecap="round"/>`;
  }
  // A petal whose tip is at (x, y), pointing towards `deg`.
  const petal = (x, y, deg, k = 1) =>
    `<path transform="translate(${f(x)} ${f(y)}) rotate(${f(deg)}) scale(${k})" d="M0 0C-4.2-5-9.8-7.6-17-6.6C-14.4-2.4-14.4 2.4-17 6.6C-9.8 7.6-4.2 5 0 0Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>`;
  // Petals around a point, pointing outwards (+1) or inwards (-1).
  const fan = (cx, cy, angles, r, k, dir) => angles.map(a => {
    const reach = dir > 0 ? r + 17 * k : r;
    return petal(cx + reach * Math.cos(rad(a)), cy + reach * Math.sin(rad(a)), dir > 0 ? a : a + 180, k);
  }).join('');
  const whirl = (cx, cy, r, k) => [-90, 0, 90, 180].map(t => {
    const d = t + 96;
    return petal(cx + r * Math.cos(rad(t)) + 7.4 * Math.cos(rad(d)), cy + r * Math.sin(rad(t)) + 7.4 * Math.sin(rad(d)), d, k);
  }).join('');

  /* ── The stamps ── */

  const DRAWN = {
    w: openRing(29.5, 24, 15.2, 180) + petal(38.6, 24, 0) + dot(13.6, 24, 3.3) + dot(5, 24, 2.3),
    wy: openRing(18.4, 24, 15.2, 0) + petal(46, 24, 0) + dot(21.4, 24, 3.3) + dot(12.8, 24, 2.3),
    przy: ring(37, 24, 8.4) + dot(37, 24, 2.6) + petal(24.6, 24, 0, 0.95) + dot(3.2, 24, 2.3),
    od: ring(11, 24, 8.4) + dot(11, 24, 2.6) + petal(46, 24, 0, 0.95) + dot(24.4, 24, 2.3),
    do: band(43.2, 8, 43.2, 40) + petal(37.4, 24, 0) + dot(15.6, 24, 3.2) + dot(8, 24, 2.4) + dot(2.4, 24, 1.6),
    prze: band(24, 4.6, 24, 12) + band(24, 36, 24, 43.4) + petal(46, 24, 0) + dot(24, 24, 3.4) + dot(14.4, 24, 2.6) + dot(6.4, 24, 1.9),
    z: fan(24, 40, [-90, -140, -40], 9, 0.92, -1) + dot(24, 40, 5),
    roz: fan(24, 40, [-90, -146, -34], 9.6, 0.86, 1) + dot(24, 40, 5),
    za: band(5.4, 26, 26, 26) + petal(8, 12, 180) + dot(30.4, 12.6, 3.5) + dot(37.4, 19, 3) + dot(37.6, 28, 2.6) + dot(31.4, 35.2, 2.2) + dot(23, 38.4, 1.8),
    po: petal(45, 32, 30) + dot(24.4, 18.6, 3.5) + dot(14.6, 18, 2.8) + dot(6.2, 22.4, 2.1),
    pod: band(8, 6.6, 40, 6.6) + petal(24, 13, -90) + dot(24, 34.8, 3.3) + dot(24, 43, 2.3),
    nad: band(8, 41.4, 40, 41.4) + petal(45.6, 20, 0) + dot(23, 20, 3.3) + dot(13.8, 20, 2.6) + dot(6, 20, 1.9),
    na: band(8, 41.4, 40, 41.4) + petal(24, 35, 90) + dot(24, 13.2, 3.3) + dot(24, 5, 2.3),
    wz: band(8, 41.4, 40, 41.4) + petal(24, 3, -90) + dot(24, 24.8, 3.3) + dot(24, 33, 2.3),
    o: dot(24, 24, 4.6) + whirl(24, 24, 17, 0.84),
    u: dot(12.6, 35.4, 8.2) + dot(26.8, 22.4, 5.2) + dot(36, 13.4, 3.3) + dot(42.4, 7, 2),
    // No prefixes, but the two aspects, in the stories: a line that goes on, and one point.
    ipf: band(7, 24, 41, 24),
    pf: dot(24, 24, 8.6),
  };

  // The order they are printed in: in and out, to and from, through; then together and apart,
  // the longer shots, and the up-and-down ones.
  const ORDER = ['w', 'wy', 'przy', 'od', 'do', 'prze', 'z', 'roz', 'za', 'po', 'pod', 'nad', 'na', 'wz', 'o', 'u'];

  // The picture in words.
  const SENSE = {
    w: 'in', wy: 'out', przy: 'arriving', od: 'away, back', do: 'as far as', prze: 'through, across', z: 'together, down', roz: 'apart',
    za: 'behind', po: 'a little way', pod: 'under, up to', nad: 'over', na: 'onto', wz: 'up', o: 'around', u: 'away',
  };

  // Decorative by default: the prefix is always written next to it.
  const svg = (key, cls = '') => (DRAWN[key]
    ? `<svg class="stamp ${cls}" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true" focusable="false">${DRAWN[key]}</svg>` : '');

  return { svg, ORDER, SENSE, has: key => ORDER.includes(key) };
})();
