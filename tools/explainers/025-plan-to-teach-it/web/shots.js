// Flashyah explainer 025: "One little lie made students remember more." (Nestojko, Bui, Kornell & Bjork 2014, Memory & Cognition, Experiment 1)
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

function src(ctx, y) { badge(ctx, 'Nestojko et al. (2014), Memory & Cognition', 540, y, 37, '#fff', 0, 1); }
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

// A hook
SHOTS.push(mk(0, 1.1, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.03, .06); badge(ctx, 'ONE LITTLE LIE', 540, 320, 96, TG, -.03, 1);
  say(ctx, 500, 620, 700, 260, [['"Later, you will', 70], ['do something..."', 70, FT.purple]], -210, 300);
  S(Object.assign({}, RES, { x: 270, y: 1650, s: 640, face: { eyes: 'half', mouth: Math.sin(t * 16) > 0 ? 'o' : 'smile', look: [.8, -.1], t }, arms: { L: [.4, -.1], R: [1.4 + Math.sin(t * 6) * .15, .3] } })); S({ x: 810, y: 1650, s: 560, face: { eyes: 'wide', mouth: 'o', look: [-.8, -.3], t }, arms: { L: [.4, -.1], R: [.4, -.1] } });
}));
SHOTS.push(mk(1.1, 2.26, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.02, .05); badge(ctx, 'THEY REMEMBERED MORE', 540, 320, 68, FT.gold, .03, 1); halo2(ctx, 540, 700, 430); brainShape(ctx, 540, 700, .95 + .05 * Math.sin(t * 9), 1);
  S({ x: 540, y: 1670, s: 580, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [2.4, .3], R: [2.4, .3] } });
}));
// B study
SHOTS.push(mk(2.26, 3.95, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .03); badge(ctx, 'THE 2014 STUDY', 540, 325, 76, FT.gold, -.03, 1);
  ctx.save(); ctx.translate(540, 660); ctx.scale(pop(lt, .05), pop(lt, .05)); paper(ctx, 0, 0, 880, 420); text(ctx, 'Nestojko, Bui, Kornell', 0, -120, 58, FT.purple, INK, 0); text(ctx, '& Bjork, 2014', 0, -45, 58, FT.purple, INK, 0); line(ctx, -370, 15, 370, 15, 6, '#c3c8d6'); text(ctx, 'Memory & Cognition', 0, 100, 74, INK, INK, 0); ctx.restore(); crowd(ctx, t);
}));
SHOTS.push(mk(3.95, 5.85, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .03); bigNum(ctx, String(Math.round(56 * easeInOut(clamp(lt / .6)))), 540, 500, 290); badge(ctx, 'UCLA students', 540, 760, 84, FT.gold, -.02, pop(lt, .4)); crowd(ctx, t, 3, 1660);
}));
SHOTS.push(mk(5.85, 8.166, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.0, .025); badge(ctx, 'EVERYONE: SAME TEXT', 540, 320, 70, FT.gold, .03, 1);
  openBook(ctx, 370, 640, 1.0, (lt * 1.1) % 1, t); badge(ctx, 'history text', 370, 900, 54, '#fff', 0, 1); clock(ctx, 800, 640, 145, 12, 10 * clamp(lt / 1.7)); badge(ctx, Math.max(1, Math.round(10 * clamp(lt / 1.7))) + ' minutes', 800, 900, 54, '#fff', 0, 1);
  trio(ctx, t, 1540);
}));
// C two groups
SHOTS.push(mk(8.166, 10.665, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, G1, 1.0, .025); badge(ctx, 'GROUP 1 WAS TOLD', 540, 315, 76, TG, -.03, 1);
  say(ctx, 560, 640, 780, 400, [['"Later, you will', 72], ['take a', 72], ['TEST."', 130, FT.red]], -300, 340, '#fff', pop(lt, .45));
  S(Object.assign({}, RES, { x: 210, y: 1660, s: 560, face: { eyes: 'normal', mouth: Math.sin(t * 16) > 0 ? 'o' : 'smile', look: [.8, 0], t }, arms: { L: [.4, -.1], R: [1.2 + Math.sin(t * 5) * .15, .3] } }));
  [610, 880].forEach((x, i) => S(Object.assign({}, STUDENT3, { x, y: 1660, s: 480, hairCol: HC[i], face: { eyes: 'normal', mouth: 'flat', look: [-.8, -.4], t }, arms: { L: [.4, -.1], R: [.4, -.1] } })));
}));
SHOTS.push(mk(10.665, 12.55, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, G2, 1.0, .03); badge(ctx, 'GROUP 2 WAS TOLD', 540, 315, 76, EG, .03, 1);
  say(ctx, 560, 640, 780, 400, [['"Later, you will', 72], ['TEACH', 130, FT.blue], ['another student."', 72]], -300, 340, '#fff', pop(lt, .7));
  S(Object.assign({}, RES, { x: 210, y: 1660, s: 560, face: { eyes: 'normal', mouth: Math.sin(t * 16) > 0 ? 'o' : 'smile', look: [.8, 0], t }, arms: { L: [.4, -.1], R: [1.2 + Math.sin(t * 5) * .15, .3] } }));
  [610, 880].forEach((x, i) => S(Object.assign({}, STUDENT2, { x, y: 1660, s: 480, hairCol: HC[i + 1], face: { eyes: 'wide', mouth: 'o', look: [-.8, -.4], t }, arms: { L: [.4, -.1], R: [.4, -.1] } })));
}));
SHOTS.push(mk(12.55, 14.109, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, G2, 1.02, .04); badge(ctx, 'THEY EXPECT TO TEACH', 540, 315, 68, EG, -.03, 1); bubble(ctx, 540, 660, 860, 540, 540, 1080); 
  rrect(ctx, 370, 500, 340, 200, 14); fillStroke(ctx, '#2f6b4f', 9); text(ctx, '1936', 540, 565, 60, '#fff', INK, 0); line(ctx, 420, 630, 660, 630, 7, '#cfe8da'); line(ctx, 420, 662, 600, 662, 7, '#cfe8da');
  S(Object.assign({}, STUDENT2, { x: 290, y: 900, s: 330, hairCol: HC[1], face: { eyes: 'happy', mouth: 'o', look: [.6, 0], t }, arms: { L: [.4, -.1], R: [1.6 + Math.sin(t * 7) * .15, .2] } })); S(Object.assign({}, STUDENT, { x: 800, y: 900, s: 300, face: { eyes: 'normal', mouth: 'smile', look: [-.8, 0], t }, arms: { L: [.4, -.1], R: [.4, -.1] } }));
  S(Object.assign({}, STUDENT2, { x: 540, y: 1690, s: 560, hairCol: HC[1], face: { eyes: 'normal', mouth: 'smile', look: [0, -.9], t }, arms: { L: [.5, -.2], R: [.5, -.2] } }));
}));
SHOTS.push(mk(14.109, 15.1, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ff8d7a', 1.03, .06, 0, lt > .3 && lt < .5 ? Math.sin(lt * 90) * 14 : 0); badge(ctx, 'THAT WAS THE LIE', 540, 320, 84, TG, .03, 1);
  say(ctx, 540, 660, 800, 340, [['"You will TEACH', 78], ['another student."', 78]], -200, 320); if (lt > .3) badge(ctx, 'LIE', 540, 660, 190, FT.red, -.14, pop(lt, .3, .16));
  S(Object.assign({}, RES, { x: 330, y: 1670, s: 600, face: { eyes: 'half', mouth: 'grin', look: [.6, -.2], t }, arms: { L: [1.4, 1.1], R: [1.4, 1.1] } }));
}));
SHOTS.push(mk(15.1, 16.15, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ff8d7a', 1.0, .05); badge(ctx, 'NOBODY TAUGHT', 540, 320, 90, FT.gold, -.03, 1); rrect(ctx, 250, 470, 580, 380, 18); fillStroke(ctx, '#2f6b4f', 12); text(ctx, 'CLASS', 540, 590, 100, '#fff', INK, 0); line(ctx, 340, 690, 740, 690, 9, '#cfe8da'); line(ctx, 340, 750, 620, 750, 9, '#cfe8da'); cross(ctx, 540, 660, 190, pop(lt, .15), 40);
  S(Object.assign({}, STUDENT2, { x: 540, y: 1670, s: 560, hairCol: HC[1], face: { eyes: 'wide', mouth: 'wobble', look: [0, -.8], t }, arms: { L: [1.3, 1.1], R: [1.3, 1.1] } }));
}));
// D same test
SHOTS.push(mk(16.15, 18.05, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .025, 0); badge(ctx, '25 MINUTES LATER', 540, 320, 84, FT.gold, .03, 1); clock(ctx, 540, 640, 180, 12, 10 + 25 * easeInOut(clamp(lt / 1.2)));
  stripStep(ctx, 235, 1000, 260, 'read', '10 min', '#fff', 1); arrow(ctx, 380, 385, 1000, '#fff', 1); stripStep(ctx, 585, 1000, 250, 'wait', '25 min', '#fff', pop(lt, .3)); if (lt > .8) arrow(ctx, 725, 730, 1000, '#fff', 1); stripStep(ctx, 895, 1000, 210, 'then', 'TEST', FT.gold, pop(lt, .9)); trio(ctx, t, 1545);
}));
SHOTS.push(mk(18.05, 20.71, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .025, 0); badge(ctx, 'BOTH: SAME TEST', 540, 290, 84, FT.gold, -.03, 1); paper(ctx, 540, 650, 820, 500, 0, 1); text(ctx, 'Write down all', 540, 475, 72, INK, INK, 0); text(ctx, 'you remember', 540, 560, 72, INK, INK, 0);
  const p = clamp((lt - .5) / 2); for (let i = 0; i < 4; i++) { const k = clamp(p * 4 - i); if (k > 0) line(ctx, 200, 660 + i * 56, 200 + 640 * k, 660 + i * 56 + Math.sin(k * 30) * 4, 10, '#3a3d4a'); } const r = Math.min(3, Math.floor(p * 4)); pencil(ctx, 200 + 640 * clamp(p * 4 - r), 660 + r * 56, .8);
  S(Object.assign({}, STUDENT3, { x: 300, y: 1680, s: 520, hairCol: HC[0], face: { eyes: 'normal', mouth: 'flat', look: [.3, -.8], t }, arms: { L: [.4, -.1], R: [.8, .3] } })); S(Object.assign({}, STUDENT2, { x: 780, y: 1680, s: 520, hairCol: HC[1], face: { eyes: 'normal', mouth: 'smile', look: [-.3, -.8], t }, arms: { L: [.8, .3], R: [.4, -.1] } })); badge(ctx, 'told: test', 300, 1010, 50, TG, 0, 1); badge(ctx, 'told: teach', 780, 1010, 50, EG, 0, 1);
}));
// E results
function res(ctx, lt, t, bg, lab, lc, n, d, col, st) { const c = { x: 540, y: 960, z: 1 + lt * .025, r: 0 }; applyCam(ctx, c, 1); fill(ctx, bg); badge(ctx, lab, 540, 320, 76, lc, -.03, 1); bigNum(ctx, Math.round(n * easeInOut(clamp(lt / d))) + '%', 540, 600, 330, lt > d ? 1.05 : 1, col); text(ctx, 'of the text recalled', 540, 830, 62, '#fff', INK, 8); src(ctx, 960); S(Object.assign({ x: 540, y: 1555, s: 460 }, st)); }
SHOTS.push(mk(20.71, 23.3, 'whip', (ctx, lt, t) => { res(ctx, lt, t, '#7f1d1d', 'TOLD: "TAKE A TEST"', TG, 13, 1.2, '#ffb4b4', Object.assign({}, STUDENT3, { hairCol: HC[0], face: { eyes: 'normal', mouth: 'flat', look: [0, -.8], t }, arms: { L: [.4, -.1], R: [.4, -.1] } })); }));
SHOTS.push(mk(23.3, 25.118, 'whip', (ctx, lt, t) => { res(ctx, lt, t, '#1e3a8a', 'TOLD: "YOU WILL TEACH"', EG, 17, 1.1, FT.yellow, Object.assign({}, STUDENT2, { hairCol: HC[1], face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [2.4, .3], R: [2.4, .3] } })); }));
SHOTS.push(mk(25.118, 27.526, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d8f8e0', 1.0, .025, 0); badge(ctx, 'ABOUT 1/3 MORE', 540, 320, 90, FT.gold, .03, 1); line(ctx, 130, 1060, 950, 1060, 10);
  [[310, 13, FT.red, 'told: test', 0], [770, 17, FT.blue, 'told: teach', .25]].forEach(([x, n, c, l, at]) => { const p = easeInOut(clamp((lt - at) / .7)), h = n * 27 * p; if (h > 4) { rrect(ctx, x - 130, 1056 - h, 260, h, 12); fillStroke(ctx, c, 9); } bigNum(ctx, Math.round(n * p) + '%', x, 1056 - h - 80, 110); badge(ctx, l, x, 1130, 54, '#fff', 0, 1); });
  badge(ctx, 'same 10 minutes of reading', 540, 1500, 54, FT.gold, 0, pop(lt, 1.2)); src(ctx, 1230);
}));
// F why
SHOTS.push(mk(27.526, 29.3, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.02, .035, 0); badge(ctx, lt < .4 ? 'WHY?' : 'YOU PLAN TO TEACH', 540, 320, lt < .4 ? 110 : 76, FT.gold, -.03, 1); bubble(ctx, 540, 660, 860, 460, 540, 1080); text(ctx, 'How would I', 540, 610, 86, INK, INK, 0); text(ctx, 'explain this?', 540, 715, 86, FT.purple, INK, 0);
  S(Object.assign({}, STUDENT2, { x: 540, y: 1680, s: 560, hairCol: HC[1], face: { eyes: 'normal', mouth: 'flat', look: [Math.sin(t * 4) * .5, -.9], t }, arms: { L: [.5, -.2], R: [2.0, 1.7] } }));
}));
SHOTS.push(mk(29.3, 30.902, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d9d2ff', 1.0, .035, 0); badge(ctx, 'HUNT FOR MAIN POINTS', 540, 320, 68, FT.gold, .03, 1); paper(ctx, 540, 740, 800, 620, 0, 1);
  for (let i = 0; i < 8; i++) { const y = 500 + i * 66, m = i % 3 === 1, k = m ? clamp((lt - .15 - i * .1) / .3) : 0; if (k > 0) { ctx.fillStyle = FT.yellow; ctx.fillRect(195, y - 24, 690 * k, 48); } line(ctx, 210, y, m ? 870 : 800 - (i % 2) * 90, y, 12, m ? INK : '#c3c8d6'); }
  const p = clamp(lt / 1.2); lens(ctx, 760 + Math.sin(p * 3) * 60, lerp(560, 930, p), 120); S(Object.assign({}, STUDENT2, { x: 400, y: 1560, s: 460, hairCol: HC[1], face: { eyes: 'wide', mouth: 'smile', look: [.3, -.9], t }, arms: { L: [.4, -.1], R: [.9, .3] } }));
}));
// G punch
SHOTS.push(mk(30.902, 32.7, 'cut', (ctx, lt, t) => {
  const T2 = .92, n = lt > T2 ? lt - T2 : lt; const c = { x: 540 + (n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0), y: 900, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#16161c'); badge(ctx, "DON'T JUST READ IT.", 540, 600, 82, '#fff', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > T2) badge(ctx, 'PLAN TO TEACH IT.', 540, 860, 92, FT.gold, .03, pop(lt, T2, .16));
}));
// H send
SHOTS.push(mk(32.7, 35.3, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.03, .012); rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend', 540, 385, 66, INK, INK, 0); text(ctx, "you'd teach first", 540, 490, 76, FT.purple, INK, 0);
  openBook(ctx, 540, 830, .75, (lt * .9) % 1, t); S(Object.assign({}, STUDENT2, { x: 230, y: 1620, s: 540, hairCol: HC[1], face: { eyes: 'happy', mouth: Math.sin(t * 16) > 0 ? 'o' : 'grin', look: [.8, -.2], t }, arms: { L: [.4, -.1], R: [1.3 + Math.sin(t * 7) * .2, .1] } }));
  S({ x: 850, y: 1620, s: 540, face: { eyes: 'wide', mouth: 'smile', look: [-.8, -.2], t }, arms: { L: [.5, -.2], R: [.4, -.1] } }); if (lt > .9) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, .9));
}));
