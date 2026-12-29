/* Checks rules, levels, and the real page in headless Chrome.  node tools/test.js [url] [screenshot folder] [part]
   Parts, meant to run side by side: a mix 1-7, b mix 8-10, c plain sort, d lost board, undo, hint, screen sizes. No part = all. */
const R = require('../src/rules.js'), L = require('../src/levels.js'), A = require('assert'), fs = require('fs'), path = require('path'), os = require('os');
const st = (cups, orders = []) => ({ cups, orders });
A.equal(R.check(st(['mk', 'sk']), 0, 1, 'mix').kind, 'pour');
A.equal(R.check(st(['mm', 'kk'], ['km']), 0, 1, 'mix').kind, 'mix');
A.equal(R.check(st(['mm', 'kk'], ['km']), 0, 1, 'sort').kind, 'no');
A.equal(R.check(st(['mm', 'sk'], ['km']), 0, 1, 'mix').why, 'needdouble');
A.equal(R.check(st(['mm', 'ss'], ['km']), 0, 1, 'mix').why, 'notordered');
A.equal(R.check(st(['mm', 'mmmm']), 0, 1, 'mix').why, 'full');
A.equal(R.apply(st(['mm', 'smm']), 0, 1, 'mix').n, 1, 'a full cup takes only what fits');
A.deepEqual(R.apply(st(['mm', 'mm', '']), 0, 1, 'sort').state.cups, ['', null, '']);
for (const mode of ['mix', 'sort']) L[mode].forEach((l, i) => {
  const all = l.cups.join(''), n = {}; [...all].forEach(c => n[c] = (n[c] || 0) + 1);
  if (mode === 'mix') { const d = {}; l.orders.forEach(p => [...p].forEach(c => d[c] = (d[c] || 0) + 2)); A.deepEqual(n, d, 'stock equals orders, level ' + (i + 1)); }
  else Object.values(n).forEach(v => A.equal(v, 4));
  let s = l; const p = R.solve(l, mode, 60000).path; A.equal(p.length, l.best);
  p.forEach(([a, b]) => { s = R.apply(s, a, b, mode).state; }); A.ok(R.won(s));
});
console.log('rules and 15 levels ok');
const url = process.argv[2], part = process.argv[4] || 'abcd'; if (!url) return;
(async () => {
  const { spawn } = require('child_process'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tea-')), out = process.argv[3];
  const ch = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir, '--mute-audio', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const ws0 = await new Promise(r => { let b = ''; ch.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) r(m[0]); }); });
  const port = new URL(ws0).port, tab = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = {}, errors = [];
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) wait[d.id](d.result || d.error); if (d.method === 'Runtime.exceptionThrown') errors.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text); if (d.method === 'Log.entryAdded' && d.params.entry.level === 'error') errors.push(d.params.entry.text + ' ' + d.params.entry.url); };
  const send = (method, params = {}) => new Promise(r => { wait[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(e + ': ' + r.exceptionDetails.exception?.description); return r.result.value; };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const size = (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
  const shot = async n => { if (out) fs.writeFileSync(path.join(out, n + '.png'), Buffer.from((await send('Page.captureScreenshot')).data, 'base64')); };
  const click = async i => { const p = await ev(`(()=>{const r=document.querySelectorAll('.cup')[${i}].getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()`); for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x: p[0], y: p[1], button: 'left', clickCount: 1 }); };
  const idle = async () => { while (await ev('Game.busy')) await sleep(30); };
  try {
    await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable'); await size(390, 844);
    await send('Page.navigate', { url }); let tries = 1;
    for (let i = 1; !(await ev('!!window.Game')); i++) {
      if (i > 60) throw new Error('page did not load: ' + errors.join('; '));
      if (i % 15 === 0) { tries++; errors.length = 0; await send('Page.navigate', { url }); }
      await sleep(200);
    }
    if (tries > 1) console.log('page loaded on try', tries);
    await shot('01-first'); await ev(`Game.load('mix',5)`); await sleep(100); await shot('02-level6');
    // every level, played with real clicks along the shortest solution
    let done = 0;
    for (const mode of ['mix', 'sort']) for (let i = 0; i < L[mode].length; i++) {
      if (!part.includes(mode === 'sort' ? 'c' : i < 7 ? 'a' : 'b')) continue; done++;
      await ev(`Game.load('${mode}',${i})`); const p = R.solve(L[mode][i], mode, 60000).path;
      for (const [k, [a, b]] of p.entries()) {
        await click(a); await sleep(20);
        if (mode === 'mix' && i === 1 && k === 1) await shot('03-can-mix');
        await click(b);
        if (mode === 'mix' && i === 1 && k === 1) { await sleep(330); await shot('04-mixing'); }
        await sleep(20); await idle();
      }
      const w = await ev(`document.querySelector('#win').hidden+'|'+document.querySelector('#win p').textContent`); A.match(w, /^false\|.*fewest possible\./, mode + (i + 1));
      if (i === 2) { await sleep(300); await shot('05-win-' + mode); }
    }
    console.log(done, 'levels finished by clicking');
    if (part.includes('d')) {
    // a careless game until the page says the board is lost, then undo everything
    let lost = 0, slow = 0;
    for (let g = 0; g < 12 && !lost; g++) {
      await ev(`Game.load('mix',9)`);
      for (let k = 0; k < 40; k++) {
        const s = await ev('Game.state'), mv = R.moves(s, 'mix'); if (!mv.length) break; const [a, b] = mv[Math.floor(Math.random() * mv.length)];
        const t = Date.now(); R.solve(s, 'mix', 60000); slow = Math.max(slow, Date.now() - t);
        await click(a); await sleep(15); await click(b); await sleep(15); await idle();
        if (!(await ev(`document.querySelector('#lost').hidden`))) { lost = k + 1; A.equal(R.solve(await ev('Game.state'), 'mix', 60000).path, null); await shot('06-lost'); break; }
      }
    }
    A.ok(lost, 'lost message seen'); console.log('lost board named after pour', lost, '; slowest check ms', slow);
    await ev(`document.querySelector('#extra').click()`); A.equal((await ev('Game.state.cups.length')), L.mix[9].cups.length + 1); await shot('07-extra');
    for (let k = 0; k < 60; k++) await ev(`document.querySelector('#undo').click()`);
    A.deepEqual(await ev('Game.state.cups'), L.mix[9].cups); A.ok(await ev(`document.querySelector('#lost').hidden`));
    await ev(`document.querySelector('#hint').click()`); A.equal(await ev(`document.querySelectorAll('.hintto').length`), 1);
    for (const [w, h] of [[360, 640], [390, 844], [1280, 800]]) for (const [m, i] of [['mix', 7], ['mix', 9], ['sort', 4]]) {
      await size(w, h); await ev(`Game.load('${m}',${i})`); await sleep(200);
      const o = await ev(`JSON.stringify({x:document.documentElement.scrollWidth-innerWidth,y:document.documentElement.scrollHeight-innerHeight,c:[...document.querySelectorAll('#counter>*')].some(e=>e.getBoundingClientRect().right>document.querySelector('#game').getBoundingClientRect().right)})`);
      A.equal(o, '{"x":0,"y":0,"c":false}', w + 'x' + h + ' ' + m + (i + 1) + ' ' + o); console.log(w + 'x' + h, m, i + 1, 'overflow', o); if (i === 7) await shot(`08-${w}`);
    }
    }
    A.deepEqual(errors, []); console.log('no page errors');
  } finally { ws.close(); ch.kill(); }
})().catch(e => { console.error('FAIL', e.message); process.exitCode = 1; });
