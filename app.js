(() => {
'use strict';
const E = EngineModule();
const { Chess } = E;
const $ = s => document.querySelector(s);
const GLYPH = { 1: '♟', 2: '♞', 3: '♝', 4: '♜', 5: '♛', 6: '♚' };
const VS = '\uFE0E';
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const LEVELS = [{ d: 2, n: 300, t: 300 }, { d: 3, n: 120, t: 500 }, { d: 4, n: 40, t: 900 }, { d: 6, n: 0, t: 1500 }, { d: 10, n: 0, t: 3000 }];
const lvName = i => t('lvName' + i), lvDesc = i => t('lvDesc' + i);
const PV = { 1: 1, 2: 3, 3: 3, 4: 5, 5: 9 };

// ---------- وضعیت ----------
const S = {
  game: new Chess(), viewGame: null, mode: 'cpu', human: 1, level: 3, tc: null,
  flip: false, hist: [], fens: [START], start: START, keys: [], view: 0, over: false,
  clock: { 1: 0, '-1': 0 }, last: 0, thinking: false, sel: -1, legal: [], hint: null,
  reqId: 0, evId: 0, drag: null, muted: false, theme: 'green', resignArm: 0,
  page: 'game', evOn: true, names: null, evScore: 0, pend: null, learn: false, marks: { fen: null, arrows: [], sqs: {} }
};
S.keys = [S.game.key()];
const opt = { mode: 'cpu', color: 'w', level: 3, time: '0+0' };

try { const t = localStorage.getItem('shahmat-theme'); if (t) S.theme = t; S.muted = localStorage.getItem('shahmat-mute') === '1'; S.evOn = localStorage.getItem('shahmat-evbar') !== '0'; } catch (e) {}

// ---------- Worker ----------
const GLUE = `
const M=EngineModule();
onmessage=function(e){const d=e.data;let r=null;try{r=M.think(d.fen,d.depth,d.time,d.noise,d.exclude);}catch(x){r=null}postMessage({id:d.id,res:r});};`;
function makeWorker() {
  try {
    const url = URL.createObjectURL(new Blob([EngineModule.toString() + GLUE], { type: 'text/javascript' }));
    const w = new Worker(url); w.pending = new Map(); w.seq = 0;
    w.onmessage = e => { const f = w.pending.get(e.data.id); if (f) { w.pending.delete(e.data.id); f(e.data.res); } };
    w.onerror = () => { w.broken = true; w.pending.forEach(f => f(null)); w.pending.clear(); };
    return w;
  } catch (err) { return null; }
}
const engW = makeWorker(), evW = makeWorker();
function ask(w, fen, depth, time, noise, exclude) {
  return new Promise(res => {
    if (w && !w.broken) { const id = ++w.seq; w.pending.set(id, res); w.postMessage({ id, fen, depth, time, noise, exclude }); }
    else setTimeout(() => { let r = null; try { r = E.think(fen, depth, time, noise, exclude); } catch (e) {} res(r); }, 30);
  });
}

// ---------- صدا ----------
let ac = null;
function tone(f, dur, type, vol, delay) {
  const t0 = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
  o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(f * .6, t0 + dur);
  g.gain.setValueAtTime(vol || .15, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + dur);
  o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + dur + .02);
}
function snd(kind) {
  if (S.muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    if (kind === 'move') tone(300, .07, 'triangle', .22);
    else if (kind === 'cap') { tone(180, .13, 'sawtooth', .17); tone(420, .05, 'square', .06); }
    else if (kind === 'check') { tone(620, .12, 'square', .09); tone(480, .18, 'square', .09, .1); }
    else if (kind === 'castle') { tone(300, .07, 'triangle', .2); tone(250, .09, 'triangle', .2, .09); }
    else if (kind === 'end') { tone(520, .2, 'triangle', .18); tone(390, .2, 'triangle', .18, .18); tone(260, .45, 'triangle', .2, .36); }
    else if (kind === 'start') { tone(400, .1, 'triangle', .15); tone(600, .15, 'triangle', .15, .1); }
  } catch (e) {}
}

// ---------- صفحه‌ی شطرنج ----------
const boardEl = $('#board'), sqEls = [];
for (let i = 0; i < 64; i++) { const d = document.createElement('div'); d.className = 'sq'; boardEl.appendChild(d); sqEls.push(d); }
const dispToSq = i => { const r = i >> 3, c = i & 7; return (S.flip ? r : 7 - r) * 16 + (S.flip ? 7 - c : c); };
const sqToDisp = sq => { const f = sq & 7, r = sq >> 4; return (S.flip ? r : 7 - r) * 8 + (S.flip ? 7 - f : f); };
const live = () => S.view === S.fens.length - 1;
const curPos = () => live() ? S.game : S.viewGame;
const canInput = () => S.page === 'analysis' || S.page === 'game' && live() && !S.over && !S.thinking && (S.mode === 'two' || S.game.turn === S.human);

function render(anims) {
  const pos = curPos(), lm = S.view > 0 ? S.hist[S.view - 1] : null;
  const chk = pos.inCheck(pos.turn) ? (pos.turn === 1 ? pos.kw : pos.kb) : -1;
  const cv = S.page === 'analysis' && S.view > 0 ? clsOf(S.view) : null, mk = marksValid(), dm = new Map();
  if (canInput() && S.sel >= 0) for (const m of S.legal) if ((m & 255) === S.sel) dm.set((m >> 8) & 255, m);
  for (let i = 0; i < 64; i++) {
    const sq = dispToSq(i), el = sqEls[i], p = pos.b[sq], r = i >> 3, c = i & 7;
    let cls = 'sq ' + (((sq & 7) + (sq >> 4)) & 1 ? 'l' : 'd');
    if (lm && (sq === lm.from || sq === lm.to)) cls += ' last';
    if (sq === S.sel) cls += ' sel';
    if (mk.sqs[sq]) cls += ' mk mk-' + mk.sqs[sq];
    if (sq === chk) cls += ' chk';
    if (S.hint && live()) { if (sq === S.hint.from) cls += ' hintf'; if (sq === S.hint.to) cls += ' hintt'; }
    if (dm.has(sq)) cls += ' dest' + ((dm.get(sq) >> 20) & 8 ? ' cap' : '');
    el.className = cls; el.dataset.sq = sq;
    if (cv && lm && (sq === lm.from || sq === lm.to)) el.style.setProperty('--hl', CLS[cv].c + 'aa'); else el.style.removeProperty('--hl');
    let h = '';
    if (c === 0) h += '<i class="rk">' + ((sq >> 4) + 1) + '</i>';
    if (r === 7) h += '<i class="fl">' + 'abcdefgh'[sq & 7] + '</i>';
    if (cv && lm && sq === lm.to) h += badge(cv, 'bdg');
    if (p) h += '<span class="piece ' + (p > 0 ? 'w' : 'b') + (S.drag && S.drag.from === sq && S.drag.active ? ' dragging' : '') + '">' + GLYPH[Math.abs(p)] + VS + '</span>';
    el.innerHTML = h;
  }
  if (anims) for (const [from, to] of anims) {
    const pe = sqEls[sqToDisp(to)].querySelector('.piece'); if (!pe) continue;
    const a = sqEls[sqToDisp(from)].getBoundingClientRect(), b = sqEls[sqToDisp(to)].getBoundingClientRect();
    pe.style.transition = 'none'; pe.style.transform = `translate(${a.left - b.left}px,${a.top - b.top}px)`; pe.classList.add('anim');
    pe.getBoundingClientRect();
    requestAnimationFrame(() => { pe.style.transition = 'transform .17s ease-out'; pe.style.transform = ''; setTimeout(() => pe.classList.remove('anim'), 200); });
  }
  drawMarks();
  renderPanels();
}

// ---------- فلش و نشانه‌گذاری ----------
const MC = { g: '#15781b', r: '#d6382b', b: '#2467d1', y: '#e0a500' };
const mkFen = () => S.page + '|' + S.fens[S.view];
function marksValid() { if (S.marks.fen !== mkFen()) S.marks = { fen: mkFen(), arrows: [], sqs: {} }; return S.marks; }
function drawMarks() {
  const m = marksValid(), svg = $('#marks'); let h = '';
  const ctr = sq => { const i = sqToDisp(sq); return { x: (i & 7) * 100 + 50, y: (i >> 3) * 100 + 50 }; };
  for (const a of m.arrows) {
    const p1 = ctr(a.a), p2 = ctr(a.b), dx = Math.abs(p2.x - p1.x) / 100, dy = Math.abs(p2.y - p1.y) / 100;
    const pts = [p1]; if ((dx === 1 && dy === 2) || (dx === 2 && dy === 1)) pts.push(dx > dy ? { x: p2.x, y: p1.y } : { x: p1.x, y: p2.y }); pts.push(p2);
    const q = pts[pts.length - 2], len = Math.hypot(p2.x - q.x, p2.y - q.y), ux = (p2.x - q.x) / len, uy = (p2.y - q.y) / len;
    const tip = { x: p2.x - ux * 6, y: p2.y - uy * 6 }, base = { x: tip.x - ux * 40, y: tip.y - uy * 40 }, hw = 25;
    const end = { x: base.x + ux * 4, y: base.y + uy * 4 };
    let d = 'M' + pts[0].x + ' ' + pts[0].y; for (let i = 1; i < pts.length - 1; i++) d += ' L' + pts[i].x + ' ' + pts[i].y; d += ' L' + end.x + ' ' + end.y;
    const col = MC[a.c];
    h += '<g opacity=".82"><path d="' + d + '" stroke="' + col + '" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"/><polygon fill="' + col + '" points="' + tip.x + ',' + tip.y + ' ' + (base.x - uy * hw) + ',' + (base.y + ux * hw) + ' ' + (base.x + uy * hw) + ',' + (base.y - ux * hw) + '"/></g>';
  }
  svg.innerHTML = h;
}
let rc = null;
boardEl.addEventListener('contextmenu', e => e.preventDefault());
boardEl.addEventListener('pointerdown', e => {
  if (e.button !== 2) return; const el = e.target.closest('.sq'); if (!el) return; e.preventDefault();
  rc = { sq: +el.dataset.sq, c: e.shiftKey ? 'r' : e.ctrlKey ? 'b' : e.altKey ? 'y' : 'g' };
});
document.addEventListener('pointerup', e => {
  if (!rc || e.button !== 2) return;
  const t = document.elementFromPoint(e.clientX, e.clientY), el = t && t.closest && t.closest('.sq'), from = rc, m = marksValid(); rc = null;
  if (!el) return; const to = +el.dataset.sq;
  if (to === from.sq) { if (m.sqs[to] === from.c) delete m.sqs[to]; else m.sqs[to] = from.c; }
  else { const k = m.arrows.findIndex(a => a.a === from.sq && a.b === to); if (k >= 0) { const same = m.arrows[k].c === from.c; m.arrows.splice(k, 1); if (!same) m.arrows.push({ a: from.sq, b: to, c: from.c }); } else m.arrows.push({ a: from.sq, b: to, c: from.c }); }
  render();
});

// ---------- پنل‌ها ----------
function fmtClock(ms) {
  if (ms < 0) ms = 0; const t = Math.ceil(ms / 1000), m = Math.floor(t / 60), s = t % 60;
  if (ms < 10000) return '0:' + String(Math.floor(ms / 1000)).padStart(2, '0') + '.' + Math.floor((ms % 1000) / 100);
  return m + ':' + String(s).padStart(2, '0');
}
function sideName(side) {
  if (S.names && S.names[side]) return S.names[side];
  if (S.mode === 'cpu') return side === S.human ? t('you') : t('cpuTag', lvName(S.level));
  return side === 1 ? t('white') : t('black');
}
function capturedOf(pos) {
  const cnt = { 1: [0, 0, 0, 0, 0, 0, 0], '-1': [0, 0, 0, 0, 0, 0, 0] };
  for (let sq = 0; sq < 120; sq++) { if (sq & 0x88) { sq += 7; continue; } const p = pos.b[sq]; if (p && Math.abs(p) !== 6) cnt[p > 0 ? 1 : -1][Math.abs(p)]++; }
  const start = [0, 8, 2, 2, 2, 1], lost = { 1: [], '-1': [] }; let mat = 0;
  for (const side of [1, -1]) for (let t = 5; t >= 1; t--) { const miss = Math.max(0, start[t] - cnt[side][t]); for (let k = 0; k < miss; k++) lost[side].push(t); }
  for (let t = 1; t <= 5; t++) mat += (cnt[1][t] - cnt[-1][t]) * PV[t];
  return { lost, mat };
}
function renderPanels() {
  const pos = curPos(), cap = capturedOf(pos);
  const top = S.flip ? 1 : -1, bot = -top;
  const fill = (side, el, avEl, nmEl, ckEl) => {
    nmEl.textContent = sideName(side); avEl.textContent = (side === 1 ? '♔' : '♚') + VS;
    const taken = cap.lost[-side]; // مهره‌هایی که این طرف گرفته
    let h = taken.map(t => '<span class="' + (-side === 1 ? 'cw' : 'cb') + '">' + GLYPH[t] + VS + '</span>').join('');
    const adv = side === 1 ? cap.mat : -cap.mat; if (adv > 0) h += '<b>+' + adv + '</b>';
    el.innerHTML = h;
    const c = ckEl;
    if (S.page === 'analysis') { c.textContent = ''; c.className = 'clock gone'; }
    else if (S.tc) { c.textContent = fmtClock(S.clock[side]); const act = !S.over && S.game.turn === side && S.hist.length >= 2; c.className = 'clock' + (act ? ' on' : '') + (S.clock[side] < 20000 && act ? ' low' : ''); }
    else { c.textContent = '∞'; c.className = 'clock off'; }
  };
  fill(top, $('#capTop'), $('#avTop'), $('#nameTop'), $('#clkTop'));
  fill(bot, $('#capBot'), $('#avBot'), $('#nameBot'), $('#clkBot'));
  // نوار ارزیابی
  const eb = $('#evalbar'); eb.classList.toggle('flip', S.flip);
  // وضعیت
  const dot = $('#dot'), st = $('#statusTxt'); dot.className = 'dot' + (S.game.turn === -1 ? ' b' : '') + (S.thinking ? ' think' : '');
  const nPly = S.fens.length - 1;
  if (S.page === 'analysis') st.textContent = nPly < 1 ? t('anlEmpty') : (S.view === 0 ? t('startOfGame') : t('moveOf', S.view, nPly)) + (S.result ? ' · ' + t('resultWord') + ' ' + S.result : '');
  else if (!live()) st.textContent = t('reviewing', S.view, nPly);
  else if (S.over) st.textContent = endText() || t('gameOver');
  else if (S.thinking) st.textContent = t('thinking');
  else st.textContent = (S.game.inCheck(S.game.turn) ? t('check') : '') + t('turnOf', S.game.turn === 1 ? t('white') : t('black')) + (S.mode === 'cpu' && S.game.turn === S.human ? t('youTag') : '');
  // لیست حرکت‌ها
  const mv = $('#moves');
  if (!S.hist.length) mv.innerHTML = '<div class="empty">' + t(S.page === 'analysis' ? 'movesEmptyAnl' : 'movesEmptyGame') + '</div>';
  else {
    let h = '';
    const f0 = (S.start || START).split(' '), off = f0[1] === 'b' ? 1 : 0, fn = +f0[5] || 1;
    for (let i = 0; i < S.hist.length + off; i += 2) {
      h += '<div class="mrow"><span class="n">' + (fn + i / 2) + '.</span>';
      for (let k = 0; k < 2; k++) { const j = i + k - off, m = S.hist[j]; const ck = S.page === 'analysis' ? clsOf(j + 1) : null; h += m ? '<span class="m' + (S.view === j + 1 ? ' cur' : '') + '" data-ply="' + (j + 1) + '">' + (ck ? badge(ck, 'cb') : '') + m.san + '</span>' : '<span></span>'; }
      h += '</div>';
    }
    mv.innerHTML = h; const cur = mv.querySelector('.cur'); if (cur) cur.scrollIntoView({ block: 'nearest' }); else if (live()) mv.scrollTop = mv.scrollHeight;
  }
  $('#nFirst').disabled = $('#nPrev').disabled = S.view === 0;
  $('#nNext').disabled = $('#nLast').disabled = live();
  $('#btnUndo').disabled = !S.hist.length;
  $('#btnHint').disabled = !canInput();
  $('#btnResign').disabled = S.over || !S.hist.length;
  $('#btnResign').textContent = t(S.resignArm ? 'resignSure' : 'resign');
  if (S.page === 'analysis') updateAnalysis();
}
function setEval(score) {
  S.evScore = score;
  const pct = 50 + 50 * Math.tanh(score / 450); $('#evW').style.height = pct + '%';
  const a = Math.abs(score); let t;
  if (a > 29000) { const plies = 30000 - a; t = plies <= 0 ? (score > 0 ? '1-0' : '0-1') : (score > 0 ? '+' : '-') + 'M' + Math.ceil(plies / 2); }
  else t = (score >= 0 ? '+' : '') + (score / 100).toFixed(1);
  const sp = $('#evTxt'); sp.textContent = t;
  const whiteBetter = score >= 0;
  sp.className = (whiteBetter === !S.flip) ? 'bot' : 'top';
}
function requestEval() {
  const id = ++S.evId, fen = S.game.fen();
  if (S.over || !S.evOn) return;
  ask(evW, fen, 5, 700, 0).then(r => { if (id !== S.evId || !r || S.page !== 'game') return; setEval(r.score); });
}
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800); }

// ---------- بازی ----------
function newGame() {
  S.mode = opt.mode; S.level = opt.level;
  S.human = opt.color === 'r' ? (Math.random() < .5 ? 1 : -1) : opt.color === 'w' ? 1 : -1;
  const [b, inc] = opt.time.split('+').map(Number);
  S.tc = b ? { base: b * 60000, inc: inc * 1000 } : null;
  S.clock = { 1: S.tc ? S.tc.base : 0, '-1': S.tc ? S.tc.base : 0 };
  S.game = new Chess(); S.viewGame = null; S.hist = []; S.fens = [START]; S.keys = [S.game.key()]; S.view = 0;
  S.over = false; S.resultText = ''; S.endInfo = null; S.sel = -1; S.hint = null; S.thinking = false; S.reqId++; S.evId++; S.resignArm = 0;
  S.flip = S.mode === 'cpu' && S.human === -1; S.last = Date.now();
  S.legal = S.game.legal(); $('#mNew').hidden = true; $('#mEnd').hidden = true;
  setEval(0); render(); snd('start');
  if (S.mode === 'cpu' && S.game.turn !== S.human) engineMove();
}
function doMove(m, animate) {
  const g = S.game, mover = g.turn, flag = (m >> 20) & 15, from = m & 255, to = (m >> 8) & 255;
  const san = g.san(m, S.legal), uci = g.uci(m);
  g.make(m);
  S.hist.push({ san, uci, from, to, flag }); S.fens.push(g.fen()); S.keys.push(g.key()); S.view = S.fens.length - 1; S.viewGame = null;
  if (S.tc) { S.clock[mover] += S.tc.inc; }
  S.last = Date.now(); S.sel = -1; S.hint = null; S.resignArm = 0; S.legal = g.legal();
  const anims = [[from, to]];
  if (flag & 2) anims.push(to > from ? [to + 1, to - 1] : [to - 2, to + 1]);
  const check = g.inCheck(g.turn);
  render(animate ? anims : null);
  snd(check ? 'check' : (flag & 2) ? 'castle' : (flag & 8) ? 'cap' : 'move');
  if (!checkEnd()) { requestEval(); if (S.mode === 'cpu' && g.turn !== S.human) engineMove(); }
}
function checkEnd() {
  const g = S.game;
  if (!S.legal.length) {
    if (g.inCheck(g.turn)) endGame(g.turn === 1 ? 'black' : 'white', 'rMate');
    else endGame('draw', 'rStalemate');
    return true;
  }
  if (g.half >= 100) { endGame('draw', 'rFifty'); return true; }
  const k = S.keys[S.keys.length - 1]; let c = 0; for (const x of S.keys) if (x === k) c++;
  if (c >= 3) { endGame('draw', 'rThree'); return true; }
  if (g.insufficient()) { endGame('draw', 'rInsuff'); return true; }
  return false;
}
function titleFor(winner) {
  if (winner === 'draw') return { title: t('tDraw'), ico: '🤝' };
  if (S.mode === 'cpu') { const hw = (winner === 'white') === (S.human === 1); return { title: t(hw ? 'tYouWon' : 'tCpuWon'), ico: hw ? '🏆' : '🤖' }; }
  return { title: t(winner === 'white' ? 'tWhiteWon' : 'tBlackWon'), ico: '🏆' };
}
function reasonText(info) { return t(info.key, info.arg); }
function endText() { if (!S.endInfo) return ''; return titleFor(S.endInfo.winner).title.replace(' 🎉', '') + ' — ' + reasonText(S.endInfo); }
function endGame(winner, key, arg) {
  S.over = true; S.thinking = false; S.reqId++; S.evId++; S.sel = -1;
  S.endInfo = { winner, key, arg }; S.resultText = endText();
  S.result = winner === 'draw' ? '1/2-1/2' : winner === 'white' ? '1-0' : '0-1';
  if (winner === 'white') setEval(30000); else if (winner === 'black') setEval(-30000); else setEval(0);
  const tf = titleFor(winner); $('#endIco').textContent = tf.ico; $('#endTitle').textContent = tf.title; $('#endReason').textContent = reasonText(S.endInfo);
  render(); snd('end'); setTimeout(() => { if (S.over && S.page === 'game') $('#mEnd').hidden = false; }, 700);
}
function engineMove() {
  if (S.over) return;
  S.thinking = true; const id = ++S.reqId; render();
  const L = LEVELS[S.level - 1], cpu = -S.human; let time = L.t;
  if (S.tc) time = Math.max(150, Math.min(L.t, S.clock[cpu] / 25));
  const t0 = Date.now();
  ask(engW, S.game.fen(), L.d, time, L.n).then(r => {
    if (id !== S.reqId) return;
    const wait = Math.max(0, 380 - (Date.now() - t0));
    setTimeout(() => {
      if (id !== S.reqId) return;
      const apply = () => {
        if (id !== S.reqId || S.over) return;
        S.thinking = false;
        const m = r ? S.game.fromUci(r.move) : 0;
        if (!m) { render(); return; }
        doMove(m, true);
      };
      if (S.page !== 'game') { S.pend = apply; return; }
      apply();
    }, wait);
  });
}
function tryMove(from, to) {
  const c = S.legal.filter(m => (m & 255) === from && ((m >> 8) & 255) === to);
  if (!c.length) return false;
  if (c.length > 1) { askPromo(c); return true; }
  S.page === 'analysis' ? anMove(c[0]) : doMove(c[0], false); return true;
}
function askPromo(cands) {
  const row = $('#promoRow'); row.innerHTML = ''; const side = curPos().turn === 1 ? 'w' : 'b';
  for (const pr of [5, 4, 3, 2]) {
    const m = cands.find(x => ((x >> 16) & 15) === pr); const b = document.createElement('button');
    b.className = side; b.textContent = GLYPH[pr] + VS; b.onclick = () => { $('#mPromo').hidden = true; S.page === 'analysis' ? anMove(m) : doMove(m, false); }; row.appendChild(b);
  }
  $('#mPromo').hidden = false;
}

// ---------- ورودی ----------
boardEl.addEventListener('pointerdown', e => {
  if (e.button > 0) return;
  const el = e.target.closest('.sq'); if (!el) return;
  { const mm = marksValid(); if (mm.arrows.length || Object.keys(mm.sqs).length) { S.marks = { fen: mkFen(), arrows: [], sqs: {} }; if (!canInput()) render(); } }
  if (!canInput()) return;
  const sq = +el.dataset.sq; S.hint = null;
  if (S.sel >= 0 && S.sel !== sq) {
    if (S.legal.some(m => (m & 255) === S.sel && ((m >> 8) & 255) === sq)) { const f = S.sel; S.sel = -1; if (!tryMove(f, sq)) render(); else if (!$('#mPromo').hidden) render(); return; }
  }
  const P = curPos(), p = P.b[sq];
  if (p * P.turn > 0) {
    if (S.sel === sq) { /* کلیک دوباره روی مهره‌ی انتخاب‌شده: شروع کشیدن بدون تغییر */ }
    S.sel = sq; startDrag(e, sq, p); render();
  } else { S.sel = -1; render(); }
});
function startDrag(e, sq, p) {
  e.preventDefault();
  const sqEl = sqEls[sqToDisp(sq)], size = sqEl.offsetWidth;
  const ghost = document.createElement('div');
  ghost.className = 'piece ghost ' + (p > 0 ? 'w' : 'b'); ghost.textContent = GLYPH[Math.abs(p)] + VS;
  ghost.style.width = ghost.style.height = size + 'px'; document.body.appendChild(ghost);
  const d = S.drag = { from: sq, ghost, active: false, sx: e.clientX, sy: e.clientY };
  const place = ev => { ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px'; };
  place(e);
  const move = ev => {
    place(ev);
    if (!d.active && Math.hypot(ev.clientX - d.sx, ev.clientY - d.sy) > 4) { d.active = true; const pe = sqEls[sqToDisp(sq)].querySelector('.piece'); if (pe) pe.classList.add('dragging'); }
    sqEls.forEach(x => x.classList.remove('hov'));
    const t = document.elementFromPoint(ev.clientX, ev.clientY), tq = t && t.closest && t.closest('.sq');
    if (tq && tq.classList.contains('dest')) tq.classList.add('hov');
  };
  const up = ev => {
    document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
    ghost.remove(); sqEls.forEach(x => x.classList.remove('hov')); S.drag = null;
    const t = document.elementFromPoint(ev.clientX, ev.clientY), tq = t && t.closest && t.closest('.sq');
    if (d.active && tq && +tq.dataset.sq !== sq) { S.sel = -1; if (!tryMove(sq, +tq.dataset.sq)) render(); else if ($('#mPromo').hidden) { /* move done */ } else render(); }
    else render();
  };
  document.addEventListener('pointermove', move); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
}

// ---------- ناوبری ----------
function setView(i) {
  i = Math.max(0, Math.min(S.fens.length - 1, i)); if (i === S.view) return;
  const prev = S.view; S.view = i; S.sel = -1; S.hint = null;
  S.viewGame = live() ? null : new Chess(S.fens[i]);
  if (S.page === 'analysis') S.legal = curPos().legal();
  const m = i > prev ? S.hist[i - 1] : null;
  render(m ? [[m.from, m.to]] : null);
  if (m) snd((m.flag & 8) ? 'cap' : 'move');
}
$('#nFirst').onclick = () => setView(0); $('#nPrev').onclick = () => setView(S.view - 1);
$('#nNext').onclick = () => setView(S.view + 1); $('#nLast').onclick = () => setView(S.fens.length - 1);
$('#moves').addEventListener('click', e => { const m = e.target.closest('.m'); if (m) setView(+m.dataset.ply); });
document.addEventListener('keydown', e => {
  if (S.learn) return;
  if (!$('#mNew').hidden || !$('#mPromo').hidden || !$('#mPgn').hidden || /TEXTAREA|INPUT/.test((document.activeElement || {}).tagName || '')) return;
  if (e.key === 'ArrowLeft') { setView(S.view - 1); e.preventDefault(); }
  else if (e.key === 'ArrowRight') { setView(S.view + 1); e.preventDefault(); }
  else if (e.key === 'Home') setView(0); else if (e.key === 'End') setView(S.fens.length - 1);
});

// ---------- دکمه‌ها ----------
$('#xNew').onclick = () => { $('#mNew').hidden = true; };
$('#mNew').addEventListener('click', e => { if (e.target.id === 'mNew') $('#mNew').hidden = true; });
$('#btnNew').onclick = () => { $('#mNew').hidden = false; };
$('#endNew').onclick = () => { $('#mEnd').hidden = true; $('#mNew').hidden = false; };
$('#endClose').onclick = () => { $('#mEnd').hidden = true; };
$('#btnFlip').onclick = $('#aFlip').onclick = () => { S.flip = !S.flip; render(); setEval(S.evScore || 0); };
$('#btnUndo').onclick = () => {
  if (!S.hist.length) return;
  S.reqId++; S.thinking = false; S.evId++;
  let n = 1; if (S.mode === 'cpu') n = (S.game.turn === S.human) ? 2 : 1; n = Math.min(n, S.hist.length);
  for (let i = 0; i < n; i++) S.game.unmake();
  S.hist.length -= n; S.fens.length -= n; S.keys.length -= n; S.view = S.fens.length - 1; S.viewGame = null;
  S.over = false; S.resultText = ''; S.endInfo = null; S.sel = -1; S.hint = null; S.legal = S.game.legal(); S.last = Date.now(); $('#mEnd').hidden = true;
  render(); requestEval();
  if (S.mode === 'cpu' && S.game.turn !== S.human) engineMove();
};
$('#btnHint').onclick = () => {
  if (!canInput()) return; const fen = S.game.fen(); toast(t('hintCalc'));
  ask(evW, fen, 6, 1500, 0).then(r => {
    if (!r || S.game.fen() !== fen || S.over) return;
    const m = S.game.fromUci(r.move); if (!m) return;
    S.hint = { from: m & 255, to: (m >> 8) & 255 }; render(); toast(t('hintSug', S.game.san(m, S.legal)));
  });
};
$('#btnResign').onclick = () => {
  if (S.over || !S.hist.length) return;
  if (!S.resignArm) { S.resignArm = 1; renderPanels(); clearTimeout(S.rt); S.rt = setTimeout(() => { S.resignArm = 0; renderPanels(); }, 3000); return; }
  S.resignArm = 0; const loser = S.mode === 'cpu' ? S.human : S.game.turn;
  endGame(loser === 1 ? 'black' : 'white', 'rResigned', t(loser === 1 ? 'white' : 'black'));
};
function pgn() {
  const d = new Date(), pad = n => String(n).padStart(2, '0');
  const w = S.mode === 'cpu' ? (S.human === 1 ? 'Player' : 'Computer L' + S.level) : 'White', b = S.mode === 'cpu' ? (S.human === -1 ? 'Player' : 'Computer L' + S.level) : 'Black';
  let s = '[Event "Shahmat Casual Game"]\n[Site "Shahmat"]\n[Date "' + d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate()) + '"]\n[White "' + w + '"]\n[Black "' + b + '"]\n[Result "' + (S.result || '*') + '"]\n\n';
  const f0 = (S.start || START).split(' '), off = f0[1] === 'b' ? 1 : 0, fn = +f0[5] || 1;
  if ((S.start || START) !== START) s = s.replace('\n\n', '\n[SetUp "1"]\n[FEN "' + S.start + '"]\n\n');
  const parts = []; S.hist.forEach((m, i) => parts.push((((i + off) % 2 === 0) ? (fn + (i + off) / 2) + '. ' : (i === 0 ? fn + '... ' : '')) + m.san));
  return s + parts.join(' ') + ' ' + (S.over ? (S.result || '*') : '*');
}
$('#btnPgn').onclick = $('#aPgn').onclick = () => {
  const txt = pgn();
  const fallback = () => { const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); toast(t(ok ? 'pgnCopied' : 'copyFail')); };
  try { navigator.clipboard.writeText(txt).then(() => toast(t('pgnCopied')), fallback); } catch (e) { fallback(); }
};
function paintSound() { $('#btnSound').textContent = S.muted ? '🔇' : '🔊'; }
$('#btnSound').onclick = () => { S.muted = !S.muted; paintSound(); try { localStorage.setItem('shahmat-mute', S.muted ? '1' : '0'); } catch (e) {} snd('move'); };
function paintTheme() { boardEl.dataset.theme = S.theme; document.querySelectorAll('#themes button').forEach(b => b.classList.toggle('on', b.dataset.theme === S.theme)); }
$('#themes').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.theme = b.dataset.theme; paintTheme(); if (window.Shahmat && window.Shahmat.onLang) window.Shahmat.onLang(); try { localStorage.setItem('shahmat-theme', S.theme); } catch (er) {} };

// ---------- پنجره‌ی بازی جدید ----------
function seg(id, key, after) {
  $(id).addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $(id).querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); opt[key] = key === 'level' ? +b.dataset.v : b.dataset.v; if (after) after(); });
}
function paintSetup() {
  const cpu = opt.mode === 'cpu'; $('#gColor').hidden = !cpu; $('#gLevel').hidden = !cpu;
  $('#lvName').textContent = lvName(opt.level); $('#lvDesc').textContent = lvDesc(opt.level);
}
seg('#sMode', 'mode', paintSetup); seg('#sColor', 'color'); seg('#sLevel', 'level', paintSetup); seg('#sTime', 'time');
$('#btnStart').onclick = newGame;

// ---------- ساعت ----------
setInterval(() => {
  const now = Date.now(), dt = now - S.last; S.last = now;
  if (S.page !== 'game' || S.learn) return;
  if (!S.tc || S.over || S.hist.length < 2 || !$('#mNew').hidden) { if (S.tc) { renderClocks(); } return; }
  const side = S.game.turn; S.clock[side] -= dt;
  if (S.clock[side] <= 0) {
    S.clock[side] = 0; const winner = side === 1 ? 'black' : 'white'; const other = S.game;
    // اگر حریف مهره‌ی کافی ندارد مساوی است (ساده‌سازی: فقط وقتی کل صفحه کمبود مهره دارد)
    if (other.insufficient()) endGame('draw', 'rTimeInsuff');
    else endGame(winner, 'rTimeout', t(side === 1 ? 'white' : 'black'));
    return;
  }
  renderClocks();
}, 100);
function renderClocks() {
  const top = S.flip ? 1 : -1, bot = -top;
  [[top, '#clkTop'], [bot, '#clkBot']].forEach(([side, id]) => {
    const c = $(id), act = !S.over && S.game.turn === side && S.hist.length >= 2;
    c.textContent = fmtClock(S.clock[side]); c.className = 'clock' + (act ? ' on' : '') + (S.clock[side] < 20000 && act ? ' low' : '');
  });
}


// ---------- منو و صفحه‌ها ----------
const G = {}, AN = {};
const SWAP = ['start', 'game', 'viewGame', 'hist', 'fens', 'keys', 'view', 'over', 'resultText', 'endInfo', 'result', 'sel', 'hint', 'legal', 'flip', 'mode', 'tc', 'clock', 'human', 'level', 'names', 'evScore'];
const A = { res: [], alt: [], altQ: [], queue: [], busy: false, token: 0, key: null, loaded: false };
function openMenu(o) { $('#drawer').classList.toggle('open', o); $('#drawerBg').classList.toggle('open', o); }
$('#btnMenu').onclick = () => openMenu(true);
$('#drawerBg').onclick = () => openMenu(false);
$('#drawer').addEventListener('click', e => { const b = e.target.closest('button[data-page]'); if (b) setPage(b.dataset.page); });
function markDrawer() { document.querySelectorAll('#drawer button[data-page]').forEach(b => b.classList.toggle('on', b.dataset.page === (S.learn ? S.ov : S.page))); }
function setPage(p) {
  openMenu(false);
  if (p === 'learn' || p === 'editor') { S.learn = true; S.ov = p; document.body.dataset.page = p; markDrawer(); const f = p === 'learn' ? window.Shahmat.onShow : window.Shahmat.onEditor; if (f) f(); window.scrollTo(0, 0); return; }
  if (S.learn) { S.learn = false; document.body.dataset.page = S.page; markDrawer(); if (p === S.page) { render(); if (S.page === 'analysis') pumpEval(); return; } }
  if (p === S.page) return;
  S.evId++; S.sel = -1; S.drag = null; $('#mNew').hidden = true; $('#mEnd').hidden = true;
  if (p === 'analysis') {
    SWAP.forEach(k => G[k] = S[k]); S.page = 'analysis';
    if (AN.saved) SWAP.forEach(k => S[k] = AN[k]); else initAnalysis();
    A.token++; A.busy = false; A.queue = []; queueAll();
  } else {
    SWAP.forEach(k => AN[k] = S[k]); AN.saved = true; A.token++; A.busy = false;
    SWAP.forEach(k => S[k] = G[k]); S.page = 'game';
  }
  document.body.dataset.page = S.page;
  markDrawer();
  render(); setEval(S.evScore || 0);
  if (S.page === 'game') { if (S.pend) { const f = S.pend; S.pend = null; f(); } else if (!S.over && !S.thinking) requestEval(); }
  else pumpEval();
}
function initAnalysis() {
  S.start = START; S.game = new Chess(); S.viewGame = null; S.hist = []; S.fens = [START]; S.keys = [S.game.key()]; S.view = 0;
  S.over = true; S.resultText = ''; S.endInfo = null; S.result = null; S.hint = null; S.legal = S.game.legal(); S.flip = false; S.mode = 'two'; S.tc = null;
  S.human = 1; S.level = 3; S.names = null; S.evScore = 0; A.res = []; A.alt = []; A.altQ = []; A.loaded = false;
}

// ---------- حرکت آزاد در آنالیز ----------
function anMove(m) {
  if (!live()) { // شاخه‌ی جدید از وسط بازی
    S.hist.length = S.view; S.fens.length = S.view + 1; S.keys.length = S.view + 1;
    S.game = new Chess(S.fens[S.view]); S.viewGame = null;
  }
  const g = S.game, legal = g.legal(), flag = (m >> 20) & 15, from = m & 255, to = (m >> 8) & 255;
  const san = g.san(m, legal), uci = g.uci(m), check0 = false;
  g.make(m);
  S.hist.push({ san, uci, from, to, flag }); S.fens.push(g.fen()); S.keys.push(g.key()); S.view = S.fens.length - 1;
  S.legal = g.legal(); S.sel = -1; S.hint = null; S.result = null;
  A.res.length = Math.min(A.res.length, S.view); A.alt.length = Math.min(A.alt.length, S.view); A.altQ = []; A.token++; A.busy = false; queueAll();
  const anims = [[from, to]]; if (flag & 2) anims.push(to > from ? [to + 1, to - 1] : [to - 2, to + 1]);
  render(anims); snd(g.inCheck(g.turn) ? 'check' : (flag & 2) ? 'castle' : (flag & 8) ? 'cap' : 'move');
  pumpEval();
}
function resetAnalysis() { initAnalysis(); A.token++; A.busy = false; A.queue = []; A.key = null; queueAll(); render(); setEval(0); pumpEval(); }
$('#aReset').onclick = resetAnalysis;

// ---------- PGN ----------
const normSan = t => t.replace(/e\.p\./g, '').replace(/[+#!?x=]/g, '').replace(/0/g, 'O');
function buildGame(tokens, fen0) {
  fen0 = fen0 || START; const g = new Chess(fen0), hist = [], fens = [fen0], keys = [g.key()]; let bad = null;
  for (const tk of tokens) {
    const legal = g.legal(), want = normSan(tk); let found = 0;
    for (const m of legal) if (normSan(g.san(m, legal)) === want) { found = m; break; }
    if (!found) { bad = tk; break; }
    hist.push({ san: g.san(found, legal), uci: g.uci(found), from: found & 255, to: (found >> 8) & 255, flag: (found >> 20) & 15 });
    g.make(found); fens.push(g.fen()); keys.push(g.key());
  }
  return { g, hist, fens, keys, bad };
}
function parsePGN(text) {
  const head = {}; text.replace(/\[(\w+)\s+"([^"]*)"\]/g, (_, k, v) => { head[k] = v; return ''; });
  let b = text.replace(/\[\w+\s+"[^"]*"\]/g, ' ').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ');
  for (let i = 0; i < 8; i++) b = b.replace(/\([^()]*\)/g, ' ');
  b = b.replace(/\$\d+/g, ' ').replace(/(^|\s)(1-0|0-1|1\/2-1\/2|\*)(?=\s|$)/g, ' ').replace(/\d+\.+/g, ' ');
  const tokens = b.split(/\s+/).filter(t => t && !/^[….]+$/.test(t));
  return { head, tokens };
}
function applyBuilt(b, head) {
  S.game = b.g; S.hist = b.hist; S.fens = b.fens; S.keys = b.keys; S.view = 0;
  S.start = b.fens[0]; S.viewGame = b.fens.length > 1 ? new Chess(b.fens[0]) : null; S.legal = curPos().legal(); S.over = true; S.sel = -1; S.hint = null;
  S.names = (head && (head.White || head.Black)) ? { 1: head.White || t('white'), '-1': head.Black || t('black') } : null;
  S.result = head && head.Result && head.Result !== '*' ? head.Result : null;
  A.token++; A.busy = false; A.res = []; A.alt = []; A.altQ = []; A.queue = []; A.loaded = true; A.key = null; queueAll();
  render(); setEval(0); pumpEval();
}
function loadPgnText(text) {
  const { head, tokens } = parsePGN(text);
  let f0 = null; if (head.FEN) { try { new Chess(head.FEN); f0 = head.FEN; } catch (e) { toast(t('fenUnsupported')); return false; } }
  if (!tokens.length && !f0) { toast(t('noMoves')); return false; }
  const b = buildGame(tokens, f0);
  if (tokens.length && !b.hist.length) { toast(t('badFirst', b.bad)); return false; }
  applyBuilt(b, head); if (b.bad) toast(t('badFrom', b.bad)); return true;
}
function openPgn() { $('#pgnIn').value = ''; $('#pgnMine').hidden = !(G.hist && G.hist.length); $('#mPgn').hidden = false; setTimeout(() => $('#pgnIn').focus(), 50); }
$('#aLoad').onclick = openPgn;
$('#pgnCancel').onclick = () => { $('#mPgn').hidden = true; };
$('#pgnGo').onclick = () => { if (loadPgnText($('#pgnIn').value)) $('#mPgn').hidden = true; };
$('#pgnMine').onclick = () => { const t = G.hist.map(m => m.san).join(' '); if (loadPgnText(t)) $('#mPgn').hidden = true; };
$('#pgnFile').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { $('#pgnIn').value = String(r.result); }; r.readAsText(f); e.target.value = ''; };

// ---------- تحلیل موتور ----------
function queueAll() { A.queue = []; for (let i = 0; i < S.fens.length; i++) if (!A.res[i]) A.queue.push(i); const v = S.view; const k = A.queue.indexOf(v); if (k > 0) { A.queue.splice(k, 1); A.queue.unshift(v); } }
function pumpEval() {
  if (A.busy || S.page !== 'analysis') return;
  const i = A.queue.shift(); if (i === undefined) { pumpAlt(); return; }
  if (A.res[i]) { pumpEval(); return; }
  const fen = S.fens[i], pos = new Chess(fen);
  if (!pos.legal().length) { A.res[i] = { score: pos.inCheck(pos.turn) ? (pos.turn === 1 ? -30000 : 30000) : 0, move: null, term: true }; onEval(i); pumpEval(); return; }
  A.busy = true; const tok = A.token;
  ask(evW, fen, 7, 700, 0).then(r => {
    A.busy = false; if (tok !== A.token || S.page !== 'analysis') return;
    A.res[i] = r ? { score: r.score, move: r.move, depth: r.depth } : { score: 0, move: null };
    onEval(i); pumpEval();
  });
}
function onEval(i) { if (A.rq) return; A.rq = 1; setTimeout(() => { A.rq = 0; if (S.page === 'analysis') render(); }, 0); }
function refreshAlt() {
  for (let j = 0; j < S.hist.length; j++) {
    const r = A.res[j];
    if (r && A.res[j + 1] && !r.term && r.move === S.hist[j].uci && A.alt[j] === undefined && !A.altQ.includes(j)) { if (j === S.view - 1) A.altQ.unshift(j); else A.altQ.push(j); }
  }
}
function pumpAlt() {
  refreshAlt(); const j = A.altQ.shift(); if (j === undefined) return;
  if (A.alt[j] !== undefined || !A.res[j] || !A.res[j].move) { pumpAlt(); return; }
  A.busy = true; const tok = A.token;
  ask(evW, S.fens[j], 7, 600, 0, A.res[j].move).then(r => {
    A.busy = false; if (tok !== A.token || S.page !== 'analysis') return;
    A.alt[j] = r && r.move ? { score: r.score } : { only: true }; onEval(j); pumpEval();
  });
}

// ---------- طبقه‌بندی حرکت‌ها ----------
const CLS = {
  brilliant: { c: '#1bbba4', t: '!!' }, great: { c: '#5b8bb5', t: '!' }, best: { c: '#81b64c', i: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z' },
  excellent: { c: '#81b64c', i: 'M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z' },
  good: { c: '#9dbf6e', i: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z' },
  forced: { c: '#4caf50', i: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z' },
  book: { c: '#a88865', i: 'M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z' },
  inaccuracy: { c: '#e9b72b', t: '?!' }, mistake: { c: '#f08a1c', t: '?' }, blunder: { c: '#ca3431', t: '??' }
};
function badge(k, cls) {
  const d = CLS[k];
  return '<span class="' + cls + '" style="background:' + d.c + '">' + (d.i ? '<svg viewBox="0 0 24 24"><path fill="#fff" d="' + d.i + '"/></svg>' : d.t) + '</span>';
}
const wp = cp => { cp = Math.max(-2000, Math.min(2000, cp)); return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1); };
const PVAL = { 1: 1, 2: 3, 3: 3, 4: 5, 5: 9 };
function matOf(pos, side) { let m = 0; for (let sq = 0; sq < 120; sq++) { if (sq & 0x88) { sq += 7; continue; } const p = pos.b[sq]; if (p && Math.abs(p) !== 6) m += PVAL[Math.abs(p)] * (p > 0 ? 1 : -1) * side; } return m; }
function bookPly(i) {
  if (i > 14 || (S.start && S.start !== START)) return false;
  const pl = S.hist.slice(0, i).map(m => m.san.replace(/[+#]/g, ''));
  return OPEN.some(o => o.t.length >= i && pl.every((x, k) => x === o.t[k]));
}
function hangGain(pos, ourSide) { // بیشترین ضرر مادی که حریف می‌تواند فوراً (با درنظرگرفتن پس‌گرفتن) به ما بزند
  let best = 0;
  for (const c of pos.legal()) {
    if (!((c >> 20) & 8)) continue;
    const from = c & 255, to = (c >> 8) & 255, flag = (c >> 20) & 15, cap = (flag & 1) ? 1 : (PVAL[Math.abs(pos.b[to])] || 0), att = PVAL[Math.abs(pos.b[from])] || 0;
    const cv = (flag & 1) ? 1 : cap;
    pos.make(c); const defended = pos.attacked(to, ourSide); pos.unmake();
    best = Math.max(best, cv - (defended ? att : 0));
  }
  return best;
}
function clsOf(i) {
  const mv = S.hist[i - 1], rb = A.res[i - 1], ra = A.res[i]; if (!mv || !rb || !ra || rb.term) return null;
  const alt = A.alt[i - 1];
  const key = S.fens[i] + '|' + mv.uci + '|' + rb.score + '|' + rb.move + '|' + ra.score + '|' + (alt ? (alt.only ? 'o' : alt.score) : '-');
  A.memo = A.memo || new Map(); if (A.memo.size > 4000) A.memo.clear();
  if (A.memo.has(key)) return A.memo.get(key);
  const r = clsCalc(i, mv, rb, ra, alt); A.memo.set(key, r); return r;
}
function forcedMove(i) { try { const p0 = new Chess(S.fens[i - 1]); return p0.inCheck(p0.turn) && p0.legal().length <= 3; } catch (e) { return false; } }
function clsCalc(i, mv, rb, ra, alt) {
  try { if (new Chess(S.fens[i - 1]).legal().length === 1) return 'forced'; } catch (e) {}
  if (bookPly(i)) return 'book';
  const side = i % 2 === 1 ? 1 : -1, wpB = wp(side * rb.score), wpA = wp(side * ra.score), loss = Math.max(0, wpB - wpA);
  const isBest = rb.move === mv.uci;
  if (isBest || loss <= 1) {
    if (wpB <= 90 && wpA >= 45) {
      try {
        const p0 = new Chess(S.fens[i - 1]), p1 = new Chess(S.fens[i]), to = mv.to;
        const g0 = (mv.flag & 1) ? 1 : (PVAL[Math.abs(p0.b[to])] || 0);
        const forced = p0.inCheck(p0.turn) || Math.abs(p0.b[mv.from]) === 6 || p0.legal().length <= 2;
        if (!forced && hangGain(p1, side) - g0 >= 3) return 'brilliant';
      } catch (e) {}
    }
    if (isBest && alt && !alt.only && !forcedMove(i) && wpB <= 92 && wpB - wp(side * alt.score) >= 18) return 'great';
    return 'best';
  }
  if (loss <= 3) return 'excellent';
  if (loss <= 6) return 'good';
  if (loss <= 12) return 'inaccuracy';
  if (loss <= 22) return 'mistake';
  return 'blunder';
}
function accuracy() {
  const acc = { 1: [], '-1': [] };
  for (let i = 1; i < S.fens.length; i++) {
    const rb = A.res[i - 1], ra = A.res[i]; if (!rb || !ra) continue;
    const side = i % 2 === 1 ? 1 : -1, loss = Math.max(0, wp(side * rb.score) - wp(side * ra.score));
    acc[side].push(Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669)));
  }
  const avg = a => a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null;
  return { w: avg(acc[1]), b: avg(acc[-1]) };
}
function updateCls() {
  const cl = $('#clsLine'), ac = $('#accLine'), n = S.fens.length - 1;
  const k = S.view > 0 ? clsOf(S.view) : null;
  if (k) {
    const mv = S.hist[S.view - 1], rb = A.res[S.view - 1];
    let h = badge(k, 'cb big') + '<span><b dir="ltr">' + mv.san + '</b> · ' + t('cls_' + k) + '</span>';
    if (['inaccuracy', 'mistake', 'blunder'].includes(k) && rb && rb.move && rb.move !== mv.uci) { const p = new Chess(S.fens[S.view - 1]), bm = p.fromUci(rb.move); if (bm) h += '<span class="bw">' + t('bestWas', p.san(bm)) + '</span>'; }
    cl.innerHTML = h; cl.hidden = false;
  } else { cl.innerHTML = ''; cl.hidden = true; }
  if (n < 1) { ac.textContent = ''; return; }
  const done = A.res.filter(Boolean).length, a = accuracy();
  ac.textContent = (a.w !== null || a.b !== null) ? t('accLine', a.w === null ? '—' : a.w, a.b === null ? '—' : a.b, done, n + 1) : t('analysing', done, n + 1);
}
function showEval() {
  const r = A.res[S.view], el = $('#evline');
  if (!r) { el.textContent = t('evaluating'); return; }
  setEval(r.score);
  if (r.term) { el.textContent = Math.abs(r.score) > 0 ? t('termMate') : t('termStale'); return; }
  const pos = new Chess(S.fens[S.view]), m = pos.fromUci(r.move);
  const sc = Math.abs(r.score) > 29000 ? t('mateIn', Math.ceil((30000 - Math.abs(r.score)) / 2), t(r.score > 0 ? 'white' : 'black')) : (r.score >= 0 ? '+' : '') + (r.score / 100).toFixed(2);
  el.innerHTML = t('evalLine', sc, m ? pos.san(m) : '—');
}
function drawGraph() {
  const c = $('#evGraph'); if (!c || S.page !== 'analysis') return;
  const dpr = window.devicePixelRatio || 1, w = c.clientWidth, h = c.clientHeight; if (!w) return;
  c.width = w * dpr; c.height = h * dpr; const x = c.getContext('2d'); x.scale(dpr, dpr);
  x.fillStyle = '#403d39'; x.fillRect(0, 0, w, h);
  const n = S.fens.length - 1, px = i => n ? i / n * w : 0, py = sc => h * (1 - (0.5 + 0.5 * Math.tanh(sc / 450)));
  x.fillStyle = '#e8e6e3'; x.beginPath(); x.moveTo(0, h); let last = 0;
  for (let i = 0; i <= n; i++) { const r = A.res[i]; if (r) last = r.score; x.lineTo(px(i), py(last)); }
  x.lineTo(w, py(last)); x.lineTo(w, h); x.closePath(); x.fill();
  x.strokeStyle = '#7a7770'; x.lineWidth = 1; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w, h / 2); x.stroke();
  x.strokeStyle = '#f6c445'; x.lineWidth = 2; x.beginPath(); x.moveTo(px(S.view), 0); x.lineTo(px(S.view), h); x.stroke();
}
$('#evGraph').addEventListener('click', e => { const n = S.fens.length - 1; if (!n) return; const r = e.currentTarget.getBoundingClientRect(); setView(Math.round((e.clientX - r.left) / r.width * n)); });

// ---------- افتتاحیه ----------
const OPEN = OPENINGS.map(o => ({ fa: o[0], en: o[1], t: o[2].split(' ') }));
function fmtLine(t, played) {
  return t.map((x, k) => (k % 2 === 0 ? (k / 2 + 1) + '.' : '') + x).map((x, k) => k < played ? '<span class="pl">' + x + '</span>' : x).join(' ');
}
function updateAnalysis() {
  const custom = S.start && S.start !== START, played = custom ? [] : S.hist.slice(0, S.view).map(m => m.san.replace(/[+#]/g, ''));
  let best = null;
  if (!custom) for (const o of OPEN) if (o.t.length <= played.length && o.t.every((x, i) => x === played[i]) && (!best || o.t.length > best.t.length)) best = o;
  const next = custom ? [] : OPEN.filter(o => o.t.length > played.length && played.every((x, i) => x === o.t[i])).sort((a, b) => a.t.length - b.t.length);
  $('#opName').textContent = custom ? t('customPos') : best ? (LANG === 'fa' ? best.fa : best.en) : played.length ? t('openOut') : t('openStart');
  $('#opEn').textContent = best && LANG === 'fa' ? best.en : '';
  $('#opSub').textContent = custom ? '' : best ? t('upTo', Math.ceil(best.t.length / 2), best.t.length % 2 === 1) : (played.length ? t('notListed') : t('pickFirst'));
  const key = played.join(' ') + '|' + S.page + '|' + LANG;
  if (A.key !== key) {
    A.key = key;
    $('#linesH').textContent = next.length ? t('linesHead', next.length) : (played.length ? t('noCont') : '');
    $('#lines').innerHTML = next.map(o => '<div class="ln" data-t="' + o.t.join(' ') + '"><div class="mv" dir="ltr">' + fmtLine(o.t, played.length) + '</div><div class="nm">' + (LANG === 'fa' ? o.fa + ' <small>' + o.en + '</small>' : o.en) + '</div></div>').join('');
  }
  showEval(); drawGraph(); updateCls();
  if (!A.busy && A.queue.length === 0) { queueAll(); pumpEval(); }
  const k = A.queue.indexOf(S.view); if (k > 0) { A.queue.splice(k, 1); A.queue.unshift(S.view); }
  pumpEval();
}
$('#lines').addEventListener('click', e => {
  const ln = e.target.closest('.ln'); if (!ln) return;
  const b = buildGame(ln.dataset.t.split(' ')); applyBuilt(b, null); setView(b.hist.length);
});

// ---------- نوار ارزیابی روشن/خاموش ----------
function paintEvToggle() { document.body.classList.toggle('noeval', !S.evOn); $('#btnEvBar').textContent = t(S.evOn ? 'evOn' : 'evOff'); }
$('#btnEvBar').onclick = () => { S.evOn = !S.evOn; try { localStorage.setItem('shahmat-evbar', S.evOn ? '1' : '0'); } catch (e) {} paintEvToggle(); if (S.evOn && S.page === 'game') requestEval(); };

// ---------- زبان ----------
function applyLang(lang) {
  LANG = lang; const d = document.documentElement; d.lang = lang; d.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.title = t('title');
  document.querySelectorAll('[data-i]').forEach(e => { e.textContent = t(e.dataset.i); });
  document.querySelectorAll('[data-ih]').forEach(e => { e.innerHTML = t(e.dataset.ih); });
  document.querySelectorAll('[data-it]').forEach(e => { e.title = t(e.dataset.it); });
  document.querySelectorAll('#drawer [data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  paintEvToggle();
  try { localStorage.setItem('shahmat-lang', lang); } catch (e) {}
  A.key = null; paintSetup(); render(); if (S.page === 'analysis') showEval();
  if (window.Shahmat && window.Shahmat.onLang) window.Shahmat.onLang();
}
$('#drawer').addEventListener('click', e => { const b = e.target.closest('button[data-lang]'); if (b) { applyLang(b.dataset.lang); } });

// ---------- شروع ----------
paintTheme(); paintSound();
S.legal = S.game.legal(); setEval(0);
try { const l = localStorage.getItem('shahmat-lang'); if (l === 'en' || l === 'fa') LANG = l; } catch (e) {}
applyLang(LANG);
window.Shahmat = {
  Chess, GLYPH, VS, t: (...a) => t(...a), lang: () => LANG, theme: () => S.theme, build: tokens => buildGame(tokens),
  openFenInAnalysis(fen) { setPage('analysis'); const b = buildGame([], fen); applyBuilt(b, null); setView(0); },
  openInAnalysis(str) { setPage('analysis'); const b = buildGame(str.trim().split(/\s+/)); applyBuilt(b, null); setView(b.hist.length); },
  onShow: null, onEditor: null, onLang: null
};
window.__chess = { applyLang, S, newGame, opt, doMove, engW, evW, setPage: p => setPage(p), loadPgn: t => loadPgnText(t), A: () => A }; // برای آزمایش
})();
