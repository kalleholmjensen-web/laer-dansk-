import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import {c,g,TM,setTM,CREAM,NAVY,RED,YEL,STEEL,GREEN,clamp,lerp,io,out,back,p,W,SC,rr,tx,al,at,line,arrow,dim,cross,check,dots,drawGrain,brand,caps} from '../common/lib.js';
/* ---- mål: 1 enhed = en murstens længde. Begge mure dækker samme stræk (SPAN). ---- */
const SPAN=14,LAM=7,ROWS=16,BH=.36,BD=.42,ARC=18,N=ARC*ROWS;          // bølget: 18 sten pr. skifte
const NSTR=SPAN*ROWS*2;                                               // lige mur i to lag: 14 x 2 pr. skifte
const curve=A=>{const T=[[0,0,0,0]];let s=0,x=0,z=0;const d=.02;while(s<ARC+1){x+=d;const nz=A*Math.sin(x/LAM*2*Math.PI);s+=Math.hypot(d,nz-z);z=nz;T.push([s,x,z,Math.atan(A*2*Math.PI/LAM*Math.cos(x/LAM*2*Math.PI))])}return T};
const arcAt=A=>{let s=0,z=0;for(let x=.02;x<=SPAN+1e-6;x+=.02){const n=A*Math.sin(x/LAM*2*Math.PI);s+=Math.hypot(.02,n-z);z=n}return s};
let AMP=1;{let a=.2,b=4;for(let i=0;i<30;i++){AMP=(a+b)/2;arcAt(AMP)>ARC?b=AMP:a=AMP}}
const cache={};const tab=m=>{const k=Math.round(m*200);return cache[k]||(cache[k]=curve(AMP*k/200))};
const on=(m,s)=>{const T=tab(m);let a=0,b=T.length-1;while(b-a>1){const q=(a+b)>>1;T[q][0]>s?b=q:a=q}const k=(s-T[a][0])/(T[b][0]-T[a][0]);const end=T.find(q=>q[0]>=ARC)[1];return{x:lerp(T[a][1],T[b][1],k)-end/2,z:lerp(T[a][2],T[b][2],k),r:T[a][3]}};
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(11);
/* overskrifter og piller som klistermærker med kant, så de altid kan læses */
let OL=CREAM;
function head(a,k,y=400,z=112){if(k<=0)return;a.forEach((q,i)=>{const kk=back(clamp(k*1.6-i*.35));if(kk<=0)return;at(540,y+i*z*1.02,Math.max(.01,kk),0,()=>{g.font=`800 ${z}px BG`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle=OL;g.strokeText(q[0],0,0);g.fillStyle=q[1]||NAVY;g.fillText(q[0],0,0)})})}
function pill(q,x,y,z,b=NAVY,f=CREAM,k=1){if(k<=0)return;at(x,y,k,0,()=>{g.font=`800 ${z}px BG`;const w=g.measureText(q).width+z*1.1;rr(-w/2,-z*.85,w,z*1.7,z*.45,b,CREAM,8);tx(q,0,z*.05,z,f)})}
/* ---- three ---- */
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.setClearColor(0,0);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1080/1920,.1,300);cam.setViewOffset(1080,1920,0,-150,1080,1920);
scene.add(new THREE.AmbientLight('#ffffff',1.9));const sun=new THREE.DirectionalLight('#fff3dd',2.3);sun.position.set(-9,17,12);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-20,right:20,top:20,bottom:-20,far:60});sun.shadow.bias=-.001;sun.shadow.normalBias=.03;scene.add(sun);
const ground=new THREE.Mesh(new THREE.CircleGeometry(140,64),new THREE.MeshBasicMaterial({color:'#A9BE8A'}));ground.rotation.x=-Math.PI/2;scene.add(ground);
const shade=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({color:NAVY,opacity:.28}));shade.rotation.x=-Math.PI/2;shade.position.y=.012;shade.receiveShadow=true;scene.add(shade);
class Bricks{constructor(n,col){this.n=n;const geo=new THREE.BoxGeometry(.955,BH-.035,BD);this.m=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:'#fff'}),n);this.o=new THREE.InstancedMesh(new THREE.BoxGeometry(1.0,BH+.03,BD+.07),new THREE.MeshBasicMaterial({color:NAVY,side:THREE.BackSide}),n);
  this.m.castShadow=this.m.receiveShadow=true;this.m.frustumCulled=this.o.frustumCulled=false;scene.add(this.m,this.o);this.base=[];for(let i=0;i<n;i++){const q=new THREE.Color(col);const v=.9+rnd()*.17;q.multiplyScalar(v);this.base.push(q)}this.tint(()=>0)}
 tint(f,col=YEL){const q=new THREE.Color(),y=new THREE.Color(col);for(let i=0;i<this.n;i++){q.copy(this.base[i]).lerp(y,f(i));this.m.setColorAt(i,q)}this.m.instanceColor.needsUpdate=true}
 set(i,P,Q,s=1,sx=1){M.compose(P,Q,V.set(s*sx,s,s));this.m.setMatrixAt(i,M);M.compose(P,Q,V.set(s,s,s));this.o.setMatrixAt(i,M)}
 done(){this.m.instanceMatrix.needsUpdate=this.o.instanceMatrix.needsUpdate=true}
 show(b){this.m.visible=this.o.visible=b}}
const M=new THREE.Matrix4(),V=new THREE.Vector3(),P=new THREE.Vector3(),Q=new THREE.Quaternion(),UP=new THREE.Vector3(0,1,0),XX=new THREE.Vector3(1,0,0);
const red=new Bricks(N,RED),blue=new Bricks(NSTR,'#8FA6BF');
const idx=i=>({r:Math.floor(i/ARC),k:i%ARC});
let SX=1;
function wavePos(i,m){const{r,k}=idx(i);const s=clamp(k+.5+(r%2?.25:-.25),.4,ARC-.4);const q=on(m,s);P.set(q.x,BH*(r+.5),q.z);Q.setFromAxisAngle(UP,-q.r);SX=1-clamp(Math.abs(on(m,Math.min(s+.25,ARC-.01)).r-on(m,s-.25).r)*2*BD*.5,0,.3);return s}
function putWave(m,o={}){for(let i=0;i<N;i++){const s=wavePos(i,m);P.z+=o.z||0;if(o.lean){const a=o.lean(s);const y=P.y;P.y=y*Math.cos(a);P.z+=y*Math.sin(a);Q.premultiply(new THREE.Quaternion().setFromAxisAngle(XX,a))}red.set(i,P,Q,o.sc?o.sc(i):1,SX)}red.done()}
function putStraight(layer2,z,sc){for(let i=0;i<NSTR;i++){const L=i>=NSTR/2?1:0,j=i%(NSTR/2),r=Math.floor(j/SPAN),k=j%SPAN;P.set(clamp(k+.5+(r%2?.25:-.25),.48,SPAN-.48)-SPAN/2,BH*(r+.5),z-(L?BD+.04+(1-layer2)*7:0));Q.identity();blue.set(i,P,Q,L&&layer2<=0?0:sc?sc(i):1)}blue.done()}
/* ---- kollaps: muren tipper samlet om foden, slipper og falder som løse sten ---- */
let REC=[];const HINGE=.62;
async function sim(){await RAPIER.init();const w=new RAPIER.World({x:0,y:-14,z:0});w.timestep=1/60;w.createCollider(RAPIER.ColliderDesc.cuboid(80,.5,80).setTranslation(0,-.5,0).setFriction(.8));
 const ang=t=>.62*Math.pow(t/HINGE,2.4);const a=ang(HINGE),om=(ang(HINGE)-ang(HINGE-.01))/.01;const bs=[];const steps=Math.round(HINGE*60);
 for(let f=0;f<steps;f++)REC.push([...Array(N)].map((_,i)=>{wavePos(i,0);const s=P.x,th=ang(f/60)*(1+.10*Math.sin(s*.7));const y=P.y;return[P.x,y*Math.cos(th)+.0,y*Math.sin(th),Math.sin(th/2),0,0,Math.cos(th/2)]}));
 for(let i=0;i<N;i++){const q=REC.at(-1)[i];const b=w.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(q[0],q[1],q[2]).setRotation({x:q[3],y:q[4],z:q[5],w:q[6]}));w.createCollider(RAPIER.ColliderDesc.cuboid(.475,BH/2-.012,BD/2-.01).setFriction(.6).setRestitution(.18),b);
  const h=Math.hypot(q[1],q[2]),e=h/6;b.setLinvel({x:(rnd()-.5)*2.4*e,y:-om*q[2]+(rnd()-.3)*1.6*e,z:om*q[1]*1.35+rnd()*3*e},true);b.setAngvel({x:om*(.7+rnd()),y:(rnd()-.5)*4*e,z:(rnd()-.5)*4*e},true);bs.push(b)}
 for(let f=0;f<150;f++){w.step();REC.push(bs.map(b=>{const t=b.translation(),r=b.rotation();return[t.x,t.y,t.z,r.x,r.y,r.z,r.w]}))}}
function putRec(sec){const F=REC[Math.round(clamp(sec*60,0,REC.length-1))];for(let i=0;i<N;i++){const q=F[i];P.set(q[0],q[1],q[2]);Q.set(q[3],q[4],q[5],q[6]);red.set(i,P,Q)}red.done()}
/* ---- papir ---- */
const PW=7,PH=4.7,NX=60,NY=24;const pg=new THREE.PlaneGeometry(1,1,NX,NY);
const pt=(()=>{const k=document.createElement('canvas');k.width=1024;k.height=700;const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1024,700);x.fillStyle='#B9CBE0';for(let y=90;y<700;y+=58)x.fillRect(0,y,1024,6);x.fillStyle=RED;x.fillRect(120,0,6,700);const t=new THREE.CanvasTexture(k);t.colorSpace=THREE.SRGBColorSpace;return t})();
const paper=new THREE.Mesh(pg,new THREE.MeshLambertMaterial({map:pt,side:THREE.DoubleSide}));paper.castShadow=true;scene.add(paper);let PF=null;
// flop 0..1: arket krummer og lægger sig; wave 0..1: bølge
function putPaper({flop=0,wave=0,y=0,rz=0,shiver=0}){const T=wave>0?curve(1.05*wave):null;const xs=[];if(T){const scl=ARC/ARC;for(let i=0;i<=NX;i++){const s=i/NX*PW;let j=0;while(T[j][0]<s)j++;xs.push([T[j][1],T[j][2]])}const m=xs[NX][0]/2;xs.forEach(q=>q[0]-=m)}
 PF=(u,v)=>{let X=(u-.5)*PW,Z=0;if(T){const f=u*NX,a=Math.min(NX-1,Math.floor(f)),k=f-a;X=lerp(xs[a][0],xs[a+1][0],k);Z=lerp(xs[a][1],xs[a+1][1],k)}
  let yy=0,zz=0;const st=24,h=v*PH/st;for(let i=0;i<st;i++){const q=(i+.5)/st*v;const th=clamp(flop*1.9-(1-q)*.55*(1-flop)*(flop>0?1:0),0,1)*Math.PI/2+shiver*q*Math.sin(u*3);yy+=Math.cos(th)*h;zz+=Math.sin(th)*h}
  return V.set(X,yy+y+.02,Z+zz).applyAxisAngle(new THREE.Vector3(0,0,1),rz).clone()};
 const A=pg.attributes.position;for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const q=PF(i/NX,1-j/NY);A.setXYZ(j*(NX+1)+i,q.x,q.y,q.z)}A.needsUpdate=true;pg.computeVertexNormals()}
const pr=v=>{const q=V.copy(v).project(cam);return[(q.x+1)*540,(1-q.y)*960,q.z]};const v3=(x,y,z)=>new THREE.Vector3(x,y,z);
function poly(pts,col,lw,close){g.beginPath();pts.forEach(q=>{const a=pr(q);g.lineTo(a[0],a[1])});if(close)g.closePath();g.lineWidth=lw;g.lineJoin=g.lineCap='round';g.strokeStyle=col;g.stroke()}
function paperEdge(){const o=[];for(let i=0;i<=60;i++)o.push(PF(i/60,1));for(let i=24;i>=0;i--)o.push(PF(1,i/24));for(let i=60;i>=0;i--)o.push(PF(i/60,0));for(let i=0;i<=24;i++)o.push(PF(0,i/24));poly(o,NAVY,7,true)}
/* ---- kamera ---- */
const look=(px,py,pz,tx_,ty,tz,sh=0,t=0)=>{cam.position.set(px+Math.sin(t*71)*sh,py+Math.sin(t*83+1)*sh,pz);cam.up.set(0,1,0);cam.lookAt(tx_+Math.sin(t*67+2)*sh,ty+Math.sin(t*91)*sh,tz);cam.updateMatrixWorld()};
const mix=(a,b,k)=>a.map((x,i)=>lerp(x,b[i],k));
const base=()=>{red.show(true);blue.show(false);paper.visible=false;ground.visible=shade.visible=true;red.tint(()=>0)};
const gl=()=>{R.render(scene,cam);g.drawImage(R.domElement,0,0,1080,1920)};
/* ---- storm: himmel, regn, vindstriber ---- */
const drops=[...Array(130)].map(()=>[rnd(),rnd(),.6+rnd()*.8]);
function rain(k,t){al(k*.5,()=>{g.strokeStyle='#DCE6F2';g.lineCap='round';for(const[a,b,s]of drops){const y=((b+t*1.9*s)%1.15-.1)*1920,x=((a+t*.7*s)%1.2-.1)*1080;g.lineWidth=4*s;g.beginPath();g.moveTo(x,y);g.lineTo(x+34*s,y+88*s);g.stroke()}})}
const gust=[...Array(16)].map(()=>[rnd()*13-6.5,.6+rnd()*5,rnd(),.8+rnd()*.5]);
function wind(k,t,z0,z1,col=CREAM){for(const[x,y,o,s]of gust){const f=((o+t*1.5*s)%1),z=lerp(z0,z1,f);al(k*Math.sin(Math.PI*f),()=>poly([v3(x-.9,y,z),v3(x+.9,y-.05,z+(z1-z0)*.2)],col,9))}}
const puff=[...Array(46)].map(()=>[rnd()*18-9,rnd()*7+.5,rnd(),.5+rnd()]);
function dust(q){if(q<0||q>1.6)return;for(const[x,z,o,s]of puff){const k=clamp((q-o*.25)/1.2);if(k<=0||k>=1)continue;const a=pr(v3(x*(1+k*.25),.3+k*1.6*s,z+k*2.5));al(1,()=>{g.beginPath();g.arc(a[0],a[1],95*Math.sin(Math.PI*Math.sqrt(k))*s,0,7);g.fillStyle='#E9DCC3';g.fill()})}}
const sky=(k)=>{OL=k>.5?NAVY:CREAM;g.fillStyle=`rgb(${mix([245,237,220],[74,92,122],k)})`;g.fillRect(0,0,1080,1920);dots(k>.5?'rgba(255,255,255,.05)':'rgba(28,41,71,.055)');ground.material.color.set('#A9BE8A').lerp(new THREE.Color('#5F7A66'),k)};
const caption={v:true};
/* ---------- scener ---------- */
const D={
wavy(t,s){base();sky(0);const d=W('wavy',"don't");
 const j=t>d?.55*Math.exp(-(t-d)*4.2)*Math.abs(Math.cos((t-d)*9)):0;putWave(1-j*p(t,d,.12));
 const k=p(t,0,2.8,x=>x);const a=mix([15,9.5,16,1.5,3.2,0],[13,14.5,26,0,2.9,0],out(k));look(...a);gl();
 head([["DON'T",NAVY],['STRAIGHTEN',RED],['THIS',NAVY]],1,410,142)},
storm(t,s){base();const st=W('storm','straight'),bad=W('storm','bad'),fl=W('storm','flatten');const tc=fl-.42;
 const k=p(t,W('storm','thin')+.2,.8);sky(k);
 if(t<tc)putWave(1-p(t,s+.05,st-s+.35),{lean:t>bad?(x=>.02*Math.sin(t*31+x*.3)*p(t,bad,.6)):null});else putRec(t-tc);
 const imp=tc+HINGE+.28;const sh=(t>imp?.34*Math.exp(-(t-imp)*4.5):0)+.03*p(t,bad,.5);
 const q=p(t,s-.1,1.4);const a=mix([13,14.5,26,0,2.9,0],[6,8,29,0,2.0,0],q);const b=mix(a,[2.2,3.0,20,0,2.2,1.5],p(t,bad,1.5));look(...b,sh,t);
 const L=t>tc-.12&&t<tc-.02||t>tc+.06&&t<tc+.12;if(L){g.fillStyle='#F4F7FF';g.fillRect(0,0,1080,1920)}
 wind(k*(t<tc+.5?1:0),t,-13,-1,'#DCE6F2');gl();wind(k*(t<imp?.9:0),t+.4,0,9,'#DCE6F2');dust(t-imp);rain(k,t);
 if(t<bad-.1)head([['MAKE IT',k>.5?CREAM:NAVY],['STRAIGHT',RED]],p(t,s,.35,x=>x),430,150);
 if(t>imp-.02)head([['FLAT.',CREAM]],p(t,imp-.02,.25,x=>x)*2,520,230)},
strange(t,s){base();const w1=W('strange','wavy'),lo=W('strange','longer'),fe=W('strange','fewer'),st=W('strange','stranger');
 const rw=.75;const k=1-p(t,s,.8);sky(k*.999);
 if(t<s+rw)putRec((REC.length-1)/60*(1-io(clamp((t-s)/rw)))**1.4);else putWave(p(t,s+rw,.55,back));
 const c1=[2.2,3.0,20,0,2.2,1.5],cm=[9,13,27,0,1.8,0],c2=[0,33,19,0,0,-2.4];look(...mix(mix(c1,cm,p(t,s+.2,1.1)),c2,p(t,w1-.45,.95)));gl();
 if(t<s+rw){al(.9,()=>{for(let i=0;i<2;i++){g.beginPath();const x=490+i*90;g.moveTo(x+52,470);g.lineTo(x-34,530);g.lineTo(x+52,590);g.closePath();g.fillStyle=CREAM;g.fill()}})}
 if(t>=st-.1&&t<w1-.3)head([['IT GETS'],['STRANGER',RED]],p(t,st-.1,.3,x=>x),430,150);
 if(t>w1){ // kurven løftes ud af muren og rettes ud: samme skala som den lige mur (46 px pr. sten)
  const K=46,x0=126,u=p(t,lo-.35,.7),y=ROWS*BH+.05,ln=(a,col)=>{for(const[w,q]of[[34,CREAM],[20,col]]){g.beginPath();a.forEach(v=>g.lineTo(...v));g.lineWidth=w;g.lineCap=g.lineJoin='round';g.strokeStyle=q;g.stroke()}};
  const a=[];for(let i=0;i<=80;i++){const sx=i/80*ARC,q=on(1-u*.999,sx),w=pr(v3(on(1,sx).x,y,on(1,sx).z));a.push([lerp(w[0],x0+q.x*K+on(1-u*.999,ARC-.001).x*K,u),lerp(w[1],680-q.z*K*.6,u)])}ln(a,RED);
  const u2=p(t,w1+.1,.4,out);if(u2>0){ln([[x0,795],[x0+SPAN*K*u2,795]],'#5F7893');pill('STRAIGHT',x0+SPAN*K/2,795,44,'#5F7893',CREAM,back(p(t,w1+.35,.3,x=>x)))}
  pill('WAVY',x0+ARC*K/2,680,44,RED,CREAM,back(p(t,lo+.2,.3,x=>x)));
  const e=p(t,lo+.3,.3);if(e>0){g.setLineDash([14,14]);line(x0+SPAN*K,640,x0+SPAN*K,835,NAVY,6);g.setLineDash([])}}
 if(t>w1-.1&&t<fe-.1)head([['LONGER',RED]],p(t,lo-.1,.3,x=>x),470,170);
 if(t>=fe-.1)head([['FEWER'],['BRICKS?',RED]],p(t,fe-.1,.3,x=>x),400,140)},
paper(t,s){base();red.show(false);sky(0);paper.visible=true;const std=W('paper','stand'),fl=W('paper','flops'),be=W('paper','bend'),wa=W('paper','wave'),su=W('paper','suddenly'),sd=W('paper','stands');
 let o;if(t<fl-.15){const k=p(t,s,.55,out),q=p(t,std,.45,x=>x*x);o={y:lerp(lerp(9,2.4,k),0,q),rz:lerp(.5,-.10,k)*(1-q),shiver:t>std+.4?.1*Math.sin(t*26)*p(t,std+.4,.6):.04*Math.sin(t*7)}}
 else if(t<be-.05)o={flop:p(t,fl-.15,.5,x=>x*x)};
 else{const up=p(t,be-.05,.5);const f=1-up;const w=p(t,be+.15,wa-be+.15,out);const land=p(t,su,.35,x=>x*x);o={flop:f,wave:Math.max(.001,w),y:lerp(2.2*up,0,land),rz:.07*Math.sin(t*3)*up*(1-land)}}
 putPaper(o);const im=t>su+.35?Math.exp(-(t-su-.35)*7)*.12:0;
 const cp=mix([4,7,24,0,2.1,0],[-6,10,21.5,0,1.9,0],p(t,s,SC('paper').e-s,x=>x));cp[4]-=2.3*(o.flop||0);look(...cp,im,t);gl();paperEdge();
 if(t<std)head([['TRY THIS',RED]],p(t,s,.3,x=>x),420,160);
 const w0=t>=fl-.05&&t<be;if(w0){head([['FLOPS']],p(t,fl-.05,.25,x=>x)*2,440,180);cross(860,960,50,back(p(t,fl+.2,.25,x=>x)))}
 if(t>=be&&t<sd-.1)head([['BEND IT']],p(t,be,.3,x=>x)*2,440,170);
 if(t>=sd-.1){head([['IT STANDS',GREEN]],p(t,sd-.1,.3,x=>x)*2,440,170);check(880,1330,60,back(p(t,sd,.3,x=>x)))
  const b=clamp((t-sd)/.5);if(b<1)for(let i=0;i<10;i++){const a=i/10*6.283;const r=330+b*120;line(540+Math.cos(a)*r,960+Math.sin(a)*r*.8,540+Math.cos(a)*(r+70*(1-b)),960+Math.sin(a)*(r+70*(1-b))*.8,YEL,14)}}},
brace(t,s){base();const wi=W('brace','wind'),pu=W('brace','pushes'),ev=W('brace','every'),ne=W('brace','next');const k=p(t,wi-.4,.6)*(1-p(t,SC('brace').e-.35,.35));sky(k*.85);
 const hit=p(t,pu-.1,.4);const f=t>ev?(t-ev)/(ne-ev+.35)*4.6-.3:-9;
 putWave(1,{lean:hit>0?(x=>.010*hit*Math.sin(t*24+x*.5)):null});
 red.tint(i=>{const s_=idx(i).k/ARC*4;return clamp((f-s_)*1.3+.4)*.95*(1-p(t,SC('brace').e-.3,.3))});
 look(...mix([-13,9,25,0,1.8,0],[7,14,28,0,1.6,0],p(t,s,5.2)),.02*hit*k,t);
 wind(k,t,-13,-1.6,'#DCE6F2');gl();
 al(k*(1-p(t,ev-.35,.25)),()=>{for(const x of[-5,-1.7,1.7,5]){const z=-4.6+.5*Math.sin(t*6+x);const a=pr(v3(x,7.6,z-1.5)),b=pr(v3(x,6.3,-1.2));arrow(a[0],a[1]-40,b[0],b[1]-10,CREAM,22)}});rain(k*.8,t);
 if(t<wi-.3)head([['SAME TRICK',NAVY]],p(t,s+.05,.3,x=>x),440,148);
 if(t>ev-.1)head([['EVERY CURVE',CREAM],['HOLDS THE NEXT',YEL]],p(t,ev-.1,.35,x=>x),420,112)},
count(t,s){base();sky(0);blue.show(true);const se=W('count','second'),nei=W('count','neither'),th=W('count','thick'),wv=W('count','wave'),lo=W('count','longer'),fe=W('count','fewer');
 const l2=p(t,se-.1,.55,out);putStraight(l2,-4.6,i=>back(p(t,s-.15+(i%SPAN)*.02,.35,x=>x)));
 putWave(1,{z:3.4,sc:i=>.0001+back(p(t,wv-.35+idx(i).k*.022,.35,x=>x))});red.show(t>wv-.35);
 const foc=[3,11,25,0,2.2,-4.6],both=[2,27,34,0,.9,-.6];look(...mix(mix(foc,[-5,13,24,0,2.2,-4.6],p(t,s,3.6,x=>x)),both,p(t,wv-.6,.8)));gl();
 if(t>se&&t<wv-.6){const q=pr(v3(0,ROWS*BH*.5,-4.6));pill('+ SECOND LAYER',540,q[1],72,NAVY,CREAM,back(p(t,se+.1,.3,x=>x)))}
 if(t<wv-.6)head([['STRAIGHT WALL']],p(t,s,.3,x=>x),440,122);
 if(t>nei-.2){const u=p(t,nei-.1,.95,out);const a=pr(v3(0,ROWS*BH*.62,-4.4)),b=pr(v3(0,ROWS*BH*.42,3.6));
  pill(`${Math.round(NSTR*u)} BRICKS`,540,a[1],72,'#3F5675',CREAM,back(p(t,nei-.2,.3,x=>x)));pill(`${Math.round(N*u)} BRICKS`,540,b[1],t>fe?lerp(72,96,back(p(t,fe,.3,x=>x))):72,NAVY,YEL,back(p(t,nei-.1,.3,x=>x)))}
 if(t>=lo-.1)head([['LONGER WALL',NAVY],...(t>=fe-.1?[['FEWER BRICKS',RED]]:[])],t>=fe-.1?Math.min(1,.62+p(t,fe-.1,.3,x=>x)*.4):p(t,lo-.1,.3,x=>x)*2,385,128)},
sign(t,s){base();sky(0);const o=W('sign',"it's");putWave(1);const k=p(t,s,2.6,x=>x);look(...mix([-15,11,23,0,3.0,0],[-9,14,27,0,3.0,0],k));gl();
 head([['LOOKS WRONG.',RED]],p(t,s,.28,x=>x),450,128);head([["IT'S ON PURPOSE."]],p(t,o,.3,x=>x),590,106)},
next(t,s){sky(0);const f=W('next','flattened'),nt=W('next','next');engine(t,s,f);
 if(t<nt-.05)head([['NOW LOOK'],['AT THIS',RED]],p(t,s,.35,x=>x),400,140);else{const q=back(p(t,nt-.05,.3,x=>x));at(540,470,q,-.03,()=>{rr(-400,-105,800,210,34,NAVY,null,0);tx('NEXT TIME',0,6,140,CREAM)})}}};
function engine(t,s,f){const k=p(t,s-.05,.55,out),sq=t>f?1-Math.exp(-(t-f)*9)*Math.cos((t-f)*22):0;const imp=t>f?Math.exp(-(t-f)*6)*12*Math.sin(t*80):0;
 const cx=540,cy=1000+imp;g.fillStyle='#CFC5B2';g.fillRect(0,1385,1080,535);line(0,1385,1080,1385,NAVY,8);for(let i=-1;i<4;i++)rr(((i*360-(t-s)*420)%1440+1440)%1440-200,1660,190,22,8,CREAM,null,0);
 g.save();g.translate(lerp(900,0,k),0);
 // vinge og ophæng
 g.beginPath();g.moveTo(-80,690);g.lineTo(1160,610);g.lineTo(1160,668);g.lineTo(-80,740);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=8;g.strokeStyle=NAVY;g.stroke();rr(cx-46,680,92,90,8,'#fff');
 const shp=(r,fl)=>{g.beginPath();for(let i=0;i<=120;i++){const a=i/120*6.2832;let x=Math.cos(a)*r,y=Math.sin(a)*r;const lim=r*lerp(1,.80,fl);if(y>0){y=lim*Math.pow(Math.sin(a),lerp(1,.62,fl));x*=lerp(1,1+.045*Math.sin(a*2)**2,fl)}g.lineTo(cx+x,cy+y)}g.closePath()};
 const fil=(r,c_,w=8)=>{shp(r,sq);g.fillStyle=c_;g.fill();if(w){g.lineWidth=w;g.strokeStyle=NAVY;g.stroke()}};
 al(.18,()=>{g.beginPath();g.ellipse(cx,1400,300,22,0,0,7);g.fillStyle=NAVY;g.fill()});
 fil(335,RED,9);fil(288,STEEL,8);fil(252,'#33415F',8);
 g.save();shp(248,sq);g.clip();g.translate(cx,cy-8);const w=t*9;for(let i=0;i<22;i++){g.save();g.rotate(w+i/22*6.2832);g.beginPath();g.moveTo(-8,-50);g.quadraticCurveTo(-34,-140,-16,-212);g.lineTo(26,-206);g.quadraticCurveTo(4,-130,12,-50);g.closePath();g.fillStyle=i%2?'#AEB9C8':'#C9D1DB';g.fill();g.lineWidth=4;g.strokeStyle=NAVY;g.stroke();g.restore()}
 g.beginPath();g.arc(0,0,66,0,7);g.fillStyle=NAVY;g.fill();g.rotate(w);g.beginPath();for(let i=0;i<40;i++){const a=i/40*5.2,r=8+i*1.15;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.lineWidth=9;g.lineCap='round';g.strokeStyle=CREAM;g.stroke();g.restore();
 if(t>f+.1){const q=back(p(t,f+.1,.3,x=>x));if(q>0){const m=Math.sin(t*7)*8;for(const x of[-110,0,110])arrow(cx+x,1425+m,cx+x,1318+m*.4,RED,17)}}
 g.restore()}
window.init=async tm=>{setTM(tm);await document.fonts.load('800 40px BG');await sim()};
window.draw=(t,cover)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 if(cover){base();sky(0);putWave(1);look(13,14.5,23,.3,4.3,0);gl();brand();head([["DON'T"]],2,440,210);head([['STRAIGHTEN',RED]],2,610,158);head([['THIS']],2,785,190)}
 else{const s=TM.scenes.filter(x=>t>=x.s-.08).at(-1)||TM.scenes[0];g.save();D[s.id](t,s.s);g.restore();brand();if(s.id!='sign')caps(t)}drawGrain()};
window.info=()=>({AMP,N,NSTR,arc:arcAt(AMP)});
