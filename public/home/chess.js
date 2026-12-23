// A small legal-move generator: the same rules the Chess Clock app follows,
// rewritten in plain JavaScript for this page. scripts/home/perft.mjs checks its move counts.
const Chess = (() => {
  const N = [[1,2],[2,1],[2,-1],[1,-2],[-1,-2],[-2,-1],[-2,1],[-1,2]];
  const K = [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
  const DIR = { b: K.filter(d => d[0] && d[1]), r: K.filter(d => !d[0] || !d[1]), q: K };
  const on = (f, r) => f >= 0 && f < 8 && r >= 0 && r < 8;
  const isW = p => p === p.toUpperCase();
  const name = s => 'abcdefgh'[s & 7] + ((s >> 3) + 1);

  function parse(fen) {
    const [b, turn, castle, ep] = fen.split(' ');
    const sq = Array(64).fill(null);
    b.split('/').forEach((row, i) => {
      let f = 0;
      for (const c of row) { if (c > '0' && c < '9') f += +c; else sq[(7 - i) * 8 + f++] = c; }
    });
    return { sq, w: turn === 'w', castle, ep: ep === '-' ? -1 : 'abcdefgh'.indexOf(ep[0]) + (ep[1] - 1) * 8 };
  }

  function attacked(sq, s, byW) {
    const f = s & 7, r = s >> 3;
    const at = (df, dr, kinds) => {
      if (!on(f + df, r + dr)) return false;
      const p = sq[(r + dr) * 8 + f + df];
      return !!p && isW(p) === byW && kinds.includes(p.toLowerCase());
    };
    const d = byW ? -1 : 1;
    if (at(1, d, 'p') || at(-1, d, 'p')) return true;
    if (N.some(([a, b]) => at(a, b, 'n')) || K.some(([a, b]) => at(a, b, 'k'))) return true;
    for (const [a, b] of K) {
      const kind = a && b ? 'bq' : 'rq';
      for (let i = 1; on(f + a * i, r + b * i); i++) {
        const p = sq[(r + b * i) * 8 + f + a * i];
        if (p) { if (isW(p) === byW && kind.includes(p.toLowerCase())) return true; break; }
      }
    }
    return false;
  }
  const inCheck = (pos, white) => attacked(pos.sq, pos.sq.indexOf(white ? 'K' : 'k'), !white);

  // How a piece moves, before asking whether its own king is left in check.
  function pseudo(pos, s) {
    const { sq, w } = pos, p = sq[s], out = [];
    if (!p || isW(p) !== w) return out;
    const f = s & 7, r = s >> 3, t = p.toLowerCase();
    const add = (to, x) => out.push({ from: s, to, ...x });
    if (t === 'p') {
      const d = w ? 1 : -1, last = w ? 7 : 0;
      const push = (to, x) => (to >> 3) === last ? ['q', 'r', 'b', 'n'].forEach(k => add(to, { promo: k, ...x })) : add(to, x);
      if (!sq[s + 8 * d]) {
        push(s + 8 * d);
        if (r === (w ? 1 : 6) && !sq[s + 16 * d]) add(s + 16 * d, { dbl: s + 8 * d });
      }
      for (const a of [-1, 1]) if (on(f + a, r + d)) {
        const to = s + 8 * d + a;
        if (sq[to] && isW(sq[to]) !== w) push(to);
        else if (to === pos.ep) add(to, { ep: to - 8 * d });
      }
    } else if (t === 'n' || t === 'k') {
      for (const [a, b] of t === 'n' ? N : K) if (on(f + a, r + b)) {
        const to = (r + b) * 8 + f + a;
        if (!sq[to] || isW(sq[to]) !== w) add(to);
      }
      if (t === 'k') {
        const free = l => l.every(x => !sq[s + x]);
        if (pos.castle.includes(w ? 'K' : 'k') && free([1, 2])) add(s + 2, { rook: [s + 3, s + 1], via: s + 1 });
        if (pos.castle.includes(w ? 'Q' : 'q') && free([-1, -2, -3])) add(s - 2, { rook: [s - 4, s - 1], via: s - 1 });
      }
    } else for (const [a, b] of DIR[t]) for (let i = 1; on(f + a * i, r + b * i); i++) {
      const to = (r + b * i) * 8 + f + a * i;
      if (sq[to]) { if (isW(sq[to]) !== w) add(to); break; }
      add(to);
    }
    return out;
  }

  function play(pos, m) {
    const sq = pos.sq.slice(), p = sq[m.from];
    sq[m.to] = m.promo ? (pos.w ? m.promo.toUpperCase() : m.promo) : p;
    sq[m.from] = null;
    if (m.ep !== undefined) sq[m.ep] = null;
    if (m.rook) { sq[m.rook[1]] = sq[m.rook[0]]; sq[m.rook[0]] = null; }
    let c = pos.castle;
    for (const [s, k] of [[4, 'KQ'], [60, 'kq'], [0, 'Q'], [7, 'K'], [56, 'q'], [63, 'k']])
      if (m.from === s || m.to === s) for (const x of k) c = c.replace(x, '');
    return { sq, w: !pos.w, castle: c, ep: m.dbl ?? -1 };
  }

  const legalMove = (pos, m) => {
    if (m.rook && (inCheck(pos, pos.w) || attacked(pos.sq, m.via, !pos.w))) return false;
    return !inCheck(play(pos, m), pos.w);
  };
  const moves = (pos, s) => pseudo(pos, s).filter(m => legalMove(pos, m));
  const all = pos => pos.sq.flatMap((p, s) => p ? moves(pos, s) : []);
  return { parse, pseudo, moves, all, play, inCheck, attacked, name };
})();
if (typeof module !== 'undefined') module.exports = Chess;
