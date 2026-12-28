// بخش یادگیری: لیست افتتاحیه‌ها و صفحه‌ی درس (نمودارها با موتور خودمان کشیده می‌شوند)
(() => {
'use strict';
const SH = window.Shahmat, $ = s => document.querySelector(s);
const ORDER = ['ruy-lopez', 'italian-game', 'scotch-game', 'four-knights', 'petrov', 'philidor', 'latvian-gambit', 'kings-gambit', 'vienna-game', 'bishops-opening', 'center-danish', 'rare-e4',
  'sicilian', 'najdorf', 'dragon', 'sveshnikov', 'sicilian-anti', 'smith-morra-wing',
  'french', 'caro-kann', 'scandinavian', 'alekhine', 'pirc', 'modern',
  'queens-gambit', 'slav', 'albin-chigorin', 'london', 'colle',
  'nimzo-indian', 'queens-indian', 'bogo-indian', 'catalan', 'kings-indian', 'grunfeld', 'benoni', 'old-benoni', 'benko', 'budapest', 'old-indian', 'trompowsky', 'torre',
  'dutch', 'englund',
  'english', 'reti', 'birds', 'larsen', 'polish', 'grob', 'rare-flank'];
const GROUPS = ['open', 'sicilian', 'semi', 'closed', 'indian', 'd4other', 'flank'];
const st = { tab: 'open', group: 'all', q: '', cur: null };
const L = o => (o && typeof o === 'object') ? (o[SH.lang()] || o.fa || '') : (o || '');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lineText = mv => mv.trim().split(/\s+/).map((x, i) => (i % 2 === 0 ? (i / 2 + 1) + '.' : '') + x).join(' ');
const sorted = () => LEARN.slice().sort((a, b) => { const x = ORDER.indexOf(a.id), y = ORDER.indexOf(b.id); return (x < 0 ? 999 : x) - (y < 0 ? 999 : y); });
const byId = id => LEARN.find(e => e.id === id);
const sqNum = s => (s.charCodeAt(0) - 97) + (+s[1] - 1) * 16;

// ---------- رسم صفحه ----------
const MC = { g: '#15781b', r: '#d6382b', b: '#2467d1', y: '#e0a500' };
function arrowsSVG(list, flip) {
  const ctr = sq => { const f = sq.charCodeAt(0) - 97, r = +sq[1] - 1, c = flip ? 7 - f : f, rr = flip ? r : 7 - r; return { x: c * 100 + 50, y: rr * 100 + 50 }; };
  let h = '';
  for (const a of list || []) {
    const [mv, col = 'g'] = a.split(':'), p1 = ctr(mv.slice(0, 2)), p2 = ctr(mv.slice(2, 4)), dx = Math.abs(p2.x - p1.x) / 100, dy = Math.abs(p2.y - p1.y) / 100;
    const pts = [p1]; if ((dx === 1 && dy === 2) || (dx === 2 && dy === 1)) pts.push(dx > dy ? { x: p2.x, y: p1.y } : { x: p1.x, y: p2.y }); pts.push(p2);
    const q = pts[pts.length - 2], len = Math.hypot(p2.x - q.x, p2.y - q.y), ux = (p2.x - q.x) / len, uy = (p2.y - q.y) / len;
    const tip = { x: p2.x - ux * 6, y: p2.y - uy * 6 }, base = { x: tip.x - ux * 40, y: tip.y - uy * 40 }, hw = 25, end = { x: base.x + ux * 4, y: base.y + uy * 4 };
    let d = 'M' + pts[0].x + ' ' + pts[0].y; for (let i = 1; i < pts.length - 1; i++) d += ' L' + pts[i].x + ' ' + pts[i].y; d += ' L' + end.x + ' ' + end.y;
    h += '<g opacity=".85"><path d="' + d + '" stroke="' + MC[col] + '" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" fill="none"/><polygon fill="' + MC[col] + '" points="' + tip.x + ',' + tip.y + ' ' + (base.x - uy * hw) + ',' + (base.y + ux * hw) + ' ' + (base.x + uy * hw) + ',' + (base.y - ux * hw) + '"/></g>';
  }
  return h;
}
function boardEl(fen, o) {
  o = o || {}; const size = o.size || 300, flip = !!o.flip, pos = new SH.Chess(fen), marks = {};
  (o.marks || []).forEach(m => { const [s, c = 'g'] = m.split(':'); marks[sqNum(s)] = c; });
  const wrap = document.createElement('div'); wrap.className = 'mbw'; wrap.style.width = size + 'px';
  const b = document.createElement('div'); b.className = 'board mb'; b.dataset.theme = SH.theme(); b.style.cssText = 'width:' + size + 'px;height:' + size + 'px;--sqs:' + (size / 8) + 'px';
  let h = '';
  for (let i = 0; i < 64; i++) {
    const r = i >> 3, c = i & 7, sq = (flip ? r : 7 - r) * 16 + (flip ? 7 - c : c), p = pos.b[sq];
    let cls = 'sq ' + (((sq & 7) + (sq >> 4)) & 1 ? 'l' : 'd');
    if (o.last && (sq === o.last[0] || sq === o.last[1])) cls += ' last';
    if (marks[sq]) cls += ' mk mk-' + marks[sq];
    h += '<div class="' + cls + '">' + (size >= 260 && c === 0 ? '<i class="rk">' + ((sq >> 4) + 1) + '</i>' : '') + (size >= 260 && r === 7 ? '<i class="fl">' + 'abcdefgh'[sq & 7] + '</i>' : '') +
      (p ? '<span class="piece ' + (p > 0 ? 'w' : 'b') + '">' + SH.GLYPH[Math.abs(p)] + SH.VS + '</span>' : '') + '</div>';
  }
  b.innerHTML = h; wrap.appendChild(b);
  if (o.arrows && o.arrows.length) { const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('viewBox', '0 0 800 800'); svg.innerHTML = arrowsSVG(o.arrows, flip); wrap.appendChild(svg); }
  return wrap;
}
function posOf(moves) { const tk = moves.trim().split(/\s+/), b = SH.build(tk); return { fen: b.fens[b.fens.length - 1], last: b.hist.length ? [b.hist[b.hist.length - 1].from, b.hist[b.hist.length - 1].to] : null, b }; }

// ---------- پخش‌کننده‌ی خط ----------
function playerEl(moves, size) {
  const b = SH.build(moves.trim().split(/\s+/)); let i = b.hist.length;
  const box = document.createElement('div'); box.className = 'lp';
  const holder = document.createElement('div'), info = document.createElement('div'), ctl = document.createElement('div');
  info.className = 'lp-info'; ctl.className = 'lp-ctl';
  ctl.innerHTML = '<button data-a="0">⏮</button><button data-a="-1">◀</button><button data-a="1">▶</button><button data-a="9">⏭</button>';
  box.append(holder, info, ctl);
  const draw = () => {
    const h = b.hist[i - 1]; holder.innerHTML = ''; holder.appendChild(boardEl(b.fens[i], { size, last: h ? [h.from, h.to] : null }));
    info.textContent = i === 0 ? '—' : (i % 2 === 1 ? ((i + 1) / 2) + '.' : (i / 2) + '...') + ' ' + h.san;
  };
  ctl.onclick = e => { const a = e.target.closest('button'); if (!a) return; const v = +a.dataset.a; i = v === 0 ? 0 : v === 9 ? b.hist.length : Math.max(0, Math.min(b.hist.length, i + v)); draw(); };
  draw(); return box;
}

// ---------- نمای کلی ----------
const root = () => $('#learnView');
function levelDots(n) { return '<span class="lv" title="' + SH.t('lvl' + n) + '">' + '●'.repeat(n) + '<s>' + '●'.repeat(3 - n) + '</s></span>'; }
function renderList() {
  const el = root(), lang = SH.lang();
  const tabs = ['open', 'mid', 'end'].map(k => '<button data-tab="' + k + '" class="' + (st.tab === k ? 'on' : '') + '">' + SH.t('tab_' + k) + (k !== 'open' ? ' <small>' + SH.t('soon') + '</small>' : '') + '</button>').join('');
  let h = '<div class="lhead"><h1>' + SH.t('learnTitle') + '</h1><div class="ltabs">' + tabs + '</div></div>';
  if (st.tab !== 'open') { el.innerHTML = h + '<div class="soon-box"><div>🚧</div><b>' + SH.t('tab_' + st.tab) + '</b><p>' + SH.t('soonText') + '</p></div>'; bind(); return; }
  const chips = ['all'].concat(GROUPS).map(g => '<button data-g="' + g + '" class="' + (st.group === g ? 'on' : '') + '">' + SH.t('grp_' + g) + '</button>').join('');
  h += '<div class="ltools"><input id="lq" type="search" placeholder="' + esc(SH.t('searchPh')) + '" value="' + esc(st.q) + '"><div class="chips">' + chips + '</div></div>';
  const q = st.q.trim().toLowerCase();
  const list = sorted().filter(e => (st.group === 'all' || e.group === st.group) && (!q || (L(e.name) + ' ' + e.name.en + ' ' + e.name.fa + ' ' + L(e.tagline) + ' ' + e.id + ' ' + e.variations.map(v => v.name.fa + ' ' + v.name.en).join(' ')).toLowerCase().includes(q)));
  h += '<div class="lcount">' + SH.t('count', list.length) + '</div><div class="cards" id="cards"></div>';
  el.innerHTML = h;
  const wrap = $('#cards');
  if (!list.length) wrap.innerHTML = '<div class="empty-l">' + SH.t('noResults') + '</div>';
  for (const e of list) {
    const c = document.createElement('div'); c.className = 'lcard'; c.dataset.id = e.id; c.tabIndex = 0;
    const p = posOf(e.moves); c.appendChild(boardEl(p.fen, { size: 200, last: p.last }));
    const d = document.createElement('div'); d.className = 'lc-txt';
    d.innerHTML = '<div class="lc-name">' + esc(L(e.name)) + '</div>' + (lang === 'fa' ? '<div class="lc-en" dir="ltr">' + esc(e.name.en) + '</div>' : '') + '<div class="lc-tag">' + esc(L(e.tagline)) + '</div><div class="lc-meta">' + levelDots(e.level) + '<span>' + esc(L(e.style)) + '</span></div>';
    c.appendChild(d); wrap.appendChild(c);
  }
  bind();
}
function bind() {
  const el = root();
  el.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { st.tab = b.dataset.tab; renderList(); });
  el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { st.group = b.dataset.g; renderList(); });
  const q = $('#lq'); if (q) q.oninput = () => { st.q = q.value; const pos = q.selectionStart; renderList(); const n = $('#lq'); n.focus(); n.setSelectionRange(pos, pos); };
  el.querySelectorAll('.lcard').forEach(c => { c.onclick = () => openArticle(c.dataset.id); c.onkeydown = e => { if (e.key === 'Enter') openArticle(c.dataset.id); }; });
}

// ---------- مقاله ----------
function openArticle(id) { st.cur = id; renderArticle(); window.scrollTo(0, 0); }
function closeArticle() { st.cur = null; renderList(); window.scrollTo(0, 0); }
function lineRow(item, kind) {
  const d = document.createElement('div'); d.className = 'vrow';
  d.innerHTML = '<div class="vr-h"><b>' + esc(L(item.name)) + '</b></div><div class="vr-line" dir="ltr">' + esc(lineText(item.moves)) + '</div><p>' + esc(L(item.text)) + '</p><div class="vr-btns"><button data-r="1">▶ ' + SH.t('review') + '</button><button data-a="1">🔍 ' + SH.t('toAnalysis') + '</button></div><div class="vr-play"></div>';
  const play = d.querySelector('.vr-play');
  d.querySelector('[data-r]').onclick = () => { if (play.firstChild) { play.innerHTML = ''; return; } play.appendChild(playerEl(item.moves, Math.min(360, root().clientWidth - 60))); };
  d.querySelector('[data-a]').onclick = () => SH.openInAnalysis(item.moves);
  return d;
}
function renderArticle() {
  const e = byId(st.cur); if (!e) { closeArticle(); return; }
  const el = root(), size = Math.max(240, Math.min(380, el.clientWidth - 40));
  el.innerHTML = '';
  const art = document.createElement('article'); art.className = 'art'; el.appendChild(art);
  const top = document.createElement('div'); top.className = 'art-top';
  top.innerHTML = '<button class="back" id="aBack">' + SH.t('back') + '</button>';
  art.appendChild(top);
  const hero = document.createElement('header'); hero.className = 'hero';
  const p0 = posOf(e.moves); const hb = document.createElement('div'); hb.appendChild(boardEl(p0.fen, { size, last: p0.last, arrows: (e.steps[0] && e.steps[0].moves === e.moves) ? e.steps[0].arrows : [] }));
  const ht = document.createElement('div'); ht.className = 'hero-txt';
  ht.innerHTML = '<h1>' + esc(L(e.name)) + '</h1>' + (SH.lang() === 'fa' ? '<div class="h-en" dir="ltr">' + esc(e.name.en) + '</div>' : '') + '<p class="h-tag">' + esc(L(e.tagline)) + '</p><div class="h-meta">' + levelDots(e.level) + ' <span>' + SH.t('lvl' + e.level) + '</span> · <span>' + esc(L(e.style)) + '</span></div><div class="h-line" dir="ltr">' + esc(lineText(e.moves)) + '</div><div class="vr-btns"><button data-a="1">🔍 ' + SH.t('toAnalysis') + '</button></div>';
  ht.querySelector('[data-a]').onclick = () => SH.openInAnalysis(e.moves);
  hero.append(hb, ht); art.appendChild(hero);
  const sec = (title, node) => { const s = document.createElement('section'); s.innerHTML = '<h2>' + title + '</h2>'; s.appendChild(node); art.appendChild(s); return s; };
  const intro = document.createElement('div'); intro.className = 'prose'; intro.innerHTML = e.intro.map(p => '<p>' + esc(L(p)) + '</p>').join(''); sec(SH.t('introH'), intro);
  const steps = document.createElement('div'); steps.className = 'steps';
  e.steps.forEach((s, i) => {
    const p = posOf(s.moves), c = document.createElement('div'); c.className = 'step';
    c.appendChild(boardEl(p.fen, { size: Math.min(size, 340), last: p.last, arrows: s.arrows, marks: s.marks }));
    const t = document.createElement('div'); t.className = 'step-txt';
    t.innerHTML = '<div class="sn">' + (i + 1) + '</div><h3>' + esc(L(s.title)) + '</h3><div class="vr-line" dir="ltr">' + esc(lineText(s.moves)) + '</div><p>' + esc(L(s.text)) + '</p>';
    const b = document.createElement('button'); b.className = 'mini'; b.textContent = '🔍 ' + SH.t('toAnalysis'); b.onclick = () => SH.openInAnalysis(s.moves); t.appendChild(b);
    c.appendChild(t); steps.appendChild(c);
  });
  const sh = sec(SH.t('stepsH'), steps); const lg = document.createElement('div'); lg.className = 'legend'; lg.textContent = SH.t('legend'); sh.appendChild(lg);
  const plans = document.createElement('div'); plans.className = 'plans';
  for (const [side, cls] of [['white', 'pw'], ['black', 'pb']]) { const c = document.createElement('div'); c.className = 'plan ' + cls; c.innerHTML = '<h3>' + SH.t('plan_' + side) + '</h3><ul>' + e.plans[side].map(x => '<li>' + esc(L(x)) + '</li>').join('') + '</ul>'; plans.appendChild(c); }
  sec(SH.t('plansH'), plans);
  const vars = document.createElement('div'); e.variations.forEach(v => vars.appendChild(lineRow(v))); sec(SH.t('varsH'), vars);
  if (e.traps && e.traps.length) { const tr = document.createElement('div'); e.traps.forEach(v => tr.appendChild(lineRow(v))); sec(SH.t('trapsH'), tr); }
  const pl = document.createElement('div'); pl.className = 'prose'; pl.innerHTML = '<p>' + esc(L(e.players)) + '</p>'; sec(SH.t('playersH'), pl);
  const tips = document.createElement('ol'); tips.className = 'tips'; tips.innerHTML = e.tips.map(x => '<li>' + esc(L(x)) + '</li>').join(''); sec(SH.t('tipsH'), tips);
  const src = document.createElement('ul'); src.className = 'srcs'; src.innerHTML = e.sources.map(s => '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + '</a></li>').join(''); const ss = sec(SH.t('srcH'), src);
  const note = document.createElement('div'); note.className = 'legend'; note.textContent = SH.t('srcNote'); ss.appendChild(note);
  const all = sorted(), idx = all.findIndex(x => x.id === e.id), nav = document.createElement('div'); nav.className = 'anav';
  const pv = all[idx - 1], nx = all[idx + 1];
  nav.innerHTML = (pv ? '<button data-go="' + pv.id + '">' + SH.t('prevOp') + ': ' + esc(L(pv.name)) + '</button>' : '<span></span>') + (nx ? '<button data-go="' + nx.id + '">' + SH.t('nextOp') + ': ' + esc(L(nx.name)) + '</button>' : '<span></span>');
  art.appendChild(nav);
  $('#aBack').onclick = closeArticle; nav.querySelectorAll('[data-go]').forEach(b => b.onclick = () => openArticle(b.dataset.go));
}
function render() { if (st.tab === 'open' && st.cur) renderArticle(); else renderList(); }
SH.onShow = render; SH.onLang = () => { if (document.body.dataset.page === 'learn') render(); };
window.addEventListener('resize', () => { if (document.body.dataset.page === 'learn' && st.cur) { clearTimeout(window.__lr); window.__lr = setTimeout(renderArticle, 200); } });
window.__learn = { render, openArticle, st };
})();
