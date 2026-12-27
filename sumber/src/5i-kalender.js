// ===================================================================
// KALENDER: hari besar (tahunan), acara kampung (bulanan), misi bulan ini, dan stempel hadir
// ===================================================================
UI.kalender=c=>{S(c,rr(-34,-30,68,64,9),'#fff8ee',5);S(c,P('M-34,-12V-21Q-34,-30 -25,-30H25Q34,-30 34,-21V-12Z'),'#e5324b',4);for(const x of[-18,18])S(c,rr(x-4,-38,8,16,4),'#8a5f70',3);for(let i=0;i<9;i++)F(c,rr(-23+i%3*17,-4+(i/3|0)*12,11,8,2),i===4?'#ffbf2e':'#e3c9cf')};
UI.kembangapi=c=>{for(let i=0;i<10;i++){const a=i*TAU/10;L(c,P(`M${cos(a)*10},${sin(a)*10-4}L${cos(a)*34},${sin(a)*34-4}`),KONFETI[i%5],6)}F(c,el(0,-4,6),'#fff6cf')};
Object.assign(BAJU,{
 topitahun:{n:'Topi tahun baru',s:'head',ms:'kal',g:(c,t)=>{c.translate(0,-160);S(c,pg(-34,10,0,-82,34,10),'#3f55b8',6,c=>{for(let i=0;i<4;i++)for(let j=0;j<3;j++)F(c,el(-22+j*20+i%2*8,-4-i*20,4),'#ffd23f')});for(let i=0;i<7;i++){const a=i*TAU/7+t*2;L(c,P(`M0,-82L${cos(a)*18},${-82+sin(a)*18}`),KONFETI[i%5],5)}}},
 batik:{n:'Kemeja batik',s:'body',ms:'kal',g:c=>{c.save();c.clip(BODY);S(c,P('M-90,-88Q0,-60 90,-88V-20Q0,-6 -90,-20Z'),'#7a4a2c',8,c=>{for(let i=0;i<7;i++)for(let j=0;j<4;j++){const x=-78+i*26+j%2*13,y=-84+j*18;L(c,P(`M${x-6},${y}q6,-9 12,0q-6,9 -12,0`),'#f0c98a',2.6);F(c,el(x,y,2.2),'#f0c98a')}});L(c,P('M0,-74V-10'),'#4b2a18',4);for(const y of[-58,-42,-26])F(c,el(6,y,3),'#f0c98a');c.restore()}},
 kopiah:{n:'Peci hitam',s:'head',ms:'kal',g:c=>{c.translate(0,-150);S(c,P('M-52,8L-46,-34Q0,-46 46,-34L52,8Q0,22 -52,8Z'),'#2c2433',6);L(c,P('M-50,2Q0,16 50,2'),'#4a4054',4)}}});
BAJU.kebaya.ms='kal';
Object.assign(ITEM,{
 ketupat:{n:'Ketupat gantung',p:70,lv:1,ms:'kal',t:['jadul','lucu'],z:'w',w:120,h:150,g:c=>{for(const[x,y]of[[-28,14],[28,2],[0,44]]){L(c,P(`M0,-72L${x},${y-26}`),'#6b9a3c',3);c.save();c.translate(x,y);c.rotate(PI/4);S(c,rr(-20,-20,40,40,4),'#8fc24f',5,c=>{for(let i=-2;i<3;i++)L(c,P(`M${i*10},-20V20M-20,${i*10}H20`),'#d9e28a',3)});c.restore();L(c,P(`M${x},${y+27}q-6,10 -2,18M${x+3},${y+27}q6,10 4,18`),'#6b9a3c',3)}}},
 pohonlampu:{n:'Pohon lampu',p:120,lv:1,ms:'kal',t:['lampu','tanaman'],w:140,h:220,use:'nyala',gl:[0,-120,190,'#ffd98a'],g:c=>{S(c,rr(-22,-28,44,26,6),'#d2574a',4);S(c,rr(-7,-46,14,22,2),'#8a5a3a',3);for(const[y,w]of[[-40,64],[-92,50],[-140,36]])S(c,P(`M0,${y-72}L${w},${y}Q0,${y+16} ${-w},${y}Z`),'#4c9a5b',6);F(c,bintang5(15,0,-214),'#ffd23f')},live(c,t,i){for(let k=0;k<10;k++){const y=-54-k*15,w=(1-(k%5)/6.5)*(1-k/13)*46,on=i&&i.off?0:.45+.55*sin(t*4+k*1.7)>.3;F(c,el((k%2?1:-1)*w,y,5),on?KONFETI[k%5]:'#6a7a5a')}}},
 umbul:{n:'Umbul-umbul 17-an',p:80,lv:1,ms:'kal',t:['jadul','lucu'],z:'w',w:240,h:90,g:c=>{L(c,P('M-118,-36Q0,10 118,-36'),'#8a5f70',4);for(let i=0;i<9;i++){const x=-100+i*25,y=-30+sin((i+.5)/9*PI)*22;S(c,pg(x-11,y,x+11,y,x,y+34),i%2?'#fffaf4':'#e5324b',3)}}}});
// hari besar di kalender dunia game. t = [musim, tanggal], a/b = berapa hari sebelum & sesudahnya acaranya masih buka
const THN=[
 {id:'tahunbaru',n:'Tahun Baru',ic:'ui:kembangapi',t:[0,1],a:0,b:1,k:'Malamnya ketuk langit di Kampung atau Halaman buat nyalain kembang api.',q:[['kembangapi',10],['emot',5]],h:{koin:35,wr:'topitahun'}},
 {id:'imlek',n:'Imlek',ic:'it:lampion',t:[0,8],a:1,b:1,k:'Lampion di mana-mana. Bagi-bagi makanan, yuk.',q:[['kado',3],['makan',4]],h:{koin:50,it:'lampion'}},
 {id:'nyepi',n:'Nyepi',ic:'ui:malam',t:[0,15],a:0,b:0,k:'Hari hening. Istirahat yang cukup.',q:[['tidur',2],['elus',3]],h:{koin:35,fd:'nasi',fn:3}},
 {id:'lebaran',n:'Idulfitri',ic:'it:ketupat',t:[0,20],a:1,b:3,k:'Keliling kampung, salaman, minta maaf. Ada yang ulahnya paling banyak, nih.',q:[['salam',3],['kado',3]],h:{koin:50,it:'ketupat'}},
 {id:'paskah',n:'Paskah',ic:'fd:telur',t:[0,27],a:1,b:1,k:'Ada yang ngumpetin telur di halaman. Bukan ayamnya.',q:[['gali',8],['kado',2]],h:{koin:35,fd:'telur',fn:5}},
 {id:'kartini',n:'Hari Kartini',ic:'wr:kebaya',t:[1,6],a:1,b:1,k:'Pakai yang rapi, sapa semua orang.',q:[['ngobrol',4],['akrab',3]],h:{koin:30,wr:'kebaya'}},
 {id:'waisak',n:'Waisak',ic:'it:lampu',t:[1,15],a:1,b:1,k:'Hari yang tenang. Berbagi dan bersih-bersih.',q:[['kado',2],['mandi',1]],h:{koin:35,it:'lampu'}},
 {id:'pancasila',n:'Hari Pancasila',ic:'ui:bintang',t:[1,24],a:0,b:0,k:'Gotong royong dulu.',q:[['kado',2],['gali',5]],h:{koin:30,bahan:8}},
 {id:'anak',n:'Hari Anak',ic:'ui:bola',t:[2,7],a:1,b:1,k:'Khusus hari ini, main terus juga boleh.',q:[['main',5],['emot',4]],h:{koin:35,fd:'doger',fn:4}},
 {id:'merdeka',n:'Hari Kemerdekaan',ic:'it:umbul',t:[2,17],a:6,b:2,k:'Musim lomba! Kerupuk, karung, semuanya.',q:[['lomba',10],['juara',4]],h:{koin:70,it:'umbul'}},
 {id:'batik',n:'Hari Batik',ic:'wr:batik',t:[3,2],a:1,b:1,k:'Semua orang mendadak rapi.',q:[['puji',3],['ngobrol',3]],h:{koin:30,wr:'batik'}},
 {id:'pemuda',n:'Sumpah Pemuda',ic:'ui:bareng',t:[3,9],a:1,b:1,k:'Kumpul, ngobrol, jangan sendirian.',q:[['akrab',5],['emot',3]],h:{koin:35,wr:'kopiah'}},
 {id:'pahlawan',n:'Hari Pahlawan',ic:'it:piala',t:[3,14],a:0,b:1,k:'Satu kebaikan kecil juga dihitung.',q:[['kado',3],['titah',2]],h:{koin:35,bahan:8}},
 {id:'ibu',n:'Hari Ibu',ic:'fd:klepon',t:[3,22],a:1,b:1,k:'Mbak Sri suka kejutan. Bawain sesuatu.',q:[['kado_sri',2],['mandi',1]],h:{koin:35,it:'rak'}},
 {id:'natal',n:'Natal',ic:'it:pohonlampu',t:[3,25],a:1,b:2,k:'Lampu warna-warni, kado di mana-mana.',q:[['kado',3],['salam',2]],h:{koin:50,it:'pohonlampu'}}];
// acara kampung yang datang tiap musim, tanggalnya tetap
const BLNN=[
 {id:'bakti',n:'Kerja bakti',ic:'ui:bersih',d:7,k:'Minggu pertama tiap musim. Bawa sapu, bawa tenaga.',q:[['gali',6],['ngobrol',2]],h:{koin:10,bahan:8}},
 {id:'pasar',n:'Pasar malam',ic:'ui:toko',d:13,k:'Sabtu kedua tiap musim. Perabot di Mang Udin diskon 20%.',q:[['beli',1],['lomba',2]],h:{koin:15,fd:'cilok',fn:4},disk:.8},
 {id:'mancing',n:'Lomba mancing',ic:'ui:pancing',d:21,k:'Minggu ketiga tiap musim. Harga ikan dobel.',q:[['ikan',6]],h:{koin:20,fd:'bakso',fn:2},ikan:2},
 {id:'arisan',n:'Arisan Bu RT',ic:'ui:rt',d:25,k:'Tiap tanggal 25. Datang, ngobrol, pulang bawa gosip.',q:[['akrab',4],['kado',1]],h:{koin:15,fd:'klepon',fn:4}}];
Object.assign(EV,{tidur:['Tidur siang','ui:tidur'],titah:['Turuti permintaannya','ui:titah'],akrab:['Bikin warga senang','ui:canda'],puji:['Puji warga','ui:puji'],kembangapi:['Nyalain kembang api','ui:kembangapi']});
POOL.bl=[[['mandi',18],['makan',60],['titah',25],['masak',20]],[['akrab',45],['kado',16],['panen',50],['gali',80]],[['juara',12],['ikan',40],['bola',6],['lomba',26],['serangga',30]]];
POOL.hr[0].push(['titah',1]);POOL.hr[1].push(['akrab',3]);POOL.mg[0].push(['titah',6]);POOL.mg[1].push(['akrab',12]);HADIAH.bl=[45,80];HADIAH.ac=[8,15];
// stempel hari terawat: harinya dihitung kalau perawatannya minimal 3 hati
const HADIR=[[3,{koin:12}],[7,{fd:'bakso',fn:3}],[14,{koin:35}],[21,{bahan:12}],[27,{koin:90}]];
const stempelHari=()=>{gantiKal();S_.kal.hd|=1<<(tgl().d-1)};
const blnKunci=()=>{const t=tgl();return t.th+'-'+t.ms};
// semua acara yang menyentuh hari h: {a data, j jenis, k kunci unik}
function acaraDi(h){const L_=[],t=tgl(h);for(const a of THN)for(const th of[t.th-1,t.th,t.th+1]){if(th<1)continue;const x=nomorH(th,a.t[0],a.t[1]);if(x>1&&th>=(a.th0||1)&&h>=x-a.a&&h<=x+a.b)L_.push({a,j:'th',k:a.id+th,x,tepat:h===x})}for(const a of BLNN)if(t.d===a.d)L_.push({a,j:'bl',k:a.id+t.th+'-'+t.ms,x:h,tepat:1});return L_}
let ACH=0,AC_=[];const acaraKini=()=>{const h=lokalHari();if(h!==ACH){ACH=h;AC_=acaraDi(h)}return AC_};
const diskon=()=>acaraKini().reduce((a,b)=>a*(b.a.disk||1),1),dobelIkan=()=>acaraKini().some(b=>b.a.ikan);
const adaAcara=id=>acaraKini().some(b=>b.a.id===id);
function gantiKal(){const b=blnKunci(),K=S_.kal;if(!K||K.b!==b){if(K){const hs=HADIR.filter(([x],i)=>hariHadir()>=x&&!(K.am>>i&1)).map(a=>a[1]);titip('Sisa hadiah hari terawat',{hs});titipMisi('Sisa misi musim lalu','bl',K.q,K.ok&&!K.a?{p:0,h:petiBl()}:null)}S_.kal={b,hd:0,am:0,q:undi('bl',b),ok:0,ac:(K&&K.ac)||{}}}const k=S_.kal;
 const L_=acaraKini();for(const a of L_)if(!k.ac[a.k])k.ac[a.k]={q:a.a.q.map(([e,n])=>({e,n,c:0})),ok:0};const ada=Object.keys(k.ac);if(ada.length>24)for(const x of ada.slice(0,ada.length-24))if(!L_.some(a=>a.k===x))delete k.ac[x]}
const hariHadir=()=>{let n=0,v=S_.kal.hd;while(v){n+=v&1;v>>>=1}return n};
const misiAc=()=>acaraKini().flatMap(a=>S_.kal&&S_.kal.ac[a.k]?S_.kal.ac[a.k].q:[]);
function kalEmit(cek){gantiKal();const K=S_.kal;cek(K.q,q=>{X.menang();toast(`Misi musiman beres: ${isiT(q)[0]}. Ambil hadiahnya!`,1);if(!K.ok&&K.q.every(q=>q.c>=q.n)){K.ok=1;jeda(1).then(()=>{toast('Semua misi musim ini beres! Petinya nunggu dibuka.',1);X.naik()})}});
 for(const a of acaraKini()){const s=K.ac[a.k];if(!s||s.ok)continue;cek(s.q,q=>{X.menang();toast(`${a.a.n}: ${isiT(q)[0].toLowerCase()} beres!`,1);if(s.q.every(q=>q.c>=q.n)){s.ok=1;jeda(1.1).then(()=>{X.naik();me&&bintang(me.x,me.y-140,26);toast(`${a.a.n} tuntas! Hadiahnya nunggu di kalender.`,1)})}})}}
const petiBl=()=>{const L_=Object.keys(ITEM).filter(k=>!ITEM[k].ms&&ITEM[k].p>=150&&ITEM[k].p<=420&&ITEM[k].lv<=S_.lv+3&&!S_.inv[k]&&!S_.items.some(i=>i.k===k));return{koin:L_.length?70:160,it:L_.length?L_[acakTetap('bl'+S_.kal.b)*L_.length|0]:undefined,bahan:14}};
// ---------- tampilan ----------
let KLY=null,KLP=0;
document.head.insertAdjacentHTML('beforeend',`<style>.klh{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.klh b{font:400 25px/1.1 "Cherry Bomb One",sans-serif}.klh b small{display:block;font:800 14px/1.2 Fredoka,sans-serif;color:var(--soft);text-align:center}.klg .lwt{opacity:.55}.klh button:disabled{opacity:.3}.klh button{width:46px;height:44px;border-radius:14px;background:#ffe6ea;font-weight:800;font-size:22px}
.klg{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-bottom:12px}.klg small{text-align:center;font-weight:800;font-size:13px;color:var(--soft)}.klg small:nth-child(7){color:#e5324b}
.klg button{position:relative;min-height:48px;border-radius:12px;background:#ffe9ec;font-weight:800;font-size:15px;display:grid;justify-items:center;align-content:start;padding:3px 0 0}.klg button.mrh{color:#e5324b}.klg button.kini{background:var(--kunyit)}.klg button.plh{outline:3px solid var(--talas);outline-offset:-3px}.klg button.had::after{content:"";position:absolute;left:5px;top:5px;width:7px;height:7px;border-radius:50%;background:var(--pandan)}.klg canvas{width:26px;height:26px}
.acr{display:flex;gap:12px;align-items:flex-start;background:#fff3cf;border-radius:18px;padding:12px;margin-bottom:10px}.acr.nanti{background:#ffe9ec}.acr>canvas{width:58px;height:58px;flex:none}.acr>div{flex:1;font-size:15px;line-height:1.35}.acr b.jc{display:block;font:400 21px/1.15 "Cherry Bomb One",sans-serif}.acr small{font-weight:800;color:var(--soft);font-size:13px}.acr .tg{background:rgba(255,255,255,.6);margin:8px 0 0;padding:8px 10px}
.hdr{display:flex;gap:6px;margin-bottom:14px}.hdr div{flex:1;background:#ffe9ec;border-radius:14px;padding:6px 2px;display:grid;justify-items:center;font-size:13px;font-weight:800;text-align:center;gap:2px}.hdr canvas{width:32px;height:32px}.hdr button{background:var(--kunyit);border-radius:10px;min-height:40px;width:calc(100% - 8px);font-weight:800}.hdr .dah{background:#dff0d8}
#jamku{position:relative}#jamku.ada::after{content:"";position:absolute;right:-4px;top:-4px;width:16px;height:16px;border-radius:50%;background:#e5324b;border:3px solid var(--santan)}</style>`);
const sisaHr=n=>n<=0?'Hari ini':n===1?'Besok':n+' hari lagi';
function kartuAc(a,buka){const s=S_.kal.ac[a.k],h=a.a.h,l=a.x-lokalHari(),ak=a.j==='th'?a.x+a.a.b-lokalHari():0;return`<div class="acr${buka?'':' nanti'}">${ic(a.a.ic)}<div><b class="jc">${a.a.n}</b><small>${HRL[tgl(a.x).hr]}, ${tglT(a.x)}${s&&s.ok?s.a?', sudah diambil':', sudah beres':buka?ak>0?`, acaranya masih ${ak+1} hari`:', hari ini aja':', '+sisaHr(l).toLowerCase()}</small><br>${a.a.k}${buka&&s&&!s.ok?s.q.map(q=>{const i=misiAc().indexOf(q);return kartuM(q,'ac',i,'')}).join(''):''}<ul class="hdh" style="margin-top:8px;padding:8px 10px">${teksHadiah(h)}</ul>${s&&s.ok&&!s.a?tbAmbil('ac|'+a.k,0,0,'Ambil hadiahnya'):''}</div></div>`}
function isiKal(){if(S_.kal.lh!==lokalHari()){S_.kal.lh=lokalHari();hud()}return barKlaim(1)+isiKal0()}
const ultahDi=h=>{const t=tgl(h);return Object.keys(PRB).find(k=>PRB[k].u[0]===t.ms&&PRB[k].u[1]===t.d)};
function isiKal0(){const n=tgl(),h0=lokalHari();if(!KLY)KLY=[n.th,n.ms];const[y,m]=KLY,a0=nomorH(y,m,1),M=MUSIM[URM[m]],sm=y===n.th&&m===n.ms;let g=HRP.map(t=>`<small>${t}</small>`).join('');
 for(let d=1;d<=HMS;d++){const h=a0+d-1,tp=acaraDi(h).find(a=>a.tepat),ul=ultahDi(h);g+=`<button data-a="ktg|${h}" class="${tgl(h).hr===6?'mrh ':''}${h===h0?'kini ':''}${h<h0?'lwt ':''}${h===KLP?'plh ':''}${sm&&S_.kal.hd>>(d-1)&1?'had':''}" aria-label="${tglT(h)}">${d}${tp?ic(tp.a.ic):ul?ic('np:'+ul):''}</button>`}
 const p=KLP||h0,LP=acaraDi(p),ul=ultahDi(p);let nx='';if(!KLP){const u=[];for(let i=1;i<40&&u.length<3;i++)for(const a of acaraDi(h0+i))if(a.tepat&&!acaraKini().some(b=>b.k===a.k)&&!u.some(b=>b.k===a.k))u.push(a);nx=`<h3 class="bbj">Sebentar lagi</h3>${u.map(a=>kartuAc(a,0)).join('')}`}
 return`<div class="klh"><button data-a="kbl|-1" aria-label="Musim sebelumnya" ${y===1&&m===0?'disabled':''}>‹</button><b>${M.n}<small>Tahun ${y}</small></b><button data-a="kbl|1" aria-label="Musim berikutnya">›</button></div><div class="klg">${g}</div>${KLP?`<h3 class="bbj">${HRL[tgl(p).hr]}, ${tglT(p)}</h3>`:acaraKini().length?'<h3 class="bbj">Lagi buka sekarang</h3>':''}${ul?`<p><b>${nW(ul)} ulang tahun.</b></p>`:''}${LP.map(a=>kartuAc(a,p===h0)).join('')||(KLP&&!ul?'<p>Nggak ada acara. Rebahan juga boleh.</p>':'')}${nx}<p class="wkt">Titik hijau artinya hari itu ${esc(S_.nama)} terawat dengan baik.</p>`}
AKSI.kbl=n=>{let[y,m]=KLY;m+=+n;if(m<0){m=3;y--}if(m>3){m=0;y++}if(y<1)return;KLY=[y,m];KLP=0;lembar.segar();$('#isi').scrollTop=0};AKSI.ktg=h=>{KLP=KLP===+h?0:+h;lembar.segar()};
function isiBln(){return barKlaim(1)+isiBln0()}
function isiBln0(){const K=S_.kal,n=hariHadir(),h=petiBl();return`<p class="wkt">${MUSIM[musimK()].n}, sisa ${musimSisa()} hari.</p>${kotakT(K,'bl|k',0,['Beresin ketiganya, dapat peti musim',h.it?'Isinya perabot mahal yang belum kamu punya, koin, dan bahan.':'Isinya '+h.koin+' koin dan bahan.'],['Peti musim siap dibuka','Berat juga. Hati-hati kakinya.'],['Peti musim sudah diambil','Mantap. Musim depan isinya beda.'])}${K.q.map((q,i)=>kartuM(q,'bl',i,upah(...HADIAH.bl))).join('')}<p style="margin:14px 0 8px"><b>Hari terawat</b>, ${n} dari 28 hari musim ini</p><div class="hdr">${HADIR.map(([x,h],i)=>`<div class="${K.am>>i&1?'dah':''}">${ic(h.koin?'ui:koin':h.fd?'fd:'+h.fd:'ui:kayu')}${h.koin||h.fn||h.bahan}${K.am>>i&1?'<span>✓</span>':n>=x?`<button data-a="klaim|bl|h${i}">Ambil</button>`:`<span>${x} hari</span>`}</div>`).join('')}</div>`}
// titik merah di jam: ada yang bisa diambil, atau ada acara yang belum dilihat hari ini
const kalAda=()=>S_.kal&&(klaimKal().length>0||S_.kal.lh!==lokalHari()&&acaraKini().some(a=>S_.kal.ac[a.k]&&!S_.kal.ac[a.k].ok));
function bersihKal(k,n,ms){if(!k||typeof k!=='object'||!/^\d+-[0-3]$/.test(k.b))return null;const q=ms(k.q);if(q.length!==3)return null;const ac={};for(const x of Object.keys(k.ac||{}).slice(-24)){const a=k.ac[x];if(/^[a-z]+[\d-]+$/.test(x)&&a){const z=ms(a.q);if(z.length)ac[x]={q:z,ok:a.ok?1:0,a:a.a?1:0}}}return{b:k.b,hd:Math.floor(n(k.hd,0,0,268435455))|0,am:Math.floor(n(k.am,0,0,31)),q,ok:k.ok?1:0,a:k.a?1:0,lh:Math.floor(n(k.lh,0,0,999999)),ac}}

// ---------- kembang api ----------
let KAP=[],kapT=2;
const malamKA=()=>adaAcara('tahunbaru')&&(S_.tod>=18||S_.tod<4);
function luncur(x,y){KAP.push({x,y0:640,y,t:0,k:pick(KONFETI),k2:pick(KONFETI),p:null});desis(.35,.1,2600);nada(420,.5,'sine',.08,900)}
function kapStep(dt){if(!['desa','yard'].includes(sceneName)){KAP=[];return}if(malamKA()&&!DLG){kapT-=dt;if(kapT<0){kapT=rnd(1.2,4);luncur(cam.x+rnd(.1,.9)*VW,rnd(Math.max(90,H-VH+120),360))}}for(const k of KAP){k.t+=dt;if(!k.p&&k.t>.75){k.p=1;nada(90,.4,'triangle',.34,-40);desis(.35,.3,1300)}}KAP=KAP.filter(k=>k.t<2.4)}
function gambarKA(c){for(const k of KAP){if(!k.p){const u=k.t/.75,y=lerp(k.y0,k.y,1-(1-u)**2);L(c,P(`M${k.x|0},${y|0}v26`),'#ffe9b0',4);continue}const u=(k.t-.75)/1.65,r=130*(1-(1-u)**3);c.globalAlpha=Math.max(0,1-u*u);for(let i=0;i<18;i++){const a=i*TAU/18,q=i%2?r:r*.62,x=k.x+cos(a)*q,y=k.y+sin(a)*q+u*u*46;F(c,el(x,y,6*(1-u*.5)),i%2?k.k:k.k2)}c.globalAlpha=1}}
