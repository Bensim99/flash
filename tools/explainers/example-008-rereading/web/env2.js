// ---------- Flash Them study props (desk, books, lamp, clock, cards, graph, phone) ----------
const FT = { purple: '#6C4CF5', yellow: '#FFD60A', gold: '#FFB020', red: '#ef4444', green: '#22c55e', blue: '#3b82f6' };
function roomBG(ctx, wall = '#f5d9a8', floor = '#c98a52', night = 0) {
  ctx.fillStyle = mix(wall, '#2b2f5a', night); ctx.fillRect(-600, -600, 2400, 2000);
  ctx.fillStyle = mix(floor, '#3a2c3a', night); ctx.fillRect(-600, 1380, 2400, 1400);
  line(ctx, -600, 1380, 1800, 1380, 8);
}
function windowNight(ctx, x, y, w, h, t, night = 1) {
  rrect(ctx, x, y, w, h, 18); fillStroke(ctx, mix('#8fd0ff', '#1b1f4a', night), 8);
  ctx.save(); rrect(ctx, x, y, w, h, 18); ctx.clip();
  if (night > .5) { for (let i = 0; i < 14; i++) { const R = rng(i + 3); circle(ctx, x + R() * w, y + R() * h, 3 + 2 * Math.abs(Math.sin(t * 2 + i))); ctx.fillStyle = '#fff'; ctx.fill(); }
    circle(ctx, x + w * .72, y + h * .3, 46); ctx.fillStyle = '#fff3c4'; ctx.fill(); circle(ctx, x + w * .66, y + h * .26, 42); ctx.fillStyle = '#1b1f4a'; ctx.fill(); }
  ctx.restore(); line(ctx, x + w / 2, y, x + w / 2, y + h, 7); line(ctx, x, y + h / 2, x + w, y + h / 2, 7);
}
function desk(ctx, x, y, w) { rrect(ctx, x - w / 2, y, w, 46, 10); fillStroke(ctx, '#9a5a2e', 7); rrect(ctx, x - w / 2 + 30, y + 46, 34, 330, 6); fillStroke(ctx, '#7c4622', 6); rrect(ctx, x + w / 2 - 64, y + 46, 34, 330, 6); fillStroke(ctx, '#7c4622', 6); }
function book(ctx, x, y, w, h, col, rot = 0, label) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -w / 2, -h / 2, w, h, 8); fillStroke(ctx, col, 6); ctx.fillStyle = '#fff8e6'; ctx.fillRect(-w / 2 + 6, h / 2 - 16, w - 12, 10);
  if (label) text(ctx, label, 0, -4, h * .42, '#fff', INK, 0); ctx.restore(); }
function openBook(ctx, x, y, s, flip = 0, t = 0, hl = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  path(ctx, [[-260, -20], [0, 10], [260, -20], [260, 150], [0, 175], [-260, 150]]); fillStroke(ctx, '#b4462e', 8);
  for (const sd of [-1, 1]) { path(ctx, [[0, 0], [sd * 245, -30], [sd * 245, 130], [0, 160]]); fillStroke(ctx, '#fffaf0', 6);
    for (let i = 0; i < 6; i++) { const yy = 10 + i * 22; ctx.fillStyle = hl > 0 ? `rgba(255,214,10,${.75 * hl})` : 'rgba(0,0,0,0)'; ctx.fillRect(sd > 0 ? 25 : -225, yy - 4 - i * 2 * (sd < 0 ? -.2 : .2), 200, 14); line(ctx, sd * 25, yy + 3, sd * 225, yy - 8 + 3, 4, '#9aa3b5'); } }
  if (flip > 0 && flip < 1) { const a = flip * Math.PI; const px = Math.cos(a) * 245; path(ctx, [[0, 0], [px, -30 - Math.sin(a) * 60], [px, 130 - Math.sin(a) * 60], [0, 160]]); fillStroke(ctx, '#ffffff', 6); }
  ctx.restore();
}
function lamp(ctx, x, y, s, on = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (on) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(80, 40, 10, 80, 120, 520); g.addColorStop(0, `rgba(255,220,140,${.5 * on})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.fillRect(-500, -300, 1200, 1000); ctx.restore(); }
  rrect(ctx, -60, 260, 120, 26, 10); fillStroke(ctx, '#333a4a', 6); line(ctx, 0, 270, 30, 80, 14, '#333a4a'); line(ctx, 30, 80, 110, 0, 14, '#333a4a');
  path(ctx, [[70, -40], [190, 10], [150, 70], [40, 20]]); fillStroke(ctx, FT.purple, 7); ctx.restore(); }
function clock(ctx, x, y, r, hh, mm) { circle(ctx, x, y, r); fillStroke(ctx, '#fff', 8); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; line(ctx, x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9, 5); }
  const ah = (hh % 12 + mm / 60) / 12 * TAU - Math.PI / 2, am = mm / 60 * TAU - Math.PI / 2; line(ctx, x, y, x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5, 10); line(ctx, x, y, x + Math.cos(am) * r * .75, y + Math.sin(am) * r * .75, 7, FT.red); circle(ctx, x, y, 10); ctx.fillStyle = INK; ctx.fill(); }
function flashCard(ctx, x, y, w, h, rot, flip, front, back, band = FT.purple) {
  const a = flip * Math.PI, sx = Math.cos(a), showBack = sx < 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(Math.max(Math.abs(sx), .02), 1);
  ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
  rrect(ctx, -w / 2, -h / 2, w, h, w * .08); ctx.fillStyle = showBack ? '#FFF6D6' : '#fff'; ctx.fill(); ctx.shadowColor = 'transparent'; fillStroke(ctx, null, 7);
  ctx.save(); rrect(ctx, -w / 2, -h / 2, w, h, w * .08); ctx.clip(); ctx.fillStyle = band; ctx.fillRect(-w / 2, -h / 2, w, h * .16); ctx.restore();
  text(ctx, showBack ? 'ANSWER' : 'QUESTION', 0, -h / 2 + h * .08, h * .07, '#fff', INK, 0);
  ctx.font = `700 ${h * .11}px Poppins`; const words = (showBack ? back : front).split(' '); const lines = []; let cur = '';
  for (const wd of words) { const tst = cur ? cur + ' ' + wd : wd; if (ctx.measureText(tst).width > w * .84 && cur) { lines.push(cur); cur = wd; } else cur = tst; } if (cur) lines.push(cur);
  lines.forEach((l, i) => text(ctx, l, 0, h * .08 + (i - (lines.length - 1) / 2) * h * .14, h * .11, '#1b1640', INK, 0));
  ctx.restore();
}
function badge(ctx, str, x, y, size = 64, bg = FT.gold, rot = -.03, sc = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.font = `700 ${size}px Poppins`; const w = ctx.measureText(str).width + size * .9, h = size * 1.5;
  rrect(ctx, -w / 2, -h / 2 + 8, w, h, 16); ctx.fillStyle = INK; ctx.fill(); rrect(ctx, -w / 2, -h / 2, w, h, 16); fillStroke(ctx, bg, 7); text(ctx, str, 0, 2, size, INK, INK, 0); ctx.restore(); }
function bigNum(ctx, str, x, y, size, sc = 1, col = FT.yellow) { ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(-.04); ctx.font = `700 ${size}px Poppins`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let k = 14; k > 0; k--) { ctx.fillStyle = '#9a6a00'; ctx.fillText(str, k * 1.3, k * 2); } ctx.lineWidth = size * .06; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.strokeText(str, 0, 0); ctx.fillStyle = col; ctx.fillText(str, 0, 0); ctx.restore(); }
function bubble(ctx, x, y, w, h, tailX, tailY) { ctx.beginPath(); ctx.ellipse(x, y, w / 2, h / 2, 0, 0, TAU); fillStroke(ctx, '#fff', 8); for (const [k, r] of [[.45, 26], [.75, 16]]) { circle(ctx, lerp(x, tailX, k), lerp(y + h / 2, tailY, k), r); fillStroke(ctx, '#fff', 6); } }
function phone(ctx, x, y, w, rot, drawScreen) { const h = w * 2.05; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 20;
  rrect(ctx, -w / 2, -h / 2, w, h, w * .15); ctx.fillStyle = '#16161c'; ctx.fill(); ctx.shadowColor = 'transparent'; fillStroke(ctx, null, 8);
  const b = w * .04; ctx.save(); rrect(ctx, -w / 2 + b, -h / 2 + b, w - 2 * b, h - 2 * b, w * .12); ctx.clip(); ctx.translate(-w / 2 + b, -h / 2 + b); drawScreen(w - 2 * b, h - 2 * b); ctx.restore();
  rrect(ctx, -w * .14, -h / 2 + b + w * .03, w * .28, w * .07, w * .035); ctx.fillStyle = '#000'; ctx.fill(); ctx.restore(); }
const STUDENT = { cols: PAL.blue, hat: 'none' };
const STUDENT2 = { cols: PAL.purple, hat: 'none' };
const STUDENT3 = { cols: PAL.green, hat: 'none' };
function hair(ctx, x, y, s, col = '#3b2417') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, -.765, .2, Math.PI * 1.05, Math.PI * 1.95); ctx.quadraticCurveTo(.05, -.86, -.19, -.8); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = .017; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
