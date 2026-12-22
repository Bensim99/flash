// Flash Them explainer 014: "There's one test you want to fail." (pretesting effect, Richland, Kornell & Kao 2009)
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

// A 0-1.6: hook, a proud F
SHOTS.push(mk(0, 1.6, 'whip', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.1 - lt * .05, r: 0 };
  applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'FAIL IT FIRST', 540, 310, 78, FT.gold, -.03, 1);
  testSheet(ctx, 540, 660, 500, 500, -.03 + Math.sin(t * 6) * .012, 1 + lt * 5);
  const a = lt < .95 ? .92 : 1 + .18 * (1 - clamp((lt - .95) / .3)); bigNum(ctx, 'F', 790, 500, 250, a, FT.red);
  S({ x: 540, y: 1600, s: 640, face: { eyes: 'happy', mouth: 'grin', look: [0, -.5], t }, arms: { L: { ik: [-.36, -.9] }, R: { ik: [.36, -.9] } } });
}));
// B 1.6-3.32: the one before you study
SHOTS.push(mk(1.6, 3.32, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 990, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cfe8ff'); applyCam(ctx, cam, 1);
  badge(ctx, 'BEFORE YOU STUDY', 540, 305, 62, FT.yellow, .03, 1);
  ctx.save(); ctx.translate(290, 650); const a = .85 + .15 * pop(lt, .2); ctx.scale(a, a); testSheet(ctx, 0, 0, 330, 380, -.04, 0); ctx.restore(); text(ctx, '1', 170, 470, 100, FT.red, INK, 10);
  if (lt > .5) { const q = pop(lt, .5); line(ctx, 480, 650, 480 + 110 * q, 650, 18, INK); path(ctx, [[580 + 20 * q, 612], [640, 650], [580 + 20 * q, 688]]); fillStroke(ctx, INK, 4); }
  if (lt > 1.1) { openBook(ctx, 810, 620, .62 * pop(lt, 1.1)); text(ctx, '2', 720, 470, 100, FT.purple, INK, 10); }
  S({ x: 540, y: 1600, s: 620, face: { eyes: 'wide', mouth: 'o', look: [lt > 1.1 ? .7 : -.7, -.7], t }, arms: { L: { ik: [-.34, -.74] }, R: [.4, -.1] } });
}));
// C 3.32-5.6: something new to read
SHOTS.push(mk(3.32, 5.6, 'cut', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 10, y: 1000, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE EXPERIMENT', 540, 305, 62, FT.gold, -.03, 1);
  rrect(ctx, 130, 410, 820, 500, 26); fillStroke(ctx, '#2f4f3f', 9); openBook(ctx, 540, 610, 1.05 * (.7 + .3 * pop(lt, .15)), clamp((lt - 1.2) / .5));
  if (lt > 1.5) badge(ctx, 'NEW!', 830, 480, 58, FT.yellow, .12, pop(lt, 1.5));
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st]) => S(Object.assign({}, st, { x, y: 1560, s: 500, face: { eyes: 'normal', mouth: 'smile', look: [0, -.8] }, arms: { L: [.3, -.1], R: [.3, -.1] } })));
}));
// D 5.6-7.66: one group just read for 10 minutes
SHOTS.push(mk(5.6, 7.66, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe9e9'); applyCam(ctx, cam, 1);
  badge(ctx, 'JUST READ', 540, 305, 68, '#ffd0d0', -.03, 1);
  openBook(ctx, 370, 640, .95, (lt * 1.1) % 1); clock(ctx, 800, 590, 130, 12, 10 * easeOut(clamp(lt / 1.7)));
  bigNum(ctx, Math.round(10 * easeOut(clamp((lt - .2) / 1.3))) + ' min', 800, 830, 84, 1, FT.yellow);
  S({ x: 440, y: 1600, s: 600, face: { eyes: 'half', mouth: 'flat', look: [0, -.8] }, arms: { L: { ik: [-.3, -.8] }, R: { ik: [.3, -.8] } } });
}));
// E 7.66-10.32: the other group guessed first, then read
SHOTS.push(mk(7.66, 10.32, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#e6fff0'); applyCam(ctx, cam, 1);
  const rd = lt > 2.0; badge(ctx, rd ? 'THEN READ' : 'GUESS FIRST', 540, 305, 68, '#b7f7c8', .03, 1);
  if (!rd) [250, 540, 830].forEach((x, i) => { const at = .2 + i * .4, a = pop(lt, at); if (a <= 0) return; ctx.save(); ctx.translate(x, 650 + Math.sin(t * 6 + i) * 8); ctx.rotate((i - 1) * .06); ctx.scale(a, a); rrect(ctx, -125, -160, 250, 320, 24); fillStroke(ctx, '#fff', 8); ctx.fillStyle = FT.purple; ctx.fillRect(-121, -140, 242, 40); text(ctx, '?', 0, 40, 180, FT.purple, INK, 0); ctx.restore(); });
  else openBook(ctx, 540, 620, 1.1 * (.8 + .2 * pop(lt, 2.0)), clamp((lt - 2.1) / .5));
  S(Object.assign({}, STUDENT2, { x: 540, y: 1600, s: 600, face: { eyes: rd ? 'happy' : 'wide', mouth: rd ? 'smile' : 'o', look: [rd ? 0 : Math.sin(t * 4) * .8, -.8], t }, arms: { L: [.4, -.1], R: rd ? [.4, -.1] : { ik: [.1, -.62] } } }));
}));
// F 10.32-12.14: guesses almost all wrong
SHOTS.push(mk(10.32, 12.14, 'cut', (ctx, lt, t) => {
  const sh = lt > 1.4 && lt < 1.6 ? Math.sin(lt * 90) * 12 : 0; const cam = { x: 540 + sh, y: 990, z: 1.03 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd0d0'); applyCam(ctx, cam, 1);
  badge(ctx, 'ALMOST ALL WRONG', 540, 305, 62, '#fff', -.03, 1);
  paper(ctx, 540, 665, 780, 520, .01, 1);
  for (let i = 0; i < 20; i++) { const x = 230 + (i % 5) * 155, y = 485 + Math.floor(i / 5) * 120; circle(ctx, x, y, 40); fillStroke(ctx, '#f3f4f8', 5); const a = clamp((lt - .1 - i * .062) / .1); if (i === 13) check(ctx, x, y, .85, a); else cross(ctx, x, y, 24, a, 12); }
  S(Object.assign({}, STUDENT2, { x: 540, y: 1600, s: 600, face: { eyes: 'wide', mouth: 'o', look: [0, -.8], t }, arms: { L: { ik: [-.18, -.8] }, R: { ik: [.18, -.8] } } }));
}));
// G 12.14-16.98: 75% vs 56% on the final test
SHOTS.push(mk(12.14, 16.98, 'whip', (ctx, lt, t) => {
  const z2 = .05 * pop(lt, 3.5); const cam = { x: 540, y: 960, z: 1.0 + lt * .012 + z2, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'FINAL TEST', 540, 300, 62, FT.gold, -.03, 1);
  const base = 1120, a = 75 * easeOut(clamp((lt - 1.5) / 1.1)), b = 56 * easeOut(clamp((lt - 3.55) / .6));
  [[a, '#b7f7c8', 'GUESSED', 310], [b, '#ffb4b4', 'JUST READ', 770]].forEach(([v, col, lab, x], i) => { const h = 7 * v; rrect(ctx, x - 140, base - h, 280, Math.max(h, 1), 18); fillStroke(ctx, col, 8); text(ctx, lab, x, base + 52, 50, '#fff', INK, 0); if (v > .5) bigNum(ctx, Math.round(v) + '%', x, base - h - 85, 120, 1, i ? '#ff8a8a' : FT.yellow); });
  line(ctx, 120, base, 960, base, 8, '#fff');
  if (lt < 1.4) { const q = 1 - easeIn(clamp((lt - 1.15) / .25)); ctx.save(); ctx.globalAlpha = q; testSheet(ctx, 540, 720, 460, 500, -.03 + lt * .03, 0, 'FINAL TEST'); ctx.restore(); }
}));
// H 16.98-18.1: same total time
SHOTS.push(mk(16.98, 18.1, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.04 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe08a'); applyCam(ctx, cam, 1);
  badge(ctx, 'SAME TOTAL TIME', 540, 305, 64, '#fff', -.03, 1);
  const p = easeOut(clamp(lt / .5)); const seg = (y, x0, w, col, lab) => { const W = Math.max(0, Math.min(w, 800 * p - (x0 - 140))); if (W < 4) return; rrect(ctx, x0, y, W, 130, 16); fillStroke(ctx, col, 8); if (W >= w - 2) text(ctx, lab, x0 + w / 2, y + 68, 46, INK, INK, 0); };
  seg(450, 140, 800, '#ffb4b4', 'READ 10 min'); seg(650, 140, 190, FT.gold, 'GUESS'); seg(650, 330, 610, '#b7f7c8', 'READ 8 min');
  S({ x: 330, y: 1600, s: 560, face: { eyes: 'wide', mouth: 'o', look: [.3, -.8], t } }); S(Object.assign({}, STUDENT2, { x: 750, y: 1600, s: 560, face: { eyes: 'happy', mouth: 'grin', look: [-.3, -.8] } }));
}));
// I 18.1-21.08: brain hunts for the answer
SHOTS.push(mk(18.1, 21.08, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 970, z: 1.0 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'ANSWER HUNT', 540, 305, 66, FT.yellow, -.03, 1);
  const found = lt > 2.45, W = ['Mars', 'Venus', 'Jupiter', 'Saturn', 'Earth', 'Uranus'];
  W.forEach((w, i) => { const x = 250 + (i % 3) * 290, y = 560 + Math.floor(i / 3) * 210, hit = found && i === 2; rrect(ctx, x - 130, y - 60, 260, 120, 20); fillStroke(ctx, hit ? '#b7f7c8' : '#fff', hit ? 12 : 7); text(ctx, w, x, y + 3, 54, hit ? '#12833c' : INK, INK, 0); });
  text(ctx, 'biggest planet?', 540, 436, 54, INK, INK, 0);
  const P = [[250, 770], [540, 560], [540, 770], [830, 770], [250, 560], [830, 560]]; const k = clamp(lt / 2.45) * 5, i0 = Math.min(4, Math.floor(k)), f = easeInOut(k - i0); const mx = lerp(P[i0][0], P[i0 + 1][0], f), my = lerp(P[i0][1], P[i0 + 1][1], f);
  line(ctx, mx + 78, my + 78, mx + 150, my + 150, 30, INK); circle(ctx, mx, my, 108); ctx.lineWidth = 20; ctx.strokeStyle = FT.purple; ctx.stroke();
  S({ x: 540, y: 1610, s: 560, face: { eyes: found ? 'happy' : 'normal', mouth: found ? 'grin' : 'flat', look: [(mx - 540) / 300, -.8], t }, arms: { L: [.4, -.1], R: found ? { ik: [.34, -.86] } : [.4, -.1] } });
}));
// J 21.08-22.45: punch line
SHOTS.push(mk(21.08, 22.45, 'cut', (ctx, lt, t) => {
  const sh = lt < .25 ? Math.sin(lt * 90) * 20 * (1 - lt / .25) : 0; const cam = { x: 540 + sh, y: 960, z: 1.04 + lt * .02, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#16161c');
  badge(ctx, 'GUESS WRONG.', 540, 590, 100, '#ffb4b4', -.04, backOut(clamp(lt / .2)));
  if (lt > .66) badge(ctx, 'REMEMBER RIGHT.', 540, 890, 86, '#b7f7c8', .04, pop(lt, .66));
}));
// K 22.45-26.45: flash cards before the chapter, then check
SHOTS.push(mk(22.45, 26.45, 'whip', (ctx, lt, t) => {
  const z2 = .05 * pop(lt, 2.7); const cam = { x: 540, y: 1000, z: 1.02 + lt * .015 + z2, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  const ck = lt > 2.7; badge(ctx, ck ? 'THEN CHECK' : 'CARDS BEFORE CHAPTER', 540, 305, ck ? 66 : 54, FT.gold, -.03, 1);
  flashCard(ctx, 540, 650, 640, 440, Math.sin(t * 2) * .015, easeInOut(clamp((lt - 2.75) / .4)), 'Biggest planet?', 'Jupiter');
  if (lt > .9 && !ck) badge(ctx, 'Saturn?', 780, 880, 54, '#fff', .06, pop(lt, .9));
  if (lt > 3.2) check(ctx, 830, 800, 2.2, pop(lt, 3.2));
  if (lt > 1.4 && !ck) { ctx.save(); ctx.translate(210, 900); const a = pop(lt, 1.4); ctx.scale(a, a); book(ctx, 0, 0, 250, 90, FT.blue, -.05, 'later'); ctx.restore(); }
  S({ x: 540, y: 1610, s: 600, face: { eyes: ck ? 'happy' : 'normal', mouth: ck ? 'grin' : 'flat', look: [.1, -.8], t }, arms: { L: [.4, -.1], R: ck ? { ik: [.34, -.86] } : { ik: [.1, -.62] } } });
}));
// L 26.45-30: send to the friend who hates being wrong
SHOTS.push(mk(26.45, 30, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8);
  text(ctx, 'send this to the friend who', 540, 385, 56, INK, INK, 0); text(ctx, 'hates being wrong', 540, 490, 74, FT.purple, INK, 0);
  S({ x: 300, y: 1600, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [.6, 0] }, arms: { L: [.3, -.1], R: [1.4, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 790, y: 1600, s: 600, face: { eyes: lt > 1.4 ? 'wide' : 'half', mouth: lt > 1.4 ? 'o' : 'flat', look: [-.6, 0], t } }));
  if (lt > 1.4) text(ctx, 'I am NOT!', 810, 930, 54, '#fff', INK, 12);
  phone(ctx, 545, 960, 150, .1 + Math.sin(t * 4) * .05, (sw, sh) => { ctx.fillStyle = '#6C4CF5'; ctx.fillRect(0, 0, sw, sh); text(ctx, '⚡', sw / 2, sh / 2, sw * .5, '#fff', INK, 0); });
  if (lt > 1.2) badge(ctx, 'Follow @flash_them_cards', 540, 1520, 50, FT.gold, .02, pop(lt, 1.2));
}));
