// usage: node snap.cjs <html> <outdir> t1,t2,...  | or render: node snap.cjs <html> <out.mp4> render
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path'); const { spawn } = require('child_process');
const [html, out, times] = process.argv.slice(2);
const gs = fs.readFileSync(path.join(__dirname, 'package/dist/gsap.min.js'), 'utf8');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => console.log('CONSOLE', m.text()));
  await p.route('**/gsap@*/dist/gsap.min.js', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: gs }));
  await p.goto('file://' + path.resolve(html), { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
  const seek = t => p.evaluate(t => { const tl = window.__timelines.film; tl.pause(); tl.seek(t, false); }, t);
  if (times === 'render') {
    const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', '24', '-vcodec', 'png', '-i', 'pipe:0', '-c:v', 'libx264', '-crf', '14', '-pix_fmt', 'yuv420p', '-r', '24', out], { stdio: ['pipe', 'ignore', 'inherit'] });
    const done = new Promise(r => ff.on('close', r));
    for (let f = 0; f < 288; f++) { await seek(f / 24); const png = await p.screenshot({ type: 'png' }); if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await done;
  } else {
    fs.mkdirSync(out, { recursive: true });
    for (const t of times.split(',')) { await seek(+t); await p.screenshot({ path: path.join(out, `t${(+t).toFixed(2)}.png`) }); }
  }
  await b.close();
})();
