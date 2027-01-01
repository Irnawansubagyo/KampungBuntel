// ===================================================================
// SIFAT & KEBUTUHAN: dari makhluk lemes di kardus sampai jadi bos di rumah sendiri.
// Lima kebutuhan ala The Sims, tidur dan mimpi, titah (permintaan), dan oleh-oleh.
// ===================================================================
const NB_=['perut','energi','bersih','senang','sosial'];
const NBI={perut:['Perut','#ff7a4d','ui:perut'],energi:['Energi','#ffbf2e','ui:energi'],bersih:['Bersih','#45b4e6','ui:bersih'],senang:['Senang','#f2486b','ui:senang'],sosial:['Sosial','#7f61c4','ui:ngobrol']};
UI.energi=c=>S(c,P('M8,-40L-26,8H-4L-10,40L28,-10H4Z'),'#ffbf2e',6);
UI.tidur=c=>{S(c,P('M14,-36A36,36 0 1 0 34,18A30,30 0 0 1 14,-36Z'),'#8a7fd6',6);c.fillStyle='#4b2136';c.font='400 26px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('z',20,-12);c.font='400 18px "Cherry Bomb One",sans-serif';c.fillText('z',34,-26)};
UI.titah=c=>{S(c,P('M-34,-30H34V14H4L-10,32V14H-34Z'),'#fff8ee',5);c.save();c.translate(0,-8);c.scale(.62,.62);F(c,P('M-34,18L-38,-20L-16,-2L0,-28L16,-2L38,-20L34,18Z'),'#ffbf2e');c.restore()};

// ---------- tahap sifat ----------
const SIFAT=[
 {n:'Lemes',b:0,gd:.84,t:'Baru dibawa pulang. Jalannya masih pelan, ngomongnya juga.'},
 {n:'Numpang',b:12,gd:.92,t:'Udah mendingan. Masih sungkan, tidurnya di pojok.'},
 {n:'Betah',b:70,gd:1,t:'Udah anggap rumah sendiri. Mulai manja.'},
 {n:'Ngelunjak',b:240,gd:1.05,t:'Mulai nyuruh-nyuruh. Kursi yang bagus punya dia.'},
 {n:'Bos rumah',b:650,gd:1.1,t:'Kamu yang numpang sekarang.'}];
const sifat=()=>{let k=0;for(let i=0;i<SIFAT.length;i++)if((S_.bt||0)>=SIFAT[i].b)k=i;return k};
let naikSf=0;
// sayangnya tumbuh pelan: paling banyak 6 poin dari kegiatan sehari, sisanya dari seberapa terawat hari itu
const BTMAKS=6;
function betah(n,mlm){const a=sifat();if(!mlm){n=Math.min(n,Math.max(0,BTMAKS-S_.hri.bt));S_.hri.bt+=n}S_.bt=(S_.bt||0)+n;if(sifat()>a)naikSf=sifat()}
const gemuk=()=>{const k=sifat(),a=SIFAT[k],b=SIFAT[k+1];return b?lerp(a.gd,b.gd,(S_.bt-a.b)/(b.b-a.b)):a.gd};
const PK=(a,o)=>{const x=a[Math.min(o,a.length-1)];return Array.isArray(x)?pick(x):x};// isinya boleh satu kalimat atau beberapa pilihan
const KS={
 biasa:[['…','(ngintip dikit)','Di sini anget.','Maaf, aku berat, ya?'],['Aku di pojok aja, nggak apa-apa.','Rumahnya bagus, sampai air aja masuk ke Rumah','Aku boleh lihat-lihat?','Yang tadi… makasih yaa..'],['Tadi aku mimpi jadi kapal laut.','Rumah kita wangi klepon.','Kaki kiri aku kesemutan.','Wak Kosim itu kok sandalnya beda sebelah, ya?','Soo.. Baksoo.. ada tukang bakso di luar.','Geser dikit dong.'],['Aku nggak gendut, aku buntel.','nggak bisa bahasa inggris.','Tadi aku mimpi kamu jadi pembantuku. Enak.','Bangun. Aku gabut.','Kamu berdirinya ngalangin.','Itu bantalku. Yang ini juga.'],['Laporan hari ini mana?','Rumah ini berdiri karena aku.','Kamu hari ini lumayan.','Jangan pulang malem-malem. Bukan kangen, ya.','Potong gaji, nih.','Kalau gede, aku mau jadi kapal laut.','Aku lagi mikirin nasibmu.']],
 perut:[['…ada makanan?','(perutnya bunyi pelan)'],['Anu… kalau ada sisa, aku mau.','Perutku bunyi. Maaf.'],['Laper… perutku bunyi.','Ada klepon nggak?','Lapaaar.. lama-lama aku makan juga nih sandalnya.'],['Jam segini belum ada makanan?','Laper. Ini darurat.','Menunya itu lagi?'],['Jangan lupa, aku perlu makan.','Mana makananku..']],
 bersih:[['Maaf, aku bau.'],['Aku boleh mandi?'],['Aku kok bau, ya?','Hi! ada lalat nih di sekujur tubuhku.'],['Aku nggak bau. Kamu yang bau.','Airnya angetin dulu.'],['Siapin air. Jangan kepanasan.','Mandiin aku bica kali, mau aku peyuk dg bauku yang acem ini?']],
 senang:[['(nunduk)','…'],['Sepi, ya.','Main bola boleh nggak?'],['Bosen…','Main bola, yuk?','Elus dikit, dong.'],['Hibur aku.','Bosen. Kamu joget dong.'],['Hiburannya cuma segini?','Aku mau pesta.']],
 energi:[['…ngantuk.'],['Aku merem sebentar, ya.'],['Hoaaam… ngantuk.','Mataku tinggal satu watt.'],['Kasurku udah siap?','Jangan berisik, aku mau tidur.'],['Rapatnya besok aja. Aku ngantuk.']],
 sosial:[['Kamu… nggak pergi, kan?'],['Di luar ada siapa aja?','Pengen haha hihi nih sama warga kampung.'],['Pengin ngobrol sama orang.','gas, ke kampung ga si kak?'],['Aku mau ngomel, tapi nggak ada orang.','Pengen main sama Ucup.'],['Wargaku apa kabar, ya?','Aku butuh penonton.']]};
const KATA={};for(const k in KS)Object.defineProperty(KATA,k,{get:()=>k==='biasa'&&S_&&S_.rm==='kolong'&&R()<.5?KKOLONG[sifat()]:KS[k][sifat()]});
// adegan pendek tiap kali sifatnya berubah
async function adeganSifat(k){const N=S_.nama,my=tok,A_=(t,b,o={})=>dialog({ic:'ui:aku',nm:N,p:me,t,b,...o}),C_=(t,b,o={})=>dialog({ic:'ui:rumah',nm:'Di rumah',t,b,...o}),h={jd:'Sifatnya berubah: '+SIFAT[k].n,h:{koin:[0,10,25,50,100][k]}};let j='';me.stop();
 if(k===1){await C_([`${N} udah bisa berdiri lama. Kemarin masih gemeteran.`],[['','Hebat']]);if(tok!==my)return;j=await A_(['Anu… boleh numpang di sini dulu? Aku tidurnya di pojok aja, kok.','Nggak bakal ngerepotin. Janji.'],[['a','Boleh, dong'],['b','Semalam aja, ya']],h)}
 if(k===2){await C_([`Semalam ${N} tidur di pojok. Sekarang udah di tengah ruangan. Kakinya ke mana-mana.`],[['','Lho']]);if(tok!==my)return;j=await A_(['Geser dikit, dong.','Eh. Maksudku… permisi.'],[['a','Ya udah, sini'],['b','Katanya semalam aja']],h)}
 if(k===3){j=await A_(['Aku udah mikir. Mulai sekarang ada aturan baru.','Satu: aku laper, kamu masak. Dua: aku manggil, kamu dateng. Tiga: lihat nomor satu.'],[['a','Siap, bos'],['b','Yang nampung siapa, sih?']],h)}
 if(k===4){await A_(['Kontrak kerjamu aku perpanjang. Selamat, ya.','Gajinya? Kamu boleh ngelus aku. Sehari tiga kali.'],[['','…Makasih, bos']]);if(tok!==my)return;j=await C_([`Dulu ${N} gemeteran di kardus. Sekarang dia yang ngatur jadwal mandimu.`,'Ngeselin. Tapi tiap kamu pulang telat, dia nungguin di depan pintu. Pura-pura lagi lewat.'],[['a','Peluk']],h)}
 if(!S_.jadi)return;beriK(h.h);X.naik();if(tok===my){j==='b'&&k<4?(me.muka(k===3?'marah':'wow',1.6),me.talk(k===1?'…Iya. Semalam aja.':k===2?'Semalam itu kan lama.':'Aku. Hatimu.')):(me.muka('happy',2,{arm:1}),hati(me.x,me.y-160,8));potret()}simpan();hud()}

// ---------- kebutuhan ----------
const tenaga=n=>{S_.st.energi=clamp(S_.st.energi-n,0,100)};
const laju=()=>(S_.st.energi<12?.7:sifat()===0?.66:1)*(sceneName==='desa'&&gr('jalan')?1.35:1);
// kegiatan berat ditolak kalau tenaganya habis
// tenaga kurang boleh dipaksa: peringatan dulu, tekan sekali lagi baru jalan. Kalau sampai nol, dia pingsan
let pks=-99;
function kuat(n){if(S_.st.energi>=n)return true;if(S_.st.energi>.5&&T-pks<25){pks=T;return true}pks=T;X.kalah();me.muka('closed',1.6,{m:'flat'});me.talk(['…nggak kuat.','Maaf, aku capek.','Capek. Tidur dulu, ya.','Nggak. Aku capek. Titik.','Jadwalku tidur. Jangan diganggu.'][sifat()],2.4);toast(`Tenaganya tinggal ${Math.round(S_.st.energi)}, ini butuh ${Math.ceil(n)}. Kalau dipaksa sampai habis, dia pingsan. Tekan lagi kalau tetap mau.`,1);return false}
// perasaan utama saat ini, dipakai di buku Buntel
function rasa(){const s=S_.st,k=sifat(),L_=[['air','Kebelet banget','em:nangis'],['perut','Kelaparan','em:nangis'],['energi','Ngantuk berat','em:ngantuk'],['bersih','Risih, badannya bau','em:ngambek'],['sosial','Kesepian','em:nangis'],['senang','Bosen','em:ngambek']].filter(a=>s[a[0]]<25).sort((a,b)=>s[a[0]]-s[b[0]]);if(L_[0])return L_[0].slice(1);
 const r=NB_.reduce((a,b)=>a+s[b],0)/NB_.length;return r>=75?[['Tenang banget','Seneng, tapi malu ngomongnya','Bahagia','Sombong bahagia','Puas sama pelayananmu'][k],'em:'+(k>2?'pamer':'ketawa')]:r>=50?[['Mulai nyaman','Lumayan betah','Santai','Biasa aja, katanya','Lagi mantau kamu'][k],'em:dadah']:[['Masih lemes','Agak sungkan','Agak bete','Mau ngomel','Nyiapin surat teguran'][k],'em:mikir']}
const SARAN={perut:'Kasih makan di rumah.',energi:'Tidurin di rumah. Makin bagus alasnya, makin banyak tenaganya besok.',bersih:'Mandiin di rumah.',senang:'Elus, main bola, atau joget.',sosial:'Ajak ngobrol warga di kampung, atau main bareng teman.'};

function isiKeadaan(){const k=sifat(),a=SIFAT[k],b=SIFAT[k+1],r=rasa(),rd=NB_.filter(n=>S_.st[n]<35);
 return`<div class="kbr">${ic(r[1])}<span><strong>${r[0]}</strong>${a.t}</span></div>${NB_.map(n=>`<div class="nbb"><span>${ic(NBI[n][2])}${NBI[n][0]}</span><i><u style="width:${S_.st[n]}%;background:${S_.st[n]<25?'#e5324b':NBI[n][1]}"></u></i></div>`).join('')}${rd.length?`<p style="margin-top:12px!important">${rd.map(n=>SARAN[n]).join(' ')}</p>`:''}
 ${kartuS()}<div class="sft"><b>Sifat: ${a.n}</b><div>${SIFAT.map((q,i)=>`<span class="${i<k?'dah':i===k?'kini':''}">${i<=k?q.n:'???'}</span>`).join('')}</div>${b?`<i><u style="width:${(S_.bt-a.b)/(b.b-a.b)*100}%"></u></i><small>Makin dirawat, sifatnya makin berubah. Ke arah mana, lihat sendiri.</small>`:'<small>Sudah mentok. Nggak ada yang bisa lebih bos dari ini.</small>'}</div><p class="wkt" style="margin-top:14px!important">Hari ke-${S_.hg} serumah.${sakit()?' Lagi sakit.':''}</p>`}
document.head.insertAdjacentHTML('beforeend',`<style>.nbb{display:grid;grid-template-columns:118px 1fr;gap:10px;align-items:center;margin-bottom:8px;font-weight:800}.nbb span{display:flex;align-items:center;gap:6px}.nbb canvas{width:30px;height:30px}.nbb i,.sft i{display:block;height:16px;border-radius:9px;background:#f3dbe0;overflow:hidden}.nbb u,.sft u{display:block;height:100%;border-radius:9px}
.sft{background:var(--kunyit);border-radius:18px;padding:14px;margin-top:14px;display:grid;gap:8px}.sft>b{font:400 23px/1.1 "Cherry Bomb One",sans-serif}.sft>div{display:flex;gap:6px;flex-wrap:wrap}.sft span{padding:4px 10px;border-radius:10px;background:rgba(255,255,255,.45);font-weight:800;font-size:14px}.sft .dah{opacity:.6}.sft .kini{background:var(--talas);color:#fff}.sft i{background:rgba(75,33,54,.22);height:12px}.sft u{background:var(--talas)}.sft small{font-size:14px}
</style>`);

// ---------- tidur ----------
let TDR=null;
const MIMPI=[['Mimpi: jadi presiden klepon.','fd:klepon'],['Mimpi: dikejar ayam. Ayamnya naik motor.','ui:halaman'],['Mimpi: menang lomba tidur. Juara dua.','ui:krupuk'],['Mimpi: hujan bakso.','fd:bakso'],['Mimpi: kamu jadi kecil, dia yang gede.','ui:aku'],['Mimpi: Mbah Lele minta maaf.','ui:pancing'],['Mimpi: punya kursi lebih tinggi dari Bu RT.','it:kursi'],['Mimpi: bisa terbang, tapi males.','em:terbang'],['Mimpi: ada pisang goreng yang nggak habis-habis.','fd:pisang'],['Mimpi: rapat sama nyamuk.','ui:ngobrol']];
const MIMPI0=[['Mimpi: hujan. Terus ada payung.','ui:hujan'],['Mimpi: klepon.','fd:klepon'],['Dia ngigau: “…jangan pergi.”','ui:senang']];
function alasTidur(){const a=alasT();if(S_.rm==='kolong')a.q*=.7;return a}
function alasT(){const k=sifat(),L_=S_.items,kd=L_.find(i=>i.k==='petik'),ks=L_.find(i=>ITEM[i.k].use==='tidur'),sf=L_.find(i=>/sofa|balebale/.test(i.k)),tk=L_.find(i=>i.k==='tikar'||i.k==='karpet');
 if(kd&&(k<2||!ks&&!sf&&!tk))return{it:kd,q:1.5,n:'di kardusnya'};if(kd&&ks&&R()<.34)return{it:kd,q:2.3,n:'di kardus',lucu:1};
 if(!ks&&!sf&&!tk)return{q:1.5,n:'di lantai'};if(ks)return{it:ks,q:2.7,n:'di kasur'};if(sf)return{it:sf,q:2.1,n:'di '+ITEM[sf.k].n.toLowerCase()};return{it:tk,q:1.8,n:'di '+ITEM[tk.k].n.toLowerCase()}}
function trayTidur(){tray(TDR&&TDR.mlm?`<div class="jdl"><b>Selamat tidur</b><span id="tdre">Sampai besok pagi.</span></div>`:`<div class="jdl"><b>Tidur siang</b><span id="tdre"></span></div><div class="baris" style="justify-content:safe center"><button class="kue utama" id="bgn" style="min-width:150px">Bangunin</button></div>`);const e=$('#bgn');if(e)e.onclick=()=>{audio();bangun()};$('#tray .tutup').hidden=true}
// mau tidur siang sebentar, atau langsung sampai besok?
const NAPT=5; // detik nyata untuk tidur siang
function pilihTidur(){if(sceneName!=='home'||mode==='rt'||mode==='tidur'||DLG||tamu)return;if(S_.tod>=20)return tidur(0,1);const a=alasT(),nm=a.it?ITEM[a.it.k].n.toLowerCase():'lantai',np=S_.hri.nap||S_.tod>17.5||S_.st.energi>=80;
 lembar('Tidur',null,()=>`<div class="kbr">${ic('ui:tidur')}<span><strong>Tidurnya di ${nm}</strong>${sakit()?'Lagi sakit, jadi besok pagi tenaganya cuma sampai 55.':'Tidur sampai pagi bikin tenaganya penuh lagi.'} Tidur siang nambah sedikit, makin empuk alasnya makin banyak.</span></div><p>${S_.tod<18?`Sekarang baru jam ${jamT()}. Kalau tidur sampai pagi, sisa hari ini kelewat.`:'Jangan lewat tengah malam, nanti dia ketiduran di mana saja dan tenaganya nggak penuh.'}</p><div class="aksi dua"><button class="kue" data-a="tdr|siang" ${np?'disabled':''}>${S_.hri.nap?'Sudah tidur siang':'Tidur siang 2 jam'}</button><button class="kue utama" data-a="tdr|malam">Tidur sampai pagi</button></div>`)}
AKSI.tdr=k=>{tutup.f=null;tutup();tidur(0,k==='malam')};
async function tidur(auto,mlm){if(sceneName!=='home'||mode==='rt'||mode==='tidur'||DLG||tamu)return;if(!auto&&mlm&&sebelumTidur(()=>tidur(0,1)))return;if(mode)Hm.batal();if(!mlm&&S_.hri.nap)return;
 const my=tok;mode='tidur';me.stop();const a=auto?{q:1.3,n:'di lantai'}:alasTidur();TDR={...a,e0:S_.st.energi,t:-9,m:null,mt:mlm?.9:rnd(1.4,2),mlm:mlm?1:0,t0:S_.tod,lm:3.4};if(!mlm)S_.hri.nap=1;trayTidur();
 if(a.it){const i=a.it,I=ITEM[i.k],kd=i.k==='petik';const ok=await me.walk(i.x+(kd?-8:0),i.y+(kd?24:I.z?0:16),300);if(tok!==my||mode!=='tidur'||!ok||!TDR)return;
  if(kd){me.x=i.x;me.y=i.y;me.jump(520);me.bz=13;X.lompat();me.land=()=>{i.gy=.3;X.pop();me.land=null}}else if(I.seat){me.y=i.y+1;me.jump(560);me.bz=I.seat;X.lompat();me.land=()=>{i.gy=.3;X.pop();me.land=null}}}
 if(a.lucu)toast('Kasur dibeliin mahal-mahal, tidurnya tetap di kardus.');else if(auto)me.talk('Bentar… lima menit…',1.4);await jeda(auto?1.2:.9);if(tok!==my||mode!=='tidur'||!TDR)return;TDR.t=0;nada(420*me.pitch,.7,'sine',.14,-230)}
function tidurStep(dt){if(!TDR||mode!=='tidur'||RKH)return;if(TDR.t<0)return;const d=TDR;d.t+=dt;me.eye='closed';me.et=.3;me.sq=.03+sin(d.t*1.9)*.03;if(!d.it||!ITEM[d.it.k].seat&&d.it.k!=='petik'){me.rot=lerp(me.rot,1.38,1-Math.pow(.02,dt))}
 if(d.mlm){S_.tod=Math.min(23.9,S_.tod+dt*Math.max(1.4,(23.9-d.t0)/2.4));if(d.t>d.lm){mode='tidur';return tutupHari(d.tb||0)}}else{const u=Math.min(dt,NAPT-d.t+dt)/NAPT;S_.tod=Math.min(23.9,S_.tod+JAM.nap*u);kebutuhanJam(JAM.nap*u,1);S_.st.energi=Math.min(sakit()?55:100,S_.st.energi+u*(d.q*11+Math.max(0,tidurS())))}
 d.mt-=dt;if(d.mt<0){d.m=d.m?null:pick(sifat()?MIMPI:MIMPI0);d.mt=d.m?3:9;if(d.m)nada(rnd(700,900),.3,'sine',.07,160)}
 const e=$('#tdre');if(!d.mlm&&e&&(d.et=(d.et||0)-dt)<0){d.et=.3;e.textContent=`Jam ${jamT()}, tenaga ${Math.round(S_.st.energi)}`;hud();hudWaktu()}if(!d.mlm&&d.t>=NAPT)bangun(1)}
function bangun(sendiri){const d=TDR;if(d&&d.mlm&&!RKH)S_.tod=d.t0;TDR=null;if(mode==='tidur')mode=null;me.rot=0;me.eye='open';me.et=0;me.sq=0;if(me.bz){me.bz=0;me.vz=260;me.z=Math.max(me.z,20)}if(d&&d.it&&d.it.k==='petik')me.y=d.it.y+40;tray();if(!d)return;const n=S_.st.energi-d.e0,k=sifat();
 if(d.mlm)return void simpan();if(d.t<0){S_.hri.nap=0;simpan();return}if(sendiri){betah(1);xp(2);naik('senang',4)}
 if(sendiri){me.muka('happy',1.8,{arm:1});X.menang();me.talk(['…makasih.','Tidurku nyenyak. Makasih.','Seger! Lanjut ngapain?','Aku bangun. Mana cemilan?','Rapatnya boleh dilanjut.'][k],2.4)}
 else if(d.t<NAPT*.7){naik('senang',-4);me.muka(k>1?'marah':'closed',1.8,{m:'flat'});me.talk(['Maaf, aku ketiduran…','Eh, iya, iya. Aku bangun.','Lima menit lagiii…','APAAN SIH.','Siapa yang ngizinin kamu bangunin aku?'][k],2.6)}else me.talk(['…iya?','Udah, udah bangun.','Hoaaam.','Kenapa? Penting nggak?','Hush Hush Hush, apa sih kamu ganggu aja deh.'][k]);simpan()}
function gambarTidur(c){const d=TDR;if(!d||d.t<0)return;const u=Math.min(1,d.t*.8);c.save();c.globalAlpha=.42*u;F(c,rr(cam.x-10,H-VH-10,VW+20,VH+20),'#1d1440');c.globalAlpha=1;const bx=me.x+(me.rot?-70:20),by=me.y-me.z-(me.rot?70:150)*me.s;c.fillStyle='#fff8ee';c.strokeStyle='#4b2136';c.lineWidth=6;c.lineJoin='round';for(let i=0;i<3;i++){const q=(d.t*.42+i*.33)%1;c.globalAlpha=(1-q)*u;c.font=`400 ${20+q*22}px "Cherry Bomb One",sans-serif`;c.strokeText('Z',bx+20+q*44+sin(q*6)*6,by-q*84);c.fillText('Z',bx+20+q*44+sin(q*6)*6,by-q*84)}c.globalAlpha=1;
 if(d.m){const z=Math.min(1,(d.mz=(d.mz||0)+.06)),X_=clamp(me.x-90,cam.x+150,cam.x+VW-150),Y_=Math.max(H-VH+270,by-170);c.save();F(c,el(lerp(me.x,X_,.35),lerp(by,Y_+56,.35),7),'#fffdf6');F(c,el(lerp(me.x,X_,.62),lerp(by,Y_+56,.62),11),'#fffdf6');c.translate(X_,Y_);c.scale(z,z);awanK(c,0,0,86,'#fffdf6');c.save();c.translate(0,-22);c.rotate(sin(T*2)*.08);ikon(c,d.m[1],64);c.restore();c.fillStyle='#4b2136';c.font='800 17px Fredoka,sans-serif';c.textAlign='center';const w=d.m[0].split(' '),L_=[''];for(const a of w){if(c.measureText(L_[L_.length-1]+a).width>150)L_.push('');L_[L_.length-1]+=a+' '}L_.forEach((t,i)=>c.fillText(t.trim(),0,28+i*20));c.restore()}else d.mz=0;c.restore()}

// ---------- titah ----------
// Dari permintaan sungkan sampai perintah. Dituruti dapat hadiah, dicuekin dia bikin ulah
let TH=null,thT=55,olT=150;
const JJN=['klepon','pisang','cilok','nasi','doger','bakso'];
const TITAH=[
 {k:'makan',w:4,f:()=>{const L_=Object.keys(FOOD).filter(k=>S_.food[k]>0&&!FOOD[k].obat),x=L_.length&&R()<.6?pick(L_):pick(JJN);return{ev:'makan:'+x,ic:'fd:'+x,t:[`Kalau boleh… aku pengin ${FOOD[x].n.toLowerCase()}.`,`Pengin ${FOOD[x].n.toLowerCase()}. Sekarang, ya?`,`${FOOD[x].n}. Dua menit lagi udah di depanku.`],c:`Kasih makan ${FOOD[x].n.toLowerCase()}. Bisa dibeli di Toko.`}},bila:()=>S_.st.perut<88},
 {k:'elus',w:3,ev:'elus',ic:'ui:senang',t:['Anu… boleh dielus?','Elus. Yang lama.','Punggungku nggak bisa ngelus sendiri. tolong elusin bisa kali, jangan diliatin aja.'],c:'Usap badannya bolak-balik.'},
 {k:'main',w:2,ev:'main',ic:'ui:bola',t:['Boleh main bola?','Main bola, yuk!','Bola. Bola. Bola. Ayo main bolaaaa...'],c:'Main timang bola sekali.',bila:()=>sceneName==='home'&&S_.st.energi>25},
 {k:'emot',w:2,ev:'emot',ic:'ui:emot',t:['Boleh joget dikit?','Joget, yuk!','Putar musik. Aku mau joget.'],c:'Pakai emot apa saja.'},
 {k:'jalan',w:2,ev:'ke:desa',ic:'ui:kampung',t:['Boleh lihat keluar?','Jalan-jalan ke kampung, yuk.','Aku mau inspeksi kampung.'],c:'Ajak ke Kampung.',bila:()=>sceneName!=='desa'},
 {k:'pakai',w:2,ev:'pakai',ic:'it:kursi',t:['Itu boleh dicoba?','Mau nyobain yang itu!','Siapin singgasanaku.'],c:'Ketuk salah satu perabot di rumah.',bila:()=>sceneName==='home'&&S_.items.length>1},
 {k:'ngobrol',w:3,ev:'ngobrol',ic:'ui:ngobrol',t:['Boleh kenalan sama mereka?','Gosip, yuk.','Cari orang. Aku mau ngomel.'],c:'Ketuk salah satu warga.',bila:()=>sceneName==='desa'},
 {k:'gali',w:2,ev:'gali',ic:'ui:halaman',t:['Di situ kayaknya ada sesuatu.','Gali situ!','Gali. Instingku nggak pernah salah. Kalo salah, yaa maap.'],c:'Ketuk rumput di Halaman.',bila:()=>sceneName==='yard'&&S_.gali>=1}];
function titahBaru(k){const s=sifat(),L_=TITAH.filter(a=>k?a.k===k:!a.bila||a.bila());if(!L_.length)return;let n=R()*L_.reduce((a,b)=>a+b.w,0),a=L_[0];for(const q of L_){if((n-=q.w)<0){a=q;break}}const d=a.f?{...a,...a.f()}:a,lm=[0,95,85,75,75][s]||95;TH={...d,sisa:lm,lm,s:s<2?0:s<3?1:2};if(d.ev==='emot')emoT=-99;me.stop();me.dir=R()<.5?1:-1;me.talk(d.t[TH.s],3.6);X.ting();if(!S_.tau0){S_.tau0=1;jeda(1).then(()=>toast('Dia minta sesuatu! Ketuk balonnya buat lihat.'))}}
function titahEmit(ev){if(!TH||TH.ev!==ev)return;const h=TH,s=sifat();TH=null;thT=rnd(120,220);const n=s>2?2:1;jeda(.7).then(()=>{koin(n,me.x,me.y-190);hati(me.x,me.y-170,5);me.muka('happy',1.8,{arm:s>2?0:1});me.talk(['…makasih.','Makasih, ya. Makasih banget.','Yeay! Makasih!',pick(['Lumayan.','Nah, gitu dong.','Lain kali lebih cepet.']),pick(['Bagus. Kamu nggak jadi dipecat.','Kinerjamu naik satu poin.','Pertahankan.'])][s],2.4)});naik('senang',8);xp(3);betah(2);emit('titah')}
function titahGagal(){TH=null;thT=rnd(80,140);const s=sifat();naik('senang',-5);if(s<2){me.talk('Nggak jadi, kok. Nggak apa-apa.',2.6);me.muka('open',2,{m:'sad'});return}emot(me,'ngambek');jeda(2.7).then(()=>{if(sceneName!=='home'||mode)return me.talk('no no yaa..');const r=R(),L_=S_.items.filter(i=>!ITEM[i.k].z&&i.k!=='petik');if(r<.5&&S_.smp.length<8)pup(1);else if(L_.length){const i=pick(L_);me.walk(clamp(i.x+(me.x<i.x?-70:70),110,Hm.W-110),i.y+10,360).then(ok=>{if(!ok)return;me.dir=i.x>me.x?1:-1;me.sv+=4;i.x+=me.dir*46;batas(i);i.gy=.6;X.jatuh();debu(i.x,i.y,8);me.talk(pick(['Ups.','Kesenggol.','Itu ngalangin jalanku.']),2.2)})}else me.talk('Hmph.')})}
// pup di lantai: kadang karena kekenyangan, kadang karena ngambek
SMP.eek={n:'kenang-kenangan',g:c=>{S(c,el(0,-9,25,11),'#8a5a34',4);S(c,el(0,-24,18,10),'#8a5a34',4);S(c,P('M-10,-30C-10,-40 2,-38 4,-48C14,-42 14,-30 8,-28Z'),'#8a5a34',4);F(c,el(-6,-14,3.4,4.6),'#fff');F(c,el(7,-14,3.4,4.6),'#fff');F(c,el(-6,-13,1.8,2.6),INK);F(c,el(7,-13,1.8,2.6),INK);for(const s of[-1,1]){c.globalAlpha=.5+.3*sin(T*3+s);L(c,P(`M${s*24},-34q6,-8 0,-16t0,-14`),'#9fbf5a',3)}c.globalAlpha=1}};
async function pup(ulah){const my=tok;me.stop();me.eye='kencang';me.et=1.3;me.sq=.1;await jeda(1.1);if(tok!==my||sceneName!=='home'||mode)return;S_.smp.push({k:'eek',x:clamp(me.x-me.dir*30,90,Hm.W-90)|0,y:clamp(me.y+6,660,790)|0});nada(120,.4,'sawtooth',.16,-55);desis(.3,.12,300);me.sv-=5;await jeda(.5);if(tok!==my)return;me.dir*=-1;me.muka(sifat()<2?'closed':'open',2.2,{m:'flat'});me.talk(sifat()<2?'Maaf! Maaf, maaf.':ulah?'Itu balasannya.':pick(['Bukan aku.','Dari tadi emang ada di situ.','aku abis buang air di situ, tolong kamu bersihin yaa..']),2.6);simpan()}
// oleh-oleh: kayak kucing bawa tikus, tapi niatnya baik
async function oleh2(){const my=tok;me.stop();await me.walk(Hm.W-(Hm.rl?150:130),668,360);if(tok!==my||mode)return;me.talk('Tunggu.',1);await jeda(1.4);if(tok!==my||mode)return;const r=R();let ic_,t,f;if(r<.5){const n=3+(R()*6|0);ic_='ui:koin';t=`Nemu ${n} koin. Jangan tanya di mana.`;f=()=>koin(n,me.x,me.y-180)}else if(r<.85){const k=pick(JJN);ic_='fd:'+k;t=`${FOOD[k].n}. Baru aku gigit dikit.`;f=()=>{S_.food[k]=(S_.food[k]||0)+1}}else{ic_='tm:sandal';t='Sandal. Sebelah. Buat kamu.';f=()=>{S_.album.sandal=(S_.album.sandal||0)+1;koin(4,me.x,me.y-180)}}
 me.hold=ic_;me.muka('happy',2.6,{arm:1});X.menang();me.talk('Nih.',1.1);await jeda(1.3);if(tok!==my){me.hold=null;return}me.talk(t,2.4);f();hati(me.x,me.y-150,4);await jeda(2.6);me.hold=null;if(tok!==my)return;me.dir*=-1;me.talk(sifat()>2?'Nggak usah terharu.':'Buat kamu. Beneran.',2);simpan()}
const santai_=()=>!mode&&!DLG&&!tirai&&!TUT&&!tamu&&$('#lapis').hidden&&['home','desa','yard'].includes(sceneName);
function sifatStep(dt){if(!S_.jadi)return;nganga();me.gd=lerp(me.gd||1,gemuk(),1-Math.pow(.3,dt));me.mt=(S_.st.energi<12||sakit()||S_.tod>=jamNgt()||sifat()===0)&&S_.d.m!=='lentik'?'ngantuk':null;
 tidurStep(dt);cekImpian(dt);if(!santai_())return;
 if(naikSf&&sceneName==='home'&&!me.makan&&!me.em&&!me.path&&!me.say){const k=naikSf;naikSf=0;adeganSifat(k);return}
 if(me.ex&&!me.em&&sifat()<2)me.ex=0;
 if(sehatStep())return;
 if(airStep())return;
 if(TH){TH.sisa-=dt;if(TH.sisa<=0)titahGagal();return}
 if(me.path||me.makan||me.say||me.em)return;thT-=dt;if(thT<0&&(sifat()>0)){thT=rnd(120,220);titahBaru();return}
 if(sifat()>1&&sceneName==='home'){olT-=dt;if(olT<0){olT=rnd(260,480);oleh2()}}}
// balon permintaan di samping kepala, dengan lingkaran waktu
const letakTH=()=>[clamp(me.x+me.dir*96,cam.x+52,cam.x+VW-52),Math.max(H-VH+230,me.y-me.z-212*me.s)];
function gambarTitah(c){if(!TH||DLG||mode==='lomba'||mode==='tidur'||me.say||!['home','desa','yard'].includes(sceneName))return;const[x,y]=letakTH(),u=TH.sisa/TH.lm,g_=u<.25?1+.08*sin(T*14):1+.03*sin(T*4);c.save();c.translate(x,y);c.scale(g_,g_);F(c,el(-me.dir*40,40,8),'#fffdf6');F(c,el(0,0,43),'rgba(75,33,54,.25)');F(c,el(0,-3,41),'#fffdf6');L(c,P(arkP(0,-3,37,u)),u<.25?'#e5324b':'#ffbf2e',7);ikon(c,TH.ic,46);c.restore()}
const arkP=(x,y,r,u)=>{const a=-PI/2,b=a+TAU*clamp(u,.001,.999);return`M${x+cos(a)*r},${y+sin(a)*r}A${r},${r} 0 ${u>.5?1:0} 1 ${x+cos(b)*r},${y+sin(b)*r}`};
const kenaTitah=(x,y)=>{if(!TH||me.say||mode&&mode!=='makan')return false;const[a,b]=letakTH();return Math.hypot(x-a,y-b)<50+JARI*.4};
