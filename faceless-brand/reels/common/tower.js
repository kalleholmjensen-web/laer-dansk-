// Skyskraber med kugle (cliffhanger i Reel 05, hovedrolle i Reel 06)
import {THREE,g,NAVY,CREAM,RED,YEL,STEEL,lerp,clamp,line,al,scene,v3,pr,lam,mesh,rr} from './stage.js';
const G4=(rt,rb,h)=>new THREE.CylinderGeometry(rt*1.414,rb*1.414,h,4,1).rotateY(Math.PI/4).toNonIndexed();
const flat=q=>{q.computeVertexNormals();return q};
export const H=19;
export function tower(){const o=new THREE.Group();scene.add(o);const S=[];const seg=(rt,rb,h,y,c)=>{const m=new THREE.Group();o.add(m);const b=new THREE.Mesh(flat(G4(rt,rb,h)),lam(c));b.castShadow=true;m.add(b);const k=new THREE.Mesh(G4(rt+.075,rb+.075,h+.15),new THREE.MeshBasicMaterial({color:NAVY,side:THREE.BackSide}));m.add(k);S.push([m,y+h/2]);return m};
 seg(1.55,2.15,3.2,0,'#7DB5A6');for(let i=0;i<8;i++){const y=3.2+i*1.32,m=seg(1.62,1.22,1.24,y,i%2?'#8CC4B4':'#7DB5A6');for(let k=0;k<3;k++){const f=(k+.8)/3.4,r=lerp(1.22,1.62,f)+.012;const w=new THREE.Mesh(G4(r+.02,r-.02,.13),new THREE.MeshBasicMaterial({color:'#2F5D63'}));w.position.y=-.62+1.24*f;m.add(w)}}
 seg(.95,1.1,1.1,13.76,'#7DB5A6');seg(.55,.7,.9,14.86,'#8CC4B4');seg(.1,.2,2.8,15.76,'#F7C531');
 const at_=(y,s)=>[s*Math.pow(y/H,1.7),s*1.7*Math.pow(Math.max(0,y-1.2)/H,.7)/H];
 return{o,set(s){for(const[m,y]of S){const[x,a]=at_(y,s);m.position.set(x,y,0);m.rotation.z=-a}},at:(y,s)=>at_(y,s)}}
/* nærbillede: rummet øverst i tårnet. lean = husets hældning, ang = kuglens vinkel mod lodret */
export const ROOM=new THREE.Group();scene.add(ROOM);
const FR=new THREE.Group();ROOM.add(FR);const bx=(w,h,d,x,y,z,c,o=.05)=>{const m=mesh(new THREE.BoxGeometry(w,h,d),lam(c),0,FR);m.position.set(x,y,z);if(o){const e=new THREE.Mesh(new THREE.BoxGeometry(w+o*2,h+o*2,d+o*2),new THREE.MeshBasicMaterial({color:NAVY,side:THREE.BackSide}));m.add(e)}return m};
bx(11,.7,5,0,-3.6,0,'#EFE9DE',.07);bx(11,.8,5,0,6.9,0,'#EFE9DE',.07);for(const x of[-4.9,4.9])for(const z of[-1.9])bx(.8,10,.8,x,1.65,z,'#7DB5A6',.07);bx(11,.35,.4,0,-1.2,-2.1,'#5E9A8C',.05);bx(11,.35,.4,0,3.6,-2.1,'#5E9A8C',.05);
const PEN=new THREE.Group();ROOM.add(PEN);const LEN=6.0,BR=2.15;{const P=[];const n=13;for(let i=0;i<n;i++){const a=-1+2*i/n,b=-1+2*(i+1)/n,m=(a+b)/2,r=Math.sqrt(1-m*m)*BR;P.push(new THREE.Vector2(r,a*BR),new THREE.Vector2(r,b*BR-.03))}P.unshift(new THREE.Vector2(.001,-BR));P.push(new THREE.Vector2(.001,BR));const q=new THREE.LatheGeometry(P,56);const m=mesh(q,lam('#F7C531',{side:THREE.DoubleSide}),0,PEN);m.position.y=-LEN;const e=new THREE.Mesh(new THREE.SphereGeometry(BR+.13,48,32),new THREE.MeshBasicMaterial({color:NAVY,side:THREE.BackSide}));e.position.y=-LEN;PEN.add(e);
 for(const[x,z]of[[-1.3,.9],[1.3,.9],[-1.3,-.9],[1.3,-.9]]){const L=LEN-.9;const c=mesh(new THREE.CylinderGeometry(.075,.075,L,8),lam(NAVY),0,PEN);c.position.set(x,-L/2,z)}}
const PIS=[-1,1].map(s=>{const m=mesh(new THREE.CylinderGeometry(.17,.17,1,10),lam(RED),.04,ROOM);m.s=s;return m});
export function setRoom(lean,ang){FR.rotation.z=0;ROOM.rotation.z=-lean;PEN.position.set(0,6.5,0);PEN.rotation.z=ang+lean;const a=PEN.rotation.z,bxx=Math.sin(a)*LEN,by=6.5-Math.cos(a)*LEN;for(const m of PIS){const A=v3(m.s*4.1,-3.2,.6),B=v3(bxx+m.s*1.5,by-1.35,.6),d=B.clone().sub(A);m.position.copy(A).add(B).multiplyScalar(.5);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(v3(0,1,0),d.normalize())}ROOM.updateMatrixWorld(true);return{ball:PEN.localToWorld(v3(0,-LEN,0)),piv:PEN.localToWorld(v3(0,0,0))}}
export function sky(t,storm=0){const q=g.createLinearGradient(0,200,0,1600);q.addColorStop(0,storm?'#2C3E5E':'#8FC0DB');q.addColorStop(1,storm?'#6F88A3':'#E4EEE9');g.fillStyle=q;g.fillRect(0,0,1080,1920);
 const cl=(X,y,s,c)=>{g.fillStyle=c;for(const[a,b,r]of[[0,0,70],[80,-34,86],[170,-6,72],[85,24,80]]){g.beginPath();g.arc(X+a*s,y+b*s,r*s,0,7);g.fill()}};[[60,760,.9],[700,900,.7],[980,650,1.1],[1400,1050,.8]].forEach(([x,y,s])=>cl(((x-t*(storm?420:60)*s)%1800+1800)%1800-300,y,s,storm?'#5A708F':'#fff'));
 if(storm)al(.55,()=>{for(let i=0;i<70;i++){const u=(t*2.2+i*.618)%1,x=1250-((i*193)%1500)-u*420+200,y=-100+u*2000;line(x,y,x-34,y+110,'#CFE0EC',4)}})}
export function city(y,storm=0){const B=[[0,150,170],[130,110,260],[230,140,120],[720,130,220],[830,120,140],[930,160,280]];for(const[x,w,h]of B)rr(x,y-h,w,h+500,6,storm?'#3B4F70':'#B9C7C4',NAVY,7);g.fillStyle=storm?'#4A5B75':'#CFC5B2';g.fillRect(0,y,1080,1920-y);line(0,y,1080,y,NAVY,8)}
