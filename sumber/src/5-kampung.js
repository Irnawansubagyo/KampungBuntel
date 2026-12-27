// ===================================================================
// HALAMAN, KAMPUNG, TETANGGA, TOKO, PROFIL
// ===================================================================
const lampuJ={};
function gambarJauh(c,W){gambarLangit(c,W);const w=2000,g=Math.max(0,W-VW),tr=Math.min(w-VW,g*.5),u=g?clamp(cam.x/g,0,1):0;const x0=cam.x-tr*u-(w-VW-tr)*.35;c.drawImage(lapis_('jauh',w,640,c=>{RATA=1;try{jauh(c,w)}finally{RATA=0}redamK(c.canvas,REDAM.jauh)}),x0,0,w,640);asapK(c,x0,w/2000)}
const teratai=(c,x,y,r=50,k='#4fa457')=>{const p=new Path2D();p.moveTo(x,y);p.ellipse(x,y,r,r*.36,0,.35,TAU-.2);p.closePath();S(c,p,k,3)}
const nyalaJ=(c,k)=>{const n=gelap(S_.tod);if(n<.2||!lampuJ[k])return[];const r=[];for(const[x,y,w,h]of lampuJ[k])r.push([x+w/2,y+h/2,130,'#ffb84a']);return r};

// ---------- HALAMAN ----------
const BIBIT={tomat:{p:5,d:150,n:2,lv:1},jagung:{p:12,d:600,n:2,lv:3},semangka:{p:22,d:1500,n:2,lv:6}};
const PLOT=[0,1,2,3,4,5].map(i=>({x:1090+i%3*160-(i>2?30:0),y:i>2?800:695}));
let lubang=[],gali=0,plotP=-1;
const umur=p=>clamp((Date.now()-p.t)/1000/p.d,0,1);
function bgHalaman(c,W){rumputBatu(c,W,560,900,'#8fd06f');F(c,P('M0,900V850Q500,820 900,860T1600,846V900Z'),'#7cc45f');
  for(let x=318;x<W+40;x+=16){L(c,P(`M${x},640l74,-150`),'#b8935a',7);L(c,P(`M${x+74},640l-74,-150`),'#9d7a46',7)}F(c,rr(300,474,W,18),'#8fd06f');for(const y of[486,556,622])S(c,rr(318,y,W,10),'#c9a468',3);for(let x=330;x<W+20;x+=168)S(c,rr(x-7,470,14,174),'#8f6c3e',3);
  F(c,P(`M330,638H${W+20}V652H342Z`),'rgba(58,26,51,.16)');luar(c,170,620,1.62,S_.rm);jatuhB(c,301,628,10,110);tapak(c,301,628,22);S(c,rr(296,520,10,108,3),'#8a5430',3);papan(c,300,532,S_.rm==='kolong'?'Masuk':'Rumah','#fff3ea',22);
  pohon(c,520,628,1.25);pisangP(c,1500,618,1.15);
  // jemuran
  for(const x of[690,980]){jatuhB(c,x,630,10,190);tapak(c,x,630,24);S(c,rr(x-5,440,10,190,3),'#b8803f',3)}jatuhB(c,875,626,110,70);tapak(c,875,627,122);
  // sumur
  S(c,rr(820,560,110,66,10),'#b9b3c4',7,c=>{for(let j=0;j<4;j++)for(let i=0;i<6;i++)L(c,rr(812+i*24+(j%2)*12,560+j*18,22,16,3),'rgba(80,50,90,.25)',2)});S(c,el(875,562,57,15),'#8f879e',3);F(c,el(875,563,44,10),'#2f4a6e');for(const u of[-50,50])S(c,rr(870+u,470,10,96,2),'#8a5430',3);S(c,rr(812,466,126,11,3),'#a8683a',3);S(c,el(875,484,11),'#7a7288',3);L(c,P('M868,486V520M882,486V556'),'#e6cf9a',3);S(c,P('M856,520h24l-3,24h-18Z'),'#3f8fd8',3);L(c,P('M856,521q12,-12 24,0'),'#d6dde8',2);
  semak(c,1010,636,1.1);semak(c,400,646,.9,'#5aa857');semak(c,660,640,.8);
  S(c,P('M985,650Q1240,622 1520,650Q1560,760 1500,860Q1240,884 960,856Q930,740 985,650Z'),'#b98456',9);F(c,P('M1002,664Q1240,640 1500,664Q1534,760 1484,846Q1240,866 980,842Q952,744 1002,664Z'),'#c99563');
  for(const p of PLOT){S(c,el(p.x,p.y+4,66,25),'#8a5a3a',6);for(const x of[-32,0,32])L(c,P(`M${p.x+x-10},${p.y-6}q10,16 20,16`),'rgba(50,20,20,.22)',4)}
  papan(c,1240,640,'Kebun','#fff3ea',20);for(const[x,y]of[[300,700],[450,840],[700,660],[860,850],[600,870]])for(const[a,b,k]of[[0,0,'#fff'],[14,8,'#ff8fa8'],[-12,10,'#ffd23f']])F(c,el(x+a,y+b,4.5),k)}
function tanaman(c,p,i){const o=PLOT[i],u=umur(p),b=u>=1?1+sin(T*5+i)*.04:1;c.save();c.translate(o.x,o.y);if(p.w){c.globalAlpha=.3;F(c,el(0,4,60,21),'#3a2a5a');c.globalAlpha=1}const g=sin(T*1.8+i)*.05;
  if(u<.25){for(const x of[-22,0,22]){L(c,P(`M${x},4v-9`),'#4c9a5b',4);F(c,el(x-5,-7,6,3,.5),'#8fd06f');F(c,el(x+5,-9,6,3,-.5),'#8fd06f')}}
  else{const h=lerp(.45,1,clamp((u-.25)/.6,0,1));c.scale(h*b,h*b);c.rotate(g);
   if(p.k==='tomat'){S(c,P('M-34,2C-46,-40 -22,-74 0,-78C22,-74 46,-40 34,2Z'),'#4fa457',7);if(u>=1)for(const[x,y]of[[-18,-30],[16,-46],[4,-16],[-6,-58]])S(c,el(x,y,12),'#ee4a3c',4);else if(u>.6)for(const[x,y]of[[-18,-30],[16,-46]])F(c,el(x,y,6),'#fff08a')}
   if(p.k==='jagung')for(const x of[-24,4,28]){L(c,P(`M${x},4V-96`),'#5fae4c',7);S(c,P(`M${x},-20q-34,-20 -36,-44q22,4 36,34Z`),'#6fbf5c',4);S(c,P(`M${x},-44q30,-20 34,-42q-22,4 -34,32Z`),'#6fbf5c',4);if(u>=1){c.save();c.translate(x+9,-52);c.scale(.36,.42);FOOD.jagung.g(c);c.restore()}}
   if(p.k==='semangka'){S(c,P('M-50,4C-50,-20 -20,-30 0,-20C20,-34 52,-18 50,4Z'),'#4fa457',5);if(u>=1){S(c,el(8,-18,34,28),'#3f8f46',7,c=>{for(let i=-2;i<3;i++)L(c,P(`M${8+i*13},-50q${i*7},30 0,64`),'#2b6b34',5)})}else F(c,el(0,-20,7),'#fff08a')}}
  c.restore();if(u>=1){const y=o.y-116+sin(T*4+i)*5;c.save();c.translate(o.x,y);S(c,el(0,0,23),'#fff8ee',3);c.scale(.34,.34);FOOD[p.k].g(c);c.restore()}else if(!p.w){c.save();c.translate(o.x+40,o.y-52+sin(T*4+i)*4);c.scale(.3,.3);UI.siram(c);c.restore()}}
function tanam(k){const b=BIBIT[k];if(plotP<0||S_.plot[plotP])return;if(!bayar(b.p,{tunai:1}))return;const i=plotP;plotP=-1;tray();mode=null;const o=PLOT[i];me.walk(o.x-70,o.y+4,330).then(ok=>{if(!ok){koin(b.p);return}me.dir=1;me.sv+=3;S_.plot[i]={k,t:Date.now(),d:b.d,w:0};X.gali();debu(o.x,o.y,8,'#8a5a3a');me.talk(pick(['Tumbuh yang gede, ya!','Jangan dipatok ayam.']));emit('tanam');xp(3);simpan()})}
async function galiDi(x,y){if(S_.gali<1){me.talk('Capek gali. Bentar ya.');return}const my=tok;gali=1;const ok=await me.walk(x-30,y,340);if(!ok||tok!==my){gali=0;return}me.dir=1;S_.gali--;for(let i=0;i<4;i++){me.sv+=3.4;me.rot=.16;X.gali();for(let j=0;j<6;j++)par({x:x+10,y:y-4,vx:rnd(-190,120),vy:rnd(-340,-120),g:900,l:.7,k:'remah',c:pick(['#8a5a3a','#6e4528','#a87348']),r:rnd(6,14)});await jeda(.1);me.rot=0;await jeda(.16)}lubang.push({x:x+14,y,t:T});
  const r=R();gali=0;
  if(r<.4||r>=.6&&r<.66){const n=r<.4?1+(R()*4|0):8+(R()*7|0);koin(Math.round(n*(pagi()?1.5:1)),x,y-40);me.muka('happy',1.2);if(n>7)me.talk('Harta karun!')}
  else if(r<.6){temu(undiL(Object.keys(TEMUAN).filter(k=>k!=='koki'&&k!=='ban'),k=>BOBOT[TML[k]||1]))}
  else if(r<.76){const k=pick(['tomat','cilok']);S_.food[k]=(S_.food[k]||0)+1;me.hold='fd:'+k;me.talk(k==='cilok'?'Cilok? Di dalam tanah?!':'Tomat liar!');X.pop();jeda(1.6).then(()=>me.hold=null)}
  else if(WEBB()&&R()<.7){const k=pick(['kayu','bata']),n=1+(R()*2|0);S_.bahan[k]+=n;me.hold='ui:'+k;me.talk(k==='kayu'?'Kayu bagus, nih!':'Nemu bata!');tulis(x,y-60,'+'+n+' '+k);X.pop();jeda(1.6).then(()=>me.hold=null)}
  else{me.talk(pick(['Cuma cacing.','Kosong. Tanah doang.','Eh, ini akar.']));me.muka('open',1.4,{m:'sad'})}
  naik('bersih',-5);S_.st.perut=Math.max(0,S_.st.perut-1.5);tenaga(1.4);emit('gali');xp(2)}
function temu(k){const b=!S_.album[k];S_.album[k]=(S_.album[k]||0)+1;me.hold='tm:'+k;me.muka('wow',1.8,{arm:1});X.menang();bintang(me.x,me.y-230,14);me.talk(TEMUAN[k][0]+'!');if(b)koleksiBaru('tmu',TEMUAN[k][0]);else{const n=[0,3,6,14,40][TML[k]||1];toast(`${TEMUAN[k][0]} dobel, ditukar ${n} koin`);koin(n,me.x+60,me.y-160)}emit('album');jeda(2).then(()=>me.hold=null);simpan()}
ADEGAN.yard={w:1600,
 dock:()=>[['ui:rumah','Rumah',()=>pergi('home','yard')],['ui:perut','Makan',trayMakan],['ui:tugas','Misi',()=>bukaPin()],['ui:kampung','Kampung',()=>pergi('desa')]],
 masuk(){mode=null;Object.assign(me,{x:210,y:660,z:0,bz:0,dir:1,hold:null,foam:[]});me.walk(560,740);tampil(1,1,0);lubang=[];aiT=5;gali=0;jatuhMasuk();jatuhBaru('yard');KNG=[];srgMasuk();this.ay={x:900,y:700,z:0,dir:1,t:0,run:1,hp:9,l:1e9,vz:0,tx:700,ty:700,s:.9,j:9}},
 batal(){mode=null;plotP=-1;tray()},
 step(dt){me.dirt=clamp((45-S_.st.bersih)/60,0,.6);const a=this.ay;if(a.d>0){a.d-=dt;a.run=0;a.t+=dt}else{a.run=1;stepAyam(a,dt*.5,960,0);if(R()<dt*.5)a.d=rnd(1,3)}lubang=lubang.filter(l=>T-l.t<40);jatuhStep(dt);kunangStep(dt);srgStep(dt);
  if(!mode&&!me.path&&!me.say&&!gali){aiT-=dt;if(aiT<0){aiT=rnd(4,8);R()<.4?me.talk(pick(['Ada yang ketanam di sini.','Hmm, tanahnya wangi.','Jemuran siapa nih?','Ayamnya ngeliatin aku.'])):me.walk(rnd(380,900),rnd(680,800))}}},
 draw(c,dt){gambarJauh(c,1600);gambarBg(c,'halaman',1600,bgHalaman);
  L(c,P('M690,452Q835,480 980,452'),'#fff',3);[['#e2577a',730],['#fff8ee',790],['#3f8fd8',850],['#ffc84a',915]].forEach(([k,x],i)=>{const w=sin(T*2.2+i)*8,y=468-abs(x-835)*.06;S(c,P(`M${x-24},${y}H${x+24}Q${x+24+w*.6},${y+34} ${x+22+w},${y+68}H${x-22+w}Q${x-24+w*.6},${y+34} ${x-24},${y}Z`),k,5);for(const d of[-18,18])S(c,rr(x+d-3,y-8,6,14,2),'#d8b27a',2)});
  for(const l of lubang){c.globalAlpha=clamp((40-T+l.t)/4,0,1);F(c,el(l.x,l.y+2,34,12),'#5a3520');F(c,el(l.x,l.y+5,26,7),'#3a2016');for(const[a,b]of[[-32,4],[30,6],[-20,12],[18,13]])F(c,el(l.x+a,l.y+b,9,6),'#8a5a3a');c.globalAlpha=1}
  const D=[[me.y,()=>gambarBuntel(c,me)],[this.ay.y,()=>drawAyam(c,this.ay)]];S_.plot.forEach((p,i)=>p&&D.push([PLOT[i].y,()=>tanaman(c,p,i)]));for(const j of JTH)D.push([j.y,()=>gambarJatuh(c,j)]);D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());malam(c,1600,1,nyalaJ(c,'halaman'));gambarKunang(c);for(const s of SR_)gambarSrg(c,s);partikel(c,dt);balon(c,me)},
 down(x,y){if(malamKA()&&y<380&&!mode){luncur(x,Math.max(60,y));emit('kembangapi');naik('senang',1);return 1}const a=this.ay;if(abs(x-a.x)<50&&y>a.y-100&&y<a.y+16){a.d=0;a.vz=380;X.petok();a.tx=rnd(260,940);for(let i=0;i<5;i++)par({x:a.x,y:a.y-50,vx:rnd(-120,120),vy:rnd(-160,-40),g:200,l:1,k:'bulu',r:9});return 1}const kn=kenaKunang(x,y);if(kn){tangkapKunang(kn);return 1}if(!kenaJatuh(x,y)&&!me.kena(x,y)&&y<720&&ketukSrg(x,y))return 1;if(kenaJatuh(x,y))return 0;if(me.kena(x,y)&&!gali){usap={x,y,d:0,n:0};return 1}},
 move:Hm.move,up:Hm.up,
 tap(x,y){if(gali||me.makan)return;const jt=kenaJatuh(x,y);if(jt)return pungut(jt);if(x<260&&y<660){me.walk(170,640,340).then(o=>o&&pergi('home','yard'));return}
  const i=PLOT.findIndex(p=>abs(p.x-x)<72+JARI*.3&&y<p.y+30+JARI*.5&&y>p.y-(S_.plot[PLOT.indexOf(p)]?120:34));
  if(i>=0){const p=S_.plot[i],o=PLOT[i];if(!p){plotP=i;mode='bibit';tray(`<div class="jdl"><b>Tanam apa?</b>Siram biar dua kali lebih cepat.</div><div class="baris">${Object.entries(BIBIT).map(([k,b])=>`<button class="ub" style="width:92px" data-bn="${k}" ${S_.lv<b.lv?'disabled':''}>${ic('fd:'+k)}${FOOD[k].n}<span>${S_.lv<b.lv?'Level '+b.lv:b.p+' koin'}</span></button>`).join('')}</div>`);return}
   me.walk(o.x-72,o.y+4,360).then(ok=>{if(!ok||S_.plot[i]!==p)return;me.dir=1;if(umur(p)>=1){const n=BIBIT[p.k].n;S_.plot[i]=0;S_.food[p.k]=(S_.food[p.k]||0)+n;X.pop();for(let j=0;j<n;j++)par({x:o.x+j*24-12,y:o.y-50,vx:rnd(-70,70),vy:-380,g:800,l:.9,k:'fd:'+p.k,r:52,vr:2,rot:0});tulis(o.x,o.y-110,'+'+n+' '+FOOD[p.k].n);me.muka('happy',1.3,{arm:1});emit('panen',n);xp(5);simpan()}
    else if(!p.w){p.w=1;const s=p.d*(1-umur(p))/2;p.t=Date.now()-(p.d-s)*1000;X.basah();for(let j=0;j<16;j++)par({x:o.x+rnd(-50,50),y:o.y-110,vy:rnd(100,260),g:500,l:.5,k:'tetes',r:rnd(5,9)});me.sv+=2;emit('siram');simpan()}else me.talk(`Sabar, ${Math.ceil(p.d*(1-umur(p)))} detik lagi.`)});return}
  if(y>640&&x>270&&x<930){galiDi(x,clamp(y,670,840));return}if(y>620)me.walk(clamp(x,90,1530),clamp(y,650,840),320)}};

// ---------- KAMPUNG ----------
const XSK=window.WEB_BARENG?5830:3760,XLP=XSK+590;
const TEMPAT=[{x:300,n:'home'},{x:760,n:'toko'},{x:1210,n:'kumis'},{x:1730,n:'lapangan'},{x:2240,n:'sri'},{x:2700,n:'empang'},{x:3130,n:'ucup'},...(window.WEB_BARENG?[{x:3640,n:'t0'},{x:4040,n:'t1'},{x:4440,n:'t2'},{x:5060,n:'circle'}]:[]),{x:995,n:'koperasi',r:64,dx:112},{x:XSK,n:'sekolah',r:250,dx:-24},{x:XLP,n:'lapak',r:190,dx:74}];
const WD=XLP+330;
// tiang listrik; lampu jalannya menempel di sini
const TIANG=window.WEB_BARENG?[498,1476,2040,2922,3482,3842,4232,4620,5312,XSK-296,XSK+352,XLP+224]:[498,1476,2040,2922,XSK-296,XSK+352,XLP+224];
// jembatan selokan: [x, lebar]
const JMBT=[[300,104],[760,300],[995,96],[1210,104],[1730,270],[2240,104],[2700,96],[3130,104],...(window.WEB_BARENG?[[3640,104],[4040,104],[4440,104],[4800,96],[5060,120]]:[]),[XSK,130],[XLP,250]];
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
const PLG=[[-62,456,1],[8,462,1],[-70,466,.94]];
function bgDesa(c,W){const WB=window.WEB_BARENG;rumputBatu(c,W,560,660,'#86bd64');rumputBatu(c,W,836,888,'#75ad55');F(c,rr(0,884,W,16),'#75ad55');
  jalanC(c,W,672,836);S(c,rr(0,832,W,10),'#cfc3b4',3);
  // sisa cat merah putih tujuhbelasan di tepi jalan dekat lapangan
  for(let i=0;i<24;i++){const x=1360+i*34;if(lht(x,40)&&acakT(5,i)>.18)F(c,rr(x,832,34,7),i%2?'rgba(196,72,62,.72)':'rgba(250,246,236,.8)')}
  selokan(c,W,652,JMBT);for(let i=0;i<W/90;i++){const x=i*90+acakT(3,i)*60;if(lht(x,20)&&acakT(4,i)>.45)liar(c,x,650,.8,'#77a24f')}
  // gang belakang: rumah-rumah yang cuma kelihatan atapnya. Di lapangan dan empang sengaja dibiarkan terbuka ke sawah
  for(const[x,y,z,k,a,t]of[[486,604,.58,'#d9d2c4','#b08271',0],[930,586,.66,'#cfd6d2','#9d8a94',1],[1086,596,.56,'#dccfc0','#b08271',2],[1398,592,.6,'#d3d6cf','#a98778',0],[2068,594,.6,'#dacfc6','#a98778',1],[2966,590,.6,'#cdd4d6','#8f9aa8',0],[3268,596,.62,'#dccfc0','#b08271',1],...(WB?[[3470,588,.56,'#d3d6cf','#9d8a94',2],[3838,586,.66,'#dacfc6','#a98778',2],[4236,590,.62,'#cfd6d2','#b08271',1],[4622,592,.6,'#dccfc0','#8f9aa8',0],[5292,590,.62,'#d3d6cf','#b08271',2],[5420,598,.56,'#dacfc6','#9d8a94',0]]:[]),[XSK+330,592,.62,'#cfd6d2','#a98778',1],[XLP+232,590,.62,'#dccfc0','#b08271',2]])rumahJ(c,x,y,z,k,a,t);
  // tanah yang sering diinjak di depan tiap rumah
  for(const[x,w,h]of[[300,300,26],[760,470,22],[995,170,20],[1210,440,24],[1740,560,56],[2240,420,24],[3130,430,26],...(WB?[[3640,380,24],[4040,390,24],[4440,380,24],[4760,330,20]]:[]),[XSK,640,24],[XLP,460,26]])tanahL(c,x,652,w,h);
  // --- rumahku dan toko ---
  pohon(c,40,638,1.1);rumahKu(c,300,640,S_.rm);if(S_.rm!=='kolong'){potK(c,408,650,'cabai','#d9a544');potK(c,438,652,'sirih','#7aa6c9')}pepaya(c,548,634,.96);
  toko(c,760,640);
  // --- Pak Kumis: rumah lama yang terawat. Perkutut, kursi rotan, motor bebek ---
  ukurR(c,1210,640,1.02,c=>rumah(c,0,0,{w:316,k:'#b9cfc2',a:'#a2553f',b:'#5d8076',d:'#7a4a30',t:'Pak Kumis',sd:3,sn:2,bk:[['n',-104,72],['p',12],['j',104]],i:(c,x,y,w)=>{
    // tembok teras rendah
    S(c,rr(x-168,y-44,126,32),'#cdd8cc',4);S(c,rr(x-172,y-50,134,8),'#e3e0d2',2.5);for(let i=0;i<6;i++)S(c,rr(x-160+i*19,y-38,11,17),'#7d8c86',2);kusam(c,x-168,y-44,126,32,8,{t:0,r:0,b:14});for(const u of[-168,-46,152])S(c,rr(x+u,y-168,11,158),'#e3e0d2',3);
    barangL(c,'kursi',x+100,y+2,.54);potK(c,x-150,y-48,'lidah','#c9503c',.62);potK(c,x-122,y-48,'lidah','#d9a544',.62)}}));kopLuar(c,995,640);sangkar(c,1387,486,1.02);barangL(c,'motor',1424,652,.56,-1);
  // --- lapangan ---
  L(c,P('M1560,632L1612,590H1866L1924,632M1739,590V632'),'rgba(250,246,236,.7)',4);pinang(c,1772,620,.56);gapura(c,1730,650);
  // --- Mbak Sri: dapurnya selalu ngebul, kerupuknya dijemur di samping ---
  pohon(c,1986,632,1,'#5d9154');pepaya(c,2404,630,.94);
  ukurR(c,2240,638,.96,c=>rumah(c,0,0,{w:300,k:'#dfb3ae',a:'#a65f4a',b:'#a8596a',d:'#7d5a9a',t:'Mbak Sri',no:'08',sd:5,sn:3,bk:[['p',-88],['k',14],['k',102]],i:(c,x,y)=>{potK(c,x+26,y+4,'melati','#8fbcd4',.86);potK(c,x+58,y+6,'mawar','#d9a544',.86);potK(c,x+92,y+4,'melati','#c9503c',.86);potK(c,x+122,y+6,'cabai','#6f9a5c',.86);sapuL(c,x-132,y+2,.14)}}));jemurB(c,2478,634,104);jemurK(c,2462,654,.86);
  // --- empang: pisang dan kelapa tumbuh di tanah basahnya ---
  kelapa(c,2584,584,.8);pisangP(c,2862,600,.82);empangL(c,2700,642);
  // --- Dek Ucup: sepeda, ayam jago, layangan nyangkut di kabel ---
  toren(c,3318,628,.92);ukurR(c,3130,642,.94,c=>rumah(c,0,0,{w:290,k:'#b9c6d6',a:'#4f7396',b:'#6a7f9c',d:'#d9a544',r:'pelana',t:'Dek Ucup',no:'09',sd:7,sn:1,bk:[['j',-94],['p',-14],['n',84,72]],i:(c,x,y)=>{sepeda(c,x+88,y+8,.84);potK(c,x-116,y+5,'sirih','#d9a544',.86)}}));
  if(WB){jatuhB(c,3377,650,10,180);tapak(c,3377,650,22);S(c,rr(3372,486,10,166),'#7d5a42',3);papan(c,3377,500,'Gang Teman','#6f58a8',21);kurungan(c,3426,652,.8);
   ukurR(c,3640,640,.98,c=>rumah(c,0,0,{w:290,k:'#e2d6b8',a:'#5f7f62',b:'#a98a58',d:'#b04f68',no:'10',sd:9,bk:[['p',-64],['n',52,92]],i:(c,x,y)=>{kursiPl(c,x+70,y+6,'#4c8a5b');potK(c,x+116,y+5,'lidah','#d98a9a',.86);sapuL(c,x-128,y+2,.12)}}));
   ukurR(c,4040,642,1.02,c=>rumah(c,0,0,{w:286,m:'bata',r:'dak',d:'#3f7f7c',q:'#c9a878',no:'11',sd:11,bk:[['j',-92],['p',8],['j',98]],i:(c,x,y)=>{gasM(c,x-124,y+7,.92);galonA(c,x-90,y+6,.92);S(c,P(`M${x+66},${y+10}q4,-20 22,-26q20,2 30,26Z`),'#d9c49a',3);S(c,rr(x+124,y-20,26,11),'#b9614a',2);S(c,rr(x+128,y-9,26,11),'#a4503c',2)}}));pisangP(c,4236,612,.86);
   ukurR(c,4440,636,.95,c=>rumah(c,0,0,{w:292,k:'#a9c0b4',a:'#9199a6',d:'#7a4a2c',r:'seng',m:'papan',no:'12',sd:13,bk:[['p',-74],['j',26],['j',104]],i:(c,x,y)=>{sangkar(c,x-164,y-164,.94);S(c,rr(x+6,y-32,118,8),'#b8865a',3);for(const u of[14,110])S(c,rr(x+u,y-24,7,30),'#7d5236',2);potK(c,x+132,y+5,'cabai','#d9a544',.86)}}));
   posRonda(c,4800,642);wajibL(c,4668,652);pohon(c,5386,632,.98,'#5d9154')}
  // --- sekolah dan lapak ---
  if(W>3400){polisiT(c,XSK-400,674,158);rambu(c,XSK-398,654,['Pelan-pelan','banyak anak']);sekolahLuar(c,XSK,640);pagarB(c,XSK-272,XSK-74,651);pagarB(c,XSK+76,XSK+322,651);lapakLuar(c,XLP,640);pagarA(c,XLP-226,XLP-172,648,44);pohon(c,XLP+282,634,1.1)}
  for(const[x,s]of[[1928,.74],[3008-56,.7],...(WB?[[5230,.8]]:[])])semak(c,x,650,s);
  TIANG.forEach((x,i)=>tiangL(c,x,650,i));kabel(c,[-400,...TIANG,W+400],310,{b:1,l:4});
  // --- seberang jalan: kebun toga warga, jaraknya tidak diatur-atur ---
  for(let i=0,x=40;x<W;i++){const z=acakT(17,i);if(lht(x,120)){const y=880+acakT(18,i)*8|0,s=.62+acakT(19,i)*.26;if(i%9===4){for(const u of[-30,30]){tapak(c,x+u,888,14);S(c,rr(x-2+u,856,5,33),'#7d5a42',2)}papan(c,x,860,'Kebun Toga','#dfe6c8',13)}else if(z<.34)serai(c,x,y,s);else if(z<.6)talasT(c,x,y,s);else if(z<.8)potK(c,x,y,z<.7?'cabai':'lidah',i%2?'#d9a544':'#7aa6c9',.74);else{S(c,el(x,y-6,20*s,11*s),'#a89d95',4);S(c,el(x+19*s,y-3,11*s,7*s),'#998e8a',3);liar(c,x-16,y,1)}}x+=70+acakT(20,i)*170}}
const GOSIP=['Katanya Bu RT suka rumah yang bersih.','Kemarin ada yang nemu gigi palsu di halaman!','Kalau mancing, jangan ditarik terus. Putus nanti.','Kerupuk kemarin alot banget.','Siram tanaman biar cepat panen.','Buntel yang bahagia menangnya lebih banyak, lho.','Ayam saya hilang lagi. Lihat nggak?','Balap karung itu soal irama, bukan tenaga.','Sofa Mang Udin lagi bagus-bagus.'];
ADEGAN.desa={w:WD,
 dock:()=>[['ui:rumah','Rumah',()=>jalanKe('home')],['ui:toko','Toko',()=>jalanKe('toko')],['ui:krupuk','Lomba',()=>jalanKe('lapangan')],['ui:sekolah','Sekolah',()=>jalanKe('sekolah')],['ui:kerja','Kerja',()=>jalanKe('lapak')],['ui:peta','Peta',()=>bukaPeta()]],
 masuk(o){mode=null;const t=TEMPAT.find(t=>t.n===o)||TEMPAT[0];Object.assign(me,{x:t.x,y:672,z:0,bz:0,dir:1,hold:null,foam:[],karung:0,s:1,rot:0,noSh:0});me.walk(t.x+(t.n==='ucup'?-120:120),748);tampil(1,1,0);aiT=6;jatuhMasuk();
  this.o=['kumis','sri','ucup','rt'].map((k,i)=>npc(k,{x:(i>2?560:1000+i*800)+rnd(-200,200),y:rnd(700,800),w8:rnd(0,3),spd:150+i*25}));this.gb={x:-300,d:1,p:new Pet({w:'santan',t:'gajah',e:'ikal',c:'totol',m:'bulat'},{wear:{head:'caping',body:'syal'},pitch:.85,nama:'Mang Bakso'}),t:4};this.ay={x:1300,y:720,z:0,dir:1,t:0,run:1,hp:9,l:1e9,vz:0,tx:1100,ty:720,s:.9,j:9}},
 keluar(){SOSP=null},
 batal(){if(mode==='sosial')return tutupSosial();mode=null;tray()},
 step(dt){me.dirt=clamp((45-S_.st.bersih)/60,0,.6);for(const n of this.o){n.step(dt);if(!me.path&&!n.path&&!DLG&&n!==SOSP&&abs(n.x-me.x)<118&&abs(n.y-me.y)<70){/* minggir, jangan nutupin piaraan pemain */const a=n.x<me.x?-1:1,x=me.x+a*rnd(170,230);n.walk(x<180||x>3300?me.x-a*200:x,n.y);n.w8=rnd(3,6)}else if(!n.path&&!n.say&&n!==SOSP&&!n.em){n.w8-=dt;if(n.w8<0){n.w8=rnd(1.5,5);R()<.3?n.talk(pick(GOSIP)):n.walk(clamp(n.x+rnd(-500,500),200,3200),rnd(700,805))}}}
  const g=this.gb;g.p.step(dt);g.x+=g.d*70*dt;g.p.x=g.x-g.d*170;g.p.y=716;g.p.dir=g.d;g.p.wk=.8;g.p.wl+=dt*5;if(g.x>3700||g.x<-400)g.d*=-1;g.t-=dt;if(g.t<0){g.t=5;if(abs(g.x-cam.x-VW/2)<VW){X.ting();g.p.talk(pick(['Bakso! Bakso!','Ting ting ting!','Anget, anget!']))}}
  const a=this.ay;stepAyam(a,dt*.45,3400,0);jatuhStep(dt);
  if(!mode&&!me.path&&!me.say){aiT-=dt;if(aiT<0){aiT=rnd(5,9);R()<.5?me.talk(pick(KATA.biasa)):me.walk(clamp(me.x+rnd(-160,160),100,WD-100),rnd(700,800))}}},
 draw(c,dt){gambarJauh(c,WD);gambarBg(c,'desa',WD,bgDesa);if(window.WEB_BARENG)for(const i of[0,1,2]){const t=BR&&BR.slot(i);papan(c,TEMPAT[7+i].x+PLG[i][0],PLG[i][1],t?t.nama:'Dikontrakkan',t?'#fff3ea':'#e9cf86',(t?23:17)*PLG[i][2])}CR&&CR.luar(c);kopNpc(c);orangDiam(c,'guru',XSK+134,646,.8);orangDiam(c,'babeh',XLP-74,642,.84);bendera(c,2130,430,1880,400);
  const n=gelap(S_.tod);if(n>.3&&lampuJ.desa){c.globalAlpha=n*.85;for(const[x,y,w,h]of lampuJ.desa)if(w>40)F(c,rr(x,y,w,h,2),'#ffd77a');c.globalAlpha=1}
  const g=this.gb,D=[[me.y,()=>gambarBuntel(c,me)],[this.ay.y,()=>drawAyam(c,this.ay)],[715,()=>petLain(c,g.p)],[718,()=>{c.save();c.translate(g.x,722+abs(sin(T*7))*-2);c.scale(g.d*-.92,.92);const v=sprite('gerobak');c.scale(-1,1);c.drawImage(v,-v._w/2,-v._o,v._w,v._h);c.restore()}],...this.o.map(p=>[p.y,()=>petLain(c,p)])],sk=SEKITAR('desa');for(const p of sk)D.push([p.y,()=>petLain(c,p)]);for(const j of JTH)D.push([j.y,()=>gambarJatuh(c,j)]);
  D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());malam(c,WD,1,[...(lampuJ.desa||[]),...(CR?CR.lampu():[])].map(([x,y,w,h])=>[x+w/2,y+h/2,w<40?230:140,'#ffb84a']));partikel(c,dt);for(const p of sk){label(c,p);balon(c,p)}for(const p of this.o)tandaWarga(c,p);balon(c,me);for(const p of[g.p,...this.o])if(p.x>cam.x-30&&p.x<cam.x+VW+30)balon(c,p)},
 down(x,y){if(malamKA()&&y<430&&!mode){luncur(x,Math.max(60,y));emit('kembangapi');naik('senang',1);return 1}const a=this.ay;if(abs(x-a.x)<50&&y>a.y-100&&y<a.y+16){a.vz=380;X.petok();a.tx=rnd(300,3100);return 1}if(kenaJatuh(x,y))return 0;if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},move:Hm.move,up:Hm.up,
 tap(x,y){if(mode)return;aiT=6;const jt=kenaJatuh(x,y);if(jt)return pungut(jt);const tm=SEKITAR('desa').find(p=>p.kena(x,y));if(tm)return BR.ketuk(tm);const g=this.gb;if(abs(x-g.x)<120&&y<740&&y>470){if(S_.koin<12){if(S_.bank>=12)toast('Mang Bakso cuma nerima tunai. Saldomu bisa ditarik di koperasi.');return me.talk('Koinku kurang buat bakso.')}bayar(12,{tunai:1});X.ting();S_.food.bakso=(S_.food.bakso||0)+1;me.stop();kasih(me,'bakso',m=>{naik('perut',m.ny);naik('senang',m.sen);me.talk('Baksonya mantul!');emit('makan');xp(4)});simpan();return}
  const n=this.o.find(p=>p.kena(x,y));if(n){n.stop();n.w8=4;me.walk(n.x+(me.x<n.x?-130:130),n.y+2,340).then(ok=>{if(!ok)return;me.dir=n.x>me.x?1:-1;n.dir=-me.dir;ngobrol(n)});return}
  const t=y<668&&y>330&&TEMPAT.filter(t=>abs(t.x-x)<(t.r||(t.n==='circle'?215:175))).sort((a,b)=>abs(a.x-x)/(a.r||175)-abs(b.x-x)/(b.r||175))[0];if(t)return jalanKe(t.n);if(y>640)me.walk(clamp(x,60,WD-60),clamp(y,690,812),330)}};
function jalanKe(n){if(mode)return;const t=TEMPAT.find(t=>t.n===n);me.walk(t.x+(t.dx||0),684,Math.max(430,abs(t.x-me.x)/2.6)).then(ok=>{if(!ok)return;if(t.dx)me.dir=t.dx>0?-1:1;if(/^t\d$/.test(n))BR&&BR.pintu(+n[1]);else if(n==='circle')CR&&CR.pintu();else if(n==='toko'){bukaToko('perabot')}else if(n==='koperasi')bukaKop();else if(n==='sekolah')bukaSekolah();else if(n==='lapak')bukaKerja();else if(n==='home')pergi('home','desa');else if(n==='lapangan')bukaLomba();else if(n==='empang'){S_.lv<2?(me.talk('Empangnya buka kalau kita level 2.'),X.kalah()):kuat(6)&&pergi('pancing')}else pergi('tamu',n)})}
function bukaLomba(){const k=[['krupuk','Makan kerupuk','Ketuk tempat kerupuknya bakal lewat. Jangan rakus, nanti seret.',1,'ui:krupuk'],['balap','Balap karung','Jaga irama, dan lompat tinggi kalau ada rintangan.',3,'ui:balap']];lembar('Lapangan',null,()=>`<p>Lomba 17-an, tapi tiap hari. ${riang()?'Buntel kamu lagi bahagia, jadi hadiahnya 1,5 kali.':'Kalau semua kebutuhannya kepenuhi, hadiahnya 1,5 kali.'}</p><div class="grid lpg">${k.map(([a,n,d,l,i])=>kartu({g:i,n,l:d,s:S_.best[a]?'Menang '+S_.best[a]:'',c:S_.lv<l?'kci':'',b:`<button data-a="lomba|${a}" ${S_.lv<l?'disabled':''}>${S_.lv<l?ic('ui:kunci')+'Level '+l:'Ikut'}</button>`})).join('')}</div>${isiPapan()}`)}
const TNG={krupuk:7,balap:10,bola:8,pancing:6};
AKSI.lomba=k=>{tutup.f=null;tutup();if(TNG[k]&&S_.st.energi<TNG[k]){kuat(TNG[k]);if(['krupuk','balap','pancing','bola'].includes(sceneName))pergi(k==='bola'?'home':'desa',k==='pancing'?'empang':'lapangan');return}pergi(k)};

// ---------- TETANGGA ----------
const RT_={kumis:{dinding:'daun',lantai:'kayu',items:[['tikar',820,750],['orgen',560,660],['kursi',1060,660],['kerupuk',1200,668],['dangdut',650,300],['layangan',930,280],['kipas',350,680],['foto',800,300]],kt:['Kumis ini warisan, lho.','Dulu saya juara balap karung tiga kali.','Ayam saya itu pintar. Pintar kabur.','Mau dengar saya main orgen? Nggak? Ya sudah.'],h:{4:'wr:kumis',9:'it:motor'}},
 sri:{dinding:'lapis',lantai:'stroberi',items:[['karpet',800,750],['sofa',620,662],['monstera',420,650],['gantung',800,250],['kulkas',1230,650],['tumblr',660,200],['lidah',860,650],['meja',1030,664]],kt:['Klepon saya resepnya rahasia. Isinya gula.','Tanaman itu harus diajak ngobrol.','Kamu makin buntel, ya. Bagus!','Kemarin Bu RT beli dua puluh cilok.'],h:{4:'wr:celemek',9:'it:gerobak'}},
 ucup:{dinding:'malam',lantai:'keramik',items:[['karpet',800,750],['kasur',1080,655],['tv',560,652],['layangan',800,260],['rak',380,650],['tumblr',1000,200],['kerupuk',760,650]],kt:['Aku bisa makan kerupuk tanpa tangan!','Topiku bisa terbang. Kalau dilempar.','PR-ku dimakan ayam. Beneran.','Kamu mau tukeran sandal kiri?'],h:{4:'wr:baling',9:'it:akuarium'}}};
let tamuId=null;
const sayang=(k,n)=>dekat(k,n*6);
const ngambil=new Map(); // cerita yang baru saja ditolak tidak langsung ditawarkan lagi
function ngobrol(n){if(!n||!n.id)return;emit('ngobrol_'+n.id);const a=S_.crt[n.id],k=a.s===0&&crtDef(n.id)?n.id+a.i+(crtDef(n.id).tp||''):'';if(a.s===2||k&&ngambil.get(n.id)!==k){if(k)ngambil.set(n.id,k);if(temuWarga(n)){emit('ngobrol');return}}
 const q='o'+n.id;if(S_.salam[q]!==hariG()){S_.salam[q]=hariG();koin(2,n.x,n.y-150);xp(3)}n.muka('happy',1.2);bukaSosial(n)}
function salam(){const n=tamu,k=n.id;if(S_.salam[k]===hariG()){n.talk('Udah salaman tadi, hehe. Besok pagi lagi.');return}S_.salam[k]=hariG();me.walk(n.x-128,n.y+2,340).then(ok=>{if(!ok)return;me.dir=1;n.dir=-1;me.muka('happy',1.6,{arm:.6});n.muka('happy',1.6,{arm:.6});n.talk(pick(['Eh, tamu! Masuk, masuk.','Wah, apa kabar?','Sini, sini, duduk.']));X.menang();naik('sosial',12);hati((me.x+n.x)/2,n.y-130,6);koin(5,n.x,n.y-150);emit('salam');emit('salam_'+k);xp(8);sayang(k,1)})}
function kasihTamu(id){const n=tamu;if(!n||n.makan||!S_.food[id])return;S_.food[id]--;n.stop();n.makan={id,b:0,t:.3,f:()=>{n.muka('happy',1.6,{arm:1});n.talk(terimaKado(tamuId,id,n),2.6);hati(n.x,n.y-180,suka(tamuId,id)<0?1:6);xp(5);emit('ngobrol');emit('kado');emit('kado_'+tamuId);if(IKAN[id])emit('kadoikan_'+tamuId);if(BIBIT[id])emit('kadopanen_'+tamuId)}};ADEGAN.tamu.kasih()}
ADEGAN.tamu={w:1600,
 dock:()=>[['ui:salam','Salam',salam],['ui:ngobrol','Ngobrol',()=>{me.walk(tamu.x-132,tamu.y+2,340).then(o=>{if(o){me.dir=1;tamu.dir=-1;ngobrol(tamu)}})}],['ui:kado','Kasih',()=>ADEGAN.tamu.kasih()],['ui:kampung','Pulang',()=>pergi('desa',tamuId)]],
 kasih(){mode='makan';const L_=Object.keys(FOOD).filter(k=>S_.food[k]>0);tray(`<div class="jdl"><b>Kasih makan</b>buat ${NPCD[tamuId].n}</div><div class="baris">${L_.map(k=>`<button class="ub" data-f="${k}">${ic('fd:'+k)}${FOOD[k].n}${sudahTau(tamuId,k)&&suka(tamuId,k)?`<b class="${suka(tamuId,k)>0?'sk_':'tk_'}">${suka(tamuId,k)>0?'suka':'nggak'}</b>`:''}<em>${S_.food[k]}</em></button>`).join('')||'<p style="margin:8px">Kamu nggak bawa makanan.</p>'}</div>`)},
 masuk(k){tamuId=k;mode=null;const r=RT_[k];this.items=r.items.map(([k,x,y])=>({k,x,y}));tamu=npc(k,{x:900,y:742});tamu.dir=-1;Object.assign(me,{x:1450,y:650,z:0,bz:0,dir:-1,hold:null,foam:[]});me.walk(740,752,330).then(o=>{me.dir=1});tampil(1,1,0);jeda(.8).then(()=>{tamu.talk(pick(['Eh, ada '+S_.nama+'!','Wah, tamu!','Masuk, masuk!',k==='kumis'?'Ikan asin sudah saya umpetin.':k==='sri'?'Kleponnya jangan dilirik terus.':'Jangan kejar aku lagi, ya.']));tamu.muka('happy',1.6,{arm:1})})},
 keluar(){tamu=null;mode=null;SOSP=null},batal(){if(mode==='sosial')return tutupSosial();mode=null;tray()},fokus:()=>820,
 step(dt){tamu.step(dt);me.dirt=clamp((45-S_.st.bersih)/60,0,.6);if(mode!=='sosial'&&!tamu.path&&!tamu.say&&!tamu.makan&&R()<dt*.12)tamu.talk(pick(RT_[tamuId].kt),3)},
 draw(c,dt){const r=RT_[tamuId];gambarRuang(c,{W:1600,jd:JD3,pt:[[1470,'Keluar']],kunci:'tamu',dinding:r.dinding,lantai:r.lantai,items:this.items,aktor:[{y:me.y,f:()=>gambarBuntel(c,me)},{y:tamu.y,f:()=>petLain(c,tamu)}]},dt);tandaWarga(c,tamu);balon(c,me);balon(c,tamu)},
 down(x,y){if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},move:Hm.move,up:Hm.up,
 tap(x,y){if(mode)return;if(tamu.kena(x,y))return ngobrol(tamu);if(abs(x-1470)<80&&y<660){me.walk(1470,650,360).then(o=>o&&pergi('desa',tamuId));return}const i=kenaItem(this.items,x,y);if(i){i.gy=.4;X.klik();tamu.talk('Hati-hati, itu '+ITEM[i.k].n.toLowerCase()+' kesayangan.');return}if(y>610)me.walk(clamp(x,90,1510),clamp(y,650,815),320)}};

// ---------- TOKO ----------
const hargaP=p=>Math.max(1,Math.round(p*diskon()));
AKSI.beli=k=>{if(!bayar(hargaP(ITEM[k].p)))return;S_.inv[k]=(S_.inv[k]||0)+1;X.koin();toast(`${ITEM[k].n} masuk gudang. Pajang lewat Hias.`);emit('beli');xp(5);lembar.segar()};
AKSI.mkn=k=>{if(!bayar(hargaMkn(FOOD[k].p)))return;S_.food[k]=(S_.food[k]||0)+1;X.koin();simpan();lembar.segar()};
const hargaJ=k=>FOOD[k].jual*(FOOD[k].ikan||/nila|lele|gurame/.test(k)?dobelIkan()?2:1:1);
AKSI.jual=k=>{if(!S_.food[k])return;S_.food[k]--;koin(hargaJ(k));lembar.segar()};
AKSI.ruang=(g,k)=>{const D=g==='dn'?DINDING:LANTAI;if(!S_[g].includes(k)){if(!bayar(D[k].p))return;S_[g].push(k);X.koin();xp(5)}S_[g==='dn'?'dinding':'lantai']=k;simpan();lembar.segar()};
AKSI.baju=k=>{const b=BAJU[k];if(!S_.baju.includes(k)){if(!bayar(b.p))return;S_.baju.push(k);X.koin();xp(5)}S_.wear[b.s]=S_.wear[b.s]===k?null:k;me.wear=S_.wear;potret();me.muka('happy',1.4);simpan();lembar.segar()};
// profil jadi kepala bukunya: foto, nama, level, baru deretan tab
const kepalaP=()=>`${ic('ui:aku')}<div><h2>${esc(S_.nama)}</h2><span class="lv">Level ${S_.lv}, ${esc(S_.gelar.length?S_.gelar[S_.gelar.length-1]:SIFAT[sifat()].n)}</span><span class="xpp"><u style="width:${S_.xp/butuh(S_.lv)*100}%"></u></span></div><button data-a="nama" aria-label="Ganti nama">${ic('ui:pensil')}<span>Ganti nama</span></button>`;
function bukaProfil(tab,tm){TMK=tm||null;lembar('Buku '+S_.nama,[['diri','Keadaan'],['teman','Teman'],['kol','Koleksi'],['baju','Baju']],t=>{if(t!=='teman')TMK=null;queueMicrotask(tandaTab);return({diri:isiKeadaan,teman:isiTeman,kol:isiKoleksi,baju:kartuBaju})[t]()},tab||(siapKol()?'kol':'diri'),kepalaP)}
function setelan(){const main_=S_.jadi&&sceneName!=='judul',lm=bacaLokal(KLAMA);lembar('Pilihan',null,()=>`<div class="set"><button data-a="set|musik">Musik <b>${A.musik?'Nyala':'Mati'}</b></button><button data-a="set|sfx">Efek suara <b>${A.sfx?'Nyala':'Mati'}</b></button>${S_.jadi?tbJam():''}${document.fullscreenEnabled&&!matchMedia('(display-mode:standalone)').matches?`<button data-a="penuh">Layar penuh <b>${document.fullscreenElement?'Nyala':'Mati'}</b></button>`:''}${S_.jadi?`<button data-a="nama">Ganti nama <b>${esc(S_.nama)}</b></button>`:''}${main_?'<button data-a="tutorial">Ajari lagi caranya <b>Tutorial</b></button>':''}<button data-a="kode">Pindah ke perangkat lain <b>Kode simpanan</b></button>${lm?`<button data-a="lama">Balikin Buntel lama <b>${esc(String(lm.nama).slice(0,12))}</b></button>`:''}${window.WEB?window.WEB.tombol():''}${main_&&S_.rl?'<button data-a="gubuk">Ulang dari gubuk <b>Koleksi tetap ikut</b></button>':''}${main_?'<button data-a="kemenu">Ke menu utama <b>Otomatis tersimpan</b></button>':''}${S_.jadi?`<p style="margin:4px 0">Simpanan otomatis di ${simpanDi}${!lokal&&!db?', tapi browser ini menolak menyimpan':''}. Hari ke-${S_.hari} di kampung.</p>`:''}</div>`)}
AKSI.nama=()=>{lembar('Ganti nama',null,()=>`<div class="hasil">${ic('ui:aku')}</div><input id="ganti-nama" maxlength="12" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-label="Nama baru" value="${esc(S_.nama)}"><div class="aksi"><button class="kue" data-a="tutup">Nggak jadi</button><button class="kue utama" data-a="namaya">Simpan nama</button></div>`);const i=$('#ganti-nama');i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();AKSI.namaya()}};if(!SENTUH){i.focus();i.select()}};
AKSI.namaya=()=>{const n=$('#ganti-nama').value.replace(/\s+/g,' ').trim().slice(0,12);if(!n){X.kalah();return toast('Namanya jangan kosong, ya.')}const beda=n!==S_.nama;S_.nama=n;simpan();hud();siapJudul();tutup.f=null;tutup();X.menang();if(beda&&sceneName!=='judul'){me.muka('happy',1.6,{arm:1});me.talk(`Sekarang aku ${n}!`,3)}else toast('Namanya '+n+'.')};
AKSI.set=k=>{A[k]=!A[k];if(A.m)A.m.gain.value=A.musik?.32:0;try{localStorage.setItem('buntel-suara',JSON.stringify([A.sfx,A.musik]))}catch(e){}lembar.segar()};
AKSI.penuh=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();Promise.resolve(p).then(()=>setTimeout(()=>lembar.segar&&lembar.segar(),200)).catch(()=>toast('Browser ini nggak bisa layar penuh.'))};
function bukaKode(){lembar('Kode simpanan',null,()=>`${S_.jadi?`<p>Salin kode ini, lalu tempel di Kampung Buntel di perangkat lain. Isinya ${esc(S_.nama)}, rumah, dan semua koinnya.</p><textarea class="kode" id="kode-ini" readonly aria-label="Kode simpanan kamu">${esc(keKode())}</textarea><div class="aksi"><button class="kue utama" data-a="salin">Salin kode</button></div>`:''}<p>${S_.jadi?'Atau p':'P'}unya kode dari perangkat lain? Tempel di sini.</p><textarea class="kode" id="kode-lain" aria-label="Tempel kode simpanan" placeholder="BUNTEL1…"></textarea><div class="aksi"><button class="kue ${S_.jadi?'':'utama'}" data-a="pakai">Pakai kode ini</button></div>`)}
AKSI.kode=bukaKode;AKSI.salin=()=>{const t=$('#kode-ini');t.focus();t.select();const f=()=>{try{document.execCommand('copy')?toast('Kode tersalin.'):toast('Tekan lama kodenya, lalu pilih Salin.')}catch(e){toast('Tekan lama kodenya, lalu pilih Salin.')}};navigator.clipboard?navigator.clipboard.writeText(t.value).then(()=>toast('Kode tersalin.'),f):f()};
let calon=null;AKSI.pakai=()=>{calon=dariKode($('#kode-lain').value);if(!calon){X.kalah();toast('Kodenya nggak kebaca. Salin ulang dari awal sampai akhir.');return}if(!S_.jadi)return AKSI.ganti();lembar('Ganti Buntel?',null,()=>`<p><b>${esc(S_.nama)}</b> level ${S_.lv} di perangkat ini bakal diganti <b>${esc(calon.nama)}</b> level ${calon.lv}.</p><div class="aksi"><button class="kue" data-a="tutup">Nggak jadi</button><button class="kue utama" data-a="ganti">Ganti</button></div>`)};
AKSI.ganti=()=>{if(!calon)return;tutup.f=null;tutup();mode==='hias'||mode==='mandi'?Hm.batal():0;{const k=bacaLokal(KUNCI);if(k&&k.id!==calon.id)try{localStorage.setItem(KLAMA,JSON.stringify(k))}catch(e){}}pakaiSimpanan(calon);calon=null;X.menang();masukRumah()};
$('#badge').onclick=()=>{audio();X.klik();if(mode!=='rt')bukaProfil()};$('#set').onclick=()=>{audio();X.klik();setelan()};$('#quest').onclick=()=>{audio();X.klik();if(mode!=='rt')bukaPin()};
