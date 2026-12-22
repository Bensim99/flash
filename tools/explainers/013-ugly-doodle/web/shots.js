// Flash Them explainer 013: "This ugly doodle beats writing it over and over." (drawing effect, Wammes, Meade & Fernandes 2016)
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
function S(o) { const st = Object.assign({}, STUDENT, o); drawStick(CTX, st); if (st.hairOn !== false) hair(CTX, st.x, st.y, st.s, st.hairCol); }
let CTX = null;
const SHOTS = [];
function mk(start, end, tr, fn) { return { start, end, tr, draw(ctx, lt, t) { CTX = ctx; fn(ctx, lt, t); } }; }
const fill = (ctx, c) => { ctx.fillStyle = c; ctx.fillRect(-600, -600, 2400, 3000); };
const pop = (lt, at, d = .22) => backOut(clamp((lt - at) / d));

// ---- crayon doodles: each is a list of [colour, points]; p = 0..1 reveals the strokes in order ----
function ring(cx, cy, rx, ry, wob, n = 30) { const P = []; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 + i / n * TAU * 1.04; const w = 1 + wob * Math.sin(a * 3 + cx) + wob * .7 * Math.sin(a * 5); P.push([cx + Math.cos(a) * rx * w, cy + Math.sin(a) * ry * w]); } return P; }
const DOODLES = {
  apple: [['#e23b3b', [[2, -46], [-22, -66], [-58, -68], [-88, -42], [-96, 2], [-86, 44], [-60, 80], [-30, 94], [-4, 84], [20, 96], [54, 84], [84, 46], [94, 4], [90, -36], [64, -64], [30, -68], [0, -44]]], ['#7a4a22', [[2, -50], [-4, -76], [10, -104]]], ['#2f9e4f', [[8, -86], [40, -112], [70, -92], [40, -76], [10, -84]]]],
  fish: [['#2f7fe0', ring(-14, 0, 84, 48, .06)], ['#2f7fe0', [[62, -6], [116, -50], [106, 4], [120, 50], [60, 10]]], ['#222', ring(-56, -10, 7, 7, 0, 8)]],
  sun: [['#f2a200', ring(0, 0, 52, 50, .06)], ['#f2a200', [[0, -70], [2, -108]]], ['#f2a200', [[62, -40], [92, -62]]], ['#f2a200', [[72, 14], [110, 20]]], ['#f2a200', [[44, 62], [62, 94]]], ['#f2a200', [[-20, 70], [-28, 106]]], ['#f2a200', [[-66, 34], [-98, 50]]], ['#f2a200', [[-68, -26], [-102, -42]]]],
  house: [['#8a5a2b', [[-74, -8], [-70, 86], [74, 82], [70, -12]]], ['#e23b3b', [[-96, 2], [-4, -90], [98, -4], [-92, -2]]], ['#2f7fe0', [[-16, 84], [-18, 30], [20, 28], [20, 82]]]],
  cat: [['#e07b1f', ring(0, 10, 74, 62, .05)], ['#e07b1f', [[-60, -30], [-66, -96], [-18, -52]]], ['#e07b1f', [[18, -52], [62, -98], [62, -28]]], ['#222', ring(-26, 0, 6, 8, 0, 8)], ['#222', ring(28, -4, 6, 8, 0, 8)], ['#222', [[-14, 28], [0, 38], [16, 26]]]],
};
function doodle(ctx, k, x, y, s, p = 1, w = 11) {
  const D = DOODLES[k]; const len = D.map(([, P]) => P.length - 1), tot = len.reduce((a, b) => a + b, 0); let left = tot * clamp(p), tip = null;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round';
  D.forEach(([col, P], i) => { if (left <= 0) return; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); const m = Math.min(len[i], left);
    for (let j = 1; j <= Math.floor(m); j++) ctx.lineTo(P[j][0], P[j][1]);
    const j = Math.floor(m), f = m - j; tip = P[j]; if (j < len[i]) { tip = [lerp(P[j][0], P[j + 1][0], f), lerp(P[j][1], P[j + 1][1], f)]; ctx.lineTo(tip[0], tip[1]); } ctx.stroke(); left -= len[i]; });
  ctx.restore(); return tip ? [x + tip[0] * s, y + tip[1] * s] : [x, y]; }
function pencil(ctx, x, y, s = 1, rot = .5) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path(ctx, [[0, 0], [-20, -46], [20, -46]]); fillStroke(ctx, '#ffe2b8', 6); rrect(ctx, -20, -210, 40, 164, 4); fillStroke(ctx, FT.gold, 6); rrect(ctx, -20, -244, 40, 36, 8); fillStroke(ctx, '#ff9bb0', 6); ctx.restore(); }
function paper(ctx, x, y, w, h, rot = 0, sc = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -w / 2 + 8, -h / 2 + 12, w, h, 16); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fill(); rrect(ctx, -w / 2, -h / 2, w, h, 16); fillStroke(ctx, '#fffdf5', 8); ctx.restore(); }

// A 0-2.68: hook, ugly doodle vs lines of writing
SHOTS.push(mk(0, 2.68, 'whip', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.08 - lt * .03, r: 0 };
  applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'UGLY DOODLES WIN', 540, 305, 66, FT.gold, -.03, 1);
  paper(ctx, 320, 660, 390, 440, -.04, 1); const tip = doodle(ctx, 'apple', 320, 670, 1.65, .6 + lt * .6, 10); if (lt < .7) pencil(ctx, tip[0], tip[1], .8);
  const w = lt > .88 ? pop(lt, .88) : 0;
  if (w > 0) { paper(ctx, 770, 660, 350, 440, .04, w); for (let i = 0; i < Math.min(6, Math.floor((lt - 1.1) / .16) + 1); i++) if (lt > 1.1) text(ctx, 'apple', 770, 500 + i * 64, 50, '#7b8194', INK, 0); }
  if (lt > 1.9) { ctx.save(); ctx.globalAlpha = 1; const a = pop(lt, 1.9); line(ctx, 770 - 150 * a, 660 - 190 * a, 770 + 150 * a, 660 + 190 * a, 20, FT.red); line(ctx, 770 + 150 * a, 660 - 190 * a, 770 - 150 * a, 660 + 190 * a, 20, FT.red); ctx.restore(); }
  S({ x: 540, y: 1590, s: 640, face: { eyes: 'happy', mouth: 'grin', look: [-.3, -.7], t }, arms: { L: { ik: [-.3, -.88] }, R: [.4, -.1] } });
}));
// B 2.68-4.25: even if you can't draw
SHOTS.push(mk(2.68, 4.25, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 990, z: 1.04 + lt * .06, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cfe8ff'); applyCam(ctx, cam, 1);
  badge(ctx, "CAN'T DRAW? FINE.", 540, 305, 64, FT.yellow, .03, 1);
  paper(ctx, 540, 660, 520, 470, .03 + Math.sin(t * 5) * .012, 1); doodle(ctx, 'cat', 540, 650, 1.9, .3 + lt * 1.1, 10);
  if (lt > .9) text(ctx, 'cat??', 690, 840, 54, FT.red, INK, 0);
  S({ x: 540, y: 1620, s: 640, face: { eyes: 'wide', mouth: 'grin', look: [0, -.8], t }, arms: { L: { ik: [-.34, -.9] }, R: { ik: [.34, -.9] } } });
}));
// C 4.25-6.93: the experiment, simple words
SHOTS.push(mk(4.25, 6.93, 'cut', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 10, y: 1000, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE EXPERIMENT', 540, 305, 62, FT.gold, -.03, 1);
  rrect(ctx, 130, 410, 820, 500, 26); fillStroke(ctx, '#2f4f3f', 9);
  const ws = ['fish', 'sun', 'house', 'apple']; const k = lt > 2.1 ? 3 : Math.min(2, Math.floor(Math.max(0, lt - .3) / .55));
  const at = k === 3 ? 2.1 : .3 + k * .55; text(ctx, ws[k], 540, 660, 170 * (.8 + .2 * pop(lt, at, .18)), '#fff', INK, 0);
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st]) => S(Object.assign({}, st, { x, y: 1560, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [0, -.8] }, arms: { L: [.3, -.1], R: [.3, -.1] } })));
}));
// D 6.93-8.85: some words they wrote again and again
SHOTS.push(mk(6.93, 8.85, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.04 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe9e9'); applyCam(ctx, cam, 1);
  badge(ctx, 'WRITE IT', 540, 305, 68, '#ffd0d0', -.03, 1);
  paper(ctx, 540, 660, 640, 520, 0, 1);
  const n = Math.min(12, 1 + Math.floor(lt / .13)); for (let i = 0; i < n; i++) text(ctx, 'fish', 400 + (i % 2) * 280, 460 + Math.floor(i / 2) * 78, 58, '#4a5068', INK, 0);
  const j = n - 1; pencil(ctx, 470 + (j % 2) * 280, 490 + Math.floor(j / 2) * 78 + Math.sin(t * 40) * 5, .75);
  S({ x: 540, y: 1600, s: 600, face: { eyes: 'half', mouth: 'flat', look: [0, -.8] }, arms: { L: [.3, -.1], R: { ik: [.24, -.7] } } });
}));
// E 8.85-9.75: some they drew
SHOTS.push(mk(8.85, 9.75, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.05 + lt * .06, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#e6fff0'); applyCam(ctx, cam, 1);
  paper(ctx, 540, 660, 640, 520, 0, 1); const tip = doodle(ctx, 'apple', 540, 670, 2.1, .15 + lt * 1.2, 10); pencil(ctx, tip[0], tip[1], .9);
  badge(ctx, 'DRAW IT', 540, 305, 68, '#b7f7c8', .03, 1);
  S(Object.assign({}, STUDENT2, { x: 540, y: 1600, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [0, -.8] }, arms: { L: [.3, -.1], R: { ik: [.24, -.7] } } }));
}));
// F 9.75-10.95: memory test
SHOTS.push(mk(9.75, 10.95, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 990, z: 1.04 + lt * .06, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#6C4CF5'); applyCam(ctx, cam, 1);
  badge(ctx, 'MEMORY TEST', 540, 305, 70, FT.yellow, -.03, pop(lt, .05));
  clock(ctx, 540, 630, 190, 12, lt * 34);
  S({ x: 540, y: 1590, s: 660, face: { eyes: 'wide', mouth: 'o', look: [0, -.8], t }, arms: { L: { ik: [-.2, -.8] }, R: { ik: [.2, -.8] } } });
}));
// G 10.95-14.2: more than twice as many (no made-up percentages: piles only show "more than double")
SHOTS.push(mk(10.95, 14.2, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.02 + lt * .025, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'WORDS REMEMBERED', 540, 285, 58, FT.gold, -.03, 1);
  const base = 1130, a = easeOut(clamp((lt - .25) / .6)), b = easeOut(clamp((lt - .95) / .7));
  [[230 * a, '#ffb4b4', 'WRITTEN', 310], [500 * b, '#b7f7c8', 'DRAWN', 770]].forEach(([h, col, lab, x]) => { rrect(ctx, x - 140, base - h, 280, Math.max(h, 1), 18); fillStroke(ctx, col, 8); text(ctx, lab, x, base + 52, 50, '#fff', INK, 0); });
  line(ctx, 120, base, 960, base, 8, '#fff');
  if (a > .9) text(ctx, 'fish', 310, base - 115, 70, INK, INK, 0);
  if (b > .5) doodle(ctx, 'apple', 770, base - 130, .9, 1, 12); if (b > .95) doodle(ctx, 'sun', 770, base - 360, .9, 1, 12);
  const m = 1 + clamp((lt - .95) / .6); if (lt > .95) bigNum(ctx, lt > 1.55 ? '2x+' : m.toFixed(1) + 'x', 310, 610, 190, .8 + .2 * pop(lt, 1.55), FT.yellow);
}));
// H 14.2-16.03: even 4 seconds helped
SHOTS.push(mk(14.2, 16.03, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 990, z: 1.04 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe08a'); applyCam(ctx, cam, 1);
  badge(ctx, 'JUST 4 SECONDS', 540, 305, 66, '#fff', -.03, 1);
  paper(ctx, 340, 700, 420, 460, -.04, 1); const tip = doodle(ctx, 'house', 340, 710, 1.7, .1 + lt * .75, 10); pencil(ctx, tip[0], tip[1], .8);
  const n = Math.min(4, 1 + Math.floor(lt / .38)); bigNum(ctx, n + 's', 780, 680, 250, .85 + .15 * pop(lt, (n - 1) * .38, .15), FT.red);
  S({ x: 560, y: 1610, s: 600, face: { eyes: 'happy', mouth: 'o', look: [-.4, -.7], t }, arms: { L: { ik: [-.26, -.74] }, R: [.4, -.1] } });
}));
// I 16.03-20.35: idea + picture + movement saved together
SHOTS.push(mk(16.03, 20.35, 'whip', (ctx, lt, t) => {
  const z2 = lt > 3.35 ? .06 * pop(lt, 3.35) : 0; const cam = { x: 540, y: 960, z: 1.0 + lt * .02 + z2, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'WHY IT WORKS', 540, 305, 62, FT.yellow, -.03, 1);
  const j = easeOut(clamp((lt - 3.45) / .35)), items = [[230, 1.6, 'IDEA'], [540, 2.4, 'PICTURE'], [850, 3.3, 'MOVEMENT']];
  items.forEach(([x0, at, lab], i) => { const a = pop(lt, at); if (lt < at) return; const x = lerp(x0, 540 + (i - 1) * 255, j), y = 620; ctx.save(); ctx.translate(x, y); ctx.scale(a, a);
    rrect(ctx, -125, -150, 250, 300, 26); fillStroke(ctx, '#fff', 8); text(ctx, lab, 0, 112, 38, INK, INK, 0);
    if (i === 0) text(ctx, 'apple', 0, -30, 72, FT.purple, INK, 0); if (i === 1) doodle(ctx, 'apple', 0, -26, .95, 1, 12);
    if (i === 2) { const q = Math.sin(t * 12) * 26; line(ctx, -60, 50, 60, 50, 7, '#c9c4dd'); pencil(ctx, -20 + q, 44, .62); } ctx.restore(); });
  if (j > 0) { const p = .5 + .5 * Math.sin(t * 9); rrect(ctx, 130, 440, 820, 360, 40); ctx.lineWidth = 14 + p * 6; ctx.strokeStyle = FT.green; ctx.globalAlpha = j; ctx.stroke(); ctx.globalAlpha = 1; badge(ctx, 'SAVED', 540, 850, 62, '#b7f7c8', -.04, pop(lt, 3.6)); }
  S({ x: 540, y: 1600, s: 580, face: { eyes: lt > 3.4 ? 'happy' : 'normal', mouth: lt > 3.4 ? 'grin' : 'smile', look: [clamp((lt - 1.6) / 1.7) * 1.2 - .6, -.8], t }, arms: { L: [.4, -.1], R: [.4, -.1] } });
}));
// J 20.35-21.82: punch line
SHOTS.push(mk(20.35, 21.82, 'cut', (ctx, lt, t) => {
  const sh = lt < .25 ? Math.sin(lt * 90) * 20 * (1 - lt / .25) : 0; const cam = { x: 540 + sh, y: 960, z: 1.04 + lt * .02, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#16161c');
  badge(ctx, 'BAD ART.', 540, 590, 124, '#ffb4b4', -.04, backOut(clamp(lt / .2)));
  if (lt > .72) badge(ctx, 'GREAT MEMORY.', 540, 890, 96, '#b7f7c8', .04, pop(lt, .72));
}));
// K 21.82-24.6: doodle on your flash cards, then quiz yourself (flip)
SHOTS.push(mk(21.82, 24.6, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  const quiz = lt > 1.7; badge(ctx, quiz ? 'QUIZ YOURSELF' : 'DOODLE ON YOUR CARDS', 540, 305, quiz ? 66 : 56, FT.gold, -.03, 1);
  const f = quiz ? easeOut(clamp((lt - 2.1) / .3)) : 0; const back = !quiz || f > .5; const sx = quiz ? Math.max(.03, Math.abs(Math.cos(f * Math.PI))) : 1;
  ctx.save(); ctx.translate(540, 670); ctx.scale(sx, 1); paper(ctx, 0, 0, 680, 500, 0, 1);
  if (back) { const tip = doodle(ctx, 'apple', 0, 75, 1.4, quiz ? 1 : .1 + lt * .85, 10); if (!quiz && lt < 1.1) pencil(ctx, tip[0], tip[1], .7, .9); text(ctx, 'manzana = apple', 0, -180, 58, INK, INK, 0); }
  else { text(ctx, 'manzana', 0, -40, 110, FT.purple, INK, 0); text(ctx, '= ?', 0, 100, 100, INK, INK, 0); }
  ctx.restore();
  S({ x: 540, y: 1600, s: 620, face: { eyes: f > .5 || !quiz ? 'happy' : 'normal', mouth: f > .5 ? 'grin' : quiz ? 'flat' : 'smile', look: [0, -.8], t }, arms: { L: { ik: [-.32, -.8] }, R: { ik: [.32, -.8] } } });
}));
// L 24.6-28.1: send to the friend who only draws stick figures
SHOTS.push(mk(24.6, 28.1, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8);
  text(ctx, 'send this to the friend who', 540, 385, 56, INK, INK, 0); text(ctx, 'only draws stick figures', 540, 490, 64, FT.purple, INK, 0);
  S({ x: 300, y: 1600, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [.6, 0] }, arms: { L: [.3, -.1], R: [1.4, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 790, y: 1600, s: 600, face: { eyes: lt > 1.4 ? 'wide' : 'normal', mouth: lt > 1.4 ? 'o' : 'smile', look: [-.6, 0], t } }));
  if (lt > 1.4) text(ctx, '...hey!', 800, 960, 72, '#fff', INK, 12);
  phone(ctx, 545, 960, 150, .1 + Math.sin(t * 4) * .05, (sw, sh) => { ctx.fillStyle = '#6C4CF5'; ctx.fillRect(0, 0, sw, sh); text(ctx, '⚡', sw / 2, sh / 2, sw * .5, '#fff', INK, 0); });
  if (lt > 1.2) badge(ctx, 'Follow @flash_them_cards', 540, 1520, 50, FT.gold, .02, pop(lt, 1.2));
}));
