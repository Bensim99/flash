// node render.js <builddir> stills t1 t2 ...   -> builddir/stills.jpg contact sheet + still_<t>.jpg
// node render.js <builddir> video <duration> <out.mp4>
const {chromium}=require('playwright');const {spawn,spawnSync}=require('child_process');const fs=require('fs');const path=require('path');
(async()=>{const [dir,mode,...rest]=process.argv.slice(2);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>{console.error('PAGE ERROR',e.message);process.exitCode=1;});
await p.goto('file://'+path.resolve(dir,'engine.html'));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);
if(mode==='stills'){const files=[];for(const t of rest){const d=await p.evaluate(([t])=>frame(t,.85),[+t]);const f=path.join(dir,`still_${t}.jpg`);fs.writeFileSync(f,Buffer.from(d,'base64'));files.push(f);}
  const cols=Math.min(files.length,6);const rows=Math.ceil(files.length/cols);
  spawnSync('ffmpeg',['-v','error','-y',...files.flatMap(f=>['-i',f]),'-filter_complex',files.map((_,i)=>`[${i}]scale=270:480[s${i}]`).join(';')+';'+files.map((_,i)=>`[s${i}]`).join('')+`xstack=inputs=${files.length}:layout=`+files.map((_,i)=>`${(i%cols)*270}_${Math.floor(i/cols)*480}`).join('|')+`:fill=black`,path.join(dir,'stills.jpg')],{stdio:'inherit'});
  console.log('stills ->',path.join(dir,'stills.jpg'));}
else{const dur=+rest[0],out=rest[1];
 const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-i',path.join(dir,'mix.wav'),'-c:v','libx264','-preset','slow','-b:v','4200k','-maxrate','4800k','-bufsize','9600k','-pix_fmt','yuv420p','-profile:v','high','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart','-shortest',out],{stdio:['pipe','inherit','inherit']});
 const N=Math.round(dur*30);
 for(let i=0;i<N;i++){const d=await p.evaluate(([t])=>frame(t,.92),[i/30]);if(!ff.stdin.write(Buffer.from(d,'base64')))await new Promise(r=>ff.stdin.once('drain',r));}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));}
await b.close();})();
