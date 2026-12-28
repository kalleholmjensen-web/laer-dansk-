import {THREE,TM,g,CREAM,NAVY,RED,YEL,STEEL,GREEN,clamp,lerp,back,out,p,W,rr,tx,al,at,line,arrow,check,head,pill,scene,v3,pr,lam,mesh,look,mix,gl,page,signText,brand} from '../common/stage.js';
import {setNo} from '../common/lib.js';
setNo(9);
/* ---- golfbold: glat <-> bulet (f) og slidt udgave ---- */
const GY=-3.3,SKY='#8FC0DB',C=x=>new THREE.Color(x);
const fib=n=>[...Array(n)].map((_,i)=>{const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),a=i*2.399963;return[Math.cos(a)*r,y,Math.sin(a)*r,.128]});
let sd=11;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
const nicks=n=>[...Array(n)].map(()=>{const y=rn()*2-1,r=Math.sqrt(1-y*y),a=rn()*6.283;return[Math.cos(a)*r,y,Math.sin(a)*r,.05+rn()*.13]});
function ball(CN,dep,base,dark,edge){const o=new THREE.Group();scene.add(o);const q=new THREE.SphereGeometry(2,320,220),A=q.attributes.position,n=A.count,P=A.array.slice(),D=new Float32Array(n),K=new Float32Array(n),B=new Float32Array(n);
 for(let i=0;i<n;i++){const x=P[i*3]/2,y=P[i*3+1]/2,z=P[i*3+2]/2;for(const c of CN){const d=x*c[0]+y*c[1]+z*c[2];if(d<Math.cos(c[3]))continue;const a=Math.acos(Math.min(1,d))/c[3],h=(1-a*a)*c[3]/.128;if(h>D[i]){D[i]=h;K[i]=Math.min(1,(1-a)*5)*(a>.72?1:.45+.55*a)}}B[i]=clamp((.085-Math.abs(x*.35+y*.94))/.014)}
 const col=new THREE.BufferAttribute(new Float32Array(n*3),3);q.setAttribute('color',col);const m=mesh(q,lam('#ffffff',{vertexColors:true}),0,o);const h=new THREE.Mesh(new THREE.SphereGeometry(2.075,64,48),new THREE.MeshBasicMaterial({color:NAVY,side:THREE.BackSide}));o.add(h);
 const c0=C('#FFFFFF'),c1=C(base),cd=C(dark),cr=C(RED),t=new THREE.Color();let lf=-9;
 return{o,m,set(f){if(Math.abs(f-lf)<1e-3)return;lf=f;const u=clamp(f);for(let i=0;i<n;i++){const s=1-dep*D[i]*f;A.array[i*3]=P[i*3]*s;A.array[i*3+1]=P[i*3+1]*s;A.array[i*3+2]=P[i*3+2]*s;t.copy(c0).lerp(c1,edge?u:0);t.lerp(cd,K[i]*u*.8);if(B[i]>0)t.lerp(cr,B[i]*(1-.12*K[i]*u));col.array[i*3]=t.r;col.array[i*3+1]=t.g;col.array[i*3+2]=t.b}A.needsUpdate=col.needsUpdate=true;q.computeVertexNormals()}}}
const N=ball(fib(190),.075,'#FFFFFF','#8FA0B5',0),O=ball(nicks(95),.075,'#D9B873','#6B4A2A',1),S=ball([],0,'#FFFFFF','#8FA0B5',0);S.set(.01);
/* tee, græs, kølle */
const TEE=new THREE.Group();scene.add(TEE);{const a=mesh(new THREE.CylinderGeometry(.62,.2,.55,28),lam(YEL),.06,TEE);a.position.y=-2.1;const b=mesh(new THREE.CylinderGeometry(.2,.14,1.3,20),lam(YEL),.06,TEE);b.position.y=-2.95}
const ground=mesh(new THREE.PlaneGeometry(600,600),lam('#8DB36C'),0);ground.rotation.x=-Math.PI/2;ground.position.y=GY;ground.castShadow=false;
const TUFT=new THREE.Group();scene.add(TUFT);for(let i=0;i<70;i++){const x=(rn()-.5)*26,z=(rn()-.5)*22-2;if(Math.abs(x)<1.4&&Math.abs(z)<1.6)continue;for(const d of[-.22,0,.22]){const m=new THREE.Mesh(new THREE.ConeGeometry(.12,.75+rn()*.35,5),lam('#5E8B45'));m.position.set(x+d,GY+.35,z);m.rotation.z=-d*1.4;TUFT.add(m)}}
const CL=new THREE.Group();scene.add(CL);{const s=mesh(new THREE.CylinderGeometry(.13,.13,12,14),lam(STEEL),.06,CL);s.position.y=-5.6;const q=new THREE.Shape();q.moveTo(-.4,1.0);q.lineTo(2.6,.75);q.quadraticCurveTo(3.0,-.6,2.4,-1.0);q.lineTo(-.4,-.75);q.closePath();const h=mesh(new THREE.ExtrudeGeometry(q,{depth:.55,bevelEnabled:false}).rotateY(Math.PI/2),lam('#8FA0B5'),.08,CL);h.position.set(-.27,-11.6,1.1);const k=mesh(new THREE.CylinderGeometry(.2,.2,1.6,14),lam(RED),.06,CL);k.position.y=-10.3}
const club=(a)=>{CL.position.set(-2.2,10.6,0);CL.rotation.z=a};
/* baner set oppefra */
const LN=new THREE.Group();scene.add(LN);for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(60,7),new THREE.MeshBasicMaterial({color:i%2?'#8FBF6B':'#7DAF5B'}));m.rotation.x=-Math.PI/2;m.position.set(0,0,10-i*7);LN.add(m)}
const LB=[S,N,O];
/* skibsnæse */
const SH=new THREE.Group();scene.add(SH);{const NU=40,NV=30;const sf=(y0,y1,col,w)=>{for(const m of[-1,1]){const P=[],I=[];for(let j=0;j<=NV;j++)for(let i=0;i<=NU;i++){const y=lerp(y0,y1,j/NV),u=i/NU,h=(y+3)/7,zb=5.2+Math.max(0,y)*.75,wd=2.7*(.62+.38*Math.min(1,h*1.3))+w;P.push(m*wd*Math.pow(1-Math.pow(u,2.6),.75),y,lerp(-16,zb+w,u))}for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const k=j*(NU+1)+i;I.push(k,k+1,k+NU+1,k+1,k+NU+2,k+NU+1)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));q.setIndex(I);q.computeVertexNormals();if(w)SH.add(new THREE.Mesh(q,new THREE.MeshBasicMaterial({color:NAVY,side:m>0?THREE.FrontSide:THREE.BackSide})));else mesh(q,lam(col,{side:THREE.DoubleSide}),0,SH)}};
 sf(-3,.25,RED,0);sf(.25,.75,CREAM,0);sf(.75,3.1,'#33507F',0);sf(-3.08,3.2,NAVY,.09);const b=mesh(new THREE.SphereGeometry(1.25,40,30).scale(1,1,2.5),lam(RED),.09,SH);b.position.set(0,-1.75,5.2)}
const ALL=[N.o,O.o,S.o,TEE,ground,TUFT,CL,LN,SH];const show=(...a)=>ALL.forEach(o=>o.visible=a.includes(o));
/* baggrunde i 2D */
const cloud=(X,y,k)=>{g.fillStyle='#fff';for(const[a,b,r]of[[0,0,70],[80,-34,86],[170,-6,72],[85,24,80]]){g.beginPath();g.arc(X+a*k,y+b*k,r*k,0,7);g.fill()}};
const sky=(t,v,L=[[60,720,.7],[700,1350,.9],[980,620,.6],[300,1500,1.1]])=>{const q=g.createLinearGradient(0,150,0,1500);q.addColorStop(0,SKY);q.addColorStop(1,'#DDEDEC');g.fillStyle=q;g.fillRect(0,0,1080,1920);for(const[x,y,k]of L)cloud(((x-t*v*k)%1500+1500)%1500-300,y,k)};
const spr=(t,t0)=>t<t0?0:1-Math.exp(-(t-t0)*10)*Math.cos((t-t0)*20);
const pop=(t,t0)=>p(t,t0,.25,x=>x);
const place=(b,x,y,z,s,r,sq=0)=>{b.o.position.set(x,y,z);b.o.scale.set(s*(1-sq),s*(1+sq*.6),s);b.m.rotation.set(.25,.3,r)};
/* luftstrøm om bolden; u er afstand nedstrøms, w lommens halve bredde, xs hvor luften slipper */
const ss=x=>{x=clamp(x);return x*x*(3-2*x)};
const Yf=(b,u,w,xs)=>{let lo=u*u<1?Math.sqrt(1-u*u):0,hi=b+1.3;for(let i=0;i<13;i++){const y=(lo+hi)/2;(y*(1-1/(u*u+y*y))<b)?lo=y:hi=y}const yw=w*(1+.05*(u-xs))+b*.62;return Math.max(hi,lerp(hi,yw,ss((u-xs)/1.1)))};
const swirl=(x,y,r,a,col,lw)=>{for(const[c,l]of[[NAVY,lw*1.9],[col,lw]]){g.beginPath();for(let i=0;i<=26;i++){const k=i/26,q=a+k*7.5,R=r*(.12+.88*k);g.lineTo(x+Math.cos(q)*R,y+Math.sin(q)*R)}g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.strokeStyle=c;g.stroke()}};
function flow(t,B,w,xs,o=1){const c=pr(B.o.position.clone()),cx=c[0],cy=c[1],e=pr(B.o.position.clone().add(v3(0,2*B.o.scale.x,0))),R=c[1]-e[1],X=u=>cx-u*R;
 g.beginPath();for(let i=0;i<=40;i++){const u=lerp(xs*.6,6,i/40);g.lineTo(X(u),cy-R*(i?Yf(.02,u,w,xs)*1:.4))}for(let i=40;i>=0;i--){const u=lerp(xs*.6,6,i/40);g.lineTo(X(u),cy+R*(i?Yf(.02,u,w,xs):.4))}g.closePath();g.fillStyle='#F7B7A3';al(.85*o,()=>g.fill());
 g.save();g.clip();const n=7;for(let i=0;i<n;i++){const k=((i/n+t*.42)%1),u=.7+k*4.8,sg=i%2?1:-1;swirl(X(u),cy+sg*R*w*.46,R*w*lerp(.3,.5,k),-sg*t*13+i,RED,9)}g.restore();
 for(const b of[.05,.38,.8,1.35,2.0])for(const sg of[-1,1]){g.beginPath();for(let i=0;i<=70;i++){const u=lerp(-3.2,6,i/70);g.lineTo(X(u),cy+sg*R*(Yf(b,u,w,xs)+.03))}g.lineCap='round';g.lineJoin='round';g.setLineDash([150,46]);g.lineDashOffset=-(t*1150+b*170);g.lineWidth=13;g.strokeStyle='#fff';al(o,()=>g.stroke());g.setLineDash([])}return{cx,cy,R,X}}
/* små hvirvler, der kravler hen over overfladen */
const rough=(t,F,k,end=2.2,s=1)=>{if(k<=0)return;for(const sg of[-1,1])for(let i=0;i<9;i++){const q=((i/9+t*.55)%1),a=lerp(.15,end,q),R=F.R*1.11;al(k*Math.min(1,q*8,(1-q)*8),()=>swirl(F.cx+Math.cos(a)*R,F.cy-sg*Math.sin(a)*R,F.R*.105*s,sg*t*16+i,YEL,7*s))}};
/* baner: k 0..1 af turen, dist, x */
const lane=(b,x,dist,k,col,t)=>{const kk=clamp(k),z=4-dist*kk,y=(kk<1?Math.sin(Math.PI*kk)*dist*.17:0)+.9;place(b,x,y,z,.62,-t*14);const P=[],Q=[];for(let i=0;i<=30;i++){const j=kk*i/30;P.push(pr(v3(x,Math.sin(Math.PI*j)*dist*.17+.9,4-dist*j)))}Q.push(pr(v3(x,0,4)),pr(v3(x,0,z)));al(.25,()=>line(...Q[0].slice(0,2),...Q[1].slice(0,2),NAVY,14));for(const[c,l]of[[NAVY,30],[col,17]]){g.beginPath();P.forEach(q=>g.lineTo(q[0],q[1]));g.lineWidth=l;g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.stroke()}return pr(v3(x,0,4-dist))};
const flag=(q,col,k,s,dx=0)=>{if(k<=0)return;at(q[0],q[1],k*s,0,()=>{line(0,0,0,-190,NAVY,16);line(0,0,0,-190,CREAM,7);g.beginPath();g.moveTo(0,-195);g.lineTo(120,-155);g.lineTo(0,-110);g.closePath();g.fillStyle=col;g.fill();g.lineWidth=8;g.lineJoin='round';g.strokeStyle=NAVY;g.stroke()})};
const lcam=(k)=>look(...mix([0,40,36,0,0,-14],[0,46,30,0,0,-21],k));
const F0=[0,.7,24,0,-.55,0];
const tee=(t,b,v=60)=>{show(b.o,TEE,ground,TUFT,CL);sky(t,v,[[60,820,.7],[700,700,.8],[1080,880,.6]])};
const D={
hook(t,s){const f0=.3,r=W('hook','smooth')-.02,hi=W('hook','out')+.03,f=t<r?spr(t,f0):1-back(p(t,r,.22,x=>x));tee(t,N);N.set(clamp(f,-.05,1.2));const u=t-hi;club(u<0?lerp(-1.5,-.02,p(t,hi-.26,.26,x=>x*x)):lerp(-.02,1.3,p(t,hi,.35,out)));CL.visible=t>r;
 place(N,u>0?u*17:0,u>0?u*7-u*u*6:0,0,1,-t*.7-(u>0?u*18:0),u>0&&u<.1?.22:(t>f0?.10*Math.exp(-(t-f0)*8)*Math.cos((t-f0)*30):0));
 look(...mix(mix(F0,[1.6,.9,20,0,-.45,0],p(t,0,1.9,x=>x)),[-.5,.6,25,.4,-.2,0],p(t,r-.05,.4)),(t>f0?.07*Math.exp(-(t-f0)*7):0)+(u>0?.16*Math.exp(-u*6):0),t);gl();
 if(t<1.6){const k=p(t,f0-.25,.22),q=1-p(t,1.3,.25),c=pr(v3(0,0,0)),R=pr(v3(0,0,0))[1]-pr(v3(0,2,0))[1],m=lerp(110,0,k)+Math.abs(Math.sin(t*11))*26;if(k>0&&q>0)al(q,()=>{for(const a of[.12,.75,2.39,3.02,-.6,3.74]){const x=Math.cos(a),y=-Math.sin(a);arrow(c[0]+x*(R+165+m),c[1]+y*(R+165+m),c[0]+x*(R+14+m),c[1]+y*(R+14+m),RED,26)}})}
 if(u>0&&u<.3){const c=pr(v3(-2,-.2,0));al(1-u/.3,()=>{for(let i=0;i<12;i++){const a=i/12*6.283+.2,q=60+u*900;line(c[0]+Math.cos(a)*q,c[1]+Math.sin(a)*q,c[0]+Math.cos(a)*(q+90),c[1]+Math.sin(a)*(q+90),i%2?YEL:RED,20)}})}
 if(t<W('hook',"don't")-.08)head([['WHO DENTED',NAVY],['THIS?',RED]],1,400,130);else head([["DON'T",NAVY],['SMOOTH IT',RED]],pop(t,W('hook',"don't")-.08),400,146)},
smooth(t,s){show(S.o);sky(t,1500);const d=W('smooth','drags')-.1,pk=W('smooth','pocket')-.1,m=W('smooth','messy')-.05;look(...mix([1.2,0,17,1.0,0,0],[-.6,0,27,-.2,0,0],p(t,s-.1,1.5)));place(S,lerp(1.0,1.7,p(t,s,1.5)),.12*Math.sin(t*7),0,1,t*8);const F=flow(t,S,lerp(.25,1.12,back(p(t,d-.15,.6,x=>x))),0);gl();
 if(t>m){const q=Math.sin(t*12)*12;al(pop(t,m),()=>{arrow(F.X(1.4)+q,F.cy,F.X(2.9)+q-26,F.cy,NAVY,58);arrow(F.X(1.4)+q,F.cy,F.X(2.9)+q,F.cy,RED,40)})}
 if(t<pk)head([['SMOOTH BALL',NAVY]],pop(t,s+.05)*2,430,140);else head([['BIG POCKET',NAVY],['OF MESSY AIR',RED]],pop(t,pk),400,122)},
half(t,s){show(S.o,N.o,LN);N.set(1);g.fillStyle='#7DAF5B';g.fillRect(0,0,1080,1920);const T0=s-.12,h=W('half','half'),v=1/(h-T0);lcam(p(t,s-.1,2.2));show(LN);gl();show(S.o,N.o);const k=(t-T0)*v,a=lane(S,-4.6,17,k,RED,t),b=lane(N,4.6,34,k/1.5,GREEN,t);const im=t>h?Math.exp(-(t-h)*7):0;flag(b,GREEN,back(pop(t,T0+(h-T0)*1.5-.1)),.85);flag(a,RED,back(pop(t,h-.05)),1.05);gl();
 for(const[x,q,c,f]of[[S,'SMOOTH',RED,CREAM],[N,'DENTED',GREEN,CREAM]]){const z=pr(x.o.position.clone());pill(q,z[0],z[1]+122,52,c,f,back(pop(t,s-.05)))}
 head([['HALF',NAVY],['AS FAR',RED]],pop(t,h-.12),400,150)},
strange(t,s){show(N.o);sky(t,1500);N.set(1);const de=W('strange','dents')-.1,ro=W('strange','rougher')-.12;look(...mix(mix([-7,2.5,20,.4,0,0],[3,-1,17,.5,0,0],p(t,s-.1,1.5)),[.9,.1,16,.75,.1,0],p(t,de-.15,.8)));place(N,.9,.08*Math.sin(t*7),0,1,t*2.6);const F=flow(t,N,1.0,.1,p(t,de,.3));gl();rough(t,F,p(t,ro-.75,.3),1.75,1.25);
 if(t<ro)head([['IT GETS',NAVY],['STRANGER',RED]],pop(t,W('strange','gets')-.05),400,146);else head([['ROUGHER',NAVY],['AIR',RED]],pop(t,ro),400,150)},
how(t,s){show(N.o);sky(t,1500);N.set(1);const hu=W('how','hugs')-.1,sh=W('how','shrinks')-.12;const w=lerp(lerp(1.05,.85,p(t,hu,.5)),.36,back(p(t,sh-.35,.6,x=>x))),xs=lerp(.1,.62,p(t,hu,.6));look(...mix([.9,.1,16,.6,.1,0],[-.4,0,26,-.2,0,0],p(t,s-.1,1.7)),0,t);place(N,lerp(.9,1.7,p(t,s,1.7)),.12*Math.sin(t*7),0,1,t*6);const F=flow(t,N,w,xs);gl();rough(t,F,1,lerp(1.75,2.55,p(t,hu,.6)));
 if(t>sh-.25&&t<sh+.6){const m=Math.sin(t*14)*8,q=1-p(t,sh+.4,.2);al(q*pop(t,sh-.25),()=>{const x=F.X(2.35);for(const g_ of[-1,1])arrow(x,F.cy+g_*(F.R*(w+1.15)+m),x,F.cy+g_*(F.R*(w+.22)+m),GREEN,34)})}
 if(t<sh)head([['AIR HUGS',NAVY],['THE BALL',GREEN]],pop(t,hu),400,144);else head([['SMALLER',NAVY],['POCKET',GREEN]],pop(t,sh),400,150)},
old(t,s){const a=W('old','accident')-.1,th=W('old','their')-.05,cut=W('old','balls')-.02;
 if(t<cut){const H=[W('old','golfers')+.25,W('old','this')+.15,W('old','accident')+.12];tee(t,O);let f=.0,im=0,ca=-1.5;for(const h of H){f+=(t>h?1/3:0)*Math.min(1,(t-h)*9);if(t>h)im=Math.exp(-(t-h)*7);if(t>h-.2&&t<h+.32)ca=t<h?lerp(-1.2,-.02,p(t,h-.2,.2,x=>x*x)):lerp(-.02,-1.3,p(t,h,.32,out))}O.set(f+.002);club(ca);const n=H.filter(h=>t>h).length;place(O,im*1.3*Math.abs(Math.sin(im*3)),0,0,1,-t*.35-n*.9-im*.0,im*.16);look(...mix(F0,[1.5,.5,17,0,-.35,0],p(t,th-.25,.7)),im*.10,t);gl();
  if(im>.12){const c=pr(v3(-2,0,0));al(im,()=>{for(let i=0;i<10;i++){const z=i/10*6.283+n,q=70+(1-im)*230;line(c[0]+Math.cos(z)*q,c[1]+Math.sin(z)*q,c[0]+Math.cos(z)*(q+70),c[1]+Math.sin(z)*(q+70),i%2?YEL:RED,18)}})}
  if(t<th)head([['FOUND BY',NAVY],['ACCIDENT',RED]],pop(t,s-.02),400,146);else head([['OLD AND',NAVY],['SCRATCHED',RED]],pop(t,th),400,136)}
 else{show(S.o,O.o,LN);O.set(1);g.fillStyle='#7DAF5B';g.fillRect(0,0,1080,1920);lcam(p(t,cut-.3,2));const T0=cut-.3,k=(t-T0)/.75;show(LN);gl();show(S.o,O.o);const A=lane(S,-4.6,17,k,RED,t),B=lane(O,4.6,33,k/1.75,YEL,t);flag(A,RED,back(pop(t,T0+.72)),1.05);flag(B,YEL,back(pop(t,T0+1.25)),.85);gl();for(const[x,q,c,f]of[[S,'NEW',RED,CREAM],[O,'OLD',YEL,NAVY]]){const z=pr(x.o.position.clone());pill(q,z[0],z[1]+122,58,c,f,1)}head([['FLEW',NAVY],['FARTHER',GREEN]],pop(t,W('old','flew')-.08),400,146)}},
next(t,s){show(SH);const u=t-s,gi=W('next','giant')-.1;SH.position.y=.22*Math.sin(u*3.4);SH.rotation.x=.03*Math.sin(u*3.4+1);look(...mix([15,.2,33,0,0,1],[8,.2,29,0,-.2,3],p(t,s-.1,2.6)),0,t);const wy=pr(v3(0,0,5))[1];sky(t,260,[[60,720,.7],[700,820,.8]]);g.fillStyle='#2F6F9A';g.fillRect(0,wy,1080,1920);gl();al(.22,()=>{g.fillStyle='#2F7FAE';g.fillRect(0,wy,1080,1920)});
 for(const[c,l]of[[NAVY,24],['#fff',13]]){g.beginPath();for(let x=-20;x<=1100;x+=20)g.lineTo(x,wy+10*Math.sin(x/70+t*8));g.lineWidth=l;g.strokeStyle=c;g.stroke()}
 if(t>gi){const b=pr(v3(0,-1.75+SH.position.y,5.9)),m=Math.sin(t*11)*10,k=back(pop(t,gi));for(const[c,l]of[[NAVY,30],[YEL,17]]){g.beginPath();g.ellipse(b[0],b[1],(205+m)*k,(150+m)*k,0,0,7);g.lineWidth=l;g.strokeStyle=c;g.stroke()}}
 const q=back(pop(t,s-.02));if(q>0)at(540,455,q,-.03,()=>{rr(-430,-95,860,190,34,RED,CREAM,10);tx('FOLLOW FOR #10',0,6,102,CREAM)})},
sign(t,s){const L=TM.dur,u=t-L;tee(u,N);CL.visible=false;N.set(1-p(t,L-.26,.24));place(N,0,0,0,1,-u*.7);look(...mix([-1.6,.9,20.5,0,-.45,0],F0,p(t,s,L-s)));gl();if(t<L-.12){signText(t,s);pill('FOLLOW FOR #10',540,1530,74,RED,CREAM,back(pop(t,W('sign','on')-.05)))}else head([['WHO DENTED',NAVY],['THIS?',RED]],p(t,L-.12,.12,x=>x),400,130)}};
page(D,{cover(){tee(0,N);CL.visible=false;N.set(1.1);place(N,0,0,0,1,-.3);look(-1.2,.5,19.5,0,.3,0);gl();const c=pr(v3(0,0,0)),R=c[1]-pr(v3(0,2,0))[1];for(const a of[.12,3.02,-.6,3.74]){const x=Math.cos(a),y=-Math.sin(a);arrow(c[0]+x*(R+170),c[1]+y*(R+170),c[0]+x*(R+16),c[1]+y*(R+16),RED,28)}brand();head([['WHO DENTED',NAVY]],2,400,126);head([['THIS?',RED]],2,550,190)}});
