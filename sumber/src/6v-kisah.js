// ===================================================================
// KISAH: lima cerita bergambar tentang Buntel.
// 1 Malam itu (pembuka, di 5j-temu.js), 2 Kenapa aku di kardus, 3 Kenapa aku nakal, 4 Jadi warga, 5 Klepon terakhir.
// Tidak pernah muncul tiba-tiba: Buntel duduk di kardusnya dengan tanda "Mau cerita", dan baru mulai kalau diketuk.
// Paling banyak satu per hari di game. Selalu bisa dilewati, dan bisa ditonton lagi dari buku catatan.
// S_.kis: s = yang sudah ditonton {2:1}, h = hari terakhir nonton, j = hari yang pasti hujan, b = bungkus klepon sudah dilihat, x = kardusnya sudah dibuang
// ===================================================================
const kisBaru=()=>({s:{},h:0,j:0,b:0,x:0});
const bersihKis=(k,bl)=>{const a=k&&typeof k==='object'?k:{},s=a.s&&typeof a.s==='object'?a.s:{};return{s:Object.fromEntries([2,3,4,5].filter(i=>s[i]).map(i=>[i,1])),h:bl(a.h,0),j:bl(a.j,0),b:a.b?1:0,x:a.x&&s[5]?1:0}};
const KIS={
 1:{n:'Malam itu',ic:'fd:klepon',sy:''},
 2:{n:'Kenapa aku di kardus',ic:'ui:truk',sy:'Sesudah 1 warga maafin',bila:()=>kunciPeti()>0},
 3:{n:'Kenapa aku nakal',ic:'tm:sandal',sy:'Sesudah 2 warga maafin',bila:()=>kunciPeti()>1},
 4:{n:'Jadi warga',ic:'ui:mahk',sy:'Sesudah semua warga maafin',bila:()=>kunciPeti()>3},
 5:{n:'Klepon terakhir',ic:'ui:payung',sy:'Waktu hujan turun',bila:()=>!!S_.peti&&cuacaHari()==='hujan'}};
// cerita berikutnya yang syaratnya sudah cukup. Urutannya tidak pernah loncat
const kisahB=()=>{if(!S_||!S_.jadi||!S_.kis)return 0;const i=[2,3,4,5].find(i=>!S_.kis.s[i]);return i&&KIS[i].bila()?i:0};
// boleh mulai sekarang? Cerita masa lalu nunggu malam, yang keempat boleh kapan saja
const kisahSiap=()=>{const i=kisahB();return i&&S_.kis.h!==S_.hg&&(i===4||S_.tod>=17.5)?i:0};
const KSN={t:1.2,r:null,th:0,rt:0,to:0,kd:0};
function mulaiKisah(i,ul){if(tirai)return;KSD=null;if(i===1)return pergi('temu','ulang');pergi('kisah',{i,ul:ul?1:0})}
AKSI.kisah=i=>{i=+i;if(!KIS[i]||i>1&&!S_.kis.s[i])return;tutup.f=null;tutup();if(mode==='rt'||mode==='tidur')return void toast('Selesaikan dulu yang ini.');if(mode&&scene.batal)scene.batal();X.klik();mulaiKisah(i,1)};
// daftar cerita di buku catatan
function daftarKisah(){const k=S_.kis.s,b=kisahB(),t=S_.kis.h===S_.hg;return`<h3 class="bbj">Cerita ${esc(S_.nama)}</h3>${b&&b!==4?`<p class="wkt">${b===5?'Hari ini hujan. Malam ini tunggu di rumah, ya.':t?'Besok malam dia mau cerita lagi.':'Malam ini dia mau cerita. Tunggu di rumah, ya.'}</p>`:''}<div class="ksl">${[1,2,3,4,5].map(i=>{const a=i===1||k[i];return`<button data-a="kisah|${i}" class="${a?'':'kci'}" ${a?'':'disabled'}>${ic((a?'':'~')+KIS[i].ic)}<span><b>${a?KIS[i].n:'…'}</b><small>${a?'Tonton lagi':KIS[i].sy}</small></span>${a?ic('ui:putar'):ic('ui:kunci')}</button>`}).join('')}</div>`}

// ---------- di rumah: nunggu di kardus dengan tanda ----------
let KSD=null;
function tandaK(c,x,y,t,k){c.save();c.font='400 27px "Cherry Bomb One",sans-serif';const w=c.measureText(t).width+82,h=48;x=clamp(x,cam.x+w/2+12,cam.x+VW-w/2-12);y=Math.max(y,H-VH+250)+sin(T*2.6)*5;KSN.r=[x-w/2-8,y-h-26,x+w/2+8,y+8];
  const u=.5+.5*sin(T*2.6);c.globalCompositeOperation='screen';c.globalAlpha=.55+.35*u;c.drawImage(cahaya('#d09a40'),x-w*.85,y-h/2-17-h*1.7,w*1.7,h*3.4);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.translate(x,y);c.scale(1+u*.02,1+u*.02);S(c,bentukB(w,h,0),'#ffc53a',7);c.save();c.translate(-w/2+36,-h/2-17);ikon(c,k,46);c.restore();c.fillStyle='#4b2136';c.textAlign='center';c.fillText(t,24,-h/2-7);c.restore()}
const kardusnya=()=>S_.items.find(i=>i.k==='petik');
function kisahRumah(dt){KSN.r=null;
  if(KSN.rt&&!mode&&!DLG&&!tirai&&!tamu&&(KSN.rt+=dt)>3.4){KSN.rt=0;return void dialog({ic:'np:rt',nm:'Bu RT',t:perKal(['Mulai sekarang kalian bayar pajak ya, kayak warga lain.','Kalau butuh uang, koperasi juga sudah mau minjemin.','Terus, silakan bangun rumah impianmu, perbaiki karaktermu, hingga bangun kampungmu.']),b:[['ok','Bhap!!']]}).then(()=>{if(sceneName==='home'&&!mode){me.stop();aiT=Math.max(aiT,5);emot(me,'hormat')}})}
  // sesudah tamat: isi kardusnya, lalu kardusnya boleh dibuang
  if(KSN.kd&&!mode&&!DLG&&!tirai&&!tamu&&(KSN.kd+=dt)>3.2){KSN.kd=0;const it=kardusnya();if(it)return void isiKardus(it)}
  const i=kisahSiap();if(!i||mode||tamu||ayam||TUT||DLG||tirai||KSN.rt){if(KSD&&!i){KSD=null;if(me.bz&&!mode){me.bz=0;me.z=12}}KSN.t=1.2;return}
  if(i===5){const x=Hm.pt[1][0]-128;aiT=3;if(me.path||me.makan)return;if(abs(me.x-x)>60||me.y>740){if((KSN.t-=dt)<0){KSN.t=4;me.walk(x,692,320).then(ok=>{if(ok){me.dir=1;KSN.t=4}})}}else if(!me.hold){me.hold='fd:klepon';me.dir=1}return}
  const it=kardusnya();if(!it)return;if(KSD&&me.bz>0&&me.x===KSD.x&&me.y===KSD.y){aiT=3;return}KSD=null;if(me.path||me.makan||me.say||me.bz)return void(aiT=Math.max(aiT,1));aiT=3;if((KSN.t-=dt)>0)return;KSN.t=5;const my=tok;
  me.walk(it.x-8,it.y+24,300).then(ok=>{if(!ok||tok!==my||mode||!S_.items.includes(it))return;KSD=it;me.x=it.x;me.y=it.y;me.jump(520);me.bz=13;X.lompat();me.muka('happy',1.4);me.land=()=>{it.gy=.3;X.pop();me.land=null}})}
{const st=Hm.step,dr=Hm.draw,dn=Hm.down,ma=Hm.masuk,ke=Hm.keluar;
Hm.step=function(dt){st.call(this,dt);kisahRumah(dt)};
Hm.masuk=function(o){KSD=null;KSN.t=1.2;ma.call(this,o)};
Hm.keluar=function(){KSD=null;if(me.hold==='fd:klepon')me.hold=null;ke.call(this)};
Hm.draw=function(c,dt){dr.call(this,c,dt);const i=!mode&&!DLG&&!tirai&&!tamu&&!ayam&&!KSN.rt&&kisahSiap();if(!i)return;const it=kardusnya();if(i===5)tandaK(c,me.x,me.y-300,'Mau ngasih sesuatu','ui:kado');else if(it)tandaK(c,it.x,it.y-(KSD?232:150),'Mau cerita','ui:ngobrol')};
Hm.down=function(x,y){const i=!mode&&!DLG&&!tamu&&!ayam&&KSN.r&&kisahSiap();if(i){const r=KSN.r;if(x>r[0]-JARI*.3&&x<r[2]+JARI*.3&&y>r[1]-JARI*.3&&y<r[3]+JARI*.3||(KSD||i===5)&&me.kena(x,y)){X.menang();mulaiKisah(i);return 1}}return dn.call(this,x,y)}}
// menjelang tidur dia mengingatkan sekali, dan boleh ditunda
function sebelumTidur(lanjut){const i=kisahSiap();if(!i||KSN.th===S_.hg)return false;KSN.th=S_.hg;const my=tok;dialog({ic:'ui:aku',nm:S_.nama,p:me,t:[i===5?'Sebelum tidur, aku mau ngasih sesuatu.':'Sebelum tidur, aku mau cerita.'],b:[['ya',i===5?'Apa tuh?':'Cerita, dong'],['','Besok aja']]}).then(v=>{if(tok!==my)return;v?mulaiKisah(i):lanjut()});return true}
// waktu magrib di luar rumah, sekali sehari
function kisahToast(){if(KSN.to===S_.hg||!['desa','yard'].includes(sceneName)||!lega()||!kisahSiap())return;KSN.to=S_.hg;toast(kisahSiap()===5?`Hujan. ${S_.nama} nungguin di rumah.`:`${S_.nama} mau cerita. Pulang, yuk.`,1)}
// supaya tamatnya tidak nunggu berminggu-minggu di musim kering, hujannya dipastikan turun
const hujanPasti=h=>!!(S_&&S_.kis&&S_.kis.s[4]&&S_.kis.j===h);
// di malam cerita terakhir hujannya tidak berhenti-berhenti
const hujanMalam=(h,j)=>j>=17&&!!(S_&&S_.kis&&S_.kis.s[4]&&h===S_.hg&&(!S_.kis.s[5]||S_.kis.h===h));
function malamKisah(){const k=S_.kis;if(k.s[4]&&!k.s[5]&&S_.hg>k.j)k.j=S_.hg+2}

// ---------- benda dan tempat ----------
UI.tpanci=c=>{S(c,P('M-37,14C-37,-12 -20,-24 0,-24C20,-24 37,-12 37,14Z'),'#c3cad6',5);F(c,P('M-28,8C-26,-8 -16,-16 -4,-17C-16,-10 -20,0 -21,8Z'),'rgba(255,255,255,.75)');S(c,rr(-43,11,86,11,5),'#9aa3b4',4);S(c,el(0,-31,10,8),'#3a2b44',3)};
UI.pentil=c=>{c.rotate(.3);S(c,el(0,31,19,8),'#3a3044',4);S(c,rr(-9,-8,18,38,4),'#4b4052',4);S(c,rr(-7,-28,14,22,3),'#e2b04a',4);for(const y of[-22,-16,-10])L(c,P(`M-6,${y}H6`),'#a8741e',2);S(c,rr(-9,-43,18,16,5),'#e5324b',4)};
// kotak kardus yang masih tertutup lakban
const dusK=(c,x,y,w,h,k='#cfa46b')=>{S(c,rr(x-w/2,y-h,w,h,3),k,4);F(c,rr(x-7,y-h,14,h*.42),'rgba(250,232,190,.75)');L(c,P(`M${x-w/2+4|0},${y-h+9|0}H${x+w/2-4|0}`),'rgba(110,66,34,.28)',2);L(c,P(`M${x+w*.2|0},${y-9|0}v-13m-5,5l5,-6l5,6`),'rgba(150,60,44,.7)',2.6)};
// truk pindahan menghadap kanan. Di atas muatannya ada gundukan selimut, bentuknya mirip Buntel lagi tidur
function trukP(c,t){const j=t.on?sin(T*(t.v>40?28:21))*1.3:0,W_='#d9643f';c.save();c.translate(t.x,t.y);if(!t.ic)bayangG(c,-4,4,350,1.2);c.save();c.translate(0,j);F(c,rr(-178,-42,344,20,4),'#4b4052');
  // muatan
  c.save();c.translate(26,-168);c.rotate(PI+.12);c.scale(.5,.5);ITEM.kursi.g(c);c.restore();
  dusK(c,-148,-100,66,62);dusK(c,-80,-100,62,76,'#dcb47c');dusK(c,-14,-100,66,58,'#c4965c');dusK(c,-52,-174,58,42,'#cfa46b');
  if(t.n>3)dusK(c,-8,-156+(t.np>0?-t.np*60:0),56,46,'#dcb47c');
  S(c,rr(16,-196,28,96,13),'#7aa6c9',5,c=>{for(let i=0;i<6;i++)F(c,rr(10,-190+i*17,40,7),'rgba(255,250,240,.65)')});
  {const q=P('M-190,-160C-194,-186 -184,-200 -172,-200L-168,-216L-156,-204Q-148,-208 -140,-204L-130,-217L-124,-200C-112,-192 -106,-176 -108,-160Z');c.save();c.translate(0,sin(T*1.6)*1);S(c,q,'#e88aa0',5,c=>{for(let i=0;i<7;i++){F(c,rr(-196+i*16,-222,5,70),'rgba(255,245,235,.5)');F(c,rr(-200,-214+i*12,100,4),'rgba(255,245,235,.4)')}});c.restore()}
  L(c,P('M-184,-104Q-120,-214 -52,-216T44,-104'),'#efe0b8',3);
  // bak kayu, dilukis seperti truk pantura
  S(c,rr(-188,-108,234,70,4),'#3f86a8',7,c=>{F(c,rr(-190,-88,240,16),'#f3e3bd');for(let i=0;i<9;i++)F(c,pg(-184+i*27,-72,-171+i*27,-88,-158+i*27,-72),i%2?'#e5574b':'#f0b23c');F(c,rr(-190,-52,240,14),'rgba(30,40,80,.18)')});for(const x of[-186,-110,-34,38])S(c,rr(x,-114,9,78,2),'#2f6a88',3);
  // kabin
  S(c,P('M52,-34V-152Q52,-166 66,-166H116Q130,-166 137,-153L158,-108Q172,-104 172,-88V-34Z'),W_,7,c=>{F(c,rr(50,-64,130,10),'#f3e3bd');F(c,rr(50,-46,130,14),'rgba(90,20,20,.18)')});
  const jd=P('M80,-110V-142Q80,-150 88,-150H112Q119,-150 123,-143L139,-110Z');F(c,jd,'#cfeaf4');if(t.sp){c.save();c.clip(jd);for(const[x,k]of[[94,'#8f7c86'],[117,'#e3d6c4']]){F(c,el(x,-108,12,19),k);F(c,el(x-8,-126,4,7,-.3),k);F(c,el(x+8,-126,4,7,.3),k)}c.restore()}F(c,P('M88,-112L104,-150H112L98,-112Z'),'rgba(255,255,255,.5)');L(c,jd,dk(W_,.3),4);
  L(c,P('M74,-150V-40M74,-104H146'),dk(W_,.22),3);F(c,rr(84,-98,16,5,2),dk(W_,.4));S(c,rr(160,-76,14,18,5),'#fff3b0',4);S(c,rr(150,-42,30,13,4),'#d6dde8',4);S(c,rr(-196,-72,9,18,3),t.on?'#ff5a5a':'#c22a3f',3);S(c,rr(140,-134,7,22,3),'#3a3044',3);c.restore();
  for(const u of[-136,-74,118]){c.save();c.translate(u,-22);S(c,el(0,0,26),'#3a3044',4);S(c,el(0,0,12),'#d6dde8',3);c.rotate(t.r||0);L(c,P('M-11,0H11M0,-11V11'),'#8a83a0',3);c.restore()}c.restore()}
// mahkotanya saja, tanpa kepala contoh
UI.mahk=c=>{c.translate(0,166);BAJU.mahkota.g(c)};
UI.truk=c=>{c.translate(0,30);c.scale(.215,.215);trukP(c,{x:4,y:0,ic:1,n:4,sp:1})};
// payung geulis: kertas merah dengan kembang, gagang bambu. (x,y) = tengah bibir payungnya
function payungG(c,x,y,s=1,r=0,g=150){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);L(c,P(`M0,-96V${g|0}`),INK,11);L(c,P(`M0,-96V${g|0}`),'#c99a52',6);for(let i=0;i<5&&34+i*34<g;i++)L(c,P(`M-3,${24+i*34}h6`),'#8a5f2a',2.4);
  F(c,P('M-122,0Q0,34 122,0Q0,-22 -122,0Z'),'#8f2436');for(const u of[-80,-40,0,40,80])L(c,P(`M0,-60L${u},${8-abs(u)*.06|0}`),'rgba(255,220,180,.28)',2);
  const q=P('M-126,2C-118,-62 -62,-104 0,-108C62,-104 118,-62 126,2Q104,-14 82,3Q62,-13 41,5Q20,-11 0,6Q-20,-11 -41,5Q-62,-13 -82,3Q-104,-14 -126,2Z');
  S(c,q,'#e2475f',7,c=>{F(c,P('M-126,-8C-112,-66 -60,-98 0,-102C60,-98 112,-66 126,-8L104,-22C88,-58 46,-78 0,-80C-46,-78 -88,-58 -104,-22Z'),'rgba(255,240,214,.9)');for(const[a,b]of[[-84,-46],[-46,-76],[0,-90],[46,-76],[84,-46]]){for(let i=0;i<5;i++){const u=i*TAU/5;F(c,el(a+cos(u)*7,b+sin(u)*7,5),'#f0a23a')}F(c,el(a,b,4),'#b3202f')}for(const u of[-82,-41,0,41,82])L(c,P(`M0,-108Q${u*.8|0},-70 ${u},4`),'rgba(110,16,34,.3)',3);F(c,P('M-100,-34C-86,-72 -44,-94 -10,-98C-46,-82 -74,-56 -84,-24Z'),'rgba(255,255,255,.28)')});
  S(c,rr(-6,-122,12,18,4),'#c99a52',4);c.restore()}
UI.payung=c=>{c.translate(0,14);payungG(c,0,0,.36,-.14,130)};
// muka kecil di barang-barang yang dia anggap teman
const mukaB=(c,x,y,s,m)=>{c.save();c.translate(x,y);c.scale(s,s);for(const u of[-11,11]){F(c,el(u,0,m<0?4.4:5,m<0?5:6.4),INK);F(c,el(u-1.6,-2.2,1.8),'#fff');c.globalAlpha=.5;F(c,el(u*1.9,8,5,3.2),'#ff6f8d');c.globalAlpha=1}L(c,P(m<0?'M-6,14Q0,7 6,14':'M-7,8Q0,17 7,8'),INK,3.4);c.restore()};
const BRGK=[['kumis','tm:sandal'],['sri','ui:tpanci'],['rt','tm:stempel'],['ucup','ui:pentil']];
// awan pikiran di atas kepala
function pikirK(c,x,y,r,u,f){if(u<=.01)return;const k=u<1?1-Math.pow(1-u,3):1;c.save();for(const[a,b,s]of[[.16,.78,9],[.36,.6,14]])if(u>a*.8)F(c,el(lerp(x,x+r*.2,a),y+r*(1.28-b*.28)+8,s*k),'#fffdf6');c.translate(x+r*.12,y);c.scale(k,k);c.globalAlpha=.2;awanK(c,3,7,r,'#2a1730');c.globalAlpha=1;awanK(c,0,0,r,'#fffdf6');F(c,el(0,0,r*.9,r*.62),'#fffdf6');f();c.restore()}
const seru_=(c,p,t='!',k='#ffd23f')=>{c.save();c.translate(p.x,p.y-p.z-236*p.s-abs(sin(T*9))*8);c.font='400 58px "Cherry Bomb One",sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=13;c.strokeStyle='#4b2136';c.strokeText(t,0,0);c.fillStyle=k;c.fillText(t,0,0);c.restore()};
const klakson=()=>{for(const a of[0,.2]){nada(415,.14,'square',.1,0,a);nada(523,.14,'square',.08,0,a)}};
const ledak=(x,y,n=26)=>{for(let i=0;i<n;i++)par({x:x+rnd(-30,30),y,vx:rnd(-260,260),vy:rnd(-560,-220),g:620,l:rnd(1.1,1.9),k:'remah',c:pick(['#ffd23f','#ff8fa8','#8fe4ff','#b9f08a','#fff','#b39ae8']),r:rnd(9,16)})};
// jalan di depan rumah lamanya
REDAM.dulu=.2;
function bgDulu(c,W){rumputBatu(c,W,560,660,'#86bd64');rumputBatu(c,W,836,888,'#75ad55');F(c,rr(0,884,W,16),'#75ad55');jalanC(c,W,672,836,0);S(c,rr(-9,832,W+9,10),'#cfc3b4',3);selokan(c,W,652,[[860,104],[1560,120],[2380,104],[3060,104]],0);
  for(let i=0;i<W/90;i++){const x=i*90+acakT(3,i)*60;if(lht(x,20)&&acakT(4,i)>.45)liar(c,x,650,.8,'#77a24f')}
  for(const[x,y,z,k,a,t]of[[1140,594,.6,'#d9d2c4','#b08271',0],[1980,590,.62,'#cfd6d2','#9d8a94',1],[2700,592,.6,'#dccfc0','#b08271',2],[420,594,.6,'#d3d6cf','#a98778',1]])rumahJ(c,x,y,z,k,a,t);
  for(const[x,w,h]of[[860,420,24],[1560,470,28],[2380,430,24],[3060,420,24]])tanahL(c,x,652,w,h);
  ukurR(c,860,640,.98,c=>rumah(c,0,0,{w:290,k:'#b9cfc2',a:'#a2553f',b:'#5d8076',d:'#7a4a30',sd:6,bk:[['j',-94],['p',12],['n',94,72]],i:(c,x,y)=>potK(c,x-116,y+5,'sirih','#d9a544',.86)}));
  // rumahnya sudah kosong: pintu kebuka, tinggal sapu dan satu pot
  ukurR(c,1560,640,1.05,c=>rumah(c,0,0,{w:312,k:'#ecd6a8',a:'#a65f4a',b:'#b98a58',d:'#3f7f7c',sd:4,sn:0,bk:[['j',-100],['p',6],['j',104]],i:(c,x,y)=>{sapuL(c,x-136,y+2,.14);potK(c,x+138,y+5,'mawar','#c9503c',.9)}}));
  ukurR(c,2380,640,.96,c=>rumah(c,0,0,{w:292,k:'#dfb3ae',a:'#7f8f9c',b:'#a8596a',d:'#7d5a9a',r:'pelana',sd:8,bk:[['p',-84],['n',58,86]],i:(c,x,y)=>kursiPl(c,x+70,y+6,'#4c8a5b')}));
  ukurR(c,3060,640,.98,c=>rumah(c,0,0,{w:286,k:'#c3cfa8',a:'#a2553f',b:'#7d8f5e',d:'#8a5430',sd:3,bk:[['j',-90],['p',8],['j',98]]}));
  pohon(c,1246,632,1,'#5d9154');pisangP(c,1880,618,.86);pohon(c,2090,634,1.02);semak(c,1330,648,.8);semak(c,2640,648,.8);pepaya(c,640,632,.94);
  [1046,1790,2560,3260].forEach((x,i)=>tiangL(c,x,650,i));kabel(c,[-300,300,1046,1790,2560,3260,3900],310,{b:1,l:1});
  for(let i=0,x=60;x<W;i++){const z=acakT(27,i),y=880+acakT(28,i)*8|0,s=.62+acakT(29,i)*.26;if(lht(x,100)){if(z<.4)serai(c,x,y,s);else if(z<.72)talasT(c,x,y,s);else{S(c,el(x,y-6,20*s,11*s),'#a89d95',4);liar(c,x-16,y,1)}}x+=90+acakT(30,i)*170}}
// depan warung malam-malam, tempat dia pertama kali ditemukan
function depanWarung(c,f,cy=330){gambarJauh(c,WD);gambarBg(c,'desa',WD,bgDesa);warungTutup(c);depanG(c,'desa');malam(c,WD,1,[...(lampuJ.desa||[]).map(([x,y,w,h])=>[x+w/2,y+h/2,w<40?230:140,'#ffb84a']),[KRD-10,600,cy,'#ffcf86']]);f()}

// ---------- pemutar ----------
let KA=null;const BTL={},jepitK=A=>A.w-A.x0<=VW?(A.w+A.x0-VW)/2:clamp(A.cx-VW/2,A.x0,A.w-VW);
const petK=(o,d,w)=>new Pet(d||S_.d,{wear:w||{},s:.6,polos:1,...o});
// kenangan: pinggirnya memutih seperti foto lama
let KNG_=null;function kenangan(c){if(!KNG_){KNG_=document.createElement('canvas');KNG_.width=KNG_.height=128;const q=KNG_.getContext('2d'),g=q.createRadialGradient(64,64,34,64,64,82);g.addColorStop(0,'rgba(255,246,226,0)');g.addColorStop(.62,'rgba(255,246,226,.34)');g.addColorStop(1,'rgba(255,246,226,.96)');q.fillStyle=g;q.fillRect(0,0,128,128)}const x=cam.x-6,y=H-VH-6;c.save();c.globalCompositeOperation='multiply';c.fillStyle='#fbe6c6';c.fillRect(x,y,VW+12,VH+12);c.restore();c.drawImage(KNG_,x,y,VW+12,VH+12)}
// muka di kotak teksnya ikut perasaannya: akus = sedih, akuh = berharap
UI.akus=c=>{c.translate(0,48);c.scale(.5,.5);drawPet(c,mini({d:S_.d,wear:S_.wear},{noSh:1,mouth:'sad',eb:-.3}))};
UI.akuh=c=>{c.translate(0,48);c.scale(.5,.5);drawPet(c,mini({d:S_.d,wear:S_.wear},{noSh:1}))};
const SDH={ic:'ui:akus'};
const SPK={aku:()=>({ic:'ui:aku',nm:S_.nama}),kumis:()=>({ic:'np:kumis',nm:nW('kumis')}),rt:()=>({ic:'np:rt',nm:nW('rt')})};
// satu kalimat: jalan sendiri sesudah cukup waktu dibaca, atau diketuk supaya lebih cepat
function kataK(w,t,o={}){const my=tok,d={...SPK[w](),t:[t],jln:1,...o},p=dialog(d);if(!o.b)jeda(o.lama||1.7+t.length*.068).then(()=>{if(tok===my&&DLG&&DLG.o===d)DLG.tutup('ok')});return p}
ADEGAN.kisah={get w(){return KA?KA.w:WD},get x0(){return KA?KA.x0:0},get zum(){const w=innerWidth,h=innerHeight;return(KA?KA.z:1)*(w>h?h<520?.86:1.12:1)},get bawah(){return innerWidth>innerHeight?innerHeight<520?84:150:176},fokus:()=>KA?KA.cx:0,
 masuk(o){const A=KA={i:o.i,ul:o.ul,w:WD,x0:X0D,z:1,fx:0,cl:.02,tod:S_.tod,hj:0,md:0,gl:1,gt:1,gv:2,jd:0,P:[],pk:0,pt:0};mode='kisah';document.body.classList.add('kisah');tampil(0,0,0);me.stop();me.hold=null;KSH[A.i].siap(A);A.cx=A.ik?A.ik.x:A.fx;const b=tombolLewati(()=>usaiK());b.hidden=false;putarK(A)},
 keluar(){document.body.classList.remove('kisah');tombolLewati().hidden=true;$('#tip').hidden=true;DLG&&DLG.tutup('');KA=null;mode=null},
 step(dt){const A=KA;if(!A)return;for(const p of A.P)p.step(dt);A.gl+=clamp(A.gt-A.gl,-dt*A.gv,dt*A.gv);if(A.jd)A.jd+=dt;A.pk=clamp(A.pk+(A.pt?dt*2.2:-dt*3),0,1);if(A.tt!==undefined)A.tod=lerp(A.tod,A.tt,1-Math.pow(.5,dt));
  const f=A.ik?A.ik.x+(A.io||0):A.fx;A.cx=lerp(A.cx,f,1-Math.pow(A.cl,dt));cam.manual=.5;cam.tx=A.cx-VW/2;KSH[A.i].step&&KSH[A.i].step(A,dt)},
 draw(c,dt){const A=KA;if(!A)return;const q=[S_.tod,HJ,MD];S_.tod=A.tod;HJ=A.hj;MD=A.md;try{KSH[A.i].draw(A,c,dt)}finally{[S_.tod,HJ,MD]=q}
  if(A.ing)kenangan(c);if(A.gl>.004){c.globalAlpha=A.gl;F(c,rr(cam.x-10,H-VH-10,VW+20,VH+20),'#2a1730');c.globalAlpha=1}
  // judulnya muncul sebentar di atas layar gelap
  if(A.jd&&A.jd<1.95){const t=A.jd,a=clamp(t/.3,0,1)*clamp((1.95-t)/.4,0,1),x=cam.x+VW/2,y=H-VH+VH*.4,z=Math.min(1,VW*.9/this.lebar(c,KIS[A.i].n));c.save();c.globalAlpha=a;c.translate(x,y+(1-clamp(t/.35,0,1))*14);c.scale(z,z);c.save();c.translate(0,-104);ikon(c,KIS[A.i].ic,132);c.restore();tgn(c,KIS[A.i].n,0,14,52,'#fff3d6',{tb:0});c.restore()}},
 lebar(c,t){c.font='400 52px "Cherry Bomb One",sans-serif';return c.measureText(t).width},
 down(x,y){const K=KA&&KSH[KA.i];if(K&&K.down&&K.down(KA,x,y))return 1;if(DLG)DLG.lanjut();return 1}};
async function putarK(A){const my=tok;await null;const tg=async p=>{const v=await p;if(tok!==my||KA!==A||A.sls)throw BTL;return v},h={tg,jd:s=>tg(jeda(s)),kata:(w,t,o)=>tg(kataK(w,t,o)),
  gelap:(v,s=.5)=>{A.gt=v;A.gv=1/s;return h.jd(s+.04)},
  // pindah tempat di balik layar gelap
  pindah:(o)=>{Object.assign(A,{ik:null,io:0,...o});A.cx=A.fx;ukurBawah();kamera(1);cam.x=cam.tx=jepitK(A)}};
  try{await h.jd(.3);A.jd=.01;nada(523,.5,'sine',.06);await h.jd(1.35);A.gt=0;A.gv=1.7;await h.jd(.25);await KSH[A.i].main(A,h);await h.gelap(1,.6)}catch(e){if(e!==BTL)throw e;return}usaiK()}
function usaiK(){const A=KA;if(!A||A.sls||tirai)return;A.sls=1;DLG&&DLG.tutup('');A.P.forEach(p=>p.stop());$('#tip').hidden=true;const k=S_.kis,i=A.i;
  if(!A.ul){if(i===4&&!S_.peti)return void jadiWarga(A);k.s[i]=1;k.h=S_.hg;if(i===4)k.j=S_.hg+2;naik('senang',12);betah(i===5?40:12);if(i===5){catatH('ui:payung','Saatnya kembali menjalani hidup ini.');KSN.kd=1}simpan()}
  pergi('home')}
// hadiah jadi warga resmi. Dicatat selesai barengan sama hadiahnya, jadi tidak ada yang hilang kalau gamenya ditutup di tengah
async function jadiWarga(A){const my=tok,N=S_.nama;tombolLewati().hidden=true;A.gt=.45;await dialog({ic:'np:rt',nm:'Bu RT',t:[`Nih, kartu kampungnya ${N} sudah jadi. Sah, dia warga kampung sini.`],jd:'Selamat!!',sj:'Resmi menjadi bagian Kampung Buntel',dapat:1,h:{koin:300,wr:'mahkota'},gl:'Warga Resmi',b:[['ok','Terima hadiah']]});if(tok!==my||S_.peti)return;
  const k=S_.kis;S_.peti=1;k.s[4]=1;k.h=S_.hg;k.j=S_.hg+2;beriK({koin:300,wr:'mahkota'});if(!S_.gelar.includes('Warga Resmi'))S_.gelar.push('Warga Resmi');if(!S_.wear.head){S_.wear.head='mahkota';me.wear=S_.wear;potret()}xp(120);betah(60);X.naik();simpan();KSN.rt=1;await jeda(1.5);if(tok===my)pergi('home')}

// ---------- isi tiap cerita ----------
const KSH={};
// 2: truk pindahan. Buntel asyik ngejar ayam, truknya keburu jalan
KSH[2]={siap(A){const d=S_.d,kl=(w,bd)=>({w,t:d.t,e:d.e,c:'polos',m:'bulat',h:d.h,wg:1,bd});Object.assign(A,{w:3600,x0:0,z:.98,fx:1720,tod:15.3,ing:1,lk:'jalan',ay:{x:1500,y:806,z:0,dir:1,t:0,run:0,s:.8,k:0},tr:{x:1985,y:744,v:0,vt:0,n:3,r:0},as:0});
  A.b=petK({x:1610,y:796});A.bp=petK({x:1566,y:690,s:.96,hold:'it:petik'},kl('arang',[1.08,1.06]),{head:'caping'});A.ib=petK({x:1842,y:768,s:.88},kl('santan',[.95,1.06]),{body:'syal'});A.P=[A.b,A.bp,A.ib]},
 async main(A,h){const{b,bp,ib,tr,ay}=A;ib.fx=.9;ib.muka('happy',9,{arm:.55});bp.walk(1776,720,170).then(ok=>{if(!ok)return;bp.sv-=3;bp.muka('happy',2,{arm:1});bp.hold=null;tr.n=4;tr.np=1;X.pop()});b.muka('happy',3,{arm:1});b.jump(360);hati(b.x,b.y-120,3);
  await h.kata('aku','Dulu aku punya keluarga.');
  ay.run=1;X.petok();b.dir=-1;b.muka('wow',.8);await h.jd(.4);ay.k=-1;ay.dir=-1;A.ik=b;A.io=-70;b.muka('happy',2,{arm:.8});b.walk(1010,790,350);await h.jd(1.1);A.P=[b];tr.on=1;tr.sp=1;nada(70,.5,'sawtooth',.14,40);await h.jd(.42);
  klakson();b.stop();b.dir=1;b.muka('wow',1.5);b.jump(320);A.sr=T+1;await h.jd(.75);
  A.ik=null;A.cl=.002;A.fx=2050;tr.vt=170;await h.jd(1.15);A.ds={x:tr.x-170,z:190,vz:120,r:0,vx:-80,k:0};X.lompat();tr.vt=330;await h.jd(.62);
  const bx=A.ds.x-190;b.x=bx-560;b.y=786;A.cl=.004;A.ik=b;A.io=120;b.muka('open',3,{arm:1,mo:.7});await h.tg(b.walk(bx,786,520));A.io=70;tr.vt=560;b.muka('open',30,{m:'sad'});debu(b.x-30,b.y,8);A.tt=18.1;await h.jd(.5);
  await h.kata('aku','Mereka pindah rumah. Karena kelalaianku, aku tertinggal.',SDH);await h.gelap(1,.5);
  Object.assign(b,{x:KRD,y:706,s:.74,gd:.84,dir:-1,noSh:1,dirt:.3,eye:'open',et:0,z:0});h.pindah({lk:'warung',w:WD,x0:X0D,z:1.12,fx:KRD,tod:21.5,tt:undefined,hj:.95,md:1,P:[b]});b.muka('open',30,{m:'sad'});await h.gelap(0,.6);A.pt=1;
  await h.kata('aku','Mereka kira aku sudah di truk.',{...SDH,lama:4.2});A.pt=0;A.nt=T;await h.kata('aku','Kutunggu mereka, mereka tak kunjung kembali.',SDH);A.nt=0;b.muka('open',30);await h.kata('aku','Tapi aku yakin mereka akan kembali.',{ic:'ui:akuh'});b.muka('closed',9);await h.jd(.7)},
 step(A,dt){const a=A.ay,t=A.tr,b=A.b;if(A.lk==='warung'){b.ex=sin(T*44)*1.1;b.lx=lerp(b.lx||0,A.pt?.5:A.nt?sin((T-A.nt)*1.5)*1.1:0,1-Math.pow(.02,dt));return}
  if(a.k){a.x-=365*dt;a.t+=dt;a.z=Math.max(0,sin(a.t*7))*16}else a.t+=dt*.35;t.v=lerp(t.v,t.vt,1-Math.pow(.35,dt));t.x+=t.v*dt;t.r+=t.v*dt/26;if(t.np>0)t.np=Math.max(0,t.np-dt*3.4);
  if(t.on){if((A.as-=dt)<0){A.as=.16;par({x:t.x-196,y:t.y-26,vx:rnd(-90,-30),vy:rnd(-50,-10),l:1,k:'debu',c:'#b9b1bd',r:rnd(9,17)});if(t.x-cam.x-VW/2<900)nada(64+t.v*.05,.15,'sawtooth',.05*clamp(1-(t.x-A.cx-300)/900,0,1),10)}}
  const d=A.ds;if(d&&!d.ok){d.vz-=900*dt;d.z+=d.vz*dt;d.x+=d.vx*dt;d.k=Math.min(1,d.k+dt*1.5);d.r+=dt*(d.vz>0?-2.4:-1.2);if(d.z<=0){d.z=0;if(d.vz<-130){d.vz*=-.36;d.vx*=.5;X.jatuh();debu(d.x,786,9)}else{d.ok=1;d.r=0}}}},
 draw(A,c,dt){const b=A.b;if(A.lk==='warung'){const x=KRD,y=748;depanWarung(c,()=>{bayangG(c,x,y+3,210);b.tbn=1;isiKd(c,x-4,y+4,1,()=>drawPet(c,b));partikel(c,dt);gambarCuaca(c);pikirK(c,x-26,y-336,96,A.pk,()=>{c.save();c.translate(-6,34);c.scale(.34,.34);trukP(c,{x:0,y:0,ic:1,n:4,on:1,v:60,sp:1,r:T*4});c.restore();c.save();c.translate(-52,-58);hatiK(c,0,0,.3+.04*sin(T*5));c.restore()})});return}
  gambarJauh(c,A.w);gambarBg(c,'dulu',A.w,bgDulu);depanG(c,'desa');const D=[[A.tr.y,()=>trukP(c,A.tr)],[A.ay.y,()=>drawAyam(c,A.ay)],...A.P.map(p=>[p.y,()=>drawPet(c,p)])];if(A.ds){const d=A.ds;const z=lerp(.36,.7,d.k),y=lerp(748,790,d.k);D.push([y,()=>{bayangG(c,d.x,y,200*z);c.save();c.translate(d.x,y-d.z-40*z);c.rotate(d.r);c.translate(0,40*z);kardusB(c,0,0,z);kardusD(c,0,0,z);c.restore()}])}
  D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());malam(c,A.w,1);partikel(c,dt);if(A.sr>T)seru_(c,b)}};
// 3: barang yang dia ambil, dan kenapa
const PNK=[{k:'kumis',x:1262,wx:1300,wy:716,m:'closed'},{k:'sri',x:2262,wx:2316,wy:714,m:'open'},{k:'rt',x:1748,wx:1800,wy:714,m:'open'},{k:'ucup',x:3150,wx:3210,wy:716,m:'open'}];
// latar tiap petak diambil dari rumah warganya yang asli, cukup digambar sekali
const latarP=q=>lapis_('kisp'+q.k+musimK(),460,460,c=>{const u=UB_,x0=q.x-230;c.translate(-x0,-440);UB_=[x0,x0+460];try{F(c,rr(x0,400,460,240),G(c,0,440,0,640,'#7cc6ea','#e3f5ff'));for(const[a,b,r]of[[70,520,46],[130,506,60],[330,530,52]])F(c,el(x0+a,b,r,r*.5),'rgba(255,255,255,.8)');bgDesa(c,WD)}finally{UB_=u;JENDELA.length=0}});
KSH[3]={siap(A){Object.assign(A,{w:WD,z:1.02,fx:KRD,tod:9,ing:1,lk:'petak',md:0});A.pn=PNK.map((q,i)=>{const n=NPCD[q.k];return{...q,u:-i*.95,b:petK({x:q.wx-250,y:790,s:.6,dirt:.45,dir:1}),w:new Pet(n.d,{wear:n.wear,s:.86*n.s,x:q.wx+34,y:q.wy+20,dir:1,fx:.9})}});A.b=petK({x:KRD,y:706,s:.74,gd:.84,dir:-1,noSh:1,dirt:.45})},
 async main(A,h){A.jl=1;await h.jd(5.1);await h.gelap(1,.4);const b=A.b;h.pindah({lk:'warung',z:1.12,fx:KRD,tod:19.4});A.P=[b];b.muka('happy',4);A.tm=0;await h.gelap(0,.5);X.pop();b.jump(200);
  await h.kata('aku','Aku ambil barang mereka, supaya aku tidak kesepian.');b.muka('happy',.6,{arm:1});await h.jd(.5);
  A.z=.9;ukurBawah();A.W=[['kumis',-194,744],['sri',-104,714],['rt',104,714],['ucup',194,744]].map(([k,x,y])=>{const n=NPCD[k];return new Pet(n.d,{wear:n.wear,s:.8*n.s,x:KRD+x*2.1,y,dir:x<0?1:-1,k,tx:KRD+x})});A.P=[b,...A.W];A.W.forEach((p,i)=>p.walk(p.tx,p.y,520).then(ok=>{if(!ok)return;p.dir=p.tx<KRD?1:-1;p.muka('marah',30,{arm:.9,m:'flat'});p.sv-=3;X.jatuh()}));await h.jd(.55);b.muka('wow',30);A.nd=1;A.sed=1;X.kalah();
  await h.kata('aku','Tapi mengapa mereka malah marah, ya?',SDH);await h.gelap(1,.45);
  const it=kardusnya()||{x:Hm.W/2,y:664};A.r=petK({x:clamp(it.x-150,150,Hm.W-150),y:772,s:1,polos:0,dir:1},S_.d,S_.wear);h.pindah({lk:'rumah',w:Hm.W,x0:0,z:1.1,fx:A.r.x+20,tod:S_.tod,ing:0,P:[A.r]});A.r.muka('open',60,{m:'sad'});await h.gelap(0,.5);await h.jd(.5);
  await h.kata('aku','Aku salah, ya?',{...SDH,b:[['ok','Iya. Yuk, minta maaf.']]});const r=A.r;r.muka('happy',5,{arm:1});r.jump(420);hati(r.x,r.y-190,8);X.menang();await h.jd(1.7)},
 step(A,dt){if(A.lk==='petak'&&A.jl)for(const q of A.pn){const a=q.u;q.u+=dt;if(a<0&&q.u>=0)X.pop();if(q.u<0)continue;const b=q.b,u=q.u;b.step(dt);q.w.step(dt);if(u<.75)b.x=lerp(q.wx-250,q.wx-82,u/.75),b.wk=.8,b.wl+=dt*9;else if(!b.hold&&u<1){b.wk=0;b.hold=BRGK.find(z=>z[0]===q.k)[1];b.muka('happy',9);b.sv-=3;X.klik();if(q.k==='ucup')desis(.7,.14,3000)}else if(u>1){b.dir=-1;b.wk=.9;b.wl+=dt*17;b.x-=330*dt}
   q.w.eye=u<1.35?q.m:'wow';if(u>1.35&&!q.kg){q.kg=1;q.w.dir=-1;q.w.jump(260)}}
  if(A.lk==='warung'){A.tm=(A.tm||0)+dt;const b=A.b;b.y=lerp(b.y,A.nd?742:706,1-Math.pow(.01,dt));b.lx=A.nd?0:sin(T*1.7)*.7}
  if(A.lk==='rumah'){A.r.lx=0;A.r.ly=lerp(A.r.ly,-.4,.05)}},
 draw(A,c,dt){const b=A.b;
  if(A.lk==='petak'){const L_=innerWidth>innerHeight,x0=cam.x,y0=H-VH,a=y0+(SAT+66)/SC,z=H-ADEGAN.kisah.bawah*.5/SC,n=L_?4:2,m=L_?1:2,gp=14,W=Math.min(VW-28,L_?z*1.9:760),w=(W-gp*(n-1))/n,h=Math.min((z-a-gp*(m-1))/m,w*1.35),xa=x0+(VW-W)/2,ya=a+(z-a-h*m-gp*(m-1))/2;
   F(c,rr(x0-10,y0-10,VW+20,VH+20),'#f6d9b4');for(let i=0;i<9;i++)F(c,el(x0+VW*((i*37)%100)/100,y0+VH*((i*53+11)%100)/100,60+i%3*30),'rgba(255,255,255,.16)');
   A.pn.forEach((q,i)=>{if(q.u<0)return;const k=q.u<.3?1-Math.pow(1-q.u/.3,3):1,x=xa+(i%n)*(w+gp),y=ya+(i/n|0)*(h+gp),s=Math.max(w/330,h/400);c.save();c.translate(x+w/2,y+h/2);c.rotate((i%2?1:-1)*.012*(1+(1-k)*8));c.scale(k,k);F(c,rr(-w/2-3,-h/2+5,w+6,h+6,20),'rgba(90,40,50,.25)');F(c,rr(-w/2-7,-h/2-7,w+14,h+14,22),'#fffaf0');c.beginPath();c.roundRect(-w/2,-h/2,w,h,16);c.clip();
     c.scale(s,s);c.translate(-q.x-8,-880+(h/2)/s);c.drawImage(latarP(q),q.x-230,440,460,460);this.isiP(q,c);c.restore();L(c,rr(x,y,w,h,16),'rgba(75,33,54,.0)',1)});return}
  if(A.lk==='warung'){const x=KRD,y=748;depanWarung(c,()=>{for(const p of A.W||[])if(p.y<745)drawPet(c,p);bayangG(c,x,y+3,210);b.tbn=1;isiKd(c,x-4,y+4,1,()=>drawPet(c,b));
    // teman-temannya, berjejer di depan kardus
    [['tm:sandal',-128,26,.9,0,-2],['ui:tpanci',-46,34,1,0,2],['tm:stempel',38,34,.92,0,24],['ui:pentil',112,26,.86,-.3,6]].forEach(([k,dx,dy,s,r,my],i)=>{const u=clamp((A.tm-.2-i*.16)/.3,0,1);if(u<=0)return;const j=A.sed?0:abs(sin(T*3.4+i*1.3))*7;c.save();c.translate(x+dx,y+dy-j+(1-u)*-80);c.globalAlpha=u;bayangG(c,0,j+26,58,.8);c.rotate(r+sin(T*3.4+i)*(A.sed?0:.05));c.save();c.scale(s,s);ikon(c,k,72);c.restore();c.rotate(-r);mukaB(c,0,my,.82,A.sed?-1:1);c.restore()});
    for(const p of A.W||[])if(p.y>=745)drawPet(c,p);partikel(c,dt);if(A.sed)for(const p of A.W)if(!p.path)seru_(c,p,'!','#ff7a5c')},360);return}
  const r=A.r;gambarRuang(c,{W:Hm.W,km:Hm.km,rm:S_.rm,jd:Hm.jd,pt:[],kunci:'kisah',rl:S_.rl,ex:S_.ex,rz:S_.rz,dinding:S_.dinding,lantai:S_.lantai,items:S_.items,lumpur:[],aktor:[{y:r.y,f:()=>drawPet(c,r)}]},dt)},
 // satu petak: Buntel mengendap, ngambil, lalu kabur
 isiP(q,c){const{wx,wy,w,b,u,k}=q,ada=!b.hold;
  if(k==='kumis'){for(const d of[-1,1])S(c,rr(wx+34+d*74-5,wy-22,10,46,2),'#7d5236',3);S(c,rr(wx-58,wy-34,184,14,3),'#c98f52',4);w.z=16;drawPet(c,w);if(u<1.35)for(let i=0;i<2;i++){const v=(T*.6+i*.5)%1;c.globalAlpha=1-v;tgn(c,'Z',wx+92+v*26,wy-150-v*46,24+v*14,'#fff8ee');c.globalAlpha=1}c.save();c.translate(wx-34,wy+42);ikon(c,'tm:sandal',46);c.restore()}
  else if(k==='sri'){drawPet(c,w);const x=wx-56,y=wy+58;bayangG(c,x,y,92);S(c,rr(x-34,y-26,68,28,5),'#a65f4a',4);F(c,rr(x-18,y-18,36,20,8),'#4a2620');F(c,P(`M${x-12},${y}q2,-14 6,-12q2,-8 7,-2q6,2 5,14Z`),'#ffb52e');S(c,P(`M${x-38},${y-62}H${x+38}L${x+32},${y-26}H${x-32}Z`),'#9aa3b4',5);for(const d of[-1,1])S(c,rr(x+d*42-7,y-56,14,8,3),'#6f7788',3);if(ada){c.save();c.translate(x,y-70);ikon(c,'ui:tpanci',82);c.restore()}else for(let i=0;i<4;i++){const v=(T*.8+i*.25)%1;c.globalAlpha=(1-v)*.7;F(c,el(x+sin(v*7+i)*12,y-66-v*74,12+v*14),'#fff');c.globalAlpha=1}}
  else if(k==='rt'){drawPet(c,w);const x=wx-58,y=wy+56;bayangG(c,x,y,110);S(c,rr(x-52,y-50,104,12,3),'#b8865a',4);for(const d of[-42,34])S(c,rr(x+d,y-40,8,40,2),'#8a5f3a',3);S(c,rr(x-4,y-57,42,8,1),'#fffaf0',2);if(ada){c.save();c.translate(x-24,y-74);ikon(c,'tm:stempel',50);c.restore()}}
  else{drawPet(c,w);c.save();c.translate(wx-58,wy+58);if(!ada)c.rotate(.03);sepeda(c,0,0,1.25);c.restore();if(!ada&&u<2.4)for(let i=0;i<4;i++){const v=(T*1.6+i*.25)%1;c.globalAlpha=1-v;F(c,el(wx-98-v*46,wy+40-v*8+i*3,5+v*9),'#fff');c.globalAlpha=1}else if(ada){c.save();c.translate(wx-94,wy+22);ikon(c,'ui:pentil',30);c.restore()}}
  drawPet(c,b);if(u>1.45){c.save();c.translate(w.x-92*w.s,w.y-168*w.s-abs(sin(T*7))*6);c.rotate(-.2);tgn(c,'?',0,0,54,'#ffd23f');c.restore()}}};
// 4: barangnya dikembalikan, dan mahkota kardusnya dipasang
KSH[4]={siap(A){const x=470;Object.assign(A,{w:WD,z:.86,fx:x,tod:9.2,X:x,f:[]});A.b=petK({x:x+4,y:818,s:.76,polos:0,dir:-1},S_.d,{...S_.wear,head:null});A.W=[['kumis',-226,734],['sri',-112,708],['rt',112,708],['ucup',222,734]].map(([k,dx,y])=>{const n=NPCD[k];return new Pet(n.d,{wear:n.wear,s:.76*n.s,x:x+dx,y,dir:dx<0?1:-1,k,pitch:n.pitch})});A.P=[A.b,...A.W]},
 async main(A,h){const{b,X:x}=A;b.muka('open',4,{m:'sad'});h.kata('aku','Maaf ya. Ini aku balikin.',{...SDH,lama:4.6}).catch(()=>{});await h.jd(.9);
  for(const[k,ic_]of BRGK){A.gy=.25;b.sv-=2;b.arm=1;b.et=.5;X.lompat();A.f.push({ic:ic_,u:0,p:A.W.find(p=>p.k===k)});await h.jd(.78)}await h.jd(.5);while(DLG)await h.jd(.15);b.muka('happy',3);
  const km=A.W[0];km.muka('wow',2,{arm:1});await h.kata('kumis','Tuh kan, ternyata kamu yaa..',{p:km});A.W.forEach(p=>{p.hold=null;emot(p,'ketawa')});emot(b,'ketawa');await h.jd(1.9);
  const rt=A.W[2];A.W.forEach(p=>p.em&&akhirEmot(p));b.em&&akhirEmot(b);A.kh=1;rt.hold='ui:mahk';rt.muka('happy',9);await h.tg(rt.walk(b.x+112,806,230));rt.dir=-1;b.dir=1;b.muka('wow',9);rt.arm=1;await h.jd(.35);rt.hold=null;A.mk={u:0,x:rt.x,y:rt.y-236*rt.s};X.ting();await h.jd(.72);A.mk=null;b.wear={...b.wear,head:'mahkota'};b.sv+=4;b.muka('happy',20,{arm:1});X.naik();bintang(b.x,b.y-190,30);ledak(b.x,b.y-230,34);
  await h.kata('rt','Tapi, karena kamu sudah jujur, kamu boleh jadi bagian dari kampung ini.',{p:rt});A.W.forEach((p,i)=>{p.muka('happy',9,{arm:1});jeda(i*.12).then(()=>p.jump(420))});b.jump(520);hati(b.x,b.y-170,10);ledak(x,440,40);X.menang();await h.jd(.9);b.jump(480);A.W.forEach((p,i)=>jeda(i*.1).then(()=>p.jump(380)));await h.jd(1.2)},
 step(A,dt){if(A.gy>0)A.gy-=dt;for(const f of A.f)if(f.u<1){f.u=Math.min(1,f.u+dt/.62);if(f.u>=1){f.p.hold=f.ic;f.p.muka('happy',9,{arm:.8});f.p.jump(260);X.ting()}}if(A.mk)A.mk.u=Math.min(1,A.mk.u+dt/.7)},
 draw(A,c,dt){const b=A.b,kx=A.X-122,ky=832;gambarJauh(c,WD);gambarBg(c,'desa',WD,bgDesa);depanG(c,'desa');const D=[...A.P.map(p=>[p.y,()=>drawPet(c,p)]),[ky,()=>{c.save();c.translate(kx,ky);const a=A.gy>0?sin(A.gy*40)*A.gy*.2:0;c.scale(1+a,1-a);bayangG(c,0,2,190);kardusB(c,0,0,.72);kardusD(c,0,0,.72);c.restore()}]];D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());
  for(const f of A.f)if(f.u<1){const u=f.u,x=lerp(kx,f.p.x,u),y=lerp(ky-90,f.p.y-236*f.p.s,u)-sin(u*PI)*120;c.save();c.translate(x,y);c.rotate(u*TAU);ikon(c,f.ic,64);c.restore()}
  if(A.mk){const u=A.mk.u,e=u*u*(3-2*u);c.save();c.translate(lerp(A.mk.x,b.x+2,e),lerp(A.mk.y,b.y-150*b.s,e)-sin(e*PI)*70);ikon(c,'ui:mahk',84);c.restore()}partikel(c,dt)}};
// 5: malam pertama yang dibalik. Sekarang kamu yang kehujanan, dan Buntel yang nungguin
KSH[5]={siap(A){const x=S_.rm==='kolong'?330:318;Object.assign(A,{w:WD,z:.84,zt:.84,fx:x,tod:20.6,hj:.95,md:1,X:x,pu:0,tl:0,lk:'luar'});A.b=petK({x,y:724,s:.86,polos:0,dir:1},S_.d,{...S_.wear,head:null});A.P=[A.b]},
 async main(A,h){const b=A.b;for(const l of[-.9,.9]){b.lx=l;b.dir=l;await h.jd(.75)}b.lx=0;
  // langkahmu makin dekat
  for(let i=0;i<5;i++){A.zt=.84+(i+1)*.085;A.lk_=T;desis(.05,.24,900);desis(.12,.1,1500,.05);if(i===2){b.muka('wow',.9);b.jump(260);A.sr=T+.9}if(i===3){b.muka('happy',30,{arm:.8});hati(b.x,b.y-190,3)}await h.jd(.5)}
  await h.kata('aku','Kamu lapar, kan? Nih.');A.kl={u:0,b:0};X.lompat();b.muka('happy',30);await h.jd(.6);const w=$('#tip');w.innerHTML=`${ic('fd:klepon')}<span>Ketuk kleponnya.</span>`;w.style.top='calc(76px + var(--sat))';w.hidden=false;lukis(w);A.tg=1;
  for(let t=0;t<5&&A.tg;t+=.1)await h.jd(.1);w.hidden=true;A.tg=0;for(let i=0;i<4;i++){A.kl.b=i+1;X.makan();for(let j=0;j<7;j++)par({x:cam.x+VW/2+rnd(-20,20),y:A.kl.y||H-300,vx:rnd(-150,150),vy:rnd(-220,-40),g:700,l:.7,k:'remah',c:pick(['#7cc46a','#fff8ee','#a5633a']),r:rnd(5,10)});await h.jd(.38)}A.kl=null;b.jump(320);hati(b.x,b.y-190,6);await h.jd(.4);
  A.zt=1;A.pt=1;await h.kata('aku','Terima kasih yaa..',{lama:4});A.pt=0;await h.jd(.25);A.py=1;X.lompat();b.muka('happy',30,{arm:1});await h.kata('aku','Terima kasih sudah mau ngurus aku seperti keluarga aku sendiri.');
  await h.gelap(1,.8);A.lk='tutup';A.gt=0;A.gv=1.4;A.tl=.01;X.menang();await h.jd(1);A.sls_=1;for(let t=0;t<5.5&&A.sls_;t+=.1)await h.jd(.1)},
 down(A){if(A.tg){A.tg=0;return 1}if(A.lk==='tutup'){A.sls_=0;return 1}},
 step(A,dt){if(abs(A.z-A.zt)>.001){A.z=lerp(A.z,A.zt,1-Math.pow(.03,dt));ukurBawah();Z=Zt;skala();H=Ht;cam.x=cam.tx=jepitK(A)}A.pu=clamp(A.pu+(A.py?dt*.9:0),0,1);if(A.py)A.hj=lerp(A.hj,.25,1-Math.pow(.2,dt));if(A.kl)A.kl.u=Math.min(1,A.kl.u+dt*1.7);if(A.tl)A.tl+=dt},
 draw(A,c,dt){const b=A.b;
  if(A.lk==='tutup'){const x=cam.x+VW/2,yb=H-VH*.13;F(c,rr(cam.x-10,H-VH-10,VW+20,VH+20),G(c,0,H-VH,0,H,'#2f2350','#6a3f63','#c9736a'));c.save();c.globalCompositeOperation='screen';c.globalAlpha=.6;c.drawImage(cahaya('#ff9a60'),x-VH*.42,yb-VH*.55,VH*.84,VH*.84);c.restore();const s=clamp(VH/900,.7,1.15);c.save();c.translate(x,yb);c.globalAlpha=.3;F(c,el(0,4,170*s,26*s),'#2a1730');c.restore();const q=[b.x,b.y,b.s];b.x=x;b.y=yb;b.s=s;payungG(c,x+58*s,yb-268*s,1.25*s,.06,190);drawPet(c,b);[b.x,b.y,b.s]=q;gambarCuaca(c);partikel(c,dt);
   c.save();const T_=t=>c.measureText(t).width,t='Selalu ada kebaikan setelah kebaikan',mx=Math.min(VW*.86,900),a=clamp((A.tl-.5)/.9,0,1),z=innerWidth>innerHeight?44:42;c.font=`400 ${z}px "Cherry Bomb One",sans-serif`;const bagi=mx=>{const B=[''];for(const w of t.split(' ')){if(B[B.length-1]&&T_(B[B.length-1]+' '+w)>mx)B.push('');B[B.length-1]+=(B[B.length-1]?' ':'')+w}return B};let B=bagi(mx);for(let m=mx;m>120;m-=12){const q=bagi(m);if(q.length>B.length||Math.max(...q.map(T_))>mx)break;B=q}c.globalAlpha=a;const y0=H-VH+VH*(innerWidth>innerHeight?.19:.17);B.forEach((l,i)=>tgn(c,l,x,y0+i*z*1.22+(1-a)*16,z,'#fff3d6',{tb:9,ks:'#4b2136'}));c.globalAlpha=1;c.restore();return}
  gambarJauh(c,WD);gambarBg(c,'desa',WD,bgDesa);depanG(c,'desa');malam(c,WD,1,[...(lampuJ.desa||[]).map(([x,y,w,h])=>[x+w/2,y+h/2,w<40?230:150,'#ffb84a']),[b.x,610,400,'#ffcf86'],[b.x,700,230,'#a8684a']]);const g=A.pu,e=g*g*(3-2*g);
  if(!A.py){const y=b.y-272*b.s+sin(T*2)*2;payungG(c,b.x+58*b.s,y,1.06*b.s,.05,218)}drawPet(c,b);gambarCuaca(c);
  partikel(c,dt);if(A.sr>T)seru_(c,b);
  pikirK(c,b.x-14,b.y-356*b.s,104,A.pk,()=>{c.save();c.translate(0,46);const k=A.kc||(A.kc=petK({x:0,y:-30,s:.74,gd:.84,noSh:1,dirt:.85,eye:'closed',tbn:1},{...S_.d,w:'lumpur',c:'polos',m:'ngantuk'}));c.scale(.5,.5);isiKd(c,0,0,1,()=>drawPet(c,k),0,1);c.restore();c.save();c.translate(66,-14);ikon(c,'fd:klepon',44);c.restore()});
  // payungnya sekarang menaungi kamu juga: pinggirnya menutup bagian atas layar
  if(A.py){const s=lerp(1.06*b.s,clamp(VW/170,2.2,VH*.38/108),e),x=lerp(b.x+58*b.s,cam.x+VW/2,e),y=lerp(b.y-272*b.s,H-VH+92*s*.62,e);payungG(c,x,y,s,.05*(1-e),lerp(218,30,e))}
  if(A.kl){const u=A.kl.u,k=1-Math.pow(1-u,3),x=lerp(b.x-40,cam.x+VW/2,k),y=lerp(b.y-90,H-VH*.3,k);A.kl.y=y;c.save();c.globalCompositeOperation='screen';c.globalAlpha=k*(.8+.2*sin(T*3));c.drawImage(cahaya('#e0a850'),x-170,y-170,340,340);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.translate(x,y);c.rotate(sin(T*2)*.06);const s=lerp(.5,1.7,k)*(A.tg?1+sin(T*5)*.03:1);c.scale(s,s);if(A.kl.b<4)gigit(c,A.kl.b,c=>FOOD.klepon.g(c));c.restore()}}};
document.head.insertAdjacentHTML('beforeend',`<style>
.ksl{display:grid;gap:8px;margin-bottom:12px}.ksl button{display:flex;align-items:center;gap:12px;text-align:left;background:#ece3fb;border-radius:18px;padding:9px 14px 9px 10px;min-height:64px}.ksl button.kci{background:#f4ecef;opacity:.85}.ksl canvas{width:50px;height:50px;flex:none}.ksl canvas:last-child{width:30px;height:30px}.ksl span{flex:1;min-width:0}.ksl b{display:block;font:400 20px/1.2 "Cherry Bomb One",sans-serif}.ksl small{font-size:13px;font-weight:800;color:var(--soft)}
@media(max-height:480px) and (orientation:landscape){.kisah #dlg{padding-bottom:calc(16px + var(--sab))}.kisah #dlg section{max-width:560px;padding:8px 16px 9px 10px;grid-template-columns:62px minmax(0,1fr);gap:0 12px}.kisah #dlg .mk{width:62px;height:62px;border-radius:16px}.kisah #dlg h3{font-size:19px}.kisah #dlg section>p{min-height:24px}.kisah #dlg .bw:not(:has(.tb)){grid-column:2;margin-top:-20px;height:20px}}
</style>`);
