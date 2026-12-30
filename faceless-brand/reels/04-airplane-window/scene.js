import {THREE,TM,g,CREAM,NAVY,RED,YEL,STEEL,GREEN,clamp,lerp,out,back,p,W,rr,tx,al,at,line,arrow,cross,check,dots,head,pill,scene,v3,pr,lam,mesh,look,mix,gl,rnd,engine,page,nextTag,signText,brand} from '../common/stage.js';
import {grp as WIN,setWindow,windowInk,clouds,holePos,crackLine,rrPts,WW,WH} from '../common/window.js';
/* ---- lavpoly Comet: to halvdele, så den kan knække ---- */
const smoothR=x=>{const R=1.15;if(x>6)return R*Math.sqrt(Math.max(0,1-Math.pow((x-6)/2.6,2)));if(x<-3)return R*(1-Math.pow((-3-x)/7,1.6)*.9);return R};
const XC=1.2;
function plane(){const o=new THREE.Group();scene.add(o);const halves=[[XC,8.6],[-10,XC]].map(([a,b],h)=>{const G=new THREE.Group();o.add(G);const P=[];for(let i=0;i<=40;i++){const x=lerp(a,b,i/40);P.push(new THREE.Vector2(Math.max(.001,smoothR(x)),x))}const geo=new THREE.LatheGeometry(P,40);geo.rotateZ(-Math.PI/2);mesh(geo,lam('#FBF7EE',{side:THREE.DoubleSide}),.07,G);
  for(let x=a+.55;x<Math.min(b,5.6)-.2;x+=.95){if(x<-6)continue;const r=smoothR(x);const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.46,.1),new THREE.MeshBasicMaterial({color:NAVY}));const a_=.24;m.position.set(x,Math.sin(a_)*r,Math.cos(a_)*r);m.rotation.x=-a_;G.add(m)}
  const st=new THREE.Mesh(new THREE.BoxGeometry(Math.min(b,6)-Math.max(a,-6),.16,.06),new THREE.MeshBasicMaterial({color:RED}));st.position.set((Math.min(b,6)+Math.max(a,-6))/2,-.28,1.1);G.add(st);return G});
 const fl=(pts,d)=>{const s=new THREE.Shape();pts.forEach((q,i)=>i?s.lineTo(...q):s.moveTo(...q));return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false})};
 for(const sd of[1,-1]){const w=fl([[.8,0],[-3.4,0],[-6.2,9],[-5.0,9]],.24);w.rotateX(Math.PI/2);if(sd<0)w.scale(1,1,-1);const m=mesh(w,lam('#DDE3EA',{side:THREE.DoubleSide}),0,halves[1]);m.position.y=-.5;const q=fl([[-7.6,0],[-9.2,0],[-10.3,3.2],[-9.5,3.2]],.16);q.rotateX(Math.PI/2);if(sd<0)q.scale(1,1,-1);mesh(q,lam('#DDE3EA',{side:THREE.DoubleSide}),0,halves[1]).position.y=.4}
 const f=fl([[-7.0,.4],[-9.6,.2],[-10.4,3.6],[-9.3,3.6]],.2);mesh(f,lam(RED),.04,halves[1]).position.z=-.1;return{o,h:halves}}
const PL=[plane(),plane()];
const show=(...a)=>{for(const o of[WIN,PL[0].o,PL[1].o])o.visible=a.includes(o)};
const bg=()=>{g.fillStyle='#F5EDDC';g.fillRect(0,0,1080,1920);dots('rgba(28,41,71,.055)')};
const win=(t,cam,r,o={},sh=0)=>{show(WIN);clouds(t,90);setWindow(r);look(...cam,sh,t);gl();windowInk(r,o)};
const glow=(x,y,r,a,col='240,80,42')=>{if(a<=0||r<1)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const brk=(P,k,rot)=>{P.h[0].position.set(1.0*k,-.25*k,0);P.h[0].rotation.set(.1*k,0,-.16*k*rot);P.h[1].position.set(-.5*k,-.1*k,0);P.h[1].rotation.set(-.12*k,0,.09*k*rot)};
const jag=(o,k)=>{// rød revne rundt om bruddet
 if(k<=0)return;const P=[];for(let i=0;i<=12;i++){const a=lerp(-1.25,1.3,i/12);P.push(pr(v3(XC+(i%2?.16:-.16),Math.sin(a)*1.17,Math.cos(a)*1.17).applyMatrix4(o.matrixWorld)))}const n=Math.max(2,Math.ceil(P.length*k));for(const[c,l]of[[NAVY,24],[RED,13]]){g.beginPath();P.slice(0,n).forEach(q=>g.lineTo(q[0],q[1]));g.lineWidth=l;g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.stroke()}};
const AIR=[...Array(34)].map(()=>[rnd(),rnd()]);
const D={
hook(t,s){const d=W('hook',"don't"),c=W('hook','corners');const r=lerp(1.7,.04,p(t,d-.1,.35,back))+0;const sq=t>d+.12;const sh=sq?.09*Math.exp(-(t-d-.12)*6):0;win(t,mix([2.2,-.3,31,0,-.3,0],[-1.2,-.3,29,0,-.3,0],p(t,0,3.6,x=>x)),Math.max(.04,r),{hole:0,crack:p(t,W('hook','any')-.1,.6,out)},sh);
 if(t>c-.35&&t<d-.1)for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const q=pr(v3(a*(WW/2-.35),b*(WH/2-.35),.4)),e=back(p(t,c-.3,.3,x=>x));al(1,()=>{g.beginPath();g.arc(q[0],q[1],Math.max(0,72*e),0,7);g.setLineDash([18,14]);g.lineDashOffset=-t*50;g.lineWidth=11;g.strokeStyle=RED;g.stroke();g.setLineDash([])})}
 if(!sq)head([['NO CORNERS',RED]],1,430,140);else head([["DON'T ADD",NAVY],['CORNERS',RED]],p(t,d,.3,x=>x),400,140)},
comet(t,s){show(PL[0].o,PL[1].o);const b=W('comet','broke'),two=W('comet','two');clouds(t,t<b?260:40,'#5E93BA','#CFE1E8');const k1=p(t,b,.5,out),k2=p(t,b+.35,.5,out),dr=Math.max(0,t-b);
 PL.forEach((P,i)=>{const k=i?k2:k1,e=p(t,i?two-.25:s-.1,.7,out);P.o.position.set(lerp(i?22:-24,i?.5:.3,e),(i?-1.7:3.1)+.18*Math.sin(t*2+i*2)-.12*dr*k,0);P.o.scale.setScalar(.47);P.o.rotation.set(.12,i?-.38:.30,.07);brk(P,k*(1+.25*dr),i?-1:1)});
 look(0,1.4,32,0,.9,0,t>b?.12*Math.exp(-dr*5):0,t);gl();PL.forEach((P,i)=>{const T=i?b+.35:b;P.o.updateMatrixWorld(true);if(t>T-.35&&t<T+.05)jag(P.o,p(t,T-.35,.3))});
 if(t<b+.02&&t>b-.02||(t>b&&t<b+.07)){g.fillStyle='rgba(255,255,255,.75)';g.fillRect(0,0,1080,1920)}
 if(t<two-.1)head([['1954',NAVY]],p(t,W('comet','nineteen')-.1,.3,x=>x)*2,440,190);else if(t<b)head([['2 COMET JETS',NAVY]],p(t,two-.05,.3,x=>x)*2,430,128);else head([['BROKE APART',RED]],p(t,b,.3,x=>x)*2,430,132)},
strange(t,s){const l=W('strange','look'),h=W('strange','hole');const k=p(t,l-.1,1.6);win(t,mix([-2.4,-.3,31,0,-.3,0],[0,-2.4,13,0,-2.1,0],k),1.7,{hole:1});const q=holePos();
 if(t>h-.5){const m=Math.sin(t*8)*10,e=back(p(t,h-.5,.3,x=>x));at(q[0],q[1],Math.max(.01,e),0,()=>{g.beginPath();g.arc(0,0,92+m*.6,0,7);g.lineWidth=12;g.strokeStyle=RED;g.stroke();arrow(-300-m,-225-m,-96-m*.3,-72-m*.3,RED,26)})}
 if(t<l-.1)head([['IT GETS',NAVY],['STRANGER',RED]],p(t,W('strange','stranger')-.1,.3,x=>x),400,140);else if(t>h-.4)head([["IT'S GOT A HOLE",RED]],p(t,h-.35,.3,x=>x)*2,430,112)},
tank(t,s){const pu=W('tank','pumped'),th=W('tank','three'),sp=W('tank','split'),cr=W('tank','crack'),wi=W('tank','window');
 if(t<cr-.15){show(PL[0].o);bg();const P=PL[0],k=p(t,sp-.05,.35,out);const f=t>pu?(.5-.5*Math.cos((t-pu)*lerp(5,17,p(t,pu,3.4,x=>x*x)))):0,on=t<sp?f:0;const lv=p(t,W('tank','giant')-.5,1.1);
  P.o.position.set(.5,2.45+.08*Math.sin(t*2),0);P.o.scale.set(.48,.48*(1+.09*on),.48*(1+.09*on));P.o.rotation.set(.1,.1,0);brk(P,k*.22,1);look(0,1.0,33,0,.9,0,t>sp?.14*Math.exp(-(t-sp)*5):0,t);gl();P.o.updateMatrixWorld(true);if(t>sp-.1)jag(P.o,p(t,sp-.1,.3));
  // vandtank
  const y=lerp(1330,700,lv);g.save();g.beginPath();g.roundRect(60,620,960,710,40);g.clip();g.globalAlpha=.42;g.fillStyle='#4E9CC0';g.beginPath();g.moveTo(60,1330);for(let x=60;x<=1020;x+=20)g.lineTo(x,y+Math.sin(x*.018+t*4)*(8+on*10));g.lineTo(1020,1330);g.fill();g.globalAlpha=.8;for(let i=0;i<22;i++){const u=(t*.35+i*.137)%1,x=110+(i*211)%860,yy=lerp(1330,y+20,u);if(lv>.3){g.beginPath();g.arc(x+Math.sin(t*3+i)*8,yy,5+i%4*2,0,7);g.strokeStyle='#E8F6FA';g.lineWidth=4;g.stroke()}}g.restore();rr(60,620,960,710,40,null,NAVY,12);
  if(t>pu-.2){const e=back(p(t,pu-.2,.3,x=>x));if(e>0)at(190,1200,e,0,()=>{g.beginPath();g.arc(0,0,86,0,7);g.fillStyle=CREAM;g.fill();g.lineWidth=11;g.strokeStyle=NAVY;g.stroke();g.beginPath();g.arc(0,0,60,-.5,.75);g.lineWidth=14;g.strokeStyle=RED;g.stroke();const a=lerp(-3.6,.4,t<sp?f:0);line(0,0,Math.cos(a)*56,Math.sin(a)*56,NAVY,11)});
   const n=Math.min(3000,Math.round(3000*p(t,pu,th+.9-pu,x=>x*x)/10)*10);if(e>0)at(700,1200,e,0,()=>{rr(-270,-66,540,132,30,NAVY,CREAM,8);tx(n.toLocaleString('en-US')+' CYCLES',0,4,74,n>=3000?RED:YEL)})}
  if(t>=sp&&t<sp+.07){g.fillStyle='rgba(255,255,255,.75)';g.fillRect(0,0,1080,1920)}
  if(t<pu-.2)head([['A WATER TANK',NAVY]],p(t,W('tank','giant')-.2,.3,x=>x)*2,440,122);else if(t<sp-.05)head([['PRESSURE',NAVY],['UP. DOWN.',RED]],p(t,pu,.3,x=>x),390,116);else head([['IT SPLIT',RED]],p(t,sp,.25,x=>x)*2,440,160)}
 else{const k=p(t,wi-.3,1.0),q=p(t,cr+.05,1.4,out);win(t*0+3,mix([0,-.2,30,0,-.2,0],[1.4,2.1,16.5,1.3,2.0,0],p(t,cr-.1,1.5)),.22,{hole:0},.03*Math.exp(-(t-cr)*2));const c=pr(v3(WW/2,WH/2,.36));glow(c[0],c[1],230+20*Math.sin(t*9),.75);crackLine(WW/2,WH/2,1,1,q*2.8);crackLine(WW/2,WH/2,.35,1.0,q*1.6,.36,.7);
  if(k>0)al(k,()=>arrow(c[0]-330+Math.sin(t*8)*10,c[1]+290,c[0]-60+Math.sin(t*8)*6,c[1]+50,RED,28));head([['NEAR A',NAVY],['CORNER',RED]],p(t,wi-.1,.3,x=>x),400,134)}},
stress(t,s){const cu=W('stress','curves'),k=p(t,cu-.25,.6,back),r=lerp(.05,2.0,k);win(3,mix([0,-.3,30,0,-.3,0],[0,-.3,29,0,-.3,0],p(t,s,4,x=>x)),Math.max(.05,r),{hole:0},.02*(1-clamp(k)));
 const P=rrPts(WW+.5,WH+.5,Math.max(.1,r+.25),30),cs=[[1,1],[-1,1],[1,-1],[-1,-1]],a=1-clamp(k);for(const[x,y]of cs){const q=pr(v3(x*WW/2,y*WH/2,.36));glow(q[0],q[1],150+30*Math.sin(t*10),.95*a*p(t,s,.5))}
 // belastning som prikker: hober sig op i hjørner, fordeles i kurver
 const per=[];let L=0;for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length],l=Math.hypot(B[0]-A[0],B[1]-A[1]);per.push([L,l,A,B]);L+=l}const N=56,pt=u=>{let d=((u%1)+1)%1*L;const e=per.find(q=>d<=q[0]+q[1])||per.at(-1),f=clamp((d-e[0])/Math.max(1e-6,e[1]));return[lerp(e[2][0],e[3][0],f),lerp(e[2][1],e[3][1],f)]};const cor=P.length/4;const cu_=[0,1,2,3].map(i=>per[Math.floor(i*cor+cor/2)][0]/L);
 for(let i=0;i<N;i++){const u=i/N+t*.03,e=((u%1)+1)%1;let b=cu_[0],bd=9;for(const c of cu_){let d=e-c;d-=Math.round(d);if(Math.abs(d)<Math.abs(bd)){bd=d;b=c}}const ga=p(t,s+.1,.9)*a;const v=b+bd*lerp(1,.22,ga),q=pt(v),z=pr(v3(q[0],q[1],.4));g.beginPath();g.arc(z[0],z[1],13,0,7);g.fillStyle=a>.5?RED:YEL;g.fill();g.lineWidth=5;g.strokeStyle=NAVY;g.stroke()}
 if(t<cu-.2)head([['STRESS',NAVY],['PILES UP',RED]],p(t,W('stress','squeeze')-.1,.3,x=>x),400,130);else{head([['SPREAD OUT',GREEN]],p(t,cu,.3,x=>x)*2,430,138);check(540,pr(v3(0,0,0))[1],92,back(p(t,W('stress','spread'),.35,x=>x)))}},
hole(t,s){const l=W('hole','lets'),o=W('hole','outer'),ta=W('hole','takes'),b=W('hole','behind'),sp=W('hole','spare');
 // snit gennem vinduet: ude til venstre, kabine til højre
 const sk=g.createLinearGradient(0,560,0,1450);sk.addColorStop(0,'#5E9CC6');sk.addColorStop(1,'#CFE6EF');bg();g.save();const z=lerp(1.12,1,p(t,s,1.2,out));g.translate(540,1000);g.scale(z,z);g.translate(-540,-1000);
 g.fillStyle=sk;g.fillRect(-100,-100,430,2200);for(const[x,y,q]of[[60,820,.6],[190,1230,.7],[90,1390,.5]]){const X=((x-t*70)%420+420)%420-60;g.fillStyle='#fff';g.save();g.beginPath();g.rect(-100,0,430,1920);g.clip();for(const[a,c,r]of[[0,0,50],[56,-22,60],[120,-2,48]]){g.beginPath();g.arc(X+a*q,y+c*q,r*q,0,7);g.fill()}g.restore()}
 g.fillStyle='#FFF3DC';g.fillRect(400,-100,900,2200);const Y0=640,Y1=1400,X1=330,X2=590,TH=62,HY=1130,push=Math.max(0,p(t,ta-.1,.4,back))*10;
 // ramme oppe og nede
 for(const[a,c]of[[-100,Y0],[Y1,2100]]){g.fillStyle='#EFE9DE';g.fillRect(X1-60,a,X2-X1+TH+120,c-a);g.lineWidth=9;g.strokeStyle=NAVY;g.strokeRect(X1-60,a,X2-X1+TH+120,c-a)}
 // luft
 const fill=p(t,l,1.0);g.fillStyle=`rgba(247,197,49,${.30*fill})`;g.fillRect(X1+TH,Y0,X2-X1-TH,Y1-Y0);g.fillStyle='rgba(247,197,49,.30)';g.fillRect(X2+TH,Y0,700,Y1-Y0);
 const pane=(x,hole,col,bend=0)=>{const seg=(a,c)=>{g.beginPath();g.moveTo(x,a);if(bend){g.quadraticCurveTo(x-bend*2,(a+c)/2,x,c);g.lineTo(x+TH,c);g.quadraticCurveTo(x+TH-bend*2,(a+c)/2,x+TH,a)}else{g.lineTo(x,c);g.lineTo(x+TH,c);g.lineTo(x+TH,a)}g.closePath();g.fillStyle=col;g.fill();g.lineWidth=9;g.lineJoin='round';g.strokeStyle=NAVY;g.stroke();al(.6,()=>line(x+16-bend*.8,a+40,x+16-bend*.8,a+(c-a)*.35,'#fff',10))};if(hole){seg(Y0,HY-34);seg(HY+34,Y1);line(x-3,HY-34,x+TH+3,HY-34,RED,12);line(x-3,HY+34,x+TH+3,HY+34,RED,12)}else seg(Y0,Y1)};
 pane(X1,false,t>o-.1?mixc('#BFE0EE','#F39A7E',p(t,ta-.1,.4)):'#BFE0EE',push);pane(X2,true,mixc('#BFE0EE','#8CCDB0',p(t,b,.4)));
 // luftprikker
 for(let i=0;i<34;i++){const x=690+AIR[i][0]*340+Math.sin(t*2+i)*16,y=760+AIR[i][1]*600+Math.cos(t*2.3+i)*16;g.beginPath();g.arc(x,y,10,0,7);g.fillStyle='#E0A91C';g.fill()}
 if(t>l)for(let i=0;i<12;i++){const u=(t-l)*.75-i*.09;if(u<=0)continue;const c=Math.min(1,u*1.0%(t>o?9:1.6)),a=i*2.4;const T=[475+Math.cos(a)*42,Y0+80+((i*173)%(Y1-Y0-160))];let x,y;if(c<.45){const f=c/.45;x=lerp(860,X2-10,f);y=lerp(HY+Math.sin(a)*120,HY,Math.min(1,f*1.5))}else{const f=out((c-.45)/.55);x=lerp(X2-10,T[0],f);y=lerp(HY,T[1],f)}g.beginPath();g.arc(x,y,12,0,7);g.fillStyle='#E0A91C';g.fill();g.lineWidth=4;g.strokeStyle=NAVY;g.stroke()}
 if(t<l+1.3){const m=Math.sin(t*9)*10;arrow(860-m,HY,680-m,HY,RED,26)}
 if(t>ta-.25)for(const y of[760,900,1040,1180,1310]){const e=p(t,ta-.25,.3,back),m=Math.sin(t*9)*8;if(e>0)arrow(520,y,lerp(515,416,e)+m,y,RED,22)}
 pill('OUTSIDE',165,690,44,NAVY,CREAM,back(p(t,s+.1,.3,x=>x)));pill('CABIN',850,690,44,NAVY,CREAM,back(p(t,s+.2,.3,x=>x)));
 if(t>b)check(820,900,64,back(p(t,sp-.1,.3,x=>x)));g.restore();
 if(t<l-.05)head([['SO WHY A HOLE?',RED]],p(t,s,.3,x=>x)*2,430,118);else if(t<o-.1)head([['AIR GETS IN',NAVY]],p(t,l,.3,x=>x)*2,430,130);else if(t<b-.15)head([['OUTER PANE',NAVY],['TAKES IT',RED]],p(t,o,.3,x=>x),400,126);else head([['YOUR SPARE',GREEN]],p(t,b,.3,x=>x)*2,430,138)},
sign(t,s){win(t,mix([2,-.1,31,0,-.1,0],[-1.5,-.1,28.5,0,-.1,0],p(t,s,2.6,x=>x)),1.7,{hole:1});signText(t,s)},
next(t,s){show();bg();const f=W('next','flattened'),nt=W('next','next');engine(t,s,f);if(t<f)head([['LOOK AT THIS',NAVY]],p(t,s,.35,x=>x)*2,430,130);nextTag(t,nt)}};
const mixc=(a,b,k)=>'#'+new THREE.Color(a).lerpColors(new THREE.Color(a).convertLinearToSRGB(),new THREE.Color(b).convertLinearToSRGB(),k).getHexString(THREE.LinearSRGBColorSpace);
page(D,{cover(){win(1.2,[0,.1,24.5,0,1.0,0],.12,{hole:0,crack:.55});for(const[a,b]of[[1,1],[-1,1]]){const q=pr(v3(a*WW/2,b*WH/2,.36));glow(q[0],q[1],190,.7)}for(const[a,b]of[[1,1],[-1,1]])crackLine(a*WW/2,b*WH/2,a,b,1.6);brand();head([["DON'T ADD",NAVY]],2,400,140);head([['CORNERS',RED]],2,555,176)}});
