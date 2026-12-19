// Flash Them explainer: "What if rereading your notes is the worst way to study?"
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const kid = (o) => { drawStick(ctx_, o); };
let ctx_ = null;
function S(o) { const st = Object.assign({}, STUDENT, o); drawStick(CTX, st); if (st.hairOn !== false) hair(CTX, st.x, st.y, st.s, st.hairCol); }
let CTX = null;
const SHOTS = [];
function mk(start, end, tr, fn) { return { start, end, tr, draw(ctx, lt, t) { CTX = ctx; fn(ctx, lt, t); } }; }

// A 0-3.5: hook, reading the same notes 5 times
SHOTS.push(mk(0, 3.5, 'whip', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.05 + lt * .05, r: 0 };
  applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', .15); applyCam(ctx, cam, 1);
  desk(ctx, 540, 1330, 900);
  const n = Math.min(5, 1 + Math.floor(lt / .45));
  for (let i = 0; i < 5; i++) book(ctx, 180, 1300 - i * 46, 190, 44, ['#e0392f', '#2f63c9', '#3fa35b', '#f2b52a', '#7a4bc4'][i], (i % 2 ? .04 : -.03));
  S({ x: 560, y: 1560, s: 760, face: { eyes: lt > 2.3 ? 'spiral' : 'normal', mouth: lt > 2.3 ? 'o' : 'flat', look: [0, .6], t }, arms: { L: { ik: [-.16, -.42] }, R: { ik: [.16, -.42] } } });
  openBook(ctx, 560, 1250, 1, (lt * 2.2) % 1, t);
  badge(ctx, "YOU'RE STUDYING WRONG", 540, 300, 62, FT.gold, -.03, 1);
  const pop = backOut(clamp((lt - (n - 1) * .45) / .2));
  bigNum(ctx, '×' + n, 840, 620, 230, .7 + .3 * pop);
  if (lt > 2.3) { burst(ctx, 300, 640, 110 * backOut(clamp((lt - 2.3) / .2)), 11, FT.red); text(ctx, 'WORST?', 300, 640, 54, '#fff', INK, 10); }
}));
// B 3.5-5.6: night before, exam tomorrow
SHOTS.push(mk(3.5, 5.6, 'whip', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0] - lt * 20, y: 960 + hh[1], z: 1 + lt * .04, r: 0 };
  applyCam(ctx, cam, .3); roomBG(ctx, '#ffd9a0', '#c98a52', .85); windowNight(ctx, 120, 300, 380, 420, t);
  clock(ctx, 820, 470, 150, 11, kf(lt, [[0, 40], [2, 58]]));
  applyCam(ctx, cam, 1); lamp(ctx, 140, 1010, 1.1, 1); desk(ctx, 540, 1330, 940);
  ctx.save(); ctx.translate(820, 860); ctx.rotate(.06); rrect(ctx, -170, -120, 340, 240, 14); fillStroke(ctx, '#fff', 7); ctx.fillStyle = FT.red; ctx.fillRect(-170, -120, 340, 64); text(ctx, 'FRIDAY', 0, -88, 40, '#fff', INK, 0); text(ctx, 'EXAM', 0, 10, 70, INK, INK, 0); text(ctx, 'tomorrow!', 0, 80, 40, FT.red, INK, 0); ctx.restore();
  S({ x: 460, y: 1600, s: 820, face: { eyes: 'wide', mouth: 'teeth', look: [.7, -.3] }, arms: { L: [2.5, .3], R: [2.5, .3] } });
  sweat(ctx, 640, 900, 1.2, 1);
}));
// C 5.6-8.2: rereading, it feels familiar
SHOTS.push(mk(5.6, 8.2, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1100, z: 1.25 + lt * .06, r: 0 };
  applyCam(ctx, cam, .3); roomBG(ctx, '#ffd9a0', '#c98a52', .85); applyCam(ctx, cam, 1); lamp(ctx, 100, 980, 1, 1); desk(ctx, 540, 1330, 940);
  S({ x: 540, y: 1580, s: 760, face: { eyes: lt > 1.9 ? 'happy' : 'half', mouth: lt > 1.9 ? 'smirk' : 'flat', look: [0, .7] }, arms: { L: { ik: [-.16, -.42] }, R: { ik: [.16, -.42] } } });
  openBook(ctx, 540, 1260, 1.05, (lt * 3) % 1, t, clamp(lt / 1.5));
  if (lt > 1.9) { const a = backOut(clamp((lt - 1.9) / .25)); badge(ctx, '✓ feels familiar', 540, 640, 62, '#b7f7c8', .03, a); }
}));
// D 8.2-10.9: but familiar is not remembering
SHOTS.push(mk(8.2, 10.9, 'whip', (ctx, lt, t) => {
  const sh = lt < .3 ? Math.sin(lt * 90) * 18 * (1 - lt / .3) : 0; const cam = { x: 540 + sh, y: 980, z: 1.1, r: 0 };
  applyCam(ctx, cam, .2); ctx.fillStyle = '#3b3f73'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  bubble(ctx, 560, 560, 720, 520, 470, 1000);
  ctx.save(); ctx.filter = `blur(${8 + 4 * Math.sin(t * 3)}px)`; openBook(ctx, 560, 520, .9, 0, t); ctx.restore();
  for (let i = 0; i < 3; i++) text(ctx, '?', 330 + i * 230, 380 + Math.sin(t * 4 + i) * 20, 110, FT.yellow, INK, 12);
  S({ x: 440, y: 1820, s: 700, face: { eyes: 'squint', mouth: 'frown', look: [.6, -.6] }, arms: { L: [.3, -.1], R: { ik: [.12, -.8] } } });
  if (lt > .6) badge(ctx, 'familiar ≠ remembered', 540, 930, 52, '#ffd0d0', -.02, backOut(clamp((lt - .6) / .25)));
}));
// E 10.9-15.3: forgetting curve
SHOTS.push(mk(10.9, 15.3, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1 + lt * .02, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = '#f3f2ef'; ctx.fillRect(-600, -600, 2400, 3000);
  ctx.strokeStyle = 'rgba(0,0,0,.06)'; ctx.lineWidth = 2; for (let i = -540; i < 1700; i += 90) { line(ctx, i, -600, i, 2600, 2, 'rgba(0,0,0,.06)'); line(ctx, -600, i, 1700, i, 2, 'rgba(0,0,0,.06)'); }
  badge(ctx, 'THE FORGETTING CURVE', 540, 300, 56, FT.gold, -.02, 1);
  const X0 = 150, Y0 = 1180, GW = 800, GH = 620; line(ctx, X0, Y0, X0 + GW, Y0, 8); line(ctx, X0, Y0, X0, Y0 - GH, 8);
  text(ctx, '100%', X0 - 10, Y0 - GH, 40, INK, INK, 0, 'Poppins', 700, 'right'); text(ctx, 'day 1', X0 + GW * .45, Y0 + 50, 40, INK, INK, 0);
  const p = clamp((lt - .4) / 3.4); const f = x => Math.exp(-x * 3.2) * .62 + .3; const pts = [];
  for (let i = 0; i <= 60 * p; i++) { const x = i / 60; pts.push([X0 + x * GW, Y0 - GH * (x < .02 ? 1 : f(x) + (1 - f(0)) * Math.max(0, 1 - x * 50))]); }
  if (pts.length > 1) { ctx.beginPath(); ctx.moveTo(...pts[0]); pts.forEach(q => ctx.lineTo(...q)); ctx.lineWidth = 14; ctx.strokeStyle = FT.red; ctx.lineCap = 'round'; ctx.stroke(); const tip = pts[pts.length - 1]; circle(ctx, tip[0], tip[1], 20); fillStroke(ctx, FT.red, 6);
    const v = Math.round(100 * (pts.length > 2 ? (Y0 - tip[1]) / GH : 1)); bigNum(ctx, v + '%', 760, 640, 170, 1, FT.yellow); }
  if (lt > 3.4) badge(ctx, 'more than half, gone', 540, 450, 54, '#ffd0d0', .02, backOut(clamp((lt - 3.4) / .25)));
  S({ x: 900, y: 1760, s: 420, face: { eyes: 'wide', mouth: 'o', look: [-.7, -.6] } });
}));
// F 15.3-19.4: experiment group 1 rereads 4x
SHOTS.push(mk(15.3, 19.4, 'cut', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 10, y: 1000, z: 1.02 + lt * .03, r: 0 };
  applyCam(ctx, cam, .2); roomBG(ctx, '#cfe8ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE EXPERIMENT', 540, 300, 64, FT.gold, -.03, 1);
  badge(ctx, 'GROUP A: READ ×4', 540, 470, 54, '#ffd0d0', .02, backOut(clamp((lt - 1.4) / .25)));
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st], i) => {
    S(Object.assign({}, st, { x, y: 1500, s: 520, face: { eyes: 'half', mouth: 'flat', look: [0, .8], blink: (t * 1.3 + i) % 3 < .12 ? 1 : 0 }, arms: { L: { ik: [-.14, -.42] }, R: { ik: [.14, -.42] } } }));
    openBook(ctx, x, 1290, .5, ((lt + i * .3) * 1.6) % 1, t);
  });
  const n = Math.min(4, 1 + Math.floor(clamp(lt - 2.2) * 4 / 1.2)); if (lt > 2.2) bigNum(ctx, '×' + n, 540, 760, 200, 1);
}));
// G 19.4-22.7: group 2 reads once, tests 3x
SHOTS.push(mk(19.4, 22.7, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .03, r: 0 };
  applyCam(ctx, cam, .2); roomBG(ctx, '#d9f7e2', '#9fcdaf', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'GROUP B: READ ×1, TEST ×3', 540, 300, 50, '#b7f7c8', -.02, 1);
  [[230, STUDENT3], [540, STUDENT], [850, STUDENT2]].forEach(([x, st], i) => {
    S(Object.assign({}, st, { x, y: 1500, s: 520, face: { eyes: lt > 1.6 ? 'happy' : 'normal', mouth: lt > 1.6 ? 'grin' : 'smile', look: [0, -.4] }, arms: { L: [.3, -.1], R: { ik: [.2, -.85] } } }));
    flashCard(ctx, x + 60, 860 + Math.sin(t * 3 + i) * 10, 200, 140, .1, clamp((lt - 1.2 - i * .25) / .3), '?', '✓');
  });
  for (let k = 0; k < 3; k++) if (lt > 1.4 + k * .45) { const a = backOut(clamp((lt - 1.4 - k * .45) / .2)); ctx.save(); ctx.translate(330 + k * 210, 640); ctx.scale(a, a); circle(ctx, 0, 0, 70); fillStroke(ctx, FT.green, 8); text(ctx, '✓', 0, 4, 80, '#fff', INK, 0); ctx.restore(); }
}));
// H 22.7-25.8: a week later, readers 40%
function bars(ctx, lt, a, b, showB) {
  const base = 1150; const X = [330, 750];
  [[a, '#ffb4b4', 'READ ×4', FT.red], [b, '#b7f7c8', 'TESTED', FT.green]].forEach(([v, col, lab, dk], i) => { if (i === 1 && !showB) return;
    const h = 7 * v; rrect(ctx, X[i] - 140, base - h, 280, h, 18); fillStroke(ctx, col, 8); text(ctx, Math.round(v) + '%', X[i], base - h - 80, 100, dk, INK, 10); text(ctx, lab, X[i], base + 60, 48, INK, INK, 0); });
  line(ctx, 120, base, 960, base, 8);
}
SHOTS.push(mk(22.7, 25.8, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.04, r: 0 }; applyCam(ctx, cam, 1); ctx.fillStyle = '#f3f2ef'; ctx.fillRect(-600, -600, 2400, 3000);
  const fl = clamp(lt / .5); ctx.save(); ctx.translate(540, 330); rrect(ctx, -200, -110, 400, 220, 16); fillStroke(ctx, '#fff', 7); ctx.fillStyle = FT.red; ctx.fillRect(-200, -110, 400, 60); text(ctx, '1 WEEK LATER', 0, 30, 54, INK, INK, 0); ctx.restore();
  bars(ctx, lt, 40 * easeOut(clamp((lt - 1.4) / 1)), 0, false);
}));
// I 25.8-28.3: testers 61%
SHOTS.push(mk(25.8, 28.3, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.04 + lt * .04, r: 0 }; applyCam(ctx, cam, 1); ctx.fillStyle = '#f3f2ef'; ctx.fillRect(-600, -600, 2400, 3000);
  bars(ctx, lt, 40, 61 * easeOut(clamp((lt - 1) / 1)), true);
  if (lt > 1.9) { const a = backOut(clamp((lt - 1.9) / .25)); burst(ctx, 860, 420, 130 * a, 12, FT.yellow); text(ctx, 'WIN', 860, 422, 70 * a, INK, INK, 0); for (let i = 0; i < 16; i++) { const R = rng(i + 9); ctx.fillStyle = ['#ef4444', '#3b82f6', '#22c55e', '#FFD60A'][i % 4]; ctx.fillRect(200 + R() * 700, 200 + ((lt - 1.9) * 500 + R() * 300) % 900, 18, 30); } }
  badge(ctx, 'RESULTS', 540, 300, 64, FT.gold, -.03, 1);
}));
// J 28.3-31.1: pulling the answer out makes it stick
SHOTS.push(mk(28.3, 31.1, 'whip', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 900 + hh[1], z: 1.1 + lt * .04, r: 0 };
  applyCam(ctx, cam, .2); ctx.fillStyle = '#6C4CF5'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  const pull = kf(lt, [[.3, 0], [1.6, 1, backOut]]);
  S({ x: 540, y: 2300, s: 1600, face: { eyes: lt > 1.6 ? 'happy' : 'squint', mouth: lt > 1.6 ? 'grin' : 'teeth', look: [0, -.8] }, arms: { L: [.2, 0], R: [.2, 0] } });
  flashCard(ctx, 540, lerp(1050, 560, pull), 420, 280, Math.sin(t * 2) * .05, clamp((lt - 1.7) / .3), 'answer?', 'GOT IT ✓', FT.purple);
  if (lt > 1.9) { const a = backOut(clamp((lt - 1.9) / .2)); burst(ctx, 820, 380, 120 * a, 11, FT.yellow); text(ctx, 'STICK!', 820, 382, 46 * a, INK, INK, 0); }
}));
// K 31.1-34.0: flash cards, flip guess check
SHOTS.push(mk(31.1, 34.0, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); ctx.fillStyle = '#1E1B4B'; ctx.fillRect(-600, -600, 2400, 3000);
  for (let i = 0; i < 60; i++) { const px = i / 59 * W; circle(ctx, px, 220 + Math.sin(px * .01 + t * 2) * 40, 4); ctx.fillStyle = `rgba(255,176,32,${.3 + .4 * Math.abs(Math.sin(i + t * 3))})`; ctx.fill(); }
  applyCam(ctx, cam, 1);
  phone(ctx, 540, 900, 500, -.04 + .02 * Math.sin(t), (sw, sh) => { ctx.fillStyle = '#F4F3FB'; ctx.fillRect(0, 0, sw, sh); text(ctx, 'Flash Them', sw / 2, sw * .2, sw * .08, INK, INK, 0);
    flashCard(ctx, sw / 2, sh * .45, sw * .82, sw * .95, 0, clamp((lt - 1.5) / .35), 'How many hearts does an octopus have?', '3 hearts ❤️', FT.purple);
    const L = [['Again', FT.red], ['Good', FT.green], ['Easy', FT.blue]]; if (lt > 2.2) L.forEach(([n, c], i) => { rrect(ctx, sw * .08 + i * sw * .29, sh * .8, sw * .26, sw * .12, 14); fillStroke(ctx, c, 5); text(ctx, n, sw * .21 + i * sw * .29, sh * .8 + sw * .06, sw * .05, '#fff', INK, 0); }); });
  ['FLIP', 'GUESS', 'CHECK'].forEach((w, i) => { const at = [1.6, 2.0, 2.4][i] - .4; if (lt > at) badge(ctx, w, [230, 540, 850][i], 1560, 56, [FT.yellow, FT.gold, '#b7f7c8'][i], [-.06, .03, -.03][i], backOut(clamp((lt - at) / .2))); });
}));
// L 34.0-37.6: stop rereading, start testing
SHOTS.push(mk(34.0, 37.6, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.05 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  ctx.save(); ctx.translate(540, 520); rrect(ctx, -440, -170, 880, 340, 30); fillStroke(ctx, '#fff', 8);
  text(ctx, 'stop rereading', 0, -60, 84, lt > .3 ? '#9aa3b5' : INK, INK, 0); if (lt > .5) line(ctx, -330, -60, lerp(-330, 330, clamp((lt - .5) / .3)), -60, 12, FT.red);
  if (lt > 1.2) { const a = backOut(clamp((lt - 1.2) / .25)); ctx.save(); ctx.translate(0, 70); ctx.scale(a, a); ctx.font = '700 92px Poppins'; const w = ctx.measureText('start testing').width + 40; rrect(ctx, -w / 2, -58, w, 116, 16); fillStroke(ctx, FT.yellow, 7); text(ctx, 'start testing', 0, 4, 92, INK, INK, 0); ctx.restore(); }
  ctx.restore();
  S({ x: 540, y: 1660, s: 620, face: { eyes: 'happy', mouth: 'grin', look: [0, 0] }, arms: { L: [.9, -2.2], R: [2.6, .25] } });
  if (lt > 2.1) badge(ctx, 'Follow @flash_them_cards', 540, 1520, 50, '#fff', .02, backOut(clamp((lt - 2.1) / .25)));
}));
