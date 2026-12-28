// ===================================================================
// KERJA: jalanan (izin dulu ke Babeh, hasilnya bagi dua) dan kerja pakai ijazah.
// S_.krj = {iz hari game izin berlaku, mr hari game Babeh marah, h/s hari & jumlah kerja hari itu,
//           n berapa kali kerja tiap jenis, b nilai terbaik,
//           p pangkat 0-3, t hari mulai di pangkat itu, g giliran bagus di pangkat itu}
// ===================================================================
NPCD.udin={n:'Mang Udin',d:{w:'talas',t:'bebek',e:'pompom',c:'polos',m:'bulat',wg:1,bd:[1.08,1]},wear:{head:'caping',face:'kumis',body:'sarung'},s:1,pitch:.75};
NPCD.babeh={n:'Babeh Jali',d:{w:'kunyit',t:'beruang',e:'kucing',c:'polos',m:'ngantuk',wg:1,bd:[1.18,.95]},wear:{head:'kopiah',face:'kumis',body:'sarung'},s:1.02,pitch:.6};
Object.assign(UI,{
 kerja:c=>{L(c,P('M-14,-20V-31Q-14,-38 -7,-38H7Q14,-38 14,-31V-20'),'#7a4a2c',7);S(c,rr(-38,-21,76,54,9),'#c58a3f',7);F(c,rr(-38,0,76,7),'#8a5430');S(c,rr(-9,-5,18,17,4),'#ffc84a',3)},
 kentrung:c=>{c.rotate(.6);S(c,rr(-5,-46,10,52,3),'#8a5430',3);S(c,rr(-9,-54,18,13,4),'#6a3f2a',3);S(c,P('M0,-10C16,-10 18,4 12,10C24,16 20,40 0,40C-20,40 -24,16 -12,10C-18,4 -16,-10 0,-10Z'),'#e0a35a',6);F(c,el(0,15,7),'#5a3524');for(const x of[-2.5,0,2.5])L(c,P(`M${x},-44V32`),'#fff3dc',1.5)},
 tisu:c=>{S(c,rr(-36,-8,72,38,7),'#7fc4e8',6);F(c,rr(-36,6,72,9),'#fff8ee');S(c,P('M-17,-6C-24,-26 -10,-34 -4,-26C0,-42 14,-40 12,-27C24,-30 24,-12 17,-6Z'),'#fffdf8',5);F(c,rr(-18,-9,36,6,3),'#4f93b8')},
 sol:c=>{S(c,P('M-36,16C-38,-4 -30,-20 -24,-22L-6,-20C0,-6 12,0 26,2C38,4 38,14 36,18Z'),'#8a4a2c',7);S(c,rr(-38,16,76,10,4),'#f3e2c4',3);for(let i=0;i<6;i++)L(c,P(`M${-30+i*12},21h6`),'#c9503c',3);for(const x of[-10,-2,6])L(c,P(`M${x},-12l8,-5`),'#fff8ee',3)},
 kasir:c=>{S(c,P('M-36,34L-28,2H28L36,34Z'),'#e2577a',6);S(c,rr(-22,-34,44,24,5),'#4b2f86',4);c.fillStyle='#8ff0a0';c.font='800 17px Fredoka,sans-serif';c.textAlign='center';c.fillText('120',0,-16);S(c,rr(-4,-12,8,14,2),'#8a5f70',2);for(let i=0;i<3;i++)for(let j=0;j<2;j++)S(c,rr(-19+i*14,8+j*11,10,7,2),'#fff3ea',1)},
 wajan:c=>{S(c,rr(18,-7,28,11,5),'#6a3f2a',3);S(c,P('M-40,-8H26C26,18 10,28 -7,28C-24,28 -40,18 -40,-8Z'),'#4b4458',7);F(c,el(-7,-8,33,7),'#e8a63a');for(const[x,k]of[[-20,'#ffd98a'],[4,'#ffcf70']])S(c,el(x,-10,11,6),k,2);for(const x of[-16,4])L(c,P(`M${x},-22q6,-7 0,-14`),'rgba(75,33,54,.4)',3)},
 kurir:c=>{c.translate(0,34);c.scale(.4,.4);ITEM.motor.g(c);c.translate(-58,-86);S(c,rr(-38,-60,76,60,6),'#d9a860',6);F(c,rr(-6,-60,12,60),'#f3dfb8')},
 stempel:c=>{S(c,el(0,-26,15,13),'#a8452f',5);S(c,rr(-6,-20,12,22,3),'#8a3b2c',3);S(c,rr(-24,0,48,15,5),'#c9503c',5);S(c,rr(-31,22,62,13,3),'#fffdf3',3);L(c,P('M-14,29l6,4l12,-8'),'#4c9a5b',4)},
 peta:c=>{S(c,P('M-38,-24L-13,-34L13,-24L38,-34V24L13,34L-13,24L-38,34Z'),'#fff3cf',5);F(c,P('M-13,-34L13,-24V34L-13,24Z'),'#e4f0c9');L(c,P('M-28,18Q-14,-2 0,8T22,-8'),'#c58a3f',4);S(c,P('M22,-4C12,-16 16,-26 22,-26C28,-26 32,-16 22,-4Z'),'#e5324b',2)},
 lowong:c=>{for(const x of[-24,24])S(c,rr(x-4,-6,8,44,2),'#8a5430',3);S(c,rr(-38,-36,76,50,5),'#c58a3f',5);for(const[x,y,k,r]of[[-20,-16,'#fffdf3',-.08],[6,-18,'#ffe08a',.06],[24,-8,'#ffd3db',-.05]]){c.save();c.translate(x,y);c.rotate(r);S(c,rr(-9,-12,18,24,2),k,2);L(c,P('M-5,-4H5M-5,2H5'),'#8a5f70',2);c.restore()}}});
// u = upah paling kecil dan paling besar sebelum dibagi, ij = ijazah yang dibutuhkan, lv = level minimal
const KRJ={
 ngamen:{n:'Ngamen',ic:'ui:kentrung',u:[6,34],lv:1,t:'Ketuk nadanya pas sampai garis. Makin merdu, makin banyak yang nyawer.'},
 tisu:{n:'Jual tisu',ic:'ui:tisu',u:[8,42],lv:2,t:'Samperin mobil yang mau beli selama lampunya merah. Minggir sebelum hijau!'},
 sol:{n:'Sol sepatu',ic:'ui:sol',u:[8,46],lv:3,t:'Lem, jahit, semir. Sepatunya numpuk, waktunya mepet.'},
 kasir:{n:'Kasir toko',ic:'ui:kasir',u:[10,34],ij:1,bos:'Mang Udin',t:'Ambilkan pesanannya, lalu kasih kembalian yang pas.'},
 dapur:{n:'Tukang goreng',ic:'ui:wajan',u:[14,46],ij:2,bos:'Mbak Sri',t:'Goreng sampai matang, jangan sampai gosong. Pelanggannya nggak sabaran.'},
 kurir:{n:'Kurir paket',ic:'ui:kurir',u:[18,60],ij:3,bos:'Pak Kumis',t:'Ambil paket, hindari ayam, antar ke rumah yang benar.'},
 kantor:{n:'Staf koperasi',ic:'ui:stempel',u:[26,82],ij:4,bos:'Bang Jamin',t:'Baca aturannya, lalu terima atau tolak pengajuannya.'}};
// ---------- jenjang karir ----------
// u = pengali upah (naiknya cuma sekitar 12% tiap jenjang), hr = masa kerja minimal, gl = giliran bagus, nl = nilai yang dihitung bagus
const PKT=[{n:'Magang',u:1},{n:'Tetap',u:1.12,hr:4,gl:4,nl:55},{n:'Senior',u:1.25,hr:10,gl:9,nl:65},{n:'Andalan',u:1.4,hr:20,gl:16,nl:75}];
// [jabatan, mesin mini gamenya]. 'asli' = mini game bawaan kerjaan itu
const JNJ={
 ngamen:[['Pengamen kampung','asli'],['Pengamen pasar','ingat'],['Biduan hajatan','goyang'],['Artis kampung','jaga']],
 tisu:[['Tukang tisu','asli'],['Juragan tisu','takar'],['Juragan kios','tawar'],['Bos grosir','tumpuk']],
 sol:[['Tukang sol','asli'],['Pemilik kios sol','cari'],['Ahli semir','racik'],['Dokter sepatu','pilah']],
 kasir:[['Kasir','asli'],['Penata rak','pilah'],['Penjaga gudang','cari'],['Kepala toko','hitung']],
 dapur:[['Tukang goreng','asli'],['Juru masak','ingat'],['Peracik bumbu','takar'],['Kepala dapur','jaga']],
 kurir:[['Kurir','asli'],['Tukang sortir','pilah'],['Pengatur rute','rute'],['Kepala muatan','muat']],
 kantor:[['Staf','asli'],['Teller','hitung'],['Penjaga arsip','cari'],['Manajer','tawar']]};
const pkK=k=>S_.krj.p[k]||0,pangkat=k=>PKT[pkK(k)];
// permintaan bos: t kalimat pendek, n jumlahnya, c yang sudah ada, b diambil waktu naik pangkat, kt omongan bosnya
const mknA=f=>Object.keys(S_.food).filter(k=>S_.food[k]>0&&FOOD[k]&&!FOOD[k].obat&&(!f||f(k))),jmA=f=>mknA(f).reduce((a,k)=>a+S_.food[k],0);
const ambA=(n,f)=>{for(const k of mknA(f).sort((a,b)=>FOOD[a].jual-FOOD[b].jual))while(n>0&&S_.food[k]>0){S_.food[k]--;n--}};
const rqMk=(n,t,f)=>({t,n,c:()=>jmA(f),b:()=>ambA(n,f),ic:'ui:perut'}),rqAh=(k,n)=>({t:`Keahlian ${AHLI[k][0].toLowerCase()} tingkat ${n}`,n,c:()=>ahli(k),ic:AHLI[k][1]}),rqKo=(n,t)=>({t:`${t} ${rb(n)} koin`,n,c:()=>uangL(),b:()=>bayar(n,{saldo:1,polos:1}),ic:'ui:koin'}),rqBh=(k,n,t)=>({t,n,c:()=>S_.bahan[k],b:()=>{S_.bahan[k]-=n},ic:'ui:'+k}),rqIt=(L_,t,ic_)=>({t,n:1,c:()=>L_.some(k=>S_.inv[k]>0||S_.items.some(i=>i.k===k))?1:0,ic:ic_}),rqSv=n=>({t:`Tabungan ${rb(n)} koin di koperasi`,n,c:()=>S_.bank,ic:'ui:bank'}),rqRs=n=>({t:`Bisa masak ${n} resep`,n,c:()=>Object.keys(S_.rsp).length,ic:'ui:wajan'}),rqDk=(k,n)=>({t:`Akrab sama ${nW(k)}`,n,c:()=>Math.floor(S_.dk[k]||0),ic:'np:'+k}),rqMn=n=>({t:`Menang lomba ${n} kali`,n,c:()=>jmlMenang(),ic:'ui:krupuk'});
const KRQ={
 ngamen:()=>[rqMk(4,'Traktir Babeh 4 makanan'),rqAh('gaul',4),rqIt(['gitar','orgen','piano','gong'],'Punya alat musik di rumah','it:gitar')],
 tisu:()=>[rqKo(120,'Modal kios'),rqAh('kerja',4),rqKo(900,'Modal grosir')],
 sol:()=>[rqBh('kayu',12,'12 kayu buat kotak perkakas'),rqMn(8),rqKo(700,'Modal mesin jahit')],
 kasir:()=>[rqMk(8,'Setor 8 hasil kebun ke rak',k=>!!BIBIT[k]),rqAh('gaul',4),rqSv(1500)],
 dapur:()=>[rqRs(3),rqAh('masak',5),rqRs(11)],
 kurir:()=>[rqBh('bata',14,'14 bata buat benerin jalan'),rqDk('kumis',40),rqIt(['motor'],'Punya motor sendiri','it:motor')],
 kantor:()=>[rqSv(2500),rqAh('kerja',7),rqSv(12000)]};
const bosK=k=>({kasir:'udin',dapur:'sri',kurir:'kumis',kantor:'jamin'})[k]||'babeh';
const hariK=k=>Math.max(0,S_.hg-(S_.krj.t[k]||S_.hg));
// tiga syarat ke jenjang berikutnya: [kalimat, sudah, perlu, ikon]
function syaratK(k){const i=pkK(k)+1,P_=PKT[i];if(!P_||!S_.krj.n[k])return null;const q=KRQ[k]()[i-1];return[[`Masa kerja ${P_.hr} hari`,hariK(k),P_.hr,'ui:kalender'],[`${P_.gl} giliran dengan nilai ${P_.nl} ke atas`,S_.krj.g[k]||0,P_.gl,'ui:bintang'],[q.t,q.c(),q.n,q.ic]]}
const siapNK=k=>{const L_=syaratK(k);return!!L_&&L_.every(a=>a[1]>=a[2])};
// tugas hari ini: kebanyakan tugas jabatan sekarang, kadang disuruh bantu pekerjaan yang dulu
const tugasK=k=>{const p=pkK(k),r=acakTetap('tg'+k+S_.hg+S_.id);return JNJ[k][!p||r<.62?p:Math.floor((r-.62)/.38*p)]};
const namaGm=(k,g_)=>g_==='asli'?KRJ[k].n:GMK[g_].n;
// jam buka tiap kerjaan: [mulai paling pagi, mulai paling sore]. Satu giliran per hari untuk tiap kerjaan
const JKR={ngamen:[8,20],tisu:[6,18],sol:[8,17],kasir:[7,17],dapur:[6,16],kurir:[8,16],kantor:[8,11]};
const LBR_=['kantor']; // hari Minggu libur
const bukaKr=k=>S_.tod>=JKR[k][0]&&S_.tod<=JKR[k][1]&&!(LBR_.includes(k)&&tgl().hr===6);
const JATAH=1;
const krjBaru=()=>({iz:0,mr:0,h:0,s:0,n:{},b:{},p:{},t:{},g:{}});
function bersihKrj(s,bl,hg=1){const o=krjBaru();if(!s||typeof s!=='object')return o;for(const k of['iz','mr','h'])o[k]=bl(s[k],0,0,1e6);o.s=bl(s.s,0,0,999);for(const k in KRJ){if(s.n&&+s.n[k]>0)o.n[k]=bl(s.n[k],0,0,1e5);if(s.b&&+s.b[k]>0)o.b[k]=bl(s.b[k],0,0,100);
  // simpanan lama belum punya jenjang: pangkatnya diambil dari jumlah kerjanya dulu
  const n=o.n[k]||0;o.p[k]=s.p?bl(s.p[k],0,0,3):n>=25?3:n>=12?2:n>=4?1:0;if(!o.p[k])delete o.p[k];if(n){o.t[k]=s.t&&+s.t[k]>0?bl(s.t[k],0,0,1e6):hg;o.g[k]=s.g?bl(s.g[k],0,0,999):0}}return o}
const izinAda=()=>S_.krj.iz===S_.hg,marahB=()=>S_.krj.mr===S_.hg;
const sudahKr=k=>kaliH('kr_'+k)>=JATAH;
const bukaJ=k=>{const J=KRJ[k];return J.ij?S_.skl.l>=J.ij:S_.lv>=J.lv};
const kaliU=k=>{const j=JRS[S_.skl.jr];return pangkat(k).u*(j&&j.kj===k&&S_.skl.l>=4?1.2:1)*(1+ahli('kerja')*.03+(jago('kerja',9)?.1:0))};
const maksU=k=>Math.round(KRJ[k].u[1]*kaliU(k)/(KRJ[k].ij?1:2));
const minU=k=>Math.max(1,Math.round(KRJ[k].u[0]*kaliU(k)/(KRJ[k].ij?1:2)));
// ---------- papan kerja ----------
const izinH=()=>{const r=acakTetap('izin'+S_.hg+S_.id);return r<.28?'gratis':r<.52?'makan':r<.72?'joget':'titip'};
function bukaKerja(tab){if(DLG)return;if(!S_.krn){S_.krn=1;simpan();dialog({ic:'np:babeh',nm:'Babeh Jali',t:['Eh, eh. Mau ngapain di mari? Ini lapak Babeh, dari zaman jalannya masih tanah.',`${S_.nama} mau kerja? Boleh. Tapi izin dulu ke Babeh tiap hari. Hasilnya bagi dua. Adil, kan?`,'Kalau mau kerja yang kantoran, sekolah dulu sana. Ijazahnya ditempel di papan ini.'],b:[['','Iya, Beh']]}).then(()=>bukaKerja(tab));return}
  lembar('Papan kerja',[['jalan','Jalanan'],['ijazah','Pakai ijazah']],isiKerja,tab||(S_.skl.l?'ijazah':'jalan'),()=>`${ic('np:babeh')}<div><h2>Papan kerja</h2><span class="lv">Babeh Jali, yang punya lapak</span></div>`)}
function isiKerja(t){const jl=t==='jalan',L_=Object.keys(KRJ).filter(k=>!!KRJ[k].ij!==jl);
  const iz=!jl?'':marahB()?`<div class="izn mr">${ic('np:babeh')}<span><b>Babeh lagi ngambek</b>Kamu ketahuan mangkal diam-diam. Besok baru boleh minta izin lagi.</span></div>`:izinAda()?`<div class="izn ok">${ic('ui:cek')}<span><b>Sudah izin hari ini</b>Hasilnya bagi dua sama Babeh.</span></div>`:`<div class="izn">${ic('np:babeh')}<span><b>${titipan()?'Babeh nitip sesuatu':'Belum izin hari ini'}</b>${titipan()?S_.bbh.b?'Titipannya sudah di tangan.':'Belinya di warung Mang Udin, bagian Makanan.':'Tanpa izin, Babeh bisa nongol kapan saja.'}</span><button data-a="krj|izin">${titipan()&&S_.bbh.b?'Kasih':titipan()?'Batal':'Minta izin'}</button></div>`;
  return`${iz}${jl?kartuBbh():''}<p class="byk" style="justify-content:flex-start">Tiap kerjaan cuma satu giliran sehari.</p>${L_.map(k=>{const J=KRJ[k],b=bukaJ(k),sd=sudahKr(k),bk=bukaKr(k),n=S_.krj.n[k]||0,sp=b&&siapNK(k),[jb,gm]=b?tugasK(k):[];return`<div class="krj${b?'':' kci'}">${ic(J.ic)}<span><b>${n?JNJ[k][pkK(k)][0]:J.n}</b>${b&&n?gm==='asli'?J.t:`Hari ini: ${namaGm(k,gm).toLowerCase()}. ${GMK[gm].t[k]?GMK[gm].t[k][0]:GMK[gm].t._[0]}`:J.t}<span class="lbl">${b?lbl(`${ic('ui:koin')}${minU(k)}–${maksU(k)}`,'ik')+lbl(ic('ui:jam')+lamaJ(jmK(k)),'ik')+lbl(ic('ui:energi')+tg(k),'ik')+(bk?'':lbl(k==='kantor'&&tgl().hr===6?'Minggu libur':`mulai jam ${jamS(JKR[k][0])} sampai ${jamS(JKR[k][1])}`,'cr')):lbl(J.ij?`butuh ${ITEM['ijazah'+J.ij].n.replace('Ijazah','ijazah')}`:`mulai level ${J.lv}`,'cr')}</span>${b&&n?`<button class="krb${sp?' sp':''}" data-a="krj|karir|${k}">${bintangT(pkK(k)+1,4)}<i>${sp?'Bisa naik pangkat!':'Karir'}</i></button>`:''}</span><button data-a="krj|mulai|${k}" ${b&&!sd&&bk?'':'disabled'}>${!b?ic('ui:kunci'):sd?'Besok lagi':bk?'Kerja':'Belum buka'}</button></div>`}).join('')}${jl||S_.skl.l>=4?'':`<div class="aksi"><button class="kue" data-a="krj|sekolah">Ke sekolah</button></div>`}`}
const KRF={
 buka(t){tutup.f=null;bukaKerja(t)},sekolah(){tutup.f=null;tutup();sceneName==='desa'?jalanKe('sekolah'):pergi('desa','sekolah')},
 izin(){if(izinAda()||marahB())return;const tt=titipan(),m=tt?'titip':izinH(),mk=Object.keys(FOOD).filter(k=>S_.food[k]>0&&!FOOD[k].obat);tutup.f=null;tutup();
  const jadi=(t,b)=>dialog({ic:'np:babeh',nm:'Babeh Jali',t,b:[['ok',b]]}).then(()=>{S_.krj.iz=S_.hg;X.menang();emit('izin');simpan();toast('Sudah diizinin! Berlaku sampai besok pagi.',1);bukaKerja('jalan')});
  if(m==='gratis')return void jadi([pick(['Mau mangkal? Boleh. Babeh lagi baik hati, tadi menang catur.','Ya udah sana. Jangan bikin macet, jangan bikin ribut.','Boleh. Tapi kalau ada yang nanya, bilang keponakan Babeh.'])],'Makasih, Beh');
  if(m==='titip'){if(tt&&S_.bbh.b)return void jadi(terimaTtb(),'Siap, Beh');if(tt){S_.bbh.r=0;S_.krj.iz=0;simpan();return bukaKerja('jalan')}return void dialog({ic:'np:babeh',nm:'Babeh Jali',t:[TTB[ttbHari()].m],b:[['ya','Oke, Beh'],['','Nanti dulu']]}).then(j=>{if(j){S_.bbh.r=S_.hg;S_.bbh.b='';simpan();toast('Belinya di toko Mang Udin, bagian Makanan.')}bukaKerja('jalan')})}
  if(m==='joget')return void dialog({ic:'np:babeh',nm:'Babeh Jali',t:['Babeh lagi suntuk. Coba hibur dulu. Joget kek, apa kek.'],b:[['ya','Joget'],['','Nanti dulu']]}).then(j=>{if(!j)return bukaKerja('jalan');emot(me,pick(['joget','samba','goyang']));const my=tok;jeda(3).then(()=>{if(tok===my)jadi(['Hahaha! Kayak bebek kesetrum. Ya udah, boleh.'],'Makasih, Beh')})});
  dialog({ic:'np:babeh',nm:'Babeh Jali',t:['Boleh aja. Tapi perut Babeh bunyi, nih. Bawa makanan nggak?'],b:mk.length?[['ya',`Kasih ${FOOD[mk[0]].n.toLowerCase()}`],['','Nanti dulu']]:[['','Aduh, nggak bawa']]}).then(j=>{if(!j){if(!mk.length)toast('Beli makanan dulu di Mang Udin, terus balik ke sini.');return bukaKerja('jalan')}if(!(S_.food[mk[0]]>0))return;S_.food[mk[0]]--;jadi([`Nah, gitu. ${FOOD[mk[0]].n} dari kamu Babeh terima. Sana, mangkal.`],'Makasih, Beh')})},
 mulai(k){const J=KRJ[k];if(!J||!bukaJ(k))return;lunasi();if(!wangi())return;if(sudahKr(k)||!bukaKr(k)){toast(sudahKr(k)?'Yang ini sudah hari ini. Besok lagi, ya.':`${J.n} mulainya jam ${jamS(JKR[k][0])} sampai ${jamS(JKR[k][1])}.`);return}if(!bisa(k))return tutup();if(!J.ij&&!izinAda()){lembar('Belum izin',null,()=>`<div class="hasil">${ic('np:babeh')}<p>${marahB()?'Babeh masih ngambek hari ini. Kalau nekat, dia pasti ngawasin.':'Kamu belum izin ke Babeh. Kalau diam-diam, uangnya nggak dibagi. Tapi kalau ketahuan, peluang kaburnya cuma satu dari lima. Ketangkap berarti hasilnya hangus, dan semua kebutuhannya turun.'}</p><div class="aksi"><button class="kue" data-a="krj|nekat|${k}">Diam-diam aja</button>${marahB()?'<button class="kue utama" data-a="krj|buka|jalan">Nggak jadi</button>':'<button class="kue utama" data-a="krj|izin">Minta izin</button>'}</div></div>`);return}tutup.f=null;tutup();masukKr(k)},
 karir(k){tutup.f=null;bukaKarir(k)},
 naik(k){if(!siapNK(k))return;naikPk(k)},
 nekat(k){if(!KRJ[k]||KRJ[k].ij||!bukaJ(k)||sudahKr(k)||!bisa(k))return;tutup.f=null;tutup();masukKr(k,{nk:1})},
 lagi(k){tutup.f=null;tutup();KRF.mulai(k)}};
AKSI.krj=(f,...a)=>KRF[f]&&KRF[f](...a);
// ---------- upah. v = 0 sampai 100 ----------
// uangnya nunggu di buku catatan sampai tombol Ambil ditekan, jadi tidak hilang kalau jendelanya ditutup
function gajian(k,v,ket,o={}){const sn=sceneName,J=KRJ[k],q=S_.krj,P1=PKT[pkK(k)+1];v=clamp(Math.round(v),0,100);q.h=S_.hg;q.s=0;tambahH('kr_'+k);// upah kotornya dinaikkan 12%, jadi sesudah dipotong pajak yang dibawa pulang tetap sepadan
  const kotor=v<5?0:Math.max(1,Math.round(lerp(J.u[0],J.u[1],v/100)*kaliU(k)*1.12)),bg=J.ij||o.lolos?0:Math.floor(kotor/2),dp=kotor-bg,pj=o.hangus||dp<2?0:Math.max(1,Math.round(dp*PPN)),cc=o.hangus||!telatSht()?0:Math.min(S_.sht.th,Math.floor((dp-pj)/4)),n=o.hangus?0:dp-pj-cc;if(pj){S_.pjk=(S_.pjk||0)+pj;S_.pjb=(S_.pjb||0)+pj}if(cc){S_.sht.th-=cc;if(S_.sht.th<=0)S_.sht.td=0}
  
  if(v>=35&&!o.hangus){q.n[k]=(q.n[k]||0)+1;if(!q.t[k])q.t[k]=S_.hg;if(P1&&v>=P1.nl)q.g[k]=(q.g[k]||0)+1;emit('kerja');emit('kerja_'+k);if(!J.ij)emit('kerjajalan');ahliX('kerja',8+(J.ij||0)*2)}const pk1=pangkat(k),bg_=P1&&!o.hangus&&q.n[k],rk=v>(q.b[k]||0);if(rk&&!o.hangus)q.b[k]=v;betah(1);const cp=capek('kerja',J.ij===4?.8:1);if(n)titip('Upah '+J.n.toLowerCase(),{koin:n,x:6+Math.round(v/12)});else xp(2);simpan();hud();
  jeda(1.1).then(()=>{if(sceneName!==sn)return;tutup.f=()=>pergi('desa','lapak');lembar(o.hangus?'Ketahuan Babeh!':v>=80?'Kerja bagus!':v>=45?'Lumayan!':'Capek, ya?',null,()=>{const e=n?S_.nunggu.findIndex(a=>a.t==='Upah '+J.n.toLowerCase()&&a.koin===n):-1;return`<div class="hasil">${o.hangus?ic('np:babeh'):bt3(nBt(v))}<strong>${o.hangus?'Hangus':`+<b data-hit="${n}">${n}</b> koin`}</strong>${rk&&!o.hangus&&v>=45&&q.n[k]>1?'<em class="rkb">Rekor baru!</em>':''}<p>${ket}</p>
   ${o.hangus?'<p>Babeh geleng-geleng, terus malah ngasih permen. Dia lemes: semua kebutuhannya turun 15.</p>':`<ul class="rinci"><li><span>Hasil</span><b>${kotor}</b></li>${bg?`<li><span>Bagian Babeh</span><b>−${bg}</b></li>`:o.lolos?'<li><span>Lolos dari Babeh</span><b>utuh</b></li>':''}${pj?`<li class="pjr"><span>${ic('ui:pajak')}Pajak pemerintah 11%</span><b>−${pj}</b></li>`:''}${cc?`<li class="pjr"><span>Cicilan puskesmas</span><b>−${cc}</b></li>`:''}${pk1.u>1?`<li><span>${JNJ[k][pkK(k)][0]}</span><b>+${Math.round((pk1.u-1)*100)}%</b></li>`:''}</ul>`}${bg_?siapNK(k)?'<p class="nkp">Syaratnya lengkap! Ajukan naik pangkat di papan kerja.</p>':`<p class="cil">Nilai ${v}. ${v>=P1.nl?'Giliran bagus!':`Butuh ${P1.nl} biar dihitung giliran bagus.`} ${Math.min(q.g[k]||0,P1.gl)} dari ${P1.gl} buat jadi ${JNJ[k][pkK(k)+1][0].toLowerCase()}.</p>`:''}${barCapek(cp,'Capek habis kerja')}
   <div class="aksi">${e>=0?`<button class="kue utama" data-a="klaim|ng|${e}">Ambil upah</button>`:`<button class="kue utama" data-a="tutup">Selesai</button>`}</div></div>`})})}
// awal semua mini game kerja
function siapKerja(k,o,pet){siapkan({s:1,...pet});$('#back span').textContent='Berhenti';g={on:0,t:0,k,lvl:Math.min(8,((S_.krj.n||{})[k]||0)/2.5),nk:o&&o.nk?1:0,rz:null,TB:[],fin:0};if(g.nk)g.rt=marahB()||R()<.75?rnd(.4,.7):9;hitung()}
const usaiKerja=(v,ket,o)=>{if(!g||g.fin)return;g.fin=1;g.on=0;me.muka(o&&o.hangus?'wow':v>=45?'happy':'open',4,o&&o.hangus?{}:v>=45?{arm:1}:{m:'sad'});(o&&o.hangus||v<35?X.kalah:X.menang)();gajian(g.k,v,ket,o)};
// ---------- jendela karir ----------
const masukKr=(k,o={})=>{const[,gm]=tugasK(k);gm==='asli'?pergi(k,o):pergi('karir',{...o,k,g:gm})};
const bukaKarir=k=>lembar('Karir',null,()=>isiKarir(k),null,()=>`${ic(KRJ[k].ic)}<div><h2>Karir</h2><span class="lv">${KRJ[k].n}, bosnya ${NPCD[bosK(k)].n}</span></div>`);
function isiKarir(k){const p=pkK(k),L_=syaratK(k),sp=siapNK(k);return`<div class="tgk">${JNJ[k].map(([n,m],i)=>`<div class="${i<p?'dah':i===p?'kini':''}"><em>${i<p?ic('ui:cek'):i+1}</em><span><b>${n}</b><small>${PKT[i].n}. ${i<=p+1?namaGm(k,m):'Tugasnya rahasia dulu'}${i?`, upah +${Math.round((PKT[i].u-1)*100)}%`:''}</small></span>${i===p?'<i>Sekarang</i>':''}</div>`).join('')}</div>
 ${L_?`${judulK(`Syarat jadi ${JNJ[k][p+1][0].toLowerCase()}`)}<div class="syk">${L_.map(([t,a,n,i])=>{const ok=a>=n;return`<div class="${ok?'ok':''}">${ic(i)}<span><b>${t}</b><i><u style="width:${clamp(a/n*100,0,100)}%"></u></i></span><em>${ok?ic('ui:cek'):`${rb(Math.max(0,a))}/${rb(n)}`}</em></div>`}).join('')}</div>`:p>=3?`<div class="hasil">${ic('ui:jago')}<p>Sudah di puncak. ${NPCD[bosK(k)].n} sampai minta diajarin.</p></div>`:'<p>Kerja dulu sekali, baru karirnya dimulai.</p>'}
 <div class="aksi"><button class="kue" data-a="krj|buka|${KRJ[k].ij?'ijazah':'jalan'}">Papan kerja</button>${L_?`<button class="kue utama" data-a="krj|naik|${k}" ${sp?'':'disabled'}>${sp?'Ajukan naik pangkat':'Belum lengkap'}</button>`:''}</div>`}
function naikPk(k){const p=pkK(k)+1,q=KRQ[k]()[p-1],[jb,gm]=JNJ[k][p],b=bosK(k);if(q.b)q.b();S_.krj.p[k]=p;S_.krj.t[k]=S_.hg;S_.krj.g[k]=0;catatH(KRJ[k].ic,`${KRJ[k].n}: naik jadi ${jb}.`);xp(25*p+(KRJ[k].ij||0)*10);emit('naikpangkat');betah(3);simpan();hud();tutup.f=null;tutup();
 dialog({ic:'np:'+b,nm:NPCD[b].n,t:[pick(['Saya perhatikan kerjamu. Rapi. Kecuali yang waktu itu.','Jujur, saya nggak nyangka kamu bisa sejauh ini.','Dulu kamu tidur di kardus. Sekarang lihat.']),`Mulai hari ini kamu ${jb.toLowerCase()}. Tugasnya beda: ${GMK[gm].n.toLowerCase()}. ${(GMK[gm].t[k]||GMK[gm].t._)[0]}`,'Gajinya naik dikit. Dikit, ya. Jangan langsung beli kulkas dua pintu.'],b:[['ok','Siap, bos']]}).then(()=>{X.naik();me.muka('happy',2.4,{arm:1});bintang(me.x,me.y-160,30);toast(`Sekarang kamu ${jb.toLowerCase()}!`,1);bukaKarir(k)})}
// ---------- Babeh nongol: cuma kalau mangkal diam-diam ----------
let razia=function(dt,u,v,ket){if(!g.nk)return false;const z=g.rz;if(!z){if(u<g.rt||!g.on)return false;g.rz={t:2.8,n:0,x:-1};X.kalah();nada(1700,.5,'square',.09,300);nada(1700,.5,'square',.09,300,.6);besar('BABEH!','#ff8fa8');return true}
  if(z.ok){z.a+=dt;return true}z.t-=dt;z.g=Math.max(0,(z.g||0)-dt);if(z.n>=9){z.ok=1;z.a=0;X.naik();usaiKerja(v,'Kabur lewat gang sempit, nyenggol jemuran, selamat! '+ket,{lolos:1})}else if(z.t<=0){z.ok=1;z.a=0;S_.krj.mr=S_.hg;usaiKerja(v,'Kurang cepat kaburnya.',{hangus:1})}return true}
let raziaTap=function(){const z=g&&g.rz;if(!z)return false;if(!z.ok){z.n++;z.g=.12;X.lompat();me.sv+=2.5}return true};
let raziaG=function(c){const z=g&&g.rz;if(!z||z.ok)return;const L_=LYR(520);c.save();c.globalAlpha=.55;F(c,rr(cam.x-10,L_.y0-10,VW+20,VH+20),'#4b2136');c.restore();const p=DIAM.razia||(DIAM.razia=npc('babeh',{}));p.t=T;p.eye='kencang';p.arm=.7+.3*sin(T*20);p.s=1.5;p.dir=1;p.x=L_.cx+sin(T*18)*5;p.y=L_.y0+VH*.5+60;drawPet(c,p);tgn(c,'BABEH DATANG!',L_.cx,L_.y0+VH*.5+128,Math.min(54,VW*.11),'#ffd23f');
  const b={x:L_.cx-150+(z.g>0?rnd(-4,4):0),y:L_.y0+VH*.5+160,w:300,h:88,t:'KABUR!',z:46,k:'#ffbf2e',a:'#ffe08a',d:'#d8940c',p:z.g};tbK(c,b);const w=300;F(c,rr(L_.cx-w/2,b.y+118,w,20,10),'#fff8ee');F(c,rr(L_.cx-w/2+3,b.y+121,Math.max(14,(w-6)*z.n/9),14,7),'#4c9a5b');tgn(c,`Ketuk cepat! ${Math.max(0,z.t).toFixed(1)} detik`,L_.cx,b.y+172,26)}
// ---------- lapaknya di kampung ----------
function lapakLuar(c,x,y){if(!lht(x,230))return;jatuhB(c,x,y,290,236);for(const u of[-140,140])tapak(c,x+u,y+2,24);for(const u of[52,132])tapak(c,x+u,y+2,16);tapak(c,x-76,y+2,124,.2);
  for(const u of[-140,140])S(c,rr(x+u-6,y-190,12,192,3),'#8a5430',4);S(c,P(`M${x-176},${y-176}L${x-120},${y-236}H${x+132}L${x+176},${y-176}Q${x+88},${y-160} ${x},${y-174}T${x-176},${y-176}Z`),'#3f7fc4',8,c=>{for(let i=0;i<8;i++)F(c,pg(x-176+i*48,y-240,x-156+i*48,y-240,x-168+i*48,y-150,x-196+i*48,y-150),'rgba(255,255,255,.34)')});
  // papan lowongan
  for(const u of[52,132])S(c,rr(x+u-4,y-60,8,62,2),'#6a3f2a',3);S(c,rr(x+38,y-146,108,92,5),'#c58a3f',6);for(const[a,b,w,h,k,r]of[[66,-118,34,40,'#fffdf3',-.06],[104,-122,30,34,'#ffe08a',.05],[122,-84,28,30,'#ffd3db',-.04],[82,-78,38,24,'#d9f0d3',.03]]){c.save();c.translate(x+a,y+b);c.rotate(r);S(c,rr(-w/2,-h/2,w,h,2),k,2);for(let i=0;i<2;i++)L(c,P(`M${-w/2+5},${-4+i*8}H${w/2-6}`),'#a98a98',2);F(c,el(0,-h/2+3,2.6),'#e5324b');c.restore()}
  // bale, kopi, radio
  S(c,rr(x-138,y-44,128,14,3),'#c98d52',4);for(const u of[-130,-22])S(c,rr(x+u,y-32,10,34,2),'#8a5636',3);S(c,rr(x-126,y-66,40,24,4),'#e2577a',4);F(c,el(x-114,y-54,7),'#4b2136');L(c,P(`M${x-92},${y-66}l10,-18`),'#8a5f70',3);S(c,rr(x-40,y-58,15,15,3),'#fff8ee',3);
  papan(c,x-10,y-208,'Lapak Babeh','#fff3ea',22)}
document.head.insertAdjacentHTML('beforeend',`<style>
.izn{display:flex;align-items:center;gap:12px;background:#fff0c2;border-radius:18px;padding:10px 14px 10px 10px;margin-bottom:10px;font-size:14px;line-height:1.3}.izn.ok{background:#dff0d8}.izn.mr{background:#ffd9dd}.izn canvas{width:54px;height:54px;flex:none}.izn.ok canvas{width:38px;height:38px;margin:0 6px}.izn span{flex:1}.izn b{display:block;font:400 19px/1.15 "Cherry Bomb One",sans-serif}.izn button{flex:none;min-height:46px;padding:4px 14px;border-radius:14px;background:var(--talas);color:#fff;font-weight:800}
.krb{display:inline-flex;align-items:center;gap:8px;min-height:36px;margin-top:7px;padding:3px 12px 3px 8px;border-radius:18px;background:#fff8f0;font-weight:800;font-size:14px}.krb i{font-style:normal}.krb.sp{background:var(--pandan);color:#fff}
.tgk{display:grid;gap:7px}.tgk>div{display:flex;align-items:center;gap:12px;background:#fbeef0;border-radius:17px;padding:9px 14px 9px 9px;color:var(--soft)}.tgk em{flex:none;width:42px;height:42px;border-radius:50%;background:#fff;display:grid;place-items:center;font:400 22px/1 "Cherry Bomb One",sans-serif}.tgk em canvas{width:28px;height:28px}.tgk span{flex:1;min-width:0}.tgk b{display:block;font:400 20px/1.15 "Cherry Bomb One",sans-serif}.tgk small{font-size:13.5px;line-height:1.25}.tgk i{font-style:normal;font-weight:800;font-size:13px;background:var(--talas);color:#fff;border-radius:10px;padding:5px 9px}.tgk .dah{background:#dff0d8;color:var(--ink)}.tgk .kini{background:#ffe08a;color:var(--ink)}
.syk{display:grid;gap:8px;margin-bottom:12px}.syk>div{display:flex;align-items:center;gap:11px;background:#ffe9ec;border-radius:17px;padding:9px 12px 9px 9px}.syk>div>canvas{width:44px;height:44px;flex:none}.syk span{flex:1;min-width:0}.syk b{display:block;font-size:15.5px;line-height:1.2;margin-bottom:5px}.syk i{display:block;height:11px;border-radius:7px;background:rgba(75,33,54,.13);overflow:hidden}.syk u{display:block;height:100%;background:var(--kunyit);border-radius:7px}.syk em{flex:none;font-style:normal;font-weight:800;font-size:15px;min-width:52px;text-align:right}.syk em canvas{width:30px;height:30px}.syk .ok{background:#dff0d8}.syk .ok u{background:var(--pandan)}
.jth{display:flex;align-items:center;gap:10px;font-size:14px;line-height:1.3;margin:0 4px 12px;color:var(--soft)}.jth canvas{width:32px;height:32px;flex:none}.jth b{color:var(--ink)}
.krj{display:flex;align-items:center;gap:12px;background:#ffe9ec;border-radius:20px;padding:10px 12px 10px 10px;margin-bottom:10px;font-size:14px;line-height:1.3}.krj>canvas{width:72px;height:72px;flex:none;background:#fff8f0;border-radius:16px;padding:4px;box-sizing:border-box}.krj>span{flex:1;min-width:0}.krj b{display:block;font:400 21px/1.15 "Cherry Bomb One",sans-serif}.krj .lbl{justify-content:flex-start;margin-top:5px}.krj .lbl{gap:4px 9px}.krj .lbl .ik{padding:0;gap:3px;white-space:nowrap}.krj .lbl .ik canvas{width:19px!important;height:19px!important}.krj>button{flex:none;min-width:74px;min-height:50px;border-radius:15px;background:var(--kunyit);font-weight:800;font-size:16px;display:grid;place-items:center}.krj>button canvas{width:28px;height:28px}.krj.kci>canvas{filter:grayscale(.7);opacity:.5}.krj.kci>button{background:#f1dfe2}
.krj button:disabled{font-size:14px;line-height:1.15;white-space:normal;padding:4px 8px;width:76px}.rinci{list-style:none;margin:0 auto 6px;padding:8px 16px;background:#fff0c2;border-radius:16px;width:100%;max-width:340px;box-sizing:border-box}.rinci li{display:flex;justify-content:space-between;gap:12px;padding:4px 0;font-weight:700;text-align:left}.rinci b{font:400 20px/1.2 "Cherry Bomb One",sans-serif}.nkp{background:var(--kunyit);border-radius:14px;padding:8px 14px!important}
@media(max-width:420px){.krj .lbl{gap:4px 7px}.krj .lbl .ik{font-size:13px}.krj .lbl .ik canvas{width:17px!important;height:17px!important}.krj{gap:9px;font-size:13.5px}.krj>canvas{width:60px;height:60px}.krj>button{min-width:64px}}
</style>`);
