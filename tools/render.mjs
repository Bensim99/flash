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

const arts = {
 pole: `<rect width="600" height="300" fill="#dbeafe"/><rect y="200" width="600" height="100" fill="#fff"/><path d="M0 200 Q150 180 300 200 T600 200" stroke="#bfdbfe" stroke-width="4" fill="none"/><line x1="300" y1="70" x2="300" y2="215" stroke="#374151" stroke-width="6"/><path d="M300 70 L400 95 L300 120Z" fill="#ef4444"/><path d="M300 70 L400 95 L300 120Z" fill="none"/><rect x="300" y="88" width="90" height="12" fill="#1d4ed8" opacity=".9"/><ellipse cx="300" cy="217" rx="30" ry="7" fill="#e5e7eb"/>`,
 biplane: `<rect width="600" height="300" fill="#fde68a"/><rect y="230" width="600" height="70" fill="#d6b27a"/><g transform="translate(300 130)"><rect x="-110" y="-38" width="220" height="14" rx="4" fill="#78350f"/><rect x="-110" y="10" width="220" height="14" rx="4" fill="#78350f"/><line x1="-80" y1="-24" x2="-80" y2="10" stroke="#451a03" stroke-width="4"/><line x1="0" y1="-24" x2="0" y2="10" stroke="#451a03" stroke-width="4"/><line x1="80" y1="-24" x2="80" y2="10" stroke="#451a03" stroke-width="4"/><rect x="-18" y="22" width="36" height="12" fill="#451a03"/><circle cx="125" cy="-10" r="6" fill="#451a03"/></g>`,
 solstice: `<rect width="600" height="300" fill="#1e1b4b"/><path d="M0 220 Q300 120 600 220" stroke="#fbbf24" stroke-width="3" stroke-dasharray="6 8" fill="none"/><rect y="220" width="600" height="80" fill="#e0f2fe"/><circle cx="300" cy="190" r="44" fill="#fbbf24"/><rect y="220" width="600" height="80" fill="#e0f2fe"/>${Array.from({length:18},(_, i)=>`<circle cx="${(i*149)%600}" cy="${(i*37)%110}" r="1.6" fill="#fff" opacity=".8"/>`).join('')}`,
 meteors: `<rect width="600" height="300" fill="#050816"/>${Array.from({length:45},(_, i)=>`<circle cx="${(i*113)%600}" cy="${(i*59)%300}" r="1.4" fill="#fff" opacity=".7"/>`).join('')}${[[420,40,200,150],[560,120,380,210],[330,20,170,90],[240,170,90,240]].map(([x,y,a,b])=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="#fde68a" stroke-width="4" stroke-linecap="round" opacity=".85"/><circle cx="${a}" cy="${b}" r="5" fill="#fff"/>`).join('')}`,

 voyager: `<rect width="600" height="300" fill="#0b0d2a"/>${Array.from({length:40},(_, i)=>`<circle cx="${(i*97)%600}" cy="${(i*53)%300}" r="${1+(i%3)*0.6}" fill="#fff" opacity=".7"/>`).join('')}<circle cx="70" cy="220" r="34" fill="#3b82f6"/><circle cx="62" cy="212" r="10" fill="#22c55e"/><path d="M110 200 C260 120 380 120 470 150" stroke="#fbbf24" stroke-width="3" stroke-dasharray="8 8" fill="none"/><g transform="translate(470 150) rotate(-15)"><rect x="-22" y="-10" width="44" height="20" rx="4" fill="#d1d5db"/><circle cx="-26" cy="0" r="14" fill="#f3f4f6"/><rect x="22" y="-3" width="46" height="6" fill="#9ca3af"/></g><text x="300" y="255" fill="#fbbf24" font-size="26" font-weight="700" text-anchor="middle" font-family="Inter">1 light-day</text>`,
 eclipse: `<rect width="600" height="300" fill="#0b1026"/><circle cx="300" cy="150" r="96" fill="#fde68a" opacity=".25"/><circle cx="300" cy="150" r="76" fill="#fde68a" opacity=".55"/><circle cx="300" cy="150" r="62" fill="#fff7d6"/><circle cx="300" cy="150" r="60" fill="#05060f"/>${Array.from({length:16},(_, i)=>`<line x1="${300+Math.cos(i*Math.PI/8)*80}" y1="${150+Math.sin(i*Math.PI/8)*80}" x2="${300+Math.cos(i*Math.PI/8)*125}" y2="${150+Math.sin(i*Math.PI/8)*125}" stroke="#fde68a" stroke-width="3" opacity=".6"/>`).join('')}`,
 comet: `<rect width="600" height="300" fill="#07122e"/>${Array.from({length:35},(_, i)=>`<circle cx="${(i*131)%600}" cy="${(i*71)%300}" r="1.5" fill="#fff" opacity=".7"/>`).join('')}<defs><linearGradient id="t" x1="1" x2="0"><stop offset="0" stop-color="#bae6fd"/><stop offset="1" stop-color="#bae6fd" stop-opacity="0"/></linearGradient></defs><path d="M470 120 L40 40 L40 100 Z" fill="url(#t)" opacity=".9"/><circle cx="470" cy="125" r="30" fill="#e0f2fe"/><circle cx="470" cy="125" r="16" fill="#7dd3fc"/>`,
 pitch: `<rect width="600" height="300" fill="#15803d"/><rect x="30" y="20" width="540" height="260" fill="none" stroke="#fff" stroke-width="4"/><line x1="300" y1="20" x2="300" y2="280" stroke="#fff" stroke-width="4"/><circle cx="300" cy="150" r="48" fill="none" stroke="#fff" stroke-width="4"/><rect x="30" y="90" width="70" height="120" fill="none" stroke="#fff" stroke-width="4"/><rect x="500" y="90" width="70" height="120" fill="none" stroke="#fff" stroke-width="4"/><circle cx="300" cy="150" r="22" fill="#fff"/><path d="M300 138 l11 8 -4 13 h-14 l-4 -13z" fill="#111"/>`,
 coin: `<rect width="600" height="300" fill="#3b1d0a"/><circle cx="300" cy="150" r="110" fill="#f59e0b"/><circle cx="300" cy="150" r="92" fill="none" stroke="#fde68a" stroke-width="6"/><text x="300" y="195" font-size="130" font-weight="800" fill="#fff" text-anchor="middle" font-family="Inter">₿</text>`,
 rocket: `<rect width="600" height="300" fill="#0b1b4a"/>${Array.from({length:30},(_, i)=>`<circle cx="${(i*89)%600}" cy="${(i*47)%300}" r="1.5" fill="#fff" opacity=".7"/>`).join('')}<g transform="translate(300 140) rotate(35)"><path d="M0 -90 C30 -50 30 20 20 60 L-20 60 C-30 20 -30 -50 0 -90Z" fill="#f8fafc"/><circle cx="0" cy="-30" r="14" fill="#38bdf8"/><path d="M-20 40 L-48 78 L-20 66Z M20 40 L48 78 L20 66Z" fill="#ef4444"/><path d="M-12 62 L0 130 L12 62Z" fill="#fbbf24"/></g><circle cx="470" cy="230" r="40" fill="#9ca3af"/>`,
 snow: `<rect width="600" height="300" fill="#bfdbfe"/><path d="M0 230 L120 110 L200 190 L300 70 L430 220 L520 140 L600 230 L600 300 L0 300Z" fill="#fff"/><path d="M300 70 L262 118 L300 106 L340 122Z" fill="#e0f2fe"/><circle cx="500" cy="60" r="26" fill="#fde68a"/>${[[90,60],[180,30],[420,50],[560,120]].map(([x,y])=>`<text x="${x}" y="${y}" font-size="34" fill="#fff" font-family="Inter">❄</text>`).join('')}`,
 telescope: `<rect width="600" height="300" fill="#0a0a23"/>${Array.from({length:30},(_, i)=>`<circle cx="${(i*83)%600}" cy="${(i*61)%300}" r="1.5" fill="#fff" opacity=".7"/>`).join('')}${[[-1,0],[0,0],[1,0],[-0.5,-0.87],[0.5,-0.87],[-0.5,0.87],[0.5,0.87]].map(([a,b])=>`<polygon points="${[0,1,2,3,4,5].map(k=>`${300+a*80+Math.cos(k*Math.PI/3)*44},${130+b*80+Math.sin(k*Math.PI/3)*44}`).join(' ')}" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>`).join('')}<rect x="270" y="240" width="60" height="30" fill="#9ca3af"/>`,
 net: `<rect width="600" height="300" fill="#2e1065"/>${[[100,60],[100,150],[100,240],[300,40],[300,110],[300,190],[300,260],[500,100],[500,200]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#f0abfc"/>`).join('')}${[[100,60,300,40],[100,60,300,110],[100,150,300,110],[100,150,300,190],[100,240,300,190],[100,240,300,260],[300,40,500,100],[300,110,500,100],[300,110,500,200],[300,190,500,200],[300,260,500,200]].map(([a,b,c,d])=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#f0abfc" stroke-width="3" opacity=".6"/>`).join('')}`,
 moonorbit: `<rect width="600" height="300" fill="#05060f"/>${Array.from({length:40},(_, i)=>`<circle cx="${(i*107)%600}" cy="${(i*61)%300}" r="1.4" fill="#fff" opacity=".7"/>`).join('')}<circle cx="300" cy="360" r="190" fill="#9ca3af"/><circle cx="230" cy="250" r="22" fill="#6b7280"/><circle cx="340" cy="230" r="14" fill="#6b7280"/><circle cx="410" cy="275" r="26" fill="#6b7280"/><circle cx="470" cy="70" r="30" fill="#3b82f6"/><circle cx="462" cy="62" r="9" fill="#22c55e"/><circle cx="480" cy="82" r="7" fill="#22c55e"/><g transform="translate(150 110) rotate(-20)"><rect x="-14" y="-10" width="28" height="20" rx="4" fill="#e5e7eb"/><path d="M14 -8 L30 0 L14 8Z" fill="#f59e0b"/></g>`,
 teaparty: `<rect width="600" height="300" fill="#1e3a5f"/><rect y="190" width="600" height="110" fill="#0f2742"/><path d="M0 200 Q75 188 150 200 T300 200 T450 200 T600 200" stroke="#60a5fa" stroke-width="4" fill="none"/><path d="M90 190 L510 190 L470 245 L130 245Z" fill="#78350f"/><line x1="300" y1="190" x2="300" y2="40" stroke="#d1d5db" stroke-width="6"/><path d="M300 45 L420 80 L300 160Z" fill="#f3f4f6"/>${[[150,165],[210,150],[420,170],[480,160]].map(([x,y])=>`<rect x="${x}" y="${y}" width="34" height="28" rx="3" fill="#b45309" stroke="#fde68a" stroke-width="2" transform="rotate(${x%30-15} ${x+17} ${y+14})"/>`).join('')}`,
 blackholes: `<rect width="600" height="300" fill="#04030c"/>${Array.from({length:45},(_, i)=>`<circle cx="${(i*109)%600}" cy="${(i*67)%300}" r="1.4" fill="#fff" opacity=".7"/>`).join('')}<ellipse cx="240" cy="150" rx="95" ry="26" fill="none" stroke="#f97316" stroke-width="10" opacity=".85"/><ellipse cx="380" cy="150" rx="80" ry="22" fill="none" stroke="#fbbf24" stroke-width="9" opacity=".85"/><circle cx="240" cy="150" r="34" fill="#000" stroke="#fdba74" stroke-width="3"/><circle cx="380" cy="150" r="28" fill="#000" stroke="#fde68a" stroke-width="3"/>`,
 pool: `<rect width="600" height="300" fill="#0ea5e9"/><line x1="0" y1="60" x2="600" y2="60" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><line x1="0" y1="120" x2="600" y2="120" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><line x1="0" y1="180" x2="600" y2="180" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><line x1="0" y1="240" x2="600" y2="240" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><rect x="0" y="0" width="30" height="300" fill="#e0f2fe"/><g transform="translate(330 150)"><ellipse cx="0" cy="0" rx="70" ry="16" fill="#1e3a8a"/><circle cx="80" cy="-4" r="16" fill="#fbbf24"/><path d="M-60 -6 Q-110 -40 -150 -10" stroke="#1e3a8a" stroke-width="12" fill="none" stroke-linecap="round"/></g><path d="M150 200 q20 -14 40 0 t40 0" stroke="#fff" stroke-width="4" fill="none"/>`,
 asteroid: `<rect width="600" height="300" fill="#0b1020"/>${Array.from({length:35},(_, i)=>`<circle cx="${(i*127)%600}" cy="${(i*73)%300}" r="1.4" fill="#fff" opacity=".7"/>`).join('')}<path d="M220 90 Q300 50 380 85 Q440 120 420 180 Q400 240 310 235 Q220 240 190 180 Q170 120 220 90Z" fill="#57534e"/><circle cx="260" cy="130" r="18" fill="#44403c"/><circle cx="350" cy="190" r="22" fill="#44403c"/><circle cx="370" cy="115" r="10" fill="#44403c"/><g fill="#a3e635"><circle cx="470" cy="90" r="9"/><circle cx="500" cy="120" r="9"/><circle cx="530" cy="150" r="9"/></g><line x1="470" y1="90" x2="530" y2="150" stroke="#a3e635" stroke-width="4"/>`,
 collider: `<rect width="600" height="300" fill="#111827"/><circle cx="300" cy="150" r="115" fill="none" stroke="#475569" stroke-width="18"/><circle cx="300" cy="150" r="115" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="20 14"/><circle cx="300" cy="150" r="14" fill="#fde047"/><path d="M300 150 L470 60" stroke="#f472b6" stroke-width="5"/><path d="M300 150 L130 240" stroke="#f472b6" stroke-width="5"/><circle cx="470" cy="60" r="9" fill="#f472b6"/><circle cx="130" cy="240" r="9" fill="#f472b6"/>`,
 manatee: `<rect width="600" height="300" fill="#0e7490"/><rect y="240" width="600" height="60" fill="#d6c08a"/><path d="M60 260 Q80 220 70 180 M520 260 Q540 210 525 170" stroke="#16a34a" stroke-width="8" fill="none"/><g transform="translate(300 150)"><ellipse cx="0" cy="0" rx="150" ry="55" fill="#9ca3af"/><ellipse cx="150" cy="10" rx="50" ry="38" fill="#9ca3af"/><path d="M-140 0 Q-210 -50 -230 0 Q-210 50 -140 0Z" fill="#9ca3af"/><circle cx="170" cy="0" r="5" fill="#111827"/><ellipse cx="60" cy="50" rx="30" ry="10" fill="#6b7280"/></g><circle cx="480" cy="80" r="8" fill="none" stroke="#e0f2fe" stroke-width="3"/><circle cx="500" cy="55" r="5" fill="none" stroke="#e0f2fe" stroke-width="3"/>`,
 train: `<rect width="600" height="300" fill="#fde7c4"/><rect y="235" width="600" height="8" fill="#78350f"/><rect x="180" y="160" width="95" height="70" rx="8" fill="#5b3214"/><rect x="192" y="172" width="70" height="20" rx="4" fill="#8b5a2b"/><circle cx="202" cy="236" r="12" fill="#3b1d0a"/><circle cx="253" cy="236" r="12" fill="#3b1d0a"/><rect x="285" y="160" width="95" height="70" rx="8" fill="#5b3214"/><rect x="297" y="172" width="70" height="20" rx="4" fill="#8b5a2b"/><circle cx="307" cy="236" r="12" fill="#3b1d0a"/><circle cx="358" cy="236" r="12" fill="#3b1d0a"/><rect x="390" y="160" width="95" height="70" rx="8" fill="#5b3214"/><rect x="402" y="172" width="70" height="20" rx="4" fill="#8b5a2b"/><circle cx="412" cy="236" r="12" fill="#3b1d0a"/><circle cx="463" cy="236" r="12" fill="#3b1d0a"/><rect x="495" y="160" width="95" height="70" rx="8" fill="#5b3214"/><rect x="507" y="172" width="70" height="20" rx="4" fill="#8b5a2b"/><circle cx="517" cy="236" r="12" fill="#3b1d0a"/><circle cx="568" cy="236" r="12" fill="#3b1d0a"/><rect x="40" y="130" width="130" height="100" rx="10" fill="#4a2810"/><rect x="60" y="90" width="28" height="45" fill="#4a2810"/><circle cx="74" cy="70" r="16" fill="#d6d3d1" opacity=".8"/><circle cx="62" cy="236" r="16" fill="#3b1d0a"/><circle cx="140" cy="236" r="16" fill="#3b1d0a"/>`,
 laser: `<rect width="600" height="300" fill="#0f172a"/><rect y="230" width="600" height="70" fill="#1e293b"/><rect x="40" y="170" width="70" height="60" rx="6" fill="#64748b"/><line x1="105" y1="185" x2="490" y2="120" stroke="#ef4444" stroke-width="6"/><line x1="105" y1="185" x2="490" y2="120" stroke="#fecaca" stroke-width="2"/><rect x="490" y="95" width="16" height="135" fill="#94a3b8"/><rect x="470" y="85" width="60" height="40" rx="4" fill="#1d4ed8"/><ellipse cx="420" cy="215" rx="13" ry="11" fill="#fef3c7"/><ellipse cx="440" cy="205" rx="13" ry="11" fill="#fef3c7"/><ellipse cx="455" cy="220" rx="13" ry="11" fill="#fef3c7"/><ellipse cx="435" cy="225" rx="13" ry="11" fill="#fef3c7"/><ellipse cx="400" cy="222" rx="13" ry="11" fill="#fef3c7"/><path d="M390 230 L470 230 L460 200 L400 200Z" fill="#dc2626" opacity=".9"/>`,

 romanlmc: `<rect width="600" height="300" fill="#050816"/><ellipse cx="300" cy="150" rx="230" ry="95" fill="#6366f1" opacity=".25" transform="rotate(-20 300 150)"/><ellipse cx="300" cy="150" rx="150" ry="55" fill="#a5b4fc" opacity=".35" transform="rotate(-20 300 150)"/>${Array.from({length:160},(_, i)=>`<circle cx="${300+Math.cos(i*2.4)*(i*1.5%220)}" cy="${150+Math.sin(i*2.4)*(i*0.7%90)}" r="${1+(i%3)*0.7}" fill="#fff" opacity=".8"/>`).join('')}<rect x="20" y="20" width="560" height="260" fill="none" stroke="#fde68a" stroke-width="3" stroke-dasharray="10 8"/>`,
 longhair: `<rect width="600" height="300" fill="#fbcfe8"/><rect x="60" y="250" width="480" height="8" fill="#be185d" opacity=".4"/><circle cx="130" cy="70" r="34" fill="#fcd9b6"/><rect x="108" y="100" width="44" height="90" rx="16" fill="#ec4899"/><path d="M96 60 Q130 20 164 60 L168 250 Q300 300 450 240 Q520 215 540 240 Q500 280 420 280 Q300 295 150 260 Q95 200 96 60Z" fill="#451a03"/><rect x="108" y="190" width="14" height="50" fill="#fcd9b6"/><rect x="138" y="190" width="14" height="50" fill="#fcd9b6"/><text x="400" y="120" font-size="46" font-weight="800" fill="#9d174d" font-family="Inter" text-anchor="middle">??? cm</text>`,
 backflip: `<rect width="600" height="300" fill="#bae6fd"/><rect y="250" width="600" height="50" fill="#65a30d"/><line x1="470" y1="250" x2="470" y2="70" stroke="#475569" stroke-width="8"/><rect x="440" y="60" width="70" height="46" fill="#fff" stroke="#475569" stroke-width="4"/><ellipse cx="440" cy="112" rx="26" ry="6" fill="none" stroke="#ea580c" stroke-width="5"/><g transform="translate(220 120) rotate(200)"><circle cx="-40" cy="30" r="26" fill="none" stroke="#111827" stroke-width="6"/><circle cx="40" cy="30" r="26" fill="none" stroke="#111827" stroke-width="6"/><path d="M-40 30 L-5 -5 L30 -5 L40 30 M-5 -5 L0 30 Z" stroke="#dc2626" stroke-width="6" fill="none"/><circle cx="-6" cy="-40" r="12" fill="#fcd9b6"/><rect x="-14" y="-28" width="16" height="30" rx="6" fill="#2563eb"/></g><path d="M130 250 Q170 90 330 180" stroke="#fff" stroke-width="3" stroke-dasharray="6 8" fill="none"/>`,
 burrito: `<rect width="600" height="300" fill="#fde68a"/><rect y="230" width="600" height="70" fill="#d97706" opacity=".5"/><g transform="translate(300 150) rotate(-12)"><rect x="-130" y="-50" width="260" height="100" rx="50" fill="#f5deb3"/><rect x="-130" y="-50" width="120" height="100" rx="50" fill="#fff7e0"/><path d="M-110 -50 Q-90 0 -110 50" stroke="#d6b27a" stroke-width="4" fill="none"/><circle cx="130" cy="-5" r="28" fill="#16a34a"/><circle cx="125" cy="0" r="14" fill="#dc2626"/></g><circle cx="500" cy="70" r="40" fill="#fff" stroke="#374151" stroke-width="5"/><line x1="500" y1="70" x2="500" y2="44" stroke="#374151" stroke-width="5"/><line x1="500" y1="70" x2="520" y2="80" stroke="#ef4444" stroke-width="4"/>`,
};
const TAGS = '\n\n#flashcards #didyouknow #learning #facts #flashthem';
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

function html(f, side, n, total) {
  if (f.twist) return hookHtml(f, side);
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
   <div style="flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center;gap:${f.art?30:44}px;padding:${f.art?'24px 0':'0'}">
    ${f.art?`<svg viewBox="0 0 600 300" style="width:${side==='a'?'50%':'100%'};align-self:center;border-radius:36px;flex:none">${arts[f.art]}</svg>`:''}<div><div style="font-size:30px;font-weight:700;letter-spacing:5px;color:${secondary};margin-bottom:${f.art?20:36}px">QUESTION</div>
     <div style="font-size:${f.art?(side==='q'?60:46):(side==='q'?84:62)}px;line-height:1.18;font-weight:700">${esc(f.q)}</div></div>
    ${side==='a'?`<div style="height:3px;background:${secondary};opacity:.45"></div>
    <div><div style="font-size:30px;font-weight:700;letter-spacing:5px;color:${secondary};margin-bottom:36px">ANSWER</div>
     <div style="font-size:${f.art?44:56}px;line-height:1.25;font-weight:500">${esc(f.a)}</div></div>`:''}
   </div>
   <div style="display:flex;justify-content:space-between;font-size:30px;color:${secondary};font-weight:500">
     <span>Flash Them</span><span>${side==='q'?'Swipe for the answer →':`${n} / ${total}`}</span></div>
  </div></div></body></html>`;
}


// Hook format (cards with a "twist" field): kicker + short curiosity question on the front,
// big punchline + twist on the back. See README "Card copy format".
function hookHtml(f, side) {
  const [c1, c2, dark] = themes[f.theme];
  const primary = dark ? '#fff' : 'rgb(31,31,31)';
  const secondary = dark ? 'rgba(255,255,255,.72)' : 'rgba(31,31,31,.55)';
  const pill = dark ? 'rgba(0,0,0,.28)' : 'rgba(255,255,255,.55)';
  const accent = dark ? '#fde047' : '#c2410c';
  const label = t => `<div style="font-size:30px;font-weight:800;letter-spacing:5px;color:${accent};margin-bottom:22px">${esc(t)}</div>`;
  const art = f.art ? `<svg viewBox="0 0 600 300" style="width:${side==='a'?'46%':'100%'};align-self:center;border-radius:36px;flex:none">${arts[f.art]}</svg>` : '';
  const front = `${art}<div>${label(f.hook || 'GUESS BEFORE YOU SWIPE')}
     <div style="font-size:${f.art?64:88}px;line-height:1.15;font-weight:800">${esc(f.q)}</div></div>`;
  const back = `${art}<div style="font-size:34px;line-height:1.3;font-weight:600;color:${secondary}">${esc(f.q)}</div>
    <div style="height:3px;background:${secondary};opacity:.35"></div>
    <div>${label('ANSWER')}<div style="font-size:${f.art?74:92}px;line-height:1.1;font-weight:800">${esc(f.a)}</div></div>
    <div style="font-size:${f.art?40:46}px;line-height:1.3;font-weight:500">${esc(f.twist)}</div>`;
  return `<html><body style="margin:0"><div style="width:1080px;height:1350px;box-sizing:border-box;padding:64px;
  background:#f2f2f7;font-family:Inter,'Helvetica Neue',sans-serif;display:flex">
  <div style="flex:1;border-radius:72px;padding:84px 72px;box-sizing:border-box;display:flex;flex-direction:column;
   background:linear-gradient(135deg,${rgb(...c1)},${rgb(...c2)});color:${primary};box-shadow:0 36px 90px rgba(0,0,0,.18)">
   <div style="display:flex;align-items:center;gap:20px;align-self:flex-start;background:${pill};
     padding:14px 30px 14px 22px;border-radius:999px;font-weight:600;font-size:34px">
     <span style="font-size:44px">${f.emoji}</span>${esc(f.deck)}</div>
   <div style="flex:1;display:flex;flex-direction:column;justify-content:center;text-align:center;gap:${side==='a'?26:34}px;padding:24px 0">
    ${side==='q'?front:back}
   </div>
   <div style="display:flex;justify-content:space-between;font-size:30px;color:${secondary};font-weight:500">
     <span>Flash Them</span><span>${side==='q'?'Guess, then swipe →':'Follow @flash_them_cards'}</span></div>
  </div></div></body></html>`;
}

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
const manifest = [];
const [lo, hi] = (process.env.ONLY || `1-${facts.length}`).split('-').map(Number);
for (const [i, f] of facts.entries()) {
  const id = String(i + 1).padStart(3, '0');
  if (i + 1 >= lo && i + 1 <= (hi || lo)) for (const side of ['q', 'a']) {
    await page.setContent(html(f, side, i + 1, facts.length));
    await page.screenshot({ path: path.join(out, `${id}-${side}.jpg`), type: 'jpeg', quality: 92 });
  }
  manifest.push({ day: i + 1, caption: f.twist ? `${f.caption}\n\nGuess in the comments, then swipe for the answer 👉` + TAGS : `${f.caption}\n\nQ: ${f.q}\nSwipe for the answer 👉\n\n#flashcards #didyouknow #learning #facts #flashthem`,
    question_url: `${BASE}/${id}-q.jpg`, answer_url: `${BASE}/${id}-a.jpg`, source: f.source });
}
fs.writeFileSync(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 1));
await browser.close();
console.log(`rendered ${facts.length} pairs`);
