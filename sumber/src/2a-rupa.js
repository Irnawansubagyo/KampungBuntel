// ===================================================================
// RUPA KAMPUNG: satu arah cahaya (kiri atas), satu aturan tukang, dan benda-benda khas kampung.
// Aturan bayangan: tiap benda punya TAPAK (garis gelap tipis tepat di bawahnya) dan JATUH (rebah ke kanan bawah,
// panjangnya 0,24 x tinggi benda, turunnya 0,09 x tinggi benda). Semua benda pakai dua fungsi ini, jangan bikin sendiri.
// Aturan tukang: ambang pintu dan jendela rata di garis yang sama, kusennya sewarna, dan di atasnya ada lubang angin.
// ===================================================================
const tapak=(c,x,y,w,a=.3)=>{c.save();c.globalAlpha*=a;F(c,el(x,y,w/2,Math.max(3,w*.045)),INK);c.restore()};
// rebahan benda tegak (rumah, tiang, papan)
const jatuhB=(c,x,y,w,t,a=.17)=>{c.save();c.globalAlpha*=a;const dx=t*.24|0,dy=t*.09|0;F(c,P(`M${x-w/2|0},${y|0}H${x+w/2|0}L${x+w/2+dx|0},${y+dy}H${x-w/2+dx*.55|0}Z`),INK);c.restore()};
// rebahan benda bertajuk (pohon, payung): batang rebah lalu tajuknya
const jatuhT=(c,x,y,w,t,r,a=.17)=>{c.save();c.globalAlpha*=a;const dx=t*.24|0,dy=t*.09|0,q=new Path2D();q.moveTo(x-w/2,y);q.lineTo(x+w/2,y);q.lineTo(x+dx+w*.3,y+dy);q.lineTo(x+dx-w*.3,y+dy);q.closePath();q.ellipse(x+dx,y+dy,r,r*.2,0,0,TAU);F(c,q,INK);c.restore()};

// ---------- pepohonan ----------
const daunan=(c,x,y,r,k,n=7)=>{for(let i=0;i<n;i++){const a=i*2.4,d=r*Math.sqrt((i+.6)/n)*.84,u=x+cos(a)*d|0,v=y+sin(a)*d*.86|0;L(c,P(`M${u-8},${v+3}q8,-11 17,-2`),k,3)}};
function pohon(c,x,y,s=1,k='#5aa857'){if(!lht(x,190*s))return;jatuhT(c,x,y,30*s,240*s,92*s);tapak(c,x+2*s,y,58*s);c.save();c.translate(x,y);c.scale(s,s);
  S(c,P('M-30,2Q-15,-4 -13,-26C-11,-60 -13,-84 -18,-112H18C13,-84 11,-60 14,-26Q17,-4 32,3Q14,-1 7,5Q0,0 -8,5Q-16,0 -30,2Z'),'#8a5a3a',7);L(c,P('M-5,-20Q-3,-56 -6,-92M6,-34Q7,-62 6,-84'),'rgba(60,26,20,.3)',3);
  L(c,P('M-8,-96L-44,-130M8,-96L42,-134'),'#7a4c30',10);
  for(const[a,b,r]of[[-52,-138,46],[50,-144,48],[0,-192,58],[-24,-124,40],[28,-120,42]])S(c,el(a,b,r,r*.88),k,12);
  for(const[a,b,r,n]of[[-54,-146,38,6],[46,-152,40,6],[-4,-202,48,9]])daunan(c,a,b,r,lt(k,.22),n);
  for(const[a,b]of[[-40,-126],[34,-170],[56,-120],[-10,-150]]){const m=musimK();L(c,P(`M${a},${b-20}v10`),'#6a4a2a',3);if(m==='durian')duri(c,a,b,15,14);else if(m==='kembang'){kembang(c,a,b,13);kembang(c,a+20,b-16,9,'#fff3ea')}else if(m==='mangga')buahMangga(c,a,b,13);else S(c,el(a,b,8,11),'#ffb52e',3)}
  if(musimK()==='layangan'&&s>1.12){c.save();c.translate(-34,-196);c.rotate(-.5);layang(c,.7);c.restore()}c.restore()}
// pelepah kelapa: satu tulang daun, helainya menyirip dan melorot ke bawah
const PLPH=(()=>{let d='M0,-3Q54,-34 128,14',a=[],b=[];for(let i=0;i<=9;i++){const u=i/9,x=(1-u)*(1-u)*0+2*u*(1-u)*54+u*u*128,y=-3*(1-u)*(1-u)+2*u*(1-u)*-34+14*u*u,l=26*sin(PI*(.18+u*.74))+6;a.push([x|0,y|0,l])}let p=`M0,2`;for(const[x,y]of a)p+=`L${x},${y-3}`;for(let i=9;i>0;i--){const[x,y,l]=a[i];p+=`L${x+7|0},${y+l|0}L${x-5|0},${y+l*.34|0}`}return p+'Z'})();
function kelapa(c,x,y,s=1){if(!lht(x,220*s))return;jatuhT(c,x,y,20*s,300*s,86*s,.14);tapak(c,x+2*s,y,44*s);c.save();c.translate(x,y);c.scale(s,s);
  S(c,P('M-15,3Q-8,-16 -7,-40C4,-120 -10,-196 17,-282L35,-279C10,-196 22,-120 9,-40Q9,-14 18,3Q0,-3 -15,3Z'),'#a07850',6);for(let i=0;i<12;i++){const v=-18-i*21,u=(i<7?3+sin(i*.5)*3:3+(i-7)*4.6)|0;L(c,P(`M${u-7},${v}q8,5 16,0`),'#7d5a3a',2.6)}
  c.translate(26,-282);for(const[a,k]of[[-2.85,'#3f8a4e'],[-.05,'#3f8a4e'],[-2.3,'#4a9c58'],[-.62,'#4a9c58'],[-1.72,'#57ab62'],[-1.12,'#57ab62'],[.38,'#4a9c58'],[2.75,'#4a9c58']]){c.save();c.rotate(a);if(cos(a)<0)c.scale(1,-1);S(c,P(PLPH),k,4);L(c,P('M2,-2Q54,-32 122,12'),lt(k,.24),2.6);c.restore()}
  for(const[a,b]of[[-11,7],[10,9],[0,16]])S(c,el(a,b,11),'#7fae3f',4);c.restore()}
function pisangP(c,x,y,s=1){if(!lht(x,200*s))return;jatuhT(c,x,y,24*s,190*s,78*s,.15);tapak(c,x,y,46*s);c.save();c.translate(x,y);c.scale(s,s);
  S(c,P('M34,3Q30,-30 38,-56H50Q50,-26 52,3Z'),'#8fae58',4);for(const a of[-2,-1.2]){c.save();c.translate(44,-54);c.rotate(a);S(c,P('M0,-4C16,-20 46,-18 60,0C44,14 16,12 0,4Z'),'#7cc268',4);L(c,P('M4,0H54'),'#b6e08a',2.4);c.restore()}
  S(c,P('M-15,3Q-11,-40 -9,-92H10Q11,-40 16,3Z'),'#9dbb62',5);L(c,P('M-5,-8Q-4,-50 -3,-84M6,-6Q5,-44 5,-80'),'rgba(80,96,40,.4)',2.6);c.translate(0,-88);
  for(const[a,k]of[[-2.75,'#5fa850'],[-.35,'#5fa850'],[-2.15,'#69b558'],[-.95,'#69b558'],[-1.55,'#78c264']]){c.save();c.rotate(a);if(cos(a)<0)c.scale(1,-1);S(c,P('M0,-6C24,-30 54,-34 78,-26L74,-14L90,-22C104,-16 114,-8 118,0C108,8 98,14 86,17L80,6L74,20C46,24 22,18 0,6Z'),k,6);L(c,P('M4,0H108'),'#b6e08a',3);c.restore()}
  // tandan dan jantungnya
  L(c,P('M4,-4Q30,2 30,26'),'#7f9a4a',5);for(let j=0;j<3;j++)for(let i=-1;i<2;i++)S(c,P(`M${30+i*8-4},${12+j*13}q-3,12 4,14q7,-1 5,-14Z`),j<2?'#ffd23f':'#cfd45a',2.4);S(c,P('M30,52Q18,66 30,80Q42,66 30,52Z'),'#a8435c',3);c.restore()}

// ---------- semak dan tanaman pagar ----------
const kSepatu=(c,x,y,r=9)=>{for(let i=0;i<5;i++){const a=i*TAU/5-.4;F(c,el(x+cos(a)*r*.62,y+sin(a)*r*.62,r*.62,r*.5,a),i%2?'#ff5c78':'#f2486b')}L(c,P(`M${x|0},${y|0}l${r*.9|0},${-r*.8|0}`),'#ffd23f',2.6);F(c,el(x+r,y-r*.86,2.4),'#ffe9a6')};
function semak(c,x,y,s=1,k='#6dbb5c'){if(!lht(x,90*s))return;tapak(c,x+3*s,y,112*s,.26);jatuhT(c,x+14*s,y,80*s,60*s,52*s,.12);c.save();c.translate(x,y);c.scale(s,s);for(const[a,b,r]of[[-32,-16,24],[30,-17,26],[0,-28,33]])S(c,el(a,b,r,r*.82),k,8);for(const[a,b,r,n]of[[-34,-20,18,4],[28,-22,20,4],[-2,-34,26,6]])daunan(c,a,b,r,lt(k,.24),n);F(c,P('M-52,-6Q-26,8 0,1T54,-5Q30,4 0,4T-52,-6Z'),dk(k,.22));for(const[a,b]of[[-28,-24],[11,-40],[33,-22]])kSepatu(c,a,b);c.restore()}
// rumpun serai, talas, dan kunyit buat kebun toga
const serai=(c,x,y,s=1)=>{if(!lht(x,60*s))return;tapak(c,x,y,58*s,.24);for(let i=-5;i<6;i++)L(c,P(`M${x+i*3*s|0},${y|0}Q${x+i*6*s|0},${y-34*s|0} ${x+i*11*s|0},${y-(50-abs(i)*4)*s|0}`),i%2?'#7cb65a':'#94cc6a',4*s)};
const talasT=(c,x,y,s=1)=>{if(!lht(x,70*s))return;tapak(c,x,y,60*s,.24);c.save();c.translate(x,y);c.scale(s,s);for(const[a,h,q]of[[-22,-34,-.5],[24,-38,.5],[0,-52,0]]){L(c,P(`M0,0Q${a*.4|0},${h*.6|0} ${a},${h+10}`),'#7a5a8a',4);c.save();c.translate(a,h);c.rotate(q);S(c,P('M0,18C-20,10 -24,-10 -12,-18Q-4,-22 0,-12Q4,-22 12,-18C24,-10 20,10 0,18Z'),'#4f9f5a',4);L(c,P('M0,-10V14M0,-2L-11,-10M0,-2L11,-10'),'#a6d98a',2);c.restore()}c.restore()};

// ---------- bukaan: kusen, daun pintu, jendela, lubang angin ----------
const genteng=(c,x,y,w,h,k,o=34)=>{const q=P(`M${x-w/2-o},${y}Q${x-w/2+14},${y-h*.4} ${x-w/2+44},${y-h}H${x+w/2-44}Q${x+w/2-14},${y-h*.4} ${x+w/2+o},${y}Z`);S(c,q,k,8,c=>{for(let j=0,r=y-h;r<y+6;r+=19,j++)for(let i=x-w/2-o-20+(j%2)*13;i<x+w/2+o+20;i+=26){L(c,P(`M${i},${r-4}q13,20 26,0`),dk(k,.3),3.5)}});
  // jurai, wuwungan, dan lisplang
  L(c,P(`M${x-w/2-o+6},${y-4}Q${x-w/2+14},${y-h*.4} ${x-w/2+44},${y-h}M${x+w/2+o-6},${y-4}Q${x+w/2-14},${y-h*.4} ${x+w/2-44},${y-h}`),dk(k,.16),7);
  S(c,rr(x-w/2+34,y-h-8,w-68,15,7),dk(k,.1),4);for(const s of[-1,1])S(c,el(x+s*(w/2-36),y-h-1,10),dk(k,.18),3);
  S(c,rr(x-w/2-o+4,y-4,w+o*2-8,11,2),'#8a5a3e',3)};
const JENDELA=[];
function jendela(c,x,y,w=62,h=70,k='#fff3ea'){const q=Math.max(4,Math.min(7,w*.11)),d=dk(k,.1),X=x-w/2,Y=y-h/2;
  S(c,rr(X-q,Y-q,w+q*2,h+q*2,3),k,3);F(c,rr(X,Y,w,h,1),'#5f9ab8');
  // dua daun jendela yang sama besar, masing-masing dua kotak kaca
  const m=Math.max(2.5,q*.5),b=(w-m)/2;for(const s of[0,1]){const u=X+s*(b+m);F(c,rr(u,Y,b,h,1),d);for(const j of[0,1]){const gh=(h-m*3)/2,gy=Y+m+j*(gh+m);F(c,rr(u+m,gy,b-m*2,gh,1),'#6fa9c4');if(b>16)F(c,P(`M${u+m|0},${gy|0}h${(b-m*2)*.7|0}L${u+m|0},${gy+gh*.8|0}Z`),'rgba(255,255,255,.34)')}}
  F(c,rr(X+b,Y,m,h),dk(k,.24));S(c,rr(X-q-5,Y+h+q-2,w+q*2+10,Math.max(6,q),2),k,3);F(c,rr(X-q-2,Y+h+q+Math.max(6,q)-2,w+q*2+4,3),'rgba(58,26,51,.2)');JENDELA.push([X,Y,w,h])}
function pintu(c,x,y,w,h,k){const q=8,m=Math.max(6,w*.13)|0,a=(h-m*3),t=a*.4|0;S(c,rr(x-w/2-q,y-h-q,w+q*2,h+q,3),dk(k,.28),4);S(c,rr(x-w/2,y-h,w,h,2),k,5);
  for(const[v,g]of[[y-h+m,t],[y-h+m*2+t,a-t]]){F(c,rr(x-w/2+m-2,v-2,w-m*2+4,g+4,3),dk(k,.24));S(c,rr(x-w/2+m,v,w-m*2,g,2),lt(k,.12),3)}
  if(h>70)for(const v of[y-h+16,y-22])F(c,rr(x-w/2-2,v,6,11,1.5),'#d9c08a');S(c,rr(x+w/2-m*.5-4,y-h*.5-9,7,18,2.5),'#ffd23f',2);S(c,rr(x-w/2-q-3,y-5,w+q*2+6,7,2),dk(k,.4),2)}
// lubang angin di atas pintu dan jendela
const angin=(c,x,y,w,k='#fff3ea')=>{S(c,rr(x-w/2,y-7,w,14,2),k,2.5);const n=Math.max(2,Math.round(w/17));for(let i=0;i<n;i++){const u=x-w/2+w/n*(i+.5);F(c,pg(u-5,y,u,y-4.6,u+5,y,u,y+4.6),'#4a3040')}};
// daun jendela krepyak yang dibuka ke samping
const krepyak=(c,x,y,h,k)=>{S(c,rr(x-13,y-h/2-6,26,h+12,2),k,3);for(let v=y-h/2+2;v<y+h/2-2;v+=8)F(c,rr(x-9,v,18,4,1),dk(k,.26))};
const papan=(c,x,y,t,k='#fff3ea',sz=24)=>{if(!lht(x,200))return;sz*=1.18;c.font=`400 ${sz}px "Cherry Bomb One",sans-serif`;const w=c.measureText(t).width+36,h=sz*1.6;c.save();c.globalAlpha*=.2;F(c,rr(x-w/2+5,y-h/2+7,w,h,8),INK);c.restore();S(c,rr(x-w/2,y-h/2,w,h,8),dk(k,.26),3);S(c,rr(x-w/2+4,y-h/2+4,w-8,h-8,5),k,3);for(const s of[-1,1])F(c,el(x+s*(w/2-10),y-h/2+10,2.6),dk(k,.42));{const[r,g,b]=hx(k);c.fillStyle=r*.3+g*.6+b*.1>150?'#4b2136':'#fff8ee'}c.textAlign='center';c.fillText(t,x,y+sz*.34)};

// ---------- rumah kampung ----------
// o: w lebar, k tembok, a atap, b kaki tembok, d pintu, q kusen, t papan nama, r bentuk atap (limas/pelana/seng), i isi teras
function rumah(c,x,y,o){if(!lht(x,320))return;const w=o.w||300,q=o.q||'#fff3ea',yl=y-10,am=yl-126,px=o.px||0,ju=w*.32,ya=y-10;
  jatuhB(c,x,y,w+12,290);tapak(c,x,y+1,w+20,.22);
  S(c,rr(x-w/2,y-188,w,180,2),o.k,9);if(o.t2)for(let v=y-180;v<yl-34;v+=13)L(c,P(`M${x-w/2|0},${v|0}h${w|0}`),'rgba(90,40,30,.14)',2.4);
  // plester ngelupas, kelihatan batanya
  if(o.kl){c.save();c.clip(rr(x-w/2,y-188,w,180));for(const[a,b]of o.kl){S(c,P(`M${x+a-22},${y+b}l8,-15l18,-4l16,8l-2,15l-18,9l-16,-3Z`),'#b5644a',2);for(const[m,n]of[[-14,-4],[2,-8],[-6,4],[10,2]])L(c,rr(x+a+m,y+b+n,12,6,1),'rgba(255,230,210,.6)',1.6)}c.restore()}
  F(c,rr(x-w/2,y-178,w,16),'rgba(58,26,51,.2)');
  S(c,rr(x-w/2-4,y-40,w+8,32,2),o.b||'#d9775a',4);F(c,rr(x-w/2-4,y-42,w+8,4),lt(o.b||'#d9775a',.2));
  // teras: lantai naik satu undakan, batu kali di mukanya
  S(c,rr(x-w/2-12,y-12,w+24,14,2),'#b8aca4',3,c=>{for(let i=x-w/2-10,j=0;i<x+w/2+12;i+=19,j++)S(c,el(i+8,y-4+(j%2)*2,9,6),j%3?'#9f959c':'#c7bcb4',2)});S(c,rr(x-w/2-14,y-16,w+28,7,2),'#e8dccf',2.5);
  const yj=am+37;for(const s of[-1,1]){if(o.r==='krepyak')for(const d of[-1,1])krepyak(c,x+s*ju+d*43,yj,66,o.d||'#7a4a2c');jendela(c,x+s*ju,yj,o.r==='krepyak'?46:56,60,q);angin(c,x+s*ju,am-19,o.r==='krepyak'?58:68,q)}
  pintu(c,x+px,yl-5,64,121,o.d||'#7a4a2c');angin(c,x+px,am-19,78,q);S(c,rr(x+px-46,y-6,92,13,3),'#d8cabc',4);
  if(o.r==='pelana'){const h=118;S(c,P(`M${x-w/2-2},${ya-166}L${x},${ya-166-h+8}L${x+w/2+2},${ya-166}Z`),o.k,7);angin(c,x,ya-222,60,q);angin(c,x,ya-206,92,q);
    for(const s of[-1,1]){S(c,P(`M${x+s*(w/2+40)},${ya-156}L${x},${ya-166-h-12}V${ya-166-h+16}L${x+s*(w/2+24)},${ya-150}Z`),o.a,6,c=>{for(let i=0;i<11;i++){const u=i/11;L(c,P(`M${x+s*(w/2+36)*u|0},${ya-176-h+(h+20)*u|0}l${s*3},24`),dk(o.a,.3),3.5)}});L(c,P(`M${x},${ya-166-h+19}L${x+s*(w/2+24)},${ya-149}`),'#8a5a3e',6)}S(c,el(x,ya-168-h-6,11),dk(o.a,.14),4)}
  else if(o.r==='seng'){const q=P(`M${x-w/2-30},${ya-158}L${x-w/2+4},${ya-250}H${x+w/2-4}L${x+w/2+30},${ya-158}Z`);S(c,q,o.a,7,c=>{for(let i=-9;i<10;i++)L(c,P(`M${x+i*(w-20)/18|0},${ya-252}L${x+i*(w+56)/18|0},${ya-154}`),i%2?dk(o.a,.2):lt(o.a,.3),3);for(const[a,b,r]of[[-.3,-178,30],[.36,-214,24],[.08,-164,20]])F(c,el(x+a*w,y+b,r,r*.42,.2),'rgba(170,84,40,.45)')});S(c,rr(x-w/2,ya-257,w,12,4),dk(o.a,.14),3);S(c,rr(x-w/2-32,ya-162,w+64,9,2),'#8a5a3e',3);for(const[a,b]of[[-.22,-232],[.2,-182]])S(c,P(`M${x+a*w-14|0},${y+b}q4,-13 14,-12q12,0 14,12Z`),'#6b6577',3)}
  else genteng(c,x,ya-160,w,116,o.a);
  if(o.no){S(c,rr(x+px+50,am+14,24,17,2),'#3f6fb8',2);c.fillStyle='#fff';c.font='800 11px Fredoka,sans-serif';c.textAlign='center';c.fillText(o.no,x+px+62,am+27)}
  if(o.i)o.i(c,x,y,w);if(o.t)papan(c,x+px,y-188,o.t)}

// ---------- benda-benda kampung ----------
const barangL=(c,k,x,y,s=1,f=1)=>{if(!lht(x,160*s))return;const I=ITEM[k];jatuhB(c,x,y,I.w*s*.8,I.h*s);tapak(c,x,y,I.w*s*.84);c.save();c.translate(x,y);c.scale(s*f,s);I.g(c);c.restore()};
const potK=(c,x,y,j,k='#e5574b',s=1)=>{if(!lht(x,60*s))return;jatuhB(c,x,y,30*s,76*s);tapak(c,x,y,38*s);c.save();c.translate(x,y);c.scale(s,s);
  if(j==='lidah')for(const[a,h,r]of[[-9,-50,-.16],[8,-56,.12],[0,-66,0],[-14,-38,-.34],[14,-40,.32]]){c.save();c.translate(a*.5,-24);c.rotate(r);S(c,P(`M-5,4Q-7,${h*.5|0} 0,${h}Q7,${h*.5|0} 5,4Z`),'#4f9a5c',3);L(c,P(`M-3,2Q-5,${h*.5|0} 0,${h+4}`),'#f0dc7a',2);c.restore()}
  else if(j==='cabai'){L(c,P('M0,-24V-52M0,-40L-13,-54M0,-44L13,-58'),'#5f8a3f',4);for(const[a,b,r]of[[-15,-58,14],[14,-60,15],[0,-70,16]])S(c,el(a,b,r,r*.8),'#5fae4c',4);for(const[a,b]of[[-18,-50],[-6,-54],[9,-50],[20,-52]])L(c,P(`M${a},${b}q1,7 -3,11`),'#e5324b',5)}
  else if(j==='sirih'){for(const[a,b]of[[-18,-8],[18,-12],[-22,-22],[20,-28],[-10,-34],[8,-40],[0,-30],[-20,4]]){L(c,P(`M0,-26Q${a*.7|0},${b-10} ${a},${b}`),'#6d9a4a',2.4);S(c,P(`M${a},${b+9}q-11,-7 -8,-15q5,-5 8,1q3,-6 8,-1q3,8 -8,15Z`),'#7fc25c',2.6)}}
  else{L(c,P('M-4,-24Q-8,-44 -12,-52M4,-24Q8,-46 10,-58M0,-24V-48'),'#5f8a3f',3.4);for(const[a,b]of[[-16,-38],[14,-42],[0,-36]])S(c,el(a,b,9,6),'#5fae4c',3);for(const[a,b,r]of[[-12,-56,9],[10,-62,10],[0,-50,8]]){S(c,el(a,b,r),j==='melati'?'#fffdf6':'#ff6f8d',3);F(c,el(a,b,r*.36),'#ffd23f')}}
  // potnya kaleng cat bekas
  S(c,P('M-16,-27H16L14,0H-14Z'),k,4);F(c,rr(-15,-19,30,10),'rgba(255,255,255,.75)');F(c,rr(-9,-16,18,3),k);S(c,rr(-18,-30,36,6,2),'#d6dde8',2);L(c,P('M-17,-26Q0,-10 17,-26'),'rgba(90,80,100,.4)',1.8);c.restore()};
const gasM=(c,x,y,s=1)=>{jatuhB(c,x,y,30*s,46*s);tapak(c,x,y,38*s);c.save();c.translate(x,y);c.scale(s,s);S(c,rr(-14,-5,28,6,2),'#4c8a3f',2);S(c,P('M-19,-20C-19,-36 -10,-38 0,-38C10,-38 19,-36 19,-20C19,-6 12,-3 0,-3C-12,-3 -19,-6 -19,-20Z'),'#79c257',5);L(c,P('M-11,-38V-47Q0,-53 11,-47V-38'),'#5fa845',4);S(c,rr(-4,-45,8,8,2),'#e0a83a',2);c.fillStyle='#fffdf3';c.font='800 11px Fredoka,sans-serif';c.textAlign='center';c.fillText('3 KG',0,-16);c.restore()};
const galonA=(c,x,y,s=1)=>{jatuhB(c,x,y,32*s,58*s);tapak(c,x,y,38*s);c.save();c.translate(x,y);c.scale(s,s);S(c,P('M-17,-2V-38Q-17,-46 -7,-49V-57H7V-49Q17,-46 17,-38V-2Q0,3 -17,-2Z'),'#8fcdf0',5);for(const v of[-34,-24,-14])L(c,P(`M-16,${v}Q0,${v+4} 16,${v}`),'rgba(40,110,170,.4)',2.4);S(c,rr(-8,-62,16,8,2),'#3f7fc4',2);c.restore()};
const kursiPl=(c,x,y,k='#e5324b',s=1)=>{jatuhB(c,x,y,38*s,40*s);tapak(c,x,y,46*s);c.save();c.translate(x,y);c.scale(s,s);S(c,P('M-20,0L-14,-34H-7L-11,0ZM20,0L14,-34H7L11,0Z'),dk(k,.14),3);S(c,rr(-18,-41,36,10,4),k,3);F(c,el(0,-36,4,2),dk(k,.4));L(c,P('M-15,-16H15'),dk(k,.14),4);c.restore()};
// sangkar perkutut, digantung di tepi atap
const sangkar=(c,x,y,s=1)=>{if(!lht(x,50))return;c.save();c.translate(x,y);c.scale(s,s);L(c,P('M0,0V16'),'#6a4a3a',2.6);S(c,rr(-20,62,40,7,2),'#a8683a',2.5);F(c,P('M-18,62V34Q-18,16 0,16Q18,16 18,34V62Z'),'rgba(255,248,230,.5)');S(c,P('M-9,58Q-13,44 -2,40Q2,32 8,36L12,39L8,41Q10,52 2,58Z'),'#a58a78',3);F(c,el(5,38.5,1.5),INK);F(c,rr(-18,56,36,3),'#c98d52');for(let i=-3;i<4;i++)L(c,P(`M${i*6},62V${30-(9-i*i)*1.4|0}`),'#8a5430',1.8);L(c,P('M-18,62V34Q-18,16 0,16Q18,16 18,34V62M-18,44H18'),'#8a5430',2.6);c.restore()};
// kurungan ayam jago dari bambu
const kurungan=(c,x,y,s=1)=>{if(!lht(x,90*s))return;jatuhT(c,x,y,70*s,70*s,46*s);tapak(c,x,y,98*s);c.save();c.translate(x,y);c.scale(s,s);c.save();c.translate(2,-4);c.scale(.62,.62);S(c,P('M-26,-16C-46,-34 -48,-60 -38,-72C-34,-60 -30,-54 -22,-50C-6,-46 4,-54 10,-74C14,-90 34,-88 34,-72C34,-46 24,-14 0,-12Q-16,-12 -26,-16Z'),'#b4502c',6);F(c,P('M12,-84Q12,-98 20,-92Q26,-102 32,-88Z'),'#e5324b');F(c,P('M33,-76L46,-72L33,-68Z'),'#f0a23a');F(c,el(25,-77,3.4),INK);L(c,P('M-4,-12V0M8,-12V0'),'#f0a23a',4);c.restore();
  const k='#c98d52';for(let i=-4;i<5;i++)L(c,P(`M${i*11.4|0},0C${i*13|0},-34 ${i*9|0},-62 ${i*1.6|0},-74`),i%2?k:lt(k,.2),3);for(const[v,r]of[[-16,46],[-36,42],[-55,31]])L(c,P(`M${-r},${v}Q0,${v+9} ${r},${v}`),dk(k,.14),3.4);S(c,rr(-48,-6,96,8,3),dk(k,.1),3);S(c,el(0,-74,9,5),dk(k,.2),2);c.restore()};
const sepeda=(c,x,y,s=1)=>{if(!lht(x,90*s))return;jatuhB(c,x,y,92*s,60*s,.12);tapak(c,x-32*s,y,30*s);tapak(c,x+32*s,y,30*s);c.save();c.translate(x,y);c.scale(s,s);for(const u of[-32,32]){L(c,el(u,-22,20),'#443a4e',5);L(c,el(u,-22,15),'#d6dde8',2);for(let i=0;i<6;i++){const a=i*TAU/12;L(c,P(`M${u+cos(a)*15|0},${-22+sin(a)*15|0}L${u-cos(a)*15|0},${-22-sin(a)*15|0}`),'rgba(120,120,140,.5)',1.2)}}L(c,P('M-32,-22L-14,-52H20L-2,-22ZM-14,-52L-2,-22M32,-22L20,-60'),'#e5574b',5);L(c,P('M20,-60L18,-68H32'),'#443a4e',4);S(c,P('M-26,-62H-4Q-4,-56 -14,-56Q-26,-56 -26,-62Z'),'#443a4e',2);F(c,el(-2,-22,5),'#ffc84a');L(c,P('M31,-68l9,3M31,-67l8,8'),'#ff8fa8',2.4);c.restore()};
// tampah kerupuk yang dijemur di atas dipan bambu
const jemurK=(c,x,y,s=1)=>{if(!lht(x,120*s))return;jatuhB(c,x,y,128*s,46*s);for(const u of[-58,58])tapak(c,x+u*s,y,16*s);c.save();c.translate(x,y);c.scale(s,s);for(const u of[-60,-46,46,60])S(c,rr(u-4,-38,8,40,2),abs(u)>50?'#b8803f':'#96642f',3);S(c,pg(-70,-34,70,-34,56,-50,-56,-50),'#d8a860',3,c=>{for(let i=-9;i<10;i++)L(c,P(`M${i*8},-50L${i*9.6|0},-34`),'rgba(110,64,24,.3)',2)});for(const u of[-30,30]){S(c,el(u,-46,27,9),'#c98d52',3);F(c,el(u,-47,23,7),'#f0d9a8');for(const[a,b]of[[-14,-48],[-5,-45],[4,-49],[13,-46],[0,-52]])S(c,el(u+a,b,6,3),a%2?'#fff3dc':'#ffb7c4',1.6)}c.restore()};
const toren=(c,x,y,s=1)=>{if(!lht(x,90*s))return;c.save();c.translate(x,y);c.scale(s,s);for(const u of[-26,26])S(c,rr(u-4,-190,8,192,2),'#8a8496',3);L(c,P('M-26,-20L26,-90M26,-20L-26,-90M-26,-100L26,-170M26,-100L-26,-170'),'#8a8496',4);S(c,rr(-38,-198,76,9,2),'#6b6577',3);S(c,P('M-32,-198V-256Q-32,-262 -26,-264L-12,-272H12L26,-264Q32,-262 32,-256V-198Z'),'#f08a2c',6);for(const v of[-212,-228,-244])L(c,P(`M-31,${v}H31`),'rgba(120,50,10,.28)',3);S(c,rr(-11,-278,22,8,3),'#d9701c',2);L(c,P('M34,-206H44V-120'),'#b9c3d2',4);c.restore()};
// tiang listrik beton: lampu jalan, meteran, dan tempelan sedot WC
function tiangL(c,x,y,j=0){if(!lht(x,90))return;jatuhB(c,x,y,14,330,.15);tapak(c,x,y,30);S(c,P(`M${x-8},${y+2}L${x-5},${y-338}H${x+5}L${x+8},${y+2}Z`),'#b9b3bd',4);for(let i=0;i<5;i++)F(c,rr(x-3,y-60-i*52,6,20,3),'rgba(80,66,92,.3)');S(c,rr(x-26,y-330,52,8,2),'#7a7288',2.5);for(const u of[-20,0,20]){S(c,rr(x+u-3,y-340,6,11,2),'#e8f0f4',2)}
  L(c,P(`M${x+4},${y-190}Q${x+8},${y-208} ${x+24},${y-207}`),'#6b6577',5);S(c,P(`M${x+16},${y-204}Q${x+30},${y-218} ${x+46},${y-204}Z`),'#6b6577',3);F(c,el(x+31,y-202,10,6),'#ffe7a0');JENDELA.push([x+15,y-222,32,40]);
  const T_=[['SEDOT WC','#ffd23f'],['LES GITAR','#8fd0f0'],['TERIMA KOS','#ff9cb2'],['BADUT ULTAH','#b6e08a']],[t,k]=T_[j%4];c.save();c.translate(x,y-108);c.rotate(j%2?.05:-.06);S(c,rr(-17,-19,34,38,1),k,2);c.fillStyle='#4b2136';c.font='800 9px Fredoka,sans-serif';c.textAlign='center';t.split(' ').forEach((w,i)=>c.fillText(w,0,-5+i*10));F(c,rr(-11,10,22,3),'rgba(75,33,54,.5)');c.restore()}
// kabel antar tiang: tiga helai, melorot, kadang ada burung dan layangan nyangkut
const kabel=(c,A_,y,o={})=>{for(let i=0;i+1<A_.length;i++){const a=A_[i],b=A_[i+1];if(UB_&&(b<UB_[0]||a>UB_[1]))continue;const m=(a+b)/2,t=Math.min(56,(b-a)*.055);for(const[d,e,g]of[[-20,0,1],[0,2,1.14],[20,0,.9]])L(c,P(`M${a+d|0},${y+e}Q${m|0},${y+t*2*g|0} ${b+d|0},${y+e}`),'#5d4c6c',2.4);
  const di=u=>[lerp(lerp(a,m,u),lerp(m,b,u),u),lerp(lerp(y,y+t*2,u),lerp(y+t*2,y,u),u)];if(o.b)for(const u of[.3,.345,.7]){const[p,q]=di(u+i*.03);if(!lht(p,20))continue;S(c,P(`M${p-9|0},${q-3|0}q2,-11 11,-11q8,0 9,5l5,2l-5,2q-2,7 -10,7Z`),i%2?'#7a5a4c':'#5a4a5c',2);F(c,el(p+7,q-10,1.5),'#fff')}if(o.l===i){const[p,q]=di(.52);c.save();c.translate(p,q+10);c.rotate(.5);layang(c,.62);c.restore();L(c,P(`M${p|0},${q+26|0}q12,18 -4,34t6,26`),'#fff3ea',1.8)}}};
// selokan depan rumah, dengan jembatan beton di tiap pintu
function selokan(c,W,y,J){F(c,rr(0,y,W,20),'#5d6b78');F(c,rr(0,y,W,5),'rgba(40,24,50,.4)');F(c,rr(0,y+9,W,9),'#7fa8a6');for(let i=0;i<W/70;i++){const x=i*70+(i*37)%50;if(lht(x,40))L(c,P(`M${x},${y+12+i%3*2}h${16+i%4*7}`),'rgba(255,255,255,.4)',2)}
  for(const v of[y-6,y+18]){S(c,rr(0,v,W,8,1),v<y?'#ddd2c8':'#efe4d8',3);for(let x=0;x<W;x+=120)if(lht(x,10))F(c,rr(x,v+1,2,6),'rgba(80,60,80,.28)')}
  for(const[x,w]of J){if(!lht(x,w))continue;F(c,rr(x-w/2+6,y+2,w,24,2),'rgba(58,26,51,.22)');S(c,P(`M${x-w/2+4},${y-8}H${x+w/2-4}L${x+w/2+4},${y+27}H${x-w/2-4}Z`),'#d6cabd',4);for(let i=1;i<4;i++)L(c,P(`M${x-w/2+w/4*i|0},${y-6}L${x-w/2+w/4*i+(i-2)*2|0},${y+22}`),'rgba(90,70,80,.18)',2)}}
// pos ronda: bale-bale, kentongan, sarung, papan wajib lapor
function posRonda(c,x,y){if(!lht(x,190))return;jatuhB(c,x,y,190,210);for(const u of[-88,88]){tapak(c,x+u,y,24);S(c,rr(x+u-6,y-170,12,172,2),'#8a5430',4)}
  S(c,rr(x-88,y-168,176,96,2),'#e6c084',5,c=>{for(let i=0;i<12;i++)for(let j=0;j<6;j++)F(c,rr(x-90+i*16,y-166+j*16+(i%2)*8,15,7,1),(i+j)%2?'#d9ab66':'#f0d29a')});F(c,rr(x-88,y-168,176,14),'rgba(58,26,51,.24)');
  S(c,P(`M${x-6},${y-150}h62v44q-8,6 -16,0t-16,0t-16,0t-14,0Z`),'#2f8f83',4,c=>{for(let i=0;i<6;i++)F(c,rr(x-4+i*13,y-152,4,60),'rgba(255,255,255,.35)');for(let j=0;j<4;j++)F(c,rr(x-8,y-142+j*13,70,3),'rgba(30,20,60,.3)')});
  S(c,rr(x-96,y-76,192,60,2),'#b87a44',4,c=>{for(let i=0;i<13;i++)L(c,P(`M${x-94+i*16},${y-62}v50`),'rgba(70,30,24,.28)',2.4)});S(c,pg(x-100,y-64,x+100,y-64,x+92,y-80,x-92,y-80),'#d8a860',3);F(c,rr(x-90,y-16,180,10),'rgba(40,20,40,.35)');
  // termos, gelas, kartu
  S(c,rr(x-60,y-108,15,34,4),'#e5574b',3);S(c,rr(x-58,y-116,11,9,2),'#fff3ea',2);S(c,rr(x-36,y-88,11,13,2),'#c98d52',2);for(const[u,r]of[[6,-.2],[18,.12],[30,.3]]){c.save();c.translate(x+u,y-75);c.rotate(r);S(c,rr(-5,-4,11,6,1),'#fffdf3',1.4);c.restore()}
  // kentongan
  L(c,P(`M${x+74},${y-160}v16`),'#6a4a3a',3);S(c,rr(x+65,y-146,18,58,8),'#a8683a',4);F(c,rr(x+71,y-134,6,34,3),'#3a2016');L(c,P(`M${x+90},${y-138}l8,30`),'#d8b27a',4);
  genteng(c,x,y-164,176,62,'#b5533c',26);papan(c,x,y-176,'Pos Ronda','#4c8a5b',19)}
const wajibL=(c,x,y)=>{if(!lht(x,70))return;jatuhB(c,x,y,72,96);for(const u of[-24,24]){tapak(c,x+u,y,14);S(c,rr(x+u-3,y-56,6,58,1),'#8a5430',2.5)}S(c,rr(x-40,y-100,80,52,2),'#fffdf3',4);F(c,rr(x-40,y-100,80,14,2),'#3f6fb8');c.textAlign='center';c.fillStyle='#fff';c.font='800 10px Fredoka,sans-serif';c.fillText('RT 05 RW 02',x,y-89.5);c.fillStyle='#4b2136';c.font='800 10px Fredoka,sans-serif';c.fillText('TAMU 1x24 JAM',x,y-73);c.fillText('WAJIB LAPOR',x,y-60)};
const rambu=(c,x,y,T_,k='#ffd23f')=>{if(!lht(x,70))return;jatuhB(c,x,y,10,120);tapak(c,x,y,18);S(c,rr(x-4,y-74,8,76,2),'#8a5430',3);c.save();c.translate(x,y-96);c.rotate(-.05);S(c,rr(-52,-24,104,48,3),k,4);c.fillStyle='#4b2136';c.textAlign='center';c.font='400 15px "Cherry Bomb One",sans-serif';T_.forEach((t,i)=>c.fillText(t,0,-3+i*17));c.restore()};
// polisi tidur
const polisiT=(c,x,y,h)=>{if(!lht(x,80))return;F(c,P(`M${x-18},${y}H${x+34}L${x+20},${y+h}H${x-32}Z`),'rgba(58,26,51,.16)');const q=P(`M${x-20},${y}H${x+20}L${x+6},${y+h}H${x-34}Z`);S(c,q,'#ffd23f',6,c=>{for(let i=0;i<9;i++)F(c,pg(x-60,y+i*24-6,x+40,y+i*24-26,x+40,y+i*24-14,x-60,y+i*24+6),'#443a4e')})};
// panjat pinang di tengah lapangan
const pinang=(c,x,y,s=1)=>{if(!lht(x,120*s))return;jatuhB(c,x,y,16*s,330*s,.14);tapak(c,x,y,44*s);c.save();c.translate(x,y);c.scale(s,s);S(c,P('M-26,4Q0,-14 26,4Z'),'#b98456',3);S(c,P('M-8,0L-5,-300H5L8,0Z'),'#a87850',4);for(let i=0;i<9;i++)L(c,P(`M-7,${-24-i*31}h13`),'rgba(70,36,20,.35)',2.4);
  L(c,el(0,-300,62,15),'#d8b27a',6);L(c,P('M-62,-300H62M0,-315V-285'),'#d8b27a',4);L(c,P('M0,-300V-352'),'#8a5430',4);S(c,P('M2,-352q22,-7 42,0v13q-20,-6 -42,0Z'),'#e5324b',2);S(c,P('M2,-339q22,-7 42,0v13q-20,-6 -42,0Z'),'#fffdf8',2);
  const g=[[-58,'ember'],[-32,'sepatu'],[0,'kado'],[30,'panci'],[58,'bola']];for(const[u,j]of g){const v=-300+Math.sqrt(Math.max(0,1-(u/62)**2))*14|0;L(c,P(`M${u},${v}v16`),'#fff3ea',2);c.save();c.translate(u,v+16);if(j==='ember')S(c,P('M-12,0H12L9,20H-9Z'),'#3f8fd8',3);if(j==='sepatu')S(c,P('M-11,2H0L4,8Q14,10 13,17H-11Z'),'#e2577a',3);if(j==='kado'){S(c,rr(-11,0,22,20,2),'#ffc84a',3);F(c,rr(-2,0,5,20),'#e5324b')}if(j==='panci'){S(c,rr(-12,4,24,15,3),'#c3cad6',3);L(c,P('M-15,8h-3M15,8h3'),'#8f96a6',4)}if(j==='bola'){S(c,el(0,10,11),'#fffdf6',3);F(c,el(0,10,4),INK)}c.restore()}c.restore()};
// umbul-umbul dan bendera kecil dipindah ke sini supaya ikut aturan bayangan
function umbul(c,x,y,h,k){jatuhB(c,x,y,8,h,.13);tapak(c,x,y,16);L(c,P(`M${x},${y}Q${x+4},${y-h*.6} ${x+34},${y-h}`),'#d8b27a',6);S(c,P(`M${x+4},${y-h*.32}Q${x+8},${y-h*.7} ${x+34},${y-h}Q${x+66},${y-h*.7} ${x+40},${y-h*.5}Q${x+52},${y-h*.36} ${x+4},${y-h*.32}Z`),k,5)}
// saset renteng di warung
const renteng=(c,x,y,n,K_)=>{L(c,P(`M${x},${y-4}v4`),'#6a4a3a',2);for(let i=0;i<n;i++){S(c,rr(x-7,y+i*13,14,12,1.5),K_[i%K_.length],1.6);F(c,rr(x-4,y+4+i*13,8,3),'rgba(255,255,255,.7)')}};

// ---------- pemandangan jauh: gunung berapi, sawah bertingkat, dangau ----------
const KWH=[748,160];
function jauh(c,W){const f=W/2000;c.save();c.scale(f,1);
  S(c,P('M200,474Q540,270 668,168Q690,150 708,158Q730,176 752,170Q776,178 800,158Q818,150 838,168Q980,280 1380,474Z'),'#8fb4d6',26);
  F(c,P('M676,164Q690,150 708,158Q730,176 752,170Q776,178 800,158Q818,150 830,162Q792,190 752,184Q712,190 676,164Z'),'#6f92bb');
  for(const d of['M700,176Q660,250 560,330T420,440','M728,184Q716,270 660,350T600,460','M764,186Q782,270 812,350T850,460','M802,176Q860,250 940,320T1130,440','M748,186Q744,260 740,330'])L(c,P(d),'rgba(62,96,146,.2)',12);
  for(const d of['M686,180Q640,240 560,300','M740,190Q726,270 700,330','M786,186Q820,260 860,310'])L(c,P(d),'rgba(255,255,255,.24)',7);
  F(c,P('M200,474Q420,350 520,372T760,392T1010,360T1380,474Z'),'rgba(96,164,150,.42)');c.restore();
  S(c,P(`M0,440Q${W*.14},330 ${W*.3},420T${W*.62},400T${W},380V620H0Z`),'#8ecbb0',14);
  for(let j=0;j<5;j++){const y=440+j*30;F(c,P(`M0,${y}Q${W*.18},${y-44+j*4} ${W*.36},${y}T${W*.72},${y-4}T${W*1.08},${y}V640H0Z`),['#a8d98a','#8fcc78','#b9e08c','#94cf74','#a4d880'][j]);L(c,P(`M0,${y}Q${W*.18},${y-44+j*4} ${W*.36},${y}T${W*.72},${y-4}T${W*1.08},${y}`),'rgba(255,255,220,.65)',5);for(let i=0;i<W/46;i++){const x=i*46+(j*23+i*7)%30;L(c,P(`M${x},${y+20+(i*5)%9}l-3,-6M${x},${y+20+(i*5)%9}l3,-6`),'rgba(80,140,60,.35)',2)}}
  // dusun kecil di lereng, dangau, orang-orangan sawah, kerbau
  c.save();c.globalAlpha=.8;for(const[x,y,s]of[[250,438,.34],[300,446,.3],[232,452,.28],[1270,424,.32],[1330,430,.36]])kelapa(c,x,y,s);for(const[x,y,k]of[[274,452,'#c9694f'],[322,456,'#b5764f'],[1298,436,'#c9694f']]){S(c,rr(x-15,y-16,30,16,1),'#fff0d6',2);S(c,P(`M${x-22},${y-14}L${x-11},${y-29}H${x+11}L${x+22},${y-14}Z`),k,3)}
  for(const[x,y]of[[640,520],[1660,500]]){for(const u of[-20,20])S(c,rr(x+u-2,y-30,4,31,1),'#8a5a3a',1.5);S(c,rr(x-24,y-14,48,5,1),'#b8803f',2);S(c,P(`M${x-32},${y-28}L${x-12},${y-50}H${x+12}L${x+32},${y-28}Z`),'#d3a659',4)}
  for(const[x,y]of[[900,512],[1500,540]]){L(c,P(`M${x},${y}v-34M${x-17},${y-25}h34`),'#8a5a3a',3);S(c,P(`M${x-10},${y-28}h20l3,20h-26Z`),x<1000?'#e2577a':'#3f8fd8',2);F(c,el(x,y-36,6),'#f0d29a');S(c,P(`M${x-13},${y-38}L${x},${y-49}L${x+13},${y-38}Z`),'#e8c06f',2)}
  {const x=1130,y=536;S(c,P(`M${x-24},${y}v-10q-6,-14 8,-17h22q10,-6 16,0q8,2 6,9q-4,5 -10,4l-2,14h-5l-2,-9h-19l-2,9Z`),'#7a6f80',3);L(c,P(`M${x+10},${y-28}q-5,-8 2,-11M${x+18},${y-28}q6,-7 0,-11`),'#efe4d0',2.6)}c.restore()}
// asap kawah: bergerak pelan, digambar di atas lapisan jauh
const asapK=(c,x0,f)=>{for(let i=0;i<5;i++){const u=(T*.045+i/5)%1,r=10+u*34;c.globalAlpha=sin(u*PI)*.42;F(c,el(x0+(KWH[0]+u*u*96+sin(T*.3+i)*5)*f,KWH[1]-u*98,r*1.15,r*.8),'#f4f7fb')}c.globalAlpha=1};
// bayangan benda yang bergerak atau bisa digeser: rebahan lembut di kanan, garis tapak pas di bawahnya
const bayangG=(c,x,y,w,a=1)=>{c.save();const g=c.globalAlpha;c.globalAlpha=g*.13*a;F(c,el(x+w*.13,y+2,w*.62,Math.max(4,w*.12)),INK);c.globalAlpha=g*.25*a;F(c,el(x+w*.02,y,w*.46,Math.max(3,w*.055)),INK);c.restore()};
