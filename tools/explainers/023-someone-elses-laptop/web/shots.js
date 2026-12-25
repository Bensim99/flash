// Flashyah explainer 023: "Someone else's laptop can drag down your test score." (Sana, Weston & Cepeda 2013, Computers & Education, Exp 2)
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

function src(ctx, y) { badge(ctx, 'Sana et al. (2013), Computers & Education', 540, y, 42, '#fff', 0, 1); }
const HC = ['#3b2417', '#a3541f', '#16161c'];
const G1 = '#ffc4d0', G2 = '#bfe0ff';
function cam0(ctx, lt, bg, z = 1.01, k = .025, room = 1, sh = 0) { const c = { x: 540 + sh, y: 1000, z: z + lt * k, r: 0 }; applyCam(ctx, c, .2); if (room) roomBG(ctx, bg, '#9fb6cc', 0); else fill(ctx, bg); applyCam(ctx, c, 1); }
// a labelled box: LOOK (word + meaning shown) or QUIZ (meaning hidden)
function box(ctx, x, y, w, h, label, col, off = 0) { rrect(ctx, x - w / 2 + 8, y - h / 2 + 12, w, h, 28); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill(); rrect(ctx, x - w / 2, y - h / 2, w, h, 28); fillStroke(ctx, off ? '#cfd0d8' : '#fffdf5', 8);
  ctx.save(); rrect(ctx, x - w / 2, y - h / 2, w, h, 28); ctx.clip(); ctx.fillStyle = off ? '#9a9cab' : col; ctx.fillRect(x - w / 2, y - h / 2, w, 92); ctx.restore(); rrect(ctx, x - w / 2, y - h / 2, w, h, 28); fillStroke(ctx, null, 8); text(ctx, label, x, y - h / 2 + 48, 56, '#fff', INK, 0); }
function wcard(ctx, x, y, a, b, sc = 1, rot = 0, al = 1) { if (sc <= 0 || al <= 0) return; ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -165, -100, 330, 200, 22); fillStroke(ctx, '#fff', 7); text(ctx, a, 0, -40, 62, INK, INK, 0); line(ctx, -120, 5, 120, 5, 5, '#c3c8d6'); text(ctx, b, 0, 50, 62, b === '?' ? FT.red : FT.purple, INK, 0); ctx.restore(); }
function crowd(ctx, t, n = 3, y = 1640, face = {}) { [230, 540, 850].slice(0, n).forEach((x, i) => S(Object.assign({}, [STUDENT, STUDENT2, STUDENT3][i], { x, y, s: 540, hairCol: HC[i], face: Object.assign({ eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t }, face), arms: { L: [.4, -.1], R: [.4, -.1] } }))); }
function trash(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-110, -130], [110, -130], [85, 140], [-85, 140]]); fillStroke(ctx, '#9aa3b5', 9); for (const k of [-45, 0, 45]) line(ctx, k, -90, k * .8, 105, 9, '#6b7386'); rrect(ctx, -130, -160, 260, 36, 14); fillStroke(ctx, '#c3c8d6', 9); ctx.restore(); }


// what a laptop screen shows: 0 notes, 1 email, 2 social feed (generic icons, no brands)
function scr(ctx, w, h, m, t) { ctx.fillStyle = ['#fffdf5', '#dbeafe', '#ffe0f0'][m]; ctx.fillRect(-w / 2, -h / 2, w, h);
  if (m === 0) for (let i = 0; i < 5; i++) line(ctx, -w * .38, -h * .3 + i * h * .15, w * (i % 2 ? .2 : .36), -h * .3 + i * h * .15, h * .04, '#9aa3b5');
  if (m === 1) { rrect(ctx, -w * .26, -h * .27, w * .52, h * .54, h * .05); fillStroke(ctx, '#fff', h * .035); line(ctx, -w * .25, -h * .24, 0, h * .06, h * .035); line(ctx, w * .25, -h * .24, 0, h * .06, h * .035); }
  if (m === 2) { const o = (t * .8 % 1) * h * .5; for (let i = -1; i < 3; i++) { const y = -h * .28 + i * h * .5 - o + h * .25; rrect(ctx, -w * .36, y - h * .19, w * .72, h * .4, h * .05); fillStroke(ctx, ['#a5b4fc', '#fcd34d', '#86efac', '#fca5a5'][(i + 1 + Math.floor(t * .8)) % 4], h * .025); ctx.save(); ctx.translate(w * .2, y); ctx.scale(h * .004, h * .004); ctx.beginPath(); ctx.moveTo(0, 25); ctx.bezierCurveTo(-55, -10, -25, -45, 0, -18); ctx.bezierCurveTo(25, -45, 55, -10, 0, 25); fillStroke(ctx, FT.red, 7); ctx.restore(); circle(ctx, -w * .2, y, h * .08); fillStroke(ctx, '#fff', h * .02); } } }
function laptop(ctx, x, y, w, m, t, rot = 0, sc = 1) { if (sc <= 0) return; const h = w * .64; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); path(ctx, [[-w * .5, h * .5], [w * .5, h * .5], [w * .6, h * .72], [-w * .6, h * .72]]); fillStroke(ctx, '#9aa3b5', 8); rrect(ctx, -w / 2, -h / 2, w, h, w * .05); fillStroke(ctx, '#333a4a', 8); ctx.save(); rrect(ctx, -w * .46, -h * .44, w * .92, h * .88, w * .02); ctx.clip(); scr(ctx, w * .92, h * .88, m, t); ctx.restore(); ctx.restore(); }
function notepad(ctx, x, y, w, rot = 0, p = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const h = w * .72; rrect(ctx, -w / 2, -h / 2, w, h, 12); fillStroke(ctx, '#fffdf5', 7); for (let i = 0; i < 4; i++) { const q = clamp(p * 4 - i); if (q > 0) line(ctx, -w * .36, -h * .28 + i * h * .19, -w * .36 + w * .7 * q, -h * .28 + i * h * .19, 6, '#3b82f6'); } ctx.restore(); }
function pencil(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(.5); ctx.scale(s, s); path(ctx, [[0, 0], [-14, -34], [-14, -170], [14, -170], [14, -34]]); fillStroke(ctx, FT.yellow, 6); path(ctx, [[0, 0], [-14, -34], [14, -34]]); fillStroke(ctx, '#f5d9a8', 5); ctx.restore(); }
// a person seen from behind (sitting): shoulders + back of head
function back(ctx, x, y, s, shirt, hc, turn = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-135, 330); ctx.bezierCurveTo(-140, 120, -90, 95, 0, 95); ctx.bezierCurveTo(90, 95, 140, 120, 135, 330); ctx.closePath(); fillStroke(ctx, shirt, 9); ctx.save(); ctx.translate(turn * 12, 0); ctx.rotate(turn * .1); rrect(ctx, -30, 60, 60, 50, 10); fillStroke(ctx, '#fff', 8); circle(ctx, 0, 0, 94); fillStroke(ctx, hc, 9); ctx.restore(); ctx.restore(); }
function board(ctx, x, y, w, h, t) { rrect(ctx, x - w / 2, y - h / 2, w, h, 16); fillStroke(ctx, '#2f6b4f', 12); text(ctx, 'WEATHER', x - w * .18, y - h * .28, Math.min(h * .2, w * .1), '#fff', INK, 0); for (const [a, b, r] of [[-.3, .12, .11], [-.2, .06, .15], [-.1, .13, .11]]) { circle(ctx, x + w * a, y + h * b, h * r); ctx.fillStyle = '#e8f4ff'; ctx.fill(); } for (let i = 0; i < 3; i++) line(ctx, x + w * (-.29 + i * .09), y + h * .29, x + w * (-.31 + i * .09), y + h * .4, 7, '#8fd0ff'); }
function teacher(ctx, x, y, s, t) { S({ x, y, s, cols: PAL.red, hairCol: '#6b7386', face: { eyes: 'normal', mouth: Math.sin(t * 16) > 0 ? 'o' : 'smile', look: [-.2, .5], t }, arms: { L: [1.5 + Math.sin(t * 5) * .15, .2], R: [.4, -.1] } }); }
// the student's-eye view: teacher + board far away, two people in front, our student at the bottom middle
function classView(ctx, lt, t, lap, look = 0, z = 1.0, k = .02) { cam0(ctx, lt, lap ? '#ffd0e0' : '#cfeaff', z, k, 0); board(ctx, 480, 530, 640, 250, t); teacher(ctx, 890, 700, 340, t);
  [[205, HC[1], '#c4b5fd'], [875, HC[2], '#86efac']].forEach(([x, hc, sh], i) => { rrect(ctx, x - 200, 950, 400, 40, 10); fillStroke(ctx, '#9a5a2e', 7); const lx = x + (i ? -75 : 75); if (lap) laptop(ctx, lx, 860, 225, Math.floor(t * .9 + i) % 3, t); else { notepad(ctx, lx + (i ? -25 : 25), 895, 150, 0, clamp(lt / 2)); pencil(ctx, lx + (i ? -10 : 40) + Math.sin(t * 14) * 10, 905, .55); } back(ctx, x + (i ? 55 : -55), 990, .82, sh, hc); });
  rrect(ctx, 290, 1440, 500, 44, 10); fillStroke(ctx, '#9a5a2e', 7); back(ctx, 540, 1130, 1.0, '#93c5fd', HC[0], look); }

// A hook
SHOTS.push(mk(0, 1.2, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.03, .04); badge(ctx, "SOMEONE ELSE'S LAPTOP", 540, 320, 68, '#ffb4b4', -.03, 1); laptop(ctx, 660, 690, 560, 2, t * 1.6, .03);
  S({ x: 250, y: 1640, s: 640, face: { eyes: 'wide', mouth: 'o', look: [.9, -.5], t }, arms: { L: [.4, -.2], R: [.9, -.3] } });
}));
SHOTS.push(mk(1.2, 2.72, 'cut', (ctx, lt, t) => {
  const p = easeInOut(clamp((lt - .35) / .7)); cam0(ctx, lt, '#ff8d7a', 1.02, .04, 0, lt > 1.05 && lt < 1.25 ? Math.sin(lt * 90) * 14 : 0); badge(ctx, 'HURTS YOUR SCORE', 540, 320, 76, FT.gold, .03, 1);
  paper(ctx, 540, 690, 560, 500, -.03); text(ctx, 'YOUR TEST', 540, 520, 64, INK, INK, 0); bigNum(ctx, Math.round(73 - 17 * p) + '%', 540, 720, 210, 1, p > .5 ? '#ffb4b4' : FT.yellow); if (p > .1) { line(ctx, 900, 560, 900, 560 + 260 * p, 26, FT.red); path(ctx, [[850, 550 + 260 * p], [950, 550 + 260 * p], [900, 630 + 260 * p]]); fillStroke(ctx, FT.red, 7); }
  S({ x: 540, y: 1650, s: 500, face: { eyes: 'wide', mouth: 'wobble', look: [0, -.8], t }, arms: { L: [1.4, 1.2], R: [1.4, 1.2] } });
}));
// B study
SHOTS.push(mk(2.72, 5.0, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .025); badge(ctx, 'THE 2013 STUDY', 540, 325, 72, FT.gold, -.03, 1);
  ctx.save(); ctx.translate(540, 650); ctx.scale(pop(lt, .1), pop(lt, .1)); paper(ctx, 0, 0, 860, 400); text(ctx, 'Computers & Education', 0, -115, 64, INK, INK, 0); line(ctx, -350, -45, 350, -45, 6, '#c3c8d6'); text(ctx, 'Sana, Weston & Cepeda, 2013', 0, 25, 50, FT.purple, INK, 0); text(ctx, 'York University students, Canada', 0, 115, 46, INK, INK, 0); ctx.restore(); crowd(ctx, t);
}));
SHOTS.push(mk(5.0, 8.0, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .025); badge(ctx, '1 LECTURE, 38 STUDENTS', 540, 320, 62, FT.gold, .03, 1); board(ctx, 400, 610, 600, 380, t); teacher(ctx, 850, 960, 560, t);
  clock(ctx, 190, 990, 105, 9, 45 * easeInOut(clamp((lt - 1.4) / 1.1))); badge(ctx, '45 minutes', 520, 990, 60, '#fff', 0, pop(lt, 1.7)); [170, 420, 670, 920].forEach((x, i) => back(ctx, x, 1540, .85, ['#93c5fd', '#c4b5fd', '#86efac', '#fcd34d'][i], [HC[0], HC[1], HC[2], HC[1]][i]));
}));
SHOTS.push(mk(8.0, 10.32, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.01, .03, 0); badge(ctx, 'EVERYONE: PEN + PAPER', 540, 325, 64, FT.gold, -.03, 1); notepad(ctx, 320, 690, 440, -.04, clamp(lt / 1.4)); pencil(ctx, 420 + Math.sin(t * 14) * 40, 690, 1.3); check(ctx, 320, 930, 2.2, pop(lt, .8));
  laptop(ctx, 790, 670, 340, 0, t, .03, pop(lt, 1.1)); cross(ctx, 790, 690, 150, pop(lt, 1.6), 38); S({ x: 540, y: 1650, s: 500, face: { eyes: 'happy', mouth: 'smile', look: [lt > 1.4 ? .7 : -.7, -.8], t }, arms: { L: [1.0, -.3], R: [.6, -.3] } });
}));
// C groups
const tag = (ctx, s, lt, at) => badge(ctx, s, 540, 1545, 46, '#fff', 0, pop(lt, at));
SHOTS.push(mk(10.32, 13.12, 'whip', (ctx, lt, t) => {
  classView(ctx, lt, t, 1, Math.sin(t * 2.5) > 0 ? 1 : -1); badge(ctx, 'HALF: BEHIND 2 LAPTOPS', 540, 300, 62, G1, -.02, 1); tag(ctx, 'this student: pen + paper', lt, .4);
}));
SHOTS.push(mk(13.12, 14.32, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd0e0', 1.02, .04); badge(ctx, 'SECRET HELPERS', 540, 325, 84, G1, .03, 1); badge(ctx, 'working for the researchers', 540, 480, 50, '#fff', 0, pop(lt, .3));
  [[300, STUDENT2, 1], [780, STUDENT3, 2]].forEach(([x, st, h], i) => { S(Object.assign({}, st, { x, y: 1640, s: 760, hairCol: HC[h], face: { eyes: 'half', mouth: 'grin', look: [i ? -.8 : .8, 0], t }, arms: { L: [.7, -.5], R: [.7, -.5] } })); });
}));
SHOTS.push(mk(14.32, 17.04, 'cut', (ctx, lt, t) => {
  const m = lt > 1.92 ? 2 : lt > 1.28 ? 1 : lt > .8 ? 0 : 2; const at = lt > 1.92 ? 1.92 : lt > 1.28 ? 1.28 : lt > .8 ? .8 : 0; cam0(ctx, lt, '#ffd0e0', 1.01, .03, 0); badge(ctx, ['NOTES', 'EMAIL', 'SOCIAL MEDIA'][m], 540, 325, 88, G1, -.03, .8 + .2 * pop(lt, at, .18)); laptop(ctx, 540, 720, 740, m, t * 1.3, 0, .94 + .06 * pop(lt, at, .18)); back(ctx, 540, 1560, 1.3, '#c4b5fd', HC[1]);
}));
SHOTS.push(mk(17.04, 19.68, 'whip', (ctx, lt, t) => {
  classView(ctx, lt, t, 0, 0); badge(ctx, 'OTHER HALF: BEHIND PAPER', 540, 300, 58, G2, .02, 1); tag(ctx, 'this student: pen + paper', lt, .4);
}));
// D test
SHOTS.push(mk(19.68, 22.0, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d8f8e0', 1.01, .03); badge(ctx, 'RIGHT AFTER THE LECTURE', 540, 325, 60, '#b7f7c8', -.03, 1);
  [[290, G1, 'behind laptops', STUDENT2, 1], [790, G2, 'behind paper', STUDENT, 0]].forEach(([x, c, l, st, h], i) => { ctx.save(); ctx.translate(x, 670); ctx.scale(pop(lt, .5 + i * .2), pop(lt, .5 + i * .2)); testSheet(ctx, 0, 0, 360, 420, i ? .03 : -.03, 0, 'TEST'); ctx.restore(); badge(ctx, l, x, 960, 46, c, 0, pop(lt, .7 + i * .2)); S(Object.assign({}, st, { x, y: 1650, s: 500, hairCol: HC[h], face: { eyes: 'normal', mouth: 'wobble', look: [0, -.8], t }, arms: { L: [.6, -.3], R: [.6, -.3] } })); }); badge(ctx, 'SAME', 540, 700, 54, FT.gold, -.06, pop(lt, 1.4));
}));
// E results
function result(ctx, lt, bg, lab, lc, sub, n, t0, d, foot, col, shk) { const v = n * easeInOut(clamp((lt - t0) / d)); const c = { x: 540 + (shk && lt > t0 + d && lt < t0 + d + .2 ? Math.sin(lt * 90) * 14 : 0), y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, c, 1); fill(ctx, bg); badge(ctx, lab, 540, 320, 76, lc, -.03, 1); text(ctx, sub, 540, 460, 54, '#fff', INK, 8); bigNum(ctx, Math.round(v) + '%', 540, 720, 330, lt > t0 + d ? 1.06 : 1, col); text(ctx, foot, 540, 970, 56, '#fff', INK, 8); src(ctx, 1110); }
SHOTS.push(mk(22.0, 25.36, 'whip', (ctx, lt, t) => { result(ctx, lt, '#15803d', 'NO LAPTOPS IN VIEW', G2, 'sat behind people using paper', 73, 1.5, .8, 'average test score', FT.yellow, 0); }));
SHOTS.push(mk(25.36, 27.2, 'cut', (ctx, lt, t) => { result(ctx, lt, '#1E1B4B', 'BEHIND LAPTOPS', G1, 'took notes by hand too', 56, .5, .65, '17 points lower', '#ffb4b4', 1); }));
// F punch
SHOTS.push(mk(27.2, 28.48, 'cut', (ctx, lt, t) => {
  const n = lt > .64 ? lt - .64 : lt; const c = { x: 540 + (n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0), y: 900, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#16161c'); badge(ctx, 'THEIR SCREEN.', 540, 600, 112, G1, -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > .64) badge(ctx, 'YOUR GRADE.', 540, 880, 112, FT.gold, .03, pop(lt, .64, .16));
}));
// G why
SHOTS.push(mk(28.48, 30.96, 'whip', (ctx, lt, t) => {
  const p = easeInOut(clamp((lt - .7) / .5)); cam0(ctx, lt, '#ffe08a', 1.01, .03); badge(ctx, 'IT PULLS YOUR EYES', 540, 325, 76, FT.gold, -.03, 1); teacher(ctx, 290, 990, 560, t); laptop(ctx, 790, 730, 400, 2, t * 1.6, .03, 1 + .05 * Math.sin(t * 6)); 
  S({ x: 540, y: 1650, s: 560, face: { eyes: p > .5 ? 'wide' : 'normal', mouth: p > .5 ? 'o' : 'smile', look: [lerp(-.9, .9, p), -.7], t }, arms: { L: [.5, -.2], R: [.5, -.2] } });
  const ex = lerp(350, 660, p), ey = lerp(690, 760, p); ctx.save(); ctx.setLineDash([22, 18]); ctx.lineDashOffset = -t * 90; line(ctx, 540, 1080, ex, ey, 11, FT.red); ctx.restore(); circle(ctx, ex, ey, 24); fillStroke(ctx, FT.red, 7);
}));
// H fix
SHOTS.push(mk(30.96, 33.36, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d8f8e0', 1.0, .03, 0); badge(ctx, 'SIT UP FRONT', 540, 310, 92, '#b7f7c8', .03, 1); board(ctx, 430, 560, 600, 300, t); teacher(ctx, 850, 890, 460, t); rrect(ctx, 290, 1160, 500, 44, 10); fillStroke(ctx, '#9a5a2e', 7); back(ctx, 540, 970, .95, '#93c5fd', HC[0]); halo2(ctx, 540, 960, 150 * pop(lt, .4)); back(ctx, 540, 970, .95, '#93c5fd', HC[0]); badge(ctx, 'front row', 220, 1100, 46, '#fff', 0, pop(lt, .6)); 
  [[230, HC[1], '#c4b5fd'], [850, HC[2], '#86efac']].forEach(([x, hc, sh], i) => { laptop(ctx, x, 1505, 210, 2, t + i, 0, pop(lt, 1.0)); }); badge(ctx, 'screens behind you', 540, 1500, 40, '#fff', 0, pop(lt, 1.3));
}));
// I send
SHOTS.push(mk(33.36, 36.9, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.03, .012); rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 385, 58, INK, INK, 0); text(ctx, 'always sits in the back', 540, 490, 70, FT.purple, INK, 0);
  laptop(ctx, 540, 820, 270, 2, t); S({ x: 250, y: 1610, s: 560, face: { eyes: 'half', mouth: 'flat', look: [.8, -.2], t }, arms: { L: [.3, -.1], R: [.6, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 830, y: 1610, s: 560, hairCol: HC[1], face: { eyes: 'happy', mouth: 'grin', look: [-.6, 0], t }, arms: { L: [1.3 + Math.sin(t * 9) * .2, -.3], R: [.4, -.1] } })); if (lt > 1.2) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.2));
}));
