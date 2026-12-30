// Flashyah explainer 032: concept maps vs recalling from memory (Karpicke & Blunt 2011, Science, Experiment 1)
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

function src(ctx, y) { badge(ctx, 'Karpicke & Blunt (2011), Science', 540, y, 40, '#fff', 0, 1); }
const PICC = '#ffd0a1', WRDC = '#bfe0ff';
const NAMES = ['CUP', 'KEY', 'TREE', 'FISH', 'SUN', 'HOUSE'];
function icon(ctx, i, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (i === 0) { ctx.beginPath(); ctx.arc(70, 0, 38, 0, TAU); ctx.lineWidth = 30; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = FT.red; ctx.stroke(); path(ctx, [[-78, -72], [72, -72], [58, 78], [-64, 78]]); fillStroke(ctx, FT.red, 9); }
  if (i === 1) { rrect(ctx, -20, -14, 122, 28, 6); fillStroke(ctx, FT.yellow, 8); rrect(ctx, 48, 8, 20, 38, 4); fillStroke(ctx, FT.yellow, 7); rrect(ctx, 80, 8, 20, 46, 4); fillStroke(ctx, FT.yellow, 7); circle(ctx, -52, 0, 48); fillStroke(ctx, FT.yellow, 9); circle(ctx, -58, 0, 17); fillStroke(ctx, '#fff', 7); }
  if (i === 2) { rrect(ctx, -18, 20, 36, 82, 6); fillStroke(ctx, '#9a5a2e', 8); circle(ctx, -40, 0, 46); fillStroke(ctx, '#4cb06a', 8); circle(ctx, 42, 0, 46); fillStroke(ctx, '#4cb06a', 8); circle(ctx, 0, -42, 56); fillStroke(ctx, '#5cc97c', 8); }
  if (i === 3) { path(ctx, [[48, 0], [104, -50], [104, 50]]); fillStroke(ctx, '#3f8fe0', 8); ctx.beginPath(); ctx.ellipse(-14, 0, 84, 52, 0, 0, TAU); fillStroke(ctx, '#5fb0ff', 9); circle(ctx, -56, -12, 10); ctx.fillStyle = INK; ctx.fill(); }
  if (i === 4) { for (let k = 0; k < 8; k++) { const a = k * TAU / 8; line(ctx, Math.cos(a) * 66, Math.sin(a) * 66, Math.cos(a) * 98, Math.sin(a) * 98, 18); line(ctx, Math.cos(a) * 68, Math.sin(a) * 68, Math.cos(a) * 95, Math.sin(a) * 95, 9, FT.yellow); } circle(ctx, 0, 0, 52); fillStroke(ctx, FT.yellow, 9); }
  if (i === 5) { rrect(ctx, -66, -14, 132, 98, 5); fillStroke(ctx, '#fff1cf', 8); path(ctx, [[-90, -10], [0, -92], [90, -10]]); fillStroke(ctx, FT.red, 9); rrect(ctx, -20, 26, 40, 58, 4); fillStroke(ctx, '#9a5a2e', 7); }
  ctx.restore(); }
// a pair on one card: left | right. kind 'pic' or 'word'; o.hide = right side is a question mark
function pair(ctx, x, y, s, a, b, kind, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); paper(ctx, 0, 0, 800, 360); ctx.fillStyle = kind === 'pic' ? PICC : WRDC; rrect(ctx, -396, -176, 792, 40, 12); ctx.fill(); line(ctx, 0, -120, 0, 145, 7, '#c3c8d6');
  [[a, -200], [b, 200]].forEach(([i, dx], n) => { if (n && o.hide) { text(ctx, '?', dx, 25, 230, FT.purple, INK, 0); return; } if (kind === 'pic') icon(ctx, i, dx, 20, 1.25); else text(ctx, NAMES[i], dx, 25, NAMES[i].length > 4 ? 92 : 108, INK, INK, 0); }); ctx.restore(); }
// "how sure" slider, v 0..1
function sure(ctx, x, y, w, v, col, lab) { if (lab) text(ctx, lab, x, y - 78, 54, INK, INK, 0); rrect(ctx, x - w / 2, y - 30, w, 60, 30); fillStroke(ctx, '#fff', 8); if (v > .03) { rrect(ctx, x - w / 2, y - 30, Math.max(60, w * v), 60, 30); fillStroke(ctx, col, 8); } circle(ctx, x - w / 2 + Math.max(30, w * v), y, 46); fillStroke(ctx, '#fff', 9); }
function tag(ctx, x, y, s, rot, l1, l2, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); path(ctx, [[-350, 0], [-250, -130], [350, -130], [350, 130], [-250, 130]]); fillStroke(ctx, col || FT.gold, 10); circle(ctx, -270, 0, 22); fillStroke(ctx, '#fff', 8); text(ctx, l1, 45, -46, 92, INK, INK, 0); if (l2) text(ctx, l2, 45, 56, 92, INK, INK, 0); ctx.restore(); }
function box(ctx, x, y, w, h, s1, s2, col) { rrect(ctx, x - w / 2, y - h / 2, w, h, 26); fillStroke(ctx, col, 9); text(ctx, s1, x, y - (s2 ? 34 : 0), 48, INK, INK, 0); if (s2) text(ctx, s2, x, y + 36, 48, INK, INK, 0); }
function flow(ctx, y, to1, to2, col, ok, k) { box(ctx, 240, y, 300, 200, 'YOUR', 'TYPE', FT.gold); arrow(ctx, 405, 625, y, ok ? FT.green : FT.red, k); box(ctx, 840, y, 300, 200, to1, to2, col); if (k > .95) chip(ctx, 515, y, ok, .9); }

const SPK = '#ffd0a1', BEAT = '#bfe0ff', SNG = '#c9b8ff';
function note(ctx, x, y, s, col = FT.purple, r = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); line(ctx, 22, 0, 22, -120, 20, INK); line(ctx, 22, -118, 74, -84, 26, INK); line(ctx, 22, 0, 22, -118, 8, col); line(ctx, 24, -116, 70, -86, 12, col); ctx.beginPath(); ctx.ellipse(-8, 2, 36, 26, -.35, 0, TAU); fillStroke(ctx, col, 8); ctx.restore(); }
function notes(ctx, t, pts, s = 1) { pts.forEach(([x, y], i) => note(ctx, x, y + Math.sin(t * 6 + i * 1.7) * 18, s * (.9 + .15 * Math.sin(i * 2.3)), PCOL[i % 4], Math.sin(t * 4 + i) * .18)); }
function mic(ctx, x, y, s, r = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(s, s); path(ctx, [[-20, 30], [20, 30], [12, 190], [-12, 190]]); fillStroke(ctx, '#3a3d4a', 8); circle(ctx, 0, 0, 48); fillStroke(ctx, '#c3c8d6', 9); line(ctx, -34, 24, 34, 24, 10); ctx.restore(); }
function headset(ctx, x, y, s) { ctx.beginPath(); ctx.arc(x, y - s * .765, s * .185, Math.PI, TAU); ctx.lineWidth = s * .035; ctx.strokeStyle = INK; ctx.stroke(); for (const d of [-1, 1]) { rrect(ctx, x + d * s * .185 - s * .035, y - s * .81, s * .07, s * .12, s * .025); fillStroke(ctx, FT.red, s * .012); } }
// phrase card: Hungarian on top, English under it
function phrase(ctx, x, y, w, hu, en, o = {}) { const sc = o.sc == null ? 1 : o.sc; if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(sc * w / 700, sc * w / 700); paper(ctx, 0, 0, 700, 300); ctx.fillStyle = o.col || FT.gold; rrect(ctx, -346, -146, 692, 36, 12); ctx.fill(); text(ctx, hu, 0, en ? -32 : 16, o.z || 108, INK, INK, 0); if (en) text(ctx, en, 0, 86, 58, '#6b7386', INK, 0); ctx.restore(); }
function speaker(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -160, 220, 320, 28); fillStroke(ctx, '#3a3d4a', 9); circle(ctx, 0, -85, 38); fillStroke(ctx, '#c3c8d6', 8); circle(ctx, 0, 50, 76 + Math.sin(t * 24) * 5); fillStroke(ctx, '#c3c8d6', 9); circle(ctx, 0, 50, 28); fillStroke(ctx, '#3a3d4a', 6); ctx.restore(); }
const PH = [['Hol van?', 'Where is it?'], ['Nem értem', "I don't understand"], ['Igen, köszönöm', 'Yes, thank you']];
const LB = [['spoken', SPK], ['to a beat', BEAT], ['sung', SNG]];
function chart(ctx, vals, max, hot) { const base = 1000, H = 470; line(ctx, 110, base, 970, base, 12, '#fff'); vals.forEach(([v, k], i) => { const x = 235 + i * 305, h = H * v / max * k; if (k > 0) { rrect(ctx, x - 115, base - h, 230, h, 14); fillStroke(ctx, LB[i][1], 9); bigNum(ctx, (v * k).toFixed(1), x, base - h + (h > 240 ? 90 : -62), i === hot ? 135 : 104, 1, i === 2 ? FT.yellow : '#fff'); } text(ctx, LB[i][0], x, base + 55, 56, LB[i][1], INK, 6); }); }
function chartBG(ctx, lt, title, sub, z = 1) { applyCam(ctx, { x: 540, y: 960, z: z + lt * .02, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, title, 540, 300, 76, FT.gold, -.02, 1); text(ctx, sub, 540, 415, 50, '#fff', INK, 6); src(ctx, 1165); }
const sing = t => Math.sin(t * 9) > -.3 ? 'o' : 'grin';

const MAPC = '#ffb4b4', MEMC = '#a7f0bb';
const NP = [[-270, -190], [270, -190], [-285, 180], [285, 180], [0, -290], [0, 285]], NC = ['#ffc4d0', '#bfe0ff', '#ffe08a', '#c9b8ff', '#b7f7c8', '#ffd0a1'];
const OTT = ['FUR', 'FOOD', 'OCEAN', 'PAWS', 'SHELLS', 'BABIES'], BIO = ['CELLS', 'GENES', 'PLANTS', 'FOOD', 'ANIMALS', 'WATER'];
// mind map, grows branch by branch with k 0..1
function mmap(ctx, x, y, s, k, c, labs, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); paper(ctx, 0, 0, 860, 760);
  NP.forEach(([nx, ny], i) => { const a = clamp(k * 6 - i); if (a <= 0) return; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(nx * .7 * a, ny * .2 * a, nx * a, ny * a); ctx.lineWidth = 16; ctx.strokeStyle = PCOL[i % 4]; ctx.stroke(); });
  NP.forEach(([nx, ny], i) => { const a = clamp(k * 6 - i - .4) ; if (a <= 0) return; ctx.save(); ctx.translate(nx, ny); ctx.scale(backOut(a), backOut(a)); ctx.beginPath(); ctx.ellipse(0, 0, 125, 62, 0, 0, TAU); fillStroke(ctx, NC[i], 8); text(ctx, labs[i], 0, 2, 46, INK, INK, 0); ctx.restore(); });
  ctx.beginPath(); ctx.ellipse(0, 0, 175, 78, 0, 0, TAU); fillStroke(ctx, FT.gold, 10); text(ctx, c, 0, 2, 50, INK, INK, 0); ctx.restore(); }
function otter(ctx, x, y, s, t = 0) { ctx.save(); ctx.translate(x, y + Math.sin(t * 3) * 6); ctx.scale(s, s); const B = '#9a6440', L = '#e8cba6';
  path(ctx, [[150, 0], [265, -45], [275, 0], [160, 45]]); fillStroke(ctx, B, 9); ctx.beginPath(); ctx.ellipse(20, 10, 175, 74, 0, 0, TAU); fillStroke(ctx, B, 9); ctx.beginPath(); ctx.ellipse(35, -14, 118, 42, 0, 0, TAU); ctx.fillStyle = L; ctx.fill();
  for (const ex of [-205, -95]) { circle(ctx, ex, -88, 20); fillStroke(ctx, B, 8); } circle(ctx, -150, -40, 76); fillStroke(ctx, B, 9); ctx.beginPath(); ctx.ellipse(-150, -18, 48, 36, 0, 0, TAU); ctx.fillStyle = L; ctx.fill();
  for (const ex of [-178, -122]) { circle(ctx, ex, -58, 9); ctx.fillStyle = INK; ctx.fill(); } ctx.beginPath(); ctx.ellipse(-150, -34, 15, 10, 0, 0, TAU); ctx.fillStyle = INK; ctx.fill(); ctx.beginPath(); ctx.arc(-150, -20, 18, .3, Math.PI - .3); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  for (const px of [-20, 40]) { ctx.beginPath(); ctx.ellipse(px, -52, 20, 28, .2, 0, TAU); fillStroke(ctx, B, 7); } ctx.beginPath(); ctx.ellipse(10, -86, 46, 26, 0, 0, TAU); fillStroke(ctx, '#ffd9c9', 7); ctx.restore(); }
function otterText(ctx, x, y, s, rot, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); paper(ctx, 0, 0, 560, 700); text(ctx, 'SEA OTTERS', 0, -275, 72, INK, INK, 0); ctx.save(); rrect(ctx, -235, -215, 470, 210, 14); ctx.clip(); ctx.fillStyle = '#8fd0ff'; ctx.fillRect(-235, -215, 470, 210); ctx.fillStyle = '#4aa8ff'; ctx.fillRect(-235, -90, 470, 90); ctx.restore(); otter(ctx, -10, -92, .68, t); for (let i = 0; i < 7; i++) line(ctx, -225, 45 + i * 42, i === 6 ? 60 : 225, 45 + i * 42, 11, '#b9bfce'); ctx.restore(); }
// blank sheet filled from memory, k 0..1
function recall(ctx, x, y, s, k, rot, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); paper(ctx, 0, 0, 640, 700); text(ctx, 'WHAT I REMEMBER', 0, -285, 58, INK, INK, 0); const n = k * 8; for (let i = 0; i < 8; i++) { const a = clamp(n - i), yy = -200 + i * 64; line(ctx, -270, yy + 22, 270, yy + 22, 4, '#dfe2ea'); if (a > 0) { ctx.beginPath(); ctx.moveTo(-260, yy); for (let q = 0; q <= 500 * a * (i % 3 === 2 ? .7 : 1); q += 12) ctx.lineTo(-260 + q, yy + Math.sin(q * .13 + i) * 11); ctx.lineWidth = 9; ctx.strokeStyle = FT.purple; ctx.stroke(); } if (a > 0 && a < 1) pencil(ctx, -260 + 500 * a, yy + 8, .8); } ctx.restore(); }
function seg(ctx, x, y, w, h, a, b, col, k = 1) { if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(x - 8, y - 8, (w + 16) * k, h + 16); ctx.clip(); rrect(ctx, x, y, w, h, 14); fillStroke(ctx, col, 7); text(ctx, a, x + w / 2, y + h / 2 - 25, w < 170 ? 40 : 48, INK, INK, 0); text(ctx, b + ' min', x + w / 2, y + h / 2 + 28, w < 170 ? 38 : 46, INK, INK, 0); ctx.restore(); }
const RDC = '#fffdf5';
function lineMap(ctx, y, k) { const u = 28; seg(ctx, 120, y, 5 * u, 140, 'READ', '5', RDC, clamp(k * 6)); seg(ctx, 120 + 5 * u, y, 25 * u, 140, 'DRAW THE MAP', '25', MAPC, clamp((k * 6 - 1) / 5)); }
function lineMem(ctx, y, k) { const u = 28; [[0, 5, 'READ', RDC], [5, 10, 'RECALL', MEMC], [15, 5, 'READ', RDC], [20, 10, 'RECALL', MEMC]].forEach(([s, d, l, c]) => seg(ctx, 120 + s * u, y, d * u, 140, l, '' + d, c, clamp((k * 30 - s) / d))); }
function two(ctx, v, hot) { const base = 1000, H = 560; line(ctx, 160, base, 920, base, 12, '#fff'); [['MAP', MAPC], ['MEMORY', MEMC]].forEach(([l, c], i) => { const x = 340 + i * 400, k = v[i][1], h = H * v[i][0] / 72 * k; if (k > 0) { rrect(ctx, x - 145, base - h, 290, h, 14); fillStroke(ctx, c, 9); bigNum(ctx, Math.round(v[i][0] * k) + '%', x, base - Math.max(h, 170) + 95, i === hot ? 150 : 122, 1, i ? FT.yellow : '#fff'); } text(ctx, l + ' GROUP', x, base + 58, 45, c, INK, 6); }); }

// A hook
SHOTS.push(mk(0, 1.26, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .06, 0); mmap(ctx, 540, 740, 1.0, .62 + lt * .5, 'BIOLOGY', BIO, -.02); badge(ctx, 'PRETTY. BUT WEAK.', 540, 290, 82, FT.gold, -.03, 1); S(Object.assign({}, P1, { x: 540, y: 1890, s: 460, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [2.3, .3], R: [2.3, .3] } })); 
}));
SHOTS.push(mk(1.26, 2.72, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, MAPC, 1.02, .06, 0); badge(ctx, 'PRETTY. BUT WEAK.', 540, 290, 82, FT.gold, -.03, 1); mmap(ctx, 270, 960, .42, 1, 'BIOLOGY', BIO, -.08); brainShape(ctx, 660, 690, 1.0, 0); ctx.fillStyle = '#ffb3c7'; ctx.fillRect(625, 735, 105, 105); for (const ex of [585, 745]) { circle(ctx, ex, 660, 40); fillStroke(ctx, '#fff', 8); circle(ctx, ex - 14, 672, 14); ctx.fillStyle = INK; ctx.fill(); ctx.fillStyle = '#ffb3c7'; ctx.fillRect(ex - 46, 614, 92, 38); line(ctx, ex - 46, 652, ex + 46, 652, 9); } line(ctx, 625, 768, 705, 760, 12); badge(ctx, 'meh.', 850, 960, 100, '#fff', .08, pop(lt, .45)); S(Object.assign({}, P1, { x: 540, y: 1880, s: 500, face: { eyes: 'wide', mouth: 'flat', look: [.3, -.9], t }, arms: still }));
}));
// B study
SHOTS.push(mk(2.72, 4.5, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9b8ff', 1.0, .035, 0); badge(ctx, '2011 STUDY', 540, 310, 112, FT.gold, -.02, 1); path(ctx, [[160, 680], [540, 470], [920, 680]]); fillStroke(ctx, '#3f5a8a', 10); rrect(ctx, 170, 680, 740, 110, 6); fillStroke(ctx, '#fff1cf', 9); text(ctx, 'PURDUE UNIVERSITY', 540, 736, 60, INK, INK, 0); rrect(ctx, 210, 790, 660, 300, 4); fillStroke(ctx, '#d8d3c6', 9); for (let i = 0; i < 5; i++) { rrect(ctx, 232 + i * 143, 790, 48, 300, 8); fillStroke(ctx, '#fff', 8); } rrect(ctx, 150, 1090, 780, 44, 8); fillStroke(ctx, '#b9b3a4', 9); src(ctx, 1200); trio(ctx, t, 1860);
}));
SHOTS.push(mk(4.5, 7.72, 'cut', (ctx, lt, t) => {
  const z = lt > 1.55 ? 1 : 0; cam0(ctx, lt, '#ffe08a', 1.0 + z * .05, .025, 0); badge(ctx, z ? 'A TEXT ON SEA OTTERS' : 'EVERYONE READS THIS', 540, 295, 70, FT.gold, z ? .02 : -.02, 1); if (!z) { otterText(ctx, 540, 770, .98 * (.85 + .15 * backOut(clamp(lt / .2))), -.02, t); } else { ctx.save(); rrect(ctx, 110, 420, 860, 720, 40); ctx.clip(); ctx.fillStyle = '#8fd0ff'; ctx.fillRect(100, 400, 900, 800); ctx.fillStyle = '#4aa8ff'; ctx.fillRect(100, 800, 900, 400); otter(ctx, 530, 800, 1.5, t); ctx.restore(); rrect(ctx, 110, 420, 860, 720, 40); fillStroke(ctx, null, 10); } trio(ctx, t, 1870, { eyes: z ? 'happy' : 'normal' });
}));
// C map group
SHOTS.push(mk(7.72, 9.8, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, MAPC, 1.0, .03, 0); badge(ctx, '20 STUDENTS: MAP GROUP', 540, 290, 68, '#fff', -.02, 1); mmap(ctx, 540, 745, 1.0, clamp(lt / 1.7), 'SEA OTTER', OTT, 0); badge(ctx, 'concept map = a mind map of facts', 540, 1195, 46, FT.gold, 0, pop(lt, .5)); S(Object.assign({}, P2, { x: 540, y: 1870, s: 460, face: { eyes: 'normal', mouth: 'smile', look: [0, -.8], t }, arms: { L: [.4, -.1], R: [2.2 + Math.sin(t * 14) * .15, .3] } }));
}));
SHOTS.push(mk(9.8, 11.22, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, MAPC, 1.02, .05, 0); badge(ctx, 'TEXT STILL OPEN', 540, 290, 98, FT.gold, .02, 1); otterText(ctx, 285, 780, .74, -.04, t); mmap(ctx, 755, 790, .52, 1, 'SEA OTTER', OTT, .04); const k = clamp(lt / .5); ctx.save(); arrow(ctx, 400, 610, 1120, FT.red, k); ctx.restore(); text(ctx, 'look', 290, 1120, 66, INK, INK, 0); text(ctx, 'draw', 780, 1120, 66, INK, INK, 0); S(Object.assign({}, P2, { x: 540, y: 1870, s: 460, face: { eyes: 'normal', mouth: 'smile', look: [Math.sin(t * 7) > 0 ? .8 : -.8, -.7], t }, arms: still }));
}));
// D memory group
SHOTS.push(mk(11.22, 13.0, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, MEMC, 1.0, .04, 0); badge(ctx, '20 STUDENTS: MEMORY GROUP', 540, 290, 54, '#fff', -.02, 1); const k = easeInOut(clamp((lt - .55) / .55)); otterText(ctx, 540 + k * 900, 770, .95, k * .5, t); if (k > .3) badge(ctx, 'TEXT AWAY', 540, 760, 130, FT.gold, -.04, pop(lt, .85)); S(Object.assign({}, P3, { x: 540, y: 1870, s: 460, face: { eyes: 'normal', mouth: 'smile', look: [k * .9, -.7], t }, arms: { L: [.4, -.1], R: [2.0, .2] } }));
}));
SHOTS.push(mk(13.0, 14.56, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, MEMC, 1.02, .04, 0); badge(ctx, 'WRITE WHAT YOU REMEMBER', 540, 290, 57, FT.gold, .02, 1); recall(ctx, 540, 770, 1.02, clamp(lt / 1.45), .01, t); S(Object.assign({}, P3, { x: 540, y: 1870, s: 460, face: { eyes: 'normal', mouth: 'flat', look: [.2, .8], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
SHOTS.push(mk(14.56, 16.54, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, MEMC, 1.0, .035, 0); badge(ctx, 'THEN ONE MORE ROUND', 540, 290, 70, FT.gold, -.02, 1); const a = pop(lt, .05), b = pop(lt, 1.0); if (a > 0) otterText(ctx, 285, 760, .78 * a, -.03, t); if (b > 0) recall(ctx, 780, 760, .72 * b, clamp((lt - 1.0) / .9), .03, t); text(ctx, 'read again', 285, 1110, 64, INK, INK, 0); if (b > 0) text(ctx, 'recall again', 780, 1110, 64, INK, INK, 0); S(Object.assign({}, P3, { x: 540, y: 1870, s: 460, face: { eyes: 'normal', mouth: 'smile', look: [lt < 1 ? -.8 : .8, -.7], t }, arms: still }));
}));
// E same time
SHOTS.push(mk(16.54, 17.98, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .03, 0); badge(ctx, '30 MINUTES EACH', 540, 300, 90, FT.gold, -.02, 1); const k = clamp(.25 + lt / .9); text(ctx, 'MAP GROUP', 540, 480, 60, INK, INK, 0); lineMap(ctx, 530, k); text(ctx, 'MEMORY GROUP', 540, 800, 60, INK, INK, 0); lineMem(ctx, 850, k); badge(ctx, 'same text, same time', 540, 1140, 60, '#fff', .01, pop(lt, .6)); [[P2, 330], [P3, 750]].forEach(([p, x]) => S(Object.assign({}, p, { x, y: 1870, s: 440, face: { eyes: 'normal', mouth: 'smile', look: [0, -.8], t }, arms: still })));
}));
// F test
SHOTS.push(mk(17.98, 19.9, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .035, 0); badge(ctx, 'ONE WEEK LATER', 540, 300, 92, FT.gold, -.02, 1); for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(156 + i * 128, 500); ctx.scale(.54, .54); day(ctx, 0, 0, '' + (i + 1), 1, 1, 230); ctx.restore(); cross(ctx, 156 + i * 128, 520, 24, clamp((lt - i * .1) / .12), 13); } const k = pop(lt, .85); if (k > 0) { ctx.save(); ctx.translate(540, 890); ctx.scale(k, k); testSheet(ctx, 0, 0, 520, 520, -.02, 0, 'OTTER TEST'); ctx.restore(); } [[P2, 200], [P3, 880]].forEach(([p, x]) => S(Object.assign({}, p, { x, y: 1870, s: 440, face: { eyes: 'wide', mouth: 'flat', look: [0, -.8], t }, arms: still })));
}));
SHOTS.push(mk(19.9, 22.06, 'whip', (ctx, lt, t) => {
  applyCam(ctx, { x: 540, y: 960, z: 1 + lt * .02, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, 'SCORE A WEEK LATER', 540, 300, 82, FT.gold, -.02, 1); two(ctx, [[45, grow(lt, .8)], [67, 0]], 0); src(ctx, 1165); S(Object.assign({}, P2, { x: 540, y: 1870, s: 400, face: { eyes: 'wide', mouth: 'flat', look: [-.4, -.8], t }, arms: still }));
}));
SHOTS.push(mk(22.06, 23.98, 'cut', (ctx, lt, t) => {
  applyCam(ctx, { x: 540, y: 960, z: 1.03 + lt * .02, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, 'SCORE A WEEK LATER', 540, 300, 82, FT.gold, -.02, 1); two(ctx, [[45, 1], [67, grow(lt, .85)]], 1); src(ctx, 1165); S(Object.assign({}, P3, { x: 540, y: 1870, s: 400, face: { eyes: 'happy', mouth: 'grin', look: [.4, -.8], t }, arms: lt > 1 ? { L: [2.4, .3], R: [2.4, .3] } : still }));
}));
// G why
SHOTS.push(mk(23.98, 25.9, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .035, 0); badge(ctx, 'WHY?', 540, 310, 130, FT.gold, -.02, 1); brainShape(ctx, 330, 760, .8, clamp(lt / .8)); const k = easeInOut(clamp((lt - .5) / .9)); line(ctx, 390, 820, lerp(390, 700, k), 820 - k * 40, 10, INK); wordCard(ctx, lerp(390, 765, k), lerp(820, 760, k), 410, 'THICK FUR', FT.yellow, .04, .4 + .6 * k); badge(ctx, 'PULL IT OUT OF YOUR HEAD', 540, 1110, 62, '#fff', .01, pop(lt, .6)); S(Object.assign({}, P3, { x: 540, y: 1870, s: 460, face: { eyes: 'normal', mouth: 'smile', look: [.4, -.9], t }, arms: { L: [.4, -.1], R: [2.2, .2] } }));
}));
SHOTS.push(mk(25.9, 27.02, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.04, .05, 0); badge(ctx, 'AND IT STICKS', 540, 310, 96, FT.gold, .02, 1); brainShape(ctx, 540, 760, 1.15, 1); halo2(ctx, 540, 760, 330); wordCard(ctx, 540, 740, 400, 'THICK FUR', FT.yellow, -.03, 1.15 * (.8 + .2 * backOut(clamp(lt / .25)))); badge(ctx, 'practice at remembering', 540, 1140, 60, '#fff', 0, pop(lt, .3)); S(Object.assign({}, P3, { x: 540, y: 1870, s: 460, face: { eyes: 'happy', mouth: 'grin', look: [0, -.9], t }, arms: { L: [2.4, .3], R: [2.4, .3] } }));
}));
SHOTS.push(mk(27.02, 28.52, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, FT.gold, 1.02, .05, 0); badge(ctx, "DON'T COPY IT.", 540, 420, 100, '#fff', -.03, 1); badge(ctx, 'RECALL IT.', 540, 720, 142, MEMC, .03, pop(lt, .8, .16)); S(Object.assign({}, P1, { x: 540, y: 1880, s: 480, face: { eyes: lt > .8 ? 'happy' : 'normal', mouth: lt > .8 ? 'grin' : 'flat', look: [0, -.6], t }, arms: lt > .8 ? { L: [2.4, .3], R: [2.4, .3] } : still }));
}));
// H fix
SHOTS.push(mk(28.52, 29.52, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#7d62ff', 1.0, .06, 0); badge(ctx, '1. CLOSE THE BOOK', 540, 310, 92, FT.gold, -.02, 1); if (lt < .42) openBook(ctx, 540, 700, 1.4, lt / .42, t); else book(ctx, 540, 780, 480, 600 * (.9 + .1 * backOut(clamp((lt - .42) / .2))), FT.red, -.05, 'NOTES'.slice(0, 0)); if (lt >= .42) text(ctx, 'NOTES', 540, 760, 110, '#fff', INK, 10); S(Object.assign({}, P1, { x: 540, y: 1870, s: 460, face: { eyes: 'normal', mouth: 'smile', look: [0, -.8], t }, arms: still }));
}));
SHOTS.push(mk(29.52, 31.24, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#7d62ff', 1.02, .04, 0); badge(ctx, '2. QUIZ YOURSELF', 540, 310, 86, FT.gold, .02, 1); flashCard(ctx, 540, 770, 740, 640, Math.sin(t * 4) * .02, easeInOut(clamp((lt - .8) / .35)), 'What keeps sea otters warm?', 'Thick fur'); S(Object.assign({}, P1, { x: 540, y: 1870, s: 460, face: { eyes: 'happy', mouth: lt > .8 ? 'grin' : 'smile', look: [0, -.8], t }, arms: lt > 1 ? { L: [2.3, .3], R: [2.3, .3] } : still }));
}));
// I send
SHOTS.push(mk(31.24, 35.2, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.02, .012, 0); rrect(ctx, 90, 260, 900, 230, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend with', 540, 335, 58, INK, INK, 0); text(ctx, 'the 12 color mind map', 540, 418, 62, FT.purple, INK, 0);
  mmap(ctx, 540, 850, .82, clamp(lt / 1.6), 'BIOLOGY', BIO, Math.sin(t * 2) * .015); S(Object.assign({}, P3, { x: 540, y: 1900, s: 330, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [2.2 + Math.sin(t * 6) * .15, .3], R: [2.2, .3] } })); for (let i = 0; i < 12; i++) { ctx.save(); ctx.translate(130 + i * 75, 1235); ctx.rotate(Math.PI - .5); ctx.scale(.42, .42); path(ctx, [[0, 0], [-16, -34], [-16, -170], [16, -170], [16, -34]]); fillStroke(ctx, `hsl(${i * 30},85%,62%)`, 9); ctx.restore(); } if (lt > .8) badge(ctx, 'Follow @flash_them_cards', 540, 1500, 54, FT.gold, .01, pop(lt, .8));
}));
