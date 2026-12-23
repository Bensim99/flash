// Flash Them explainer 015: "You're ending your study session wrong." (wakeful rest, Dewar et al. 2012)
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


const OLD1 = { cols: PAL.green, hat: 'none', hairCol: '#d5d8e0' }, OLD2 = { cols: PAL.purple, hat: 'none', hairCol: '#eceef3' };
function story(ctx, x, y, w, h, n, col, fade = 0, sc = 1) { if (sc <= 0) return; paper(ctx, x, y, w, h, 0, sc); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); rrect(ctx, -w / 2 + 4, -h / 2 + 4, w - 8, 92, 12); ctx.fillStyle = col; ctx.fill(); text(ctx, 'STORY ' + n, 0, -h / 2 + 52, 50, INK, INK, 0);
  const R = [.8, .7, .78, .6, .74, .5]; for (let i = 0; i < 6; i++) { ctx.globalAlpha = (fade && [0, 2, 3, 5].includes(i)) ? 1 - .92 * fade : 1; const yy = -h / 2 + 140 + i * (h - 180) / 6; line(ctx, -w / 2 + 40, yy, -w / 2 + 40 + (w - 80) * R[i] * 1.2, yy, 14, '#59617a'); } ctx.restore(); }
function scene(ctx, x, y, w, h, alt) { ctx.save(); rrect(ctx, x, y, w, h, 18); ctx.fillStyle = '#bfe6ff'; ctx.fill(); ctx.save(); rrect(ctx, x, y, w, h, 18); ctx.clip(); ctx.fillStyle = '#8fd98a'; ctx.fillRect(x, y + h * .68, w, h);
  circle(ctx, x + w * .8, y + h * .2, 34); fillStroke(ctx, FT.yellow, 5); const hx = x + w * .36, hy = y + h * .74; rrect(ctx, hx - 75, hy - 110, 150, 110, 4); fillStroke(ctx, '#fff', 6); path(ctx, [[hx - 95, hy - 105], [hx, hy - 185], [hx + 95, hy - 105]]); fillStroke(ctx, FT.red, 6); rrect(ctx, hx - 20, hy - 60, 40, 60, 3); fillStroke(ctx, alt ? FT.blue : FT.gold, 5);
  const tx = x + w * .78, ty = y + h * .78; line(ctx, tx, ty, tx, ty - 70, 16, '#7c4622'); circle(ctx, tx, ty - 95, 46); fillStroke(ctx, '#3fa35b', 6); if (!alt) { circle(ctx, tx + 12, ty - 100, 11); fillStroke(ctx, FT.red, 4); } ctx.restore(); rrect(ctx, x, y, w, h, 18); fillStroke(ctx, null, 8); ctx.restore(); }
function ring(ctx, x, y, r, a) { if (a <= 0) return; ctx.beginPath(); ctx.arc(x, y, r, -1.5, -1.5 + TAU * a); ctx.lineWidth = 12; ctx.strokeStyle = FT.red; ctx.stroke(); }
function globe(ctx, x, y, r, t, settle, shakeA) { ctx.save(); ctx.translate(x + Math.sin(t * 34) * 26 * shakeA, y); ctx.rotate(Math.sin(t * 34) * .09 * shakeA);
  path(ctx, [[-r * .72, r * .8], [r * .72, r * .8], [r * .86, r * 1.22], [-r * .86, r * 1.22]]); fillStroke(ctx, FT.purple, 9); circle(ctx, 0, 0, r); fillStroke(ctx, '#dff3ff', 10);
  ctx.save(); circle(ctx, 0, 0, r - 6); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-r, r * .62, r * 2, r); ctx.globalAlpha = .35 + .65 * settle; rrect(ctx, -135, -85, 270, 190, 20); fillStroke(ctx, '#fff', 8); ctx.fillStyle = FT.purple; ctx.fillRect(-131, -81, 262, 34); text(ctx, 'memory', 0, 32, 52, INK, INK, 0); ctx.globalAlpha = 1;
  const R = rng(9), C = [FT.gold, FT.purple, FT.blue, '#ff9bb0', FT.green]; for (let i = 0; i < 70; i++) { const px = (R() - .5) * 1.75 * r, py = (R() - .5) * 1.7 * r, end = r * (.7 + R() * .22), sp = R(); const q = easeInOut(clamp(settle * 1.5 - sp * .5)); const wob = (1 - q) * 26; circle(ctx, px + Math.sin(t * (4 + sp * 5) + i) * wob, lerp(py, end, q) + Math.cos(t * (5 + sp * 4) + i) * wob, 11); fillStroke(ctx, C[i % 5], 3); }
  ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, r * .8, 3.5, 4.2); ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); ctx.restore(); }
function ping(ctx, x, y, w, str, col, a) { if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(a, a); rrect(ctx, -w / 2, -42, w, 84, 26); fillStroke(ctx, '#fff', 6); circle(ctx, -w / 2 + 44, 0, 22); fillStroke(ctx, col, 4); text(ctx, str, 24, 2, 40, INK, INK, 0); ctx.restore(); }

// A hook: slams the book shut, proud, then a red cross
SHOTS.push(mk(0, 1.71, 'whip', (ctx, lt, t) => {
  const hh = handheld(t, 3), sh = lt > .95 && lt < 1.15 ? Math.sin(lt * 90) * 14 : 0; const cam = { x: 540 + hh[0] + sh, y: 1000 + hh[1], z: 1.1 - lt * .05, r: 0 };
  applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, "YOU'RE ENDING IT WRONG", 540, 330, 56, FT.gold, -.03, 1);
  if (lt < .3) openBook(ctx, 540, 640, 1.15, .3 + lt * 2); else { const q = 1 + .12 * (1 - clamp((lt - .3) / .2)); ctx.save(); ctx.translate(540, 670); ctx.scale(q, q); book(ctx, 0, 0, 480, 330, FT.blue, -.05, 'DONE!'); ctx.restore(); }
  cross(ctx, 540, 670, 170, lt > .95 ? .8 + .2 * pop(lt, .95) : 0, 40);
  S({ x: 540, y: 1600, s: 640, face: { eyes: lt > 1 ? 'wide' : 'happy', mouth: lt > 1 ? 'o' : 'grin', look: [0, -.5], t }, arms: { L: { ik: [-.36, -.86] }, R: { ik: [.36, -.86] } } });
}));
// B1 close the book
SHOTS.push(mk(1.71, 2.66, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 990, z: 1.05 + lt * .08, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cfe8ff'); applyCam(ctx, cam, 1);
  badge(ctx, 'CLOSE THE BOOK...', 540, 330, 62, '#fff', .02, 1);
  if (lt < .45) openBook(ctx, 540, 650, 1.1, clamp(lt / .45)); else book(ctx, 540, 690, 460, 130, FT.blue, -.03, 'biology');
  S({ x: 540, y: 1600, s: 620, face: { eyes: 'half', mouth: 'smile', look: [0, -.8], t }, arms: { L: { ik: [-.3, -.78] }, R: { ik: [.3, -.78] } } });
}));
// B2 grab the phone: pings pile up
SHOTS.push(mk(2.66, 3.58, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.06 + lt * .1, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd0d0'); applyCam(ctx, cam, 1);
  badge(ctx, '...GRAB THE PHONE', 540, 330, 62, FT.yellow, -.03, 1);
  phone(ctx, 540, 830, 400, Math.sin(t * 40) * .02, (sw, sh) => { ctx.fillStyle = '#2b2f5a'; ctx.fillRect(0, 0, sw, sh); for (let i = 0; i < 5; i++) { rrect(ctx, 24, 110 + i * 190 - lt * 260, sw - 48, 160, 20); fillStroke(ctx, [FT.gold, '#ff9bb0', FT.blue, FT.green, FT.purple][i], 5); path(ctx, [[sw / 2 - 20, 160 + i * 190 - lt * 260], [sw / 2 + 28, 190 + i * 190 - lt * 260], [sw / 2 - 20, 220 + i * 190 - lt * 260]]); fillStroke(ctx, '#fff', 4); } });
  ping(ctx, 270, 540, 300, 'new post', FT.red, pop(lt, .1)); ping(ctx, 810, 720, 290, 'lol', FT.blue, pop(lt, .28)); ping(ctx, 265, 930, 310, '12 likes', FT.green, pop(lt, .46)); ping(ctx, 815, 1080, 290, 'hey!', FT.gold, pop(lt, .62));
}));
// C the experiment: two short stories
SHOTS.push(mk(3.58, 6.11, 'whip', (ctx, lt, t) => {
  const cam = { x: 540 + lt * 8, y: 1000, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#e8f4ff', '#9fb6cc', 0); applyCam(ctx, cam, 1);
  badge(ctx, 'THE EXPERIMENT', 540, 315, 62, FT.gold, -.03, 1);
  story(ctx, 330, 650, 340, 460, 1, '#ffb4b4', 0, pop(lt, .75)); story(ctx, 750, 650, 340, 460, 2, '#b7f7c8', 0, pop(lt, 1.45));
  S(Object.assign({}, OLD1, { x: 300, y: 1600, s: 580, face: { eyes: 'normal', mouth: 'smile', look: [.2, -.8], t } })); S(Object.assign({}, OLD2, { x: 780, y: 1600, s: 580, face: { eyes: 'normal', mouth: 'smile', look: [-.2, -.8], t } }));
}));
// D story 1, then a spot-the-difference game
SHOTS.push(mk(6.11, 7.75, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe9e9'); applyCam(ctx, cam, 1);
  badge(ctx, 'AFTER STORY 1', 540, 315, 64, '#ffb4b4', -.03, 1);
  scene(ctx, 110, 430, 415, 440, 0); scene(ctx, 555, 430, 415, 440, 1); ring(ctx, 704, 726, 62, clamp((lt - .55) / .3)); ring(ctx, 879, 678, 66, clamp((lt - 1.05) / .3));
  S(Object.assign({}, OLD1, { x: 540, y: 1600, s: 600, face: { eyes: 'wide', mouth: 'flat', look: [Math.sin(t * 9) * .9, -.8], t }, arms: { L: [.4, -.1], R: { ik: [.3, -.8] } } }));
}));
SHOTS.push(mk(7.75, 9.28, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 990, z: 1.05 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffd0d0'); applyCam(ctx, cam, 1);
  badge(ctx, 'PICTURE GAME', 540, 315, 64, '#fff', .03, 1); const p = easeOut(clamp((lt - .1) / 1.1));
  clock(ctx, 330, 660, 180, 12, 10 * p); bigNum(ctx, Math.round(10 * p) + ' min', 745, 660, 108, 1, FT.yellow);
  S(Object.assign({}, OLD1, { x: 540, y: 1600, s: 600, face: { eyes: 'wide', mouth: 'o', look: [Math.sin(t * 9) * .9, -.5], t }, arms: { L: { ik: [-.2, -.78] }, R: { ik: [.2, -.78] } } }));
}));
// E story 2, then quiet rest
SHOTS.push(mk(9.28, 12.29, 'whip', (ctx, lt, t) => {
  const d = clamp((lt - .5) / .6), z2 = .06 * easeInOut(clamp((lt - 1.5) / .5)); const cam = { x: 540, y: 1000, z: 1.02 + lt * .015 + z2, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#cfe0ff', '#8f9cc4', d * .8); applyCam(ctx, cam, 1);
  badge(ctx, lt > 1.05 ? 'JUST SIT QUIETLY' : 'AFTER STORY 2', 540, 315, 62, '#b7f7c8', .03, 1);
  const p = easeOut(clamp((lt - .7) / 1.4)); clock(ctx, 330, 650, 165, 12, 10 * p); bigNum(ctx, Math.round(10 * p) + ' min', 745, 650, 106, 1, '#b7f7c8');
  const b = Math.sin(t * 2.4) * .006; S(Object.assign({}, OLD1, { x: 540, y: 1600, s: 610 * (1 + b), face: { eyes: lt > .9 ? 'happy' : 'normal', mouth: 'smile', look: [0, 0], t }, arms: { L: { ik: [-.08, -.36] }, R: { ik: [.08, -.36] } } }));
}));
// F1 a week later
SHOTS.push(mk(12.29, 13.55, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 980, z: 1.04 + lt * .05, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#ffe08a'); applyCam(ctx, cam, 1);
  badge(ctx, 'A WEEK LATER', 540, 315, 68, '#fff', -.03, 1); const n = Math.max(1, Math.min(7, 1 + Math.floor(lt / .13)));
  paper(ctx, 540, 670, 470, 480, -.02, 1); rrect(ctx, 309, 434, 462, 100, 14); ctx.fillStyle = FT.red; ctx.fill(); text(ctx, 'DAY', 540, 486, 66, '#fff', INK, 0); bigNum(ctx, '' + n, 540, 715, 280, 1 + .06 * (1 - (lt / .13) % 1) * (n < 7), FT.yellow);
  S(Object.assign({}, OLD1, { x: 540, y: 1600, s: 600, face: { eyes: 'normal', mouth: 'flat', look: [0, -.8], t } }));
}));
// F2 much more of the story they rested after
SHOTS.push(mk(13.55, 15.77, 'cut', (ctx, lt, t) => {
  const cam = { x: 540 + 25 * easeInOut(clamp((lt - .9) / .5)), y: 970, z: 1.0 + lt * .03, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#1E1B4B');
  badge(ctx, 'WHAT THEY REMEMBERED', 540, 315, 56, FT.gold, -.03, 1);
  story(ctx, 310, 680, 370, 500, 1, '#ffb4b4', clamp((lt - .15) / .5)); story(ctx, 770, 680, 370, 500, 2, '#b7f7c8', 0, 1 + .06 * pop(lt, .55));
  badge(ctx, 'after the game', 310, 1010, 42, '#ffb4b4', 0, 1); badge(ctx, 'after the rest', 770, 1010, 42, '#b7f7c8', 0, 1);
  if (lt > .55) badge(ctx, 'MUCH MORE', 770, 760, 60, FT.yellow, -.08, pop(lt, .55)); star5(ctx, 930, 440, 46 * pop(lt, .8), t);
}));
// G snow globe: shaken, then it settles
SHOTS.push(mk(15.77, 17.6, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 960, z: 1.02 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#cdbcff'); applyCam(ctx, cam, 1);
  badge(ctx, 'NEW MEMORY', 540, 315, 66, FT.yellow, -.03, 1); globe(ctx, 540, 760, 300, t, 0, 1);
  ping(ctx, 230, 480, 230, 'ping!', FT.red, pop(lt, .4)); ping(ctx, 860, 560, 230, 'ping!', FT.blue, pop(lt, .8));
}));
SHOTS.push(mk(17.6, 19.3, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 930, z: 1.1 + lt * .04, r: 0 }; applyCam(ctx, cam, .2); fill(ctx, '#d8f5e2'); applyCam(ctx, cam, 1);
  badge(ctx, 'LET IT SETTLE', 540, 345, 66, '#fff', .02, 1); globe(ctx, 540, 760, 300, t, easeOut(clamp(lt / 1.25)), 1 - clamp(lt / .3));
}));
// H punch line
SHOTS.push(mk(19.3, 20.95, 'cut', (ctx, lt, t) => {
  const sh = lt < .25 ? Math.sin(lt * 90) * 20 * (1 - lt / .25) : 0; const cam = { x: 540 + sh, y: 960, z: 1.04 + lt * .02, r: 0 }; applyCam(ctx, cam, 1); fill(ctx, '#16161c');
  badge(ctx, 'CLOSE THE BOOK.', 540, 590, 88, '#ffb4b4', -.04, backOut(clamp(lt / .2)));
  if (lt > .82) badge(ctx, 'CLOSE YOUR EYES.', 540, 890, 84, '#b7f7c8', .04, pop(lt, .82));
}));
// I1 quiz yourself
SHOTS.push(mk(20.95, 22.7, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.02 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  badge(ctx, '1. QUIZ YOURSELF', 540, 315, 62, FT.gold, -.03, 1); flashCard(ctx, 540, 650, 640, 440, Math.sin(t * 2) * .015, easeInOut(clamp((lt - .85) / .35)), 'What gas do plants take in?', 'Carbon dioxide');
  if (lt > 1.25) check(ctx, 820, 800, 2.2, pop(lt, 1.25));
  S({ x: 540, y: 1610, s: 600, face: { eyes: lt > 1.2 ? 'happy' : 'normal', mouth: lt > 1.2 ? 'grin' : 'flat', look: [.1, -.8], t }, arms: { L: [.4, -.1], R: { ik: [.1, -.62] } } });
}));
// I2 then nothing for 10 minutes
SHOTS.push(mk(22.7, 24.62, 'whip', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .03, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#cfe0ff', '#8f9cc4', .5); applyCam(ctx, cam, 1);
  badge(ctx, '2. DO NOTHING', 540, 315, 66, '#b7f7c8', .03, 1); const p = easeOut(clamp((lt - .5) / .9)); bigNum(ctx, Math.round(10 * p) + ' min', 540, 600, 210, 1, FT.yellow);
  phone(ctx, 880, 930, 130, .25, (sw, sh) => { ctx.fillStyle = '#16161c'; ctx.fillRect(0, 0, sw, sh); text(ctx, 'off', sw / 2, sh / 2, 40, '#8a90a5', INK, 0); });
  S({ x: 480, y: 1600, s: 610 * (1 + Math.sin(t * 2.4) * .006), face: { eyes: 'happy', mouth: 'smile', look: [0, 0], t }, arms: { L: { ik: [-.08, -.36] }, R: { ik: [.08, -.36] } } });
}));
// J send to a friend
SHOTS.push(mk(24.62, 28.2, 'cut', (ctx, lt, t) => {
  const cam = { x: 540, y: 1000, z: 1.03 + lt * .02, r: 0 }; applyCam(ctx, cam, .2); roomBG(ctx, '#ffd9a0', '#c98a52', 0); applyCam(ctx, cam, 1);
  rrect(ctx, 100, 290, 880, 300, 30); fillStroke(ctx, '#fff', 8); text(ctx, "send this to the friend who can't", 540, 385, 48, INK, INK, 0); text(ctx, 'put their phone down', 540, 490, 70, FT.purple, INK, 0);
  S({ x: 290, y: 1600, s: 600, face: { eyes: 'happy', mouth: 'grin', look: [.6, 0], t }, arms: { L: [.3, -.1], R: [.5, -.1] } });
  S(Object.assign({}, STUDENT2, { x: 770, y: 1600, s: 600, face: { eyes: lt > 1.5 ? 'wide' : 'half', mouth: lt > 1.5 ? 'o' : 'flat', look: lt > 1.5 ? [-.7, 0] : [.3, .8], t }, arms: { L: { ik: [-.05, -.42] }, R: { ik: [.12, -.42] } } }));
  phone(ctx, 790, 1375, 100, 0, (sw, sh) => { ctx.fillStyle = '#8fd0ff'; ctx.fillRect(0, 0, sw, sh); });
  if (lt > 1.5) text(ctx, 'one sec...', 770, 900, 58, '#fff', INK, 12);
  if (lt > 1.1) badge(ctx, 'Follow @flash_them_cards', 540, 1540, 50, FT.gold, .02, pop(lt, 1.1));
}));
