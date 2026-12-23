// The illustrated river bank: far line, river, near bank. Colours come from CSS variables.
const r = n => +n.toFixed(1);
// a small seeded random, so every build draws the same picture
let seed = 7; const rnd = (a = 1, b = 0) => { seed = (seed * 16807) % 2147483647; return b + (seed / 2147483647) * (a - b); };
const svg = (cls, body, w = 1600, h = 400) => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${body}</svg>`;

// A lattice tower: two legs, cross-bracing, three arms. Returns the arm tips for the wires.
function pylon(x, base, h) {
  const w = h * 0.13, t = h * 0.022, top = base - h, at = k => [x - (w * (1 - k) + t * k), x + (w * (1 - k) + t * k), base - h * k];
  let d = `M${r(x - w)} ${base}L${r(x - t)} ${r(top)}L${r(x + t)} ${r(top)}L${r(x + w)} ${base}`;
  const ks = [0, .2, .37, .5, .61, .71, .8, .88, .95];
  for (let i = 0; i < ks.length - 1; i++) { const [a, b, y] = at(ks[i]), [c, e, z] = at(ks[i + 1]); d += `M${r(a)} ${r(y)}L${r(e)} ${r(z)}M${r(b)} ${r(y)}L${r(c)} ${r(z)}M${r(c)} ${r(z)}H${r(e)}`; }
  const arms = [[.94, .13], [.81, .19], [.68, .15]].map(([k, l]) => { const y = base - h * k, L = h * l; d += `M${r(x - L)} ${r(y)}L${r(x)} ${r(y - h * .035)}L${r(x + L)} ${r(y)}Z`; return [x - L, x + L, y + h * .02]; });
  return { d, arms };
}
const sag = (x1, y1, x2, y2, s) => `M${r(x1)} ${r(y1)}Q${r((x1 + x2) / 2)} ${r((y1 + y2) / 2 + s * 2)} ${r(x2)} ${r(y2)}`;
function line(ps, sg) {
  let d = '';
  for (let i = 0; i < ps.length - 1; i++) ps[i].arms.forEach((a, j) => { const b = ps[i + 1].arms[j]; d += sag(a[0], a[2], b[0], b[2], sg) + sag(a[1], a[2], b[1], b[2], sg); });
  return d;
}
const trees = (y, h0, h1, step) => { let d = `M0 400V${y}`; for (let x = 0; x < 1600; x += step) { const h = rnd(h1, h0); d += `q${r(step * .1)} ${r(-h)} ${r(step * .5)} ${r(-h)}t${r(step * .5)} ${r(h)}`; } return d + 'V400Z'; };
function palm(x, y, h, lean) {
  const tx = x + lean, ty = y - h; let f = '';
  for (const [a, l] of [[-168, 1], [-140, 1.05], [-112, .85], [-78, .8], [-45, 1], [-14, 1.05], [14, .85], [165, .8]]) {
    const L = h * .42 * l, q = a * Math.PI / 180, ex = tx + Math.cos(q) * L, ey = ty + Math.sin(q) * L + L * .42, mx = tx + Math.cos(q) * L * .55, my = ty + Math.sin(q) * L * .9;
    f += `M${r(tx)} ${r(ty)}Q${r(mx)} ${r(my)} ${r(ex)} ${r(ey)}Q${r(mx)} ${r(my + L * .24)} ${r(tx)} ${r(ty + 3)}Z`;
  }
  return `<path d="M${x - 4} ${y}Q${r(x + lean * .2)} ${r(y - h * .5)} ${r(tx - 2)} ${r(ty)}h4Q${r(x + lean * .2 + 6)} ${r(y - h * .5)} ${x + 5} ${y}Z" fill="var(--trunk)"/><path d="${f}" fill="var(--leaf)"/>`;
}
function house(x, y, w, h, wall, wins, roof = 'var(--tin)') {
  const e = w * .09, rh = h * .42; let s = '';
  s += `<path d="M${x} ${y}V${y - h}H${x + w}V${y}Z" fill="${wall}"/><path d="M${r(x + w * .72)} ${y}V${y - h}H${x + w}V${y}Z" fill="#000" opacity=".13"/>`;
  s += `<path d="M${r(x - e)} ${y - h + 4}L${r(x + w * .12)} ${r(y - h - rh)}H${r(x + w * .88)}L${r(x + w + e)} ${y - h + 4}Z" fill="${roof}"/>`;
  for (let i = 1; i < 9; i++) s += `<path d="M${r(x - e + (w + 2 * e) * i / 9)} ${y - h + 4}L${r(x + w * .12 + w * .76 * i / 9)} ${r(y - h - rh)}" stroke="#000" stroke-opacity=".13" stroke-width="1.5"/>`;
  wins.forEach(([wx, ww, wh, door, keep]) => { const X = x + w * wx, Y = door ? y - wh : y - h * .72; s += `<rect class="${keep ? 'win keep' : 'win'}" x="${r(X)}" y="${r(Y)}" width="${ww}" height="${wh}"/>${door ? '' : `<path d="M${r(X + ww / 2)} ${r(Y)}v${wh}" stroke="${wall}" stroke-width="2.5"/>`}`; });
  return s;
}
const cloud = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 40q-22-2-20-18t24-14q4-26 34-26 20-20 46-6 26-10 38 14 30-4 34 20 24 2 22 18t-28 12Z"/>`;
const boat = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0Q50 30 130 26T260-6Q236 40 130 42T0 0Z" fill="var(--hull)"/><path d="M78 24Q80-14 128-14T180 22Z" fill="var(--mat)"/><path d="M96 24Q98-8 128-14M150 22Q152-8 130-14" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/><path d="M222 6V-34" stroke="var(--hull)" stroke-width="5"/><circle cx="222" cy="-40" r="7" fill="var(--hull)"/><path d="M222-20L262 40" stroke="var(--hull)" stroke-width="3"/></g>`;

let stars = ''; for (let i = 0; i < 130; i++) stars += `<circle cx="${r(rnd(1600))}" cy="${r(rnd(620))}" r="${r(rnd(1.7, .5))}" opacity="${r(rnd(1, .35))}"/>`;
const farP = [-40, 210, 440, 650, 840, 1010, 1160, 1290, 1400].map((x, i) => pylon(x, 318, 250 - i * 23));
const midP = [pylon(1500, 372, 330)];
const near = `<path d="M0 400V346Q180 318 420 336T820 330 1240 340 1600 322V400Z" fill="var(--bank)"/>`
  + palm(300, 340, 150, 26) + palm(352, 342, 112, -20) + palm(1330, 344, 170, -34)
  + house(396, 342, 150, 62, 'var(--w1)', [[.12, 24, 22], [.46, 22, 40, 1]])
  + house(566, 338, 116, 52, 'var(--w2)', [[.16, 20, 20], [.56, 20, 20, 0, 1]], 'var(--tin2)')
  + house(1120, 342, 168, 66, 'var(--w3)', [[.1, 24, 24], [.4, 24, 44, 1], [.72, 24, 24]])
  + house(1392, 338, 126, 54, 'var(--w1)', [[.14, 20, 20], [.55, 20, 20]], 'var(--tin2)')
  + `<path d="M0 400V366Q260 340 620 358T1180 356 1600 350V400Z" fill="var(--bank2)"/>`;
export const layers = {
  sky: `<svg class="stars" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true" fill="#fff">${stars}</svg><svg class="clouds" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true" fill="var(--cloud)">${cloud(960, 150, 1.3)}${cloud(1290, 330, .9)}${cloud(800, 420, .6)}</svg>`,
  far: svg('ly far', `<path d="${trees(322, 14, 40, 46)}" fill="var(--far)"/><g fill="none" stroke="var(--steel)" stroke-width="1.8">${farP.map(p => `<path d="${p.d}"/>`).join('')}<path d="${line(farP, 14)}" stroke-width="1.1"/></g><path d="M0 330H1600V400H0Z" fill="var(--river)"/><path d="M120 346h180M420 352h90M700 344h220M1010 354h120M1250 346h200" stroke="var(--glint)" stroke-width="3" stroke-linecap="round"/>`),
  mid: svg('ly mid', `${boat(690, 330, .62)}<path d="${trees(368, 6, 24, 58)}" fill="var(--paddyfar)"/><g fill="none" stroke="var(--steel2)" stroke-width="3">${midP.map(p => `<path d="${p.d}"/>`).join('')}</g><path d="${midP[0].arms.map(a => sag(a[0], a[2], 1120, a[2] - 60, 34) + sag(a[1], a[2], 2300, a[2] - 30, 60)).join('')}" fill="none" stroke="var(--steel2)" stroke-width="1.6"/>`),
  near: svg('ly near', near),
};
// The last scene: the wire has come home. Service drops hang from the line at y=190 to each roof.
const homes = [[250, 128, 56, 'var(--w3)', 'var(--tin2)'], [470, 160, 66, 'var(--w1)', 'var(--tin)'], [672, 118, 54, 'var(--w2)', 'var(--tin2)'], [842, 170, 70, 'var(--w3)', 'var(--tin)'], [1066, 126, 56, 'var(--w1)', 'var(--tin2)'], [1240, 158, 64, 'var(--w2)', 'var(--tin)'], [1450, 124, 54, 'var(--w1)', 'var(--tin2)']];
const hy = x => 344 + 5 * Math.sin(x / 210);
export const village = svg('ly near', `<path d="${trees(322, 14, 44, 52)}" fill="var(--far)"/><path d="M0 400V340Q200 322 460 338T900 334 1300 342 1600 328V400Z" fill="var(--bank)"/>`
  + palm(190, 344, 158, 24) + palm(420, 346, 116, -16) + palm(1030, 344, 168, -22) + palm(1400, 344, 140, 24)
  + homes.map(([x, w, h, wall, roof], i) => { const y = r(hy(x)), top = y - h - h * .42; return `<path d="M${x + w / 2} 190V${r(top)}" stroke="var(--drop)" stroke-width="2.5" class="dropw" data-h="${w / 2 + 12}"/>` + house(x, y, w, h, wall, i % 2 ? [[.1, 24, 24], [.4, 24, 42, 1], [.72, 22, 24]] : [[.14, 20, 20], [.55, 20, 20, 0, i === 4 ? 1 : 0]], roof); }).join('')
  + `<path d="M0 400V366Q260 344 620 360T1180 358 1600 352V400Z" fill="var(--bank2)"/>`);
export const pole = `<svg class="pole" viewBox="0 0 120 320" aria-hidden="true"><path d="M54 320L57 6h6l3 314Z" fill="var(--wood)"/><path d="M60 6h3l3 314h-6Z" fill="#000" opacity=".22"/><path d="M14 30h92v8H14zM24 70h72v7H24z" fill="var(--wood)"/><path d="M14 35h92v3H14zM24 74h72v3H24z" fill="#000" opacity=".22"/><path d="M30 38L57 66M90 38L63 66" stroke="var(--wood)" stroke-width="4"/>${[20, 60, 100].map(x => `<path d="M${x - 5} 30v-5l2-3-3-4 3-4-2-4h10l-2 4 3 4-3 4 2 3v5z" fill="var(--glaze)"/>`).join('')}${[30, 90].map(x => `<path d="M${x - 4} 70v-4l2-3-2-3 2-3h6l2 3-2 3 2 3v4z" fill="var(--glaze)"/>`).join('')}<g><rect x="66" y="100" width="40" height="54" rx="7" fill="var(--steel2)"/><path d="M74 100v54M82 100v54M90 100v54M98 100v54" stroke="#000" stroke-opacity=".28" stroke-width="2.5"/><path d="M74 100V84M96 100V84" stroke="var(--glaze)" stroke-width="5"/><path d="M96 84Q104 74 100 34M74 84Q62 70 62 34" fill="none" stroke="var(--steel2)" stroke-width="2"/></g></svg>`;
export const crow = `<svg viewBox="0 0 44 34" aria-hidden="true"><path class="perch" d="M3 25L13 19Q16 8 27 8q3-6 9-4 4 1 4 4l4 2-6 1q-2 12-12 14l-1 6h-2v-6l-3 0v6h-2v-7q-6 1-16 2Z"/><g class="fly"><path d="M2 20L12 16Q22 11 32 14l5-2q4 0 4 3l3 2-6 1q-8 7-20 4Z"/><path class="wing" d="M14 17Q14 2 4-4 24-2 28 16Z"/></g></svg>`;
