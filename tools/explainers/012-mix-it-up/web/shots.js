// Flash Them explainer 012: "Doing the same problem ten times in a row? It's a trap." (interleaving, Rohrer & Taylor 2007)
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
function S(o) { const st = Object.assign({}, STUDENT, o); drawStick(CTX, st); if (st.hairOn !== false) hair(CTX, st.x, st.y, st.s, st.hairCol); }
let CTX = null;
const SHOTS = [];
function mk(start, end, tr, fn) { return { start, end, tr, draw(ctx, lt, t) { CTX = ctx; fn(ctx, lt, t); } }; }

const KCOL = ['#ff8a8a', '#7ab3ff', '#8de0a6', '#ffd166'];
function sheet(ctx, x, y, w, h, rot, label, col = '#fff') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -h / 2, w, h, 14); fillStroke(ctx, col, 7);
  for (let i = 0; i < 3; i++) line(ctx, -w / 2 + 30, -h / 2 + 80 + i * 40, w / 2 - 30, -h / 2 + 80 + i * 40, 4, 'rgba(0,0,0,.18)');
  if (label) text(ctx, label, 0, -h / 2 + 40, Math.min(44, w * .16), INK, INK, 0); ctx.restore(); }
function shape(ctx, k, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = KCOL[k];
  if (k === 0) { ctx.beginPath(); ctx.moveTo(-60, -30); ctx.lineTo(0, -60); ctx.lineTo(60, -30); ctx.lineTo(60, 50); ctx.lineTo(0, 80); ctx.lineTo(-60, 50); ctx.closePath(); fillStroke(ctx, col, 7); line(ctx, -60, -30, 0, 0, 6); line(ctx, 60, -30, 0, 0, 6); line(ctx, 0, 0, 0, 80, 6); }
  else if (k === 1) { ctx.beginPath(); ctx.moveTo(0, -75); ctx.lineTo(65, 50); ctx.ellipse(0, 50, 65, 22, 0, 0, Math.PI); ctx.closePath(); fillStroke(ctx, col, 7); }
  else if (k === 2) { circle(ctx, 0, 0, 70); fillStroke(ctx, col, 7); ctx.beginPath(); ctx.ellipse(0, 0, 70, 22, 0, 0, Math.PI); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-75, 55); ctx.lineTo(75, 55); ctx.lineTo(75, -55); ctx.closePath(); fillStroke(ctx, col, 7); }
  ctx.restore(); }
function card(ctx, x, y, w, h, rot, col, label) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -h / 2, w, h, 16); fillStroke(ctx, '#fff', 7); ctx.fillStyle = col; ctx.fillRect(-w / 2 + 4, -h / 2 + 4, w - 8, h * .28);
  if (label) text(ctx, label, 0, h * .1, Math.min(46, w * .22), INK, INK, 0); ctx.restore(); }
function tick(ctx, x, y, s, a) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * a, s * a); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-8, 24); ctx.lineTo(34, -26); ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.strokeStyle = FT.green; ctx.stroke(); ctx.restore(); }

// A 0-3.12: hook, same problem ten times
SHOTS.push(mk(0, 3.12, 'whip', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.12 - lt * .04, r: 0 };
  applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', .2);
  applyCam(ctx, cam, 1); lamp(ctx, 120, 1010, 1.1, 1); desk(ctx, 540, 1330, 920);
  const n = Math.min(10, 1 + Math.floor(lt / .2));
  for (let i = 0; i < n; i++) sheet(ctx, 790 + (i % 2 ? 8 : -8), 1290 - i * 14, 230, 150, (i % 3 - 1) * .05, i === n - 1 ? '2x+3=7' : '', '#fff');
  S({ x: 420, y: 1580, s: 740, face: { eyes: lt > 2.3 ? 'wide' : 'happy', mouth: lt > 2.3 ? 'o' : 'smile', look: [.5, .4], t }, arms: { L: { ik: [-.16, -.42] }, R: { ik: [.3, -.5] } } });
  badge(ctx, 'PRACTICE TRAP', 540, 290, 70, FT.gold, -.03, 1);
  bigNum(ctx, '×' + n, 790, 820, 150, .85 + .15 * backOut(clamp((lt % .2) / .2)));
  if (lt > 2.3) { const a = backOut(clamp((lt - 2.3) / .2)); burst(ctx, 300, 560, 130 * a, 11, FT.red); text(ctx, 'TRAP!', 300, 562, 50 * a, '#fff', INK, 10); }
}));
// B 3.12-5.8: feels easy, autopilot
SHOTS.push(mk(3.12, 5.8, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.02 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); ctx.fillStyle = '#cfe8ff'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  bubble(ctx, 560, 560, 760, 480, 470, 900);
  for (let i = 0; i < 4; i++) tick(ctx, 330 + i * 150, 540, 1.6, backOut(clamp((lt - .1 - i * .22) / .2)));
  if (lt > 1.0) badge(ctx, 'AUTOPILOT', 540, 290, 70, FT.yellow, -.03, backOut(clamp((lt - 1.0) / .25)));
  S({ x: 440, y: 1640, s: 700, face: { eyes: lt > 1.0 ? 'half' : 'happy', mouth: 'smile', look: [.4, -.6] }, arms: { L: [.3, -.1], R: [1.2, -.4] } });
  if (lt > 1.0) { for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; text(ctx, 'z', 640 + p * 100 + i * 10, 1060 - p * 140, 44 + p * 30, '#fff', INK, 8); } }
}));
// C 5.8-8.42: the experiment, four kinds of problems
SHOTS.push(mk(5.8, 8.42, 'cut', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 12, y: 1000, z: 1.03 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0);
  applyCam(ctx, cam, 1); badge(ctx, 'THE EXPERIMENT', 540, 290, 64, FT.gold, -.03, 1);
  rrect(ctx, 130, 400, 820, 520, 26); fillStroke(ctx, '#2f4f3f', 9);
  for (let k = 0; k < 4; k++) shape(ctx, k, 300 + (k % 2) * 480 - (k > 1 ? 0 : 0) + (k > 1 ? 0 : 0), 540 + Math.floor(k / 2) * 250, 1.25 * backOut(clamp((lt - .5 - k * .3) / .25)));
  if (lt > .5) text(ctx, '4 KINDS', 540, 670, 70, '#fff', INK, 0);
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st], i) => S(Object.assign({}, st, { x, y: 1560, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [0, -.8] }, arms: { L: [.3, -.1], R: [.3, -.1] } })));
}));
// D 8.42-10.2: half practiced one kind at a time
SHOTS.push(mk(8.42, 10.2, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.05 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); ctx.fillStyle = '#ffe9e9'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  badge(ctx, 'ONE AT A TIME', 540, 290, 64, '#ffd0d0', -.03, 1);
  const shown = Math.floor(lt / .12);
  for (let g = 0; g < 4; g++) for (let i = 0; i < 4; i++) { const idx = g * 4 + i; if (idx > shown) continue; card(ctx, 230 + g * 207, 560 + i * 120, 180, 130, 0, KCOL[g], ''); }
  for (let g = 0; g < 4; g++) shape(ctx, g, 230 + g * 207, 470, .55);
  S({ x: 540, y: 1570, s: 560, face: { eyes: 'half', mouth: 'flat', look: [0, -.8] } });
}));
// E 10.2-11.35: half mixed them up
SHOTS.push(mk(10.2, 11.35, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.05 + lt * .05, r: .01 }; applyCam(ctx, cam, .2); ctx.fillStyle = '#e6fff0'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  badge(ctx, 'ALL MIXED UP', 540, 290, 64, '#b7f7c8', .03, 1);
  const order = [2, 0, 3, 1, 0, 3, 1, 2, 3, 1, 2, 0, 1, 2, 0, 3];
  for (let j = 0; j < 16; j++) { const p = easeOut(clamp((lt - j * .03) / .35)); const gx = 230 + (j % 4) * 207, gy = 560 + Math.floor(j / 4) * 120; card(ctx, lerp(540, gx, p), lerp(700, gy, p), 180, 130, (1 - p) * (j % 2 ? .4 : -.4), KCOL[order[j]], ''); }
  S(Object.assign({}, STUDENT2, { x: 540, y: 1570, s: 560, face: { eyes: 'normal', mouth: 'grin', look: [0, -.8] } }));
}));
// F 11.35-13.2: a week later, test
SHOTS.push(mk(11.35, 13.2, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.04 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); ctx.fillStyle = '#f3f2ef'; ctx.fillRect(-600, -600, 2400, 3000);
  for (let i = -540; i < 1700; i += 90) { line(ctx, i, -600, i, 2600, 2, 'rgba(0,0,0,.06)'); line(ctx, -600, i, 1700, i, 2, 'rgba(0,0,0,.06)'); }
  const d = Math.min(7, 1 + Math.floor(lt / .12));
  ctx.save(); ctx.translate(540, 440); rrect(ctx, -230, -170, 460, 340, 18); fillStroke(ctx, '#fff', 8); ctx.fillStyle = FT.red; ctx.fillRect(-230, -170, 460, 80); text(ctx, 'DAY ' + d, 0, -128, 52, '#fff', INK, 0); text(ctx, d + '', 0, 50, 170, INK, INK, 0); ctx.restore();
  if (lt > 1.0) { badge(ctx, 'TEST DAY', 540, 760, 70, FT.yellow, -.03, backOut(clamp((lt - 1.0) / .2))); sheet(ctx, 540, 1060, 420, 300, .04, 'TEST'); }
}));
// G 13.2-16.75: 63% vs 20%
SHOTS.push(mk(13.2, 16.75, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, 1); ctx.fillStyle = '#1E1B4B'; ctx.fillRect(-600, -600, 2400, 3000);
  const base = 1180, X = [330, 750];
  const a = 63 * easeOut(clamp((lt - .6) / .7)), b = 20 * easeOut(clamp((lt - 2.8) / .5));
  [[a, '#b7f7c8', 'MIXED'], [b, '#ffb4b4', 'ONE KIND']].forEach(([v, col, lab], i) => { const h = 9 * v; rrect(ctx, X[i] - 140, base - h, 280, Math.max(h, 1), 18); fillStroke(ctx, col, 8); text(ctx, lab, X[i], base + 60, 48, '#fff', INK, 0); if (v > 0.5) bigNum(ctx, Math.round(v) + '%', X[i], base - h - 90, 110, 1, i ? FT.red : FT.yellow); });
  line(ctx, 120, base, 960, base, 8, '#fff');
  badge(ctx, '1 WEEK LATER', 540, 250, 60, FT.gold, -.03, 1);
}));
// H 16.75-19.85: pick the right method
SHOTS.push(mk(16.75, 19.85, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); ctx.fillStyle = '#6C4CF5'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  badge(ctx, 'PICK THE METHOD', 540, 290, 62, FT.yellow, -.03, 1);
  const k = Math.floor(lt / .5) % 4; shape(ctx, k, 540, 560, 1.6);
  text(ctx, '?', 800, 470, 140, '#fff', INK, 10);
  const pick = lt > 1.8; ['A', 'B', 'C'].forEach((l, i) => { const x = 290 + i * 250; rrect(ctx, x - 90, 760, 180, 130, 24); fillStroke(ctx, pick && i === 1 ? FT.green : '#fff', 8); text(ctx, l, x, 826, 72, INK, INK, 0); });
  if (pick) tick(ctx, 540, 700, 1.8, backOut(clamp((lt - 1.8) / .2)));
  S({ x: 540, y: 1620, s: 640, face: { eyes: pick ? 'happy' : 'normal', mouth: pick ? 'grin' : 'flat', look: [0, -.8] }, arms: { L: [.3, -.1], R: { ik: [.1, -.9] } } });
}));
// I 19.85-21.0: shuffle, don't stack (pattern interrupt)
SHOTS.push(mk(19.85, 21.0, 'cut', (ctx, lt, t) => {
  const sh = lt < .25 ? Math.sin(lt * 90) * 20 * (1 - lt / .25) : 0; const cam = { x: 540 + sh, y: 960, z: 1.06, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = '#16161c'; ctx.fillRect(-600, -600, 2400, 3000);
  const a1 = backOut(clamp(lt / .2)), a2 = backOut(clamp((lt - .55) / .2));
  badge(ctx, 'SHUFFLE.', 540, 600, 120, '#b7f7c8', -.04, a1);
  if (lt > .55) badge(ctx, "DON'T STACK.", 540, 900, 100, FT.red, .04, a2);
}));
// J 21.0-23.22: mix flash cards from different topics
SHOTS.push(mk(21.0, 23.22, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'MIX YOUR TOPICS', 540, 290, 62, FT.gold, -.03, 1);
  const labels = ['MATH', 'BIO', 'HISTORY', 'SPANISH'];
  for (let i = 0; i < 4; i++) { const ph = lt * 2.2 + i * Math.PI / 2; const x = 540 + Math.cos(ph) * 250, y = 680 + Math.sin(ph) * 120; card(ctx, x, y, 260, 180, Math.sin(ph) * .15, KCOL[i], labels[i]); }
  desk(ctx, 540, 1330, 900);
  S({ x: 480, y: 1580, s: 720, face: { eyes: 'happy', mouth: 'grin', look: [.2, -.6] }, arms: { L: [1.3, -.3], R: { ik: [.2, -.85] } } });
}));
// K 23.22-26.9: send to friend
SHOTS.push(mk(23.22, 26.9, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.05 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', .2); applyCam(ctx, cam, 1);
  ctx.save(); ctx.translate(540, 470); rrect(ctx, -440, -150, 880, 300, 30); fillStroke(ctx, '#fff', 8);
  text(ctx, 'send this to the friend', 0, -50, 64, INK, INK, 0); text(ctx, 'doing 50 of the same', 0, 50, 70, FT.purple, INK, 0); ctx.restore();
  S({ x: 330, y: 1600, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [.6, 0] }, arms: { L: [.3, -.1], R: [1.4, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 800, y: 1600, s: 600, face: { eyes: 'spiral', mouth: 'o', look: [-.6, 0], t } }));
  for (let i = 0; i < 5; i++) sheet(ctx, 820 + (i % 2 ? 6 : -6), 960 - i * 12, 160, 110, (i % 3 - 1) * .06, '', '#fff');
  phone(ctx, 560, 960, 150, .2 + Math.sin(t * 4) * .05, (sw, sh) => { ctx.fillStyle = '#6C4CF5'; ctx.fillRect(0, 0, sw, sh); text(ctx, '⚡', sw / 2, sh / 2, sw * .5, '#fff', INK, 0); });
  if (lt > 1.2) badge(ctx, 'Follow @flash_them_cards', 540, 1520, 50, FT.gold, .02, backOut(clamp((lt - 1.2) / .25)));
}));
