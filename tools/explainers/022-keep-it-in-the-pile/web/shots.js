// Flashyah explainer 022: "Got a flash card right once? You're not done with it." (Karpicke & Roediger 2008, Science)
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

function src(ctx, y) { badge(ctx, 'Karpicke & Roediger (2008), Science', 540, y, 42, '#fff', 0, 1); }
const HC = ['#3b2417', '#a3541f', '#16161c'];
const G1 = '#ffc4d0', G2 = '#bfe0ff';
function cam0(ctx, lt, bg, z = 1.01, k = .025, room = 1, sh = 0) { const c = { x: 540 + sh, y: 1000, z: z + lt * k, r: 0 }; applyCam(ctx, c, .2); if (room) roomBG(ctx, bg, '#9fb6cc', 0); else fill(ctx, bg); applyCam(ctx, c, 1); }
// a labelled box: LOOK (word + meaning shown) or QUIZ (meaning hidden)
function box(ctx, x, y, w, h, label, col, off = 0) { rrect(ctx, x - w / 2 + 8, y - h / 2 + 12, w, h, 28); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill(); rrect(ctx, x - w / 2, y - h / 2, w, h, 28); fillStroke(ctx, off ? '#cfd0d8' : '#fffdf5', 8);
  ctx.save(); rrect(ctx, x - w / 2, y - h / 2, w, h, 28); ctx.clip(); ctx.fillStyle = off ? '#9a9cab' : col; ctx.fillRect(x - w / 2, y - h / 2, w, 92); ctx.restore(); rrect(ctx, x - w / 2, y - h / 2, w, h, 28); fillStroke(ctx, null, 8); text(ctx, label, x, y - h / 2 + 48, 56, '#fff', INK, 0); }
function wcard(ctx, x, y, a, b, sc = 1, rot = 0, al = 1) { if (sc <= 0 || al <= 0) return; ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -165, -100, 330, 200, 22); fillStroke(ctx, '#fff', 7); text(ctx, a, 0, -40, 62, INK, INK, 0); line(ctx, -120, 5, 120, 5, 5, '#c3c8d6'); text(ctx, b, 0, 50, 62, b === '?' ? FT.red : FT.purple, INK, 0); ctx.restore(); }
function crowd(ctx, t, n = 3, y = 1640, face = {}) { [230, 540, 850].slice(0, n).forEach((x, i) => S(Object.assign({}, [STUDENT, STUDENT2, STUDENT3][i], { x, y, s: 540, hairCol: HC[i], face: Object.assign({ eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t }, face), arms: { L: [.4, -.1], R: [.4, -.1] } }))); }
function trash(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path(ctx, [[-110, -130], [110, -130], [85, 140], [-85, 140]]); fillStroke(ctx, '#9aa3b5', 9); for (const k of [-45, 0, 45]) line(ctx, k, -90, k * .8, 105, 9, '#6b7386'); rrect(ctx, -130, -160, 260, 36, 14); fillStroke(ctx, '#c3c8d6', 9); ctx.restore(); }

// A hook
SHOTS.push(mk(0, 1.55, 'cut', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.04, .03);
  badge(ctx, 'GOT IT RIGHT ONCE?', 540, 330, 74, FT.gold, -.03, 1); wcard(ctx, 540, 640, 'mashua', 'boat', 1.7, Math.sin(t * 3) * .02); check(ctx, 880, 440, 2.4, pop(lt, .5));
  S({ x: 540, y: 1640 + bob(t), s: 600, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [1.5 + Math.sin(t * 9) * .15, -.3], R: [1.5 - Math.sin(t * 9) * .15, -.3] } });
}));
SHOTS.push(mk(1.55, 2.56, 'cut', (ctx, lt, t) => {
  const p = easeInOut(clamp(lt / .4)); cam0(ctx, lt, '#ff8d7a', 1.02, .04, 0, lt > .35 && lt < .6 ? Math.sin(lt * 90) * 14 : 0);
  badge(ctx, "YOU'RE NOT DONE", 540, 330, 92, '#ffb4b4', -.03, pop(lt, .0, .15)); wcard(ctx, lerp(540, 770, p), lerp(560, 660, p), 'mashua', 'boat', 1.05, p * .35); trash(ctx, 790, 950, 1.35); if (lt > .4) cross(ctx, 790, 860, 170, pop(lt, .4), 40);
  S({ x: 340, y: 1640, s: 600, face: { eyes: 'wide', mouth: 'o', look: [.8, -.6], t }, arms: { L: [.4, -.2], R: [1.2, -.2] } });
}));
// B study
SHOTS.push(mk(2.56, 5.1, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .025);
  badge(ctx, 'THE 2008 STUDY', 540, 325, 72, FT.gold, -.03, 1);
  ctx.save(); ctx.translate(540, 650); ctx.scale(pop(lt, .1), pop(lt, .1)); paper(ctx, 0, 0, 820, 400); text(ctx, 'Science', 0, -115, 84, INK, INK, 0); line(ctx, -330, -45, 330, -45, 6, '#c3c8d6'); text(ctx, 'Karpicke & Roediger, 2008', 0, 25, 54, FT.purple, INK, 0); text(ctx, 'Washington University students', 0, 115, 46, INK, INK, 0); ctx.restore(); crowd(ctx, t);
}));
SHOTS.push(mk(5.1, 7.2, 'cut', (ctx, lt, t) => {
  const n = Math.round(1 + 39 * clamp((lt - .1) / .8)); cam0(ctx, lt, '#e8f4ff', 1.0, .03);
  badge(ctx, 'ALL IN ONE DAY', 540, 325, 74, FT.gold, .03, 1); [['mashua', 'boat', 215, 580, -.08], ['leso', 'scarf', 215, 860, .06]].forEach(([a, b, x, y, r], i) => wcard(ctx, x + 20, y, a, b, pop(lt, .1 + i * .3), r)); bigNum(ctx, '' + n, 740, 640, 300, n === 40 ? 1.08 : 1); text(ctx, 'Swahili words', 740, 860, 62, '#fff', INK, 12);
  S(Object.assign({}, STUDENT2, { x: 540, y: 1650, s: 500, hairCol: HC[1], face: { eyes: 'wide', mouth: 'smile', look: [0, -.8], t }, arms: { L: [.4, -.1], R: [.4, -.1] } }));
}));
// C rounds
SHOTS.push(mk(7.2, 9.6, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffe08a', 1.0, .02, 0); badge(ctx, '4 ROUNDS, SAME DAY', 540, 325, 70, FT.gold, -.03, 1);
  box(ctx, 290, 620, 420, 390, 'LOOK', FT.blue); wcard(ctx, 290, 665, 'mashua', 'boat', pop(lt, .85)); box(ctx, 790, 620, 420, 390, 'QUIZ', FT.red); wcard(ctx, 790, 665, 'mashua', '?', pop(lt, 1.85));
  line(ctx, 510, 620, 562, 620, 16, INK); line(ctx, 538, 594, 564, 620, 16, INK); line(ctx, 538, 646, 564, 620, 16, INK);
  [1, 2, 3, 4].forEach(i => badge(ctx, 'ROUND ' + i, 170 + (i - 1) * 247, 915, 38, '#fff', 0, pop(lt, .1 + i * .13)));
  S({ x: 540, y: 1650, s: 500, face: { eyes: 'normal', mouth: lt > 1.7 ? 'wobble' : 'smile', look: [lt > 1.7 ? .8 : -.8, -.8], t }, arms: { L: [.7, -.3], R: [.7, -.3] } });
}));
// D group one
function groupShot(ctx, lt, t, g, tR, tMove, tEnd) {
  cam0(ctx, lt, g === 1 ? '#ffd0e0' : '#cfeaff', 1.0, .012, 0); badge(ctx, g === 1 ? 'GROUP 1' : 'GROUP 2', 540, 300, 88, g === 1 ? G1 : G2, -.03, 1);
  const p = easeInOut(clamp((lt - tMove) / .45)); const offQ = g === 1 && p > .6, offL = g === 2 && lt > tEnd;
  box(ctx, 290, 640, 420, 390, 'REREAD', FT.blue, offL); box(ctx, 790, 640, 420, 390, 'QUIZ', FT.red, offQ);
  if (g === 1) { wcard(ctx, 290, 685, 'mashua', 'boat', 1 + (lt > tEnd ? .08 * Math.abs(Math.sin((lt - tEnd) * 7)) : 0)); if (p < 1) wcard(ctx, 790 + p * 420, 685 - p * 120, 'mashua', lt > tR ? 'boat' : '?', 1, p * .5); if (p < 1) check(ctx, 965 + p * 420, 550 - p * 120, 1.5, pop(lt, tR)); if (p > .6) { cross(ctx, 790, 690, 90, pop(lt, tMove + .3), 34); }
    badge(ctx, 'right once = no more quizzes', 540, 925, 50, '#fff', 0, pop(lt, tMove + .3)); }
  else { wcard(ctx, 290, 685, 'mashua', 'boat', 1, 0, offL ? .35 : 1); wcard(ctx, 790, 685 - Math.abs(Math.sin(clamp((lt - tMove) / 1.0) * Math.PI * 3)) * 26, 'mashua', lt > tR ? 'boat' : '?', 1); check(ctx, 965, 550, 1.5, pop(lt, tR)); if (offL) cross(ctx, 290, 690, 90, pop(lt, tEnd), 34);
    badge(ctx, 'right once = still in every quiz', 540, 925, 50, '#fff', 0, pop(lt, tMove + .1)); }
  S(Object.assign({}, g === 1 ? STUDENT2 : STUDENT, { x: 540, y: 1650, s: 500, hairCol: HC[g === 1 ? 1 : 0], face: { eyes: g === 1 && lt > tMove ? 'half' : 'normal', mouth: 'smile', look: [(g === 1) === (lt > tEnd) ? -.8 : .8, -.8], t }, arms: { L: [.6, -.3], R: [.6, -.3] } }));
}
SHOTS.push(mk(9.6, 13.44, 'whip', (ctx, lt, t) => groupShot(ctx, lt, t, 1, 1.28, 1.8, 3.0)));
SHOTS.push(mk(13.44, 17.44, 'whip', (ctx, lt, t) => groupShot(ctx, lt, t, 2, 1.3, 1.8, 2.96)));
// E same start
SHOTS.push(mk(17.44, 19.76, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#d8f8e0', 1.01, .025); badge(ctx, 'THAT DAY: A TIE', 540, 325, 78, '#b7f7c8', -.03, 1);
  [[290, 'GROUP 1', G1], [790, 'GROUP 2', G2]].forEach(([x, l, c], i) => { badge(ctx, l, x, 520, 58, c, 0, 1); const v = easeInOut(clamp((lt - .5 - i * .15) / .7)); rrect(ctx, x - 190, 620, 380, 90, 30); fillStroke(ctx, '#fff', 8); if (v > .06) { rrect(ctx, x - 182, 628, 358 * v, 74, 24); ctx.fillStyle = FT.green; ctx.fill(); } text(ctx, 'nearly every word', x, 775, 44, INK, INK, 0); check(ctx, x, 880, 2, pop(lt, 1.25 + i * .1)); });
  [[290, STUDENT2, 1], [790, STUDENT, 0]].forEach(([x, st, h]) => S(Object.assign({}, st, { x, y: 1640, s: 520, hairCol: HC[h], face: { eyes: 'happy', mouth: 'grin', look: [0, -.8], t }, arms: { L: [1.2, -.3], R: [1.2, -.3] } })));
}));
// F a week later
SHOTS.push(mk(19.76, 21.6, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#e8f4ff', 1.01, .035); badge(ctx, '1 WEEK LATER', 540, 325, 90, '#ffb4b4', -.03, 1);
  const n = Math.min(7, Math.floor(lt / .11) + 1); for (let i = 0; i < 7; i++) { const x = 150 + i * 130; rrect(ctx, x - 55, 450, 110, 110, 16); fillStroke(ctx, '#fff', 6); text(ctx, '' + (i + 1), x, 508, 56, INK, INK, 0); if (i < n) cross(ctx, x, 505, 36, 1, 12); }
  ctx.save(); ctx.translate(540, 830); ctx.scale(pop(lt, 1.1), pop(lt, 1.1)); testSheet(ctx, 0, 0, 400, 460, .02, 0, 'TEST'); ctx.restore();
  [[190, STUDENT2, 1], [890, STUDENT, 0]].forEach(([x, st, h], i) => S(Object.assign({}, st, { x, y: 1640, s: 560, hairCol: HC[h], face: { eyes: 'wide', mouth: 'wobble', look: [i ? -.6 : .6, -.6], t }, arms: { L: [.4, -.1], R: [.4, -.1] } })));
}));
// G results
SHOTS.push(mk(21.6, 23.68, 'whip', (ctx, lt, t) => {
  const v = 36 * easeInOut(clamp((lt - .75) / .75)); const c = { x: 540, y: 960, z: 1 + lt * .02, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'GROUP 1', 540, 320, 84, G1, -.03, 1); text(ctx, 'stopped the quizzes, only reread', 540, 460, 54, '#fff', INK, 8);
  bigNum(ctx, Math.round(v) + '%', 540, 720, 330, lt > 1.5 ? 1.06 : 1, '#ffb4b4'); text(ctx, 'remembered after 1 week', 540, 970, 58, '#fff', INK, 8); src(ctx, 1110);
}));
SHOTS.push(mk(23.68, 24.96, 'cut', (ctx, lt, t) => {
  const v = 80 * easeInOut(clamp((lt - .5) / .5)); const c = { x: 540 + (lt > 1 && lt < 1.2 ? Math.sin(lt * 90) * 14 : 0), y: 960, z: 1 + lt * .03, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#15803d');
  badge(ctx, 'GROUP 2', 540, 320, 84, G2, .03, 1); text(ctx, 'stopped rereading, kept the quizzes', 540, 460, 49, '#fff', INK, 8);
  bigNum(ctx, (lt > .98 ? '~' : '') + Math.round(v) + '%', 540, 720, 280, lt > 1 ? 1.06 : 1); text(ctx, 'remembered (group 1: 36%)', 540, 970, 58, '#fff', INK, 8); src(ctx, 1110);
}));
// H punch
SHOTS.push(mk(24.96, 26.32, 'cut', (ctx, lt, t) => {
  const n = lt > .8 ? lt - .8 : lt; const c = { x: 540 + (n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0), y: 900, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, c, 1); fill(ctx, '#16161c');
  badge(ctx, "DON'T REREAD.", 540, 600, 112, G1, -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > .8) badge(ctx, 'RECALL.', 540, 880, 160, '#b7f7c8', .03, pop(lt, .8, .16));
}));
// I why
SHOTS.push(mk(26.32, 28.24, 'whip', (ctx, lt, t) => {
  const p = easeInOut(clamp((lt - .2) / .8)); cam0(ctx, lt, '#ffe08a', 1.01, .03, 0); badge(ctx, 'PULL IT OUT', 540, 320, 84, FT.gold, -.03, 1);
  brainShape(ctx, 360, 690, .95, p); wcard(ctx, lerp(380, 800, p), lerp(740, 610, p), 'mashua', 'boat', .55 + .5 * p, .06 * p); check(ctx, 900, 790, 2, pop(lt, 1.35));
  S({ x: 540, y: 1650, s: 520, face: { eyes: 'happy', mouth: 'smile', look: [lerp(-.6, .8, p), -.8], t }, arms: { L: [.6, -.3], R: [1.2, -.3] } });
}));
// J fix
SHOTS.push(mk(28.24, 30.48, 'whip', (ctx, lt, t) => {
  const p = easeInOut(clamp((lt - 1.3) / .5)); cam0(ctx, lt, '#d8f8e0', 1.01, .03); badge(ctx, lt > 1.28 ? 'KEEP IT IN THE PILE' : 'GOT IT RIGHT?', 540, 325, 74, '#b7f7c8', .03, 1);
  pile(ctx, 780, 860, 330, 8, { d: 14 }); if (p < 1) wcard(ctx, lerp(330, 780, p), lerp(690, 745, p) - Math.sin(p * Math.PI) * 160, 'mashua', lt > .4 ? 'boat' : '?', lerp(1.35, .95, p)); if (p === 0) check(ctx, 575, 545, 1.8, pop(lt, .75));
  S({ x: 330, y: 1650, s: 520, face: { eyes: 'happy', mouth: 'grin', look: [lerp(0, .8, p), -.8], t }, arms: { L: [.7, -.4], R: [1.1, -.3] } });
}));
// K send
SHOTS.push(mk(30.48, 33.9, 'whip', (ctx, lt, t) => {
  cam0(ctx, lt, '#ffd9a0', 1.03, .015); rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 385, 58, INK, INK, 0); text(ctx, 'tosses cards too soon', 540, 490, 70, FT.purple, INK, 0);
  trash(ctx, 540, 1010, .95); for (let i = 0; i < 2; i++) { const q = (lt * .8 + i * .5) % 1; wcard(ctx, lerp(720, 545, q), 850 - Math.sin(q * Math.PI) * 140 + q * 20, '', '', .34 * (q > .9 ? (1 - q) * 10 : 1), q * 5); }
  S({ x: 250, y: 1610, s: 560, face: { eyes: 'half', mouth: 'flat', look: [.8, -.2], t }, arms: { L: [.3, -.1], R: [.6, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 830, y: 1610, s: 560, hairCol: HC[1], face: { eyes: 'happy', mouth: 'grin', look: [-.6, 0], t }, arms: { L: [1.3 + Math.sin(t * 9) * .2, -.3], R: [.4, -.1] } }));
  if (lt > 1.2) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.2));
}));
