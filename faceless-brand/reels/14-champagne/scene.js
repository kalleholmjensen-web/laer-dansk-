import {THREE,TM,g,CREAM,NAVY,RED,YEL,STEEL,GREEN,clamp,lerp,io,back,p,W,SC,rr,tx,al,at,line,arrow,cross,check,head,pill,scene,v3,pr,lam,look,gl,page,signText,brand} from '../common/stage.js';
import {setNo} from '../common/lib.js';
import {pop,spr,glow,flash,TRACKSET} from '../common/kit.js';
setNo(14);TRACKSET.forEach(o=>o.visible=false);
const PI=Math.PI,sm=k=>k*k*(3-2*k);
/* ---- flaskens profil: b = hvor højt bunden buler ind ---- */
const DEEP=1.8,by=(x,b)=>b*Math.cos(PI/2*Math.min(1,x/1.5));
const wall=(d)=>{const o=[];for(let k=0;k<=12;k++)o.push([lerp(1.75,.6,sm(k/12))-d,5.6+3*k/12]);o.push([.58-d,10.2]);return o};
const outer=b=>{const o=[];for(let i=0;i<=14;i++){const x=1.3*i/14;o.push([x,by(x,b)])}return[...o,[1.5,0],[1.68,.1],[1.75,.38],...wall(0)]};
const inner=b=>{const o=[];for(let i=0;i<=14;i++){const x=1.2*i/14;o.push([x,by(x,b)+.3])}return[...o,[1.4,.62],[1.47,1],...wall(.27)]};
/* ---- 3D-flaske ---- */
const cut=new THREE.Plane(v3(0,-1,0),100),V2=q=>q.map(a=>new THREE.Vector2(...a));
const inflate=(geo,w)=>{const q=geo.clone(),P=q.attributes.position,N=q.attributes.normal;for(let i=0;i<P.count;i++)P.setXYZ(i,P.getX(i)+N.getX(i)*w,P.getY(i)+N.getY(i)*w,P.getZ(i)+N.getZ(i)*w);return q};
const M=(col,o={})=>lam(col,{clippingPlanes:[cut],...o}),HM=new THREE.MeshBasicMaterial({color:NAVY,side:THREE.BackSide,clippingPlanes:[cut]});
const add=(par,geo,mat,w=0)=>{const m=new THREE.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;par.add(m);if(w)par.add(new THREE.Mesh(inflate(geo,w),HM));return m};
const O=outer(DEEP),bodyG=new THREE.LatheGeometry(V2([...O.slice(14),[0,10.2]]),56),puntG=new THREE.LatheGeometry(V2(O.slice(0,16)),56);
{const P=puntG.attributes.position,c=[],a=new THREE.Color('#0F3B33'),b=new THREE.Color('#57B088'),q=new THREE.Color();for(let i=0;i<P.count;i++){q.copy(b).lerp(a,Math.pow(clamp(P.getY(i)/DEEP),.6));c.push(q.r,q.g,q.b)}puntG.setAttribute('color',new THREE.Float32BufferAttribute(c,3))}
const strip=(pts,a,l)=>new THREE.LatheGeometry(V2(pts),20,a,l),sk=(q,d)=>q.map(([x,y])=>[x+d,y]);
const labG=new THREE.LatheGeometry(V2([[1.77,1.7],[1.77,4.7]]),40),bandG=new THREE.LatheGeometry(V2([[1.79,2.0],[1.79,2.45]]),40),band2=new THREE.LatheGeometry(V2([[1.79,3.95],[1.79,4.4]]),40);
const foilG=new THREE.LatheGeometry(V2([[.74,8.2],[.68,8.7],[.66,10.25],[0,10.25]]),32),hiG=strip(sk([[1.75,.5],...wall(0).slice(0,9)],.03),-.75,.28);
const bottle=()=>{const o=new THREE.Group();scene.add(o);add(o,bodyG,M('#2E8A63'),.09);add(o,puntG,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,clippingPlanes:[cut]}));add(o,labG,M(CREAM));add(o,bandG,M(RED));add(o,band2,M(RED));add(o,hiG,new THREE.MeshBasicMaterial({color:'#9AD9B6',clippingPlanes:[cut]}));add(o,foilG,M(YEL),.08);
 for(const y of[.45,.95,1.4]){const r=Math.acos(y/DEEP)/(PI/2)*1.5,t=new THREE.Mesh(new THREE.TorusGeometry(r,.022,8,56).rotateX(PI/2),new THREE.MeshBasicMaterial({color:'#17574A',clippingPlanes:[cut]}));t.position.y=y-.02;o.add(t)}
 const h=new THREE.Mesh(new THREE.TorusGeometry(1.36,.05,8,56).rotateX(PI/2),new THREE.MeshBasicMaterial({color:NAVY,clippingPlanes:[cut]}));h.position.y=.2;o.add(h);
 const c=new THREE.Group();o.add(c);o.cork=c;add(c,new THREE.LatheGeometry(V2([[0,9.6],[.4,9.6],[.42,10.3],[.74,10.4],[.8,10.75],[.6,11.1],[0,11.2]]),28),M('#D9AE78'),.08);return o};
const B=bottle(),ROW=[-9.4,-4.7,4.7,9.4].map(x=>{const o=bottle();o.x0=x;return o});
/* ---- én sammenhængende kamerabane: [kamera xyz, sigte xyz, vip, hæld] ---- */
let KEYS=null;
const F0=[-1.75,1.5,25.5,-1.75,1.6,0,-.95,.56],FULL=[0,5.6,44,0,5.75,0,0,0],WIDE=[0,5.8,46,0,5.8,0,0,0],BASE=[0,.9,14.6,0,.62,0,0,0];
const keys=()=>KEYS||(KEYS=(()=>{const s=k=>SC(k).s,L=TM.dur;return[[0,1.9,[-1.5,1.35,22.8,-1.5,1.45,0,-1.0,.53]],[s('press')-.3,.85,FULL],[s('press')+.9,2.2,[0,5.6,41.5,0,5.65,0,0,0]],[s('hist')-.25,.95,WIDE],[s('flat')-.3,.9,BASE],[s('dome')-.1,.8,[.0,.9,13.6,0,.66,0,0,0]],[s('dome')+1.6,2.4,[0,.9,12.9,0,.72,0,0,0]],[s('send')-.3,.9,FULL],[W('send','opens')-.35,.5,[0,5.8,43,0,6.1,0,0,-.16]],[s('sign')-.35,L-s('sign')+.35,F0]]})());
const state=t=>{let a=F0;for(const[t0,d,q]of keys())if(t>t0){const k=p(t,t0,d,sm);a=a.map((v,i)=>lerp(v,q[i],k))}return a};
const secs=()=>{const s=k=>SC(k).s;return[[s('press')+.3,s('hist')-.2],[s('flat')-.05,s('send')-.15]]};
const open=t=>{let o=0;for(const[a,b]of secs())o=Math.max(o,p(t,a,.5,sm)*(1-p(t,b,.45,sm)));return o};
const cel=t=>p(t,SC('hist').s-.25,.6,sm)*(1-p(t,SC('flat').s-.35,.6,sm));
/* ---- nytårshimmel; perioden går op i videolængden, så sløjfen er glat ---- */
const sky=(t)=>{const L=TM.dur,q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#5B6FB5');q.addColorStop(.5,'#C98FB0');q.addColorStop(1,'#F6B877');g.fillStyle=q;g.fillRect(0,0,1080,1920);const T=L/12;
 [[190,760,1,YEL],[900,690,.2,CREAM],[120,1330,.55,CREAM],[960,1250,.78,YEL],[820,1720,.38,RED],[260,1740,.9,RED]].forEach(([x,y,f,c],i)=>{const u=((t/T+f)%1+1)%1,r=40+230*(1-Math.pow(1-u,3));al(clamp((1-u)*1.6)*.95,()=>{for(let k=0;k<14;k++){const a=k/14*2*PI+i,w=r*(k%2?.68:1);line(x+Math.cos(a)*w*.62,y+Math.sin(a)*w*.62+u*u*50,x+Math.cos(a)*w,y+Math.sin(a)*w+u*u*70,c,13*(1-u)+3)}})});
 const k=cel(t);al(k,()=>{const z=g.createLinearGradient(0,0,0,1920);z.addColorStop(0,'#8B6F5C');z.addColorStop(1,'#C79B6C');g.fillStyle=z;g.fillRect(0,0,1080,1920);g.strokeStyle='#6F5546';g.lineWidth=9;for(let y=60,r=0;y<1920;y+=120,r++){g.beginPath();g.moveTo(0,y);g.lineTo(1080,y);g.stroke();for(let x=r%2?0:110;x<1100;x+=220){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+120);g.stroke()}}glow(540,700,800,.45,'255,214,140')})};
/* ---- 2D-snit, tegnet præcis hvor 3D-flasken står ---- */
const base=t=>{const f=W('flat','flat')-.1,u=W('flat','bulge')-.05,d=W('dome','dome')-.12;if(t<f)return DEEP;if(t>=d)return lerp(-.55,DEEP,spr(t,d));return lerp(DEEP,0,p(t,f,.35))-.55*spr(t,u)};
const section=(t,o)=>{const b=base(t),P=(x,y)=>pr(v3(x,y,0)),U=P(1,0)[0]-P(0,0)[0];
 const path=q=>{g.beginPath();q.forEach(([x,y],i)=>{const[a,c]=P(x,y);i?g.lineTo(a,c):g.moveTo(a,c)});[...q].reverse().forEach(([x,y])=>{const[a,c]=P(-x,y);g.lineTo(a,c)});g.closePath()};
 const yc=lerp(P(0,11.6)[1]-20,P(0,-1)[1]+20,o);g.save();g.beginPath();g.rect(0,-50,1080,yc+50);g.clip();g.lineJoin='round';
 const hot=t>W('dome','great')-.1&&t<SC('send').s+.4?pop(t,W('dome','great')-.1):0;
 path(outer(b));g.lineWidth=Math.max(12,U*.13);g.strokeStyle=NAVY;g.stroke();g.fillStyle=hot?`rgb(${lerp(111,120,hot)},${lerp(194,226,hot)},${lerp(154,140,hot)})`:'#6FC29A';g.fill();
 path(inner(b));g.fillStyle='#FBE3A0';g.fill();g.lineWidth=Math.max(6,U*.05);g.strokeStyle=NAVY;g.stroke();
 g.save();path(inner(b));g.clip();const[,top]=P(0,8.7);g.fillStyle='#FFF6DC';g.fillRect(0,0,1080,top);
 for(let i=0;i<70;i++){const v=((t*(.16+.1*((i*.37)%1))+i*.618)%1),x=((i*.733)%1-.5)*2.8,y=-.2+v*9,[a,c]=P(x+.05*Math.sin(t*6+i),y);if(y>8.6)continue;g.beginPath();g.arc(a,c,U*(.04+.05*((i*.29)%1)),0,7);g.fillStyle='#FFF9E8';g.fill();g.lineWidth=Math.max(2,U*.014);g.strokeStyle='#D9A940';g.stroke()}g.restore();
 /* prop */{const q=[[-.33,9.3],[-.33,10.25],[-.74,10.4],[-.8,10.75],[-.55,11.15],[.55,11.15],[.8,10.75],[.74,10.4],[.33,10.25],[.33,9.3]];g.beginPath();q.forEach(([x,y],i)=>{const[a,c]=P(x,y);i?g.lineTo(a,c):g.moveTo(a,c)});g.closePath();g.fillStyle='#D9AE78';g.fill();g.lineWidth=Math.max(7,U*.06);g.strokeStyle=NAVY;g.stroke()}
 g.restore();if(o<1&&o>0){const a=P(-2.1,0)[0],c=P(2.1,0)[0];line(a,yc,c,yc,CREAM,16)}
 return{b,P,U}};
const tire=(x,y,s)=>at(x,y,s,0,()=>{g.beginPath();g.arc(0,0,92,0,7);g.fillStyle='#3A4358';g.fill();g.lineWidth=14;g.strokeStyle=CREAM;g.stroke();g.lineWidth=8;g.strokeStyle=NAVY;g.stroke();g.beginPath();g.arc(0,0,46,0,7);g.fillStyle=STEEL;g.fill();g.stroke();for(let i=0;i<5;i++){g.beginPath();g.arc(Math.cos(i*1.257)*26,Math.sin(i*1.257)*26,8,0,7);g.fillStyle=NAVY;g.fill()}});
const gauge=(x,y,s,k,t)=>at(x,y,s,0,()=>{g.beginPath();g.arc(0,0,122,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=26;g.strokeStyle=CREAM;g.stroke();g.lineWidth=14;g.strokeStyle=NAVY;g.stroke();[[GREEN,0],[YEL,1],[RED,2]].forEach(([c,i])=>{g.beginPath();g.arc(0,0,84,PI*(.75+i*.5),PI*(1.25+i*.5));g.lineWidth=26;g.strokeStyle=c;g.stroke()});const a=PI*(.75+1.4*k)+(k>.9?.05*Math.sin(t*50):0);line(0,0,Math.cos(a)*88,Math.sin(a)*88,NAVY,14);g.beginPath();g.arc(0,0,18,0,7);g.fillStyle=NAVY;g.fill()});
const burst=(x,y,u,n=26)=>{if(u<0||u>1.1)return;if(u<.16)for(const[c,r]of[[YEL,300],['#fff',190]]){g.beginPath();for(let i=0;i<24;i++){const a=i/24*2*PI,q=(i%2?.55:1)*r*(.6+u*3);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.fill()}
 for(let i=0;i<n;i++){const a=i*2.4,v=260+((i*7919)%101)/101*1050,X=x+Math.cos(a)*v*u,Y=y+Math.sin(a)*v*u-160*u+1500*u*u;at(X,Y,1,a+u*9,()=>{if(i%3){g.beginPath();g.moveTo(-30,18);g.lineTo(4,-32);g.lineTo(30,20);g.closePath();g.fillStyle='#3FA277'}else{g.beginPath();g.arc(0,0,17,0,7);g.fillStyle='#FFF6DC'}g.fill();g.lineWidth=7;g.lineJoin='round';g.strokeStyle=NAVY;g.stroke()})}};
const worker=(y,m,t)=>at(540,y,1,.03*Math.sin(t*5),()=>{const S=(f,w=13)=>{g.fillStyle=f;g.fill();g.lineWidth=w;g.lineJoin='round';g.strokeStyle=NAVY;g.stroke()};
 g.beginPath();g.moveTo(-330,760);g.quadraticCurveTo(-330,330,-120,300);g.lineTo(120,300);g.quadraticCurveTo(330,330,330,760);g.closePath();S('#4C6FA8');g.beginPath();g.moveTo(-150,320);g.lineTo(-120,760);g.lineTo(120,760);g.lineTo(150,320);g.closePath();S('#B98A54');rr(-70,215,140,120,30,'#F2C39B',NAVY,13);
 g.beginPath();g.ellipse(0,60,190,220,0,0,7);S('#F2C39B');for(const x of[-70,70]){g.beginPath();g.ellipse(x,50,30,38+6*Math.sin(t*3),0,0,7);S('#fff',9);g.beginPath();g.arc(x+6*Math.sin(t*4),54,14,0,7);g.fillStyle=NAVY;g.fill()}g.beginPath();g.ellipse(0,170,34,22,0,0,7);S('#A5483A',9);
 g.beginPath();g.moveTo(-205,-20);g.quadraticCurveTo(-190,-210,0,-215);g.quadraticCurveTo(190,-210,205,-20);g.closePath();S('#6B4A35');rr(-240,-45,480,46,23,'#6B4A35',NAVY,13);
 at(0,lerp(-430,45,m),1,lerp(-.5,0,m),()=>al(clamp(m*5),()=>{g.beginPath();g.moveTo(-205,-120);g.quadraticCurveTo(0,-190,205,-120);g.quadraticCurveTo(235,120,0,250);g.quadraticCurveTo(-235,120,-205,-120);g.closePath();g.lineWidth=36;g.strokeStyle=CREAM;g.stroke();S('#8D97A6',16);g.save();g.clip();for(let i=-5;i<6;i++){line(i*42,-190,i*42,260,NAVY,9);line(-240,i*42+20,240,i*42+20,NAVY,9)}g.restore();g.beginPath();g.moveTo(-205,-120);g.quadraticCurveTo(0,-190,205,-120);g.quadraticCurveTo(235,120,0,250);g.quadraticCurveTo(-235,120,-205,-120);g.closePath();g.lineWidth=20;g.strokeStyle=NAVY;g.stroke();g.lineWidth=7;g.strokeStyle=STEEL;g.stroke()}))});
const mallet=(k,b,x,y)=>at(lerp(1500,x+300,k)+b,y+10,1,-.18,()=>{rr(60,-34,560,68,30,'#D9AE78',NAVY,14);rr(-120,-170,215,340,40,RED,NAVY,16);rr(-120,-120,215,36,0,YEL,null,0);rr(-120,84,215,36,0,YEL,null,0)});
const H=[['WHO DENTED',NAVY],['THIS?',RED]];
/* ---- grundbilledet, ens for alle scener ---- */
const world=t=>{const L=TM.dur,s=state(t),o=open(t),c=cel(t),fl=W('send','opens'),hi=SC('hist').s,b1=W('hist','blew'),b2=W('hist','up')+.12,w=2*PI/L,sh=(t>b1&&t<b1+.5?Math.exp(-(t-b1)*7)*.35:0)+(t>b2&&t<b2+.5?Math.exp(-(t-b2)*7)*.3:0);
 look(s[0]+.35*Math.sin(w*3*t)*(s[2]<27?1:2),s[1],s[2],s[3],s[4],s[5],sh,t);B.rotation.set(s[6]+.03*Math.sin(w*5*t),0,s[7]+.03*Math.sin(w*4*t)*(Math.abs(s[6])>.1?1:0));if(Math.abs(s[6])<.02)B.rotation.x=0;
 cut.constant=o>0?lerp(11.6,-1,o):100;ROW.forEach((r,i)=>{const k=p(t,hi-.2+Math.abs(r.x0)*.015,.7,sm)*(1-p(t,SC('flat').s-.35,.45,sm));r.visible=k>.01&&!((i==2&&t>b1)||(i==1&&t>b2));const z=t>hi&&t<b2?.05*Math.sin(t*70+i*2):0;r.position.set(r.x0+Math.sign(r.x0)*(1-k)*14+z,0,-1.5);r.rotation.z=z*.5});
 const f=t-fl;const cb=p(t,L-.75,.55,sm),on=t>L-.75;B.cork.position.set(0,on?(1-cb)*26:f>0?f*62:0,0);B.cork.rotation.z=on?(1-cb)*6:f>0?f*3:0;B.cork.visible=f<.7||on;B.position.x=-4.7*p(t,W('hist','workers')-.15,.4,sm)*(1-p(t,SC('flat').s-.45,.42,sm));if(o>=1)B.visible=false;else B.visible=true;sky(t);gl();return o>0?section(t,o):null};
const HD=(t,a,t0,y,z)=>head(a,pop(t,t0),y,z);
const D={
hook(t,s){world(t);const d=W('hook','dented')-.05,n=W('hook',"don't")-.08,f=W('hook','flatten')-.05,[x,y]=pr(v3(0,0,0));
 if(t>d&&t<n+.1){const k=back(pop(t,d))*(1+.04*Math.sin(t*14));g.save();g.setLineDash([70,34]);g.lineDashOffset=-t*160;for(const[c,l]of[[CREAM,34],[RED,20]]){g.beginPath();g.arc(x,y,Math.max(0,235*k),0,7);g.lineWidth=l;g.lineCap='butt';g.strokeStyle=c;g.stroke()}g.restore()}
 if(t>n){mallet(p(t,n,.28)-.10*Math.abs(Math.sin((t-n)*7)),Math.sin(t*60)*4,x,y);if(t>f){flash(.22*Math.abs(Math.sin((t-f)*11)));cross(x-30,y,190,back(pop(t,f)))}}
 if(t<n)head(H,1,400,158);else HD(t,[["DON'T",NAVY],['FLATTEN IT',RED]],n,400,146)},
press(t,s){const q=world(t),th=W('press','three')-.08,n=W('press','is')-.1;if(q&&t>s+.55){const u=.5+.5*Math.sin(t*9);for(const y of[2.1,3.5,4.9])for(const m of[-1,1]){const[a,c]=q.P(m*.35,y),[b]=q.P(m*(1.12+.16*u),y);al(pop(t,s+.6),()=>arrow(a,c,b,c,RED,17))}}
 const o=1-p(t,SC('hist').s-.3,.25);gauge(185,1080,back(pop(t,n+.25))*o,p(t,n+.35,1.2)*1,t);[0,1,2].forEach(i=>tire(895,860+i*215,back(pop(t,th+i*.17))*o));if(t<th)HD(t,[['HUGE',NAVY],['PRESSURE',RED]],s+.1,400,146);else HD(t,[['UP TO 3×',RED],['A CAR TIRE',NAVY]],th,400,140)},
hist(t,s){world(t);const b1=W('hist','blew'),b2=W('hist','up')+.12,w=W('hist','workers')-.1,m=W('hist','iron')-.15,a=pr(v3(4.7,5,-1.5)),b=pr(v3(-4.7,5,-1.5));burst(a[0],a[1],t-b1);burst(b[0],b[1],t-b2);flash(.4*(t>b1?Math.exp(-(t-b1)*9):0));
 const e=SC('flat').s-.3;if(t>w)worker(lerp(2300,1010,back(p(t,w,.4,x=>x))),p(t,m,.2,x=>x*x),t);if(t>m+.45){const u=t-m-.45;for(let i=0;i<3;i++){const v=u*2.2-i*.35;if(v>0&&v<1.2){const h=v<.5;at(h?lerp(1150,640,v*2):lerp(640,980,(v-.5)*2),h?lerp(700+i*120,1000+i*50,v*2):1000+i*50+(v-.5)*(v-.5)*1800-(v-.5)*300,1,v*12,()=>{g.beginPath();g.moveTo(-32,20);g.lineTo(4,-34);g.lineTo(32,22);g.closePath();g.fillStyle='#3FA277';g.fill();g.lineWidth=8;g.strokeStyle=NAVY;g.stroke()});if(!h&&v<.62)for(let k=0;k<7;k++){const z=k*.9;line(640+Math.cos(z)*40,1000+i*50+Math.sin(z)*40,640+Math.cos(z)*90,1000+i*50+Math.sin(z)*90,YEL,12)}}}}
 if(t<w)HD(t,[['BOTTLES',NAVY],['BLEW UP',RED]],b1-.3,400,152);else HD(t,[['WORKERS WORE',NAVY],['IRON MASKS',RED]],w,400,124)},
flat(t,s){const q=world(t),f=W('flat','flat')-.1,u=W('flat','bulge')-.05,k=W('flat','crack')-.12;if(t<s+.35)worker(lerp(1010,2400,p(t,s-.08,.4,x=>x*x)),1,t);
 if(q){if(t>f+.2)for(const x of[-.9,0,.9]){const m=.12*Math.sin(t*10+x),[a,c]=q.P(x,q.b*Math.cos(x)+1.75+m),[,e]=q.P(x,q.b*Math.cos(x)+.5+m);al(pop(t,f+.2),()=>arrow(a,c,a,e,RED,26))}
 if(t>k){flash(.32*Math.exp(-(t-k)*6));const z=p(t,k,.22);[[[0,0],[-.1,.12],[.06,.22],[-.04,.36]],[[-.55,.04],[-.66,.16],[-.5,.24],[-.62,.38]],[[.6,.03],[.5,.14],[.66,.24],[.56,.38]]].forEach(l=>{g.beginPath();l.forEach(([x,y],i)=>{const[a,c]=q.P(x,by(x,q.b)-.02+y*z*.9);i?g.lineTo(a,c):g.moveTo(a,c)});g.lineCap=g.lineJoin='round';g.lineWidth=17;g.strokeStyle=NAVY;g.stroke();g.lineWidth=7;g.strokeStyle='#fff';g.stroke()});for(let i=0;i<9;i++){const v=((t-k)*1.7+i*.31)%1,[a,c]=q.P((i%3-1)*.6,-.6);if((t-k)*1.7>i*.12)al(1-v,()=>{g.beginPath();g.arc(a+(i%2?18:-18)*v,c+v*260,15,0,7);g.fillStyle='#F7C531';g.fill();g.lineWidth=6;g.strokeStyle=NAVY;g.stroke()})}}}
 if(t<u)HD(t,[['MAKE IT FLAT?',NAVY]],s+.12,440,118);else if(t<k)HD(t,[['IT BULGES',NAVY],['OUT',RED]],u,400,146);else HD(t,[['AND COULD',NAVY],['CRACK',RED]],k,400,152)},
dome(t,s){const q=world(t),d=W('dome','dome')-.12,pu=W('dome','push')-.1,sq=W('dome','squeeze')-.12,gr=W('dome','great')-.1,en=W('dome','squeezed')-.1;if(q){const am=clamp(1-(t-sq)*3+.0);if(t>d+.15)for(const x of[-.95,0,.95]){const m=.10*Math.sin(t*10+x),Y=by(Math.abs(x),q.b),n=x*.55,[a,c]=q.P(x+n,Y+1.45+m),[b,e]=q.P(x+n*.22,Y+.48+m*.5);al(pop(t,d+.15)*(t>sq?.35+.65*clamp(1-(t-sq)*3):1),()=>arrow(a,c,b,e,RED,26))}
 if(t>sq){const u=.5+.5*Math.sin(t*8);al(pop(t,sq),()=>{for(const m of[-1,1]){const A=x=>q.P(m*x,by(x,q.b)+.15);const X=[[1.18,.86+.1*u],[.10+.0*u,.0]];const a=A(1.36),b=A(.98-.14*u);arrow(a[0],a[1],b[0],b[1],NAVY,34);arrow(a[0],a[1],b[0],b[1],YEL,20);const c=A(.12),e=A(.56+.12*u);arrow(c[0],c[1],e[0],e[1],NAVY,34);arrow(c[0],c[1],e[0],e[1],YEL,20)}})}
 if(t>gr){const[a,c]=q.P(0,.9);glow(a,c,620,.30+.12*Math.sin(t*7),'190,255,190')}if(t>en){const[a,c]=q.P(0,.25);check(a,c+70,110,back(pop(t,en)))}}
 if(t<d)HD(t,[['BUT...',NAVY]],s-.02,440,170);else if(t<sq)HD(t,[['A DOME',GREEN],['PUSHES BACK',NAVY]],d,400,130);else if(t<gr-.7)HD(t,[['PUSH BECOMES',NAVY],['A SQUEEZE',GREEN]],sq,400,124);else HD(t,[['GLASS LOVES',NAVY],['A SQUEEZE',GREEN]],gr-.7,400,134)},
send(t,s){world(t);const o=W('send','opens'),u=t-o;if(u>0){const n=pr(v3(0,10.2,0).applyEuler(B.rotation));for(let i=0;i<46;i++){const z=(u*1.15+i*.137)%1.05;if(u*1.15<i*.022||z>1)continue;const a=-PI/2+.16+((i*.618)%1-.5)*.75,v=640+((i*53)%40)*9;al(clamp((1-z)*2.5),()=>{g.beginPath();g.arc(n[0]+Math.cos(a)*v*z,n[1]+Math.sin(a)*v*z*.8+900*z*z,12+((i*7)%5)*5,0,7);g.fillStyle=i%3?'#FFF6DC':'#FBD978';g.fill();g.lineWidth=6;g.strokeStyle=NAVY;g.stroke()})}
 for(let i=0;i<50;i++){const x=(i*197)%1080,y=-80+u*(480+(i%7)*70)-((i*131)%700);if(y>-60)at(x+Math.sin(t*4+i)*30,y,1,t*5+i,()=>rr(-15,-9,30,18*Math.abs(Math.cos(t*6+i))+3,4,[RED,YEL,CREAM,GREEN][i%4],NAVY,4))}}
 if(t<o)HD(t,[['SEND THIS',NAVY],['TO...',RED]],s+.02,400,150);else HD(t,[['WHOEVER',NAVY],['OPENS IT',RED]],o-.05,400,150)},
sign(t,s){world(t);const L=TM.dur;const u=t-W('send','opens');for(let i=0;i<50;i++){const x=(i*197)%1080,y=-80+u*(480+(i%7)*70)-((i*131)%700);if(y>-60&&t<L-.05)at(x+Math.sin(t*4+i)*30,y,clamp((L-.05-t)*3,.001,1),t*5+i,()=>rr(-15,-9,30,18*Math.abs(Math.cos(t*6+i))+3,4,[RED,YEL,CREAM,GREEN][i%4],NAVY,4))}
 if(t<L-.12){signText(t,s);pill('FOLLOW FOR #15',540,1590,74,RED,CREAM,back(pop(t,W('sign','on')-.05)))}else head(H,p(t,L-.12,.12,x=>x),400,158)}};
page(D,{cover(){cut.constant=100;ROW.forEach(r=>r.visible=false);B.visible=true;B.position.x=0;look(-1.55,1.4,23,-1.55,1.62,0);B.rotation.set(-1.0,0,.54);sky(1.15);gl();brand();head([['WHO DENTED',NAVY]],2,400,150);head([['THIS?',RED]],2,575,215)}});
