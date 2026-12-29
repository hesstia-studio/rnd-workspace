/* Rules and solver. Shared by the game, the level maker and the tests.
   A cup is a string, bottom to top: m matcha, k milk, s strawberry, h hojicha, t taro.
   State: { cups: [string], orders: [pair] }. Pairs are two letters in alphabetical order.
   Mode "sort": a cup with four equal layers is served and leaves the table (cup becomes null).
   Mode "mix": a double layer poured onto a different double layer serves the first customer. */
(function (root) {
  const H = 4;
  const pair = (a, b) => (a < b ? a + b : b + a);
  const run = c => { let n = 0; while (n < c.length && c[c.length - 1 - n] === c[c.length - 1]) n++; return n; };

  // Returns { kind: 'pour'|'mix', n } or { kind: 'no', why }
  function check(st, a, b, mode) {
    const x = st.cups[a], y = st.cups[b];
    if (a === b || !x || y == null) return { kind: 'no', why: 'empty' };
    const c = x[x.length - 1], k = run(x);
    if (!y) return k === x.length ? { kind: 'no', why: 'same' } : { kind: 'pour', n: k };
    const d = y[y.length - 1];
    if (c === d) return y.length < H ? { kind: 'pour', n: Math.min(k, H - y.length) } : { kind: 'no', why: 'full' };
    if (mode !== 'mix') return { kind: 'no', why: 'different' };
    const isNow = st.orders[0] === pair(c, d);
    if (k >= 2 && run(y) >= 2) return isNow ? { kind: 'mix', n: 2 } : { kind: 'no', why: 'notordered' };
    return { kind: 'no', why: isNow ? 'needdouble' : 'different' };
  }

  function apply(st, a, b, mode) {
    const r = check(st, a, b, mode);
    if (r.kind === 'no') return null;
    const cups = st.cups.slice(), x = cups[a];
    let orders = st.orders, served = null;
    if (r.kind === 'mix') {
      served = orders[0]; orders = orders.slice(1);
      cups[a] = x.slice(0, -2); cups[b] = cups[b].slice(0, -2);
    } else {
      cups[a] = x.slice(0, -r.n); cups[b] += x.slice(-r.n);
      if (mode === 'sort' && cups[b].length === H && run(cups[b]) === H) { served = cups[b][0]; cups[b] = null; }
    }
    return { state: { cups, orders }, served, kind: r.kind, n: r.n };
  }

  const won = st => st.cups.every(c => !c);
  const key = st => st.cups.map(c => (c == null ? '-' : c)).sort().join(',') + '|' + st.orders.length;

  function moves(st, mode) {
    const out = [];
    for (let a = 0; a < st.cups.length; a++) {
      if (!st.cups[a]) continue;
      let emptyUsed = false;
      for (let b = 0; b < st.cups.length; b++) {
        if (st.cups[b] === '') { if (emptyUsed) continue; emptyUsed = true; }
        if (check(st, a, b, mode).kind !== 'no') out.push([a, b]);
      }
    }
    return out;
  }

  // Fewest pours. { path } if winnable, { path: null, sure: true } if lost, sure: false if the search was cut short.
  function solve(st, mode, cap) {
    if (won(st)) return { path: [], sure: true };
    const nodes = [{ st, up: -1, mv: null }], seen = new Set([key(st)]);
    for (let i = 0; i < nodes.length; i++) {
      if (nodes.length > cap) return { path: null, sure: false };
      for (const mv of moves(nodes[i].st, mode)) {
        const nx = apply(nodes[i].st, mv[0], mv[1], mode).state, k = key(nx);
        if (seen.has(k)) continue;
        seen.add(k); nodes.push({ st: nx, up: i, mv });
        if (won(nx)) {
          const path = [];
          for (let j = nodes.length - 1; j > 0; j = nodes[j].up) path.unshift(nodes[j].mv);
          return { path, sure: true };
        }
      }
    }
    return { path: null, sure: true };
  }
  root.Rules = { H, pair, run, check, apply, won, moves, solve, key };
  if (typeof module !== 'undefined') module.exports = root.Rules;
})(typeof window !== 'undefined' ? window : globalThis);
