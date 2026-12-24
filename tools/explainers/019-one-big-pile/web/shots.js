// Flashyah explainer 019: "Splitting your flash cards into tiny piles? Bad news." (Kornell 2009)
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
function S(o) { const st = Object.assign({}, STUDENT, o); drawStick(CTX, st); if (st.hairOn !== false) hair(CTX, st.x, st.y, st.s, st.hairCol); }
const easeInOut = p => p * p * (3 - 2 * p);
let CTX = null;
const SHOTS = [];
function mk(start, end, tr, fn) { return { start, end, tr, draw(ctx, lt, t) { CTX = ctx; fn(ctx, lt, t); } }; }
const fill = (ctx, c) => { ctx.fillStyle = c; ctx.fillRect(-600, -600, 2400, 3000); };
const pop = (lt, at, d = .22) => lt < at ? 0 : backOut(clamp((lt - at) / d));
function paper(ctx, x, y, w, h, rot = 0, sc = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -w / 2 + 8, -h / 2 + 12, w, h, 16); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill(); rrect(ctx, -w / 2, -h / 2, w, h, 16); fillStroke(ctx, '#fffdf5', 8); ctx.restore(); }
function cross(ctx, x, y, r, a = 1, w = 18) { if (a <= 0) return; line(ctx, x - r * a, y - r * a, x + r * a, y + r * a, w, FT.red); line(ctx, x + r * a, y - r * a, x - r * a, y + r * a, w, FT.red); }
function check(ctx, x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * a, s * a); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-8, 24); ctx.lineTo(34, -26); ctx.lineWidth = 15; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = FT.green; ctx.stroke(); ctx.restore(); }
function testSheet(ctx, x, y, w, h, rot, wrong = 0, title = 'TEST') { paper(ctx, x, y, w, h, rot, 1); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, title, 0, -h / 2 + 62, 60, INK, INK, 0);
  for (let i = 0; i < 4; i++) { const yy = -h / 2 + 150 + i * (h - 190) / 4; line(ctx, -w / 2 + 50, yy, w / 2 - 130, yy, 8, '#c3c8d6'); line(ctx, -w / 2 + 50, yy + 28, w / 2 - 200, yy + 28, 8, '#dfe2ea'); if (wrong > i) cross(ctx, w / 2 - 70, yy + 12, 26, clamp((wrong - i) * 2), 12); } ctx.restore(); }
function brainShape(ctx, x, y, s, glow) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-300, 40); ctx.bezierCurveTo(-330, -180, -120, -300, 20, -250); ctx.bezierCurveTo(200, -320, 360, -150, 320, 20); ctx.bezierCurveTo(340, 160, 200, 230, 60, 190); ctx.bezierCurveTo(-60, 250, -300, 220, -300, 40); ctx.closePath(); fillStroke(ctx, '#ffb3c7', 10);
  for (const [a, b, c, d] of [[-220, -60, -80, -140], [-60, 20, 80, -110], [100, -40, 240, -120], [-200, 100, -40, 60], [60, 80, 220, 120]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 70, c, d); ctx.lineWidth = 8; ctx.strokeStyle = '#d9708f'; ctx.stroke(); }
  // hippocampus spot
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(20, 90, 4, 20, 90, 140); g.addColorStop(0, `rgba(255,214,10,${.9 * glow})`); g.addColorStop(1, 'rgba(255,214,10,0)'); ctx.fillStyle = g; ctx.fillRect(-160, -60, 360, 300); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-20, 60); ctx.bezierCurveTo(40, 40, 80, 90, 50, 130); ctx.bezierCurveTo(30, 160, -10, 140, 10, 110); fillStroke(ctx, mix('#9aa3b5', FT.yellow, glow), 7);
  ctx.restore(); }
function wordCard(ctx, x, y, w, str, bg = '#fff', rot = 0, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -w / 2 + 6, -56, w, 124, 18); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); rrect(ctx, -w / 2, -62, w, 124, 18); fillStroke(ctx, bg, 8); text(ctx, str, 0, 2, 64, INK, INK, 0); ctx.restore(); }
const bob = t => Math.abs(Math.sin(t * 7)) * -14;
// a stack of n flash cards seen from the front; (x, y) = centre of the bottom card
function pile(ctx, x, y, w, n, o = {}) { const h = w * .62, d = o.d || 13; ctx.save(); ctx.translate(x, y); ctx.scale(o.sc == null ? 1 : o.sc, o.sc == null ? 1 : o.sc); if (o.sc === 0) { ctx.restore(); return; }
  for (let i = 0; i < n; i++) { const top = i === n - 1; ctx.save(); ctx.translate(Math.sin(i * 2.7) * w * .02, -i * d); ctx.rotate(Math.sin(i * 1.9) * .012); rrect(ctx, -w / 2, -h / 2, w, h, w * .07); fillStroke(ctx, i % 2 ? '#fff' : '#efeaff', 6);
    if (top) { ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, w * .07); ctx.clip(); ctx.fillStyle = o.col || FT.purple; ctx.fillRect(-w / 2, -h / 2, w, h * .2); ctx.restore(); text(ctx, o.face || '?', 0, h * .1, h * .55, o.fc || FT.purple, INK, 0); } ctx.restore(); } ctx.restore(); }
function halo2(ctx, x, y, r) { if (r < 25) return; const g = ctx.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, "rgba(255,225,77,.9)"); g.addColorStop(1, "rgba(255,225,77,0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
const PCOL = [FT.purple, FT.red, FT.green, FT.blue];
function four(ctx, y, t = 0, sc = () => 1, w = 185) { [195, 425, 655, 885].forEach((x, i) => pile(ctx, x, y + Math.sin(t * 4 + i) * 5, w, 5, { col: PCOL[i], fc: PCOL[i], sc: sc(i) })); }
function shovel(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); line(ctx, 0, -230, 0, 20, 34, INK); line(ctx, 0, -230, 0, 20, 18, '#b0703a'); line(ctx, -45, -235, 45, -235, 34, INK); line(ctx, -45, -235, 45, -235, 18, '#b0703a'); ctx.beginPath(); ctx.moveTo(-62, 10); ctx.lineTo(62, 10); ctx.quadraticCurveTo(66, 120, 0, 165); ctx.quadraticCurveTo(-66, 120, -62, 10); ctx.closePath(); fillStroke(ctx, '#c3c8d6', 8); ctx.restore(); }

// A hook
SHOTS.push(mk(0, 1.6, 'cut', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.07 - lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'TINY PILES BACKFIRE', 540, 330, 72, FT.gold, -.03, 1); four(ctx, 720, t * 2, i => 1 + .08 * Math.max(0, Math.sin(t * 9 - i * 1.2)));
  S({ x: 540, y: 1640 + bob(t), s: 620, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [1.4 + Math.sin(t * 9) * .15, -.3], R: [1.4 - Math.sin(t * 9) * .15, -.3] } });
}));
SHOTS.push(mk(1.6, 3.05, 'whip', (ctx, lt, t) => {
  const hit = lt > .72; const sh = hit && lt < .95 ? Math.sin(lt * 90) * 14 : 0; const cam = { x: 540 + sh, y: 1000, z: 1.04 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, hit ? '#ff8d7a' : '#cdbcff'); applyCam(ctx, cam, 1);
  four(ctx, 720, t); if (hit) { badge(ctx, 'BAD NEWS', 540, 340, 96, '#ffb4b4', -.03, pop(lt, .72)); cross(ctx, 540, 690, 210, pop(lt, .76), 46); }
  S({ x: 540, y: 1640, s: 620, face: { eyes: hit ? 'wide' : 'normal', mouth: hit ? 'o' : 'smile', look: [0, -.8], t }, arms: hit ? { L: { ik: [-.2, -.7] }, R: { ik: [.2, -.7] } } : { L: [.4, -.2], R: [.4, -.2] } });
}));
// B experiment
SHOTS.push(mk(3.05, 5.7, 'whip', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 6, y: 1000, z: 1.02 + lt * .02 + .05 * easeInOut(clamp((lt - 1.5) / .3)), r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE EXPERIMENT', 540, 325, 64, FT.gold, -.03, 1);
  [['abate', 300, 510], ['candid', 760, 540], ['lucid', 280, 700], ['novel', 790, 730]].forEach(([w, x, y], i) => wordCard(ctx, x, y + Math.sin(t * 4 + i) * 8, 330, w, ['#ffc4d0', '#bfe0ff', '#ffe14d', '#b7f7c8'][i], (i % 2 ? 1 : -1) * .05, pop(lt, .8 + i * .16)));
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st], i) => S(Object.assign({}, st, { x, y: 1630, s: 540, hairCol: ['#3b2417', '#a3541f', '#16161c'][i], face: { eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t }, arms: { L: [.4, -.1], R: { ik: [.08, -.6] } } })));
}));
// C the two ways
SHOTS.push(mk(5.7, 7.4, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd0e0'); applyCam(ctx, cam, 1);
  badge(ctx, '1. FOUR SMALL PILES', 540, 325, 64, '#ffc4d0', -.03, 1); four(ctx, 720, t, i => pop(lt, .3 + i * .16)); [195, 425, 655, 885].forEach((x, i) => badge(ctx, '5', x, 870, 56, '#fff', 0, pop(lt, 1.1 + i * .06)));
  S(Object.assign({}, STUDENT2, { x: 540, y: 1640, s: 580, hairCol: '#a3541f', face: { eyes: 'happy', mouth: 'grin', look: [Math.sin(t * 4) * .5, -.8], t }, arms: { L: [.7, -.4], R: [.7, -.4] } }));
}));
SHOTS.push(mk(7.4, 9.32, 'whip', (ctx, lt, t) => {
  const n = Math.max(1, Math.round(20 * easeOut(clamp((lt - .3) / 1.2)))); const cam = { x: 540, y: 1000, z: 1.02 + lt * .035, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#bfe6ff'); applyCam(ctx, cam, 1);
  badge(ctx, '2. ONE BIG PILE', 540, 325, 72, '#bfe0ff', .03, 1); pile(ctx, 390, 860, 390, n, { d: 13 }); bigNum(ctx, '' + n, 815, 680, 250, lt > 1.5 ? 1.1 : 1);
  S({ x: 540, y: 1650, s: 560, face: { eyes: 'wide', mouth: 'o', look: [-.5, -.9], t }, arms: { L: [.8, -.4], R: [.8, -.4] } });
}));
// D scores
SHOTS.push(mk(9.32, 12.1, 'whip', (ctx, lt, t) => {
  const v = 36 * easeInOut(clamp((lt - 1.1) / .75)); const cam = { x: 540, y: 960, z: 1.01 + lt * .025, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'THE NEXT DAY', 540, 325, 72, FT.gold, -.03, 1); [390, 490, 590, 690].forEach((x, i) => pile(ctx, x, 560, 86, 5, { d: 6, col: PCOL[i], fc: PCOL[i], sc: pop(lt, .6 + i * .08) })); if (lt > .95) { bigNum(ctx, Math.round(v) + '%', 540, 850, 300, lt > 1.85 ? 1.08 : 1, '#ffb4b4'); text(ctx, 'words remembered', 540, 1080, 62, '#fff', INK, 8); }
  else clock(ctx, 540, 860, 150, 9 + lt * 12, lt * 700);
}));
SHOTS.push(mk(12.1, 13.62, 'cut', (ctx, lt, t) => {
  const v = 49 * easeInOut(clamp((lt - .45) / .75)); const sh = lt > 1.2 && lt < 1.42 ? Math.sin(lt * 90) * 14 : 0; const cam = { x: 540 + sh, y: 960, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#15803d');
  badge(ctx, 'THE BIG PILE?', 540, 325, 72, '#b7f7c8', .03, 1); pile(ctx, 540, 640, 230, 20, { d: 8 }); bigNum(ctx, Math.round(v) + '%', 540, 900, 320, lt > 1.2 ? 1.12 : 1); text(ctx, 'small piles: 36%', 540, 1125, 62, '#fff', INK, 8);
}));
// E weird part
SHOTS.push(mk(13.62, 14.92, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.1 + lt * .12, r: Math.sin(t * 3) * .02 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'WEIRD PART', 540, 380, 88, FT.gold, -.03, 1); [[250, 640, 170], [830, 640, 170], [540, 590, 220]].forEach(([x, y, s], i) => bigNum(ctx, '?', x, y + Math.sin(t * 6 + i) * 14, s, pop(lt, .1 + i * .12)));
  S({ x: 540, y: 1640, s: 680, face: { eyes: 'squint', mouth: 'flat', look: [Math.sin(t * 5) * .5, 0], t }, arms: { L: [.3, -.1], R: { ik: [.08, -.62] } } });
}));
SHOTS.push(mk(14.92, 17.15, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.01 + lt * .03 + .05 * easeInOut(clamp((lt - 1.1) / .3)), r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  bubble(ctx, 540, 590, 830, 430, 540, 1010); text(ctx, 'small piles', 540, 470, 70, INK, INK, 0); [330, 470, 610, 750].forEach((x, i) => pile(ctx, x, 635, 115, 5, { d: 7, col: PCOL[i], fc: PCOL[i], sc: pop(lt, .8 + i * .08) })); text(ctx, 'work better!', 540, 735, 58, FT.purple, INK, 0);
  if (lt > 1.7) cross(ctx, 865, 480, 64, pop(lt, 1.7), 24);
  [[210, STUDENT], [540, STUDENT2], [870, STUDENT3]].forEach(([x, st], i) => S(Object.assign({}, st, { x, y: 1640 + bob(t + i * .3), s: 540, hairCol: ['#3b2417', '#a3541f', '#16161c'][i], face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [.5, -.2], R: [1.5, -.2] } })));
}));
// F why
SHOTS.push(mk(17.15, 18.68, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe08a'); applyCam(ctx, cam, 1);
  badge(ctx, 'FEELS EASY', 540, 330, 88, '#b7f7c8', -.03, pop(lt, .6)); pile(ctx, 540, 760, 360, 5, { d: 16 });
  S({ x: 540, y: 1640, s: 620, face: { eyes: 'half', mouth: 'smile', look: [0, -.3], t }, arms: { L: { ik: [-.2, -.72] }, R: { ik: [.2, -.72] } } });
}));
SHOTS.push(mk(18.68, 20.02, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe08a'); applyCam(ctx, cam, 1);
  badge(ctx, 'JUST SAW IT', 540, 330, 84, '#ffb4b4', .03, 1); const k = (lt * 1.5) % 1; flashCard(ctx, 540, 730, 700, 480, Math.sin(t * 3) * .02, easeInOut(clamp((k - .25) / .3)) , 'What does candid mean?', 'Honest'); 
  text(ctx, 'seen seconds ago', 540, 1070, 66, '#fff', INK, 14);
}));
SHOTS.push(mk(20.02, 21.4, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#bfe6ff'); applyCam(ctx, cam, 1);
  badge(ctx, 'MAKES YOU WAIT', 540, 325, 76, '#bfe0ff', -.03, 1); pile(ctx, 330, 870, 340, 20, { d: 15 }); clock(ctx, 790, 680, 170, 3 + lt * 1.2, lt * 72);
  S({ x: 620, y: 1650, s: 560, face: { eyes: 'normal', mouth: 'flat', look: [.6, -.9], t }, arms: { L: [.3, -.1], R: { ik: [.08, -.6] } } });
}));
SHOTS.push(mk(21.4, 22.7, 'cut', (ctx, lt, t) => {
  const dig = Math.abs(Math.sin(lt * 6)); const cam = { x: 540, y: 960, z: 1.04 + lt * .06, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'YOUR BRAIN DIGS', 540, 325, 76, FT.gold, .03, 1); brainShape(ctx, 540, 830, 1.35, 0); circle(ctx, 572, 960, 84); ctx.fillStyle = '#ffb3c7'; ctx.fill();
  const g = clamp((lt - .6) / .4); if (g > 0) { halo2(ctx, 430, 880, 200 * g); } wordCard(ctx, 430, lerp(960, 860, easeOut(g)), 300, 'honest', '#ffe14d', -.05, pop(lt, .6)); shovel(ctx, 730, 720 + dig * 70, .35 - dig * .25);
}));
// G punch
SHOTS.push(mk(22.7, 24.06, 'cut', (ctx, lt, t) => {
  const n = lt > .64 ? lt - .64 : lt; const sh = n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0; const cam = { x: 540 + sh, y: 900, z: 1.04 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#16161c');
  badge(ctx, 'BIG PILE.', 540, 600, 130, '#bfe0ff', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > .64) badge(ctx, 'BIG SCORE.', 540, 900, 134, '#b7f7c8', .03, pop(lt, .64, .16));
}));
// H fix
SHOTS.push(mk(24.06, 25.18, 'whip', (ctx, lt, t) => {
  const p = easeInOut(clamp((lt - .4) / .4)); const cam = { x: 540, y: 1000, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#bfe6ff', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'STOP SPLITTING', 540, 325, 78, '#ffb4b4', -.03, 1);
  if (p < 1) [195, 425, 655, 885].forEach((x, i) => pile(ctx, lerp(x, 540, p), 800 - i * 65 * p, lerp(185, 320, p), 5, { col: PCOL[i], fc: PCOL[i] })); else pile(ctx, 540, 800, 320, 20, { d: 13 });
  S({ x: 540, y: 1640, s: 580, face: { eyes: 'happy', mouth: 'smile', look: [0, -.8], t }, arms: { L: [lerp(1.4, .5, p), -.5], R: [lerp(1.4, .5, p), -.5] } });
}));
SHOTS.push(mk(25.18, 26.4, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#d8f8e0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'SHUFFLE + FLIP', 540, 325, 78, '#b7f7c8', .03, 1);
  if (lt < .66) for (let i = 0; i < 9; i++) { const a = t * 9 + i * .7; pile(ctx, 540 + Math.sin(a) * 260, 700 + Math.cos(a) * 110, 260, 1, { col: PCOL[i % 4], fc: PCOL[i % 4] }); }
  else flashCard(ctx, 540, 690, 660, 440, 0, easeInOut(clamp((lt - .78) / .28)), 'What does lucid mean?', 'Clear');
  S({ x: 540, y: 1640, s: 580, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [1.0, -.5], R: [1.0, -.5] } });
}));
// I send
SHOTS.push(mk(26.4, 29.4, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend', 540, 385, 60, INK, INK, 0); text(ctx, 'with the tiny piles', 540, 490, 70, FT.purple, INK, 0);
  [600, 720, 840, 950].forEach((x, i) => pile(ctx, x, 780 + Math.sin(t * 4 + i) * 4, 100, 5, { d: 7, col: PCOL[i], fc: PCOL[i] })); pile(ctx, 270, 840, 210, 20, { d: 8 });
  S({ x: 270, y: 1610, s: 560, face: { eyes: 'half', mouth: 'smile', look: [.8, -.2], t }, arms: { L: [.3, -.1], R: [.6, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 790, y: 1610, s: 560, hairCol: '#a3541f', face: { eyes: 'wide', mouth: 'wobble', look: [-.6, 0], t }, arms: { L: [.8, -.5], R: [.8, -.5] } }));
  if (lt > 1.2) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.2));
}));
