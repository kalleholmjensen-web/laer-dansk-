// Fælles tegnehjælpere og brandstil for Wrong on Purpose
export const c=document.getElementById('c'),g=c.getContext('2d');
const CREAM='#F5EDDC',NAVY='#1C2947',RED='#F0502A',YEL='#F7C531',YELD='#DDA51C',WOOD='#D9AE78',WOODD='#B98A54',STEEL='#C9D1DB',GREY='#DAD0BC',GREEN='#2F8F6B';
export let TM=null;export const setTM=x=>{TM=x};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,k)=>a+(b-a)*k,io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,3);
const back=k=>{const s=1.7;return 1+(s+1)*Math.pow(k-1,3)+s*Math.pow(k-1,2)};
const p=(t,s,d,f=io)=>f(clamp((t-s)/d));
const W=(sc,w,n=0)=>TM.words.filter(x=>x.scene==sc&&x.w.replace(/[^\w']/g,'').toLowerCase()==w)[n].s;
const SC=id=>TM.scenes.find(x=>x.id==id);
function rr(x,y,w,h,r,f,s=NAVY,lw=7){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s&&lw){g.lineWidth=lw;g.strokeStyle=s;g.lineJoin='round';g.stroke()}}
function tx(s,x,y,z,f=NAVY,al='center'){g.font=`800 ${z}px BG`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=f;g.fillText(s,x,y)}
function al(a,fn){if(a<=0)return;g.save();g.globalAlpha*=a;fn();g.restore()}
function at(x,y,s,r,fn){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);fn();g.restore()}
function line(x1,y1,x2,y2,col=NAVY,lw=7){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineWidth=lw;g.lineCap='round';g.strokeStyle=col;g.stroke()}
function arrow(x1,y1,x2,y2,col=NAVY,lw=16){const a=Math.atan2(y2-y1,x2-x1),h=lw*2.1;line(x1,y1,x2-Math.cos(a)*h*.6,y2-Math.sin(a)*h*.6,col,lw);g.save();g.translate(x2,y2);g.rotate(a);g.beginPath();g.moveTo(0,0);g.lineTo(-h*1.25,-h*.8);g.lineTo(-h*1.25,h*.8);g.closePath();g.fillStyle=col;g.lineJoin='round';g.lineWidth=6;g.strokeStyle=col;g.stroke();g.fill();g.restore()}
// pille med tekst
function pill(s,x,y,z,bg=NAVY,fg=CREAM,k=1){if(k<=0)return;at(x,y,k,0,()=>{g.font=`800 ${z}px BG`;const w=g.measureText(s).width+z*1.1;rr(-w/2,-z*.85,w,z*1.7,z*.45,bg,null,0);tx(s,0,z*.05,z,fg)})}
// mål-linje
function dim(x1,x2,y,s,col=NAVY,k=1,z=58){if(k<=0)return;const m=lerp(x1,x2,k);line(x1,y-28,x1,y+28,col,8);line(x1,y,m,y,col,8);if(k>.97)line(x2,y-28,x2,y+28,col,8);if(s)al(clamp(k*3-2),()=>pill(s,(x1+x2)/2,y,z,col,CREAM))}
function cross(x,y,s,k){if(k<=0)return;at(x,y,k,0,()=>{for(const [w,co] of [[44,CREAM],[28,RED]]){line(-s,-s,s,s,co,w);line(s,-s,-s,s,co,w)}})}
function check(x,y,s,k){if(k<=0)return;at(x,y,k,0,()=>{for(const [w,co] of [[42,CREAM],[26,GREEN]]){g.beginPath();g.moveTo(-s,0);g.lineTo(-s*.25,s*.7);g.lineTo(s,-s*.75);g.lineWidth=w;g.lineCap=g.lineJoin='round';g.strokeStyle=co;g.stroke()}})}
// overskrift øverst
function head(a,k,y=400,z=112){if(k<=0)return;const L=a.length;a.forEach((s,i)=>{const kk=back(clamp(k*1.6-i*.35));if(kk>0)at(540,y+i*z*1.02,Math.max(.01,kk),0,()=>tx(s[0],0,0,z,s[1]||NAVY))})}
const grain=(()=>{const q=document.createElement('canvas');q.width=540;q.height=960;const x=q.getContext('2d'),d=x.createImageData(540,960);let r=7;for(let i=0;i<d.data.length;i+=4){r=(r*1103515245+12345)&0x7fffffff;const v=(r>>16)&255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=13}x.putImageData(d,0,0);return q})();
const dots=(col)=>{g.fillStyle=col;for(let x=54;x<1080;x+=54)for(let y=54;y<1920;y+=54){g.beginPath();g.arc(x,y,3,0,7);g.fill()}};
const drawGrain=()=>{g.save();g.scale(2,2);g.drawImage(grain,0,0);g.restore()};
let NO='';export const setNo=n=>{NO=' #'+n};
function brand(){at(540,268,1,0,()=>{g.font='800 38px BG';const w=g.measureText('WRONG ON PURPOSE'+NO).width;rr(-w/2-28,-32,w+56,64,32,NAVY,null,0);tx('WRONG ON PURPOSE'+NO,0,2,38,CREAM)})}
const CH=()=>{const o=[];for(const s of TM.scenes){let cur=[];const ws=TM.words.filter(w=>w.scene==s.id);ws.forEach((w,i)=>{cur.push(w);const n=ws[i+1];const len=cur.reduce((a,b)=>a+b.w.length+1,0);if(!n||/[.,]$/.test(w.w)||(len+n.w.length>17&&!(/[.,]$/.test(n.w)&&len+n.w.length<25))){o.push(cur);cur=[]}})}return o};let CC=null;
function caps(t){CC=CC||CH();let a=null;for(let i=0;i<CC.length;i++){const q=CC[i],nx=CC[i+1];const end=Math.min(q.at(-1).e+.35,nx?nx[0].s-.04:99);if(t>=q[0].s-.04&&t<end)a=q}if(!a)return;
 const z=84;g.font=`800 ${z}px BG`;const sp=22,ws=a.map(w=>g.measureText(w.w).width),tot=ws.reduce((x,y)=>x+y+sp,-sp);const pop=lerp(.92,1,p(t,a[0].s-.04,.12,out));
 at(540,1530,pop*Math.min(1,900/tot),0,()=>{rr(-tot/2-38,-70,tot+76,140,28,NAVY,null,0);let x=-tot/2;a.forEach((w,i)=>{const on=t>=w.s-.02&&(!a[i+1]||t<a[i+1].s-.02);tx(w.w,x,4,z,on?YEL:CREAM,'left');x+=ws[i]+sp})})}
export{CREAM,NAVY,RED,YEL,STEEL,GREEN,clamp,lerp,io,out,back,p,W,SC,rr,tx,al,at,line,arrow,pill,dim,cross,check,head,dots,drawGrain,brand,caps};
