// Flashyah explainer 020: "Learning a new pile of flash cards every day? Bad news." (Kornell 2009, Experiment 2). Corrects 019.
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
// a stack of n flash cards seen from the front; (x, y) = centre of the bottom card
function pile(ctx, x, y, w, n, o = {}) { const h = w * .62, d = o.d || 13; ctx.save(); ctx.translate(x, y); ctx.scale(o.sc == null ? 1 : o.sc, o.sc == null ? 1 : o.sc); if (o.sc === 0) { ctx.restore(); return; }
  for (let i = 0; i < n; i++) { const top = i === n - 1; ctx.save(); ctx.translate(Math.sin(i * 2.7) * w * .02, -i * d); ctx.rotate(Math.sin(i * 1.9) * .012); rrect(ctx, -w / 2, -h / 2, w, h, w * .07); fillStroke(ctx, i % 2 ? '#fff' : '#efeaff', 6);
    if (top) { ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, w * .07); ctx.clip(); ctx.fillStyle = o.col || FT.purple; ctx.fillRect(-w / 2, -h / 2, w, h * .2); ctx.restore(); text(ctx, o.face || '?', 0, h * .1, h * .55, o.fc || FT.purple, INK, 0); } ctx.restore(); } ctx.restore(); }
function halo2(ctx, x, y, r) { if (r < 25) return; const g = ctx.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, "rgba(255,225,77,.9)"); g.addColorStop(1, "rgba(255,225,77,0)"); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
const PCOL = [FT.purple, FT.red, FT.green, FT.blue];
function four(ctx, y, t = 0, sc = () => 1, w = 185) { [195, 425, 655, 885].forEach((x, i) => pile(ctx, x, y + Math.sin(t * 4 + i) * 5, w, 5, { col: PCOL[i], fc: PCOL[i], sc: sc(i) })); }
function shovel(ctx, x, y, r) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); line(ctx, 0, -230, 0, 20, 34, INK); line(ctx, 0, -230, 0, 20, 18, '#b0703a'); line(ctx, -45, -235, 45, -235, 34, INK); line(ctx, -45, -235, 45, -235, 18, '#b0703a'); ctx.beginPath(); ctx.moveTo(-62, 10); ctx.lineTo(62, 10); ctx.quadraticCurveTo(66, 120, 0, 165); ctx.quadraticCurveTo(-66, 120, -62, 10); ctx.closePath(); fillStroke(ctx, '#c3c8d6', 8); ctx.restore(); }

const DX = [195, 425, 655, 885];
function day(ctx, x, y, label, sc = 1, on = 1, h = 330) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rrect(ctx, -104, -h / 2, 208, h, 22); fillStroke(ctx, on ? '#fffdf5' : '#d9d6ea', 7); ctx.save(); rrect(ctx, -104, -h / 2, 208, h, 22); ctx.clip(); ctx.fillStyle = FT.red; ctx.fillRect(-104, -h / 2, 208, 66); ctx.restore(); rrect(ctx, -104, -h / 2, 208, h, 22); fillStroke(ctx, null, 7); text(ctx, label, 0, -h / 2 + 35, label.length > 6 ? 29 : 44, '#fff', INK, 0); ctx.restore(); }
function small(ctx, i, y, sc = 1) { pile(ctx, DX[i], y + 38, 140, 5, { d: 7, col: PCOL[i], fc: PCOL[i], sc }); }
function big(ctx, i, y, sc = 1, w = 84) { if (sc <= 0) return; ctx.save(); ctx.translate(DX[i], y + 36); ctx.scale(sc, sc); for (let k = 0; k < 4; k++) pile(ctx, k % 2 ? 48 : -48, k < 2 ? -38 : 62, w, 5, { d: 6, col: PCOL[k], fc: PCOL[k] }); ctx.restore(); }
function src(ctx, y) { badge(ctx, 'Kornell (2009), Applied Cognitive Psychology', 540, y, 36, '#fff', 0, 1); }

// A hook
SHOTS.push(mk(0, 1.65, 'cut', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.05 - lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'NEW PILE EVERY DAY?', 540, 330, 70, FT.gold, -.03, 1); DX.forEach((x, i) => { const s = i === 0 ? 1 : pop(lt, .15 + i * .3); day(ctx, x, 660, 'DAY ' + (i + 1), s); small(ctx, i, 660, s); });
  S({ x: 540, y: 1640 + bob(t), s: 600, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [1.3 + Math.sin(t * 9) * .15, -.3], R: [1.3 - Math.sin(t * 9) * .15, -.3] } });
}));
SHOTS.push(mk(1.65, 3.15, 'whip', (ctx, lt, t) => {
  const hit = lt > .67; const sh = hit && lt < .9 ? Math.sin(lt * 90) * 14 : 0; const cam = { x: 540 + sh, y: 1000, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, hit ? '#ff8d7a' : '#cdbcff'); applyCam(ctx, cam, 1);
  DX.forEach((x, i) => { day(ctx, x, 660, 'DAY ' + (i + 1)); small(ctx, i, 660); }); if (hit) { badge(ctx, 'BAD NEWS', 540, 340, 96, '#ffb4b4', -.03, pop(lt, .67)); cross(ctx, 540, 670, 210, pop(lt, .71), 46); }
  S({ x: 540, y: 1640, s: 600, face: { eyes: hit ? 'wide' : 'normal', mouth: hit ? 'o' : 'smile', look: [0, -.8], t }, arms: hit ? { L: { ik: [-.2, -.7] }, R: { ik: [.2, -.7] } } : { L: [.4, -.2], R: [.4, -.2] } });
}));
// B the study
SHOTS.push(mk(3.15, 5.85, 'whip', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 5, y: 1000, z: 1.01 + lt * .02 + .03 * easeInOut(clamp((lt - 1.5) / .3)), r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE 2009 STUDY', 540, 325, 72, FT.gold, -.03, 1);
  ctx.save(); ctx.translate(540, 640); ctx.scale(pop(lt, .15), pop(lt, .15)); paper(ctx, 0, 0, 800, 380); text(ctx, 'Applied Cognitive', 0, -120, 58, INK, INK, 0); text(ctx, 'Psychology', 0, -52, 58, INK, INK, 0); line(ctx, -330, 5, 330, 5, 6, '#c3c8d6'); text(ctx, 'Nate Kornell, 2009', 0, 60, 48, FT.purple, INK, 0); text(ctx, '25 UCLA students', 0, 130, 48, INK, INK, 0); ctx.restore();
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st], i) => S(Object.assign({}, st, { x, y: 1630, s: 540, hairCol: ['#3b2417', '#a3541f', '#16161c'][i], face: { eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t }, arms: { L: [.4, -.1], R: [.4, -.1] } })));
}));
SHOTS.push(mk(5.85, 7.5, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.0 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, '4 DAYS OF STUDY', 540, 325, 74, FT.gold, .03, 1); DX.forEach((x, i) => day(ctx, x, 660, 'DAY ' + (i + 1), pop(lt, .1 + i * .25)));
  S(Object.assign({}, STUDENT2, { x: 540, y: 1640, s: 600, hairCol: '#a3541f', face: { eyes: 'normal', mouth: 'smile', look: [Math.min(1, lt - .6), -.8], t }, arms: { L: [.4, -.1], R: [1.4, -.3] } }));
}));
// C way one
SHOTS.push(mk(7.5, 10.68, 'whip', (ctx, lt, t) => {
  const n = Math.round(clamp((lt - 1.95) / .8) * 7) + 1; const cam = { x: 540, y: 1000, z: 1.01 + lt * .02 + .04 * easeInOut(clamp((lt - 1.9) / .3)), r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd0e0'); applyCam(ctx, cam, 1);
  badge(ctx, 'WAY 1: 5 NEW CARDS', 540, 325, 66, '#ffc4d0', -.03, 1); ctx.save(); ctx.translate(330, 730); ctx.scale(1.75, 1.75); day(ctx, 0, 0, 'DAY 1'); pile(ctx, 0, 42, 150, 5, { d: 8, sc: pop(lt, .8) }); ctx.restore();
  if (lt > 1.95) { bigNum(ctx, 'x' + n, 790, 650, 230, n === 8 ? 1.1 : 1, '#ffb4b4'); text(ctx, 'same day', 790, 840, 60, '#fff', INK, 12); }
  S(Object.assign({}, STUDENT2, { x: 790, y: 1660, s: 540, hairCol: '#a3541f', face: { eyes: lt > 2.2 ? 'half' : 'normal', mouth: lt > 2.2 ? 'flat' : 'smile', look: [-.6, -.8], t }, arms: { L: [.8, -.4], R: [.3, -.1] } }));
}));
SHOTS.push(mk(10.68, 12.12, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.0 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd0e0'); applyCam(ctx, cam, 1);
  badge(ctx, 'WAY 1: NEW PILE DAILY', 540, 325, 62, '#ffc4d0', -.03, 1); DX.forEach((x, i) => { const s = i ? pop(lt, .1 + i * .24) : 1; day(ctx, x, 660, 'DAY ' + (i + 1)); small(ctx, i, 660, s); badge(ctx, 'x8', x, 900, 56, '#fff', 0, s); });
  S(Object.assign({}, STUDENT2, { x: 540, y: 1650, s: 560, hairCol: '#a3541f', face: { eyes: 'normal', mouth: 'smile', look: [lerp(-.8, .8, clamp(lt)), -.8], t }, arms: { L: [.5, -.2], R: [.5, -.2] } }));
}));
// D way two
SHOTS.push(mk(12.12, 15.4, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.0 + lt * .012 + .03 * easeInOut(clamp((lt - 2.1) / .3)), r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#bfe6ff'); applyCam(ctx, cam, 1);
  badge(ctx, 'WAY 2: ALL 20, EVERY DAY', 540, 325, 58, '#bfe0ff', .03, 1); DX.forEach((x, i) => { const s = pop(lt, .8 + i * .26); day(ctx, x, 660, 'DAY ' + (i + 1)); big(ctx, i, 660, s); badge(ctx, 'x2', x, 900, 56, '#fff', 0, pop(lt, 2.4 + i * .08)); });
  S({ x: 540, y: 1650, s: 560, face: { eyes: 'normal', mouth: 'smile', look: [Math.sin(t * 3) * .7, -.8], t }, arms: { L: [.5, -.2], R: [.5, -.2] } });
}));
// E same number of looks
SHOTS.push(mk(15.4, 18, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.0 + lt * .02, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'SAME WORK PER CARD', 540, 325, 66, FT.gold, -.03, 1);
  [['WAY 1', '8 times in 1 day', '#ffc4d0', 590, .3], ['WAY 2', '2 times x 4 days', '#bfe0ff', 940, .6]].forEach(([a, b, c, y, at]) => { rrect(ctx, 110, y - 140, 860, 290, 36); fillStroke(ctx, c, 8); text(ctx, a, 370, y - 65, 56, INK, INK, 0); text(ctx, b, 370, y + 45, 54, INK, INK, 0); if (lt > at) bigNum(ctx, '=8', 830, y + 5, 170, pop(lt, at)); });
}));
// F test day
SHOTS.push(mk(18, 19.62, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'DAY 5: TEST', 540, 325, 90, '#ffb4b4', -.03, 1); ctx.save(); ctx.translate(540, 690); ctx.scale(pop(lt, .4), pop(lt, .4)); testSheet(ctx, 0, 0, 440, 520, .02, 0, 'TEST'); ctx.restore();
  [[230, STUDENT], [850, STUDENT2]].forEach(([x, st], i) => S(Object.assign({}, st, { x, y: 1630, s: 560, hairCol: ['#3b2417', '#a3541f'][i], face: { eyes: 'wide', mouth: 'wobble', look: [i ? -.6 : .6, -.8], t }, arms: { L: [.4, -.1], R: [.4, -.1] } })));
}));
// G results
SHOTS.push(mk(19.62, 22.58, 'whip', (ctx, lt, t) => {
  const v = 21 * easeInOut(clamp((lt - 1.35) / .7)); const cam = { x: 540, y: 960, z: 1.0 + lt * .015 + .03 * easeInOut(clamp((lt - 1.2) / .3)), r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'NEW PILE EACH DAY', 540, 320, 68, '#ffc4d0', -.03, 1); DX.forEach((x, i) => { day(ctx, x, 540, 'DAY ' + (i + 1), 1, 1, 250); pile(ctx, x, 590, 130, 5, { d: 6, col: PCOL[i], fc: PCOL[i], sc: pop(lt, .15 + i * .15) }); });
  if (lt > 1.2) { bigNum(ctx, Math.round(v) + '%', 540, 850, 270, lt > 2.05 ? 1.08 : 1, '#ffb4b4'); text(ctx, 'of words remembered', 540, 1050, 58, '#fff', INK, 8); } src(ctx, 1160);
}));
SHOTS.push(mk(22.58, 24.82, 'cut', (ctx, lt, t) => {
  const v = 54 * easeInOut(clamp((lt - 1.1) / .65)); const sh = lt > 1.75 && lt < 1.97 ? Math.sin(lt * 90) * 14 : 0; const cam = { x: 540 + sh, y: 960, z: 1.0 + lt * .02, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#15803d');
  badge(ctx, 'SAME CARDS EVERY DAY', 540, 320, 64, '#bfe0ff', .03, 1); DX.forEach((x, i) => { day(ctx, x, 540, 'DAY ' + (i + 1), 1, 1, 250); big(ctx, i, 540, pop(lt, .1 + i * .15), 76); });
  if (lt > 1) { bigNum(ctx, Math.round(v) + '%', 540, 850, 280, lt > 1.75 ? 1.1 : 1); text(ctx, 'new pile each day: 21%', 540, 1050, 58, '#fff', INK, 8); } src(ctx, 1160);
}));
// H punch
SHOTS.push(mk(24.82, 26.16, 'cut', (ctx, lt, t) => {
  const n = lt > .76 ? lt - .76 : lt; const sh = n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0; const cam = { x: 540 + sh, y: 900, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#16161c');
  badge(ctx, 'SAME WORK.', 540, 600, 122, '#bfe0ff', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > .76) badge(ctx, 'MORE DAYS.', 540, 900, 128, '#b7f7c8', .03, pop(lt, .76, .16));
}));
// I why
SHOTS.push(mk(26.16, 28.5, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.01 + lt * .025, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe08a'); applyCam(ctx, cam, 1);
  badge(ctx, 'COME BACK TO IT', 540, 325, 76, FT.gold, -.03, 1); flashCard(ctx, 540, 620, 560, 370, Math.sin(t * 2) * .012, easeInOut(clamp((lt - 1.5) / .35)), 'What does candid mean?', 'Honest');
  DX.forEach((x, i) => { const s = pop(lt, .3 + i * .4); badge(ctx, 'DAY ' + (i + 1), x, 890, 40, '#b7f7c8', 0, s); check(ctx, x, 975, 1, s); });
  S({ x: 540, y: 1650, s: 520, face: { eyes: 'happy', mouth: 'smile', look: [0, -.8], t }, arms: { L: [.7, -.4], R: [.7, -.4] } });
}));
// J fix
SHOTS.push(mk(28.5, 30.26, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ff8d7a'); applyCam(ctx, cam, 1);
  badge(ctx, "DON'T DO IT ALL TODAY", 540, 325, 60, '#ffb4b4', -.03, 1); ctx.save(); ctx.translate(540, 700); ctx.scale(1.7, 1.7); day(ctx, 0, 0, 'TODAY'); pile(ctx, 0, 42, 150, 5, { d: 8 }); ctx.restore(); if (lt > .3) cross(ctx, 540, 700, 190, pop(lt, .3), 40);
  S({ x: 540, y: 1650, s: 540, face: { eyes: 'wide', mouth: 'o', look: [0, -.8], t }, arms: { L: { ik: [-.2, -.7] }, R: { ik: [.2, -.7] } } });
}));
SHOTS.push(mk(30.26, 31.45, 'cut', (ctx, lt, t) => {
  const p = easeInOut(clamp((lt - .3) / .4)); const cam = { x: 540, y: 1000, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#d8f8e0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'SEE IT AGAIN TOMORROW', 540, 325, 60, '#b7f7c8', .03, 1); [['TODAY', 300], ['TOMORROW', 780]].forEach(([l, x]) => { ctx.save(); ctx.translate(x, 700); ctx.scale(1.6, 1.6); day(ctx, 0, 0, l); ctx.restore(); });
  pile(ctx, lerp(300, 780, p), 765 - Math.sin(p * Math.PI) * 180, 230, 5, { d: 12, col: FT.gold, fc: FT.gold }); check(ctx, 300, 750, 1.7, p);
  S({ x: 540, y: 1650, s: 540, face: { eyes: 'happy', mouth: 'grin', look: [lerp(-.7, .7, p), -.8], t }, arms: { L: [.9, -.4], R: [.9, -.4] } });
}));
// K send
SHOTS.push(mk(31.45, 35.1, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .015, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 385, 54, INK, INK, 0); text(ctx, 'studies it once and moves on', 540, 490, 54, FT.purple, INK, 0);
  src(ctx, 680); ctx.save(); ctx.translate(270 - DX[0] * 1.5, 830 - 0); ctx.scale(1.5, 1.5); big(ctx, 0, 0); ctx.restore(); pile(ctx, 790, 900, 150, 5, { d: 8, col: FT.red, fc: FT.red });
  S({ x: 270, y: 1610, s: 540, face: { eyes: 'half', mouth: 'smile', look: [.8, -.2], t }, arms: { L: [.3, -.1], R: [.6, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 790, y: 1610, s: 540, hairCol: '#a3541f', face: { eyes: 'wide', mouth: 'wobble', look: [-.6, 0], t }, arms: { L: [.8, -.5], R: [.8, -.5] } }));
  if (lt > 1.6) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.6));
}));
