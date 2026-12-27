// Flashyah explainer 027: memory palace (Dresler et al. 2017, Neuron)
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
function pile(ctx, x, y, w, n, o = {}) { const h = w * .62, d = o.d || 13; ctx.save(); ctx.translate(x, y); ctx.scale(o.sc == null ? 1 : o.sc, o.sc == null ? 1 : o.sc); if (o.sc === 0) { ctx.restore(); return; }
  for (let i = 0; i < n; i++) { const top = i === n - 1; ctx.save(); ctx.translate(Math.sin(i * 2.7) * w * .02, -i * d); ctx.rotate(Math.sin(i * 1.9) * .012); rrect(ctx, -w / 2, -h / 2, w, h, w * .07); fillStroke(ctx, i % 2 ? '#fff' : '#efeaff', 6);
    if (top) { ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, w * .07); ctx.clip(); ctx.fillStyle = o.col || FT.purple; ctx.fillRect(-w / 2, -h / 2, w, h * .2); ctx.restore(); text(ctx, o.face || '?', 0, h * .1, h * .55, o.fc || FT.purple, INK, 0); } ctx.restore(); } ctx.restore(); }
function halo2(ctx, x, y, r) { if (r < 25) return; const g = ctx.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, "rgba(255,225,77,.9)"); g.addColorStop(1, "rgba(255,225,77,0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
const PCOL = [FT.purple, FT.red, FT.green, FT.blue];

function day(ctx, x, y, label, sc = 1, on = 1, h = 330) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rrect(ctx, -104, -h / 2, 208, h, 22); fillStroke(ctx, on ? '#fffdf5' : '#d9d6ea', 7); ctx.save(); rrect(ctx, -104, -h / 2, 208, h, 22); ctx.clip(); ctx.fillStyle = FT.red; ctx.fillRect(-104, -h / 2, 208, 66); ctx.restore(); rrect(ctx, -104, -h / 2, 208, h, 22); fillStroke(ctx, null, 7); text(ctx, label, 0, -h / 2 + 35, label.length > 6 ? 29 : 44, '#fff', INK, 0); ctx.restore(); }

function src(ctx, y) { badge(ctx, 'Dresler et al. (2017), Neuron', 540, y, 46, '#fff', 0, 1); }
const HC = ['#3b2417', '#a3541f', '#16161c'];
const G1 = '#ffc4d0', G2 = '#bfe0ff';
function cam0(ctx, lt, bg, z = 1.01, k = .025, room = 1, sh = 0) { const c = { x: 540 + sh, y: 1000, z: z + lt * k, r: 0 }; applyCam(ctx, c, .2); if (room) roomBG(ctx, bg, '#9fb6cc', 0); else fill(ctx, bg); applyCam(ctx, c, 1); }
function crowd(ctx, t, n = 3, y = 1640, face = {}) { [230, 540, 850].slice(0, n).forEach((x, i) => S(Object.assign({}, [STUDENT, STUDENT2, STUDENT3][i], { x, y, s: 540, hairCol: HC[i], face: Object.assign({ eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t }, face), arms: { L: [.4, -.1], R: [.4, -.1] } }))); }
function teacher(ctx, x, y, s, t) { S({ x, y, s, cols: PAL.red, hairCol: '#6b7386', face: { eyes: 'normal', mouth: Math.sin(t * 16) > 0 ? 'o' : 'smile', look: [-.2, .5], t }, arms: { L: [1.5 + Math.sin(t * 5) * .15, .2], R: [.4, -.1] } }); }
function pencil(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(.5); ctx.scale(s, s); path(ctx, [[0, 0], [-14, -34], [-14, -170], [14, -170], [14, -34]]); fillStroke(ctx, FT.yellow, 6); path(ctx, [[0, 0], [-14, -34], [14, -34]]); fillStroke(ctx, '#f5d9a8', 5); ctx.restore(); }
const RD = '#ffc4d0', GN = '#b7f7c8';
// one multiple choice question: `a` = first answer (erased by e 0..1), `b` = new answer (filled by f 0..1)
function mcq(ctx, x, y, w, o = {}) { const h = w * .72, R = w * .075; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(o.sc == null ? 1 : o.sc, o.sc == null ? 1 : o.sc); paper(ctx, 0, 0, w, h);
  text(ctx, o.q || 'QUESTION 7', 0, -h * .33, w * .085, INK, INK, 0); line(ctx, -w * .38, -h * .16, w * .38, -h * .16, w * .014, '#c3c8d6'); line(ctx, -w * .38, -h * .07, w * .2, -h * .07, w * .014, '#dfe2ea');
  'ABCD'.split('').forEach((L, i) => { const bx = (i - 1.5) * w * .22, by = h * .17; circle(ctx, bx, by, R); fillStroke(ctx, '#fff', w * .011);
    const er = o.e || 0, fl = o.f || 0; const on = i === o.a ? 1 - er : i === o.b ? fl : 0;
    if (i === o.a && er > 0) { ctx.save(); ctx.globalAlpha = .5 * er; ctx.beginPath(); ctx.ellipse(bx + 4, by + 3, R * 1.45, R * .95, -.35, 0, TAU); ctx.fillStyle = '#8b8f9c'; ctx.fill(); ctx.restore(); }
    if (on > 0) { ctx.save(); ctx.globalAlpha = on; circle(ctx, bx, by, R * .84); ctx.fillStyle = '#3a3d4a'; ctx.fill(); ctx.restore(); }
    text(ctx, L, bx, by + 2, R * 1.05, on > .5 ? '#fff' : INK, INK, 0); });
  if (o.mark) o.mark(w, h, i => [(i - 1.5) * w * .22, h * .17]); ctx.restore(); }
function eraser(ctx, x, y, s, r = -.4) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); rrect(ctx, -90, -48, 180, 96, 18); fillStroke(ctx, '#ff9db5', 8); rrect(ctx, -20, -48, 110, 96, 10); fillStroke(ctx, FT.blue, 8); ctx.restore(); }
function lens(ctx, x, y, r) { line(ctx, x + r * .7, y + r * .7, x + r * 1.6, y + r * 1.6, 34, INK); line(ctx, x + r * .75, y + r * .75, x + r * 1.55, y + r * 1.55, 20, '#9a5a2e'); circle(ctx, x, y, r); ctx.fillStyle = 'rgba(190,225,255,.28)'; ctx.fill(); ctx.lineWidth = 20; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#c3c8d6'; ctx.stroke(); }
function chip(ctx, x, y, ok, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); circle(ctx, 0, 0, 74); fillStroke(ctx, ok ? '#dcfce7' : '#fee2e2', 8); ok ? check(ctx, 0, 0, 1.4) : cross(ctx, 0, 0, 32, 1, 18); ctx.restore(); }
function arrow(ctx, x1, x2, y, col, a = 1) { if (a <= 0) return; const e = lerp(x1, x2, a); line(ctx, x1, y, e, y, 22, INK); line(ctx, x1, y, e, y, 12, col); path(ctx, [[e - 6, y - 34], [e + 46, y], [e - 6, y + 34]]); fillStroke(ctx, col, 7); }
function eraseFill(ctx, x, y, w, lt, t0, t1, o) { const e = clamp((lt - t0) / .5), f = clamp((lt - t1) / .4); mcq(ctx, x, y, w, Object.assign({ e, f }, o)); const by = y + w * .72 * .17; if (e > 0 && e < 1) eraser(ctx, x + (o.a - 1.5) * w * .22 + Math.sin(lt * 34) * 34 + 30, by - 20, w / 700); if (f > 0 && f < 1.0) pencil(ctx, x + (o.b - 1.5) * w * .22 + Math.sin(lt * 30) * 16, by, w / 560); }


// speech bubble with a tail; lines = [[text, size, color], ...]
function say(ctx, x, y, w, h, lines, tx, ty, bg = '#fff', sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); path(ctx, [[tx * .35 - 50, h / 2 - 12], [tx, ty], [tx * .35 + 60, h / 2 - 12]]); fillStroke(ctx, bg, 9); rrect(ctx, -w / 2, -h / 2, w, h, 56); fillStroke(ctx, bg, 9); rrect(ctx, tx * .35 - 44, h / 2 - 26, 96, 22, 0); ctx.fillStyle = bg; ctx.fill();
  const tot = lines.reduce((a, l) => a + l[1] * 1.2, 0); let yy = -tot / 2; for (const [s, z, c] of lines) { yy += z * .6; text(ctx, s, 0, yy, z, c || INK, INK, 0); yy += z * .6; } ctx.restore(); }
const RES = { cols: PAL.red, hairCol: '#6b7386' };
const TG = '#ffb4b4', EG = '#8fd0ff';
function trio(ctx, t, y, face, arms) { [230, 540, 850].forEach((x, i) => S(Object.assign({}, [STUDENT, STUDENT2, STUDENT3][i], { x, y, s: 440, hairCol: HC[i], face: Object.assign({ eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t }, face), arms: arms || { L: [.4, -.1], R: [.4, -.1] } }))); }
function stripStep(ctx, x, y, w, top, big, bg, sc) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rrect(ctx, -w / 2, -105, w, 210, 24); fillStroke(ctx, bg, 8); text(ctx, top, 0, -48, 44, INK, INK, 0); text(ctx, big, 0, 32, 60, INK, INK, 0); ctx.restore(); }


const W4 = ['APPLE', 'SHARK', 'PIANO', 'MOON'], SPX = [-345, -115, 115, 345];
const TRK = '#ffd56b', NOP = '#ffb4b4', GAM = '#c9b8ff';
const P1 = Object.assign({}, STUDENT, { hairCol: HC[0] }), P2 = Object.assign({}, STUDENT3, { hairCol: HC[1] }), P3 = Object.assign({}, STUDENT2, { hairCol: HC[2] });
// four furniture spots, feet on y = 0
function spot(ctx, i, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (i === 0) { rrect(ctx, -62, -230, 124, 230, 8); fillStroke(ctx, '#d2553f', 8); circle(ctx, 36, -110, 10); fillStroke(ctx, FT.yellow, 5); rrect(ctx, -36, -205, 72, 60, 6); fillStroke(ctx, '#bfe6ff', 6); }
  if (i === 1) { rrect(ctx, -100, -140, 200, 110, 24); fillStroke(ctx, '#3f9b7c', 8); rrect(ctx, -84, -80, 168, 55, 14); fillStroke(ctx, '#5cc4a0', 7); for (const d of [-104, 68]) { rrect(ctx, d, -100, 36, 84, 14); fillStroke(ctx, '#3f9b7c', 7); } line(ctx, -80, -16, -80, 0, 10); line(ctx, 80, -16, 80, 0, 10); }
  if (i === 2) { rrect(ctx, -64, -230, 128, 228, 16); fillStroke(ctx, '#e8eef7', 8); line(ctx, -64, -145, 64, -145, 7); line(ctx, -40, -200, -40, -168, 9); line(ctx, -40, -122, -40, -70, 9); }
  if (i === 3) { rrect(ctx, -106, -150, 26, 150, 8); fillStroke(ctx, '#9a5a2e', 7); rrect(ctx, -90, -70, 196, 48, 10); fillStroke(ctx, '#7fa8ff', 7); rrect(ctx, -84, -100, 66, 36, 14); fillStroke(ctx, '#fff', 6); line(ctx, 96, -24, 96, 0, 10); }
  ctx.restore(); }
// cutaway home, centre x, floor at y. o.w = how many words are parked (0..4, fractional pops), o.lit = spot index lit up, o.walk = 0..1 walker
function home(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  path(ctx, [[-520, -470], [0, -650], [520, -470]]); fillStroke(ctx, '#c4532f', 10); rrect(ctx, -475, -470, 950, 500, 10); fillStroke(ctx, '#fff1cf', 10); ctx.fillStyle = '#c98a52'; ctx.fillRect(-470, 0, 940, 26); line(ctx, -475, 0, 475, 0, 8);
  for (let i = 0; i < 4; i++) { if (o.lit >= i) halo2(ctx, SPX[i], -330, 150); spot(ctx, i, SPX[i], -2, 1); if (o.tags) text(ctx, ['door', 'couch', 'fridge', 'bed'][i], SPX[i], -285, 50, INK, INK, 0); const k = clamp(((o.w || 0) - i) * 1); if (k > 0) wordCard(ctx, SPX[i], -350, 276, W4[i], o.lit >= i ? FT.yellow : '#fff', i % 2 ? .05 : -.05, .78 * backOut(k)); }
  if (o.walk != null) { const wx = lerp(-460, 400, o.walk); S(Object.assign({}, P1, { x: wx, y: 14 + bob(t * 1.6), s: 285, face: { eyes: 'happy', mouth: 'grin', look: [.8, -.3], t }, arms: { L: [.5 + Math.sin(t * 12) * .4, .2], R: [.5 - Math.sin(t * 12) * .4, .2] } })); }
  ctx.restore(); }
function grid72(ctx, y, n, col, off = 'rgba(255,255,255,.18)') { for (let i = 0; i < 72; i++) { rrect(ctx, 112 + (i % 18) * 48, y + Math.floor(i / 18) * 54, 38, 42, 7); fillStroke(ctx, i < n ? col : off, 4); } }

// A hook
SHOTS.push(mk(0, 1.1, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.02, .06); badge(ctx, 'BAD AT MEMORIZING?', 540, 320, 78, TG, -.03, 1);
  ['?', '?', '?'].forEach((q, i) => text(ctx, q, 230 + i * 310, 540 + (i === 1 ? -60 : 0) + Math.sin(t * 6 + i) * 14, 180, FT.purple, INK, 12));
  S(Object.assign({}, P1, { x: 540, y: 1600, s: 800, face: { eyes: 'wide', mouth: 'o', look: [Math.sin(t * 9) * .7, -.5], t }, arms: { L: [2.3, 1.9], R: [2.3, 1.9] } }));
}));
SHOTS.push(mk(1.1, 3.3, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .03, 0); badge(ctx, 'SCORES MORE THAN DOUBLED', 540, 320, 56, FT.gold, .02, 1); const e = easeInOut(clamp((lt - .5) / .8));
  line(ctx, 150, 1130, 930, 1130, 12); rrect(ctx, 220, 1130 - 260, 260, 260, 12); fillStroke(ctx, NOP, 9); bigNum(ctx, '26', 350, 770, 150); text(ctx, 'before', 350, 1190, 58, INK, INK, 0);
  const h = lerp(20, 620, e); rrect(ctx, 600, 1130 - h, 260, h, 12); fillStroke(ctx, FT.green, 9); bigNum(ctx, String(Math.round(lerp(0, 62, e))), 730, Math.max(1130 - h, 600), 190); text(ctx, '6 weeks later', 730, 1190, 58, INK, INK, 0); text(ctx, 'words', 350, 1000, 60, INK, INK, 0); text(ctx, 'words', 730, 1000, 60, '#fff', INK, 6);
}));
// B the study
SHOTS.push(mk(3.3, 5.06, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .03); badge(ctx, 'THE 2017 STUDY', 540, 325, 80, FT.gold, -.03, 1);
  ctx.save(); ctx.translate(540, 690); const k = pop(lt, .05); ctx.scale(k, k); paper(ctx, 0, 0, 880, 460); text(ctx, 'Dresler et al., 2017', 0, -110, 78, FT.purple, INK, 0); line(ctx, -370, -20, 370, -20, 6, '#c3c8d6'); text(ctx, 'journal: Neuron', 0, 85, 84, INK, INK, 0); ctx.restore(); trio(ctx, t, 1540);
}));
SHOTS.push(mk(5.06, 6.42, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .05); badge(ctx, 'A BRAIN SCIENCE JOURNAL', 540, 325, 60, FT.gold, .02, 1); ctx.save(); ctx.translate(540, 750); ctx.rotate(-.04); const k = pop(lt, .02); ctx.scale(k, k); rrect(ctx, -270, -330, 540, 660, 16); fillStroke(ctx, FT.purple, 10); text(ctx, 'Neuron', 0, -235, 112, '#fff', INK, 0); text(ctx, 'March 2017', 0, -145, 54, FT.yellow, INK, 0); brainShape(ctx, 0, 90, .62, .5 + .5 * Math.sin(t * 6)); ctx.restore(); trio(ctx, t, 1590);
}));
SHOTS.push(mk(6.42, 7.6, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .05); bigNum(ctx, String(Math.round(51 * easeInOut(clamp(lt / .35)))), 540, 540, 330); badge(ctx, 'young men, average age 24', 540, 830, 60, FT.gold, -.02, 1); trio(ctx, t, 1570);
}));
SHOTS.push(mk(7.6, 9.7, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .03); badge(ctx, 'LEARN THIS LIST', 540, 320, 84, FT.gold, .02, 1);
  W4.concat(['CHAIR', 'RIVER']).forEach((w, i) => wordCard(ctx, 215 + (i % 3) * 325, 500 + Math.floor(i / 3) * 160, 290, w, '#fff', (i % 2 ? .04 : -.04), pop(lt, i * .1, .16))); bigNum(ctx, String(Math.round(72 * easeInOut(clamp((lt - .5) / .55)))), 540, 890, 240); text(ctx, 'words', 540, 1060, 80, INK, INK, 0); trio(ctx, t, 1590, { eyes: 'wide', mouth: 'o' });
}));
// C groups
SHOTS.push(mk(9.7, 11.15, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .03, 0); badge(ctx, '3 GROUPS OF 17', 540, 320, 88, FT.gold, -.03, 1);
  [[P1, 'the trick', TRK], [P2, 'no practice', NOP], [P3, 'a different|memory|game', GAM]].forEach(([st, l, c], i) => { const x = 205 + i * 335, big = i === 0 ? pop(lt, .3) * .06 : 0; rrect(ctx, x - 155, 480 - big * 200, 310, 700, 26); fillStroke(ctx, c, i === 0 && lt > .3 ? 16 : 8); l.split('|').forEach((q, j, A) => text(ctx, q, x, 570 + (j - (A.length - 1) / 2) * 52, 46, INK, INK, 0)); S(Object.assign({}, st, { x, y: 1150, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [0, -.3], t }, arms: { L: [.4, -.1], R: i === 0 ? [2.5, .2] : [.4, -.1] } })); });
}));
SHOTS.push(mk(11.15, 13.38, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, TRK, 1.0, .03, 0); badge(ctx, 'THE TRICK GROUP', 540, 320, 84, '#fff', .02, 1); clock(ctx, 290, 660, 185, 6, 30 * easeInOut(clamp((lt - .1) / .7))); badge(ctx, '30 min a day', 290, 920, 56, '#fff', 0, 1);
  const n = Math.round(40 * easeInOut(clamp((lt - 1) / .85))); ctx.save(); ctx.translate(780, 660); rrect(ctx, -200, -215, 400, 420, 22); fillStroke(ctx, '#fffdf5', 9); for (let i = 0; i < 40; i++) { rrect(ctx, -178 + (i % 8) * 45, -180 + Math.floor(i / 8) * 72, 36, 56, 6); fillStroke(ctx, i < n ? FT.green : '#e4e6ee', 4); } ctx.restore(); badge(ctx, 'for ' + Math.max(1, n) + (n > 1 ? ' days' : ' day'), 780, 920, 56, '#fff', 0, 1);
  S(Object.assign({}, P1, { x: 540, y: 1600, s: 560, face: { eyes: 'squint', mouth: 'smile', look: [0, -.6], t }, arms: { L: [2.2, 1.9], R: [.5, -.1] } }));
}));
// D the trick
SHOTS.push(mk(13.38, 15.3, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .03, 0); badge(ctx, '1. PICTURE A PLACE', 540, 300, 78, FT.gold, -.02, 1); const k = pop(lt, .1, .3); if (k > 0) home(ctx, 540, 1010, .9 * k, t, { tags: 1 }); [[540, 1085, 22], [540, 1135, 14]].forEach(([x, y, r]) => { circle(ctx, x, y, r); fillStroke(ctx, '#fff', 6); });
  S(Object.assign({}, P1, { x: 540, y: 1600, s: 460, face: { eyes: 'happy', mouth: 'smile', look: [0, -.8], t }, arms: { L: [.4, -.1], R: [.4, -.1] } }));
}));
SHOTS.push(mk(15.3, 16.76, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.03, .03, 0); badge(ctx, '2. ONE WORD PER SPOT', 540, 300, 70, FT.gold, .02, 1); home(ctx, 540, 1080, .9, t, { w: clamp((lt - .05) / 1.1) * 4.01 });
}));
SHOTS.push(mk(16.76, 18.42, 'cut', (ctx, lt, t) => {
  const p = clamp((lt - .1) / 1.4); cam0(ctx, lt, '#bfe6ff', 1.05, .03, 0); badge(ctx, '3. WALK THROUGH IT', 540, 300, 78, FT.gold, -.02, 1); home(ctx, 540, 1080, .9, t, { w: 5, lit: Math.floor(p * 4.2 - .3), walk: p });
}));
// E no practice, test again
SHOTS.push(mk(18.42, 20.12, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, NOP, 1.0, .03, 0); badge(ctx, 'NO PRACTICE GROUP', 540, 320, 80, '#fff', .02, 1); ctx.save(); ctx.translate(540, 720); rrect(ctx, -220, -235, 440, 460, 22); fillStroke(ctx, '#fffdf5', 9); for (let i = 0; i < 40; i++) { rrect(ctx, -198 + (i % 8) * 50, -200 + Math.floor(i / 8) * 80, 40, 62, 6); fillStroke(ctx, '#e4e6ee', 4); } ctx.restore(); badge(ctx, '0 days', 540, 720, 130, FT.red, -.06, pop(lt, .5)); badge(ctx, 'for the same 6 weeks', 540, 1040, 58, '#fff', 0, 1);
  S(Object.assign({}, P2, { x: 540, y: 1630, s: 520, face: { eyes: 'half', mouth: 'flat', look: [Math.sin(t * 2) * .5, -.2], t }, arms: { L: [.5, -.1], R: [.5, -.1] } }));
}));
SHOTS.push(mk(20.12, 21.72, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .035); badge(ctx, '6 WEEKS LATER', 540, 320, 92, FT.gold, -.03, 1); const k = pop(lt, .25); if (k > 0) { ctx.save(); ctx.translate(540, 700); ctx.scale(k, k); testSheet(ctx, 0, 0, 640, 560, -.02, 0, 'MEMORY TEST'); ctx.restore(); } pencil(ctx, 690 + Math.sin(t * 16) * 40, 850, .9); badge(ctx, '72 words again', 540, 1060, 62, '#fff', 0, 1); trio(ctx, t, 1580);
}));
// F results
SHOTS.push(mk(21.72, 23.72, 'whip', (ctx, lt, t) => {
  const c = { x: 540, y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#7f1d1d'); badge(ctx, 'NO PRACTICE', 540, 310, 90, NOP, -.03, 1); const e = easeInOut(clamp((lt - .7) / .6)); bigNum(ctx, '+' + Math.round(7 * e), 540, 610, 300, 1, NOP); text(ctx, 'more words than before', 540, 830, 68, '#fff', INK, 8); for (let i = 0; i < 7; i++) { rrect(ctx, 288 + i * 74, 900, 60, 68, 8); fillStroke(ctx, i < 7 * e ? NOP : 'rgba(255,255,255,.18)', 5); } src(ctx, 1050); badge(ctx, 'memory game group: +11', 540, 1155, 50, GAM, 0, pop(lt, 1.2));
  S(Object.assign({}, P2, { x: 540, y: 1770, s: 320, face: { eyes: 'normal', mouth: 'flat', look: [0, -.8], t }, arms: { L: [.4, -.1], R: [.4, -.1] } }));
}));
SHOTS.push(mk(23.72, 26.12, 'whip', (ctx, lt, t) => {
  const c = { x: 540, y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#1e3a8a'); badge(ctx, 'THE TRICK GROUP', 540, 310, 84, TRK, .03, 1); const e = easeInOut(clamp((lt - 1.2) / .65)); const n = Math.round(lerp(26, 62, e)); text(ctx, '26', 215, 590, 170, NOP, INK, 14); arrow(ctx, 335, 440, 590, '#fff', clamp((lt - .9) / .3)); bigNum(ctx, String(n), 735, 605, 300 + 20 * e, 1, FT.yellow); text(ctx, 'of 72 words remembered', 540, 815, 66, '#fff', INK, 8); grid72(ctx, 880, n, FT.yellow); src(ctx, 1160);
  S(Object.assign({}, P1, { x: 540, y: 1770, s: 320, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [2.4, .3], R: [2.4, .3] } }));
}));
// G why
SHOTS.push(mk(26.12, 27.54, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9f2d0', 1.0, .05, 0); badge(ctx, lt < .45 ? 'WHY?' : 'YOU KNOW THE WAY', 540, 310, lt < .45 ? 120 : 82, FT.gold, -.03, 1); [0, 1].forEach(i => { spot(ctx, i, 280 + i * 520, 990, 1.75); }); line(ctx, 60, 992, 1020, 992, 10); arrow(ctx, 410, 545, 780, FT.gold, clamp((lt - .7) / .3)); wordCard(ctx, 280, 510, 290, 'APPLE', FT.yellow, -.04, pop(lt, .5)); 
  S(Object.assign({}, P1, { x: 540, y: 1560, s: 520, face: { eyes: 'normal', mouth: 'smile', look: [-.4, -.9], t }, arms: { L: [2.3, .2], R: [.4, -.1] } }));
}));
SHOTS.push(mk(27.54, 28.74, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9f2d0', 1.05, .05, 0); badge(ctx, 'NEXT SPOT = NEXT WORD', 540, 310, 66, FT.gold, .02, 1); [0, 1].forEach(i => { spot(ctx, i, 280 + i * 520, 990, 1.75); }); line(ctx, 60, 992, 1020, 992, 10); arrow(ctx, 410, 545, 780, FT.gold, 1); wordCard(ctx, 280, 510, 290, 'APPLE', '#fff', -.04, 1); if (lt > .35) halo2(ctx, 800, 510, 260); wordCard(ctx, 800, 510, 290, 'SHARK', FT.yellow, .04, 1.15 * pop(lt, .35));
  S(Object.assign({}, P1, { x: 540, y: 1560, s: 520, face: { eyes: 'happy', mouth: 'grin', look: [.5, -.9], t }, arms: { L: [.4, -.1], R: [2.3, .2] } }));
}));
// H punch + fix
SHOTS.push(mk(28.74, 30.34, 'cut', (ctx, lt, t) => {
  const T2 = .76, n = lt > T2 ? lt - T2 : lt; const c = { x: 540 + (n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0), y: 900, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#16161c'); badge(ctx, 'PICK A PLACE.', 540, 600, 108, '#fff', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > T2) badge(ctx, 'PARK THE WORDS.', 540, 880, 86, FT.gold, .03, pop(lt, T2, .16));
}));
SHOTS.push(mk(30.34, 31.34, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .05); badge(ctx, 'GOT A LIST TO LEARN?', 540, 320, 72, FT.gold, -.03, 1); paper(ctx, 540, 720, 620, 600, -.02); text(ctx, 'BIOLOGY TEST', 540, 500, 64, FT.purple, INK, 0); ['heart', 'lungs', 'liver', 'kidneys'].forEach((w, i) => { circle(ctx, 320, 610 + i * 105, 14); ctx.fillStyle = FT.purple; ctx.fill(); text(ctx, w, 560, 610 + i * 105, 72, INK, INK, 0); }); S(Object.assign({}, P1, { x: 540, y: 1580, s: 520, face: { eyes: 'wide', mouth: 'o', look: [0, -.9], t }, arms: { L: [.5, -.1], R: [.5, -.1] } }));
}));
SHOTS.push(mk(31.34, 32.36, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.02, .05, 0); badge(ctx, 'WALK IT HOME', 540, 300, 96, FT.gold, .02, 1); const s0 = W4.slice(); ['HEART', 'LUNGS', 'LIVER', 'KIDNEY'].forEach((w, i) => W4[i] = w); home(ctx, 540, 1080, .9, t, { w: 5, lit: Math.floor(lt * 5), walk: clamp(lt / 1) }); s0.forEach((w, i) => W4[i] = w);
}));
// I send
SHOTS.push(mk(32.36, 35.8, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.02, .012); rrect(ctx, 90, 270, 900, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend', 540, 365, 66, INK, INK, 0); text(ctx, 'with the "bad memory"', 540, 470, 70, FT.purple, INK, 0);
  S(Object.assign({}, P1, { x: 330, y: 1600, s: 740, face: { eyes: 'happy', mouth: 'grin', look: [.5, -.1], t }, arms: { L: [.4, -.1], R: [1.7 + Math.sin(t * 6) * .1, .2] } })); S(Object.assign({}, P2, { x: 770, y: 1600, s: 740, face: { eyes: 'wide', mouth: 'o', look: [-.5, -.3], t }, arms: { L: [.5, -.1], R: [2.3, 1.9] } })); text(ctx, '?', 930, 800, 150, FT.purple, INK, 12); if (lt > .9) badge(ctx, 'Follow @flash_them_cards', 540, 1510, 54, FT.gold, .02, pop(lt, .9));
}));
