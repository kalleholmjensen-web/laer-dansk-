import {THREE,TM,g,CREAM,NAVY,RED,YEL,STEEL,GREEN,clamp,lerp,back,p,W,SC,rr,tx,al,at,line,arrow,cross,check,head,pill,scene,v3,pr,lam,mesh,look,mix,gl,page,signText,brand} from '../common/stage.js';
import {setNo} from '../common/lib.js';
import {pop,spr,glow,sky,flash,hull,TRACKSET} from '../common/kit.js';
setNo(13);TRACKSET.forEach(o=>o.visible=false);
/* dæk med hår */
const TY=new THREE.Group();scene.add(TY);{const a=mesh(new THREE.TorusGeometry(3.1,1.25,24,60).scale(1,1,1.25),lam('#3A4358'),.1,TY);const r=mesh(new THREE.CylinderGeometry(2.05,2.05,1.5,40).rotateX(Math.PI/2),lam(STEEL),.08,TY);for(let i=0;i<5;i++){const q=i/5*6.283,m=new THREE.Mesh(new THREE.CircleGeometry(.36,20),new THREE.MeshBasicMaterial({color:NAVY}));m.position.set(Math.cos(q)*1.2,Math.sin(q)*1.2,.78);TY.add(m)}for(let i=0;i<44;i++)for(const z of[-1.05,-.35,.35,1.05]){const q=i/44*6.283+z*.2,R=3.1+1.25*Math.sqrt(1-Math.pow(z/1.57,2));const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.12,.5),new THREE.MeshBasicMaterial({color:'#232B3E'}));m.position.set(Math.cos(q)*R,Math.sin(q)*R,z);m.rotation.z=q+1.571;TY.add(m)}
 TY.h=[];for(let i=0;i<40;i++)for(const z of[-.8,0,.8]){const q=i/40*6.283+z*.15,R=3.1+1.25*Math.sqrt(1-Math.pow(z/1.57,2)),o=new THREE.Group();o.position.set(Math.cos(q)*R,Math.sin(q)*R,z);o.rotation.z=q-1.571;TY.add(o);const m=new THREE.Mesh(new THREE.CylinderGeometry(.04,.075,1,6).translate(0,.5,0),new THREE.MeshBasicMaterial({color:NAVY}));o.add(m);TY.h.push([m,i])}}

/* støbeform i to halvdele */
const half=()=>{const o=new THREE.Group();scene.add(o);const s=new THREE.Shape();s.moveTo(-5.9,0);s.lineTo(-5.9,5.9);s.lineTo(5.9,5.9);s.lineTo(5.9,0);s.lineTo(4.4,0);s.absarc(0,0,4.4,0,Math.PI,false);s.closePath();const m=mesh(new THREE.ExtrudeGeometry(s,{depth:3.2,bevelEnabled:false,curveSegments:40}).translate(0,0,-1.6),lam(STEEL),.1,o);for(const x of[-5,5])for(const y of[1,4.9]){const b=mesh(new THREE.CylinderGeometry(.34,.34,.3,18).rotateX(Math.PI/2),lam(YEL),.06,o);b.position.set(x,y,1.75)}return o};
const M1=half(),M2=half();M2.rotation.z=Math.PI;
const show=(...a)=>[TY,M1,M2].forEach(o=>o.visible=a.includes(o));
const hair=(k,t,w=.12)=>{for(const[m,i]of TY.h){const q=clamp(k*1.5-((i*.618)%1)*.5,0,1.4);m.visible=q>.03;m.scale.y=Math.max(.02,q*(.72+.35*((i*.377)%1)));m.rotation.z=w*Math.sin(t*9+i)}};
const tyre=(x,y,ry,rz)=>{TY.position.set(x,y,0);TY.rotation.set(.1,ry,rz)};
/* bjælke der tæller ned mod svaret */
const bar=(t)=>{const a=SC('stay').s,b=W('answer',"that's"),k=clamp((t-a)/(b-a)),d=t>=b,x0=290,x1=770;line(x0,200,x1,200,NAVY,26);line(x0,200,lerp(x0,x1,k),200,d?GREEN:YEL,14);at(x1+8,200,d?1+.3*Math.exp(-(t-b)*4):1+.06*Math.sin(t*8),0,()=>{g.beginPath();g.arc(0,0,36,0,7);g.fillStyle=d?GREEN:RED;g.fill();g.lineWidth=8;g.strokeStyle=CREAM;g.stroke();if(d){g.beginPath();g.moveTo(-15,1);g.lineTo(-4,13);g.lineTo(16,-12);g.lineWidth=9;g.lineCap=g.lineJoin='round';g.stroke()}else tx('?',0,3,50,CREAM)})};
/* hånd der trykker */
const hand=(x,y,s,r)=>at(x,y,s,r,()=>{const sh=()=>{g.beginPath();g.moveTo(-26,10);g.quadraticCurveTo(-26,-26,0,-26);g.quadraticCurveTo(26,-26,26,10);g.lineTo(26,120);g.quadraticCurveTo(110,112,122,170);g.lineTo(112,285);g.quadraticCurveTo(100,330,60,330);g.lineTo(-20,330);g.quadraticCurveTo(-50,325,-72,280);g.lineTo(-112,205);g.quadraticCurveTo(-116,160,-70,172);g.lineTo(-26,215);g.closePath()};g.lineJoin='round';sh();g.lineWidth=40;g.strokeStyle=NAVY;g.stroke();g.lineWidth=20;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.fill();line(38,170,40,215,NAVY,9);line(74,175,74,215,NAVY,9)});
/* tværsnit: form øverst, blødt gummi nederst */
const VX=[150,345,540,735,930],Y0=1060;
const cut=(t,o)=>{const q=g.createLinearGradient(0,300,0,1100);q.addColorStop(0,'#F9D9A8');q.addColorStop(1,'#F2A765');g.fillStyle=q;g.fillRect(0,0,1080,1920);const y=o.y,R='#3A4358';
 const surf=()=>{g.beginPath();g.moveTo(-30,1990);g.lineTo(-30,y);for(let x=-30;x<=1110;x+=10){let v=y;for(const c of VX){const d=Math.abs(x-c);if(o.dent&&d<70)v+=o.dent*62*Math.pow(Math.cos(d/70*1.57),.7)}g.lineTo(x,v+(o.soft||0)*7*Math.sin(x/60+t*6))}g.lineTo(1110,1990);g.closePath()};
 surf();g.fillStyle=R;g.fill();g.lineWidth=14;g.strokeStyle=NAVY;g.lineJoin='round';g.stroke();for(let i=0;i<26;i++){g.beginPath();g.arc((i*173)%1080,1200+(i*97)%640,7+i%3*4,0,7);g.fillStyle='#4C5670';g.fill()}
 const hr=(x,h,w)=>{if(h<=4)return;const b=o.sway?Math.sin(t*9+x)*22*o.sway:0;g.beginPath();g.moveTo(x-17,y+6);g.quadraticCurveTo(x-13+b*.3,y-h*.5,x-9+b,y-h);g.quadraticCurveTo(x+b,y-h-14,x+9+b,y-h);g.quadraticCurveTo(x+13+b*.3,y-h*.5,x+17,y+6);g.fillStyle=R;g.fill();g.lineWidth=11;g.strokeStyle=NAVY;g.stroke();g.fillRect(x-15,y+2,30,16)};
 const L=o.lift||0;at(0,-L,1,0,()=>{g.beginPath();g.rect(-30,690,1140,Y0-690);g.fillStyle=STEEL;g.fill();g.lineWidth=14;g.strokeStyle=NAVY;g.stroke();g.fillStyle='#E4E9EF';g.fillRect(-30,712,1140,22);const k=o.vent||0;if(k>0)VX.forEach((x,i)=>{const z=clamp(k*1.6-i*.15);if(z<=0)return;const h=(Y0-690)*z;g.fillStyle='#FCE9C9';g.fillRect(x-24,Y0-h-(z>=1?9:0),48,h+18);line(x-24,Y0,x-24,Y0-h,NAVY,11);line(x+24,Y0,x+24,Y0-h,NAVY,11)})});
 if(o.hair)VX.forEach((x,i)=>hr(x,o.hair*(300+(i%3)*22)));
 return y};
const bub=(x,y,r,a=1)=>al(clamp(a),()=>{g.beginPath();g.ellipse(x,y,r*1.25,r,0,0,7);g.fillStyle='#BFE3F5';g.fill();g.lineWidth=10;g.strokeStyle=NAVY;g.stroke();g.beginPath();g.arc(x-r*.4,y-r*.35,r*.2,0,7);g.fillStyle='#fff';g.fill()});
const plane=(x,y,s,r)=>at(x,y,s,r,()=>{const P=(a,c)=>{g.beginPath();a.forEach(q=>g.lineTo(...q));g.closePath();g.fillStyle=c;g.fill();g.lineWidth=13;g.lineJoin='round';g.strokeStyle=NAVY;g.stroke()};P([[150,0],[-120,-95],[-60,0]],'#fff');P([[150,0],[-120,95],[-60,0]],'#DDE3EA');P([[-60,0],[-95,-22],[-95,22]],RED)});
const F0=[0,.6,30,0,1.15,0];
const H=[['WHY THE',NAVY],['HAIR?',RED]];
const D={
hook(t,s){show(TY);const f0=.2,dn=W('hook',"don't")-.08,sh=W('hook','shave')-.04,k=clamp(spr(t,f0),0,1.35);hair(k,t,.16);tyre(0,0,-.62+.10*Math.sin(t*2),-t*.9);look(...mix(F0,[0,.4,25,0,.95,0],p(t,0,2.6,x=>x)),t>f0?.10*Math.exp(-(t-f0)*6):0,t);sky(t,150);gl();
 if(t>dn){const q=p(t,dn,.3),b=Math.sin(t*60)*5;at(lerp(1400,800,q)+b,1000,1,-.35,()=>{rr(-60,-95,430,190,60,RED,NAVY,14);rr(90,-40,150,80,30,YEL,NAVY,10);rr(-140,-105,95,210,16,STEEL,NAVY,13);for(let i=0;i<6;i++)line(-140,-80+i*32,-172,-80+i*32,NAVY,15)});if(t>sh+.2){flash(.24*Math.abs(Math.sin((t-sh)*12)));cross(560,1010,200,back(pop(t,sh+.2)))}}
 if(t<dn)head(H,1,400,170);else head([["DON'T",NAVY],['SHAVE IT',RED]],pop(t,dn),400,150)},
stay(t,s){show(TY);hair(1,t);tyre(0,0,-.62,-t*.9);look(0,.4,27,0,.95,0);sky(t,150);gl();g.fillStyle='rgba(28,41,71,.42)';g.fillRect(0,0,1080,1920);const tp=W('stay','follow')+.12,st=W('stay','stay')-.1,on=t>tp,pr_=t>tp-.08&&t<tp+.12?.92:1;
 at(540,1010,back(pop(t,s-.05))*pr_*(1+(on?.10*Math.exp(-(t-tp)*6):0)),0,()=>{rr(-370,-118,740,236,60,on?GREEN:RED,CREAM,16);tx(on?'FOLLOWING':'+ FOLLOW',0,6,on?112:124,CREAM)});
 if(on&&t<tp+.45)for(let i=0;i<14;i++){const a=i/14*6.283,u=(t-tp)/.45,x=540+Math.cos(a)*(400+u*110),y=1010+Math.sin(a)*(150+u*150);line(x,y,x+Math.cos(a)*50*(1-u),y+Math.sin(a)*50*(1-u),YEL,17)}
 const h=p(t,s,.4),u=p(t,tp+.35,.35);hand(lerp(1000,700,h)+u*300,lerp(1650,1075,h)+u*500-(t>tp-.08&&t<tp+.12?-14:0),.95,-.25);bar(t);
 if(t<st)head([['HIT',CREAM],['FOLLOW',YEL]].map(q=>[q[0],q[1]==CREAM?NAVY:RED]),pop(t,s-.05),400,150);else head([['STAY FOR',NAVY],['THE ANSWER',RED]],pop(t,st),400,140)},
myth(t,s){show(TY);const gr=W('myth','grip')-.1,qu=W('myth','quieter')-.25,a2=W('myth','and')-.08;hair(1,t,.25);tyre(0,.15+.06*Math.abs(Math.sin(t*14)),-.55,-t*5);look(...mix([1.5,.6,27,0,.7,0],[-1.5,.9,25,0,.7,0],p(t,s,3)),.02,t);sky(t,420);const y=pr(v3(0,-4.55,0))[1];g.fillStyle='#8D97A6';g.fillRect(0,y-20,1080,900);line(-20,y-20,1100,y-20,NAVY,14);for(let i=-1;i<5;i++){const x=((i*330-t*900)%1650+1650)%1650-300;rr(x,y+170,190,34,12,CREAM,null,0)}gl();
 if(t>a2)for(const m of[-1,1])for(let i=0;i<3;i++){const u=(t*1.6+i/3)%1;al((1-u)*pop(t,a2),()=>{for(const[c,l]of[[NAVY,30],[YEL,16]]){g.beginPath();g.arc(540+m*250,1000,60+u*230,m>0?-.7:Math.PI-.7,m>0?.7:Math.PI+.7);g.lineWidth=l;g.lineCap='round';g.strokeStyle=c;g.stroke()}})}
 if(t>gr&&t<a2)cross(540,1010,190,back(pop(t,gr)));if(t>qu)cross(540,1010,190,back(pop(t,qu)));bar(t);
 if(t<a2)head([['NOT FOR',NAVY],['GRIP',RED]],pop(t,s),400,152);else head([['NOT FOR',NAVY],['LESS NOISE',RED]],pop(t,a2),400,140)},
mold(t,s){show(TY,M1,M2);const pr_=W('mold','pressed')-.02,ho=W('mold','hot')-.08;const k=p(t,pr_,.28,x=>x*x),q=t>pr_+.28?Math.exp(-(t-pr_-.28)*7):0;hair(0,t);const sq=t<pr_?1+.05*Math.sin(t*11):1;TY.scale.set(sq,2-sq,1);tyre(0,0,0,0);TY.rotation.x=0;const g_=lerp(6.2,0,k);M1.position.y=g_;M2.position.y=-g_;look(...mix([5,3,36,0,.9,0],[-3,1.5,32,0,.9,0],p(t,s,3)),.16*q,t);const G=g.createLinearGradient(0,200,0,1500);G.addColorStop(0,'#F9D9A8');G.addColorStop(1,'#F2A765');g.fillStyle=G;g.fillRect(0,0,1080,1920);if(t>ho)glow(540,1000,760,.55*pop(t,ho),'240,80,42');gl();TY.scale.set(1,1,1);
 if(t>pr_+.28)for(let i=0;i<18;i++){const u=((t-pr_)*1.1+i*.618)%1,m=i%2?1:-1;al((1-u)*.85,()=>{g.beginPath();g.arc(540+m*(400+u*140),1000-u*330+(i%5)*40,24+u*46,0,7);g.fillStyle='#fff';g.fill()})}bar(t);
 if(t<pr_)head([['SOFT',NAVY],['RUBBER',RED]],pop(t,s),400,152);else head([['HOT',NAVY],['MOLD',RED]],pop(t,pr_),400,165)},
air(t,s){const ho=W('air','holes')-.15,so=W('air','so')-.08,ve=W('air','tiny')-.15;const k=p(t,s,.7);cut(t,{y:lerp(1240,Y0+8,k),soft:1-k,dent:t<so?p(t,s+.45,.3):1-p(t,ve+.4,.4)*.55,vent:p(t,ve,.55,x=>x)});
 VX.forEach((x,i)=>bub(x+Math.sin(t*7+i)*5,lerp(1150-i%2*30,Y0+32,k),30+4*Math.sin(t*9+i*2)));
 if(t>ho&&t<so)VX.forEach((x,i)=>{const q=back(pop(t,ho+i*.04));for(const[c,l]of[[CREAM,26],[RED,14]]){g.beginPath();g.arc(x,Y0+36,Math.max(0,72*q),0,7);g.lineWidth=l;g.strokeStyle=c;g.stroke()}});
 if(t<ho)pill('AIR',540,1250,70,'#BFE3F5',NAVY,back(pop(t,W('air','air')-.1)));bar(t);
 if(t<so)head([['TRAPPED AIR',NAVY],['MAKES HOLES',RED]],pop(t,s),400,124);else head([['SO: TINY',NAVY],['AIR VENTS',GREEN]],pop(t,so),400,146)},
answer(t,s){const es=W('answer','escapes')-.2,li=W('answer','little')-.1,th=W('answer',"that's")-.12;const e=p(t,es,.7,x=>x),h=p(t,li,.95),L=p(t,th,.38,x=>x*x);cut(t,{y:Y0+8,dent:.45*(1-e),vent:1,hair:h,lift:L*1100,sway:L});
 if(e<1)VX.forEach((x,i)=>{const u=clamp(e*1.5-i*.1);bub(x,lerp(Y0+32,610,u),lerp(30,17,clamp(u*4)),1-clamp(u*4-3))});
 if(t>es&&t<th)for(let i=0;i<15;i++){const u=((t-es)*1.7+i*.27)%1,x=VX[i%5];al((1-u)*(1-h*.8),()=>line(x-8+(i%3)*8,670-u*90,x-8+(i%3)*8,630-u*90,'#5FA9CF',10))}
 if(L>=1){glow(540,900,620,.35*Math.exp(-(t-th-.38)*2),'255,240,190');for(let i=0;i<5;i++){const m=Math.sin(t*10+i)*8;if(i%2==0)arrow(VX[i]+(i==4?-120:120),640+m,VX[i]+(i==4?-45:45),735+m,RED,30)}}bar(t);
 if(t<es)head([['SO: TINY',NAVY],['AIR VENTS',GREEN]],1,400,146);else if(t<li)head([['AIR',NAVY],['GETS OUT',GREEN]],pop(t,es),400,152);else if(t<th)head([['RUBBER',NAVY],['FOLLOWS',RED]],pop(t,li),400,152);else head([["THAT'S",NAVY],['THE HAIR',GREEN]],pop(t,th),400,156)},
send(t,s){show(TY);hair(1,t);const u=p(t,s+.15,1.7,x=>x);tyre(0,-.2,-.62+.2*Math.sin(t*2),-t*1.2);look(...mix([0,.4,30,0,.9,0],[0,.4,27,0,.9,0],p(t,s,2.3)),0,t);sky(t,200);gl();const P=v=>[lerp(-160,1230,v),1290-Math.sin(v*Math.PI)*330+Math.sin(v*9)*26];g.save();g.setLineDash([34,30]);for(const[c,l]of[[NAVY,24],[CREAM,13]]){g.beginPath();for(let i=0;i<=40;i++)g.lineTo(...P(u*i/40));g.lineWidth=l;g.lineCap='round';g.strokeStyle=c;g.stroke()}g.restore();const a=P(u),b=P(u+.02);plane(a[0],a[1],1.25,Math.atan2(b[1]-a[1],b[0]-a[0]));
 head([['SEND THIS TO',NAVY],['ONE FRIEND',RED]],pop(t,s-.02),400,126)},
sign(t,s){show(TY);const L=TM.dur,u=t-L;hair(1-p(t,L-.26,.22),t);tyre(0,0,-.62+.10*Math.sin(u*2),-u*.9);look(...mix([0,.4,26.5,0,.95,0],F0,p(t,s,L-s)));sky(u,150);gl();if(t<L-.12){signText(t,s);pill('FOLLOW FOR #14',540,1590,74,RED,CREAM,back(pop(t,W('sign','on')-.05)))}else head(H,p(t,L-.12,.12,x=>x),400,170)}};
page(D,{cover(){show(TY);hair(1.15,.3,.1);tyre(0,-.35,-.62,.3);look(0,.4,25.5,0,1.1,0);sky(.4,150);gl();brand();head([['WHY THE',NAVY]],2,400,150);head([['HAIR?',RED]],2,575,215)}});
