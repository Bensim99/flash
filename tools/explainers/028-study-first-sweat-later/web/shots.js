// Flashyah explainer 028: work out 4 hours after studying (van Dongen et al. 2016, Current Biology)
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

function src(ctx, y) { badge(ctx, 'van Dongen et al. (2016), Current Biology', 540, y, 46, '#fff', 0, 1); }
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


const C0 = '#ffb4b4', C1 = '#ffd0a1', C2 = '#a7f0bb';           // no ride, right away, four hours
const Q1 = P2, Q2 = P1, Q3 = P3;                                 // rider now, rider later, no rider
// exercise bike with an optional rider; same x, y, s as a stick figure
function bike(ctx, x, y, s, t, who, o = {}) { const sp = o.speed == null ? 9 : o.speed, a = t * sp; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const L = (x1, y1, x2, y2, w, c) => { line(ctx, x1, y1, x2, y2, w + .016, INK); line(ctx, x1, y1, x2, y2, w, c); };
  L(-.2, .1, .42, .1, .035, '#6b7386'); L(-.02, .09, .0, -.24, .035, '#6b7386'); L(.32, .09, .27, -.5, .035, '#6b7386'); L(0, -.02, .3, -.02, .035, '#6b7386');
  circle(ctx, .3, -.02, .125); fillStroke(ctx, FT.purple, .014); for (let i = 0; i < 3; i++) { const b = a + i * TAU / 3; line(ctx, .3, -.02, .3 + Math.cos(b) * .1, -.02 + Math.sin(b) * .1, .014, '#fff'); }
  rrect(ctx, -.1, -.28, .2, .05, .02); fillStroke(ctx, '#16161c', .01); L(.2, -.5, .32, -.52, .028, '#16161c'); rrect(ctx, .24, -.62, .12, .09, .015); fillStroke(ctx, '#bfe6ff', .012); ctx.restore();
  const cx = .13, cy = -.06, r = .05, p1 = [cx + Math.cos(a) * r, cy + Math.sin(a) * r], p2 = [cx - Math.cos(a) * r, cy - Math.sin(a) * r];
  if (who) S(Object.assign({}, who, { x, y, s, shadow: false, face: Object.assign({ eyes: 'normal', mouth: 'smile', look: [.6, -.1], t }, o.face), legs: { L: ik(-1, -.055, -.3, p1[0], p1[1], .155, .155, -1), R: ik(1, .055, -.3, p2[0], p2[1], .155, .155, 1) }, arms: { L: { ik: [.2, -.47], bend: -1 }, R: { ik: [.27, -.5], bend: -1 } } }));
  if (who && !o.dry) for (let i = 0; i < 3; i++) { const k = (t * 1.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.ellipse(x - s * (.22 + k * .16), y - s * (.9 - i * .1 - k * .06), s * .018, s * .026, .5, 0, TAU); fillStroke(ctx, '#7cc7ff', 5); ctx.restore(); } }
// small pictures: 0 apple, 1 fish, 2 house, 3 sun
function pic(ctx, i, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (i === 0) { ctx.beginPath(); ctx.arc(-14, 6, 34, 0, TAU); ctx.arc(14, 6, 34, 0, TAU); ctx.fillStyle = INK; ctx.fill(); ctx.beginPath(); ctx.arc(-14, 6, 28, 0, TAU); ctx.arc(14, 6, 28, 0, TAU); ctx.fillStyle = FT.red; ctx.fill(); line(ctx, 0, -20, 8, -46, 8, '#7c4622'); }
  if (i === 1) { path(ctx, [[24, 0], [58, -28], [58, 28]]); fillStroke(ctx, FT.blue, 6); ctx.beginPath(); ctx.ellipse(-8, 0, 42, 28, 0, 0, TAU); fillStroke(ctx, FT.blue, 6); circle(ctx, -28, -6, 5); ctx.fillStyle = INK; ctx.fill(); }
  if (i === 2) { rrect(ctx, -34, -8, 68, 48, 4); fillStroke(ctx, '#ffe08a', 6); path(ctx, [[-46, -6], [0, -46], [46, -6]]); fillStroke(ctx, FT.red, 6); rrect(ctx, -9, 12, 18, 28, 2); fillStroke(ctx, '#7c4622', 4); }
  if (i === 3) { for (let k = 0; k < 8; k++) { const a = k * TAU / 8; line(ctx, Math.cos(a) * 34, Math.sin(a) * 34, Math.cos(a) * 50, Math.sin(a) * 50, 8, FT.gold); } circle(ctx, 0, 0, 27); fillStroke(ctx, FT.yellow, 6); }
  ctx.restore(); }
// monitor with six spots; pics = [[slot, picture, pop], ...]; q = show question marks
function monitor(ctx, x, y, s, pics, q = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -60, 250, 120, 80, 8); fillStroke(ctx, '#6b7386', 8); rrect(ctx, -170, 320, 340, 32, 14); fillStroke(ctx, '#6b7386', 8); rrect(ctx, -430, -270, 860, 540, 34); fillStroke(ctx, '#16161c', 10); rrect(ctx, -400, -240, 800, 480, 18); fillStroke(ctx, '#eaf4ff', 6);
  for (let i = 0; i < 6; i++) { const X = (i % 3 - 1) * 250, Y = i < 3 ? -112 : 112; rrect(ctx, X - 105, Y - 92, 210, 184, 18); fillStroke(ctx, '#fff', 6); if (q) text(ctx, '?', X, Y, 120, FT.purple, INK, 0); }
  for (const [i, p, k] of pics) if (k > 0) pic(ctx, p, (i % 3 - 1) * 250, i < 3 ? -112 : 112, 1.5 * k); ctx.restore(); }
// result chart: n = how many bars are in, e = growth of the newest one
const RB = [[80, C0, 'no ride'], [80, C1, 'right away'], [87, C2, '4 hours later']];
function chart(ctx, n, e) { const base = 1100, H = 560; line(ctx, 110, base, 970, base, 12, '#fff'); RB.forEach(([v, c, l], i) => { const x = 235 + i * 305, k = i < n - 1 ? 1 : i === n - 1 ? e : 0; const h = H * v / 100 * k; rrect(ctx, x - 115, base - H, 230, H, 14); fillStroke(ctx, 'rgba(255,255,255,.1)', 4); if (k > 0) { rrect(ctx, x - 115, base - h, 230, h, 14); fillStroke(ctx, c, 9); bigNum(ctx, Math.round(v * k) + '%', x, base - Math.max(h, 130) + 85, i === n - 1 ? 116 : 92, 1, i === 2 ? FT.yellow : '#fff'); } text(ctx, l, x, base + 46, 44, i < n ? '#fff' : '#9aa3b5', INK, 6); }); }
function result(ctx, lt, bg, title, c, n, at, who, face) { const cc = { x: 540, y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, cc, 1); fill(ctx, bg); badge(ctx, title, 540, 300, 68, c, -.02, 1); text(ctx, 'how much of their first score they kept', 540, 410, 44, '#fff', INK, 6); chart(ctx, n, easeInOut(clamp((lt - at) / .5))); src(ctx, 1212); S(Object.assign({}, who, { x: 540, y: 1770, s: 330, face, arms: n === 3 ? { L: [2.4, .3], R: [2.4, .3] } : { L: [.4, -.1], R: [.4, -.1] } })); }
// one group's timeline row: ride = 0 right away, 1 four hours later, -1 none
function row(ctx, y, c, name, ride, k, t) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); rrect(ctx, 90, y - 98, 900, 196, 26); fillStroke(ctx, c, 8); text(ctx, name, 205, y, 46, INK, INK, 0); line(ctx, 320, y + 44, 940, y + 44, 9); [[355, 'learn'], [495, '0 h'], [665, '4 h'], [885, '2 days']].forEach(([x, l]) => { circle(ctx, x, y + 44, 13); fillStroke(ctx, '#fff', 6); text(ctx, l, x, y + 76, 32, INK, INK, 0); }); paper(ctx, 355, y - 26, 66, 84); text(ctx, '?', 355, y - 24, 56, FT.purple, INK, 0); paper(ctx, 885, y - 26, 66, 84); text(ctx, '?', 885, y - 24, 56, FT.purple, INK, 0); if (ride >= 0) bike(ctx, ride ? 648 : 478, y + 8, 158, t, null); ctx.restore(); }
function sofa(ctx, x, y, s) { spot(ctx, 1, x, y, s); }

// A hook
SHOTS.push(mk(0, 1.66, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.02, .05); badge(ctx, 'STUDY, THEN GYM?', 540, 320, 88, FT.gold, -.03, 1);
  openBook(ctx, 235, 640 + Math.sin(t * 5) * 10, .62, 0, t, 0); arrow(ctx, 390, 505, 640, FT.red, clamp((lt - .1) / .3)); bike(ctx, 610, 1530, 800, t, Q1, { speed: 13, face: { eyes: 'squint', mouth: 'grin' } });
}));
SHOTS.push(mk(1.66, 3.04, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, C0, 1.06, .06); badge(ctx, 'MAYBE TOO SOON', 540, 320, 82, '#fff', .03, 1); clock(ctx, 270, 640, 160, 3, 2 + lt * 4); const k = pop(lt, .5); if (k > 0) cross(ctx, 270, 640, 110 * k, 1, 30); bike(ctx, 640, 1530, 800, t, Q1, { speed: 3, face: { eyes: 'wide', mouth: 'o', look: [-.8, -.4] } });
}));
// B the study
SHOTS.push(mk(3.04, 4.7, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .03); badge(ctx, 'THE 2016 STUDY', 540, 325, 80, FT.gold, -.03, 1);
  ctx.save(); ctx.translate(540, 690); const k = pop(lt, .05); ctx.scale(k, k); paper(ctx, 0, 0, 880, 460); text(ctx, 'van Dongen et al., 2016', 0, -110, 70, FT.purple, INK, 0); line(ctx, -370, -20, 370, -20, 6, '#c3c8d6'); text(ctx, 'journal: Current Biology', 0, 85, 66, INK, INK, 0); ctx.restore(); trio(ctx, t, 1540);
}));
SHOTS.push(mk(4.7, 5.98, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .05); badge(ctx, 'IN A SCIENCE JOURNAL', 540, 325, 66, FT.gold, .02, 1); ctx.save(); ctx.translate(540, 750); ctx.rotate(-.04); const k = pop(lt, .02); ctx.scale(k, k); rrect(ctx, -270, -330, 540, 660, 16); fillStroke(ctx, FT.green, 10); text(ctx, 'Current', 0, -255, 84, '#fff', INK, 8); text(ctx, 'Biology', 0, -165, 84, '#fff', INK, 8); text(ctx, '2016', 0, 275, 54, '#fff', INK, 6); brainShape(ctx, 0, 70, .62, .5 + .5 * Math.sin(t * 6)); ctx.restore(); trio(ctx, t, 1590);
}));
SHOTS.push(mk(5.98, 7.04, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .05); bigNum(ctx, String(Math.round(72 * easeInOut(clamp(lt / .4)))), 540, 540, 330); badge(ctx, 'students, age 18 to 28', 540, 830, 62, FT.gold, -.02, 1); trio(ctx, t, 1570);
}));
SHOTS.push(mk(7.04, 9.36, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .03); badge(ctx, 'REMEMBER THE SPOT', 540, 310, 78, FT.gold, .02, 1); monitor(ctx, 540, 700, .98, [[1, 0, pop(lt, .1)], [5, 1, pop(lt, .55)], [3, 2, pop(lt, 1)], [2, 3, pop(lt, 1.45)]]); badge(ctx, Math.round(90 * easeInOut(clamp((lt - .4) / .8))) + ' pictures', 540, 1095, 62, '#fff', 0, pop(lt, .3)); trio(ctx, t, 1620, { eyes: 'wide', mouth: 'o' });
}));
SHOTS.push(mk(9.36, 10.32, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.02, .05); badge(ctx, 'QUIZ #1', 540, 310, 104, FT.gold, -.03, 1); monitor(ctx, 540, 700, .98, [], 1); ctx.save(); const k = pop(lt, .15); ctx.translate(540, 1080); ctx.scale(k, k); rrect(ctx, -300, -62, 600, 124, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'where was', -70, 2, 64, INK, INK, 0); pic(ctx, 0, 165, 0, 1); text(ctx, '?', 240, 2, 80, FT.purple, INK, 0); ctx.restore(); trio(ctx, t, 1620);
}));
// C the three groups
SHOTS.push(mk(10.32, 12.62, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, C1, 1.0, .04); badge(ctx, 'GROUP 1: RIGHT AWAY', 540, 315, 76, '#fff', -.02, 1); clock(ctx, 250, 600, 150, 3, 35 * easeInOut(clamp((lt - .6) / 1.2))); badge(ctx, '35 min ride', 250, 830, 54, '#fff', 0, pop(lt, .7)); bike(ctx, 640, 1540, 800, t, Q1, { speed: 12, face: { eyes: 'squint', mouth: 'smile' } });
}));
SHOTS.push(mk(12.62, 14.22, 'whip', (ctx, lt, t) => {
  const h = 4 * easeInOut(clamp((lt - .25) / 1.05)); cam0(ctx, lt, C2, 1.0, .04); badge(ctx, 'GROUP 2: WAIT', 540, 315, 88, '#fff', .02, 1); clock(ctx, 540, 640, 220, 3 + h, (h % 1) * 60); bigNum(ctx, '+' + Math.round(h) + ' h', 840, 860, 130); sofa(ctx, 540, 1640, 3); S(Object.assign({}, Q2, { x: 540, y: 1590, s: 620, shadow: false, face: { eyes: 'half', mouth: 'smile', look: [0, -.8], t }, arms: { L: [1.2, -.3], R: [1.2, -.3] } }));
}));
SHOTS.push(mk(14.22, 15.5, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, C2, 1.02, .05); badge(ctx, 'THEN THE SAME RIDE', 540, 315, 76, '#fff', -.02, 1); badge(ctx, '35 min ride', 250, 640, 54, '#fff', 0, pop(lt, .15)); bike(ctx, 640, 1540, 800, t, Q2, { speed: 12, face: { eyes: 'squint', mouth: 'grin' } });
}));
SHOTS.push(mk(15.5, 17.02, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, C0, 1.0, .05); badge(ctx, 'GROUP 3: NO RIDE', 540, 315, 84, '#fff', .02, 1); bike(ctx, 700, 1300, 620, 0, null); const k = pop(lt, .6); if (k > 0) cross(ctx, 780, 1130, 190 * k, 1, 40); S(Object.assign({}, Q3, { x: 300, y: 1580, s: 720, face: { eyes: 'normal', mouth: 'flat', look: [.7, -.1], t }, arms: { L: [.5, -.1], R: [.5, -.1] } }));
}));
SHOTS.push(mk(17.02, 19.18, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .02, 0); badge(ctx, '2 DAYS LATER: QUIZ #2', 540, 320, 72, FT.gold, -.02, 1); row(ctx, 545, C1, 'group 1', 0, pop(lt, .1), t); row(ctx, 775, C2, 'group 2', 1, pop(lt, .3), t); row(ctx, 1005, C0, 'group 3', -1, pop(lt, .5), t); trio(ctx, t, 1800);
}));
// D results
SHOTS.push(mk(19.18, 21.82, 'whip', (ctx, lt, t) => { result(ctx, lt, '#3b1d4a', 'GROUP 3: NO RIDE', C0, 1, .85, Q3, { eyes: 'normal', mouth: 'flat', look: [0, -.8], t }); }));
SHOTS.push(mk(21.82, 23.66, 'cut', (ctx, lt, t) => { result(ctx, lt, '#5a2a12', 'GROUP 1: RIGHT AWAY', C1, 2, .95, Q1, { eyes: 'wide', mouth: 'o', look: [0, -.8], t }); }));
SHOTS.push(mk(23.66, 25.74, 'cut', (ctx, lt, t) => { result(ctx, lt, '#0f4a34', 'GROUP 2: 4 HOURS LATER', C2, 3, .75, Q2, { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }); }));
// E why
SHOTS.push(mk(25.74, 27, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#c9f2d0', 1.0, .05, 0); badge(ctx, lt < .5 ? 'WHY?' : 'SCIENTISTS THINK...', 540, 320, lt < .5 ? 120 : 78, FT.gold, -.03, 1); brainShape(ctx, 540, 720, 1.05, .15); S(Object.assign({}, Q2, { x: 540, y: 1620, s: 560, face: { eyes: 'normal', mouth: 'o', look: [0, -.9], t }, arms: { L: [.4, -.1], R: [2.2, 1.9] } }));
}));
SHOTS.push(mk(27, 28.7, 'cut', (ctx, lt, t) => {
  const g = clamp((lt - .5) / .5); cam0(ctx, lt, '#c9f2d0', 1.02, .05, 0); badge(ctx, 'RIDE = BRAIN BOOST', 540, 320, 78, FT.gold, .02, 1); halo2(ctx, 540, 680, 420 * g); brainShape(ctx, 540, 680, .95 + .05 * Math.sin(t * 14) * g, g); bike(ctx, 480, 1590, 640, t, Q2, { speed: 14, face: { eyes: 'happy', mouth: 'grin', look: [.2, -.9] } });
}));
SHOTS.push(mk(28.7, 30.38, 'cut', (ctx, lt, t) => {
  const p = .45 + .4 * clamp(lt / 1.5), j = Math.sin(t * 12) * .025 * (1.1 - p); cam0(ctx, lt, '#c9f2d0', 1.04, .05, 0); badge(ctx, 'NEW MEMORY: STILL SETTING', 540, 320, 58, FT.gold, -.02, 1); ctx.save(); ctx.translate(540, 830); ctx.transform(1, 0, j * 5, 1, 0, 0); rrect(ctx, -300, -290, 600, 360, 60); fillStroke(ctx, '#c9b8ff', 10); monitor(ctx, 0, -125, .5, [[1, 0, 1]]); ctx.restore(); rrect(ctx, 190, 980, 700, 76, 38); fillStroke(ctx, '#fff', 9); rrect(ctx, 200, 990, 680 * p, 56, 28); fillStroke(ctx, FT.green, 0.01); text(ctx, 'setting...', 540, 1019, 46, INK, INK, 0); S(Object.assign({}, Q2, { x: 540, y: 1830, s: 440, face: { eyes: 'normal', mouth: 'smile', look: [0, -.9], t }, arms: { L: [.4, -.1], R: [.4, -.1] } }));
}));
// F punch + fix
SHOTS.push(mk(30.38, 31.82, 'cut', (ctx, lt, t) => {
  const T2 = .72, n = lt > T2 ? lt - T2 : lt; const c = { x: 540 + (n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0), y: 900, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#16161c'); badge(ctx, 'STUDY FIRST.', 540, 600, 118, '#fff', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > T2) badge(ctx, 'SWEAT LATER.', 540, 880, 118, FT.gold, .03, pop(lt, T2, .16));
}));
SHOTS.push(mk(31.82, 33.9, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .03); badge(ctx, 'TRY THIS', 540, 310, 100, FT.gold, -.03, 1); stripStep(ctx, 215, 560, 270, '3 PM', 'learn', '#fff', pop(lt, .02)); stripStep(ctx, 540, 560, 270, 'wait', '4 hours', FT.yellow, pop(lt, .5)); stripStep(ctx, 865, 560, 270, '7 PM', 'gym', C2, pop(lt, 1.38));
  if (lt < 1.38) { S(Object.assign({}, Q2, { x: 540, y: 1600, s: 800, face: { eyes: 'normal', mouth: 'smile', look: [0, lt < .5 ? .5 : -.7], t }, arms: { L: [.5, .9], R: [.5, .9] } })); openBook(ctx, 540, 1210, .5, 0, t, 0); } else bike(ctx, 480, 1540, 800, t, Q2, { speed: 13, face: { eyes: 'happy', mouth: 'grin' } });
}));
// G send
SHOTS.push(mk(33.9, 37.3, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.02, .012); rrect(ctx, 90, 270, 900, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend', 540, 365, 66, INK, INK, 0); text(ctx, "who's always at the gym", 540, 470, 66, FT.purple, INK, 0);
  S(Object.assign({}, Q2, { x: 250, y: 1560, s: 700, face: { eyes: 'happy', mouth: 'grin', look: [.6, -.1], t }, arms: { L: [.4, -.1], R: [1.7 + Math.sin(t * 6) * .1, .2] } })); bike(ctx, 720, 1520, 700, t, Q1, { speed: 13, face: { eyes: 'wide', mouth: 'o', look: [-.7, -.2] } }); if (lt > .9) badge(ctx, 'Follow @flash_them_cards', 540, 1665, 54, FT.gold, .02, pop(lt, .9));
}));
