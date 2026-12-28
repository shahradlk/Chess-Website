// موتور شطرنج: قوانین کامل + جستجوی آلفا-بتا. همه‌چیز داخل یک تابع است تا به Web Worker هم داده شود.
function EngineModule() {
  'use strict';
  const FILES = 'abcdefgh';
  const KN = [33, 31, 18, 14, -33, -31, -18, -14], KG = [1, -1, 16, -16, 17, 15, -17, -15], BD = [17, 15, -17, -15], RD = [1, -1, 16, -16];
  const MASK = new Uint8Array(128).fill(15);
  MASK[0] = 13; MASK[4] = 12; MASK[7] = 14; MASK[0x70] = 7; MASK[0x74] = 3; MASK[0x77] = 11;
  const LETTER = ['', '', 'N', 'B', 'R', 'Q', 'K'];
  const sqName = sq => FILES[sq & 7] + ((sq >> 4) + 1);
  const nameSq = s => (s.charCodeAt(0) - 97) + (s.charCodeAt(1) - 49) * 16;

  class Chess {
    constructor(fen) {
      this.b = new Int8Array(128); this.turn = 1; this.castle = 0; this.ep = -1; this.half = 0; this.full = 1; this.kw = 4; this.kb = 116;
      this.us = new Int32Array(5 * 4096); this.sp = 0;
      this.load(fen || 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1');
    }
    load(fen) {
      const f = fen.trim().split(/\s+/); this.b.fill(0); this.sp = 0;
      const rows = f[0].split('/'); const map = { p: 1, n: 2, b: 3, r: 4, q: 5, k: 6 };
      for (let r = 0; r < 8; r++) { let file = 0; for (const ch of rows[7 - r]) { if (ch >= '1' && ch <= '8') file += +ch; else { const lo = ch.toLowerCase(), v = map[lo] * (ch === lo ? -1 : 1), sq = r * 16 + file; this.b[sq] = v; if (v === 6) this.kw = sq; if (v === -6) this.kb = sq; file++; } } }
      this.turn = f[1] === 'b' ? -1 : 1; this.castle = 0; const c = f[2] || '-';
      if (c.includes('K')) this.castle |= 1; if (c.includes('Q')) this.castle |= 2; if (c.includes('k')) this.castle |= 4; if (c.includes('q')) this.castle |= 8;
      this.ep = (f[3] && f[3] !== '-') ? nameSq(f[3]) : -1; this.half = +f[4] || 0; this.full = +f[5] || 1;
    }
    fen() {
      let s = ''; const L = ['', 'p', 'n', 'b', 'r', 'q', 'k'];
      for (let r = 7; r >= 0; r--) { let e = 0; for (let f = 0; f < 8; f++) { const v = this.b[r * 16 + f]; if (!v) { e++; continue; } if (e) { s += e; e = 0; } const ch = L[Math.abs(v)]; s += v > 0 ? ch.toUpperCase() : ch; } if (e) s += e; if (r) s += '/'; }
      let c = ''; if (this.castle & 1) c += 'K'; if (this.castle & 2) c += 'Q'; if (this.castle & 4) c += 'k'; if (this.castle & 8) c += 'q';
      return s + ' ' + (this.turn === 1 ? 'w' : 'b') + ' ' + (c || '-') + ' ' + (this.ep >= 0 ? sqName(this.ep) : '-') + ' ' + this.half + ' ' + this.full;
    }
    /** کلید موقعیت برای تکرار (بدون شمارنده‌ها) */
    key() { return this.fen().split(' ').slice(0, 4).join(' '); }
    attacked(sq, by) {
      const b = this.b;
      for (let i = 0; i < 2; i++) { const s = sq - by * (i ? 17 : 15); if (!(s & 0x88) && b[s] === by) return true; }
      for (let i = 0; i < 8; i++) { const s = sq + KN[i]; if (!(s & 0x88) && b[s] === by * 2) return true; }
      for (let i = 0; i < 8; i++) { const s = sq + KG[i]; if (!(s & 0x88) && b[s] === by * 6) return true; }
      for (let i = 0; i < 4; i++) { let s = sq + BD[i]; while (!(s & 0x88)) { const p = b[s]; if (p) { if (p === by * 3 || p === by * 5) return true; break; } s += BD[i]; } }
      for (let i = 0; i < 4; i++) { let s = sq + RD[i]; while (!(s & 0x88)) { const p = b[s]; if (p) { if (p === by * 4 || p === by * 5) return true; break; } s += RD[i]; } }
      return false;
    }
    inCheck(side) { return this.attacked(side === 1 ? this.kw : this.kb, -side); }
    gen(capOnly) {
      const b = this.b, t = this.turn, mv = [];
      for (let sq = 0; sq < 120; sq++) {
        if (sq & 0x88) { sq += 7; continue; }
        const p = b[sq]; if (p * t <= 0) continue; const type = p > 0 ? p : -p;
        if (type === 1) {
          const dir = t * 16, startRank = t === 1 ? 1 : 6, promoRank = t === 1 ? 7 : 0; let to = sq + dir;
          if (!(to & 0x88) && b[to] === 0) {
            if ((to >> 4) === promoRank) { for (let pr = 5; pr >= 2; pr--) mv.push(sq | (to << 8) | (pr << 16)); }
            else if (!capOnly) { mv.push(sq | (to << 8)); if ((sq >> 4) === startRank) { const to2 = to + dir; if (b[to2] === 0) mv.push(sq | (to2 << 8) | (4 << 20)); } }
          }
          for (let k = -1; k <= 1; k += 2) {
            to = sq + dir + k; if (to & 0x88) continue; const tp = b[to];
            if (tp * t < 0) { if ((to >> 4) === promoRank) { for (let pr = 5; pr >= 2; pr--) mv.push(sq | (to << 8) | (pr << 16) | (8 << 20)); } else mv.push(sq | (to << 8) | (8 << 20)); }
            else if (to === this.ep) mv.push(sq | (to << 8) | (9 << 20));
          }
        } else if (type === 2 || type === 6) {
          const offs = type === 2 ? KN : KG;
          for (let i = 0; i < 8; i++) { const to = sq + offs[i]; if (to & 0x88) continue; const tp = b[to]; if (tp === 0) { if (!capOnly) mv.push(sq | (to << 8)); } else if (tp * t < 0) mv.push(sq | (to << 8) | (8 << 20)); }
          if (type === 6 && !capOnly) {
            const base = t === 1 ? 0 : 0x70;
            if (sq === base + 4) {
              if ((this.castle & (t === 1 ? 1 : 4)) && b[base + 5] === 0 && b[base + 6] === 0 && b[base + 7] === 4 * t && !this.attacked(base + 4, -t) && !this.attacked(base + 5, -t) && !this.attacked(base + 6, -t)) mv.push(sq | ((base + 6) << 8) | (2 << 20));
              if ((this.castle & (t === 1 ? 2 : 8)) && b[base + 3] === 0 && b[base + 2] === 0 && b[base + 1] === 0 && b[base] === 4 * t && !this.attacked(base + 4, -t) && !this.attacked(base + 3, -t) && !this.attacked(base + 2, -t)) mv.push(sq | ((base + 2) << 8) | (2 << 20));
            }
          }
        } else {
          const dirs = type === 3 ? BD : type === 4 ? RD : KG;
          for (let i = 0; i < dirs.length; i++) { const d = dirs[i]; let to = sq + d; while (!(to & 0x88)) { const tp = b[to]; if (tp === 0) { if (!capOnly) mv.push(sq | (to << 8)); } else { if (tp * t < 0) mv.push(sq | (to << 8) | (8 << 20)); break; } to += d; } }
        }
      }
      return mv;
    }
    make(m) {
      const b = this.b, from = m & 255, to = (m >> 8) & 255, promo = (m >> 16) & 15, flag = (m >> 20) & 15, t = this.turn;
      const piece = b[from]; let cap = b[to]; if (flag & 1) cap = -t;
      const s = this.us; let i = this.sp; s[i] = m; s[i + 1] = cap; s[i + 2] = this.castle; s[i + 3] = this.ep; s[i + 4] = this.half; this.sp = i + 5;
      b[to] = promo ? t * promo : piece; b[from] = 0;
      if (flag & 1) b[to - t * 16] = 0;
      if (flag & 2) { if (to > from) { b[to - 1] = b[to + 1]; b[to + 1] = 0; } else { b[to + 1] = b[to - 2]; b[to - 2] = 0; } }
      if (piece === 6) this.kw = to; else if (piece === -6) this.kb = to;
      this.castle &= MASK[from] & MASK[to];
      this.ep = (flag & 4) ? from + t * 16 : -1;
      this.half = (piece === 1 || piece === -1 || cap !== 0) ? 0 : this.half + 1;
      if (t === -1) this.full++;
      this.turn = -t;
    }
    unmake() {
      this.sp -= 5; const s = this.us, i = this.sp, m = s[i], cap = s[i + 1];
      this.castle = s[i + 2]; this.ep = s[i + 3]; this.half = s[i + 4];
      const from = m & 255, to = (m >> 8) & 255, promo = (m >> 16) & 15, flag = (m >> 20) & 15;
      this.turn = -this.turn; const t = this.turn; if (t === -1) this.full--;
      const b = this.b, piece = promo ? t : b[to];
      b[from] = piece;
      if (flag & 1) { b[to] = 0; b[to - t * 16] = cap; } else b[to] = cap;
      if (flag & 2) { if (to > from) { b[to + 1] = b[to - 1]; b[to - 1] = 0; } else { b[to - 2] = b[to + 1]; b[to + 1] = 0; } }
      if (piece === 6) this.kw = from; else if (piece === -6) this.kb = from;
    }
    legal() {
      const out = [], mv = this.gen(false);
      for (let i = 0; i < mv.length; i++) { this.make(mv[i]); if (!this.inCheck(-this.turn)) out.push(mv[i]); this.unmake(); }
      return out;
    }
    uci(m) { return sqName(m & 255) + sqName((m >> 8) & 255) + ((m >> 16) & 15 ? 'nbrq'[((m >> 16) & 15) - 2] : ''); }
    fromUci(u) { const l = this.legal(); for (const m of l) if (this.uci(m) === u) return m; return 0; }
    san(m, legal) {
      legal = legal || this.legal(); const from = m & 255, to = (m >> 8) & 255, promo = (m >> 16) & 15, flag = (m >> 20) & 15, p = Math.abs(this.b[from]);
      let s;
      if (flag & 2) s = to > from ? 'O-O' : 'O-O-O';
      else {
        s = ''; const cap = (flag & 8) !== 0;
        if (p === 1) { if (cap) s += FILES[from & 7] + 'x'; s += sqName(to); if (promo) s += '=' + LETTER[promo]; }
        else {
          s += LETTER[p]; let amb = false, sameFile = false, sameRank = false;
          for (const o of legal) { if (o === m) continue; const of = o & 255; if (((o >> 8) & 255) === to && Math.abs(this.b[of]) === p) { amb = true; if ((of & 7) === (from & 7)) sameFile = true; if ((of >> 4) === (from >> 4)) sameRank = true; } }
          if (amb) { if (!sameFile) s += FILES[from & 7]; else if (!sameRank) s += (from >> 4) + 1; else s += sqName(from); }
          if (cap) s += 'x'; s += sqName(to);
        }
      }
      this.make(m); if (this.inCheck(this.turn)) { s += this.legal().length ? '+' : '#'; } this.unmake();
      return s;
    }
    insufficient() {
      const minors = []; let other = false;
      for (let sq = 0; sq < 120; sq++) { if (sq & 0x88) { sq += 7; continue; } const p = Math.abs(this.b[sq]); if (p === 1 || p === 4 || p === 5) other = true; else if (p === 2 || p === 3) minors.push([p, (sq & 7) + (sq >> 4)]); }
      if (other) return false; if (minors.length <= 1) return true;
      if (minors.length === 2 && minors.every(m => m[0] === 3) && (minors[0][1] & 1) === (minors[1][1] & 1)) return true;
      return false;
    }
  }

  function perft(pos, d) { if (d === 0) return 1; let n = 0; const mv = pos.gen(false); for (const m of mv) { pos.make(m); if (!pos.inCheck(-pos.turn)) n += perft(pos, d - 1); pos.unmake(); } return n; }

  // ===== ارزیابی =====
  const VAL = [0, 100, 320, 330, 500, 900, 20000];
  const PST = [null,
    [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
    [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
    [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
    [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
    [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20]];
  const KMID = [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20];
  const KEND = [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50];

  function evaluate(pos) {
    if (pos.insufficient()) return 0;
    const b = pos.b; let score = 0, nm = 0, bw = 0, bb = 0;
    for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
      const sq = r * 16 + f, p = b[sq]; if (!p) continue;
      const t = p > 0 ? p : -p; if (t === 6) continue;
      const side = p > 0 ? 1 : -1, idx = side === 1 ? (7 - r) * 8 + f : r * 8 + f;
      score += side * (VAL[t] + PST[t][idx]);
      if (t > 1) nm += VAL[t]; if (t === 3) { if (side === 1) bw++; else bb++; }
    }
    if (bw >= 2) score += 30; if (bb >= 2) score -= 30;
    const tab = nm <= 2400 ? KEND : KMID;
    score += tab[(7 - (pos.kw >> 4)) * 8 + (pos.kw & 7)] - tab[(pos.kb >> 4) * 8 + (pos.kb & 7)];
    return score * pos.turn;
  }

  // ===== جستجو =====
  const MATE = 30000, INF = 1e9;
  let pos, nodes, stop, deadline, excl = 0; const killers = []; const hist = new Int32Array(128 * 128);

  function order(moves, ply, pv) {
    const b = pos.b, sc = new Array(moves.length);
    for (let i = 0; i < moves.length; i++) {
      const m = moves[i], from = m & 255, to = (m >> 8) & 255, promo = (m >> 16) & 15, flag = (m >> 20) & 15; let s = 0;
      if (m === pv) s = 1e6;
      else if (flag & 8) { const v = (flag & 1) ? 1 : Math.abs(b[to]), a = Math.abs(b[from]); s = 10000 + VAL[v] * 10 - VAL[a] / 10; }
      else if (promo) s = 9000 + VAL[promo];
      else if (killers[ply] && (killers[ply][0] === m)) s = 8000;
      else if (killers[ply] && (killers[ply][1] === m)) s = 7000;
      else s = hist[from * 128 + to];
      sc[i] = s;
    }
    const idx = moves.map((_, i) => i).sort((x, y) => sc[y] - sc[x]);
    return idx.map(i => moves[i]);
  }
  function quiesce(alpha, beta, ply) {
    nodes++; if ((nodes & 2047) === 0 && Date.now() > deadline) stop = true; if (stop) return 0;
    const stand = evaluate(pos); if (stand >= beta) return stand; if (stand > alpha) alpha = stand; if (ply > 40) return stand;
    const moves = order(pos.gen(true), ply, 0);
    for (const m of moves) {
      pos.make(m); if (pos.inCheck(-pos.turn)) { pos.unmake(); continue; }
      const s = -quiesce(-beta, -alpha, ply + 1); pos.unmake(); if (stop) return 0;
      if (s >= beta) return s; if (s > alpha) alpha = s;
    }
    return alpha;
  }
  let rootBest = 0;
  function negamax(depth, alpha, beta, ply, pvMove) {
    nodes++; if ((nodes & 2047) === 0 && Date.now() > deadline) stop = true; if (stop) return 0;
    if (ply > 0 && pos.half >= 100) return 0;
    const chk = pos.inCheck(pos.turn); if (chk && ply < 30) depth++;
    if (depth <= 0) return quiesce(alpha, beta, ply);
    const moves = order(pos.gen(false), ply, pvMove); let legal = 0, best = -INF;
    for (const m of moves) {
      if (ply === 0 && m === excl) continue;
      pos.make(m); if (pos.inCheck(-pos.turn)) { pos.unmake(); continue; }
      legal++; const s = -negamax(depth - 1, -beta, -alpha, ply + 1, 0); pos.unmake(); if (stop) return 0;
      if (s > best) { best = s; if (ply === 0) rootBest = m; }
      if (s > alpha) alpha = s;
      if (alpha >= beta) { if (!((m >> 20) & 8)) { const k = killers[ply] || (killers[ply] = [0, 0]); if (k[0] !== m) { k[1] = k[0]; k[0] = m; } hist[(m & 255) * 128 + ((m >> 8) & 255)] += depth * depth; } break; }
    }
    if (!legal) return chk ? -MATE + ply : 0;
    return best;
  }
  /** بهترین حرکت. noise>0 یعنی بین حرکت‌های نزدیک به بهترین، تصادفی انتخاب شود. */
  function think(fen, maxDepth, timeMs, noise, exclude) {
    pos = new Chess(fen); nodes = 0; stop = false; killers.length = 0; hist.fill(0);
    const legal = pos.legal(); if (!legal.length) return null;
    excl = exclude ? pos.fromUci(exclude) : 0;
    if (excl && legal.length < 2) { excl = 0; return { move: null, only: true, score: 0, depth: 0, nodes: 0 }; }
    deadline = Date.now() + timeMs;
    if (noise > 0) {
      deadline = Date.now() + Math.max(timeMs, 400); const scored = [];
      for (const m of legal) { pos.make(m); const s = -negamax(Math.max(0, maxDepth - 1), -INF, INF, 1, 0); pos.unmake(); scored.push([m, s]); }
      scored.sort((a, b) => b[1] - a[1]); const top = scored[0][1], pool = scored.filter(x => x[1] >= top - noise);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      return { move: pos.uci(pick[0]), score: (top * pos.turn) || 0, depth: maxDepth, nodes };
    }
    let best = legal.find(m => m !== excl), bestScore = 0, done = 0;
    for (let d = 1; d <= maxDepth; d++) {
      stop = false; rootBest = 0; const s = negamax(d, -INF, INF, 0, best); if (stop) break;
      best = rootBest || best; bestScore = s; done = d; if (Math.abs(s) > MATE - 100) break;
    }
    return { move: pos.uci(best), score: (bestScore * pos.turn) || 0, depth: done, nodes };
  }
  return { Chess, think, perft, evaluate, sqName };
}
