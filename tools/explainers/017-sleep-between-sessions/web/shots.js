// Flashyah explainer 017: "Want to review half as much? Go to sleep." (sleep between sessions, Mazza et al. 2016)
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
function S(o) { const st = Object.assign({}, STUDENT, o); drawStick(CTX, st); if (st.hairOn !== false) hair(CTX, st.x, st.y, st.s, st.hairCol); }
const easeInOut = p => p * p * (3 - 2 * p);
let CTX = null;
const SHOTS = [];
function mk(start, end, tr, fn) { return { start, end, tr, draw(ctx, lt, t) { CTX = ctx; fn(ctx, lt, t); } }; }
const fill = (ctx, c) => { ctx.fillStyle = c; ctx.fillRect(-600, -600, 2400, 3000); };
const pop = (lt, at, d = .22) => lt < at ? 0 : backOut(clamp((lt - at) / d));
function pencil(ctx, x, y, s = 1, rot = .5) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[0, 0], [-20, -46], [20, -46]]); fillStroke(ctx, '#ffe2b8', 6); rrect(ctx, -20, -210, 40, 164, 4); fillStroke(ctx, FT.gold, 6); rrect(ctx, -20, -244, 40, 36, 8); fillStroke(ctx, '#ff9bb0', 6); ctx.restore(); }
function paper(ctx, x, y, w, h, rot = 0, sc = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -w / 2 + 8, -h / 2 + 12, w, h, 16); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill(); rrect(ctx, -w / 2, -h / 2, w, h, 16); fillStroke(ctx, '#fffdf5', 8); ctx.restore(); }


function cross(ctx, x, y, r, a = 1, w = 18) { if (a <= 0) return; line(ctx, x - r * a, y - r * a, x + r * a, y + r * a, w, FT.red); line(ctx, x + r * a, y - r * a, x - r * a, y + r * a, w, FT.red); }
function check(ctx, x, y, s, a = 1) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * a, s * a); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-8, 24); ctx.lineTo(34, -26); ctx.lineWidth = 15; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = FT.green; ctx.stroke(); ctx.restore(); }
function testSheet(ctx, x, y, w, h, rot, wrong = 0, title = 'TEST') { paper(ctx, x, y, w, h, rot, 1); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); text(ctx, title, 0, -h / 2 + 62, 60, INK, INK, 0);
  for (let i = 0; i < 4; i++) { const yy = -h / 2 + 150 + i * (h - 190) / 4; line(ctx, -w / 2 + 50, yy, w / 2 - 130, yy, 8, '#c3c8d6'); line(ctx, -w / 2 + 50, yy + 28, w / 2 - 200, yy + 28, 8, '#dfe2ea'); if (wrong > i) cross(ctx, w / 2 - 70, yy + 12, 26, clamp((wrong - i) * 2), 12); } ctx.restore(); }


function wordCard(ctx, x, y, w, str, bg = '#fff', rot = 0, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -w / 2 + 6, -56, w, 124, 18); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); rrect(ctx, -w / 2, -62, w, 124, 18); fillStroke(ctx, bg, 8); text(ctx, str, 0, 2, 64, INK, INK, 0); ctx.restore(); }

function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; text(ctx, 'z', x + p * 120 + i * 10, y - p * 180, 50 + p * 40, '#fff', INK, 8); } }
function brainShape(ctx, x, y, s, glow) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-300, 40); ctx.bezierCurveTo(-330, -180, -120, -300, 20, -250); ctx.bezierCurveTo(200, -320, 360, -150, 320, 20); ctx.bezierCurveTo(340, 160, 200, 230, 60, 190); ctx.bezierCurveTo(-60, 250, -300, 220, -300, 40); ctx.closePath(); fillStroke(ctx, '#ffb3c7', 10);
  for (const [a, b, c, d] of [[-220, -60, -80, -140], [-60, 20, 80, -110], [100, -40, 240, -120], [-200, 100, -40, 60], [60, 80, 220, 120]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 70, c, d); ctx.lineWidth = 8; ctx.strokeStyle = '#d9708f'; ctx.stroke(); }
  // hippocampus spot
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(20, 90, 4, 20, 90, 140); g.addColorStop(0, `rgba(255,214,10,${.9 * glow})`); g.addColorStop(1, 'rgba(255,214,10,0)'); ctx.fillStyle = g; ctx.fillRect(-160, -60, 360, 300); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-20, 60); ctx.bezierCurveTo(40, 40, 80, 90, 50, 130); ctx.bezierCurveTo(30, 160, -10, 140, 10, 110); fillStroke(ctx, mix('#9aa3b5', FT.yellow, glow), 7);
  ctx.restore(); }

function sun(ctx, x, y, r, t) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + t * .5; line(ctx, x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25, x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6, 20, INK); line(ctx, x + Math.cos(a) * r * 1.25, y + Math.sin(a) * r * 1.25, x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.6, 10, FT.gold); } circle(ctx, x, y, r); fillStroke(ctx, FT.yellow, 8); }
function moon(ctx, x, y, r) { const f = -.5693; ctx.beginPath(); ctx.arc(x, y, r, f + .9947, f + TAU - .9947); ctx.arc(x + r * .5, y - r * .32, r * .84, f + Math.PI + 1.5125, f + Math.PI - 1.5125, true); ctx.closePath(); fillStroke(ctx, '#fff3c4', 8); }
function stars(ctx, t, n = 26) { const R = rng(4); for (let i = 0; i < n; i++) { circle(ctx, R() * 1080, 180 + R() * 900, 3 + 3 * Math.abs(Math.sin(t * 2 + i))); ctx.fillStyle = '#fff'; ctx.fill(); } }
// she sleeps in bed, (x, y) = middle of the mattress top
function bed(ctx, x, y, s, t, awake = 0, col = FT.purple) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const b = Math.sin(t * 2.6) * 7;
  rrect(ctx, -440, -210, 40, 420, 14); fillStroke(ctx, '#7c4622', 8); rrect(ctx, 400, -60, 40, 270, 14); fillStroke(ctx, '#7c4622', 8); rrect(ctx, -410, 20, 820, 120, 20); fillStroke(ctx, '#fff', 8);
  rrect(ctx, -390, -70, 240, 110, 46); fillStroke(ctx, '#e8f4ff', 8);
  ctx.save(); ctx.translate(-235, -105); ctx.rotate(awake ? 0 : -.35); circle(ctx, 0, 0, 98); fillStroke(ctx, '#fff', 9); ctx.beginPath(); ctx.arc(0, 0, 100, Math.PI * 1.05, Math.PI * 1.95); ctx.quadraticCurveTo(30, -52, -96, -18); fillStroke(ctx, '#3b2417', 8);
  for (const d of [-1, 1]) { ctx.beginPath(); if (awake) { circle(ctx, d * 34 + 6, 8, 11); ctx.fillStyle = INK; ctx.fill(); } else { ctx.arc(d * 34 + 6, 4, 17, .2, Math.PI - .2); ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.stroke(); } }
  ctx.beginPath(); ctx.arc(6, 38, 18, .2, Math.PI - .2); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-160, 90); ctx.quadraticCurveTo(-170, -60 - b, -20, -75 - b); ctx.quadraticCurveTo(180, -95 - b, 400, -20); ctx.lineTo(400, 90); ctx.closePath(); fillStroke(ctx, col, 9); ctx.restore(); }
function mini(ctx, x, y, w, str, bg, rot = 0, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -w / 2, -w * .35, w, w * .7, 16); fillStroke(ctx, bg, 7); text(ctx, str, 0, 2, w * .2, INK, INK, 0); ctx.restore(); }
function rounds(ctx, x, y, n, max, col, label, sc = 1) { for (let i = 0; i < max; i++) { const a = clamp(n - i); if (a > 0) mini(ctx, x, y - i * 96, 250, i === Math.ceil(n) - 1 ? 'round ' + (i + 1) : '', col, (i % 2 ? .03 : -.03), .6 + .4 * backOut(a)); } badge(ctx, label, x, y + 125, 44, '#fff', 0, 1); }
function grid16(ctx, x, y, n, col, label) { for (let i = 0; i < 16; i++) { const on = i < n; rrect(ctx, x - 176 + (i % 4) * 90, y + Math.floor(i / 4) * 90, 80, 80, 14); fillStroke(ctx, on ? col : '#3a3672', 6); if (on) check(ctx, x - 137 + (i % 4) * 90, y + 40 + Math.floor(i / 4) * 90, .8); } badge(ctx, label, x, y + 420, 44, '#fff', 0, 1); }
function padlock(ctx, x, y, s, shut) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const up = -60 * (1 - shut); ctx.beginPath(); ctx.moveTo(-60, 0 + up * .3); ctx.lineTo(-60, -60 + up); ctx.arc(0, -60 + up, 60, Math.PI, 0); ctx.lineTo(60, up + (shut < 1 ? 0 : 10)); ctx.lineWidth = 40; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 24; ctx.strokeStyle = '#c9ced8'; ctx.stroke(); rrect(ctx, -100, -10, 200, 160, 24); fillStroke(ctx, FT.gold, 9); circle(ctx, 0, 60, 20); ctx.fillStyle = INK; ctx.fill(); ctx.restore(); }
const NIGHT = '#232a63';

// A hook: the pile of cards drops to half
SHOTS.push(mk(0, 1.36, 'cut', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.08 - lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'STUDY LESS. SLEEP.', 540, 330, 74, FT.gold, -.03, 1); const cut = easeInOut(clamp((lt - .6) / .28));
  for (let i = 0; i < 8; i++) { const gone = i > 3 ? cut : 0; mini(ctx, 330 - gone * 700, 850 - i * 40, 330, i === 3 && cut > .5 || i === 7 ? 'review' : '', ['#bfe0ff', '#ffc4d0', '#b7f7c8', '#ffe14d'][i % 4], (i % 2 ? .03 : -.03) - gone * .8, 1); }
  bigNum(ctx, lt > .64 ? 'half' : 'all', 760, 660, 190, lt > .64 ? .7 + .3 * pop(lt, .64) : 1, lt > .64 ? '#b7f7c8' : FT.yellow);
  S({ x: 540, y: 1650, s: 600, face: { eyes: 'wide', mouth: lt > .64 ? 'grin' : 'o', look: [-.5, -.8], t }, arms: { L: [.5, -.2], R: [.5, -.2] } });
}));
SHOTS.push(mk(1.36, 2.1, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.06 + lt * .1, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, NIGHT); stars(ctx, t); applyCam(ctx, cam, 1);
  badge(ctx, 'GO TO SLEEP', 540, 345, 84, FT.yellow, -.03, .85 + .15 * pop(lt, .02)); moon(ctx, 800, 590, 95); bed(ctx, 540, 1000, 1, t); zzz(ctx, 400, 800, t);
}));
// B a night between sessions
SHOTS.push(mk(2.1, 3.95, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'STUDY, SLEEP, STUDY', 540, 315, 64, FT.gold, -.03, 1);
  mini(ctx, lerp(410, 235, easeOut(clamp(lt / .5))), 680, 260, 'study', '#ffe14d', -.05, 1); mini(ctx, lerp(670, 845, easeOut(clamp(lt / .5))), 680, 260, 'study', '#ffe14d', .05, 1);
  const p = pop(lt, .28); if (p > 0) { ctx.save(); ctx.translate(540, 680); ctx.scale(p, p); circle(ctx, 0, 0, 150); fillStroke(ctx, NIGHT, 9); moon(ctx, -10, 5, 80); ctx.restore(); }
  S({ x: 540, y: 1620, s: 610, face: { eyes: 'happy', mouth: 'smile', look: [0, -.8], t }, arms: { L: { ik: [-.42, -.88] }, R: { ik: [.42, -.88] } } });
}));
// C experiment
SHOTS.push(mk(3.95, 6.9, 'whip', (ctx, lt, t) => {
  const z2 = .05 * easeInOut(clamp((lt - 1.65) / .3)); const cam = { x: 540 + lt * 8, y: 1000, z: 1.02 + lt * .02 + z2, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE EXPERIMENT', 540, 330, 62, FT.gold, -.03, 1);
  ['nyumba', 'kitabu', 'maji', 'rafiki'].forEach((w, i) => wordCard(ctx, i % 2 ? 750 : 330, i < 2 ? 545 : 860, 350, w, ['#ffb4b4', '#b7f7c8', '#bfe0ff', '#ffe14d'][i], (i % 2 ? .03 : -.03), pop(lt, .5 + i * .25)));
  if (lt > 1.6) bigNum(ctx, Math.round(16 * easeOut(clamp((lt - 1.6) / .5))) + ' words', 540, 705, 120, 1, FT.yellow);
  [[190, STUDENT], [400, STUDENT], [680, STUDENT2], [890, STUDENT2]].forEach(([x, st], i) => S(Object.assign({}, st, { x, y: 1630, s: 500, hairCol: ['#3b2417', '#a3541f', '#16161c', '#d9a441'][i], face: { eyes: 'normal', mouth: 'smile', look: [(1.5 - i) * .3, -.8], t } })));
}));
// D same-day group
SHOTS.push(mk(6.9, 9.6, 'whip', (ctx, lt, t) => {
  const ev = easeInOut(clamp((lt - 1.6) / .5)); const cam = { x: 540, y: 1000, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, mix('#bfe6ff', '#ff9e6b', ev)); applyCam(ctx, cam, 1);
  badge(ctx, 'GROUP 1: SAME DAY', 540, 315, 62, '#ffb4b4', -.03, 1); sun(ctx, lerp(250, 830, ev), 560 + ev * 150 - Math.sin(ev * Math.PI) * 110, 80, t);
  mini(ctx, 330, 850, 300, 'morning', '#fff', -.04, pop(lt, .75)); mini(ctx, 750, 940, 300, 'evening', '#ffe14d', .04, pop(lt, 2.0));
  S({ x: 540, y: 1620, s: 570, face: { eyes: ev > .5 ? 'half' : 'normal', mouth: ev > .5 ? 'flat' : 'smile', look: [ev > .5 ? .6 : -.6, -.6], t }, arms: { L: { ik: [-.16, -.46] }, R: { ik: [.16, -.46] } } });
}));
// E sleep group: study at night
SHOTS.push(mk(9.6, 10.76, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, NIGHT); stars(ctx, t); applyCam(ctx, cam, 1);
  badge(ctx, 'GROUP 2: SLEEP', 540, 315, 66, '#b7f7c8', .03, 1); moon(ctx, 790, 580, 100); mini(ctx, 380, 740, 320, 'night', '#fff', -.04, pop(lt, .3));
  S(Object.assign({}, STUDENT2, { x: 540, y: 1620, s: 600, face: { eyes: 'normal', mouth: 'smile', look: [-.4, -.7], t }, arms: { L: { ik: [-.3, -.78] }, R: [.3, -.1] } }));
}));
SHOTS.push(mk(10.76, 12.58, 'cut', (ctx, lt, t) => {
  const m = easeInOut(clamp((lt - .55) / .5)); const cam = { x: 540, y: 960, z: 1.04 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, mix(NIGHT, '#ffe9a8', m)); if (m < .5) stars(ctx, t); applyCam(ctx, cam, 1);
  badge(ctx, m > .5 ? 'REVIEW AGAIN' : 'THEN SLEEP', 540, 325, 70, '#b7f7c8', -.03, 1); if (m < .5) moon(ctx, 800, 590 + m * 300, 95); else sun(ctx, 800, 590 + (1 - m) * 300, 80, t);
  bed(ctx, 540, 1010, 1, t, m > .7 ? 1 : 0); if (m < .5) zzz(ctx, 400, 800, t); mini(ctx, 660, 830, 280, 'morning', '#fff', .05, pop(lt, 1.05));
}));
// F three rounds
SHOTS.push(mk(12.58, 15.62, 'whip', (ctx, lt, t) => {
  const z2 = .05 * easeInOut(clamp((lt - 1.7) / .3)); const cam = { x: 540, y: 960, z: 1.0 + lt * .015 + z2, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'ROUNDS TO GET ALL 16', 540, 335, 56, FT.gold, -.03, 1); const n = clamp((lt - .75) / .75) * 3; rounds(ctx, 310, 1010, n, 3, '#b7f7c8', 'slept');
  bigNum(ctx, '' + Math.ceil(n), 310, 625, 170, 1, '#b7f7c8'); bigNum(ctx, '?', 770, 860, 240, 1 + .05 * Math.sin(t * 9), FT.yellow); if (lt > 2.55) check(ctx, 455, 610, 2, pop(lt, 2.55));
}));
SHOTS.push(mk(15.62, 16.72, 'cut', (ctx, lt, t) => {
  const sh = lt > .7 && lt < .95 ? Math.sin(lt * 90) * 12 : 0; const cam = { x: 540 + sh, y: 960, z: 1.05 + lt * .04, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'ROUNDS TO GET ALL 16', 540, 335, 56, FT.gold, -.03, 1); rounds(ctx, 310, 1010, 3, 3, '#b7f7c8', 'slept'); bigNum(ctx, '3', 310, 625, 170, 1, '#b7f7c8');
  const n = clamp((lt - .1) / .6) * 6; rounds(ctx, 700, 1010, n, 6, '#ffb4b4', 'same day'); bigNum(ctx, '' + Math.ceil(n), 910, 700, 170, 1, '#ffb4b4');
}));
// H a week later
SHOTS.push(mk(16.72, 17.5, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.05 + lt * .08, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe08a'); applyCam(ctx, cam, 1);
  badge(ctx, 'A WEEK LATER', 540, 330, 68, '#fff', -.03, 1); const n = Math.max(1, Math.min(7, 1 + Math.floor(lt / .09)));
  paper(ctx, 540, 670, 470, 480, -.02, 1); rrect(ctx, 309, 434, 462, 100, 14); ctx.fillStyle = FT.red; ctx.fill(); text(ctx, 'DAY', 540, 486, 66, '#fff', INK, 0); bigNum(ctx, '' + n, 540, 715, 280, 1, FT.yellow);
  S(Object.assign({}, STUDENT2, { x: 540, y: 1600, s: 600, face: { eyes: 'normal', mouth: 'smile', look: [0, -.8], t } }));
}));
SHOTS.push(mk(17.5, 19.22, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.01 + lt * .025, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B'); const p = easeOut(clamp((lt - .1) / 1.1));
  badge(ctx, 'WORDS THEY STILL KNEW', 540, 325, 54, FT.gold, -.03, 1); const a = Math.round(15 * p), b = Math.round(11 * p);
  grid16(ctx, 300, 650, a, '#b7f7c8', 'slept'); grid16(ctx, 780, 650, b, '#ffb4b4', 'same day'); bigNum(ctx, a + '/16', 300, 530, 120, 1, '#b7f7c8'); bigNum(ctx, b + '/16', 780, 530, 120, 1, '#ffb4b4');
}));
// I sleep locks it in
SHOTS.push(mk(19.22, 21.55, 'whip', (ctx, lt, t) => {
  const s = easeInOut(clamp((lt - 1.2) / .25)); const cam = { x: 540, y: 960, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, NIGHT); stars(ctx, t); applyCam(ctx, cam, 1);
  badge(ctx, s > .5 ? 'LOCKED IN' : 'WHILE YOU SLEEP', 540, 325, 66, FT.yellow, -.03, 1); brainShape(ctx, 540, 790, 1.25, .4 + .6 * s);
  ['maji', 'kitabu', 'rafiki'].forEach((w, i) => { const q = easeInOut(clamp((lt - .15 - i * .25) / .5)); if (q < 1) wordCard(ctx, lerp([180, 540, 900][i], 540, q), lerp(500, 800, q), 280, w, ['#bfe0ff', '#b7f7c8', '#ffe14d'][i], 0, 1 - .7 * q); });
  if (lt > .85) padlock(ctx, 540, 800, 1.25 * pop(lt, .85), s); if (s > .5) zzz(ctx, 800, 640, t);
}));
// J punch line
SHOTS.push(mk(21.55, 22.98, 'cut', (ctx, lt, t) => {
  const n = lt > .93 ? lt - .93 : lt > .53 ? lt - .53 : lt; const sh = n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0; const cam = { x: 540 + sh, y: 900, z: 1.04 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#16161c');
  badge(ctx, 'STUDY.', 540, 500, 120, FT.yellow, -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > .53) badge(ctx, 'SLEEP.', 540, 750, 120, '#bfe0ff', .03, pop(lt, .53, .16)); if (lt > .93) badge(ctx, 'REPEAT.', 540, 1000, 124, '#b7f7c8', -.03, pop(lt, .93, .16));
}));
// K cards tonight, again in the morning
SHOTS.push(mk(22.98, 24.84, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', .75); applyCam(ctx, cam, 1);
  badge(ctx, '1. TONIGHT', 540, 315, 70, FT.gold, -.03, 1); flashCard(ctx, 540, 650, 640, 440, Math.sin(t * 2) * .015, easeInOut(clamp((lt - .6) / .4)), 'What is the powerhouse of the cell?', 'Mitochondria'); moon(ctx, 930, 960, 56);
  S({ x: 540, y: 1610, s: 600, face: { eyes: 'normal', mouth: 'smile', look: [.1, -.8], t }, arms: { L: [.4, -.1], R: { ik: [.1, -.62] } } });
}));
SHOTS.push(mk(24.84, 26.02, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.05 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffe9a8', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, '2. WHEN YOU WAKE UP', 540, 330, 62, '#b7f7c8', .03, 1); flashCard(ctx, 540, 665, 640, 440, -.02, easeInOut(clamp((lt - .1) / .3)), 'What is the powerhouse of the cell?', 'Mitochondria'); if (lt > .5) check(ctx, 820, 800, 2.2, pop(lt, .5)); sun(ctx, 920, 980, 42, t);
  S({ x: 540, y: 1610, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [0, -.5], t }, arms: { L: [1.2, -.4], R: { ik: [.1, -.62] } } });
}));
// L send to a friend
SHOTS.push(mk(26.02, 29.2, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 385, 54, INK, INK, 0); text(ctx, 'crams it all into one day', 540, 490, 62, FT.purple, INK, 0);
  S({ x: 270, y: 1600, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [.6, 0], t }, arms: { L: [.3, -.1], R: [.5, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 790, y: 1600, s: 600, hairCol: '#a3541f', face: { eyes: lt > 1.3 ? 'spiral' : 'wide', mouth: 'o', look: [0, .5], t }, arms: { L: { ik: [-.2, -.5] }, R: { ik: [.2, -.5] } } }));
  const n = Math.min(7, Math.floor(lt / .2)); for (let i = 0; i < n; i++) book(ctx, 790 + (i % 2 ? 8 : -8), 1100 - i * 0 - i * 42 - 110, 230, 40, ['#e0392f', '#2f63c9', '#3fa35b', '#f2b52a'][i % 4], (i % 2 ? .04 : -.03));
  if (lt > 1.1) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.1));
}));
