// Flashyah explainer 039: recall practice protects memory under stress (Smith, Floerke & Thomas 2016, Science)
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

function src(ctx, y) { badge(ctx, 'Smith, Floerke & Thomas (2016), Science', 540, y, 38, '#fff', 0, 1); }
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


const RC = ['#a7f0bb', '#bfe0ff', '#ffe08a', '#ffb4b4'], RT = ['1x', '1.5x', '2x', '2.5x'], RV = [1, 1.5, 2, 2.5];
const PP = [P1, P2, P3, Object.assign({}, STUDENT, { cols: PAL.red, hairCol: '#16161c' })];
function temple(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-150, -60], [0, -140], [150, -60]]); fillStroke(ctx, '#fff1cf', 8); for (let i = 0; i < 4; i++) { rrect(ctx, -125 + i * 73, -50, 32, 130, 4); fillStroke(ctx, '#fff', 7); } rrect(ctx, -160, 80, 320, 26, 4); fillStroke(ctx, '#d8d3c6', 7); ctx.restore(); }
// lecture video on a screen. topic 0 = Rome, 1 = house prices; r = speed; p = progress 0..1
function vid(ctx, x, y, s, t, topic, r, p, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); rrect(ctx, -430, -290, 860, 580, 34); fillStroke(ctx, '#16161c', 10);
  ctx.save(); rrect(ctx, -400, -260, 800, 520, 18); ctx.clip(); ctx.fillStyle = topic ? '#3f5a8a' : '#8a4a5c'; ctx.fillRect(-400, -260, 800, 520); rrect(ctx, -90, -225, 460, 350, 14); fillStroke(ctx, '#fffdf5', 7); text(ctx, topic ? 'HOUSE PRICES' : 'ROMAN EMPIRE', 140, -170, 54, INK, INK, 0); topic ? icon(ctx, 5, 140, 0, 1.3) : temple(ctx, 140, 15, .92);
  S(Object.assign({}, PROF, { x: -250, y: 200, s: 400, face: { eyes: r > 2.2 ? 'wide' : 'normal', mouth: Math.sin(t * 13 * r) > 0 ? 'o' : 'smile', look: [.5, 0], t }, arms: { L: [.4, -.1], R: [1.5 + Math.sin(t * 5 * r) * .3, .2] } }));
  ctx.fillStyle = 'rgba(10,10,20,.75)'; ctx.fillRect(-400, 165, 800, 100); path(ctx, [[-370, 188], [-370, 240], [-325, 214]]); fillStroke(ctx, '#fff', 4); rrect(ctx, -300, 202, 660, 24, 12); fillStroke(ctx, '#6b7386', 4); if (p > .02) { rrect(ctx, -300, 202, 660 * clamp(p), 24, 12); fillStroke(ctx, FT.red, 4); }
  ctx.restore(); ctx.restore(); }
function words(ctx, t, x0, x1, y0, y1, n, v, sz = 46) { const WW = ['value', 'Rome', 'market', 'empire', 'price', 'army', 'law', 'trade', 'home', 'Caesar', 'cost', 'road']; for (let i = 0; i < n; i++) { const R = rng(i + 5), yy = y0 + (i + .5) / n * (y1 - y0), k = (R() + t * v) % 1; badge(ctx, WW[i % 12], lerp(x0, x1, k), yy, sz, PCOL.map((_, q) => ['#fff', '#ffe08a', '#bfe0ff', '#ffc4d0'][q])[i % 4], Math.sin(i * 2) * .06, 1); } }
function row(ctx, i, y, k, t, prog) { if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(k, k); rrect(ctx, -430, -85, 860, 170, 26); fillStroke(ctx, RC[i], 8); text(ctx, RT[i], -315, 2, 92, INK, INK, 0); const L = 600 / RV[i]; rrect(ctx, -195, -28, L, 56, 14); fillStroke(ctx, '#fff', 7); const q = clamp(prog * RV[i]); if (q > .05) { rrect(ctx, -195, -28, L * q, 56, 14); fillStroke(ctx, FT.red, 7); } if (i) text(ctx, ['', '10 min', '7 min', '6 min'][i], -195 + L + 110, 2, 48, INK, INK, 0); else text(ctx, '14 min', 105, 2, 44, INK, INK, 0); ctx.restore(); }
function four(ctx, vals, hot) { const base = 1000, H = 500; line(ctx, 90, base, 990, base, 12, '#fff'); vals.forEach(([v, k], i) => { const x = 200 + i * 227, h = H * v / 70 * k; if (k > 0) { rrect(ctx, x - 98, base - h, 196, h, 14); fillStroke(ctx, RC[i], 9); bigNum(ctx, Math.round(v * k) + '%', x, base - Math.max(h, 130) + 80, i === hot ? 80 : 70, 1, i === hot ? FT.yellow : '#fff'); } text(ctx, RT[i], x, base + 56, 66, RC[i], INK, 6); }); }
function board(ctx, lt, title, vals, hot, z = 1) { applyCam(ctx, { x: 540, y: 960, z: z + lt * .015, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, title, 540, 295, 74, FT.gold, -.02, 1); text(ctx, 'average score, by video speed', 540, 405, 48, '#fff', INK, 6); four(ctx, vals, hot); src(ctx, 1165); }
const UP = { L: [2.4, .3], R: [2.4, .3] };
const face = (t, eyes, mouth, look = [0, -.8]) => ({ eyes, mouth, look, t });

function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; text(ctx, 'z', x + p * 120 + i * 10, y - p * 180, 50 + p * 40, '#fff', INK, 8); } }
function moon(ctx, x, y, r) { const f = -.5693; ctx.beginPath(); ctx.arc(x, y, r, f + .9947, f + TAU - .9947); ctx.arc(x + r * .5, y - r * .32, r * .84, f + Math.PI + 1.5125, f + Math.PI - 1.5125, true); ctx.closePath(); fillStroke(ctx, '#fff3c4', 8); }
function stars(ctx, t, n = 26) { const R = rng(4); for (let i = 0; i < n; i++) { circle(ctx, R() * 1080, 180 + R() * 900, 3 + 3 * Math.abs(Math.sin(t * 2 + i))); ctx.fillStyle = '#fff'; ctx.fill(); } }
const NIGHT = '#232a63', DONE = '#ffb4b4', TODO = '#a7f0bb';
const SBOX = src;
// person in bed, (x, y) = middle of the mattress top. o.eyes 'wide'|'shut', o.wires = sensors on the head, o.col blanket, o.hair
function bed2(ctx, x, y, s, t, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const b = Math.sin(t * 2.6) * 7, aw = o.eyes === 'wide';
  rrect(ctx, -440, -210, 40, 420, 14); fillStroke(ctx, '#7c4622', 8); rrect(ctx, 400, -60, 40, 270, 14); fillStroke(ctx, '#7c4622', 8); rrect(ctx, -410, 20, 820, 120, 20); fillStroke(ctx, '#fff', 8); rrect(ctx, -390, -70, 240, 110, 46); fillStroke(ctx, '#e8f4ff', 8);
  ctx.save(); ctx.translate(-235, -105); ctx.rotate(aw ? 0 : -.35); circle(ctx, 0, 0, 98); fillStroke(ctx, '#fff', 9); ctx.beginPath(); ctx.arc(0, 0, 100, Math.PI * 1.05, Math.PI * 1.95); ctx.quadraticCurveTo(30, -52, -96, -18); fillStroke(ctx, o.hair || '#3b2417', 8);
  for (const d of [-1, 1]) { if (aw) { circle(ctx, d * 36 + 6, 6, 24); fillStroke(ctx, '#fff', 6); circle(ctx, d * 36 + 10, 0, 10); ctx.fillStyle = INK; ctx.fill(); } else { ctx.beginPath(); ctx.arc(d * 34 + 6, 4, 17, .2, Math.PI - .2); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke(); } }
  if (aw) line(ctx, -12, 56, 26, 56, 8); else { ctx.beginPath(); ctx.arc(6, 38, 18, .2, Math.PI - .2); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); }
  const wr = aw ? 0 : .35, WX = o.wires ? o.wires[0] * Math.cos(wr) - o.wires[1] * Math.sin(wr) : 0, WY = o.wires ? o.wires[0] * Math.sin(wr) + o.wires[1] * Math.cos(wr) : 0; if (o.wires) [[-62, -62, FT.red], [0, -92, FT.yellow], [62, -62, FT.green]].forEach(([a, c, k], i) => { ctx.beginPath(); ctx.moveTo(a, c); ctx.quadraticCurveTo(a + 60, c - 150 - i * 20, WX + i * 26, WY); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = k; ctx.stroke(); circle(ctx, a, c, 17); fillStroke(ctx, k, 6); }); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-160, 90); ctx.quadraticCurveTo(-170, -60 - b, -20, -75 - b); ctx.quadraticCurveTo(180, -95 - b, 400, -20); ctx.lineTo(400, 90); ctx.closePath(); fillStroke(ctx, o.col || FT.purple, 9); ctx.restore(); }
// sleep monitor with brain waves
function monitor(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -30, 150, 60, 70, 6); fillStroke(ctx, '#6b7386', 8); rrect(ctx, -210, -160, 420, 320, 26); fillStroke(ctx, '#16161c', 9); ctx.save(); rrect(ctx, -185, -135, 370, 270, 12); ctx.clip(); ctx.fillStyle = '#0f3d33'; ctx.fillRect(-185, -135, 370, 270);
  [[-70, FT.red], [0, FT.yellow], [70, '#5cc97c']].forEach(([yy, c], i) => { ctx.beginPath(); for (let q = -185; q <= 185; q += 5) { const v = Math.sin(q * .07 + t * 9 + i * 2) * 14 + Math.sin(q * .19 + t * 13 + i) * 12; q === -185 ? ctx.moveTo(q, yy + v) : ctx.lineTo(q, yy + v); } ctx.lineWidth = 8; ctx.strokeStyle = c; ctx.stroke(); }); ctx.restore(); ctx.restore(); }
// list on paper. k 0..1 written; done = green ticks, else empty boxes
function list(ctx, x, y, s, title, items, done, k, rot = 0, col = FT.gold) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const n = items.length, h = 190 + n * 112; paper(ctx, 0, 0, 660, h); ctx.fillStyle = col; rrect(ctx, -326, -h / 2 + 4, 652, 116, 12); ctx.fill(); text(ctx, title, 0, -h / 2 + 64, 68, INK, INK, 0);
  items.forEach((it, i) => { const a = clamp(k * n - i), yy = -h / 2 + 195 + i * 112; if (a <= 0) return; rrect(ctx, -282, yy - 34, 68, 68, 12); fillStroke(ctx, '#fff', 8); if (done) check(ctx, -246, yy - 4, 1.05, a); ctx.save(); ctx.beginPath(); ctx.rect(-190, yy - 60, 500 * a, 120); ctx.clip(); ctx.textAlign = 'left'; ctx.font = '700 58px Poppins'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#1b1640'; ctx.fillText(it, -180, yy + 2); ctx.restore(); if (a < 1) pencil(ctx, -180 + 430 * a, yy + 26, .8); }); ctx.restore(); }
const TD = ['study for quiz', 'call grandma', 'pack my bag', 'do laundry'], DN = ['went to class', 'ate lunch', 'did homework', 'went running'];
const FLOAT = [['quiz!', '#ffe08a'], ['laundry', '#bfe0ff'], ['call grandma', '#ffc4d0'], ['pack bag', '#c9b8ff']];
function night(ctx, lt, t, z = 1, k = .03) { cam0(ctx, lt, NIGHT, z, k, 0); stars(ctx, t); }
function timer(ctx, x, y, r, k) { circle(ctx, x, y, r); fillStroke(ctx, '#fff', 12); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * .82, -Math.PI / 2, -Math.PI / 2 + TAU * k); ctx.closePath(); ctx.fillStyle = FT.red; ctx.fill(); circle(ctx, x, y, r * .56); fillStroke(ctx, '#fff', 8); text(ctx, '5', x, y - r * .1, r * .58, INK, INK, 0); text(ctx, 'min', x, y + r * .28, r * .24, INK, INK, 0); }
// two bars: average minutes to fall asleep
function sleepBars(ctx, lt, title, a, b, hot, z = 1) { applyCam(ctx, { x: 540, y: 960, z: z + lt * .015, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, title, 540, 295, 66, FT.gold, -.02, 1); text(ctx, 'average, first night in the lab', 540, 400, 46, '#fff', INK, 6); const base = 1000, H = 500; line(ctx, 160, base, 920, base, 12, '#fff');
  [[25, a, 'DONE LIST', DONE], [16, b, 'TO-DO LIST', TODO]].forEach(([v, k, l, c], i) => { const x = 330 + i * 420, h = H * v / 25 * k; if (k > 0) { rrect(ctx, x - 145, base - h, 290, h, 14); fillStroke(ctx, c, 9); bigNum(ctx, '' + Math.round(v * k), x, base - Math.max(h, 190) + 95, i === hot ? 170 : 140, 1, i ? FT.yellow : '#fff'); if (k > .9) text(ctx, 'minutes', x, base - 45, 54, INK, INK, 0); } text(ctx, l, x, base + 58, 56, c, INK, 6); }); src(ctx, 1165); }

const MOV = '#ffb4b4', CRM = '#ffd0a1', NAPC = '#a7f0bb';
function ant(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 9) * 4); ctx.scale(s, s); const c = '#7a3b2e';
  for (const [a, d] of [[-30, -1], [10, 0], [50, 1]]) for (const u of [-1, 1]) { const w = Math.sin(t * 14 + a + u) * 10; path(ctx, [[a, 10], [a + d * 40 + w, 66 + u * 6], [a + d * 66 + w, 112]]); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(a, 10); ctx.lineTo(a + d * 40 + w + u * 10, 62); ctx.lineTo(a + d * 66 + w + u * 14, 112); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(125, -14, 92, 62, 0, 0, TAU); fillStroke(ctx, c, 9); ctx.beginPath(); ctx.ellipse(12, 0, 58, 38, 0, 0, TAU); fillStroke(ctx, c, 9); circle(ctx, -95, -24, 58); fillStroke(ctx, c, 9);
  for (const u of [0, 34]) { ctx.beginPath(); ctx.moveTo(-120 + u, -74); ctx.quadraticCurveTo(-130 + u, -130, -180 + u, -140); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke(); }
  for (const u of [-118, -78]) { circle(ctx, u, -34, 15); fillStroke(ctx, '#fff', 5); circle(ctx, u - 3, -33, 6); ctx.fillStyle = INK; ctx.fill(); } ctx.beginPath(); ctx.arc(-98, -8, 14, .2, Math.PI - .2); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function crab(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 7) * 5); ctx.scale(s, s); const c = '#ff6b4a';
  for (const d of [-1, 1]) { for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(d * 80, 25 + i * 12); ctx.lineTo(d * (150 + i * 4), 20 + i * 32 + Math.sin(t * 12 + i) * 6); ctx.lineTo(d * (165 - i * 8), 75 + i * 26); ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(d * 95, -15); ctx.lineTo(d * 165, -70); ctx.lineWidth = 20; ctx.strokeStyle = INK; ctx.stroke(); ctx.save(); ctx.translate(d * 175, -105); ctx.rotate(d * (.15 + Math.sin(t * 8) * .12)); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 50, -Math.PI / 2 + .4, Math.PI * 1.5 - .4); ctx.closePath(); fillStroke(ctx, c, 9); ctx.restore();
    line(ctx, d * 32, -50, d * 32, -100, 10); circle(ctx, d * 32, -106, 21); fillStroke(ctx, '#fff', 7); circle(ctx, d * 32, -104, 8); ctx.fillStyle = INK; ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(0, 10, 122, 76, 0, 0, TAU); fillStroke(ctx, c, 10); ctx.beginPath(); ctx.arc(0, 14, 28, .2, Math.PI - .2); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function factCard(ctx, x, y, s, rot, which, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); paper(ctx, 0, 0, 440, 560); ctx.fillStyle = which ? '#ff9d85' : '#e0b49a'; rrect(ctx, -216, -276, 432, 84, 12); ctx.fill(); text(ctx, which ? 'CRABS' : 'ANTS', 0, -232, 62, INK, INK, 0); (which ? crab : ant)(ctx, which ? 0 : -10, -45, which ? .86 : .9, t); for (let i = 0; i < 3; i++) line(ctx, -170, 130 + i * 48, i === 2 ? 40 : 170, 130 + i * 48, 12, '#b9bfce'); ctx.restore(); }
// the afternoon as a strip: k = 0..4 how much is drawn, hot = lit block
const DAY = [['STUDY', 230, '#fffdf5'], ['1 HOUR', 230, FT.yellow], ['STUDY', 230, '#fffdf5'], ['QUIZ', 170, '#c9b8ff']];
function strip(ctx, y, k, hot) { let x = 95; DAY.forEach(([l, w, c], i) => { const a = clamp(k - i); if (a > 0) { ctx.save(); ctx.translate(x + w / 2, y); const z = backOut(a) * (i === hot ? 1.08 : 1); ctx.scale(z, z); rrect(ctx, -w / 2, -85, w, 170, 20); fillStroke(ctx, c, i === hot ? 13 : 8); text(ctx, l, 0, i === 1 ? -26 : 2, 52, INK, INK, 0); if (i === 1) text(ctx, '?', 0, 40, 72, FT.red, INK, 0); ctx.restore(); } x += w + 10; }); }
function film(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -400, -250, 800, 500, 30); fillStroke(ctx, '#16161c', 10); ctx.save(); rrect(ctx, -370, -220, 740, 440, 16); ctx.clip(); ctx.fillStyle = '#ff9d5c'; ctx.fillRect(-370, -220, 740, 440); circle(ctx, 170, -40, 90); ctx.fillStyle = '#ffe08a'; ctx.fill(); ctx.fillStyle = '#c4532f'; ctx.fillRect(-370, 110, 740, 120); const q = -250 + (t * 190) % 520; rrect(ctx, q - 90, 40, 190, 70, 20); fillStroke(ctx, FT.blue, 8); rrect(ctx, q - 45, -8, 100, 56, 16); fillStroke(ctx, '#bfe6ff', 8); for (const d of [-50, 58]) { circle(ctx, q + d, 112, 27); fillStroke(ctx, '#3a3d4a', 8); } ctx.restore(); ctx.restore(); }
function popcorn(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [a, b] of [[-48, -70], [0, -92], [48, -70], [-22, -60], [26, -58]]) { circle(ctx, a, b, 32); fillStroke(ctx, '#fff6d6', 7); } path(ctx, [[-85, -50], [85, -50], [62, 110], [-62, 110]]); fillStroke(ctx, '#fff', 9); for (const d of [-40, 14]) { ctx.fillStyle = FT.red; ctx.fillRect(d, -45, 26, 150); } ctx.restore(); }
// "beat the movie group?" board. a, b = chip pops; crabOk = second row verdict
function verdict(ctx, lt, title, sub, a, b, week, z = 1) { applyCam(ctx, { x: 540, y: 960, z: z + lt * .015, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, title, 540, 295, 84, FT.gold, -.02, 1); text(ctx, sub, 540, 420, 52, '#fff', INK, 6);
  [['NAP', NAPC, a, true], ['CRAM', CRM, b, !week]].forEach(([l, c, k, ok], i) => { const y = 600 + i * 230; rrect(ctx, 120, y - 95, 840, 190, 30); fillStroke(ctx, c, 9); text(ctx, l, 255, y + 2, 80, INK, INK, 0); if (k > 0) { text(ctx, ok ? 'YES' : 'NOT CLEARLY', ok ? 600 : 600, y + 2, ok ? 88 : 52, INK, INK, 0); if (ok) chip(ctx, 850, y, true, .95 * k); else { ctx.save(); ctx.translate(872, y); ctx.scale(k * .95, k * .95); circle(ctx, 0, 0, 70); fillStroke(ctx, '#fff', 8); text(ctx, '~', 0, 4, 110, INK, INK, 0); ctx.restore(); } } }); }

function cal(ctx, x, y, cols, tot, cw, n, o = {}) { const rows = Math.ceil(tot / cols), g = cw * 1.14, W0 = cols * g, x0 = x - W0 / 2, y0 = y; rrect(ctx, x0 - 26, y0 - 26, W0 + 42, rows * g + 42, 22); fillStroke(ctx, '#fffdf5', 9); for (let i = 0; i < tot; i++) { const cx = x0 + (i % cols) * g, cy = y0 + Math.floor(i / cols) * g, on = i < n, m = i === o.miss; rrect(ctx, cx, cy, cw, cw, cw * .16); fillStroke(ctx, m && on ? '#ffb4b4' : on ? '#a7f0bb' : '#e3e6ee', cw > 70 ? 7 : 4); if (on) m ? text(ctx, 'skip', cx + cw / 2, cy + cw / 2, cw * .36, INK, INK, 0) : check(ctx, cx + cw / 2, cy + cw / 2, cw / 110, 1); } }
const BAD = '#ffb4b4', GOOD = '#a7f0bb';

const YL = '#ffe08a', BL = '#bfe0ff';
// the month before a test: 30 night tiles, then the test. hot = 'last' | 'all', k 0..1 lights them
function month(ctx, y, hot, k) { for (let i = 0; i < 30; i++) { const x = 150 + (i % 10) * 86.5, yy = y + Math.floor(i / 10) * 100, on = hot === 'all' ? k * 30 > i : i === 29 && k > 0, z = on && hot === 'last' ? 1 + .35 * backOut(clamp(k)) : 1; ctx.save(); ctx.translate(x, yy); ctx.scale(z, z); rrect(ctx, -38, -44, 76, 88, 12); fillStroke(ctx, on ? '#4a3fc0' : '#8f95b8', on && hot === 'last' ? 9 : 6); ctx.globalAlpha = on ? 1 : .4; moon(ctx, 0, 0, 22); ctx.restore(); } }
// sketch of a dot cloud, sl = how much the cloud rises
function dots(ctx, x, y, w, h, sl, k, col) { paper(ctx, x, y, w, h); const L = x - w / 2 + 120, B = y + h / 2 - 100, W = w - 190, H = h - 170; line(ctx, L, B, L + W, B, 9); line(ctx, L, B, L, B - H, 9); text(ctx, 'more sleep', L + W / 2, B + 48, 46, INK, INK, 0); ctx.save(); ctx.translate(L - 50, B - H / 2); ctx.rotate(-Math.PI / 2); text(ctx, 'higher score', 0, 0, 46, INK, INK, 0); ctx.restore();
  const R = rng(11); for (let i = 0; i < 60; i++) { const a = R(), b = (R() + R()) / 2, v = .5 + (b - .5) * (1 - sl * .35) + (a - .5) * sl; if (k * 60 > i) { circle(ctx, L + 30 + a * (W - 50), B - 25 - clamp(v) * (H - 45), 13); fillStroke(ctx, col, 5); } } text(ctx, 'sketch of the pattern', x + 60, y - h / 2 + 32, 32, '#6b7386', INK, 0); }
function tracker(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -520, -95, 1040, 190, 90); fillStroke(ctx, '#fff', 12); rrect(ctx, -115, -215, 230, 430, 40); fillStroke(ctx, '#3a3d4a', 10); rrect(ctx, -170, -170, 340, 340, 60); fillStroke(ctx, '#16161c', 12); moon(ctx, -45, -45, 62); text(ctx, '7 h 8 m', 0, 85, 66, '#fff', INK, 0); ctx.restore(); }
function halves(ctx, lt, a, b, z = 1) { applyCam(ctx, { x: 540, y: 960, z: z + lt * .015, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, 'AVERAGE TEST SCORE', 540, 295, 76, FT.gold, -.02, 1); const base = 960, H = 520; line(ctx, 140, base, 940, base, 12, '#fff');
  [[77, a, 'EARLIER', GOOD], [71, b, 'LATER', BAD]].forEach(([v, k, l, c], i) => { const x = 330 + i * 420, hh = H * v / 100 * k; rrect(ctx, x - 145, base - H, 290, H, 14); fillStroke(ctx, 'rgba(255,255,255,.1)', 4); if (k > 0) { rrect(ctx, x - 145, base - hh, 290, hh, 14); fillStroke(ctx, c, 9); bigNum(ctx, Math.round(v * k) + '%', x, base - Math.max(hh, 190) + 120, 140, 1, i ? '#fff' : FT.yellow); } text(ctx, l, x, base + 48, 54, c, INK, 6); text(ctx, 'bedtimes', x, base + 104, 48, c, INK, 6); }); src(ctx, 1175); }
function arrow0(ctx, k) { const a = [290, 781], b = [lerp(290, 860, k), lerp(781, 664, k)]; line(ctx, a[0], a[1], b[0], b[1], 24, INK); line(ctx, a[0], a[1], b[0], b[1], 13, FT.gold); }

const LK = '#ffb4b4', RCL = '#a7f0bb', STR = '#ff8f8f', CLM = '#bfe0ff';
const T3 = [230, 540, 850];
function kids(t, eyes = 'normal', mouth = 'smile') { T3.forEach((x, i) => S(Object.assign({}, PP[i], { x, y: 1870, s: 430, face: face(t, eyes, mouth, [(1 - i) * .3, -.8]), arms: still }))); }
function solo(p, t, eyes, mouth, arms = still, y = 1880) { S(Object.assign({}, p, { x: 540, y, s: 430, face: face(t, eyes, mouth), arms })); }
function picCard(ctx, i, x, y, rot = 0, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); paper(ctx, 0, 0, 250, 230); icon(ctx, i, 0, 0, .85); ctx.restore(); }
function eye(ctx, x, y, s, t) { if (s <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-80, 0); ctx.quadraticCurveTo(0, -85, 80, 0); ctx.quadraticCurveTo(0, 85, -80, 0); ctx.closePath(); fillStroke(ctx, '#fff', 9); circle(ctx, Math.sin(t * 5) * 14, 0, 28); fillStroke(ctx, FT.blue, 7); circle(ctx, Math.sin(t * 5) * 14, 0, 11); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
function itemSheet(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); paper(ctx, 0, 0, 640, 560); for (let i = 0; i < 6; i++) { const X = -200 + (i % 3) * 200, Y = -130 + Math.floor(i / 3) * 260; i % 2 ? icon(ctx, [0, 3, 2, 4, 1, 5][i], X, Y, .82) : text(ctx, ['CHAIR', '', 'APPLE', '', 'DOG', ''][i] || 'LAMP', X, Y, 56, INK, INK, 0); } ctx.restore(); }
function pips(ctx, y, labs, k, cols) { const n = labs.length, w = 800 / n; labs.forEach((l, i) => { const a = pop(k, i * 1, .7); if (a <= 0) return; ctx.save(); ctx.translate(140 + w * (i + .5), y); ctx.scale(a, a); rrect(ctx, -w / 2 + 10, -60, w - 20, 120, 20); fillStroke(ctx, cols[i], 8); text(ctx, l, 0, 2, n > 3 ? 46 : 54, INK, INK, 0); ctx.restore(); }); }
// person used as a judge: suit-dark, clipboard
function judge(ctx, x, y, s, t, i) { S({ x, y, s, cols: i % 2 ? PAL.red : PAL.purple, hairCol: ['#6b7386', '#16161c'][i % 2], face: { eyes: 'normal', mouth: 'flat', look: [0, .6], t }, arms: still }); }
function camera(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, 0, 60, -70, 260, 16); line(ctx, 0, 60, 70, 260, 16); line(ctx, 0, 60, 0, 270, 16); rrect(ctx, -110, -70, 200, 140, 20); fillStroke(ctx, '#3a3d4a', 9); path(ctx, [[90, -20], [150, -55], [150, 55], [90, 20]]); fillStroke(ctx, '#6b7386', 9); if (Math.sin(t * 8) > -.3) { circle(ctx, -72, -36, 15); ctx.fillStyle = FT.red; ctx.fill(); } ctx.restore(); }
// 30 slots = the 30 things they were asked to recall
function thirty(ctx, y, n, col) { for (let i = 0; i < 30; i++) { const x = 155 + (i % 10) * 85.5, yy = y + Math.floor(i / 10) * 100, a = clamp(n - i), z = 1 + .25 * Math.sin(Math.PI * a); ctx.save(); ctx.translate(x, yy); ctx.scale(z, z); rrect(ctx, -36, -42, 72, 84, 12); fillStroke(ctx, a > 0 ? col : 'rgba(255,255,255,.16)', 6); if (a > .5) check(ctx, 0, 0, .7); ctx.restore(); } }
function result(ctx, lt, title, tc, n, col, show, z = 1) { applyCam(ctx, { x: 540, y: 960, z: z + lt * .015, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, 'STRESSED', 540, 290, 74, STR, -.02, 1); badge(ctx, title, 540, 420, 74, tc, .01, 1); thirty(ctx, 560, n, col); if (show > 0) { bigNum(ctx, '' + Math.round(n), 380, 960, 240, show, FT.yellow); text(ctx, 'out of 30', 715, 975, 84, '#fff', INK, 8); } else text(ctx, 'how many of the 30 come back?', 540, 950, 52, '#fff', INK, 7); src(ctx, 1165); }
function quad(ctx, x, y, w, h, a, b, col, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rrect(ctx, -w / 2, -h / 2, w, h, 26); fillStroke(ctx, col, 9); text(ctx, a, 0, -34, 54, INK, INK, 0); text(ctx, b, 0, 38, 60, INK, INK, 0); ctx.restore(); }
// three paths from YOU to the memory. ks = growth of each, block = roadblock pop on the middle path, lit = lit path
const CY = [420, 760, 1100];
function qpt(cy, p) { const q = 1 - p; return [q * q * 210 + 2 * q * p * 540 + p * p * 850, q * q * 760 + 2 * q * p * cy + p * p * 760]; }
function pathLine(ctx, cy, k, w, col) { ctx.beginPath(); for (let i = 0; i <= 40 * k; i++) { const [x, y] = qpt(cy, i / 40); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.stroke(); }
function paths(ctx, t, ks, block, lit, walk) { [1, 0, 2].forEach(i => { if (ks[i] <= 0) return; pathLine(ctx, CY[i], ks[i], 62, INK); pathLine(ctx, CY[i], ks[i], 44, lit === i ? FT.yellow : '#e9c995'); });
  circle(ctx, 210, 760, 88); fillStroke(ctx, CLM, 10); text(ctx, 'YOU', 210, 763, 62, INK, INK, 0); halo2(ctx, 850, 760, lit != null && walk > .7 ? 260 : 30); paper(ctx, 850, 760, 200, 230, .04); icon(ctx, 1, 850, 735, .75); text(ctx, 'memory', 850, 840, 40, INK, INK, 0);
  if (block > 0) { ctx.save(); ctx.translate(530, 760); ctx.scale(block, block); rrect(ctx, -125, -62, 250, 124, 18); fillStroke(ctx, FT.red, 10); text(ctx, 'STRESS', 0, 3, 60, '#fff', INK, 0); ctx.restore(); }
  if (walk != null) { const [x, y] = qpt(CY[lit], clamp(walk)); circle(ctx, x, y, 36); fillStroke(ctx, FT.green, 9); } }

SHOTS.push(mk(0, 1.56, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd0a1', 1.0, .05, 0); badge(ctx, 'MIND GOES BLANK?', 540, 300, 90, FT.gold, -.03, 1); testSheet(ctx, 790, 980, 330, 430, .06, 0, 'EXAM'); bubble(ctx, 760, 590, 400, 250, 520, 720); text(ctx, '. . .', 760, 575, 110 + Math.sin(t * 9) * 8, INK, INK, 0); S(Object.assign({}, P1, { x: 340, y: 1215, s: 690, face: face(t, 'wide', 'o', [.5, 0]), arms: { L: [2.5, .9], R: [2.5, .9] } }));
}));
SHOTS.push(mk(1.56, 2.72, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9b8ff', 1.0, .05, 0); badge(ctx, 'CHANGE HOW YOU STUDY', 540, 300, 64, FT.gold, .02, 1); openBook(ctx, 300, 680, .72, 0, t); cross(ctx, 300, 740, 120, clamp((lt - .2) / .25), 30); flashCard(ctx, 780, 720, 370, 320, .04, 0, ' ', '!'); text(ctx, '?', 780, 755, 190, FT.purple, INK, 0); chip(ctx, 955, 590, true, pop(lt, .55)); text(ctx, 'just looking', 300, 985, 56, INK, INK, 0); text(ctx, 'quizzing', 780, 985, 56, INK, INK, 0); solo(P1, t, 'normal', 'smile');
}));
SHOTS.push(mk(2.72, 4.46, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, BL, 1.0, .03, 0); badge(ctx, '2016 STUDY', 540, 310, 112, FT.gold, -.02, 1); path(ctx, [[150, 660], [540, 450], [930, 660]]); fillStroke(ctx, '#c4532f', 10); rrect(ctx, 180, 660, 720, 130, 6); fillStroke(ctx, '#fff1cf', 9); text(ctx, 'TUFTS UNIVERSITY', 540, 727, 66, INK, INK, 0); rrect(ctx, 200, 790, 680, 270, 4); fillStroke(ctx, '#d2735a', 9); for (let i = 0; i < 6; i++) { rrect(ctx, 225 + i * 116, 790, 48, 270, 8); fillStroke(ctx, '#fff', 8); } rrect(ctx, 140, 1060, 800, 44, 8); fillStroke(ctx, '#b9b3a4', 9); src(ctx, 1180); kids(t);
}));
SHOTS.push(mk(4.46, 5.88, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9b8ff', 1.0, .04, 0); const k = easeInOut(clamp((lt + .1) / .7)); bigNum(ctx, '' + Math.round(120 * k), 540, 480, 300); badge(ctx, 'STUDENTS', 540, 710, 86, FT.gold, .02, 1); for (let i = 0; i < 18; i++) { const a = clamp(k * 18 - i); if (a > 0) S(Object.assign({}, PP[i % 4], { x: 170 + (i % 9) * 92, y: 1000 + Math.floor(i / 9) * 190, s: 180 * a, face: face(t, 'normal', 'smile', [0, 0]), arms: still })); } kids(t);
}));
SHOTS.push(mk(5.88, 7.36, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, YL, 1.0, .04, 0); badge(ctx, 'DAY 1: LEARN THESE', 540, 300, 82, FT.gold, -.02, 1); wordCard(ctx, 290, 500, 340, 'CHAIR', '#fff', -.04, pop(lt, .1)); wordCard(ctx, 290, 680, 340, 'APPLE', '#fff', .03, pop(lt, .25)); wordCard(ctx, 290, 860, 340, 'LAMP', '#fff', -.03, pop(lt, .4)); picCard(ctx, 3, 690, 540, -.04, pop(lt, .65)); picCard(ctx, 0, 870, 720, .05, pop(lt, .8)); picCard(ctx, 2, 680, 830, .03, pop(lt, .95)); badge(ctx, '30 words', 290, 1060, 68, '#fff', 0, 1); badge(ctx, '30 pictures', 770, 1060, 68, '#fff', 0, pop(lt, .7)); kids(t);
}));
SHOTS.push(mk(7.36, 8.94, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, LK, 1.0, .04, 0); badge(ctx, 'GROUP 1: JUST LOOK', 540, 300, 80, FT.gold, -.02, 1); itemSheet(ctx, 540, 690, .95, .02); eye(ctx, 540, 690, 1.5, t); pips(ctx, 1070, ['LOOK', 'LOOK', 'LOOK', 'LOOK'], (lt - .1) * 3.4, ['#fffdf5', '#fffdf5', '#fffdf5', '#fffdf5']); solo(P2, t, 'normal', 'flat');
}));
SHOTS.push(mk(8.94, 9.98, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, RCL, 1.0, .04, 0); badge(ctx, 'GROUP 2: LOOK ONCE...', 540, 300, 74, FT.gold, .02, 1); itemSheet(ctx, 540, 690, .95, -.02); eye(ctx, 540, 690, 1.5, t); pips(ctx, 1070, ['LOOK'].concat(['', '', '']), .9, ['#fffdf5', '#fff', '#fff', '#fff']); solo(P1, t, 'normal', 'smile');
}));
SHOTS.push(mk(9.98, 12.14, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, RCL, 1.03, .035, 0); badge(ctx, 'THEN FROM MEMORY', 540, 300, 82, FT.gold, .02, 1); recall(ctx, 540, 700, .82, clamp(lt / 1.9), .02, t); pips(ctx, 1085, ['LOOK', 'RECALL', 'RECALL', 'RECALL'], lt < .1 ? .9 : 1 + lt * 1.35, ['#fffdf5', FT.yellow, FT.yellow, FT.yellow]); solo(P1, t, 'normal', 'grin');
}));
SHOTS.push(mk(12.14, 13.48, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, BL, 1.0, .04, 0); badge(ctx, 'NEXT DAY', 540, 300, 110, FT.gold, -.02, 1); quad(ctx, 305, 580, 420, 210, 'JUST LOOKED', 'stressed', STR, pop(lt, .5)); quad(ctx, 775, 580, 420, 210, 'JUST LOOKED', 'calm', '#fff', pop(lt, .1)); quad(ctx, 305, 860, 420, 210, 'RECALLED', 'stressed', STR, pop(lt, .7)); quad(ctx, 775, 860, 420, 210, 'RECALLED', 'calm', '#fff', pop(lt, .2)); badge(ctx, '30 students in each box', 540, 1090, 58, '#fff', 0, 1); kids(t, 'wide', 'flat');
}));
SHOTS.push(mk(13.48, 15.02, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, STR, 1.0, .05, 0); badge(ctx, 'STRESS: GIVE A SPEECH', 540, 300, 72, FT.gold, .02, 1); say(ctx, 740, 590, 440, 240, [['Um... hello...', 58], ['I... uh...', 58]], -190, 190, '#fff', pop(lt, .25)); S(Object.assign({}, P1, { x: 340 + Math.sin(t * 40) * 4, y: 1215, s: 680, face: face(t, 'wide', Math.sin(t * 14) > 0 ? 'o' : 'flat', [.5, 0]), arms: still })); mic(ctx, 560, 850, 1.1, -.35); camera(ctx, 840, 960, .95, t);
}));
SHOTS.push(mk(15.02, 16.0, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd0a1', 1.0, .06, 0); badge(ctx, 'MATH IN YOUR HEAD', 540, 300, 82, FT.gold, -.02, 1); rrect(ctx, 130, 440, 820, 560, 24); fillStroke(ctx, '#2f6b57', 14); text(ctx, '4,866 - 19', 540, 620, 140, '#fff', INK, 0); text(ctx, '= ?', 540, 820, 190 + Math.sin(t * 12) * 12, FT.yellow, INK, 8); solo(P1, t, 'wide', 'o', { L: [2.5, .9], R: [2.5, .9] });
}));
SHOTS.push(mk(16.0, 17.04, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#8f7fd6', 1.0, .07, 0); badge(ctx, 'JUDGES WATCHING', 540, 300, 90, FT.gold, .02, 1); judge(ctx, 330, 1080, 600, t, 0); judge(ctx, 750, 1080, 600, t, 1); rrect(ctx, 110, 940, 860, 210, 14); fillStroke(ctx, '#9a5a2e', 10); text(ctx, 'JUDGES', 540, 1045, 92, '#fff', INK, 8); solo(P1, t, 'wide', 'o');
}));
SHOTS.push(mk(17.04, 18.24, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, YL, 1.0, .05, 0); badge(ctx, 'MEMORY TEST', 540, 300, 104, FT.gold, -.02, 1); recall(ctx, 540, 720, .88, clamp(lt / 3), .02, t); badge(ctx, 'about 20 minutes after the stress', 540, 1130, 48, '#fff', 0, 1); kids(t, 'wide', 'flat');
}));
SHOTS.push(mk(18.24, 19.74, 'cut', (ctx, lt, t) => {
  result(ctx, lt, 'JUST LOOKED', LK, 0, LK, 0); solo(P2, t, 'wide', 'flat');
}));
SHOTS.push(mk(19.74, 20.88, 'cut', (ctx, lt, t) => {
  result(ctx, lt, 'JUST LOOKED', LK, 7 * easeInOut(clamp((lt + .05) / .6)), LK, 1, 1.03); solo(P2, t, 'wide', 'o');
}));
SHOTS.push(mk(20.88, 22.9, 'whip', (ctx, lt, t) => {
  result(ctx, lt, 'PRACTICED RECALLING', RCL, 0, RCL, 0); solo(P1, t, 'normal', 'smile');
}));
SHOTS.push(mk(22.9, 23.66, 'cut', (ctx, lt, t) => {
  result(ctx, lt, 'PRACTICED RECALLING', RCL, 11 * easeInOut(clamp((lt + .1) / .45)), RCL, 1, 1.03); solo(P1, t, 'happy', 'grin', UP);
}));
SHOTS.push(mk(23.66, 25.16, 'cut', (ctx, lt, t) => {
  applyCam(ctx, { x: 540, y: 960, z: 1 + lt * .02, r: 0 }, 1); fill(ctx, '#1b2a5a'); badge(ctx, 'PRACTICED RECALLING', 540, 295, 74, RCL, -.02, 1); text(ctx, 'average recalled, out of 30', 540, 410, 52, '#fff', INK, 6); const base = 980; line(ctx, 140, base, 940, base, 12, '#fff'); [[11, 'STRESSED', STR, 1], [10, 'CALM', CLM, easeInOut(clamp((lt - .1) / .5))]].forEach(([v, l, c, k], i) => { const x = 330 + i * 420, h = 40 * v * k; if (k > 0) { rrect(ctx, x - 145, base - h, 290, h, 14); fillStroke(ctx, c, 9); bigNum(ctx, '' + Math.round(v * k), x, base - Math.max(h, 190) + 130, 170, 1, i ? '#fff' : FT.yellow); } text(ctx, l, x, base + 62, 62, c, INK, 6); }); src(ctx, 1165); solo(P1, t, 'happy', 'grin');
}));
SHOTS.push(mk(25.16, 26.74, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9b8ff', 1.0, .05, 0); badge(ctx, 'WHY? THE IDEA:', 540, 300, 92, FT.gold, .02, 1); brainShape(ctx, 540, 760, 1.15 + Math.sin(t * 5) * .015, .5 + .5 * Math.sin(t * 6)); badge(ctx, 'what scientists think', 540, 1120, 58, '#fff', 0, 1); solo(P1, t, 'normal', 'smile');
}));
SHOTS.push(mk(26.74, 28.3, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9f2c4', 1.0, .03, 0); badge(ctx, 'EACH RECALL = A NEW PATH', 540, 300, 64, FT.gold, -.02, 1); paths(ctx, t, [clamp((lt - .4) / .4), clamp((lt + .1) / .4), clamp((lt - .8) / .4)], 0); solo(P1, t, 'happy', 'smile');
}));
SHOTS.push(mk(28.3, 29.4, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffc4d0', 1.03, .04, 0); badge(ctx, 'ONE PATH BLOCKED?', 540, 300, 76, BAD, .02, 1); paths(ctx, t, [1, 1, 1], pop(lt, .35)); solo(P1, t, 'wide', 'o');
}));
SHOTS.push(mk(29.4, 30.08, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#b7f7c8', 1.03, .04, 0); badge(ctx, 'TAKE ANOTHER', 540, 300, 104, GOOD, -.02, 1); paths(ctx, t, [1, 1, 1], 1, 0, easeInOut(clamp(lt / .5)) * .78); solo(P1, t, 'happy', 'grin', UP);
}));
SHOTS.push(mk(30.08, 31.14, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd0a1', 1.0, .05, 0); badge(ctx, 'CLOSE YOUR NOTES', 540, 300, 80, FT.gold, .02, 1); if (lt < .45) openBook(ctx, 540, 660, 1.35, clamp(lt / .45), t); else { ctx.save(); ctx.translate(540, 740); ctx.rotate(-.04); const z = 1 + .08 * (1 - clamp((lt - .45) / .2)); ctx.scale(z, z); rrect(ctx, -230, -290, 460, 580, 20); fillStroke(ctx, FT.red, 12); line(ctx, -180, -285, -180, 285, 9); text(ctx, 'NOTES', 25, -60, 96, '#fff', INK, 8); ctx.restore(); } solo(P1, t, 'normal', 'smile');
}));
SHOTS.push(mk(31.14, 32.8, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#7d62ff', 1.0, .04, 0); badge(ctx, 'QUIZ YOURSELF', 540, 300, 100, FT.gold, -.02, 1); flashCard(ctx, 540, 710, 720, 560, -.03, easeInOut(clamp((lt - .7) / .35)), 'What is H2O?', 'Water'); solo(P1, t, 'happy', 'grin', UP);
}));
SHOTS.push(mk(32.8, 36.0, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, YL, 1.02, .012, 0); rrect(ctx, 90, 260, 900, 230, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 335, 56, INK, INK, 0); text(ctx, 'freezes in exams', 540, 418, 68, FT.purple, INK, 0); testSheet(ctx, 790, 800, 330, 430, .06, 0, 'EXAM'); S(Object.assign({}, P1, { x: 350, y: 1210, s: 640, face: face(t, 'happy', 'grin', [.8, 0]), arms: still })); if (lt > .8) badge(ctx, 'Follow @flash_them_cards', 540, 1480, 58, FT.gold, .01, pop(lt, .8));
}));
