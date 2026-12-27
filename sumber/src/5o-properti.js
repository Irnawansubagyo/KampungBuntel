// ===================================================================
// PROPERTI: memilih, membeli, melihat, dan menempati rumah.
// Beli kosongan pakai koin. Yang tidak mau repot bisa pilih isi lengkap (template),
// yang nanti dijual lewat Play Store: aplikasinya tinggal mengisi window.BELI_ASLI.
// ===================================================================
const muatK=4;
const muat=(rm=S_.rm,rl=S_.rl)=>rm==='kolong'?muatK:MUATR[rl];
// ---------- pindah ----------
// barang dinding dicarikan tempat yang tidak menutupi jendela atau pintu
function cariDinding(i,L_,u,W){const w=ITEM[i.k].w/2,h=ITEM[i.k].h/2,y=i.y,ok=x=>x-w>14&&x+w<W-14&&!u.jd.some(j=>abs(j-x)<w+128&&y+h>140&&y-h<440)&&!u.pt.some(([p])=>abs(p-x)<w+86&&y+h>250)&&!L_.some(b=>ITEM[b.k].z==='w'&&abs(b.x-x)<w+ITEM[b.k].w/2-6&&abs(b.y-y)<h+ITEM[b.k].h/2-6);for(let d=0;d<W;d+=16)for(const x of[i.x-d,i.x+d])if(ok(x))return x;return null}
const petikX=(rl,rm)=>rl?ruangRL(rl,rm).jd[0]||380:592;
function tataUlang(W0){const u=ruangRL(S_.rl,S_.rm),W=u.W,m=muat(),A_=[],G=[],pk=S_.items.find(i=>i.k==='petik');
  const nabrak=(a,b)=>{const A=kotakItem(a),B=kotakItem(b),o=Math.min(A[0]+A[2],B[0]+B[2])-Math.max(A[0],B[0]);return o>Math.min(A[2],B[2])*.45&&abs(a.y-b.y)<70};
  for(const i of S_.items){if(i===pk)continue;const I=ITEM[i.k];i.x=i.x/W0*W;if(I.z==='w'){const x=S_.rm==='kolong'?null:cariDinding(i,A_,u,W);if(x===null){G.push(i);continue}i.x=x}batas(i,W);
    if(A_.length>=m||W<W0&&I.z!=='w'&&A_.some(b=>(ITEM[b.k].z||'')===(I.z||'')&&nabrak(i,b)))G.push(i);else A_.push(i)}
  for(const i of G)S_.inv[i.k]=(S_.inv[i.k]||0)+1;if(pk){pk.x=petikX(S_.rl,S_.rm);pk.y=664;A_.push(pk)}S_.items=A_;return G.length}
let PNDH=null;
function pindahRumah(id){const M=RMH[id];if(!M)return;const a=S_.rm,W0=LBR[S_.rl];S_.rd[a]={dn:S_.dinding,lt:S_.lantai};S_.rm=id;S_.rl=M.rl;
  if(id!=='kolong'){if(!S_.rp.includes(id))S_.rp.push(id);if(!S_.dn.includes(M.dn))S_.dn.push(M.dn);if(!S_.lt.includes(M.lt))S_.lt.push(M.lt)}
  const d=S_.rd[id]||{};S_.dinding=d.dn||M.dn;S_.lantai=d.lt||M.lt;pilih=null;TYL=null;S_.lumpur=[];S_.smp=M.rl?[]:[['daun',.3,770],['kardus',.7,776],['koran',.52,790]].map(([k,x,y])=>({k,x:x*LBR[M.rl]|0,y}));
  const n=tataUlang(W0);PNDH={dari:a,ke:id,n};UBN.clear();lap.clear();simpan()}
const KBARU=[['…ini rumah kita?','Aku boleh masuk? Beneran?'],['Wah. Aku tidurnya di pojok aja, ya.','Bagus banget. Aku takut nginjek lantainya.'],['Ini rumah kita?! Semuanya?!','Aku mau lari dari ujung ke ujung!'],['Lumayan. Kamarku yang paling gede, kan?','Akhirnya. Yang kemarin nggak level.'],['Nah, ini baru kantor.','Bagus. Kamu boleh ikut tinggal di sini.']];
const KKOLONG=[['…nggak apa-apa. Asal sama kamu.','Di sini mirip tempatku dulu.'],['Aku udah biasa kok. Kamu yang belum, ya?','Sungainya bagus. Lihat, deh.'],['Rumah kita sekarang ada sungainya.','Suara motornya kayak musik. Musik jelek.','Nanti kita punya rumah lagi, kan?'],['Kamu jual RUMAHKU?!','Kardus ini punyaku. Kamu di luar.','Turun jabatan, nih.'],['Laporan keuangan. Sekarang.','Perusahaan bangkrut gara-gara kamu.','Aku tetap bos. Bos kolong jembatan.']];
// masuk rumah yang baru ditempati: konfeti kalau naik kelas, keluhan kalau turun
function masukBaru(){const p=PNDH;PNDH=null;pergi('home');if(!p)return;const senang=p.ke!=='kolong';let i=0;const t=setInterval(()=>{if(++i>60)return clearInterval(t);if(sceneName!=='home'||tirai)return;clearInterval(t);jeda(.9).then(()=>{if(sceneName!=='home'||mode)return;
  if(senang){X.naik();for(let k=0;k<26;k++)par({x:me.x+rnd(-260,260),y:me.y-rnd(320,420),vx:rnd(-40,40),vy:rnd(40,150),g:60,l:rnd(1.6,2.6),k:'remah',c:pick(['#ffd23f','#ff8fa8','#8fe4ff','#b9f08a','#7f61c4']),r:rnd(8,14)});me.jump();me.muka('happy',2,{arm:1});me.talk(PK(KBARU,sifat()),2.8)}else{me.muka('open',2.4,{m:'sad'});me.talk(PK(KKOLONG,sifat()),3.2)}
  if(p.n)toast(`${p.n} barang masuk gudang dulu.`)})},60)}
// ---------- jendela pilih rumah ----------
let RMP=null,RMT='';
const jenisR=k=>RMH[k].j||'biasa';
const syaratR=k=>{const M=RMH[k];return[['ui:koin',rb(M.p),uangL()>=M.p,'koin'],...(M.kayu?[['ui:kayu',M.kayu,S_.bahan.kayu>=M.kayu,'kayu']]:[]),...(M.bata?[['ui:bata',M.bata,S_.bahan.bata>=M.bata,'bata']]:[]),['ui:bintang',M.lv,S_.lv>=M.lv,'level']]};
const bisaR=k=>syaratR(k).every(a=>a[2]);
// rumah terdekat yang bisa dikejar, dipakai petunjuk misi
const rumahDekat=()=>Object.keys(RMH).filter(k=>k!=='kolong'&&k!=='gubuk'&&!S_.rp.includes(k)).sort((a,b)=>RMH[a].p-RMH[b].p)[0];
function bukaRumah(tab,id){RMP=id||null;RMT=tab=tab||(punyaR().length>1?'punya':S_.lv>=6?'adat':'biasa');lembar('Pilih rumah',[['adat','Adat'],['biasa','Biasa'],['sultan','Sultan'],['punya','Punyaku']],t=>{if(t!==RMT){RMT=t;RMP=null}return RMP?isiRumahD(RMP):isiRumahL(t)},tab)}
function isiRumahL(t){const L_=t==='punya'?[...(S_.rm==='kolong'?['kolong']:[]),...punyaR()]:Object.keys(RMH).filter(k=>RMH[k].j===t);
  const k_=k=>{const M=RMH[k],di=S_.rm===k,pn=S_.rp.includes(k);return kartu({g:'rm:'+k,n:M.n,s:di?'Ditempati':pn?'Punya':'',l:(M.a?lbl(M.a.split(',')[0]):'')+lbl('muat '+muat(k,M.rl)),b:pn&&!di?`<button class="pk" data-a="rmh|tempat|${k}">Tempati</button>`:di?`<button class="lps" data-a="rmh|lihat|${k}">Lihat</button>`:`<button class="hrg${uangL()<M.p&&S_.lv>=M.lv?' krg':''}" data-a="rmh|lihat|${k}">${S_.lv<M.lv?`${ic('ui:kunci')}Level ${M.lv}`:ic('ui:koin')+rb(M.p)}</button>`,c:'rmk'+(pn||di||S_.lv>=M.lv?'':' kci')})};
  return`<p>${{adat:'Rumah tradisional dari berbagai daerah, lengkap dengan dinding khasnya. Beli kosongan, lalu hias sendiri.',biasa:'Rumah kampung biasa. Paling pas buat mulai.',sultan:'Buat yang uangnya sudah nggak muat di koperasi.',punya:'Rumah yang nggak ditempati tetap punyamu. Bisa ditempati lagi kapan saja.'}[t]}</p>${L_.length?kotakK(L_.map(k_)):`<div class="hasil">${ic('ui:rumah')}<p>Kamu belum punya rumah.</p></div>`}`}
function isiRumahD(k){const M=RMH[k],pn=S_.rp.includes(k),di=S_.rm===k,T_=TPL[k],ps=S_.tpl[k];return`<div class="rmd"><div class="gbd">${ic('rm:'+k)}</div><div><h3>${M.n}</h3>${M.a?`<span class="lbl">${lbl(M.a)}</span>`:''}<p>${M.t}</p></div></div>
  ${pn||di?'':`<ul class="syr">${syaratR(k).map(([i,t,o,n])=>`<li class="${o?'ok':''}">${ic(i)}<b>${t}</b><small>${n}</small></li>`).join('')}</ul>`}
  <div class="aksi dua">${k==='kolong'?'':`<button class="kue" data-a="rmh|dalam|${k}|0">Lihat dalamnya</button>`}${di?'':pn?`<button class="kue utama" data-a="rmh|tempat|${k}">Tempati</button>`:`<button class="kue utama" data-a="rmh|beli|${k}" ${bisaR(k)?'':'disabled'}>${bisaR(k)?'Beli kosongan':'Belum cukup'}</button>`}</div>
  ${pn||di?'':`<p class="cil">Dinding dan lantainya sudah termasuk. Muat ${muat(k,M.rl)} barang, dan perabotmu yang sekarang ikut pindah.${M.kayu?' Kayu dan bata didapat dari gali tanah, bersih-bersih, dan misi.':''}</p>`}
  ${T_?`<div class="tpl"><div><b>Isi lengkap</b><span>Nggak mau pusing menata? ${T_.length} barang sudah disusun, tinggal ditempati.</span></div><div class="tb2"><button data-a="rmh|dalam|${k}|1">Lihat isinya</button>${ps?`<button class="on" data-a="rmh|pasang|${k}" ${di?'':'disabled'}>${di?'Pasang isinya':'Tempati dulu'}</button>`:window.BELI_ASLI?`<button class="on" data-a="rmh|tpl|${k}">${esc(BELI_ASLI.harga(k)||'Beli')}</button>`:'<button disabled>Segera di Play Store</button>'}</div></div>`:''}
  <div class="aksi"><button class="kue" data-a="rmh|kembali">Lihat rumah lain</button></div>`}
const RF={
 buka(t){tutup.f=null;bukaRumah(t)},
 lihat(k){RMP=k;lembar.segar();$('#isi').scrollTop=0},kembali(){RMP=null;lembar.segar();$('#isi').scrollTop=0},
 beli(k){const M=RMH[k];if(!M||S_.rp.includes(k)||k==='kolong'||!bisaR(k)||!bayar(M.p,{saldo:1}))return;S_.bahan.kayu-=M.kayu||0;S_.bahan.bata-=M.bata||0;tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();pindahRumah(k);if(M.rl)emit('renov');xp(Math.min(120,30+M.p/40|0));toast(`${M.n} sekarang punya kamu!`,1);masukBaru()},
 tempat(k){if(!S_.rp.includes(k)||S_.rm===k)return;tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();pindahRumah(k);masukBaru()},
 dalam(k,isi){tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();if(sceneName==='contoh'){Object.assign(ADEGAN.contoh,{rm:k,isi:+isi});return pergi('contoh',{k,isi:+isi})}pergi('contoh',{k,isi:+isi,asal:sceneName})},
 async tpl(k){if(!window.BELI_ASLI||!TPL[k]||S_.tpl[k])return;const ok=await Promise.resolve(BELI_ASLI.beli(k)).catch(()=>false);if(!ok)return toast('Belum jadi dibeli.');S_.tpl[k]=1;simpan();X.menang();toast('Isi lengkap '+RMH[k].n+' sudah jadi punyamu!',1);if(S_.rm===k)return RF.pasang(k);lembar.segar()},
 pasang(k){if(S_.rm!==k||!S_.tpl[k]||!TPL[k])return;tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();pasangTpl(k);X.naik();toast('Rumahnya sudah ditata. Barangmu yang lain ada di gudang.',1);pergi('home')}};
AKSI.rmh=(f,...a)=>RF[f]&&RF[f](...a);
// barang template diberikan sekali; sesudah itu cuma ditata ulang dari barang yang masih dipunya
function pasangTpl(k){const pk=S_.items.filter(i=>i.k==='petik'),A_=[];for(const i of S_.items)if(i.k!=='petik')S_.inv[i.k]=(S_.inv[i.k]||0)+1;if(S_.tpl[k]===1){for(const[b]of TPL[k])S_.inv[b]=(S_.inv[b]||0)+1;S_.tpl[k]=2}
  for(const[b,x,y,f]of TPL[k])if(S_.inv[b]>0){S_.inv[b]--;A_.push({k:b,x,y,...(f?{f:1}:{})})}S_.items=[...A_,...pk];simpan()}
// ---------- isi lengkap tiap rumah: [barang, x, y, dibalik] ----------
const TPL={
 petak:[['tikar',620,768],['meja',620,664],['kursi',490,672],['kursi',752,672,1],['kipas',300,664],['lampu',960,660],['lidah',246,668],['jam',620,170],['foto',620,290],['kerupuk',880,672]],
 keluarga:[['karpet',800,762],['sofa',640,664],['tv',980,660],['meja',800,700],['lampu',470,656],['monstera',330,660],['kulkas',1290,656],['rak',1130,656],['foto',760,250],['jam',900,220],['kalender',650,300],['lidah',1210,664]],
 honai:[['tungku',800,712],['lampit',800,782],['balebale',470,664],['noken',600,350],['noken',1000,350,1],['guci',1120,660],['balebale',1230,672],['kerupuk',650,664],['gantung',800,360],['tikar',360,784]],
 kebaya:[['ondel',640,662],['ondel',960,662,1],['balebale',800,668],['tikar',800,772],['meja',1130,664],['kerupuk',1220,668],['kipas',380,664],['monstera',300,664],['foto',720,290],['kalender',890,290],['lidah',1310,668],['jam',800,190]],
 betang:[['lampit',800,772],['talawang',660,320],['talawang',940,320,1],['balebale',640,664],['balebale',960,664,1],['guci',800,656],['rak',1130,656],['tikar',360,784],['lampu',420,656],['monstera',1250,662],['tungku',1190,780]],
 joglo:[['gebyok',800,652],['gong',470,662],['tikar',800,776],['kursi',650,712],['meja',800,716],['kursi',950,712,1],['guci',1120,660],['lampu',1210,656],['lidah',360,668],['jam',800,300],['kerupuk',1320,668],['guci',560,658]],
 bali:[['tedung',610,660],['tedung',990,660,1],['balebale',800,664],['kamboja',330,664],['kamboja',1280,664,1],['tikar',800,774],['guci',480,662],['guci',1130,662],['gantung',700,320],['gantung',900,320,1],['lampu',1200,656]],
 tongkonan:[['alang',470,664],['alang',1130,664,1],['pantoraja',680,320],['pantoraja',920,320],['balebale',800,664],['lampit',800,774],['guci',620,658],['guci',980,658],['lampu',330,656],['lidah',1300,668],['kerupuk',1220,668]],
 gadang:[['songket',680,300],['songket',920,300],['cermin',800,300],['karpet',800,772],['sofa',800,662],['carano',800,746],['guci',620,658],['guci',980,658],['lampu',420,656],['orgen',1170,660],['monstera',300,664],['lidah',1310,668]],
 sultan:[['kristal',742,250],['kristal',1258,250],['sofasultan',1000,664],['karpet',1000,778],['carano',1000,742],['guci',790,658],['guci',1210,658],['tv',540,660],['akuarium',1470,660],['orgen',360,662],['cermin',742,420],['cermin',1258,420],['gebyok',1690,656],['monstera',660,664],['lampu',1330,656]]};
for(const k in TPL)TPL[k]=TPL[k].filter(a=>ITEM[a[0]]);
// ---------- rumah contoh: bisa dimasuki sebelum dibeli ----------
const KTUR=[['Jangan pegang apa-apa, ya. Nanti disuruh bayar.','Bagus…'],['Boleh tiduran sebentar nggak?','Lantainya bersih banget.'],['Wah! Gemanya enak!','Aku mau yang ini! Yang ini!'],['Kecil. Tapi boleh lah.','Singgasanaku taruh di situ.'],['Catat. Yang ini masuk daftar.','Harganya nego dulu.']];
ADEGAN.contoh={rm:'petak',isi:0,asal:'home',get w(){return LBR[RMH[this.rm].rl]},
 dock(){return[['ui:hias',this.isi?'Kosongan':'Isinya',()=>TPL[this.rm]&&pergi('contoh',{k:this.rm,isi:this.isi?0:1})],['ui:sertif','Harganya',()=>bukaRumah(jenisR(this.rm),this.rm)],['ui:rumah','Lainnya',()=>bukaRumah(jenisR(this.rm))],['ui:balik','Selesai',()=>this.pulang()]]},
 pulang(){const k=this.rm;pergi(this.asal==='yard'||this.asal==='desa'?this.asal:'home')},
 masuk(o){if(o){this.rm=RMH[o.k]?o.k:'petak';this.isi=o.isi&&TPL[this.rm]?1:0;if(o.asal&&o.asal!=='contoh')this.asal=o.asal}mode=null;const W=this.w;this.L=this.isi?TPL[this.rm].map(([k,x,y,f])=>({k,x,y,...(f?{f:1}:{})})):[];Object.assign(me,{x:W-150,y:650,z:0,bz:0,dir:-1,hold:null,foam:[],karung:0,s:1,rot:0,eye:'open'});me.walk(W/2+110,752,360);tampil(1,1,0);aiT=9;jeda(1.4).then(()=>{if(sceneName==='contoh'){me.talk(PK(KTUR,sifat()),2.6);me.muka(sifat()>2?'open':'wow',1.6)}})},
 keluar(){me.bz=0;mode=null},batal(){mode=null;tray()},
 step(dt){aiT-=dt;if(aiT<0&&!me.path&&!me.say&&!me.bz){aiT=rnd(5,9);me.walk(clamp(me.x+rnd(-420,420),150,this.w-150),rnd(700,790))}},
 draw(c,dt){const M=RMH[this.rm],u=ruangRL(M.rl,this.rm);gambarRuang(c,{W:u.W,km:2-M.rl,rm:this.rm,jd:u.jd,pt:[[u.pt[1][0],'Keluar']],kunci:'contoh',dinding:M.dn,lantai:M.lt,items:this.L||[],aktor:[{y:me.y,bz:me.bz,f:()=>gambarBuntel(c,me)}]},dt);balon(c,me)},
 down(x,y){if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},move:Hm.move,up:Hm.up,
 tap(x,y){aiT=8;const X_=ruangRL(RMH[this.rm].rl).pt[1][0];if(abs(x-X_)<90&&y>250&&y<660){me.walk(X_,650,380).then(o=>o&&this.pulang());return}const i=kenaItem((this.L||[]).filter(i=>ITEM[i.k].z!=='r'),x,y);if(i){const I=ITEM[i.k];i.gy=.4;if(I.seat)me.walk(i.x+(i.k==='sofa'?-46:0),i.y+16,340).then(o=>{if(!o||sceneName!=='contoh')return;me.y=i.y+1;me.jump(560);me.bz=I.seat;X.lompat();me.muka('happy',1.4)});else{X.klik();me.talk(I.n+'. '+pick(['Bagus, nih.','Mahal nggak?','Aku mau satu.']))}return}if(y>610)me.walk(clamp(x,90,this.w-90),clamp(y,650,800),340)}};
document.head.insertAdjacentHTML('beforeend',`<style>
#lapis .rmk .gbr{height:132px;background:linear-gradient(#cfeaf6 78%,#a9d99c 78%)}#lapis .rmk .gbr canvas{width:122px;height:122px}
.rmd{display:flex;gap:16px;align-items:center;margin-bottom:12px}.gbd{flex:none;width:190px;height:172px;border-radius:22px;background:linear-gradient(#cfeaf6 82%,#a9d99c 82%);display:grid;place-items:center;overflow:hidden}.gbd canvas{width:172px;height:172px}.rmd h3{font-size:28px;line-height:1.05;margin:0 0 6px}.rmd .lbl{justify-content:flex-start}.rmd p{margin:6px 0 0!important;line-height:1.4}
.syr{list-style:none;margin:0 0 4px;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:8px}.syr li{position:relative;display:grid;justify-items:center;background:#fbe3e6;border-radius:14px;padding:6px 4px 7px;font-weight:800;line-height:1.1}.syr li b{font-size:17px}.syr li small{margin:0;font-size:13px;color:var(--soft)}.syr li.ok{background:#dff0d8}.syr li.ok::after{content:"";position:absolute;right:9px;top:7px;width:6px;height:11px;border:solid #2f7d43;border-width:0 3.5px 3.5px 0;transform:rotate(42deg)}.syr canvas{width:30px;height:30px}
#isi .cil{font-size:15px;line-height:1.4;margin:0 0 12px}
.tpl{background:#fff0c2;border-radius:20px;padding:14px 16px;display:grid;gap:12px;margin:4px 0 6px}.tpl b{display:block;font:400 22px/1.1 "Cherry Bomb One",sans-serif;margin-bottom:3px}.tpl span{line-height:1.35}.tb2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tb2 button{min-height:48px;border-radius:14px;background:#fffaf2;font-weight:800;padding:4px 10px;line-height:1.15}.tb2 .on{background:var(--talas);color:#fff}.tb2 button:disabled{background:#f3dfa0;color:#7a5a1e}
@media(max-width:460px){.rmd{flex-direction:column;align-items:stretch;gap:10px}.gbd{width:auto;height:152px}.gbd canvas{width:158px;height:158px}}
</style>`);
