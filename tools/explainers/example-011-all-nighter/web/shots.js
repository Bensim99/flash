// Flash Them explainer: "All-nighter before your test? Bad news." (sleep and memory, Yoo & Walker 2007)
const C = (base, extra) => Object.assign({}, base, extra);
const handheld = (t, a = 4) => shake(t * .35, a, 1, 2);
const kid = (o) => { drawStick(ctx_, o); };
let ctx_ = null;
function S(o) { const st = Object.assign({}, STUDENT, o); drawStick(CTX, st); if (st.hairOn !== false) hair(CTX, st.x, st.y, st.s, st.hairCol); }
let CTX = null;
const SHOTS = [];
function mk(start, end, tr, fn) { return { start, end, tr, draw(ctx, lt, t) { CTX = ctx; fn(ctx, lt, t); } }; }


function lying(ctx, x, y, s, rotA, face) { ctx.save(); ctx.translate(x, y); ctx.rotate(rotA); S({ x: 0, y: 0, s, shadow: false, face, arms: { L: [.3, -.1], R: [.3, -.1] } }); ctx.restore(); }
function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const p = (t * .8 + i / 3) % 1; text(ctx, 'z', x + p * 120 + i * 10, y - p * 180, 50 + p * 40, '#fff', INK, 8); } }
function brainShape(ctx, x, y, s, glow) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-300, 40); ctx.bezierCurveTo(-330, -180, -120, -300, 20, -250); ctx.bezierCurveTo(200, -320, 360, -150, 320, 20); ctx.bezierCurveTo(340, 160, 200, 230, 60, 190); ctx.bezierCurveTo(-60, 250, -300, 220, -300, 40); ctx.closePath(); fillStroke(ctx, '#ffb3c7', 10);
  for (const [a, b, c, d] of [[-220, -60, -80, -140], [-60, 20, 80, -110], [100, -40, 240, -120], [-200, 100, -40, 60], [60, 80, 220, 120]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 70, c, d); ctx.lineWidth = 8; ctx.strokeStyle = '#d9708f'; ctx.stroke(); }
  // hippocampus spot
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(20, 90, 4, 20, 90, 140); g.addColorStop(0, `rgba(255,214,10,${.9 * glow})`); g.addColorStop(1, 'rgba(255,214,10,0)'); ctx.fillStyle = g; ctx.fillRect(-160, -60, 360, 300); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-20, 60); ctx.bezierCurveTo(40, 40, 80, 90, 50, 130); ctx.bezierCurveTo(30, 160, -10, 140, 10, 110); fillStroke(ctx, mix('#9aa3b5', FT.yellow, glow), 7);
  ctx.restore(); }
function saveBtn(ctx, x, y, w, on, label = 'SAVE') { rrect(ctx, x - w / 2, y - 60 + 10, w, 120, 26); ctx.fillStyle = INK; ctx.fill(); rrect(ctx, x - w / 2, y - 60, w, 120, 26); fillStroke(ctx, mix('#c9ced8', FT.green, on), 8); text(ctx, label, x, y, 64, on > .5 ? '#fff' : '#7a8190', INK, on > .5 ? 8 : 0); }
function bars2(ctx, lt) { const base = 1180, X = [330, 750];
  const a = 100 * easeOut(clamp((lt - .2) / .8)), b = 81 * easeOut(clamp((lt - .5) / .9));
  [[a, '#b7f7c8', 'SLEPT', FT.green], [b, '#ffb4b4', 'NO SLEEP', FT.red]].forEach(([v, col, lab, dk], i) => { const h = 6.2 * v; rrect(ctx, X[i] - 140, base - h, 280, Math.max(h, 1), 18); fillStroke(ctx, col, 8); text(ctx, lab, X[i], base + 60, 48, INK, INK, 0); });
  line(ctx, 120, base, 960, base, 8); }

// A 0-2.15: hook, 3 AM all-nighter
SHOTS.push(mk(0, 2.15, 'whip', (ctx, lt, t) => {
  const hh = handheld(t, 3); const cam = { x: 540 + hh[0], y: 1000 + hh[1], z: 1.12 - lt * .05, r: 0 };
  applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', .9); windowNight(ctx, 110, 330, 360, 400, t); clock(ctx, 820, 480, 140, 3, kf(lt, [[0, 0], [2.1, 12]]));
  applyCam(ctx, cam, 1); lamp(ctx, 120, 1010, 1.1, 1); desk(ctx, 540, 1330, 920);
  for (let i = 0; i < 4; i++) book(ctx, 820, 1300 - i * 46, 200, 44, ['#e0392f', '#2f63c9', '#3fa35b', '#f2b52a'][i], (i % 2 ? .04 : -.03));
  S({ x: 500, y: 1580, s: 760, face: { eyes: lt > 1.35 ? 'spiral' : 'half', mouth: lt > 1.35 ? 'o' : 'flat', look: [0, .6], t }, arms: { L: { ik: [-.16, -.42] }, R: { ik: [.16, -.42] } } });
  openBook(ctx, 500, 1250, .95, (lt * 1.5) % 1, t, .7);
  badge(ctx, 'ALL-NIGHTERS BACKFIRE', 540, 290, 62, FT.gold, -.03, 1);
  bigNum(ctx, '3 AM', 300, 700, 150, .85 + .15 * backOut(clamp(lt / .3)));
  if (lt > 1.35) { burst(ctx, 540, 860, 120 * backOut(clamp((lt - 1.35) / .2)), 11, FT.red); text(ctx, 'BAD NEWS', 540, 862, 46, '#fff', INK, 10); }
}));
// B 2.15-4.65: a tired brain can't save
SHOTS.push(mk(2.15, 4.65, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.02 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); ctx.fillStyle = '#3b3f73'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  bubble(ctx, 560, 560, 760, 520, 470, 1010);
  rrect(ctx, 290, 470, 540, 70, 20); fillStroke(ctx, '#e9ecf3', 7); const p = Math.min(.42, lt * .5) + (lt > 1.2 ? Math.sin(t * 30) * .01 : 0); rrect(ctx, 296, 476, 528 * p, 58, 16); ctx.fillStyle = FT.green; ctx.fill();
  text(ctx, 'SAVING…', 560, 410, 56, INK, INK, 0); text(ctx, Math.round(p * 100) + '%', 560, 640, 54, INK, INK, 0);
  if (lt > 1.3) { const a = backOut(clamp((lt - 1.3) / .2)); burst(ctx, 820, 380, 110 * a, 11, FT.red); text(ctx, 'FAILED', 820, 382, 40 * a, '#fff', INK, 8); }
  S({ x: 440, y: 1820, s: 700, face: { eyes: 'half', mouth: 'frown', look: [.6, -.6] }, arms: { L: [.3, -.1], R: { ik: [.12, -.8] } } });
  sweat(ctx, 600, 1180, 1.1, 1);
}));
// C 4.65-7.0: the experiment, awake all night
SHOTS.push(mk(4.65, 7.0, 'cut', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 12, y: 1000, z: 1.03 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#cfe8ff', '#9fb6cc', .75); windowNight(ctx, 380, 520, 320, 300, t);
  applyCam(ctx, cam, 1); badge(ctx, 'THE EXPERIMENT', 540, 290, 64, FT.gold, -.03, 1);
  const hrs = Math.floor(kf(lt, [[.2, 22], [2.2, 30]])); bigNum(ctx, (hrs % 12 || 12) + (hrs % 24 < 12 ? ' AM' : ' PM'), 540, 470, 120, 1, FT.yellow);
  [[230, STUDENT], [540, STUDENT2], [850, STUDENT3]].forEach(([x, st], i) => S(Object.assign({}, st, { x, y: 1500, s: 520, face: { eyes: ((t * 1.2 + i) % 2) < .9 ? 'half' : 'squint', mouth: 'flat', look: [0, 0] }, arms: { L: [.3, -.1], R: [.3, -.1] } })));
  if (lt > 1.2) badge(ctx, 'NO SLEEP', 540, 1000, 60, '#ffd0d0', .03, backOut(clamp((lt - 1.2) / .25)));
}));
// D 7.0-8.85: pictures to remember
SHOTS.push(mk(7.0, 8.85, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.05 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#cfe8ff', '#9fb6cc', .3); applyCam(ctx, cam, 1);
  rrect(ctx, 140, 300, 800, 560, 26); fillStroke(ctx, '#16161c', 8);
  const k = Math.floor(lt / .45) % 4; ctx.save(); ctx.translate(540, 580);
  if (k === 0) { drawSun(ctx, 0, 0, 120, t, 1); } else if (k === 1) { rrect(ctx, -40, 20, 80, 200, 10); fillStroke(ctx, '#7c4622', 6); circle(ctx, 0, -60, 150); fillStroke(ctx, FT.green, 7); }
  else if (k === 2) { rrect(ctx, -220, -40, 440, 130, 30); fillStroke(ctx, FT.red, 7); circle(ctx, -130, 100, 50); fillStroke(ctx, '#333', 6); circle(ctx, 130, 100, 50); fillStroke(ctx, '#333', 6); }
  else { ctx.beginPath(); ctx.moveTo(0, 150); ctx.bezierCurveTo(-200, 20, -150, -150, 0, -60); ctx.bezierCurveTo(150, -150, 200, 20, 0, 150); fillStroke(ctx, '#ff6b8b', 7); }
  ctx.restore();
  badge(ctx, 'REMEMBER THESE', 540, 960, 56, FT.yellow, -.02, backOut(clamp(lt / .25)));
  [[300, STUDENT], [780, STUDENT2]].forEach(([x, st]) => S(Object.assign({}, st, { x, y: 1620, s: 560, face: { eyes: 'squint', mouth: 'flat', look: [0, -.8] } })));
}));
// E 8.85-12.85: two days later, about 20% less
SHOTS.push(mk(8.85, 12.85, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, 1); ctx.fillStyle = '#f3f2ef'; ctx.fillRect(-600, -600, 2400, 3000);
  for (let i = -540; i < 1700; i += 90) { line(ctx, i, -600, i, 2600, 2, 'rgba(0,0,0,.06)'); line(ctx, -600, i, 1700, i, 2, 'rgba(0,0,0,.06)'); }
  ctx.save(); ctx.translate(540, 300); rrect(ctx, -210, -110, 420, 220, 16); fillStroke(ctx, '#fff', 7); ctx.fillStyle = FT.red; ctx.fillRect(-210, -110, 420, 60); text(ctx, '2 DAYS LATER', 0, 30, 54, INK, INK, 0); ctx.restore();
  bars2(ctx, lt);
  if (lt > 1.8) { const v = Math.round(20 * easeOut(clamp((lt - 1.8) / .6))); bigNum(ctx, '−' + v + '%', 760, 520, 150, 1, FT.red); }
}));
// F 12.85-14.2: brain scans showed why
SHOTS.push(mk(12.85, 14.2, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.08 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); ctx.fillStyle = '#1E1B4B'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  badge(ctx, 'BRAIN SCAN', 540, 290, 64, FT.gold, -.03, 1);
  ctx.beginPath(); ctx.arc(540, 820, 330, 0, TAU); ctx.arc(540, 820, 200, 0, TAU, true); fillStroke(ctx, '#e9ecf3', 9);
  const slide = kf(lt, [[0, -300], [.6, 0, backOut]]);
  rrect(ctx, 100 + slide, 900, 880, 60, 20); fillStroke(ctx, '#c9ced8', 7);
  lying(ctx, 800 + slide, 880, 420, -Math.PI / 2, { eyes: 'wide', mouth: 'o', look: [0, -1] });
  for (let i = 0; i < 5; i++) { const a = t * 3 + i * 1.2; circle(ctx, 540 + Math.cos(a) * 265, 820 + Math.sin(a) * 265, 10); ctx.fillStyle = FT.yellow; ctx.fill(); }
}));
// G 14.2-17.3: hippocampus = save button, barely on
SHOTS.push(mk(14.2, 17.3, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); ctx.fillStyle = '#6C4CF5'; ctx.fillRect(-600, -600, 2400, 3000); applyCam(ctx, cam, 1);
  const glow = lt < 2.1 ? .9 : .12 + .1 * Math.abs(Math.sin(t * 20));
  brainShape(ctx, 540, 640, 1.05, glow);
  if (lt > .3) { const a = backOut(clamp((lt - .3) / .25)); ctx.save(); ctx.translate(560, 760); ctx.scale(a, a); line(ctx, 0, 0, 120, 220, 6, '#fff'); ctx.restore(); badge(ctx, 'HIPPOCAMPUS', 680, 1010, 52, FT.yellow, .03, a); }
  if (lt > 1.1) saveBtn(ctx, 540, 1180 - 40, 420, lt < 2.1 ? 1 : (Math.sin(t * 20) > .6 ? .4 : 0), lt < 2.1 ? 'SAVE' : 'SAVE?');
  if (lt > 2.2) badge(ctx, 'barely switched on', 540, 290, 56, '#ffd0d0', -.02, backOut(clamp((lt - 2.2) / .25)));
}));
// H 17.3-18.8: no sleep, no save (pattern interrupt)
SHOTS.push(mk(17.3, 18.8, 'cut', (ctx, lt, t) => {
  const sh = lt < .25 ? Math.sin(lt * 90) * 20 * (1 - lt / .25) : 0; const cam = { x: 540 + sh, y: 960, z: 1.06, r: 0 };
  applyCam(ctx, cam, 1); ctx.fillStyle = '#16161c'; ctx.fillRect(-600, -600, 2400, 3000);
  const a1 = backOut(clamp(lt / .2)), a2 = backOut(clamp((lt - .75) / .2));
  badge(ctx, 'NO SLEEP', 540, 600, 110, '#ffd0d0', -.04, a1);
  if (lt > .75) badge(ctx, 'NO SAVE', 540, 900, 110, FT.red, .04, a2);
  if (lt > .75) { burst(ctx, 860, 1060, 90 * a2, 10, FT.yellow); text(ctx, '!', 860, 1064, 80 * a2, INK, INK, 0); }
}));
// I 18.8-22.0: study early, quiz, sleep
SHOTS.push(mk(18.8, 22.0, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', lt > 2.4 ? .9 : 0); applyCam(ctx, cam, 1);
  const step = lt < .9 ? 0 : lt < 2.4 ? 1 : 2;
  ['STUDY EARLY', 'QUIZ YOURSELF', 'THEN SLEEP'].forEach((w, i) => { if (step >= i) badge(ctx, w, 540, 290 + i * 130, 56, [FT.yellow, '#b7f7c8', '#cfe0ff'][i], [-.03, .02, -.02][i], backOut(clamp((lt - [0, .9, 2.4][i]) / .2))); });
  if (step < 2) { clock(ctx, 850, 760, 110, 7, 0); desk(ctx, 540, 1330, 900);
    S({ x: 480, y: 1580, s: 720, face: { eyes: step ? 'happy' : 'normal', mouth: step ? 'grin' : 'smile', look: [.3, -.4] }, arms: { L: [.3, -.1], R: { ik: [.2, -.85] } } });
    if (step) flashCard(ctx, 640, 950, 300, 200, .08, clamp((lt - 1.5) / .3), 'Quiz!', 'Got it ✓'); }
  else { rrect(ctx, 140, 1150, 800, 200, 30); fillStroke(ctx, '#7ab3ff', 8); rrect(ctx, 160, 1110, 220, 90, 30); fillStroke(ctx, '#fff', 7);
    lying(ctx, 840, 1140, 580, -Math.PI / 2, { eyes: 'half', mouth: 'smile', look: [0, 0] }); zzz(ctx, 300, 980, t); }
}));
// J 22.0-24.95: send this to your friend
SHOTS.push(mk(22.0, 24.95, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.05 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', .2); applyCam(ctx, cam, 1);
  ctx.save(); ctx.translate(540, 470); rrect(ctx, -440, -150, 880, 300, 30); fillStroke(ctx, '#fff', 8);
  text(ctx, 'send this to your', 0, -50, 68, INK, INK, 0); text(ctx, 'all-nighter friend', 0, 50, 76, FT.purple, INK, 0); ctx.restore();
  S({ x: 330, y: 1600, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [.6, 0] }, arms: { L: [.3, -.1], R: [1.4, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 800, y: 1600, s: 600, face: { eyes: 'spiral', mouth: 'o', look: [-.6, 0], t } }));
  phone(ctx, 560, 960, 150, .2 + Math.sin(t * 4) * .05, (sw, sh) => { ctx.fillStyle = '#6C4CF5'; ctx.fillRect(0, 0, sw, sh); text(ctx, '⚡', sw / 2, sh / 2, sw * .5, '#fff', INK, 0); });
  if (lt > 1.2) badge(ctx, 'Follow @flash_them_cards', 540, 1520, 50, FT.gold, .02, backOut(clamp((lt - 1.2) / .25)));
}));
