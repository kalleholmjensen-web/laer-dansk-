// Flyvindue i 3D (bruges i Reel 03's cliffhanger og Reel 04)
import {THREE,g,NAVY,CREAM,RED,YEL,STEEL,lerp,clamp,line,al,scene,v3,pr,lam,arrow,rr,tx,at} from './stage.js';
export const WW=4.6,WH=6.4;
export const rrPts=(w,h,r,n=14)=>{r=Math.max(.001,Math.min(r,w/2,h/2));const o=[];for(const[cx,cy,a]of[[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]])for(let i=0;i<=n;i++){const q=(a+i/n)*Math.PI/2;o.push([cx+Math.cos(q)*r,cy+Math.sin(q)*r])}return o};
const shp=(P)=>{const s=new THREE.Shape();P.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));s.closePath();return s};
export const grp=new THREE.Group();scene.add(grp);
const wall=new THREE.Mesh(new THREE.BufferGeometry(),lam('#EFE9DE')),frame=new THREE.Mesh(new THREE.BufferGeometry(),lam('#FFFFFF'));for(const m of[wall,frame]){m.castShadow=m.receiveShadow=true;grp.add(m)}
let last=-1;
export function setWindow(r){if(Math.abs(r-last)<1e-4)return;last=r;
 const a=new THREE.Shape([[-30,-30],[30,-30],[30,30],[-30,30]].map(q=>new THREE.Vector2(...q)));a.holes.push(shp(rrPts(WW+.9,WH+.9,r+.4)));
 const b=shp(rrPts(WW+1.1,WH+1.1,r+.5));b.holes.push(shp(rrPts(WW,WH,r)));
 wall.geometry.dispose();frame.geometry.dispose();wall.geometry=new THREE.ExtrudeGeometry(a,{depth:.5,bevelEnabled:false});wall.position.z=-.5;frame.geometry=new THREE.ExtrudeGeometry(b,{depth:.9,bevelEnabled:false});frame.position.z=-.55}
export const poly3=(P,z,col,lw,fill,ox=0,oy=0,close=true)=>{g.beginPath();P.forEach(q=>{const a=pr(v3(q[0]+ox,q[1]+oy,z));g.lineTo(a[0],a[1])});if(close)g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(col){g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.strokeStyle=col;g.stroke()}};
export function clouds(t,sp=60,top='#6FA9CF',bot='#CFE6EF'){const q=g.createLinearGradient(0,300,0,1500);q.addColorStop(0,top);q.addColorStop(1,bot);g.fillStyle=q;g.fillRect(0,0,1080,1920);
 [[100,1210,1],[620,1010,.7],[950,1330,1.2],[380,820,.55],[1300,900,.8],[1500,1240,1]].forEach(([x,y,s])=>{const X=((x-t*sp*s)%1800+1800)%1800-300;g.fillStyle='#fff';for(const[a,b,r]of[[0,0,70],[80,-34,86],[170,-6,72],[85,24,80]]){g.beginPath();g.arc(X+a*s,y+b*s,r*s,0,7);g.fill()}})}
// det flade lag ovenpå: rude, hul og konturer. hole: 0..1
export function windowInk(r,{hole=1,crack=0,t=0}={}){
 poly3(rrPts(WW+1.1,WH+1.1,r+.5),.35,NAVY,8);poly3(rrPts(WW,WH,r),.35,NAVY,8);
 g.save();g.beginPath();rrPts(WW,WH,r).forEach(q=>{const a=pr(v3(q[0],q[1],.1));g.lineTo(a[0],a[1])});g.clip();
 g.globalAlpha=.10;g.fillStyle='#fff';g.fillRect(0,0,1080,1920);g.globalAlpha=.30;for(const[x,w]of[[-1.5,.7],[-.35,.28]])poly3([[x,-4],[x+w,-4],[x+w+3,4],[x+3,4]],.1,null,0,'#fff');g.restore();
 if(hole>0){const c=pr(v3(0,-WH/2+.75,.12)),k=(pr(v3(.13,-WH/2+.75,.12))[0]-c[0])*hole;for(let i=0;i<14;i++){const a=i/14*6.283+.3,l=k*(2.0+((i*7)%5)*.32);al(.75,()=>line(c[0]+Math.cos(a)*k*1.5,c[1]+Math.sin(a)*k*1.5,c[0]+Math.cos(a)*l,c[1]+Math.sin(a)*l,'#fff',Math.max(2,k*.12)))}
  g.beginPath();g.arc(c[0],c[1],k,0,7);g.fillStyle='#33415F';g.fill();g.lineWidth=Math.max(4,k*.28);g.strokeStyle=RED;g.stroke()}
 if(crack>0)for(const[sx,sy]of[[1,1],[-1,1],[1,-1],[-1,-1]])crackLine(sx*WW/2,sy*WH/2,sx,sy,crack*2.6)}
export function crackLine(x,y,sx,sy,len,z=.36,w=1){const P=[[x-.03*sx,y-.03*sy]];const n=9;for(let i=1;i<=n;i++){const k=i/n;if(k*3>len+.34)break;P.push([x+sx*(k*2.6+(i%2?.10:-.08)),y+sy*(k*2.2+(i%2?-.10:.08))])}if(P.length>1){poly3(P,z,NAVY,20*w,null,0,0,false);poly3(P,z,RED,10*w,null,0,0,false)}}
export const holePos=()=>pr(v3(0,-WH/2+.75,.12));
