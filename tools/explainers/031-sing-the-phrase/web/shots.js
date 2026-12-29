// Flashyah explainer 031: sing it to speak it (Ludke, Ferreira & Overy 2014, Memory & Cognition)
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

function src(ctx, y) { badge(ctx, 'Ludke et al. (2014), Memory & Cognition', 540, y, 40, '#fff', 0, 1); }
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

// A hook
SHOTS.push(mk(0, 1.96, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .05); badge(ctx, 'WEIRD LANGUAGE TRICK', 540, 300, 68, FT.gold, -.03, 1); const k = Math.min(2, Math.floor(lt / .65)); phrase(ctx, 540, 620, 720, PH[k][0], PH[k][1], { rot: k % 2 ? .03 : -.03, z: k === 2 ? 76 : 108, sc: .88 + .12 * backOut(clamp((lt - k * .65 + (k ? 0 : .3)) / .16)) }); text(ctx, '?', 190, 990, 200, FT.red, INK, 12); text(ctx, '?', 890, 960, 170, FT.purple, INK, 12); S(Object.assign({}, P1, { x: 540, y: 1800, s: 860, face: { eyes: 'wide', mouth: 'flat', look: [0, -.8], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
SHOTS.push(mk(1.96, 2.72, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, SNG, 1.03, .07, 0); badge(ctx, 'SING IT!', 540, 390, 172, FT.gold, -.05, .8 + .2 * backOut(clamp(lt / .2))); notes(ctx, t, [[170, 740], [900, 720], [190, 1050], [890, 1060]], 1.25); S(Object.assign({}, P1, { x: 540, y: 1760, s: 860, face: { eyes: 'happy', mouth: sing(t), t }, arms: { L: [2.4, .3], R: [1.5, 2.1] } })); mic(ctx, 690, 1220, 1.1, .35);
}));
// B study
SHOTS.push(mk(2.72, 5.0, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9b8ff', 1.0, .035, 0); badge(ctx, '2014 STUDY', 540, 310, 112, FT.gold, -.02, 1); path(ctx, [[160, 680], [540, 470], [920, 680]]); fillStroke(ctx, '#3f5a8a', 10); rrect(ctx, 170, 680, 740, 110, 6); fillStroke(ctx, '#fff1cf', 9); text(ctx, 'UNIVERSITY OF EDINBURGH', 540, 736, 47, INK, INK, 0); rrect(ctx, 210, 790, 660, 300, 4); fillStroke(ctx, '#d8d3c6', 9); for (let i = 0; i < 5; i++) { rrect(ctx, 232 + i * 143, 790, 48, 300, 8); fillStroke(ctx, '#fff', 8); } rrect(ctx, 150, 1090, 780, 44, 8); fillStroke(ctx, '#b9b3a4', 9); src(ctx, 1200); trio(ctx, t, 1860);
}));
SHOTS.push(mk(5.0, 6.5, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .05, 0); const n = Math.ceil(60 * clamp(lt / .7)); badge(ctx, n + ' ADULTS', 540, 310, 120, FT.gold, .02, 1); for (let i = 0; i < n; i++) S(Object.assign({}, [P1, P2, P3][(i * 7) % 3], { x: 120 + (i % 12) * 76, y: 590 + Math.floor(i / 12) * 145, s: 145, face: { eyes: 'normal', mouth: 'smile', t }, arms: still })); badge(ctx, 'all English speakers', 540, 1225, 54, '#fff', 0, pop(lt, .6)); trio(ctx, t, 1880);
}));
SHOTS.push(mk(6.5, 8.16, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .04, 0); badge(ctx, '20 HUNGARIAN PHRASES', 540, 290, 70, '#fff', -.02, 1); PH.forEach(([a, b], i) => phrase(ctx, 540 + [-90, 90, -60][i], 530 + i * 262, 570, a, b, { rot: [-.03, .025, -.02][i], z: i === 2 ? 76 : 108, sc: pop(lt, .05 + i * .28), col: PCOL[i] })); trio(ctx, t, 1870, { eyes: 'wide', mouth: 'o' });
}));
SHOTS.push(mk(8.16, 9.44, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9f2d0', 1.0, .04, 0); badge(ctx, '1. HEAR IT TWICE', 540, 310, 100, FT.gold, -.02, 1); speaker(ctx, 230, 800, 1.2, t); [0, 1].forEach(i => say(ctx, 670, 600 + i * 260, 520, 190, [['Hol van?', 92]], 0, 60, '#fff', pop(lt, .1 + i * .5))); trio(ctx, t, 1860, { eyes: 'normal', mouth: 'smile' }); [230, 540, 850].forEach(x => headset(ctx, x, 1860, 440));
}));
SHOTS.push(mk(9.44, 10.62, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9f2d0', 1.02, .05, 0); badge(ctx, '2. COPY IT OUT LOUD', 540, 310, 84, '#fff', .02, 1); say(ctx, 540, 720, 760, 340, [['Hol van?', 150, FT.purple]], 0, 600, '#fff', .8 + .2 * backOut(clamp(lt / .2))); S(Object.assign({}, P1, { x: 540, y: 1860, s: 440, face: { eyes: 'happy', mouth: Math.sin(t * 16) > 0 ? 'o' : 'grin', look: [0, -.4], t }, arms: { L: [1.5, .4], R: [1.5, .4] } })); headset(ctx, 540, 1860, 440);
}));
SHOTS.push(mk(10.62, 11.52, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .06, 0); badge(ctx, '15 MINUTES', 540, 310, 124, FT.gold, -.02, 1); clock(ctx, 540, 740, 270, 10, 15 * easeInOut(clamp(lt / .7))); badge(ctx, 'the same for everyone', 540, 1110, 62, '#fff', .01, 1); trio(ctx, t, 1860);
}));
// C three groups
SHOTS.push(mk(11.52, 13.04, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, SPK, 1.0, .04, 0); badge(ctx, 'GROUP 1: SPOKEN', 540, 310, 96, '#fff', -.02, 1); speaker(ctx, 220, 760, 1.15, t); say(ctx, 680, 700, 540, 260, [['Hol van?', 108]], 0, 60, '#fff', 1); badge(ctx, 'just talking', 540, 1085, 66, FT.gold, .01, pop(lt, .7)); S(Object.assign({}, P2, { x: 540, y: 1860, s: 440, face: { eyes: 'normal', mouth: 'flat', t }, arms: still })); headset(ctx, 540, 1860, 440);
}));
SHOTS.push(mk(13.04, 14.88, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, BEAT, 1.0, .04, 0); badge(ctx, 'GROUP 2: TO A BEAT', 540, 310, 88, '#fff', .02, 1); const b = Math.floor(lt / .3) % 3; ['Hol', 'van?', '...'].slice(0, 2).forEach((w, i) => wordCard(ctx, 310 + i * 460, 640, 350, w, b === i ? FT.yellow : '#fff', 0, b === i ? 1.22 : 1.05)); for (let i = 0; i < 6; i++) { circle(ctx, 190 + i * 140, 880, Math.floor(lt / .3) % 6 === i ? 46 : 30); fillStroke(ctx, Math.floor(lt / .3) % 6 === i ? FT.red : '#fff', 8); } badge(ctx, 'words + rhythm', 540, 1085, 66, FT.gold, -.01, pop(lt, .7)); S(Object.assign({}, P1, { x: 540, y: 1860 + bob(t * 1.4), s: 440, face: { eyes: 'normal', mouth: 'smile', t }, arms: { L: [.8 + Math.sin(t * 10) * .3, .5], R: [.8 - Math.sin(t * 10) * .3, .5] } }));
}));
SHOTS.push(mk(14.88, 16.16, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, SNG, 1.0, .05, 0); badge(ctx, 'GROUP 3: SUNG', 540, 310, 110, '#fff', -.02, 1); for (let i = 0; i < 5; i++) line(ctx, 120, 560 + i * 62, 960, 560 + i * 62, 6, '#7a6aa8'); [[220, 760, 'Hol'], [470, 640, 'va'], [730, 700, 'an?']].forEach(([x, y, w], i) => { const k = pop(lt, i * .2); if (k > 0) { note(ctx, x, y, 1.35 * k, PCOL[i]); text(ctx, w, x, 925, 84, INK, INK, 0); } }); badge(ctx, 'words + melody', 540, 1085, 66, FT.gold, .01, pop(lt, .6)); S(Object.assign({}, P3, { x: 540, y: 1860, s: 440, face: { eyes: 'happy', mouth: sing(t), t }, arms: { L: [2.2, .3], R: [2.2, .3] } })); notes(ctx, t, [[250, 1660], [850, 1660]], .9);
}));
// D test
SHOTS.push(mk(16.16, 17.72, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .04, 0); badge(ctx, 'THEN, THE TEST', 540, 310, 100, FT.gold, -.02, 1); phrase(ctx, 540, 640, 800, 'Where is it?', '', { col: FT.blue }); badge(ctx, 'now in Hungarian...', 540, 960, 70, '#fff', .01, pop(lt, .7)); trio(ctx, t, 1860, { eyes: 'wide', mouth: 'flat' });
}));
SHOTS.push(mk(17.72, 19.6, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.03, .03, 0); badge(ctx, 'IN A NORMAL VOICE', 540, 310, 88, FT.gold, .02, 1); say(ctx, 540, 640, 700, 280, [['Hol van?', 135, FT.purple]], 0, 205, '#fff', .8 + .2 * backOut(clamp(lt / .2))); const k = pop(lt, .8); if (k > 0) { badge(ctx, 'no singing now', 480, 960, 66, '#fff', -.01, k); note(ctx, 880, 1000, 1.0 * k, FT.purple); cross(ctx, 890, 955, 62, k, 18); } trio(ctx, t, 1870, { eyes: 'normal', mouth: Math.sin(t * 16) > 0 ? 'o' : 'smile' });
}));
SHOTS.push(mk(19.6, 21.6, 'whip', (ctx, lt, t) => {
  chartBG(ctx, lt, 'PHRASES SAID RIGHT', 'average, out of 20'); chart(ctx, [[1.9, grow(lt, .75)], [2.7, grow(lt, 1.4)], [4, 0]], 4.3, -1); S(Object.assign({}, P2, { x: 540, y: 1860, s: 400, face: { eyes: 'wide', mouth: 'flat', look: [-.4, -.8], t }, arms: still }));
}));
SHOTS.push(mk(21.6, 23.64, 'cut', (ctx, lt, t) => {
  chartBG(ctx, lt, 'PHRASES SAID RIGHT', 'average, out of 20', 1.04); chart(ctx, [[1.9, 1], [2.7, 1], [4, grow(lt, .6)]], 4.3, 2); badge(ctx, 'DOUBLE!', 370, 560, 92, FT.red, -.08, pop(lt, 1.5)); S(Object.assign({}, P3, { x: 540, y: 1860, s: 400, face: { eyes: 'happy', mouth: 'grin', look: [.4, -.8], t }, arms: lt > .9 ? { L: [2.4, .3], R: [2.4, .3] } : still }));
}));
SHOTS.push(mk(23.64, 24.7, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .05, 0); badge(ctx, '20 MINUTES LATER', 540, 310, 92, FT.gold, -.02, 1); clock(ctx, 540, 740, 270, 10, 15 + 20 * easeInOut(clamp(lt / .8))); badge(ctx, 'a mini chat in Hungarian', 540, 1110, 62, '#fff', .01, pop(lt, .3)); trio(ctx, t, 1860);
}));
SHOTS.push(mk(24.7, 26.4, 'cut', (ctx, lt, t) => {
  chartBG(ctx, lt, 'MINI CHAT SCORE', 'average points, out of 10', 1.0); chart(ctx, [[2.3, grow(lt, .05)], [1.8, grow(lt, .15)], [3.7, grow(lt, .3)]], 4.0, 2); S(Object.assign({}, P3, { x: 540, y: 1860, s: 400, face: { eyes: 'happy', mouth: 'grin', look: [.4, -.8], t }, arms: { L: [2.4, .3], R: [2.4, .3] } }));
}));
// E why
SHOTS.push(mk(26.4, 28.66, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .035, 0); badge(ctx, 'WHY? MAYBE...', 540, 310, 96, FT.gold, -.02, 1); const k = easeInOut(clamp((lt - .4) / .7)); brainShape(ctx, 540, 760, 1.05, k); if (k > 0) { ctx.save(); ctx.setLineDash([22, 20]); line(ctx, 540, 850, 540, 850, 1); ctx.restore(); } note(ctx, lerp(40, 330, k), 820, 1.5, FT.purple, Math.sin(t * 5) * .1); arrow(ctx, 410, 505, 760, FT.gold, clamp((lt - 1.0) / .3)); wordCard(ctx, 740, 760, 330, 'Hol van?', FT.yellow, .03, pop(lt, 1.25)); badge(ctx, 'THE TUNE = AN EXTRA CLUE', 540, 1080, 62, '#fff', .01, pop(lt, 1.35)); badge(ctx, 'scientists are still working out why', 540, 1195, 42, '#fff', 0, pop(lt, .3)); S(Object.assign({}, P1, { x: 540, y: 1860, s: 420, face: { eyes: 'normal', mouth: 'smile', look: [0, -.9], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
SHOTS.push(mk(28.66, 29.56, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, FT.gold, 1.02, .06, 0); badge(ctx, 'STUCK?', 540, 330, 130, '#fff', -.03, 1); badge(ctx, 'HUM IT.', 540, 650, 180, SNG, .03, pop(lt, .28, .16)); notes(ctx, t, [[170, 980], [900, 960]], 1.3); S(Object.assign({}, P1, { x: 540, y: 1800, s: 800, face: { eyes: 'happy', mouth: 'smile', t }, arms: { L: [1.8, .4], R: [1.8, .4] } }));
}));
// F fix
SHOTS.push(mk(29.56, 31.36, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#7d62ff', 1.0, .04, 0); badge(ctx, '1. SING THE HARD ONES', 540, 310, 74, SNG, -.02, 1); flashCard(ctx, 540, 720, 640, 520, Math.sin(t * 5) * .03, clamp((lt - .5) / .3), 'Where is it?', 'Hol van?'); notes(ctx, t, [[130, 700], [960, 680], [150, 1040], [940, 1060]], 1.15); S(Object.assign({}, P1, { x: 540, y: 1860, s: 460, face: { eyes: 'happy', mouth: sing(t), look: [0, -.6], t }, arms: { L: [2.2, .3], R: [2.2, .3] } }));
}));
SHOTS.push(mk(31.36, 32.72, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#7d62ff', 1.02, .05, 0); badge(ctx, '2. SAY IT, NO TUNE', 540, 310, 92, FT.gold, .02, 1); flashCard(ctx, 380, 690, 560, 460, -.03, 0, 'Where is it?', 'Hol van?'); say(ctx, 760, 1010, 480, 210, [['Hol van?', 94, FT.purple]], -220, 330, '#fff', pop(lt, .3)); note(ctx, 830, 660, 1.3, FT.gold); cross(ctx, 850, 600, 90, clamp((lt - .5) / .2), 22); S(Object.assign({}, P1, { x: 540, y: 1860, s: 460, face: { eyes: 'normal', mouth: Math.sin(t * 16) > 0 ? 'o' : 'smile', look: [.3, -.6], t }, arms: still }));
}));
// G send
SHOTS.push(mk(32.72, 35.9, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.02, .012, 0); rrect(ctx, 90, 260, 900, 230, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend', 540, 335, 60, INK, INK, 0); text(ctx, 'who sings in the shower', 540, 418, 60, FT.purple, INK, 0);
  line(ctx, 890, 1500, 890, 580, 30, INK); line(ctx, 890, 1500, 890, 580, 16, '#c3c8d6'); line(ctx, 890, 580, 600, 580, 30, INK); line(ctx, 890, 580, 600, 580, 16, '#c3c8d6'); path(ctx, [[540, 600], [460, 660], [680, 660], [620, 600]]); fillStroke(ctx, '#c3c8d6', 9); for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const y = 680 + ((j * 110 + lt * 900 + i * 37) % 760), x = 570 + (i - 4) * (24 + (y - 680) * .05); line(ctx, x, y, x + (i - 4) * 2, y + 40, 8, '#4aa8ff'); }
  S(Object.assign({}, P3, { x: 570, y: 1640, s: 760, face: { eyes: 'happy', mouth: sing(t), t }, arms: { L: [2.2 + Math.sin(t * 6) * .15, .3], R: [1.5, 2.1] } })); mic(ctx, 705, 1165, .95, .35); notes(ctx, t, [[190, 760], [230, 1060]], 1.2); rrect(ctx, 90, 1440, 900, 210, 60); fillStroke(ctx, '#fff', 10); if (lt > .8) badge(ctx, 'Follow @flash_them_cards', 540, 1545, 54, FT.gold, .01, pop(lt, .8));
}));
