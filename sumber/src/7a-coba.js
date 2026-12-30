// ===================================================================
// RUANG COBA: buka alamat game dengan ?coba di belakangnya.
// Semua mini game bisa langsung dimainkan. Tidak ada yang disimpan: rupa dan nama piaraan cuma dibaca dari simpanan asli,
// tidak pernah ditulis balik. Tenaga, jam, dan jatah harian diisi ulang tiap kali mulai.
// ===================================================================
let CBL=0; // 0 = seperti pemain baru, 1 = sedang, 2 = sudah jago
const CBT=['Awal main','Sedang','Susah'];
// [kunci, adegan, bekal, nama, ikon, cara main singkat]
const CBI=[
 ['Cerita',[1,2,3,4,5].map(i=>['kisah'+i,'kisah',{i,ul:1},KIS[i].n,KIS[i].ic,i===1?'Pembuka':i===5?'Tamat':'Cerita '+i])],
 ['Lomba dan main',[['krupuk','krupuk',,'Makan kerupuk','ui:krupuk','Geser, mulutnya ikut'],['balap','balap',,'Balap karung','ui:balap','Ketuk pas kuning'],['gelang','gelang',,'Lempar gelang','ui:gelang','Tarik, bidik, lepas'],['dapurku','dapurku',{k:'bening',n:2},'Memasak','ui:wajan','Potong, bumbui, angkat'],['bola','bola',,'Timang bola','ui:bola','Jangan sampai jatuh'],['pancing','pancing',,'Mancing','ui:pancing','Tahan, lepas, tarik'],['gali','gali','h','Menggali','ui:alg_pacul','Ketuk tanahnya, ikuti bintangnya']]],
 ['Hobi di rumah',Object.keys(HBG).map(k=>['hb_'+k,'hobi',{k},HBG[k].n,'it:'+k,HBG[k].t[0].replace(/\.$/,'')])],
 ['Sekolah',[['hitung','kelas',{mp:'hitung'},'Berhitung','ui:hitung','Pilih yang benar'],['eja','kelas',{mp:'eja'},'Bahasa Inggris','ui:eja','Susun kata Inggrisnya'],['angklung','kelas',{mp:'angklung'},'Angklung','ui:angklung','Tiru nadanya'],['nusantara','kelas',{mp:'nusantara'},'Nusantara','ui:nusantara','Kenali daerahnya'],['pipa','kelas',{mp:'pipa'},'Sambung pipa','ui:pipa','Alirkan air ke rumah'],['ipa','karir',{skl:1,mp:'ipa',g:'lab',th:'kelas'},'IPA','ui:ipa','Mikroskop dan rantai makanan'],['kimia','karir',{skl:1,mp:'kimia',g:'takar',th:'kelas'},'Kimia','ui:kimia','Tuang pas di takarannya'],['ujian','kelas',{mp:'ujian'},'Ujian','ui:ujian','Boleh salah dua kali']]],
 ['Kerja jalanan',[['ngamen','ngamen',,'Ngamen','ui:kentrung','Ikuti nadanya'],['tisu','tisu',,'Jual tisu','ui:tisu','Awas lampu hijau'],['sol','sol',,'Sol sepatu','ui:sol','Jahit yang pas'],...[['lari','tisu','Lagi jual tisu, terus lari'],['selip','sol','Lagi nyol sepatu, terus nyelip'],['ngumpet','ngamen','Lagi ngamen, terus ngumpet']].map(([k,j,t],i)=>['babeh'+i,j,{nk:1,kb:k},'Kabur dari Babeh '+(i+1),'np:babeh',t])]],
 ['Kerja pakai ijazah',[['kasir','kasir',,'Kasir','ui:kasir','Hitung kembalian'],['dapur','dapur',,'Tukang goreng','ui:wajan','Jangan gosong'],['kurir','kurir',,'Kurir','ui:kurir','Hindari rintangan'],['kantor','kantor',,'Koperasi','ui:stempel','Setuju atau tolak']]],
 ...[['Naik pangkat di jalanan',['ngamen','tisu','sol']],['Naik pangkat pakai ijazah',['kasir','dapur','kurir','kantor']]].map(([j,K_])=>[j,K_.flatMap(k=>JNJ[k].slice(1).map(([jb,m])=>['kr_'+k+m,'karir',{k,g:m},jb,KRJ[k].ic,GMK[m].n]))])];
const CBS=['kisah','krupuk','balap','gelang','dapurku','bola','pancing','kelas','ngamen','tisu','sol','kasir','dapur','kurir','kantor','karir','hobi','gali'];
let cbk=null;
function siapCoba(n,o){const j=[1,2,4][CBL],s=S_;Object.assign(s,{lv:30,xp:0,koin:500,bank:0,hg:1,hari:1,tod:10,kgt:0,skt:0,hri:hriBaru(),nunggu:[],sl:{krupuk:[0,4,8][CBL],balap:[-2.5,2,6][CBL]},skl:{...sklBaru(),l:KRJ[n]||n==='karir'&&!(o&&o.skl)?4:j-1,j:KRJ[n]||n==='karir'&&!(o&&o.skl)?0:j,k:n==='kelas'&&JJG[j]?JJG[j].kl:1},krj:{...krjBaru(),iz:1,mr:o&&o.nk?1:0,n:Object.fromEntries(Object.keys(KRJ).map(k=>[k,[0,8,20][CBL]])),p:Object.fromEntries(Object.keys(KRJ).map(k=>[k,CBL+1])),g:Object.fromEntries(Object.keys(KRJ).map(k=>[k,CBL*4]))}});for(const k in s.st)s.st[k]=90;s.st.energi=100;s.gali=8;if(n==='gali')s.glt={a:['injak','pacul','eks'][CBL],pn:['injak','pacul','eks'],n:0};KBRP=o&&o.kb||''}
// dipanggil dari pergi(): selain mini game, semua jalan pulangnya ke daftar
function ruteCoba(n,o){if(n==='judul')return[n,o];if(n==='kisah'&&o.i===1)[n,o]=['temu','ulang'];if(n==='temu'&&o==='ulang'){siapCoba(n);return[n,o]}if(!CBS.includes(n))return['judul','coba'];siapCoba(n,o);return[n,o]}
function isiCoba(){return`${pita('ui:aku',`<b>Ruang coba.</b> ${esc(S_.nama)} yang asli aman. Koin, waktu, dan kemajuannya nggak ikut berubah.`)}<div class="sub">${CBT.map((t,i)=>`<button data-a="cbl|${i}" class="${i===CBL?'on':''}">${t}</button>`).join('')}</div>${judulK('Toko')+kotakK([kartu({g:'st:astronot',n:'Baju dan emot',l:lbl('Coba semuanya, gratis'),b:'<button class="pk" data-a="cbgaya">Buka</button>'})])}${CBI.map(([j,L_])=>judulK(j)+kotakK(L_.map(([k,,,n,i,t])=>kartu({g:i,n,s:k===cbk?'Terakhir':'',l:lbl(t),b:`<button class="pk" data-a="coba|${k}">Main</button>`})))).join('')}<div class="aksi"><button class="kue" data-a="cbkeluar">Balik ke game asli</button></div>`}
function bukaCoba(){tutup.f=null;lembar('Coba mini game',null,isiCoba);$('#mulai').innerHTML='<span>Pilih mini game</span>';const q=cbk&&$(`#isi [data-a="coba|${cbk}"]`);q&&q.closest('.kart').scrollIntoView({block:'center'})}
AKSI.cbl=i=>{CBL=clamp(+i|0,0,2);X.klik();lembar.segar()};
AKSI.coba=k=>{for(const[,L_]of CBI)for(const a of L_)if(a[0]===k){cbk=k;tutup.f=null;tutup();X.menang();return void pergi(a[1],a[2])}};
// toko gaya: koin dan level dibuat cukup, pulangnya ke daftar lagi
AKSI.cbgaya=async()=>{Object.assign(S_,{lv:30,koin:99999,tod:10});await siapBayar();tutup.f=null;tutup();bukaToko('baju');tutup.f=bukaCoba};
AKSI.cbkeluar=()=>{location.href=location.pathname};
// tombol 'main lagi' di hasil lomba dan kerja langsung mengulang, tanpa cek jam dan jatah
if(COBA){AKSI.lomba=k=>AKSI.coba(k)}
// pinjam rupa dan nama dari simpanan asli, cuma dibaca
function mulaiCoba(){S_=baru();const a=bacaLokal('buntel-v1');if(a){const r=rapikan(a);S_.nama=r.nama;S_.d=r.d;S_.wear=r.wear}Object.assign(S_,{jadi:1,lihat:1e3,tut:1,bt:240});siapCoba('');gantiMisi();me.d=S_.d;me.wear=S_.wear}
