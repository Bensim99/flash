// Flashyah explainer 029: two-minute quizzes between lecture parts cut mind wandering (Szpunar, Khan & Schacter 2013, PNAS, Experiment 2)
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
function trio(ctx, t, y, face, arms) { [230, 540, 850].forEach((x, i) => S(Object.assign({}, [P2, P1, P3][i], { x, y, s: 440, face: Object.assign({ eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t }, face), arms: arms || { L: [.4, -.1], R: [.4, -.1] } }))); }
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


function src(ctx, y) { badge(ctx, 'Szpunar, Khan & Schacter (2013), PNAS', 540, y, 42, '#fff', 0, 1); }
const C0 = '#ffb4b4', C1 = '#ffd0a1', C2 = '#a7f0bb';           // math, read answers, quizzed
const Q1 = P2, Q2 = P1, Q3 = P3;                                 // math student, reader, quizzed student
const PROF = { cols: PAL.red, hairCol: '#6b7386' };
const still = { L: [.4, -.1], R: [.4, -.1] };
// screen playing the lecture. o.on = which of the four parts is lit (0..4 progress), o.pause = paused sign
function lecture(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -60, 250, 120, 80, 8); fillStroke(ctx, '#6b7386', 8); rrect(ctx, -170, 320, 340, 32, 14); fillStroke(ctx, '#6b7386', 8); rrect(ctx, -430, -270, 860, 540, 34); fillStroke(ctx, '#16161c', 10);
  ctx.save(); rrect(ctx, -400, -240, 800, 480, 18); ctx.clip(); ctx.fillStyle = '#2f6b57'; ctx.fillRect(-400, -240, 800, 480); ctx.fillStyle = '#c98a52'; ctx.fillRect(-400, 150, 800, 100);
  text(ctx, 'STATISTICS', 130, -180, 62, '#fff', INK, 0); [90, 150, 210, 130, 70].forEach((h, i) => { rrect(ctx, -30 + i * 72, 90 - h, 54, h, 6); fillStroke(ctx, PCOL[i % 4], 6); }); line(ctx, -50, 92, 350, 92, 8, '#fff');
  S(Object.assign({}, PROF, { x: -245, y: 185, s: 390, face: { eyes: 'normal', mouth: !o.pause && Math.sin(t * 16) > 0 ? 'o' : 'smile', look: [.5, 0], t }, arms: { L: [.4, -.1], R: [1.6 + Math.sin(t * 5) * .12, .2] } }));
  if (o.pause) { ctx.fillStyle = 'rgba(10,10,20,.5)'; ctx.fillRect(-400, -240, 800, 480); rrect(ctx, -75, -90, 52, 170, 12); fillStroke(ctx, '#fff', 8); rrect(ctx, 23, -90, 52, 170, 12); fillStroke(ctx, '#fff', 8); }
  const p = o.p == null ? 0 : o.p; for (let i = 0; i < 4; i++) { rrect(ctx, -380 + i * 192, 196, 184, 28, 8); fillStroke(ctx, '#fff', 5); const k = clamp(p - i); if (k > 0) { rrect(ctx, -380 + i * 192, 196, 184 * k, 28, 8); fillStroke(ctx, FT.red, 5); } } ctx.restore(); ctx.restore(); }
function pizza(ctx, x, y, s, r = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); path(ctx, [[-70, -60], [70, -60], [0, 90]]); fillStroke(ctx, '#ffd45e', 9); rrect(ctx, -84, -88, 168, 38, 19); fillStroke(ctx, '#c98a52', 8); for (const [a, b] of [[-28, -22], [28, -14], [0, 34]]) { circle(ctx, a, b, 14); fillStroke(ctx, FT.red, 5); } ctx.restore(); }
function dream(ctx, x, y, w, tx, ty, t, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); bubble(ctx, 0, 0, w, w * .68, tx - x, ty - y); pizza(ctx, 0, 4, w / 300, Math.sin(t * 3) * .15); ctx.restore(); }
function qcard(ctx, x, y, sc, ans, col) { ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); paper(ctx, 0, 0, 860, 520); ctx.fillStyle = col; rrect(ctx, -426, -256, 852, 96, 12); ctx.fill(); text(ctx, 'QUESTION', 0, -208, 56, INK, INK, 0); text(ctx, "What's a sample?", 0, -88, 76, INK, INK, 0); line(ctx, -360, -20, 360, -20, 6, '#c3c8d6'); if (ans) ans(); ctx.restore(); }
function answerText(ctx, k = 1) { ctx.save(); ctx.beginPath(); ctx.rect(-420, -10, 840 * k, 260); ctx.clip(); text(ctx, 'A small part of', 0, 70, 68, FT.purple, INK, 0); text(ctx, 'a bigger group', 0, 155, 68, FT.purple, INK, 0); ctx.restore(); }
function glyph(ctx, i, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); text(ctx, ['+', '?', '?'][i], 0, 0, 80, INK, INK, 0); ctx.restore(); }
// three bars; vals = [[value, growth 0..1], ...]
const LAB = [['group 1', 'math'], ['group 2', 'read answers'], ['group 3', 'quizzed']], CB = [C0, C1, C2];
function bars(ctx, vals, hot, max) { const base = 1000, H = 500; line(ctx, 110, base, 970, base, 12, '#fff'); vals.forEach(([v, k], i) => { const x = 235 + i * 305, h = H * v / max * k; rrect(ctx, x - 115, base - H, 230, H, 14); fillStroke(ctx, 'rgba(255,255,255,.1)', 4); if (k > 0) { rrect(ctx, x - 115, base - h, 230, h, 14); fillStroke(ctx, CB[i], 9); bigNum(ctx, Math.round(v * k) + '%', x, base - Math.max(h, 140) + 78, i === hot ? 118 : 92, 1, i === 2 ? FT.yellow : '#fff'); } text(ctx, LAB[i][0], x, base + 42, 42, '#fff', INK, 6); text(ctx, LAB[i][1], x, base + 92, 42, CB[i], INK, 6); }); }
function chartShot(ctx, lt, t, bg, title, sub, tc, vals, hot, max, who, face, up) { const cc = { x: 540, y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, cc, 1); fill(ctx, bg); badge(ctx, title, 540, 300, 66, tc, -.02, 1); text(ctx, sub, 540, 415, 48, '#fff', INK, 6); bars(ctx, vals, hot, max); src(ctx, 1180); S(Object.assign({}, who, { x: 540, y: 1790, s: 340, face, arms: up ? { L: [2.4, .3], R: [2.4, .3] } : still })); }
const grow = (lt, at) => easeInOut(clamp((lt - at) / .5));
const SUBW = "how often their mind wandered";

// A hook
SHOTS.push(mk(0, 1.52, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .05); badge(ctx, 'ZONING OUT AGAIN?', 540, 300, 80, FT.gold, -.03, 1); lecture(ctx, 330, 660, .62, t, { p: 1.4 }); dream(ctx, 795, 690, 340, 640, 960, t, 1); S(Object.assign({}, Q2, { x: 540, y: 1700, s: 880, face: { eyes: 'squint', mouth: 'smile', look: [.5, -.7], t }, arms: still }));
}));
SHOTS.push(mk(1.52, 3.28, 'whip', (ctx, lt, t) => {
  const k = easeInOut(clamp((lt - .72) / .35)); cam0(ctx, lt, '#ffe08a', 1.0, .04, 0); badge(ctx, 'THE 2-MINUTE TRICK', 540, 300, 80, '#fff', .02, 1); text(ctx, 'ZONING OUT', 320, 450, 64, INK, INK, 0); rrect(ctx, 190, 510, 260, 640, 20); fillStroke(ctx, 'rgba(255,255,255,.5)', 6); const h = 640 * (1 - .5 * k); rrect(ctx, 190, 1150 - h, 260, h, 20); fillStroke(ctx, k > .5 ? FT.green : FT.red, 10); if (k > .9) badge(ctx, 'CUT IN HALF', 320, 700, 62, FT.gold, -.06, pop(lt, 1.05)); S(Object.assign({}, Q2, { x: 760, y: 1560, s: 820, face: { eyes: k > .5 ? 'happy' : 'normal', mouth: k > .5 ? 'grin' : 'o', look: [-.8, -.2], t }, arms: { L: [1.7, .2], R: [.4, -.1] } }));
}));
// B study
SHOTS.push(mk(3.28, 5.04, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9b8ff', 1.0, .05, 0); badge(ctx, '2013 STUDY', 540, 310, 112, FT.gold, -.02, 1); path(ctx, [[160, 680], [540, 470], [920, 680]]); fillStroke(ctx, '#b4462e', 10); rrect(ctx, 190, 680, 700, 110, 6); fillStroke(ctx, '#fff1cf', 9); text(ctx, 'HARVARD', 540, 738, 72, INK, INK, 0); rrect(ctx, 210, 790, 660, 300, 4); fillStroke(ctx, '#f0d9a8', 9); for (let i = 0; i < 5; i++) { rrect(ctx, 232 + i * 143, 790, 48, 300, 8); fillStroke(ctx, '#fff', 8); } rrect(ctx, 150, 1090, 780, 44, 8); fillStroke(ctx, '#d9c7a0', 9); src(ctx, 1205); trio(ctx, t, 1860);
}));
SHOTS.push(mk(5.04, 6.4, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .05, 0); const n = Math.ceil(48 * clamp(lt / .7)); badge(ctx, n + ' STUDENTS', 540, 310, 110, FT.gold, .02, 1); for (let i = 0; i < n; i++) { const g = Math.floor((i % 12) / 4); S(Object.assign({}, [Q1, Q2, Q3][g], { x: 130 + (i % 12) * 66 + g * 45, y: 640 + Math.floor(i / 12) * 175, s: 165, face: { eyes: 'normal', mouth: 'smile', t }, arms: still })); } [['16', C0], ['16', C1], ['16', C2]].forEach(([a, c], i) => badge(ctx, 'group ' + (i + 1), 229 + i * 309, 1210, 50, c, 0, pop(lt, .75 + i * .1)));
}));
SHOTS.push(mk(6.4, 9.44, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .02); badge(ctx, lt < 2.24 ? 'ONE 21-MINUTE LECTURE' : '3 BREAKS', 540, 300, lt < 2.24 ? 66 : 100, lt < 2.24 ? '#fff' : FT.gold, -.02, 1); lecture(ctx, 540, 640, .8, t, { p: 4 * clamp(lt / 2.2), pause: lt > 2.24 }); for (let i = 0; i < 4; i++) { const k = pop(lt, 1.1 + i * .14); if (k > 0) badge(ctx, 'part ' + (i + 1), 165 + i * 250, 1060, 48, '#fff', 0, k); } for (let i = 0; i < 3; i++) { const k = pop(lt, 2.24 + i * .12); if (k > 0) { ctx.save(); ctx.translate(290 + i * 250, 1160); ctx.scale(k, k); circle(ctx, 0, 0, 44); fillStroke(ctx, FT.gold, 8); rrect(ctx, -18, -20, 12, 40, 3); ctx.fillStyle = INK; ctx.fill(); rrect(ctx, 6, -20, 12, 40, 3); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); } } trio(ctx, t, 1860);
}));
SHOTS.push(mk(9.44, 11.28, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, C0, 1.0, .05); badge(ctx, 'GROUP 1: MATH', 540, 310, 104, '#fff', -.02, 1); badge(ctx, 'in each break', 540, 445, 54, C0, 0, 1); paper(ctx, 540, 730, 720, 400, -.02); ['13 x 7 = ?', '9 x 14 = ?', '17 x 6 = ?'].forEach((q, i) => { if (lt > .25 + i * .3) text(ctx, q, 540, 615 + i * 115, 84, INK, INK, 0); }); S(Object.assign({}, Q1, { x: 540, y: 1700, s: 760, face: { eyes: 'normal', mouth: 'flat', look: [0, -.8], t }, arms: { L: [.4, -.1], R: [1.6, 1.6] } }));
}));
SHOTS.push(mk(11.28, 13.36, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, C1, 1.0, .04); badge(ctx, 'GROUP 2: READ ANSWERS', 540, 310, 65, '#fff', .02, 1); badge(ctx, 'in each break', 540, 430, 54, C1, 0, 1); qcard(ctx, 540, 755, .95, () => { if (lt > 1.1) answerText(ctx, 1); }, C1); S(Object.assign({}, Q2, { x: 540, y: 1740, s: 740, face: { eyes: 'normal', mouth: 'smile', look: [Math.sin(t * 6) * .5, -.8], t }, arms: still }));
}));
SHOTS.push(mk(13.36, 16.08, 'whip', (ctx, lt, t) => {
  const w = clamp((lt - 1.75) / .7); cam0(ctx, lt, C2, 1.0, .035); badge(ctx, 'GROUP 3: 2-MINUTE QUIZ', 540, 310, 65, '#fff', -.02, 1); badge(ctx, 'in each break', 540, 430, 54, C2, 0, 1); qcard(ctx, 540, 755, .95, () => { if (w > 0) answerText(ctx, w); else text(ctx, '?', 0, 115, 190 + Math.sin(t * 8) * 10, FT.purple, INK, 0); }, C2); if (w > 0 && w < 1) pencil(ctx, 160 + 760 * w, 890, 1); badge(ctx, 'no answers shown', 540, 1070, 54, FT.gold, .02, pop(lt, .9)); S(Object.assign({}, Q3, { x: 540, y: 1900, s: 480, face: { eyes: w > 0 ? 'happy' : 'normal', mouth: w > 0 ? 'grin' : 'flat', look: [.2, -.9], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
// C the check
SHOTS.push(mk(16.08, 17.92, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .05); badge(ctx, 'WHILE IT PLAYS...', 540, 300, 92, FT.gold, -.02, 1); lecture(ctx, 540, 700, .95, t, { p: 2.3 + lt * .1 }); trio(ctx, t, 1860); dream(ctx, 230, 1140, 230, 230, 1420, t, pop(lt, .7));
}));
SHOTS.push(mk(17.92, 19.28, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .05, 0); say(ctx, 540, 530, 880, 400, [['Is your mind', 104], ['wandering?', 118, FT.purple]], 60, 330, '#fff', .6 + .4 * backOut(clamp(lt / .18))); [['YES', FT.gold], ['NO', '#fff']].forEach(([a, c], i) => badge(ctx, a, 330 + i * 420, 1020, 96, c, i ? .04 : -.04, pop(lt, .35 + i * .2))); badge(ctx, 'asked once in every part', 540, 1180, 52, '#fff', 0, pop(lt, .6)); trio(ctx, t, 1860, { eyes: 'wide', mouth: 'o' });
}));
// D results
SHOTS.push(mk(19.28, 21.92, 'whip', (ctx, lt, t) => { chartShot(ctx, lt, t, '#4a1d2b', 'GROUP 1: MATH', SUBW, C0, [[41, grow(lt, 1.0)], [39, 0], [19, 0]], 0, 45, Q1, { eyes: 'squint', mouth: 'smile', t }); }));
SHOTS.push(mk(21.92, 23.6, 'cut', (ctx, lt, t) => { chartShot(ctx, lt, t, '#5a2a12', 'GROUP 2: READ ANSWERS', SUBW, C1, [[41, 1], [39, grow(lt, .75)], [19, 0]], 1, 45, Q2, { eyes: 'wide', mouth: 'o', look: [0, -.8], t }); }));
SHOTS.push(mk(23.6, 24.8, 'cut', (ctx, lt, t) => { chartShot(ctx, lt, t, '#0f4a34', 'GROUP 3: QUIZZED', SUBW, C2, [[41, 1], [39, 1], [19, grow(lt, .45)]], 2, 45, Q3, { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, 1); }));
SHOTS.push(mk(24.8, 26.24, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .05, 0); badge(ctx, 'SAME DAY: BIG TEST', 540, 310, 78, '#fff', -.02, 1); testSheet(ctx, 540, 720, 560, 620, .02, 0, 'FINAL TEST'); badge(ctx, 'on the whole lecture', 540, 1130, 60, FT.gold, .02, pop(lt, .3)); trio(ctx, t, 1860);
}));
SHOTS.push(mk(26.24, 29.12, 'cut', (ctx, lt, t) => { chartShot(ctx, lt, t, '#1b2a5a', 'TEST SCORES', "questions from the lecture's last part", FT.gold, [[70, grow(lt, 1.7)], [65, grow(lt, 2.0)], [89, grow(lt, .05)]], 2, 100, Q3, { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, 1); }));
// E why
SHOTS.push(mk(29.12, 30.32, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9f2d0', 1.0, .06, 0); badge(ctx, lt < .48 ? 'WHY?' : 'SCIENTISTS THINK...', 540, 320, lt < .48 ? 120 : 78, FT.gold, -.03, 1); brainShape(ctx, 540, 720, 1.05, .1); S(Object.assign({}, Q3, { x: 540, y: 1660, s: 680, face: { eyes: 'normal', mouth: 'o', look: [0, -.9], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
SHOTS.push(mk(30.32, 32.08, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9f2d0', 1.0, .05, 0); badge(ctx, 'QUIZ COMING? PAY ATTENTION', 540, 310, 54, FT.gold, .02, 1); const g = clamp(lt / .5); ctx.save(); ctx.globalAlpha = .75 * g; path(ctx, [[720, 960], [250, 520], [250, 880]]); ctx.fillStyle = '#ffe14d'; ctx.fill(); ctx.restore(); lecture(ctx, 330, 680, .6, t, { p: 2.5 }); halo2(ctx, 800, 960, 300 * g); brainShape(ctx, 800, 960, .52 + .02 * Math.sin(t * 12), g); S(Object.assign({}, Q3, { x: 540, y: 1900, s: 480, face: { eyes: 'wide', mouth: 'smile', look: [-.5, -.8], t }, arms: still }));
}));
// F fix
SHOTS.push(mk(32.08, 34.16, 'cut', (ctx, lt, t) => {
  const c = { x: 540, y: 900, z: 1.0 + lt * .025, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#7d62ff'); badge(ctx, 'EVERY 5 MINUTES', 540, 400, 90, '#fff', -.03, .5 + .5 * backOut(clamp(lt / .15))); [['PAUSE', C0, .88], ['QUIZ', FT.gold, 1.36], ['PLAY', C2, 1.68]].forEach(([w, col, at], i) => { const k = pop(lt, at, .15); if (k > 0) badge(ctx, w, 540, 630 + i * 215, 124, col, i % 2 ? .02 : -.02, k); }); S(Object.assign({}, Q3, { x: 540, y: 1840, s: 400, face: { eyes: 'happy', mouth: 'grin', look: [0, -.9], t }, arms: { L: [2.4, .3], R: [2.4, .3] } }));
}));
// G send
SHOTS.push(mk(34.16, 37.5, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.02, .012); rrect(ctx, 90, 270, 900, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend', 540, 365, 66, INK, INK, 0); text(ctx, 'who zones out in class', 540, 470, 66, FT.purple, INK, 0);
  dream(ctx, 760, 770, 340, 760, 1000, t, 1); S(Object.assign({}, Q3, { x: 270, y: 1590, s: 720, face: { eyes: 'happy', mouth: 'grin', look: [.6, -.1], t }, arms: { L: [.4, -.1], R: [1.7 + Math.sin(t * 6) * .1, .2] } })); S(Object.assign({}, Q2, { x: 760, y: 1590, s: 720, face: { eyes: 'squint', mouth: 'smile', t }, arms: still })); if (lt > .9) badge(ctx, 'Follow @flash_them_cards', 540, 1690, 54, FT.gold, .02, pop(lt, .9));
}));
