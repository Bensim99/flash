// Flashyah explainer 018: "Your study playlist has a problem. The lyrics." (Perham & Currie 2014)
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
function headphones(ctx, x, y, s, col = FT.purple) { ctx.save(); ctx.translate(x, y - .69 * s); ctx.beginPath(); ctx.arc(0, 0, .215 * s, Math.PI * 1.02, Math.PI * 1.98); ctx.lineWidth = .062 * s; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = .036 * s; ctx.strokeStyle = col; ctx.stroke();
  for (const d of [-1, 1]) { rrect(ctx, d * .21 * s - .045 * s, -.06 * s, .09 * s, .16 * s, .04 * s); fillStroke(ctx, col, 7); } ctx.restore(); }
function wordCard(ctx, x, y, w, str, bg = '#fff', rot = 0, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -w / 2 + 6, -56, w, 124, 18); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); rrect(ctx, -w / 2, -62, w, 124, 18); fillStroke(ctx, bg, 8); text(ctx, str, 0, 2, 64, INK, INK, 0); ctx.restore(); }
function note(ctx, x, y, s, col = FT.yellow, r = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); for (const [w, c] of [[22, INK], [10, col]]) { line(ctx, 22, 0, 22, -90, w, c); line(ctx, 22, -90, 62, -62, w, c); } ctx.beginPath(); ctx.ellipse(0, 4, 28, 21, -.3, 0, TAU); fillStroke(ctx, col, 7); ctx.restore(); }
function notes(ctx, x, y, t, col, n = 4, w = 200) { for (let i = 0; i < n; i++) { const p = (t * .7 + i / n) % 1; ctx.save(); ctx.globalAlpha = Math.min(1, (1 - p) * 2.5); note(ctx, x + Math.sin(i * 2.4) * w, y - p * 260, .9, col, Math.sin(t * 5 + i) * .25); ctx.restore(); } }
function lyric(ctx, x, y, str, rot = 0, sc = 1, bg = '#ffc4d0') { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = '700 54px Poppins'; const w = ctx.measureText(str).width + 60; rrect(ctx, -w / 2, -46, w, 92, 40); fillStroke(ctx, bg, 7); text(ctx, str, 0, 2, 54, INK, INK, 0); ctx.restore(); }
// 0-100 "how distracting" meter
function meter(ctx, y, label, v, col, big = 0) { badge(ctx, label, 540, y - 95, 48, '#fff', 0, 1); rrect(ctx, 130, y - 45, 820, 90, 45); fillStroke(ctx, '#3a3672', 8); if (v > 0) { rrect(ctx, 130, y - 45, Math.max(92, 820 * v / 100), 90, 45); fillStroke(ctx, col, 8); } }
function HP(o, col) { S(o); headphones(CTX, o.x, o.y, o.s, col); }
function halo(ctx, x, y, r, t) { const g = ctx.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
const bob = t => Math.abs(Math.sin(t * 7)) * -14;

// A hook
SHOTS.push(mk(0, 1.22, 'cut', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.08 - lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'LOSE THE LYRICS', 540, 330, 82, FT.gold, -.03, 1);
  [['ooh baby', 275, 560], ['la la la', 800, 520], ['yeah yeah', 800, 790], ['one more time', 325, 770]].forEach(([w, x, y], i) => lyric(ctx, x + Math.sin(t * 6 + i) * 10, y + Math.cos(t * 5 + i * 2) * 12, w, Math.sin(t * 4 + i) * .06, 1, ['#ffc4d0', '#bfe0ff', '#ffe14d', '#b7f7c8'][i]));
  HP({ x: 540, y: 1650 + bob(t), s: 620, face: { eyes: 'happy', mouth: Math.sin(t * 20) > 0 ? 'o' : 'grin', look: [0, 0], t }, arms: { L: [.7, -.4], R: [.7, -.4] } }, FT.purple);
}));
SHOTS.push(mk(1.22, 2.52, 'whip', (ctx, lt, t) => {
  const hit = lt > .62; const sh = hit && lt < .85 ? Math.sin(lt * 90) * 12 : 0; const cam = { x: 540 + sh, y: 960, z: 1.04 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'THE PROBLEM', 540, 330, 74, '#ffb4b4', -.03, 1);
  rrect(ctx, 200, 430, 680, 740, 50); fillStroke(ctx, '#1E1B4B', 10); text(ctx, 'study playlist', 540, 505, 56, '#fff', INK, 0);
  ['ooh baby', 'la la la', 'one more time'].forEach((w, i) => { rrect(ctx, 250, 570 + i * 150, 580, 118, 24); fillStroke(ctx, ['#ffc4d0', '#bfe0ff', '#ffe14d'][i], 7); text(ctx, w, 540, 631 + i * 150, 58, INK, INK, 0); });
  const p = (t * .5) % 1; line(ctx, 270, 1080, 810, 1080, 14, '#5b56a0'); line(ctx, 270, 1080, 270 + 540 * p, 1080, 14, FT.yellow);
  if (hit) cross(ctx, 540, 780, 230, pop(lt, .62), 46);
}));
// B experiment
SHOTS.push(mk(2.52, 4.78, 'whip', (ctx, lt, t) => {
  const z2 = .05 * easeInOut(clamp((lt - 1.2) / .3)); const cam = { x: 540 + lt * 8, y: 1000, z: 1.02 + lt * .02 + z2, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE EXPERIMENT', 540, 320, 64, FT.gold, -.03, 1);
  [230, 540, 850].forEach((x, i) => { const p = pop(lt, 1.0 + i * .18); if (p > 0) { ctx.save(); ctx.translate(x, 680); ctx.scale(p * .74, p * .74); testSheet(ctx, 0, 0, 370, 470, (i - 1) * .04, 0, 'READING'); ctx.restore(); } });
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st], i) => HP(Object.assign({}, st, { x, y: 1620, s: 560, hairCol: ['#3b2417', '#a3541f', '#16161c'][i], face: { eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t } }), ['#9aa3b5', FT.purple, FT.red][i]));
}));
// C three sounds
SHOTS.push(mk(4.78, 5.56, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.04 + lt * .06, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#bfe6ff'); applyCam(ctx, cam, 1);
  badge(ctx, '1. QUIET', 540, 330, 84, '#fff', -.03, 1); halo(ctx, 540, 1150, 520, t); text(ctx, 'shhh...', 540, 620, 130, '#fff', INK, 16);
  S({ x: 540, y: 1630, s: 620, face: { eyes: 'normal', mouth: 'smile', look: [0, .7], t }, arms: { L: { ik: [-.14, -.4] }, R: { ik: [.14, -.4] } } });
}));
SHOTS.push(mk(5.56, 6.76, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.04 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd0e0'); applyCam(ctx, cam, 1);
  badge(ctx, '2. SONGS THEY LOVED', 540, 325, 62, '#ffc4d0', .03, 1); notes(ctx, 540, 880, t, FT.yellow, 6, 340);
  HP(Object.assign({}, STUDENT2, { x: 540, y: 1630 + bob(t), s: 620, hairCol: '#a3541f', face: { eyes: 'happy', mouth: 'grin', look: [0, 0], t }, arms: { L: [1.3 + Math.sin(t * 9) * .3, -.5], R: [1.3 - Math.sin(t * 9) * .3, -.5] } }), FT.purple);
}));
SHOTS.push(mk(6.76, 8.12, 'whip', (ctx, lt, t) => {
  const sh = Math.sin(t * 60) * 5; const cam = { x: 540 + sh, y: 1000, z: 1.05 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ff8d7a'); applyCam(ctx, cam, 1);
  badge(ctx, '3. SONGS THEY HATED', 540, 325, 62, '#ffb4b4', -.03, 1); notes(ctx, 540, 880, t * 1.6, FT.red, 6, 340); if (lt > .8) cross(ctx, 830, 620, 80, pop(lt, .8), 26);
  HP(Object.assign({}, STUDENT3, { x: 540, y: 1630, s: 620, hairCol: '#16161c', face: { eyes: 'squint', mouth: 'wobble', look: [0, 0], t }, arms: { L: { ik: [-.24, -.66] }, R: { ik: [.24, -.66] } } }), FT.red);
}));
// D quiet won
SHOTS.push(mk(8.12, 8.8, 'cut', (ctx, lt, t) => {
  const n = lt; const sh = n < .18 ? Math.sin(n * 90) * 16 * (1 - n / .18) : 0; const cam = { x: 540 + sh, y: 980, z: 1.08 + lt * .08, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#22c55e'); applyCam(ctx, cam, 1);
  bigNum(ctx, 'QUIET WON', 540, 520, 150, .7 + .3 * pop(lt, .02), FT.yellow); testSheet(ctx, 540, 815, 330, 330, .03, 0, 'TEST'); check(ctx, 660, 845, 3, pop(lt, .25));
  S({ x: 540, y: 1630, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [0, -.5], t }, arms: { L: [1.5, -.2], R: [1.5, -.2] } });
}));
// E loved = just as bad
SHOTS.push(mk(8.8, 10.2, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd0e0'); applyCam(ctx, cam, 1);
  badge(ctx, 'SONGS THEY LOVED?', 540, 325, 66, '#ffc4d0', -.03, 1); notes(ctx, 540, 860, t, FT.yellow, 5, 380);
  const e = lt > .85; HP(Object.assign({}, STUDENT2, { x: 540, y: 1630 + (e ? 0 : bob(t)), s: 620, hairCol: '#a3541f', face: { eyes: e ? 'wide' : 'happy', mouth: e ? 'o' : 'grin', look: [e ? .7 : 0, e ? -.4 : 0], t }, arms: { L: [.8, -.4], R: [.8, -.4] } }), FT.purple);
}));
SHOTS.push(mk(10.2, 11.96, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.01 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffb58a'); applyCam(ctx, cam, 1);
  badge(ctx, 'JUST AS BAD', 540, 325, 84, '#ffb4b4', -.03, .7 + .3 * pop(lt, .02)); const n = clamp((lt - .15) / .7) * 3;
  testSheet(ctx, 290, 720, 370, 480, -.03, n, 'LOVED'); testSheet(ctx, 790, 720, 370, 480, .03, n, 'HATED'); if (lt > .8) bigNum(ctx, '=', 540, 720, 120, pop(lt, .8));
  HP(Object.assign({}, STUDENT2, { x: 290, y: 1650, s: 560, hairCol: '#a3541f', face: { eyes: 'half', mouth: 'flat', look: [0, -.8], t } }), FT.purple); HP(Object.assign({}, STUDENT3, { x: 790, y: 1650, s: 560, hairCol: '#16161c', face: { eyes: 'half', mouth: 'flat', look: [0, -.8], t } }), FT.red);
}));
// F rating
SHOTS.push(mk(11.96, 13.6, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'HOW DISTRACTING?', 540, 325, 70, FT.gold, -.03, 1); wordCard(ctx, 540, 520, 520, 'quiet', '#bfe0ff', -.02, pop(lt, .25)); wordCard(ctx, 540, 680, 520, 'loved songs', '#ffc4d0', .02, pop(lt, .55)); wordCard(ctx, 540, 840, 520, 'hated songs', '#ffb4b4', -.02, pop(lt, .85));
  S({ x: 540, y: 1650, s: 560, face: { eyes: 'normal', mouth: 'flat', look: [Math.sin(t * 4) * .5, -.8], t }, arms: { L: [.3, -.1], R: { ik: [.06, -.6] } } });
}));
SHOTS.push(mk(13.6, 15.08, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.0 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'HOW DISTRACTING?', 540, 325, 70, FT.gold, -.03, 1); const v = 50 + 50 * Math.sin(lt * 6 - 1.6);
  meter(ctx, 660, 'their score', v, FT.yellow); text(ctx, '0', 165, 770, 64, '#fff', INK, 8); text(ctx, '100', 900, 770, 64, '#fff', INK, 8); bigNum(ctx, '?', 540, 980, 260, 1 + .06 * Math.sin(t * 9));
}));
SHOTS.push(mk(15.08, 16.1, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'HOW DISTRACTING?', 540, 325, 70, FT.gold, -.03, 1); const v = 10 * easeOut(clamp((lt - .25) / .4)); meter(ctx, 590, 'quiet', v, '#b7f7c8'); bigNum(ctx, '' + Math.round(v), 540, 860, 340, 1, '#b7f7c8');
}));
SHOTS.push(mk(16.1, 17.98, 'cut', (ctx, lt, t) => {
  const sh = lt > 1.5 && lt < 1.75 ? Math.sin(lt * 90) * 12 : 0; const cam = { x: 540 + sh, y: 960, z: 1.02 + lt * .035, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'HOW DISTRACTING?', 540, 325, 70, FT.gold, -.03, 1); const v = 75 * easeInOut(clamp((lt - .5) / 1.0)); meter(ctx, 560, 'quiet: 10', 10, '#b7f7c8'); meter(ctx, 790, 'favorite songs', v, '#ff8d7a'); bigNum(ctx, '' + Math.round(v), 540, 1030, 280, lt > 1.5 ? 1.12 : 1, '#ffb4b4');
}));
// H words collide in the brain
SHOTS.push(mk(17.98, 20.7, 'whip', (ctx, lt, t) => {
  const c = easeInOut(clamp((lt - 1.1) / .4)); const cam = { x: 540 + (lt > 1.45 ? Math.sin(t * 50) * 5 : 0), y: 960, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe08a'); applyCam(ctx, cam, 1);
  badge(ctx, 'WORDS VS WORDS', 540, 325, 70, FT.gold, -.03, 1); brainShape(ctx, 540, 830, 1.3, 0); circle(ctx, 572, 958, 82); ctx.fillStyle = '#ffb3c7'; ctx.fill();
  ['ooh baby', 'la la la'].forEach((w, i) => lyric(ctx, lerp(20, 335, easeOut(clamp((lt - .5 - i * .2) / .5))) + c * 45, 730 + i * 170, w, .08 * Math.sin(t * 8 + i), 1, '#ffc4d0'));
  ['the cell', 'energy'].forEach((w, i) => lyric(ctx, lerp(1060, 755, easeOut(clamp((lt - 1.0 - i * .2) / .5))) - c * 45, 730 + i * 170, w, .08 * Math.sin(t * 9 + i), 1, '#bfe0ff'));
  badge(ctx, 'song', 270, 545, 50, '#ffc4d0', -.04, pop(lt, .5)); badge(ctx, 'book', 810, 545, 50, '#bfe0ff', .04, pop(lt, 1.0));
  if (lt > 1.45) { ctx.save(); ctx.translate(540, 815); ctx.rotate(t * 2); const k = pop(lt, 1.45); ctx.beginPath(); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU, r = (i % 2 ? 62 : 120) * k; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.closePath(); fillStroke(ctx, FT.yellow, 9); ctx.restore(); text(ctx, '!', 540, 818, 110, FT.red, INK, 12); }
}));
// I punch
SHOTS.push(mk(20.7, 22.14, 'cut', (ctx, lt, t) => {
  const n = lt > .82 ? lt - .82 : lt; const sh = n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0; const cam = { x: 540 + sh, y: 900, z: 1.04 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#16161c');
  badge(ctx, 'LYRICS OFF.', 540, 600, 120, '#ffb4b4', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > .82) badge(ctx, 'BRAIN ON.', 540, 900, 128, '#b7f7c8', .03, pop(lt, .82, .16));
}));
// J fix
SHOTS.push(mk(22.14, 23.34, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#bfe6ff', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'STUDY IN QUIET', 540, 325, 72, '#b7f7c8', -.03, 1); flashCard(ctx, 540, 670, 640, 440, Math.sin(t * 2) * .015, easeInOut(clamp((lt - .5) / .35)), 'What do plants need to make food?', 'Sunlight, water, air');
  S({ x: 540, y: 1620, s: 600, face: { eyes: 'happy', mouth: 'smile', look: [0, -.8], t }, arms: { L: [.4, -.1], R: { ik: [.1, -.62] } } });
}));
SHOTS.push(mk(23.34, 25.0, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'OR MUSIC, NO WORDS', 540, 325, 64, '#b7f7c8', .03, 1); notes(ctx, 540, 860, t * .7, '#b7f7c8', 5, 360); if (lt > .85) { lyric(ctx, 540, 520, 'la la la', -.04, pop(lt, .85)); cross(ctx, 540, 520, 80, pop(lt, 1.05), 26); }
  HP({ x: 540, y: 1630 + bob(t * .5) * .5, s: 620, face: { eyes: 'happy', mouth: 'smile', look: [0, .5], t }, arms: { L: { ik: [-.14, -.4] }, R: { ik: [.14, -.4] } } }, '#22c55e');
}));
// K break
SHOTS.push(mk(25.0, 26.6, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.04 + lt * .04, r: Math.sin(t * 7) * .015 }; applyCam(ctx, cam, .2); fill(ctx, mix('#ff9bd0', '#ffe14d', .5 + .5 * Math.sin(t * 7))); applyCam(ctx, cam, 1);
  badge(ctx, 'BREAK TIME!', 540, 330, 84, '#fff', -.03, 1); notes(ctx, 540, 860, t * 1.4, FT.purple, 6, 380); lyric(ctx, 260, 560, 'ooh baby', -.08, pop(lt, .15), '#bfe0ff'); lyric(ctx, 820, 600, 'la la la', .08, pop(lt, .35), '#b7f7c8');
  HP(Object.assign({}, STUDENT2, { x: 540 + Math.sin(t * 7) * 30, y: 1630 + bob(t), s: 620, hairCol: '#a3541f', face: { eyes: 'happy', mouth: Math.sin(t * 20) > 0 ? 'o' : 'grin', look: [0, 0], t }, arms: { L: [1.6 + Math.sin(t * 9) * .4, -.4], R: [1.6 - Math.sin(t * 9) * .4, -.4] } }), FT.purple);
}));
// L send
SHOTS.push(mk(26.6, 30, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 385, 54, INK, INK, 0); text(ctx, 'sings while they study', 540, 490, 66, FT.purple, INK, 0);
  notes(ctx, 800, 940, t, FT.yellow, 3, 130);
  S({ x: 270, y: 1600, s: 600, face: { eyes: lt > 1.1 ? 'half' : 'happy', mouth: lt > 1.1 ? 'flat' : 'grin', look: [.8, 0], t }, arms: { L: [.3, -.1], R: [.5, -.1] } });
  HP(Object.assign({}, STUDENT2, { x: 790, y: 1600 + bob(t), s: 600, hairCol: '#a3541f', face: { eyes: 'happy', mouth: Math.sin(t * 20) > 0 ? 'o' : 'grin', look: [0, 0], t }, arms: { L: [.9, -.6], R: { ik: [.12, -.6] } } }), FT.purple);
  if (lt > 1.3) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.3));
}));
