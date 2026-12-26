// Flashyah explainer 024: "Always trust your first answer? That's bad test advice." (Kruger, Wirtz & Miller 2005, JPSP, Study 1)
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

function src(ctx, y) { badge(ctx, 'Kruger et al. (2005), J. Personality & Social Psych.', 540, y, 33, '#fff', 0, 1); }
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

// A hook
SHOTS.push(mk(0, 1.68, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.03, .04); badge(ctx, 'BAD TEST ADVICE', 540, 320, 90, '#ffb4b4', -.03, 1);
  rrect(ctx, 130, 470, 820, 300, 60); fillStroke(ctx, '#fff', 9); path(ctx, [[330, 764], [300, 860], [440, 764]]); fillStroke(ctx, '#fff', 9); rrect(ctx, 320, 740, 140, 26, 0); ctx.fillStyle = '#fff'; ctx.fill(); text(ctx, 'Always trust your', 540, 565, 76, INK, INK, 0); text(ctx, 'FIRST answer!', 540, 675, 92, FT.purple, INK, 0);
  S({ x: 270, y: 1650, s: 620, cols: PAL.red, hairCol: '#6b7386', face: { eyes: 'normal', mouth: Math.sin(t * 16) > 0 ? 'o' : 'smile', look: [.7, -.2], t }, arms: { L: [.4, -.1], R: [1.5 + Math.sin(t * 6) * .15, .3] } }); S({ x: 810, y: 1650, s: 540, face: { eyes: 'normal', mouth: 'wobble', look: [-.8, -.4], t }, arms: { L: [.4, -.1], R: [.4, -.1] } });
}));
SHOTS.push(mk(1.68, 3.2, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ff8d7a', 1.02, .04, 0, lt > .45 && lt < .65 ? Math.sin(lt * 90) * 14 : 0); badge(ctx, 'IT CAN COST YOU POINTS', 540, 320, 66, FT.gold, .03, 1);
  mcq(ctx, 540, 700, 820, { a: 1, rot: -.02, mark: (w, h, p) => { const [x, y] = p(1); cross(ctx, x, y, 80 * pop(lt, .4), 1, 28); } }); S({ x: 540, y: 1660, s: 520, face: { eyes: 'wide', mouth: 'wobble', look: [0, -.8], t }, arms: { L: [1.4, 1.2], R: [1.4, 1.2] } });
}));
// B study
SHOTS.push(mk(3.2, 5.6, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .025); badge(ctx, 'THE 2005 STUDY', 540, 325, 76, FT.gold, -.03, 1);
  ctx.save(); ctx.translate(540, 660); ctx.scale(pop(lt, .05), pop(lt, .05)); paper(ctx, 0, 0, 880, 420); text(ctx, 'Kruger, Wirtz & Miller, 2005', 0, -115, 54, FT.purple, INK, 0); line(ctx, -370, -45, 370, -45, 6, '#c3c8d6'); text(ctx, 'Journal of Personality', 0, 30, 60, INK, INK, 0); text(ctx, 'and Social Psychology', 0, 115, 60, INK, INK, 0); ctx.restore(); crowd(ctx, t);
}));
SHOTS.push(mk(5.6, 7.92, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .03); badge(ctx, 'REAL MIDTERM EXAMS', 540, 320, 74, FT.gold, .03, 1); const n = Math.floor(3 + clamp(lt / 1.5) * 15);
  for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(Math.sin(i * 2.7) * 14, -i * 15); if (i < n - 1) paper(ctx, 540, 960, 560, 400, Math.sin(i * 1.9) * .03); else testSheet(ctx, 540, 960, 560, 400, 0, 0, 'MIDTERM'); ctx.restore(); }
  S(Object.assign({}, STUDENT3, { x: 160, y: 1660, s: 500, hairCol: HC[2], face: { eyes: 'wide', mouth: 'o', look: [.7, -.6], t }, arms: { L: [.4, -.1], R: [.8, .2] } })); S(Object.assign({}, STUDENT2, { x: 920, y: 1660, s: 500, hairCol: HC[1], face: { eyes: 'normal', mouth: 'smile', look: [-.7, -.6], t }, arms: { L: [.8, .2], R: [.4, -.1] } }));
}));
SHOTS.push(mk(7.92, 10.48, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .025); bigNum(ctx, Math.round(1561 * easeInOut(clamp(lt / .8))).toLocaleString('en-US'), 540, 480, 250); badge(ctx, 'students', 540, 700, 80, FT.gold, -.02, 1); badge(ctx, 'University of Illinois', 540, 860, 64, '#fff', 0, pop(lt, .7)); crowd(ctx, t, 3, 1660);
}));
// C eraser marks
SHOTS.push(mk(10.48, 12.0, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.01, .04, 0); badge(ctx, 'MULTIPLE CHOICE', 540, 320, 84, FT.gold, -.03, 1); mcq(ctx, 540, 760, 860, { a: 1, e: 1, b: 2, f: 1 }); S({ x: 540, y: 1700, s: 520, cols: PAL.red, hairCol: '#6b7386', face: { eyes: 'normal', mouth: 'smile', look: [0, -.8], t }, arms: { L: [.6, -.3], R: [.6, -.3] } });
}));
SHOTS.push(mk(12.0, 13.36, 'cut', (ctx, lt, t) => {
  const p = easeInOut(clamp(lt / .5)); cam0(ctx, lt, '#ffe08a', 1.03, .06, 0); mcq(ctx, 640, 860, 1160, { a: 1, e: 1, b: 2, f: 1 }); lens(ctx, lerp(900, 516, p), lerp(1180, 1002, p), 165); badge(ctx, 'ERASER MARKS', 540, 320, 96, '#ffb4b4', .03, 1); 
}));
SHOTS.push(mk(13.36, 15.6, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .025, 0); badge(ctx, lt < 1.15 ? 'ERASE IT...' : 'SWITCHED ANSWER', 540, 320, 84, FT.gold, -.03, 1); eraseFill(ctx, 540, 740, 880, lt, .3, 1.15, { a: 1, b: 2 }); if (lt > .8) badge(ctx, 'smudge', 300, 1110, 54, '#fff', 0, pop(lt, .8)); badge(ctx, 'new answer', 690, 1110, 54, '#fff', 0, pop(lt, 1.35));
  S({ x: 540, y: 1690, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [0, -.9], t }, arms: { L: [.6, -.3], R: [.9, .3] } });
}));
// D results
SHOTS.push(mk(15.6, 16.72, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d8f8e0', 1.02, .05); badge(ctx, 'DID SWITCHING HURT?', 540, 325, 76, FT.gold, .03, 1); [[290, 1], [790, 0]].forEach(([x, ok], i) => chip(ctx, x, 720, ok, 1.7 * pop(lt, .1 + i * .15))); text(ctx, 'or', 540, 720, 80, INK, INK, 0); S({ x: 540, y: 1650, s: 640, face: { eyes: 'wide', mouth: 'wobble', look: [Math.sin(t * 9) * .8, -.6], t }, arms: { L: [1.2, 1.1], R: [1.2, 1.1] } });
}));
function result(ctx, lt, t, bg, lab, lc, from, to, n, t0, d, foot, col, shk) { const c = { x: 540 + (shk && lt > t0 + d && lt < t0 + d + .2 ? Math.sin(lt * 90) * 12 : 0), y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, c, 1); fill(ctx, bg); badge(ctx, lab, 540, 320, 84, lc, -.03, 1);
  bigNum(ctx, Math.round(n * easeInOut(clamp((lt - t0) / d))) + '%', 540, 590, 290, lt > t0 + d ? 1.06 : 1, col); text(ctx, foot, 540, 800, 54, '#fff', INK, 8);
  chip(ctx, 300, 945, from, pop(lt, .1)); arrow(ctx, 410, 630, 945, '#fff', easeInOut(clamp((lt - .3) / .5))); chip(ctx, 780, 945, to, pop(lt, .7)); text(ctx, from ? 'was right' : 'was wrong', 300, 1065, 48, '#fff', INK, 8); text(ctx, to ? 'now right' : 'now wrong', 780, 1065, 48, '#fff', INK, 8); src(ctx, 1165); }
SHOTS.push(mk(16.72, 19.92, 'whip', (ctx, lt, t) => { result(ctx, lt, t, '#7f1d1d', 'RIGHT TO WRONG', RD, 1, 0, 25, 0, .8, 'of all switched answers', '#ffb4b4', 1); }));
SHOTS.push(mk(19.92, 23.12, 'whip', (ctx, lt, t) => { result(ctx, lt, t, '#15803d', 'WRONG TO RIGHT', GN, 0, 1, 51, 0, .8, 'of all switched answers', FT.yellow, 0); }));
SHOTS.push(mk(23.12, 24.56, 'cut', (ctx, lt, t) => { result(ctx, lt, t, '#334155', 'WRONG TO WRONG', '#e2e8f0', 0, 0, 23, 0, .4, 'no points won or lost', '#e2e8f0', 0); }));
SHOTS.push(mk(24.56, 26.64, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d8f8e0', 1.0, .025, 0); badge(ctx, 'HELPED 2X AS OFTEN', 540, 320, 76, FT.gold, -.03, 1); line(ctx, 130, 1110, 950, 1110, 10);
  [[310, 51, FT.green, 'helped', .1], [770, 25, FT.red, 'hurt', .3]].forEach(([x, n, c, l, at]) => { const p = easeInOut(clamp((lt - at) / .7)), h = n * 10.5 * p; if (h > 4) { rrect(ctx, x - 130, 1106 - h, 260, h, 12); fillStroke(ctx, c, 9); } bigNum(ctx, Math.round(n * p) + '%', x, 1106 - h - 75, 110); badge(ctx, l, x, 1190, 60, '#fff', 0, 1); });
  src(ctx, 1490);
}));
// E why
SHOTS.push(mk(26.64, 28.08, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd0e0', 1.02, .05, 0); badge(ctx, 'WHY DOES IT FEEL RISKY?', 540, 325, 64, RD, .03, 1); eraser(ctx, 540, 640 + Math.sin(t * 20) * 8, 1.9, -.2 + Math.sin(t * 24) * .04); S({ x: 540, y: 1660, s: 700, face: { eyes: 'wide', mouth: 'wobble', look: [0, -.9], t }, arms: { L: [1.5, 1.1], R: [1.5, 1.1] } });
}));
SHOTS.push(mk(28.08, 30.16, 'cut', (ctx, lt, t) => {
  const hit = lt > 1.4; cam0(ctx, lt, '#ff8d7a', 1.0, .03, 0, hit && lt < 1.65 ? Math.sin(lt * 90) * 14 : 0); badge(ctx, hit ? 'OUCH.' : 'HAD IT RIGHT...', 540, 320, 90, RD, -.03, 1); mcq(ctx, 540, 720, 840, { a: 1, e: clamp((lt - .3) / .4), b: 3, f: clamp((lt - .8) / .3), mark: (w, h, p) => { const a = p(1), b = p(3); check(ctx, a[0], a[1] - 95, 1.3, pop(lt, .1)); cross(ctx, b[0], b[1], 60, pop(lt, 1.1), 22); } });
  S({ x: 540, y: 1660, s: 540, face: { eyes: hit ? 'wide' : 'normal', mouth: hit ? 'o' : 'smile', look: [0, -.8], t }, arms: { L: hit ? [1.4, 1.2] : [.5, -.2], R: hit ? [1.4, 1.2] : [.5, -.2] } });
}));
SHOTS.push(mk(30.16, 31.52, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.02, .04, 0); badge(ctx, 'THE ONE YOU REMEMBER', 540, 320, 70, FT.gold, .03, 1); bubble(ctx, 540, 640, 800, 440, 540, 1080); chip(ctx, 350, 640, 1, 1.25); arrow(ctx, 455, 580, 640, FT.red, 1); chip(ctx, 740, 640, 0, 1.25 + .12 * Math.sin(t * 9)); S({ x: 540, y: 1660, s: 520, face: { eyes: 'half', mouth: 'flat', look: [0, -.9], t }, arms: { L: [.4, -.1], R: [.4, -.1] } });
}));
// F punch
SHOTS.push(mk(31.52, 32.8, 'cut', (ctx, lt, t) => {
  const n = lt > .64 ? lt - .64 : lt; const c = { x: 540 + (n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0), y: 900, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#16161c'); badge(ctx, 'GOOD REASON?', 540, 600, 108, '#fff', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > .64) badge(ctx, 'SWITCH IT.', 540, 880, 130, FT.gold, .03, pop(lt, .64, .16));
}));
// G send
SHOTS.push(mk(32.8, 36.1, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.03, .012); rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 385, 58, INK, INK, 0); text(ctx, 'never changes an answer', 540, 490, 60, FT.purple, INK, 0);
  eraseFill(ctx, 540, 830, 480, lt, 1.0, 1.7, { a: 1, b: 2 }); S({ x: 230, y: 1620, s: 540, face: { eyes: 'half', mouth: 'flat', look: [.8, -.4], t }, arms: { L: [.3, -.1], R: [.6, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 850, y: 1620, s: 540, hairCol: HC[1], face: { eyes: 'happy', mouth: 'grin', look: [-.6, 0], t }, arms: { L: [1.3 + Math.sin(t * 9) * .2, -.3], R: [.4, -.1] } })); if (lt > 1.2) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.2));
}));
