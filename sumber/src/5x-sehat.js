// ===================================================================
// SEHAT: pingsan, sakit, puskesmas, kartu sehat, dan WC umum.
// Pingsan (tenaga sampai habis) bangunnya jam 11. Perut atau badan yang dibiarkan sampai nol bikin sakit dan butuh obat.
// Tiga hari berturut-turut = dirawat tiga hari. Kartu Sehat bikin semuanya gratis.
// S_.sht = {p hari pingsan berturut, pd hari terakhir pingsan, k hari sakit berturut, kd hari terakhirnya, sk lagi sakit apa,
//           ks kartu aktif sampai hari, mu kartu mulai hari, on diperpanjang otomatis, th tagihan, td tempo tagihan, rw kali dirawat, bau}
// ===================================================================
NPCD.bidan={n:'Bu Bidan Wati',d:{w:'santan',t:'kucing',e:'pompom',c:'polos',m:'lentik',wg:1,bd:[.96,1.04]},wear:{head:'suster',body:'putih'},s:1,pitch:1.15};
BAJU.suster={n:'Topi bidan',s:'head',g:c=>{c.translate(0,-158);S(c,P('M-40,10C-44,-20 -30,-34 0,-34C30,-34 44,-20 40,10Q0,-2 -40,10Z'),'#fffdf8',5);F(c,rr(-4,-26,8,22,2),'#35a06b');F(c,rr(-11,-19,22,8,2),'#35a06b')}};
BAJU.putih={n:'Seragam putih',s:'body',g:c=>{c.save();c.clip(BODY);S(c,P('M-90,-86Q0,-62 90,-86V10H-90Z'),'#fbfdfb',8);for(const y of[-52,-36,-20])F(c,el(0,y,3.4),'#9fc7b2');S(c,rr(20,-50,26,20,3),'#fff',2);F(c,rr(30,-46,6,12,1),'#35a06b');F(c,rr(27,-43,12,6,1),'#35a06b');c.restore();S(c,P('M-34,-76Q0,-60 34,-76L20,-62Q0,-54 -20,-62Z'),'#cfe9da',3)}};
const palangH=(c,x,y,r,k='#35a06b')=>{F(c,rr(x-r*.34,y-r,r*.68,r*2,r*.16),k);F(c,rr(x-r,y-r*.34,r*2,r*.68,r*.16),k)};
UI.pusk=c=>{S(c,P('M-38,-8L0,-38L38,-8V34H-38Z'),'#fffdf8',6);S(c,P('M-44,-6L0,-42L44,-6L36,2L0,-28L-36,2Z'),'#35a06b',4);palangH(c,0,8,15)};
UI.kartus=c=>{c.rotate(-.1);S(c,rr(-40,-27,80,54,8),'#35a06b',6);F(c,rr(-40,-14,80,9),'#2a8156');palangH(c,-22,10,10,'#fff');for(const[y,w]of[[4,34],[13,24]])F(c,rr(-4,y,w,5,2.5),'#cfeedd')};
UI.pingsan=c=>{S(c,el(0,6,34,30),'#ffd98a',6);for(const s of[-1,1])L(c,P(`M${s*13-6},-6l12,12M${s*13+6},-6l-12,12`),INK,4.5);L(c,P('M-9,22Q0,14 9,22'),INK,4);for(const[a,x,y]of[[0,-22,-32],[1,2,-40],[2,26,-30]])F(c,bintang5(8,x,y),'#ffb52e')};
UI.bau=c=>{for(const x of[-22,0,22])L(c,P(`M${x},32q-14,-14 0,-28t0,-30`),'#8fae4a',7);F(c,el(-30,-20,4),INK);F(c,el(30,-8,4),INK)};
FOOD.obatpkm={n:'Obat puskesmas',p:0,ny:0,en:0,obat:2,g:c=>{S(c,rr(-24,-22,48,60,8),'#8a4a1c',6);S(c,rr(-18,-40,36,18,4),'#fffdf8',4);S(c,rr(-24,-6,48,32,2),'#fffdf8',3);palangH(c,0,10,11);F(c,rr(-18,-18,5,50,2),'rgba(255,255,255,.35)')}};
const shtBaru=()=>({p:0,pd:0,k:0,kd:0,sk:'',ks:0,mu:0,on:0,th:0,td:0,rw:0,bau:0});
function bersihSht(s,bl){const o=shtBaru();if(!s||typeof s!=='object')return o;for(const k of['pd','kd','ks','mu','td'])o[k]=bl(s[k],0,0,1e6);o.p=bl(s.p,0,0,2);o.k=bl(s.k,0,0,2);o.rw=bl(s.rw,0,0,1e5);o.th=bl(s.th,0,0,1e7);o.on=s.on?1:0;o.bau=s.bau?1:0;o.sk=s.sk==='perut'||s.sk==='bersih'?s.sk:'';return o}
const SHT={kartu:30,wc:2,bangun:11,rawat:3,tempo:3,bunga:.02,naik:20};
const kartuOn=()=>S_.sht.ks>=S_.hg&&S_.sht.mu<=S_.hg;
const biayaRw=berat=>Math.round((berat?160+S_.lv*62:80+S_.lv*30)/5)*5,hargaOb=()=>kartuOn()?0:(18+S_.lv*2)*3;
const NSK={perut:['Sakit perut','Kelamaan nggak makan.'],bersih:['Gatal-gatal','Kelamaan nggak mandi.']};
// uangnya kurang: seluruhnya masuk tagihan, tidak ada yang diambil dulu
function tagih(n){const q=S_.sht;if(kartuOn())return'gratis';if(uangL()>=n){const a=Math.min(S_.koin,n);S_.koin-=a;S_.bank-=n-a;return'bayar'}q.th+=n;q.td=S_.hg+SHT.tempo-1;return'utang'}
const telatSht=()=>S_.sht.th>0&&S_.hg>S_.sht.td;
// tiap malam: kartu diperpanjang, tagihan yang telat naik 2%
function malamSehat(){const q=S_.sht;if(q.ks&&q.ks<S_.hg){if(q.on&&uangL()>=SHT.kartu){const a=Math.min(S_.koin,SHT.kartu);S_.koin-=a;S_.bank-=SHT.kartu-a;q.ks=S_.hg+6;KBM.push(['ui:kartus',`Kartu Sehat diperpanjang seminggu, ${SHT.kartu} koin.`])}else{q.ks=0;KBM.push(['ui:kartus',q.on?'Uangnya nggak cukup buat perpanjang Kartu Sehat. Kartunya mati.':'Kartu Sehatmu sudah habis masanya.']);q.on=0}}
 if(telatSht()){const d=Math.max(1,Math.ceil(q.th*SHT.bunga));q.th+=d;KBM.push(['ui:pusk',`Tagihan puskesmas telat, naik 2% jadi ${rb(q.th)} koin.`])}}
// ---------- pingsan ----------
function pingsan(){if(RKH||tirai||mode)return;const q=S_.sht,my=tok;q.p=q.pd===S_.hg-1?q.p+1:q.pd===S_.hg?q.p:1;q.pd=S_.hg;const rw=q.p>=3;if(SOSP)tutupSosial();mode='tidur';tray();$('#dock').hidden=true;me.stop();me.em&&akhirEmot(me);TH=null;me.muka('dizzy',3,{m:'sad'});me.talk(pick(['Kok… muter…','Lampunya… siapa… matiin…','Aku… rebahan… bentar…']),1.3);X.kalah();
 for(let i=0;i<5;i++)par({x:me.x+rnd(-60,60),y:me.y-190,vy:-20,l:1.4,k:'bintang',c:'#ffd23f',r:12});
 jeda(1.2).then(()=>{if(tok!==my)return;X.jatuh();debu(me.x,me.y,8);TDR={q:1.1,t:0,t0:S_.tod,n:'',mt:9,e0:0,mlm:1,tb:rw?4:3,lm:2.6}})}
// ---------- kelaparan dan kotor sampai nol ----------
function jatuhLapar(k){const q=S_.sht,my=tok;if(q.kd!==S_.hg)q.k=q.kd===S_.hg-1?q.k+1:1;q.kd=S_.hg;me.muka('nangis',3,{m:'sad'});X.kalah();catatH('ui:pusk',NSK[k][0]+'. '+NSK[k][1]);
 if(q.k>=3){me.talk('Aduh… aduh… aduh…',1.6);mode='tidur';tray();$('#dock').hidden=true;TH=null;jeda(1.4).then(()=>{if(tok!==my)return;TDR={q:1.1,t:0,t0:S_.tod,n:'',mt:9,e0:0,mlm:1,tb:5,lm:2.6}});return}
 q.sk=k;S_.st[k]=Math.max(S_.st[k],4);simpan();
 dialog({ic:'ui:aku',nm:S_.nama,p:me,t:[k==='perut'?'Perutku… sakit banget. Kosong dari kemarin.':'Gatal. Semuanya gatal. Aku kapan terakhir mandi?',`${NSK[k][0]}. Harus minum obat dari puskesmas dulu. Selama sakit, tenaganya mentok di 55.`,...(q.k===2?['Ini sudah dua hari berturut-turut. Sekali lagi, dia langsung dirawat tiga hari.']:[])],b:[['ke','Ke puskesmas'],['','Nanti dulu']]}).then(j=>{if(j==='ke')AKSI.kepusk()})}
AKSI.kepusk=()=>{tutup.f=null;tutup();if(mode&&scene.batal)scene.batal();sceneName==='desa'?jalanKe('pusk'):pergi('desa','pusk')};
let shtW={};
function sehatStep(){const s=S_.st,q=S_.sht;if(me.path||me.makan||me.em||mode)return false;if(s.energi<=.01){pingsan();return true}
 for(const k of['perut','bersih']){if(s[k]<=0&&q.kd!==S_.hg){jatuhLapar(k);return true}
  const w=k+S_.hg;if(s[k]>0&&s[k]<9&&!shtW[w]&&!q.sk){shtW={[w]:1,...(Object.keys(shtW).length<9?shtW:{})};X.ting();toast(k==='perut'?'Perutnya hampir kosong. Kalau sampai habis, dia sakit.':'Badannya kotor banget. Kalau dibiarkan sampai habis, dia sakit.',1)}}
 return false}
// obatnya diminum lewat tombol Makan, seperti makanan lain
function minumObat(){const q=S_.sht,k=q.sk;q.sk='';S_.skt=0;naik('energi',SHT.naik);for(const n of['perut','bersih'])if(n===k||S_.st[n]<20)naik(n,SHT.naik);me.muka('happy',2,{arm:1});me.talk(pick(['Pahit! Tapi enakan.','Rasanya kayak pensil.','Sembuh. Mana hadiahnya?']),2.2);toast(k?`Sembuh! ${NBI[k][0]} dan energi naik ${SHT.naik}%.`:`Badannya enakan. Energi naik ${SHT.naik}%.`,1);X.naik();simpan()}
// yang bau ditolak di mana-mana sampai mandi
function wangi(diam){if(!S_.sht.bau)return true;if(!diam){X.kalah();me.muka('open',1.8,{m:'sad'});toast('Badannya masih pesing. Mandi dulu di rumah, ya.',1)}return false}
// ---------- ringkasan malam ----------
const kabarSht=r=>r.tb===3?[['ui:pingsan',`Pingsan kehabisan tenaga${r.hp>1?`, ${r.hp} hari berturut-turut`:''}. Baru sadar jam 11 siang.${r.hp>1?' Sekali lagi besok, dia dirawat di puskesmas.':''}`]]:r.tb>3?[['ui:pusk',r.tb===4?'Tiga hari berturut-turut pingsan. Wak Kosim gotong dia ke puskesmas, dirawat tiga hari.':'Tiga hari berturut-turut sakit karena nggak dirawat. Langsung dirawat tiga hari di puskesmas.'],[r.by==='gratis'?'ui:kartus':'ui:koin',r.by==='gratis'?'Biaya rawatnya gratis, ditanggung Kartu Sehat.':r.by==='bayar'?`Biaya rawatnya ${rb(r.bn)} koin, sudah dibayar.`:`Biaya rawatnya ${rb(r.bn)} koin. Uangnya nggak cukup, jadi masuk tagihan. Lewat ${SHT.tempo} hari, naik 2% tiap hari.`]]:[];
// ---------- puskesmas ----------
const titikS=(n,t)=>`<li><span>${t}</span><b class="ttk" role="img" aria-label="${n} dari 3 hari">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</b></li>`;
function bukaPusk(){if(!cekBuka('pusk'))return;lembar('Puskesmas',null,isiPusk,null,()=>`${ic('np:bidan')}<div><h2>Puskesmas</h2><span class="lv">Bu Bidan Wati, galak tapi sayang</span></div>`)}
function isiPusk(){const q=S_.sht,kt=kartuOn(),pn=q.pd>=S_.hg-1?q.p:0,sn=q.kd>=S_.hg-1?q.k:0,h=hargaOb(),pk=q.ks>=S_.hg;
 return`<div class="kbr">${ic(sakit()?'em:nangis':'ui:hati')}<span><strong>${q.sk?NSK[q.sk][0]:sakit()?'Masuk angin':'Sehat'}</strong>${q.sk?NSK[q.sk][1]+' Minum obat dulu, baru boleh lari-lari.':sakit()?'Minum obat atau jamu, terus tidur.':'Nggak ada yang perlu disuntik hari ini.'}</span></div>
 ${bariK('fd:obatpkm',`Obat puskesmas${S_.food.obatpkm?', punya '+S_.food.obatpkm:''}`,`Sembuh, dan energinya naik ${SHT.naik}%. Diminum lewat tombol Makan.`,`<button class="kue${h&&uangL()<h?' krg':''}" data-a="pusk|obat">${h?`${ic('ui:koin')}${h}`:'Gratis'}</button>`)}
 <div class="ksh${pk?' on':''}">${ic('ui:kartus')}<span><b>Kartu Sehat</b>${pk?`${kt?'Aktif':'Mulai aktif besok'}, sampai ${q.ks-S_.hg<1?'malam ini':q.ks-S_.hg+' hari lagi'}. ${q.on?'Diperpanjang otomatis.':'Nggak diperpanjang.'}`:'Obat dan rawat inap jadi gratis. Dipotong tiap minggu, bisa berhenti kapan saja. Aktifnya mulai besok.'}</span>${pk?`<button class="kue" data-a="pusk|oto">${q.on?'Berhenti':'Perpanjang'}</button>`:`<button class="kue utama" data-a="pusk|kartu">${ic('ui:koin')}${SHT.kartu}<small>seminggu</small></button>`}</div>
 ${q.th?`<div class="utg">${ic('ui:pusk')}<span>Tagihan puskesmas<strong>${rb(q.th)}</strong>${telatSht()?'Sudah telat. Naik 2% tiap hari, dan upahmu dipotong seperempat buat nyicil.':`Lunasi dalam ${q.td-S_.hg+1} hari, sebelum naik 2% tiap hari.`}</span></div><div class="aksi dua">${q.th>40?`<button class="kue" data-a="pusk|cicil" ${uangL()<Math.ceil(q.th/4)?'disabled':''}>Cicil ${rb(Math.ceil(q.th/4))}</button>`:''}<button class="kue utama" data-a="pusk|lunas" ${uangL()<q.th?'disabled':''}>Lunasin ${rb(q.th)}</button></div>`:''}
 ${judulK('Catatan Bu Bidan')}<ul class="rinci ctb">${titikS(pn,'Pingsan berturut-turut')}${titikS(sn,'Lupa makan atau mandi')}</ul><p>Tiga hari berturut-turut, langsung dirawat tiga hari. Biayanya ${rb(biayaRw(0))} koin kalau pingsan, ${rb(biayaRw(1))} kalau karena nggak dirawat.${kt?' Buat kamu gratis.':''}</p>`}
const PSK={
 obat(){const h=hargaOb();if(h&&!bayar(h,{polos:1}))return;S_.food.obatpkm=(S_.food.obatpkm||0)+1;X.koin();toast('Obatnya masuk dapur. Minum lewat tombol Makan.');simpan();lembar.segar()},
 kartu(){const q=S_.sht;if(q.ks>=S_.hg||!bayar(SHT.kartu,{polos:1}))return;q.on=1;q.mu=S_.hg+1;q.ks=S_.hg+7;X.menang();toast('Kartu Sehat jadi! Aktif mulai besok.',1);emit('kartus');simpan();lembar.segar()},
 oto(){S_.sht.on=S_.sht.on?0:1;X.klik();simpan();lembar.segar()},
 cicil(){PSK.byr(Math.ceil(S_.sht.th/4))},lunas(){PSK.byr(S_.sht.th)},
 byr(n){const q=S_.sht;n=Math.min(n,q.th);if(!(n>0)||!bayar(n,{polos:1}))return;q.th-=n;X.koin();if(q.th<=0){q.th=q.td=0;X.menang();toast('Tagihan puskesmas lunas. Bu Bidan senyum.',1)}simpan();if(!$('#lapis').hidden)lembar.segar()}};
AKSI.pusk=f=>PSK[f]&&PSK[f]();
// ---------- buang air tanpa kloset ----------
const wcUmum=()=>{if(S_.st.air>93)return void toast('Belum kebelet.');if(uangL()<SHT.wc){X.kalah();return void toast('Uangnya nggak cukup buat WC umum.')}bayar(SHT.wc,{polos:1});return true};
// di kampung: ketuk bangunannya
async function wcLuar(){if(!wcUmum())return;const my=tok;mulaiWC();me.dir=-1;me.ilang=1;X.tepuk();await jeda(1.1);if(tok!==my)return usaiWC(my);desis(.8,.16,2300);await jeda(1);if(tok!==my)return usaiWC(my);X.tepuk();legaWC(.3);usaiWC(my);me.walk(me.x+rnd(-60,90),744);me.muka('happy',1.6);me.talk(pick(['Legaaa.','Bayar dua koin, dapat ember bolong.','Tisunya bayar lagi.']),2)}
function pilihWC(){return new Promise(r=>{let j='';const ps=v=>{j=v;tutup()};AKSI.wcp=ps;lembar('Kebelet!',null,()=>`<div class="pwc"><button data-a="wcp|umum" ${uangL()<SHT.wc?'disabled':''}>${ic('ui:wc')}<b>WC umum</b><small>Bersih. Bayar dulu ke penjaganya.</small><em>${ic('ui:koin')}${SHT.wc}</em></button><button data-a="wcp|pohon">${ic('ui:bau')}<b>Di balik pohon</b><small>Gratis. Badannya jadi pesing, dan harus mandi lagi.</small><em>Gratis</em></button></div><p>Kalau punya kloset sendiri, nggak perlu milih begini. Adanya di Toko, bagian Kamar mandi.</p>`);tutup.f=()=>r(j)})}
function pesing(){const q=S_.sht;q.bau=1;S_.st.bersih=Math.min(S_.st.bersih,12);S_.hri.c.pesing=(S_.hri.c.pesing||0)+1;hud()}
// ---------- bangunannya ----------
const XPS=-84,XWC=88;
TMP.pusk=['Puskesmas',()=>[6,22]];
TEMPAT.push({x:XPS,n:'pusk',r:112,dx:0},{x:XWC,n:'wc',r:38});
JMBT.push([XPS,120],[XWC,58]);TTP.push(['pusk',XPS,574]);
function puskL(c){ukurR(c,XPS,640,.86,c=>rumah(c,0,0,{w:262,k:'#e9f0e8',a:'#4f8f74',b:'#6fae8e',d:'#3f8f6a',t:'Puskesmas',sd:21,sn:1,h:96,bk:[['j',-88],['p',0],['j',88]],i:(c,x,y)=>{
  // palang hijau di dinding, bangku tunggu, dan timbangan bayi
  S(c,el(x-88,y-140,17),'#fffdf8',3);palangH(c,x-88,y-140,10);S(c,rr(x+44,y-34,84,9,3),'#3f8fd8',3);for(const u of[52,118])S(c,rr(x+u,y-25,7,25),'#6a7288',2);S(c,rr(x+44,y-56,84,14,3),'#5aa3e4',3);
  S(c,rr(x-124,y-52,44,40,3),'#fffdf3',3);c.fillStyle='#2a7a52';c.font='800 11px Fredoka,sans-serif';c.textAlign='center';c.fillText('CUCI',x-102,y-34);c.fillText('TANGAN',x-102,y-21)}}))}
function wcL(c){const x=XWC,y=644;if(!lht(x,70))return;jatuhB(c,x,y,64,110);tapak(c,x,y,62);S(c,rr(x-30,y-108,60,108,2),'#7fb3c9',6,c=>{for(let i=0;i<8;i++)L(c,P(`M${x-28+i*8},${y-110}V${y}`),'rgba(40,80,110,.22)',2.4)});S(c,rr(x-17,y-84,34,82,2),'#d9a860',4);for(const v of[-66,-24])S(c,rr(x-15,y+v,30,6,1),'#a8683a',2);F(c,el(x+11,y-42,3),'#6b3f2a');S(c,P(`M${x-38},${y-104}L${x-32},${y-126}H${x+34}L${x+40},${y-108}Z`),'#a7b0b8',5);S(c,rr(x+22,y-20,18,20,3),'#3f8fd8',3);papan(c,x,y-138,'WC 2 koin','#fff3ea',14);kusam(c,x-30,y-50,60,50,71,{t:0,r:2})}
document.head.insertAdjacentHTML('beforeend',`<style>
.ksh{display:flex;align-items:center;gap:12px;background:#dff0e4;border-radius:18px;padding:12px;margin-bottom:12px;font-size:14px;line-height:1.3}.ksh>canvas{width:62px;height:62px;flex:none}.ksh>span{flex:1;min-width:0}.ksh b{display:block;font:400 21px/1.15 "Cherry Bomb One",sans-serif}.ksh button{flex:none;min-height:50px;min-width:84px;padding:4px 12px;display:grid;justify-items:center;align-content:center;grid-template-columns:auto auto;gap:0 5px;align-items:center}.ksh button canvas{width:24px;height:24px}.ksh button small{grid-column:1/-1;font-size:12.5px;font-weight:700}.ksh.on{box-shadow:inset 0 0 0 3px #35a06b}.ksh button:not(:has(small)){display:block}
.brk button canvas{width:24px!important;height:24px!important;vertical-align:-6px;margin-right:4px}
.ttk{display:flex;gap:6px;align-items:center}.ttk i{width:18px;height:18px;border-radius:50%;background:#efdcc0}.ttk i.on{background:#e5324b}.ctb{max-width:none!important;margin-bottom:10px!important}
.pwc{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}.pwc button{display:grid;justify-items:center;align-content:start;gap:4px;padding:14px 10px 12px;border-radius:20px;background:#ffe9ec;text-align:center;line-height:1.25}.pwc canvas{width:78px;height:78px}.pwc b{font:400 21px/1.15 "Cherry Bomb One",sans-serif}.pwc small{font-size:14px;font-weight:600;color:var(--soft)}.pwc em{margin-top:auto;font-style:normal;font-weight:800;font-size:17px;display:flex;align-items:center;gap:5px;background:var(--kunyit);border-radius:12px;padding:6px 14px}.pwc em canvas{width:24px;height:24px}.pwc button:disabled{opacity:.5}
</style>`);
