// ===================================================================
// HARI: waktu itu terbatas. Tiap kegiatan makan jam dan tenaga, tiap tempat punya jam buka,
// dan lewat tengah malam piaraan pasti ketiduran. Semua angkanya dikumpulkan di sini supaya gampang disetel.
// ===================================================================
const ATH={bangun:6,ngantuk:22,habis:24};
const LAJUN=['Santai','Sedang','Cepat'],LAJUD=[62,42,28]; // detik nyata untuk satu jam di game
// tenaga dan jam yang dihabiskan tiap kegiatan
const TNG={krupuk:12,balap:15,bola:6,pancing:12,kelas:14,ngamen:16,tisu:18,sol:18,kasir:22,dapur:24,kurir:26,kantor:22,proyek:18};
const JAM={krupuk:1,balap:1,bola:.5,pancing:1.5,kelas:2,ngamen:2,tisu:2.5,sol:2.5,kasir:4,dapur:4,kurir:4,kantor:5,proyek:2,makan:.25,mandi:.5,sosial:.2,salam:.1,gali:.12,tanam:.1,siram:.04,petik:.05,masak:.5,rt:1,nap:2,wc:.15};
// kebutuhan yang turun tiap jam di game
const TRN={perut:5.2,bersih:3.4,senang:3.6,sosial:3,energi:1.2,air:4.4};
UI.jam=c=>{S(c,el(0,0,36),'#fff8ee',6);S(c,el(0,0,36),'rgba(0,0,0,0)',6);for(let i=0;i<12;i++){const a=i/12*TAU;F(c,el(cos(a)*27,sin(a)*27,i%3?1.8:3.2),'#8a5a6a')}L(c,P('M0,0V-20'),INK,6);L(c,P('M0,0L14,9'),'#e5324b',5);F(c,el(0,0,4.5),INK)};
UI.hati=c=>S(c,P('M0,34C-44,4 -40,-32 -16,-32C-6,-32 0,-24 0,-18C0,-24 6,-32 16,-32C40,-32 44,4 0,34Z'),'#f2486b',6);
UI.hati0=c=>S(c,P('M0,34C-44,4 -40,-32 -16,-32C-6,-32 0,-24 0,-18C0,-24 6,-32 16,-32C40,-32 44,4 0,34Z'),'#ecd3d8',6);
const jamNgt=()=>ATH.ngantuk+(gr('lampu')?1:0),lagiJam=(a,b)=>S_.tod>=a&&S_.tod<b;
const lamaJ=j=>{const m=Math.round(j*60);return m<60?m+' menit':(m%60===30?`${m/60|0},5`:m%60?`${m/60|0} jam ${m%60}`:m/60)+(m%60&&m%60!==30?' menit':' jam')};
const jamS=j=>String(j|0).padStart(2,'0')+'.'+(j%1?'30':'00');
// ---------- catatan hari ini ----------
const hriBaru=()=>({m:0,k:0,sm:0,n:0,bt:0,nap:0,ng:0,c:{},ev:[]});
function bersihHri(s,bl,n){const o=hriBaru();if(!s||typeof s!=='object')return o;for(const k of['m','k'])o[k]=bl(s[k],0,0,1e7);o.sm=n(s.sm,0,0,1e5);o.n=n(s.n,0,0,48);o.bt=n(s.bt,0,0,99);o.nap=s.nap?1:0;o.ng=bl(s.ng,0,0,2);if(s.c&&typeof s.c==='object')for(const k in s.c)if(/^[a-z0-9_]{2,20}$/.test(k)&&+s.c[k]>0)o.c[k]=k==='sng'?n(s.c[k],0,0,999):bl(s.c[k],0,0,999);if(Array.isArray(s.ev))o.ev=s.ev.filter(e=>Array.isArray(e)&&typeof e[0]==='string'&&/^[a-z]{2}:[a-z0-9]+$/i.test(e[0])&&typeof e[1]==='string').slice(0,8).map(e=>[e[0],e[1].slice(0,90)]);return o}
const kaliH=k=>S_.hri.c[k]||0,tambahH=(k,n=1)=>S_.hri.c[k]=(S_.hri.c[k]||0)+n;
// kejadian yang pantas diceritakan malam ini
const catatH=(i,t)=>{const E=S_.hri.ev;if(E.length<8&&!E.some(e=>e[1]===t))E.push([i,t])};
// ---------- jam buka ----------
const TMP={toko:['Toko Mang Udin',()=>[6,21]],koperasi:['Koperasi',d=>d===6?null:[8,16]],sekolah:['Sekolah',d=>d===6?null:[7,13]],
 lapangan:['Lapangan',(d,h)=>d>4||acaraDi(h).some(a=>a.a.id==='merdeka')?[8,21]:[15,21]],empang:['Empang',()=>[5,23]],lapak:['Lapak Babeh',()=>[6,20]],joran:['Toko Pancing',()=>[5,21]],
 kumis:['Rumah Wak Kosim',()=>[8,20]],sri:['Rumah Mbak Sri',()=>[8,20]],ucup:['Rumah Dek Ucup',d=>d<6?[13,20]:[8,20]]};
const jamBuka=(n,h=lokalHari())=>TMP[n][1](tgl(h).hr,h);
const lagiBuka=n=>{if(!TMP[n])return true;const j=jamBuka(n);return!!j&&S_.tod>=j[0]&&S_.tod<j[1]};
function tutupT(n){const j=jamBuka(n),N=TMP[n][0];if(j&&S_.tod<j[0])return n==='ucup'&&S_.tod>6.9?'Dek Ucup lagi sekolah. Pulangnya jam 13.00.':`${N} belum buka. Bukanya jam ${jamS(j[0])}.`;for(let i=1;i<8;i++){const b=jamBuka(n,lokalHari()+i);if(b)return`${N} ${j?'sudah tutup':'libur hari ini'}. Buka lagi ${i===1?'besok':HRL[tgl(lokalHari()+i).hr]} jam ${jamS(b[0])}.`}}
function cekBuka(n){if(lagiBuka(n))return true;X.kalah();toast(tutupT(n),1);return false}
const jamBukaH=()=>`<p style="margin-bottom:8px"><b>Jam buka hari ini</b></p><div class="jbk">${Object.keys(TMP).map(n=>{const j=jamBuka(n),b=lagiBuka(n);return`<div class="${b?'ok':''}"><span>${TMP[n][0]}</span><b>${j?jamS(j[0])+' sampai '+jamS(j[1]):'Libur'}</b></div>`}).join('')}</div>`;
// ---------- waktu berjalan ----------
let RKH=null;
const berhenti=()=>!!(RKH||tirai||DLG||TUT||!$('#lapis').hidden||$('#iklan:not([hidden])')||['judul','lomba','maker','temu','kisah','tidur','rt','hias','mandi','wc'].includes(mode));
function kebutuhanJam(j,td=0){const s=S_.st,h=S_.hri;for(const k in TRN)if(!(td&&k==='energi'))s[k]=Math.max(0,s[k]-TRN[k]*j*(td?.45:1)*awetS(k));suasanaJam(j);h.sm+=(s.perut+s.bersih+s.senang+s.sosial)/4*j;h.n+=j}
function hariStep(dt){if(berhenti())return;const j=dt/LAJUD[S_.pj];S_.tod=Math.min(ATH.habis,S_.tod+j);kebutuhanJam(j);const h=S_.hri;
  if(S_.tod>=jamNgt()&&h.ng<1){h.ng=1;me.talk('Hoaaam…');X.ting();toast(`Sudah jam ${jamNgt()-12} malam. Lewat tengah malam dia bisa ketiduran di mana saja.`,1)}
  if(S_.tod>=23.2&&h.ng<2){h.ng=2;X.ting();toast(sceneName==='home'?'Bentar lagi tengah malam. Tidurin sekarang, ya.':'Bentar lagi tengah malam. Cepat pulang!',1)}
  if(S_.tod>=14&&!h.tyl&&rawanTuyul()&&lagiBuka('koperasi')){h.tyl=1;X.ting();toast('Tunaimu banyak. Simpan di koperasi sebelum tutup, nanti malam tuyul bisa bawa kabur lebih dari separuh.',1)}
  if(S_.tod>=ATH.habis)tumbang()}
// kegiatan memajukan jam sekaligus. Kebutuhannya ikut turun sesuai lamanya
function lewat(j){if(!(j>0)||!S_.jadi)return;const a=S_.tod;S_.tod=Math.min(ATH.habis,a+j);kebutuhanJam(S_.tod-a);if(j>=.2){const b=$('#jamku');b.classList.remove('lnc');void b.offsetWidth;b.classList.add('lnc');b.dataset.l='+'+lamaJ(j)}hudWaktu();hud()}
// jam mini game dicatat waktu mulai, dan dipotong waktu kembali, jadi tidak hilang walau gamenya ditutup di tengah jalan
const lunasi=()=>{const j=S_.kgt||0;if(j>0){S_.kgt=0;lewat(j)}};
function bisa(k){lunasi();const j=jmK(k);if(S_.tod+j>ATH.habis){X.kalah();toast(`Kemalaman. Ini butuh ${lamaJ(j)}, besok aja.`);return false}return kuat(tg(k))}
const biaya=k=>`<span class="by">${ic('ui:jam')}${lamaJ(jmK(k))}</span><span class="by">${ic('ui:energi')}${tg(k)}</span>`;
// ---------- sehat ----------
const sakit=()=>!!S_.sht.sk||(S_.skt||0)>=S_.hg&&(S_.skt||0)>0;
const jatuhSakit=n=>{S_.skt=S_.hg+n};
// ---------- malam ----------
const mutuT=a=>clamp(Math.round(28+a.q*27),45,100);
// tidur sampai pagi selalu penuh. Ketiduran lewat tengah malam berkurang (separuhnya kalau ada lampu gang), pingsan paling parah
function tenagaBesok(q,tb){if(!tb)return 100;if(tb<3)return 100-(tb===2?40:20)*(gr('lampu')?.5:1);return clamp(Math.round(q+tidurS()-22-(S_.st.perut<15?12:0)),25,100)}
const BTG=[['Hari yang berat',''],['Terlantar','Besok dirawat yang bener, ya.'],['Seadanya','Masih kurang makan, mandi, atau ditemenin.'],['Lumayan','Kebutuhannya cukup.'],['Terawat','Dia tidur sambil senyum.'],['Dimanja','Nggak ada yang kurang hari ini.']];
function hitungHari(q,tb=0){const h=S_.hri,r=h.n>.5?h.sm/h.n:(S_.st.perut+S_.st.bersih+S_.st.senang+S_.st.sosial)/4,b=r>=75?5:r>=63?4:r>=49?3:r>=33?2:1,hg0=S_.hg,basah=tb===2&&HJ>.3;let e=tenagaBesok(q,tb),hl=0;
 if(tb===2&&!gr('ronda')){hl=Math.min(40,Math.floor(S_.koin*.1));S_.koin-=hl}
 betah([0,0,1,2,3,4][b],1);if(b>=3)stempelHari();xp([0,0,2,4,7,10][b]);
 const R_={hg:hg0,b,m:h.m,k:h.k,tb,hl,ev:h.ev.slice(),lv:S_.lv};
 if(basah||b===1&&S_.br===1&&R()<.6)S_.skt=hg0+2;S_.br=b;S_.rwt[0]+=b;S_.rwt[1]++;
 {const K=[];for(let i=0;i<(tb>3?SHT.rawat:1);i++){hariBaru(1);K.push(...KBM)}KBM=K.slice(-8)}S_.tod=tb>2?SHT.bangun:ATH.bangun;if(tb===3)R_.hp=S_.sht.p;if(tb>3){R_.bn=biayaRw(tb===5);R_.by=tagih(R_.bn);Object.assign(S_.sht,{p:0,pd:0,k:0,kd:0,sk:'',bau:0});S_.sht.rw++}S_.hri=hriBaru();S_.kgt=0;S_.gali=jago('jelajah',3)?11:8;S_.hari=S_.hg;
 if(sakit())e=Math.min(55,e);const s=S_.st;s.energi=e;s.perut=Math.max(12,s.perut-14);s.bersih=Math.max(0,s.bersih-6);s.senang=clamp(s.senang+(b>=4?6:0),0,100);s.air=clamp(s.air-34,26,58);s.suasana=lerp(s.suasana,suasanaR(),.75);if(tb>3){S_.skt=0;e=78;Object.assign(s,{energi:78,perut:70,bersih:76,air:62,senang:Math.min(s.senang,38),sosial:Math.min(s.sosial,46)})}
 R_.e=e;R_.skt=sakit();gantiMisi();simpan();return R_}
const hatiB=b=>`<div class="hti" role="img" aria-label="${b} dari 5">${[1,2,3,4,5].map(i=>ic(i<=b?'ui:hati':'ui:hati0')).join('')}</div>`;
// ajakan nabung tiap akhir hari. Tunai sedikit tidak ditawari
let NBGH=0;
const ajakNabung=()=>{const k=S_.koin;if(NBGH)return`<div class="nbg ok">${ic('ui:bank')}<span><b>${rb(NBGH)} koin sudah ditabung</b>Saldomu sekarang ${rb(S_.bank)}. Aman dari tuyul.</span></div>`;if(k<40)return'';const a=Math.floor(k/2),b=k-50;return`<div class="nbg">${ic('ui:bank')}<span><b>Mau menabung hari ini?</b>Tunaimu ${rb(k)}, saldomu ${rb(S_.bank)}.</span><div><button data-a="nbgh|${a}">Separuh<em>${ic('ui:koin')}${rb(a)}</em></button>${b>a?`<button data-a="nbgh|${b}">Sisakan 50<em>${ic('ui:koin')}${rb(b)}</em></button>`:''}</div></div>`};
AKSI.nbgh=n=>{n=+n;if(!RKH||NBGH||!(n>0)||S_.koin<n)return;S_.koin-=n;S_.bank+=n;NBGH=n;X.koin();hud();simpan();if(n>=20)emit('nabung');lembar.segar()};
function rangkuman(r){NBGH=0;const t=tgl(),c=cuacaHari(),ac=acaraDi(S_.hg).filter(a=>a.tepat),U=typeof ultahDi==='function'?ultahDi(S_.hg):null;
 const E=[...(r.tb===2?[['np:kumis',`Ketiduran di luar. Wak Kosim yang gendong pulang.${r.hl?` ${r.hl} koin jatuh di jalan.`:''}`]]:r.tb===1?[['ui:tidur','Ketiduran di lantai, badannya pegal.']]:[]),...kabarSht(r),...(r.skt?[['em:nangis',S_.sht.sk?'Dia masih sakit. Belum minum obat dari puskesmas.':'Badannya anget. Tenaganya terbatas dulu sampai minum jamu atau istirahat.']]:[]),...r.ev];
 const B=[...ac.map(a=>[a.a.ic,a.a.n+(a.a.k?'. '+a.a.k:'')]),...(U&&!ac.some(a=>a.a.id==='ultah'+U)?[['ui:kue',nW(U)+' ulang tahun.']]:[]),...KBM,...(musimSisa()<=3?[[MUSIM[musimK()].ic,`Musimnya tinggal ${musimSisa()} hari. Tanaman musim ini layu kalau belum dipetik.`]]:t.d===1?[[MUSIM[musimK()].ic,`${MUSIM[musimK()].n} mulai hari ini.`]]:[])];
 lembar(r.tb>3?`Hari ke-${r.hg} sampai ${S_.hg-1}`:`Hari ke-${r.hg} selesai`,null,()=>`<div class="rkh">${r.tb>2?ic(r.tb>3?'ui:pusk':'ui:pingsan'):hatiB(r.b)}<strong>${r.tb>3?'Dirawat tiga hari':r.tb>2?'Pingsan':BTG[r.b][0]}</strong><p>${r.tb>3?'Kampungnya jalan terus tanpa kamu.':r.tb>2?'Besok jangan dipaksa sampai habis, ya.':BTG[r.b][1]}</p></div>
 <ul class="rinci"><li><span>${ic('ui:koin')}Uang masuk</span><b class="${r.m?'ij':''}">${r.m?'+':''}${rb(r.m)}</b></li><li><span>${ic('ui:toko')}Uang keluar</span><b>${r.k?'−':''}${rb(r.k)}</b></li><li><span>${ic('ui:energi')}Tenaga pagi ini</span><b>${r.e} dari 100</b></li></ul>${ajakNabung()}
 ${E.length?`<ul class="rzk">${E.map(([i,t])=>`<li>${ic(i)}<span>${esc(t)}</span></li>`).join('')}</ul>`:''}
 <div class="kbr" style="margin-bottom:${B.length?8:12}px">${ic(c==='hujan'?'ui:hujan':c==='mendung'?'ui:mendung':'ui:cerah')}<span><strong>${HRL[t.hr]}, ${tglT()}</strong>${c==='hujan'?'Hujan. Kebunnya kesiram sendiri.':c==='mendung'?'Mendung, tapi nggak hujan.':'Cerah.'}</span></div>
 ${B.length?`<ul class="rzk">${B.map(([i,t])=>`<li>${ic(i)}<span>${esc(t)}</span></li>`).join('')}</ul>`:''}
 <div class="aksi"><button class="kue utama" data-a="tutup">Bangun!</button></div>`);tutup.f=bangunPagi}
function bangunPagi(){const r=RKH;RKH=null;TDR=null;pergi('home','pagi');if(r)RKH=null}
// tidur sampai pagi: dari kasur, atau karena sudah tidak kuat
function tutupHari(tb=0){if(RKH)return;const a=TDR||{q:1.3},q=tb?63:mutuT(a);if(TDR)S_.tod=TDR.t0;RKH={};const my=tok;const r=hitungHari(q,tb);RKH=r;X.ting();rangkuman(r)}
function tumbang(){if(RKH||tirai||mode==='tidur')return;const luar=sceneName!=='home';if(mode&&scene.batal)scene.batal();if(typeof tutupSosial==='function'&&SOSP)tutupSosial();mode='tidur';tray();$('#dock').hidden=true;me.stop();me.em&&akhirEmot(me);TH=null;me.talk(luar?'Udah… nggak… kuat…':'Bentar… lima menit…',1.4);const my=tok;
 jeda(1.3).then(()=>{if(tok!==my)return;TDR={q:1.3,t:0,t0:ATH.habis,n:'',mt:9,e0:0,mlm:1,tb:luar?2:1,lm:2.6}})}
document.head.insertAdjacentHTML('beforeend',`<style>#jamku::after{content:attr(data-l);position:absolute;right:10px;top:100%;font:400 22px/1 "Cherry Bomb One",sans-serif;color:#fff8ee;-webkit-text-stroke:5px #4b2136;paint-order:stroke fill;opacity:0;pointer-events:none}#jamku.lnc::after{animation:lwt 1.6s ease-out}@keyframes lwt{0%{opacity:0;transform:translateY(-10px) scale(.7)}18%{opacity:1;transform:translateY(4px) scale(1.12)}70%{opacity:1;transform:translateY(6px)}100%{opacity:0;transform:translateY(16px)}}
.nbg{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px 12px;align-items:center;background:#f0e8fd;border-radius:18px;padding:12px 14px;margin-bottom:12px}.nbg>canvas{width:44px;height:44px}.nbg>span{font-size:14px;line-height:1.35}.nbg>span b{display:block;font-size:17px}.nbg>div{grid-column:1/-1;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:10px}.nbg button{min-height:52px;padding:5px 8px;border-radius:14px;background:var(--talas);color:#fff;font-weight:800;font-size:15px;line-height:1.2;display:grid;justify-items:center;align-content:center;gap:2px}.nbg em{font-style:normal;display:flex;align-items:center;gap:4px}.nbg em canvas{width:20px;height:20px}.nbg.ok{background:#dff0d8}.rkh>canvas{width:104px;height:104px}.hti{display:flex;gap:6px;justify-content:center}.hti canvas{width:46px;height:46px}.rkh{text-align:center;margin-bottom:12px}.rkh strong{font:400 30px/1.15 "Cherry Bomb One",sans-serif;display:block;margin-top:6px}.rkh p{margin:2px auto 0!important}.rkh~.rinci{margin-bottom:12px}.rinci li span canvas{width:26px;height:26px;vertical-align:-7px;margin-right:6px}.rinci .ij{color:#2f8a4a}
.jbk{display:grid;gap:4px;margin-bottom:14px}.jbk div{display:flex;justify-content:space-between;gap:10px;padding:7px 12px;border-radius:12px;background:#f6ebe6;font-weight:700;opacity:.7}.jbk .ok{background:#e3f3dc;opacity:1}.jbk b{font-variant-numeric:tabular-nums}
.by{display:inline-flex;align-items:center;gap:3px;font-weight:800;font-size:14px;margin-right:8px;white-space:nowrap}.by canvas,.grid .by canvas{width:20px!important;height:20px!important;margin:0!important}</style>`);
