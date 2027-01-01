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
function isiCoba(){return`${pita('ui:aku',`<b>Ruang coba.</b> ${esc(S_.nama)} yang asli aman. Koin, waktu, dan kemajuannya nggak ikut berubah.`)}${judulK('Main bebas')+kotakK(BKB.map((b,i)=>kartu({g:b.ic,n:b.n,l:lbl(b.t),b:`<button class="pk" data-a="bebas|${i+1}">Mulai</button>`})))}${judulK('Seberapa susah mini gamenya')}<div class="sub">${CBT.map((t,i)=>`<button data-a="cbl|${i}" class="${i===CBL?'on':''}">${t}</button>`).join('')}</div>${judulK('Toko')+kotakK([kartu({g:'st:astronot',n:'Baju dan emot',l:lbl('Coba semuanya, gratis'),b:'<button class="pk" data-a="cbgaya">Buka</button>'})])}${CBI.map(([j,L_])=>judulK(j)+kotakK(L_.map(([k,,,n,i,t])=>kartu({g:i,n,s:k===cbk?'Terakhir':'',l:lbl(t),b:`<button class="pk" data-a="coba|${k}">Main</button>`})))).join('')}<div class="aksi"><button class="kue" data-a="cbkeluar">Balik ke game asli</button></div>`}
function bukaCoba(){if(MBB){MBB=0;document.body.classList.remove('bbs');mulaiCoba()}tutup.f=null;lembar('Ruang coba',null,isiCoba);$('#mulai').innerHTML='<span>Pilih mini game</span>';const q=cbk&&$(`#isi [data-a="coba|${cbk}"]`);q&&q.closest('.kart').scrollIntoView({block:'center'})}
AKSI.cbl=i=>{CBL=clamp(+i|0,0,2);X.klik();lembar.segar()};
AKSI.coba=k=>{for(const[,L_]of CBI)for(const a of L_)if(a[0]===k){cbk=k;tutup.f=null;tutup();X.menang();return void pergi(a[1],a[2])}};
// toko gaya: koin dan level dibuat cukup, pulangnya ke daftar lagi
AKSI.cbgaya=async()=>{Object.assign(S_,{lv:30,koin:99999,tod:10});await siapBayar();tutup.f=null;tutup();bukaToko('baju');tutup.f=bukaCoba};
AKSI.cbkeluar=()=>{location.href=location.pathname};
// tombol 'main lagi' di hasil lomba dan kerja langsung mengulang, tanpa cek jam dan jatah
if(COBA){const a=AKSI.lomba;AKSI.lomba=(...q)=>MBB?a(...q):AKSI.coba(q[0])}
// pinjam rupa dan nama dari simpanan asli, cuma dibaca
function mulaiCoba(){kunciCoba();S_=baru();const a=bacaLokal('buntel-v1');if(a){const r=rapikan(a);S_.nama=r.nama;S_.d=r.d;S_.wear=r.wear}Object.assign(S_,{jadi:1,lihat:1e3,tut:1,bt:240});siapCoba('');gantiMisi();me.d=S_.d;me.wear=S_.wear}

// ---------- MAIN BEBAS ----------
// Kampungnya jalan seperti biasa, tapi mulai dari titik cerita yang dipilih. Tetap tidak ada yang disimpan.
// rm.. = denah isi rumahnya (BP di 5w-impian.js), mf = warga yang sudah maafin, ks = cerita yang sudah ditonton, sm = cerita sampingannya sudah habis
const BKB=[
 {n:'Tengah game',t:'Level 12, baru dua warga yang maafin',ic:'rm:keluarga',lv:12,hg:24,tod:8,bp:'keluarga1',rp:['gubuk','petak','keluarga'],mf:['rt','kumis'],ks:[2],dk:45,ah:350,sk:2},
 {n:'Menjelang tamat',t:'Level 24, tinggal cerita terakhir',ic:'ui:payung',lv:24,hg:66,tod:17.6,bp:'joglo1',rp:['gubuk','petak','keluarga','kebaya','joglo'],mf:WARGA,ks:[2,3,4],dk:75,ah:950,sk:3},
 {n:'Sudah tamat',t:'Level 30, semua kebuka',ic:'rm:sultan',lv:30,hg:90,tod:8,bp:'bali1',rp:Object.keys(RMH).filter(k=>k!=='kolong'&&k!=='sultan'),mf:WARGA,ks:[2,3,4,5],dk:100,ah:4000,sk:4,sm:1},
 // buat mengecek belanja dan barang yang kebuka satu-satu: uangnya sungguhan, tidak diisi ulang sendiri
 {n:'Tamat, kantong kosong',t:'Level 1, gubuk kosong, belum punya apa-apa',ic:'rm:gubuk',lv:1,hg:20,tod:8,rp:['gubuk'],mf:WARGA,ks:[2,3,4,5],dk:20,ah:0,sk:0,nol:1,koin:1000}];
let QCK=1,QCS=1; // koin tanpa batas, stat penuh terus
const KOINQ=999999;
function isiPenuh(){if(QCK){S_.koin=Math.max(S_.koin,KOINQ);S_.bahan.kayu=Math.max(S_.bahan.kayu,999);S_.bahan.bata=Math.max(S_.bahan.bata,999)}if(QCS){for(const k in S_.st)S_.st[k]=100;if(S_.skt||S_.sht.sk){S_.skt=0;S_.sht=shtBaru()}}}
function bekalBebas(t){const b=BKB[t-1],s=baru(),o=b.bp?rumahBP(b.bp):{rm:'gubuk',ex:0,rz:{},dinding:s.dinding,lantai:s.lantai,items:[]},M=RMH[o.rm];mulaiCoba();QCK=b.nol?0:1;QCS=1;
 Object.assign(s,{nama:S_.nama,d:S_.d,wear:b.nol?{}:S_.wear,jadi:1,lihat:1e3,tut:1,bt:900,lv:b.lv,hg:b.hg,hari:b.hg,h0:0,tod:b.tod,kop:b.nol?0:1,rm:o.rm,rl:M.rl,rp:[...b.rp],ex:o.ex,rz:JSON.parse(JSON.stringify(o.rz)),dinding:o.dinding,lantai:o.lantai,lmr0:1,
  items:o.items.filter(i=>i.k!=='petik').map(i=>({...i})),food:b.nol?{}:{pisang:5,klepon:5,nasi:4,cilok:4},koin:b.koin||s.koin,gl2:0,peti:b.ks.includes(4)?1:0});
 for(const k of b.rp)for(const[L_,v]of[[s.dn,RMH[k].dn],[s.lt,RMH[k].lt]])if(!L_.includes(v))L_.push(v);for(const[x,y]of Object.values(s.rz)){if(x&&!s.dn.includes(x))s.dn.push(x);if(y&&!s.lt.includes(y))s.lt.push(y)}
 if(!b.nol)s.inv.lemariplastik=1;for(const k in s.wear)if(s.wear[k]&&!s.baju.includes(s.wear[k]))s.baju.push(s.wear[k]);
 for(const k in AHLI)s.ah[k]=b.ah;Object.assign(s.skl,{l:b.sk,j:0});
 for(const k of WARGA){s.dk[k]=b.dk;s.fr[k]=Math.floor(b.dk/10);if(!b.mf.includes(k))continue;s.kunci[k]=1;for(const d of CRT[k])if(d.u||b.sm){s.crt[k].ok[d.id]=1;if(d.gl&&!s.gelar.includes(d.gl))s.gelar.push(d.gl)}s.crt[k].i=CRT[k].findIndex(d=>!s.crt[k].ok[d.id]);if(s.crt[k].i<0)s.crt[k].i=CRT[k].length}
 for(const i of b.ks)s.kis.s[i]=1;s.kis.h=b.hg-1;s.kis.j=b.ks.includes(4)&&!b.ks.includes(5)?b.hg:0;if(s.peti){s.gelar.push('Warga Resmi');b.nol||s.baju.includes('mahkota')||s.baju.push('mahkota')}
 S_=s;petiAda(S_);isiPenuh();gantiMisi();me.d=S_.d;me.wear=S_.wear;KBRP='';KSN.rt=KSN.kd=0;UBN.clear();lap.clear();potret()}
AKSI.bebas=t=>{t=+t;if(!BKB[t-1]||tirai)return;tutup.f=null;tutup();if(mode&&mode!=='judul'&&scene.batal)scene.batal();X.menang();MBB=t;document.body.classList.add('bbs');
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return bekalBebas(t),pergi('home');pergi('home');if(tirai){const g=tirai.ganti;tirai.ganti=()=>{bekalBebas(t);g()}}};
// rumah bareng dipakai pemain sungguhan, jadi jangan dimasuki pakai koin tanpa batas
const ruteBebas=n=>!['circle','rumahteman','lari'].includes(n)||(toast('Main bareng nggak ikut di Ruang coba.'),false);
if(COBA){setInterval(()=>{if(!MBB||!S_||tirai||document.hidden)return;const k=S_.koin,e=S_.st.energi;isiPenuh();if((k!==S_.koin||e<99.5)&&!$('#hud').hidden)hud()},900);
 
 $('#misi').insertAdjacentHTML('beforeend',`<button id="qcb" class="kue" aria-label="Alat coba">${ic('ui:setel')}<b>Alat</b></button>`);
 $('#qcb').onclick=()=>{audio();X.klik();if(mode!=='rt'&&!tirai)alatBebas()};
 document.head.insertAdjacentHTML('beforeend','<style>#qcb{display:none;height:42px;align-items:center;gap:4px;padding:0 11px 0 6px;font-size:15px;border-radius:14px;flex:none;background:#c9b6f2}#qcb canvas{width:28px;height:28px}.bbs #qcb{display:flex}.bbs #tbareng{display:none!important}@media(max-height:480px) and (orientation:landscape){#qcb{padding:0 7px}#qcb b{display:none}}</style>')}
const JMQ=[['Pagi',7],['Siang',12],['Sore',16.5],['Malam',19.5]];
function alatBebas(){lembar('Alat coba',null,()=>{const sk=(a,t,on)=>`<button data-a="${a}" role="switch" aria-checked="${!!on}">${t}<i class="skl${on?' on':''}"></i></button>`,br=(a,t,v)=>`<button data-a="${a}">${t}<b>${v}</b></button>`,kl=(t,L_)=>`<h3 class="sth">${t}</h3><div class="set">${L_.join('')}</div>`;
 return kl('Bekal',[sk('bbkoin','Koin dan bahan tanpa batas',QCK),sk('bbstat','Stat selalu penuh',QCS),...(QCK?[]:[br('bbtambah|1000','Tambah 1.000 koin','Sekarang '+rb(S_.koin)),br('bbtambah|10000','Tambah 10.000 koin',''),br('bbbahan','Tambah 50 kayu dan bata',S_.bahan.kayu+' dan '+S_.bahan.bata)])])+
 `<h3 class="sth">Jam sekarang ${jamT()}</h3><div class="sub">${JMQ.map(([n,j])=>`<button data-a="bbjam|${j}">${n}</button>`).join('')}</div>`+
 kl('Lompat',[br('bbhari|1','Tidur sampai besok','Hari ke-'+(S_.hg+1)),br('bbhari|7','Lompat seminggu','Hari ke-'+(S_.hg+7)),br('bblv','Naik satu level','Sekarang '+S_.lv),br('bblvm','Langsung level maksimal',S_.lv<LVMB?'Level '+LVMB:'Sudah'),br('bbmaks','Keahlian dan pertemanan','Maksimal')])+
 kl('Mulai lagi dari',BKB.map((b,i)=>br('bebas|'+(i+1),b.n,'Level '+b.lv)))+
 '<div class="aksi"><button class="kue" data-a="bbkeluar">Balik ke Ruang coba</button></div>'})}
const beresB=()=>{tutup.f=null;tutup();if(mode&&scene.batal)scene.batal()};
AKSI.bbkoin=()=>{QCK^=1;if(!QCK)S_.koin=Math.min(S_.koin,5000);isiPenuh();hud();lembar.segar()};
AKSI.bbtambah=n=>{S_.koin+=+n;X.koin();hud();lembar.segar()};
AKSI.bbbahan=()=>{S_.bahan.kayu+=50;S_.bahan.bata+=50;X.pop();lembar.segar()};
AKSI.bbstat=()=>{QCS^=1;if(!QCS)for(const k in S_.st)S_.st[k]=Math.min(S_.st[k],60);isiPenuh();hud();lembar.segar()};
AKSI.bbjam=j=>{S_.tod=+j;hudWaktu();hud();beresB()};
// semua barang, rumah, dan proyek sudah kebuka sebelum level ini, dan bonus koinnya juga sudah mentok. Langsung loncat, tanpa panel naik level satu-satu
const LVMB=30;AKSI.bblvm=()=>{if(S_.lv<LVMB){S_.lv=LVMB;S_.xp=0;X.naik();toast(`Level ${LVMB}. Semua sudah kebuka.`)}hud();lembar.segar()};
AKSI.bblv=()=>{beresB();xp(butuh(S_.lv)-S_.xp)};
AKSI.bbmaks=()=>{for(const k in AHLI)S_.ah[k]=Math.max(ahliP(k),AHB[10]);for(const k of WARGA){S_.dk[k]=100;S_.fr[k]=10}hud();toast('Keahlian dan pertemanan sudah maksimal.');beresB()};
// malamnya dihitung betulan satu-satu, jadi pajak, kebun, dan kabar paginya ikut jalan
AKSI.bbhari=n=>{beresB();if(RKH||tirai)return;for(let i=1;i<+n;i++){hariBaru(1);isiPenuh()}me.stop();tutupHari(0)};
AKSI.bbkeluar=()=>{beresB();TUT=null;tutTampil();pergi('judul','coba')};
// dipasang waktu mulai, sebab sebagian tombolnya baru dibuat di 7-mulai.js.
// Simpanan asli dan cadangannya tidak boleh tersentuh dari sini, dan isi ruang coba tidak boleh dibawa ke game asli
let KCB=0;function kunciCoba(){if(KCB)return;KCB=1;for(const k of['kode','pakai','ganti','salin','lama','lamaya','barulagi'])AKSI[k]=()=>toast('Nggak bisa di Ruang coba.');const a=AKSI.kemenu;AKSI.kemenu=()=>MBB?AKSI.bbkeluar():a()}
