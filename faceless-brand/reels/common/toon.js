// 3D-tegnefilm: lys, figurer og småting (egne figurer, eget design)
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {clamp,lerp,back} from './lib.js';
export {THREE};
export const v3=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI;
export const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NeutralToneMapping;R.toneMappingExposure=1.05;
export const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1080/1920,.1,700);
scene.add(new THREE.HemisphereLight('#c9d4ff','#7a5a78',1.9));
export const sun=new THREE.DirectionalLight('#ffe2bd',2.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-9,right:9,top:11,bottom:-9,near:1,far:60});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun,sun.target);
export const rim=new THREE.DirectionalLight('#8fa2ff',1.1);scene.add(rim,rim.target);
export const mt=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.62,metalness:0,...o});
export const em=(c,i=1,o={})=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:i,roughness:.6,...o});
export const add=(par,geo,mat,x=0,y=0,z=0,sh=1)=>{const m=new THREE.Mesh(geo,typeof mat=='string'?mt(mat):mat);m.position.set(x,y,z);m.castShadow=!!sh;m.receiveShadow=true;par.add(m);return m};
export const G=(par,x=0,y=0,z=0)=>{const o=new THREE.Group();o.position.set(x,y,z);par.add(o);return o};
export const RB=(w,h,d,r=.06)=>new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01));
export const box=(par,w,h,d,c,x,y,z,r=.05,sh=1)=>add(par,RB(w,h,d,r),c,x,y,z,sh);
export const cyl=(par,a,b,h,c,x,y,z,n=24)=>add(par,new THREE.CylinderGeometry(a,b,h,n),c,x,y,z);
export const ball=(par,r,c,x,y,z,sx=1,sy=1,sz=1)=>{const m=add(par,SPH,c,x,y,z);m.scale.set(r*sx,r*sy,r*sz);return m};
export const SPH=new THREE.SphereGeometry(1,24,18);
export const show=(o,k)=>{o.visible=k>.004;if(o.visible)o.scale.setScalar(Math.max(.005,back(clamp(k))))};
export const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t};
/* ---- figur ---- */
const cap=(r,l)=>new THREE.CapsuleGeometry(r,l,6,14),BLK=mt('#1d1a22',{roughness:.3}),WHT=mt('#ffffff',{roughness:.35}),RD=mt('#8e2f3a');
const gold=tex(128,128,(x)=>{x.fillStyle='#d9a52e';x.fillRect(0,0,128,128);for(let i=0;i<900;i++){x.fillStyle=['#fff3b8','#f4cf5e','#a87414','#ffe28a'][i%4];x.fillRect((i*53)%128,(i*97)%128,3,3)}});gold.wrapS=gold.wrapT=THREE.RepeatWrapping;gold.repeat.set(3,2);
export const GOLD=()=>new THREE.MeshStandardMaterial({map:gold,roughness:.35,metalness:.25});
export const person=(par,o)=>{const g=G(par),P={g,o},sk=mt(o.skin||'#f0b48e'),top=o.gold?GOLD():mt(o.top),bot=o.gold?sk:mt(o.bottom||'#2b3a63'),shoe=mt(o.shoe||'#ffffff');
 const hip=P.hip=G(g,0,.88,0),T=P.T=G(hip);add(T,cap(.165,.27),top,0,.27,0).scale.set(1.12,1,.82);if(!o.fem)ball(T,.17,bot,0,.0,0,1.08,.8,.85);
 if(o.stripe)add(T,new THREE.CylinderGeometry(.173,.175,.075,28),o.stripe,0,.3,0).scale.set(1.12,1,.83);
 if(o.fem){add(hip,new THREE.CylinderGeometry(.165,.37,.52,30),top,0,-.18,0).scale.z=.85}
 add(T,new THREE.CylinderGeometry(.06,.065,.14,14),sk,0,.55,0);const H=P.H=G(T,0,.6,0);ball(H,.215,sk,0,.19,0,.98,1.1,.95);ball(H,.035,sk,0,.16,.205);for(const s of[-1,1])ball(H,.045,sk,s*.21,.17,0,.6,1,.8);
 P.eye=[-1,1].map(s=>{const e=G(H,s*.082,.225,.168);ball(e,.062,WHT,0,0,0,.95,1.12,.55);const u=G(e,0,0,.028);ball(u,.034,mt(o.iris||'#3d7a56',{roughness:.3}),0,0,0,1,1,.35);ball(u,.02,BLK,0,0,.008,1,1,.4);ball(u,.008,WHT,.01,.012,.017);e.u=u;return e});
 P.brow=[-1,1].map(s=>{const b=G(H,s*.085,.33,.185);add(b,cap(.0135,.075),o.hair,0,0,0,0).rotation.z=PI/2;return b});
 P.open=ball(H,.05,RD,0,.075,.186,1,1,.45);P.arc=add(H,new THREE.TorusGeometry(.06,.0125,8,18,PI),RD,0,.09,.2,0);
 const hr=mt(o.hair,{roughness:.75});P.str=[];
 if(o.fem){const c=add(H,new THREE.SphereGeometry(.24,26,16,0,2*PI,0,PI*.52),hr,0,.2,-.018);c.scale.set(1.02,1.1,1.02);c.rotation.x=-.32;ball(H,.215,hr,0,.17,-.065,1.05,1.12,.86);for(let i=0;i<9;i++){const a=PI*(1.02-(i/8)*1.04)+PI,x=Math.cos(a)*.2,z=Math.sin(a)*.17-.03,s=G(H,x,.24,z);add(s,cap(.056,.34),hr,0,-.2,0);ball(s,.06,hr,0,-.42,0,1,1.2,1);s.a=i/8*2-1;P.str.push(s)}}
 else if(o.curl!==0)for(let i=0;i<24;i++){const a=i*2.4,q=(i+.5)/24,y=.215+.23*(1-q*.85),r=.215*Math.sqrt(q)*1.02;ball(H,.072+.014*(i%3),hr,Math.cos(a)*r,y,Math.sin(a)*r*.95-.035)}
 else{const c=add(H,new THREE.SphereGeometry(.232,24,14,0,2*PI,0,PI*.5),hr,0,.2,-.02);c.scale.set(1,1.08,1);c.rotation.x=-.3}
 const limb=(par,x,y,r,l1,l2,m1,m2,end)=>{const a=G(par,x,y,0);add(a,cap(r,l1-r),m1,0,-l1/2,0);const e=G(a,0,-l1,0);ball(e,r*.98,m1,0,0,0);add(e,cap(r*.86,l2-r),m2,0,-l2/2,0);end(e,-l2);a.e=e;return a};
 P.A=[-1,1].map(s=>limb(T,s*.215,.47,.056,.27,.25,top,o.gold||o.short?sk:top,(e,y)=>{ball(e,.062,sk,0,y-.02,0,.9,1.1,.75);ball(e,.024,sk,-s*.045,y-.0,.02);e.hand=G(e,0,y-.03,0)}));P.L=[-1,1].map(s=>limb(hip,s*.095,-.04,o.fem?.066:.078,.4,.4,o.fem?sk:bot,o.fem?sk:bot,(e,y)=>{box(e,.13,.1,.27,shoe,0,y+.01,.055,.05)}));
 P.hat=G(H,0,.4,-.02);if(o.hat){const h=add(P.hat,new THREE.ConeGeometry(.12,.3,22),mt('#ff4f9a'),0,.16,0);ball(P.hat,.045,'#ffe066',0,.32,0);for(let i=0;i<3;i++)add(P.hat,new THREE.TorusGeometry(.105-.03*i,.012,8,22),'#ffe066',0,.05+.08*i,0,0).rotation.x=PI/2}
 P.helm=G(H,0,.3,-.01);if(o.helm){const y=mt('#ffc928',{roughness:.35});add(P.helm,new THREE.SphereGeometry(.262,24,12,0,2*PI,0,PI/2),y).scale.y=.95;add(P.helm,new THREE.CylinderGeometry(.32,.32,.025,26),y,0,.01,.04)}P.helm.visible=false;
 P.glass=G(H,0,.225,.2);for(const s of[-1,1])box(P.glass,.15,.1,.05,BLK,s*.085,0,.015,.035);box(P.glass,.06,.02,.03,BLK,0,.02,.02,.01);P.glass.visible=false;return P};
export const REST={aL:[0,.12,-.15],aR:[0,.12,-.15],lL:[0,0],lR:[0,0],h:[0,0,0],t:[0,0,0]};
export const mixP=(a,b,k)=>{const o={};for(const q in REST){const x=a[q]||REST[q],y=b[q]||REST[q];o[q]=x.map((v,i)=>lerp(v,y[i],k))}o.mood=k<.5?a.mood:b.mood;return o};
const MOOD={happy:[.0,.03,0,1,1],wow:[-.22,.05,1.25,0,1.2],mad:[.42,-.035,0,-1,.72],sad:[-.4,.02,0,-1,1],smug:[.16,.0,0,.8,.55],yell:[.4,-.03,1.1,0,1],laugh:[-.1,.035,1,.0,.5],meh:[.1,-.02,0,-1,.55]};
export const pose=(P,t,x,y,z,ry,q={},seed=0)=>{const A={...REST,...q},[br,by,op,arc,ey]=MOOD[A.mood||'happy'];P.g.position.set(x,y,z);P.g.rotation.set(A.rx||0,ry,A.rz||0);
 P.T.rotation.set(...A.t);P.H.rotation.set(A.h[0]+.03*Math.sin(t*2.3+seed),A.h[1],A.h[2]+.04*Math.sin(t*1.9+seed));P.T.scale.y=1+.012*Math.sin(t*4+seed);
 [[P.A[0],A.aL,-1],[P.A[1],A.aR,1]].forEach(([a,k,s])=>{a.rotation.set(k[0],0,s*k[1]);a.e.rotation.set(k[2],0,s*(k[3]||0))});[[P.L[0],A.lL],[P.L[1],A.lR]].forEach(([l,k])=>{l.rotation.x=k[0];l.e.rotation.x=k[1]});
 const bl=((t+1.1+seed*1.37)%2.9)<.11?.12:1;P.eye.forEach(e=>{e.scale.y=ey*bl;e.u.position.x=.017*(A.look?A.look[0]:Math.sin(t*.9+seed));e.u.position.y=.02*(A.look?A.look[1]:0)});P.brow.forEach((b,i)=>{b.rotation.z=(i?1:-1)*br;b.position.y=.33+by});
 const tk=A.talk?.55+.45*Math.sin(t*19):1;P.open.visible=op>0;P.open.scale.set(.05*op,.055*op*tk,.02);P.arc.visible=arc!=0;P.arc.rotation.z=arc>0?PI:0;P.arc.position.y=arc>0?.1:.055;
 const w=A.wind||0,m=A.mess||0;P.str.forEach((s,i)=>{const f=.05*Math.sin(t*3+i+seed);s.rotation.set(-s.position.z*.6*(1-w)+m*(Math.sin(i*2.1)*1.3-.6)+.12*w*Math.sin(t*31+i*2),0,s.position.x*.35+f-w*(1.5+.25*Math.sin(t*27+i*1.7))+m*(s.a*2.4+.35*Math.sin(i*5)+.05*Math.sin(t*20+i)))})};
/* ---- fyrværkeri ---- */
const N=110,dirs=[...Array(N)].map((_,i)=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
const dot=tex(64,64,x=>{const q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.45,'rgba(255,255,255,.95)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,64,64)});
export const burst=(c)=>{const o=G(scene),K=4;const ps=[...Array(K)].map((_,k)=>{const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));const m=new THREE.Points(q,new THREE.PointsMaterial({color:new THREE.Color(c).lerp(new THREE.Color('#fff'),k?0:.35),toneMapped:false,map:dot,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,size:1}));m.frustumCulled=false;o.add(m);return m});
 o.set=(x,y,z,r,u,size=1)=>{o.visible=u>0&&u<1;if(!o.visible)return;ps.forEach((m,k)=>{const w=Math.max(0,u-k*.028),e=r*(1-Math.pow(1-w,3.2)),A=m.geometry.attributes.position;dirs.forEach((d,i)=>{const j=.82+.18*((i*.37)%1);A.setXYZ(i,x+d[0]*e*j,y+d[1]*e*j-r*.35*w*w,z+d[2]*e*j)});A.needsUpdate=true;m.material.size=size*r*Math.min(1,.25+u*5)*(k?.1:.13)*(1-u*.55);m.material.opacity=clamp((1-u)*2)*(1-k*.2)})};return o};
