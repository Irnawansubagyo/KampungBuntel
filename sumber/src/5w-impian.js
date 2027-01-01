// ===================================================================
// IDE HIAS: contoh cara mengisi rumah yang dikejar pelan-pelan. Semua rumah yang dijual pasti punya idenya.
// Tiap ide dibuka sekali dengan nonton iklan 1x (atau langsung kebuka kalau iklannya sudah dihapus), lalu dikerjakan sendiri.
// Pilih satu, lalu gamenya nunjukin langkah berikutnya.
// Waktu Hias, letak barang yang belum ada kelihatan sebagai bayangan biru dan bisa langsung diketuk.
// ===================================================================
UI.denah=c=>{S(c,rr(-37,-30,74,60,6),'#3f78c9',5);for(let i=-1;i<2;i++){L(c,P(`M${i*18},-26V26`),'rgba(255,255,255,.2)',2);L(c,P(`M-33,${i*15}H33`),'rgba(255,255,255,.2)',2)}L(c,P('M-26,20V-10L0,-23L26,-10V20ZM-2,20V4H12V20M-18,-2H-10V7H-18Z'),'#fff8ee',4)};
// rm rumahnya, ex ruangan tambahan, rz saran dinding dan lantai tiap ruangan, L isinya: [barang, x, y, dibalik, warna]. y '^' = di atas perabot terdekat
const BP={
 gubuk1:{n:'Gubuk hangat',gy:'Hemat',rm:'gubuk',ex:0,rz:{0:['anyam','']},t:'Barangnya sedikit dan murah, tapi sudah ada WC, lampu, dan tempat duduk.',
  L:[['rumbai',450,108],['kalender',252,236],['foto',648,250],['kursiplastik',238,700],['mejasudut',338,668],['lampumeja',338,'^'],['lidah',436,672],['tikar',342,786],['jongkok',690,786],['ember',806,776]]},
 petak1:{n:'Petak minimalis',gy:'Rapi',rm:'petak',ex:0,rz:{0:['catkrem','kayu'],1:['catkrem','kayu']},t:'Tidur, ngopi, dan WC dalam satu petak. Nggak penuh, jadi gampang disapu.',
  L:[['gantungan',250,656],['kasur',704,668],['nakas',884,690],['lampumeja',884,'^',0,3],['rak',988,654],['jongkok',1172,776],['ember',1046,792],['karpetbulat',704,786,0,2],['tikar',400,790],['mejakopi',400,768],['toples',372,'^'],['kaktus',440,'^'],['jam',620,340],['lampurotan',620,100],['kalender',250,240]]},
 petak2:{n:'Petak kebun',gy:'Adem',rm:'petak',ex:0,rz:{0:['catmint',''],1:['catmint','']},t:'Tanaman di mana-mana. Cocok kalau tema Bu RT lagi minta yang hijau-hijau.',
  L:[['balebale',724,666],['tikar',724,786],['bangkukayu',404,776],['kaktus',350,'^'],['terarium',430,'^'],['lidah',566,668],['mejasudut',890,672],['petromaks',890,'^'],['monstera',990,662],['gantung',250,236],['gantung',620,226],['palem',262,668],['jongkok',1172,784],['ember',1046,794],['keset',1130,728,0,4]]},
 keluarga1:{n:'Keluarga muda',gy:'Lengkap',rm:'keluarga',ex:2,rz:{0:['catkrem','parket'],1:['catlila','parket'],2:['ubinhijau','catur'],3:['ubinputih','ubinmandi']},t:'Ruang tamu, kamar, dapur, dan kamar mandi, semuanya kepisah. Rumah paling pas buat ditinggali lama.',
  L:[['monstera',262,664],['sofabulat',690,666,0,2],['karpetbulat',640,786,0,2],['mejakopi',640,766],['toples',612,'^'],['kaktus',680,'^'],['lukisan',700,302],['lampurotan',700,100],
   ['lemaribaju',896,648],['ranjangkayu',1130,672,0,1],['nakas',1336,694],['lampumeja',1336,'^',0,1],['karpetbulu',1130,784,0,1],['foto',900,250],['jam',1340,300],
   ['kulkas',1662,650],['kompor',1812,648],['bakcuci',1992,648],['lemarigantung',2052,300],['mejamakan',1885,776],['kursimakan',1700,750],['kursimakan',2070,750,1],['ricecooker',1800,'^'],['keranjangbuah',1896,'^'],
   ['pancuran',2260,654],['kloset',2412,656],['keset',2392,756],['ember',2222,784],['pakis',2366,150]]},
 keluarga2:{n:'Markas main',gy:'Seru',rm:'keluarga',ex:1,rz:{0:['catbiru','karpetpenuh'],1:['malam','karpetpenuh'],2:['langitanak','']},t:'TV, konsol, ranjang tingkat, sampai trampolin. Bersihnya urusan nanti.',
  L:[['kursiputar',250,690,0,6],['gitar',352,664],['rakrendah',704,664],['tv',900,662],['konsol',660,'^',0,3],['radio',756,'^'],['karpetjalan',704,788],['bantalduduk',596,776,0,1],['bantalduduk',812,776,0,3],['neon',700,220],
   ['kasurtingkat',1130,672,0,6],['rak',1330,656],['lampu',986,664],['karpetbulat',1130,786,0,6],['dangdut',900,250],['layangan',1340,250],
   ['dingdong',1676,650],['pengeras',1796,652],['lampulava',1796,'^'],['kloset',1900,656],['trampolin',2000,786,0,1],['barbel',1744,788],['rumbai',1806,110]]},
 kebaya1:{n:'Teras Betawi',gy:'Jadul',rm:'kebaya',ex:1,rz:{2:['kotakpiknik','peranakan']},t:'Bale-bale, kursi rotan, dan ondel-ondel buat nyambut tamu. Tinggal seduh kopi.',
  L:[['ondel',256,662],['balebale',690,666],['tikar',690,784],['mejakopi',690,766,0,1],['termos',650,'^'],['toples',730,'^'],['kalender',640,250],['jam',770,250],['kursi',896,672],['mejasudut',1002,670],['telepon',1002,'^'],['kursi',1108,672,1],['kasur',1316,670],['kipas',1506,664],['lidah',356,670],['foto',920,280],['lampurotan',846,100],['kerupuk',1532,764],
   ['kompor',1700,648,0,3],['bakcuci',1878,648,0,3],['jongkok',1740,786],['ember',1634,790]]},
 joglo1:{n:'Joglo tenang',gy:'Kalem',rm:'joglo',ex:1,rz:{2:['kawung','']},t:'Kayu, wayang, dan kursi goyang. Paling enak pas hujan.',
  L:[['gebyok',704,650],['gunungan',900,280],['jamkukuk',1330,280],['kursigoyang',596,744,0,1],['mejakopi',740,768,0,1],['bonsai',740,'^'],['karpetkotak',700,790,0,4],['guci',860,660],['ranjangkayu',1130,672,0,4],['nakas',1340,694,0,1],['petromaks',1340,'^'],['lampit',1130,788],['topeng',250,250],['lampurotan',800,100,0,1],
   ['kompor',1702,648,0,3],['kloset',1866,656],['bangkukayu',1800,784,0,1],['termos',1760,'^'],['toples',1836,'^'],['ember',1990,786]]},
 bali1:{n:'Bali tropis',gy:'Tropis',rm:'bali',ex:1,rz:{1:['tropis',''],2:['ubinhijau','batualam']},t:'Payung, kamboja, dan tanaman gantung. Rasanya liburan terus.',
  L:[['tedung',282,664],['balebale',704,666],['lampit',704,786],['mejakopi',704,766,0,2],['anggrek',704,'^'],['topeng',700,280],['pakis',860,150],['kamboja',896,664],['ranjangkayu',1130,672,0,5],['nakas',1336,694,0,2],['lilin',1336,'^'],['karpetbulu',1130,786],['monstera',1370,764],
   ['pisanghias',1496,664],['bakrendam',1748,684],['kloset',1926,656],['keset',1760,776,0,4],['pakis',1806,150],['ember',1916,790]]},
 sultan1:{n:'Sultan santai',gy:'Mewah',rm:'sultan',ex:2,rz:{0:['catbiru',''],3:['ubinpink','caturpink'],4:['ubinputih','ubinmandi']},t:'Lampu kristal di tengah, piano di pojok, dan bak rendam buat bos yang capek.',
  L:[['guci',250,662],['sofapanjang',700,668,0,4],['permadani',700,790,0,3],['mejakopi',700,764,0,3],['anggrek',664,'^'],['lilin',744,'^'],['lampulengkung',414,658],['akuarium',976,662],['kristal',760,250],['piano',1190,662],['gunungan',1257,260],['ranjangkelambu',1518,674,0,1],['nakas',1740,694,0,3],['lampubulan',1740,'^'],['karpetbulu',1518,790],
   ['kulkasdua',2092,648],['kompor',2270,648,0,1],['bakcuci',2450,648,0,1],['mejamakan',2285,776,0,3],['kursimakan',2100,752,0,3],['kursimakan',2470,752,1,3],['mesinkopi',2230,'^'],['keranjangbuah',2330,'^'],
   ['bakrendam',2708,686,0,1],['kloset',2888,656,0,1],['keset',2730,776,0,1],['pakis',2766,150],['mesincuci',3036,792,0,2]]}};
for(const k in BP)BP[k].L=BP[k].L.filter(a=>ITEM[a[0]]);
// isi lengkap tiap rumah (TPL di 5o-properti) jadi ide hias juga
for(const[k,n,gy,t]of[
 ['petak','Petak lengkap','Lengkap','Satu petak ditambah satu ruangan. Dapur, kasur, dan kamar mandinya sudah punya tempat sendiri.'],
 ['keluarga','Keluarga lengkap','Ramai','Lima ruangan, dari ruang tamu sampai kamar mandi. Muat buat kumpul satu RT.'],
 ['honai','Honai hangat','Hangat','Tungku di tengah, noken di dinding, dan tikar buat duduk ramai-ramai.'],
 ['kebaya','Kebaya lengkap','Jadul','Ondel-ondel menyambut di pintu, lalu ruang tamu, dapur, kamar, dan kamar mandi.'],
 ['betang','Betang guyub','Guyub','Talawang di dinding, tungku di tengah, dan bale-bale panjang buat ngobrol.'],
 ['joglo','Joglo agung','Megah','Gebyok, gong, dan gunungan di ruang depan. Di belakangnya dapur dan kamar lengkap.'],
 ['bali','Bali lengkap','Tropis','Tedung di kiri kanan, kamboja di mana-mana, dan dapur yang luas.'],
 ['tongkonan','Tongkonan gagah','Gagah','Ukiran Toraja di dinding dan lumbung mini di ruang depan.'],
 ['gadang','Gadang anggun','Anggun','Kain songket, carano, dan orgen tunggal. Siap kalau mendadak ada hajatan.'],
 ['sultan','Sultan sejati','Mewah','Tujuh ruangan, dua lampu kristal, dan satu piano. Siap-siap capek nyapunya.']])BP[k+'L']={n,gy,rm:k,ex:TPLR[k].ex,rz:TPLR[k].rz,t,L:TPL[k]};
// ide-ide buat satu rumah, dan mana yang sudah dibuka. Gubuk gratis, sekalian contoh buat pemain baru
const ideR=rm=>Object.keys(BP).filter(k=>BP[k].rm===rm),bukaBP=k=>!!(S_.ni||S_.idb[k]||BP[k].rm==='gubuk');
const BPI={},isiBP=k=>BPI[k]||(BPI[k]=susunL(BP[k].L,lebarR(RMH[BP[k].rm].rl,BP[k].ex)));
const rumahBP=k=>{const b=BP[k],M=RMH[b.rm];return{rm:b.rm,rl:M.rl,ex:b.ex,rz:b.rz||{},dinding:M.dn,lantai:M.lt,items:isiBP(k)}};

// ---------- kemajuan ----------
// barang denah dicocokkan ke barang yang sudah dipajang; sisanya = yang belum. Jenisnya yang dihitung, letaknya bebas
function sisaBP(k){const P_=S_.rm===BP[k].rm?S_.items.slice():[],A_=[];for(const i of isiBP(k)){let b=-1,d=1e9;P_.forEach((p,j)=>{if(p.k!==i.k)return;const q=abs(p.x-i.x);if(q<d){d=q;b=j}});if(b<0)A_.push(i);else P_.splice(b,1)}return A_}
const biayaX=(rm,a,b)=>{const d={petak:420,keluarga:1200,sultan:9000}[rm]||1800;let t=0;for(let n=a;n<b;n++)t+=pajak(Math.round(d*(1+n*.45)/10)*10);return t};
const exBP=k=>S_.rm===BP[k].rm?S_.ex:S_.rd[BP[k].rm]?S_.rd[BP[k].rm].ex||0:0;
function majuBP(k){const b=BP[k],n=isiBP(k).length,s=sisaBP(k),di=S_.rm===b.rm,x=Math.min(b.ex,di?S_.ex:0),inv={...S_.inv};let gd=0,uang=0;for(const i of s)if(inv[i.k]>0){inv[i.k]--;gd++}else uang+=hargaP(ITEM[i.k].p);
 const pn=S_.rp.includes(b.rm);uang+=(pn?0:pajak(RMH[b.rm].p))+biayaX(b.rm,Math.min(exBP(k),b.ex),b.ex);return{c:(di?1:0)+x+n-s.length,n:1+b.ex+n,s,gd,uang,pn,di}}
const URTB=i=>{const u=ITEM[i.k].use;return u==='tidur'||u==='wc'?0:u==='masak'||u==='mandi'||u==='air'||u==='kulkas'?1:ktgI(i.k)==='nyaman'||ktgI(i.k)==='muka'?2:ktgI(i.k)==='lampu'?3:4};
// satu langkah yang paling masuk akal sekarang: {ic, t kalimatnya, a aksi tombolnya, b tulisan tombolnya}
function langkahBP(k){const b=BP[k],M=RMH[b.rm],m=majuBP(k);if(!m.di){if(m.pn)return{ic:'rm:'+b.rm,t:`Pindah ke ${M.n.toLowerCase()}`,a:'rmh|tempat|'+b.rm,b:'Tempati'};
  if(bisaR(b.rm))return{ic:'rm:'+b.rm,t:`Beli ${M.n.toLowerCase()}`,a:'dnh|rumah|'+k,b:'Lihat rumahnya'};
  if(S_.lv<M.lv)return{ic:'ui:bintang',t:`Naik ke level ${M.lv}, sekarang ${S_.lv}`,s:'Level naik dari misi, lomba, kerja, dan merawat dia.'};if(uangL()<pajak(M.p))return{ic:'ui:koin',p:`Kumpulin ${rb(pajak(M.p)-uangL())} koin lagi`,t:`Kumpulin ${rb(pajak(M.p)-uangL())} koin lagi buat rumahnya`,s:'Kerja, lomba, dan jual hasil kebun paling cepat.'};
  const ky=Math.max(0,(M.kayu||0)-S_.bahan.kayu),bt=Math.max(0,(M.bata||0)-S_.bahan.bata);return{ic:ky?'ui:kayu':'ui:bata',t:`Cari ${[ky&&ky+' kayu',bt&&bt+' bata'].filter(Boolean).join(' dan ')} lagi`,s:'Dari gali halaman dan misi, atau beli di pos ronda.',a:'keronda',b:'Pos ronda'}}
 if(m.gd)return{ic:'ui:hias',t:`Pajang ${m.gd} barang dari gudang`,a:'dnh|hias|'+k,b:'Hias sekarang'};
 const L_=m.s.slice().sort((a,c)=>URTB(a)-URTB(c)||ITEM[a.k].p-ITEM[c.k].p),dlm=L_.filter(i=>i.x<Hm.W),i=dlm.find(i=>ITEM[i.k].lv<=S_.lv);
 if(i){const I=ITEM[i.k],p=hargaP(I.p);return uangL()>=p?{ic:'it:'+i.k,t:`Beli ${I.n.toLowerCase()}`,a:`dnh|beli|${i.k}`,b:p,k:1}:{ic:'it:'+i.k,p:`${I.n}, kurang ${rb(p-uangL())} koin`,t:`Kumpulin ${rb(p-uangL())} koin lagi buat ${I.n.toLowerCase()}`}}
 if(S_.ex<b.ex){const h=hargaX();return uangL()>=h.p&&S_.bahan.kayu>=h.kayu&&S_.bahan.bata>=h.bata?{ic:'ui:tukang',t:`Bangun ruangan ke-${zonaR(S_.rl,S_.ex).length+1}`,a:'dnh|ruang',b:'Lihat biayanya'}:{ic:'ui:tukang',t:`Tambah ruangan: ${rb(h.p)} koin, ${h.kayu} kayu, ${h.bata} bata`}}
 if(L_[0])return{ic:'ui:bintang',t:`Naik ke level ${Math.min(...L_.map(i=>ITEM[i.k].lv))} buat ${ITEM[L_.sort((a,b)=>ITEM[a.k].lv-ITEM[b.k].lv)[0].k].n.toLowerCase()}`};
 return{ic:'ui:cek',t:'Rumah impianmu sudah jadi!',jadi:1}}
const urutBP=()=>Object.keys(BP).sort((a,b)=>nilaiBP(a)-nilaiBP(b));
const nilaiBP=k=>(S_.impd[k]?1e6:0)+(S_.rm===BP[k].rm?0:S_.rp.includes(BP[k].rm)?1e5*.5:1e5+RMH[BP[k].rm].p)+Object.keys(BP).indexOf(k);
const alasanBP=k=>S_.rm===BP[k].rm?'Pas buat rumahmu yang sekarang':S_.rp.includes(BP[k].rm)?'Rumahnya sudah kamu punya':'Rumah berikutnya yang paling dekat';

// ---------- gambar denah ----------
// seluruh rumah dalam satu gambar kecil. biru = kertas denah: yang belum punya cuma garis biru, yang sudah dipajang berwarna
function ruangMini(o,s,biru,punya){const W=lebarR(o.rl,o.ex),u=ruangRL(o.rl,o.rm,o.ex),Z=potongR(o),A0=36,A1=884,buat=()=>{const v=document.createElement('canvas');v.width=Math.max(1,Math.round(W*s));v.height=Math.round((A1-A0)*s);const c=v.getContext('2d');c.scale(s,s);c.translate(0,-A0);return[v,c]};
 const[v,c]=buat(),L_=[...o.items].sort((a,b)=>urut(a)-urut(b)),gb=(c,i)=>{const I=ITEM[i.k];c.save();c.translate(i.x,i.y-(i.tg||0));if(i.f)c.scale(-1,1);I.g(c,I.vr&&I.vr[i.v|0]);I.live&&I.live(c,1.2,{});c.restore()};
 if(!biru){RATA=1;try{bgRuang(c,W,o.dinding,o.lantai,u.jd,u.pt,Math.max(0,2-o.rl),o.rm,Z,LBR[o.rl])}finally{RATA=0}c.save();c.globalCompositeOperation='destination-over';F(c,rr(0,0,W,330),'#a9dcf5');F(c,rr(0,330,W,110),'#8fcb84');c.restore();for(const i of L_)gb(c,i);return v}
 F(c,rr(0,A0,W,A1),'#2f62ad');for(let x=0;x<=W;x+=60)F(c,rr(x,A0,x%300?1.5:3.5,900),'rgba(255,255,255,.13)');for(let y=60;y<900;y+=60)F(c,rr(0,y,W,y%300?1.5:3.5),'rgba(255,255,255,.13)');
 const g='rgba(255,255,255,.72)';L(c,P(`M0,604H${W}`),g,6);for(const x of u.jd)L(c,P(`M${x-100},182h200v222h-200ZM${x},182v222M${x-100},290h200`),g,5);for(const[x]of u.pt)L(c,P(`M${x-68},604V318h136V604M${x+40},462v24`),g,5);for(const[a]of zonaR(o.rl,o.ex).slice(1)){c.save();c.setLineDash([22,16]);L(c,P(`M${a},40V884`),g,5);c.restore()}L(c,rr(4,A0+4,W-8,A1-A0-8,4),'#fff',8);
 const bl=L_.filter(i=>!punya.has(i)),[b1,c1]=buat(),[b2,c2]=buat();for(const i of bl)gb(c1,i);c2.setTransform(1,0,0,1,0,0);c2.drawImage(b1,0,0);c1.setTransform(1,0,0,1,0,0);c1.globalCompositeOperation='color';c1.fillStyle='#7fb0ff';c1.fillRect(0,0,b1.width,b1.height);c1.globalCompositeOperation='source-over';c1.fillStyle='rgba(120,168,240,.3)';c1.fillRect(0,0,b1.width,b1.height);c1.globalCompositeOperation='destination-in';c1.drawImage(b2,0,0);
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=.86;c.drawImage(b1,0,0);c.globalAlpha=1;c.scale(s,s);c.translate(0,-A0);for(const i of L_)if(punya.has(i))gb(c,i);b1.width=b2.width=0;return v}
const DNC=new Map();
// data-dn = 'bp|nama'. Tingginya dari CSS, lebarnya ngikut panjang rumahnya
function siapDenah(v){v.gbr=()=>{const k=v.dataset.dn.split('|')[1],o=rumahBP(k),W=lebarR(o.rl,o.ex),t=+v.dataset.t||120,mk=v.dataset.pas?v.parentNode.clientWidth:1e9,h=Math.min(t,mk*848/W),d=Math.min(2,devicePixelRatio||1),pn=new Set();if(!(h>4))return;if(S_.rm===o.rm){const s=new Set(sisaBP(k));for(const i of o.items)if(!s.has(i))pn.add(i)}
  const id=v.dataset.dn+h+[...pn].map(i=>o.items.indexOf(i)).join();let q=DNC.get(id);if(!q){q=ruangMini(o,h*d/848,1,pn);if(DNC.size>=24)DNC.delete(DNC.keys().next().value);DNC.set(id,q)}v.width=q.width;v.height=q.height;v.style.width=q.width/d+'px';v.style.height=q.height/d+'px';v.getContext('2d').drawImage(q,0,0)}}
function lukisDenah(root){root.querySelectorAll('canvas[data-dn]').forEach(v=>{if(v.gbr)return;siapDenah(v);v.getBoundingClientRect().top>innerHeight+60?nantiGbr().observe(v):v.gbr()})}

// ---------- jendela ----------
let BPK=null;
const bukaDenah=k=>bukaRumah('ide',BP[k]?k:'');
const barMj=m=>`<i class="mjb" role="img" aria-label="${m.c} dari ${m.n}"><u style="width:${m.c/m.n*100}%"></u></i>`;
const kartuDn=k=>{const b=BP[k],on=S_.imp===k,bk=bukaBP(k),m=on||S_.rm===b.rm?majuBP(k):null;return`<button class="dnk${on?' on':''}" data-a="dnh|lihat|${k}"><span class="dng"><canvas data-dn="bp|${k}" data-t="124" data-pas="1"></canvas>${bk?'':`<i class="gmb">${ic('ui:kunci')}</i>`}</span><span class="dnt">${S_.impd[k]?'<em class="jd">Sudah jadi</em>':on?'<em class="im">Lagi dikerjakan</em>':''}<b>${b.n}</b><small>${zonaR(RMH[b.rm].rl,b.ex).length} ruangan, ${isiBP(k).length} barang.</small>${bk&&m&&(on||m.c>1)?barMj(m):''}</span></button>`};
// dikelompokkan per rumah, sama dengan yang dijual di Beli rumah. Rumah yang ditempati paling atas
function isiDenahL(){const R_=[...new Set(urutBP().map(k=>BP[k].rm))].sort((a,b)=>(b===S_.rm)-(a===S_.rm));
 return`<p class="cil">Contoh cara mengisi rumah. Pilih satu, nanti dikasih tahu langkahnya, dan letak barangnya kelihatan waktu Hias.</p>${S_.ni?'':pita('ui:kunci',`Tiap ide dibuka sekali dengan nonton ${KTSIAR} 1x. Sesudah itu kebuka terus.`)}${R_.map(r=>`<h3 class="bbj" data-rm="${r}">${RMH[r].n} <small>${r===S_.rm?'rumahmu sekarang':S_.rp.includes(r)?'sudah punya':''}</small></h3><div class="dnl">${ideR(r).map(kartuDn).join('')}</div>`).join('')}`}
const balikDn=()=>`<button class="blk" data-a="dnh|semua">‹ ${BPB?RMH[BPB].n:'Semua ide'}</button>`;
// ide yang belum dibuka: gambarnya kelihatan, isinya dibuka dengan nonton iklan 1x
function isiDenahT(k){const b=BP[k],M=RMH[b.rm],pn=S_.rp.includes(b.rm);return`${balikDn()}<div class="dnk tkc"><span class="dng"><canvas data-dn="bp|${k}" data-t="200" data-pas="1"></canvas><i class="gmb">${ic('ui:kunci')}</i></span></div>
 <div class="dnj"><h3>${b.n}</h3><span class="lbl">${lbl(b.gy,'ok')}${lbl(M.n)}${lbl(zonaR(M.rl,b.ex).length+' ruangan')}</span><p>${b.t}</p></div>
 <div class="aksi"><button class="kue rpb" data-a="bkid|${k}">${ic('ui:putar')}Nonton ${KTSIAR} 1x</button></div>${hapusI()}
 <ul class="isk"><li>Daftar ${isiBP(k).length} barang dan harganya</li><li>Langkah demi langkah sampai jadi</li><li>Letak barangnya kelihatan waktu Hias</li><li>Rumah contoh yang bisa dimasuki</li></ul>
 ${pn||BPB?'':`<button class="tmb" data-a="rmh|lihat|${b.rm}">${ic('rm:'+b.rm)}<span><b>${M.n}</b>Rumahnya belum punya. Lihat harganya.</span><i class="pnh">›</i></button>`}`}
AKSI.bkid=async k=>{if(BYR.ik||!BP[k]||bukaBP(k))return;BYR.ik=1;let ok=false;try{ok=await iklan('Buka idenya')}finally{BYR.ik=0}if(ok!==true||S_.idb[k])return;S_.idb[k]=1;simpan();X.menang();if(!$('#lapis').hidden&&BPK===k){lembar.segar();$('#isi').scrollTop=0}};
// sesudah beli rumah: langsung ditawari ide hiasnya, asal tidak ada yang lagi jalan
function ideBaru(k){if(sceneName!=='home'||S_.rm!==k||mode||tirai||DLG||!$('#lapis').hidden||!ideR(k).length)return;lembar('Mau dihias gimana?',null,()=>`<p class="cil">${RMH[k].n} sekarang punyamu. Ini ide hiasnya, sudah kami siapkan. Bisa dilihat kapan saja lewat Hias, lalu Beli, di tab Rumah.</p><div class="dnl">${ideR(k).map(kartuDn).join('')}</div><div class="aksi"><button class="kue" data-a="tutup">Nanti saja</button></div>`)}
const GRB=['Paling penting','Dapur dan mandi','Duduk dan meja','Penerangan','Pemanis'];
function isiDenahD(k){if(!bukaBP(k))return isiDenahT(k);const b=BP[k],M=RMH[b.rm],m=majuBP(k),l=langkahBP(k),on=S_.imp===k,ss=Math.round(suasanaR(rumahBP(k))),kini=Math.round(suasanaR()),perlu={},ada={};for(const i of isiBP(k))perlu[i.k]=(perlu[i.k]||0)+1;for(const i of m.s)ada[i.k]=(ada[i.k]||0)+1;
 const G_=GRB.map((_,g)=>Object.keys(perlu).filter(i=>URTB({k:i})===g).sort((a,c)=>ITEM[a].p-ITEM[c].p)),tk=true;
 const baris=i=>{const I=ITEM[i],n=perlu[i],sd=n-(ada[i]||0),gd=Math.min(S_.inv[i]||0,n-sd),bs=sd+gd>=n;return`<li class="${sd>=n?'ok':''}">${ic('it:'+i)}<span><b>${I.n}${n>1?` <small>${sd+gd}/${n}</small>`:''}</b><small>${sd>=n?'Sudah dipajang':gd&&bs?'Ada di gudang':'Belum punya'}</small></span>${sd>=n?ic('ui:cek'):bs?m.di?`<button class="pk" data-a="dnh|hias|${k}">Pajang</button>`:'':S_.lv<I.lv?`<button disabled>${ic('ui:kunci')}Level ${I.lv}</button>`:`<button data-a="dnh|beli|${i}" ${tk?'':'disabled'} class="${uangL()<hargaP(I.p)?'krg':''}">${ic('ui:koin')}${hargaP(I.p)}</button>`}</li>`};
 const Z=zonaR(M.rl,b.ex),bhn=Object.entries(b.rz||{}).flatMap(([z,[d,l_]])=>[d&&['dn',DINDING,d,z],l_&&['lt',LANTAI,l_,z]].filter(Boolean)).filter(a=>a[1][a[2]]);
 return`${balikDn()}<div class="dnb"><canvas data-dn="bp|${k}" data-t="${Math.min(230,innerHeight*.3|0)}"></canvas></div>
 <div class="dnj"><h3>${b.n}</h3><span class="lbl">${lbl(b.gy,'ok')}${lbl(M.n)}${lbl(Z.length+' ruangan')}</span><p>${b.t}</p></div>
 <div class="dna"><div>${ic('ui:suasana')}<b>${ss}</b><small>Suasana kalau jadi${ss>kini?`, sekarang ${kini}`:''}</small></div><div>${ic('ui:koin')}<b>${rb(m.uang)}</b><small>Koin yang masih dibutuhkan</small></div></div>
 ${m.c||on?`<div class="dnm"><b>${m.c} dari ${m.n} langkah</b>${barMj(m)}${on?`<span class="tbm">${tbGantung('bp',0)}<button data-a="dnh|misi" style="background:#fff">Buka misi</button></span>`:''}</div>`:''}
 <div class="dns${l.jadi?' jd':''}">${ic(l.ic)}<span><small>${l.jadi?'Selesai':'Langkah berikutnya'}</small><b>${l.t}</b>${l.s?`<small>${l.s}</small>`:''}</span>${l.a?`<button data-a="${l.a}" ${l.k&&!tk?'disabled':''}>${l.k?ic('ui:koin'):''}${l.k&&!tk?'Toko tutup':l.b}</button>`:''}</div>
 <div class="aksi dua"><button class="kue" data-a="dnh|dalam|${k}">Lihat jadinya</button>${on?`<button class="kue" data-a="dnh|lepas">Berhenti</button>`:`<button class="kue utama" data-a="dnh|pilih|${k}">Pakai ide ini</button>`}</div>
 ${m.di?'':`<h3 class="bbj">Rumahnya: ${M.n.toLowerCase()}</h3>${m.pn?`<p class="cil">Rumahnya sudah punya, tinggal ditempati.</p>`:syrU(syaratR(b.rm))}`}
 ${b.ex?`<h3 class="bbj">Ruangan tambahan <small>${Math.min(b.ex,exBP(k))} dari ${b.ex}</small></h3><p>${exBP(k)>=b.ex?'Sudah cukup.':`Dibangun di Rumahku. Total kira-kira ${rb(biayaX(b.rm,exBP(k),b.ex))} koin, ditambah kayu dan bata.`}</p>`:''}
 ${G_.map((L_,g)=>L_.length?`<h3 class="bbj">${GRB[g]} <small>${L_.filter(i=>!ada[i]).length} dari ${L_.length}</small></h3><ul class="dni">${L_.map(baris).join('')}</ul>`:'').join('')}
 ${bhn.length?`<h3 class="bbj">Dinding dan lantai <small>saran, boleh dilewat</small></h3><ul class="dni">${bhn.map(([g,D,x,z])=>{const pk=m.di&&S_.ex>=+z-BATASZ[M.rl].length&&bahanZ(g,+z)===x,pn=S_[g].includes(x),bs=m.di&&z<zonaR(S_.rl,S_.ex).length;return`<li class="${pk?'ok':''}">${ic(g+':'+x)}<span><b>${D[x].n}</b><small>${g==='dn'?'Dinding':'Lantai'}${Z.length>1?' ruangan '+(+z+1):''}</small></span>${pk?ic('ui:cek'):`<button data-a="dnh|bahan|${z}|${g}|${x}" ${bs?'':'disabled'} class="${pn?'pk':uangL()<pajak(D[x].p)?'krg':''}">${!bs?'Nanti':pn?'Pasang':ic('ui:koin')+pajak(D[x].p)}</button>`}</li>`}).join('')}</ul>`:''}`}
// masuk mode Hias dari mana saja
function keHias(){if(mode&&mode!=='hias'&&scene.batal)scene.batal();if(sceneName==='home'){if(mode!=='hias')hias();return}pergi('home');const t=setInterval(()=>{if(tirai)return;clearInterval(t);if(sceneName==='home'&&!mode)hias()},200)}
const DN_={
 lihat(k){const d=RMP;if(shTab!=='rumah'||$('#lapis').hidden){tutup.f=null;return bukaRumah('ide',k)}katRumah('ide',k);BPB=d;lembar.segar();$('#isi').scrollTop=0},
 semua(){if(BPB)return RF.lihat(BPB);katRumah('ide');lembar.segar();$('#isi').scrollTop=0},
 pilih(k){if(!bukaBP(k))return;S_.imp=k;S_.idb[k]=1;gantung('bp:0',1);X.naik();toast(`${BP[k].n} mulai dikerjakan! Langkahnya dipin di kiri atas.`,1)},
 misi(){tutup.f=null;tutup();bukaPin()},
 lepas(){S_.imp='';if(S_.pin==='bp:0')S_.pin='';simpan();hud();DN_.semua()},
 beli(k){AKSI.beli(k)},
 rumah(k){RF.lihat(BP[k].rm)},
 ruang(){bukaRumah('aku')},
 bahan(z,g,x){ZNP=+z;AKSI.ruang(g,x)},
 hias(k){tutup.f=null;tutup();if(S_.imp!==k){S_.imp=k;hud()}keHias()},
 dalam(k){tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();pergi('contoh',{k:BP[k].rm,bp:k,asal:sceneName})}};
AKSI.dnh=(f,...a)=>DN_[f]&&DN_[f](...a);AKSI.denah=()=>bukaDenah(S_.imp);DN_.semua2=()=>bukaDenah();
// selesai semua: hadiahnya nunggu di buku catatan
let bpT=0;function cekImpian(dt){if((bpT-=dt)>0)return;bpT=1.2;const k=S_.imp;if(!k||S_.impd[k]||sceneName!=='home'||S_.rm!==BP[k].rm||mode||DLG||!$('#lapis').hidden)return;const m=majuBP(k);if(m.c<m.n)return;S_.impd[k]=1;const h=clamp(Math.round(isiBP(k).reduce((a,i)=>a+ITEM[i.k].p,0)*.08),30,600);titip('Ide hias: '+BP[k].n,{koin:h});catatH('ui:denah',`Ide hias "${BP[k].n}" jadi.`);S_.imp='';if(S_.pin==='bp:0')S_.pin='';simpan();hud();X.naik();bintang(me.x,me.y-160,30);me.muka('happy',2.4,{arm:1});
 lembar('Rumahnya sudah jadi!',null,()=>`<div class="hasil">${ic('ui:denah')}<strong>${BP[k].n}</strong><p>${esc(S_.nama)} muter-muter ngelihatin rumahnya. Suasana rumah sekarang ${Math.round(suasanaR())} dari 100.</p><p>Hadiahnya ${h} koin, nunggu di buku catatan.</p><div class="aksi"><button class="kue" data-a="dnh|semua2">Ide lain</button><button class="kue utama" data-a="tutup">Mantap</button></div></div>`)}
DN_.semua2=()=>bukaDenah();

// ---------- bayangan denah waktu Hias ----------
// barang kecil baru muncul bayangannya kalau mejanya sudah ada
const bayangBP=()=>S_.imp&&S_.rm===BP[S_.imp].rm&&mode==='hias'?sisaBP(S_.imp).filter(i=>i.x<Hm.W&&(!i.tg||alasnya(S_.items,null,i.x,i.y-i.tg))):[];
let pilihB_=null;
function gambarBayang(c){const L_=bayangBP();if(!L_.length)return;for(const i of L_.sort((a,b)=>urut(a)-urut(b))){const I=ITEM[i.k];if(i.x+I.w<cam.x-40||i.x-I.w>cam.x+VW+40)continue;const v=sprite(i.k,i.f,I.vr?i.v|0:0),on=pilihB_===i;c.save();c.globalAlpha=on?.8:.36+.07*sin(T*3+i.x);c.drawImage(v,i.x-v._w/2,i.y-(i.tg||0)-v._o,v._w,v._h);const[x,y,w,h]=kotakItem(i);c.globalAlpha=on?1:.75;c.setLineDash([9,8]);L(c,rr(x-3,y-3,w+6,h+6,12),'#3f78c9',on?6:3.5);c.restore();if(S_.inv[i.k]>0){c.save();c.translate(x+w-6,y+8);F(c,el(0,0,15),'#4c9a5b');L(c,P('M-7,0L-2,6L8,-6'),'#fff',4);c.restore()}}}
function ketukBayang(x,y){const i=kenaItem(bayangBP(),x,y);if(!i){if(pilihB_){pilihB_=null;trayHias()}return false}audio();if(S_.inv[i.k]>0){pilihB_=null;pasangB(i);return true}X.klik();pilihB_=i;const I=ITEM[i.k],p=hargaP(I.p);
 tray(`<div class="jdl"><b>${I.n}</b>Bagian dari ide ${BP[S_.imp].n}.</div><div class="baris" style="justify-content:safe center">${S_.lv<I.lv?`<p style="margin:auto 8px">Kebuka di level ${I.lv}.</p>`:`<button class="ub lbr" data-bb="1" style="background:var(--kunyit)">${ic('ui:koin')}Beli dan pasang, ${p}</button>`}<button class="ub lbr" data-bb="0">${ic('ui:denah')}Lihat idenya</button></div>`);return true}
function pasangB(g){const it=pajang(g.k,g.x,g.y-(g.tg||0));if(!it)return;if(g.v&&ITEM[g.k].vr)it.v=g.v;else delete it.v;if(g.f)it.f=1;if(!g.tg&&!ITEM[g.k].at){it.x=g.x;it.y=g.y}lepasP();trayHias();simpan();hud();const n=majuBP(S_.imp);tulis(g.x,g.y-ITEM[g.k].h-20,`${n.c}/${n.n}`,'#8fd0ff')}
$('#tray').addEventListener('click',e=>{const b=e.target.closest('[data-bb]');if(!b||!pilihB_)return;const i=pilihB_;if(b.dataset.bb==='0'){pilihB_=null;trayHias();return bukaDenah(S_.imp)}if(!bayar(hargaP(ITEM[i.k].p)))return;S_.inv[i.k]=(S_.inv[i.k]||0)+1;X.koin();emit('beli');xp(5);pilihB_=null;pasangB(i)});

document.head.insertAdjacentHTML('beforeend',`<style>
.dnl{display:grid;gap:12px;margin-bottom:14px}@media(min-width:640px){.dnl{grid-template-columns:1fr 1fr}}
.dnk{display:grid;gap:8px;background:#ffe9ec;border-radius:22px;padding:10px;text-align:left;align-content:start}button.dnk:active{translate:0 2px}.dnk.on{box-shadow:inset 0 0 0 4px var(--talas)}.dng{position:relative;display:grid;place-items:center;background:#2f62ad;border-radius:15px;overflow:hidden;min-height:96px}.dng canvas,.dnb canvas{display:block}
.dnt{display:block;padding:0 4px 4px;line-height:1.3}.dnt>b{display:block;font:400 23px/1.15 "Cherry Bomb One",sans-serif}.dnt>small{display:block;font-size:14px;color:var(--soft);font-weight:600}.dnt>em{display:inline-block;font-style:normal;font-weight:800;font-size:13px;line-height:1;background:var(--kunyit);border-radius:9px;padding:5px 9px;margin-bottom:5px}.dnt .jd{background:#cfe8cd;color:#2c6b3c}.dnt .im{background:var(--talas);color:#fff}
.mjb{display:block;height:13px;border-radius:9px;background:rgba(75,33,54,.14);overflow:hidden;margin-top:7px}.mjb u{display:block;height:100%;border-radius:9px;background:#3f78c9}
.dnb{overflow-x:auto;touch-action:pan-x pan-y;border-radius:18px;background:#2f62ad;margin-bottom:12px;scrollbar-width:thin}.dnj h3{font-size:28px;line-height:1.1}.dnj .lbl{justify-content:flex-start;margin:4px 0}.dnj p{margin:4px 0 12px!important}
.dna{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}.dna div{background:#ffe9ec;border-radius:16px;padding:9px 11px;display:grid;grid-template-columns:34px 1fr;gap:0 8px;align-items:center}.dna canvas{width:34px;height:34px}.dna b{font:400 25px/1 "Cherry Bomb One",sans-serif}.dna small{grid-column:1/-1;font-size:13px;line-height:1.25;color:var(--soft);font-weight:600;margin-top:4px}
.dnm{margin-bottom:12px}.dns{display:flex;align-items:center;gap:11px;background:#dcebff;border-radius:20px;padding:11px 12px}.dns.jd{background:#dff0d8}.dns>canvas{width:52px;height:52px;flex:none}.dns span{flex:1;line-height:1.25}.dns b{display:block;font-size:17px}.dns small{display:block;font-size:13px;color:#4b6590;font-weight:700}.dns button,.dni button{flex:none;min-height:44px;border-radius:13px;background:var(--kunyit);font-weight:800;padding:4px 13px;display:flex;align-items:center;justify-content:center;gap:5px;max-width:124px;line-height:1.15}.dns button canvas,.dni button canvas{width:24px;height:24px;background:#fff8ee;border-radius:50%}
.dni{list-style:none;margin:0 0 6px;padding:0;display:grid;gap:7px}@media(min-width:640px){.dni{grid-template-columns:1fr 1fr}}.dni li{display:flex;align-items:center;gap:10px;background:#ffe9ec;border-radius:16px;padding:6px 10px 6px 7px}.dni li>canvas{width:50px;height:50px;flex:none;border-radius:11px}.dni li>canvas:last-child{width:32px;height:32px}.dni li>span{flex:1;line-height:1.2}.dni b{display:block;font-size:16px}.dni small{font-size:13px;color:var(--soft);font-weight:600}.dni .ok{background:#dff0d8}.dni button.pk{background:var(--talas);color:#fff}.dni button.krg{background:#f6d3d9;color:#96586a}.dni button:disabled,.dns button:disabled{background:#f1dfe2;color:#8a6673}
.gmb{position:absolute;right:8px;top:8px;width:38px;height:38px;border-radius:13px;background:#fff8ee;display:grid;place-items:center}.gmb canvas{width:28px;height:28px}.tkc{margin-bottom:12px}.isk{list-style:none;margin:16px 0 14px;padding:0;display:grid;gap:7px}.isk li{position:relative;padding:0 0 0 28px;font-size:16px;line-height:1.35}.isk li::before{content:"";position:absolute;left:8px;top:2px;width:6px;height:11px;border:solid #2f7d43;border-width:0 3.5px 3.5px 0;transform:rotate(42deg)}
.ub.lbr{width:auto;min-width:104px;max-width:170px;padding:6px 12px}
</style>`);
