// ===================================================================
// CIRCLE: grup tetap yang punya rumah bareng.
// Tiap anggota menyimpan salinan lengkap. Salinan digabung kapan pun dua orang bertemu,
// dan titipan terenkripsi di server membuat yang sedang tidak main tetap kebagian.
// Aturan gabung: urunan cuma bisa bertambah (diambil yang terbesar), sisanya yang paling baru menang.
// ===================================================================
const TAHAP=[
 {n:'Pondasi',b:{kayu:4,bata:10,koin:0},t:'Tanahnya diratakan dulu.'},
 {n:'Dinding',b:{kayu:14,bata:14,koin:100},t:'Mulai kelihatan bentuknya.'},
 {n:'Atap',b:{kayu:20,bata:12,koin:200},t:'Begitu atapnya jadi, rumahnya bisa ditempati.'},
 {n:'Teras',b:{kayu:24,bata:24,koin:500},t:'Muat lebih banyak perabot, celengan harian naik.'},
 {n:'Lantai dua',b:{kayu:45,bata:45,koin:1200},t:'Paling tinggi se-Gang Teman.'},
 {n:'Rumah gedong',b:{kayu:80,bata:80,koin:3000},t:'Pak Kumis bakal iri.'}];
const MUAT=[0,0,0,20,35,55,80],CELENG=[0,0,0,4,6,9,14],SATUAN={kayu:9,bata:9};
const tksC=(v,n)=>String(v??'').replace(/[\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g,'').trim().slice(0,n);
const objC=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},adaC=(D,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(D,k);
const circleKosong=kode=>({kode,nama:['',0,''],dn:['anyam',0,''],lt:['tegel',0,''],agt:{},smb:{},brg:{},pap:{}});
// semua yang datang dari luar lewat sini dulu
function bersihCircle(r){r=objC(r);const kode=String(r.kode||'');if(!/^[A-Z2-9]{10}$/.test(kode))return null;const o=circleKosong(kode),maks=Date.now()+864e5,n=(v,a,z)=>{v=Math.floor(+v);return Number.isFinite(v)?clamp(v,a,z):a},cap=t=>{t=Math.floor(+t);return t>0&&t<maks?t:0},by=v=>String(v||'').replace(/[^a-z0-9-]/g,'').slice(0,30);
  const lww=(v,f)=>{if(!Array.isArray(v))return null;const t=cap(v[1]),x=f(v[0]);return t&&x!==null?[x,t,by(v[2])]:null};
  o.nama=lww(r.nama,v=>tksC(v,18)||null)||o.nama;o.dn=lww(r.dn,v=>adaC(DINDING,v)?v:null)||o.dn;o.lt=lww(r.lt,v=>adaC(LANTAI,v)?v:null)||o.lt;
  for(const[k,a]of Object.entries(objC(r.agt)).slice(0,40)){const t=cap(objC(a).t);if(!/^[a-z0-9]{4,24}$/.test(k)||!t)continue;const d={},w={};for(const[q,D]of[['w',WARNA],['t',EAR],['e',TAIL],['c',CORAK],['m',MATA],['h',HDG],['a',AKSES]])d[q]=adaC(D,objC(a.d)[q])?a.d[q]:Object.keys(D)[0];for(const q of['head','face','body']){const b=objC(a.w)[q];if(adaC(BAJU,b)&&BAJU[b].s===q)w[q]=b}o.agt[k]={n:tksC(a.n,12)||'Buntel',d,w,lv:n(a.lv,1,999),t,...(a.x?{x:1}:{})}}
  for(const[k,a]of Object.entries(objC(r.smb)).slice(0,60))if(/^[a-z0-9]{4,24}-[a-z0-9]{4}$/.test(k))o.smb[k]={kayu:n(objC(a).kayu,0,99999),bata:n(objC(a).bata,0,99999),koin:n(objC(a).koin,0,999999)};
  for(const[k,a]of Object.entries(objC(r.brg)).slice(0,400)){if(!/^[a-z0-9-]{6,30}$/.test(k)||!Array.isArray(a)||!adaC(ITEM,a[0]))continue;const t=cap(a[5]),f=n(a[3],0,7);if(!t||f&4&&t<Date.now()-60*864e5)continue;o.brg[k]=[a[0],n(a[1],0,1600),n(a[2],0,900),f,by(a[4]).slice(0,24),t,by(a[6])]}
  const P_=Object.entries(objC(r.pap)).slice(0,80).filter(([k,a])=>/^[a-z0-9-]{6,30}$/.test(k)&&Array.isArray(a)&&cap(a[3])&&tksC(a[2],90)).map(([k,a])=>[k,[by(a[0]).slice(0,24),tksC(a[1],12)||'Buntel',tksC(a[2],90),cap(a[3])]]);
  o.pap=Object.fromEntries(P_.sort((a,b)=>b[1][3]-a[1][3]||(a[0]<b[0]?-1:1)).slice(0,30));if(cap(r.cl))o.cl=n(r.cl,0,1e6);return o}
// gabungkan b ke a, kembalikan apa saja yang berubah
function gabungCircle(a,b){const u={n:0,pap:[],brg:0,smb:0},baruan=(x,y)=>!x||y[0]>x[0]||y[0]===x[0]&&y[1]>x[1];
  for(const k of['nama','dn','lt'])if(baruan([a[k][1],a[k][2]],[b[k][1],b[k][2]])&&b[k][1]){a[k]=b[k];u.n++}
  for(const k in b.agt)if(!a.agt[k]||b.agt[k].t>a.agt[k].t){a.agt[k]=b.agt[k];u.n++}
  for(const k in b.smb){const x=a.smb[k]||(a.smb[k]={kayu:0,bata:0,koin:0});for(const m in x)if(b.smb[k][m]>x[m]){x[m]=b.smb[k][m];u.n++;u.smb++}}
  for(const k in b.brg){const x=a.brg[k],y=b.brg[k];if(baruan(x&&[x[5],x[6]],[y[5],y[6]])){a.brg[k]=y;u.n++;u.brg++}}
  for(const k in b.pap)if(!a.pap[k]){a.pap[k]=b.pap[k];u.n++;u.pap.push(b.pap[k])}
  const L_=Object.keys(a.pap);if(L_.length>30)L_.sort((x,y)=>a.pap[y][3]-a.pap[x][3]||(x<y?-1:1)).slice(30).forEach(k=>delete a.pap[k]);return u}

// ---------- gambar rumahnya, tumbuh per tahap ----------
function rumahC(c,x,y,st){const W=380,dinding=(w,y0,h,k)=>S(c,rr(x-w/2,y0-h,w,h,4),k,9);
  jatuhB(c,x,y,W,250);tapak(c,x,y,W+8,.22);
  if(st===0){S(c,P(`M${x-200},${y+8}Q${x},${y-26} ${x+200},${y+8}Q${x},${y+34} ${x-200},${y+8}Z`),'#c99563',6);for(const s of[-1,1])for(const k of[.45,1])S(c,rr(x+s*190*k-4,y-62,8,66,2),'#b8803f',2);L(c,P(`M${x-190},${y-50}Q${x-138},${y-38} ${x-86},${y-50}Q${x},${y-32} ${x+86},${y-50}Q${x+138},${y-38} ${x+190},${y-50}`),'#fff3ea',4);c.save();c.translate(x-110,y);c.scale(.6,.6);UI.bata(c);c.restore();c.save();c.translate(x+112,y+2);c.scale(.62,.62);UI.kayu(c);c.restore();return}
  S(c,rr(x-W/2-10,y-24,W+20,28,4),'#b9b3c4',5,c=>{for(let i=0;i<12;i++)L(c,rr(x-W/2-10+i*36,y-24,34,13,2),'rgba(80,50,90,.22)',2)});
  if(st===1){for(let i=0;i<6;i++){const u=x-165+i*66;S(c,rr(u-5,y-84,10,64,2),'#a8683a',3);L(c,P(`M${u-3},${y-84}v-14M${u+3},${y-84}v-10`),'#8a7a92',2.5)}S(c,rr(x-150,y-46,120,24,2),'#d9694a',4,c=>{for(let i=0;i<5;i++)L(c,rr(x-150+i*26,y-46,24,11,1),'rgba(90,30,30,.3)',1.6)});return}
  if(st===2){S(c,rr(x-W/2,y-196,W,174,3),'#d9694a',8,c=>{for(let j=0;j<12;j++)for(let i=0;i<15;i++)L(c,rr(x-W/2-(j%2)*13+i*28,y-196+j*15,26,13,1),'rgba(255,220,200,.35)',1.8)});F(c,rr(x-38,y-140,76,120),'#5b2f3a');for(const s of[-1,1])F(c,rr(x+s*118-32,y-134,64,66),'#5b2f3a');for(const u of[-205,-70,70,205])L(c,P(`M${x+u},${y+4}V${y-232}`),'#d8b27a',7);for(const v of[-60,-140,-214])L(c,P(`M${x-216},${y+v}H${x+216}`),'#d8b27a',6);return}
  const k=st>=4?'#ffd9e0':'#ffe6b8',b=st>=4?'#7f61c4':'#d9775a',a=st>=6?'#7f61c4':'#3f9c9a';
  dinding(W,y,178,k);S(c,rr(x-W/2-6,y-28,W+12,30,4),b,5);jendela(c,x-128,y-98,70,76);jendela(c,x+128,y-98,70,76);pintu(c,x,y,86,136,st>=4?'#f0a23a':'#7a4a2c');
  if(st<5)genteng(c,x,y-168,W,120,a);
  else{S(c,rr(x-W/2-14,y-196,W+28,22,6),'#fff3ea',5);dinding(320,y-194,136,k);jendela(c,x-104,y-262,58,66);jendela(c,x+104,y-262,58,66);pintu(c,x,y-196,70,100,'#3f9c9a');genteng(c,x,y-322,320,112,a);S(c,rr(x-92,y-232,184,8,4),'#fffaf4',2);for(let i=0;i<9;i++)S(c,rr(x-86+i*21,y-230,7,34,3),'#fffaf4',2)}
  if(st>=4){S(c,P(`M${x-96},${y-150}H${x+96}L${x+118},${y-118}H${x-118}Z`),st>=6?'#ffc832':'#e2577a',5,c=>{for(let i=-5;i<6;i+=2)F(c,pg(x+i*20,y-152,x+i*20+20,y-152,x+i*23+23,y-112,x+i*23,y-112),'#fff3ea')});for(const s of[-1,1]){S(c,rr(x+s*104-6,y-120,12,122,3),'#fffaf4',3);c.save();c.translate(x+s*186,y+4);c.scale(.62,.62);ITEM.monstera.g(c);c.restore();S(c,el(x+s*104,y-102,11,14),'#ffe7a0',3)}}
  if(st>=6){for(const s of[-1,1]){umbul(c,x+s*232-10,y+6,280,s<0?'#ffc84a':'#e2577a');S(c,el(x+s*150,y-330,10,14),'#ffc832',3)}S(c,rr(x-5,y-486,10,56,3),'#e0a832',2);S(c,bintang5(24,x,y-498),'#ffc832',4)}}
for(let i=0;i<7;i++)UI['ch'+i]=c=>{const s=[.23,.22,.2,.205,.205,.18,.165][i];c.scale(s,s);rumahC(c,0,[50,60,110,150,150,215,250][i],i)};

{
const HURUF='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',alat=(()=>{let a=null;try{a=localStorage.getItem('buntel-alat')}catch(e){}if(!/^[a-z0-9]{4}$/.test(a||'')){a=(Math.random().toString(36)+'0000').slice(2,6);try{localStorage.setItem('buntel-alat',a)}catch(e){}}return a})();
let jam=0,kotorT=0,cobaT=0,cegahT=0,r=null,mulaiT=0,susunan=new Map(),pilihC=null,geserC=null,tahapLama=null,papBaru=[],kabarT=0,agtLama='';
const D=()=>S_.circle,saya=()=>S_.id+'-'+alat,cap=()=>jam=Math.max(Date.now(),jam+1);
const jumlah=(d=D())=>{const o={kayu:0,bata:0,koin:0};for(const k in d.smb)for(const m in o)o[m]+=d.smb[k][m];return o};
// tahap yang sudah jadi, plus isi tahap yang sedang dikerjakan
function keadaan(d=D()){const j=jumlah(d);let i=0;for(;i<TAHAP.length;i++){const b=TAHAP[i].b;if(!Object.keys(b).every(m=>j[m]>=b[m]))break;for(const m in b)j[m]-=b[m]}return{st:i,isi:j,b:i<TAHAP.length?TAHAP[i].b:null}}
const hidup=()=>Object.entries(D().brg).filter(([,a])=>!(a[3]&4));
const anggota=()=>Object.entries(D().agt).filter(([,a])=>!a.x);
const online=pid=>[...BR.teman.values()].find(t=>t.pid===pid);

// ---------- ubah & kirim ----------
function ubah(d){simpan();if(BR.cr)BR.siar('circle',{kode:D().kode,...d});kotorT=T+1.2;susun();segarC()}
const segarC=()=>{if($('#lapis').hidden)return;if(BR.shBuka==='circle'){const e=document.activeElement;if(!(e&&e.closest&&e.closest('#fpap')&&e.value))lembar.segar()}else BR.bukaSegar()};
function catatAku(){const d=D();if(!d)return;const j=JSON.stringify([S_.nama,S_.d,S_.wear,S_.lv,Math.floor(Date.now()/864e5)]);if(j===agtLama&&d.agt[S_.id]&&!d.agt[S_.id].x)return;agtLama=j;d.agt[S_.id]={n:S_.nama,d:{...S_.d},w:{...S_.wear},lv:S_.lv,t:cap()};ubah({agt:{[S_.id]:d.agt[S_.id]}})}
function terima(raw,titipan){const d=D();raw=objC(raw);if(!d||raw.kode!==d.kode)return;const b=bersihCircle({...raw});if(!b)return;const st0=keadaan().st,asing=!d.nama[1],u=gabungCircle(d,b);if(asing&&d.nama[1]&&BR.shBuka==='circle'&&!$('#lapis').hidden)setTimeout(()=>{bukaC();toast('Selamat datang di circle '+d.nama[0]+'!',1)},0);for(const x of Object.values(b.brg))jam=Math.max(jam,x[5]);if(!u.n)return;
  if(d.agt[S_.id]&&d.agt[S_.id].x){d.agt[S_.id].x=0;agtLama=''}
  simpan();susun();segarC();if(!titipan||u.smb||u.brg||u.pap.length)kotorT=Math.max(kotorT,T+(titipan?4:1.5)+R()*2);
  const p=u.pap.filter(a=>a[0]!==S_.id);if(p.length){papBaru.push(...p);kabarT=T+1}const st=keadaan().st;if(st>st0){if(asing)tahapLama=st;else naikTahap(st)}}
function naikTahap(st){if(tahapLama===st)return;tahapLama=st;X.naik();toast(`Rumah bareng naik tahap: ${TAHAP[st-1].n} jadi!`,1);if(sceneName==='desa'){bintang(5060,400,36);debu(5060,640,14)}if(st===3)jeda(1.6).then(()=>toast('Rumahnya sudah bisa ditempati. Ketuk pintunya!',1))}

// ---------- isi rumah ----------
function susun(){const d=D();if(!d){susunan.clear();return}const ada=new Set();for(const[k,a]of hidup()){ada.add(k);let i=susunan.get(k);if(!i)susunan.set(k,i={iid:k,gy:sceneName==='circle'?.4:0});if(geserC&&geserC.i===i)continue;Object.assign(i,{k:a[0],x:a[1],y:a[2],f:a[3]&1,off:!!(a[3]&2),o:a[4]})}for(const k of[...susunan.keys()])if(!ada.has(k)){if(pilihC===susunan.get(k)){pilihC=null;if(mode==='hiasC')trayC()}susunan.delete(k)}}
const catat=(i,hapus)=>{D().brg[i.iid]=[i.k,Math.round(i.x),Math.round(i.y),(i.f?1:0)|(i.off?2:0)|(hapus?4:0),i.o,cap(),saya()];ubah({brg:{[i.iid]:D().brg[i.iid]}})};
function trayC(){const s=pilihC,L_=Object.keys(S_.inv).filter(k=>S_.inv[k]>0&&ITEM[k]),n=susunan.size,m=MUAT[keadaan().st];
  const oleh=s&&D().agt[s.o];tray(s?`<div class="jdl"><b>${ITEM[s.k].n}</b>${s.o===S_.id?'Punya kamu':'Punya '+esc(oleh?oleh.n:'teman')}</div><div class="baris" style="justify-content:safe center">${ITEM[s.k].w>40?`<button class="ub" data-ch="flip">${ic('ui:flip')}Balik</button>`:''}${s.o===S_.id?`<button class="ub" data-ch="ambil">${ic('ui:gudang')}Ambil</button>`:''}</div>`
  :`<div class="jdl"><b>Hias bareng</b>${n} dari ${m} barang</div><div class="baris"><button class="ub" data-ch="ruang" style="background:var(--kunyit)">${ic('dn:'+D().dn[0])}Dinding</button>${L_.map(k=>`<button class="ub" data-cp="${k}" ${n>=m?'disabled':''}>${ic('it:'+k)}${ITEM[k].n.split(' ')[0]}<em>${S_.inv[k]}</em></button>`).join('')||'<p style="margin:8px">Gudang kamu kosong. Beli perabot di toko.</p>'}</div>`)}
$('#tray').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!D())return;const h=b.dataset.ch,k=b.dataset.cp;if(!h&&!k)return;audio();X.klik();
  if(k){if(!(S_.inv[k]>0)||susunan.size>=MUAT[keadaan().st])return;S_.inv[k]--;const z=ITEM[k].z,i={iid:alat+'-'+Date.now().toString(36)+(R()*1296|0).toString(36),k,x:clamp(cam.x+VW/2+rnd(-60,60),120,1480),y:z==='w'?260:z==='r'?760:720,f:0,off:false,o:S_.id,gy:.4};batas(i,1600);susunan.set(i.iid,i);pilihC=i;catat(i);X.pop();trayC();return}
  if(h==='ruang')return ruangC();const i=pilihC;if(!i)return;if(h==='flip'){i.f=i.f?0:1;i.gy=.3;catat(i)}if(h==='ambil'&&i.o===S_.id){pilihC=null;S_.inv[i.k]=(S_.inv[i.k]||0)+1;catat(i,1)}trayC()});
function ruangC(){lembar('Dinding & lantai',null,()=>`<p>Pakai koleksi yang sudah kamu beli di toko. Semua anggota ikut lihat.</p><div class="grid">${[['dn',DINDING],['lt',LANTAI]].map(([g_,D_])=>S_[g_].map(k=>kartu({g:g_+':'+k,n:D_[k].n,s:D()[g_][0]===k?'Dipakai':'',b:D()[g_][0]===k?'<button disabled>Lagi dipakai</button>':`<button class="pk" data-a="cr|cat|${g_}|${k}">Pasang</button>`})).join('')).join('')}</div>`);BR.shBuka='circle'}
function celengan(){const h=lokalHari(),n=CELENG[keadaan().st];if(D().cl===h)return;D().cl=h;jeda(1.4).then(()=>{koin(n,me.x,me.y-150);toast(`Celengan rumah bareng: +${n} koin hari ini.`)});simpan()}
ADEGAN.circle={w:1600,
 dock:()=>[['ui:hias','Hias',()=>{mode='hiasC';pilihC=null;me.stop();trayC()}],['ui:perut','Makan',trayMakan],['ui:ngobrol','Ngobrol',()=>trayEmot()],['ui:tugas','Papan',()=>bukaC('papan')],['ui:tukang','Bangun',()=>bukaC('rumah')],['ui:keluar','Keluar',()=>pergi('desa','circle')]],
 masuk(){mode=null;susun();Object.assign(me,{x:1450,y:650,z:0,bz:0,dir:-1,hold:null,foam:[],karung:0,s:1,rot:0,eye:'open'});me.walk(980,756,330);tampil(1,1,0);aiT=9;if(!D()||keadaan().st<3){jeda(.1).then(()=>pergi('desa','circle'));return}celengan()},
 keluar(){me.bz=0;mode=null;geserC=null},batal(){mode=null;pilihC=null;me.lx=me.ly=0;tray();simpan()},
 step(){me.dirt=clamp((45-S_.st.bersih)/60,0,.6)},
 draw(c,dt){const d=D();if(!d)return;const sk=SEKITAR('c:'+d.kode);gambarRuang(c,{W:1600,jd:JD3,pt:[[1470,'Keluar']],kunci:'circle',dinding:d.dn[0],lantai:d.lt[0],items:[...susunan.values()],aktor:[{y:me.y,bz:me.bz,f:()=>gambarBuntel(c,me)},...sk.map(p=>({y:p.y,bz:p.bz,f:()=>petLain(c,p)}))]},dt);
  if(mode==='hiasC'&&pilihC){const[a,b,w,h]=kotakItem(pilihC);c.save();c.setLineDash([12,9]);c.lineDashOffset=-T*30;L(c,rr(a-10,b-10,w+20,h+20,16),'#fff8ee',9);L(c,rr(a-10,b-10,w+20,h+20,16),'#7f61c4',5);c.restore()}
  for(const p of sk){label(c,p);balon(c,p)}balon(c,me)},
 down(x,y){if(mode==='hiasC'){const i=kenaItem([...susunan.values()],x,y);if(i){pilihC=i;geserC={i,dx:i.x-x,dy:i.y-y,x0:i.x,y0:i.y};X.klik();trayC();return 1}if(pilihC){pilihC=null;trayC()}return 0}if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},
 move(x,y){if(geserC){geserC.i.x=x+geserC.dx;geserC.i.y=y+geserC.dy;batas(geserC.i,1600)}else Hm.move(x,y)},
 up(x,y,k){if(geserC){const g_=geserC;geserC=null;if(abs(g_.i.x-g_.x0)+abs(g_.i.y-g_.y0)>3&&susunan.has(g_.i.iid)){g_.i.gy=.25;X.jatuh();catat(g_.i)}return}Hm.up(x,y,k)},
 tap(x,y){if(mode&&mode!=='makan')return;const p=SEKITAR('c:'+D().kode).find(p=>p.kena(x,y));if(p)return BR.ketuk(p);if(abs(x-1470)<80&&y<660&&y>250){me.walk(1470,650,360).then(o=>o&&pergi('desa','circle'));return}
  const i=kenaItem([...susunan.values()].filter(i=>ITEM[i.k].z!=='r'),x,y);if(i){const I=ITEM[i.k];i.gy=.4;if(I.seat)me.walk(i.x+(i.k==='sofa'?pick([-46,46]):0),i.y+16,330).then(o=>{if(!o||sceneName!=='circle')return;me.y=i.y+1;me.jump(560);me.bz=I.seat;X.lompat();if(I.use==='tidur'){me.eye='closed';me.et=60}else me.muka('happy',1.4);naik('senang',3)});else if(I.use==='nyala'||I.use==='kipas'){i.off=!i.off;X.klik();catat(i)}else{X.klik();const a=D().agt[i.o];me.talk(a&&i.o!==S_.id?'Ini punya '+a.n+'.':NILAI[i.k]||'Bagus, nih.')}return}
  if(y>610)me.walk(clamp(x,90,1510),clamp(y,650,815),320)}};

// ---------- layar circle ----------
document.head.insertAdjacentHTML('beforeend',`<style>
.rmh{display:flex;gap:14px;align-items:center;background:linear-gradient(#bfe6f5,#d9f0c8);border-radius:20px;padding:8px 16px;margin-bottom:14px}.rmh canvas{width:150px;height:150px;flex:none}.rmh b{font:400 24px/1.15 "Cherry Bomb One",sans-serif;display:block;margin-bottom:4px}
.bhn{display:grid;grid-template-columns:44px 1fr auto;gap:4px 12px;align-items:center;background:#ffe9ec;border-radius:16px;padding:10px 14px;margin-bottom:10px}.bhn canvas{width:44px;height:44px;grid-row:1/3}.bhn i{display:block;height:11px;border-radius:9px;background:#fff;overflow:hidden}.bhn u{display:block;height:100%;background:var(--pandan)}.bhn b{font-size:15px}.bhn .tb{grid-row:1/3;grid-column:3;display:flex;gap:6px}.bhn button{min-height:46px;padding:4px 14px;border-radius:13px;background:var(--kunyit);font-weight:800}.bhn button.bl{background:var(--talas);color:#fff}.bhn button:disabled{background:#ecd6da;color:var(--soft)}
.psn{background:#fff;border-radius:16px;padding:9px 14px;margin-bottom:8px}.psn b{color:var(--talas);margin-right:8px}.psn small{color:var(--soft);font-weight:800;font-size:13px}.psn span{display:block;overflow-wrap:anywhere}
.fbs{display:flex;gap:10px;margin:0 0 14px}.fbs input{flex:1;height:48px;border-radius:14px;border:3px solid var(--muda);background:#fff;padding:0 14px;font-weight:800;user-select:text;-webkit-user-select:text}.fbs button{flex:none;padding:0 20px;height:48px}
.tmn.off canvas{opacity:.55;filter:grayscale(.5)}
@media(max-width:470px){.rmh canvas{width:112px;height:112px}.bhn{grid-template-columns:36px 1fr auto;padding:10px;gap:4px 9px}.bhn canvas{width:36px;height:36px}.bhn button{padding:4px 10px}}
</style>`);
const lalu=t=>{const m=(Date.now()-t)/6e4;return m<2?'barusan':m<60?Math.round(m)+' menit lalu':m<1440?Math.round(m/60)+' jam lalu':Math.round(m/1440)+' hari lalu'};
const tautan=()=>/^https?:$/.test(location.protocol)?location.origin+location.pathname+'#circle-'+D().kode:'';
function isiC(t){const d=D(),{st,isi,b}=keadaan();
  if(!d.nama[1])return`<p><b>Lagi nyari circle ini…</b></p><p>Kalau lama, cek kodenya, atau minta satu anggota buka gamenya sebentar.</p><p>Kode: <b>${d.kode}</b></p><div class="aksi"><button class="kue" data-a="cr|keluar">Batal</button></div>`;
  if(t==='papan'){const L_=Object.values(d.pap).sort((x,y)=>y[3]-x[3]);return`<form class="fbs" id="fpap"><input id="pap" maxlength="90" autocomplete="off" aria-label="Pesan buat circle" placeholder="Titip pesan buat semua"><button class="kue utama">Tempel</button></form>${L_.map(a=>`<div class="psn"><b>${esc(a[1])}</b><small>${lalu(a[3])}</small><span>${esc(a[2])}</span></div>`).join('')||'<p>Papannya masih kosong. Yang lagi offline bakal baca pas mereka main lagi.</p>'}`}
  if(t==='anggota'){const p={};for(const k in d.smb){const q=k.split('-')[0],x=p[q]||(p[q]={kayu:0,bata:0,koin:0});for(const m in x)x[m]+=d.smb[k][m]}return`<div class="kdk" style="font-size:clamp(24px,7.4vw,40px);letter-spacing:3px">${d.kode}</div><div class="aksi"><button class="kue utama" data-a="cr|bagi">${navigator.share?'Ajak anggota':'Salin ajakan'}</button></div>${anggota().sort((a,b)=>!!online(b[0])-!!online(a[0])||b[1].t-a[1].t).map(([k,a])=>{const s=k===S_.id,o=online(k),q=p[k]||{kayu:0,bata:0,koin:0};return`<div class="tmn ${s||o?'':'off'}"><canvas class="ic" data-ic="ag:${k}"></canvas><span><b>${esc(a.n)}${s?' (kamu)':''}</b>${s||o?'Online':'Terakhir main '+lalu(a.t)}. Urunan ${q.kayu} kayu, ${q.bata} bata, ${q.koin} koin.</span></div>`}).join('')}<p style="margin-top:14px">Yang online bareng bisa sampai 6 orang. Anggotanya boleh lebih.</p><div class="aksi"><button class="kue" data-a="cr|keluar">Keluar dari circle</button></div>`}
  const c=S_.bahan,punya={...c,koin:uangL()};
  return`<div class="rmh">${ic('ui:ch'+st)}<span><b>${st?TAHAP[st-1].n+(st<TAHAP.length?' sudah jadi':''):'Masih tanah kosong'}</b>${b?`Berikutnya: ${TAHAP[st].n}. ${TAHAP[st].t}`:'Sudah tahap paling tinggi. Satu kampung bangga.'}</span></div>
  ${b?Object.keys(b).filter(m=>b[m]).map(m=>{const n=Math.min(isi[m],b[m]),ks=b[m]-n,ada=punya[m],sek=m==='koin'?Math.min(ks,50):Math.min(ks,1),smw=Math.min(ks,ada);return`<div class="bhn">${ic('ui:'+m)}<b>${m==='kayu'?'Kayu':m==='bata'?'Bata':'Koin'} ${n}/${b[m]}</b><i><u style="width:${n/b[m]*100}%"></u></i><div class="tb">${!ks?ic('ui:cek','width:32px;height:32px'):ada>=sek&&sek?`<button data-a="cr|taruh|${m}|${smw}">Taruh ${smw}</button>`:m==='koin'?'<button disabled>Koin kurang</button>':`<button class="bl" data-a="cr|beli|${m}">Beli 5, ${SATUAN[m]*5} koin</button>`}</div></div>`}).join('')+`<p>Kamu punya ${c.kayu} kayu dan ${c.bata} bata. Bahan didapat dari gali tanah dan misi, atau beli di sini.</p>`:''}
  ${st>=3?`<p>Celengan harian: ${CELENG[st]} koin per anggota. Muat ${MUAT[st]} perabot.</p>`:''}<div class="aksi">${st>=3&&sceneName!=='circle'?'<button class="kue utama" data-a="cr|masuk">Masuk rumah</button>':''}${BR.cr?'':'<button class="kue" data-a="cr|sambung">Sambungkan</button>'}</div>`}
function bukaC(t){if(!D())return baruC();lembar(D().nama[0]?'Circle '+D().nama[0]:'Circle',D().nama[1]?[['rumah','Rumah bareng'],['anggota','Anggota'],['papan','Papan']]:null,isiC,t||'rumah');BR.shBuka='circle'}
function baruC(){lembar('Circle',null,()=>`<div class="rmh">${ic('ui:ch5')}<span><b>Rumah bareng</b>Dibangun rame-rame, dihias rame-rame, dan nggak hilang walau kamarnya ditutup.</span></div><p>Kasih nama circle kamu:</p><form class="fbs" id="fcr"><input id="ncr" maxlength="18" autocomplete="off" aria-label="Nama circle" placeholder="Misalnya: Geng Klepon"><button class="kue utama">Bikin</button></form><p>Atau masuk ke circle teman pakai kode 10 huruf:</p><form class="fbs" id="fkc"><input id="kcr" maxlength="12" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Kode circle" placeholder="Kode circle"><button class="kue">Masuk</button></form>`);BR.shBuka='circle'}
$('#isi').addEventListener('submit',e=>{const f=e.target.id;if(!['fcr','fkc','fpap'].includes(f))return;e.preventDefault();audio();X.klik();
  if(f==='fcr'){const n=tksC($('#ncr').value,18);if(!n)return toast('Namanya diisi dulu.');let k='';for(const v of crypto.getRandomValues(new Uint8Array(10)))k+=HURUF[v%HURUF.length];$('#ncr').blur();S_.circle=circleKosong(k);D().nama=[n,cap(),saya()];agtLama='';catatAku();tahapLama=0;X.menang();sambung();bukaC('anggota');toast('Circle jadi! Ajak teman pakai tombol di atas.',1)}
  if(f==='fkc'){const k=$('#kcr').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(k.length!==10){X.kalah();return toast('Kode circle isinya 10 huruf dan angka.')}$('#kcr').blur();masuk(k)}
  if(f==='fpap'){const t=tksC($('#pap').value,90);if(!t)return;$('#pap').value='';const k=alat+'-'+Date.now().toString(36);D().pap[k]=[S_.id,S_.nama,t,cap()];const L_=Object.keys(D().pap);if(L_.length>30)delete D().pap[L_.sort((a,b)=>D().pap[a][3]-D().pap[b][3])[0]];ubah({pap:{[k]:D().pap[k]}});lembar.segar()}});
function masuk(k){k=String(k).toUpperCase();if(!/^[A-Z2-9]{10}$/.test(k)){toast('Kode circle-nya nggak cocok.');return}if(D()&&D().kode===k){sambung();return bukaC()}
  if(D()){lembar('Pindah circle?',null,()=>`<p>Kamu masih di circle <b>${esc(D().nama[0])}</b>. Satu Buntel cuma bisa ikut satu circle. Perabot kamu di sana bakal balik ke gudang.</p><div class="aksi"><button class="kue" data-a="tutup">Nggak jadi</button><button class="kue utama" data-a="cr|pindah|${k}">Pindah</button></div>`);return}
  S_.circle=circleKosong(k);agtLama='';tahapLama=null;simpan();sambung();bukaC()}
function sambung(){cegahT=0;cobaT=T+25;gabungC()}
const gabungC=()=>BR.gabung(D().kode,1);
async function lepas_(){const d=D();if(!d)return;for(const[k,a]of hidup())if(a[4]===S_.id){S_.inv[a[0]]=(S_.inv[a[0]]||0)+1;d.brg[k]=[a[0],a[1],a[2],a[3]|4,a[4],cap(),saya()]}if(d.agt[S_.id])d.agt[S_.id]={...d.agt[S_.id],t:cap(),x:1};
  if(BR.cr&&r){BR.siar('circle',d);await r.titipkan(saya(),d).catch(()=>{});await new Promise(q=>setTimeout(q,500))}S_.circle=null;susunan.clear();agtLama='';simpan();if(BR.status!=='mati')await BR.keluar(1)}
const CF={buka:t=>{tutup.f=null;bukaC(t)},baru:()=>baruC(),sambung(){tutup.f=null;sambung();segarC()},masuk(){tutup.f=null;tutup();pergi('circle')},
 bagi(){const u=tautan(),t=`Ikut circle ${D().nama[0]} di Kampung Buntel! Kita bangun rumah bareng. Kode: ${D().kode}`;if(navigator.share)navigator.share({title:'Kampung Buntel',text:t,...(u?{url:u}:{})}).catch(e=>{if(e.name!=='AbortError')BR.salin(t+'\n'+u)});else BR.salin(t+(u?'\n'+u:''))},
 cat(g_,k){if(!S_[g_].includes(k))return;D()[g_]=[k,cap(),saya()];ubah({[g_]:D()[g_]});lembar.segar()},
 beli(m){const h=SATUAN[m]*5;if(!bayar(h))return;S_.bahan[m]+=5;X.koin();simpan();lembar.segar()},
 taruh(m,n){n=+n;const{st,isi,b}=keadaan();if(!b||!b[m])return;const ada=m==='koin'?uangL():S_.bahan[m];n=Math.floor(Math.min(n,ada,b[m]-isi[m]));if(!(n>0))return lembar.segar();if(m==='koin')bayar(n,{polos:1});else S_.bahan[m]-=n;
  const k=saya(),x=D().smb[k]||(D().smb[k]={kayu:0,bata:0,koin:0});x[m]+=n;ubah({smb:{[k]:x}});X.gali();me.sv+=3;hud();xp(Math.min(24,m==='koin'?n/12:n*2));emit('urunan',m==='koin'?Math.ceil(n/25):n);emit('mabar',BR.cr&&BR.teman.size?1:0);lembar.segar();const s=keadaan().st;if(s>st)naikTahap(s)},
 keluar(){if(!D().nama[1]){S_.circle=null;simpan();BR.keluar(1);tutup();return}lembar('Keluar dari circle?',null,()=>`<p>Perabot kamu di rumah bareng balik ke gudang. Urunanmu tetap di sana. Kamu bisa masuk lagi pakai kode <b>${D().kode}</b>.</p><div class="aksi"><button class="kue" data-a="cr|buka|anggota">Nggak jadi</button><button class="kue utama" data-a="cr|yakin">Ya, keluar</button></div>`)},
 yakin(){tutup.f=null;tutup();const p=sceneName==='circle';lepas_().then(()=>toast('Kamu sudah keluar dari circle.'));if(p)pergi('desa','circle')},
 async pindah(k){tutup.f=null;tutup();if(sceneName==='circle')pergi('desa','circle');await lepas_();masuk(k)}};
AKSI.cr=(f,...a)=>CF[f]&&CF[f](...a);
CR={terima,masuk,cegah(){cegahT=1},
 nyambung(k){r=k;mulaiT=T;kotorT=T+4;catatAku()},
 pintu(){if(!D()||keadaan().st<3)bukaC();else pergi('circle')},
 potret(c,k){const a=D()&&D().agt[k];if(a)drawPet(c,mini({d:k===S_.id?S_.d:a.d,wear:k===S_.id?S_.wear:a.w},{noSh:1}))},
 luar(c){const st=D()?keadaan().st:0,v=lapis_('rmh'+st,560,700,c=>{RATA=1;try{rumahC(c,280,660,st)}finally{RATA=0}redamK(c.canvas,.14)});c.drawImage(v,5060-280,640-660,560,700);if(gelap(S_.tod)>.3&&st>=3){c.globalAlpha=gelap(S_.tod)*.85;for(const[x,y,w,h]of this.lampu())if(w>40)F(c,rr(x,y,w,h,2),'#ffd77a');c.globalAlpha=1}papan(c,5060,st<2?558:st<3?438:st<5?470:st===5?318:318,D()&&D().nama[0]?D().nama[0]:'Rumah Bareng','#7f61c4',24)},
 lampu(){const st=D()?keadaan().st:0;if(st<3)return[];const L_=[[4897,504,70,76],[5153,504,70,76]];if(st>=5)L_.push([4927,345,58,66],[5135,345,58,66]);return L_},
 step(){const d=D();if(!d)return;if(!agtLama)susun();
  if(BR.status==='mati'&&!cegahT&&T>cobaT&&S_.jadi&&mode!=='judul'&&navigator.onLine!==false){cobaT=T+(BR.tolakT&&T-BR.tolakT<90?90:25);gabungC()}
  if(BR.cr){if(T-mulaiT>2)catatAku();if(kotorT&&T>kotorT&&d.nama[1]){kotorT=0;r&&r.titipkan(saya(),d).catch(()=>{})}}
  if(kabarT&&T>kabarT){kabarT=0;const p=papBaru.splice(0);p.length===1?toast(`Papan circle, ${p[0][1]}: ${p[0][2]}`):p.length&&toast(p.length+' pesan baru di papan circle.')}
  if(tahapLama===null&&T-mulaiT>3)tahapLama=keadaan().st}};
}
