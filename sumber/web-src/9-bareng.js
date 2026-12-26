// ===================================================================
// MAIN BARENG: kamar pakai kode, lewat server perantara (lihat sambung.js)
// Semua yang datang dari teman dianggap belum tentu benar, jadi dicek dulu.
// ===================================================================
{
const VER=2,MAKS=6,HURUF='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',MATAI=['open','happy','closed','dizzy','wow'];
let kamar=null,crOn=0,tolakT=0,kode='',aku='',T_=new Map(),st='mati',galat='',mulaiT=0,A_={},lomba=null,ajakan=null,nanti=null,kirimT=0,terakhir='',cekT=0,haloLama='',sapaan=new Set(),minta=new Map(),KENAL=new Map();
const angka=(v,a,z,d=0)=>{v=+v;return Number.isFinite(v)?clamp(v,a,z):d};
const teks=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g,'').trim().slice(0,n);
const nyala=()=>st==='nyala';

// ---------- KAMAR ----------
// cr = kamar tetap milik circle, disambungkan sendiri tiap main; selain itu kamar sekali main
async function gabung(k,cr){k=teks(k,16).toUpperCase().replace(/[^A-Z0-9]/g,'');if(!cr&&k.length===10&&CR)return CR.masuk(k);if(!cr&&k.length!==5){galat='Kode kamar 5 huruf, kode circle 10 huruf. Coba cek lagi.';return segar()}
  if(kamar)await keluar(1);if(navigator.onLine===false){if(!cr)galat='Lagi nggak ada internet.';return segar()}
  st='nyambung';kode=cr?'':k;crOn=cr?1:0;galat='';segar();lencana();const ini=kamar={};
  try{const{joinRoom}=await import('__KAMAR__');if(kamar!==ini)return;
    const r=joinRoom({password:(cr?'circle-':'buntel-')+k,maxUsers:MAKS,titip:!!cr,...(window.BARENG_UJI||{})},(cr?'circle-':'kamar-')+k);kamar=r;
    r.onError(e=>{if(kamar!==r)return;if(e.code==='room-full'&&!T_.size){keluar(1);tolakT=T;galat=(cr?'Circle lagi rame, yang online sudah ':'Kamarnya sudah penuh, maksimal ')+MAKS+' orang.';segar()}else if(e.code==='relay-failed'&&!T_.size){galat='Belum bisa menyambung ke server. Aku terus mencoba. Kalau lama, coba ganti jaringan.';segar()}});
    r.onStatus(n=>{if(kamar===r&&n&&galat){galat='';segar()}});
    A_={};for(const n of['halo','gerak','acara','balap','circle','suara']){const a=r.makeAction(n);A_[n]=a;a.onMessage((d,{peerId})=>{if(kamar!==r)return;if(n!=='halo'&&!T_.has(peerId)){if(T-(minta.get(peerId)||-9)>2){minta.set(peerId,T);A_.halo.send({minta:1},{target:peerId})}return}try{TERIMA[n](d,peerId);const t=T_.get(peerId);if(t)t.dengar=T}catch(e){}})}
    r.onPeerJoin(({peerId})=>{if(kamar!==r)return;A_.halo.send(halo(),{target:peerId}).catch(()=>{});A_.gerak.send(posisi(),{target:peerId}).catch(()=>{});if(cr&&S_.circle)A_.circle.send(S_.circle,{target:peerId}).catch(()=>{});SR&&SR.datang(peerId);galat=''});
    if(cr)r.onTitip(d=>{if(kamar===r)CR.terima(d,1)});
    r.onPeerLeave(({peerId})=>{if(kamar===r)pergiDia(peerId)});
    aku=(await r.getSelf()).peerId;if(kamar!==r)return;st='nyala';mulaiT=T;haloLama=JSON.stringify(halo());if(cr)CR.nyambung(r);else X.menang();segar();lencana()}
  catch(e){if(kamar!==ini&&kamar)try{kamar.leave()}catch(_){}kamar=null;st='mati';crOn=0;if(!cr)galat='Belum bisa menyambung. Main bareng butuh alamat https dan internet.';segar();lencana()}}
async function keluar(diam){const r=kamar;if(SR)SR.tutup();kamar=null;st='mati';kode='';crOn=0;galat='';lomba=null;siapRid='';antre=[];tutupAjakan();for(const id of[...T_.keys()])pergiDia(id,1);T_.clear();if(sceneName==='rumahteman')pindah('desa');segar();lencana();if(!diam)toast('Keluar dari kamar.');if(r&&r.leave)await r.leave().catch(()=>{})}
function pergiDia(id,diam){const t=T_.get(id);if(!t)return;T_.delete(id);SR&&SR.pergi(id);if(!diam)toast(t.nama+(crOn?' sudah offline.':' keluar dari kamar.'));if(sceneName==='rumahteman'&&ADEGAN.rumahteman.id===id&&!diam){toast('Pintunya ditutup, '+t.nama+' sudah pergi.');pindah('desa')}
  if(g&&g.bareng){const l=g.L.find(l=>l.id===id);if(l)l.pergi=1}if(lomba){lomba.ikut.delete(id);lomba.tunggu.delete(id);cekMulai()}antre=antre.filter(q=>q.ket!==id);if(ajakan&&ajakan.ket===id)tutupAjakan();segar();lencana()}
const pindah=(n,a)=>{if(!tirai)return pergi(n,a);const i=setInterval(()=>{if(!tirai){clearInterval(i);pergi(n,a)}},50)};

// ---------- KIRIM & TERIMA ----------
const halo=()=>({v:VER,id:S_.id,nama:S_.nama,lv:S_.lv,d:S_.d,wear:S_.wear,items:S_.items.map(i=>({k:i.k,x:Math.round(i.x),y:Math.round(i.y),...(i.f?{f:1}:{}),...(i.off?{off:true}:{})})),dinding:S_.dinding,lantai:S_.lantai,lumpur:S_.lumpur});
const tempatku=()=>sceneName==='home'?'r:'+aku:sceneName==='rumahteman'?'r:'+ADEGAN.rumahteman.id:sceneName==='circle'?'c:'+S_.circle.kode:sceneName;
const posisi=()=>[tempatku(),Math.round(me.x),Math.round(me.y),me.dir,Math.round(me.bz),Math.max(0,MATAI.indexOf(me.eye)),me.hold||''];
const siar=(n,d,ke)=>{if(nyala()&&T_.size)A_[n].send(d,ke?{target:ke}:undefined).catch(()=>{})};
const acara=(...a)=>siar('acara',a);
const dekat=t=>t&&t.tempat===tempatku()&&/^(desa$|[rc]:)/.test(t.tempat);
const TERIMA={
 halo(h,id){if(!h||typeof h!=='object')return;if(h.minta){A_.halo.send(halo(),{target:id});return}const b=bersihkan({...h,jadi:1});let t=T_.get(id);const baru_=!t;if(baru_){if(T_.size>=MAKS-1)return;let s=0;while([...T_.values()].some(q=>q.slot===s))s++;t={id,slot:s,tempat:'',p:new Pet(b.d,{x:-900,id,spd:300,pitch:.8+(id.charCodeAt(0)%7)*.12})};T_.set(id,t)}
  Object.assign(t,{pid:b.id,nama:b.nama,lv:b.lv,d:b.d,wear:b.wear,rumah:{items:b.items,dinding:b.dinding,lantai:b.lantai,lumpur:b.lumpur}});Object.assign(t.p,{d:b.d,wear:b.wear,nama:b.nama});if(KENAL.size>40)KENAL.clear();KENAL.set(id,{d:b.d,wear:b.wear});if(sceneName==='rumahteman'&&ADEGAN.rumahteman.id===id&&me.bz){me.bz=0;me.eye='open'}
  if(baru_){X.naik();toast(b.nama+(crOn?' online!':' masuk kamar!'),1);if(h.v!==VER)toast('Versi game '+b.nama+' beda. Kalian berdua muat ulang dulu, ya.');galat=''}segar();lencana()},
 gerak(m,id){if(!Array.isArray(m))return;const t=T_.get(id),p=t.p,w=teks(m[0],60),x=angka(m[1],0,6000),y=angka(m[2],560,900,740),lama=t.tempat;p.bz=angka(m[4],0,90);p.arah=m[3]<0?-1:1;const h=teks(m[6],24);p.hold=/^(fd|tm):/.test(h)&&(FOOD[h.slice(3)]||TEMUAN[h.slice(3)])?h:null;
  const e=MATAI[angka(m[5],0,4)|0];if(e!=='open'&&p.et<.4){p.eye=e;p.et=1.7}
  if(w!==lama||Math.hypot(x-p.x,y-p.y)>520){t.tempat=w;p.path=null;p.x=x;p.y=y;p.z=p.bz;if(w!==lama&&w==='r:'+aku&&sceneName==='home'){X.tepuk();toast(t.nama+' main ke rumah kamu!');!mode&&me.talk('Eh, ada '+t.nama+'!')}if(w!==lama)segar()}
  else{const q=Math.hypot(x-p.x,y-p.y);if(p.bz){p.x=x;p.y=y;p.path=null}else if(q>3)p.path={x,y,spd:clamp(q/.2,60,760),r(){}};else{p.dir=p.arah}}},
 acara(a,id){if(!Array.isArray(a))return;const t=T_.get(id),p=t.p,n=a[0];t.jatah=Math.min(14,(t.jatah??14)+(T-(t.akhir||0))*9);t.akhir=T;if(t.jatah<1)return;t.jatah--;const ada=dekat(t);
  if(n==='kata'&&ada){const s=teks(a[1],80);if(s)Pet.prototype.talk.call(p,s);return}if(n==='lompat'&&ada){p.jump(angka(a[1],100,700,430));return}
  if(n==='muka'&&ada){p.muka(MATAI[angka(a[1],0,4)|0],angka(a[2],.1,6,1),{mo:angka(a[3],0,1),arm:angka(a[4],0,1),m:['smile','sad','flat'].includes(a[5])?a[5]:'smile'});return}
  if(n==='emot'&&ada){emot(p,a[1]);return}if(n==='makan'&&ada&&FOOD[a[1]]){p.makan={id:a[1],b:0,t:.3,f:null};return}
  if(n==='salam'){const ke=a[1]===aku?me:T_.get(a[1])?.p;if(!ke)return;if(ada)salaman(p,ke);if(ke===me){naik('senang',6);bonus(id,t)}return}
  if(n==='barang'&&a[1]===aku&&Object.prototype.hasOwnProperty.call(ITEM,a[2])){const no=teks(a[3],12);acara('dapat',id,no);if(BRG.has(no))return;BRG.add(no);S_.inv[a[2]]=(S_.inv[a[2]]||0)+1;toast(`${t.nama} ngasih ${ITEM[a[2]].n}! Ada di gudang.`,1);X.menang();emit('mabar');simpan();return}
  if(n==='dapat'&&a[1]===aku){KRM.delete(teks(a[2],12));return}
  if(n==='kado'&&a[1]===aku&&Object.prototype.hasOwnProperty.call(FOOD,a[2])){if(T<(t.kd||0))return;t.kd=T+1.5;const f=FOOD[a[2]];toast(`${t.nama} ngasih ${f.n}!`,1);X.menang();if(!mode&&!me.makan&&S_.st.perut<92&&ada){S_.food[a[2]]=(S_.food[a[2]]||0)+1;kasih(me,a[2],m=>{naik('perut',m.ny);naik('senang',(m.sen||3)+4);me.talk('Makasih, '+t.nama+'!')})}else{S_.food[a[2]]=(S_.food[a[2]]||0)+1;simpan()}}},
 circle(d){if(crOn&&CR)CR.terima(d)},
 suara(d,id){SR&&SR.terima(d,id)},
 balap(b,id){if(!b||typeof b!=='object')return;const t=T_.get(id),rid=teks(b.rid,12);
  if(b.j==='ajak'){if(g&&g.bareng&&!g.beres)return;if(lomba){if(lomba.rid<rid)return;siar('balap',{j:'batal',rid:lomba.rid});lomba=null;if(shBuka==='tunggu')tutup()}antre=antre.filter(q=>q.ket!==id);antre.push({rid,ket:id});tampilAjakan();return}
  if(b.j==='jawab'&&lomba&&lomba.rid===rid){lomba.tunggu.delete(id);b.ya?lomba.ikut.add(id):toast(t.nama+' nggak ikut dulu.');cekMulai();segarTunggu();return}
  if(b.j==='batal'){antre=antre.filter(q=>q.rid!==rid);if(siapRid===rid){siapRid='';toast('Balapannya dibatalkan.')}if(ajakan&&ajakan.rid===rid)tutupAjakan();return}
  if(b.j==='mulai'&&Array.isArray(b.p)&&siapRid===rid){antre=[];tutupAjakan();if(b.p.includes(aku))berangkat(rid,b.p);else{siapRid='';toast('Lintasannya cuma empat, sudah penuh. Kamu nonton dulu, ya.')}return}
  if(!(g&&g.bareng&&g.rid===rid))return;const l=g.L.find(l=>l.id===id);if(!l||l.pergi)return;const B=ADEGAN.balap,Q=ADEGAN.lari;
  if(b.j==='hop'&&!l.fin){const x=angka(b.x,0,AKHIR+300),d=angka(b.d,40,160,80);l.p.rot=0;l.k=angka(b.k,0,99);B.lompat.call(Q,l,clamp(x+d-l.p.x,0,420),angka(b.T,.3,.6,.5))}
  else if(b.j==='jatuh'&&!l.fin){l.p.z=0;B.jatuh.call(Q,l,angka(b.t,.2,1.4,.6))}
  else if(b.j==='finis'&&!l.fin){l.fin=1;l.waktu=angka(b.t,5,600,600);l.p.muka('happy',9,{arm:1});tulis(l.p.x,l.p.y-200,'Finis!')}
  else if(b.j==='sandal'){const k=g.L.find(q=>q.id===b.ke);if(k&&T>(l.sdT||0)){l.sdT=T+1;Q.terbang(l,k)}}
  else if(b.j==='nyerah')l.pergi=1}};
const BRG=new Set(),KRM=new Map(),mainKe=new Set();
function bonus(id,t){if(sapaan.has(id))return;sapaan.add(id);emit('mabar');koin(10,me.x,me.y-150);xp(6);emit('salam')}
const salaman=(a,b)=>{a.muka('happy',1.7,{arm:.7});b.muka('happy',1.7,{arm:.7});a.dir=b.x>a.x?1:-1;b.dir=-a.dir;hati((a.x+b.x)/2,a.y-130,7);X.menang()};
// kejadian si pemain sendiri ikut disiarkan
{const pt=Pet.prototype,k=pt.talk,j=pt.jump,m=pt.muka;let mt=0;
 pt.talk=function(...a){k.apply(this,a);if(this===me&&nyala())acara('kata',teks(a[0],80))};
 pt.jump=function(v){const o=j.call(this,v);if(o&&this===me&&nyala())acara('lompat',Math.round(v||430));return o};
 pt.muka=function(e,s,o={}){m.call(this,e,s,o);if(this===me&&nyala()&&T>mt){mt=T+.18;acara('muka',Math.max(0,MATAI.indexOf(e)),s||1.4,o.mo||0,o.arm||0,o.m||'smile')}}}
const kasihLama=kasih;kasih=function(p,id,f){if(p===me&&nyala())acara('makan',id);return kasihLama(p,id,f)};
const EMOT={dadah:['Dadah','ui:salam'],ketawa:['Ketawa','ui:ngobrol'],joget:['Joget','ui:bola'],hati:['Hati','ui:senang']};
function emot(p,k){if(!EMOT[k])return;const tk=Pet.prototype,jp=(v)=>{if(p.z<=p.bz+1){p.vz=v;p.sv=-3}},mk=(...a)=>{const s=p===me;p.eye=a[0];p.et=a[1];p.arm=a[2]||0;p.mo=a[3]||0;p.mouth='smile'};
  if(k==='dadah'){mk('happy',2,1);suara(p.pitch,3)}if(k==='ketawa'){mk('happy',2,0,.9);for(let i=0;i<5;i++)jeda(i*.22).then(()=>{jp(190);nada(rnd(500,700)*p.pitch,.09,'triangle',.16,-120)})}
  if(k==='joget')for(let i=0;i<9;i++)jeda(i*.24).then(()=>{mk('happy',.6,i%2);jp(230);p.dir*=-1;nada([523,659,784,659][i%4],.12,'square',.05);par({x:p.x+rnd(-50,50),y:p.y-200,vy:-90,vx:rnd(-40,40),l:.9,k:'bintang',c:pick(['#ffd23f','#ff8fa8','#8fe4ff']),r:11})});if(k==='hati'){mk('happy',1.6,.6);hati(p.x,p.y-190,8);nada(660,.2,'sine',.2,200)}}

// ---------- TAMPILAN ----------
document.head.insertAdjacentHTML('beforeend',`<style>
#brg{grid-column:3;grid-row:2;justify-self:end;display:flex;gap:8px}#hud #quest{grid-column:1/3}
#brg button{height:44px;padding:0 12px 0 6px;display:flex;align-items:center;gap:5px;font-size:15px}#brg canvas{width:32px;height:32px}
@media(max-width:620px){#hud #stats{grid-row:2}#brg{grid-column:1/-1;grid-row:3}#hud #quest{grid-column:1/-1;grid-row:3;max-width:calc(100% - 64px)}#hud.tm #quest{max-width:calc(100% - 116px)}#brg #tbareng span{display:none}#brg button{padding:0 7px}}
@media(max-height:480px) and (orientation:landscape){#hud #quest{grid-column:2}#brg{grid-column:3/5;grid-row:2}}
#ajakan{position:fixed;left:50%;top:calc(84px + var(--sat));transform:translateX(-50%);width:min(92%,400px);padding:14px 16px 18px;background:var(--kunyit);text-align:center;z-index:5}
#ajakan b{display:block;font-size:18px;margin-bottom:12px}#ajakan button{min-height:46px;padding:4px 24px;margin:0 5px;background:var(--santan)}
#sandal{position:fixed;right:calc(16px + var(--sar));bottom:calc(26px + var(--sab));width:104px;height:104px;border-radius:50%;display:grid;place-items:center;align-content:center;font-size:14px;line-height:1.1;touch-action:manipulation;z-index:4}#sandal canvas{width:56px;height:56px}#sandal:not(:disabled){background:var(--kunyit)}
.kdk{font:400 46px/1.1 "Mochiy Pop One",sans-serif;letter-spacing:6px;text-align:center;background:var(--kunyit);border-radius:18px;padding:14px 8px 16px 14px;user-select:text;-webkit-user-select:text}
.masuk{display:flex;gap:10px;margin:0 0 16px}.masuk input,#kata{flex:1;height:48px;border-radius:14px;border:3px solid var(--muda);background:#fff;padding:0 14px;font-weight:800;font-size:17px;user-select:text;-webkit-user-select:text}#kd{text-transform:uppercase;letter-spacing:3px}.masuk button{padding:0 20px;height:48px;flex:none}
.tmn{display:flex;align-items:center;gap:10px;background:#ffe9ec;border-radius:16px;padding:8px 12px;margin-bottom:10px;flex-wrap:wrap}.tmn canvas{width:58px;height:58px}.tmn span{flex:1 1 110px}.tmn b{display:block}.tmn button{min-height:44px;padding:4px 14px;border-radius:13px;background:var(--talas);color:#fff;font-weight:800}
.glt{background:var(--ink);color:var(--santan);border-radius:14px;padding:10px 14px;font-weight:800}
#fkata{display:flex;gap:8px;flex:1 1 220px}#fkata button{flex:none;height:48px;padding:0 16px;border-radius:14px;background:var(--kunyit);font-weight:800}
</style>`);
$('#hud').insertAdjacentHTML('beforeend',`<div id="brg"><button id="tobrol" class="kue" hidden aria-label="Ngobrol">${ic('ui:ngobrol')}</button><button id="tbareng" class="kue" aria-label="Main bareng">${ic('ui:bareng')}<span>Bareng</span><b id="jml"></b></button></div>`);
document.body.insertAdjacentHTML('beforeend',`<div id="ajakan" class="kue" role="alertdialog" hidden><b></b><button class="kue" data-j="1">Ikut!</button><button class="kue" data-j="0">Nanti</button></div><button id="sandal" class="kue" hidden disabled>${ic('tm:sandal')}<span>Lempar</span></button>`);
$('#tbareng').onclick=()=>{audio();X.klik();if(mode!=='rt')buka()};$('#tobrol').onclick=()=>{audio();X.klik();if(!mode)trayObrol()};
$('#ajakan').onclick=e=>{const b=e.target.closest('button');if(!b||!ajakan)return;audio();X.klik();const{rid,ket}=ajakan,ya=b.dataset.j==='1';siar('balap',{j:'jawab',rid,ya},ket);if(ya){siapRid=rid;antre=[ajakan];toast('Siap-siap! Nunggu yang lain.');setTimeout(()=>{if(siapRid===rid)siapRid=''},30000)}tutupAjakan()};
function lencana(){const n=T_.size;$('#jml').textContent=nyala()?n+1:st==='nyambung'?'…':'';$('#tobrol').hidden=!(nyala()&&n);$('#hud').classList.toggle('tm',!!(nyala()&&n));lukis($('#brg'))}
let shBuka='';const segar=()=>{if(!$('#lapis').hidden&&shBuka==='bareng')lembar.segar()};
const lembarLama=lembar;lembar=function(...a){shBuka='';return lembarLama(...a)};
const diMana=t=>T-(t.dengar||0)>6?'Lagi bengong, layarnya mati':t.tempat==='desa'?'Lagi di kampung':t.tempat==='r:'+t.id?'Lagi di rumahnya':t.tempat==='r:'+aku?'Lagi di rumah kamu':t.tempat.startsWith('r:')?'Lagi main ke rumah teman':t.tempat==='yard'?'Lagi di halaman':t.tempat.startsWith('c:')?'Lagi di rumah bareng':t.tempat==='pancing'?'Lagi mancing':t.tempat==='lari'?'Lagi balap bareng':/krupuk|balap/.test(t.tempat)?'Lagi lomba':'Lagi jalan-jalan';
const tautan=()=>self===top&&/^https?:$/.test(location.protocol)?location.origin+location.pathname+'#kamar-'+kode:'';
const barisT=t=>`<div class="tmn">${ic('pt:'+t.id)}<span><b>${esc(t.nama)}</b>Level ${t.lv}. ${diMana(t)}</span>${SR?SR.tombol(t):''}<button data-a="br|rumah|${t.id}">Ke rumahnya</button></div>`;
const formKode=`<p style="margin-top:14px">Sudah dikasih kode?</p><form class="masuk" id="fm"><input id="kd" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Kode kamar atau circle" placeholder="Kode"><button class="kue">Masuk</button></form>`;
function buka(){lembar('Main bareng',null,()=>{const gl=galat?`<p class="glt">${esc(galat)}</p>`:'',L_=[...T_.values()],C_=S_.circle;
  const kartu=C_?`<div class="kotak">${ic('ui:circle')}<span><b>Circle ${esc(C_.nama[0]||'…')}</b>${crOn&&nyala()?(L_.length?L_.length+1+' orang online.':'Tersambung. Belum ada yang lain online.'):crOn?'Lagi menyambung…':'Lagi nggak tersambung.'}</span></div><div class="aksi" style="padding-top:0">${crOn?`<button class="kue" data-a="cr|bagi">${navigator.share?'Ajak anggota':'Salin ajakan circle'}</button>`:'<button class="kue utama" data-a="cr|sambung">Masuk circle</button>'}<button class="kue" data-a="cr|buka">Rumah bareng</button></div>`:CR?`<div class="kotak">${ic('ui:circle')}<span><b>Bikin circle</b>Punya rumah bareng yang tetap ada, dan nyambung sendiri tiap kalian main.</span></div><div class="aksi" style="padding-top:0"><button class="kue utama" data-a="cr|baru">Bikin circle</button></div>`:'';
  if(st==='mati')return kartu+gl+`<h3 class="bbj">Kamar sekali main</h3><p>Buat main sama siapa saja tanpa bikin circle. Muat ${MAKS} orang.</p><div class="aksi" style="padding-top:0"><button class="kue ${CR&&!C_?'':'utama'}" data-a="br|bikin">Bikin kamar</button></div>${formKode}<p style="font-size:15px">Bagikan kode cuma ke orang yang kamu kenal, karena siapa pun yang punya kodenya bisa masuk.</p>`;
  const orang=L_.map(barisT).join('')||(st==='nyala'&&!galat&&!crOn?`<p>${T-mulaiT>25?'Belum ketemu siapa-siapa. Pastikan kodenya sama dan game teman kamu lagi terbuka.':'Nunggu teman masuk. Biasanya butuh beberapa detik.'}</p>`:''),balap=`<button class="kue utama" data-a="br|ajak" ${L_.length?'':'disabled'}>Ajak balap karung</button>`,sr=SR?SR.kartu():'';
  if(crOn)return kartu+gl+sr+orang+(L_.length?`<div class="aksi">${balap}</div>`:'')+formKode+`<div class="aksi"><button class="kue" data-a="br|keluar">Putus sambungan</button></div>`;
  return`<div class="kdk">${kode}</div><div class="aksi"><button class="kue" data-a="br|bagi">${navigator.share?'Bagikan':'Salin ajakan'}</button>${balap}</div>${gl}${st==='nyambung'?'<p>Lagi menyambung…</p>':''}${sr}${orang}<div class="aksi"><button class="kue" data-a="br|keluar">Keluar kamar</button></div>`});shBuka='bareng'}
$('#isi').addEventListener('submit',e=>{if(e.target.id!=='fm')return;e.preventDefault();audio();X.klik();const v=$('#kd').value;$('#kd').blur();gabung(v)});
const salin=t=>{const ok=()=>toast('Ajakan tersalin. Tempel ke chat teman kamu.'),gagal=()=>toast('Kodenya: '+kode);navigator.clipboard?navigator.clipboard.writeText(t).then(ok,gagal):gagal()};
const BF={bikin(){CR&&CR.cegah();let k='';const r=crypto.getRandomValues(new Uint8Array(5));for(const v of r)k+=HURUF[v%HURUF.length];gabung(k)},
 bagi(){const u=tautan(),t=`Main Kampung Buntel bareng aku! Kode kamar: ${kode}`;if(navigator.share)navigator.share({title:'Kampung Buntel',text:t,...(u?{url:u}:{})}).catch(e=>{if(e.name!=='AbortError')salin(t+(u?'\n'+u:''))});else salin(t+(u?'\n'+u:''))},
 keluar(){tutup();if(crOn&&CR)CR.cegah();keluar()},rumah(id){tutup();kunjung(id)},ajak(){tutup.f=null;tutup();ajak()},gas(){if(lomba&&lomba.ikut.size>1)mulaiBalap()},urung(){if(lomba)siar('balap',{j:'batal',rid:lomba.rid});lomba=null;tutup.f=null;tutup()}};
AKSI.br=(f,...a)=>BF[f]&&BF[f](...a);
function kunjung(id){const t=T_.get(id);if(!t)return;if(mode&&mode!=='makan')scene.batal&&scene.batal();pindah('rumahteman',id)}
// ngobrol & ketuk teman
function trayObrol(){tray(`<div class="jdl"><b>Ngobrol</b>Teman di tempat yang sama bisa lihat.</div><div style="flex:1;display:flex;gap:8px;flex-wrap:wrap;grid-column:1/-1;grid-row:2;align-items:center"><form id="fkata"><input id="kata" maxlength="60" autocomplete="off" aria-label="Pesan" placeholder="Tulis pesan"><button>Kirim</button></form><div class="baris" style="flex:0 1 auto">${Object.entries(EMOT).map(([k,v])=>`<button class="ub" style="width:64px" data-br="emot|${k}">${ic(v[1])}${v[0]}</button>`).join('')}</div></div>`)}
$('#tray').addEventListener('submit',e=>{if(e.target.id!=='fkata')return;e.preventDefault();const i=$('#kata'),t=teks(i.value,60);i.value='';if(t)me.talk(t,2+t.length*.07)});
let pilihT=null;
$('#tray').addEventListener('click',e=>{const b=e.target.closest('[data-br]');if(!b)return;const[f,a]=b.dataset.br.split('|'),t=T_.get(pilihT);X.klik();
  if(f==='emot'){me.stop();emot(me,a);acara('emot',a);return}if(!t){tray();return}
  if(f==='salam'){tray();me.walk(t.p.x+(me.x<t.p.x?-128:128),t.p.y+2,360).then(ok=>{if(!ok||!dekat(t))return;salaman(me,t.p);acara('salam',t.id);naik('senang',6);bonus(t.id,t)})}
  if(f==='brg'&&S_.inv[a]>0){S_.inv[a]--;simpan();const no=Math.random().toString(36).slice(2,10);KRM.set(no,a);acara('barang',t.id,a,no);emit('mabar');hati(t.p.x,t.p.y-190,5);toast(ITEM[a].n+' dikirim ke '+t.nama+'.');xp(4);tray();setTimeout(()=>{if(KRM.delete(no)){S_.inv[a]=(S_.inv[a]||0)+1;simpan();toast('Kiriman nggak sampai. '+ITEM[a].n+' balik ke gudang kamu.')}},9000)}
  if(f==='kado')trayKado(t);if(f==='beri'&&S_.food[a]>0){S_.food[a]--;simpan();acara('kado',t.id,a);emit('mabar');t.p.makan={id:a,b:0,t:.4,f:null};hati(t.p.x,t.p.y-190,5);xp(4);tray()}
  if(f==='rumah'){tray();kunjung(t.id)}if(f==='balap'){tray();ajak()}});
function trayKado(t){const L_=Object.keys(FOOD).filter(k=>S_.food[k]>0),I_=Object.keys(S_.inv).filter(k=>S_.inv[k]>0&&ITEM[k]);tray(`<div class="jdl"><b>Kasih kado</b>Makanan atau perabot buat ${esc(t.nama)}</div><div class="baris">${I_.map(k=>`<button class="ub" data-br="brg|${k}">${ic('it:'+k)}${ITEM[k].n.split(' ')[0]}<em>${S_.inv[k]}</em></button>`).join('')}${L_.map(k=>`<button class="ub" data-br="beri|${k}">${ic('fd:'+k)}${FOOD[k].n}<em>${S_.food[k]}</em></button>`).join('')||(I_.length?'':'<p style="margin:8px">Kamu nggak bawa apa-apa.</p>')}</div>`)}

// ---------- RUMAH TEMAN ----------
ADEGAN.rumahteman={w:1600,id:null,
 t(){return T_.get(this.id)},
 dock:()=>[['ui:ngobrol','Ngobrol',trayObrol],['ui:perut','Makan',trayMakan],['ui:bareng','Kamar',buka],['ui:kampung','Pulang',()=>pergi('desa','t'+(ADEGAN.rumahteman.t()?.slot??0))]],
 masuk(id){this.id=id;const t=this.t();mode=null;Object.assign(me,{x:1450,y:650,z:0,bz:0,dir:-1,hold:null,foam:[],karung:0,s:1,rot:0,eye:'open'});me.walk(980,756,330);tampil(1,1,0);aiT=9;if(!t){jeda(.1).then(()=>pindah('desa'));return}if(!mainKe.has(id)){mainKe.add(id);emit('mabar')}toast('Rumah '+t.nama+(t.tempat==='r:'+id?'':'. Orangnya lagi nggak di rumah.'))},
 keluar(){me.bz=0;mode=null},batal(){mode=null;me.lx=me.ly=0;tray()},
 step(){me.dirt=clamp((45-S_.st.bersih)/60,0,.6)},
 draw(c,dt){const t=this.t(),sk=SEKITAR('r:'+this.id),h=t?t.rumah:{items:[],dinding:'anyam',lantai:'tegel',lumpur:[]};gambarRuang(c,{W:1600,jd:Hm.jd,pt:[[1470,'Keluar']],kunci:'tamu',...h,aktor:[{y:me.y,bz:me.bz,f:()=>gambarBuntel(c,me)},...sk.map(p=>({y:p.y,bz:p.bz,f:()=>drawPet(c,p)}))]},dt);for(const p of sk){label(c,p);balon(c,p)}balon(c,me)},
 down(x,y){if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},move:Hm.move,up:Hm.up,
 tap(x,y){if(mode&&mode!=='makan')return;const t=this.t();if(!t)return;const p=SEKITAR('r:'+this.id).find(p=>p.kena(x,y));if(p)return BR.ketuk(p);if(abs(x-1470)<80&&y<660&&y>250){me.walk(1470,650,360).then(o=>o&&pergi('desa','t'+t.slot));return}
  const i=kenaItem(t.rumah.items.filter(i=>ITEM[i.k].z!=='r'),x,y);if(i){const I=ITEM[i.k];i.gy=.4;if(I.seat)me.walk(i.x+(i.k==='sofa'?(SEKITAR('r:'+this.id).some(q=>q.bz&&q.x<i.x)?46:-46):0),i.y+16,330).then(o=>{if(!o||sceneName!=='rumahteman')return;me.y=i.y+1;me.jump(560);me.bz=I.seat;X.lompat();me.muka('happy',1.4)});else{X.klik();me.talk(NILAI[i.k]||pick(['Bagus, nih.','Beli di mana?','Aku mau satu.']))}return}
  if(y>610)me.walk(clamp(x,90,1510),clamp(y,650,815),320)}};

// ---------- BALAP BARENG ----------
let siapRid='',antre=[];
function tampilAjakan(){if(ajakan)return;const q=antre[0],t=q&&T_.get(q.ket);if(!t){antre.shift();return antre.length?tampilAjakan():0}ajakan=q;X.ting();$('#ajakan b').textContent=t.nama+' ngajak balap karung!';$('#ajakan').hidden=false;q.h=setTimeout(()=>{if(ajakan===q)tutupAjakan()},21000)}
const tutupAjakan=()=>{if(ajakan){clearTimeout(ajakan.h);antre=antre.filter(q=>q!==ajakan)}ajakan=null;$('#ajakan').hidden=true;if(antre.length)tampilAjakan()};
function ajak(){if(!T_.size)return toast('Belum ada teman di kamar.');if(lomba||ajakan||siapRid)return toast('Masih ada ajakan yang belum selesai.');const rid=Math.random().toString(36).slice(2,10);lomba={rid,ikut:new Set([aku]),tunggu:new Set(T_.keys()),t:T};siar('balap',{j:'ajak',rid});tunggu()}
const tunggu=()=>{lembar('Balap karung bareng',null,()=>lomba?`<p>Ajakan terkirim. Balapan mulai begitu semua menjawab.</p>${[aku,...T_.keys()].map(id=>{const t=T_.get(id);return`<div class="tmn">${ic('pt:'+id)}<span><b>${esc(t?t.nama:S_.nama)}</b>${lomba.ikut.has(id)?'Siap!':lomba.tunggu.has(id)?'Belum jawab…':'Nggak ikut'}</span></div>`}).join('')}<div class="aksi"><button class="kue" data-a="br|urung">Batal</button><button class="kue utama" data-a="br|gas" ${lomba.ikut.size>1?'':'disabled'}>Mulai sekarang</button></div>`:'');shBuka='tunggu';tutup.f=()=>{if(lomba)BF.urung()}};
const segarTunggu=()=>{if(lomba&&shBuka==='tunggu'&&!$('#lapis').hidden)lembar.segar()};
function cekMulai(){if(!lomba)return;if(!lomba.tunggu.size){if(lomba.ikut.size>1)mulaiBalap();else{lomba=null;tutup.f=null;if(shBuka==='tunggu')tutup();toast('Belum ada yang mau balap.')}}}
function mulaiBalap(){const{rid,ikut}=lomba,p=[...ikut].slice(0,4);lomba=null;siar('balap',{j:'mulai',rid,p});berangkat(rid,p)}
function berangkat(rid,p){siapRid='';tutup.f=null;if(!$('#lapis').hidden)tutup();if(mode&&scene.batal&&mode!=='rt'&&mode!=='lomba')scene.batal();pindah('lari',{rid,p:p.map(i=>teks(i,60))})}
const BL=ADEGAN.balap,tbl=$('#sandal');const tSandal=()=>{tbl.disabled=!g||!g.sd;tbl.querySelector('span').textContent=g&&g.sd?'Lempar '+g.sd:'Lempar'};
ADEGAN.lari={...BL,
 masuk({rid,p}){siapkan({x:170,karung:1,s:.98});const y=[[],[800],[715,810],[700,765,835],[690,745,800,858]][Math.min(4,p.length)];
  g={bareng:1,rid,on:0,w:0,t:0,k:0,sd:0,sn:[],ay:{go:null,kb:0,t:0},L:[]};p.slice(0,4).forEach((id,i)=>{const t=T_.get(id),me_=id===aku;if(!me_&&!t)return;const q=me_?me:new Pet(t.d,{wear:t.wear,nama:t.nama,s:.98,pitch:t.p.pitch});Object.assign(q,{x:170,y:y[i],karung:1,dir:1});g.L.push({p:q,id,aku:me_,nama:me_?S_.nama:t.nama,st:0,t:0,d:0,T:.5,x0:170})});
  tbl.hidden=false;tSandal();lukis(tbl);hitung()},
 keluar(){if(g&&!g.beres)siar('balap',{j:'nyerah',rid:g.rid});g=null;mode=null;me.karung=0;me.s=1;me.rot=0;tbl.hidden=true},
 lompat(l,d,t){BL.lompat.call(this,l,d,t);if(l.aku&&!l.fin)siar('balap',{j:'hop',rid:g.rid,x:Math.round(l.x0),d:Math.round(d),T:+t.toFixed(3),k:g.k})},
 jatuh(l,t){l.p.z=0;BL.jatuh.call(this,l,t);if(l.aku)siar('balap',{j:'jatuh',rid:g.rid,t})},
 pas(l){BL.pas.call(this,l);if(g.k%6===0&&g.sd<2){g.sd++;tSandal();X.pop();tulis(l.p.x,l.p.y-260,'Dapat sandal!','#8fe4ff')}},
 terbang(a,b){g.sn.push({a,b,t:0});nada(700,.3,'sine',.15,-300)},
 lempar(){const l=g&&g.L.find(l=>l.aku);if(!l||!g.on||!g.sd||l.fin||l.st===2)return;const L_=g.L.filter(q=>!q.aku&&!q.fin&&!q.pergi),dp=L_.filter(q=>q.p.x>=l.p.x).sort((a,b)=>a.p.x-b.p.x)[0],b=dp||L_.sort((a,b)=>b.p.x-a.p.x)[0];if(!b)return tulis(l.p.x,l.p.y-210,'Nggak ada sasaran');g.sd--;tSandal();siar('balap',{j:'sandal',rid:g.rid,ke:b.id});this.terbang(l,b)},
 step(dt){if(!g)return;if(g.on)g.t+=dt;const ini=g.L.find(l=>l.aku);if(!ini)return;
  for(const l of g.L){if(!l.aku){l.p.step(dt);const t=T_.get(l.id);if(!l.fin&&g.on&&T-(t&&t.dengar||0)>8)l.pergi=1}this.gerakan(l,dt);if(l.aku&&!l.fin&&l.p.x>=AKHIR){l.fin=1;l.waktu=g.t;siar('balap',{j:'finis',rid:g.rid,t:+g.t.toFixed(2)});l.p.muka('happy',9,{arm:1});bintang(l.p.x,l.p.y-130,30);X.naik()}}
  g.sn=g.sn.filter(s=>{s.t+=dt/.6;if(s.t<1)return 1;const b=s.b;X.tepuk();debu(b.p.x,b.p.y-90,6,'#fff');if(b.aku&&b.st!==2&&!b.fin&&T>(b.kebal||0)){b.kebal=T+3.2;g.k=0;b.cpt=b.pas=0;this.jatuh(b,.95);tulis(b.p.x,b.p.y-250,'Kena sandal '+s.a.nama+'!','#ff8fa8')}return 0});
  const L_=g.L.filter(l=>!l.pergi||l.fin);if(!g.batas&&g.L.some(l=>l.fin))g.batas=g.t+16;if(!g.beres&&g.on&&(L_.every(l=>l.fin)||g.batas&&g.t>g.batas)){g.beres=1;tbl.hidden=true;jeda(1.7).then(()=>this.hasil())}},
 hasil(){const L_=[...g.L].sort((a,b)=>(a.fin?0:a.pergi?2:1)-(b.fin?0:b.pergi?2:1)||(a.fin&&b.fin?a.waktu-b.waktu:b.p.x-a.p.x)),j=L_.findIndex(l=>l.aku)+1,n=Math.round((L_.length>1?[0,60,36,22,12][j]:15)*(riang()?1.5:1)*(soreH()?1.5:1)),win=j===1&&L_.length>1;
  naik('perut',-7);naik('bersih',-9);naik('senang',14);emit('lomba');if(L_.length>1)emit('mabar');if(win){emit('juara');emit('juara_balap');X.menang()}else X.kalah();S_.koin+=n;xp(win?24:12);simpan();const baris=L_.map((l,i)=>`<div class="tmn" ${l.aku?'style="background:var(--kunyit)"':''}><b style="font-size:24px;width:26px">${i+1}</b>${ic('pt:'+l.id)}<span><b>${esc(l.nama)}</b>${l.fin?l.waktu.toFixed(1).replace('.',',')+' detik':l.pergi?'Keluar':'Belum finis'}</span></div>`).join('');
  tutup.f=()=>pergi('desa','lapangan');lembar(win?'Juara 1!':'Juara '+j,null,()=>`${baris}<p style="text-align:center;font-weight:800">+${n} koin buat kamu</p><div class="aksi"><button class="kue" data-a="tutup">Kampung</button><button class="kue utama" data-a="br|lagi">Balap lagi</button></div>`)},
 draw(c,dt){if(!g)return;BL.draw.call(this,c,dt);for(const l of g.L)label(c,{nama:l.nama,x:l.p.x,y:l.p.y-4});for(const s of g.sn){const u=s.t,x=lerp(s.a.p.x,s.b.p.x,u),y=lerp(s.a.p.y-110,s.b.p.y-100,u)-sin(u*PI)*130;c.save();c.translate(x,y);c.rotate(u*14);ikon(c,'tm:sandal',66);c.restore()}}
};
BF.lagi=()=>{tutup.f=null;tutup();pergi('desa','lapangan');setTimeout(()=>{if(!lomba&&!ajakan)ajak()},900)};
tbl.addEventListener('pointerdown',e=>{e.preventDefault();audio();ADEGAN.lari.lempar()});
addEventListener('keydown',e=>{if(sceneName==='lari'&&(e.key==='s'||e.key==='S')&&!e.repeat)ADEGAN.lari.lempar()});

// ---------- SAMBUNGAN KE GAME ----------
BR={get cr(){return crOn&&nyala()},get kamar(){return kamar},siar,teks,trayObrol,emot,salin,bukaSegar:segar,get tolakT(){return tolakT},get shBuka(){return shBuka},set shBuka(v){shBuka=v},get self(){return aku},get teman(){return T_},get status(){return st},get kode(){return kode},gabung,keluar,buka,ajak,
 sekitar(w){if(w==='rumahku')w='r:'+aku;return[...T_.values()].filter(t=>t.tempat===w).map(t=>t.p)},
 slot(i){return[...T_.values()].find(t=>t.slot===i)||null},
 potret(c,id){const t=id===aku?null:KENAL.get(id);drawPet(c,mini(t||{d:S_.d,wear:S_.wear},{noSh:1}))},
 pintu(i){const t=this.slot(i);t?pergi('rumahteman',t.id):buka()},
 ketuk(p){const t=[...T_.values()].find(t=>t.p===p);if(!t)return;pilihT=t.id;X.klik();tray(`<div class="jdl"><b>${esc(t.nama)}</b>Level ${t.lv}</div><div class="baris" style="justify-content:safe center"><button class="ub" data-br="salam">${ic('ui:salam')}Salaman</button><button class="ub" data-br="kado">${ic('ui:kado')}Kasih</button><button class="ub" data-br="balap">${ic('ui:balap')}Balap</button>${tempatku()==='r:'+t.id?'':`<button class="ub" data-br="rumah">${ic('ui:rumah')}Rumahnya</button>`}</div>`)},
 step(dt){for(const t of T_.values()){t.p.step(dt);if(T-(t.dengar||0)>6){t.p.eye='closed';t.p.et=.4;if(!t.p.say&&R()<dt*.25)t.p.say={x:'Zzz…',t:0,d:2}}}if(nanti&&S_.jadi&&!tirai&&!mode&&['home','desa','yard'].includes(sceneName)){const k=nanti;nanti=null;if(k.length===10)CR&&CR.masuk(k);else{CR&&CR.cegah();gabung(k).then(()=>nyala()&&toast('Masuk kamar '+k+'.'))}}CR&&CR.step(dt);SR&&SR.step(dt);
  if(!nyala()||!S_.jadi)return;if(lomba&&T-lomba.t>22){lomba.tunggu.clear();cekMulai()}
  kirimT+=dt;cekT+=dt;if(kirimT>.14){const p=posisi(),j=JSON.stringify(p);if(j!==terakhir||kirimT>1.2){terakhir=j;kirimT=0;siar('gerak',p)}}
  if(cekT>.7){cekT=0;const h=halo(),j=JSON.stringify(h);if(j!==haloLama){haloLama=j;siar('halo',h)}}}};
const bacaTautan=()=>{const m=/^#(kamar|circle)-([A-Z0-9]{5}|[A-Z0-9]{10})$/i.exec(location.hash);if(!m)return;const k=m[2].toUpperCase();if(m[1].toLowerCase()==='circle'?k.length===10:k.length===5)nanti=k;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}};
bacaTautan();addEventListener('hashchange',bacaTautan);
addEventListener('pagehide',()=>{if(kamar&&kamar.leave)kamar.leave().catch(()=>{})});
lencana();
}
