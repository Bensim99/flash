// Flashyah explainer 026: "Stop rereading your notes in the same spot." (Smith, Glenberg & Bjork 1978, Memory & Cognition, Experiment 1)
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

function src(ctx, y) { badge(ctx, 'Smith et al. (1978), Memory & Cognition', 540, y, 37, '#fff', 0, 1); }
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

// ---- rooms: A = blackboard room, B = window room, C = the new test room ----
const RM = { A: { w: '#ffe08a', f: '#c98a52', n: 'ROOM A' }, B: { w: '#a9d8ff', f: '#7b8fb8', n: 'ROOM B' }, C: { w: '#c9f2d0', f: '#8a9a6a', n: 'NEW ROOM' } };
function decor(ctx, k, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (k === 'A') { rrect(ctx, -150, -80, 300, 160, 12); fillStroke(ctx, '#2f6b4f', 9); line(ctx, -105, -25, 90, -25, 8, '#cfe8da'); line(ctx, -105, 20, 40, 20, 8, '#cfe8da'); }
  if (k === 'B') { for (const d of [-85, 85]) { rrect(ctx, d - 68, -85, 136, 170, 10); fillStroke(ctx, '#eaf7ff', 9); line(ctx, d, -85, d, 85, 6); line(ctx, d - 68, 0, d + 68, 0, 6); } }
  if (k === 'C') { circle(ctx, 0, 0, 82); fillStroke(ctx, '#fff', 9); line(ctx, 0, 0, 0, -52, 9); line(ctx, 0, 0, 36, 14, 9); }
  ctx.restore(); }
function roomBox(ctx, k, x, y, w, h, o = {}) { const sc = o.sc == null ? 1 : o.sc; if (sc <= 0) return; const R = RM[k]; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  rrect(ctx, -w / 2 + 8, -h / 2 + 12, w, h, 26); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, 26); ctx.clip(); ctx.fillStyle = R.w; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.fillStyle = R.f; ctx.fillRect(-w / 2, h * .3, w, h * .3); line(ctx, -w / 2, h * .3, w / 2, h * .3, 7);
  decor(ctx, k, 0, h < 400 ? -h * .05 : -h * .22, o.ds || w / 460); if (o.in) o.in(); ctx.restore(); rrect(ctx, -w / 2, -h / 2, w, h, 26); fillStroke(ctx, null, 10); if (o.label !== '') badge(ctx, o.label || R.n, 0, -h / 2, o.ls || 46, '#fff', 0, 1); ctx.restore(); }
function words(ctx, x, y, s) { [['DOOR', -.05], ['FISH', .04]].forEach(([w, r], i) => wordCard(ctx, x, y + i * 105 * s, 250, w, '#fff', r, s)); }
function reader(ctx, x, y, s, st, t, face = {}) { S(Object.assign({}, st, { x, y, s, face: Object.assign({ eyes: 'normal', mouth: 'smile', look: [0, -.2], t }, face), arms: { L: [.7, .9], R: [.7, .9] } })); }
const P1 = Object.assign({}, STUDENT3, { hairCol: HC[0] }), P2 = Object.assign({}, STUDENT2, { hairCol: HC[1] });
const C1 = '#ffc27a', C2 = '#c9b8ff';
function bigRoom(ctx, lt, k, z = 1.01, dz = .03, dy = 0) { const c = { x: 540, y: 1000, z: z + lt * dz, r: 0 }; applyCam(ctx, c, .2); roomBG(ctx, RM[k].w, RM[k].f, 0); applyCam(ctx, c, 1); }

// A hook
SHOTS.push(mk(0, 1.12, 'cut', (ctx, lt, t) => {
  bigRoom(ctx, lt, 'A', 1.03, .06); badge(ctx, 'SAME SPOT AGAIN?', 540, 320, 80, TG, -.03, 1); decor(ctx, 'A', 540, 590, 1.7);
  S({ x: 540, y: 1560, s: 720, face: { eyes: 'half', mouth: 'flat', look: [0, .6], t }, arms: { L: [.6, .5], R: [.6, .5] } }); desk(ctx, 540, 1230, 880); openBook(ctx, 540, 1090, .85, (lt * 1.2) % 1, t);
}));
SHOTS.push(mk(1.12, 2.12, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.0, .05, 0); badge(ctx, 'STUCK IN ONE SPOT', 540, 320, 80, TG, .03, 1);
  ['MON', 'TUE', 'WED'].forEach((d, i) => { const x = 215 + i * 325, s = pop(lt, i * .14, .16); roomBox(ctx, 'A', x, 760, 290, 460, { label: d, ls: 60, sc: s, ds: .62, in: () => reader(ctx, 0, 215, 260, STUDENT, t, { eyes: 'half', mouth: 'flat' }) }); if (s > .9) cross(ctx, x, 1090, 42, 1, 20); });
}));
// B the study
SHOTS.push(mk(2.12, 3.68, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .03); badge(ctx, 'THE 1978 STUDY', 540, 325, 80, FT.gold, -.03, 1);
  ctx.save(); ctx.translate(540, 690); const k = pop(lt, .05); ctx.scale(k, k); paper(ctx, 0, 0, 880, 460); text(ctx, 'Smith, Glenberg', 0, -135, 74, FT.purple, INK, 0); text(ctx, '& Bjork, 1978', 0, -45, 74, FT.purple, INK, 0); line(ctx, -370, 22, 370, 22, 6, '#c3c8d6'); text(ctx, 'Memory & Cognition', 0, 115, 74, INK, INK, 0); ctx.restore(); trio(ctx, t, 1540);
}));
SHOTS.push(mk(3.68, 5.55, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#bfe6ff', 1.0, .035); badge(ctx, 'UNIVERSITY OF MICHIGAN', 540, 325, 62, FT.gold, .02, 1);
  path(ctx, [[180, 640], [540, 440], [900, 640]]); fillStroke(ctx, '#d98a5a', 10); rrect(ctx, 210, 640, 660, 400, 8); fillStroke(ctx, '#ffe9c9', 10); for (let i = 0; i < 5; i++) { rrect(ctx, 250 + i * 128, 680, 66, 320, 8); fillStroke(ctx, '#fff', 8); } rrect(ctx, 170, 1040, 740, 46, 6); fillStroke(ctx, '#e3cfae', 9); trio(ctx, t, 1590);
}));
SHOTS.push(mk(5.55, 6.48, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .05); bigNum(ctx, String(Math.round(16 * easeInOut(clamp(lt / .35)))), 540, 540, 330); badge(ctx, 'students', 540, 830, 92, FT.gold, -.02, 1); trio(ctx, t, 1570);
}));
SHOTS.push(mk(6.48, 8.08, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .03); badge(ctx, 'EVERYONE: SAME 40 WORDS', 540, 320, 60, FT.gold, .02, 1);
  ['DOOR', 'FISH', 'LAMP', 'TREE', 'COAT', 'BIRD'].forEach((w, i) => wordCard(ctx, 215 + (i % 3) * 325, 510 + Math.floor(i / 3) * 170, 280, w, '#fff', (i % 2 ? .04 : -.04), pop(lt, i * .08, .16))); bigNum(ctx, '40', 540, 910, 220, pop(lt, .75, .2) || .001); trio(ctx, t, 1590);
}));
SHOTS.push(mk(8.08, 9.74, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .03); badge(ctx, 'THEY STUDIED TWICE', 540, 320, 78, FT.gold, -.03, 1); stripStep(ctx, 230, 700, 300, 'study', 'ROUND 1', FT.gold, 1); arrow(ctx, 400, 610, 700, '#fff', easeInOut(clamp((lt - .3) / .6))); stripStep(ctx, 850, 700, 300, 'same words', 'ROUND 2', FT.gold, pop(lt, .1));
  clock(ctx, 540, 510, 105, 9 + 3 * easeInOut(clamp((lt - .3) / 1)), 0); badge(ctx, '3 hours apart', 540, 920, 72, '#fff', 0, pop(lt, .6)); trio(ctx, t, 1560);
}));
// C two groups
function pair(ctx, lt, t, k2, st, at2) { const f = (s2) => () => { reader(ctx, 95, 280, 330, st, t); words(ctx, -110, 40, .72); };
  roomBox(ctx, 'A', 285, 780, 450, 640, { in: f() }); badge(ctx, 'round 1', 285, 1125, 56, FT.gold, 0, 1); roomBox(ctx, k2, 795, 780, 450, 640, { in: f(), sc: pop(lt, at2) }); if (lt > at2) badge(ctx, 'round 2', 795, 1125, 56, FT.gold, 0, 1); if (lt > at2 + .15) arrow(ctx, 430, 585, 1125, '#fff', 1); }
SHOTS.push(mk(9.74, 11.58, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, G1, 1.0, .02, 0); badge(ctx, 'GROUP 1: SAME ROOM', 540, 320, 74, C1, -.03, 1); pair(ctx, lt, t, 'A', P1, .55); badge(ctx, '8 students', 540, 1500, 58, '#fff', 0, 1);
}));
SHOTS.push(mk(11.58, 13.34, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, G2, 1.0, .02, 0); badge(ctx, 'GROUP 2: TWO ROOMS', 540, 320, 74, C2, .03, 1); pair(ctx, lt, t, 'B', P2, .55); badge(ctx, '8 students', 540, 1500, 58, '#fff', 0, 1);
}));
// D the test
SHOTS.push(mk(13.34, 14.9, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .03, 0); badge(ctx, '3 HOURS LATER', 540, 320, 90, FT.gold, -.03, 1); clock(ctx, 540, 620, 175, 12 + 3 * easeInOut(clamp(lt / 1)), 0);
  stripStep(ctx, 180, 990, 230, 'study', '1st', '#fff', 1); arrow(ctx, 308, 355, 990, '#fff', 1); stripStep(ctx, 530, 990, 230, 'study', '2nd', '#fff', 1); arrow(ctx, 660, 710, 990, '#fff', clamp((lt - .4) / .4)); stripStep(ctx, 880, 990, 230, 'now', 'TEST', FT.gold, pop(lt, .8)); trio(ctx, t, 1590);
}));
SHOTS.push(mk(14.9, 16.9, 'whip', (ctx, lt, t) => {
  bigRoom(ctx, lt, 'C'); badge(ctx, 'SURPRISE TEST!', 540, 320, 92, TG, .03, 1); decor(ctx, 'C', 540, 560, 1.3); if (lt > .85) badge(ctx, 'a new room for everyone', 540, 800, 62, '#fff', 0, pop(lt, .85));
  S(Object.assign({}, P1, { x: 300, y: 1580, s: 560, face: { eyes: 'wide', mouth: 'o', look: [.3, -.6], t }, arms: { L: [1.6, 1.2], R: [.5, -.1] } })); S(Object.assign({}, P2, { x: 780, y: 1580, s: 560, face: { eyes: 'wide', mouth: 'o', look: [-.3, -.6], t }, arms: { L: [.5, -.1], R: [1.6, 1.2] } }));
}));
SHOTS.push(mk(16.9, 18.76, 'cut', (ctx, lt, t) => {
  bigRoom(ctx, lt, 'C', 1.0, .025); badge(ctx, 'EVERY WORD YOU REMEMBER', 540, 310, 60, FT.gold, -.02, 1); paper(ctx, 540, 690, 760, 600, 0, 1);
  const L = ['DOOR', 'FISH', 'TREE', 'BIRD']; const p = clamp(lt / 1.6) * 4; L.forEach((w, i) => { if (p > i) text(ctx, w.slice(0, Math.ceil(clamp(p - i) * 4)), 420, 480 + i * 125, 88, FT.purple, INK, 0); line(ctx, 230, 535 + i * 125, 850, 535 + i * 125, 6, '#c3c8d6'); }); const r = Math.min(3, Math.floor(p)); pencil(ctx, 330 + 230 * clamp(p - r), 520 + r * 125, .9);
  S(Object.assign({}, P1, { x: 260, y: 1620, s: 480, face: { eyes: 'normal', mouth: 'flat', look: [.3, -.8], t }, arms: { L: [.4, -.1], R: [.8, .3] } })); S(Object.assign({}, P2, { x: 820, y: 1620, s: 480, face: { eyes: 'normal', mouth: 'smile', look: [-.3, -.8], t }, arms: { L: [.8, .3], R: [.4, -.1] } }));
}));
// E results
function res(ctx, lt, t, bg, lab, lc, n, d, col, k2, st, face, arms, extra) { const c = { x: 540, y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, c, 1); fill(ctx, bg); badge(ctx, lab, 540, 310, 76, lc, -.03, 1);
  roomBox(ctx, 'A', 190, 590, 230, 280, { ls: 34, ds: .55 }); roomBox(ctx, k2, 890, 590, 230, 280, { ls: 34, ds: .55 }); bigNum(ctx, String(Math.round(n * easeInOut(clamp((lt - .5) / d)))), 540, 590, 330, 1, col); text(ctx, 'of 40 words remembered', 540, 830, 66, '#fff', INK, 8);
  for (let i = 0; i < 40; i++) { const on = i < n * easeInOut(clamp((lt - .5) / d)); rrect(ctx, 118 + (i % 20) * 42.5, 900 + Math.floor(i / 20) * 56, 34, 44, 7); fillStroke(ctx, on ? col : 'rgba(255,255,255,.18)', 4); } src(ctx, 1060); if (extra) extra(); S(Object.assign({ x: 540, y: 1750, s: 320, face, arms }, st)); }
SHOTS.push(mk(18.76, 20.86, 'whip', (ctx, lt, t) => { res(ctx, lt, t, '#7f1d1d', 'SAME ROOM TWICE', C1, 16, .95, '#ffb4b4', 'A', P1, { eyes: 'normal', mouth: 'flat', look: [0, -.8], t }, { L: [.4, -.1], R: [.4, -.1] }); }));
SHOTS.push(mk(20.86, 22.86, 'whip', (ctx, lt, t) => { res(ctx, lt, t, '#1e3a8a', 'TWO DIFFERENT ROOMS', C2, 24, .95, FT.yellow, 'B', P2, { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, { L: [2.4, .3], R: [2.4, .3] }, () => badge(ctx, 'same room: only 16', 540, 1160, 54, C1, 0, pop(lt, 1.35))); }));
// F why
SHOTS.push(mk(22.86, 24.62, 'cut', (ctx, lt, t) => {
  bigRoom(ctx, lt, 'A', 1.02, .035); badge(ctx, lt < .42 ? 'WHY?' : 'WHAT YOU LEARN...', 540, 320, lt < .42 ? 120 : 78, FT.gold, -.03, 1); halo2(ctx, 540, 700, 400); brainShape(ctx, 540, 700, .95, .5 + .5 * Math.sin(t * 6)); wordCard(ctx, 540, 690, 300, 'FISH', '#fff', -.04, pop(lt, .9));
  S(Object.assign({}, P2, { x: 540, y: 1600, s: 540, face: { eyes: 'normal', mouth: 'smile', look: [0, -.9], t }, arms: { L: [.5, -.2], R: [2.0, 1.7] } }));
}));
SHOTS.push(mk(24.62, 25.74, 'cut', (ctx, lt, t) => {
  bigRoom(ctx, lt, 'A', 1.0, .05); badge(ctx, 'LINKS TO THE PLACE', 540, 320, 78, FT.gold, .03, 1); const a = easeInOut(clamp((lt - .05) / .35)); line(ctx, 330, 700, lerp(330, 640, a), 700, 22, INK); line(ctx, 330, 700, lerp(330, 640, a), 700, 12, FT.yellow); brainShape(ctx, 290, 700, .6, 1); wordCard(ctx, 290, 700, 220, 'FISH', '#fff', -.04, .9); decor(ctx, 'A', 790, 700, 1.2 * pop(lt, .3) || .001);
  S(Object.assign({}, P2, { x: 540, y: 1600, s: 540, face: { eyes: 'wide', mouth: 'smile', look: [.5, -.8], t }, arms: { L: [.5, -.2], R: [1.8, .3] } }));
}));
SHOTS.push(mk(25.74, 27.64, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .03, 0); badge(ctx, '2 PLACES = 2 SETS OF CLUES', 540, 310, 58, FT.gold, .02, 1); roomBox(ctx, 'A', 285, 580, 430, 320, { sc: pop(lt, .02), ds: .85 }); roomBox(ctx, 'B', 795, 580, 430, 320, { sc: pop(lt, .25), ds: .85 });
  const a = easeInOut(clamp((lt - .75) / .4)); [[285, 420, C1], [795, 660, C2]].forEach(([x, x2, c]) => { if (a > 0) { line(ctx, x, 750, lerp(x, x2, a), lerp(750, 900, a), 24, INK); line(ctx, x, 750, lerp(x, x2, a), lerp(750, 900, a), 13, c); } }); brainShape(ctx, 540, 990, .55, a); wordCard(ctx, 540, 990, 220, 'FISH', '#fff', -.04, .9);
  S(Object.assign({}, P2, { x: 540, y: 1750, s: 320, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [2.4, .3], R: [2.4, .3] } }));
}));
// G punch + fix
SHOTS.push(mk(27.64, 28.94, 'cut', (ctx, lt, t) => {
  const T2 = .6, n = lt > T2 ? lt - T2 : lt; const c = { x: 540 + (n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0), y: 900, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#16161c'); badge(ctx, 'NEW SPOT.', 540, 600, 130, '#fff', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > T2) badge(ctx, 'MORE RECALL.', 540, 880, 108, FT.gold, .03, pop(lt, T2, .16));
}));
SHOTS.push(mk(28.94, 31.16, 'whip', (ctx, lt, t) => {
  const p = easeInOut(clamp((lt - .7) / 1.1)); const c = { x: 540, y: 1000, z: 1.0 + lt * .015, r: 0 }; applyCam(ctx, c, 1); const e = lerp(1080, 330, p); ctx.fillStyle = RM.A.w; ctx.fillRect(-600, -600, 2400, 1980); ctx.fillStyle = RM.A.f; ctx.fillRect(-600, 1380, 2400, 1400); decor(ctx, 'A', 330 - p * 700, 620, 1.3);
  ctx.save(); ctx.beginPath(); ctx.rect(e, -600, 2400, 3400); ctx.clip(); ctx.fillStyle = RM.B.w; ctx.fillRect(e, -600, 2400, 1980); ctx.fillStyle = RM.B.f; ctx.fillRect(e, 1380, 2400, 1400); decor(ctx, 'B', e + 400, 620, 1.35); ctx.restore(); line(ctx, e, -600, e, 1380, 16);
  badge(ctx, lt < 1.3 ? 'BEFORE YOU REREAD' : 'SWITCH ROOMS', 540, 320, lt < 1.3 ? 78 : 100, FT.gold, -.03, 1); const x = lerp(400, 640, p); S({ x, y: 1590 + (p > 0 && p < 1 ? bob(t * 1.6) : 0), s: 640, face: { eyes: p < 1 ? 'normal' : 'happy', mouth: 'smile', look: [.7, -.1], t }, arms: { L: [.5 + Math.sin(t * 9) * .2, .2], R: [.8, .9] } }); book(ctx, x + 175, 1215, 150, 110, FT.purple, -.1, 'NOTES');
}));
// H send
SHOTS.push(mk(31.16, 34.2, 'whip', (ctx, lt, t) => {
  bigRoom(ctx, lt, 'A', 1.02, .012); rrect(ctx, 90, 270, 900, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 365, 60, INK, INK, 0); text(ctx, 'never leaves their desk', 540, 470, 70, FT.purple, INK, 0);
  S({ x: 540, y: 1520, s: 700, face: { eyes: 'half', mouth: 'flat', look: [Math.sin(t * 2) * .4, .4], t }, arms: { L: [.6, .5], R: [.6, .5] } }); desk(ctx, 540, 1210, 860); openBook(ctx, 540, 1090, .7, (lt * .8) % 1, t); if (lt > .9) badge(ctx, 'Follow @flash_them_cards', 540, 1510, 54, FT.gold, .02, pop(lt, .9));
}));
