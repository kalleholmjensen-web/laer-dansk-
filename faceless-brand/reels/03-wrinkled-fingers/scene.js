import {THREE,TM,g,CREAM,NAVY,RED,YEL,GREEN,clamp,lerp,out,back,p,W,rr,tx,al,at,line,arrow,cross,check,dots,head,pill,scene,v3,pr,lam,mesh,look,mix,gl,rnd,page,nextTag,signText,brand} from '../common/stage.js';
import {grp as WIN,setWindow,windowInk,clouds,holePos} from '../common/window.js';
const SK='#F0B08C',SKD='#C97B58',SKIN=new THREE.Color(SK),CRE=new THREE.Color('#C06F4E'),ss=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
/* ---- hånd i 3D: glat krop + fine, tætte rynker kun yderst på fingrene ---- */
class Skin{constructor(nu,nv,fn,par,w=.06){this.nu=nu;this.nv=nv;this.fn=fn;const mk=()=>{const q=new THREE.BufferGeometry(),n=(nu+1)*(nv+1),I=[];for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;I.push(a,a+1,a+nu+1,a+1,a+nu+2,a+nu+1)}q.setIndex(I);q.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));q.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3));return q};
  this.g=mk();this.m=mesh(this.g,lam('#fff',{vertexColors:true}),w,par);this.m.frustumCulled=false;this.g0=mk();this.fill(this.g0,0);this.m.hull.geometry=this.g0;this.m.hull.frustumCulled=false;this.k=-1;this.set(0)}
 fill(G,w){const{nu,nv}=this,P=G.attributes.position.array,C=G.attributes.color.array,q=new THREE.Color();let n=0;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const[x,y,z,c]=this.fn(-Math.PI+i/nu*2*Math.PI,j/nv,w);P[n]=x;P[n+1]=y;P[n+2]=z;q.copy(SKIN).lerp(CRE,c);q.toArray(C,n);n+=3}G.attributes.position.needsUpdate=G.attributes.color.needsUpdate=true;G.computeVertexNormals();const N=G.attributes.normal.array;for(let j=0;j<=nv;j++){const A=j*(nu+1)*3,B=A+nu*3;for(let e=0;e<3;e++)N[A+e]=N[B+e]=(N[A+e]+N[B+e])/2}}
 set(w){w=+w.toFixed(3);if(w!=this.k){this.k=w;this.fill(this.g,w)}}}
const finger=(h,a,s,par)=>new Skin(160,170,(th,u,w)=>{const v=Math.pow(u,.7),b=Math.max(0,(v-.80)/.20);let y=b?h-a*1.05+Math.sin(b*Math.PI/2)*a*1.05:v/.8*(h-a*1.05);const d=h-y;let r=a*(1.1-.2*y/h)*(b?Math.pow(Math.cos(b*Math.PI/2),.8):1);
  const f=ss(-.2,.5,Math.cos(th)),pad=ss(2.5*a,1.2*a,d)*ss(0,.4*a,d);r*=1+.05*f*Math.exp(-Math.pow((d-1.15*a)/(.7*a),2));
  const ph=6.5*th+.5*Math.sin(y/a*1.9+s)+.35*Math.sin(y/a*4.1+th*2+s*2),cr=Math.pow(1-Math.abs(Math.sin(ph)),1.7)*(.75+.25*Math.sin(y/a*2.3+Math.round(ph/Math.PI)*2.1+s)),e=w*f*pad;
  const jo=(Math.pow(1-clamp(Math.abs(d-2.35*a)/(.10*a)),2)+Math.pow(1-clamp(Math.abs(d-4.3*a)/(.10*a)),2))*f;const R=r*(1-e*cr*.13-jo*.05);return[Math.sin(th)*R,y,Math.cos(th)*R,clamp(e*cr*.8+jo*.75)]},par);
const HAND=new THREE.Group();scene.add(HAND);
new Skin(90,70,(th,u)=>{const y=lerp(-4,4.75,u),k=(y+4)/8.75;const w=lerp(1.95,3.25,ss(.22,.72,k))*Math.pow(1-Math.pow(clamp((k-.8)/.2),2.4),.5),d=1.0*Math.pow(1-Math.pow(clamp((k-.8)/.2),2.4),.5);const c=Math.cos(th),s=Math.sin(th),e=.75;return[Math.sign(s)*Math.pow(Math.abs(s),e)*w,y,Math.sign(c)*Math.pow(Math.abs(c),e)*d,0]},HAND);
const F=[[-2.35,3.3,5.5,.80,.13,1],[-.78,3.6,6.2,.83,.035,2.3],[.8,3.5,5.8,.80,-.045,4.1],[2.3,3.0,4.7,.69,-.17,5.6],[-.8,-.4,6.4,.92,.80,3.2]].map(([x,y,h,a,r,s])=>{const o=new THREE.Group();HAND.add(o);o.position.set(x,y,0);o.rotation.z=r;const f=finger(h,a,s,o);Object.assign(f,{o,h,a,s,r});return f});
const water=new THREE.Mesh(new THREE.CircleGeometry(160,48),new THREE.MeshBasicMaterial({color:'#7FBBD3'}));water.rotation.x=-Math.PI/2;water.position.y=-2.4;scene.add(water);
const show=(...a)=>{for(const o of[HAND,water,WIN])o.visible=a.includes(o)};
const bg=()=>{g.fillStyle='#F5EDDC';g.fillRect(0,0,1080,1920);dots('rgba(28,41,71,.055)')};
const loc=(f,x,y,z)=>v3(x,y,z).applyEuler(f.o.rotation).add(f.o.position).add(HAND.position);
const path3=(P,col,lw)=>{g.beginPath();P.forEach(q=>g.lineTo(q[0],q[1]));g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.strokeStyle=col;g.stroke()};
const smooth=(P)=>new THREE.CatmullRomCurve3(P).getPoints(40).map(q=>pr(q));
const palmInk=()=>{const o=HAND.position.y;for(const L of[[[-2.6,2.4],[-1.2,2.75],[.6,2.3],[2.6,1.4]],[[-2.7,1.9],[-1.0,1.6],[.9,.8],[2.3,-.2]],[[-2.4,1.8],[-1.0,1.0],[-.45,-.6],[-.8,-2.1]]])path3(smooth(L.map(q=>v3(q[0],q[1]+o,1.05))),SKD,6)};
const rings=(t)=>{for(let i=0;i<4;i++){const k=(t*.35+i/4)%1;al((1-k)*.8,()=>{const P=[];for(let a=0;a<=50;a++){const x=a/50*Math.PI*1.5-Math.PI*.25;P.push(pr(v3(Math.cos(x)*(2.3+k*3),-2.38,Math.sin(x)*(1.4+k*3))))}path3(P,'#E2F3F7',8)})}};
const DR=[...Array(16)].map(()=>[Math.floor(rnd()*5),rnd()*1.2-.6,rnd(),.8+rnd()*.5]);
const drips=(t)=>{for(const[i,x,o,s]of DR){const f=F[i],k=(t*.45*s+o)%1,q=pr(loc(f,x*f.a,lerp(f.h-1,.2,k*k),f.a));al(Math.sin(Math.PI*k),()=>{const z=13*s;g.beginPath();g.moveTo(q[0],q[1]-z*1.9);g.quadraticCurveTo(q[0]+z*1.1,q[1]-z*.3,q[0]+z,q[1]+z*.2);g.arc(q[0],q[1]+z*.2,z,0,Math.PI);g.quadraticCurveTo(q[0]-z*1.1,q[1]-z*.3,q[0],q[1]-z*1.9);g.fillStyle='#BFE4F0';g.fill();g.lineWidth=4;g.strokeStyle=NAVY;g.stroke()})}};
const wob=(t)=>F.forEach((f,i)=>f.o.rotation.z=f.r+.022*Math.sin(t*2.4+i*.9)+(i-1.5)*-.012*Math.sin(t*1.5));
const hand=(t,cam,{y=0,w=1,wet=1,sh=0}={})=>{show(HAND,water);bg();wob(t);HAND.position.y=y;F.forEach((f,i)=>f.set(Array.isArray(w)?w[i]:w));look(...cam,sh,t);gl();palmInk();rings(t);if(wet)drips(t)};
const FAR=[1.8,5.6,40,-.5,4.4,0],FAR2=[-1.8,5.8,38,-.5,4.5,0],TIPS=[-.4,8.8,17.5,-.2,7.3,0];
/* ---- finger fra siden i 2D. (0,0)=fingerspids-området, fingeren går ud til venstre ---- */
const BASE=(()=>{const c=new THREE.CatmullRomCurve3([[-1400,-135],[-900,-140],[-640,-150],[-480,-172],[-330,-150],[-210,-140],[-90,-128],[20,-96],[86,-34],[92,36],[50,104],[-40,150],[-150,170],[-250,160],[-335,128],[-430,150],[-600,168],[-900,160],[-1400,165]].map(q=>v3(q[0],q[1],0)),false,'centripetal');const P=c.getSpacedPoints(620);let arc=0;return P.map((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(620,i+1)],l=Math.hypot(b.x-a.x,b.y-a.y);arc+=l/2;const low=q.y>20&&i>250;return{x:q.x,y:q.y,nx:-(b.y-a.y)/l,ny:(b.x-a.x)/l,s:arc,m:low?ss(-330,-265,q.x)*ss(-60,60,q.y):(q.x>60?ss(-40,60,q.y):0)}})})();
const off=(d,close=true)=>{g.beginPath();BASE.forEach((q,i)=>{const k=d(q);g[i?'lineTo':'moveTo'](q.x+q.nx*k,q.y+q.ny*k)});if(close)g.closePath()};
const NCOL=['#FF6B4A','#D63A1E'];
function side(t,{w=0,gap=0,cut=0,ves=1,ghost=0,shr=0,fire=0,cells=1}={}){const G=34,LM=66,wave=q=>q.m*w*G*Math.pow(1-Math.abs(Math.sin(q.s/LM*Math.PI)),1.5),sk=q=>wave(q)+q.m*shr;
 off(sk);g.fillStyle=SK;g.fill();g.save();off(sk);g.clip();const gr=g.createLinearGradient(0,-170,0,175);gr.addColorStop(0,'rgba(255,235,215,.55)');gr.addColorStop(.35,'rgba(255,235,215,0)');gr.addColorStop(.72,'rgba(170,80,45,0)');gr.addColorStop(1,'rgba(170,80,45,.34)');g.fillStyle=gr;g.fillRect(-1400,-200,1600,420);
 if(w>0&&cut<1)al(1-cut,()=>{BASE.forEach((q,i)=>{if(q.m>.4){const k=q.s/LM;if(Math.floor(k)!=Math.floor(BASE[i-1].s/LM)){const d=G*w*q.m+shr*q.m,x=q.x+q.nx*d,y=q.y+q.ny*d,L=80+30*Math.sin(k*2.3);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+q.nx*L*.5-14,y+q.ny*L*.5,x+q.nx*L-34,y+q.ny*L);g.lineWidth=7*w;g.lineCap='round';g.strokeStyle=SKD;g.stroke()}}})});
 for(const x of[-335])al(.8,()=>{g.beginPath();g.moveTo(x,132);g.quadraticCurveTo(x+14,80,x-6,40);g.lineWidth=7;g.strokeStyle=SKD;g.stroke()});for(const x of[-505,-475,-445]){g.beginPath();g.moveTo(x,-168);g.quadraticCurveTo(x+10,-140,x+2,-118);g.lineWidth=6;g.strokeStyle=SKD;g.stroke()}g.restore();
 if(cut>0)al(cut,()=>{g.save();off(q=>sk(q)+27);g.clip();g.fillStyle='#FFF4E2';g.fillRect(-1400,-200,1600,420);const inn=q=>27+q.m*gap;off(inn);g.fillStyle='#F2907F';g.fill();g.lineWidth=6;g.strokeStyle='#C9543F';g.stroke();off(inn);g.clip();
  for(const[x,y,W_,H]of[[-1400,-62,1010,96],[-365,-58,345,84]]){g.beginPath();g.roundRect(x,y,W_,H,44);g.fillStyle='#FBF0D8';g.fill();g.lineWidth=7;g.strokeStyle='#CDB68C';g.stroke()}
  // nerve og blodkar
  const V=[[[-1400,95],[-800,92],[-450,86],[-300,92],[-180,96],[-60,78],[30,30],[48,-20]],[[-300,92],[-250,122],[-190,130],[-120,120]],[[-180,96],[-120,56],[-70,54],[0,58]],[[-60,78],[-20,98],[10,86],[40,64]]].map(q=>new THREE.CatmullRomCurve3(q.map(z=>v3(z[0],z[1],0))).getPoints(90));
  const ln=(P,c,l)=>{g.beginPath();P.forEach(q=>g.lineTo(q.x,q.y));g.lineWidth=l;g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.stroke()};const u=1+.08*Math.sin(t*9);
  V.forEach((P,i)=>ln(P,'#8E2415',(i?20:34)*ves*u+7));V.forEach((P,i)=>ln(P,NCOL[0],(i?20:34)*ves*u));
  if(cells)for(let i=0;i<26;i++){const q=V[0][Math.floor(((i/26+t*.12)%1)*90)];g.beginPath();g.arc(q.x,q.y,Math.max(3,9*ves),0,7);g.fillStyle='#FFD9CC';g.fill()}
  const N=new THREE.CatmullRomCurve3([[-1400,58],[-700,54],[-400,50],[-250,56],[-140,78],[-30,34],[36,0]].map(z=>v3(z[0],z[1],0))).getPoints(90);ln(N,NAVY,17);ln(N,YEL,9);if(fire)for(let i=0;i<5;i++){const q=N[Math.floor(((t*.9+i/5)%1)*90)];g.beginPath();g.arc(q.x,q.y,16,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=6;g.strokeStyle=NAVY;g.stroke()}g.restore()});
 off(sk,false);g.lineWidth=10;g.lineJoin='round';g.strokeStyle=NAVY;g.stroke();
 // negl
 g.beginPath();g.moveTo(-205,-146);g.quadraticCurveTo(-70,-152,34,-108);g.quadraticCurveTo(84,-86,96,-56);g.quadraticCurveTo(66,-58,20,-80);g.quadraticCurveTo(-70,-112,-196,-118);g.closePath();g.fillStyle='#FCE1D6';g.fill();g.lineWidth=8;g.strokeStyle=NAVY;g.stroke();g.beginPath();g.moveTo(34,-108);g.quadraticCurveTo(84,-86,96,-56);g.quadraticCurveTo(66,-58,28,-78);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=6;g.stroke();
 if(ghost>0)al(ghost,()=>{g.beginPath();BASE.filter(q=>q.m>.02).forEach(q=>g.lineTo(q.x-q.nx*12,q.y-q.ny*12));g.setLineDash([20,17]);g.lineDashOffset=-t*40;g.lineWidth=10;g.strokeStyle=RED;g.stroke();g.setLineDash([])})}
const drop=(x,y,z,a=1)=>al(a,()=>{g.beginPath();g.arc(x,y,z,0,7);g.fillStyle='#BFE4F0';g.fill();g.lineWidth=5;g.strokeStyle=NAVY;g.stroke()});
const D={
hook(t,s){const b=W('hook','body');hand(t,mix(mix(FAR,FAR2,p(t,0,3.4,x=>x)),TIPS,p(t,b-.1,1.4)),{y:lerp(-5,0,out(clamp(t/.6+.4))),w:lerp(.3,1,p(t,.1,1.4))});head([["THEY'RE NOT",NAVY],['RUINED',RED]],1,400,148)},
nerve(t,s){const n=W('nerve','nerve'),cut=n+.15,ww=W('nerve','wrinkle'),d=t>cut,q=1-p(t,cut+.15,.8);const DEAD=[1,1,0,0,1];hand(t,mix(TIPS,FAR,p(t,s-.05,.9)),{w:DEAD.map(x=>x?q:1),wet:0,sh:d?.1*Math.exp(-(t-cut)*7):0});
 F.forEach((f,i)=>{const o=HAND.position.y,side_=DEAD[i]?-.35:1.0;const A=i==4?[v3(side_,-2.1+o,1.1),v3(-.75,-.4+o,1.15),loc(f,0,1.9,1.0)]:[v3(side_+i*.12,-2.1+o,1.1),v3(side_*.9+f.o.position.x*.25,.2+o,1.15),loc(f,0,.2,1.1)];for(let k=1;k<=6;k++)A.push(loc(f,Math.sin(k+f.s)*.12,lerp(.6,f.h-.9,k/6),f.a+.05));const Q=smooth(A),m=Math.floor(Q.length*p(t,s+i*.06,.6,out));if(m<2)return;const dd=d&&DEAD[i];path3(Q.slice(0,m),NAVY,22);path3(Q.slice(0,m),dd?'#9AA3B2':YEL,11);if(!dd)for(let k=0;k<3;k++){const z=Q[Math.min(m-1,Math.floor(((t*1.2+k/3)%1)*m))];g.beginPath();g.arc(z[0],z[1],12,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=5;g.strokeStyle=NAVY;g.stroke()}});
 if(d){const z=pr(v3(-.75,-.1,1.1));cross(z[0],z[1],40,back(p(t,cut,.25,x=>x)))}
 if(d&&t<cut+.08){g.fillStyle='rgba(255,255,255,.8)';g.fillRect(0,0,1080,1920)}
 if(!d)head([['THE NERVES',NAVY]],p(t,s,.3,x=>x)*2,430,130);else head([['NO NERVE',NAVY],['NO WRINKLES',RED]],p(t,ww-.35,.35,x=>x),400,124)},
strange(t,s){bg();const f=W('strange','your'),sk=W('strange','shrinking'),q=p(t,sk-.25,1);const x=lerp(260,690,p(t,s-.1,.6,out));at(x,985,lerp(1.15,1.4,p(t,f-.3,1)),-.05+.012*Math.sin(t*2),()=>{side(t,{w:1,shr:30*q,ghost:p(t,f,.3)});if(t>sk-.3){const m=Math.sin(t*9)*6;arrow(230-m,150,128-m,86,RED,18);arrow(-110,345-m,-110,240-m,RED,18);arrow(-260,335-m,-250,232-m,RED,18)}});
 if(t<f-.15)head([['IT GETS',NAVY],['STRANGER',RED]],p(t,W('strange','stranger')-.1,.3,x=>x),420,150);else head([['SHRINKING?',RED]],p(t,sk-.15,.3,x=>x)*2,430,150)},
inside(t,s){bg();const ne=W('inside','nerves'),ti=W('inside','tighten'),is=W('inside','inside'),sh=W('inside','shrinks'),sk=W('inside','skin'),fo=W('inside','folds');
 const cut=p(t,s+.25,.6),gap=38*p(t,sh-.35,.8),w=p(t,fo-.3,.6,back),z=mix(mix([690,985,1.4],[740,965,1.62],p(t,s,1.6)),mix([770,930,1.9],[720,960,1.6],p(t,fo-.5,.9)),p(t,is-.4,1.2));
 at(z[0],z[1],z[2],-.05+.01*Math.sin(t*1.6),()=>{side(t,{w,cut,gap,ves:lerp(1,.42,p(t,ti,.8)),fire:t>ne-.1&&t<is});
  if(t<ne-.1)for(let i=0;i<9;i++){const k=(t*.7+i/9)%1,a=i*.7;drop(-120+Math.cos(a)*lerp(330,240,k),40+Math.abs(Math.sin(a))*lerp(330,170,k),10,Math.sin(Math.PI*k))}
  if(t>=ti&&t<is-.15){const m=Math.sin(t*10)*6;for(const x of[-245,-130]){arrow(x,275-m,x,200-m,RED,17)}}
  if(t>=sh-.2&&t<sk-.2){const m=Math.sin(t*9)*5;arrow(-110,262,-110,186-m,RED,17);arrow(-215,262,-212,186-m,RED,17)}
  if(t>=sk-.1&&t<fo-.3)al(p(t,sk-.1,.3),()=>{g.beginPath();const B=BASE.filter(q=>q.m>.3),n=Math.floor(B.length*p(t,sk-.1,1.2));B.slice(0,Math.max(2,n)).forEach(q=>g.lineTo(q.x-q.nx*20,q.y-q.ny*20));g.lineWidth=13;g.lineCap='round';g.strokeStyle=RED;g.stroke()})});
 if(t<ne-.1)head([['LOOK INSIDE',NAVY]],p(t,s+.1,.3,x=>x)*2,430,132);
 else if(t<ti-.05)head([['NERVES FIRE',NAVY]],p(t,ne-.1,.3,x=>x)*2,430,130);
 else if(t<is-.15)head([['VESSELS',NAVY],['TIGHTEN',RED]],p(t,ti-.05,.3,x=>x),400,130);
 else if(t<sk-.15)head([['INSIDE',NAVY],['SHRINKS',RED]],p(t,is-.1,.3,x=>x),400,130);
 else if(t<fo-.3)head([['SKIN:',NAVY],['SAME SIZE',RED]],p(t,sk-.1,.3,x=>x),400,130);
 else head([['SO IT FOLDS',RED]],p(t,fo-.25,.3,x=>x)*2,430,140)},
grip(t,s){const te=W('grip','test'),hu=W('grip','five'),wr=W('grip','wrinkled'),li=W('grip','lighter'),ti=W('grip','tire'),we=W('grip','wet');bg();
 if(t<te-.35){const k=p(t,ti-.45,.55,back);at(lerp(720,400,k),lerp(960,880,k),lerp(1.6,1.12,k),-.05+.012*Math.sin(t*3),()=>side(t,{w:1}));if(k>0){tyre(lerp(1400,800,k),1040,t);if(k>.9)for(let i=0;i<14;i++){const q=(t*1.4+i*.37)%1,sd=i%2?1:-1;drop(800+sd*(175+q*90),1330-q*(80+i*9)+q*q*190,11,1-q)}}
  if(t>ti-.2)head([['TIRE TREAD?',NAVY]],p(t,ti-.2,.3,x=>x)*2,430,134);return}
 const en=p(t,te-.35,.5,out),g1=p(t,li-.1,.7);
 [[775,0,'SMOOTH',.90,RED],[1222,1,'WRINKLED',.68,GREEN]].forEach(([y,w,n,v,col])=>{const slip=w?0:(1-g1)*(.5+.5*Math.sin(t*3.4)),sq=w?0:g1*9,x=lerp(-200,450,en),H=52-sq;at(x+34+slip*30,y+3,1,slip*.09,()=>{rr(-108,-H+4,250,H*2-8,30,'#8FD0E3',NAVY,8);rr(-84,-H+16,150,16,8,'rgba(255,255,255,.65)',null,0)});
  at(x,y-H-74,.44,-.02,()=>side(t,{w}));g.save();g.translate(x-14,y+H+74);g.scale(.44,-.44);g.rotate(-.02);side(t,{w});g.restore();if(!w||t>te)for(let i=0;i<5;i++){const k=(t*.7+i/5)%1;drop(x+20+i*32,y+H-10+k*110,8,(1-k)*en)}
  pill(n,850,y-46,56,NAVY,CREAM,back(p(t,(w?wr:te+.1)-.1,.3,x=>x)));const u=p(t,li-.2+w*.15,.8,out);if(t>li-.35)al(p(t,li-.35,.25),()=>{rr(680,y+26,340,70,35,'#FFF9EC',NAVY,7);if(u>.02){g.save();g.beginPath();g.roundRect(685,y+31,330,60,30);g.clip();g.fillStyle=col;g.fillRect(685,y+31,330*v*u,60);g.restore()}tx('GRIP FORCE',850,y+63,34,NAVY)});if(w)check(975,y-130,46,back(p(t,we,.3,x=>x)))});
 if(t<li-.4)head([['500 PEOPLE',NAVY]],p(t,hu-.1,.3,x=>x)*2,425,140);else head([['LIGHTER GRIP',GREEN]],p(t,li-.1,.3,x=>x)*2,425,130)},
sign(t,s){hand(t*1.3,mix(FAR,FAR2,p(t,s,2.6,x=>x)));signText(t,s)},
next(t,s){show(WIN);clouds(t,70);const h=W('next','hole'),nt=W('next','next');setWindow(1.7);const k=p(t,h-.7,1.2);look(...mix([1.6,-.2,31,0,-.2,0],[0,-2.4,15.5,0,-2.1,0],k));gl();windowInk(1.7);const q=holePos();if(t>h){const m=Math.sin(t*8)*10,e=back(p(t,h,.3,x=>x));if(e>0)at(q[0],q[1],e,0,()=>arrow(-250-m,-190-m,-62-m*.3,-48-m*.3,RED,26))}if(t<h-.5)head([['LOOK AT THIS',NAVY]],p(t,s,.35,x=>x)*2,425,130);nextTag(t,nt)}};
function tyre(x,y,t){const w=330,h=640;al(.15,()=>{g.beginPath();g.ellipse(x,y+h/2+8,210,22,0,0,7);g.fillStyle=NAVY;g.fill()});rr(x-w/2,y-h/2,w,h,95,'#3A465F',NAVY,9);g.save();g.beginPath();g.roundRect(x-w/2+5,y-h/2+5,w-10,h-10,90);g.clip();const o=(t*330)%92;g.lineCap='butt';g.lineJoin='miter';for(let i=-2;i<10;i++){const yy=y-h/2+i*92+o;for(const sd of[-1,1]){g.beginPath();g.moveTo(x+sd*w*.52,yy);g.lineTo(x+sd*78,yy+40);g.lineTo(x+sd*30,yy+18);g.lineWidth=19;g.strokeStyle='#141D33';g.stroke()}}for(const q of[-78,0,78])line(x+q,y-h/2,x+q,y+h/2,'#141D33',15);g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x-w/2,y-h/2,46,h);g.restore()}
page(D,{cover(){hand(1.1,[-1,8,24,-.2,6.6,0]);brand();head([["THEY'RE NOT",NAVY]],2,420,150);head([['RUINED',RED]],2,590,200)}});
