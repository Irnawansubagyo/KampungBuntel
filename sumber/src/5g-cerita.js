// ===================================================================
// CERITA WARGA: tiap warga punya rangkaian cerita sendiri. Pemain bebas
// memilih mulai dari siapa. Satu langkah menyambung ke langkah berikutnya.
// benang merahnya ulah Buntel waktu masih di jalan: tiap warga punya kasus sama dia, dan bisa memaafkan.
// ===================================================================
const WARGA=['rt','kumis','sri','ucup'];
const nW=k=>NPCD[k].n;
// kejadian khusus per warga: ngobrol_sri, salam_kumis, kado_ucup, kadoikan_kumis, kadopanen_sri
for(const k of WARGA){EV['ngobrol_'+k]=['Ngobrol sama '+nW(k),'np:'+k];if(k!=='rt'){EV['salam_'+k]=['Salaman sama '+nW(k),'np:'+k];EV['kado_'+k]=['Kasih makanan ke '+nW(k),'np:'+k];EV['kadoikan_'+k]=['Kasih ikan ke '+nW(k),'np:'+k];EV['kadopanen_'+k]=['Kasih hasil kebun ke '+nW(k),'np:'+k]}}
Object.assign(EV,{pasang:['Pajang perabot di rumah','ui:hias'],pakai:['Coba perabotmu','it:kursi'],siram:['Siram tanaman','ui:siram'],boslele:['Tarik penunggu empang','ui:pancing']});
// t = yang dia omongin, g = langkah berurutan, z = kata penutup, h = hadiah, kc = dapat cap maaf
// langkah: [kejadian, jumlah, catatan, {beri: dikasih di awal langkah, bila: syarat langkah dipakai}]
const CRT={
 rt:[
  {n:'Lapor satu kali 24 jam',lv:1,t:()=>['Kamu bawa pulang apa itu? Oalah… itu kan yang tiap malam ngorek tong sampah pos ronda!',`Ya sudah. Tapi rumahmu dibersihin dulu. Kasihan ${S_.nama}, masa dari kardus pindah ke sarang debu.`],
   g:[['sampah',()=>Math.min(5,S_.smp.length),'Bersihin sampah di rumah satu-satu.',{bila:()=>S_.smp.length>0}],['mandi',1,()=>`Habis bersih-bersih, mandiin ${S_.nama}. Siap-siap kecipratan.`]],h:{koin:15,fd:'nasi'},z:'Nah, lantainya kelihatan. Dia juga. Ternyata aslinya lumayan.'},
  {n:'Dia tidur di mana?',lv:1,t:()=>['Dia tidurnya di mana? Di kardus? Aduh, kasihan.','Beliin satu perabot, pajang, terus suruh dia nyobain. Yang murah aja, nanti juga digaruk.'],
   g:[['beli',1,'Beli satu perabot di Toko.'],['pasang',1,'Pajang perabotnya lewat Hias.'],['pakai',1,()=>`Ketuk perabotnya, biar dicobain ${S_.nama}.`]],h:{koin:20,it:'foto'},z:'Lihat mukanya, langsung merasa punya rumah. Nih bingkai foto, siapa tahu nanti kalian foto berdua.'},
  {n:'Inspeksi pertama',lv:2,t:()=>['Kampung kita mau ikut lomba Kampung Teladan. Rumahmu saya nilai juga, ya.',`Tolong ${S_.nama} jangan gigit map saya. Yang bulan lalu saja belum saya ganti.`],
   g:[['pasang',2,'Pajang dua barang lagi. Syarat temanya ada di buku catatan, tab Bu RT.'],['rt',1,'Panggil Bu RT ke rumah, lalu lulus penilaiannya.']],h:{koin:35,it:'lampu',bahan:6},z:'Rapi! Saya catat: rumah sederhana, penghuninya galak.'},
  {n:'Stempel yang hilang',lv:4,kc:1,t:()=>['Waktu hujan besar dulu, dia ngungsi di pos ronda. Besoknya stempel saya hilang.','Daripada dia balik ngungsi ke sana, mending kalian pindah ke rumah yang nggak bocor. Soal stempel nanti saya anggap lunas.'],
   g:[['gali',6,'Gali halaman, kumpulin kayu dan bata.'],['renov',1,'Cari rumah yang nggak bocor. Tekan Hias, lalu Rumah.',{bila:()=>S_.rl<1}],['beli',1,'Beli satu barang buat rumah barumu.'],['pasang',1,'Pajang barangnya lewat Hias.']],h:{koin:50},z:'Nggak bocor lagi! Ya sudah, soal stempel saya maafkan. Nih, capnya. Eh, kan hilang. Saya tanda tangan saja.'},
  {n:'Tanah kosong di ujung',lv:7,t:()=>WEBB()?['Di sebelah Gang Teman ada tanah nganggur. Bangun rumah bareng, yuk.','Sendiri bisa, rame-rame lebih cepat. Lebih berisik juga.']:['Kampung teladan itu harus guyub.','Coba keliling, bawain tetangga makanan.'],
   g:[['urunan',3,'Buka Peta, tekan Circle, lalu taruh bahan bangunan.',{bila:()=>WEBB()}],['kado',3,'Kasih makanan ke tetangga.',{bila:()=>!WEBB()}],['ngobrol',2,'Ceritain ke warga.']],h:{koin:55,bahan:10},z:'Begini baru namanya gotong royong.'},
  {n:'Kampung Teladan',lv:10,t:()=>['Juri datang sebentar lagi! Satu dorongan terakhir.',`Rumahmu kinclong, lombanya menang, musimnya rapi. ${S_.nama} juga tolong jangan kentut di depan juri.`],
   g:[['rt',2,'Lulus dua penilaian Bu RT.'],['juara',3,'Juara 1 tiga kali, lomba apa saja.'],['musim',5,'Rapikan yang berjatuhan di Halaman dan Kampung.']],h:{koin:120,it:'piala'},gl:'Warga Teladan',z:()=>`Kampung Buntel resmi jadi Kampung Teladan! ${S_.nama}, dari ngorek sampah sampai megang piala. Saya terharu. Dia juga. Eh, dia ngantuk.`}],
 kumis:[
  {n:'Maling ikan asin',lv:1,t:()=>['Eh! Itu dia yang nyolong ikan asin saya! Tiga kali!','Masuk dulu ke rumah saya, salaman baik-baik. Habis itu baru kita bahas.'],
   g:[['salam_kumis',1,'Masuk rumah Pak Kumis, lalu tekan Salam.'],['pasang',1,()=>`Dikasih lidah mertua, biar ada yang bikin ${S_.nama} segan. Pajang di rumah lewat Hias.`,{beri:{it:'lidah'}}],['ngobrol_sri',1,'Pak Kumis bilang Mbak Sri juga punya cerita soal dia. Ketuk Mbak Sri di kampung.']],h:{koin:20},z:'Tanamannya masih hidup? Digigit? Nah, kan. Sudah saya bilang susah mati.'},
  {n:'Ganti rugi ikan',lv:2,t:()=>['Ikan asin saya tiga ekor. Saya nggak minta duit, saya minta diganti ikan.',`Cari cacing dulu, baru ke empang. Suruh ${S_.nama} yang megang pancing. Biar tahu rasanya kerja.`],
   g:[['gali',3,'Gali halaman, cari cacing buat umpan.'],['ikan',1,'Ke Empang, tangkap satu ikan.'],['kadoikan_kumis',1,'Masuk rumah Pak Kumis, tekan Kasih, pilih ikannya.']],h:{koin:25,it:'kursi'},z:'Satu lunas, dua lagi saya ikhlasin. Dari tadi dia ngeliatin ikannya terus, ya? Nih kursi, biar duduk manis.'},
  {n:'Penunggu empang',lv:3,kc:1,t:()=>['Waktu masih di jalan, dia suka duduk di pinggir empang. Nungguin Mbah Lele. Badannya tinggal tulang, nungguinnya sampai subuh.','Sekarang dia nggak sendirian lagi. Tarik bareng, gih. Kalau ngamuk, lepas dulu.'],
   g:[['serangga',3,'Tangkap serangga di Halaman buat umpan.'],['boslele',1,'Mbah Lele muncul di Empang! Cari bayangan paling besar.']],h:{koin:55},z:'Dapat juga! Lihat mukanya, sombongnya minta ampun. Sudah, soal ikan asin saya maafkan. Semuanya.'},
  {n:'Halaman terakhir',lv:7,t:()=>['Saya nyatet semua ikan di empang ini. Halaman terakhirnya masih kosong.',`Nanti yang nangkep saya tulis ${S_.nama}. Nama kamu di catatan kaki, ya.`],
   g:[['ikan',5,'Mancing lima ikan lagi.'],['koleksi',4,'Tambah empat jenis baru ke buku koleksi.'],['kadoikan_kumis',1,'Bagi satu ikan ke Pak Kumis.']],h:{koin:70,it:'akuarium'},gl:'Juragan Empang',z:'Penuh juga bukunya. Ini akuarium saya, sudah lama nganggur. Awas, isinya jangan dimakan dia.'}],
 sri:[
  {n:'Kurang sayur',lv:1,t:()=>['Aduh, kurusnya! Ini yang dulu suka tidur di depan dapur saya, kan?','Dia butuh sayur. Tanam sendiri, yuk, biar hemat. Bibitnya saya yang modalin.'],
   g:[['gali',2,'Gemburin dulu tanah di Halaman.'],['tanam',1,'Dikasih uang bibit. Ketuk gundukan di kebun, terus pilih bibitnya.',{beri:{koin:8}}],['siram',1,'Ketuk tanamannya buat nyiram. Tumbuhnya cuma kalau disiram.'],['panen',1,'Siram tiap hari. Bayam dua hari sudah bisa dipetik.']],h:{koin:20,it:'tikar'},z:()=>`Tumbuh! ${S_.nama} yang jagain, ya? Pantesan tanahnya bekas ditiduri. Ini tikar, biar nungguinnya nggak di tanah.`},
  {n:'Utang klepon',lv:2,t:()=>['Dulu tiap pagi klepon saya kurang satu. Saya pura-pura nggak tahu.','Bukan soal kleponnya. Saya cuma mau dia bayar pakai sayur, biar belajar.'],
   g:[['panen',3,'Panen kebunmu.'],['kadopanen_sri',2,'Masuk rumah Mbak Sri, tekan Kasih, pilih hasil kebun.']],h:{koin:25,fd:'klepon',fn:4},z:'Lunas! Nih, saya tambahin. Mulai sekarang minta aja, nggak usah nyolong.'},
  {n:'Katering hajatan',lv:3,kc:1,t:()=>['Ada hajatan, pesanan numpuk. Saya masak, kalian yang antar.',`Kotaknya jangan dititipin ke ${S_.nama}. Pokoknya jangan.`],
   g:[['panen',4,'Panen bahan buat dapur Mbak Sri.'],['kado_kumis',1,'Dikasih kotak klepon. Antar ke rumah Pak Kumis.',{beri:{fd:'klepon',fn:3}}],['kado_ucup',1,'Satu lagi buat Dek Ucup.']],h:{koin:55},z:'Sampai semua? Utuh? … Kurang satu? Ya sudah, saya maafin. Memang sengaja saya lebihin satu buat dia.'},
  {n:'Hartanya aneh-aneh',lv:6,t:()=>['Dari zaman di jalan dia hobi ngumpulin barang aneh. Dibawa ke mana-mana.','Temenin nyari, gih. Buat kita sampah, buat dia harta.'],
   g:[['album',3,'Gali barang temuan di Halaman.'],['serangga',5,'Tangkap serangga, siang dan malam beda jenisnya.'],['ngobrol_sri',1,'Pamerin ke Mbak Sri.']],h:{koin:65,it:'rak'},gl:'Tangan Dingin',z:'Gigi palsunya jangan dicoba. Punya Pak Kumis itu.'}],
 ucup:[
  {n:'Dendam lama',lv:1,t:()=>['Itu kan yang pernah ngejar aku sampai manjat pohon! Eh… sekarang bersih. Lucu juga.','Main bola dulu di rumah, habis itu ke lapangan. Kita lihat siapa yang jago.'],
   g:[['main',1,'Di rumah, tekan Main buat pemanasan.'],['lomba',1,'Ikut lomba apa saja di Lapangan.']],h:{koin:20,it:'layangan',fd:'cilok'},z:'Oke, dia boleh main sama aku. Ciloknya aku yang traktir. Asal nggak dikejar lagi.'},
  {n:'Latihan rahasia',lv:2,t:()=>['Rahasia juara itu latihan. Sama nyontek. Tapi jangan bilang Bu RT.','Kombo bola delapan kali, habis itu juara satu. Gampang. Kata aku.'],
   g:[['bola',1,'Bikin kombo 8 di timang bola.'],['juara',1,'Juara 1 lomba apa saja.']],h:{koin:35,fd:'doger',fn:3},z:'Hah, beneran bisa? Aku aja baru sampai lima. Eh, lupain.'},
  {n:'Peluit di perut',lv:3,kc:1,t:()=>['Peluitku pernah dia telen. Sampai sekarang kalau dia bersin, kadang bunyi.','Kalau dia menang balap karung, aku anggap impas!'],
   g:[['lomba',2,'Latihan dua lomba lagi.'],['juara_balap',1,'Menang balap karung.']],h:{koin:60,wr:'ultah'},z:'KALIAN HEBAT! Eh, maksudku, lumayan. Peluitnya buat dia aja. Aku juga udah nggak mau niup.'},
  {n:'Ekspedisi malam',lv:5,t:()=>['Di halamanmu ada cahaya kecil-kecil kalau malam. Kata Mbak Sri kunang-kunang. Kataku alien.','Tangkap, terus kita lihat siapa yang bener.'],
   g:[['kunang',3,'Tangkap kunang-kunang di Halaman, malam hari.'],['ngobrol_ucup',1,'Kabarin Dek Ucup.']],h:{koin:55,it:'tumblr'},gl:'Jagoan Lapangan',z:'Oke, kunang-kunang. Tapi alien juga bisa nyamar.'}]};
// titipan harian: sesudah ceritanya habis atau naik level dulu, tiap warga punya satu titipan per hari
const TITIP={
 kumis:[[['gali',4,'Cari cacing dulu.'],['ikan',2,'Terus mancing dua ikan.'],['kadoikan_kumis',1,'Satu buat Pak Kumis.']],[['serangga',2,'Tangkap serangga buat umpan.'],['ikan',2,'Mancing dua ikan.']],[['main',1,'Pemanasan dulu.'],['ngobrol_ucup',1,'Cek Dek Ucup masih latihan.']]],
 sri:[[['tanam',2,'Tanam dua bibit.'],['siram',2,'Siram dua-duanya.'],['panen',3,'Petik hasilnya.']],[['panen',4,'Panen kebunmu.'],['kadopanen_sri',1,'Kasih satu ke Mbak Sri.']],[['musim',3,'Pungut yang berjatuhan.'],['kado_kumis',1,'Anterin makanan ke Pak Kumis.']]],
 ucup:[[['main',1,'Pemanasan main bola.'],['lomba',2,'Ikut dua lomba.']],[['serangga',3,'Tangkap tiga serangga.'],['ngobrol_ucup',1,'Pamerin ke Dek Ucup.']],[['lomba',1,'Latihan sekali.'],['juara',1,'Terus juara satu.']]],
 rt:[[['mandi',1,'Mandi dulu, biar warga nggak kabur.'],['salam',2,'Salaman sama dua tetangga.']],[['musim',4,'Rapikan yang berjatuhan.'],['ngobrol_rt',1,'Lapor ke Bu RT.']],[['gali',5,'Kumpulin bahan bangunan.'],['kado',1,'Kasih makanan ke tetangga.']]]};
const KATATITIP={kumis:['Kumis saya rontok sehelai. Biar nggak kepikiran, bantu saya, ya.','Hari ini saya sibuk. Sibuk istirahat. Titip ini, ya.','Ayam saya bikin ulah lagi. Sekalian beresin yang ini.'],sri:['Pesanan klepon lagi banyak. Saya butuh orang yang bisa diandalkan.','Kebun warga mulai sepi. Yuk, ramaikan.','Dapur saya ngebul, tangan saya cuma dua.'],ucup:['Ada tantangan baru! Aku yang bikin, jadi susah.','PR-ku banyak. Kamu ngerjain yang ini, aku ngerjain PR.','Yang kalah beliin cilok. Ayo!'],rt:['Kampung teladan harus tetap teladan. Ini daftarnya.','Ada tamu dari kampung sebelah. Kita tunjukkan yang terbaik.','Saya keliling dari pagi. Yang ini tolong, ya.']};
const TRIMS=['Makasih! Kampung jadi enak lagi.','Kamu memang bisa diandalkan.','Besok saya cari kamu lagi, ya.'];

// ---------- keadaan ----------
// tiap warga: i = cerita ke berapa, s = 0 belum diambil / 1 jalan / 2 siap lapor, l = langkah, c = hitungan,
// g = langkah yang dipakai [kejadian, jumlah, nomor asli], tp = titipan (nomor hari), td = titipan terakhir selesai
const crtBaru=()=>Object.fromEntries(WARGA.map(k=>[k,{i:0,s:0,l:0,c:0,g:[],tp:0,td:0,sd:0}]));
const hariIni=()=>lokalHari();
// jeda hari sebelum bab berikutnya, dan kedekatan yang dibutuhkan. Ceritanya sengaja menyebar sepanjang tahun
const JDB=[0,2,4,6,9,12,15],DKB=[0,0,10,20,30,42,55];
const tungguC=k=>{const a=S_.crt[k],d=CRT[k][a.i];if(!d)return null;const h=(a.sd||0)-S_.hg,v=S_.dk[k]||0,q=DKB[a.i]||0;return S_.lv<d.lv?`Bab berikutnya di level ${d.lv}.`:v<q?`Bab berikutnya di kedekatan ${q}. Sekarang ${Math.floor(v)}.`:h>0?`Bab berikutnya ${h===1?'besok':h+' hari lagi'}.`:null};
// tiap hari cuma dua warga yang punya titipan, bergantian
const adaTitip=(k,h)=>{const n=WARGA.indexOf(k),a=h%4;return n===a||n===(a+1+(h>>2)%3)%4};
function defTitip(k,h){const L_=TITIP[k].filter(g=>g.every(([e])=>S_.lv>=(LV[e]||1))),A_=L_.length?L_:[[['gali',4,'Rapikan halaman.'],['salam',1,'Mampir ke tetangga.']]];return{n:'Titipan '+nW(k),tp:h,t:[KATATITIP[k][acakTetap('kt'+k+h)*KATATITIP[k].length|0]],g:A_[acakTetap('tt'+k+h)*A_.length|0],h:{koin:Math.round((9+Math.min(26,S_.lv*1.3))*(jago('gaul',9)?1.5:1)),bahan:3},z:TRIMS[acakTetap('tz'+k+h)*TRIMS.length|0]}}
// cerita yang sedang dipegang warga k (atau yang akan ditawarkan)
function crtDef(k){const a=S_.crt[k];if(a.s&&a.tp)return defTitip(k,a.tp);const d=CRT[k][a.i];if(a.s)return d;if(d&&!tungguC(k))return d;return a.td<hariIni()&&adaTitip(k,hariIni())&&(a.i>0||S_.lv>1)?defTitip(k,hariIni()):null}
// tawar: mau ngasih cerita, lapor: tunggu dilapori, cari: langkah sekarang ketemu dia
function crtTanda(k){const a=S_.crt[k];if(a.s===2)return'lapor';if(!a.s)return crtDef(k)?'tawar':WARGA.some(j=>crtLangkah(j)&&ketemu(crtLangkah(j).e)===k)?'cari':'';return WARGA.some(j=>{const q=crtLangkah(j);return q&&ketemu(q.e)===k})?'cari':''}
const ketemu=e=>{const m=/^(?:ngobrol|salam|kado|kadoikan|kadopanen)_(\w+)$/.exec(e);return m?m[1]:null};
// langkah sekarang dalam bentuk yang sama dengan misi lain {e,n,c}, supaya petunjuknya bisa dipakai bareng
function crtLangkah(k){const a=S_.crt[k];if(a.s!==1)return null;const q=a.g[a.l];return q?{e:q[0],n:q[1],c:a.c,w:k,ct:catatan(k,a.l)}:null}
const catatan=(k,l)=>{const a=S_.crt[k],d=crtDef(k),q=d&&d.g[a.g[l][2]];return q?val(q[2]):EV[a.g[l][0]]?val(EV[a.g[l][0]][0]):''};
function crtTerima(k){const a=S_.crt[k],d=crtDef(k);if(!d||a.s)return;a.g=d.g.map((q,j)=>[q[0],val(q[1]),j,q[3]]).filter(q=>!(q[3]&&q[3].bila)||q[3].bila()).map(q=>[q[0],Math.max(1,q[1]),q[2]]);a.s=1;a.l=0;a.c=0;a.tp=d.tp||0;crtMulaiLangkah(k)}
function crtMulaiLangkah(k){const a=S_.crt[k],d=crtDef(k),q=d.g[a.g[a.l][2]];if(q&&q[3]&&q[3].beri){beri(q[3].beri);const h=q[3].beri;toast(h.it?ITEM[h.it].n+' masuk gudang.':h.fd?`Dapat ${h.fn||2} ${FOOD[h.fd].n}.`:'+'+h.koin+' koin.',1)}simpan();hud()}
function crtEmit(ev,n){let ada=0;for(const k of WARGA){const a=S_.crt[k];if(a.s!==1)continue;const q=a.g[a.l];if(!q||q[0]!==ev)continue;ada=1;a.c=Math.min(q[1],a.c+n);if(a.c<q[1])continue;S_.koin+=3;S_.hri.m+=3;xp(5);X.menang();const t=catatan(k,a.l);a.l++;a.c=0;
  if(a.l>=a.g.length){a.s=2;jeda(.9).then(()=>toast(`Beres! Balik ke ${nW(k)}, ya.`,1))}
  else{const x=catatan(k,a.l);jeda(.9).then(()=>toast('Lanjut: '+x,1));crtMulaiLangkah(k)}}
 return ada}
const kunciPeti=()=>WARGA.filter(k=>S_.kunci[k]).length;

// ---------- ngobrol sama warga ----------
// true kalau obrolannya soal cerita, jadi basa-basi biasa tidak perlu
function temuWarga(p){const k=p.id;if(!S_.crt||!S_.crt[k]||DLG)return false;const a=S_.crt[k];
 if(a.s===2){selesaiCerita(k,p);return true}
 if(a.s===0){const d=crtDef(k);if(d){tawarCerita(k,p,d);return true}}
 return false}
async function tawarCerita(k,p,d,awal){const j=await dialog({ic:'np:'+k,nm:nW(k),p,t:val(d.t),jd:d.n,h:d.h,kc:d.kc,b:[['gantung','Pin misi di kiri atas layar'],['ya','Siap, taruh misi di buku catatan'],['','Nanti dulu']]});
 if(!S_.crt||S_.crt[k].s)return;
 if(!j){p&&p.talk(pick(['Santai, saya tunggu.','Nggak buru-buru, kok.','Oke, kapan-kapan.']));return}
 crtTerima(k);if(j==='gantung')gantung('c:'+k,1);X.pop();if(p){p.muka('happy',1.6,{arm:1})}const q=crtLangkah(k);q&&toast(j==='gantung'?'Misi dipin di kiri atas layar.':'Misinya sudah di buku catatan.',1);if(awal&&bantuan())jeda(1).then(()=>{const q=crtLangkah(k);q&&!PD&&pandu(q)})}
async function selesaiCerita(k,p){const a=S_.crt[k],d=crtDef(k),tp=a.tp;await dialog({ic:'np:'+k,nm:nW(k),p,t:[val(d.z)],jd:d.n,dapat:1,h:d.h,kc:d.kc,gl:d.gl,b:[['ok','Terima hadiah']]});if(S_.crt[k]!==a||a.s!==2)return;
 beriK(d.h);S_.hri.m+=d.h.koin||0;xp(tp?10:45);dekat(k,tp?1.2:5);if(!tp)catatH('np:'+k,`Bab "${d.n}" selesai.`);if(d.gl&&!S_.gelar.includes(d.gl))S_.gelar.push(d.gl);a.s=0;a.g=[];a.l=a.c=0;a.tp=0;if(tp)a.td=hariIni();else{a.i++;a.sd=S_.hg+(JDB[a.i]||0)}if(S_.pin==='c:'+k)S_.pin='';X.naik();if(p){p.muka('happy',2,{arm:1});bintang(p.x,p.y-150,24)}
 if(d.kc&&!S_.kunci[k]){S_.kunci[k]=1;const n=kunciPeti();toast(n<4?`${nW(k)} udah maafin! ${n} dari 4 warga.`:`Semua udah maafin ${S_.nama}! Coba buka kardusnya di rumah.`,1)}
 simpan();hud()}

// ---------- kardus bekas mi ----------
// Kardus tempat Buntel ditemukan. Dia tidur di situ, dan isinya rahasia sampai keempat warga memaafkan ulahnya dulu.
ITEM.petik={n:'Kardus bekas mi',p:0,lv:1,ms:1,t:[],w:176,h:92,use:'petik',g:c=>{S(c,P('M-78,-72L-104,-92L-96,-98L-70,-80Z'),'#dcb07a',4);S(c,P('M78,-72L106,-88L98,-96L70,-80Z'),'#dcb07a',4);S(c,P('M-80,-78H80L74,0H-74Z'),'#c99a62',7);F(c,P('M-80,-78H80L79,-66H-79Z'),'#a87b48');F(c,rr(-9,-66,18,64,0),'rgba(255,240,210,.35)');c.save();c.translate(-40,-30);c.rotate(-.06);c.fillStyle='#8a3b32';c.font='400 25px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('MI',0,-6);c.font='400 15px "Cherry Bomb One",sans-serif';c.fillText('AYAM',0,12);c.restore();for(const x of[30,54])L(c,P(`M${x},-18V-44M${x-7},-36L${x},-45L${x+7},-36`),'#8a3b32',4)},
 // sesudah dibuka, isinya kelihatan menyembul
 live(c,t){if(S_.peti){c.save();c.translate(-34,-78);c.rotate(-.3);ikon(c,'tm:sandal',44);c.restore();c.save();c.translate(20,-86);c.rotate(.2);ikon(c,'fd:pisang',42);c.restore();F(c,P('M-80,-78H80L79,-66H-79Z'),'#a87b48')}}};
UI.surat=c=>{c.rotate(-.08);S(c,rr(-34,-26,68,52,5),'#fff3d6',5);L(c,P('M-32,-22L0,6L32,-22'),'#d8a866',5);S(c,el(0,8,9),'#e5324b',3)};
UI.kcp=c=>{c.rotate(-.14);S(c,el(0,0,38),'#fff3ea',5);L(c,el(0,0,31),'#e5324b',5);F(c,P('M0,20C-24,4 -26,-16 -12,-18C-5,-19 0,-13 0,-10C0,-13 5,-19 12,-18C26,-16 24,4 0,20Z'),'#e5324b')};
UI.bantu=c=>{S(c,P('M0,-38C-24,-38 -32,-14 -20,2C-13,10 -13,14 -12,20H12C13,14 13,10 20,2C32,-14 24,-38 0,-38Z'),'#ffd84d',6);S(c,rr(-11,22,22,12,4),'#b7a9b5',4);c.fillStyle='#4b2136';c.font='800 34px Fredoka,sans-serif';c.textAlign='center';c.fillText('?',0,2)};
const petiAda=s=>{if(!s.items.some(i=>i.k==='petik'))s.items.push({k:'petik',x:petikX(s.rl,s.rm),y:664})};
async function petikKakek(it){const n=kunciPeti(),N=S_.nama;it.gy=.5;X.klik();
 if(S_.peti){me.talk(pick(['Itu punyaku. Semuanya.','Jangan dihitung. Lengkap kok.','Boleh lihat. Nggak boleh pegang.']),2.4);return}
 if(n<4){me.muka(sifat()>2?'marah':'wow',2);me.talk(sifat()<2?'Itu… jangan dibuka, ya. Malu.':pick(['HEH. Jangan dibuka.','Rahasia negara.','Tangannya!']),2.4);return void dialog({ic:'it:petik',nm:'Kardus bekas mi',kp:1,t:[n?`${N} masih nggak mau dibuka. Baru ${n} dari 4 warga yang maafin ulahnya dulu. Tinggal ${WARGA.filter(k=>!S_.kunci[k]).map(nW).join(', ')}.`:`Kardus tempat kamu nemuin ${N}. Ada isinya, tapi tiap mau dibuka dia dudukin. Kayaknya ada hubungannya sama kelakuannya dulu di kampung ini.`],b:[['ok','Oke, oke']]})}
 const my=tok;me.muka('closed',2);me.talk('…Ya udah. Buka aja.',2);await jeda(1.6);if(tok!==my)return;for(let i=0;i<3;i++){X.gosok();it.gy=.3;debu(it.x,it.y-70,5,'#c9a27a');await jeda(.35)}if(tok!==my)return;X.naik();bintang(it.x,it.y-80,20);
 await dialog({ic:'it:petik',nm:'Isi kardus',t:['Sandal kiri Pak Kumis. Tutup panci Mbak Sri. Pentil sepeda Dek Ucup. Stempel Bu RT.','Paling bawah, dibungkus rapi pakai koran: bungkus pisang goreng. Yang kamu kasih malam itu. Masih disimpan.'],b:[['','…']]});if(tok!==my)return;
 me.dir=-1;me.muka('open',3,{m:'flat'});await dialog({ic:'ui:aku',nm:N,p:me,t:['Jangan mikir macam-macam. Itu cuma lupa dibuang.','…Makasih, ya. Yang waktu itu.','Udah. Mana makan malamku?'],jd:'Semua sudah maafin',dapat:1,h:{koin:180,wr:'mahkota'},gl:'Warga Resmi',b:[['ok','Sini, elus dulu']]});
 if(S_.peti)return;S_.peti=1;beriK({koin:300,wr:'mahkota'});if(!S_.gelar.includes('Warga Resmi'))S_.gelar.push('Warga Resmi');xp(120);betah(60);bintang(me.x,me.y-140,34);hati(me.x,me.y-160,10);me.muka('happy',2.4);simpan();hud();
 jeda(3).then(()=>{if(tok===my)dialog({ic:'np:rt',nm:'Bu RT',t:[`Kartu warganya ${N} sudah jadi. Sah, dia warga sini.`,'Nah, di kampung ini, warga kecil wajib sekolah. Siap-siap, ya. Yang repot kamu, bukan dia.'],b:[['ok','Sekolah?!']]})})}

// ---------- tanda di atas kepala ----------
function tandaWarga(c,p){if(!S_.crt||!S_.crt[p.id]||p.say||DLG)return;const t=crtTanda(p.id);if(!t)return;const y=p.y-p.z-(p.d.t==='kelinci'?270:p.wear.head?252:232)*p.s-abs(sin(T*3.4))*10;c.save();c.translate(p.x,y);
 if(t==='cari'){S(c,rr(-26,-18,52,32,14),'#fff8ee',4);for(const x of[-12,0,12])F(c,el(x,-2,4),'#7f61c4')}
 else{c.font='400 58px "Cherry Bomb One",sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=13;c.strokeStyle='#4b2136';c.strokeText(t==='tawar'?'!':'?',0,18);c.fillStyle=t==='tawar'?'#ffd23f':'#9be27a';c.fillText(t==='tawar'?'!':'?',0,18)}c.restore()}

// ---------- simpanan ----------
// pemain lama: bab yang sudah lewat dihitung sebagai cerita yang sudah selesai
function pindahBab(b){const n=b-1,o=crtBaru(),kc={};o.rt.i=n>=11?6:n>=8?5:n>=7?4:n>=5?3:n>=1?1:0;o.kumis.i=n>=6?2:n>=2?1:0;o.sri.i=n>=10?4:n>=8?2:n>=3?1:0;o.ucup.i=n>=9?3:n>=4?1:0;if(o.rt.i>3)kc.rt=1;if(o.ucup.i>2)kc.ucup=1;if(o.sri.i>2)kc.sri=1;return[o,kc]}
function bersihCrt(s,n){const o=crtBaru(),v=s&&typeof s==='object'?s:{};for(const k of WARGA){const a=v[k];if(!a||typeof a!=='object')continue;const q=o[k];q.i=Math.floor(n(a.i,0,0,CRT[k].length));q.td=Math.floor(n(a.td,0,0,1e6));q.sd=Math.floor(n(a.sd,0,0,1e6));q.tp=Math.floor(n(a.tp,0,0,1e6));q.s=Math.floor(n(a.s,0,0,2));
  q.g=(Array.isArray(a.g)?a.g:[]).slice(0,6).filter(g=>Array.isArray(g)&&Object.prototype.hasOwnProperty.call(EV,g[0])).map(g=>[g[0],Math.floor(n(g[1],1,1,99)),Math.floor(n(g[2],0,0,5))]);q.l=Math.floor(n(a.l,0,0,q.g.length));q.c=Math.floor(n(a.c,0,0,99));
  if(!q.g.length||!q.tp&&!CRT[k][q.i])q.s=0;if(q.s===1&&q.l>=q.g.length)q.s=2;if(!q.s){q.g=[];q.l=q.c=q.tp=0}}return o}
