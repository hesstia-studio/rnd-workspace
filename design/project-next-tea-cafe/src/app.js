(() => {
  const R = window.Rules, L = window.LEVELS, $ = id => document.getElementById(id);
  const NAME = { m: 'matcha', k: 'milk', s: 'strawberry', h: 'hojicha', t: 'taro' };
  const DRINK = { km: 'Matcha latte', ks: 'Strawberry milk', hk: 'Hojicha latte', kt: 'Taro milk tea', ms: 'Strawberry matcha', hm: 'Double tea blend', mt: 'Taro matcha', hs: 'Strawberry hojicha', st: 'Berry taro', ht: 'Taro hojicha' };
  const INTRO = {
    mix: ['Tap the matcha cup, then the milk cup. They mix into the drink.',
      'Each drink needs a double layer of both. Move the single milk first.',
      'You can also pour into an empty cup. The next customers wait on the right.'],
    sort: ['Fill a cup with one drink. Pour onto the same drink or into an empty cup.']
  };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, calm ? 0 : ms));
  const cap = s => s[0].toUpperCase() + s.slice(1);

  let store = {}; try { store = JSON.parse(localStorage.getItem('teacafe') || '{}'); } catch {}
  const save = () => { try { localStorage.setItem('teacafe', JSON.stringify(store)); } catch {} };
  store.done ||= {}; store.mode ||= 'mix'; store.at ||= { mix: 0, sort: 0 };

  let mode, idx, st, hist, sel, pours, extra, busy = false, queued = null, lostFor, token = 0, guest0;

  /* sound: short synth notes, no files */
  let ac, sound = store.sound !== false;
  function tone(f, d = .09, at = 0, type = 'sine', v = .12) {
    if (!sound) return;
    try {
      ac ||= new AudioContext(); const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.25, t + d);
      g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
    } catch {}
  }
  const sfx = {
    pick: () => tone(420, .06), pour: n => { for (let i = 0; i < n + 1; i++) tone(260 + i * 60, .1, i * .07); },
    no: () => tone(150, .12, 0, 'triangle'), serve: () => [523, 659, 784].forEach((f, i) => tone(f, .18, i * .08)), win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .25, i * .11))
  };

  /* customers */
  const LOOK = [['#f2c6a0', '#2c2320', '#e8604c'], ['#a86b43', '#1d1512', '#f0b429'], ['#e3a77c', '#7a3f1d', '#4b7bd1'], ['#7a4a2e', '#120d0b', '#5bb08a'], ['#f6d3b5', '#c9c9cf', '#8a62b8']];
  const HAIR = ['M22 44Q18 12 50 12T78 44Q70 28 50 28T22 44Z', 'M18 62Q10 10 50 10T82 62L74 62Q76 30 50 28T26 62Z', 'M24 40Q22 14 50 14T76 40Q60 22 24 40Z', 'M20 42Q12 26 24 20Q30 6 50 10Q70 6 76 20Q88 26 80 42Q72 28 50 28T20 42Z', 'M22 46Q18 14 50 14T78 46Q74 30 50 26T22 46ZM40 14A10 9 0 1 1 60 14Z'];
  function person(i, happy) {
    const [skin, hair, top] = LOOK[i % 5];
    const eye = happy ? '<path d="M37 48q4-6 8 0M55 48q4-6 8 0" fill="none" stroke="#143230" stroke-width="3" stroke-linecap="round"/>' : '<circle cx="41" cy="47" r="3"/><circle cx="59" cy="47" r="3"/>';
    const mouth = happy ? '<path d="M41 56q9 13 18 0z"/>' : '<path d="M44 58q6 5 12 0" fill="none" stroke="#143230" stroke-width="3" stroke-linecap="round"/>';
    return `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 100Q12 74 50 74T88 100Z" fill="${top}"/><rect x="42" y="64" width="16" height="16" rx="6" fill="${skin}"/><ellipse cx="50" cy="46" rx="27" ry="28" fill="${skin}"/><path d="${HAIR[i % 5]}" fill="${hair}"/><g fill="#143230">${eye}${mouth}</g></svg>`;
  }
  const sw = c => `<span class="sw ${c}"></span>`;
  function kindsLeft() { return [...new Set(st.cups.filter(Boolean).join(''))].sort(); }
  function drawGuests() {
    let h = '';
    if (mode === 'mix') {
      st.orders.slice(0, 4).forEach((p, i) => {
        const who = guest0 + (L.mix[idx].orders.length - st.orders.length) + i;
        if (!i) h += `<div class="guest now">${person(who)}</div><div class="ticket"><b>${DRINK[p]}</b><div class="need">${[...p].map(c => `<span><i class="two">${sw(c)}${sw(c)}</i>${NAME[c]}</span>`).join('')}</div></div>`;
        else h += `<div class="guest" title="Later: ${DRINK[p]}"><div class="mini">${sw(p[0])}${sw(p[1])}</div>${person(who)}</div>`;
      });
      if (st.orders.length > 4) h += `<span>+${st.orders.length - 4}</span>`;
    } else kindsLeft().forEach(c => { h += `<div class="guest" title="${cap(NAME[c])}"><div class="mini">${sw(c)}</div>${person('mksht'.indexOf(c))}</div>`; });
    $('counter').innerHTML = h;
  }

  /* cups: elements stay, layers change, so pours can animate */
  function layersOf(el) { return [...el.querySelectorAll('.layer:not(.out)')]; }
  function setCup(el, s, animate) {
    const g = el.firstElementChild, now = layersOf(el), old = now.map(l => l.dataset.c).join('');
    let same = 0; while (same < old.length && same < (s || '').length && old[same] === s[same]) same++;
    now.slice(same).forEach(l => { if (animate && !calm) { l.classList.add('out'); l.style.height = 0; setTimeout(() => l.remove(), 230); } else l.remove(); });
    [...(s || '').slice(same)].forEach((c, i) => {
      const l = document.createElement('div'), below = s[same + i - 1]; l.className = 'layer ' + c + (below && below !== c ? ' diff' : ''); l.dataset.c = c;
      if (animate && !calm) { l.style.height = 0; g.append(l); l.offsetHeight; l.style.height = ''; } else g.append(l);
    });
    el.classList.toggle('gone', s == null);
    const say = [...(s || '')].reverse().map(c => NAME[c]).join(', ');
    el.setAttribute('aria-label', `Cup ${+el.dataset.i + 1}: ${say ? 'from the top, ' + say : 'empty'}`);
  }
  const cupEls = () => [...$('table').children];
  function drawCups() {
    $('table').innerHTML = '';
    st.cups.forEach((s, i) => {
      const b = document.createElement('button'); b.className = 'cup'; b.dataset.i = i; b.innerHTML = '<span class="glass"></span>';
      b.onclick = () => tap(i); $('table').append(b); setCup(b, s, false);
    });
  }
  function marks() {
    cupEls().forEach((e, i) => {
      e.classList.toggle('sel', sel === i); e.setAttribute('aria-pressed', sel === i); e.classList.remove('hintto');
      e.classList.toggle('canmix', sel != null && sel !== i && R.check(st, sel, i, mode).kind === 'mix');
    });
  }
  function bar() {
    $('undo').disabled = !hist.length; $('restart').disabled = !hist.length; $('extra').disabled = extra;
    $('stats').textContent = `${pours} ${pours === 1 ? 'pour' : 'pours'}. Fewest possible: ${L[mode][idx].best}.`;
  }
  const say = t => { $('msg').textContent = t || ''; };

  function load(m, i) {
    token++; mode = m; idx = i; store.mode = m; store.at[m] = i; save();
    const l = L[m][i]; st = { cups: l.cups.slice(), orders: l.orders.slice() };
    hist = []; sel = null; pours = 0; extra = false; busy = false; queued = null; lostFor = 0; guest0 = i;
    document.querySelectorAll('.modes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
    $('levels').innerHTML = '';
    L[m].forEach((_, j) => { const b = document.createElement('button'); b.textContent = j + 1; b.setAttribute('aria-label', 'Level ' + (j + 1) + (store.done[m + j] ? ', finished' : '')); b.setAttribute('aria-current', j === i); b.classList.toggle('done', !!store.done[m + j]); b.onclick = () => load(m, j); $('levels').append(b); });
    $('win').hidden = $('lost').hidden = true; $('extra').classList.remove('pulse'); $('undo').classList.remove('pulse');
    $('counter').classList.remove('all');
    drawCups(); drawGuests(); marks(); bar(); say(INTRO[m][i]);
  }

  const WHY = {
    different: () => mode === 'mix' ? 'Only the same drink, an empty cup, or the mix that is ordered.' : 'Only the same drink or an empty cup.',
    full: () => 'That cup is full.', needdouble: () => 'Almost: you need a double layer on top of both cups.',
    notordered: () => `The customer wants ${DRINK[st.orders[0]].toLowerCase()} first.`, same: () => '', empty: () => ''
  };
  function tap(i) {
    if (busy) { queued = i; return; }
    if (R.won(st)) return;
    if (sel == null) { if (st.cups[i]) { sel = i; sfx.pick(); say(''); marks(); } return; }
    if (sel === i) { sel = null; marks(); return; }
    const r = R.check(st, sel, i, mode);
    if (r.kind === 'no') {
      const e = cupEls()[i]; e.classList.remove('no'); e.offsetWidth; e.classList.add('no'); sfx.no(); say(WHY[r.why]());
      sel = st.cups[i] ? i : null; marks(); return;
    }
    move(sel, i);
  }

  async function move(a, b) {
    busy = true; const my = token, els = cupEls(), A = els[a], B = els[b], res = R.apply(st, a, b, mode);
    hist.push({ st, pours, extra, lostFor }); sel = null; marks(); bar();
    const ra = A.getBoundingClientRect(), rb = B.getBoundingClientRect(), right = ra.left <= rb.left;
    A.style.zIndex = 5; A.style.transformOrigin = right ? '100% 0' : '0 0';
    const dx = right ? rb.left + rb.width / 2 - ra.right : rb.left + rb.width / 2 - ra.left;
    A.style.transform = `translate(${dx}px,${rb.top - ra.top - 22}px) rotate(${right ? 62 : -62}deg)`;
    await wait(170); if (my !== token) return;
    sfx.pour(res.n); st = res.state; pours++;
    setCup(A, st.cups[a], true);
    if (res.kind === 'mix') { setCup(B, st.cups[b], true); serve(B, res.served); }
    else if (res.served) { setCup(B, res.served.repeat(4), true); }
    else setCup(B, st.cups[b], true);
    await wait(230); if (my !== token) return;
    A.style.transform = '';
    if (res.served && mode === 'sort') {
      const lid = document.createElement('i'); lid.className = 'lid'; B.append(lid); sfx.serve(); await wait(380); if (my !== token) return;
      serve(B, res.served + res.served, true); lid.remove(); setCup(B, null, false);
    }
    await wait(150); if (my !== token) return;
    A.style.zIndex = '';
    if (res.served) { await wait(330); if (my !== token) return; drawGuests(); }
    busy = false; bar(); say('');
    if (R.won(st)) return win();
    checkLost();
    if (queued != null) { const q = queued; queued = null; tap(q); }
  }
  function serve(from, p, quiet) {
    if (!quiet) sfx.serve();
    const g = mode === 'mix' ? document.querySelector('.guest.now') : [...document.querySelectorAll('.guest')].find(e => e.querySelector('.' + p[0]));
    if (!g) return;
    const f = from.getBoundingClientRect(), t = g.getBoundingClientRect(), d = document.createElement('div');
    d.className = 'fly'; d.style.setProperty('--a', `var(--${p[0]})`); d.style.setProperty('--b', `var(--${p[1]})`); d.innerHTML = '<i></i>';
    d.style.left = f.left + f.width / 2 - 29 + 'px'; d.style.top = f.top - 20 + 'px'; document.body.append(d);
    const who = g.querySelector('svg');
    const end = () => { d.remove(); };
    if (calm) return end();
    d.animate([{ transform: 'scale(.6)' }, { transform: 'scale(1.15)', offset: .35 }, { transform: `translate(${t.left + t.width / 2 - f.left - f.width / 2}px,${t.bottom - f.top - 70}px) scale(.7)` }], { duration: 620, easing: 'ease-in-out' }).onfinish = end;
    if (who && mode === 'mix') setTimeout(() => { if (!g.isConnected) return; g.innerHTML = person(guest0 + (L.mix[idx].orders.length - st.orders.length) - 1, true); g.classList.add('happy'); }, 380);
  }

  /* A lost board is named after three more pours, or at once when nothing can move. */
  function checkLost() {
    const r = R.solve(st, mode, 60000);
    if (r.path || !r.sure) { lostFor = 0; $('lost').hidden = true; $('undo').classList.remove('pulse'); $('extra').classList.remove('pulse'); return; }
    lostFor++;
    if (lostFor <= 3 && R.moves(st, mode).length) return;
    const help = !extra && R.solve({ ...st, cups: [...st.cups, ''] }, mode, 60000).path;
    $('lost').textContent = help ? 'This board can\u2019t be finished any more. One extra cup would save it, or undo a few pours.' : 'This board can\u2019t be finished any more. Undo a few pours or restart.';
    $('lost').hidden = false; $('undo').classList.toggle('pulse', !help); $('extra').classList.toggle('pulse', !!help);
  }
  function win() {
    store.done[mode + idx] = 1; save(); sfx.win();
    const n = mode === 'mix' ? L.mix[idx].orders.length : new Set(L.sort[idx].cups.join('')).size;
    $('counter').innerHTML = Array.from({ length: n }, (_, i) => `<div class="guest happy">${person((mode === 'mix' ? guest0 : 0) + i, true)}</div>`).join('');
    $('counter').classList.add('all');
    const last = idx === L[mode].length - 1, best = L[mode][idx].best, over = pours - best;
    const line = extra ? `${pours} pours, with one extra cup.` : over <= 0 ? `${pours} ${pours === 1 ? 'pour' : 'pours'}. That is the fewest possible.` : `${pours} pours. The fewest possible is ${best}.`;
    $('win').innerHTML = `<h2>Everyone is served</h2><p>${line}</p><div><button id="again">Play again</button><button id="next" class="main">${last ? (mode === 'mix' ? 'Try plain sort' : 'Try mixing') : 'Next level'}</button></div>`;
    $('win').hidden = false; $('again').onclick = () => load(mode, idx);
    $('next').onclick = () => last ? load(mode === 'mix' ? 'sort' : 'mix', 0) : load(mode, idx + 1);
    $('levels').children[idx].classList.add('done'); $('next').focus({ preventScroll: true });
  }
  function redraw() { sel = null; drawCups(); drawGuests(); marks(); bar(); }
  $('undo').onclick = () => { if (busy || !hist.length) return; ({ st, pours, extra, lostFor } = hist.pop()); $('win').hidden = true; $('counter').classList.remove('all'); redraw(); say(''); if (hist.length) { const n = lostFor; checkLost(); if (lostFor) lostFor = n; } else { $('lost').hidden = true; } };
  $('restart').onclick = () => load(mode, idx);
  $('extra').onclick = () => { if (busy || extra || R.won(st)) return; hist.push({ st, pours, extra, lostFor }); extra = true; st = { ...st, cups: [...st.cups, ''] }; redraw(); lostFor = 0; checkLost(); say('One extra cup. In the real game this would follow an ad you choose to watch.'); };
  $('hint').onclick = () => {
    if (busy || R.won(st)) return;
    const r = R.solve(st, mode, 60000); if (!r.path) return say(r.sure ? 'This board can\u2019t be finished from here. Undo a pour and ask again.' : 'No hint found for this board.');
    [sel] = r.path[0]; marks(); cupEls()[r.path[0][1]].classList.add('hintto'); say('Pour the raised cup into the yellow one.');
  };
  const drawSound = () => { $('sound').textContent = sound ? 'Sound on' : 'Sound off'; $('sound').setAttribute('aria-pressed', sound); };
  $('sound').onclick = () => { sound = store.sound = !sound; save(); drawSound(); };
  document.querySelectorAll('.modes button').forEach(b => { b.onclick = () => load(b.dataset.mode, store.at[b.dataset.mode] || 0); });
  drawSound(); load(store.mode, store.at[store.mode] || 0);
  window.Game = { get state() { return st; }, get busy() { return busy; }, load };
})();
