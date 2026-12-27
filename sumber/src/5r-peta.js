// ===================================================================
// PETA KAMPUNG: semua tempat dalam satu jendela, dan sambungan sekolah & kerja ke misi dan cerita
// ===================================================================
const petaL=()=>[['home','rm:'+S_.rm,S_.rm==='kolong'?'Kolong':'Rumahku'],['toko','ui:toko','Toko'],['koperasi','ui:bank','Koperasi'],['lapangan','ui:krupuk','Lapangan'],['empang','ui:pancing','Empang'],['sekolah','ui:sekolah','Sekolah'],['lapak','ui:kerja','Lapak Babeh'],...(CR?[['circle','ui:circle','Circle']]:[]),['kumis','np:kumis','Pak Kumis'],['sri','np:sri','Mbak Sri'],['ucup','np:ucup','Dek Ucup'],...[0,1,2].map(i=>BR&&BR.slot(i)).map((t,i)=>t&&['t'+i,'ui:bareng',t.nama]).filter(Boolean)];
function bukaPeta(){lembar('Mau ke mana?',null,()=>`<div class="peta">${petaL().map(([n,i,t])=>`<button data-a="peta|${n}">${ic(i)}<b>${esc(t)}</b></button>`).join('')}</div>`)}
AKSI.peta=n=>{tutup.f=null;tutup();if(sceneName!=='desa')return pergi('desa',n);jalanKe(n)};
document.head.insertAdjacentHTML('beforeend',`<style>.peta{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:10px;padding-bottom:10px}.peta button{display:grid;justify-items:center;align-content:start;gap:4px;background:#ffe9ec;border-radius:20px;padding:8px 4px 10px;min-height:112px}.peta button:active{translate:0 2px}.peta canvas{width:68px;height:68px;background:#fff8f0;border-radius:16px;padding:4px;box-sizing:border-box}.peta b{font-size:15px;line-height:1.1;overflow-wrap:anywhere}</style>`);
// tombol tempat: di baris bawah kalau ada, kalau tidak lewat Peta
const tTempat=(n,t)=>{const b=diLembar(`[data-a="peta|${n}"]`);return b?{el:b}:$('#lapis').hidden?{el:tDock(t)||tDock('Peta')}:null};
// ---------- kejadian, petunjuk, dan misi ----------
Object.assign(EV,{daftar:['Daftar sekolah','ui:sekolah'],belajar:['Ikut pelajaran di sekolah','ui:eja'],lulus:['Lulus ujian sekolah','ui:toga'],lulus2:['Lulus SMP','it:ijazah2'],lulus4:['Lulus kuliah','ui:toga'],izin:['Minta izin Babeh','np:babeh'],kerja:['Selesaikan satu kerjaan','ui:kerja'],kerjajalan:['Kerja di jalanan','ui:kentrung'],kerja_dapur:['Jadi tukang goreng','ui:wajan'],kerja_kantor:['Kerja di koperasi','ui:stempel']});
const kePintu=(n,t,q)=>()=>{const b=q&&diLembar(q);if(b)return{el:b};if(KRJ[sceneName]||sceneName==='kelas')return;if(!$('#lapis').hidden)return tTempat(n,t);if(ke('desa',n)||mode||me.path)return;return tTempat(n,t)};
const hSek=(s,t,q)=>({s,t,arah:kePintu('sekolah','Sekolah',q)}),hKrj=(s,t,q)=>({s,t,arah:kePintu('lapak','Kerja',q)});
Object.assign(HINT,{
 daftar:hSek('Tekan Sekolah di kampung',()=>{const J=JJG[Math.min(4,S_.skl.l+1)];return`Di Kampung, tekan Sekolah. ${jmlMenang()>=J.bea?'Beasiswamu sudah cukup, tinggal tekan Daftar.':`Beasiswa ${J.s} butuh menang lomba ${J.bea} kali, kamu baru ${jmlMenang()}.`}`},'[data-a^="skl|daftar"]:not(:disabled)'),
 belajar:hSek('Tekan Sekolah, pilih pelajaran',()=>'Di Kampung, tekan Sekolah, lalu Belajar. Pelajaran yang sudah dipakai hari ini masih bisa buat latihan. Kalau belum jadi murid, daftar dulu.','[data-a^="skl|belajar"]'),
 lulus:hSek('Kumpulin bintang, lalu ujian',()=>'Kumpulin bintang dari tiap pelajaran sampai cukup. Nanti muncul tombol Ikut ujian. Boleh salah dua kali.','[data-a="skl|ujian"]:not(:disabled)'),
 izin:hKrj('Lapak Babeh di ujung kampung',()=>'Di Kampung, tekan Kerja, lalu Minta izin. Kadang Babeh minta makanan atau minta dihibur. Izinnya berlaku satu hari di dunia game.','[data-a="krj|izin"]'),
 kerja:hKrj('Tekan Kerja di kampung',()=>'Di Kampung, tekan Kerja, lalu pilih kerjaannya. Kerja jalanan butuh izin Babeh, yang lain butuh ijazah. Hasilnya dihitung kalau kerjanya nggak asal-asalan.','[data-a^="krj|mulai"]:not(:disabled)'),
 kerjajalan:hKrj('Ngamen, jual tisu, atau sol sepatu',()=>'Di Kampung, tekan Kerja, buka Jalanan. Minta izin Babeh dulu, baru mulai.','[data-a="krj|izin"],[data-a="krj|mulai|ngamen"]:not(:disabled)'),
 kerja_dapur:hKrj('Butuh ijazah SMP',()=>'Lulus SMP dulu di Sekolah. Sesudah itu, tekan Kerja, buka Pakai ijazah, lalu pilih Tukang goreng.','[data-a="krj|mulai|dapur"]:not(:disabled)'),
 kerja_kantor:hKrj('Butuh ijazah sarjana',()=>'Lulus kuliah dulu di Sekolah. Sesudah itu, tekan Kerja, buka Pakai ijazah, lalu pilih Staf koperasi.','[data-a="krj|mulai|kantor"]:not(:disabled)')});
HINT.lulus2=HINT.lulus4=HINT.lulus;
// misi yang baru boleh keluar kalau pemainnya memang bisa mengerjakannya
Object.assign(BISAE,{belajar:()=>S_.skl.j>0||S_.skl.l>=4});
POOL.hr[0].push(['belajar',2]);POOL.hr[1].push(['kerja',1],['izin',1]);POOL.mg[0].push(['belajar',8]);POOL.mg[2].push(['kerja',10]);POOL.bl[2].push(['kerja',35]);
// ---------- cerita lanjutan tiap warga ----------
CRT.ucup.push({n:'Teman sebangku',lv:3,t:()=>[`Bangku sebelahku di kelas kosong. ${S_.nama} sekolah aja, yuk. Biar aku ada temannya.`,'Kata Bu Tutik, yang sering juara dapat beasiswa. Gampang. Kata aku.'],
 g:[['juara',()=>Math.max(1,3-jmlMenang()),'Menang lomba dulu, biar dapat beasiswa SD.',{bila:()=>jmlMenang()<3&&!S_.skl.l&&!S_.skl.j}],['daftar',1,'Daftar SD di Sekolah, ujung kampung sebelah kanan.',{bila:()=>!S_.skl.l&&!S_.skl.j}],['belajar',2,'Ikut dua pelajaran bareng Dek Ucup.']],h:{koin:60,fd:'doger',fn:4},z:'Kita sebangku! Kamu yang nyatat, aku yang nyontek. Eh, bercanda. Bu Tutik dengar nggak?'});
CRT.kumis.push({n:'Cari duit halal',lv:2,t:()=>['Dulu dia nyolong ikan asin buat makan. Sekarang ajarin dia cari duit sendiri.','Izin dulu ke Babeh Jali. Orangnya galak di awal doang. Kayak saya.'],
 g:[['izin',1,'Minta izin Babeh di Lapak Babeh.',{bila:()=>!izinAda()}],['kerjajalan',2,'Kerja jalanan dua kali. Ngamen, jual tisu, atau sol sepatu.'],['ngobrol_kumis',1,'Pamerin hasilnya ke Pak Kumis.']],h:{koin:70,fd:'nasi',fn:3},z:'Uang hasil keringat sendiri itu beda wanginya. Agak apek, tapi bangga.'});
CRT.sri.push({n:'Dapur butuh orang',lv:5,t:()=>['Pesanan gorengan makin numpuk. Saya butuh orang dapur yang bisa hitung dan baca.','Lulus SMP dulu, ya. Habis itu langsung saya terima.'],
 g:[['lulus2',1,'Lulus SMP di Sekolah.',{bila:()=>S_.skl.l<2}],['kerja_dapur',2,'Jadi tukang goreng dua kali di dapur Mbak Sri.']],h:{koin:150,fd:'klepon',fn:6},z:()=>`Yang dulu tidur di depan dapur, sekarang jaga wajannya. ${S_.nama}, saya bangga. Yang gosong tadi nggak usah dibahas.`});
CRT.rt.push({n:'Sarjana dari kardus',lv:8,t:()=>[`Belum pernah ada warga kampung ini yang jadi sarjana. Saya mau ${S_.nama} yang pertama.`,'Jangan bilang siapa-siapa, tapi ruang tamu saya sudah siap buat syukuran.'],
 g:[['lulus4',1,'Lulus kuliah di Sekolah.',{bila:()=>S_.skl.l<4}],['kerja_kantor',2,'Kerja di koperasi dua kali.'],['ngobrol',4,'Ceritain ke warga.']],h:{koin:400,it:'guci'},gl:'Kebanggaan Kampung',z:()=>`Dari ngorek sampah pos ronda sampai pakai toga. Fotonya saya pajang di balai warga. Sebelahnya foto saya. Lebih besar.`});
