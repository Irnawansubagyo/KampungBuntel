// ===================================================================
// SEKOLAH: SD, SMP, SMA, lalu kuliah. Harus urut, tidak bisa lompat.
// Masuk SD lewat beasiswa (sering menang lomba). Jenjang berikutnya boleh beasiswa, boleh bayar.
// S_.skl = {l lulus sampai jenjang ke-, j jenjang yang sedang dijalani, m bintang tiap pelajaran,
//           h hari game terakhir dapat bintang, u hari game terakhir gagal ujian, jr jurusan kuliah}
// ===================================================================
NPCD.guru={n:'Bu Tutik',d:{w:'santan',t:'kelinci',e:'pompom',c:'totol',m:'lentik',wg:1,bd:[.88,1.1]},wear:{head:'sanggul',face:'kacamata',body:'batik'},s:1,pitch:1.2};
const badanB=(c,k,f)=>{c.save();c.clip(BODY);S(c,P('M-90,-88Q0,-60 90,-88V-20Q0,-6 -90,-20Z'),k,8,f);c.restore()};
const kerah=(c,k)=>{for(const s of[-1,1])S(c,P(`M0,-68L${s*30},-80L${s*22},-54Z`),k,3)};
Object.assign(BAJU,{
 seragamsd:{n:'Seragam SD',s:'body',ms:'skl',g:c=>{badanB(c,'#fffdf8',c=>F(c,rr(-90,-34,180,40),'#d9343f'));c.save();c.clip(BODY);kerah(c,'#fff');S(c,P('M-8,-66H8L5,-34L0,-26L-5,-34Z'),'#d9343f',3);c.restore()}},
 seragamsmp:{n:'Seragam SMP',s:'body',ms:'skl',g:c=>{badanB(c,'#fffdf8',c=>F(c,rr(-90,-34,180,40),'#2f4f9e'));c.save();c.clip(BODY);kerah(c,'#fff');S(c,P('M-8,-66H8L5,-34L0,-26L-5,-34Z'),'#2f4f9e',3);c.restore()}},
 seragamsma:{n:'Seragam SMA',s:'body',ms:'skl',g:c=>{badanB(c,'#fffdf8',c=>F(c,rr(-90,-34,180,40),'#8b93a8'));c.save();c.clip(BODY);kerah(c,'#fff');S(c,P('M-8,-66H8L5,-34L0,-26L-5,-34Z'),'#8b93a8',3);S(c,rr(24,-54,20,18,3),'#fff',2);c.restore()}},
 almamater:{n:'Jas almamater',s:'body',ms:'skl',g:c=>{badanB(c,'#e0a21f');c.save();c.clip(BODY);S(c,pg(-15,-90,15,-90,0,-26),'#fffdf8',3);for(const s of[-1,1])S(c,P(`M${s*4},-22L${s*16},-82L${s*38},-74L${s*20},-50Z`),'#f0bb45',4);for(const y of[-22,-14])F(c,el(9,y,3),'#7a4a12');S(c,el(38,-42,9),'#7f61c4',2);c.restore()}},
 topisd:{n:'Topi SD',s:'head',ms:'skl',g:c=>{c.translate(0,-152);S(c,P('M-50,10C-52,-40 -28,-52 0,-52C28,-52 52,-40 50,10Q0,22 -50,10Z'),'#d9343f',7,c=>F(c,P('M-26,14C-26,-34 -14,-52 0,-52C14,-52 26,-34 26,14Z'),'#fffdf8'));S(c,P('M-44,8Q0,-8 44,8Q58,18 48,26Q0,8 -48,26Q-58,18 -44,8Z'),'#c22a37',4);F(c,el(0,-52,6),'#fffdf8')}},
 toga:{n:'Topi toga',s:'head',ms:'skl',g:(c,t)=>{c.translate(0,-154);S(c,P('M-40,10L-36,-22H36L40,10Q0,24 -40,10Z'),'#33284a',5);S(c,pg(0,-52,72,-28,0,-4,-72,-28),'#443560',6);F(c,el(0,-28,5),'#ffc84a');const w=sin((t||0)*3)*5;L(c,P(`M0,-28L-50,-20Q${-54+w},-4 ${-52+w},10`),'#ffc84a',4);S(c,P(`M${-58+w},8h12l3,20h-18Z`),'#ffc84a',3)}}});
const ijz=(n,k,s)=>({n,p:0,lv:1,ms:'skl',t:s?['mewah']:['jadul'],z:'w',w:128,h:98,g:c=>{S(c,rr(-61,-46,122,92,4),'#a8683a',5);S(c,rr(-52,-37,104,74,2),'#fffaf0',2);L(c,rr(-46,-31,92,62,2),k,3);c.fillStyle='#4b2136';c.font='400 17px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('IJAZAH',0,-10);for(const y of[2,11])L(c,P(`M-28,${y}H28`),'#d9c3b4',3);S(c,el(28,20,9),k,3);S(c,pg(22,26,34,26,34,42,28,37,22,42),k,2);if(s)F(c,bintang5(6,28,20),'#fff')}});
Object.assign(ITEM,{ijazah1:ijz('Ijazah SD','#d9343f'),ijazah2:ijz('Ijazah SMP','#2f4f9e'),ijazah3:ijz('Ijazah SMA','#6d7690'),ijazah4:ijz('Ijazah sarjana','#c28a2f',1)});
Object.assign(UI,{
 sekolah:c=>{S(c,rr(-38,-8,76,42,3),'#fff0c9',5);F(c,rr(-38,22,76,12),'#d9543f');S(c,rr(-9,6,18,28,2),'#7a4a2c',2);for(const s of[-1,1])S(c,rr(s*25-7,4,14,12,2),'#6fa9c4',2);S(c,P('M-44,-6L0,-28L44,-6Z'),'#d9543f',4);L(c,P('M0,-26V-46'),'#8a5f70',4);S(c,rr(0,-46,20,7,0),'#e5324b',1);F(c,rr(0,-39,20,7),'#fffdf8')},
 hitung:c=>{S(c,rr(-34,-34,68,68,12),'#ff9fb4',5);c.fillStyle='#fff8ee';c.font='400 32px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('+',-16,-4);c.fillText('−',16,-4);c.fillText('×',-16,27);c.fillText('=',16,27)},
 eja:c=>{[['A',-20,-6,'#ffc84a',-.12],['B',20,-12,'#7fc4e8',.1],['C',2,20,'#a9d99c',-.04]].forEach(([t,x,y,k,r])=>{c.save();c.translate(x,y);c.rotate(r);S(c,rr(-17,-17,34,34,7),k,4);c.fillStyle='#4b2136';c.font='400 25px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText(t,0,9);c.restore()})},
 angklung:c=>{c.translate(0,2);angklungG(c,'#d9a860',.42)},
 nusantara:c=>{S(c,rr(-38,-26,76,54,5),'#8fd3ea',5);for(const[x,y,a,b,r]of[[-22,-4,13,5,.8],[-4,14,15,4,.15],[2,-8,11,10,0],[17,-2,5,9,.3],[31,2,8,7,0]])S(c,el(x,y,a,b,r),'#5fae5c',2);S(c,P('M17,-14C4,-30 10,-42 17,-42C24,-42 30,-30 17,-14Z'),'#e5324b',3);F(c,el(17,-31,4),'#fff')},
 pipa:c=>{S(c,rr(-38,-36,76,72,12),'#8fd0b6',5);const q=P('M-38,-10H-4Q14,-10 14,8V36');L(c,q,'#3f5f78',21);L(c,q,'#2f93dc',14);L(c,P('M-36,-13H-4Q17,-13 17,8V34'),'#8fd3f8',4);S(c,rr(-25,-23,9,26,2),'#4aa6e8',3);S(c,rr(1,15,26,9,2),'#4aa6e8',3);F(c,P('M-14,8C-7,17 -7,26 -14,26C-21,26 -21,17 -14,8Z'),'#2f93dc')},
 ujian:c=>{S(c,rr(-28,-36,56,72,4),'#fffdf3',5);for(const y of[-20,-6,8])L(c,P(`M-16,${y}H8`),'#c9b3bd',4);S(c,el(12,18,17),'#fff',2);L(c,el(12,18,15),'#e5324b',4);c.fillStyle='#e5324b';c.font='400 21px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('A',12,26)},
 toga:c=>{c.translate(0,150);c.scale(.92,.92);BAJU.toga.g(c,0)}});
// piaraan pemain pakai seragam tiap jenjang
[1,2,3,4].forEach(n=>UI['jj'+n]=c=>{const W=[0,'seragamsd','seragamsmp','seragamsma','almamater'][n];c.translate(0,46);c.scale(.5,.5);drawPet(c,mini({d:S_.d,wear:{body:W,...(n===1?{head:'topisd'}:n===4?{head:'toga'}:{})}},{noSh:1,eye:'happy'}))});
// angklung kecil: dipakai ikon dan pelajaran musik
function angklungG(c,k,s=1,g=0){c.save();c.scale(s,s);S(c,rr(-46,56,92,14,6),dk(k,.3),4);for(const x of[-42,42])S(c,rr(x-4,-84,8,146,3),dk(k,.3),3);S(c,rr(-46,-88,92,9,4),dk(k,.3),3);for(const[x,h]of[[-19,112],[17,82]]){c.save();c.translate(x,54);c.rotate(sin(g*34)*.09*Math.min(1,g*3));S(c,P(`M-11,0V${-h*.52}L-7,${-h}Q0,${-h-7} 7,${-h}L11,${-h*.52}V0Z`),k,6);for(const u of[.24,.44])L(c,P(`M-11,${-h*u}h22`),dk(k,.22),3);c.restore()}c.restore()}
// ---------- jenjang ----------
const MP={hitung:{n:'Berhitung',t:'Pilih jawaban yang benar sebelum waktunya habis.'},eja:{n:'Bahasa Inggris',t:'Lihat artinya, susun kata Inggrisnya.'},angklung:{n:'Angklung',t:'Dengarkan urutannya, lalu tirukan.'},nusantara:{n:'Nusantara',t:'Kenali rumah, makanan, dan alat musik daerah.'},pipa:{n:'Sambung pipa',t:'Ketuk pipa supaya berputar. Alirkan air dari toren ke rumah.'}};
const JJG=[null,
 {s:'SD',n:'SD Kampung Buntel',mp:['hitung','eja','angklung'],bt:20,bea:3,by:0,wr:['seragamsd','topisd'],it:'ijazah1',k:40,w:'#d9343f'},
 {s:'SMP',n:'SMP Kampung Buntel',mp:['hitung','eja','angklung','nusantara'],bt:42,bea:12,by:500,wr:['seragamsmp'],it:'ijazah2',k:100,w:'#2f4f9e'},
 {s:'SMA',n:'SMA Kampung Buntel',mp:['hitung','eja','angklung','nusantara','pipa'],bt:68,bea:28,by:1500,wr:['seragamsma'],it:'ijazah3',k:220,w:'#6d7690'},
 {s:'Kuliah',n:'Universitas Kardus',mp:['hitung','eja','angklung','nusantara','pipa'],bt:100,bea:50,by:3600,wr:['almamater'],it:'ijazah4',k:600,w:'#c28a2f'}];
for(const J of JJG)if(J&&J.by)J.by=pajak(J.by);
const JRS={ekonomi:{n:'Ekonomi Receh',ic:'ui:koin',t:'Upah kerja di koperasi naik 20%.',kj:'kantor'},boga:{n:'Tata Boga Klepon',ic:'fd:klepon',t:'Upah kerja di dapur naik 20%.',kj:'dapur'},teknik:{n:'Teknik Kardus',ic:'it:petik',t:'Upah jadi kurir naik 20%.',kj:'kurir'}};
const sklBaru=()=>({l:0,j:0,m:{},h:{},u:0,jr:''});
function bersihSkl(s,bl){const o=sklBaru();if(!s||typeof s!=='object')return o;o.l=bl(s.l,0,0,4);o.j=bl(s.j,0,0,4);if(o.j&&o.j!==o.l+1)o.j=0;for(const k in MP){const kl=k==='pipa'&&s.m&&s.m.bayang&&!s.m.pipa?'bayang':k,m=s.m&&+s.m[kl],h=s.h&&+s.h[kl];if(m>0)o.m[k]=bl(m,0,0,999);if(h>0)o.h[k]=bl(h,0,0,1e6)}o.u=bl(s.u,0,0,1e6);if(JRS[s.jr])o.jr=s.jr;return o}
const jmlMenang=()=>(S_.best.krupuk||0)+(S_.best.balap||0);
const bintangS=()=>Object.values(S_.skl.m).reduce((a,b)=>a+b,0);
const siapUjian=()=>{const q=S_.skl,J=JJG[q.j];return!!J&&bintangS()>=J.bt&&J.mp.every(k=>q.m[k]>0)};
// ---------- jendela sekolah ----------
let JRP='';
const bintangT=(n,m=3)=>`<span class="btk" role="img" aria-label="${n} bintang">${Array.from({length:m},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
const tanggaS=()=>{const q=S_.skl;return`<div class="jjg">${JJG.slice(1).map((J,i)=>{const n=i+1,l=q.l>=n,k=q.j===n;return`<div class="${l?'dah':k?'kini':''}">${ic(l?'it:'+J.it:'ui:jj'+n)}<b>${J.s}</b><small>${l?'Lulus':k?'Lagi di sini':n===q.l+1?'Berikutnya':'Terkunci'}</small></div>`}).join('')}</div>`};
function bukaSekolah(){if(DLG)return;if(!S_.skn){S_.skn=1;simpan();dialog({ic:'np:guru',nm:'Bu Tutik',t:[`Selamat datang! Oh, ini yang namanya ${S_.nama}? Saya sudah dengar. Dari semua orang.`,'Sekolah di sini gratis buat yang dapat beasiswa. Syaratnya gampang: sering menang lomba di lapangan.','Habis SD baru SMP, terus SMA, terus kuliah. Nggak bisa lompat. Yang lompat-lompat itu karung.'],b:[['','Siap, Bu']]}).then(()=>bukaSekolah());return}
  JRP=S_.skl.jr||'';lembar('Sekolah',null,isiSekolah,null,()=>`${ic('np:guru')}<div><h2>Sekolah</h2><span class="lv">Bu Tutik, guru semua pelajaran</span></div>`)}
function isiSekolah(){const q=S_.skl,J=JJG[q.j];if(J){const b=bintangS(),sp=siapUjian(),gg=q.u===S_.hg;return`${tanggaS()}<div class="rpt" style="--k:${J.w}"><b>${J.n}${q.j===4&&q.jr?', '+JRS[q.jr].n:''}</b><i><u style="width:${clamp(b/J.bt*100,0,100)}%"></u></i><span>${sp?'Bintangnya cukup. Tinggal ujian!':b>=J.bt?'Bintangnya cukup, tapi masih ada pelajaran yang kosong.':`${b} dari ${J.bt} bintang buat ikut ujian`}</span></div>
   ${sp?`<div class="uj">${ic('ui:ujian')}<span><b>Ujian ${J.s}</b>10 soal, boleh salah 2 kali.</span><button class="kue utama" data-a="skl|ujian" ${gg?'disabled':''}>${gg?'Besok lagi':'Ikut ujian'}</button></div>`:''}
   ${kotakK(J.mp.map(k=>{const ud=q.h[k]===S_.hg;return kartu({g:'ui:'+k,n:MP[k].n,s:ud?'Sudah':'',l:q.m[k]?lbl(`${ic('ui:bintang')}${q.m[k]}`,'ik'):lbl('belum pernah'),b:`<button class="${ud?'lps':'pk'}" data-a="skl|belajar|${k}">${ud?'Latihan':'Belajar'}</button>`})}))}<p class="byk">Tiap pelajaran ${biaya('kelas')}</p>
   <p class="cil">Tiap pelajaran ngasih sampai 3 bintang, sekali sehari. Sekolah buka Senin sampai Sabtu, jam 07.00 sampai 13.00.</p>`}
  if(q.l>=4)return`${tanggaS()}<div class="hasil">${ic('ui:toga')}<strong>Sarjana ${JRS[q.jr]?JRS[q.jr].n:'Kardus'}</strong><p>Dari kardus bekas mi sampai pakai toga. Semua kerjaan di kampung sekarang kebuka.</p></div><h3 class="bbj">Kangen sekolah?</h3>${kotakK(Object.keys(MP).map(k=>kartu({g:'ui:'+k,n:MP[k].n,b:`<button class="lps" data-a="skl|belajar|${k}">Main lagi</button>`})))}`;
  const n=q.l+1,N=JJG[n],m=jmlMenang(),bea=m>=N.bea;
  return`${tanggaS()}<div class="dft"><h3>Daftar ${N.s==='Kuliah'?'kuliah':N.s}</h3><p>${['','Masuk SD cuma lewat beasiswa buat yang sering juara. Habis lulus SD, kamu bisa kerja di toko.','Pelajarannya nambah satu: Nusantara. Ijazahnya buat kerja di dapur Mbak Sri.','Nambah pelajaran Sambung pipa, dan soalnya makin panjang. Ijazahnya buat jadi kurir.','Terakhir! Pilih jurusan, lalu jadi sarjana pertama yang lahir dari kardus.'][n]}</p>
   ${n===4?`<div class="jrs">${Object.entries(JRS).map(([k,j])=>`<button data-a="skl|jurusan|${k}" class="${JRP===k?'on':''}">${ic(j.ic)}<span><b>${j.n}</b>${j.t}</span></button>`).join('')}</div>`:''}
   <div class="bea${bea?' ok':''}">${ic('ui:krupuk')}<span><b>Beasiswa juara</b>Menang lomba ${Math.min(m,N.bea)} dari ${N.bea} kali<i><u style="width:${Math.min(100,m/N.bea*100)}%"></u></i></span></div>
   <div class="aksi dua">${bea?`<button class="kue utama" data-a="skl|daftar|bea" ${n===4&&!JRP?'disabled':''}>${n===4&&!JRP?'Pilih jurusan dulu':'Daftar pakai beasiswa'}</button>`:`<button class="kue${N.by?'':' utama'}" data-a="skl|lomba">Ke lapangan</button>${N.by?`<button class="kue utama" data-a="skl|daftar|bayar" ${uangL()<N.by||n===4&&!JRP?'disabled':''}>${n===4&&!JRP?'Pilih jurusan dulu':'Bayar '+rb(N.by)+' koin'}</button>`:''}`}</div></div>`}
const SF={
 lomba(){tutup.f=null;tutup();ADEGAN.desa&&sceneName==='desa'?jalanKe('lapangan'):pergi('desa','lapangan')},
 jurusan(k){JRP=JRS[k]?k:'';lembar.segar()},
 daftar(c){const q=S_.skl,n=q.l+1,N=JJG[n];if(!N||q.j||n===4&&!JRP)return;if(c==='bea'){if(jmlMenang()<N.bea)return}else if(!N.by||!bayar(N.by,{saldo:1}))return;q.j=n;q.m={};q.h={};q.u=0;if(n===4)q.jr=JRP;const b=N.wr.filter(w=>!S_.baju.includes(w));X.naik();emit('daftar');simpan();lembar.segar();$('#isi').scrollTop=0;b.forEach((w,i)=>setTimeout(()=>beriK({wr:w}),i*350));toast(`Resmi jadi ${n===4?'mahasiswa':'murid '+N.s}! Seragamnya sudah jadi punyamu.`,1)},
 belajar(k){if(!MP[k])return;if(!cekBuka('sekolah')||!bisa('kelas'))return tutup();tutup.f=null;tutup();pergi('kelas',{mp:k})},
 ujian(){if(!siapUjian()||S_.skl.u===S_.hg)return;if(!cekBuka('sekolah')||!bisa('kelas'))return tutup();tutup.f=null;tutup();pergi('kelas',{mp:'ujian'})}};
AKSI.skl=(f,...a)=>SF[f]&&SF[f](...a);
// lulus: ijazah masuk gudang (bisa dipajang), jenjang berikutnya kebuka
function lulusS(){const q=S_.skl,n=q.j,J=JJG[n];q.l=n;q.j=0;q.m={};q.h={};q.u=0;const h=[{koin:J.k},{it:J.it},...(n===4?[{wr:'toga'}]:[])];titip('Lulus '+(n===4?'kuliah':J.s),{hs:h,x:[0,40,70,110,200][n]});if(n===4&&!S_.gelar.includes('Sarjana Kardus'))S_.gelar.push('Sarjana Kardus');emit('lulus');emit('lulus'+n);betah(4);catatH('it:'+J.it,`Lulus ${n===4?'kuliah':J.s}!`);simpan();return J}
// ---------- gedungnya ----------
function sekolahLuar(c,x,y){if(!lht(x,330))return;jatuhB(c,x,y,470,290);tapak(c,x,y+1,480,.22);jatuhB(c,x+266,y,10,300,.15);tapak(c,x+267,y+4,56);
  S(c,rr(x-230,y-170,460,170,4),'#fff0c9',9);S(c,rr(x-236,y-44,472,46,4),'#d9543f',5);
  F(c,rr(x-230,y-164,460,14),'rgba(58,26,51,.2)');for(const u of[-178,-104,104,178]){jendela(c,x+u,y-94,46,58,'#fffaf0');angin(c,x+u,y-142,56,'#fffaf0')}pintu(c,x,y-3,84,120,'#3f8f9a');angin(c,x,y-142,98,'#fffaf0');
  genteng(c,x,y-160,470,96,'#c9503c');S(c,P(`M${x-84},${y-196}L${x},${y-262}L${x+84},${y-196}V${y-160}H${x-84}Z`),'#fff0c9',7);S(c,P(`M${x-98},${y-196}L${x},${y-276}L${x+98},${y-196}L${x+86},${y-188}L${x},${y-256}L${x-86},${y-188}Z`),'#c9503c',5);
  S(c,el(x,y-214,17),'#fffdf8',3);L(c,P(`M${x},${y-214}V${y-225}M${x},${y-214}H${x+8}`),INK,3);papan(c,x,y-176,'Sekolah Buntel','#3f8f63',21);S(c,rr(x-66,y-6,132,14,5),'#e8d8c4',4);
  // tiang bendera
  S(c,rr(x+262,y-300,9,304,3),'#d6dde8',3);F(c,el(x+266,y-304,7),'#ffc84a');S(c,P(`M${x+271},${y-294}q24,-9 46,0t40,0v24q-20,8 -40,0t-46,0Z`),'#e5324b',3);S(c,P(`M${x+271},${y-270}q24,-9 46,0t40,0v24q-20,8 -40,0t-46,0Z`),'#fffdf8',3);S(c,rr(x+244,y-8,46,14,4),'#b9b3c4',3);
  semak(c,x-262,y+12,.8);semak(c,x+206,y+12,.7,'#5aa857')}
const DIAM={};
function orangDiam(c,k,x,y,s=.9){if(cam.x>x+160||cam.x+VW<x-160)return;const p=DIAM[k]||(DIAM[k]=new Pet(NPCD[k].d,{wear:NPCD[k].wear,pitch:NPCD[k].pitch,id:k,nama:NPCD[k].n}));p.x=x;p.y=y;p.s=s;p.dir=me.x<x?-1:1;p.t=T;p.br=sin(T*2.1)*.014;p.kd=sin(T*.9+x)>.985;const d=abs(me.x-x)<190;p.eye=d?'happy':'open';p.arm=d?.6+sin(T*7)*.25:0;petLain(c,p)}
document.head.insertAdjacentHTML('beforeend',`<style>
.jjg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:12px}.jjg>div{display:grid;justify-items:center;text-align:center;background:#fbe3e6;border-radius:16px;padding:7px 3px 9px;line-height:1.1}.jjg canvas{width:62px;height:62px;opacity:.5;filter:grayscale(.55)}.jjg b{font:400 18px/1.1 "Cherry Bomb One",sans-serif}.jjg small{margin:2px 0 0;font-size:13px;font-weight:700;color:var(--soft)}.jjg .dah{background:#dff0d8}.jjg .kini{background:var(--kunyit)}.jjg .kini small{color:var(--ink)}.jjg .dah canvas,.jjg .kini canvas{opacity:1;filter:none}
.rpt{background:#f0e8fd;border-radius:18px;padding:12px 16px;margin-bottom:12px;line-height:1.3}.rpt b{display:block;font:400 22px/1.15 "Cherry Bomb One",sans-serif}.rpt i,.bea i{display:block;height:14px;border-radius:9px;background:rgba(75,33,54,.16);overflow:hidden;margin:7px 0 5px}.rpt u,.bea u{display:block;height:100%;border-radius:9px;background:var(--k,#4c9a5b)}.rpt span{font-size:14px;font-weight:700}
.uj{display:flex;align-items:center;gap:12px;background:var(--kunyit);border-radius:20px;padding:12px 14px;margin-bottom:12px;line-height:1.3;font-size:14px}.uj canvas{width:56px;height:56px;flex:none}.uj span{flex:1}.uj b{display:block;font:400 21px/1.15 "Cherry Bomb One",sans-serif}.uj button{flex:none;min-height:48px;padding:4px 16px;background:var(--santan)}
.dft h3{font-size:27px;margin:2px 0 4px}.dft>p{line-height:1.4;margin:0 0 12px!important}.bea{display:flex;align-items:center;gap:12px;background:#fff0c2;border-radius:18px;padding:10px 14px;font-size:14px;line-height:1.3}.bea.ok{background:#dff0d8}.bea canvas{width:52px;height:52px;flex:none}.bea span{flex:1}.bea b{display:block;font-size:17px}
.jrs{display:grid;gap:8px;margin-bottom:12px}.jrs button{display:flex;align-items:center;gap:12px;text-align:left;background:#fbe3e6;border-radius:18px;padding:8px 14px 8px 10px;font-size:14px;line-height:1.3;min-height:60px}.jrs button.on{background:var(--talas);color:#fff}.jrs canvas{width:46px;height:46px;flex:none;background:#fff8ee;border-radius:14px}.jrs b{display:block;font-size:17px}
.btk{display:inline-flex;gap:4px}.btk i{width:20px;height:20px;background:rgba(75,33,54,.18);clip-path:polygon(50% 0,63% 34%,98% 36%,71% 58%,81% 93%,50% 73%,19% 93%,29% 58%,2% 36%,37% 34%)}.btk i.on{background:#ffbf2e}.hasil .btk i{width:46px;height:46px}
</style>`);
