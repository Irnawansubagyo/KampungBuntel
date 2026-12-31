// ===================================================================
// PROPERTI: memilih, membeli, melihat, dan menempati rumah.
// Beli kosongan pakai koin. Yang tidak mau repot bisa pilih isi lengkap (template),
// yang nanti dijual lewat Play Store: aplikasinya tinggal mengisi window.BELI_ASLI.
// ===================================================================
const muatK=4;
const muat=(rm=S_.rm,rl=S_.rl,ex=rm===S_.rm?S_.ex:0)=>rm==='kolong'?muatK:MUATR[rl]+(ex||0)*25;
// ---------- pindah ----------
// barang dinding dicarikan tempat yang tidak menutupi jendela atau pintu
function cariDinding(i,L_,u,W){const w=ITEM[i.k].w/2,h=ITEM[i.k].h/2,y=i.y,ok=x=>x-w>14&&x+w<W-14&&!u.jd.some(j=>abs(j-x)<w+128&&y+h>140&&y-h<440)&&!u.pt.some(([p])=>abs(p-x)<w+86&&y+h>250)&&!L_.some(b=>ITEM[b.k].z==='w'&&abs(b.x-x)<w+ITEM[b.k].w/2-6&&abs(b.y-y)<h+ITEM[b.k].h/2-6);for(let d=0;d<W;d+=16)for(const x of[i.x-d,i.x+d])if(ok(x))return x;return null}
const petikX=(rl,rm)=>rl?ruangRL(rl,rm).jd[0]||380:592;
function tataUlang(W0){const u=ruangRL(S_.rl,S_.rm,S_.ex),W=u.W,m=muat(),A_=[],G=[],pk=S_.items.find(i=>i.k==='petik'),K_=new Map();
  // barang kecil dicatat dulu nempel di perabot yang mana, nanti ikut pindah
  for(const s of S_.items)for(const i of anaknya(S_.items,s))K_.set(i,[s,i.x-s.x]);
  const nabrak=(a,b)=>{const A=kotakItem(a),B=kotakItem(b),o=Math.min(A[0]+A[2],B[0]+B[2])-Math.max(A[0],B[0]);return o>Math.min(A[2],B[2])*.45&&abs(a.y-b.y)<70};
  for(const i of S_.items){if(i===pk||K_.has(i))continue;const I=ITEM[i.k];i.x=i.x/W0*W;if(I.z==='w'){const x=S_.rm==='kolong'?null:cariDinding(i,A_,u,W);if(x===null){G.push(i);continue}i.x=x}batas(i,W);
    if(A_.length>=m||W<W0&&I.z!=='w'&&A_.some(b=>(ITEM[b.k].z||'')===(I.z||'')&&nabrak(i,b)))G.push(i);else A_.push(i)}
  for(const[i,[s,d]]of K_)if(A_.includes(s)){i.x=s.x+d;i.y=s.y+.5;A_.push(i)}else G.push(i);
  for(const i of G)S_.inv[i.k]=(S_.inv[i.k]||0)+1;if(pk){pk.x=petikX(S_.rl,S_.rm);pk.y=664;A_.push(pk)}S_.items=A_;return G.length}
let PNDH=null;
function pindahRumah(id){const M=RMH[id];if(!M)return;const a=S_.rm,W0=lebarR(S_.rl,S_.ex);S_.rd[a]={dn:S_.dinding,lt:S_.lantai,ex:S_.ex,rz:S_.rz};S_.rm=id;S_.rl=M.rl;
  if(id!=='kolong'){if(!S_.rp.includes(id))S_.rp.push(id);if(!S_.dn.includes(M.dn))S_.dn.push(M.dn);if(!S_.lt.includes(M.lt))S_.lt.push(M.lt)}
  const d=S_.rd[id]||{};S_.dinding=d.dn||M.dn;S_.lantai=d.lt||M.lt;S_.ex=d.ex||0;S_.rz=d.rz||{};pilih=null;TYL=null;S_.lumpur=[];S_.smp=M.rl?[]:[['daun',.3,770],['kardus',.7,776],['koran',.52,790]].map(([k,x,y])=>({k,x:x*LBR[M.rl]|0,y}));
  const n=tataUlang(W0);PNDH={dari:a,ke:id,n};UBN.clear();lap.clear();simpan()}
const KBARU=[['…ini rumah kita?','Aku boleh masuk? Beneran?'],['Wah. Aku tidurnya di pojok aja, ya.','Bagus banget. Aku takut nginjek lantainya.'],['Ini rumah kita?! Semuanya?!','Aku mau lari dari ujung ke ujung!'],['Lumayan. Kamarku yang paling gede, kan?','Akhirnya. Yang kemarin nggak level.'],['Nah, ini baru kantor.','Bagus. Kamu boleh ikut tinggal di sini.']];
const KKOLONG=[['…nggak apa-apa. Asal sama kamu.','Di sini mirip tempatku dulu.'],['Aku udah biasa kok. Kamu yang belum, ya?','Sungainya bagus. Lihat, deh.'],['Rumah kita sekarang ada sungainya.','Suara motornya kayak musik. Musik jelek.','Nanti kita punya rumah lagi, kan?'],['Kamu jual RUMAHKU?!','Kardus ini punyaku. Kamu di luar.','Turun jabatan, nih.'],['Laporan keuangan. Sekarang.','Perusahaan bangkrut gara-gara kamu.','Aku tetap bos. Bos kolong jembatan.']];
// masuk rumah yang baru ditempati: konfeti kalau naik kelas, keluhan kalau turun
function masukBaru(){const p=PNDH;PNDH=null;pergi('home');if(!p)return;const senang=p.ke!=='kolong';let i=0;const t=setInterval(()=>{if(++i>60)return clearInterval(t);if(sceneName!=='home'||tirai)return;clearInterval(t);jeda(.9).then(()=>{if(sceneName!=='home'||mode)return;
  if(senang){X.naik();for(let k=0;k<26;k++)par({x:me.x+rnd(-260,260),y:me.y-rnd(320,420),vx:rnd(-40,40),vy:rnd(40,150),g:60,l:rnd(1.6,2.6),k:'remah',c:pick(['#ffd23f','#ff8fa8','#8fe4ff','#b9f08a','#7f61c4']),r:rnd(8,14)});me.jump();me.muka('happy',2,{arm:1});me.talk(PK(KBARU,sifat()),2.8)}else{me.muka('open',2.4,{m:'sad'});me.talk(PK(KKOLONG,sifat()),3.2)}
  if(p.n)toast(`${p.n} barang masuk gudang dulu.`)})},60)}
// ---------- bangun ruangan tambahan ----------
const maksX=()=>S_.rm==='kolong'?0:MAKSX[S_.rl],hargaX=()=>{const n=S_.ex,d={petak:420,keluarga:1200,sultan:9000}[S_.rm]||1800;return{p:pajak(Math.round(d*(1+n*.45)/10)*10),kayu:8+n*6,bata:8+n*6}};
function kartuX(){const m=maksX();if(!m)return'';if(S_.ex>=m)return pita('ui:rumah',`<b>Rumahmu sudah paling panjang.</b> ${zonaR(S_.rl,S_.ex).length} ruangan, muat ${muat()} barang.`);const h=hargaX(),ok=uangL()>=h.p&&S_.bahan.kayu>=h.kayu&&S_.bahan.bata>=h.bata;
  return`<div class="tpl tbr"><div><b>Tambah ruangan</b><span>Dapur, kamar mandi, kamar main, terserah kamu. Muat 25 barang lagi.</span></div>${syrU([['ui:koin',rb(h.p),uangL()>=h.p,'koin'],['ui:kayu',h.kayu,S_.bahan.kayu>=h.kayu,'kayu'],['ui:bata',h.bata,S_.bahan.bata>=h.bata,'bata']])}<div class="tb2"><button class="on" data-a="rmh|ruangan" ${ok?'':'disabled'}>${ok?'Bangun sekarang':'Belum cukup'}</button></div></div>`}
// ---------- jendela pilih rumah ----------
let RMP=null,RMT='';
const jenisR=k=>RMH[k].j||'biasa';
const syaratR=k=>{const M=RMH[k];return[['ui:koin',rb(pajak(M.p)),uangL()>=pajak(M.p),'koin'],...(M.kayu?[['ui:kayu',M.kayu,S_.bahan.kayu>=M.kayu,'kayu']]:[]),...(M.bata?[['ui:bata',M.bata,S_.bahan.bata>=M.bata,'bata']]:[]),['ui:bintang',M.lv,S_.lv>=M.lv,'level']]};
const bisaR=k=>syaratR(k).every(a=>a[2]);
// Kotak syarat: koin, kayu, bata, level. Kalau ditekan, di bawahnya muncul punyamu berapa dan dapatnya dari mana.
// id-nya nama gambarnya (ui:kayu), bukan tulisannya, supaya sama di dua bahasa.
let SYI='';const punyaSy=i=>i==='ui:koin'?uangL():i==='ui:bintang'?S_.lv:S_.bahan[i.slice(3)];
const syrU=L_=>{const q=L_.find(a=>a[0]===SYI);return`<ul class="syr">${L_.map(([i,t,o,n])=>`<li class="${o?'ok':''}${q&&q[0]===i?' on':''}"><button data-a="syi|${i}" aria-expanded="${!!q&&q[0]===i}">${ic(i)}<b>${t}</b><small>${o?n:'punya '+rb(punyaSy(i))}</small></button></li>`).join('')}</ul>${q?infoSy(q[0]):'<p class="syt">Tekan salah satu buat lihat cara dapatnya.</p>'}`};
const infoSy=i=>{const bh=i==='ui:kayu'||i==='ui:bata',lv_=i==='ui:bintang',J={koin:'Koin',kayu:'Kayu',bata:'Bata',bintang:'Level'}[i.slice(3)],L_=bh?[`Beli di pos ronda, ${HBH} koin satu.`,'Gali tanah di Halaman.','Hadiah misi, titipan warga, dan acara kampung.','Kadang nyelip di sampah rumah dan lahan yang ditebas.']:lv_?['Selesaikan misi dan cerita warga.','Ikut lomba, kerja, dan sekolah.','Rawat dia tiap hari.']:['Kerja dan lomba.','Jual hasil kebun, ikan, dan masakan ke Mang Udin.','Hadiah misi di buku catatan.'];
 return`<div class="syd"><b>${lv_?`${J} kamu sekarang ${S_.lv}`:`${J} kamu ada ${rb(punyaSy(i))}`}</b><ul>${L_.map(t=>`<li>${t}</li>`).join('')}</ul>${bh?`<button data-a="keronda">${ic('ui:tukang')}Beli di pos ronda</button>`:''}</div>`};
AKSI.syi=i=>{SYI=SYI===i?'':i;lembar.segar()};
// jalan ke pos ronda, lalu jendela gotong royongnya langsung kebuka
AKSI.keronda=()=>{tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();SYI='';if(sceneName==='desa')return bukaGotong();pergi('desa','ronda');const my=setInterval(()=>{if(tirai)return;clearInterval(my);if(sceneName==='desa'&&!DLG&&!mode)bukaGotong()},150)};
// rumah terdekat yang bisa dikejar, dipakai petunjuk misi
const rumahDekat=()=>Object.keys(RMH).filter(k=>k!=='kolong'&&k!=='gubuk'&&!S_.rp.includes(k)).sort((a,b)=>RMH[a].p-RMH[b].p)[0];
// Rumah = bangunannya. Ide hias = contoh cara mengisinya. Dua-duanya di jendela yang sama supaya tidak tertukar
function bukaRumah(tab,id){RMP=tab==='beli'&&id||null;BPK=tab==='ide'&&(BP[id]||id==='siap')?id:null;SYI='';RMT=tab=tab||'aku';lembar('Rumah',[['aku','Rumahku'],['beli','Beli rumah'],['ide','Ide hias']],t=>{if(t!==RMT){RMT=t;RMP=BPK=null;SYI=''}return t==='aku'?isiRumahku():t==='beli'?RMP?isiRumahD(RMP):isiRumahL():BPK==='siap'?isiSiap():BPK?isiDenahD(BPK):isiDenahL()},tab)}
AKSI.rumahku=()=>bukaRumah();
function isiRumahku(){const k=S_.rm,M=RMH[k],kl=k==='kolong',L_=punyaR().filter(a=>a!==k),im=S_.imp&&BP[S_.imp],m=im&&majuBP(S_.imp);
 return`<div class="rmd"><div class="gbd">${ic('rm:'+k)}</div><div><h3>${M.n}</h3><p>${kl?M.t:`${zonaR(S_.rl,S_.ex).length} ruangan, isinya ${isiRumah()} dari ${muat()} barang.<br>Suasana ${Math.round(suasanaR())} dari 100.`}</p></div></div>
 ${kl?`<div class="aksi"><button class="kue utama" data-a="rmh|buka|beli">Cari rumah</button></div>`:`<div class="aksi dua"><button class="kue" data-a="rmh|cat">Dinding dan lantai</button><button class="kue utama" data-a="rmh|hias">Hias rumah</button></div>`}
 ${im?`<button class="tmb" data-a="denah" style="background:#dcebff">${ic('ui:denah')}<span><b>Ide hias: ${im.n}</b>${m.c} dari ${m.n} langkah${barMj(m)}</span><i class="pnh">›</i></button>`:''}
 ${kartuX()}${L_.length?judulK('Rumahmu yang lain')+kotakK(L_.map(kartuRm)):''}`}
const kartuRm=k=>{const M=RMH[k],di=S_.rm===k,pn=S_.rp.includes(k);return kartu({g:'rm:'+k,n:M.n,s:di?'Ditempati':pn?'Punya':'',l:(M.a?lbl(M.a.split(',')[0]):'')+lbl('muat '+muat(k,M.rl)),b:pn&&!di?`<button class="pk" data-a="rmh|tempat|${k}">Tempati</button>`:di?`<button class="lps" data-a="rmh|lihat|${k}">Lihat</button>`:`<button class="hrg${uangL()<pajak(M.p)&&S_.lv>=M.lv?' krg':''}" data-a="rmh|lihat|${k}">${S_.lv<M.lv?`${ic('ui:kunci')}Level ${M.lv}`:ic('ui:koin')+rb(pajak(M.p))}</button>`,c:'rmk'+(pn||di||S_.lv>=M.lv?'':' kci')})};
const isiRumahL=()=>`<p class="cil">Ini bangunannya. Perabotmu yang sekarang ikut pindah, dan rumah lama tetap punyamu.</p>${['biasa','adat','sultan'].map(j=>{const L_=Object.keys(RMH).filter(k=>RMH[k].j===j&&!S_.rp.includes(k));return L_.length?judulK(JNSR[j])+kotakK(L_.map(kartuRm)):''}).join('')||`<div class="hasil">${ic('rm:sultan')}<p>Semua rumah sudah kamu punya.</p></div>`}`;
function isiRumahD(k){const M=RMH[k],pn=S_.rp.includes(k),di=S_.rm===k;return`<button class="blk" data-a="rmh|kembali">‹ Semua rumah</button><div class="rmd"><div class="gbd">${ic('rm:'+k)}</div><div><h3>${M.n}</h3>${M.a?`<span class="lbl">${lbl(M.a)}</span>`:''}<p>${M.t}</p></div></div>
  ${pn||di?'':syrU(syaratR(k))}
  <div class="aksi dua">${k==='kolong'?'':`<button class="kue" data-a="rmh|dalam|${k}|0">Lihat dalamnya</button>`}${di?'':pn?`<button class="kue utama" data-a="rmh|tempat|${k}">Tempati</button>`:`<button class="kue utama" data-a="rmh|beli|${k}" ${bisaR(k)?'':'disabled'}>${bisaR(k)?'Beli rumah ini':'Belum cukup'}</button>`}</div>
  ${pn||di?'':`<p class="cil">${kenaPj()?`Harga sudah termasuk pajak 11%. Ada juga pajak rumah tiap bulan, sekarang ${pbbBesok()}% dari harga rumah. `:''}Dinding dan lantainya sudah termasuk. Muat ${muat(k,M.rl)} barang, dan perabotmu yang sekarang ikut pindah.</p>`}
`}
const RF={
 ruangan(){if(S_.ex>=maksX())return;const h=hargaX();if(S_.bahan.kayu<h.kayu||S_.bahan.bata<h.bata||!bayar(h.p,{saldo:1}))return;S_.bahan.kayu-=h.kayu;S_.bahan.bata-=h.bata;S_.ex++;lap.clear();ZNP=zonaR(S_.rl,S_.ex).length-1;simpan();X.naik();xp(20);toast('Ruangan baru sudah jadi! Sekarang pilih dinding dan lantainya.',1);const zb=ZNP;if(sceneName==='home'){cam.manual=1;cam.tx=Math.max(0,Hm.W-VW);if(mode!=='hias'){cam.manual=0;me.walk(Hm.W-240,742,420)}}tutup.f=null;bukaRuang(zb);tutup.f=()=>bukaRumah()},
 buka(t){tutup.f=null;bukaRumah(t)},
 cat(){tutup.f=null;bukaRuang();tutup.f=()=>bukaRumah()},
 hias(){tutup.f=null;tutup();keHias()},
 lihat(k){RMP=k;lembar.segar();$('#isi').scrollTop=0},kembali(){RMP=null;lembar.segar();$('#isi').scrollTop=0},
 beli(k){const M=RMH[k];if(!M||S_.rp.includes(k)||k==='kolong'||!bisaR(k)||!bayar(pajak(M.p),{saldo:1}))return;S_.bahan.kayu-=M.kayu||0;S_.bahan.bata-=M.bata||0;tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();pindahRumah(k);if(M.rl)emit('renov');xp(Math.min(120,30+M.p/40|0));toast(`${M.n} sekarang punya kamu!`,1);masukBaru()},
 tempat(k){if(!S_.rp.includes(k)||S_.rm===k)return;tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();pindahRumah(k);if(RMH[k].rl)crtEmit('renov',1);masukBaru()},
 dalam(k,isi){tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();if(sceneName==='contoh'){Object.assign(ADEGAN.contoh,{rm:k,isi:+isi});return pergi('contoh',{k,isi:+isi})}pergi('contoh',{k,isi:+isi,asal:sceneName})},
 async tpl(k){if(!window.BELI_ASLI||!TPL[k]||S_.tpl[k])return;const ok=await Promise.resolve(BELI_ASLI.beli(k)).catch(()=>false);if(!ok)return toast('Belum jadi dibeli.');S_.tpl[k]=1;simpan();X.menang();toast('Isi lengkap '+RMH[k].n+' sudah jadi punyamu!',1);if(S_.rm===k)return RF.pasang(k);lembar.segar()},
 pasang(k){if(S_.rm!==k||!S_.tpl[k]||!TPL[k])return;tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();pasangTpl(k);X.naik();toast('Rumahnya sudah ditata. Barangmu yang lain ada di gudang.',1);pergi('home')}};
AKSI.rmh=(f,...a)=>RF[f]&&RF[f](...a);
// barang template diberikan sekali; sesudah itu cuma ditata ulang dari barang yang masih dipunya
function pasangTpl(k){const pk=S_.items.filter(i=>i.k==='petik'),A_=[],R_=TPLR[k];for(const i of S_.items)if(i.k!=='petik')S_.inv[i.k]=(S_.inv[i.k]||0)+1;const L_=susunT(k);if(S_.tpl[k]===1){for(const i of L_)S_.inv[i.k]=(S_.inv[i.k]||0)+1;S_.tpl[k]=2}
  S_.ex=Math.max(S_.ex,R_.ex);S_.rz=JSON.parse(JSON.stringify(R_.rz));for(const i in R_.rz){const[d,l]=R_.rz[i];if(d&&!S_.dn.includes(d))S_.dn.push(d);if(l&&!S_.lt.includes(l))S_.lt.push(l)}
  for(const i of L_)if(S_.inv[i.k]>0){S_.inv[i.k]--;A_.push(i)}S_.items=[...A_,...pk];turunin(S_.items);lap.clear();simpan()}
// ---------- isi lengkap tiap rumah: [barang, x, y, dibalik, warna]. y '^' = ditaruh di atas perabot terdekat ----------
// potongan ruangan yang dipakai berulang, x = tepi kiri ruangannya (lebar 560, jendela di x+206)
const RGT={
 dapur:(x,w=0,m='mejamakan',ka=0)=>[['kulkas',x+60,650],['kompor',x+212,648,0,w],['bakcuci',x+392,648,0,w],['lemarigantung',x+452,300,0,w],['karpetkotak',x+285,782,0,4],['kursimakan',x+96,744,0,ka],['kursimakan',x+474,744,1,ka],[m,x+285,770,0,ka],['ricecooker',x+190,'^'],['keranjangbuah',x+285,'^'],['toples',x+378,'^']],
 kamar:(x,w=0,r='ranjangkayu',ka=0)=>[['lemaribaju',x+456,640,0,ka],[r,x+184,676,0,w],['nakas',x+386,700,0,ka],['lampumeja',x+386,'^',0,w%5],['karpetbulu',x+250,778,0,w%5],['bonekajumbo',x+498,764,0,w%5],['lukisan',x+452,236,0,ka]],
 mandi:(x,w=0)=>[['kapstok',x+118,646,0,w],['bakrendam',x+160,682,0,w%4],['kloset',x+366,654,0,w%4],['wastafel',x+484,652,0,w%4],['cerminbulat',x+484,424,0,1],['rakhanduk',x+432,250,0,w],['keset',x+330,744,0,w],['mesincuci',x+486,764,0,w%4],['ember',x+62,770]],
 mandiu:(x,w=0)=>[['bakrendam',x+146,672,0,w%4],['kloset',x+300,712,0,w%4],['keset',x+190,772,0,w],['ember',x+42,760],['pakis',x+206,150]],
 main:(x,w=0)=>[['dingdong',x+76,648,0,w%5],['pengeras',x+196,650,0,w%4],['kaktus',x+196,'^'],['kolambola',x+190,772,0,w%4],['neon',x+446,146,0,w%4],['gitar',x+308,664]]};
const TPL={
 petak:[['rumbai',420,108],['gantungan',250,656],['ranjangkayu',430,668,0,1],['nakas',606,692],['lampumeja',606,'^',0,1],['karpetbulat',380,782,0,1],['kompor',742,648],['bakcuci',922,648],['kulkas',1078,652],['lemarigantung',1090,250],['tikar',900,784],['kursiplastik',748,756],['kursiplastik',1052,756,1,1],['mejakopi',900,764],['termos',858,'^'],['toples',930,'^'],['pancuran',1332,652],['kloset',1476,664],['keset',1424,748,0,2],['ember',1566,716]],
 keluarga:[['palem',262,658],['sofapanjang',476,668,0,2],['permadani',476,786],['mejakopi',476,758],['toples',444,'^'],['kaktus',520,'^'],['lampulengkung',716,656,1],['lukisan',698,220],['jam',698,350],
  ['kursigoyang',898,690],['foto',898,270],['rumbai',960,122],['rakrendah',1130,662],['tvlebar',1106,'^'],['konsol',1200,'^'],['karpetbulat',1130,776,0,4],['bantalduduk',1050,778,0,1],['bantalduduk',1224,778,0,3],['pengeras',1330,656,0,2],['radio',1330,'^'],['pisanghias',1486,662],['kipashias',1400,250],
  ...RGT.dapur(1600,0),...RGT.kamar(2160,0),...RGT.mandiu(2720,3)],
 honai:[['noken',330,350],['balebale',430,664],['tikar',470,784],['bukutumpuk',330,700],['tungku',800,716],['lampit',800,788],['noken',620,350],['noken',980,350,1],['guci',640,658],['guci',960,658],['bangkukayu',800,650],['petromaks',760,'^'],['toples',850,'^'],['balebale',1180,672],['gantungan',1370,660],['gunungan',1240,320],['pakis',800,150],['karpetbulu',1200,780,0,4],['pisanghias',1500,664],
  ...RGT.dapur(1600,3,'mejamakan',1),...RGT.kamar(2160,4,'ranjangkayu',1),...RGT.mandiu(2720,2)],
 kebaya:[['ondel',254,662],['balebale',470,666],['tikar',470,782],['mejakopi',470,764,0,1],['termos',430,'^'],['toples',500,'^'],['rakdinding',704,240],['jam',704,370],['lemaripajang',704,650],['ondel',890,662,1],['foto',890,280],['kursi',1010,672],['mejasudut',1130,668],['telepon',1130,'^'],['kursi',1250,672,1],['karpetbulat',1130,778,0,4],['kipas',1380,662],['monstera',1486,662],['kalender',1490,270],['lampurotan',1376,140],
  ...RGT.dapur(1600,3),...RGT.kamar(2160,4),...RGT.mandiu(2720,2)],
 betang:[['talawang',250,300],['balebale',470,664],['lampit',470,784],['mejakopi',470,764,0,1],['cobek',440,'^'],['guci',700,658],['talawang',700,310],['rak',900,656],['tungku',1130,708],['bangkukayu',946,764,0,1],['bangkukayu',1300,764,0,1],['topeng',900,300],['topeng',1370,300,0,2],['monstera',1370,664],['palem',1490,662],['pakis',1370,150],
  ...RGT.dapur(1600,0,'mejamakan',1),...RGT.kamar(2160,2,'ranjangkayu',1),...RGT.mandiu(2720,2)],
 joglo:[['gong',262,662],['gebyok',470,650],['kursi',400,714],['mejakopi',470,770,0,1],['kursi',560,714,1],['tikar',470,788],['bonsai',470,'^'],['gunungan',700,300],['guci',710,658],['jamkukuk',890,300],['kursigoyang',890,684,0,1],['lemaripajang',1130,650,0,1],['gunungan',1370,300,0,1],['karpetkotak',1130,782,0,4],['mejabelajar',1330,664,0,1],['petromaks',1280,'^'],['bukutumpuk',1370,'^'],['lidah',1500,668],
  ...RGT.dapur(1600,3,'mejamakan',1),...RGT.kamar(2160,2,'ranjangkelambu',1),...RGT.mandiu(2720,0)],
 bali:[['tedung',270,660],['balebale',470,664],['tikar',470,782],['mejakopi',470,764,0,2],['anggrek',470,'^'],['tedung',690,660,1],['topeng',700,300],['kamboja',890,664],['topeng',890,300,0,3],['bangkukayu',1130,664],['bonsai',1130,'^'],['karpetbulu',1130,778],['kamboja',1370,664,1],['guci',1480,662],['pakis',1370,150],
  ...RGT.dapur(1600,1,'mejamakan',2),...RGT.kamar(2160,2,'ranjangkelambu',2),...RGT.mandiu(2720,2)],
 tongkonan:[['alang',290,664],['balebale',480,664],['lampit',480,784],['mejakopi',480,764,0,1],['toples',450,'^'],['cobek',520,'^'],['guci',690,658],['pantoraja',700,290],['pantoraja',890,290],['alang',890,664,1],['tv',1130,664],['mejasudut',1010,662,0,1],['mejasudut',1250,662,0,1],['radio',1010,'^'],['globe',1250,'^'],['karpetbulat',1130,780,0,3],['bantalduduk',1130,780,0,3],['pantoraja',1370,290],['lampu',1370,656],['palem',1490,662],
  ...RGT.dapur(1600,3,'mejamakan',1),...RGT.kamar(2160,1,'ranjangkayu',1),...RGT.mandiu(2720,3)],
 gadang:[['songket',250,300],['sofa',470,664],['karpet',470,782],['mejakopi',470,764,0,1],['carano',470,790],['guci',700,658],['cermin',700,300],['songket',890,300],['orgen',910,662],['lemaripajang',1130,650,0,1],['permadani',1130,784],['kursi',1000,716],['kursi',1260,716,1],['songket',1376,300],['lampulengkung',1376,656],['lidah',1500,668],
  ...RGT.dapur(1600,5,'mejamakan',1),...RGT.kamar(2160,1,'ranjangkelambu',1),...RGT.mandiu(2720,1)],
 sultan:[['pisanghias',290,662],['akuarium',486,660],['guci',650,658],['cermin',650,330],['sofa',420,752,0,0],['permadani',430,792,0,3],
  ['kristal',890,250],['kristal',1110,250],['sofasultan',1000,664],['permadani',1000,792],['mejakopi',1000,766,0,3],['anggrek',960,'^'],['lilin',1040,'^'],['guci',800,658],['guci',1200,658],
  ['piano',1420,660],['gunungan',1322,260],['anggrek',1360,'^',0,1],['rakrendah',1700,662,0,3],['tvlebar',1690,'^'],['sofapanjang',1680,790,0,4],['lampulengkung',1890,656,0,0],['piringhias',1880,300],
  ...RGT.dapur(2000,1,'mejamakan',3).map(a=>a[0]==='kulkas'?['kulkasdua',2090,648]:a[0]==='kompor'?['kompor',2270,648,0,1]:a[0]==='bakcuci'?['bakcuci',2450,648,0,1]:a),...RGT.kamar(2560,1,'ranjangkelambu',3),...RGT.mandi(3120,1),...RGT.main(3680,0)]};
// ruangan tambahan yang sudah termasuk, dan bahan dinding serta lantainya
const TPLR={petak:{ex:1,rz:{0:['catlila','kayu'],1:['ubinhijau','teraso'],2:['ubinputih','ubinmandi']}},
 keluarga:{ex:3,rz:{0:['catkrem','parket'],1:['catmint','parket'],2:['ubinhijau','catur'],3:['catlila','karpetpenuh'],4:['ubinputih','ubinmandi']}},
 honai:{ex:3,rz:{2:['','batualam'],4:['ubinhijau','batualam']}},kebaya:{ex:3,rz:{1:['','peranakan'],2:['kotakpiknik','peranakan'],3:['catmint','kayu'],4:['ubinhijau','ubinmandi']}},
 betang:{ex:3,rz:{2:['','batualam'],3:['tropis',''],4:['ubinhijau','batualam']}},joglo:{ex:3,rz:{1:['kawung',''],2:['papanputih','peranakan'],4:['ubinputih','ubinmandi']}},
 bali:{ex:3,rz:{1:['tropis',''],2:['','batualam'],4:['ubinhijau','batualam']}},tongkonan:{ex:3,rz:{1:['papanputih',''],2:['bata','batualam'],4:['ubinputih','ubinmandi']}},
 gadang:{ex:3,rz:{1:['kembangretro',''],2:['ubinhijau','peranakan'],3:['','karpetpenuh'],4:['ubinpink','ubinmandi']}},
 sultan:{ex:4,rz:{0:['catbiru',''],2:['kawung','parket'],3:['ubinpink','caturpink'],4:['catlila','karpetpenuh'],5:['ubinputih','ubinmandi'],6:['langitanak','rumputan']}}};
for(const k in TPL)TPL[k]=TPL[k].filter(a=>ITEM[a[0]]);
// daftar barangnya jadi benda sungguhan, yang kecil langsung nempel di mejanya
const susunT=k=>susunL(TPL[k],lebarR(RMH[k].rl,TPLR[k].ex));
function susunL(D_,W){const A_=[];for(const[b,x,y,f,v]of D_){const i={k:b,x,y:y==='^'?0:y,...(f?{f:1}:{}),...(v&&ITEM[b].vr?{v:v%ITEM[b].vr.length}:{})};if(y==='^'){const s=A_.filter(s=>ITEM[s.k].pm&&!s.tg&&abs(s.x-x)<=ITEM[s.k].pm[1]+16).pop();if(!s)continue;i.y=s.y+.5;i.tg=ITEM[s.k].pm[0]}else batas(i,W);A_.push(i)}return A_}
// ---------- rumah contoh: bisa dimasuki sebelum dibeli ----------
const KTUR=[['Jangan pegang apa-apa, ya. Nanti disuruh bayar.','Bagus…'],['Boleh tiduran sebentar nggak?','Lantainya bersih banget.'],['Wah! Gemanya enak!','Aku mau yang ini! Yang ini!'],['Kecil. Tapi boleh lah.','Singgasanaku taruh di situ.'],['Catat. Yang ini masuk daftar.','Harganya nego dulu.']];
ADEGAN.contoh={rm:'petak',isi:0,bp:null,asal:'home',get ex(){return this.bp?BP[this.bp].ex:this.isi?TPLR[this.rm].ex:0},get rz(){return this.bp?BP[this.bp].rz||{}:this.isi?TPLR[this.rm].rz:{}},get w(){return lebarR(RMH[this.rm].rl,this.ex)},
 dock(){if(this.bp)return[['ui:denah','Langkahnya',()=>bukaDenah(this.bp)],['ui:hias','Ide lain',()=>bukaRumah('ide')],['ui:balik','Selesai',()=>this.pulang()]];return[['ui:hias',this.isi?'Kosong':'Contoh isi',()=>TPL[this.rm]&&pergi('contoh',{k:this.rm,isi:this.isi?0:1})],['ui:sertif','Harganya',()=>bukaRumah('beli',this.rm)],['ui:rumah','Rumah lain',()=>bukaRumah('beli')],['ui:balik','Selesai',()=>this.pulang()]]},
 pulang(){const k=this.rm;pergi(this.asal==='yard'||this.asal==='desa'?this.asal:'home')},
 masuk(o){if(o){this.rm=RMH[o.k]?o.k:'petak';this.bp=o.bp&&BP[o.bp]?o.bp:null;this.isi=o.isi&&TPL[this.rm]?1:0;if(o.asal&&o.asal!=='contoh')this.asal=o.asal}mode=null;const W=this.w;this.L=this.bp?isiBP(this.bp).map(i=>({...i})):this.isi?susunT(this.rm):[];Object.assign(me,{x:W-150,y:650,z:0,bz:0,dir:-1,hold:null,foam:[],karung:0,s:1,rot:0,eye:'open'});me.walk(W/2+110,752,360);tampil(1,1,0);aiT=9;jeda(1.4).then(()=>{if(sceneName==='contoh'){me.talk(PK(KTUR,sifat()),2.6);me.muka(sifat()>2?'open':'wow',1.6)}})},
 keluar(){me.bz=0;mode=null},batal(){mode=null;tray()},
 step(dt){aiT-=dt;if(aiT<0&&!me.path&&!me.say&&!me.bz){aiT=rnd(5,9);me.walk(clamp(me.x+rnd(-420,420),150,this.w-150),rnd(700,790))}},
 draw(c,dt){const M=RMH[this.rm],u=ruangRL(M.rl,this.rm,this.ex);gambarRuang(c,{rl:M.rl,ex:this.ex,rz:this.rz,W:u.W,km:2-M.rl,rm:this.rm,jd:u.jd,pt:[[u.pt[1][0],'Keluar']],kunci:'contoh',dinding:M.dn,lantai:M.lt,items:this.L||[],aktor:[{y:me.y,bz:me.bz,f:()=>gambarBuntel(c,me)}]},dt);balon(c,me)},
 down(x,y){if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},move:Hm.move,up:Hm.up,
 tap(x,y){aiT=8;const X_=ruangRL(RMH[this.rm].rl,0,this.ex).pt[1][0];if(abs(x-X_)<90&&y>250&&y<660){me.walk(X_,650,380).then(o=>o&&this.pulang());return}const i=kenaItem((this.L||[]).filter(i=>ITEM[i.k].z!=='r'),x,y);if(i){const I=ITEM[i.k];i.gy=.4;if(I.seat)me.walk(i.x+(i.k==='sofa'?-46:0),i.y+16,340).then(o=>{if(!o||sceneName!=='contoh')return;me.y=i.y+1;me.jump(560);me.bz=I.seat;X.lompat();me.muka('happy',1.4)});else{X.klik();me.talk(I.n+'. '+pick(['Bagus, nih.','Mahal nggak?','Aku mau satu.']))}return}if(y>610)me.walk(clamp(x,90,this.w-90),clamp(y,650,800),340)}};
document.head.insertAdjacentHTML('beforeend',`<style>
#lapis .rmk .gbr{height:132px;background:linear-gradient(#cfeaf6 78%,#a9d99c 78%)}#lapis .rmk .gbr canvas{width:122px;height:122px}
.rmd{display:flex;gap:16px;align-items:center;margin-bottom:12px}.gbd{flex:none;width:190px;height:172px;border-radius:22px;background:linear-gradient(#cfeaf6 82%,#a9d99c 82%);display:grid;place-items:center;overflow:hidden}.gbd canvas{width:172px;height:172px}.rmd h3{font-size:28px;line-height:1.05;margin:0 0 6px}.rmd .lbl{justify-content:flex-start}.rmd p{margin:6px 0 0!important;line-height:1.4}
.syr{list-style:none;margin:0 0 4px;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:8px}.syr li{position:relative;display:grid;background:#fbe3e6;border-radius:14px;padding:6px 4px 7px;font-weight:800;line-height:1.1;justify-items:center}.syr li:has(>button){padding:0}.syr li>button{width:100%;display:grid;justify-items:center;gap:1px;padding:7px 4px 8px;border-radius:14px;font-weight:800;line-height:1.1}.syr li.on{box-shadow:inset 0 0 0 3px var(--talas)}.syt{margin:2px 2px 12px!important;font-size:14px;color:var(--soft)}.syd{background:#f0e8fd;border-radius:16px;padding:12px 14px;margin:6px 0 12px;display:grid;gap:8px}.syd>b{font-size:16px}.syd ul{margin:0;padding:0 0 0 18px;display:grid;gap:3px;font-size:15px;line-height:1.35}.syd button{justify-self:start;display:flex;align-items:center;gap:6px;min-height:46px;padding:4px 16px 4px 8px;border-radius:14px;background:var(--kunyit);font-weight:800}.syd button canvas{width:32px;height:32px}.syr li b{font-size:17px}.syr li small{margin:0;font-size:13px;color:var(--soft)}.syr li.ok{background:#dff0d8}.syr li.ok::after{content:"";position:absolute;right:9px;top:7px;width:6px;height:11px;border:solid #2f7d43;border-width:0 3.5px 3.5px 0;transform:rotate(42deg)}.syr canvas{width:30px;height:30px}
#isi .cil{font-size:15px;line-height:1.4;margin:0 0 12px}
.tbr .tb2{grid-template-columns:1fr}.tbr .tb2 button:disabled{background:#f3dfa0}.dts{display:inline-flex!important;gap:3px;align-items:center}.dts i{width:11px;height:11px;border-radius:50%;background:var(--w);box-shadow:inset 0 0 0 1.5px rgba(75,33,54,.18)}.tpl{background:#fff0c2;border-radius:20px;padding:14px 16px;display:grid;gap:12px;margin:4px 0 6px}.tpl b{display:block;font:400 22px/1.1 "Cherry Bomb One",sans-serif;margin-bottom:3px}.tpl span{line-height:1.35}.tb2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tb2 button{min-height:48px;border-radius:14px;background:#fffaf2;font-weight:800;padding:4px 10px;line-height:1.15}.tb2 .on{background:var(--talas);color:#fff}.tb2 button:disabled{background:#f3dfa0;color:#7a5a1e}
@media(max-width:460px){.rmd{flex-direction:column;align-items:stretch;gap:10px}.gbd{width:auto;height:152px}.gbd canvas{width:158px;height:158px}}
</style>`);
