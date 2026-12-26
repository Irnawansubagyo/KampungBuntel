// ===================================================================
// MISI: utama (cerita per bab), harian, mingguan, dan musiman
// Satu misi = {e: kejadian, n: target, c: sudah berapa}. Semua dihitung lewat emit().
// ===================================================================
const val=x=>typeof x==='function'?x():x;
const EV={
 makan:['Kasih makan','ui:perut'],mandi:['Mandi sampai kinclong','ui:bersih'],elus:['Elus-elus','ui:senang'],gali:['Gali tanah di halaman','ui:halaman'],tanam:['Tanam sesuatu','ui:halaman'],panen:['Panen kebun','fd:tomat'],
 beli:['Beli perabot','ui:toko'],salam:['Salaman sama tetangga','ui:salam'],ngobrol:['Ngobrol sama tetangga','ui:ngobrol'],kado:['Kasih makanan ke tetangga','ui:kado'],lomba:['Ikut lomba di lapangan','ui:krupuk'],juara:['Juara 1 lomba apa saja','ui:krupuk'],
 juara_balap:['Menang balap karung','ui:balap'],rt:['Lulus penilaian Bu RT','ui:rt'],bola:['Main bola 8 beruntun','ui:bola'],ikan:['Dapat ikan','ui:pancing'],album:['Temukan barang terkubur','ui:album'],ayam:['Usir ayam nyasar','fd:telur'],
 musim:[()=>'Pungut '+MUSIM[musimK()].brg,()=>MUSIM[musimK()].ic],kunang:['Tangkap kunang-kunang','ui:malam'],hariLengkap:['Tuntaskan semua misi harian','ui:tugas'],mabar:['Main bareng teman','ui:bareng'],urunan:['Urunan bangun rumah bareng','ui:tukang']};
const LV={ikan:2,juara_balap:3};
const isiT=q=>{const e=EV[q.e];return[val(e[0]),q.e,q.n,0,val(e[1])]};
const WEBB=()=>!!window.WEB_BARENG;
// ---------- cerita ----------
const BAB=[
 {n:'Warga baru',o:'rt',t:'Selamat datang di Kampung Buntel! Sebelum keliling, urus badan dulu, ya. Perut kenyang, badan wangi.',g:[['makan',2],['mandi',1],['elus',2]],h:{koin:40,fd:'nasi'},z:'Nah, sekarang sudah pantas dilihat tetangga.'},
 {n:'Kenalan dulu',o:'kumis',t:'Orang baru itu wajib mampir. Dulu saya nggak mampir, sepuluh tahun dikira hantu.',g:[['beli',1],['ngobrol',2],['salam',1]],h:{koin:50,it:'lampu'},z:'Sopan juga kamu. Nih, lampu saya yang nggak kepakai.'},
 {n:'Tanah yang baik',o:'sri',t:'Tanah kampung ini subur, lho. Ditanami tumbuh, digali kadang dapat sandal.',g:[['gali',3],['tanam',2],['panen',2]],h:{koin:60,it:'monstera'},z:'Tanganmu dingin. Ini anakan tanaman saya, dirawat ya!'},
 {n:'Anak lapangan',o:'ucup',t:'Katanya kamu jago? Buktiin di lapangan! Yang kalah beliin cilok.',g:[['lomba',2],['bola',1],['musim',2]],h:{koin:70,it:'dangdut',fd:'cilok'},z:'Oke, kamu boleh main sama aku. Ciloknya aku yang traktir.'},
 {n:'Ibu RT datang',o:'rt',t:'Tahun ini kampung kita mau ikut lomba Kampung Teladan. Saya mulai dari rumah kamu.',g:[['beli',2],['ayam',1],['rt',1]],h:{koin:90,it:'foto',bahan:4},z:'Rapi! Rumahmu saya masukkan daftar rumah contoh.'},
 {n:'Penunggu empang',o:'kumis',t:'Ada ikan besar di empang. Sudah tiga generasi nggak ada yang bisa narik. Saya saja pura-pura lupa.',g:[['ikan',3],['album',2],['makan',4]],h:{koin:100,it:'akuarium'},z:'Ikannya senyum sama saya. Akuarium ini buat kamu saja.'},
 {n:'Tanah kosong di ujung',o:'rt',t:()=>WEBB()?'Di sebelah Gang Teman ada tanah kosong. Bangun rumah bareng, yuk. Sendiri bisa, rame-rame lebih cepat.':'Kampung teladan harus kelihatan guyub. Coba kunjungi dan bantu tetangga.',g:()=>WEBB()?[['urunan',3],['gali',5],['panen',4]]:[['kado',3],['gali',5],['panen',4]],h:{koin:110,bahan:8,it:'tumblr'},z:'Begini baru namanya gotong royong.'},
 {n:'Karung juara',o:'ucup',t:'Pak Kumis pernah juara tiga kali. Aku mau lihat ada yang ngalahin rekornya!',g:[['juara_balap',1],['juara',2],['elus',4]],h:{koin:130,wr:'ultah'},z:'KAMU HEBAT! Eh, maksudku, lumayan.'},
 {n:'Kolektor kampung',o:'sri',t:'Banyak barang hilang di kampung ini. Kalau ketemu, simpan di album. Siapa tahu ada yang nyari giginya.',g:[['album',4],['panen',8],['kado',3]],h:{koin:150,it:'rak'},z:'Gigi palsunya jangan dicoba, ya. Punya Pak Kumis itu.'},
 {n:'Kampung Teladan',o:'rt',t:'Juri datang sebentar lagi! Satu dorongan terakhir, semuanya harus kinclong.',g:[['rt',2],['juara',3],['musim',8]],h:{koin:300,it:'piala'},z:'Kampung Buntel resmi jadi Kampung Teladan! Pialanya disimpan di rumah kamu. Semua warga sepakat.'}];
const KABAR=[['kumis','Kumis saya rontok sehelai. Biar nggak kepikiran, bantu saya, ya.'],['sri','Pesanan klepon lagi banyak. Saya butuh orang yang bisa diandalkan.'],['ucup','Ada tantangan baru! Aku yang bikin, jadi susah.'],['rt','Kampung teladan harus tetap teladan. Ini daftarnya.'],['kumis','Ayam saya bikin ulah lagi. Sekalian beresin yang ini.'],['sri','Kebun warga mulai sepi. Yuk, ramaikan.'],['ucup','PR-ku banyak. Kamu ngerjain yang ini, aku ngerjain PR.'],['rt','Ada tamu dari kampung sebelah. Kita tunjukkan yang terbaik.']];
const KUMPUL=[['makan',6],['mandi',2],['elus',5],['gali',8],['tanam',5],['panen',8],['salam',3],['ngobrol',5],['kado',3],['lomba',4],['juara',3],['juara_balap',2],['rt',1],['bola',2],['ikan',5],['musim',6],['ayam',2]];
function babKe(i){if(i<=BAB.length){const b=BAB[i-1];return{...b,t:val(b.t),g:val(b.g)}}const j=i-BAB.length,[o,t]=KABAR[(j-1)%KABAR.length],kali=1+Math.min(1.5,j*.08),g=[...KUMPUL].sort((a,b)=>acakTetap(i+a[0])-acakTetap(i+b[0])).filter(a=>S_.lv>=(LV[a[0]]||1)).slice(0,3).map(([e,n])=>[e,e==='rt'?1:Math.round(n*kali)]);return{n:'Kabar warga '+j,o,t,g,h:{koin:150+Math.min(350,j*15),bahan:6},z:pick(['Makasih! Kampung jadi enak lagi.','Kamu memang bisa diandalkan.','Besok-besok saya cari kamu lagi, ya.'])}}
const mulaiBab=()=>{S_.tugas=babKe(S_.bab).g.map(([e,n])=>({e,n,c:0}))};
// ---------- harian, mingguan, musiman ----------
const POOL={
 hr:[[['makan',4],['mandi',1],['elus',4],['bola',1],['ayam',1]],[['gali',6],['panen',4],['tanam',3],['salam',2],['ngobrol',4],['kado',1],['musim',3]],[['lomba',2],['juara',1],['ikan',3],['juara_balap',1]]],
 mg:[[['makan',20],['mandi',5],['elus',18],['bola',4]],[['panen',20],['gali',30],['musim',15],['kado',6],['salam',9]],[['lomba',10],['juara',5],['ikan',12],['rt',1]]]};
const undi=(j,k)=>POOL[j].map((L_,i)=>{const P_=L_.filter(a=>S_.lv>=(LV[a[0]]||1)),[e,n]=P_[acakTetap(j+k+'.'+i)*P_.length|0];return{e,n,c:0}});
const HADIAH={hr:[25,10],mg:[90,40],ms:[150,60],mb:[120,50]};
const TANGGA=[40,90,150,220,300,400,520,660,820,1000,1200,1450],TBH=150;
function gantiMisi(){const h=lokalHari(),w=mingguKunci(),m=musimKunci(),a=S_.hr,b=S_.mg,c=S_.ms;
  if(!a||h>a.k||a.k-h>1)S_.hr={k:h,q:undi('hr',h),ok:0,br:a&&a.ok&&a.k===h-1?a.br:0};
  if(!b||w>b.k||b.k-w>7)S_.mg={k:w,q:undi('mg',w),ok:0,b:WEBB()?{e:'mabar',n:5,c:0}:null};
  if(!c||c.k!==m){if(c){let n=0;for(let i=0;i<TANGGA.length;i++)if(bisaAmbil(i)){beri(hadiahTangga(i,c.k.split('-')[1]));n++}if(n)toast('Musim ganti! '+n+' hadiah yang belum diambil sudah masuk gudang.',1)}
    S_.ms={k:m,p:0,a:0,x:0,q:[['musim',30],['hariLengkap',10],['panen',50],['juara',15],['rt',3]].map(([e,n])=>({e,n,c:0}))}}}
function poinMusim(n){const i=S_.ms;if(!i)return;const a=siapAmbil();i.p+=n;if(siapAmbil()>a){toast('Hadiah musim baru! Buka Misi, tab Musim.',1);hud()}}
const bisaAmbil=i=>S_.ms.p>=TANGGA[i]&&!(S_.ms.a>>i&1);
const lebih=()=>Math.max(0,Math.floor((S_.ms.p-TANGGA[TANGGA.length-1])/TBH))-S_.ms.x;
const siapAmbil=()=>TANGGA.filter((_,i)=>bisaAmbil(i)).length+Math.max(0,lebih());
function hadiahTangga(i,mk=musimK()){const m=MUSIM[mk]||MUSIM[musimK()];if(i%3===2){const k=m.h[(i-2)/3];return ITEM[k]?{it:k}:{wr:k}}if(i%3===1)return WEBB()?{bahan:4+i}:{koin:50+i*15};return i%2?{fd:m.fd||'semangka',fn:4}:{koin:40+i*15}}
// ---------- hadiah ----------
function beri(h){if(h.koin)S_.koin+=h.koin;if(h.it)S_.inv[h.it]=(S_.inv[h.it]||0)+1;if(h.wr){if(S_.baju.includes(h.wr))S_.koin+=60;else S_.baju.push(h.wr)}if(h.fd)S_.food[h.fd]=(S_.food[h.fd]||0)+(h.fn||2);if(h.bahan&&WEBB()){const n=h.bahan>>1;S_.bahan.kayu+=h.bahan-n;S_.bahan.bata+=n}hud()}
const teksHadiah=h=>[h.koin?`${ic('ui:koin')}${h.koin} koin`:'',h.it?`${ic('it:'+h.it)}${ITEM[h.it].n}`:'',h.wr?`${ic('wr:'+h.wr)}${BAJU[h.wr].n}`:'',h.fd?`${ic('fd:'+h.fd)}${h.fn||2} ${FOOD[h.fd].n}`:'',h.bahan&&WEBB()?`${ic('ui:kayu')}${h.bahan-(h.bahan>>1)} kayu, ${h.bahan>>1} bata`:''].filter(Boolean).map(t=>`<li>${t}</li>`).join('');
let CERITA=null,LACAK=null;
function emit(ev,n=1){if(!S_||!S_.jadi||!S_.tugas)return;gantiMisi();let ada=0;const cek=(L_,f)=>{for(const q of L_)if(q&&q.e===ev&&q.c<q.n){q.c=Math.min(q.n,q.c+n);ada=1;if(q.c>=q.n){if(LACAK===q)LACAK=null;f(q)}}};
  cek(S_.tugas,q=>{S_.koin+=15;xp(12);X.menang();toast(`${isiT(q)[0]} beres! +15 koin`,1);if(S_.tugas.every(q=>q.c>=q.n)){CERITA=T+2.4}else if(S_.bab<3)jeda(2.2).then(()=>{const q=utamaSkrg();q&&!PD&&pandu(q)})});
  const biasa=j=>q=>{const[k,p]=HADIAH[j];S_.koin+=k;xp(j==='hr'?10:30);X.menang();toast(`Misi ${{hr:'harian',mg:'mingguan',ms:'musim',mb:'bareng'}[j]} beres: ${isiT(q)[0]}. +${k} koin`,1);poinMusim(p)};
  const hr=S_.hr,mg=S_.mg;cek(hr.q,biasa('hr'));if(!hr.ok&&hr.q.every(q=>q.c>=q.n)){hr.ok=1;hr.br++;const h=kotakHr();beri(h);poinMusim(15);jeda(1).then(()=>{toast(`Kotak harian kebuka! +${h.koin} koin. ${hr.br} hari beruntun.`,1);X.naik()});emit('hariLengkap')}
  cek(mg.q,biasa('mg'));if(!mg.ok&&mg.q.every(q=>q.c>=q.n)){mg.ok=1;const h=kotakMg();beri(h);poinMusim(60);jeda(1).then(()=>{toast('Peti mingguan kebuka! '+(h.it?'Dapat '+ITEM[h.it].n+'.':'+'+h.koin+' koin.'),1);X.naik()})}
  if(mg.b)cek([mg.b],biasa('mb'));cek(S_.ms.q,biasa('ms'));if(ada)hud();simpan()}
const kotakHr=()=>({koin:40+Math.min(7,S_.hr.br)*5,fd:'bakso',fn:1,bahan:4});
const kotakMg=()=>{const L_=Object.keys(ITEM).filter(k=>!ITEM[k].ms&&ITEM[k].p<=220&&ITEM[k].lv<=S_.lv+1&&!S_.inv[k]&&!S_.items.some(i=>i.k===k));return{koin:L_.length?120:260,it:L_.length?L_[acakTetap('peti'+S_.mg.k)*L_.length|0]:undefined,bahan:10}};
const utamaSkrg=()=>S_.tugas.find(q=>q.c<q.n);
const tampilMisi=()=>LACAK||utamaSkrg()||S_.hr&&S_.hr.q.find(q=>q.c<q.n)||S_.tugas[0];
// ---------- ganti bab ----------
// kabar pembaruan, sekali saja untuk pemain lama
const BARU_V=2;let baruT=0;
function kabarBaru(){if(!S_.jadi||S_.lihat>=BARU_V||sceneName!=='home'||mode||tirai||!$('#lapis').hidden)return void(baruT=T);if(T-baruT<1.6)return;S_.lihat=BARU_V;simpan();
  lembar('Kampungnya nambah rame!',null,()=>`<ul class="rzk">${[['ui:tugas','<b>Misi baru.</b> Ada cerita per bab, misi harian, mingguan, dan musiman.'],['ui:cerah','<b>Jamnya ikut jam asli.</b> Ada hujan, pelangi, dan empat musim setahun.'],...(WEBB()?[['ui:circle','<b>Circle.</b> Bangun rumah bareng teman. Hasilnya tetap ada walau kalian nggak main barengan.'],['ui:mik','<b>Voice chat.</b> Nyalakan mik waktu lagi main bareng.']]:[])].map(([i,t])=>`<li style="font-weight:500">${ic(i)}<span>${t}</span></li>`).join('')}</ul><p>${esc(S_.nama)}, rumah, dan koinmu tetap sama.</p><div class="aksi"><button class="kue" data-a="tutup">Nanti</button><button class="kue utama" data-a="lihatMisi">Lihat misi</button></div>`)}
AKSI.lihatMisi=()=>bukaMisi('ut');
function ceritaStep(){kabarBaru();if(CERITA===null||T<CERITA||tirai||!$('#lapis').hidden||(mode&&mode!=='makan'))return;CERITA=null;if(!S_.tugas.every(q=>q.c>=q.n))return;if(mode)scene.batal&&scene.batal();
  const a=babKe(S_.bab),k=S_.bab;beri(a.h);S_.bab++;mulaiBab();LACAK=null;xp(30);simpan();const b=babKe(S_.bab);X.menang();me&&bintang(me.x,me.y-120,30);pandu();
  tutup.f=()=>{hud();const q=utamaSkrg();q&&jeda(.5).then(()=>pandu(q))};
  lembar(k===BAB.length?'Tamat! Eh, belum.':`Bab ${k} selesai`,null,()=>`<div class="crt">${ic('np:'+a.o)}<p><b>${NPCD[a.o].n}</b>${esc(a.z)}</p></div><ul class="hdh">${teksHadiah(a.h)}</ul><h3 class="bbj">Bab ${S_.bab}: ${esc(b.n)}</h3><div class="crt bl">${ic('np:'+b.o)}<p><b>${NPCD[b.o].n}</b>${esc(b.t)}</p></div><div class="aksi"><button class="kue utama" data-a="tutup">Lanjut</button></div>`)}
// ---------- layar misi ----------
document.head.insertAdjacentHTML('beforeend',`<style>
.crt{display:flex;gap:12px;align-items:center;margin-bottom:12px}.crt canvas{width:84px;height:84px;flex:none;border-radius:20px;background:var(--muda)}.crt p{margin:0!important;background:#fff;border-radius:18px;padding:10px 14px;flex:1}.crt b{display:block;color:var(--talas)}
.crt.bl{margin-top:8px}.bbj{font-size:21px;margin:18px 0 10px}
.hdh{list-style:none;margin:0;padding:12px 14px;background:var(--kunyit);border-radius:18px;display:flex;flex-wrap:wrap;gap:8px 18px}.hdh li{display:flex;align-items:center;gap:8px;font-weight:800}.hdh canvas{width:40px;height:40px;flex:none}
.tg.sls{background:#dff0d8}.tg.sls u{background:var(--pandan)}
.wkt{font-weight:800;color:var(--soft);margin:0 0 10px!important}
.kotak{display:flex;gap:12px;align-items:center;background:var(--kunyit);border-radius:18px;padding:12px 14px;margin:4px 0 14px}.kotak canvas{width:52px;height:52px;flex:none}.kotak b{display:block}
.msm{border-radius:20px;padding:16px;margin-bottom:14px;color:#fff8ee;display:grid;gap:8px}.msm h3{font-size:24px}.msm i{display:block;height:14px;border-radius:9px;background:rgba(75,33,54,.35);overflow:hidden}.msm u{display:block;height:100%;background:var(--kunyit);border-radius:9px}
.tgg{display:flex;gap:10px;overflow-x:auto;padding:2px 2px 12px;margin-bottom:8px;touch-action:pan-x;scrollbar-width:thin}.tgg>div{flex:none;width:112px;background:#ffe9ec;border-radius:16px;padding:8px 6px;display:grid;justify-items:center;text-align:center;font-size:13px;line-height:1.2;gap:3px;align-content:start}.tgg canvas{width:58px;height:58px}.tgg b{font-size:13px;min-height:32px;display:grid;place-items:center}
.tgg button{width:100%;min-height:44px;border-radius:12px;background:var(--kunyit);font-weight:800}.tgg small{font-size:13px;font-weight:800;color:var(--soft);min-height:44px;display:grid;place-items:center}.tgg .dah{background:#dff0d8}.tgg .khs{outline:3px solid var(--kunyit);outline-offset:-3px}
#quest{position:relative}#quest.ada::after{content:"";position:absolute;right:-4px;top:-4px;width:16px;height:16px;border-radius:50%;background:#e5324b;border:3px solid var(--santan)}
@media(max-width:470px){#sheet .tab{gap:4px}#sheet .tab button{padding:4px 6px}}
</style>`);
const kartuM=(q,j,i,h)=>{const d=isiT(q),s=q.c>=q.n;return`<div class="tg${s?' sls':''}">${ic(s?'ui:cek':d[4])}<span><b>${esc(d[0])} ${q.c}/${q.n}</b><i><u style="width:${q.c/q.n*100}%"></u></i>${s?'':`<p>${esc(hintOf(q).t())}</p><button class="tj" data-a="tunjuk|${j}|${i}">Tunjukkan</button>`}</span><em>${h}</em></div>`};
const upah=(k,p)=>`<span style="display:grid;gap:4px"><span style="display:flex;gap:4px;align-items:center">${ic('ui:koin')}${k}</span>${p?`<span style="display:flex;gap:4px;align-items:center">${ic('ui:bintang')}${p}</span>`:''}</span>`;
function isiMisi(t){gantiMisi();
  if(t==='ut'){const b=babKe(S_.bab);return`<h3 class="bbj" style="margin-top:4px">Bab ${S_.bab}: ${esc(b.n)}</h3><div class="crt">${ic('np:'+b.o)}<p><b>${NPCD[b.o].n}</b>${esc(b.t)}</p></div>${S_.tugas.map((q,i)=>kartuM(q,'ut',i,upah(15))).join('')}<p style="margin:14px 0 8px"><b>Hadiah bab ini</b></p><ul class="hdh">${teksHadiah(b.h)}</ul>`}
  if(t==='hr'){const m=S_.hr,h=kotakHr();return`<p class="wkt">Ganti baru dalam ${lama(keTengahMalam())}. Misinya sama buat semua pemain.</p><div class="kotak">${ic(m.ok?'ui:cek':'ui:peti')}<span><b>${m.ok?'Kotak harian sudah diambil':'Beresin semua, dapat kotak harian'}</b>${m.ok?`${m.br} hari beruntun. Balik lagi besok!`:`${h.koin} koin, bakso${WEBB()?', dan bahan bangunan':''}. ${m.br?m.br+' hari beruntun.':'Beruntun tiap hari, koinnya nambah.'}`}</span></div>${m.q.map((q,i)=>kartuM(q,'hr',i,upah(...HADIAH.hr))).join('')}`}
  if(t==='mg'){const m=S_.mg;return`<p class="wkt">Ganti baru hari Senin, ${mingguSisa()===1?'besok':mingguSisa()+' hari lagi'}.</p><div class="kotak">${ic(m.ok?'ui:cek':'ui:peti')}<span><b>${m.ok?'Peti mingguan sudah diambil':'Beresin ketiganya, dapat peti mingguan'}</b>${m.ok?'Mantap. Minggu depan isinya beda.':'Isinya koin dan perabot yang belum kamu punya.'}</span></div>${m.q.map((q,i)=>kartuM(q,'mg',i,upah(...HADIAH.mg))).join('')}${m.b?`<p style="margin:14px 0 8px"><b>Bonus mabar</b></p>${kartuM(m.b,'mb',0,upah(...HADIAH.mb))}`:''}`}
  if(t==='rt'){const q=syarat(),ok=q.every(a=>a.ok);return`<div class="rt"><h3>Tema Bu RT: ${tema(S_.rt)[0]}</h3><ul>${q.map(a=>`<li>${ic(a.ok?'ui:cek':'ui:belum')}${esc(a.t)}</li>`).join('')}</ul><button class="kue" style="padding:10px 20px" data-a="rt">${ok?'Panggil Bu RT':'Panggil Bu RT (belum siap)'}</button></div><p>Tiap lulus dapat koin dan perabot, lalu temanya ganti. Sudah lulus ${S_.rt-1} kali.</p>`}
  const s=S_.ms,m=MUSIM[musimK()],n=TANGGA.findIndex(x=>x>s.p),a=n>0?TANGGA[n-1]:0,b=n<0?0:TANGGA[n],lb=lebih();
  return`<div class="msm" style="background:${dk(m.w,.22)}"><h3>${m.n}</h3><span>${m.t} Sisa ${musimSisa()} hari.</span><i><u style="width:${n<0?100:(s.p-a)/(b-a)*100}%"></u></i><b>${n<0?s.p+' bintang. Semua hadiah kebuka, tiap '+TBH+' bintang dapat 120 koin.':`${s.p} dari ${b} bintang ke hadiah berikutnya`}</b></div>
  ${lb>0?`<div class="aksi" style="padding-top:0"><button class="kue utama" data-a="ambilX">Ambil ${lb*120} koin</button></div>`:''}<div class="tgg">${TANGGA.map((x,i)=>{const h=hadiahTangga(i),k=h.it?'it:'+h.it:h.wr?'wr:'+h.wr:h.fd?'fd:'+h.fd:h.bahan?'ui:kayu':'ui:koin',nm=h.it?ITEM[h.it].n:h.wr?BAJU[h.wr].n:h.fd?h.fn+' '+FOOD[h.fd].n:h.bahan?h.bahan+' bahan':h.koin+' koin',d=s.a>>i&1;return`<div class="${d?'dah':''} ${h.it||h.wr?'khs':''}">${ic(k)}<b>${nm}</b>${d?'<small>Sudah diambil</small>':bisaAmbil(i)?`<button data-a="ambil|${i}">Ambil</button>`:`<small>${x} bintang</small>`}</div>`}).join('')}</div>
  <p>Bintang didapat dari misi harian, mingguan, musiman, dan tiap ${m.brg} yang dipungut. Yang bergaris kuning cuma ada di musim ini.</p>${s.q.map((q,i)=>kartuM(q,'ms',i,upah(...HADIAH.ms))).join('')}`}
const MTAB=[['ut','Utama'],['hr','Harian'],['mg','Mingguan'],['ms','Musim'],['rt','Bu RT']];
function bukaMisi(t){lembar('Misi',MTAB,isiMisi,t||'ut');const g=()=>{const e=$('.tgg button')||$('.tgg div:not(.dah)');e&&$('.tgg')&&($('.tgg').scrollLeft=Math.max(0,(e.closest('.tgg>div')).offsetLeft-$('.tgg').offsetLeft-60))};if(t==='ms')g();else $('#sheet .tab').addEventListener('click',()=>setTimeout(g,0),{once:false,signal:(bukaMisi.b&&bukaMisi.b.abort(),bukaMisi.b=new AbortController()).signal})}
const misiSiapRT=()=>{const q=tampilMisi();return q&&q.e==='rt'&&!kurangRT()?'rt':siapAmbil()&&!utamaSkrg()?'ms':undefined};
AKSI.ambil=i=>{i=+i;if(!bisaAmbil(i))return;const h=hadiahTangga(i);S_.ms.a|=1<<i;beri(h);X.naik();toast(h.it?ITEM[h.it].n+' masuk gudang.':h.wr?BAJU[h.wr].n+' masuk lemari.':'Hadiah masuk!',1);simpan();lembar.segar()};
AKSI.ambilX=()=>{const n=lebih();if(n<1)return;S_.ms.x+=n;S_.koin+=n*120;X.koin();hud();simpan();lembar.segar()};
AKSI.tunjuk=(j,i)=>{const q={ut:S_.tugas,hr:S_.hr.q,mg:S_.mg.q,mb:[S_.mg.b],ms:S_.ms.q}[j][+i];if(!q)return;LACAK=j==='ut'?null:q;hud();tutup.f=null;tutup();if(mode&&!['rt','lomba'].includes(mode)&&scene.batal)scene.batal();pandu(q,1);const e=q.e;if(S_.lv<(LV[e]||1)||e==='ayam'&&!ayam||['hariLengkap','kunang'].includes(e))toast(hintOf(q).t());if(e==='hariLengkap')bukaMisi('hr')};
Object.assign(HINT,{
 musim:{s:'Cari di Halaman atau Kampung',t:()=>{const m=MUSIM[musimK()];return`Di Halaman dan Kampung, ${m.brg} jatuh sendiri tiap setengah menitan. Ketuk yang berkilau di tanah buat memungut.`},arah(){if(sceneName!=='desa'&&ke('yard')||me.path)return;const j=[...JTH].filter(j=>j.z<=0).sort((a,b)=>abs(a.x-me.x)-abs(b.x-me.x))[0];return j?pt(j.x,j.y-72):null}},
 kunang:{s:'Malam hari di Halaman',t:()=>'Kunang-kunang muncul di Halaman mulai jam setengah tujuh malam, asal nggak hujan. Ketuk cahayanya.',arah(){if(ke('yard'))return;const k=KNG[0];return k?pt(k.x,k.y-20):null}},
 kado:{s:'Masuk rumahnya, tekan Kasih',t:()=>'Pergi ke Kampung, masuk ke rumah tetangga, tekan Kasih, lalu pilih makanannya. Pertemanan ikut naik.',arah(){if(sceneName==='tamu'){const f=diTray('[data-f]');return f?{el:f}:{el:tDock('Kasih')}}if(ke('desa','kumis')||mode)return;return pt(TEMPAT.find(t=>t.n==='kumis').x,548)}},
 hariLengkap:{s:'Beresin 3 misi harian',t:()=>'Dihitung satu tiap kali ketiga misi harian beres dalam sehari.',arah:()=>null},
 mabar:{s:'Tekan Bareng di kanan atas',t:()=>'Tekan Bareng, bikin kamar, lalu ajak teman. Yang dihitung: salaman pertama kali, balap karung bareng, main ke rumahnya, dan ngasih kado.',arah(){return $('#tbareng')?{el:$('#tbareng')}:null}},
 urunan:{s:'Tekan Circle di kampung',t:()=>'Di Kampung, tekan Circle. Bikin circle dulu, lalu taruh kayu, bata, atau koin buat bangun rumahnya. Bahan didapat dari gali tanah dan misi harian, atau beli langsung di situ.',arah(){const b=diLembar('[data-a^="cr|taruh"]:not(:disabled)')||diLembar('[data-a^="cr|beli"]')||diLembar('[data-a="cr|baru"]');if(b)return{el:b};if(!$('#lapis').hidden||sceneName!=='circle'&&ke('desa','circle')||me.path)return;return{el:tDock(sceneName==='circle'?'Bangun':'Circle')}}}});
