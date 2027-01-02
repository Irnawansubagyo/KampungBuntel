// ===================================================================
// HALAMAN, KAMPUNG, TETANGGA, TOKO, PROFIL
// ===================================================================
const lampuJ={};
// Di HP yang jalan 30 bingkai: selama kameranya diam, langit dan bukit cukup dilukis 10 kali per detik ke satu gambar, lalu gambar itu yang ditempel.
const JHC={v:null,k:'',n:0,f:0};function gambarJauh(c,W){if(TKG[TK][1]!==30||c!==C||tirai||sceneName==='kisah')return jauhAsli(c,W);
  const k=[cam.x.toFixed(1),H.toFixed(1),VW.toFixed(1),VH.toFixed(1),cv.width,cv.height,sceneName].join();if(k!==JHC.k){JHC.k=k;JHC.n=0;return jauhAsli(c,W)}if(++JHC.n<3)return jauhAsli(c,W);
  let v=JHC.v;if(!v)v=JHC.v=document.createElement('canvas');if(v.width!==cv.width||v.height!==cv.height){v.width=cv.width;v.height=cv.height;JHC.n=3}
  if(JHC.n===3||FR-JHC.f>=3){JHC.f=FR;const g=v.getContext('2d',{alpha:false});g.save();g.setTransform(1,0,0,1,0,0);g.fillStyle='#ff9fb4';g.fillRect(0,0,v.width,v.height);g.setTransform(c.getTransform());jauhAsli(g,W);g.restore()}
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(v,0,0);c.restore()}
function jauhAsli(c,W){gambarLangit(c,W);/* waktu di-zoom keluar, pemandangannya ikut membesar supaya tetap menutup layar */const kz=Math.max(1,VW*1.12/2000),w=2000*kz,x0=scene&&scene.x0||0,g=Math.max(0,W-x0-VW),tr=Math.max(0,Math.min(w-VW,g*.5)),u=g?clamp((cam.x-x0)/g,0,1):0;const xj=cam.x-tr*u-(w-VW-tr)*.35;c.drawImage(lapis_('jauh',2000,640,c=>{RATA=1;try{jauh(c,2000)}finally{RATA=0}redamK(c.canvas,REDAM.jauh)}),xj,640-640*kz,w,640*kz);c.save();c.translate(0,640-640*kz);asapK(c,xj,kz);c.restore()}
const teratai=(c,x,y,r=50,k='#4fa457')=>{const p=new Path2D();p.moveTo(x,y);p.ellipse(x,y,r,r*.36,0,.35,TAU-.2);p.closePath();S(c,p,k,3)}
const nyalaJ=(c,k)=>{const n=gelap(S_.tod);if(n<.2||!lampuJ[k])return[];const r=[];for(const[x,y,w,h]of lampuJ[k])r.push([x+w/2,y+h/2,130,'#ffb84a']);return r};

// ---------- HALAMAN ----------
let lubang=[],gali=0;
function bgHalaman(c,W){rumputBatu(c,W,560,900,'#8fd06f');for(let x=0;x<W;x+=1600)F(c,P(`M${x-2},900V850Q${x+500},820 ${x+900},860T${x+1602},850V900Z`),'#7cc45f');
  /* pagar mundur ke belakang, pohon dan sumur berdiri di rumput di depannya */F(c,rr(0,560,W,58),'#7fc363');for(let x=318;x<W+40;x+=16){L(c,P(`M${x},604l74,-142`),'#b8935a',7);L(c,P(`M${x+74},604l-74,-142`),'#9d7a46',7)}F(c,rr(300,446,W,18),'#8fd06f');for(const y of[458,526,588])S(c,rr(318,y,W,10),'#c9a468',3);for(let x=330;x<W+20;x+=168)S(c,rr(x-7,442,14,170),'#8f6c3e',3);
  F(c,P(`M330,608H${W+20}V624H350Z`),'rgba(58,26,51,.15)');for(let x=344;x<W;x+=43)liar(c,x+acakT(7,x)*20|0,614,.7+acakT(8,x)*.3,x%3?'#6fae4c':'#8cc665');luar(c,170,620,1.62,S_.rm);jatuhB(c,301,628,10,110);tapak(c,301,628,22);S(c,rr(296,520,10,108,3),'#8a5430',3);papan(c,300,532,S_.rm==='kolong'?'Masuk':'Rumah','#fff3ea',22);
  tanahK(c,524,660,150,22);pohon(c,520,658,1.25);pisangP(c,1500,634,1.15);
  // batu pijakan dari pintu ke kebun
  for(const[x,y,r]of[[262,676,26],[330,694,24],[402,706,27],[482,716,25],[566,722,28],[652,722,25],[738,718,27],[822,710,25],[902,698,24]]){F(c,el(x+2,y+5,r+2,r*.4),'rgba(50,90,40,.28)');S(c,el(x,y,r,r*.38),x%4?'#c9c3bd':'#bab3b0',3);F(c,el(x-r*.24,y-3,r*.5,r*.12),'rgba(255,255,255,.4)')}
  // jemuran
  for(const x of[690,980]){jatuhB(c,x,652,10,190);tapak(c,x,652,30);S(c,rr(x-5,462,10,192,3),'#b8803f',3);liar(c,x-9,654,.8);liar(c,x+10,655,.7)}
  // lantai semen sumur, sedikit becek
  F(c,el(878,664,128,24),'rgba(50,90,40,.25)');S(c,el(875,658,122,22),'#cbc5c2',5);F(c,el(930,662,38,7),'rgba(120,180,215,.55)');c.save();c.translate(0,28);jatuhB(c,875,626,110,70);tapak(c,875,627,122);
  // sumur
  S(c,rr(820,560,110,66,10),'#b9b3c4',7,c=>{for(let j=0;j<4;j++)for(let i=0;i<6;i++)L(c,rr(812+i*24+(j%2)*12,560+j*18,22,16,3),'rgba(80,50,90,.25)',2)});S(c,el(875,562,57,15),'#8f879e',3);F(c,el(875,563,44,10),'#2f4a6e');for(const u of[-50,50])S(c,rr(870+u,470,10,96,2),'#8a5430',3);S(c,rr(812,466,126,11,3),'#a8683a',3);S(c,el(875,484,11),'#7a7288',3);L(c,P('M868,486V520M882,486V556'),'#e6cf9a',3);S(c,P('M856,520h24l-3,24h-18Z'),'#3f8fd8',3);L(c,P('M856,521q12,-12 24,0'),'#d6dde8',2);S(c,P('M944,606h26l-4,26h-18Z'),'#5fae5a',3);L(c,P('M944,607q13,-17 26,0'),'#d6dde8',2.4);c.restore();for(const x of[752,762,990,1000])liar(c,x,662,.8);
  semak(c,1050,628,1.05);semak(c,400,632,.9,'#5aa857');semak(c,628,636,.8);
  S(c,P('M985,650Q1240,622 1520,650Q1560,760 1500,860Q1240,884 960,856Q930,740 985,650Z'),'#b98456',9);F(c,P('M1002,664Q1240,640 1500,664Q1534,760 1484,846Q1240,866 980,842Q952,744 1002,664Z'),'#c99563');
  if(jmlPetak()>6){S(c,P('M1585,650Q1840,622 2120,650Q2160,760 2100,860Q1840,884 1560,856Q1530,740 1585,650Z'),'#b98456',9);F(c,P('M1602,664Q1840,640 2100,664Q2134,760 2084,846Q1840,866 1580,842Q1552,744 1602,664Z'),'#c99563')}gambarPetak(c,jmlPetak());gambarLahan(c);
  papan(c,1240,640,'Kebun','#fff3ea',20);kandangH(c,1392,640);for(const[x,y]of[[300,700],[450,840],[700,660],[860,850],[600,870]])for(const[a,b,k]of[[0,0,'#fff'],[14,8,'#ff8fa8'],[-12,10,'#ffd23f']])F(c,el(x+a,y+b,4.5),k)}
const galiE=()=>jago('jelajah',6)?1.8:2.5;
async function galiDi(x,y){if(S_.gali<1){me.talk('Tanahnya udah aku acak-acak semua. Besok lagi.');return}if(!kuat(galiE()))return;const my=tok;gali=1;const ok=await me.walk(x-30,y,340);if(!ok||tok!==my){gali=0;return}me.dir=1;S_.gali--;for(let i=0;i<4;i++){me.sv+=3.4;me.rot=.16;X.gali();for(let j=0;j<6;j++)par({x:x+10,y:y-4,vx:rnd(-190,120),vy:rnd(-340,-120),g:900,l:.7,k:'remah',c:pick(['#8a5a3a','#6e4528','#a87348']),r:rnd(6,14)});await jeda(.1);me.rot=0;await jeda(.16)}lubang.push({x:x+14,y,t:T});
  let dpC=0;let r=R();if(r<.24&&R()<ahli('jelajah')*.08)r=.4+R()*.19;gali=0; // makin jago, recehnya diganti barang temuan
  if(r<.4||r>=.6&&r<.66){const n=r<.4?1+(R()*2|0):6+(R()*6|0);koin(Math.round(n*(pagi()?1.5:1)),x,y-40);me.muka('happy',1.2);if(n>7)me.talk('Harta karun!')}
  else if(r<.6){temu(undiL(Object.keys(TEMUAN).filter(k=>k!=='koki'&&k!=='ban'),k=>BOBOT[TML[k]||1]*((TML[k]||1)>2&&jago('jelajah',9)?2.5:1)))}
  else if(r<.76){const k=pick(['tomat','cilok']);S_.food[k]=(S_.food[k]||0)+1;me.hold='fd:'+k;me.talk(k==='cilok'?'Cilok? Di dalam tanah?!':'Tomat liar!');X.pop();jeda(1.6).then(()=>me.hold=null)}
  else if(R()<.7){const k=pick(['kayu','bata']),n=1+(R()*2|0);S_.bahan[k]+=n;me.hold='ui:'+k;me.talk(k==='kayu'?'Kayu bagus, nih!':'Nemu bata!');tulis(x,y-60,'+'+n+' '+k);X.pop();jeda(1.6).then(()=>me.hold=null)}
  else{const n=2+(R()*2|0);tambahU('cacing',n);me.hold='um:cacing';me.talk(pick(['Cacing! Buat umpan.','Banyak cacingnya.','Hii, geli. Simpan.']));tulis(x,y-60,'+'+n+' cacing');X.pop();emit('cacing',n);jeda(1.5).then(()=>me.hold=null);dpC=1}
  if(!dpC&&R()<.45){tambahU('cacing',1);tulis(x-30,y-96,'+1 cacing','#ffd0d6');emit('cacing')}
  naik('bersih',-3);tenaga(galiE());lewat(JAM.gali);emit('gali');xp(1);ahliX('jelajah',2)}
function temu(k){const b=!S_.album[k];S_.album[k]=(S_.album[k]||0)+1;me.hold='tm:'+k;me.muka('wow',1.8,{arm:1});X.menang();bintang(me.x,me.y-230,14);me.talk(TEMUAN[k][0]+'!');if(b)koleksiBaru('tmu',TEMUAN[k][0]);else{const n=[0,1,4,10,35][TML[k]||1];toast(`${TEMUAN[k][0]} dobel, ditukar ${n} koin`);koin(n,me.x+60,me.y-160)}emit('album');jeda(2).then(()=>me.hold=null);simpan()}
ADEGAN.yard={get w(){return lebarY()},
 dock:()=>[['ui:rumah','Rumah',()=>pergi('home','yard')],['ui:perut','Makan',trayMakan],['ui:tugas','Misi',()=>bukaPin()],['ui:emot','Emot',dokEmot],['ui:kampung','Kampung',()=>pergi('desa')]],
 masuk(){mode=null;Object.assign(me,{x:210,y:660,z:0,bz:0,dir:1,hold:null,foam:[]});me.walk(560,740);tampil(1,1,0);lubang=[];aiT=5;gali=0;jatuhMasuk();jatuhBaru('yard');KNG=[];srgMasuk();this.ay={x:900,y:700,z:0,dir:1,t:0,run:1,hp:9,l:1e9,vz:0,tx:700,ty:700,s:.9,j:9}},
 batal(){mode=null;plotP=-1;tray()},
 step(dt){me.dirt=clamp((45-S_.st.bersih)/60,0,.6);const a=this.ay;if(a.d>0){a.d-=dt;a.run=0;a.t+=dt}else{a.run=1;stepAyam(a,dt*.5,960,0);if(R()<dt*.5)a.d=rnd(1,3)}lubang=lubang.filter(l=>T-l.t<40);stepLahan(dt);jatuhStep(dt);kunangStep(dt);srgStep(dt);
  if(!mode&&!me.path&&!me.say&&!gali){aiT-=dt;if(aiT<0){aiT=rnd(4,8);R()<.4?me.talk(pick(['Ada yang ketanam di sini.','Hmm, tanahnya wangi.','Jemuran siapa nih?','Ayamnya ngeliatin aku.'])):me.walk(rnd(380,900),rnd(680,800))}}},
 draw(c,dt){gambarJauh(c,this.w);gambarBg(c,'halaman'+this.w,this.w,bgHalaman);depanG(c,'halaman');
  L(c,P('M690,474Q835,502 980,474'),'#fff',3);[['#e2577a',730],['#fff8ee',790],['#3f8fd8',850],['#ffc84a',915]].forEach(([k,x],i)=>{const w=sin(T*2.2+i)*8,y=490-abs(x-835)*.06;S(c,P(`M${x-24},${y}H${x+24}Q${x+24+w*.6},${y+34} ${x+22+w},${y+68}H${x-22+w}Q${x-24+w*.6},${y+34} ${x-24},${y}Z`),k,5);for(const d of[-18,18])S(c,rr(x+d-3,y-8,6,14,2),'#d8b27a',2)});
  for(const l of lubang){c.globalAlpha=clamp((40-T+l.t)/4,0,1);F(c,el(l.x,l.y+2,34,12),'#5a3520');F(c,el(l.x,l.y+5,26,7),'#3a2016');for(const[a,b]of[[-32,4],[30,6],[-20,12],[18,13]])F(c,el(l.x+a,l.y+b,9,6),'#8a5a3a');c.globalAlpha=1}
  for(const s of SR_)gambarSrg(c,s);
  const D=[[me.y,()=>gambarBuntel(c,me)],[this.ay.y,()=>drawAyam(c,this.ay)]];S_.plot.forEach((p,i)=>p&&petakAda(i)&&D.push([PLOT[i].y,()=>tanaman(c,p,i)]));for(const j of JTH)D.push([j.y,()=>gambarJatuh(c,j)]);gambarLahanH(c,D);D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());malam(c,this.w,1,nyalaJ(c,'halaman'));gambarKunang(c);jaringG(c,dt);partikel(c,dt);balon(c,me)},
 down(x,y){if(malamKA()&&y<380&&!mode){luncur(x,Math.max(60,y));emit('kembangapi');naik('senang',1);return 1}const a=this.ay;if(abs(x-a.x)<50&&y>a.y-100&&y<a.y+16){a.d=0;a.vz=380;X.petok();a.tx=rnd(260,940);for(let i=0;i<5;i++)par({x:a.x,y:a.y-50,vx:rnd(-120,120),vy:rnd(-160,-40),g:200,l:1,k:'bulu',r:9});return 1}const kn=kenaKunang(x,y);if(kn){tangkapKunang(kn);return 1}if(!kenaJatuh(x,y)&&!me.kena(x,y)&&y<720&&ketukSrg(x,y))return 1;if(kenaJatuh(x,y))return 0;if(me.kena(x,y)&&!gali){usap={x,y,d:0,n:0};return 1}},
 move:Hm.move,up:Hm.up,
 tap(x,y){if(gali||me.makan)return;const jt=kenaJatuh(x,y);if(jt)return pungut(jt);if(x<260&&y<660){me.walk(170,640,340).then(o=>o&&pergi('home','yard'));return}
  const i=PLOT.findIndex((p,j)=>petakAda(j)&&abs(p.x-x)<72+JARI*.3&&y<p.y+30+JARI*.5&&y>p.y-(S_.plot[j]?120:34));
  if(i>=0)return ketukPetak(i);if(tapLahan(x,y))return;
  if(y>640&&x>270&&x<930){galiDi(x,clamp(y,670,840));return}if(y>620)me.walk(clamp(x,90,this.w-70),clamp(y,650,840),320)}};

// ---------- KAMPUNG ----------
// dari kiri: empang, penjual pancing, lapak Babeh, sekolah, baru rumah (x 300). Bagian kiri rumah koordinatnya minus
const X0D=-2400,XEM=-2010,XPC=-1610,XLP=-1190,XSK=-560,XTN=window.WEB_BARENG?5700:3500;
const TEMPAT=[{x:300,n:'home'},{x:760,n:'toko'},{x:1210,n:'kumis'},{x:1730,n:'lapangan'},{x:2240,n:'sri'},{x:3130,n:'ucup'},...(window.WEB_BARENG?[{x:3640,n:'t0'},{x:4040,n:'t1'},{x:4440,n:'t2'},{x:5060,n:'circle'}]:[]),{x:995,n:'koperasi',r:64,dx:112},{x:XSK,n:'sekolah',r:250,dx:-24},{x:XLP,n:'lapak',r:190,dx:74},...(window.WEB_BARENG?[{x:4800,n:'ronda',r:112}]:[]),{x:XEM,n:'empang',r:200},{x:XPC,n:'joran',r:140,dx:-96},{x:XTN+500,n:'tanah',r:480}];
const WD=XTN+1320; // ujung kanan: tanah warga untuk proyek gotong royong
// tiang listrik; lampu jalannya menempel di sini
const TIANG=[-2270,-1764,-1444,-872,-196,498,1476,2040,2480,2922,...(window.WEB_BARENG?[3482,3842,4232,4620,5312]:[]),XTN-106,XTN+334,XTN+680,XTN+932];
// jembatan selokan: [x, lebar]
const JMBT=[[300,104],[760,300],[995,96],[1210,104],[1730,270],[2240,104],[3130,104],...(window.WEB_BARENG?[[3640,104],[4040,104],[4440,104],[4800,96],[5060,120]]:[]),[XEM,96],[XPC,150],[XSK,130],[XLP,250],[XTN+190,110],[XTN+500,120],[XTN+800,190]];
function empangL(c,x,y){if(!lht(x,220))return;S(c,el(x,y-30,190,42),'#c99563',6);for(let i=0;i<26;i++){const a=i/26*TAU;S(c,el(x+cos(a)*180,y-32+sin(a)*36,12+i%3*3,7),i%2?'#b9b0ac':'#a59b9e',2.4)}F(c,el(x,y-34,168,32),G(c,0,y-70,0,y,'#7fd3e8','#3f9fc4'));F(c,P(`M${x-168},${y-34}A168,32 0 0 1 ${x+168},${y-34}A170,24 0 0 0 ${x-168},${y-34}Z`),'rgba(30,60,90,.2)');
  for(const[a,b,w]of[[-70,-24,34],[30,-14,46],[70,-42,30],[-20,-50,26]])L(c,P(`M${x+a},${y+b}h${w}`),'rgba(255,255,255,.5)',2.4);for(const[a,b]of[[-96,-34],[62,-20],[104,-40]])teratai(c,x+a,y+b,20,'#5fae4c');kembang(c,x-92,y-42,7,'#ff8fa8');
  // rumpun mendong di tepi
  for(const[a,b]of[[-176,-26],[172,-24]]){for(let i=-3;i<4;i++)L(c,P(`M${x+a+i*4},${y+b}q${i*2},-22 ${i*5},-${44-abs(i)*5}`),i%2?'#6fae4c':'#8cc665',3.4);S(c,rr(x+a-3,y+b-52,6,18,3),'#8a5430',2)}
  // saung mancing: empat tiang, dua di belakang air
  for(const u of[-84,84]){S(c,rr(x+u-5,y-172,10,112,2),'#96642f',3)}for(const u of[-92,92]){tapak(c,x+u,y-24,24);S(c,rr(x+u-5,y-172,10,150,2),'#a8683a',3)}
  F(c,rr(x-92,y-168,184,10),'rgba(58,26,51,.22)');S(c,P(`M${x-126},${y-158}L${x-84},${y-216}H${x+84}L${x+126},${y-158}Q${x},${y-150} ${x-126},${y-158}Z`),'#d9b062',8,c=>{for(let j=0;j<3;j++)for(let i=0;i<30;i++)L(c,P(`M${x-126+i*9},${y-212+j*19}l${(i%3)-1},20`),j%2?'rgba(120,70,26,.34)':'rgba(255,240,180,.4)',2.6)});S(c,rr(x-90,y-222,180,11,5),'#a87a38',3);
  // dermaga bambu: menjorok dari jembatan ke tengah air
  for(const u of[-24,24])S(c,rr(x+u-4,y-44,8,42,2),'#7a4c2c',2.4);S(c,P(`M${x-26},${y-46}H${x+26}L${x+38},${y+6}H${x-38}Z`),'#d0a058',4,c=>{for(let i=0;i<7;i++)L(c,P(`M${x-40},${y-42+i*8}h80`),'rgba(100,56,24,.42)',2.4)});
  // joran dan ember
  L(c,P(`M${x+30},${y-8}L${x+92},${y-96}Q${x+96},${y-60} ${x+88},${y-30}`),'#8a5430',3);S(c,el(x+88,y-29,4),'#e5324b',1.5);S(c,P(`M${x-62},${y-14}h22l-3,19h-16Z`),'#3f8fd8',3);papan(c,x,y-150,'Empang','#fff3ea',21)}
// papan nama rumah teman ikut letak pintunya: [geser, y, ukuran huruf]
const XTM=[3640,4040,4440];
const PLG=[[-62,456,1],[8,462,1],[-70,466,.94]];
// gambar tanah yang aslinya mulai dari x 0, digeser ke ujung kiri kampung
const geserG=(c,f)=>{const u=UB_;c.save();c.translate(X0D,0);UB_=u&&[u[0]-X0D,u[1]-X0D];try{f(c)}finally{UB_=u;c.restore()}};
function bgDesa(c,W){const WB=window.WEB_BARENG;geserG(c,c=>{rumputBatu(c,W-X0D,560,660,'#86bd64');rumputBatu(c,W-X0D,836,888,'#75ad55')});F(c,rr(X0D,884,W-X0D,16),'#75ad55');
  jalanC(c,W,672,836,X0D);pavingK(c,W);S(c,rr(X0D-9,832,W-X0D+9,10),'#cfc3b4',3);
  // sisa cat merah putih tujuhbelasan di tepi jalan dekat lapangan
  for(let i=0;i<24;i++){const x=1360+i*34;if(lht(x,40)&&acakT(5,i)>.18)F(c,rr(x,832,34,7),i%2?'rgba(196,72,62,.72)':'rgba(250,246,236,.8)')}
  selokan(c,W,652,JMBT,X0D);for(let i=0;i<(W-X0D)/90;i++){const x=X0D+i*90+acakT(3,i)*60;if(lht(x,20)&&acakT(4,i)>.45)liar(c,x,650,.8,'#77a24f')}
  // gang belakang: rumah-rumah yang cuma kelihatan atapnya. Di lapangan dan empang sengaja dibiarkan terbuka ke sawah
  for(const[x,y,z,k,a,t]of[[486,604,.58,'#d9d2c4','#b08271',0],[930,586,.66,'#cfd6d2','#9d8a94',1],[1086,596,.56,'#dccfc0','#b08271',2],[1398,592,.6,'#d3d6cf','#a98778',0],[2068,594,.6,'#dacfc6','#a98778',1],[2966,590,.6,'#cdd4d6','#8f9aa8',0],[3268,596,.62,'#dccfc0','#b08271',1],...(WB?[[3470,588,.56,'#d3d6cf','#9d8a94',2],[3838,586,.66,'#dacfc6','#a98778',2],[4236,590,.62,'#cfd6d2','#b08271',1],[4622,592,.6,'#dccfc0','#8f9aa8',0],[5292,590,.62,'#d3d6cf','#b08271',2],[5420,598,.56,'#dacfc6','#9d8a94',0]]:[]),[XSK+346,592,.62,'#cfd6d2','#a98778',1],[XLP+232,590,.62,'#dccfc0','#b08271',2],[XLP+372,596,.56,'#cfd6d2','#a98778',0],[XLP-306,592,.6,'#d3d6cf','#9d8a94',2],[XPC-112,596,.54,'#dacfc6','#b08271',1],[XTN-150,592,.6,'#dccfc0','#b08271',0],[XTN+346,590,.6,'#d3d6cf','#9d8a94',1],[XTN+660,594,.58,'#dacfc6','#b08271',2]])rumahJ(c,x,y,z,k,a,t);
  // tanah yang sering diinjak di depan tiap rumah
  for(const[x,w,h]of[[300,300,26],[760,470,22],[995,170,20],[1210,440,24],[1740,560,56],[2240,420,24],[3130,430,26],...(WB?[[3640,380,24],[4040,390,24],[4440,380,24],[4760,330,20]]:[]),[XSK,640,24],[XPS,250,22],[XLP,460,26],[XPC,300,24],[2700,420,26]])tanahL(c,x,652,w,h);
  // --- rumahku dan toko ---
  puskL(c);wcL(c);rumahKu(c,300,640,S_.rm);if(S_.rm!=='kolong'){potK(c,408,650,'cabai','#d9a544');potK(c,438,652,'sirih','#7aa6c9')}pepaya(c,548,634,.96);
  toko(c,760,640);
  // --- Wak Kosim: rumah lama yang terawat. Perkutut, kursi rotan, motor bebek ---
  ukurR(c,1210,640,1.02,c=>rumah(c,0,0,{w:316,k:'#b9cfc2',a:'#a2553f',b:'#5d8076',d:'#7a4a30',t:'Wak Kosim',sd:3,sn:2,bk:[['n',-104,72],['p',12],['j',104]],i:(c,x,y,w)=>{
    // tembok teras rendah
    S(c,rr(x-168,y-44,126,32),'#cdd8cc',4);S(c,rr(x-172,y-50,134,8),'#e3e0d2',2.5);for(let i=0;i<6;i++)S(c,rr(x-160+i*19,y-38,11,17),'#7d8c86',2);kusam(c,x-168,y-44,126,32,8,{t:0,r:0,b:14});for(const u of[-168,-46,152])S(c,rr(x+u,y-168,11,158),'#e3e0d2',3);
    barangL(c,'kursi',x+100,y+2,.54);potK(c,x-150,y-48,'lidah','#c9503c',.62);potK(c,x-122,y-48,'lidah','#d9a544',.62)}}));kopLuar(c,995,640);sangkar(c,1387,486,1.02);barangL(c,'motor',1424,652,.56,-1);
  // --- lapangan ---
  L(c,P('M1560,632L1612,590H1866L1924,632M1739,590V632'),'rgba(250,246,236,.7)',4);panggungK(c);pinang(c,1792,620,.56);gapura(c,1730,650);
  // --- Mbak Sri: dapurnya selalu ngebul, kerupuknya dijemur di samping ---
  pohon(c,1986,632,1,'#5d9154');pepaya(c,2404,630,.94);
  ukurR(c,2240,638,.96,c=>rumah(c,0,0,{w:300,k:'#dfb3ae',a:'#a65f4a',b:'#a8596a',d:'#7d5a9a',t:'Mbak Sri',no:'08',sd:5,sn:3,bk:[['p',-88],['k',14],['k',102]],i:(c,x,y)=>{potK(c,x+26,y+4,'melati','#8fbcd4',.86);potK(c,x+58,y+6,'mawar','#d9a544',.86);potK(c,x+92,y+4,'melati','#c9503c',.86);potK(c,x+122,y+6,'cabai','#6f9a5c',.86);sapuL(c,x-132,y+2,.14)}}));jemurB(c,2478,634,104);jemurK(c,2462,654,.86);
  // --- empang: pisang dan kelapa tumbuh di tanah basahnya ---
  kelapa(c,XEM-116,584,.8);pisangP(c,XEM+162,600,.82);kelapa(c,XEM-300,612,.9);empangL(c,XEM,642);semak(c,XEM-330,650,.8);tokoPancing(c,XPC,642);
  // --- bekas tempat empang: beringin tua dan bangku, tempat orang neduh ---
  beringin(c,2690,634);
  // --- Dek Ucup: sepeda, ayam jago, layangan nyangkut di kabel ---
  toren(c,3318,628,.92);ukurR(c,3130,642,.94,c=>rumah(c,0,0,{w:290,k:'#b9c6d6',a:'#4f7396',b:'#6a7f9c',d:'#d9a544',r:'pelana',t:'Dek Ucup',no:'09',sd:7,sn:1,bk:[['j',-94],['p',-14],['n',84,72]],i:(c,x,y)=>{sepeda(c,x+88,y+8,.84);potK(c,x-116,y+5,'sirih','#d9a544',.86)}}));
  if(WB){jatuhB(c,3377,650,10,180);tapak(c,3377,650,22);S(c,rr(3372,486,10,166),'#7d5a42',3);papan(c,3377,500,'Gang Teman','#6f58a8',21);kurungan(c,3426,652,.8);
   ukurR(c,3640,640,.98,c=>rumah(c,0,0,{w:290,k:'#e2d6b8',a:'#5f7f62',b:'#a98a58',d:'#b04f68',no:'10',sd:9,bk:[['p',-64],['n',52,92]],i:(c,x,y)=>{kursiPl(c,x+70,y+6,'#4c8a5b');potK(c,x+116,y+5,'lidah','#d98a9a',.86);sapuL(c,x-128,y+2,.12)}}));
   ukurR(c,4040,642,1.02,c=>rumah(c,0,0,{w:286,m:'bata',r:'dak',d:'#3f7f7c',q:'#c9a878',no:'11',sd:11,bk:[['j',-92],['p',8],['j',98]],i:(c,x,y)=>{gasM(c,x-124,y+7,.92);galonA(c,x-90,y+6,.92);S(c,P(`M${x+66},${y+10}q4,-20 22,-26q20,2 30,26Z`),'#d9c49a',3);S(c,rr(x+124,y-20,26,11),'#b9614a',2);S(c,rr(x+128,y-9,26,11),'#a4503c',2)}}));pisangP(c,4236,612,.86);
   ukurR(c,4440,636,.95,c=>rumah(c,0,0,{w:292,k:'#a9c0b4',a:'#9199a6',d:'#7a4a2c',r:'seng',m:'papan',no:'12',sd:13,bk:[['p',-74],['j',26],['j',104]],i:(c,x,y)=>{sangkar(c,x-164,y-164,.94);S(c,rr(x+6,y-32,118,8),'#b8865a',3);for(const u of[14,110])S(c,rr(x+u,y-24,7,30),'#7d5236',2);potK(c,x+132,y+5,'cabai','#d9a544',.86)}}));
   posRonda(c,4800,642);wajibL(c,4668,652);pohon(c,5386,632,.98,'#5d9154')}
  // --- sekolah dan lapak ---
  {polisiT(c,XSK+402,674,158);if(!gr('toga'))rambu(c,XSK+314,654,['Pelan-pelan','banyak anak']);sekolahLuar(c,XSK,640);pagarB(c,XSK-272,XSK-74,651);pagarB(c,XSK+76,XSK+322,651);lapakLuar(c,XLP,640);pagarA(c,XLP-226,XLP-172,648,44);pohon(c,XLP+282,634,1.1)}
  gambarGotong(c,W);
  for(const[x,s]of[[1928,.74],[3008-56,.7],...(WB?[[5230,.8]]:[])])semak(c,x,650,s);
  TIANG.forEach((x,i)=>tiangL(c,x,650,i));kabel(c,[X0D-400,...TIANG,W+400],310,{b:1,l:4});
  pohon(c,XTN+22,634,.96,'#5d9154');pisangP(c,XTN+680,612,.8);semak(c,XTN+346,650,.76);
  // --- seberang jalan: kebun toga warga, jaraknya tidak diatur-atur ---
  for(let i=0,x=X0D+40;x<W;i++){const z=acakT(17,i);if(lht(x,120)){const y=880+acakT(18,i)*8|0,s=.62+acakT(19,i)*.26;if(i===13){for(const u of[-30,30]){tapak(c,x+u,888,14);S(c,rr(x-2+u,856,5,33),'#7d5a42',2)}papan(c,x,860,'Kebun Toga','#dfe6c8',13)}else if(z<.34)serai(c,x,y,s);else if(z<.6)talasT(c,x,y,s);else if(z<.8)potK(c,x,y,z<.7?'cabai':'lidah',i%2?'#d9a544':'#7aa6c9',.74);else{S(c,el(x,y-6,20*s,11*s),'#a89d95',4);S(c,el(x+19*s,y-3,11*s,7*s),'#998e8a',3);liar(c,x-16,y,1)}}x+=70+acakT(20,i)*170}}
// tiap warga punya jadwal: di mana dia sekitar jam segini. null = lagi di dalam rumah atau di sekolah
// [sampai jam berapa, letaknya, sebutannya]
const JDWL={kumis:[[7],[10,XEM+250,'di empang'],[12.5],[15,1290,'di depan rumahnya'],[18.5,1650,'di lapangan'],[19.5],[21.5,...(window.WEB_BARENG?[4700,'di pos ronda']:[1290,'di depan rumahnya'])]],
 sri:[[6.5],[9,880,'di dekat toko Mang Udin'],[11,2330,'di depan rumahnya'],[14],[18,3420,'di dekat rumah Dek Ucup'],[20.5]],
 ucup:[[8],[10],[14,3060,'di depan rumahnya'],[18.5,1800,'di lapangan'],[24]],ucupS:[[14.5],[18.5,1800,'di lapangan'],[24]],
 rt:[[6.5],[9,430,'di dekat rumah kita'],[11,1080,'di dekat koperasi'],[14,1900,'di lapangan'],[17,3300,'di dekat rumah Dek Ucup'],[21,...(window.WEB_BARENG?[4640,'di pos ronda']:[1080,'di dekat koperasi'])]]};
const barisJ=(k,h=S_.tod)=>JDWL[k==='ucup'&&tgl().hr<6?'ucupS':k].find(a=>h<a[0])||[24];
const JDW=Object.fromEntries(['kumis','sri','ucup','rt'].map(k=>[k,h=>barisJ(k,h)[1]??null]));
// DRM: warga yang barusan menerima tamu tetap di dalam dulu, jadi tidak mungkin ada di dua tempat sekaligus
const DRM={},jamK=()=>S_.hg*24+S_.tod,posW=k=>DRM[k]>jamK()?null:JDW[k](S_.tod);
const RMW={kumis:1210,sri:2240,ucup:3130,rt:560};
const diMana=k=>posW(k)!==null?'':k==='ucup'&&tgl().hr<6&&S_.tod>6.5&&S_.tod<13?'Dek Ucup lagi sekolah. Pulangnya jam 13.00.':`${NPCD[k].n} lagi istirahat di rumah.`;
const GOSIP=['Katanya Bu RT suka rumah yang bersih.','Kemarin ada yang nemu gigi palsu di halaman!','Kalau mancing, jangan ditarik terus. Putus nanti.','Kerupuk kemarin alot banget.','Siram tanaman biar cepat panen.','Buntel yang bahagia menangnya lebih banyak, lho.','Ayam saya hilang lagi. Lihat nggak?','Balap karung itu soal irama, bukan tenaga.','Koperasi tutup jam empat. Jangan mepet.','Tengah malam masih di luar? Siap-siap digendong Wak Kosim.','Bibit musim ini jangan ditanam mepet. Nanti layu.','Harga tomat turun kalau semua orang jual tomat.','Sofa Mang Udin lagi bagus-bagus.'];
// papan kecil di tempat yang sedang tutup
const TTP=[['toko',760,574],['koperasi',995,556],['joran',XPC,560],['sekolah',XSK,572],['lapak',XLP+74,560],['kumis',1222,572],['sri',2155,572],['ucup',3117,572]];
const papanT=(c,x,y,t='Tutup')=>{c.save();c.translate(x,y);c.rotate(-.05);L(c,P('M-22,-13L0,-34L22,-13'),'#6a4a3a',2.4);F(c,el(0,-34,2.6),'#8d8691');plang(c,0,0,t,{k:t==='Tutup'?'#d9503f':'#4f7f8f',h:'#fff3dc',sz:19,w:72,t:31,rg:0,j:'timbul',bt:0});c.restore()};
ADEGAN.desa={w:WD,x0:X0D,
 dock:()=>[['ui:peta','Peta',()=>bukaPeta()],['ui:perut','Makan',trayMakan],['ui:tugas','Misi',()=>bukaPin()],['ui:emot','Emot',dokEmot]],
 masuk(o){mode=null;const t=TEMPAT.find(t=>t.n===o)||TEMPAT[0];Object.assign(me,{x:t.x,y:672,z:0,bz:0,dir:1,hold:null,foam:[],karung:0,s:1,rot:0,noSh:0});me.walk(t.x+(t.n==='ucup'?-120:120),748);tampil(1,1,0);aiT=6;jatuhMasuk();srgMasuk();
  this.o=['kumis','sri','ucup','rt'].map((k,i)=>npc(k,{x:(posW(k)??RMW[k])+rnd(-200,200),y:rnd(700,800),w8:rnd(0,3),spd:150+i*25})).filter(n=>posW(n.id)!==null);this.gb={x:-300,d:1,p:new Pet({w:'santan',t:'gajah',e:'ikal',c:'totol',m:'bulat'},{wear:{head:'caping',body:'syal'},pitch:.85,nama:'Mang Bakso'}),t:4};this.ay={x:1300,y:720,z:0,dir:1,t:0,run:1,hp:9,l:1e9,vz:0,tx:1100,ty:720,s:.9,j:9}},
 keluar(){SOSP=null},
 batal(){if(mode==='sosial')return tutupSosial();mode=null;tray()},
 step(dt){me.dirt=clamp((45-S_.st.bersih)/60,0,.6);if((this.jw=(this.jw||0)-dt)<0){this.jw=1.5;for(const k of WARGA)if(posW(k)!==null&&!this.o.some(n=>n.id===k))this.o.push(npc(k,{x:RMW[k],y:672,w8:.1,spd:180}))}
  for(const n of this.o){n.step(dt);const jx=posW(n.id);if(n.ob)continue;if(jx===null){if(n!==SOSP&&!n.plg&&!DLG&&!n.em){n.plg=1;n.walk(RMW[n.id],668,260).then(ok=>{ok?this.o=this.o.filter(o=>o!==n):n.plg=0})}continue}if(!me.path&&!n.path&&!DLG&&n!==SOSP&&abs(n.x-me.x)<132&&n.y>me.y-46&&n.y<me.y+90){/* minggir, jangan nutupin piaraan pemain */const a=n.x<me.x?-1:1,x=me.x+a*rnd(170,230);n.walk(x<X0D+180||x>WD-150?me.x-a*200:x,n.y);n.w8=rnd(3,6)}else if(!n.path&&!n.say&&n!==SOSP&&!n.em&&mode!=='kerja'){n.w8-=dt;if(n.w8<0){n.w8=rnd(1.5,5);const jauh_=abs(n.x-jx)>420;!jauh_&&!OBJ&&R()<.3?n.talk(pick(GOSIP)):n.walk((x=>abs(x-me.x)<150?clamp(me.x+(x<me.x?-1:1)*rnd(165,240),X0D+200,WD-200):x)(clamp(jx+rnd(-300,300),X0D+200,WD-200)),rnd(700,805),jauh_?300:undefined)}}}
  const g=this.gb;g.p.step(dt);g.x+=g.d*70*dt;g.p.x=g.x-g.d*170;g.p.y=716;g.p.dir=g.d;g.p.wk=.8;g.p.wl+=dt*5;if(g.x>3700||g.x<X0D+100)g.d*=-1;g.t-=dt;if(g.t<0){g.t=5;if(abs(g.x-cam.x-VW/2)<VW){X.ting();g.p.talk(pick(['Bakso! Bakso!','Ting ting ting!','Anget, anget!']))}}
  const a=this.ay;stepAyam(a,dt*.45,3400,0);jatuhStep(dt);srgStep(dt);
  if(!mode&&!me.path&&!me.say){aiT-=dt;if(aiT<0){aiT=rnd(5,9);R()<.5?me.talk(pick(KATA.biasa)):me.walk(clamp(me.x+rnd(-160,160),X0D+100,WD-100),rnd(700,800))}}},
 draw(c,dt){gambarJauh(c,WD);gambarBg(c,'desa',WD,bgDesa);depanG(c,'desa');if(window.WEB_BARENG)for(const i of[0,1,2]){const t=BR&&BR.slot(i);papan(c,XTM[i]+PLG[i][0],PLG[i][1],t?t.nama:'Dikontrakkan',t?'#fff3ea':'#e9cf86',(t?23:17)*PLG[i][2])}CR&&CR.luar(c);kopNpc(c);orangDiam(c,'guru',XSK+134,646,.8);orangDiam(c,'babeh',XLP-74,642,.84);orangDiam(c,'joran',XPC+150,648,.82);orangDiam(c,'bidan',XPS+76,648,.78);bendera(c,2130,430,1880,400);
  const n=gelap(S_.tod);if(n>.3&&lampuJ.desa){c.globalAlpha=n*.85;for(const[x,y,w,h]of lampuJ.desa)if(w>40)F(c,rr(x,y,w,h,2),'#ffd77a');c.globalAlpha=1}
  for(const s of SR_)gambarSrg(c,s);
  const g=this.gb,D=[[me.y,()=>gambarBuntel(c,me)],[this.ay.y,()=>drawAyam(c,this.ay)],[715,()=>petLain(c,g.p)],[718,()=>{c.save();c.translate(g.x,722+abs(sin(T*7))*-2);c.scale(.92,.92);const v=sprite('gerobak',g.d<0);c.drawImage(v,-v._w/2,-v._o,v._w,v._h);c.restore()}],...this.o.map(p=>[p.y,()=>petLain(c,p)])],sk=SEKITAR('desa');for(const p of sk)D.push([p.y,()=>petLain(c,p)]);for(const j of JTH)D.push([j.y,()=>gambarJatuh(c,j)]);
  for(const[n,x,y]of TTP)if(abs(x-cam.x-VW/2)<VW/2+80){if(!lagiBuka(n))papanT(c,x,y);else if(RT_[n]&&posW(n)!==null)papanT(c,x,y,'Pergi')}
  D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());malam(c,WD,1,[...(lampuJ.desa||[]),...(CR?CR.lampu():[])].map(([x,y,w,h])=>[x+w/2,y+h/2,w<40?230:140,'#ffb84a']).concat(lampuGR()));jaringG(c,dt);partikel(c,dt);for(const p of sk){label(c,p);balon(c,p)}for(const p of this.o)tandaWarga(c,p);balon(c,me);for(const p of[g.p,...this.o])if(p.x>cam.x-30&&p.x<cam.x+VW+30)balon(c,p)},
 down(x,y){if(malamKA()&&y<430&&!mode){luncur(x,Math.max(60,y));emit('kembangapi');naik('senang',1);return 1}const a=this.ay;if(abs(x-a.x)<50&&y>a.y-100&&y<a.y+16){a.vz=380;X.petok();a.tx=rnd(300,3100);return 1}if(kenaJatuh(x,y))return 0;if(!mode&&!me.kena(x,y)&&!this.o.some(p=>p.kena(x,y))&&!SEKITAR('desa').some(p=>p.kena(x,y))&&ketukSrg(x,y))return 1;if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},move:Hm.move,up:Hm.up,
 tap(x,y){if(mode==='sosial'&&!$('#tray').matches('.sbk'))return tutupSosial();if(mode)return;aiT=6;const jt=kenaJatuh(x,y);if(jt)return pungut(jt);const tm=SEKITAR('desa').find(p=>p.kena(x,y));if(tm)return BR.ketuk(tm);const g=this.gb;if(abs(x-g.x)<120&&y<740&&y>470){if(S_.tod>21.5||S_.tod<9)return void toast('Gerobaknya sudah pulang.');if(me.makan||!bayarBakso())return;S_.food.bakso=(S_.food.bakso||0)+1;me.stop();kasih(me,'bakso',m=>{naik('perut',m.ny);naik('senang',m.sen);naik('energi',sakit()?0:m.en||0);lewat(JAM.makan);me.talk(pick(['Baksonya mantul!',BKSO]));emit('makan');xp(1)});simpan();return}
  const n=this.o.find(p=>p.kena(x,y));if(n){n.stop();n.w8=4;me.walk(n.x+(me.x<n.x?-130:130),n.y+2,340).then(ok=>{if(!ok)return;me.dir=n.x>me.x?1:-1;n.dir=-me.dir;ngobrol(n)});return}
  const t=y<668&&y>330&&TEMPAT.filter(t=>abs(t.x-x)<(t.r||(t.n==='circle'?215:175))).sort((a,b)=>abs(a.x-x)/(a.r||175)-abs(b.x-x)/(b.r||175))[0];if(t)return jalanKe(t.n);if(y>640)me.walk(clamp(x,X0D+60,WD-60),clamp(y,690,812),330)}};
// makin jauh makin kencang, tapi ada batasnya supaya pemandangannya masih kebaca
const lajuJ=x=>clamp(abs(x-me.x)/2.6,430,1150);
function jalanKe(n){if(mode)return;const t=TEMPAT.find(t=>t.n===n);me.walk(t.x+(t.dx||0),684,lajuJ(t.x)).then(ok=>{if(!ok)return;if(t.dx)me.dir=t.dx>0?-1:1;if(TMP[n]&&!cekBuka(n)){me.muka('open',1.4,{m:'flat'});return}if(/^t\d$/.test(n))BR&&BR.pintu(+n[1]);else if(n==='circle')CR&&CR.pintu();else if(n==='toko'){bukaToko(titipan()&&!S_.bbh.b?'makan':'perabot','',1)}else if(n==='koperasi')bukaKop();else if(n==='joran')bukaPancing();else if(n==='sekolah')bukaSekolah();else if(n==='lapak')bukaKerja(titipan()?'jalan':undefined);else if(n==='home')pergi('home','desa');else if(n==='lapangan')bukaLomba();else if(n==='empang'){empangBuka()?bukaEmpang():(me.talk('Empangnya buka kalau kita level 2.'),X.kalah())}else if(n==='ronda'||n==='tanah')bukaGotong();else if(n==='pusk')bukaPusk();else if(n==='wc')wcLuar();else bertamu(n)})}
// masuk rumah warga cuma kalau orangnya ada. Kalau dia lagi di depan rumah, dia yang jalan duluan ke pintu.
function bertamu(k){if(!wangi())return;if(posW(k)===null)return void pergi('tamu',k);const n=ADEGAN.desa.o.find(o=>o.id===k);
 if(!n||abs(n.x-RMW[k])>480||n.em){X.kalah();me.muka('open',1.8,{m:'flat'});me.talk('Rumahnya kosong.');toast(`${nW(k)} lagi ${barisJ(k)[2]||'keluar'}. Samperin aja, bisa ngobrol di sana.`,1);return}
 n.stop();n.plg=1;n.talk('Mau mampir? Ayo masuk!',1.6);n.walk(RMW[k],668,320).then(ok=>{n.plg=0;if(!ok||sceneName!=='desa')return;const D_=ADEGAN.desa;D_.o=D_.o.filter(o=>o!==n);DRM[k]=jamK()+1.5;if(!me.path&&!mode&&!tirai&&!DLG&&abs(me.x-RMW[k])<170)pergi('tamu',k)})}
function bukaLomba(){if(!lagiBuka('lapangan')&&!(sceneName==='desa'&&cekBuka('lapangan')))return;const k=[['krupuk','Makan kerupuk','Geser biar mulutnya nempel di kerupuk yang berayun.',1,'ui:krupuk'],['gelang','Lempar gelang','Tarik, bidik, lepas. Satu sasaran cukup satu gelang.',1,'ui:gelang'],['balap','Balap karung','Ketuk ikut irama, tahan buat lompat tinggi.',3,'ui:balap']];lembar('Lapangan',null,()=>`<p>Tiap lomba berhadiah ${jatahL()===1?'sekali':jatahL()+' kali'} sehari${tgl().hr>4?' karena akhir pekan':''}. Sesudahnya boleh latihan.</p><div class="grid lpg">${k.map(([a,n,d,l,i])=>kartu({g:i,n,l:d+'<br>'+biaya(a),s:sisaL(a)?S_.best[a]?'Menang '+S_.best[a]:'':'Latihan',c:S_.lv<l?'kci':'',b:`<button data-a="lomba|${a}" ${S_.lv<l?'disabled':''}>${S_.lv<l?ic('ui:kunci')+'Level '+l:sisaL(a)?'Ikut lomba':'Latihan'}</button>`})).join('')}</div>${isiPapan()}`)}
AKSI.lomba=k=>{tutup.f=null;tutup();const tt=NLB[k]?'lapangan':k==='pancing'?'empang':'',pl=()=>{if(['krupuk','balap','gelang','pancing','bola'].includes(sceneName))pergi(k==='bola'?'home':'desa',tt||undefined)};lunasi();if(tt&&!cekBuka(tt)||!bisa(k))return pl();pergi(k)};

// ---------- TETANGGA ----------
const RT_={kumis:{dinding:'daun',lantai:'kayu',items:[['tikar',820,750],['orgen',560,660],['kursi',1060,660],['kerupuk',1200,668],['dangdut',650,300],['layangan',930,280],['kipas',350,680],['foto',800,300]],kt:['Sandal beda sebelah itu gaya. Nggak usah ditanya.','Dulu saya juara balap karung tiga kali.','Ayam saya itu pintar. Pintar kabur.','Saya bisa main orgen. Lagunya satu, tapi hafal.'],h:{4:'wr:sarung',9:'it:motor'}},
 sri:{dinding:'lapis',lantai:'stroberi',items:[['karpet',800,750],['sofa',620,662],['monstera',420,650],['gantung',800,250],['kulkas',1230,650],['tumblr',660,200],['lidah',860,650],['meja',1030,664]],kt:['Klepon saya resepnya rahasia. Isinya gula.','Tanaman itu harus diajak ngobrol.','Kamu makin buntel, ya. Bagus!','Kemarin Bu RT beli dua puluh cilok.'],h:{4:'wr:celemek',9:'it:gerobak'}},
 ucup:{dinding:'malam',lantai:'keramik',items:[['karpet',800,750],['kasur',1080,655],['tv',560,652],['layangan',800,260],['rak',380,650],['tumblr',1000,200],['kerupuk',760,650]],kt:['Aku bisa makan kerupuk tanpa tangan!','Topiku bisa terbang. Kalau dilempar.','PR-ku dimakan ayam. Beneran.','Kamu mau tukeran sandal kiri?'],h:{4:'wr:baling',9:'it:akuarium'}}};
let tamuId=null;
const ngambil=new Map(); // cerita yang baru saja ditolak tidak langsung ditawarkan lagi
function ngobrol(n){if(!n||!n.id)return;emit('ngobrol_'+n.id);const a=S_.crt[n.id],k=a.s===0&&crtDef(n.id)?n.id+a.i+(crtDef(n.id).tp||''):'';if(a.s===2||k&&ngambil.get(n.id)!==k){if(k)ngambil.set(n.id,k);if(temuWarga(n)){emit('ngobrol');return}}
 n.muka('happy',1.2);bukaSosial(n)}
// sapa: tombolnya ada di tiap warga, di jalan atau di dalam rumah. Sekali sehari tiap orang
const SAPAAN={kumis:['Pagi-pagi sudah rapi. Tumben.','Eh, kamu. Barusan saya hitung ikan. Kurang satu.','Nah, gitu dong. Sopan.'],sri:['Eh, Sayang! Sudah makan belum?','Halo, halo. Wangi kamu hari ini.','Mampir ke rumah, ya. Berantakan sih.'],ucup:['Woi!','Eh, kamu! Balapan yuk!','Yo! Sandalku sebelah lihat nggak?'],rt:['Selamat datang di RT 05. Eh, kamu.','Halo. Iurannya jangan lupa.','Bagus. Warga yang ramah saya catat.']};
function sapa(n){const k=n.id;if(S_.salam[k]===hariG())return;S_.salam[k]=hariG();me.dir=n.x>me.x?1:-1;n.dir=-me.dir;me.muka('happy',1.6,{arm:.7});n.muka('happy',1.6,{arm:.7});me.talk(PK([['…halo.','Anu… permisi.'],['Halo!','Permisi…'],['Halo! Apa kabar?','Hai, hai!'],['Sini, sapa aku balik.','Halo, rakyatku.'],['Kamu boleh menyapaku.','Aku lewat. Hormat.']],sifat()));jeda(1).then(()=>n.talk(pick(SAPAAN[k]),2.4));X.menang();naik('sosial',12);hati((me.x+n.x)/2,n.y-130,5);koin(3,n.x,n.y-150);emit('salam');emit('salam_'+k);xp(4);ahliX('gaul',2);dekat(k,.6);lewat(JAM.salam);bukaSosial(n)}
// alasan bertamu: rumahnya berantakan, dan mereka senang dibantu
function beresTamu(s){const A_=ADEGAN.tamu;me.walk(s.x+(me.x<s.x?-62:62),s.y+2,350).then(async ok=>{if(!ok||!A_.brs.includes(s))return;const my=tok;me.dir=s.x>me.x?1:-1;for(let i=0;i<2;i++){me.sv+=2.4;me.rot=.12;X.gosok();desis(.12,.3,1800);debu(s.x,s.y,5,'#c9b8a4');await jeda(.1);me.rot=0;await jeda(.12);if(tok!==my)return}
  A_.brs=A_.brs.filter(q=>q!==s);X.pop();if(A_.brs.length)return void(R()<.5&&tamu.talk(pick(['Aduh, jadi enak.','Yang itu dari kemarin.','Rajin banget.','Makasih, ya.'])));
  const k=tamuId;S_.salam['b'+k]=hariG();lewat(.4);tamu.muka('happy',2,{arm:1});me.muka('happy',2,{arm:1});X.menang();bintang(tamu.x,tamu.y-150,16);const f=pick({kumis:['bakso','telur'],sri:['klepon','nasi'],ucup:['cilok','doger']}[k]);S_.food[f]=(S_.food[f]||0)+1;koin(5,tamu.x,tamu.y-150);tamu.talk(`Bersih! Nih, ${FOOD[f].n.toLowerCase()} buat kamu.`,3);dekat(k,2.5);xp(6);naik('sosial',12);naik('bersih',-4);emit('bantu')})}
// kado paling banyak dua kali seminggu per orang, kecuali waktu ulang tahunnya
const kadoM=k=>{const m=mingguKunci(),q=S_.kdm&&S_.kdm.k===m?S_.kdm:S_.kdm={k:m,n:{}};return q.n},bisaKado=k=>lagiUltah(k)&&!kaliH('kd_'+k)||kaliH('kd_'+k)<(jago('gaul',6)?2:1)&&(kadoM(k)[k]||0)<(jago('gaul',6)?4:2)||kaliH('kd_'+k)<2&&tungguKado(k);
const alasanKado=k=>kaliH('kd_'+k)?'Aduh, tadi kan sudah. Besok-besok lagi, ya.':'Minggu ini sudah kenyang dikasih kamu.';
function kasihKe(n,id){if(!n||n.makan||!(S_.food[id]>0))return;const k=n.id,my=tok;if(!bisaKado(k)){n.talk(alasanKado(k));return}tambahH('kd_'+k);kadoM(k)[k]=(kadoM(k)[k]||0)+1;S_.food[id]--;n.stop();n.makan={id,b:0,t:.3,f:()=>{n.muka('happy',1.6,{arm:1});n.talk(terimaKado(k,id,n),2.6);hati(n.x,n.y-180,suka(k,id)<0?1:6);xp(4);ahliX('gaul',4);emit('ngobrol');emit('kado');emit('kado_'+k);if(IKAN[id])emit('kadoikan_'+k);if(BIBIT[id])emit('kadopanen_'+k);jeda(1.6).then(()=>{if(tok===my&&SOSP===n&&mode==='sosial')bukaSosial(n)})}};bukaSosial(n,'makan')}
ADEGAN.tamu={w:1600,
 dekati(f){const n=tamu;me.walk(n.x-132,n.y+2,340).then(o=>{if(o&&tamu===n){me.dir=1;n.dir=-1;f(n)}})},
 dock:()=>[['ui:ngobrol','Ngobrol',()=>ADEGAN.tamu.dekati(ngobrol)],['ui:kado','Kasih',()=>ADEGAN.tamu.dekati(n=>bukaSosial(n,'kasih'))],...(tamuId==='kumis'?[['um:lumutk','Belajar',belajarRacik]]:[]),['ui:emot','Emot',dokEmot],['ui:kampung','Pulang',()=>pergi('desa',tamuId)]],
 masuk(k){tamuId=k;mode=null;DRM[k]=Math.max(DRM[k]||0,jamK()+1.5);const r=RT_[k];this.items=r.items.map(([k,x,y])=>({k,x,y}));tamu=npc(k,{x:900,y:742});this.brs=S_.salam['b'+k]===hariG()?[]:[[250,770],[560,752],[1010,790],[1290,756]].map(([x,y])=>({k:pick(SMPK),x:x+rnd(-50,50)|0,y}));tamu.dir=-1;Object.assign(me,{x:1450,y:650,z:0,bz:0,dir:-1,hold:null,foam:[]});me.walk(740,752,330).then(o=>{me.dir=1});tampil(1,1,0);jeda(.8).then(()=>{if(!tamu)return;tamu.talk(pick(['Eh, ada '+S_.nama+'!','Wah, tamu!','Masuk! Maaf, berantakan.',k==='kumis'?'Ikan asin sudah saya umpetin.':k==='sri'?'Kleponnya jangan dilirik terus.':'Jangan kejar aku lagi, ya.']));tamu.muka('happy',1.6,{arm:1})})},
 keluar(){DRM[tamuId]=jamK()+.75;tamu=null;mode=null;SOSP=null},batal(){if(mode==='sosial')return tutupSosial();mode=null;tray()},fokus:()=>820,
 step(dt){tamu.step(dt);me.dirt=clamp((45-S_.st.bersih)/60,0,.6);if(mode!=='sosial'&&!tamu.path&&!tamu.say&&!tamu.makan&&R()<dt*.12)tamu.talk(pick(RT_[tamuId].kt),3)},
 draw(c,dt){const r=RT_[tamuId];gambarRuang(c,{W:1600,jd:JD3,pt:[[1470,'Keluar']],kunci:'tamu',dinding:r.dinding,lantai:r.lantai,items:this.items,aktor:[{y:me.y,f:()=>gambarBuntel(c,me)},{y:tamu.y,f:()=>petLain(c,tamu)},...this.brs.map(q=>({y:q.y,f:()=>gambarSampah(c,q)}))]},dt);tandaWarga(c,tamu);balon(c,me);balon(c,tamu)},
 down(x,y){if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},move:Hm.move,up:Hm.up,
 tap(x,y){if(mode==='sosial'&&!$('#tray').matches('.sbk'))return tutupSosial();if(mode)return;const br=ADEGAN.tamu.brs.find(s=>abs(s.x-x)<44+JARI&&y>s.y-58-JARI&&y<s.y+14+JARI);if(br)return beresTamu(br);if(tamu.kena(x,y))return this.dekati(ngobrol);if(abs(x-1470)<80&&y<660){me.walk(1470,650,360).then(o=>o&&pergi('desa',tamuId));return}const i=kenaItem(this.items,x,y);if(i){i.gy=.4;X.klik();tamu.talk('Hati-hati, itu '+ITEM[i.k].n.toLowerCase()+' kesayangan.');return}if(y>610)me.walk(clamp(x,90,1510),clamp(y,650,815),320)}};

// ---------- TOKO ----------
const hargaP=p=>pajak(Math.max(1,Math.round(p*diskon()))),jualI=k=>Math.max(1,Math.round((ITEM[k].p>>1)*(1-PPN)));
AKSI.beli=k=>{if(!bayar(hargaP(ITEM[k].p)))return;S_.inv[k]=(S_.inv[k]||0)+1;X.koin();toast(`${ITEM[k].n} masuk gudang. Pajang lewat Hias.`);emit('beli');xp(5);lembar.segar()};
AKSI.mkn=k=>{if(!bayar(hargaM(k)))return;S_.food[k]=(S_.food[k]||0)+1;X.koin();simpan();lembar.segar()};
// makin banyak barang yang sama dijual sehari, makin murah. Besok harganya balik lagi
// bahan mentah dijual murah sekali, masakan harganya penuh
const MTH=.3;
const jnsJ=k=>FOOD[k].ikan||/nila|lele|gurame/.test(k)?'ikan':BIBIT[k]?'kebun':FOOD[k].ms?'masak':'';
const naikJ=k=>{const j=jnsJ(k);return j==='ikan'?(dobelIkan()?3:1)*(1+ahli('pancing')*.04):j==='kebun'?1+ahli('kebun')*.04:j==='masak'&&jago('masak',9)?1.2:1};
const hargaJ=(k,d=0)=>Math.max(1,Math.round(FOOD[k].jual*(mentah(k)?MTH:1)*naikJ(k)*Math.max(.5,1-(kaliH('j_'+k)+d)*.05)*(1-PPN)));
const hargaSemua=k=>{let t=0;for(let i=0;i<S_.food[k];i++)t+=hargaJ(k,i);return t};
AKSI.jual=(k,ss)=>{if(!lagiBuka('toko')||!(S_.food[k]>0)||!FOOD[k].jual)return;const n=ss?S_.food[k]:1;let t=0;for(let i=0;i<n;i++){t+=hargaJ(k);tambahH('j_'+k)}S_.food[k]-=n;koin(t);if(kenaPj()){const p=Math.max(1,Math.round(t/(1-PPN)-t));S_.pjk=(S_.pjk||0)+p;S_.pjb=(S_.pjb||0)+p;struk(t+p,p,t,1)}emit('jual',n);lembar.segar()};
AKSI.ruang=(g,k)=>{const D=g==='dn'?DINDING:LANTAI;if(!S_[g].includes(k)){if(!bayar(pajak(D[k].p)))return;S_[g].push(k);X.koin();xp(5)}const j=g==='dn'?0:1;if(ZNP<0||zonaR(S_.rl,S_.ex).length<2){S_[j?'lantai':'dinding']=k;for(const i in S_.rz){S_.rz[i][j]='';if(!S_.rz[i][0]&&!S_.rz[i][1])delete S_.rz[i]}}else{const r=S_.rz[ZNP]||(S_.rz[ZNP]=['','']);r[j]=k}lap.clear();simpan();X.pop();lembar.segar()};
AKSI.baju=k=>{const b=BAJU[k];if(!S_.baju.includes(k)){if(!bayar(pajak(b.p)))return;S_.baju.push(k);X.koin();xp(5)}S_.wear[b.s]=S_.wear[b.s]===k?null:k;me.wear=S_.wear;potret();me.muka('happy',1.4);simpan();lembar.segar()};
// profil jadi kepala bukunya: foto, nama, level, baru deretan tab
const kepalaP=()=>`${ic('ui:aku')}<div><h2>${esc(S_.nama)}</h2><span class="lv">Level ${S_.lv}, ${esc(S_.gelar.length?S_.gelar[S_.gelar.length-1]:SIFAT[sifat()].n)}</span><span class="xpp"><u style="width:${S_.xp/butuh(S_.lv)*100}%"></u></span></div><button data-a="nama" aria-label="Ganti nama">${ic('ui:pensil')}<span>Ganti nama</span></button>`;
function bukaProfil(tab,tm){TMK=tm||null;lembar('Buku '+S_.nama,[['diri','Keadaan'],['ahli','Jago'],['teman','Teman'],['kol','Koleksi']],t=>{if(t!=='teman')TMK=null;queueMicrotask(tandaTab);return({diri:isiKeadaan,ahli:isiAhli,teman:isiTeman,kol:isiKoleksi})[t]()},tab||(siapKol()?'kol':'diri'),kepalaP)}
// ---------- bahasa: halaman Inggris ada di folder en/, simpanannya sama ----------
const BHS_=window.BHS==='en'?'en':'id',AKAR=BHS_==='en'?'../':'',ALMT=()=>location.pathname.replace(/\/en\/(index\.html)?$/,'/');
AKSI.bhs=async k=>{if(k===BHS_||AKSI.bhs.t)return;const pg=()=>{try{localStorage.setItem('buntel-bahasa',k)}catch(e){}if(S_.jadi)simpan();location.href=(k==='en'?'en/':'../')+location.search};
  if(k!=='en'||!/^http/.test(location.protocol))return pg();
  // halaman Inggris diambil dulu, jadi tidak mungkin pindah ke halaman kosong
  AKSI.bhs.t=1;toast('Loading English…');try{const r=await fetch('en/index.html');if(!r.ok)throw 0;await r.text();pg()}catch(e){toast('Butuh internet sekali untuk mengambil bahasa Inggris.')}AKSI.bhs.t=0};
function setelan(){const main_=S_.jadi&&sceneName!=='judul',lm=bacaLokal(KLAMA);lembar('Pengaturan',null,()=>{
  const sk=(a,t,on)=>`<button data-a="${a}" role="switch" aria-checked="${!!on}">${t}<i class="skl${on?' on':''}"></i></button>`,br=(a,t,v,m='')=>`<button data-a="${a}" class="${m}">${t}<b>${v}</b></button>`,kl=(t,L_,k='')=>{const q=L_.filter(Boolean).join('');return q||k?`<h3 class="sth">${t}</h3>${q?`<div class="set">${q}</div>`:''}${k?`<p class="stk">${k}</p>`:''}`:''};
  // namanya ditulis dalam bahasanya sendiri, supaya ketemu walau belum bisa membaca bahasa yang lagi dipakai
  const bh=(k,n,m='')=>`<button data-a="bhs|${k}" role="radio" aria-checked="${BHS_===k}"><span class="bhsn">${n}${m}</span><i class="bhsp${BHS_===k?' on':''}"></i></button>`;
  return kl(BHS_==='en'?'Language / Bahasa':'Bahasa / Language',[bh('id','Indonesia','<em>Recommended</em>'),bh('en','English')])
  +kl('Suara',[sk('set|musik','Musik',A.musik),sk('set|sfx','Efek suara',A.sfx),sk('set|alam','Suara alam',A.alam)])
  +(SENTUH?kl('Layar',[...LYP.map(([k,n,t])=>`<button data-a="layar|${k}" role="radio" aria-checked="${layarK()===k}"><span class="bhsn lyn">${n}<small>${t}</small></span><i class="bhsp${layarK()===k?' on':''}"></i></button>`),KBL()&&KBL().putar()!==0&&br('balikl','Gambarnya kebalik?','Balik')]):'')
  +kl('Permainan',[S_.jadi&&tbJam(),!window.APK&&DLP().fullscreenEnabled&&!matchMedia('(display-mode:standalone)').matches&&sk('penuh','Layar penuh',DLP().fullscreenElement),main_&&br('tutorial','Ajari lagi caranya','Tutorial')])
  +kl('Buntelmu',[S_.jadi&&br('nama','Ganti nama',esc(S_.nama)),lm&&!COBA&&br('lama','Balikin Buntel lama',esc(String(lm.nama).slice(0,12))),main_&&S_.rl&&br('gubuk','Ulang dari gubuk','Koleksi tetap ikut')])
  +(COBA?'':kl('Simpanan',[AWN.siap()&&br('akun','Akun Google',AWN.akun()?esc(AWN.akun().e):'Masuk'),br('kode','Pindah ke perangkat lain','Kode simpanan')],S_.jadi?`Tersimpan otomatis di ${simpanDi}${AWN.akun()&&AWN.st==='nyala'?' dan akun Google':''}${!lokal&&!db?', tapi browser ini menolak menyimpan':''}. Hari ke-${S_.hg} di kampung.`:''))
  +kl('Lainnya',[window.WEB&&window.WEB.tombol(),br('privasi','Kebijakan privasi','Baca'),main_&&br('kemenu','Ke menu utama',COBA?'':'Otomatis tersimpan')])
  +(S_.jadi&&(BYR.h.hapus_iklan||S_.ni)?kl(window.APK?'Siaran warga':'Iklan',[S_.ni?`<p>Sudah dihapus. Makasih, ya!</p>`:br('hpi',window.APK?'Hapus siaran warga':'Hapus iklan',esc(BYR.h.hapus_iklan))],S_.ni?'':'Bayar sekali. Semua hadiahnya langsung dapat tanpa nonton.'):'')})}
document.head.insertAdjacentHTML('beforeend',`<style>
.sth{font:400 19px/1.2 "Cherry Bomb One",sans-serif;margin:18px 4px 8px;color:var(--ink)}.sth:first-child{margin-top:2px}.stk{font-size:14px;color:var(--soft);margin:8px 4px 0}
#isi .set:not(:has(.kue)){gap:0;border-radius:18px;overflow:hidden;background:#ffe6ea}#isi .sth+.set button{border-radius:0;background:none;width:100%;min-height:52px}#isi .sth+.set>*+*{border-top:2px solid #fff8ee}#isi .sth+.set p{padding:10px 18px}
.skl{flex:none;width:52px;height:30px;border-radius:15px;background:#d9c3c9;position:relative;transition:background .15s}.skl::after{content:"";position:absolute;left:4px;top:4px;width:22px;height:22px;border-radius:50%;background:#fffdf7;box-shadow:0 2px 0 rgba(75,33,54,.22);transition:translate .15s}.skl.on{background:var(--talas)}.skl.on::after{translate:22px 0}
.bhsn{display:flex;align-items:center;gap:8px}.bhsn em{font:600 12px/1 Fredoka,sans-serif;color:#fff;background:var(--talas);border-radius:8px;padding:4px 7px 5px}.bhsp{flex:none;width:28px;height:28px;border-radius:50%;background:#fffdf7;border:3px solid #d9c3c9}.bhsp.on{border:8px solid var(--talas)}
.lyn{display:grid;gap:1px;text-align:left}.lyn small{font-weight:600;font-size:14px;color:var(--soft);line-height:1.25}
html.kbp :is(#isi,#tray .baris,.ub,.hsk,.tgg,.sub,.dnb){touch-action:pan-x pan-y!important}
.hpk{display:block;margin:12px auto 0;min-height:44px;padding:4px 14px;font-weight:700;font-size:14px;color:var(--soft);text-decoration:underline;text-underline-offset:3px;background:none}
#inggrisb{min-height:44px;padding:0 18px;border-radius:14px;background:rgba(75,33,54,.82);color:var(--santan);font-weight:800;justify-self:center}
</style>`);
// arah layar: gamenya dibuka di dalam bingkai yang diputar (web-src/0-layar.js), bukan dikunci lewat sistem HP
const LYP=[['auto','Otomatis','Ikut putaran HP'],['tegak','Tegak','Nggak ikut muter waktu tiduran'],['datar','Mendatar','Selalu melebar']],KLYR='buntel-layar';
const KBL=()=>{try{return self!==top&&top.KB_LAYAR||null}catch(e){return null}},layarK=()=>{try{const k=localStorage.getItem(KLYR);return k==='tegak'||k==='datar'?k:'auto'}catch(e){return'auto'}};
// dokumen yang dipakai untuk layar penuh: bingkainya, bukan isinya
const DLP=()=>KBL()?top.document:document;
AKSI.layar=k=>{if(k===layarK())return;try{k==='auto'?localStorage.removeItem(KLYR):localStorage.setItem(KLYR,k);localStorage.removeItem(KLYR+'-coba')}catch(e){return void toast('Browser ini menolak menyimpan pilihannya.')}if(S_.jadi)simpan();const b=KBL();if(b){b.ubah(k);return setTimeout(()=>lembar.segar&&lembar.segar(),250)}
 // pertama kali dipilih, gamenya perlu dibuka ulang sebentar. Sesudah itu gantinya langsung
 toast('Sebentar, layarnya disiapkan…');try{sessionStorage.setItem('buntel-lanjut',COBA?'':'1')}catch(e){}setTimeout(()=>location.reload(),500)};
AKSI.balikl=()=>{const b=KBL();b&&b.balik();setTimeout(()=>lembar.segar&&lembar.segar(),250)};
AKSI.privasi=()=>lembar('Kebijakan privasi',null,()=>`<p><b>Simpanan game ada di perangkatmu.</b> ${AWN.siap()?'Kalau kamu masuk dengan Google, salinannya dan alamat emailmu juga disimpan di Firebase milik Google, supaya bisa dilanjutkan di perangkat lain. Bisa dihapus kapan saja lewat Akun Google di Pengaturan. Tidak ada iklan pihak ketiga atau pelacak.':'Nama Buntel, rumah, dan koinnya tidak kami kumpulkan. Tidak ada akun, iklan pihak ketiga, atau pelacak.'}</p>${window.APK?'':'<p><b>Main bareng itu pilihan.</b> Kalau dipakai, nama Buntel, isi rumah, dan emotnya dikirim ke teman sekamar lewat server perantara umum. Nggak ada chat atau suara.</p>'}<p>Halaman lengkapnya butuh internet.</p><div class="aksi"><a class="kue utama" style="display:inline-grid;place-items:center;text-decoration:none;color:inherit" href="${AKAR}${window.APK?'../':''}privasi.html${window.BHS==='en'?'#en':''}" target="_blank" rel="noopener">Baca lengkapnya</a></div>`);
AKSI.nama=()=>{lembar('Ganti nama',null,()=>`<div class="hasil">${ic('ui:aku')}</div><input id="ganti-nama" maxlength="12" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-label="Nama baru" value="${esc(S_.nama)}"><div class="aksi"><button class="kue" data-a="tutup">Nggak jadi</button><button class="kue utama" data-a="namaya">Simpan nama</button></div>`);const i=$('#ganti-nama');i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();AKSI.namaya()}};if(!SENTUH){i.focus();i.select()}};
AKSI.namaya=()=>{const n=$('#ganti-nama').value.replace(/\s+/g,' ').trim().slice(0,12);if(!n){X.kalah();return toast('Namanya jangan kosong, ya.')}const beda=n!==S_.nama;S_.nama=n;simpan();hud();siapJudul();tutup.f=null;tutup();X.menang();if(beda&&sceneName!=='judul'){me.muka('happy',1.6,{arm:1});me.talk(`Sekarang aku ${n}!`,3)}else toast('Namanya '+n+'.')};
AKSI.set=k=>{A[k]=!A[k];if(A.m)A.m.gain.value=A.musik?VMUS:0;if(A.a)A.a.gain.value=A.alam?VALM:0;if(k==='musik'&&A.c){hentiLagu();henR(.05);RKJ=0}try{localStorage.setItem('buntel-suara',JSON.stringify([A.sfx,A.musik,A.alam]))}catch(e){}lembar.segar()};
AKSI.penuh=()=>{const D=DLP(),p=D.fullscreenElement?D.exitFullscreen():D.documentElement.requestFullscreen();Promise.resolve(p).then(()=>setTimeout(()=>lembar.segar&&lembar.segar(),200)).catch(()=>toast('Browser ini nggak bisa layar penuh.'))};
function bukaKode(){lembar(!S_.jadi&&AWN.siap()&&!AWN.akun()?'Lanjutkan game':'Kode simpanan',null,()=>`${!S_.jadi&&AWN.siap()&&!AWN.akun()?`<div class="akg"><p>Pernah masuk dengan Google? Simpananmu ada di sana.</p>${AWN.tbG()}</div><p class="atau">atau</p>`:''}${S_.jadi?`<p>Salin kode ini, lalu tempel di Kampung Buntel di perangkat lain. Isinya ${esc(S_.nama)}, rumah, dan semua koinnya.</p><textarea class="kode" id="kode-ini" readonly aria-label="Kode simpanan kamu">${esc(keKode())}</textarea><div class="aksi"><button class="kue utama" data-a="salin">Salin kode</button></div>`:''}<p>${S_.jadi?'Atau p':'P'}unya kode dari perangkat lain? Tempel di sini.</p><textarea class="kode" id="kode-lain" aria-label="Tempel kode simpanan" placeholder="BUNTEL1…"></textarea><div class="aksi"><button class="kue ${S_.jadi?'':'utama'}" data-a="pakai">Pakai kode ini</button></div>`)}
AKSI.kode=bukaKode;AKSI.salin=()=>{const t=$('#kode-ini');t.focus();t.select();const f=()=>{try{document.execCommand('copy')?toast('Kode tersalin.'):toast('Tekan lama kodenya, lalu pilih Salin.')}catch(e){toast('Tekan lama kodenya, lalu pilih Salin.')}};navigator.clipboard?navigator.clipboard.writeText(t.value).then(()=>toast('Kode tersalin.'),f):f()};
let calon=null;AKSI.pakai=()=>{calon=dariKode($('#kode-lain').value);if(!calon){X.kalah();toast('Kodenya nggak kebaca. Salin ulang dari awal sampai akhir.');return}if(!S_.jadi)return AKSI.ganti();lembar('Ganti Buntel?',null,()=>`<p><b>${esc(S_.nama)}</b> level ${S_.lv} di perangkat ini bakal diganti <b>${esc(calon.nama)}</b> level ${calon.lv}.</p><div class="aksi"><button class="kue" data-a="tutup">Nggak jadi</button><button class="kue utama" data-a="ganti">Ganti</button></div>`)};
AKSI.ganti=()=>{if(!calon)return;tutup.f=null;tutup();mode==='hias'||mode==='mandi'?Hm.batal():0;{const k=bacaLokal(KUNCI);if(k&&k.id!==calon.id)try{localStorage.setItem(KLAMA,JSON.stringify(k))}catch(e){}}pakaiSimpanan(calon);calon=null;X.menang();masukRumah()};
$('#badge').onclick=()=>{audio();X.klik();if(mode!=='rt')bukaProfil()};$('#set').onclick=()=>{audio();X.klik();setelan()};$('#quest').onclick=()=>{audio();X.klik();if(mode!=='rt')bukaPin(1)};
