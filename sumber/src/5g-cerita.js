// ===================================================================
// CERITA WARGA: tiap warga punya rangkaian cerita sendiri. Pemain bebas
// memilih mulai dari siapa. Satu langkah menyambung ke langkah berikutnya.
// benang merahnya ulah Buntel waktu masih di jalan: tiap warga punya kasus sama dia, dan bisa memaafkan.
// ===================================================================
const WARGA=['rt','kumis','sri','ucup'];
const nW=k=>NPCD[k].n;
// kejadian khusus per warga: ngobrol_sri, salam_kumis, kado_ucup, kadoikan_kumis, kadopanen_sri
for(const k of WARGA){EV['ngobrol_'+k]=['Ngobrol sama '+nW(k),'np:'+k];if(k!=='rt'){EV['salam_'+k]=['Sapa '+nW(k),'np:'+k];EV['kado_'+k]=['Kasih makanan ke '+nW(k),'np:'+k];EV['kadoikan_'+k]=['Kasih ikan ke '+nW(k),'np:'+k];EV['kadopanen_'+k]=['Kasih hasil kebun ke '+nW(k),'np:'+k]}}
Object.assign(EV,{pasang:['Pajang perabot di rumah','ui:hias'],pakai:['Coba perabotmu','it:kursi'],siram:['Siram tanaman','ui:siram'],boslele:['Tarik penunggu empang','ui:pancing']});
// Cerita utama (u:1) cuma dua per warga: kenalan dulu, terus ganti rugi (kc = dapat cap maaf). Tidak ada syarat level, kedekatan, atau hari.
// Sesudah dimaafkan baru ada cerita sampingan, yang boleh dilewati. Syaratnya: lv level, dk kedekatan, jd jeda hari.
// id = nama tetap tiap cerita, dicatat di S_.crt[k].ok kalau selesai, jadi urutannya boleh diubah tanpa merusak simpanan.
// t = yang dia omongin, g = langkah berurutan, z = kata penutup, h = hadiah
// langkah: [kejadian, jumlah, catatan, {beri: dikasih di awal langkah, bila: syarat langkah dipakai, sdh: ternyata sudah dikerjakan}]
const KSL={rt:'Stempelnya hilang.',kumis:'Ikan asinnya dicuri.',sri:'Kleponnya dicuri.',ucup:'Pentil sepedanya hilang.'};
const CRT={
 rt:[
  {id:'lapor',u:1,n:'Lapor satu kali 24 jam',t:()=>['Lho, ini kan yang suka ngorek tong sampah pos ronda!','Ya sudah. Rumahmu dibersihin dulu, terus dia dimandiin.'],
   g:[['sampah',()=>Math.min(5,S_.smp.length),'Bersihin sampah di rumah satu-satu.',{bila:()=>S_.smp.length>0}],['mandi',1,()=>`Habis bersih-bersih, mandiin ${S_.nama}. Siap-siap kecipratan.`]],h:{koin:15,fd:'nasi'},z:'Nah, gitu dong. Kan jadi cakep sekarang.'},
  {id:'stempel',u:1,kc:1,n:'Stempel yang hilang',t:()=>['Stempel saya dulu hilang. Kayaknya dia yang ambil.','Saya maafin, asal dia nggak tidur kebocoran lagi.','Cari rumah yang nggak bocor, ya.'],
   g:[['renov',1,'Pindah ke rumah yang nggak bocor. Tekan Hias, lalu Beli, lalu tab Rumah.',{sdh:()=>S_.rl>0}]],h:{koin:50},z:'Nggak bocor lagi! Ya sudah, soal stempel saya maafin.'},
  {id:'tidur',lv:1,jd:1,n:'Dia tidur di mana?',t:()=>['Dia tidurnya di mana? Di kardus? Aduh, kasihan.','Beliin satu perabot, pajang, terus suruh dia nyobain. Yang murah aja, nanti juga digaruk.'],
   g:[['beli',1,'Beli satu perabot di Toko.'],['pasang',1,'Pajang perabotnya lewat Hias.'],['pakai',1,()=>`Ketuk perabotnya, biar dicobain ${S_.nama}.`]],h:{koin:20,it:'foto'},z:'Lihat mukanya, langsung merasa punya rumah. Nih papan buat digantung, biar nggak ada yang gangguin dia tidur.'},
  {id:'inspeksi',lv:2,dk:10,jd:2,n:'Inspeksi pertama',t:()=>['Kampung kita mau ikut lomba Kampung Teladan. Rumahmu saya nilai juga, ya.',`Tolong ${S_.nama} jangan gigit map saya. Yang bulan lalu saja belum saya ganti.`],
   g:[['pasang',2,'Pajang dua barang lagi. Syarat temanya ada di buku catatan, tab Bu RT.'],['rt',1,'Panggil Bu RT ke rumah, lalu lulus penilaiannya.']],h:{koin:35,it:'lampu',bahan:6},z:'Rapi! Saya catat: rumah sederhana, penghuninya galak.'},
  {id:'tanah',lv:7,dk:30,jd:9,n:'Tanah kosong di ujung',t:()=>WEBB()?['Di sebelah Gang Teman ada tanah nganggur. Bangun rumah bareng, yuk.','Sendiri bisa, rame-rame lebih cepat. Lebih berisik juga.']:['Kampung teladan itu harus guyub.','Coba keliling, bawain tetangga makanan.'],
   g:[['urunan',3,'Buka Peta, tekan Circle, lalu taruh bahan bangunan.',{bila:()=>WEBB()}],['kado',3,'Kasih makanan ke tetangga.',{bila:()=>!WEBB()}],['ngobrol',2,'Ceritain ke warga.']],h:{koin:55,bahan:10},z:'Begini baru namanya gotong royong.'},
  {id:'teladan',lv:10,dk:42,jd:12,n:'Kampung Teladan',t:()=>['Juri datang sebentar lagi! Satu dorongan terakhir.',`Rumahmu kinclong, lombanya menang, musimnya rapi. ${S_.nama} juga tolong jangan kentut di depan juri.`],
   g:[['rt',2,'Lulus dua penilaian Bu RT.'],['juara',3,'Juara 1 tiga kali, lomba apa saja.'],['musim',5,'Rapikan yang berjatuhan di Halaman dan Kampung.']],h:{koin:120,it:'piala'},gl:'Warga Teladan',z:()=>`Kampung Buntel resmi jadi Kampung Teladan! ${S_.nama}, dari ngorek sampah sampai megang piala. Saya terharu. Dia juga. Eh, dia ngantuk.`}],
 kumis:[
  {id:'maling',u:1,n:'Maling ikan asin',t:()=>['Eh! Ini dia yang nyolong ikan asin saya!','Sapa dulu yang sopan. Baru kita ngobrol.'],
   g:[['salam_kumis',1,'Ketuk Wak Kosim, lalu tekan Sapa.',{sdh:()=>S_.salam.kumis===hariG()}]],h:{koin:20,it:'lidah'},z:'Nah, gitu dong. Nih, tanaman buat rumahmu. Susah mati.'},
  {id:'ganti',u:1,kc:1,n:'Ganti rugi ikan',t:()=>['Ikan asin saya hilang tiga.','Saya nggak minta uang. Ganti satu ikan aja.','Mancing sendiri di empang, ya.'],
   g:[['cacing',1,'Gali halaman, cari cacing buat umpan.',{bila:()=>!jmlU()}],['ikan',1,'Ke Empang, tangkap satu ikan.',{sdh:()=>Object.keys(S_.food).some(f=>S_.food[f]>0&&IKAN[f])}],['kadoikan_kumis',1,'Ketuk Wak Kosim, tekan Kasih, lalu geser ikannya ke mulutnya.']],h:{koin:25,it:'kursi'},z:'Enak! Ya sudah, soal ikan asin saya maafin.'},
  {id:'mbah',lv:3,dk:10,jd:2,n:'Penunggu empang',t:()=>['Waktu masih di jalan, dia suka duduk di pinggir empang. Nungguin Mbah Lele. Badannya tinggal tulang, nungguinnya sampai subuh.','Sekarang dia nggak sendirian lagi. Tarik bareng, gih. Kalau ngamuk, lepas dulu.'],
   g:[['serangga',3,'Tangkap serangga di Halaman buat umpan.'],['boslele',1,'Mbah Lele muncul di Empang! Cari bayangan paling besar.']],h:{koin:55},z:'Dapat juga! Lihat mukanya, sombongnya minta ampun.'},
  {id:'halaman',lv:7,dk:20,jd:6,n:'Halaman terakhir',t:()=>['Saya nyatet semua ikan di empang ini. Halaman terakhirnya masih kosong.',`Nanti yang nangkep saya tulis ${S_.nama}. Nama kamu di catatan kaki, ya.`],
   g:[['ikan',5,'Mancing lima ikan lagi.'],['koleksi',4,'Tambah empat jenis baru ke buku koleksi.'],['kadoikan_kumis',1,'Bagi satu ikan ke Wak Kosim.']],h:{koin:70,it:'akuarium'},gl:'Juragan Empang',z:'Penuh juga bukunya. Ini akuarium saya, sudah lama nganggur. Awas, isinya jangan dimakan dia.'}],
 sri:[
  {id:'sayur',u:1,n:'Kurang sayur',t:()=>['Aduh, kurusnya! Dia butuh sayur.','Tanam sendiri, yuk. Bibitnya saya yang bayarin.'],
   g:[['tanam',1,'Dikasih uang bibit. Ketuk gundukan di kebun, terus pilih bibitnya.',{beri:{koin:8}}],['siram',1,'Ketuk tanamannya buat nyiram. Tumbuhnya cuma kalau disiram.',{sdh:()=>!S_.plot.some(p=>p&&!p.w)}]],h:{koin:20,it:'tikar'},z:'Bagus! Siram tiap hari, nanti bisa dipetik.'},
  {id:'klepon',u:1,kc:1,n:'Utang klepon',t:()=>['Dulu tiap pagi klepon saya hilang satu.','Gantinya sayur aja. Satu cukup.'],
   g:[['panen',1,'Siram tiap hari, terus petik hasil kebunmu.',{sdh:()=>Object.keys(BIBIT).some(b=>S_.food[b]>0)}],['kadopanen_sri',1,'Ketuk Mbak Sri, tekan Kasih, lalu geser hasil kebunmu ke mulutnya.']],h:{koin:25,fd:'klepon',fn:4},z:'Lunas! Saya maafin. Lain kali minta aja, ya.'},
  {id:'katering',lv:3,dk:10,jd:2,n:'Katering hajatan',t:()=>['Ada hajatan, pesanan numpuk. Saya masak, kalian yang antar.',`Kotaknya jangan dititipin ke ${S_.nama}. Pokoknya jangan.`],
   g:[['panen',4,'Panen bahan buat dapur Mbak Sri.'],['kado_kumis',1,'Dikasih kotak klepon. Antar ke Wak Kosim.',{beri:{fd:'klepon',fn:3}}],['kado_ucup',1,'Satu lagi buat Dek Ucup.']],h:{koin:55},z:'Sampai semua? Utuh? … Kurang satu? Nggak apa-apa. Memang sengaja saya lebihin satu buat dia.'},
  {id:'harta',lv:6,dk:20,jd:6,n:'Hartanya aneh-aneh',t:()=>['Dari zaman di jalan dia hobi ngumpulin barang aneh. Dibawa ke mana-mana.','Temenin nyari, gih. Buat kita sampah, buat dia harta.'],
   g:[['album',3,'Gali barang temuan di Halaman.'],['serangga',5,'Tangkap serangga, siang dan malam beda jenisnya.'],['ngobrol_sri',1,'Pamerin ke Mbak Sri.']],h:{koin:65,it:'rak'},gl:'Tangan Dingin',z:'Gigi palsunya jangan dicoba. Punya Wak Kosim itu.'}],
 ucup:[
  {id:'dendam',u:1,n:'Dendam lama',t:()=>['Ini kan yang dulu ngejar aku sampai naik pohon!','Main bola dulu, yuk. Kita lihat siapa yang jago.'],
   g:[['main',1,'Di rumah, tekan Main. Main bola sekali.']],h:{koin:20,it:'layangan',fd:'cilok'},z:'Seru juga main sama dia. Asal nggak dikejar lagi.'},
  {id:'pentil',u:1,kc:1,n:'Pentil sepeda',t:()=>['Pentil sepedaku hilang. Pasti dia yang ambil!','Ikut satu lomba di Lapangan. Habis itu kita impas.'],
   g:[['lomba',1,'Ikut lomba apa saja di Lapangan. Kalah juga boleh.']],h:{koin:30,fd:'doger'},z:'Keren! Oke, aku maafin. Sepedanya bisa didorong, kok.'},
  {id:'latihan',lv:2,jd:1,n:'Latihan rahasia',t:()=>['Rahasia juara itu latihan. Sama nyontek. Tapi jangan bilang Bu RT.','Kombo bola delapan kali, habis itu juara satu. Gampang. Kata aku.'],
   g:[['bola',1,'Bikin kombo 8 di timang bola.'],['juara',1,'Juara 1 lomba apa saja.']],h:{koin:35,fd:'doger',fn:3},z:'Hah, beneran bisa? Aku aja baru sampai lima. Eh, lupain.'},
  {id:'peluit',lv:3,dk:10,jd:3,n:'Peluit di perut',t:()=>['Peluitku pernah dia telen. Sampai sekarang kalau dia bersin, kadang bunyi.','Kalau dia menang balap karung, peluitnya buat dia!'],
   g:[['lomba',2,'Latihan dua lomba lagi.'],['juara_balap',1,'Menang balap karung.']],h:{koin:60,wr:'ultah'},z:'KALIAN HEBAT! Eh, maksudku, lumayan. Peluitnya buat dia aja. Aku juga udah nggak mau niup.'},
  {id:'ekspedisi',lv:5,dk:20,jd:6,n:'Ekspedisi malam',t:()=>['Di halamanmu ada cahaya kecil-kecil kalau malam. Kata Mbak Sri kunang-kunang. Kataku alien.','Tangkap, terus kita lihat siapa yang bener.'],
   g:[['kunang',3,'Tangkap kunang-kunang di Halaman, malam hari.'],['ngobrol_ucup',1,'Kabarin Dek Ucup.']],h:{koin:55,it:'tumblr'},gl:'Jagoan Lapangan',z:'Oke, kunang-kunang. Tapi alien juga bisa nyamar.'}]};
// titipan harian: baru ada sesudah warganya memaafkan. Tiap hari cuma dua warga yang punya
const TITIP={
 kumis:[[['gali',4,'Cari cacing dulu.'],['ikan',2,'Terus mancing dua ikan.'],['kadoikan_kumis',1,'Satu buat Wak Kosim.']],[['serangga',2,'Tangkap serangga buat umpan.'],['ikan',2,'Mancing dua ikan.']],[['main',1,'Pemanasan dulu.'],['ngobrol_ucup',1,'Cek Dek Ucup masih latihan.']]],
 sri:[[['tanam',2,'Tanam dua bibit.'],['siram',2,'Siram dua-duanya.'],['panen',3,'Petik hasilnya.']],[['panen',4,'Panen kebunmu.'],['kadopanen_sri',1,'Kasih satu ke Mbak Sri.']],[['musim',3,'Pungut yang berjatuhan.'],['kado_kumis',1,'Anterin makanan ke Wak Kosim.']]],
 ucup:[[['main',1,'Pemanasan main bola.'],['lomba',2,'Ikut dua lomba.']],[['serangga',3,'Tangkap tiga serangga.'],['ngobrol_ucup',1,'Pamerin ke Dek Ucup.']],[['lomba',1,'Latihan sekali.'],['juara',1,'Terus juara satu.']]],
 rt:[[['mandi',1,'Mandi dulu, biar warga nggak kabur.'],['salam',2,'Sapa dua tetangga.']],[['musim',4,'Rapikan yang berjatuhan.'],['ngobrol_rt',1,'Lapor ke Bu RT.']],[['gali',5,'Kumpulin bahan bangunan.'],['kado',1,'Kasih makanan ke tetangga.']]]};
const KATATITIP={kumis:['Ikan saya kurang satu. Biar nggak kepikiran, bantu saya, ya.','Hari ini saya sibuk. Sibuk istirahat. Titip ini, ya.','Ayam saya bikin ulah lagi. Sekalian beresin yang ini.'],sri:['Pesanan klepon lagi banyak. Saya butuh orang yang bisa diandalkan.','Kebun warga mulai sepi. Yuk, ramaikan.','Dapur saya ngebul, tangan saya cuma dua.'],ucup:['Ada tantangan baru! Aku yang bikin, jadi susah.','PR-ku banyak. Kamu ngerjain yang ini, aku ngerjain PR.','Yang kalah beliin cilok. Ayo!'],rt:['Kampung teladan harus tetap teladan. Ini daftarnya.','Ada tamu dari kampung sebelah. Kita tunjukkan yang terbaik.','Saya keliling dari pagi. Yang ini tolong, ya.']};
const TRIMS=['Makasih! Kampung jadi enak lagi.','Kamu memang bisa diandalkan.','Besok saya cari kamu lagi, ya.'];

// ---------- keadaan ----------
// tiap warga: ok = cerita yang sudah selesai {id:1}, i = nomor cerita sekarang di CRT, s = 0 belum diambil / 1 jalan / 2 siap lapor, l = langkah, c = hitungan,
// g = langkah yang dipakai [kejadian, jumlah, nomor asli], tp = titipan (nomor hari), td = titipan terakhir selesai
const crtBaru=()=>Object.fromEntries(WARGA.map(k=>[k,{i:0,s:0,l:0,c:0,g:[],tp:0,td:0,sd:0,ok:{}}]));
const hariIni=()=>lokalHari();
// cerita pertama yang belum selesai
const lanjutC=(k,a)=>{const i=CRT[k].findIndex(d=>!a.ok[d.id]);return a.i=i<0?CRT[k].length:i};
// cerita utama tidak pernah disuruh nunggu
const tungguC=k=>{const a=S_.crt[k],d=CRT[k][a.i];if(!d||d.u)return null;const h=(a.sd||0)-S_.hg,v=S_.dk[k]||0,q=d.dk||0;return S_.lv<d.lv?`Cerita berikutnya di level ${d.lv}.`:v<q?`Cerita berikutnya di kedekatan ${q}. Sekarang ${Math.floor(v)}.`:h>0?`Cerita berikutnya ${h===1?'besok':h+' hari lagi'}.`:null};
// tiap hari cuma dua warga yang punya titipan, bergantian
const adaTitip=(k,h)=>{const n=WARGA.indexOf(k),a=h%4;return n===a||n===(a+1+(h>>2)%3)%4};
function defTitip(k,h){const L_=TITIP[k].filter(g=>g.every(([e])=>S_.lv>=(LV[e]||1))),A_=L_.length?L_:[[['gali',4,'Rapikan halaman.'],['salam',1,'Mampir ke tetangga.']]];return{n:'Titipan '+nW(k),tp:h,t:[KATATITIP[k][acakTetap('kt'+k+h)*KATATITIP[k].length|0]],g:A_[acakTetap('tt'+k+h)*A_.length|0],h:{koin:Math.round((9+Math.min(26,S_.lv*1.3))*(jago('gaul',9)?1.5:1)),bahan:3},z:TRIMS[acakTetap('tz'+k+h)*TRIMS.length|0]}}
// cerita yang sedang dipegang warga k (atau yang akan ditawarkan)
function crtDef(k){const a=S_.crt[k];if(a.s&&a.tp)return defTitip(k,a.tp);const d=CRT[k][a.i];if(a.s)return d;if(d&&!tungguC(k))return d;return S_.kunci[k]&&a.td<hariIni()&&adaTitip(k,hariIni())?defTitip(k,hariIni()):null}
// tawar: mau ngasih cerita, lapor: tunggu dilapori, cari: langkah sekarang ketemu dia
function crtTanda(k){const a=S_.crt[k];if(a.s===2)return'lapor';if(!a.s)return crtDef(k)?'tawar':WARGA.some(j=>crtLangkah(j)&&ketemu(crtLangkah(j).e)===k)?'cari':'';return WARGA.some(j=>{const q=crtLangkah(j);return q&&ketemu(q.e)===k})?'cari':''}
const ketemu=e=>{const m=/^(?:ngobrol|salam|kado|kadoikan|kadopanen)_(\w+)$/.exec(e);return m?m[1]:null};
// langkah sekarang dalam bentuk yang sama dengan misi lain {e,n,c}, supaya petunjuknya bisa dipakai bareng
function crtLangkah(k){const a=S_.crt[k];if(a.s!==1)return null;const q=a.g[a.l];return q?{e:q[0],n:q[1],c:a.c,w:k,ct:catatan(k,a.l)}:null}
const catatan=(k,l)=>{const a=S_.crt[k],d=crtDef(k),q=d&&d.g[a.g[l][2]];return q?val(q[2]):EV[a.g[l][0]]?val(EV[a.g[l][0]][0]):''};
function crtTerima(k){const a=S_.crt[k],d=crtDef(k);if(!d||a.s)return;a.g=d.g.map((q,j)=>[q[0],val(q[1]),j,q[3]]).filter(q=>!(q[3]&&q[3].bila)||q[3].bila()).map(q=>[q[0],Math.max(1,q[1]),q[2]]);a.s=1;a.l=0;a.c=0;a.tp=d.tp||0;crtMulaiLangkah(k)}
function crtMulaiLangkah(k){const a=S_.crt[k],d=crtDef(k),q=d.g[a.g[a.l][2]];if(q&&q[3]&&q[3].beri){beri(q[3].beri);const h=q[3].beri;toast(h.it?ITEM[h.it].n+' masuk gudang.':h.fd?`Dapat ${h.fn||2} ${FOOD[h.fd].n}.`:'+'+h.koin+' koin.',1)}simpan();hud();q&&q[3]&&q[3].sdh&&q[3].sdh()&&crtEmit(a.g[a.l][0],99,k)}
function crtEmit(ev,n,cuma){let ada=0;for(const k of WARGA){const a=S_.crt[k];if(a.s!==1||cuma&&k!==cuma)continue;const q=a.g[a.l];if(!q||q[0]!==ev)continue;ada=1;a.c=Math.min(q[1],a.c+n);if(a.c<q[1])continue;S_.koin+=3;S_.hri.m+=3;xp(5);X.menang();const t=catatan(k,a.l);a.l++;a.c=0;
  if(a.l>=a.g.length){a.s=2;jeda(.9).then(()=>toast(`Beres! Balik ke ${nW(k)}, ya.`,1))}
  else{const x=catatan(k,a.l);const l=a.l;terpin()&&S_.pin==='c:'+k||jeda(.9).then(()=>a.s===1&&a.l===l&&toast('Lanjut: '+x,1));crtMulaiLangkah(k)}}
 return ada}
// lagi nunggu dikasih makanan karena cerita, jadi jatah kado hariannya ditambah satu
const tungguKado=k=>WARGA.some(j=>{const q=crtLangkah(j);return q&&/^kado/.test(q.e)&&ketemu(q.e)===k});
const kunciPeti=()=>WARGA.filter(k=>S_.kunci[k]).length;

// ---------- ngobrol sama warga ----------
// obrolan cerita muncul satu kalimat sekali ketuk. Dua kalimat yang sama-sama pendek boleh barengan
const perKal=t=>[].concat(t).flatMap(s=>{const o=[];for(const p of String(s).replace(/([.!?…]) +/g,'$1\u0001').split('\u0001')){const a=o.length-1;a>=0&&o[a].length+p.length<48?o[a]+=' '+p:o.push(p)}return o});
// true kalau obrolannya soal cerita, jadi basa-basi biasa tidak perlu
function temuWarga(p){const k=p.id;if(!S_.crt||!S_.crt[k]||DLG)return false;const a=S_.crt[k];
 if(a.s===2){selesaiCerita(k,p);return true}
 if(a.s===0){const d=crtDef(k);if(d){tawarCerita(k,p,d);return true}}
 return false}
async function tawarCerita(k,p,d,awal){const j=await dialog({ic:'np:'+k,nm:nW(k),p,t:perKal(val(d.t)),jd:d.n,h:d.h,kc:d.kc,b:[['gantung','Pin misi di kiri atas layar'],['ya','Siap, taruh misi di buku catatan'],['','Nanti dulu']]});
 if(!S_.crt||S_.crt[k].s)return;
 if(!j){p&&p.talk(pick(['Santai, saya tunggu.','Nggak buru-buru, kok.','Oke, kapan-kapan.']));return}
 crtTerima(k);if(j==='gantung')gantung('c:'+k,1);X.pop();if(p){p.muka('happy',1.6,{arm:1})}const q=crtLangkah(k);q&&toast(j==='gantung'?'Misi dipin di kiri atas layar.':'Misinya sudah di buku catatan.',1);if(awal&&bantuan())jeda(1).then(()=>{const q=crtLangkah(k);q&&!PD&&pandu(q)})}
async function selesaiCerita(k,p){const a=S_.crt[k],d=crtDef(k),tp=a.tp;await dialog({ic:'np:'+k,nm:nW(k),p,t:perKal(val(d.z)),jd:d.n,dapat:1,h:d.h,kc:d.kc,gl:d.gl,b:[['ok','Terima hadiah']]});if(S_.crt[k]!==a||a.s!==2)return;
 beriK(d.h);S_.hri.m+=d.h.koin||0;xp(tp?10:45);dekat(k,tp?1.2:5);if(!tp)catatH('np:'+k,`Bab "${d.n}" selesai.`);if(d.gl&&!S_.gelar.includes(d.gl))S_.gelar.push(d.gl);a.s=0;a.g=[];a.l=a.c=0;a.tp=0;if(tp)a.td=hariIni();else{a.ok[d.id]=1;const b=CRT[k][lanjutC(k,a)];a.sd=S_.hg+(b&&b.jd||0)}if(S_.pin==='c:'+k)S_.pin='';X.naik();if(p){p.muka('happy',2,{arm:1});bintang(p.x,p.y-150,24)}
 if(d.kc&&!S_.kunci[k]){S_.kunci[k]=1;const n=kunciPeti(),kabar=()=>NLV||!$('#nlv').hidden?setTimeout(kabar,300):toast(n<4?`${nW(k)} udah maafin! ${n} dari 4 warga.`:`Semua udah maafin ${S_.nama}! Coba buka kardusnya di rumah.`,1);kabar()}
 simpan();hud()}

// ---------- kardus ----------
// Kardus tempat Buntel ditemukan. Dia tidur di situ, dan isinya rahasia sampai keempat warga memaafkan ulahnya dulu.
const SKD=.9; // kardusnya cukup besar buat ditiduri
ITEM.petik={n:'Kardus',p:0,lv:1,ms:1,t:[],w:226,h:118,use:'petik',g:c=>{kardusB(c,0,0,SKD);kardusD(c,0,0,SKD)},
 // sesudah dibuka, isinya kelihatan menyembul
 live(c,t){if(S_.peti){c.save();c.scale(SKD/.7,SKD/.7);c.save();c.translate(-34,-72);c.rotate(-.3);ikon(c,'fd:klepon',42);c.restore();c.save();c.translate(18,-73);c.rotate(.2);ikon(c,'fd:pisang',42);c.restore();c.restore();kardusD(c,0,0,SKD)}}};
UI.surat=c=>{c.rotate(-.08);S(c,rr(-34,-26,68,52,5),'#fff3d6',5);L(c,P('M-32,-22L0,6L32,-22'),'#d8a866',5);S(c,el(0,8,9),'#e5324b',3)};
UI.kcp=c=>{c.rotate(-.14);S(c,el(0,0,38),'#fff3ea',5);L(c,el(0,0,31),'#e5324b',5);F(c,P('M0,20C-24,4 -26,-16 -12,-18C-5,-19 0,-13 0,-10C0,-13 5,-19 12,-18C26,-16 24,4 0,20Z'),'#e5324b')};
UI.bantu=c=>{S(c,P('M0,-38C-24,-38 -32,-14 -20,2C-13,10 -13,14 -12,20H12C13,14 13,10 20,2C32,-14 24,-38 0,-38Z'),'#ffd84d',6);S(c,rr(-11,22,22,12,4),'#b7a9b5',4);c.fillStyle='#4b2136';c.font='800 34px Fredoka,sans-serif';c.textAlign='center';c.fillText('?',0,2)};
const petiAda=s=>{if(!(s.kis&&s.kis.x)&&!s.items.some(i=>i.k==='petik'))s.items.push({k:'petik',x:petikX(s.rl,s.rm),y:664})};
async function petikKakek(it){const n=kunciPeti(),N=S_.nama,i=kisahSiap();it.gy=.5;X.klik();
 if(i&&i<5)return mulaiKisah(i);
 if(S_.peti){if(S_.kis.b&&S_.kis.s[5])return isiKardus(it);if(S_.kis.b||!S_.kis.s[4])return void me.talk(pick(['Itu punyaku. Semuanya.','Jangan dihitung. Lengkap kok.','Boleh lihat. Nggak boleh pegang.']),2.4);
  return isiKardus(it)}
 if(kisahB()){me.muka('happy',1.4);return void me.talk(S_.kis.h===S_.hg?'Besok aku ceritain lagi.':'Nanti malam aku ceritain.',2.4)}
 me.muka(sifat()>2?'marah':'wow',2);me.talk(sifat()<2?'Itu… jangan dibuka, ya. Malu.':pick(['HEH. Jangan dibuka.','Rahasia negara.','Tangannya!']),2.4);dialog({ic:'it:petik',nm:'Kardus',kp:1,t:[n?`${N} masih nggak mau dibuka. Baru ${n} dari 4 warga yang maafin ulahnya dulu. Tinggal ${WARGA.filter(k=>!S_.kunci[k]).map(nW).join(', ')}.`:`Kardus tempat kamu nemuin ${N}. Ada isinya, tapi tiap mau dibuka dia dudukin. Kayaknya ada hubungannya sama kelakuannya dulu di kampung ini.`],b:[['ok','Oke, oke']]})}
// Sesudah barang warga dikembalikan, tinggal satu yang tidak dia kasih ke siapa-siapa. Kalau ceritanya sudah tamat, kardusnya boleh dibuang
async function isiKardus(it){const my=tok,N=S_.nama;if(!S_.kis.b){S_.kis.b=1;simpan();
  await dialog({ic:'it:petik',nm:'Isi kardus',t:perKal('Paling bawah, dibungkus rapi pakai koran: bungkus klepon. Yang kamu kasih malam itu. Masih disimpan.'),b:[['','…']]});if(tok!==my)return;me.muka('open',3,{m:'flat'});await dialog({ic:'ui:aku',nm:N,p:me,t:perKal(['Jangan mikir macam-macam. Itu cuma lupa dibuang.','…Makasih, ya. Yang waktu itu.']),b:[['ok','Sini, elus dulu']]});if(tok!==my)return;me.muka('happy',2);hati(me.x,me.y-160,8);if(!S_.kis.s[5])return;await jeda(1.8);if(tok!==my||mode||DLG)return}
 if(!S_.kis.s[5])return;const j=await dialog({ic:'it:petik',nm:'Kardus',t:['Kardusnya sudah nggak kepakai. Mau dibuang?'],b:[['ya','Buang aja'],['','Simpan dulu']]});if(tok!==my)return;
 if(j)buangKardus(it);else toast('Bisa dibuang kapan saja. Ketuk aja kardusnya.')}
// hilang selamanya dari rumah: dicatat di S_.kis.x supaya tidak dipasang lagi waktu simpanan dibuka
function buangKardus(it){if(!S_.items.includes(it))return;if(me.bz&&me.x===it.x){me.bz=0;me.y=it.y+40}KSD=null;S_.items=S_.items.filter(i=>i!==it);S_.kis.x=1;turunin(S_.items);debu(it.x-40,it.y,9);debu(it.x+40,it.y,9);X.pop();simpan();if(!mode){me.muka('happy',2,{arm:1});me.talk('Dadah, kardus. Bungkus kleponnya tetap aku simpan.',3.4)}}

// ---------- tanda di atas kepala ----------
function tandaWarga(c,p){if(!S_.crt||!S_.crt[p.id]||p.say||DLG)return;const t=crtTanda(p.id);if(!t)return;const y=p.y-p.z-(p.d.t==='kelinci'?270:p.wear.head?252:232)*p.s-abs(sin(T*3.4))*10;c.save();c.translate(p.x,y);
 if(t==='cari'){S(c,rr(-26,-18,52,32,14),'#fff8ee',4);for(const x of[-12,0,12])F(c,el(x,-2,4),'#7f61c4')}
 else{c.font='400 58px "Cherry Bomb One",sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=13;c.strokeStyle='#4b2136';c.strokeText(t==='tawar'?'!':'?',0,18);c.fillStyle=t==='tawar'?'#ffd23f':'#9be27a';c.fillText(t==='tawar'?'!':'?',0,18)}c.restore()}

// ---------- simpanan ----------
// Simpanan sebelum 29 Desember 2026 mencatat cerita sebagai nomor urut. Ini urutan lamanya, buat dipindah ke catatan per cerita
const IDL={rt:['lapor','tidur','inspeksi','stempel','tanah','teladan','sarjana'],kumis:['maling','ganti','mbah','halaman','duit'],sri:['sayur','klepon','katering','harta','dapur'],ucup:['dendam','latihan','pentil','ekspedisi','sebangku']};
// yang lebih lama lagi mencatat satu nomor bab buat sekampung
function pindahBab(b){const n=b-1,o=crtBaru();o.rt.i=n>=11?6:n>=8?5:n>=7?4:n>=5?3:n>=1?1:0;o.kumis.i=n>=6?2:n>=2?1:0;o.sri.i=n>=10?4:n>=8?2:n>=3?1:0;o.ucup.i=n>=9?3:n>=4?1:0;return o}
// lama = masih bernomor urut. kc = siapa saja yang sudah memaafkan, rl = tingkat rumahnya
function bersihCrt(s,n,lama,kc,rl){const o=crtBaru(),v=s&&typeof s==='object'?s:{},B=(x,b=0,m=1e6)=>Math.floor(n(x,b,0,m));for(const k of WARGA){const a=v[k],q=o[k],D=CRT[k];if(!a||typeof a!=='object')continue;
  let id='';if(lama){const i=B(a.i,0,IDL[k].length);for(let j=0;j<i;j++)q.ok[IDL[k][j]]=1;if(k==='ucup'&&q.ok.pentil)q.ok.peluit=1;id=IDL[k][i]}else{const y=a.ok&&typeof a.ok==='object'?a.ok:{};for(const d of D)if(y[d.id])q.ok[d.id]=1;id=(D[B(a.i,0,99)]||{}).id}
  if(kc[k])for(const d of D)if(d.u)q.ok[d.id]=1;for(const d of D)if(d.kc&&q.ok[d.id])kc[k]=1;
  q.td=B(a.td);q.sd=B(a.sd);q.tp=B(a.tp);q.s=B(a.s,0,2);
  q.g=(Array.isArray(a.g)?a.g:[]).slice(0,6).filter(g=>Array.isArray(g)&&Object.prototype.hasOwnProperty.call(EV,g[0])).map(g=>[g[0],Math.floor(n(g[1],1,1,99)),B(g[2],0,5)]);q.l=B(a.l,0,q.g.length);q.c=B(a.c,0,99);
  const d=D.find(d=>d.id===id);if(!q.g.length||!q.tp&&(!d||q.ok[id]))q.s=0;if(q.s===1&&q.l>=q.g.length)q.s=2;
  // cerita utama yang langkahnya diringkas: yang sudah dikerjakan tetap dihitung
  if(lama&&q.s&&!q.tp&&d.u&&id!=='lapor'){const sd={};q.g.forEach((g,l)=>{sd[g[0]]=q.s===2||l<q.l?99:l===q.l?q.c:0});if(rl>0)sd.renov=99;if(sd.gali)sd.cacing=99;q.g=d.g.map((g,j)=>[g[0],1,j]);q.l=q.g.findIndex(g=>!(sd[g[0]]>=1));q.c=0;if(q.l<0){q.l=q.g.length;q.s=2}else q.s=1}
  if(!q.s){q.g=[];q.l=q.c=q.tp=0}
  if(q.s&&!q.tp)q.i=D.indexOf(d);else lanjutC(k,q)}return o}
