// ===================================================================
// GUBUK: rumah awal yang kecil, kosong, dan kumuh, plus sampah yang bisa dibersihkan
// rl = tingkat rumah: 0 gubuk, 1 rumah petak, 2 rumah layak
// ===================================================================
const LBR=[900,1240,1600],MUATR=[8,20,60],JD3=[470,1130];
const RUMAHN=['Gubuk bocor','Rumah petak','Rumah layak'];
const ruangRL=rl=>{const W=LBR[rl];return{W,jd:[[450],[420,820],JD3][rl],pt:[[rl?130:112,'Halaman'],[W-(rl?130:112),'Kampung']]}};
DINDING.lapuk={n:'Gedek lapuk',p:0,g:(c,W)=>{F(c,rr(0,0,W,600),'#a98f6b');for(let y=0,j=0;y<600;y+=26,j++)for(let x=-52+(j%4)*26;x<W;x+=104){const n=(j*7+(x/26|0)*5)%9;if(n===4&&j%3===1)continue;F(c,rr(x+(n%3)-1,y+2,76-(n%4)*5,21,3),['#b89c74','#9c8260','#c0a57d'][n%3]);F(c,rr(x+4,y+4,60,3,1),'rgba(255,245,215,.16)')}
  for(const[x,y,a,b]of[[W*.2,170,34,22],[W*.73,330,26,30],[W*.3,470,38,20]]){F(c,P(`M${x-a|0},${y|0}l${a*.5|0},${-b|0}l${a|0},${b*.3|0}l${a*.4|0},${b|0}l${-a|0},${b*.6|0}Z`),'#4a3a33');L(c,P(`M${x-a|0},${y|0}l-12,6M${x+a|0},${y+4|0}l14,-4`),'#7d6448',4)}
  for(let i=0;i<14;i++)F(c,el((i*157)%W,592-(i*13)%26,30+i%4*9,12),'rgba(92,120,62,.4)');F(c,rr(0,0,W,600),G(c,0,0,0,600,'rgba(40,25,30,.3)','rgba(40,25,30,.02)','rgba(40,25,30,.24)'))}};
LANTAI.tanah={n:'Lantai tanah',p:0,g:(c,W)=>{F(c,rr(0,600,W,300),G(c,0,600,0,900,'#8a6848','#a8825a'));for(let i=0;i<W/14;i++){const x=(i*113.7)%W,y=612+(i*61.3)%280,r=.5+(y-600)/300;F(c,el(x,y,(7+i%5*5)*r,(3+i%3*1.6)*r),i%3?'rgba(70,42,24,.22)':'rgba(230,200,150,.22)')}for(let i=0;i<9;i++){const x=(i*211+60)%W,y=650+(i*83)%220;L(c,P(`M${x|0},${y|0}l16,6l10,-7l18,9`),'rgba(60,34,20,.35)',2.6)}for(let i=0;i<12;i++){const x=(i*173+20)%W,y=640+(i*97)%240;L(c,P(`M${x|0},${y|0}l${14+i%3*6},${i%2?-4:5}`),'rgba(235,205,130,.55)',3)}}};
const papanTambal=(c,x,y,w,a,k='#8f6f4c')=>{c.save();c.translate(x,y);c.rotate(a);S(c,rr(-w/2,-13,w,26,2),k,4);for(const s of[-1,1])F(c,el(s*(w/2-10),0,3),'#4a3a33');c.restore()};
const jaring=(c,x,y,s,f=1)=>{c.save();c.translate(x,y);c.scale(s*f,s);c.globalAlpha=.6;for(const a of[0,.4,.8,1.2,1.57])L(c,P(`M0,0L${cos(a)*92|0},${sin(a)*92|0}`),'#f4ecec',1.8);for(const r of[30,54,80]){let d='';[0,.4,.8,1.2,1.57].forEach((a,i,A)=>{const x=cos(a)*r|0,y=sin(a)*r|0;d+=i?`Q${cos((a+A[i-1])/2)*r*.82|0},${sin((a+A[i-1])/2)*r*.82|0} ${x},${y}`:`M${x},${y}`});L(c,P(d),'#f4ecec',1.8)}c.restore()};
// hiasan kumuh di atas dinding, dipanggil dari bgRuang
function kumuh(c,W,jd,km){if(km===2){for(const x of jd){papanTambal(c,x+8,250,230,.13);L(c,P(`M${x-60},200l26,34l-12,20l30,40M${x-34},234l24,-8`),'rgba(255,255,255,.75)',2.4)}
   papanTambal(c,W*.27,300,120,-.24,'#a3845c');papanTambal(c,W*.27+8,340,110,.1,'#8a6a48');papanTambal(c,W*.76,170,96,.3,'#a3845c');jaring(c,2,44,1.5);jaring(c,W-2,44,1.2,-1)}
  else{jaring(c,W-2,44,1,-1);papanTambal(c,W*.5,400,90,-.12,'#b08a5c')}}
const lampuGantung=(c,x,km)=>{L(c,P(`M${x},30V${km===2?132:120}`),'#4a3a33',3);S(c,rr(x-8,km===2?130:118,16,14,3),'#4a3a33',2);F(c,el(x,km===2?156:144,13,16),'#ffe9a6')};
// ---------- sampah ----------
const SMP={
 daun:{n:'daun kering',g:c=>{for(const[x,y,a,k]of[[-20,-6,.3,'#b9793a'],[14,-5,-.5,'#d09a4a'],[-2,-14,1.1,'#a3622e'],[26,-12,.8,'#b9793a'],[-32,-13,-.9,'#d09a4a']]){c.save();c.translate(x,y);c.rotate(a);S(c,P('M-17,0Q0,-12 17,0Q0,12 -17,0Z'),k,3);c.restore()}}},
 kardus:{n:'kardus penyok',g:c=>{S(c,P('M-36,0L-32,-44L30,-50L36,-2Z'),'#c99a62',6);L(c,P('M-32,-30L33,-34'),'#a87b48',3);S(c,P('M-32,-44L-48,-58L-6,-62L30,-50Z'),'#dcb07a',4)}},
 kaleng:{n:'kaleng karatan',g:c=>{c.rotate(1.2);S(c,rr(-14,-52,28,44,4),'#a8b0ba',4);F(c,rr(-14,-42,28,18),'#d2574a');F(c,el(-4,-20,6,4),'#8a5a3a')}},
 koran:{n:'koran bekas',g:c=>{S(c,P('M-34,-2L-24,-26L-4,-20L10,-34L34,-18L28,0Z'),'#ded6c8',5);for(const y of[-18,-12,-6])L(c,P(`M-20,${y}h16M4,${y-2}h16`),'#a59a90',2)}},
 debu:{n:'gumpalan debu',g:c=>{for(const[x,y,r]of[[-14,-16,16],[12,-17,17],[0,-27,17],[-22,-8,10],[24,-9,10]])F(c,el(x,y,r),'#8d8391');F(c,el(-7,-20,4,6),INK);F(c,el(9,-20,4,6),INK);F(c,el(-8,-22,1.6),'#fff');F(c,el(8,-22,1.6),'#fff');L(c,P('M-3,-11Q1,-8 5,-11'),INK,2.4)}},
 genteng:{n:'pecahan genteng',g:c=>{S(c,P('M-34,0Q-26,-24 -4,-20L-8,0Z'),'#c65a3c',4);S(c,P('M6,0L12,-18Q32,-20 36,-2Z'),'#b04a32',4)}}};
const SMPK=Object.keys(SMP);
const sampahAwal=()=>[['kardus',250,770],['daun',620,705],['debu',455,796],['koran',600,792],['kaleng',735,760],['genteng',205,690],['debu',165,748]].map(([k,x,y])=>({k,x,y}));
const gambarSampah=(c,s)=>{c.save();c.translate(s.x,s.y);c.globalAlpha=.18;F(c,el(4,0,40,9),INK);c.globalAlpha=1;if(s.k==='debu')c.translate(0,-abs(sin(T*2+s.x))*3);SMP[s.k].g(c);c.restore()};
// ---------- tampak luar ----------
function rumahKu(c,x,y,rl){if(!lht(x,300))return;if(rl===2)return rumah(c,x,y,{w:320,k:'#ffd9a0',a:'#e0633f',d:'#3f9c9a',t:'Rumahku'});
  if(rl===1){rumah(c,x,y,{w:290,k:'#e2c79c',a:'#b86a4a',b:'#a8805a',d:'#6b8f8a',t:'Rumahku'});papanTambal(c,x+104,y-44,70,.12,'#b08a5c');return}
  c.globalAlpha=.18;F(c,P(`M${x-120},${y}L${x+190},${y+24}H${x-100}Z`),INK);c.globalAlpha=1;S(c,rr(x-118,y-140,236,140,3),'#b39a74',8,c=>{for(let j=0;j<7;j++)for(let i=0;i<8;i++)F(c,rr(x-118+i*34-(j%2)*17,y-138+j*21,24,15,2),j%2?'#a58b66':'#c0a77f')});
  pintu(c,x,y,64,112,'#7d6248');jendela(c,x-76,y-78,46,50,'#8f6f4c');papanTambal(c,x-76,y-78,74,.35);papanTambal(c,x+76,y-84,72,-.2,'#a3845c');papanTambal(c,x+80,y-58,60,.08);
  S(c,P(`M${x-156},${y-126}Q${x-116},${y-160} ${x-84},${y-214}L${x+70},${y-222}Q${x+110},${y-160} ${x+154},${y-120}Q${x},${y-146} ${x-156},${y-126}Z`),'#a8875a',8,c=>{for(let i=0;i<26;i++)L(c,P(`M${x-150+i*12},${y-122}l${(13-i)*2.6|0},-94`),'rgba(80,50,25,.35)',3)});
  S(c,P(`M${x+14},${y-216}L${x+66},${y-220}L${x+92},${y-160}L${x+24},${y-154}Z`),'#4f8fc4',5);for(const[a,b]of[[24,-206],[62,-210],[82,-168],[34,-162]])F(c,el(x+a,y+b,4),'#8a8f99');
  L(c,P(`M${x-60},${y-206}V${y-262}M${x-84},${y-250}L${x-34},${y-262}M${x-78},${y-236}L${x-42},${y-244}`),'#7a7480',4);papan(c,x,y-126,'Rumahku','#d9c3a0',19)}
// ---------- harga & level kebuka: makin bagus makin mahal, supaya ada yang dikejar ----------
{const LVB={1:1,2:3,3:6,4:9,5:13},KL={1:3,2:5,3:9,4:14,5:20},KB={1:3,2:5,3:8,4:11,5:15},bl=x=>Math.round(x/5)*5;
for(const k in ITEM){const I=ITEM[k];if(I.ms)continue;I.p=bl(I.p*KL[I.lv]);I.lv=LVB[I.lv]}
for(const k in BAJU){const I=BAJU[k];if(!I.p)continue;I.p=bl(I.p*KB[I.lv]);I.lv=LVB[I.lv]}
for(const D of[DINDING,LANTAI])for(const k in D)if(D[k].p)D[k].p=bl(D[k].p*5.4);DINDING.anyam.p=120;LANTAI.tegel.p=150;
Object.assign(FOOD.tomat,{jual:3});Object.assign(FOOD.jagung,{jual:10});Object.assign(FOOD.semangka,{jual:20});FOOD.telur.jual=3;FOOD.durian.jual=5;FOOD.mangga.jual=4;FOOD.madu.jual=5}
