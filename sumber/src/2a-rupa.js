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

// ---------- bahan: acak yang tetap, noda tembok, tepi tak rata ----------
// Bahasa bentuk: bangunan siku dan rata, tanaman tak beraturan, piaraan bulat. Tiga-tiganya sengaja dibedakan.
const acakT=(sd,i=0)=>{const v=Math.sin(sd*12.9898+i*78.233)*43758.5453;return v-Math.floor(v)};
// tembok lama: rembesan di kaki, lelehan air di bawah atap dan ambang, retak rambut, tambalan semen
const kusam=(c,x,y,w,h,sd,o={})=>{c.save();c.clip(rr(x,y,w,h));
  for(let i=0;i<(o.t===undefined?2:o.t);i++){const a=x+acakT(sd,i)*w*.86,b=y+h*(.12+acakT(sd,i+9)*.5),p=26+acakT(sd,i+3)*34;F(c,P(`M${a|0},${b|0}l${p|0},${-3-acakT(sd,i)*5|0}l5,${14+acakT(sd,i+4)*16|0}l${-p*.4|0},7l${-p*.6|0},-4Z`),'rgba(172,162,152,.55)')}
  for(let i=0;i<w/19;i++){const a=x+i*19+acakT(sd,i+20)*14|0,p=10+acakT(sd,i+30)**2*h*.62|0,l=2+acakT(sd,i+40)*4;F(c,P(`M${a},${y}h${l|0}l-1,${p}h-1Z`),'rgba(70,56,62,.11)')}
  let d=`M${x|0},${y+h|0}`;for(let i=0;i<=w/15;i++)d+=`L${x+i*15|0},${y+h-6-acakT(sd,i+50)*(o.b||20)|0}`;F(c,P(d+`V${y+h|0}Z`),'rgba(92,100,72,.3)');
  if(o.r!==0){const a=x+w*(.2+acakT(sd,60)*.6)|0;L(c,P(`M${a},${y|0}l5,13l-7,10l6,15l-4,9M${a-1},${y+23|0}l-9,7`),'rgba(74,48,56,.4)',1.6)}c.restore()};
// rumput liar yang tumbuh di celah
const liar=(c,x,y,s=1,k='#6f9a4c')=>{for(const[a,b]of[[-6,-9],[-2,-14],[3,-11],[7,-7]])L(c,P(`M${x|0},${y|0}q${a*.3*s|0},${b*.6*s|0} ${a*s|0},${b*s|0}`),k,2.4)};
// tanah yang sering diinjak: tepinya bergerigi, rumputnya kalah
const tanahL=(c,x,y,w,h,k='#c4a581')=>{if(!lht(x,w))return;let d=`M${x-w/2|0},${y}`;const n=Math.ceil(w/34);for(let i=0;i<=n;i++){const u=i/n;d+=`L${x-w/2+w*u|0},${y-h*Math.min(1,Math.sin(u*PI)*1.6)*(.72+acakT(x,i)*.42)|0}`}F(c,P(d+`L${x+w/2|0},${y}Z`),k);for(let i=0;i<w/40;i++){const a=x-w*.44+acakT(x,i+70)*w*.88,b=y-4-acakT(x,i+80)*h*.55;F(c,el(a,b,2+acakT(x,i)*3,1.6),i%2?'rgba(110,76,54,.4)':'rgba(240,222,190,.5)')}};
// ---------- pepohonan: tajuk tak beraturan, bukan lingkaran ----------
const rimbun=(c,x,y,a,b,k,sd)=>{const n=13;let d='';const T_=[];for(let i=0;i<n;i++){const t=i/n*TAU+(acakT(sd,i)-.5)*.22,r=.82+acakT(sd,i+20)*.3;T_.push([x+cos(t)*a*r,y+sin(t)*b*r,t])}for(let i=0;i<n;i++){const p=T_[i],q=T_[(i+1)%n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],g=1.13+acakT(sd,i+40)*.16;d+=(i?'L':'M')+`${p[0]|0},${p[1]|0}Q${x+(m[0]-x)*g|0},${y+(m[1]-y)*g|0} ${q[0]|0},${q[1]|0}`}F(c,P(d+'Z'),k)};
const daunan=(c,x,y,r,k,n=7)=>{for(let i=0;i<n;i++){const a=i*2.4,d=r*Math.sqrt((i+.6)/n)*.84,u=x+cos(a)*d|0,v=y+sin(a)*d*.86|0;L(c,P(`M${u-8},${v+3}q8,-11 17,-2`),k,3)}};
// pohon buah di pekarangan. Batangnya dilabur kapur setinggi pinggang, seperti kebiasaan warga
function pohon(c,x,y,s=1,k='#5f9a4e'){if(!lht(x,190*s))return;jatuhT(c,x,y,30*s,240*s,92*s);tapak(c,x+2*s,y,58*s);const sd=x|0;c.save();c.translate(x,y);c.scale(s,s);
  S(c,P('M-28,2Q-15,-4 -13,-26C-9,-60 -15,-84 -22,-116H12C13,-84 17,-60 14,-26Q17,-4 32,3Q14,-1 7,5Q0,0 -8,5Q-16,0 -28,2Z'),'#7f5a40',9,c=>{F(c,rr(-40,-52,80,60),'#e9e2d3');F(c,P('M-20,-52l8,5l7,-4l8,5l12,-5v-6h-40Z'),'#7f5a40')});
  L(c,P('M-9,-104Q-20,-126 -46,-138M4,-104Q18,-128 46,-140M-4,-110V-160'),'#6d4b34',9);
  rimbun(c,4,-150,92,54,dk(k,.3),sd);rimbun(c,-44,-146,50,38,dk(k,.13),sd+1);rimbun(c,46,-152,48,42,dk(k,.13),sd+2);rimbun(c,-2,-190,58,44,k,sd+3);rimbun(c,-30,-160,36,26,lt(k,.12),sd+4);rimbun(c,26,-178,34,24,lt(k,.12),sd+5);
  for(const[a,b,r,n]of[[-50,-156,40,7],[44,-162,38,7],[-6,-206,44,9],[6,-150,44,7]])daunan(c,a,b,r,lt(k,.26),n);daunan(c,4,-126,70,dk(k,.38),8);
  for(const[a,b]of[[-52,-122],[34,-158],[62,-124],[-14,-142]]){const m=musimK();L(c,P(`M${a},${b-20}v10`),'#6a4a2a',3);if(m==='durian')duri(c,a,b,15,14);else if(m==='kembang'){kembang(c,a,b,13);kembang(c,a+20,b-16,9,'#fff3ea')}else if(m==='mangga')buahMangga(c,a,b,13);else S(c,el(a,b,8,11),'#e9a13a',3)}
  if(musimK()==='layangan'&&s>1.12){c.save();c.translate(-34,-196);c.rotate(-.5);layang(c,.7);c.restore()}c.restore();liar(c,x-26*s,y+2,s);liar(c,x+34*s,y+3,s*.8)}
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
function semak(c,x,y,s=1,k='#5f9a4e'){if(!lht(x,90*s))return;const sd=(x|0)+7;tapak(c,x+3*s,y,112*s,.26);jatuhT(c,x+14*s,y,80*s,60*s,52*s,.12);c.save();c.translate(x,y);c.scale(s,s);rimbun(c,0,-18,54,21,dk(k,.26),sd);rimbun(c,-24,-24,28,20,k,sd+1);rimbun(c,26,-26,27,22,k,sd+2);rimbun(c,0,-36,26,18,lt(k,.12),sd+3);for(const[a,b,r,n]of[[-30,-26,20,5],[26,-28,20,5],[-2,-38,22,6]])daunan(c,a,b,r,lt(k,.3),n);for(const[a,b]of[[-30,-28],[12,-42],[36,-24]])kSepatu(c,a,b);c.restore()}
// rumpun serai, talas, dan kunyit buat kebun toga
const serai=(c,x,y,s=1)=>{if(!lht(x,60*s))return;tapak(c,x,y,58*s,.24);for(let i=-5;i<6;i++)L(c,P(`M${x+i*3*s|0},${y|0}Q${x+i*6*s|0},${y-34*s|0} ${x+i*11*s|0},${y-(50-abs(i)*4)*s|0}`),i%2?'#7cb65a':'#94cc6a',4*s)};
const talasT=(c,x,y,s=1)=>{if(!lht(x,70*s))return;tapak(c,x,y,60*s,.24);c.save();c.translate(x,y);c.scale(s,s);for(const[a,h,q]of[[-22,-34,-.5],[24,-38,.5],[0,-52,0]]){L(c,P(`M0,0Q${a*.4|0},${h*.6|0} ${a},${h+10}`),'#7a5a8a',4);c.save();c.translate(a,h);c.rotate(q);S(c,P('M0,18C-20,10 -24,-10 -12,-18Q-4,-22 0,-12Q4,-22 12,-18C24,-10 20,10 0,18Z'),'#4f9f5a',4);L(c,P('M0,-10V14M0,-2L-11,-10M0,-2L11,-10'),'#a6d98a',2);c.restore()}c.restore()};

// ---------- bukaan: kusen, daun pintu, jendela, lubang angin ----------
const genteng=(c,x,y,w,h,k,o=34)=>{const sd=(x|0)+h,q=P(`M${x-w/2-o},${y}Q${x-w/2+14},${y-h*.4} ${x-w/2+44},${y-h}Q${x+w*.1|0},${y-h+5} ${x+w/2-44},${y-h}Q${x+w/2-14},${y-h*.4} ${x+w/2+o},${y}Z`);S(c,q,k,9,c=>{let n=0;for(let j=0,r=y-h;r<y+6;r+=19,j++)for(let i=x-w/2-o-20+(j%2)*13;i<x+w/2+o+20;i+=26,n++){const z=acakT(sd,n);if(z<.3)F(c,P(`M${i|0},${r-15|0}h26v11q-13,20 -26,0Z`),z<.05?mix(k,'#7d8a5c',.55):z<.11?lt(k,.2):dk(k,.06+z*.5));L(c,P(`M${i},${r-4}q13,20 26,0`),dk(k,.36),3)}});
  L(c,P(`M${x-w/2-o+6},${y-4}Q${x-w/2+14},${y-h*.4} ${x-w/2+44},${y-h}M${x+w/2+o-6},${y-4}Q${x+w/2-14},${y-h*.4} ${x+w/2-44},${y-h}`),dk(k,.2),7);
  for(let i=0,n=Math.ceil((w-66)/24);i<n;i++){const u=x-w/2+33+i*(w-66)/n;S(c,rr(u|0,y-h-8+Math.sin(i/n*PI)*4|0,(w-66)/n+2|0,14,[6,6,1,1]),dk(k,.12+(i%3)*.04),3)}
  S(c,rr(x-w/2-o+4,y-4,w+o*2-8,11,0),'#7d5a42',3)};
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
const angin=(c,x,y,w,k='#fff3ea')=>{S(c,rr(x-w/2,y-7,w,14),k,2.5);const n=Math.max(2,Math.round(w/17));for(let i=0;i<n;i++){const u=x-w/2+w/n*(i+.5);F(c,pg(u-5,y,u,y-4.6,u+5,y,u,y+4.6),'#4a3040')}};
// daun jendela krepyak yang dibuka ke samping
const krepyak=(c,x,y,h,k)=>{S(c,rr(x-13,y-h/2-6,26,h+12,2),k,3);for(let v=y-h/2+2;v<y+h/2-2;v+=8)F(c,rr(x-9,v,18,4,1),dk(k,.26))};

// jendela nako: bilah kaca mendatar yang bisa dibuka tutup, khas rumah tahun 80-an
function nako(c,x,y,w=76,h=60,k='#fff3ea'){const q=6,X=x-w/2,Y=y-h/2;S(c,rr(X-q,Y-q,w+q*2,h+q*2),k,3);F(c,rr(X,Y,w,h),'#41627a');const b=(w-5)/2;for(const s of[0,1]){const u=X+s*(b+5);for(let i=0;i<6;i++){const v=Y+2+i*(h-2)/6;F(c,rr(u+2,v,b-4,(h-2)/6-3),'#86b4c6');F(c,rr(u+2,v,b-4,2.4),'#cfe6ea')}}F(c,rr(X+b,Y,5,h),dk(k,.2));S(c,rr(X-q-4,Y+h+q-2,w+q*2+8,7),k,3);JENDELA.push([X,Y,w,h])}
// sandal di depan pintu: jumlahnya menunjukkan ada berapa orang di dalam
const SNDL=['#3f8fd8','#e5574b','#4c9a5b','#7a4a2c','#f0b23a'];
const sandal=(c,x,y,n)=>{for(let i=0;i<n;i++){const a=x+i*21+(i%2)*3,k=SNDL[(i+(x|0))%5];for(const s of[0,1]){c.save();c.translate(a+s*8,y+(s&&i%3===1?3:0));c.rotate(i%3===1&&s?.7:(s?.08:-.08));F(c,el(0,1,4.6,3.4),'rgba(58,26,51,.25)');F(c,el(0,-1,4,3),'#f4efe4');L(c,P('M-2.5,0L0,-2.6L2.5,0'),k,1.8);c.restore()}}};
const sapuL=(c,x,y,a=.2)=>{c.save();c.translate(x,y);c.rotate(a);L(c,P('M0,-30V-92'),'#a8773f',4);for(let i=-4;i<5;i++)L(c,P(`M${i*.6|0},-34L${i*3},0`),'#8f7a45',1.8);F(c,rr(-5,-36,10,5),'#c0463c');c.restore()};
// bata merah yang belum diplester
const bataE=(c,x,y,w,h,sd)=>{F(c,rr(x,y,w,h),'#b9a89a');let n=0;for(let j=0;j<h/11;j++)for(let i=-1;i<w/25+1;i++,n++){const z=acakT(sd,n);F(c,rr(x+i*25+(j%2)*12|0,y+j*11,23,9),z<.2?'#a4503c':z<.75?'#b9614a':'#c97a5e')}};
// o: w lebar, k tembok, a atap, b kaki tembok, d pintu, q kusen, t papan nama, no nomor rumah, i isi teras,
//    r atap (limas/pelana/seng/dak), m dinding (tembok/bata/papan), bk bukaan [jenis, geser, lebar]: p pintu, j jendela, n nako, k krepyak
const BK0=[['j',-.32],['p',0],['j',.32]];
function rumah(c,x,y,o){if(!lht(x,330))return;const w=o.w||300,q=o.q||'#efe6d8',yl=y-10,am=yl-126,ya=y-10,sd=(w|0)+(o.sd||((x|0)*.13)),bk=(o.bk||BK0).map(a=>[a[0],abs(a[1])<1?a[1]*w:a[1],a[2]]),pt=bk.find(a=>a[0]==='p'),px=x+(pt?pt[1]:0);
  jatuhB(c,x,y,w+12,290);tapak(c,x,y+1,w+20,.22);
  const X=x-w/2,tp=y-188;
  if(o.m==='bata'){c.save();c.clip(rr(X,tp,w,180));bataE(c,X,tp,w,180,sd);c.restore();for(const u of[X,x-w*.02,X+w-16])S(c,rr(u,tp,16,180),'#b3aaa4',3);S(c,rr(X,y-104,w,10),'#b3aaa4',2);kusam(c,X,tp,w,180,sd,{t:3,r:0})}
  else if(o.m==='papan'){S(c,rr(X,tp,w,180),o.k,9,c=>{for(let i=0,u=X;u<X+w;i++){const l=17+acakT(sd,i)*9;F(c,rr(u,tp,l,180),i%3?dk(o.k,.03+acakT(sd,i+5)*.1):lt(o.k,.1));F(c,rr(u+l-2,tp,2.4,180),dk(o.k,.38));for(const v of[tp+14,y-34])F(c,el(u+l/2,v,1.6),dk(o.k,.5));u+=l}});kusam(c,X,tp,w,180,sd,{t:0,r:0,b:26})}
  else{S(c,rr(X,tp,w,180),o.k,9);kusam(c,X,tp,w,148,sd,{b:8});S(c,rr(X-3,y-40,w+6,32),o.b||'#a86a52',4);kusam(c,X-3,y-40,w+6,32,sd+3,{t:0,r:0,b:18})}
  F(c,rr(X,y-178,w,16),'rgba(58,26,51,.24)');
  // teras semen, batu kali di mukanya, tegel di lantainya
  S(c,rr(X-12,y-12,w+24,14),'#a89d95',3,c=>{for(let i=X-10,j=0;i<x+w/2+12;i+=17,j++)S(c,el(i+8,y-4+(j%2)*2,8+acakT(sd,j)*3,5+acakT(sd,j+8)*2),j%3?'#968c90':'#b8ada4',2)});S(c,rr(X-14,y-16,w+28,7),'#cdbfb0',2.5);for(let u=X-8;u<x+w/2+10;u+=22)F(c,rr(u|0,y-16,1.6,7),'rgba(90,60,60,.3)');
  for(const[j,g,l]of bk){const u=x+g,yj=am+37;if(j==='p'){pintu(c,u,yl-5,l||62,121,o.d||'#7a4a2c');angin(c,u,am-19,(l||62)+14,q);S(c,rr(u-42,y-6,84,11),'#c2b3a5',4)}
   else if(j==='n'){nako(c,u,yj,l||76,58,q);angin(c,u,am-19,(l||76)+12,q)}
   else if(j==='k'){for(const e of[-1,1])krepyak(c,u+e*36,yj,58,o.d||'#7a4a2c');jendela(c,u,yj,42,58,q);angin(c,u,am-19,54,q)}
   else{jendela(c,u,yj,l||52,58,q);angin(c,u,am-19,(l||52)+12,q)}
   if(j!=='p'){const v=yj+44;for(const e of[-1,1])F(c,P(`M${u+e*(l||52)*.44|0},${v}l3,0l-1,${14+acakT(sd,e+7)*16|0}Z`),'rgba(70,56,62,.2)')}}
  sandal(c,px+34,y-9,o.sn===undefined?1+(sd|0)%3:o.sn);
  if(o.r==='pelana'){const h=112;S(c,P(`M${X-2},${ya-166}L${x},${ya-166-h+8}L${X+w+2},${ya-166}Z`),o.k,7);angin(c,x,ya-216,54,q);
    for(const s of[-1,1]){S(c,P(`M${x+s*(w/2+38)},${ya-157}L${x},${ya-166-h-10}V${ya-166-h+14}L${x+s*(w/2+24)},${ya-150}Z`),o.a,6,c=>{for(let i=0;i<13;i++){const u=i/13;L(c,P(`M${x+s*(w/2+36)*u|0},${ya-174-h+(h+18)*u|0}l${s*3},24`),dk(o.a,i%4?.26:.42),3)}});L(c,P(`M${x},${ya-166-h+17}L${x+s*(w/2+24)},${ya-149}`),'#7d5a42',6)}S(c,rr(x-9,ya-168-h-10,18,12),dk(o.a,.2),3)}
  else if(o.r==='seng'){const z=P(`M${X-30},${ya-158}L${X+6},${ya-236}L${X+w-4},${ya-244}L${X+w+30},${ya-160}Z`);S(c,z,o.a,7,c=>{for(let i=-9;i<10;i++)L(c,P(`M${x+i*(w-20)/18|0},${ya-246}L${x+i*(w+56)/18|0},${ya-152}`),i%2?dk(o.a,.22):lt(o.a,.22),3);for(const[a,b,r]of[[-.3,-176,34],[.36,-208,26],[.08,-164,24],[-.12,-218,18]]){F(c,el(x+a*w,ya+b,r,r*.36,.2),'rgba(152,82,46,.5)');for(let i=0;i<4;i++)F(c,rr(x+a*w-r*.6+i*r*.4|0,ya+b,3,16+i%2*10),'rgba(152,82,46,.35)')}S(c,P(`M${x+w*.16|0},${ya-238}l54,-1l8,32l-58,2Z`),lt(o.a,.3),3)});S(c,P(`M${X-32},${ya-162}L${X+w+32},${ya-164}v9L${X-32},${ya-153}Z`),'#7d5a42',3);for(const[a,b]of[[-.22,-226],[.3,-176]])S(c,rr(x+a*w-13|0,ya+b,26,11,5),'#6b6577',3)}
  else if(o.r==='dak'){// rumah belum selesai: dak cor, besi behel masih nongol, lantai atasnya dipakai menjemur
    for(const u of[X+4,X+w*.46,X+w-18]){S(c,rr(u,ya-226,14,50),'#b3aaa4',3);for(let i=0;i<4;i++)L(c,P(`M${u+2+i*3.4|0},${ya-224}l${(i-1.5)*2|0},-${26+acakT(sd,i+u)*16|0}`),'#8a5a44',2)}
    L(c,P(`M${X+12},${ya-216}Q${X+w*.26|0},${ya-206} ${X+w*.46+6|0},${ya-216}`),'#efe6d8',2);for(const[u,k,l]of[[.09,'#c2596b',30],[.2,'#e9e2d3',36],[.32,'#4f7fa8',28]])S(c,P(`M${X+w*u|0},${ya-212}h24l2,${l}l-13,3l-14,-3Z`),k,3);
    S(c,P(`M${X-22},${ya-184}H${X+w+22}V${ya-160}H${X-22}Z`),'#b8b0a8',5);kusam(c,X-22,ya-184,w+44,24,sd+9,{t:1,b:6})}
  else genteng(c,x,ya-160,w,o.h||110,o.a);
  if(o.no){S(c,rr(px-(pt&&pt[2]||62)/2-36,am+16,22,16),'#3f6fb8',2);c.fillStyle='#fff';c.font='800 11px Fredoka,sans-serif';c.textAlign='center';c.fillText(o.no,px-(pt&&pt[2]||62)/2-25,am+28)}
  if(o.i)o.i(c,x,y,w);if(o.t)papan(c,px,y-184,o.t,'#ecdcc0',22)}
// digambar lebih kecil atau besar, jendelanya tetap dicatat supaya lampunya pas
const ukurR=(c,x,y,s,f)=>{if(!lht(x,340*s))return;const u=UB_,n=JENDELA.length;UB_=null;c.save();c.translate(x,y);c.scale(s,s);try{f(c)}finally{c.restore();UB_=u}for(let i=n;i<JENDELA.length;i++){const j=JENDELA[i];JENDELA[i]=[x+j[0]*s,y+j[1]*s,j[2]*s,j[3]*s]}};
// rumah di gang belakang: cuma bidang dan atap, warnanya sudah kena udara jauh
const rumahJ=(c,x,y,s,k,a,j)=>{if(!lht(x,150*s))return;c.save();c.translate(x,y);c.scale(s,s);F(c,rr(-74,-96,148,100),k);F(c,rr(20,-96,54,100),dk(k,.08));F(c,rr(-50,-66,30,30),'#7d9aa6');F(c,rr(28,-66,26,30),'#7d9aa6');F(c,rr(-52,-52,34,3),k);
  if(j===1){F(c,P('M-92,-92L0,-150L92,-92Z'),a);F(c,P('M0,-150L92,-92H60Z'),dk(a,.12))}else if(j===2){F(c,rr(-84,-104,168,14),'#b3ada6');for(const u of[-70,0,62])for(let i=0;i<3;i++)L(c,P(`M${u+i*4},-104v-${18+i*6}`),'#8a6a58',2);L(c,P('M-66,-128H4'),'#ddd3c2',1.6);for(const[u,q]of[[-58,'#b86a74'],[-38,'#d9d0bd'],[-18,'#6d8fa8']])F(c,rr(u,-127,14,20),q)}
  else{F(c,P('M-96,-90L-66,-142H62L96,-90Z'),a);for(let i=0;i<4;i++)L(c,P(`M${-92+i*8},${-98-i*12}H${90-i*8}`),dk(a,.16),2.4)}
  if(j===0){L(c,P('M-20,-142V-178M-36,-172L-4,-178M-32,-164L-8,-168'),'#7a7288',3)}if(j===1){c.save();c.translate(-46,-124);c.rotate(-.5);F(c,el(0,0,20,18),'#c9c4cc');F(c,el(3,2,15,13),'#a8a2b0');L(c,P('M2,2L16,-8'),'#7a7288',2);c.restore()}c.restore()};

// warung yang sudah tutup: papan kayu dipasang rapat, digembok, dan ada tulisannya. Cuma dipakai di cerita malam-malam
const warungTutup=(c,x=760,y=640)=>{S(c,rr(x-155,y-160,310,152,3),'#8f6a48',6,c=>{for(let i=0;i<10;i++){F(c,rr(x-155+i*31,y-160,31,152),i%2?'#a47c55':'#98714c');for(const v of[18,58,104])L(c,P(`M${x-150+i*31+(i*7+v)%19},${y-156+v}v${18+(i*5+v)%16}`),'rgba(70,40,26,.22)',1.6);L(c,P(`M${x-155+i*31},${y-160}v152`),'rgba(58,32,22,.5)',2.4)}F(c,rr(x-155,y-160,310,24),'rgba(30,14,24,.34)')});
  for(const v of[-116,-44]){S(c,rr(x-160,y+v,320,13,3),'#7d5a42',4);for(const u of[-140,-50,50,140])F(c,el(x+u,y+v+6,2.6),'#d9c9a8')}
  L(c,el(x+118,y-48,8,9),'#9aa3b4',4);S(c,rr(x+106,y-46,24,20,4),'#e0b13e',4);F(c,el(x+118,y-37,3,4),'#6b4a1c');papan(c,x,y-104,'Tutup','#ecdcc0',22)};
// ---------- warung kelontong ----------
// tiap barang di tempatnya: saset digantung supaya kelihatan, gas dan galon di lantai, gorengan di etalase, bangku buat yang nongkrong
function toko(c,x,y){if(!lht(x,280))return;jatuhB(c,x,y,340,250);tapak(c,x,y+2,350,.24);S(c,rr(x-176,y-10,352,14),'#aaa199',3);
  S(c,rr(x-160,y-186,320,178),'#d9c08f',8);kusam(c,x-160,y-186,320,178,41,{t:0});F(c,rr(x-146,y-170,292,122),'#4d3a38');F(c,rr(x-146,y-170,292,20),'rgba(20,8,18,.35)');
  // rak: mi, sabun, kaleng, botol. Dikelompokkan, bukan diacak
  for(const v of[-112,-74])S(c,rr(x-146,y+v,292,6),'#a87a4c',2);
  for(let i=0;i<7;i++)S(c,rr(x-140+i*15,y-136,13,24),['#e0a62f','#e0a62f','#c9503c','#c9503c','#5f9a4e','#5f9a4e','#e0a62f'][i],2.4);for(let i=0;i<5;i++)S(c,rr(x-28+i*17,y-129+(i===3?-9:0),15,i===3?26:17),i%2?'#7fb0cf':'#e9e2d3',2.4);for(let i=0;i<6;i++){S(c,rr(x+66+i*13,y-132,10,20),'#5b3a33',2);F(c,rr(x+68+i*13,y-138,6,7),i%2?'#c9503c':'#5f9a4e');F(c,rr(x+66+i*13,y-125,10,8),'#efe0b8')}
  for(let i=0;i<8;i++)S(c,rr(x-140+i*14,y-94,12,20),i<4?'#d9d3cc':'#c2596b',2.4,c=>F(c,rr(x-140+i*14,y-88,12,8),i<4?'#4f7fa8':'#efe6d8'));for(let i=0;i<4;i++){S(c,rr(x-20+i*24,y-98,20,24),'#c99a62',2.4);F(c,rr(x-12+i*24,y-98,4,24),'#a87b48')}for(let i=0;i<4;i++)S(c,el(x+90+i*15,y-82,7,8),i%2?'#d98a4a':'#e9c25a',2);
  // saset renteng berderet di muka
  for(const[u,n,K_]of[[-134,6,['#c9503c','#e0a62f']],[-118,5,['#5f9a4e','#e9e2d3']],[-102,6,['#4f7fa8','#e9e2d3']],[-86,4,['#d9783c','#efd58a']],[84,5,['#8a6fb0','#e9e2d3']],[100,6,['#c2596b','#efd58a']],[116,4,['#5f9a4e','#efd58a']],[132,6,['#4f7fa8','#c9503c']]])renteng(c,x+u,y-160,n,K_);
  // etalase kaca dan meja kayu
  S(c,rr(x-152,y-52,150,46),'#b9b3b0',3);F(c,rr(x-146,y-48,138,36),'#a9c9cf');F(c,rr(x-146,y-31,138,3),'#e4eef0');for(const[i,f]of[[0,'pisang'],[1,'pisang'],[2,'klepon'],[3,'telur'],[4,'telur']]){c.save();c.translate(x-130+i*27,y-38+(i%2)*17);c.scale(.23,.23);FOOD[f].g(c);c.restore()}F(c,P(`M${x-140},${y-12}L${x-112},${y-48}h12L${x-128},${y-12}Z`),'rgba(255,255,255,.4)');
  S(c,rr(x,y-50,152,8),'#8a5a3a',3);S(c,rr(x+4,y-42,144,34),'#a8764c',3,c=>{for(let i=0;i<8;i++)L(c,P(`M${x+4+i*18},${y-42}v36`),'rgba(70,30,24,.3)',2)});
  for(const[u,k,l]of[[16,'#e9c25a','#c9503c'],[40,'#c98a5a','#4f7fa8'],[64,'#efe0b8','#5f9a4e']]){S(c,rr(x+u-10,y-74,20,24,3),'#cfdfe0',2.4);F(c,rr(x+u-8,y-66,16,14),k);S(c,rr(x+u-11,y-79,22,7),l,2)}
  c.save();c.translate(x+122,y-48);c.scale(.5,.5);ITEM.kerupuk.g(c);c.restore();
  // atap seng, terpal, dan papan tulisan tangan
  for(const u of[-164,158])S(c,rr(x+u-5,y-196,11,190),'#8a5a3a',3);
  S(c,P(`M${x-196},${y-178}L${x-166},${y-226}L${x+170},${y-220}L${x+198},${y-176}Z`),'#a3a6ad',6,c=>{for(let i=-12;i<13;i++)L(c,P(`M${x+i*14},${y-228}L${x+i*16.6|0},${y-172}`),i%2?'#878a94':'#bcbfc4',3);F(c,el(x+110,y-196,34,11),'rgba(152,82,46,.5)');F(c,el(x-140,y-184,28,8),'rgba(152,82,46,.45)')});
  S(c,P(`M${x-192},${y-180}H${x+194}L${x+206},${y-150}q-16,8 -34,1t-38,2t-40,-3t-44,4t-40,-3t-44,3t-42,-4t-42,3t-36,-2l-20,2Z`),'#3f6f9a',5,c=>{for(let i=0;i<13;i++)L(c,P(`M${x-190+i*32},${y-180}l${(i-6)*1.4|0},36`),'rgba(20,30,60,.22)',3);F(c,rr(x+34,y-178,38,24),'rgba(210,190,160,.8)')});
  for(const u of[-96,96])S(c,rr(x+u-4,y-236,8,40),'#7d5a42',2);c.save();c.translate(x-6,y-245);c.rotate(-.018);plang(c,0,0,'Toko Mang Udin',{k:'#dfc79a',h:'#cf4536',s:'#8f3a2c',d:.085,j:'timbul',sz:32.5,w:294,t:66,n:3,gy:.07,kv:0,br:[{t:'SEMBAKO  •  PULSA  •  ES BATU',sz:12.5,f:'800 12.5px Fredoka,sans-serif',k:'#2f4f68',sh:0}]});c.restore();
  // papan peringatan ngutang
  c.save();c.translate(x-104,y-66);c.rotate(-.03);F(c,rr(-37,-12,76,30),'rgba(40,16,34,.25)');S(c,rr(-38,-14,76,29),'#e2c592',2);for(const[a,b]of[[-38,.05],[33,-.05]])F(c,rr(a,-16,7,5),'rgba(236,214,150,.9)');hurufB(c,0,0,[{t:'HARI INI BAYAR',sz:8.6,y:-2.5,f:'800 8.6px Fredoka,sans-serif'},{t:'BESOK NGUTANG',sz:8.6,y:8,f:'800 8.6px Fredoka,sans-serif'}],80,34,'sablon','#3a1a33','#e2c592',{gy:.05,id:'ut'});c.restore();
  // di depan: beras, gas, galon, bangku panjang
  gasM(c,x-196,y+6,.98);gasM(c,x-166,y+10,.98);S(c,P(`M${x-140},${y+10}q-7,-22 2,-38q15,-7 30,0q8,18 2,38Z`),'#e4dccb',4);F(c,el(x-123,y-29,15,5),'#fbf7ea');hurufB(c,x-123,y-10,[{t:'BERAS',sz:10,y:3,f:'800 10px Fredoka,sans-serif'}],44,18,'sablon','#33668f','#e4dccb',{gy:.08,id:'br',al:g=>{for(let i=0;i<14;i++)L(g,P(`M${i*4},0v18`),'rgba(228,220,203,.5)',1)}});galonA(c,x+192,y+8,.96);galonA(c,x+222,y+10,.96);
  jatuhB(c,x+78,y+14,120,34);for(const u of[28,38,118,128]){tapak(c,x+u,y+14,10);S(c,rr(x+u-3,y-14,6,28),'#7d5236',2)}S(c,rr(x+16,y-20,126,9),'#b8865a',3);S(c,rr(x+28,y-31,9,11),'#8a5a3a',2);S(c,rr(x+42,y-28,10,8,2),'#f4efe4',1.6)}

// ---------- pagar ----------
// pagar besi sekolah, tiangnya tembok
const pagarB=(c,x0,x1,y,h=56,k='#4f8a5e')=>{if(UB_&&(x1<UB_[0]-60||x0>UB_[1]+20))return;c.save();c.globalAlpha*=.15;F(c,P(`M${x0},${y}H${x1}l14,6H${x0+14}Z`),INK);c.restore();for(let u=x0+16;u<x1-6;u+=10)L(c,P(`M${u|0},${y-3}V${y-h+(u/10|0)%2*5}`),k,2.8);for(const v of[y-12,y-h+12])S(c,rr(x0,v,x1-x0,4),k,2);for(const u of[x0,x1]){tapak(c,u,y+2,26);S(c,rr(u-9,y-h-8,18,h+10),'#e4d8c0',4);S(c,rr(u-12,y-h-14,24,8),'#c9503c',3);kusam(c,u-9,y-h-8,18,h+10,u,{t:0,r:0})}};
// pagar bambu anyaman silang
const pagarA=(c,x0,x1,y,h=46)=>{if(UB_&&(x1<UB_[0]-40||x0>UB_[1]+20))return;c.save();c.globalAlpha*=.14;F(c,P(`M${x0},${y}H${x1}l12,5H${x0+12}Z`),INK);c.restore();for(let u=x0;u<x1-8;u+=17){L(c,P(`M${u|0},${y}l${h*.62|0},${-h}`),'#b8935a',4);L(c,P(`M${u+h*.62|0},${y}l${-h*.62|0},${-h}`),'#a07c48',4)}for(const v of[y-h+4,y-10])S(c,rr(x0-4,v,x1-x0+h*.4,5),'#c9a468',2);for(let u=x0;u<=x1+4;u+=(x1-x0)/2)S(c,rr(u-4,y-h-8,8,h+10,2),'#8f6c3e',2)};

// ---------- jalan cor ----------
// dicor bertahap, jadi warnanya belang tiap petak. Ada tambalan, retak, dan bekas cat tujuhbelasan
const CAT=[];
function jalanC(c,W,y0,y1,x0=0){const h=y1-y0,mr=-Math.round(h*.13);F(c,rr(x0,y0,W-x0,h),'#c3b8ab');let x=x0-60,i=0;
  while(x<W+80){const l=250+acakT(7,i)*150|0;if(lht(x+l/2,l)){const z=acakT(11,i);F(c,P(`M${x},${y0}H${x+l}L${x+l+mr},${y1}H${x+mr}Z`),z<.3?'#bdb1a4':z<.62?'#c9beb1':'#c4b8a9');
     for(let j=0;j<26;j++){const a=x+acakT(i,j)*l+mr*.5|0,b=y0+6+acakT(i,j+40)*(h-10)|0;F(c,el(a,b,1.4+acakT(i,j+80)*2.4,1.1),j%3?'rgba(90,74,80,.24)':'rgba(255,250,240,.4)')}
     if(z>.66){const a=x+l*.36|0,b=y0+h*(.24+acakT(i,90)*.36)|0,p=44+acakT(i,91)*34,n=11;let d='',e='';for(let j=0;j<n;j++){const t=j/n*TAU,r=.78+acakT(i,j+93)*.42;d+=(j?'L':'M')+`${a+cos(t)*p*r+sin(t)*mr*.4|0},${b+sin(t)*p*.34*r|0}`;e+=(j?'L':'M')+`${a+3+cos(t)*p*r*.82|0},${b+1+sin(t)*p*.28*r|0}`}F(c,P(d+'Z'),'#a39a97');F(c,P(e+'Z'),'#989090');for(let j=0;j<9;j++)F(c,el(a+(acakT(i,j+110)-.5)*p*1.3,b+(acakT(i,j+120)-.5)*p*.4,1.5,1),'rgba(230,222,214,.5)')}
     if(z<.45){const a=x+l*.62|0;const r=j=>acakT(i,j+130)*18-9|0;L(c,P(`M${a},${y0+4+(z>.2?0:h*.4|0)}l${8+r(1)},${16+r(2)*.5|0}l${-10+r(3)},${14+r(4)*.5|0}l${12+r(5)},${20+r(6)*.6|0}l${-6+r(7)},12M${a+8+r(1)},${y0+30+(z>.2?0:h*.4|0)}l${16+r(8)},9l9,${r(9)*.4|0}`),'rgba(84,66,74,.42)',2)}
     L(c,P(`M${x+2},${y0}L${x+mr+2},${y1}`),'rgba(255,250,240,.35)',2.4);L(c,P(`M${x},${y0}L${x+mr},${y1}`),'#93878a',3);if(z>.3)liar(c,x+mr*.12|0,y0+22,.8);if(z>.5)liar(c,x+mr*.72|0,y0+h*.7|0,.9)}
    x+=l;i++}
  for(const v of[.3,.64])F(c,rr(x0,y0+h*v,W-x0,h*.11),'rgba(255,250,240,.12)');F(c,rr(x0,y0,W-x0,7),'rgba(70,60,56,.16)');
  // lapangan bulu tangkis dadakan dan engklek
  const cat=(x,y,f)=>{if(!lht(x,260))return;c.save();c.translate(x,y);c.transform(1,0,mr/h,1,0,0);f(c);c.restore()};
  cat(1745,y0+16,c=>{const k='rgba(250,246,236,.72)';for(const v of[0,14,100,114])L(c,P(`M-170,${v}H170`),k,3.4);for(const u of[-170,-148,-52,0,52,148,170])L(c,P(`M${u},0V114`),k,abs(u)<1?2.4:3.4);L(c,P('M-52,57H-170M52,57H170'),k,3.4)});
  cat(3010,y0+34,c=>{const k='rgba(250,240,220,.85)';for(const[a,b]of[[0,0],[34,0],[68,-17],[68,17],[102,0],[136,-17],[136,17]])L(c,rr(a,b+16,34,34),k,2.6);L(c,P('M170,16A24,34 0 0 1 170,50'),k,2.6);c.fillStyle=k;c.font='800 19px Fredoka,sans-serif';c.textAlign='center';[[17,40,1],[51,40,2],[85,23,3],[85,57,4],[119,40,5],[153,23,6],[153,57,7]].forEach(([a,b,n])=>c.fillText(n,a,b))});
  for(const[a,b]of[[2360,.62],[5230,.44]])if(lht(a,40)){F(c,el(a,y0+h*b,26,10),'#7d7377');F(c,el(a,y0+h*b-1.5,23,8),'#948a8c');for(let j=-2;j<3;j++)L(c,P(`M${a+j*7-4},${y0+h*b-4|0}l7,6`),'#7d7377',2)}
  for(const[a,b,r]of[[1130,.86,46],[3560,.8,54],[6120,.88,40]])if(lht(a,90)){F(c,el(a,y0+h*b,r,r*.2),'#a39aa0');F(c,el(a-3,y0+h*b+1,r*.86,r*.15),'#a9c6d4');L(c,P(`M${a-r*.5|0},${y0+h*b-1|0}h${r*.5|0}`),'rgba(255,255,255,.7)',2)}}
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
// jemuran bambu di samping rumah
const jemurB=(c,x,y,w=110)=>{if(!lht(x,w))return;for(const s of[-1,1]){jatuhB(c,x+s*w/2,y,8,118,.13);tapak(c,x+s*w/2,y,16);L(c,P(`M${x+s*w/2-9|0},${y}L${x+s*w/2+4|0},${y-122}M${x+s*w/2+9|0},${y}L${x+s*w/2-4|0},${y-122}`),'#a07c48',4)}S(c,rr(x-w/2-10,y-116,w+20,5),'#c9a468',2);
  const n=Math.floor(w/27);for(let i=0;i<n;i++){const u=x-w/2+10+i*(w-10)/n|0,z=(i+(x|0))%4,k=['#b8606c','#e9e2d3','#4f7fa8','#d9a544'][z],h=y-113;if(z===1)S(c,P(`M${u},${h}h21l5,10l-6,4l-2,-3v28h-15v-28l-2,3l-6,-4Z`),k,3);else if(z===2)S(c,P(`M${u},${h}h22l1,42h-9l-3,-22l-3,22h-9Z`),k,3);else S(c,P(`M${u-1},${h}h24v${z?46:36}q-12,5 -24,0Z`),k,3,z?c=>{for(let e=0;e<3;e++)F(c,rr(u+2+e*8,h,3,50),'rgba(255,255,255,.35)')}:0);for(const e of[3,18])F(c,rr(u+e,h-5,3,8),'#e9dcc0')}};
const toren=(c,x,y,s=1)=>{if(!lht(x,90*s))return;c.save();c.translate(x,y);c.scale(s,s);for(const u of[-26,26])S(c,rr(u-4,-190,8,192,2),'#8a8496',3);L(c,P('M-26,-20L26,-90M26,-20L-26,-90M-26,-100L26,-170M26,-100L-26,-170'),'#8a8496',4);S(c,rr(-38,-198,76,9,2),'#6b6577',3);S(c,P('M-32,-198V-256Q-32,-262 -26,-264L-12,-272H12L26,-264Q32,-262 32,-256V-198Z'),'#f08a2c',6);for(const v of[-212,-228,-244])L(c,P(`M-31,${v}H31`),'rgba(120,50,10,.28)',3);S(c,rr(-11,-278,22,8,3),'#d9701c',2);L(c,P('M34,-206H44V-120'),'#b9c3d2',4);c.restore()};
// tiang listrik beton: lampu jalan, meteran, dan tempelan sedot WC
function tiangL(c,x,y,j=0){if(!lht(x,90))return;jatuhB(c,x,y,14,330,.15);tapak(c,x,y,30);S(c,P(`M${x-8},${y+2}L${x-5},${y-338}H${x+5}L${x+8},${y+2}Z`),'#b9b3bd',4);for(let i=0;i<5;i++)F(c,rr(x-3,y-60-i*52,6,20,3),'rgba(80,66,92,.3)');S(c,rr(x-26,y-330,52,8,2),'#7a7288',2.5);for(const u of[-20,0,20]){S(c,rr(x+u-3,y-340,6,11,2),'#e8f0f4',2)}
  L(c,P(`M${x+4},${y-190}Q${x+8},${y-208} ${x+24},${y-207}`),'#6b6577',5);S(c,P(`M${x+16},${y-204}Q${x+30},${y-218} ${x+46},${y-204}Z`),'#6b6577',3);F(c,el(x+31,y-202,10,6),'#ffe7a0');JENDELA.push([x+15,y-222,32,40]);
  const T_=[['SEDOT WC','#ffd23f'],['LES GITAR','#8fd0f0'],['TERIMA KOS','#ff9cb2'],['BADUT ULTAH','#b6e08a']],[t,k]=T_[j%4];c.save();c.translate(x,y-108);c.rotate(j%2?.05:-.06);S(c,rr(-17,-19,34,38,1),k,2);c.fillStyle='#4b2136';c.font='800 9px Fredoka,sans-serif';c.textAlign='center';t.split(' ').forEach((w,i)=>c.fillText(w,0,-5+i*10));F(c,rr(-11,10,22,3),'rgba(75,33,54,.5)');c.restore()}
// kabel antar tiang: tiga helai, melorot, kadang ada burung dan layangan nyangkut
const kabel=(c,A_,y,o={})=>{for(let i=0;i+1<A_.length;i++){const a=A_[i],b=A_[i+1];if(UB_&&(b<UB_[0]||a>UB_[1]))continue;const m=(a+b)/2,t=Math.min(56,(b-a)*.055);for(const[d,e,g]of[[-20,0,1],[0,2,1.14],[20,0,.9]])L(c,P(`M${a+d|0},${y+e}Q${m|0},${y+t*2*g|0} ${b+d|0},${y+e}`),'#5d4c6c',2.4);
  const di=u=>[lerp(lerp(a,m,u),lerp(m,b,u),u),lerp(lerp(y,y+t*2,u),lerp(y+t*2,y,u),u)];if(o.b)for(const u of[.3,.345,.7]){const[p,q]=di(u+i*.03);if(!lht(p,20))continue;S(c,P(`M${p-9|0},${q-3|0}q2,-11 11,-11q8,0 9,5l5,2l-5,2q-2,7 -10,7Z`),i%2?'#7a5a4c':'#5a4a5c',2);F(c,el(p+7,q-10,1.5),'#fff')}if(o.l===i){const[p,q]=di(.52);c.save();c.translate(p,q+10);c.rotate(.5);layang(c,.62);c.restore();L(c,P(`M${p|0},${q+26|0}q12,18 -4,34t6,26`),'#fff3ea',1.8)}}};
// selokan depan rumah, dengan jembatan beton di tiap pintu
function selokan(c,W,y,J,x0=0){F(c,rr(x0,y,W-x0,20),'#5d6b78');F(c,rr(x0,y,W-x0,5),'rgba(40,24,50,.4)');F(c,rr(x0,y+9,W-x0,9),'#7fa8a6');for(let i=0;i<(W-x0)/70;i++){const x=x0+i*70+(i*37)%50;if(lht(x,40))L(c,P(`M${x},${y+12+i%3*2}h${16+i%4*7}`),'rgba(255,255,255,.4)',2)}
  for(const v of[y-6,y+18]){S(c,rr(x0-9,v,W-x0+9,8,1),v<y?'#ddd2c8':'#efe4d8',3);for(let x=x0;x<W;x+=120)if(lht(x,10))F(c,rr(x,v+1,2,6),'rgba(80,60,80,.28)')}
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
const wajibL=(c,x,y)=>{if(!lht(x,70))return;jatuhB(c,x,y,72,96);for(const u of[-24,24]){tapak(c,x+u,y,14);S(c,rr(x+u-3,y-56,6,58,1),'#8a5430',2.5)}platK(c,x-43,y-102,86,56,'#f4efdf',5);F(c,rr(x-38,y-97,76,15,2),'#3f6fb8');const f_='800 10px Fredoka,sans-serif';hurufB(c,x,y-74,[{t:'RT 05 RW 02',sz:10,y:-12,f:f_}],86,56,'enamel','#ffffff','#3f6fb8',{id:'wl'});hurufB(c,x,y-74,[{t:'TAMU 1x24 JAM',sz:9,y:5,f:'800 9px Fredoka,sans-serif'},{t:'WAJIB LAPOR',sz:9,y:17,f:'800 9px Fredoka,sans-serif'}],86,56,'enamel','#4b2136','#f4efdf',{id:'wm'});for(const a of[-36,36])baut(c,x+a,y-54,'#8d8691',1.8)};
const rambu=(c,x,y,T_,k='#ffd23f')=>{if(!lht(x,70))return;jatuhB(c,x,y,10,120);tapak(c,x,y,18);S(c,rr(x-4,y-74,8,76,2),'#8a5430',3);c.save();c.translate(x,y-96);c.rotate(-.05);plang(c,0,0,T_[0],{k,h:'#4b2136',j:'ukir',sz:15.5,w:112,t:50,rg:0,br:T_.slice(1).map(t=>({t,sz:15.5,j:'ukir'}))});c.restore()};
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
const KWH=[751,248];
function jauh(c,W){const f=W/2000;c.save();c.scale(f,1);c.translate(760,474);c.scale(.78,.72);c.translate(-760,-474);
  S(c,P('M200,474Q540,270 668,168Q690,150 708,158Q730,176 752,170Q776,178 800,158Q818,150 838,168Q980,280 1380,474Z'),'#a3bfd6',26);
  F(c,P('M676,164Q690,150 708,158Q730,176 752,170Q776,178 800,158Q818,150 830,162Q792,190 752,184Q712,190 676,164Z'),'#86a5c4');
  for(const d of['M700,176Q660,250 560,330T420,440','M728,184Q716,270 660,350T600,460','M764,186Q782,270 812,350T850,460','M802,176Q860,250 940,320T1130,440','M748,186Q744,260 740,330'])L(c,P(d),'rgba(74,108,150,.15)',11);
  for(const d of['M686,180Q640,240 560,300','M740,190Q726,270 700,330','M786,186Q820,260 860,310'])L(c,P(d),'rgba(255,255,255,.2)',7);
  F(c,P('M200,474Q420,350 520,372T760,392T1010,360T1380,474Z'),'rgba(104,164,150,.4)');for(const[a,b,r]of[[470,372,120],[610,384,150],[900,366,140],[1040,386,120]])F(c,el(a,b,r,15),'rgba(240,247,250,.42)');c.restore();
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

// ---------- untuk layar judul ----------
// kardus bekas tempat piaraan ditemukan, sekarang jadi singgasananya. Dilihat agak dari kanan atas, jadi sisi kanannya kelihatan.
// Bibir: A depan kiri (-98,-90), B depan kanan (72,-90), C belakang kanan (104,-122), D belakang kiri (-62,-122)
// tebal kardus: dua lembar kertas dengan gelombang di tengahnya. p0 ke p1 = garis bibirnya, (dx,dy) = arah tebal
const tebalK=(c,x0,y0,x1,y1,dx,dy)=>{F(c,pg(x0,y0,x1,y1,x1+dx,y1+dy,x0+dx,y0+dy),'#b98a52');const n=Math.max(4,Math.round(Math.hypot(x1-x0,y1-y0)/5)),t=(u,v)=>`${(x0+(x1-x0)*u+dx*v).toFixed(1)},${(y0+(y1-y0)*u+dy*v).toFixed(1)}`;let d='M'+t(0,.8);for(let i=0;i<n;i++)d+=`Q${t((i+.25)/n,.1)} ${t((i+.5)/n,.5)}Q${t((i+.75)/n,.95)} ${t((i+1)/n,.5)}`;L(c,P(d),'#8a5d30',1);L(c,pathG(x0+dx,y0+dy,x1+dx,y1+dy),'#8a5d30',1.3);L(c,pathG(x0,y0,x1,y1),'#f2d9ab',1.7)};
const pathG=(a,b,d,e)=>{const p=new Path2D();p.moveTo(a,b);p.lineTo(d,e);return p};
// satu lembar kardus: warna, garis gelombang tipis searah serat, dan lipatan di engselnya
const lembarK=(c,q,k,f)=>{F(c,q,k);c.save();c.clip(q);f&&f(c);c.restore()};
const seratKd=(c,x0,x1,y0,y1,mr=0,a=.075,g=6.4)=>{for(let x=x0;x<x1;x+=g)F(c,P(`M${x|0},${y0}h1.4L${(x+1.4+mr)|0},${y1}h-1.4Z`),`rgba(104,62,30,${a})`)};
// serat lidah samping: garisnya jalan dari lipatan (a-b) ke ujung (d-e), melengkung ikut lidahnya. k0, k1 = lengkung sisi dekat dan sisi jauh, m = lengkung ujungnya
const seratLd=(c,[a,b,k0,k1,d,m,e],n,w)=>{const l=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u],q=new Path2D();for(let i=1;i<n;i++){const u=i/n,h=l(a,b,u),k=l(k0,k1,u),z=l(l(d,m,u),l(m,e,u),u);q.moveTo(...h);q.quadraticCurveTo(...k,...z)}L(c,q,w,1.3)};
// tepi yang sejajar seratnya: cuma lapisan kertas, tanpa gelombang
const tepiK=(c,q0,dx,dy)=>{const w=Math.hypot(dx,dy);c.save();c.lineCap='butt';c.translate(dx/2,dy/2);for(const[k,z]of[['#8a5d30',w+1.2],['#b98a52',w-1.2]]){c.strokeStyle=k;c.lineWidth=z;c.stroke(q0)}c.restore();L(c,q0,'#f2d9ab',1.7)};
// belakang: lidah belakang, dalamnya kotak, lidah kiri
const kardusB=(c,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);
  lembarK(c,P('M-63,-121L-74,-157Q18,-163 116,-155L105,-121Z'),'#d9b27a',c=>{seratKd(c,-80,122,-166,-118,4);F(c,P('M-90,-138H130V-116H-90Z'),'rgba(110,66,34,.16)');F(c,P('M60,-170H124V-110H72Z'),'rgba(110,66,34,.1)');F(c,P('M14,-170H44L42,-150l-6,-5l-6,6l-7,-6l-6,5Z'),'rgba(246,230,190,.7)')});tebalK(c,-74,-157,116,-155,-.6,-4.6);
  F(c,pg(-98,-90,-62,-122,104,-122,72,-90),'#4f3521');F(c,pg(-62,-122,104,-122,99,-100,-58,-100),'#80593a');F(c,pg(-98,-90,-62,-122,-58,-100,-78,-90),'#6b482c');F(c,pg(104,-122,72,-90,84,-90,99,-104),'#8f6844');F(c,pg(-62,-122,104,-122,104,-117,-62,-117),'rgba(40,20,14,.28)');
  lembarK(c,P('M-98,-90L-62,-122Q-90,-122 -117,-115Q-136,-98 -148,-75Q-122,-86 -98,-90Z'),'#e6c18b',c=>{seratLd(c,[[-98,-90],[-62,-122],[-122,-86],[-90,-122],[-148,-75],[-136,-98],[-117,-115]],8,'rgba(120,74,36,.17)');F(c,P('M-98,-90L-62,-122H-74L-112,-86Z'),'rgba(110,66,34,.2)');F(c,P('M-117,-115Q-136,-98 -148,-75L-138,-79Q-128,-98 -110,-114Z'),'rgba(255,244,214,.55)')});
  tepiK(c,P('M-148,-75Q-122,-86 -98,-90'),1,4.6);c.restore()};
// depan: muka, sisi kanan, lidah kanan, lidah depan. kn = 1: ada kain perca nyampir di bibirnya
const kardusD=(c,x,y,s,kn,tt)=>{c.save();c.translate(x,y);c.scale(s,s);
  // sisi kanan, kena bayangan
  lembarK(c,P('M72,-90L104,-122L98,-24L69,3Z'),'#a97a48',c=>{for(let i=0;i<7;i++)L(c,pathG(74+i*5,-92-i*5,71+i*4.6,2-i*4.4),'rgba(74,40,22,.13)',1.4);F(c,P('M66,-96L110,-126V-74L70,-40Z'),'rgba(64,32,26,.3)');F(c,P('M64,-14L102,-40V-10L66,12Z'),'rgba(64,40,34,.24)')});
  // muka depan
  lembarK(c,P('M-98,-90H72L69,3Q20,6 -30,4T-92,2Z'),'#cda168',c=>{F(c,rr(-104,-92,180,100),G(c,-60,-92,30,8,'rgba(255,238,200,.32)','rgba(255,238,200,0)','rgba(96,52,30,.2)'));seratKd(c,-100,74,-92,8,2);
    // lakban bening di tengah
    F(c,P('M-28,-92H4L4,8H-27Z'),'rgba(240,216,164,.6)');F(c,P('M-22,-92h5v100h-5Z'),'rgba(255,255,255,.26)');L(c,P('M-28,-92L-27,8M4,-92V8'),'rgba(150,104,56,.34)',1.2);
    // bekas basah di kaki kardus, penyok, dan sudut yang sobek
    F(c,P('M-100,-13Q-74,-22 -50,-12T-6,-14T34,-19T76,-10V10H-100Z'),'rgba(88,50,34,.24)');F(c,P('M-100,-5Q-60,-11 -24,-4T30,-7T76,-3V10H-100Z'),'rgba(88,50,34,.22)');L(c,P('M-84,-40l9,6l-4,8M58,-34l-8,7l3,8'),'rgba(96,58,30,.4)',1.6);
    F(c,P('M-104,-92H78V-44Q-10,-34 -108,-46Z'),'rgba(78,38,32,.3)')});
  F(c,P('M-92,2l13,-1l-6,-9l-8,3Z'),'#e2c28f');L(c,pathG(72,-90,69,3),'rgba(255,236,196,.6)',1.8);
  // cap pabrik: gelas, payung, panah. Tintanya tipis dan pudar
  c.save();c.globalAlpha*=.72;const T_='#a8412f';F(c,P('M-80,-38h17l-2.4,12q-.8,4 -4.4,4.6v7h5v3h-14v-3h5.4v-7q-3.6,-.6 -4.4,-4.6Z'),T_);F(c,P('M-52,-24q1,-13 12,-14q10,1 11,14q-3,-3 -5.4,0q-2.8,-3 -5.6,0q-3,-3 -6,0q-3,-3 -6,0Z'),T_);L(c,P('M-40.5,-24v11q0,3.4 -3.6,3.4'),T_,2.2);L(c,P('M26,-10V-34M18,-26L26,-35L34,-26M48,-10V-34M40,-26L48,-35L56,-26M16,-5H58'),T_,3.4);c.restore();for(let i=1;i<26;i++)F(c,rr(-96+i*6.4,-40,1.2,36),'rgba(205,161,104,.3)');
  // tt: masih tertutup. Dua lidahnya ketemu di tengah, dilakban seadanya, dan sedikit menganga
  if(tt){const n=(tt-1)*7;lembarK(c,P(`M-62,-122H104L88,${-106-n|0}H-80Z`),'#d9b27a',c=>seratKd(c,-84,106,-124,-104,4));lembarK(c,P(`M-98,-90H72L89,${-107-n|0}H-81Z`),'#e6c18b',c=>{seratKd(c,-100,92,-112,-88,-4,.07);F(c,P(`M-98,-90H72L75,-94H-94Z`),'rgba(255,246,220,.5)')});L(c,P(`M-80,${-106-n|0}H88`),'#7a4c28',2.6);F(c,P(`M-28,-88L-6,${-124}H26L4,-88Z`),'rgba(246,230,190,.66)');L(c,P('M-28,-88L-6,-124M4,-88L26,-124'),'rgba(150,104,56,.3)',1.2);L(c,pathG(-98,-90,72,-90),'#f6e2b8',2.2);c.restore();return}
  // lidah kanan, terkulai menutupi sisi samping
  lembarK(c,P('M72,-90L104,-122Q122,-110 137,-90Q121,-74 102,-55Q90,-76 72,-90Z'),'#d3a66c',c=>{seratLd(c,[[72,-90],[104,-122],[90,-76],[122,-110],[102,-55],[121,-74],[137,-90]],8,'rgba(104,60,30,.18)');F(c,P('M72,-90L104,-122L113,-117L80,-83Z'),'rgba(110,66,34,.18)');F(c,P('M137,-90Q121,-74 102,-55L99,-61Q117,-78 131,-95Z'),'rgba(255,240,206,.45)')});tepiK(c,P('M72,-90Q90,-76 102,-55'),-2.4,3.2);tebalK(c,102,-55,137,-90,1.6,4.6);
  // lidah depan, terlipat ke bawah
  lembarK(c,P('M-99,-91H73L78,-54Q-10,-43 -106,-55Z'),'#e2bd86',c=>{F(c,rr(-110,-94,200,54),G(c,0,-92,0,-46,'rgba(255,246,220,.45)','rgba(255,246,220,0)'));seratKd(c,-106,80,-94,-40,2,.07);F(c,P('M-27,-96H4L5,-60l-5,6l-6,-5l-7,7l-6,-6l-5,5l-4,-6Z'),'rgba(248,232,192,.78)');F(c,P('M48,-96H84V-40H58Z'),'rgba(110,64,40,.1)');F(c,P('M-104,-62Q-80,-68 -66,-52H-110Z'),'rgba(110,64,40,.12)')});
  {let d='M-106,-55Q-10,-43 78,-54L78,-49Q-10,-37.5 -106,-50Z';F(c,P(d),'#b98a52');let w='M-106,-52';for(let i=0;i<46;i++){const u=i/46,X_=u=>-106+184*u,Y_=u=>-55+(1-(u*2-1)**2)*6.1+u*1;w+=`Q${X_(u+.25/46).toFixed(1)},${(Y_(u)+.6).toFixed(1)} ${X_(u+.5/46).toFixed(1)},${(Y_(u)+2.6).toFixed(1)}Q${X_(u+.75/46).toFixed(1)},${(Y_(u)+4.8).toFixed(1)} ${X_(u+1/46).toFixed(1)},${(Y_(u)+2.6).toFixed(1)}`}L(c,P(w),'#8a5d30',1);L(c,P('M-106,-55Q-10,-43 78,-54'),'#f2d9ab',1.7)}
  L(c,pathG(-99,-91,73,-91),'#f6e2b8',2.2);
  if(kn)kainK(c);c.restore()};
// kain perca kotak-kotak, alas tidurnya, nyampir keluar dari bibir kardus
const kainK=c=>{const q=P('M-86,-95Q-60,-99 -36,-95L-33,-66Q-38,-60 -44,-64T-56,-62T-68,-65T-80,-61L-89,-67Z');c.save();c.globalAlpha*=.22;c.translate(3,4);F(c,q,'#3a1a33');c.restore();lembarK(c,q,'#5f93b8',c=>{for(let i=0;i<5;i++)F(c,P(`M${-86+i*13},-102h6l-3,46h-6Z`),'rgba(255,250,238,.75)');for(const v of[-90,-78,-67])F(c,P(`M-92,${v}q30,-3 62,0v5q-32,-3 -62,0Z`),'rgba(255,250,238,.5)');F(c,P('M-92,-100H-30V-92Q-60,-97 -92,-91Z'),'rgba(255,255,255,.35)');F(c,P('M-42,-100H-28V-56H-40Z'),'rgba(40,40,80,.16)')});L(c,P('M-70,-84l5,4M-65,-84l-5,4'),'#e2577a',2)};
// piaraan di dalam kardus: buntutnya terlipat di dalam (tidak digambar) dan yang di bawah bibir depan ketutup, jadi tidak ada yang tembus.
// Kuping lebar boleh nangkring di atas lidahnya
// tepi kardus yang kena hujan dari atas: bibir depan (bukan di depan mukanya), dua lidah samping, ujung lidah belakang
const TEPIK=[[-95,-91,-58,-91],[38,-91,70,-91],[-142,-77,-104,-102],[78,-90,128,-91],[-72,-159,-58,-160],[78,-158,113,-157]];
const isiKd=(c,x,y,s,f,kn,dlm)=>{kardusB(c,x,y,s);c.save();c.beginPath();c.rect(x-900,y-1400,1800,1400-88*s);c.clip();me.tbn=1;try{f()}finally{me.tbn=0}c.restore();kardusD(c,x,y,s,kn);if(HJ>.02&&!dlm){c.save();c.translate(x,y);c.scale(s,s);percik(c,TEPIK,9);c.restore()}};
// sapu lidi yang sedang dipakai
const sapuA=(c,x,y,s,a)=>{c.save();c.translate(x,y);c.scale(s,s);c.rotate(a);L(c,P('M0,-96V-6'),'#a8773f',5);for(let i=-5;i<6;i++)L(c,P(`M${i*.8|0},-8Q${i*3},22 ${i*5+6},54`),i%2?'#8f7a45':'#a58f58',2.4);S(c,rr(-7,-12,14,8),'#c0463c',2);c.restore()};
// gerobak bakso sangat dekat ke kamera, terpotong tepi layar
const depanK=(c,x,y,s,f)=>{c.save();c.translate(x,y);c.scale(s*f,s);RATA=1;try{talasT(c,0,0,1);serai(c,34,6,.9);talasT(c,-34,10,.8)}finally{RATA=0}c.restore()};
