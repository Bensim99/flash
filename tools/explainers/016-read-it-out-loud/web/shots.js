// Flashyah explainer 016: "Four ways to read your notes. Only one wins." (production effect, Forrin & MacLeod 2018)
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



const TALK = t => Math.sin(t * 26) > 0 ? 'o' : 'grin';
// sound waves going out from (x, y) towards dir
function waves(ctx, x, y, dir, t, col, n = 3, s = 1) { for (let i = 0; i < n; i++) { const p = (t * 1.6 + i / n) % 1, r = (40 + p * 150) * s; ctx.save(); ctx.globalAlpha = 1 - p; ctx.beginPath(); ctx.arc(x, y, r, dir - .6, dir + .6); ctx.lineCap = 'round'; ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); } }
function headphones(ctx, x, y, s, col = FT.purple) { ctx.save(); ctx.translate(x, y - .69 * s); ctx.beginPath(); ctx.arc(0, 0, .215 * s, Math.PI * 1.02, Math.PI * 1.98); ctx.lineWidth = .062 * s; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = .036 * s; ctx.strokeStyle = col; ctx.stroke();
  for (const d of [-1, 1]) { rrect(ctx, d * .21 * s - .045 * s, -.06 * s, .09 * s, .16 * s, .04 * s); fillStroke(ctx, col, 7); } ctx.restore(); }
function wordCard(ctx, x, y, w, str, bg = '#fff', rot = 0, sc = 1) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); rrect(ctx, -w / 2 + 6, -56, w, 124, 18); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fill(); rrect(ctx, -w / 2, -62, w, 124, 18); fillStroke(ctx, bg, 8); text(ctx, str, 0, 2, 64, INK, INK, 0); ctx.restore(); }
function recorder(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -190, -115, 380, 230, 26); fillStroke(ctx, '#ff9bb0', 8); rrect(ctx, -150, -80, 300, 115, 16); fillStroke(ctx, '#fff', 6);
  for (const d of [-1, 1]) { ctx.save(); ctx.translate(d * 78, -22); ctx.rotate(t * 5); circle(ctx, 0, 0, 40); fillStroke(ctx, '#333a4a', 6); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU; line(ctx, 0, 0, Math.cos(a) * 30, Math.sin(a) * 30, 7, '#fff'); } ctx.restore(); }
  circle(ctx, -110, 76, 16); fillStroke(ctx, FT.red, 5); text(ctx, 'MY VOICE', 40, 78, 40, INK, INK, 0); ctx.restore(); }
function tile(ctx, x, y, n, label, bg, sc, dim = 0) { if (sc <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rrect(ctx, -195, -100, 390, 200, 26); fillStroke(ctx, bg, 8); text(ctx, '' + n, 0, -30, 92, INK, INK, 0); text(ctx, label, 0, 52, 46, INK, INK, 0); if (dim > 0) { rrect(ctx, -195, -100, 390, 200, 26); ctx.fillStyle = `rgba(30,27,75,${.62 * dim})`; ctx.fill(); } ctx.restore(); }
function bar(ctx, x, base, w, h, col, str, label) { rrect(ctx, x - w / 2, base - h, w, h, 16); fillStroke(ctx, col, 8); bigNum(ctx, str, x, base - h - 85, 130, 1, col); badge(ctx, label, x, base + 62, 44, '#fff', 0, 1); }
const WAY = [['silently', '#dfe2ea'], ['their voice', '#bfe0ff'], ['your recording', '#ffc4d0'], ['out loud', '#ffe14d']];
function way(ctx, n, str) { badge(ctx, n + '. ' + str, 540, 315, 66, WAY[n - 1][1], n % 2 ? -.03 : .03, 1); }

// A hook: four ways, slammed in
SHOTS.push(mk(0, 1.38, 'cut', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.08 - lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'ONLY ONE WINS', 540, 330, 78, FT.gold, -.03, 1);
  WAY.forEach((w, i) => tile(ctx, i % 2 ? 755 : 325, i < 2 ? 555 : 790, i + 1, w[0], w[1], i === 0 ? 1 : .8 + .2 * pop(lt, .1 + i * .16)));
  S({ x: 540, y: 1650, s: 620, face: { eyes: 'wide', mouth: 'o', look: [Math.sin(t * 9) * .8, -.8], t }, arms: { L: [.5, -.2], R: [.5, -.2] } });
}));
SHOTS.push(mk(1.38, 2.48, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.1 + lt * .08, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'ONLY ONE WINS', 540, 340, 74, FT.gold, -.03, 1); const spin = Math.floor(lt / .11) % 4;
  WAY.forEach((w, i) => tile(ctx, i % 2 ? 755 : 325, i < 2 ? 555 : 790, i + 1, w[0], w[1], spin === i ? 1.06 : 1, spin === i ? 0 : 1));
  S({ x: 540, y: 1650, s: 620, face: { eyes: 'wide', mouth: 'flat', look: [spin % 2 ? .8 : -.8, -.8], t }, arms: { L: { ik: [-.1, -.5] }, R: { ik: [.1, -.5] } } });
}));
// C experiment
SHOTS.push(mk(2.48, 5.1, 'whip', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 8, y: 1000, z: 1.02 + lt * .035, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE EXPERIMENT', 540, 315, 64, FT.gold, -.03, 1);
  ['river', 'candle', 'monkey', 'pocket'].forEach((w, i) => wordCard(ctx, i % 2 ? 750 : 330, i < 2 ? 560 : 760, 350, w, ['#ffb4b4', '#b7f7c8', '#bfe0ff', '#ffe14d'][i], (i % 2 ? .03 : -.03), pop(lt, .7 + i * .3)));
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st], i) => S(Object.assign({}, st, { x, y: 1620, s: 560, hairCol: ['#3b2417', '#a3541f', '#16161c'][i], face: { eyes: 'normal', mouth: 'smile', look: [(1 - i) * .3, -.8], t } })));
}));
// D silently
SHOTS.push(mk(5.1, 6.62, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.04 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#b9c0d0'); applyCam(ctx, cam, 1);
  way(ctx, 1, 'SILENTLY'); wordCard(ctx, 540, 640, 480, 'candle', '#fff', Math.sin(t * 2) * .02, 1.25);
  if (lt > .7) text(ctx, '...', 800, 1000, 150, '#fff', INK, 16);
  S({ x: 540, y: 1600, s: 610, face: { eyes: 'half', mouth: 'flat', look: [Math.sin(t * 5) * .5, -.8], t }, arms: { L: [.2, -.1], R: [.2, -.1] } });
}));
// E someone else's voice
SHOTS.push(mk(6.62, 8.53, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cfe8ff'); applyCam(ctx, cam, 1);
  way(ctx, 2, "THEIR VOICE"); wordCard(ctx, 400, 640, 400, 'river', '#fff', -.03, pop(lt, .15));
  waves(ctx, 340, 1185, 0, t, FT.blue, 3, 1.15);
  S(Object.assign({}, STUDENT3, { x: 270, y: 1600, s: 600, hairCol: '#a3541f', face: { eyes: 'happy', mouth: TALK(t), look: [.7, 0], t } }));
  S({ x: 800, y: 1600, s: 600, face: { eyes: 'normal', mouth: 'smile', look: [-.7, 0], t } }); headphones(ctx, 800, 1600, 600, FT.blue);
}));
// F own recording
SHOTS.push(mk(8.53, 10.7, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe0e8'); applyCam(ctx, cam, 1);
  way(ctx, 3, 'YOUR RECORDING'); recorder(ctx, 540, 640, 1.35 * (1 + .02 * Math.sin(t * 18)), t);
  waves(ctx, 270, 660, Math.PI, t, '#ff6f91', 3, .8); waves(ctx, 810, 660, 0, t, '#ff6f91', 3, .8);
  S({ x: 540, y: 1600, s: 610, face: { eyes: lt > 1.3 ? 'wide' : 'normal', mouth: lt > 1.3 ? 'o' : 'flat', look: [0, -.8], t }, arms: { L: { ik: [-.2, -.6] }, R: { ik: [.2, -.6] } } }); headphones(ctx, 540, 1600, 610, FT.purple);
  if (lt > 1.45) text(ctx, "that's me?!", 815, 1000, 56, '#fff', INK, 12);
}));
// G out loud
SHOTS.push(mk(10.7, 11.92, 'whip', (ctx, lt, t) => {
  const cam = { x: 540 + Math.sin(t * 40) * 3, y: 1000, z: 1.05 + lt * .09, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd84d'); applyCam(ctx, cam, 1);
  way(ctx, 4, 'OUT LOUD'); const q = 1.15 + .35 * pop(lt, .4); wordCard(ctx, 540, 660, 460, 'MONKEY!', '#fff', -.04, q);
  waves(ctx, 640, 1190, 0, t, FT.red, 3, 1.2); waves(ctx, 440, 1190, Math.PI, t, FT.red, 3, 1.2);
  S({ x: 540, y: 1600, s: 620, face: { eyes: 'happy', mouth: TALK(t), look: [0, -.4], t }, arms: { L: [.8, -.2], R: [.8, -.2] } });
}));
// H silent 65
SHOTS.push(mk(11.92, 14.12, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.02 + lt * .025, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'WORDS REMEMBERED', 540, 315, 62, FT.gold, -.03, 1); const p = easeOut(clamp((lt - .1) / 1.35)); line(ctx, 120, 1090, 960, 1090, 10, '#fff');
  bar(ctx, 320, 1085, 270, 6 + 65 * 6 * p, '#c3c8d6', Math.round(65 * p) + '%', 'silent'); bigNum(ctx, '?', 760, 860, 260, 1 + .05 * Math.sin(t * 9), FT.yellow);
}));
// I out loud 77
SHOTS.push(mk(14.12, 15.74, 'cut', (ctx, lt, t) => {
  const sh = lt > .95 && lt < 1.2 ? Math.sin(lt * 90) * 12 : 0; const cam = { x: 540 + sh, y: 960, z: 1.07 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'WORDS REMEMBERED', 540, 315, 62, FT.gold, -.03, 1); const p = easeOut(clamp((lt - .1) / .95)); line(ctx, 120, 1090, 960, 1090, 10, '#fff');
  bar(ctx, 320, 1085, 270, 6 + 65 * 6, '#c3c8d6', '65%', 'silent'); bar(ctx, 760, 1085, 270, 6 + 77 * 6 * p, FT.yellow, Math.round(77 * p) + '%', 'out loud');
  if (lt > 1) star5(ctx, 930, 470, 48 * pop(lt, 1), t);
}));
// J1 you say it
SHOTS.push(mk(15.74, 18.0, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.04 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#d8f5e2'); applyCam(ctx, cam, 1);
  badge(ctx, lt > 1.5 ? '1. YOU SAY IT' : 'WHY IT STICKS', 540, 315, 68, FT.gold, -.03, 1);
  bubble(ctx, 540, 640, 640, 330, 620, 1010); text(ctx, 'monkey', 540, 640, 110, FT.purple, INK, 0);
  S({ x: 540, y: 1600, s: 620, face: { eyes: 'normal', mouth: lt > 1.4 ? TALK(t) : 'smile', look: [.2, -.7], t }, arms: { L: [.3, -.1], R: { ik: [.28, -.85] } } });
}));
// J2 you hear yourself: the sound loops back to the ear
SHOTS.push(mk(18.0, 19.5, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.1 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, '2. YOU HEAR IT', 540, 350, 68, '#fff', .03, 1);
  for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { const p = (t * 1.1 + i / 3) % 1, a = Math.PI / 2 - p * Math.PI * 1.05; const x = 540 + d * (150 + Math.cos(a) * 210), y = 960 - Math.sin(a) * -210; ctx.save(); ctx.globalAlpha = Math.sin(p * Math.PI); text(ctx, '\u266A', x, y, 150, FT.yellow, INK, 14); ctx.restore(); }
  wordCard(ctx, 540, 610, 460, 'monkey', '#fff', -.03, 1.1 + .04 * Math.sin(t * 16));
  S({ x: 540, y: 1600, s: 620, face: { eyes: 'happy', mouth: TALK(t), look: [0, 0], t }, arms: { L: { ik: [-.24, -.72] }, R: { ik: [.24, -.72] } } });
}));
// K punch line
SHOTS.push(mk(19.5, 20.8, 'cut', (ctx, lt, t) => {
  const n = lt > .82 ? lt - .82 : lt > .42 ? lt - .42 : lt; const sh = n < .18 ? Math.sin(n * 90) * 18 * (1 - n / .18) : 0; const cam = { x: 540 + sh, y: 900, z: 1.04 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#16161c');
  badge(ctx, 'SAY IT.', 540, 500, 120, '#ffb4b4', -.04, .5 + .5 * backOut(clamp(lt / .15))); if (lt > .42) badge(ctx, 'HEAR IT.', 540, 750, 120, '#bfe0ff', .03, pop(lt, .42, .16)); if (lt > .82) badge(ctx, 'KEEP IT.', 540, 1000, 128, FT.yellow, -.03, pop(lt, .82, .16));
}));
// L1 flip
SHOTS.push(mk(20.8, 22.16, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'FLIP YOUR CARD', 540, 315, 66, FT.gold, -.03, 1); flashCard(ctx, 540, 650, 640, 440, Math.sin(t * 2) * .015, easeInOut(clamp((lt - .85) / .4)), 'Which planet is closest to the Sun?', 'Mercury');
  S({ x: 540, y: 1610, s: 600, face: { eyes: 'normal', mouth: 'flat', look: [.1, -.8], t }, arms: { L: [.4, -.1], R: { ik: [.1, -.62] } } });
}));
// L2 say the answer
SHOTS.push(mk(22.16, 23.66, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.09 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'SAY IT OUT LOUD', 540, 345, 66, FT.yellow, .03, 1); flashCard(ctx, 540, 670, 640, 440, -.02, 1, 'Which planet is closest to the Sun?', 'Mercury');
  waves(ctx, 640, 1185, 0, t, FT.red, 3, 1.1); waves(ctx, 440, 1185, Math.PI, t, FT.red, 3, 1.1);
  S({ x: 540, y: 1600, s: 610, face: { eyes: 'happy', mouth: TALK(t), look: [0, -.4], t }, arms: { L: [.8, -.2], R: [.8, -.2] } });
}));
// M send to a friend
SHOTS.push(mk(23.66, 27.3, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, 'send this to the friend who', 540, 385, 54, INK, INK, 0); text(ctx, 'studies in total silence', 540, 490, 66, FT.purple, INK, 0);
  const loud = lt > 1.6; if (loud) { waves(ctx, 375, 1190, 0, t, FT.red, 3, .8); wordCard(ctx, 300, 800, 390, 'MERCURY!', FT.yellow, -.05, pop(lt, 1.6)); }
  S({ x: 290, y: 1600, s: 600, face: { eyes: 'happy', mouth: loud ? TALK(t) : 'grin', look: [.6, 0], t }, arms: { L: [.3, -.1], R: [.5, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 790, y: 1600, s: 600, hairCol: '#a3541f', face: { eyes: loud ? 'wide' : 'half', mouth: loud ? 'o' : 'flat', look: loud ? [-.7, 0] : [0, .8], t } }));
  if (!loud) text(ctx, 'shhh...', 790, 930, 64, '#fff', INK, 12);
  if (lt > 1.1) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.1));
}));
