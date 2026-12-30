// node render.js <reel-mappe> <work-mappe med timing.json> [stills t1,t2,... | cover | video | part fra,til,ud.mp4]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{spawn,execFileSync}=require('child_process');
const [,,RD,WK,mode,arg]=process.argv,FPS=+(process.env.FPS||30),N=4;const tm=JSON.parse(fs.readFileSync(WK+'/timing.json'));
const B=path.resolve(WK,'bundle.js');execFileSync(path.resolve(WK,'node_modules/.bin/esbuild'),[path.resolve(RD,'scene.js'),'--bundle','--format=iife','--log-level=error','--outfile='+B],{env:{...process.env,NODE_PATH:path.resolve(WK,'node_modules')},stdio:'inherit'});
fs.writeFileSync(WK+'/page.html',`<!doctype html><meta charset=utf-8><style>@font-face{font-family:BG;src:url(file://${path.join(__dirname,'font.woff2')});font-weight:800}body{margin:0}canvas{display:block}</style><canvas id=c width=1080 height=1920></canvas><script src=bundle.js></script>`);
(async()=>{const go=()=>chromium.launch({args:['--allow-file-access-from-files','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),br=await go();
const mk=async(b=br)=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e);process.exit(1)});await p.goto('file://'+path.resolve(WK,'page.html'));await p.evaluate(x=>init(x),tm);return p};
const shot=(p,t,c,q)=>p.evaluate(async([t,c,q])=>{if(window.pre)await window.pre(t,c);draw(t,c);return document.getElementById('c').toDataURL(q?'image/jpeg':'image/png',q||undefined).split(',')[1]},[t,c,q]).then(s=>Buffer.from(s,'base64'));
if(mode=='cover'){fs.writeFileSync(arg,await shot(await mk(),0,true))}
else if(mode=='stills'){const p=await mk();for(const t of arg.split(','))fs.writeFileSync(`${WK}/s_${(+t).toFixed(2).padStart(5,'0')}.jpg`,await shot(p,+t,false,.9))}
else if(mode=='part'){const[a,b,out]=arg.split(','),p=await mk();const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','medium','-crf','14','-threads','1','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',out],{stdio:['pipe','inherit','inherit']});
for(let i=+a;i<+b;i++){const q=await shot(p,i/FPS,false,.97);if(!ff.stdin.write(q))await new Promise(r=>ff.stdin.once('drain',r));if((i-a)%20==0)console.log(out.slice(-6),i-a,'/',b-a)}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
else{const F=Math.round(tm.dur*FPS),seg=Math.ceil(F/N);
await Promise.all([...Array(N)].map(async(_,k)=>{const b=await go(),p=await mk(b);const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','medium','-crf','14','-threads','1','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',`${WK}/p${k}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=k*seg;i<Math.min(F,(k+1)*seg);i++){const q=await shot(p,i/FPS,false,.97);if(!ff.stdin.write(q))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close()}));
fs.writeFileSync(WK+'/l.txt',[...Array(N)].map((_,k)=>`file p${k}.mp4`).join('\n'));execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-i',WK+'/l.txt','-c','copy',WK+'/video.mp4'])}
await br.close()})()
