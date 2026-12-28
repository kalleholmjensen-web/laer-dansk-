// Fælles 3D-klodser: kasser med kant, små bevægelser, spor med sten
import {THREE,g,CREAM,NAVY,RED,YEL,STEEL,clamp,lerp,back,p,rr,tx,at,line,scene,v3,lam,mesh} from './stage.js';
export const GLOW='#FF9A3D';
export const hull=(m,o=.07,col=NAVY)=>{const e=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({color:col,side:THREE.BackSide}));m.geometry.computeBoundingBox();const s=m.geometry.boundingBox.getSize(v3(0,0,0));e.scale.set(1+2*o/s.x,1+2*o/s.y,1+2*o/s.z);m.add(e);return m};
export const box=(w,h,d,col,par,x=0,y=0,z=0,o=.07,mat)=>{const m=mesh(new THREE.BoxGeometry(w,h,d),mat||lam(col),0,par);m.position.set(x,y,z);if(o)hull(m,o);return m};
export const pop=(t,t0)=>p(t,t0,.25,x=>x);
export const spr=(t,t0)=>t<t0?0:1-Math.exp(-(t-t0)*9)*Math.cos((t-t0)*19);
export const glow=(x,y,r,a=.5,c='255,154,61')=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${c},${a})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
export const sky=(t,v=60,a='#8FC0DB',b='#E4EEE9',C=[[60,720,.8],[700,900,1],[980,640,.6]])=>{const q=g.createLinearGradient(0,200,0,1300);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,1080,1920);g.fillStyle='rgba(255,255,255,.85)';for(const[X,y,k]of C){const x=((X+t*v*k)%1500+1500)%1500-300;for(const[u,w,r]of[[0,0,70],[80,-34,86],[170,-6,72],[85,24,80]]){g.beginPath();g.arc(x+u*k,y+w*k,r*k,0,7);g.fill()}}};
export const follow=(n,k)=>{if(k>0)at(540,455,back(k),-.03,()=>{rr(-430,-95,860,190,34,RED,CREAM,10);tx('FOLLOW FOR #'+n,0,6,102,CREAM)})};
export const flash=(a)=>{if(a>0){g.fillStyle=`rgba(240,80,42,${a})`;g.fillRect(0,0,1080,1920)}};
/* ---- spor på sten, skåret over foran ved z=ZF ---- */
export const ZF=7;
let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
export const LAND=new THREE.Group(),TRK=new THREE.Group();scene.add(LAND,TRK);
box(70,1,70,'#A9BE8C',LAND,0,-3.3,ZF-35,0);box(70,12,69.9,'#A87B4B',LAND,0,-9.8,ZF-35.02,0);
for(let i=0;i<46;i++){const m=new THREE.Mesh(new THREE.CircleGeometry(.12+rn()*.3,7),new THREE.MeshBasicMaterial({color:i%3?'#8E6438':'#C39A66'}));m.position.set((rn()-.5)*24,-4.4-rn()*7,ZF-.04);LAND.add(m)}
for(const m of[-1,1])for(const[w,a,b]of[[.5,0,-.28],[.18,-.28,-.75],[.92,-.75,-.92]]){const x=m*2.55;const q=box(w,a-b,64,STEEL,TRK,x,(a+b)/2,ZF-32.2,.05)}
for(let i=0;i<25;i++)box(8,.55,1.15,'#B98A54',TRK,0,-1.2,ZF-1-i*2.6,.06);
/* sten: skarpe og runde */
const jit=(()=>{const q=new THREE.IcosahedronGeometry(1,0),A=q.attributes.position,M=new Map();for(let i=0;i<A.count;i++){const k=[A.getX(i),A.getY(i),A.getZ(i)].map(v=>v.toFixed(3)).join();if(!M.has(k))M.set(k,.72+rn()*.5);const f=M.get(k);A.setXYZ(i,A.getX(i)*f,A.getY(i)*f*.85,A.getZ(i)*f)}q.computeVertexNormals();return q})();
export const R=[];const topY=x=>-1.0-Math.max(0,Math.abs(x)-4.7)*.62;
const add=(x,y,z)=>R.push({x:x+(rn()-.5)*.3,y:y+(rn()-.5)*.16,z:z+(rn()-.5)*.3,s:.36+rn()*.17,a:rn()*6,b:rn()*6,d:rn(),c:rn()});
for(let z=ZF-.4;z>-42;z-=z>-14?.62:.95)for(let x=-7.9;x<=7.9;x+=z>-14?.62:.95){const tie=Math.abs(((ZF-1-z)/2.6)-Math.round((ZF-1-z)/2.6))*2.6<.62&&Math.abs(x)<4.1;add(x,topY(x)-(tie?.75:.32),z)}
for(let y=-1.55;y>-3;y-=.55)for(let x=-7.7;x<=7.7;x+=.6)if(y<topY(x)-.2)add(x,y,ZF-.12);
const GC=['#8D97A6','#A7B0BD','#77818F','#BCC3CC'];
const mk=(geo,flat)=>{const o=new THREE.Group();scene.add(o);const q=new THREE.InstancedMesh(geo,lam('#fff',flat?{flatShading:true}:{}),R.length),e=new THREE.InstancedMesh(geo,new THREE.MeshBasicMaterial({color:NAVY,side:THREE.BackSide}),R.length);q.castShadow=false;q.receiveShadow=true;q.frustumCulled=e.frustumCulled=false;const c=new THREE.Color();R.forEach((r,i)=>q.setColorAt(i,c.set(flat?GC[Math.floor(r.c*4)]:['#E8D9B8','#D9C49A','#F1E7CF','#CDB588'][Math.floor(r.c*4)])));o.add(q,e);o.q=q;o.e=e;return o};
export const SHARP=mk(jit,true),ROUND=mk(new THREE.SphereGeometry(.95,12,9),false);
const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler();
/* f(sten,i) → [dx,dy,dz,drej,skala] */
export const stones=(o,f)=>{R.forEach((r,i)=>{const[a,b,c,w,s]=f?f(r,i):[0,0,0,0,1];E.set(r.a+w,r.b,w*.7);Q.setFromEuler(E);const P=v3(r.x+a,r.y+b,r.z+c),k=r.s*s;M4.compose(P,Q,v3(k,k,k));o.q.setMatrixAt(i,M4);const h=s>0?k+.045:0;M4.compose(P,Q,v3(h,h,h));o.e.setMatrixAt(i,M4)});o.q.instanceMatrix.needsUpdate=o.e.instanceMatrix.needsUpdate=true};
stones(SHARP);stones(ROUND);
export const TRACKSET=[LAND,TRK,SHARP,ROUND];
