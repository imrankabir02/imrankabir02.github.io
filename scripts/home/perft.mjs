// Counts every legal line to a depth and compares with the published perft numbers.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const mod = { exports: {} };
new Function('module', fs.readFileSync(new URL('../../public/home/chess.js', import.meta.url), 'utf8'))(mod);
const C = mod.exports;
const perft = (p, d) => { const m = C.all(p); return d === 1 ? m.length : m.reduce((n, x) => n + perft(C.play(p, x), d - 1), 0); };
let bad = 0;
for (const [fen, ...want] of [
  ['rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 20, 400, 8902, 197281],
  ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 48, 2039, 97862],
  ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 14, 191, 2812, 43238],
  ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 6, 264, 9467],
  ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 44, 1486, 62379],
]) want.forEach((n, i) => { const g = perft(C.parse(fen), i + 1); if (g !== n) bad++; console.log(g === n ? 'ok ' : 'BAD', g, n); });
const p = C.parse('5rk1/p4ppp/8/1b1pP3/1b6/2N5/PP3PPP/R3K2R w KQ d6 0 1');
for (const s of [18, 4, 36]) console.log(C.name(s), C.moves(p, s).map(m => C.name(m.to)).join(' '));
process.exit(bad ? 1 : 0);
