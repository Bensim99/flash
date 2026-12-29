// Flashyah explainer 030: "visual learner" is a study myth (Knoll, Otani, Skeel & Van Horn 2016, British Journal of Psychology)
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

function src(ctx, y) { badge(ctx, 'Knoll et al. (2016), British J. of Psychology', 540, y, 40, '#fff', 0, 1); }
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

// A hook
SHOTS.push(mk(0, .92, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .06); badge(ctx, 'VISUAL LEARNER?', 540, 300, 92, FT.gold, -.03, 1); bubble(ctx, 540, 650, 760, 400, 545, 940); [2, 0, 4].forEach((n, i) => icon(ctx, n, 320 + i * 220, 650 + Math.sin(t * 7 + i) * 8, .95)); S(Object.assign({}, P1, { x: 540, y: 1800, s: 860, face: { eyes: 'happy', mouth: 'grin', look: [0, -.6], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
SHOTS.push(mk(.92, 2.28, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffb4b4', 1.0, .05, 0); const k = pop(lt, .62, .16); tag(ctx, 540, 565, 1.05, -.04, 'VISUAL', 'LEARNER', '#fff'); badge(ctx, "THAT'S A...", 540, 310, 84, '#fff', .02, 1); if (k > 0) badge(ctx, 'STUDY MYTH', 540, 815, 124, FT.red, -.05, k); S(Object.assign({}, P1, { x: 540, y: 1720, s: 780, face: { eyes: 'wide', mouth: 'o', look: [0, -.8], t }, arms: k > 0 ? { L: [2.4, .3], R: [2.4, .3] } : still }));
}));
// B study
SHOTS.push(mk(2.28, 3.94, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9b8ff', 1.0, .05, 0); badge(ctx, '2016 STUDY', 540, 310, 112, FT.gold, -.02, 1); path(ctx, [[160, 680], [540, 470], [920, 680]]); fillStroke(ctx, '#7a1f3a', 10); rrect(ctx, 170, 680, 740, 110, 6); fillStroke(ctx, '#fff1cf', 9); text(ctx, 'CENTRAL MICHIGAN UNIV.', 540, 736, 50, INK, INK, 0); rrect(ctx, 210, 790, 660, 300, 4); fillStroke(ctx, '#f0d9a8', 9); for (let i = 0; i < 5; i++) { rrect(ctx, 232 + i * 143, 790, 48, 300, 8); fillStroke(ctx, '#fff', 8); } rrect(ctx, 150, 1090, 780, 44, 8); fillStroke(ctx, '#d9c7a0', 9); src(ctx, 1205); trio(ctx, t, 1860);
}));
SHOTS.push(mk(3.94, 5.72, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .05, 0); const n = Math.ceil(52 * clamp(lt / .7)); badge(ctx, n + ' STUDENTS', 540, 310, 110, FT.gold, .02, 1); for (let i = 0; i < n; i++) S(Object.assign({}, [P1, P2, P3][(i * 7) % 3], { x: 120 + (i % 13) * 70, y: 640 + Math.floor(i / 13) * 170, s: 165, face: { eyes: 'normal', mouth: 'smile', t }, arms: still })); badge(ctx, 'all women, about 19 years old', 540, 1215, 50, '#fff', 0, pop(lt, .8)); trio(ctx, t, 1860);
}));
SHOTS.push(mk(5.72, 8.84, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .025, 0); badge(ctx, 'FIRST: A QUIZ', 540, 300, 96, '#fff', -.02, 1); badge(ctx, 'which one are you?', 540, 430, 58, FT.gold, .01, 1);
  const a = pop(lt, 1.0), b = pop(lt, 2.2); [[320, a, PICC, 'PICTURE'], [760, b, WRDC, 'WORD']].forEach(([x, k, c, w], i) => { if (k <= 0) return; ctx.save(); ctx.translate(x, 790); ctx.scale(k, k); paper(ctx, 0, 0, 400, 500, i ? .02 : -.02); ctx.fillStyle = c; rrect(ctx, -182, -230, 364, 280, 20); ctx.fill(); if (i) text(ctx, 'ABC', 0, -90, 150, INK, INK, 0); else icon(ctx, 4, 0, -90, 1.15); text(ctx, w, 0, 115, 76, INK, INK, 0); text(ctx, 'person', 0, 190, 64, INK, INK, 0); ctx.restore(); });
  S(Object.assign({}, P1, { x: 540, y: 1860, s: 440, face: { eyes: 'normal', mouth: b > 0 ? 'o' : 'smile', look: [b > 0 ? .6 : -.6, -.8], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
SHOTS.push(mk(8.84, 10.98, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, PICC, 1.0, .04); badge(ctx, '30 PAIRS OF PICTURES', 540, 310, 74, '#fff', -.02, 1); const i = Math.floor(lt / .72); pair(ctx, 540, 740, 1.02 * (.85 + .15 * backOut(clamp((lt - i * .72) / .16))), [0, 2, 3][i] || 0, [1, 5, 4][i] || 1, 'pic', { rot: i % 2 ? .02 : -.02 }); badge(ctx, '6 seconds per pair', 540, 1040, 58, FT.gold, .01, pop(lt, .5)); trio(ctx, t, 1860);
}));
SHOTS.push(mk(10.98, 12.42, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, WRDC, 1.0, .04); badge(ctx, '30 PAIRS OF WORDS', 540, 310, 80, '#fff', .02, 1); const i = Math.floor(lt / .6); pair(ctx, 540, 740, 1.02 * (.85 + .15 * backOut(clamp((lt - i * .6) / .16))), [2, 3, 0][i] || 0, [1, 4, 5][i] || 1, 'word', { rot: i % 2 ? .02 : -.02 }); badge(ctx, '6 seconds per pair', 540, 1040, 58, FT.gold, .01, 1); trio(ctx, t, 1860);
}));
// C the guess
SHOTS.push(mk(12.42, 15.24, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .03, 0); badge(ctx, 'AFTER EACH PAIR: GUESS', 540, 300, 66, FT.gold, -.02, 1); pair(ctx, 540, 575, .82, 0, 1, 'pic'); const k = pop(lt, 1.4); if (k > 0) { text(ctx, 'Will I remember this?', 540, 830, 76, FT.purple, INK, 0); sure(ctx, 540, 965, 700, .5 + .32 * Math.sin((lt - 1.4) * 5), FT.purple); text(ctx, '0%', 190, 1070, 52, INK, INK, 0); text(ctx, '100%', 890, 1070, 52, INK, INK, 0); } S(Object.assign({}, P1, { x: 540, y: 1860, s: 440, face: { eyes: 'normal', mouth: 'flat', look: [0, -.9], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
SHOTS.push(mk(15.24, 17.8, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, PICC, 1.0, .035, 0); badge(ctx, 'PICTURE PEOPLE', 540, 310, 100, '#fff', -.02, 1); [[0, 1], [2, 5]].forEach(([a, b], i) => pair(ctx, 300 + i * 480, 560, .54, a, b, 'pic', { rot: i ? .03 : -.03 })); sure(ctx, 540, 860, 720, .4 + .5 * easeInOut(clamp((lt - .75) / .7)), FT.green, 'how sure they felt'); badge(ctx, 'EXTRA SURE!', 540, 1010, 84, FT.gold, -.03, pop(lt, 1.2)); S(Object.assign({}, P1, { x: 540, y: 1860, s: 440, face: { eyes: 'happy', mouth: 'grin', look: [0, -.6], t }, arms: { L: [2.4, .3], R: [2.4, .3] } }));
}));
// D test
SHOTS.push(mk(17.8, 20.2, 'whip', (ctx, lt, t) => {
  if (lt < 1.4) { cam0(ctx, lt, '#bfe6ff', 1.0, .04, 0); badge(ctx, '2 MINUTES LATER', 540, 310, 92, FT.gold, -.02, 1); clock(ctx, 540, 720, 250, 10, 10 + 2 * clamp(lt / 1.1)); badge(ctx, 'after each list', 540, 1075, 60, '#fff', .01, pop(lt, .5)); trio(ctx, t, 1860); }
  else { cam0(ctx, lt - 1.4, '#ffe08a', 1.0, .06, 0); badge(ctx, 'THE MEMORY TEST', 540, 310, 88, '#fff', .02, 1); pair(ctx, 540, 690, 1.02, 0, 1, 'pic', { hide: 1 }); badge(ctx, 'see one, name the other', 540, 990, 60, FT.gold, -.01, 1); trio(ctx, t, 1860, { eyes: 'wide', mouth: 'o' }); }
}));
SHOTS.push(mk(20.2, 22.28, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffb4b4', 1.0, .04, 0); badge(ctx, 'DID TYPE PREDICT SCORE?', 540, 310, 64, '#fff', -.02, 1); flow(ctx, 640, 'TEST', 'SCORE', '#fff', 0, clamp((lt - .5) / .3)); badge(ctx, 'NOPE', 540, 930, 150, FT.red, -.05, pop(lt, .95)); src(ctx, 1135); S(Object.assign({}, P1, { x: 540, y: 1860, s: 440, face: { eyes: 'wide', mouth: 'o', look: [0, -.8], t }, arms: still }));
}));
SHOTS.push(mk(22.28, 23.96, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9f2d0', 1.0, .05, 0); badge(ctx, 'THE WHOLE GROUP', 540, 310, 90, '#fff', .02, 1); halo2(ctx, 540, 700, 420); pair(ctx, 540, 700, 1.0, 2, 5, 'pic', { rot: Math.sin(t * 5) * .03 }); badge(ctx, 'PICTURES WON', 540, 1010, 100, FT.gold, -.03, pop(lt, .3)); trio(ctx, t, 1860, { eyes: 'happy', mouth: 'grin' }, { L: [2.4, .3], R: [2.4, .3] });
}));
SHOTS.push(mk(23.96, 26.6, 'whip', (ctx, lt, t) => {
  const c = { x: 540, y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#1b2a5a'); badge(ctx, 'PAIRS REMEMBERED', 540, 300, 78, FT.gold, -.02, 1); text(ctx, 'average of all 52 students', 540, 415, 50, '#fff', INK, 6); const base = 1000; line(ctx, 130, base, 950, base, 12, '#fff');
  [[51, grow(lt, .1), PICC, 'pictures'], [37, grow(lt, 1.45), WRDC, 'words']].forEach(([v, k, col, lab], i) => { const x = 320 + i * 440, h = 500 * v / 58 * k; if (k > 0) { rrect(ctx, x - 150, base - h, 300, h, 14); fillStroke(ctx, col, 9); bigNum(ctx, Math.round(v * k) + '%', x, base - Math.max(h, 150) + 90, 130, 1, i ? '#fff' : FT.yellow); } text(ctx, lab, x, base + 55, 60, col, INK, 6); });
  src(ctx, 1170); trio(ctx, t, 1870, { eyes: 'happy', mouth: 'grin' });
}));
// E what it means
SHOTS.push(mk(26.6, 28.68, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .03, 0); badge(ctx, 'SO YOUR LABEL...', 540, 310, 88, FT.gold, -.02, 1); flow(ctx, 600, 'HOW SURE', 'YOU FEEL', PICC, 1, clamp((lt - .6) / .35)); sure(ctx, 540, 950, 720, .3 + .6 * easeInOut(clamp((lt - .9) / .6)), FT.green, 'how sure they felt'); S(Object.assign({}, P1, { x: 540, y: 1860, s: 440, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: still }));
}));
SHOTS.push(mk(28.68, 29.56, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffb4b4', 1.02, .05, 0); badge(ctx, 'FEELING SURE', 540, 310, 88, FT.gold, -.02, 1); flow(ctx, 600, 'HOW SURE', 'YOU FEEL', PICC, 1, 1); flow(ctx, 870, 'WHAT YOU', 'KNOW', '#fff', 0, clamp(lt / .25)); badge(ctx, "ISN'T KNOWING", 540, 1115, 92, FT.red, .02, pop(lt, .3)); S(Object.assign({}, P1, { x: 540, y: 1860, s: 440, face: { eyes: 'wide', mouth: 'o', look: [0, -.8], t }, arms: still }));
}));
// F fix
SHOTS.push(mk(29.56, 30.5, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#7d62ff', 1.0, .05, 0); badge(ctx, 'SKIP THE LABEL', 540, 310, 104, '#fff', -.02, 1); const k = easeInOut(clamp((lt - .45) / .4)); tag(ctx, 540 + 950 * k, 690 + 60 * k, 1.05, -.05 + 1.4 * k, 'VISUAL', 'LEARNER'); S(Object.assign({}, P1, { x: 540, y: 1760, s: 720, face: { eyes: 'happy', mouth: 'grin', look: [.4, -.8], t }, arms: { L: [.4, -.1], R: [1.4 + k * .9, .3] } }));
}));
SHOTS.push(mk(30.5, 32.2, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#7d62ff', 1.0, .04, 0); badge(ctx, lt < .68 ? '1. ADD A PICTURE' : '2. QUIZ YOURSELF', 540, 310, 92, lt < .68 ? PICC : FT.gold, .02, 1); const f = clamp((lt - 1.15) / .3); const sx = Math.abs(Math.cos(f * Math.PI)); ctx.save(); ctx.translate(540, 740); ctx.scale(Math.max(.03, sx), 1); paper(ctx, 0, 0, 640, 600); if (f < .5) { text(ctx, 'QUESTION', 0, -230, 54, FT.purple, INK, 0); text(ctx, 'What do plants', 0, -130, 68, INK, INK, 0); text(ctx, 'make food from?', 0, -50, 68, INK, INK, 0); const k = pop(lt, .1); icon(ctx, 2, 0, 140, 1.25 * k); } else { text(ctx, 'ANSWER', 0, -230, 54, FT.green, INK, 0); icon(ctx, 4, 0, -30, 1.5); text(ctx, 'Sunlight, water', 0, 160, 66, INK, INK, 0); text(ctx, 'and air', 0, 236, 66, INK, INK, 0); } ctx.restore(); S(Object.assign({}, P1, { x: 540, y: 1870, s: 480, face: { eyes: f > .5 ? 'happy' : 'normal', mouth: f > .5 ? 'grin' : 'flat', look: [0, -.9], t }, arms: f > .5 ? { L: [2.4, .3], R: [2.4, .3] } : { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
// G send
SHOTS.push(mk(32.2, 35.5, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.02, .012); rrect(ctx, 90, 270, 900, 220, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who says', 540, 380, 49, INK, INK, 0); say(ctx, 640, 680, 660, 260, [["I'm a visual", 84], ['learner!', 84, FT.purple]], 130, 260, '#fff', pop(lt, 1.0));
  S(Object.assign({}, P3, { x: 270, y: 1590, s: 700, face: { eyes: 'squint', mouth: 'smirk', look: [.6, -.1], t }, arms: still })); S(Object.assign({}, P1, { x: 760, y: 1590, s: 700, face: { eyes: 'happy', mouth: Math.sin(t * 16) > 0 && lt > 1.5 && lt < 2.5 ? 'o' : 'grin', t }, arms: { L: [.4, -.1], R: [1.7 + Math.sin(t * 6) * .1, .2] } })); if (lt > .9) badge(ctx, 'Follow @flash_them_cards', 540, 1690, 54, FT.gold, .02, pop(lt, .9));
}));
