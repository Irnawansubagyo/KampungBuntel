// ===================================================================
// UANG: tunai di kantong, saldo di koperasi.
// Di koperasi bisa nabung, gadai barang, pinjam uang dengan jaminan rumah, dan jual rumah.
// Semua tempo dihitung pakai hari di dunia game (S_.hg), jadi tidak jalan waktu gamenya ditutup
// ===================================================================
NPCD.jamin={n:'Bang Jamin',d:{w:'arang',t:'gajah',e:'kucing',c:'polos',m:'ngantuk',wg:1},wear:{face:'hitam',body:'sarung'},s:.7,pitch:.62};
UI.bank=c=>{S(c,rr(-38,-26,76,52,9),'#7f61c4',6);F(c,rr(-38,-14,76,11),'#4b2f86');F(c,rr(-29,5,20,13,3),'#ffc84a');for(const x of[4,14,24])F(c,el(x,12,3.4),'#d9ccf5')};
UI.sertif=c=>{S(c,rr(-28,-38,56,76,4),'#fff8ee',5);S(c,P('M-15,-6V-20L0,-31L15,-20V-6Z'),'#ff8fa8',3);F(c,rr(-4,-16,8,10),'#8a3b52');for(const y of[4,13])L(c,P(`M-18,${y}H18`),'#cdb3b8',4);S(c,el(12,26,11),'#e5324b',3);F(c,bintang5(6,12,26),'#ffd84d')};
UI.gadai=c=>{S(c,P('M-36,-12L-10,-36H34V8L8,34Z'),'#ffc84a',6);F(c,el(22,-24,6),'#8a5312');c.save();c.translate(-1,-1);c.rotate(-.78);c.fillStyle='#8a3b32';c.font='400 27px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('Rp',0,9);c.restore()};
UI.pinjam=c=>{S(c,P('M-34,8C-34,-14 -20,-22 -12,-26L-18,-38H18L12,-26C20,-22 34,-14 34,8C34,28 22,36 0,36C-22,36 -34,28 -34,8Z'),'#d9a860',7);L(c,P('M-13,-26H13'),'#a3322a',6);c.fillStyle='#8a4a1c';c.font='400 27px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('Rp',0,18)};
UI.tuyul=c=>{c.translate(0,44);c.scale(.82,.82);tuyulG(c,0)};
// ---------- aturan main ----------
const ATUR={shu:.01,shuMaks:10,balik:.03,balikMaks:30,gadai:.4,tebus:1.1,hariGadai:8,maksGadai:3,pinjam:.6,jasa:.15,hariPinjam:10,denda:.1,tambah:3,jual:.7};
const uangL=()=>S_.koin+S_.bank;
const rb=n=>Math.round(n).toLocaleString('id-ID');
// Pajak, gadai, dan pinjaman baru muncul sesudah semua warga memaafkan dan kardusnya dibuka.
// Sebelum itu harganya tetap sama, cuma potongannya tidak ditampilkan dan pajak rumah belum ditagih
const kenaPj=()=>!!S_.peti;
// tunai:1 = penjualnya cuma nerima tunai, polos:1 = tanpa uang kembali, saldo:1 = saldo dipakai duluan
// pajak pemerintah untuk semua jual beli
// bakso Mang Bakso dan gerobak di rumah: 10 + pajak 1 = 11, tunai
const bayarBakso=()=>{const n=pajak(10);if(S_.koin<n){if(S_.bank>=n)toast('Mang Bakso cuma nerima tunai. Saldomu bisa ditarik di koperasi.');me.talk('Koinku kurang buat bakso.');return false}if(!bayar(n,{tunai:1}))return false;X.ting();tulis(me.x,me.y-210,`−${n} koin`,'#ffd9a0');return true};
const PPN=.11,pajak=n=>n>0?Math.max(n+1,Math.round(n*(1+PPN))):0;
function bayar(n,o={}){const ada=o.tunai?S_.koin:uangL();
  if(ada<n){toast(o.tunai&&uangL()>=n?'Di sini cuma nerima tunai. Saldomu bisa ditarik di koperasi.':`Uangnya kurang ${rb(n-ada)}. Coba beresin misi, gali tanah, atau ikut lomba.`);X.kalah();return false}
  const s=o.tunai?0:o.saldo||S_.byr==='saldo'?Math.min(n,S_.bank):n-Math.min(n,S_.koin);S_.bank-=s;S_.koin-=n-s;S_.hri.k+=n;if(!o.polos&&kenaPj()){const p=Math.round(n-n/(1+PPN));S_.pjk=(S_.pjk||0)+p;S_.pjb=(S_.pjb||0)+p;struk(n-p,p,n,0)}
  if(s===n&&!o.polos){const b=Math.min(ATUR.balikMaks,Math.floor(n*ATUR.balik));if(b>0){S_.bank+=b;toast(`Bayar pakai saldo, balik ${b} koin.`)}}
  hud();return true}
// pilihan bayar di toko, baru muncul sesudah kenal koperasi
const pilihB=()=>S_.kop?`<div class="byr" role="group" aria-label="Bayar pakai">${[['tunai','ui:koin','Tunai',S_.koin],['saldo','ui:bank','Saldo',S_.bank]].map(([k,i,n,v])=>`<button data-a="byr|${k}" class="${S_.byr===k?'on':''}" aria-pressed="${S_.byr===k}">${ic(i)}<span>${n}<b>${rb(v)}</b></span></button>`).join('')}</div>`:'';
AKSI.byr=k=>{S_.byr=k;simpan();lembar.segar()};
// ---------- hari berganti ----------
function hariBaru(n=1){const hg0=S_.hg;S_.hg+=n;malamKebun(hg0);malamBasi();malamGotong();malamRapor(hg0);malamIuran();malamPbb(hg0);malamLahan();malamSehat();malamPajak(hg0);malamKisah();const b=Math.min(ATUR.shuMaks,Math.floor(S_.bank*ATUR.shu));if(b>0)S_.shu=Math.min(100,S_.shu+b*Math.min(n,7));
  for(const g of[...S_.gad]){const s=g.tmp-S_.hg;if(s<0){S_.gad=S_.gad.filter(a=>a!==g);toast(ITEM[g.k].n+' lewat tempo. Sekarang punya koperasi.')}else if(s===1)toast(`Besok terakhir nebus ${ITEM[g.k].n.toLowerCase()} di koperasi.`,1)}
  const u=S_.utang;if(!u||u.sita)return;const s=u.tmp-S_.hg;if(s===3||s===1)toast(`Pinjaman ${rb(u.sisa)} koin jatuh tempo ${s===1?'besok':'3 hari lagi'}.`,1);
  if(s<0){if(u.tl)u.sita=1;else{const d=Math.ceil(u.sisa*ATUR.denda);u.tl=1;u.sisa+=d;u.tmp=S_.hg+ATUR.tambah;toast(`Pinjamanmu telat. Kena denda ${d} koin, dikasih waktu ${ATUR.tambah} hari lagi.`,1);X.kalah()}}}
// iuran RT dan listrik, dipotong tiap Senin pagi. Kalau uangnya kurang, dicatat dulu, tidak ada yang disita
const IURAN={kolong:0,gubuk:12,petak:32,keluarga:70,adat:100,sultan:400};
const iuranN=()=>(IURAN[S_.rm]??IURAN.adat)+S_.items.filter(i=>ITEM[i.k].t.includes('elektronik')).length*4;
// pajak rumah tiap tanggal 1: mulai 1% dari harga semua rumah yang dipunya, naik 1% tiap bulan, berhenti di 12%
const nilaiPbb=()=>punyaR().reduce((a,k)=>a+nilaiRm(k),0),pbbN=(r=S_.pbb.r)=>Math.round(nilaiPbb()*r/100),pbbBesok=()=>Math.min(12,S_.pbb.r+1);
function malamPbb(h0){const a=tgl(h0),b=tgl();if(!kenaPj()||a.ms===b.ms&&a.th===b.th)return;S_.pbb.r=pbbBesok();const p=pbbN(),n=p+(S_.pbb.t||0);if(!n)return;if(uangL()<n){const d=Math.max(1,Math.ceil(n*.05));S_.pbb.t=n+d;KBM.push(['ui:sertif',`Pajak rumah ${rb(n)} koin belum kebayar. Kena denda ${rb(d)}, ditagih lagi bulan depan. Bisa dilunasi lewat Dompet.`]);return}const t=Math.min(S_.koin,n);S_.koin-=t;S_.bank-=n-t;S_.pbb.t=0;S_.pjk=(S_.pjk||0)+n;S_.pjb=(S_.pjb||0)+n;KBM.push(['ui:sertif',`Pajak rumah bulan ini ${S_.pbb.r}%, ${rb(n)} koin.`])}
AKSI.lunaspbb=()=>{const n=S_.pbb.t;if(!n||!bayar(n,{polos:1}))return;S_.pbb.t=0;S_.pjk=(S_.pjk||0)+n;X.menang();toast('Pajak rumahnya lunas.');simpan();lembar.segar()};
function malamIuran(){if(tgl().hr!==0)return;const n=iuranN()+(S_.ngk||0);if(!n)return;if(uangL()<n){S_.ngk=n;KBM.push(['ui:rt',`Iuran ${rb(n)} koin belum kebayar. Bu RT nyatat, minggu depan ditagih lagi.`]);return}const a=Math.min(S_.koin,n);S_.koin-=a;S_.bank-=n-a;S_.ngk=0;KBM.push(['ui:rt',`Iuran RT dan listrik minggu ini ${rb(n)} koin.`])}
const genting=()=>S_.sht.th>0||!!S_.utang&&(!!S_.utang.tl||S_.utang.tmp-S_.hg<=2)||S_.gad.some(g=>g.tmp-S_.hg<=1);
// rumah jaminan diambil waktu pemain lagi santai, bukan di tengah lomba
function sitaCek(){if(!S_.utang||!S_.utang.sita||DLG||tirai||mode||!$('#lapis').hidden||!['home','yard','desa'].includes(sceneName)||tamu)return;const u=S_.utang,M=RMH[u.rm],b=Math.max(0,Math.round(nilaiRm(u.rm)*ATUR.jual)-u.sisa),di=S_.rm===u.rm;
  S_.utang=null;S_.rp=S_.rp.filter(k=>k!==u.rm);S_.bank+=b;if(di)pindahRumah(rumahLain());simpan();hud();
  dialog({ic:'np:jamin',nm:'Bang Jamin',t:['Permisi. Ini bagian kerjaan yang paling nggak saya suka.',`Pinjamannya lewat tempo, jadi ${M.n.toLowerCase()} sekarang punya koperasi.`,b?`Harganya lebih besar dari utangmu, jadi sisanya ${rb(b)} koin sudah masuk saldomu. Utangnya lunas.`:'Utangnya lunas. Kita mulai lagi dari nol, ya.'],b:[['','Ya sudah, Bang']]}).then(()=>{if(di)masukBaru()})}
// ---------- jendela koperasi ----------
let JML=50,PNJ=null,JMN=null,JRM=null;
const kepalaK=()=>`${ic('np:jamin')}<div><h2>Koperasi</h2><span class="lv">Bang Jamin, dijamin jujur</span></div>`;
const duaUang=()=>`<div class="dmt">${[['ui:koin','Tunai',S_.koin],['ui:bank','Saldo',S_.bank]].map(([i,n,v])=>`<div>${ic(i)}<span>${n}<b>${rb(v)}</b></span></div>`).join('')}</div>`;
const bariK=(i,b,t,a='')=>`<div class="brk">${ic(i)}<span><b>${b}</b>${t}</span>${a}</div>`;
function bukaKop(tab){if(DLG)return;if(!cekBuka('koperasi'))return;if(!S_.kop){S_.kop=1;simpan();dialog({ic:'np:jamin',nm:'Bang Jamin',t:['Selamat datang di Koperasi Kampung! Saya Bang Jamin.',kenaPj()?'Di sini bisa nabung, gadai barang, pinjam uang, sampai jual rumah.':'Di sini bisa nabung, sampai jual rumah.','Uang yang ditabung aman dari tuyul. Tuyulnya takut sama saya.'],b:[['','Oke, Bang']]}).then(()=>bukaKop(tab));return}
  PNJ=JRM=null;lembar('Koperasi',[['tab','Tabungan'],['gad','Gadai'],['pin','Pinjam'],['rum','Jual rumah']].filter(([t])=>kenaPj()||t==='gad'&&S_.gad.length||t==='pin'&&S_.utang||t==='tab'||t==='rum'),t=>{if(t!=='pin')PNJ=null;if(t!=='rum')JRM=null;return{tab:isiTabung,gad:isiGadai,pin:isiPinjam,rum:isiJual}[t]()},tab,kepalaK)}
function isiTabung(){const ju=JML==='semua',st=ju?S_.koin:JML,tr=ju?S_.bank:JML;return`${duaUang()}
  <div class="sub jml">${[20,50,200,'semua'].map(n=>`<button data-a="kop|jml|${n}" class="${n===JML?'on':''}">${n==='semua'?'Semua':n}</button>`).join('')}</div>
  <div class="aksi dua"><button class="kue utama" data-a="kop|setor" ${st>0&&S_.koin>=st?'':'disabled'}>Setor ${rb(st)}</button><button class="kue" data-a="kop|tarik" ${tr>0&&S_.bank>=tr?'':'disabled'}>Tarik ${rb(tr)}</button></div>
  ${S_.shu>0?`<div class="tg siap">${ic('ui:kado')}<span><b>Bagi hasil koperasi</b>Terkumpul dari tabunganmu.</span><button class="amb" data-a="kop|shu"><span>${ic('ui:koin')}${S_.shu}</span><b>Ambil</b></button></div>`:''}
  <ul class="rzk kp">${[['ui:cerah',`Tiap pagi dapat bagi hasil 1% dari saldo, paling banyak ${ATUR.shuMaks} koin.`],['ui:toko','Belanja pakai saldo, uangmu balik 3%.'],['ui:tuyul','Saldo aman dari tuyul. Kalau tunaimu banyak, dia bisa bawa kabur lebih dari separuh.'],['fd:bakso','Gerobak bakso dan bibit kebun cuma nerima tunai.']].map(([i,t])=>`<li>${ic(i)}<span>${t}</span></li>`).join('')}</ul>`}
const nilaiG=k=>Math.max(5,Math.round(ITEM[k].p*ATUR.gadai/5)*5);
function isiGadai(){const L_=!kenaPj()?[]:[...new Set([...Object.keys(S_.inv).filter(k=>S_.inv[k]>0),...S_.items.map(i=>i.k)])].filter(k=>ITEM[k]&&!ITEM[k].ms&&ITEM[k].p>=20).sort((a,b)=>ITEM[b].p-ITEM[a].p),pn=S_.gad.length>=ATUR.maksGadai;
  return`<p>Titip barang, langsung dapat uang. Tebus dalam ${ATUR.hariGadai} hari game, barangnya balik. Lewat dari itu, jadi punya koperasi.</p>
  ${S_.gad.map((g,i)=>bariK('it:'+g.k,ITEM[g.k].n,`Sisa ${sisaH(g.tmp)}`,`<button data-a="kop|tebus|${i}" class="kue${uangL()<tebusG(g)?' krg':''}">Tebus ${rb(tebusG(g))}</button>`)).join('')}
  ${pn?`<p>Sudah ${ATUR.maksGadai} barang yang digadai. Tebus satu dulu, ya.</p>`:L_.length?judulK('Yang bisa digadai')+kotakK(L_.map(k=>kartu({g:'it:'+k,n:ITEM[k].n,s:'Punya '+punyaI(k),l:lbl('tebusnya '+rb(Math.ceil(nilaiG(k)*ATUR.tebus))),b:`<button class="hrg" data-a="kop|gadai|${k}">Dapat ${ic('ui:koin')}${nilaiG(k)}</button>`}))):S_.gad.length||!kenaPj()?'':`<div class="hasil">${ic('ui:gadai')}<p>Belum ada barang yang bisa digadai. Beli perabot dulu di Mang Udin.</p></div>`}`}
const tebusG=g=>Math.ceil(g.n*ATUR.tebus);
const sisaH=t=>{const s=t-S_.hg;return s<=0?'hari ini':s+' hari lagi'};
const punyaR=()=>S_.rp.filter(k=>RMH[k]&&k!=='kolong');
const batasP=k=>Math.floor(nilaiRm(k)*ATUR.pinjam/10)*10,totalP=n=>Math.ceil(n*(1+ATUR.jasa));
function isiPinjam(){const u=S_.utang;
  if(u){const s4=Math.min(u.sisa,Math.max(10,Math.ceil(u.awal/4)));return`${duaUang()}<div class="utg">${ic('rm:'+u.rm)}<span>Sisa pinjaman<strong>${rb(u.sisa)}</strong>Jatuh tempo ${sisaH(u.tmp)}. Jaminannya ${RMH[u.rm].n.toLowerCase()}.</span></div><div class="bar"><u style="width:${clamp(100-u.sisa/u.awal*100,0,100)}%"></u></div>
   <div class="aksi dua">${u.sisa>s4?`<button class="kue" data-a="kop|cicil|${s4}" ${uangL()<s4?'disabled':''}>Cicil ${rb(s4)}</button>`:''}<button class="kue utama" data-a="kop|cicil|${u.sisa}" ${uangL()<u.sisa?'disabled':''}>Lunasin ${rb(u.sisa)}</button></div><p>${u.tl?'Ini perpanjangan terakhir. Lewat dari ini, rumahnya jadi punya koperasi.':`Kalau telat, kena denda 10% dan dikasih waktu ${ATUR.tambah} hari lagi.`}</p>`}
  if(!kenaPj())return`<div class="hasil">${ic('ui:pinjam')}<p>Nggak ada pinjaman.</p></div>`;
  const R_=punyaR();if(!R_.length)return`<div class="hasil">${ic('ui:sertif')}<p>Pinjaman butuh jaminan sertifikat rumah. Kamu belum punya rumah.</p><div class="aksi"><button class="kue utama" data-a="rmh|buka|biasa">Lihat rumah</button></div></div>`;
  if(!R_.includes(JMN))JMN=R_.includes(S_.rm)?S_.rm:R_[0];const b=batasP(JMN);
  if(PNJ)return`<div class="utg">${ic('ui:pinjam')}<span>Kamu terima<strong>${rb(PNJ)}</strong>Total yang dibayar balik ${rb(totalP(PNJ))} koin.</span></div><ul class="rzk kp">${[['ui:kalender',`Waktunya ${ATUR.hariPinjam} hari game. Boleh dicicil.`],['ui:sertif',`Jaminannya ${RMH[JMN].n.toLowerCase()}. Tetap bisa ditinggali.`],['ui:kunci','Telat sekali kena denda 10%. Telat lagi, rumahnya jadi punya koperasi.']].map(([i,t])=>`<li>${ic(i)}<span>${t}</span></li>`).join('')}</ul><div class="aksi dua"><button class="kue" data-a="kop|batal">Nggak jadi</button><button class="kue utama" data-a="kop|pinjam">Setuju, pinjam</button></div>`;
  return`<p>Pinjam uang pakai jaminan sertifikat rumah. Jasa koperasinya 15%, dan rumahnya tetap bisa ditinggali.</p>${R_.length>1?`<div class="sub">${R_.map(k=>`<button data-a="kop|jamin|${k}" class="${k===JMN?'on':''}">${RMH[k].n}</button>`).join('')}</div>`:''}
  ${[1/3,2/3,1].map(q=>Math.max(10,Math.round(b*q/10)*10)).filter((n,i,A_)=>A_.indexOf(n)===i).map(n=>bariK('ui:pinjam','Terima '+rb(n),'Bayar balik '+rb(totalP(n)),`<button class="kue" data-a="kop|mau|${n}">Pilih</button>`)).join('')}`}
const hargaR=k=>Math.round(nilaiRm(k)*ATUR.jual*(1-PPN)/5)*5;
const rumahLain=()=>punyaR().sort((a,b)=>RMH[b].p-RMH[a].p)[0]||'kolong';
function isiJual(){const R_=punyaR();
  if(JRM&&R_.includes(JRM)){const ak=R_.length===1,di=S_.rm===JRM,ke_=R_.filter(k=>k!==JRM).sort((a,b)=>RMH[b].p-RMH[a].p)[0];return`<div class="pdh">${ic('rm:'+JRM)}${di?`<i></i>${ic('rm:'+(ke_||'kolong'))}`:''}</div><p style="text-align:center">${RMH[JRM].n} laku <b>${rb(hargaR(JRM))} koin</b>, masuk ke saldo. ${ak?`Ini rumah satu-satunya, jadi kamu dan ${esc(S_.nama)} bakal tinggal di <b>kolong jembatan</b>. Tidurnya di kardus.`:di?`Kalian pindah ke ${RMH[ke_].n.toLowerCase()}.`:'Rumah yang kamu tinggali tetap sama.'}</p>${ak?`<p style="text-align:center">Di sana cuma muat ${muatK} barang. Sisanya masuk gudang, nggak hilang.</p>`:''}<div class="aksi dua"><button class="kue" data-a="kop|batal">Nggak jadi</button><button class="kue utama" data-a="kop|jualya">Ya, jual</button></div>`}
  if(!R_.length)return`<div class="hasil">${ic('rm:kolong')}<p>Nggak ada rumah yang bisa dijual. Kalian lagi tinggal di kolong jembatan.</p><div class="aksi"><button class="kue utama" data-a="rmh|buka|biasa">Cari rumah</button></div></div>`;
  return`<p>Rumah dibeli koperasi 70% dari harga barunya. Perabotmu tetap punyamu.</p>${kotakK(R_.map(k=>{const j=S_.utang&&S_.utang.rm===k;return kartu({g:'rm:'+k,n:RMH[k].n,s:S_.rm===k?'Ditempati':'',l:j?lbl('lagi jadi jaminan','cr'):'',b:j?'<button disabled>Lunasin dulu</button>':`<button class="hrg" data-a="kop|jual|${k}">Jual ${ic('ui:koin')}${rb(hargaR(k))}</button>`})}))}`}
const KF={
 buka:t=>{tutup.f=null;bukaKop(t)},
 jml(n){JML=n==='semua'?n:+n;lembar.segar()},
 setor(){const n=JML==='semua'?S_.koin:JML;if(!(n>0)||S_.koin<n)return;S_.koin-=n;S_.bank+=n;X.koin();hud();simpan();if(n>=20)emit('nabung');lembar.segar()},
 tarik(){const n=JML==='semua'?S_.bank:JML;if(!(n>0)||S_.bank<n)return;S_.bank-=n;S_.koin+=n;X.koin();hud();simpan();lembar.segar()},
 shu(){const n=S_.shu;if(!n)return;S_.shu=0;beriK({koin:n},kotakDari(document.querySelector('#isi .amb')));simpan();setTimeout(()=>!$('#lapis').hidden&&lembar.segar(),190)},
 gadai(k){if(S_.gad.length>=ATUR.maksGadai||!punyaI(k)||!ITEM[k]||ITEM[k].ms)return;if(S_.inv[k]>0)S_.inv[k]--;else{const i=S_.items.findIndex(a=>a.k===k);if(i<0)return;if(pilih===S_.items[i])pilih=null;S_.items.splice(i,1)}const n=nilaiG(k);S_.gad.push({k,n,tmp:S_.hg+ATUR.hariGadai});koin(n);toast(`${ITEM[k].n} dititip di koperasi.`);lembar.segar()},
 tebus(i){const g=S_.gad[+i];if(!g||!bayar(tebusG(g),{polos:1}))return;S_.gad=S_.gad.filter(a=>a!==g);S_.inv[g.k]=(S_.inv[g.k]||0)+1;X.menang();toast(ITEM[g.k].n+' balik lagi! Ada di gudang.',1);simpan();lembar.segar()},
 jamin(k){JMN=k;lembar.segar()},mau(n){PNJ=clamp(+n||0,10,batasP(JMN));lembar.segar();$('#isi').scrollTop=0},batal(){PNJ=JRM=null;lembar.segar()},
 pinjam(){if(S_.utang||!PNJ||!punyaR().includes(JMN))return;const t=totalP(PNJ);S_.utang={rm:JMN,sisa:t,awal:t,tmp:S_.hg+ATUR.hariPinjam};S_.bank+=PNJ;X.menang();toast(`${rb(PNJ)} koin masuk ke saldo.`,1);PNJ=null;hud();simpan();lembar.segar()},
 cicil(n){const u=S_.utang;n=Math.min(+n||0,u?u.sisa:0);if(!(n>0)||!bayar(n,{polos:1}))return;u.sisa-=n;X.koin();if(u.sisa<=0){S_.utang=null;X.naik();toast('Pinjaman lunas! Sertifikat rumahnya balik.',1);xp(15)}hud();simpan();lembar.segar()},
 jual(k){JRM=k;lembar.segar();$('#isi').scrollTop=0},
 jualya(){const k=JRM;if(!punyaR().includes(k)||S_.utang&&S_.utang.rm===k)return;JRM=null;S_.rp=S_.rp.filter(a=>a!==k);S_.bank+=hargaR(k);X.menang();toast(`${rb(hargaR(k))} koin masuk ke saldo.`,1);if(S_.rm!==k){hud();simpan();lembar.segar();return}tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();pindahRumah(rumahLain());hud();simpan();masukBaru()}};
AKSI.kop=(f,...a)=>KF[f]&&KF[f](...a);
// ---------- dompet: ditekan dari angka koin di layar ----------
function bukaDompet(){lembar('Dompet',null,()=>`${S_.kop?`<p class="kcl_">Belanja pakai yang mana dulu?</p>${pilihB()}`:duaUang()}
  ${S_.sht.th?bariK('ui:pusk','Tagihan puskesmas '+rb(S_.sht.th),telatSht()?'Telat, naik 2% tiap hari':`Lunasi dalam ${S_.sht.td-S_.hg+1} hari`,`<button class="kue" data-a="pusk|lunas" ${uangL()<S_.sht.th?'disabled':''}>Lunasin</button>`):''}${S_.sht.ks>=S_.hg&&S_.sht.on?bariK('ui:kartus','Kartu Sehat',`${SHT.kartu} koin seminggu, dipotong lagi ${S_.sht.ks-S_.hg+1} hari lagi`):''}${S_.utang?bariK('ui:pinjam','Pinjaman '+rb(S_.utang.sisa),`Jatuh tempo ${sisaH(S_.utang.tmp)}`):''}${S_.gad.map(g=>bariK('it:'+g.k,ITEM[g.k].n+' digadai',`Tebus ${rb(tebusG(g))}, sisa ${sisaH(g.tmp)}`)).join('')}
  ${bariK('ui:rt','Iuran RT dan listrik',`${rb(iuranN()+(S_.ngk||0))} koin, dipotong ${tgl().hr===6?'besok pagi':7-tgl().hr+' hari lagi'}`)}${nilaiPbb()&&(kenaPj()||S_.pbb.t)?bariK('ui:sertif',`Pajak rumah ${S_.pbb.t?'nunggak':'bulan depan '+pbbBesok()+'%'}`,S_.pbb.t?`${rb(S_.pbb.t)} koin, sudah kena denda`:`${rb(pbbN(pbbBesok()))} koin, dipotong ${29-tgl().d} hari lagi`,S_.pbb.t?`<button class="kue" data-a="lunaspbb">Lunasi</button>`:''):''}${kenaPj()?`<div class="pjt">${ic('ui:pajak')}<span><b>Pajak pemerintah 11%</b>Dipotong dari tiap belanja, jualan, gaji, dan hadiah lomba. Bulan ini ${rb(S_.pjb||0)}, seumur hidup ${rb(S_.pjk||0)}.<br>${setaraPj()}</span></div>`:''}<p>${kenaPj()?S_.kop?'Setor, tarik, gadai, dan pinjam ada di koperasi.':'Di sebelah toko Mang Udin ada Koperasi Kampung. Bisa nabung, gadai barang, dan pinjam uang.':S_.kop?'Setor dan tarik uang ada di koperasi.':'Di sebelah toko Mang Udin ada Koperasi Kampung. Bisa nabung biar uangnya aman.'}</p><div class="aksi"><button class="kue utama" data-a="kekop">Ke koperasi</button></div>`)}
$('#koin').onclick=()=>{audio();X.klik();if(mode!=='rt')bukaDompet()};
AKSI.kekop=()=>{tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();if(sceneName!=='desa')pergi('desa','koperasi');const t0=Date.now(),i=setInterval(()=>{if(Date.now()-t0>6000)return clearInterval(i);if(sceneName!=='desa'||tirai)return;clearInterval(i);jalanKe('koperasi')},60)};
// ---------- loketnya di kampung ----------
function kopLuar(c,x,y){jatuhB(c,x,y,124,190);tapak(c,x,y,130);S(c,rr(x-60,y-148,120,148,4),'#4c9a6b',7);S(c,rr(x-49,y-120,98,66,5),'#33434a',4);JENDELA.push([x-49,y-120,98,66]);
  S(c,rr(x-54,y-46,108,40,4),'#3f855b',4);F(c,el(x,y-26,14),'#ffc84a');F(c,el(x,y-26,9),'#e8a81a');S(c,rr(x-68,y-60,136,14,4),'#d9a860',4);
  for(let i=0;i<8;i++)S(c,P(`M${x-72+i*18},${y-152}h18v20q-9,12 -18,0Z`),i%2?'#fff8ee':'#e2577a',3);S(c,rr(x-74,y-160,148,12,4),'#d9a860',3);papan(c,x,y-182,'Koperasi','#f7eee0',21,{b:'seng',j:'enamel',h:'#a5303a'})}
let JMN_=null;
function kopNpc(c){const x=995,y=640;if(cam.x>x+120||cam.x+VW<x-120)return;const p=JMN_||(JMN_=mini({d:NPCD.jamin.d,wear:NPCD.jamin.wear},{noSh:1}));c.save();c.beginPath();c.rect(x-47,y-118,94,58);c.clip();p.t=T;p.br=sin(T*2.1)*.014;p.eye=sin(T*.9)>.97?'closed':abs(me.x-x)<190?'happy':'open';p.arm=abs(me.x-x)<190?.7+sin(T*7)*.25:0;c.translate(x,y-20);c.scale(.52,.52);drawPet(c,p);c.restore()}
// ---------- tuyul ----------
// mampir malam-malam kalau tunainya banyak. Uangnya baru hilang kalau dia sampai ke pintu
let TYL=null,tylT=25;
function tuyulG(c,t,bawa,kaget){const j=sin(t*9);c.save();c.rotate(j*.05);
  for(const s of[-1,1])S(c,rr(s*11-7,-16+(s*j>0?-4:0),14,16,6),'#bfd3bd',3);S(c,el(0,-30,25,21),'#cfe0c9',5);S(c,P('M-25,-30Q0,-22 25,-30Q24,-11 8,-10L0,-15L-8,-10Q-24,-11 -25,-30Z'),'#fffaf2',4);
  for(const s of[-1,1])S(c,el(s*25,-34+(kaget?-16:s*j*3),7,10,s*-.5),'#cfe0c9',3);S(c,el(0,-66,35,31),'#dcead6',7);for(const s of[-1,1]){S(c,el(s*36,-64,7,10),'#cfe0c9',3);F(c,el(s*13,-64,8,kaget?11:10),'#fff');F(c,el(s*13+2,-62,4.6,6.4),INK);F(c,el(s*13+1,-65,2),'#fff');F(c,el(s*22,-52,5,3),'#f3a9b4')}
  L(c,P(kaget?'M-5,-48Q0,-54 5,-48':'M-8,-51Q0,-43 8,-51'),INK,4);L(c,P('M0,-97q3,-9 9,-8'),INK,4);if(bawa){S(c,P('M-20,-44C-46,-50 -58,-30 -50,-14C-42,-4 -22,-8 -18,-22Z'),'#d9a860',5);F(c,el(-36,-27,8),'#ffc84a')}c.restore()}
// yang dibawa: sekitar 60% tunai. Ditinggal pergi waktu dia lagi beraksi, tetap kebawa
const TYLB=[.55,.65];
function curiTuyul(tg){const n=Math.round(S_.koin*rnd(...TYLB));TYL=null;if(n>0){S_.koin-=n;hud();X.kalah();toast(tg?`Kamu pergi, tuyulnya bawa kabur ${rb(n)} koin. Yang di koperasi aman.`:`Tuyulnya bawa kabur ${rb(n)} koin. Yang di koperasi aman.`);S_.hri.ev.push(['ui:tuyul',`Tuyul bawa kabur ${rb(n)} koin tunai.`])}simpan()}
const rawanTuyul=()=>S_.koin>=200&&S_.lv>=3&&!gr('ronda');
function tuyulStep(dt){if(sceneName!=='home'){if(TYL&&TYL.hp>0){if(TYL.f==='masuk')S_.tyl=0;else return curiTuyul(1)}TYL=null;return}if(DLG||!$('#lapis').hidden)return;const t=TYL;
  if(!t){if(!malamH()||!rawanTuyul()||S_.tyl===S_.hg||mode&&mode!=='tidur'||DLG||tamu||ayam||!$('#lapis').hidden)return;tylT-=dt;if(tylT>0)return;tylT=rnd(20,60);S_.tyl=S_.hg;TYL={x:Hm.pt[1][0],y:684,t:0,hp:3,f:'masuk',dir:-1,kg:0};nada(900,.3,'sine',.1,-500);nada(700,.3,'sine',.08,300,.3);return}
  t.t+=dt;t.kg=Math.max(0,t.kg-dt);{const d=abs(Hm.pt[1][0]-t.x);t.y=lerp(684,796,clamp(d/170,0,1))}if(t.f==='masuk'){const q=me.x+(me.x<Hm.W/2?150:-150),d=q-t.x;t.dir=d>0?1:-1;t.x+=Math.sign(d)*Math.min(abs(d),dt*Math.max(150,Hm.W*.16));if(abs(d)<8){t.f='ambil';t.w=1.3;X.koin();toast('Ada tuyul! Ketuk 3 kali sebelum dia kabur!',1);if(mode!=='tidur'){me.dir=t.x>me.x?1:-1;me.muka('wow',1.6);me.talk(sifat()>2?'HEH! Itu uangku!':'Uangnya! Uangnya!')}}}
  else if(t.f==='ambil'){t.w-=dt;if(R()<dt*9)par({x:t.x,y:t.y-50,vx:rnd(-80,80),vy:rnd(-240,-140),g:800,l:.6,k:'ui:koin',r:22,vr:0,rot:0});if(t.w<0){t.f='kabur';t.v=abs(Hm.pt[1][0]-t.x)/5.4}}
  else{t.dir=1;if(t.kg<=0)t.x+=dt*(t.hp<=0?420:t.v);if(t.x>=Hm.pt[1][0]-6){if(t.hp>0){if(mode!=='tidur')me.muka('open',2,{m:'sad'});return curiTuyul()}TYL=null;simpan()}}}
const kenaTuyul=(x,y)=>TYL&&TYL.hp>0&&abs(TYL.x-x)<56+JARI&&y>TYL.y-116-JARI&&y<TYL.y+18+JARI;
function pukulTuyul(){const t=TYL;t.hp--;t.kg=.45;X.pop();nada(980,.16,'sine',.25,380);for(let i=0;i<5;i++)par({x:t.x,y:t.y-60,vx:rnd(-150,150),vy:rnd(-280,-120),g:700,l:.8,k:'ui:koin',r:24,vr:0,rot:0});if(t.f!=='kabur'){t.f='kabur';t.v=Math.max(60,abs(Hm.pt[1][0]-t.x)/5.4)}
  if(t.hp<=0){X.menang();koin(5,t.x,t.y-90);tulis(t.x,t.y-150,'Ampuuun!');toast('Uangnya selamat! Tuyulnya ninggalin 5 koin.',1);xp(6);betah(3);if(mode!=='tidur'){me.muka('happy',1.8,{arm:1});me.talk(sifat()>2?'Bilangin temanmu juga.':'Hus! Hus!')}}}
const gambarTuyul=c=>{const t=TYL;c.save();bayangG(c,t.x,t.y+2,54);c.globalAlpha=t.f==='masuk'?.86:1;c.translate(t.x,t.y-abs(sin(t.t*9))*6-(t.kg>0?sin((.45-t.kg)/.45*PI)*34:0));c.scale(t.dir,1);tuyulG(c,t.t,t.f!=='masuk'&&t.hp>0,t.kg>0||t.hp<=0);c.restore()};
document.head.insertAdjacentHTML('beforeend',`<style>
#koin{cursor:pointer;position:relative}#koin span{display:grid;line-height:1.05;text-align:left}#koin small{font-size:13px;font-weight:800;color:var(--talas)}#koin small:empty{display:none}#koin.ada::after{content:"";position:absolute;right:-4px;top:-4px;width:14px;height:14px;border-radius:50%;background:#e5324b;border:3px solid var(--santan)}
.dmt{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}.dmt>div{display:flex;align-items:center;gap:10px;border-radius:18px;padding:12px 14px;background:#fff0c2;font-weight:800}.dmt>div+div{background:#ece3fb}.dmt canvas{width:46px;height:46px;flex:none}.dmt span{line-height:1.15;font-size:14px;color:var(--soft)}.dmt b{display:block;white-space:nowrap;font:400 26px/1.05 "Cherry Bomb One",sans-serif;color:var(--ink);font-variant-numeric:tabular-nums}
.byr{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;background:#fbe3e6;border-radius:18px;padding:5px}.byr button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;border-radius:14px;padding:3px 8px;background:transparent;font-weight:800;color:var(--soft)}.byr button.on{background:var(--talas);color:#fff}.byr canvas{width:30px;height:30px;flex:none;background:#fff8ee;border-radius:50%;padding:2px;box-sizing:border-box}.byr span{line-height:1.05;font-size:13px;text-align:left}.byr b{display:block;font-size:17px}
#isi .aksi.dua{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}#isi .aksi.dua:has(>button:only-child){grid-template-columns:1fr}#isi .aksi.dua button{width:100%;min-height:52px;padding:6px 10px}#isi .aksi button:disabled{opacity:.5}
.jml{display:grid!important;grid-template-columns:repeat(4,1fr);gap:8px}#lapis .jml button{padding:4px}
.rzk.kp{margin-top:14px}.rzk.kp li{font-weight:600;line-height:1.3;font-size:15px}
.brk{display:flex;align-items:center;gap:12px;background:#ffe9ec;border-radius:18px;padding:10px 12px;margin-bottom:10px;line-height:1.3;font-size:14px}.brk canvas{width:54px;height:54px;flex:none}.brk span{flex:1}.brk b{display:block;font-size:16px}.brk button{flex:none;min-height:46px;padding:4px 14px;background:var(--kunyit)}.brk button.krg{background:#f6d3d9;color:#96586a}
.utg{display:flex;align-items:center;gap:14px;background:#ece3fb;border-radius:20px;padding:12px 16px;margin-bottom:12px;font-weight:700;line-height:1.35}.utg canvas{width:84px;height:84px;flex:none}.utg strong{display:block;font:400 34px/1.1 "Cherry Bomb One",sans-serif;color:var(--talas)}
#isi .bar{height:16px;border-radius:9px;background:#f3dbe0;overflow:hidden}#isi .bar u{display:block;height:100%;background:var(--pandan);border-radius:9px}
.pdh{display:flex;align-items:center;justify-content:center;gap:10px;margin:0 0 8px}.pdh canvas{width:138px;height:138px}.pdh i{width:0;height:0;border:13px solid transparent;border-left:19px solid var(--talas);border-right:0}
.kcl_{margin:0 0 6px!important;font-weight:800}
@media(max-width:430px){.dmt{gap:9px}.dmt>div{padding:10px;gap:8px}.dmt canvas{width:34px;height:34px}.dmt b{font-size:23px}}
@media(max-width:350px){.utg canvas{width:58px;height:58px}}
</style>`);
