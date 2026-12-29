/* Makes src/levels.js. Same seed, same levels. Run: node tools/make-levels.js
   Every level is solved for its fewest pours, and played 200 times by a careless player
   (serves when possible, otherwise pours at random, gives up after 150 pours). */
const R = require('../src/rules.js'), fs = require('fs'), path = require('path');
let s = 20261229;
const rnd = () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pick = a => a[Math.floor(rnd() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const INGR = ['m', 'k', 's', 'h', 't'];

function careless(st0, mode) {
  let win = 0;
  for (let g = 0; g < 200; g++) {
    let st = st0;
    for (let i = 0; i < 150 && !R.won(st); i++) {
      const mv = R.moves(st, mode); if (!mv.length) break;
      const serve = mv.filter(([a, b]) => R.apply(st, a, b, mode).served);
      const m = pick(serve.length ? serve : mv); st = R.apply(st, m[0], m[1], mode).state;
    }
    win += R.won(st);
  }
  return Math.round(win / 2);
}
function mixBoard(cups, empty, k) {
  for (;;) {
    const o = shuffle(Array.from({ length: cups * 2 }, (_, i) => INGR[i % k]));
    const orders = []; for (let i = 0; i < o.length; i += 2) orders.push(R.pair(o[i], o[i + 1]));
    if (orders.some(p => p[0] === p[1]) || orders.some((p, i) => i && p === orders[i - 1])) continue;
    const l = shuffle([...o, ...o]).join('');
    return { cups: [...Array.from({ length: cups }, (_, i) => l.slice(i * 4, i * 4 + 4)), ...Array(empty).fill('')], orders };
  }
}
function sortBoard(k, empty) {
  for (;;) {
    const l = shuffle(INGR.slice(0, k).flatMap(c => [c, c, c, c])).join('');
    const cups = Array.from({ length: k }, (_, i) => l.slice(i * 4, i * 4 + 4));
    if (cups.some(c => R.run(c) === 4)) continue;
    return { cups: [...cups, ...Array(empty).fill('')], orders: [] };
  }
}
function find(make, mode, min, max, lo, hi) {
  for (let t = 0; t < 4000; t++) {
    const st = make(), r = R.solve(st, mode, 60000);
    if (!r.path || r.path.length < min || r.path.length > max) continue;
    const c = careless(st, mode);
    if (c >= lo && c <= hi) return { ...st, best: r.path.length, careless: c };
  }
  throw new Error('no level found ' + [mode, min, max, lo, hi]);
}
const fixed = (cups, orders) => { const st = { cups, orders }; return { ...st, best: R.solve(st, 'mix', 60000).path.length, careless: careless(st, 'mix') }; };
const mix = [
  fixed(['mm', 'kk'], ['km']),
  fixed(['mmk', 'ssk', 'hh'], ['km', 'hs']),
  find(() => mixBoard(3, 1, 3), 'mix', 6, 8, 85, 100),
  find(() => mixBoard(3, 1, 3), 'mix', 8, 10, 60, 80),
  find(() => mixBoard(4, 2, 4), 'mix', 11, 13, 80, 100),
  find(() => mixBoard(4, 1, 4), 'mix', 10, 12, 50, 70),
  find(() => mixBoard(4, 1, 4), 'mix', 12, 14, 30, 45),
  find(() => mixBoard(5, 2, 5), 'mix', 15, 18, 60, 95),
  find(() => mixBoard(5, 1, 5), 'mix', 15, 17, 25, 45),
  find(() => mixBoard(5, 1, 5), 'mix', 17, 20, 5, 20),
];
const sort = [
  find(() => sortBoard(3, 2), 'sort', 6, 8, 0, 100),
  find(() => sortBoard(4, 2), 'sort', 9, 11, 0, 100),
  find(() => sortBoard(4, 2), 'sort', 11, 13, 0, 100),
  find(() => sortBoard(5, 2), 'sort', 13, 14, 0, 100),
  find(() => sortBoard(5, 2), 'sort', 15, 17, 0, 100),
];
const line = l => '    ' + JSON.stringify(l);
fs.writeFileSync(path.join(__dirname, '../src/levels.js'),
`/* Made by tools/make-levels.js. Do not edit by hand.
   best = fewest pours to win. careless = % of 200 near-random plays that win. */
(function (root) {
  root.LEVELS = {
  mix: [
${mix.map(line).join(',\n')}
  ],
  sort: [
${sort.map(line).join(',\n')}
  ] };
  if (typeof module !== 'undefined') module.exports = root.LEVELS;
})(typeof window !== 'undefined' ? window : globalThis);
`);
for (const [n, L] of Object.entries({ mix, sort })) L.forEach((l, i) => console.log(n, i + 1, 'cups', l.cups.length, 'orders', l.orders.length, 'best', l.best, 'careless wins', l.careless + '%'));
