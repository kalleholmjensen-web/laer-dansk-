// Tekst og grafik oven på de 3D-renderede billeder. Billederne laves af blender/film.py (24 billeder pr. sekund).
import {TM,g,c,CREAM,NAVY,RED,YEL,GREEN,clamp,lerp,back,p,W,rr,tx,al,at,line,check,head,pill,page,signText,brand} from '../common/stage.js';
const FPS=24;let IM=null,PT={};
const js=(u)=>new Promise((r,x)=>{const q=new XMLHttpRequest();q.open('GET',u);q.onload=()=>r(JSON.parse(q.responseText));q.onerror=x;q.send()});
const N=()=>Math.round(TM.dur*FPS);
window.pre=async(t,cv)=>{if(!PT.op){PT.op=await js('pts_op.json');PT.hus=await js('pts_hus.json')}const f=cv?COV:Math.min(N()-1,Math.round(t*FPS));const i=new Image();i.src=`full/f${String(f).padStart(4,'0')}.jpg`;await i.decode();IM=i};
const COV=11;
const bg=()=>{g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(IM,0,0,1080,1920)};
const pop=(t,s,d=.25)=>p(t,s,d,x=>x);
const px=(o,k,t)=>{const f=Math.min(N()-1,Math.round(t*FPS)),q=PT[o][f];return q&&q[k]?[q[k][0]*1080,(1-q[k][1])*1920]:null};
/* lodret mål mellem to punkter i 3D-billedet */
const mark=(a,b,k,txt,lx)=>{if(!a||!b||k<=0)return;const x=lx,y0=a[1],y1=lerp(a[1],b[1],k);for(const[col,w]of[[NAVY,26],[YEL,14]]){line(x,y0,x,y1,col,w);line(x-38,y0,x+38,y0,col,w);if(k>.9)line(x-38,y1,x+38,y1,col,w)}if(txt)pill(txt,x-(x>800?150:-150),(y0+y1)/2,58,YEL,NAVY,back(clamp(k*2-1)))};
const D={
hook(t,s){bg();const d=W('hook',"don't")-.08;if(t<d)head([['WHO BENT',NAVY],['THIS WING?',RED]],1,390,128);else head([["DON'T MAKE",NAVY],['IT STIFF',RED]],pop(t,d,.22),390,132)},
stiff(t,s){bg();const e=W('stiff','straight')-.1;if(t<e)head([['STIFF WING',RED]],pop(t,s+.05)*2,430,148);else head([['EVERY BUMP',NAVY],['HITS YOU',RED]],pop(t,e+.05),390,136)},
flex(t,s){bg();const e=W('flex','like')-.08;if(t<e)head([['BENDY WING',NAVY],['SOAKS IT UP',GREEN]],pop(t,s+.05),390,130);else head([['LIKE CAR',NAVY],['SPRINGS',RED]],pop(t,e+.05),390,146)},
strange(t,s){bg();const i=W('strange','in')-.05,b=W('strange','bent')-.05,n=W('strange','twentyfive')-.05;
 if(t<i)head([['IT GETS',NAVY],['STRANGER',RED]],pop(t,W('strange','gets')-.05),390,146);else if(t<n)head([['THEY BENT IT',NAVY],['ON PURPOSE',RED]],pop(t,b),390,122);else head([['25 FEET UP',RED]],pop(t,n)*2,430,150);
 if(t>b)mark(px('op','t0',t),px('op','t1',t),clamp(p(t,b,1.75,x=>x*x*(3-2*x))),t>n?'25 FT':null,Math.min(985,(px('op','t0',t)||[985])[0]+20))},
house(t,s){bg();const h=W('house','twostory')-.1;if(t<h)head([['THAT HIGH?',NAVY]],pop(t,s+.05)*2,430,148);else head([['A TWO-STORY',NAVY],['HOUSE',RED]],pop(t,h),390,132);if(t>h)mark(px('hus','h0',t),px('hus','h1',t),clamp(p(t,h,.45)),'25 FT',Math.min(980,(px('hus','h0',t)||[980])[0]+60))},
held(t,s){bg();const h=W('held','held')-.08;head([['THE WINGS',NAVY],['HELD',GREEN]],pop(t,h-.25),390,150);check(540,1235,120,back(pop(t,h)))},
next(t,s){bg();const q=back(pop(t,s));if(q>0)at(540,455,q,-.03,()=>{rr(-370,-95,740,190,34,NAVY,CREAM,8);tx('NEXT TIME',0,6,128,CREAM)})},
sign(t,s){const L=TM.dur;bg();if(t<L-.12){signText(t,s);pill('FOLLOW FOR #9',540,1530,74,RED,CREAM,back(p(t,W('sign','on')-.05,.25,x=>x)))}else head([['WHO BENT',NAVY],['THIS WING?',RED]],p(t,L-.12,.12,x=>x),390,128)}};
page(D,{cover(){bg();brand();head([['WHO BENT',NAVY]],2,390,138);head([['THIS WING?',RED]],2,545,152)}});
