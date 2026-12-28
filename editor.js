// صفحه‌ی ساخت موقعیت: مهره‌ها را می‌چینی و در آنالیز باز می‌کنی
(() => {
'use strict';
const SH = window.Shahmat, $ = s => document.querySelector(s);
const fa = () => SH.lang() === 'fa';
const T = (f, e) => fa() ? f : e;
const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
const NUM = { p: 1, n: 2, b: 3, r: 4, q: 5, k: 6 };
const st = { b: new Array(64).fill(''), sel: 'P', turn: 'w', c: { K: 1, Q: 1, k: 1, q: 1 }, flip: false, msg: '' };

function load(placement) { // placement part of FEN -> st.b (index 0 = a8)
  const rows = placement.split('/'); if (rows.length !== 8) return false; const nb = [];
  for (const r of rows) { for (const ch of r) { if (/\d/.test(ch)) for (let k = 0; k < +ch; k++) nb.push(''); else if (/[pnbrqkPNBRQK]/.test(ch)) nb.push(ch); else return false; } if (nb.length % 8) return false; }
  if (nb.length !== 64) return false; st.b = nb; return true;
}
function placement() {
  let s = '';
  for (let r = 0; r < 8; r++) { let e = 0; for (let f = 0; f < 8; f++) { const p = st.b[r * 8 + f]; if (!p) e++; else { if (e) s += e; e = 0; s += p; } } if (e) s += e; if (r < 7) s += '/'; }
  return s;
}
function castleStr() {
  const b = st.b; let s = '';
  if (st.c.K && b[60] === 'K' && b[63] === 'R') s += 'K';
  if (st.c.Q && b[60] === 'K' && b[56] === 'R') s += 'Q';
  if (st.c.k && b[4] === 'k' && b[7] === 'r') s += 'k';
  if (st.c.q && b[4] === 'k' && b[0] === 'r') s += 'q';
  return s || '-';
}
const fen = () => placement() + ' ' + st.turn + ' ' + castleStr() + ' - 0 1';
function validate() {
  const cnt = {}; st.b.forEach(p => { if (p) cnt[p] = (cnt[p] || 0) + 1; });
  if (cnt.K !== 1 || cnt.k !== 1) return T('باید دقیقاً یک شاه سفید و یک شاه سیاه روی صفحه باشد.', 'There must be exactly one white king and one black king.');
  for (let f = 0; f < 8; f++) if (/p/i.test(st.b[f]) || /p/i.test(st.b[56 + f])) return T('پیاده نمی‌تواند در ردیف اول یا آخر باشد.', 'Pawns cannot stand on the first or last rank.');
  const Chess = SH.Chess; let g;
  try { g = new Chess(fen()); } catch (e) { return T('موقعیت نامعتبر است.', 'Invalid position.'); }
  if (g.inCheck(-g.turn)) return T('نوبتِ طرف مقابل است و شاهش در کیش است؛ این موقعیت ممکن نیست.', "The side that just moved is in check; that position is impossible.");
  if (g.kw !== undefined) { const kd = Math.abs((g.kw >> 4) - (g.kb >> 4)) + Math.abs((g.kw & 7) - (g.kb & 7)); if (Math.max(Math.abs((g.kw >> 4) - (g.kb >> 4)), Math.abs((g.kw & 7) - (g.kb & 7))) < 2) return T('دو شاه نمی‌توانند کنار هم باشند.', 'The kings cannot be adjacent.'); }
  return '';
}
function render() {
  const root = $('#editorView'); if (!root) return;
  const size = Math.max(280, Math.min(560, Math.floor((Math.min(window.innerWidth, 1000) - 60))));
  const sqs = size / 8, G = SH.GLYPH, VS = SH.VS;
  let bh = '';
  for (let i = 0; i < 64; i++) {
    const r = i >> 3, c = i & 7, rr = st.flip ? 7 - r : r, cc = st.flip ? 7 - c : c, idx = rr * 8 + cc, p = st.b[idx];
    const light = (rr + cc) % 2 === 0;
    bh += '<div class="sq ' + (light ? 'l' : 'd') + '" data-i="' + idx + '">' + (c === 0 ? '<i class="rk">' + (8 - rr) + '</i>' : '') + (r === 7 ? '<i class="fl">' + 'abcdefgh'[cc] + '</i>' : '') +
      (p ? '<span class="piece ' + (p === p.toUpperCase() ? 'w' : 'b') + '">' + G[NUM[p.toLowerCase()]] + VS + '</span>' : '') + '</div>';
  }
  const pal = ['w', 'b'].map(col => ['K', 'Q', 'R', 'B', 'N', 'P'].map(k => { const code = col === 'w' ? k : k.toLowerCase(); return '<button data-p="' + code + '" class="' + (st.sel === code ? 'on' : '') + '"><span class="piece ' + col + '" style="font-size:30px">' + G[NUM[k.toLowerCase()]] + VS + '</span></button>'; }).join('')).join('');
  const bad = validate();
  root.innerHTML = '<h2>' + T('🧩 ساخت موقعیت', '🧩 Position editor') + '</h2><div class="ed-wrap"><div class="ed-board"><div class="mbw" style="width:' + size + 'px"><div class="board mb" id="edBoard" data-theme="' + SH.theme() + '" style="width:' + size + 'px;height:' + size + 'px;--sqs:' + sqs + 'px">' + bh + '</div></div></div>' +
    '<div class="ed-side" style="direction:' + (fa() ? 'rtl' : 'ltr') + '"><p class="ed-h">' + T('یک مهره را انتخاب کن و روی خانه‌ها کلیک کن. کلیک دوباره روی همان مهره یا کلیک راست آن را پاک می‌کند.', 'Pick a piece and click squares to place it. Click the same piece again, or right-click, to remove it.') + '</p>' +
    '<div class="ed-pal" style="direction:ltr">' + pal + '</div>' +
    '<div class="ed-row"><button data-p="" id="edErase" class="' + (st.sel === '' ? 'on' : '') + '">' + T('🧽 پاک‌کن', '🧽 Eraser') + '</button><button id="edClear">' + T('🗑 پاک کردن همه', '🗑 Clear board') + '</button><button id="edStart">' + T('♟ وضعیت شروع', '♟ Start position') + '</button><button id="edFlip">' + T('⇅ چرخش', '⇅ Flip') + '</button></div>' +
    '<div class="ed-row"><b>' + T('نوبت:', 'To move:') + '</b><label><input type="radio" name="edt" value="w"' + (st.turn === 'w' ? ' checked' : '') + '> ' + T('سفید', 'White') + '</label><label><input type="radio" name="edt" value="b"' + (st.turn === 'b' ? ' checked' : '') + '> ' + T('سیاه', 'Black') + '</label></div>' +
    '<div class="ed-row"><b>' + T('قلعه‌رفتن:', 'Castling:') + '</b>' + [['K', 'O-O ♔'], ['Q', 'O-O-O ♔'], ['k', 'O-O ♚'], ['q', 'O-O-O ♚']].map(x => '<label><input type="checkbox" data-c="' + x[0] + '"' + (st.c[x[0]] ? ' checked' : '') + '> ' + x[1] + '</label>').join('') + '</div>' +
    '<input class="ed-fen" id="edFen" value="' + fen() + '" spellcheck="false"><div class="ed-row"><button id="edApply">' + T('اعمال FEN', 'Apply FEN') + '</button><button id="edCopy">' + T('کپی FEN', 'Copy FEN') + '</button></div>' +
    '<div class="ed-msg" id="edMsg">' + (st.msg || bad) + '</div>' +
    '<div class="ed-row"><button class="pri" id="edAn"' + '>' + T('🔍 بازکردن در آنالیز', '🔍 Open in Analysis') + '</button></div></div></div>';
  const bd = $('#edBoard');
  bd.onclick = e => { const q = e.target.closest('.sq'); if (!q) return; const i = +q.dataset.i; st.b[i] = (st.sel === '' || st.b[i] === st.sel) ? '' : st.sel; st.msg = ''; render(); };
  bd.oncontextmenu = e => { e.preventDefault(); const q = e.target.closest('.sq'); if (!q) return; st.b[+q.dataset.i] = ''; st.msg = ''; render(); };
  root.querySelectorAll('.ed-pal button, #edErase').forEach(b => b.onclick = () => { st.sel = b.dataset.p; render(); });
  $('#edClear').onclick = () => { st.b.fill(''); st.msg = ''; render(); };
  $('#edStart').onclick = () => { load(START); st.turn = 'w'; st.c = { K: 1, Q: 1, k: 1, q: 1 }; st.msg = ''; render(); };
  $('#edFlip').onclick = () => { st.flip = !st.flip; render(); };
  root.querySelectorAll('input[name=edt]').forEach(r => r.onchange = () => { st.turn = r.value; st.msg = ''; render(); });
  root.querySelectorAll('input[data-c]').forEach(c => c.onchange = () => { st.c[c.dataset.c] = c.checked ? 1 : 0; render(); });
  $('#edApply').onclick = () => {
    const p = $('#edFen').value.trim().split(/\s+/);
    if (!load(p[0] || '')) { st.msg = T('FEN نامعتبر است.', 'Invalid FEN.'); render(); return; }
    st.turn = p[1] === 'b' ? 'b' : 'w'; const cs = p[2] || '-'; st.c = { K: cs.includes('K') ? 1 : 0, Q: cs.includes('Q') ? 1 : 0, k: cs.includes('k') ? 1 : 0, q: cs.includes('q') ? 1 : 0 }; st.msg = ''; render();
  };
  $('#edCopy').onclick = () => { const v = fen(); const ta = $('#edFen'); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} if (!ok) try { navigator.clipboard.writeText(v); ok = true; } catch (e) {} $('#edMsg').style.color = '#9ccc65'; $('#edMsg').textContent = ok ? T('FEN کپی شد.', 'FEN copied.') : ''; };
  $('#edAn').onclick = () => { const v = validate(); if (v) { st.msg = v; render(); return; } SH.openFenInAnalysis(fen()); };
}
load(START);
SH.onEditor = render;
const oldLang = SH.onLang; SH.onLang = () => { if (document.body.dataset.page === 'editor') render(); if (oldLang) oldLang(); };
window.__editor = { st, fen, render, validate };
})();
