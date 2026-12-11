// Renders each fact in facts.json as two 1080x1350 JPEGs (question, question+answer)
// in the look of the app's study card (CardTheme gradients, QUESTION/ANSWER labels).
// Usage: node tools/render.mjs -> ig/NNN-q.jpg, NNN-a.jpg, manifest.json
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, '../ig');
const facts = JSON.parse(fs.readFileSync(path.join(here, 'facts.json'), 'utf8'));
const BASE = process.env.IG_BASE_URL || 'https://raw.githubusercontent.com/Bensim99/flash/main/ig';

// Mirrors CardTheme in CardStyle.swift (gradient topLeading -> bottomTrailing).
const rgb = (r, g, b) => `rgb(${Math.round(r*255)},${Math.round(g*255)},${Math.round(b*255)})`;
const themes = {
  paper: [[1,.98,.92],[.97,.93,.83],false], sky: [[.88,.95,1],[.74,.87,1],false],
  mint: [[.88,.98,.93],[.72,.93,.84],false], blush: [[1,.92,.93],[.99,.8,.84],false],
  lavender: [[.94,.92,1],[.83,.8,.99],false], sunset: [[1,.55,.33],[.91,.27,.48],true],
  ocean: [[.16,.55,.93],[.25,.22,.75],true], forest: [[.13,.55,.42],[.06,.36,.36],true],
  berry: [[.85,.26,.62],[.48,.2,.75],true], midnight: [[.17,.18,.4],[.05,.06,.16],true],
  graphite: [[.34,.36,.4],[.17,.18,.2],true],
};
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

function html(f, side, n, total) {
  const [c1, c2, dark] = themes[f.theme];
  const primary = dark ? '#fff' : 'rgb(31,31,31)';
  const secondary = dark ? 'rgba(255,255,255,.72)' : 'rgba(31,31,31,.55)';
  return `<html><body style="margin:0"><div style="width:1080px;height:1350px;box-sizing:border-box;padding:64px;
  background:#f2f2f7;font-family:Inter,'Helvetica Neue',sans-serif;display:flex">
  <div style="flex:1;border-radius:72px;padding:84px 72px;box-sizing:border-box;display:flex;flex-direction:column;
   background:linear-gradient(135deg,${rgb(...c1)},${rgb(...c2)});color:${primary};box-shadow:0 36px 90px rgba(0,0,0,.18)">
   <div style="display:flex;align-items:center;gap:20px;align-self:flex-start;background:${dark?'rgba(0,0,0,.28)':'rgba(255,255,255,.55)'};
     padding:14px 30px 14px 22px;border-radius:999px;font-weight:600;font-size:34px">
     <span style="font-size:44px">${f.emoji}</span>${esc(f.deck)}</div>
   <div style="flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center;gap:44px">
    <div><div style="font-size:30px;font-weight:700;letter-spacing:5px;color:${secondary};margin-bottom:36px">QUESTION</div>
     <div style="font-size:${side==='q'?84:62}px;line-height:1.18;font-weight:700">${esc(f.q)}</div></div>
    ${side==='a'?`<div style="height:3px;background:${secondary};opacity:.45"></div>
    <div><div style="font-size:30px;font-weight:700;letter-spacing:5px;color:${secondary};margin-bottom:36px">ANSWER</div>
     <div style="font-size:56px;line-height:1.25;font-weight:500">${esc(f.a)}</div></div>`:''}
   </div>
   <div style="display:flex;justify-content:space-between;font-size:30px;color:${secondary};font-weight:500">
     <span>Flash Them</span><span>${side==='q'?'Swipe for the answer →':`${n} / ${total}`}</span></div>
  </div></div></body></html>`;
}

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const manifest = [];
for (const [i, f] of facts.entries()) {
  const id = String(i + 1).padStart(3, '0');
  for (const side of ['q', 'a']) {
    await page.setContent(html(f, side, i + 1, facts.length));
    await page.screenshot({ path: path.join(out, `${id}-${side}.jpg`), type: 'jpeg', quality: 92 });
  }
  manifest.push({ day: i + 1, caption: `${f.caption}\n\nQ: ${f.q}\nSwipe for the answer 👉\n\n#flashcards #didyouknow #learning #facts #flashthem`,
    question_url: `${BASE}/${id}-q.jpg`, answer_url: `${BASE}/${id}-a.jpg`, source: f.source });
}
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 1));
await browser.close();
console.log(`rendered ${facts.length} pairs`);
