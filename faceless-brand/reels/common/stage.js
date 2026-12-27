// Fælles 3D-scene, klistermærke-overskrifter og jetmotor
import * as THREE from 'three';
import {c,g,TM,setTM,CREAM,NAVY,RED,YEL,STEEL,GREEN,clamp,lerp,io,out,back,p,W,SC,rr,tx,al,at,line,arrow,dim,cross,check,dots,drawGrain,brand,caps} from './lib.js';
export * from './lib.js';
export const setOL=x=>{OL=x};
let OL=CREAM;
function head(a,k,y=400,z=112){if(k<=0)return;a.forEach((q,i)=>{const kk=back(clamp(k*1.6-i*.35));if(kk<=0)return;at(540,y+i*z*1.02,Math.max(.01,kk),0,()=>{g.font=`800 ${z}px BG`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.2;g.strokeStyle=OL;g.strokeText(q[0],0,0);g.fillStyle=q[1]||NAVY;g.fillText(q[0],0,0)})})}
function pill(q,x,y,z,b=NAVY,f=CREAM,k=1){if(k<=0)return;at(x,y,k,0,()=>{g.font=`800 ${z}px BG`;const w=g.measureText(q).width+z*1.1;rr(-w/2,-z*.85,w,z*1.7,z*.45,b,CREAM,8);tx(q,0,z*.05,z,f)})}
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(1080,1920,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.setClearColor(0,0);R.localClippingEnabled=true;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(34,1080/1920,.1,400);cam.setViewOffset(1080,1920,0,-90,1080,1920);
scene.add(new THREE.AmbientLight('#ffffff',1.9));const sun=new THREE.DirectionalLight('#fff3dd',2.3);sun.position.set(-7,11,13);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14,far:60});sun.shadow.bias=-.001;sun.shadow.normalBias=.04;scene.add(sun);
const v3=(x,y,z)=>new THREE.Vector3(x,y,z),V=new THREE.Vector3();
const pr=v=>{const q=V.copy(v).project(cam);return[(q.x+1)*540,(1-q.y)*960,q.z]};
const lam=(col,o={})=>new THREE.MeshLambertMaterial({color:col,...o});
// tyk kant: samme geometri skubbet ud langs normalen, kun bagsider
const hullMat=(w,col=NAVY)=>new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{w:{value:w},c:{value:new THREE.Color(col).convertLinearToSRGB()}},vertexShader:'uniform float w;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normalize(normal)*w,1.);}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}'});
const mesh=(geo,mat,w=.05,par=scene)=>{const m=new THREE.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;par.add(m);if(w){m.hull=new THREE.Mesh(geo,hullMat(w));m.add(m.hull)}return m};
const look=(px,py,pz,tx_,ty,tz,sh=0,t=0)=>{cam.position.set(px+Math.sin(t*71)*sh,py+Math.sin(t*83+1)*sh,pz);cam.up.set(0,1,0);cam.lookAt(tx_+Math.sin(t*67+2)*sh,ty+Math.sin(t*91)*sh,tz);cam.updateMatrixWorld()};
const mix=(a,b,k)=>a.map((x,i)=>lerp(x,b[i],k));
const gl=()=>{R.render(scene,cam);g.drawImage(R.domElement,0,0,1080,1920)};
const rnd=(q=>()=>(q=(q*16807)%2147483647)/2147483647)(29);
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
const page=(D,{init,cover})=>{window.init=async tm=>{setTM(tm);await document.fonts.load('800 40px BG');if(init)await init()};window.draw=(t,cv)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;OL=CREAM;if(cv)cover();else{const s=TM.scenes.filter(x=>t>=x.s-.08).at(-1)||TM.scenes[0];g.save();D[s.id](t,s.s);g.restore();brand();if(s.id!='sign')caps(t)}drawGrain()}};
const nextTag=(t,nt,txt)=>{if(t<nt-.05)return;const q=back(p(t,nt-.05,.3,x=>x));if(q>0)at(540,470,q,-.03,()=>{rr(-400,-105,800,210,34,NAVY,CREAM,8);tx('NEXT TIME',0,6,140,CREAM)})};
const signText=(t,s)=>{const o=W('sign',"it's");head([['LOOKS WRONG.',RED]],p(t,s,.28,x=>x),450,128);head([["IT'S ON PURPOSE."]],p(t,o,.3,x=>x),590,106)};
export{THREE,head,pill,scene,cam,sun,v3,pr,lam,hullMat,mesh,look,mix,gl,rnd,engine,page,nextTag,signText,R};
