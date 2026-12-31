// ===================================================================
// JUDUL, PEMBUATAN PET, INPUT, PUTARAN UTAMA
// ===================================================================
const LOGO_={k:'#fff6e6',t:'#d8486f',b:'#ff9db4',g:'#5b2140'};
function gambarLogo(){const v=$('#logo');if(!v||$('#title').hidden)return;const pendek=innerHeight<=480&&innerWidth>innerHeight,BR_=pendek?['Kampung Buntel']:['Kampung','Buntel'],Z_=160,c=v.getContext('2d'),fn=`400 ${Z_}px "Cherry Bomb One",sans-serif`;
  c.setTransform(1,0,0,1,0,0);c.font=fn;const jr=Z_*.045,HR=[];let lb=0;
  // miring dan naik turunnya berpola, bukan acak: ganjil ke kiri, genap ke kanan, tengah baris paling tinggi
  BR_.forEach((t,j)=>{let x=0;const A_=[];[...t].forEach((h,i)=>{const w=c.measureText(h).width;if(h!==' ')A_.push({h,x:x+w/2,w,i});x+=w+jr});x-=jr;lb=Math.max(lb,x);for(const a of A_){a.x-=x/2;const u=a.x/(x/2);a.y=j*Z_*.98+u*u*Z_*.09;a.r=(a.i%2?1:-1)*.045+u*.035;HR.push(a)}});
  const W=lb+110,H_=Z_*(BR_.length*.98)+92,mx=Math.min(innerWidth*(pendek?.5:.92),660),my=innerHeight*(pendek?.26:innerWidth>innerHeight?.33:$('#title').classList.contains('mn')?.16:.27),z=Math.min(mx/W,my/H_),d=Math.min(2.5,devicePixelRatio||1);
  v.width=W*z*d|0;v.height=H_*z*d|0;v.style.width=W*z+'px';v.style.height=H_*z+'px';c.setTransform(z*d,0,0,z*d,W/2*z*d,(Z_*.86+18)*z*d);c.font=fn;c.textAlign='center';c.lineJoin=c.lineCap='round';
  const tiap=(dy,f)=>{for(const a of HR){c.save();c.translate(a.x,a.y+dy);c.rotate(a.r);f(a);c.restore()}},garis=(dy,k,w)=>tiap(dy,a=>{c.strokeStyle=c.fillStyle=k;c.lineWidth=w;c.strokeText(a.h,0,0);c.fillText(a.h,0,0)});
  c.globalAlpha=.22;garis(30,LOGO_.g,30);c.globalAlpha=1;
  for(let y=20;y>=0;y-=4)garis(y,LOGO_.g,30);for(let y=14;y>=0;y-=2)garis(y,LOGO_.t,13);garis(0,LOGO_.b,13);
  tiap(0,a=>{const q=c.createLinearGradient(0,-Z_*.72,0,Z_*.1);q.addColorStop(0,'#fffef9');q.addColorStop(.6,LOGO_.k);q.addColorStop(1,'#ffd9ae');c.fillStyle=q;c.fillText(a.h,0,0)});
  // huruf u di Buntel punya muka: lengkungnya jadi senyum
  const u=HR.find(a=>a.h==='u'&&a.i===(pendek?9:1)&&(pendek||a.y>Z_*.5));if(u){c.save();c.translate(u.x,u.y);c.rotate(u.r);for(const s of[-1,1]){const x=s*u.w*.27;F(c,el(x,-Z_*.37,7.6,9.6),INK);F(c,el(x-2.4,-Z_*.37-3.4,3),'#fff');c.globalAlpha=.55;F(c,el(x+s*3,-Z_*.24,8,5),'#ff6f8d');c.globalAlpha=1}c.restore()}
  // caping nangkring di huruf K, bunga sepatu di ujung
  const k=HR[0];c.save();c.translate(k.x-k.w*.2,k.y-Z_*.68);c.rotate(-.24);c.scale(.78,.78);c.translate(0,150);BAJU.caping.g(c);c.restore();
  const l=HR[HR.length-1];c.save();c.translate(l.x+l.w*.42,l.y+2);c.scale(1.9,1.9);F(c,el(1,2,13,12),'rgba(58,26,51,.35)');kSepatu(c,0,0,11);c.restore()}
addEventListener('resize',()=>gambarLogo());
// Layar judul: bukan foto berjejer. Piaraanmu duduk di kardusnya seperti bos, paling besar dan paling jenuh warnanya.
// Warga lebih jauh dan lebih kecil, sibuk sendiri: Mbak Sri menyapu, Wak Kosim nongkrong di bangku warung sambil ngobrol sama Bu RT, Dek Ucup mengejar ayam.
ADEGAN.judul={w:3400,lb:()=>innerWidth>innerHeight,fokus:()=>innerWidth>innerHeight?862:662,get bawah(){const m=$('#menu');return m.hidden||innerWidth>innerHeight?0:m.offsetHeight+60},
 masuk(o){tampil(0,0,0);$('#title').hidden=false;$('#maker').hidden=true;mode='judul';$('#title').classList.toggle('mn',!$('#menu').hidden);gambarLogo();if(o==='menu')bukaMenu();if(o==='coba')bukaCoba();
  Object.assign(me,{d:S_.d,wear:S_.wear,x:600,y:752,s:1.32,z:0,bz:0,dir:1,hold:null,foam:[],dirt:0,karung:0,ox:0,mt:'ngantuk',noSh:1,path:null,eye:'open',et:0,arm:0});
  this.sr=npc('sri',{x:this.lb()?372:490,y:706,s:.7,dir:1});this.km=npc('kumis',{x:832,y:634,s:.62,dir:1,noSh:1});this.rt=npc('rt',{x:926,y:690,s:.68,dir:-1});this.uc=npc('ucup',{x:300,y:726,s:.56,dir:1,spd:230});
  this.ay={x:420,y:730,z:0,dir:1,t:0,run:1,s:.72};this.lr=0;this.jt=2;this.ob=1.2;this.bt=0},
 keluar(){$('#title').hidden=true;me.s=1;me.mt=null;me.noSh=0;mode=null},
 step(dt){const lb=this.lb(),kr=cam.x-140,kn=cam.x+VW+140;me.x=lb?cam.x+VW*.31:cam.x+VW*.4;me.s=lb?1.42:1.32;me.y=lb?770:758;if(lb)this.sr.x=me.x-272;
  // sesekali melirik malas, sesekali menguap
  this.jt-=dt;if(this.jt<0){this.jt=rnd(2.8,5);const z=R();if(z<.4){me.muka('happy',1.4);me.sv+=2}else if(z<.7){me.muka('closed',1.6,{mo:.9});me.sv+=1.4}else{this.lr=T+1.6;this.la=R()<.5?-1:1}}me.lx=lerp(me.lx||0,T<(this.lr||0)?this.la:0,1-Math.pow(.004,dt));
  for(const o of[this.sr,this.km,this.rt,this.uc])o.step(dt);
  this.bt+=dt;const a=sin(this.bt*5);this.sr.fx=.95;this.sr.arm=.34;this.sr.rot=.05+a*.025;if(a>.9&&R()<dt*26)par({x:this.sr.x+rnd(56,92),y:this.sr.y-4,vx:rnd(30,90),vy:rnd(-36,-8),l:.7,k:'debu',c:'#d9cbb6',r:rnd(8,15)});
  this.km.fx=.9;this.rt.fx=-.9;this.ob-=dt;if(this.ob<0){this.ob=rnd(1.6,2.8);const p=R()<.6?this.rt:this.km;p.muka(R()<.4?'happy':'open',1.2,{mo:.4,arm:R()<.5?.7:0})}
  // kejar-kejaran bolak-balik
  const u=this.uc,y=this.ay;if(!u.path){const k=u.dir>0;u.x=k?kn+60:kr-60;u.dir=k?-1:1;u.walk(k?kr:kn,u.y);y.x=u.x+(k?-104:104)}y.dir=u.dir;y.x+=u.dir*(226+sin(T*3)*34)*dt;y.t+=dt;y.y=730+sin(T*4)*5;u.muka('happy',.5,{arm:1,mo:.5})},
 draw(c,dt){gambarJauh(c,WD);gambarBg(c,'desa',WD,bgDesa);kopNpc(c);const sr=this.sr,s=me.s;petLain(c,this.km);
  petLain(c,this.rt);drawPet(c,sr);sapuA(c,sr.x+48*sr.s,sr.y-62*sr.s,sr.s*.92,-.5+sin(this.bt*5)*.32);drawAyam(c,this.ay);petLain(c,this.uc);partikel(c,dt);
  bayangG(c,me.x,me.y+4,250*s);isiKd(c,me.x-4*s,me.y,s*1.02,()=>{const y=me.y;me.y=y-16*s;drawPet(c,me);me.y=y},1);
  depanK(c,cam.x+4,H+26,2.5,1);if(this.lb())depanK(c,cam.x+VW-10,H+40,2.8,-1);
  malam(c,3400,.8,(lampuJ.desa||[]).map(([x,y,w,h])=>[x+w/2,y+h/2,140,'#ffb84a']))}};
ADEGAN.maker={w:1000,fokus:()=>500,
 masuk(o){mode='maker';this.br=o;this.rv=o==='baru'?0:1;tampil(0,0,1);$('#back span').textContent='Menu';$('#title').hidden=true;$('#maker').hidden=false;tahapM(0);Object.assign(me,{d:S_.d,wear:{},x:500,z:0,bz:0,s:1.5,dir:1,eye:'open',et:0,dirt:0,gd:.84,ex:0,eb:0,rot:0,hold:null,makan:null,noSh:0});gTab('w');if(o==='baru')mandiPertama()},
 keluar(){$('#maker').hidden=true;$('#tip').hidden=true;MDP=null;tombolLewati().hidden=true;me.s=1;me.foam=[];mode=null},
 step(){if(MDP){me.x=500;me.y=H-VH*.2;me.s=clamp(VH/600,1,1.6);return}const f=$('#maker form'),p=innerHeight<480&&innerWidth>innerHeight;me.x=p?cam.x+VW*.215:500;me.y=p?H-VH*.13:H-VH+(innerHeight-f.offsetHeight-22)/SC-54;me.s=p?VH/390:clamp((me.y-(H-VH))/330,.8,1.7)},
 draw(c,dt){if(MDP||this.rv<1){gubukMandi(c,dt);if(MDP)return;this.rv=Math.min(1,this.rv+dt/.7);const k=1-Math.pow(1-this.rv,3);c.save();c.beginPath();c.arc(me.x,me.y-110*me.s,k*Math.max(VW,VH)*1.1,0,TAU);c.clip();this.latar(c,dt);c.restore();return}this.latar(c,dt)},
 latar(c,dt){const y0=H-VH;['#ffd3db','#fff0ee','#ff9fb4','#fff0ee','#a9d99c','#fff0ee','#ffb9c6','#ff8fa8'].forEach((k,i)=>{const y=y0+(i-.4)*VH*.13+sin(T*.6+i)*6;F(c,P(`M-900,${y}Q-400,${y-34} 100,${y}T1100,${y}T2100,${y}V1200H-900Z`),k)});
  c.globalAlpha=.2;F(c,el(me.x+10,me.y+16,190*me.s/1.5,40),INK);c.globalAlpha=1;S(c,el(me.x,me.y+4,184*me.s/1.5,38),'#e4c07a',6);F(c,el(me.x,me.y-2,160*me.s/1.5,30),'#f3d79c');for(let i=-6;i<7;i++)L(c,P(`M${me.x+i*22*me.s/1.5},${me.y-26+abs(i)*2.4}l14,${48-abs(i)*5}`),'rgba(150,95,35,.25)',4);drawPet(c,me);partikel(c,dt);balon(c,me)},
 down(x,y){if(MDP){gosokP(x,y);return 1}if(me.kena(x,y)){me.jump();X.lompat();me.muka('happy',1)}return 1},move(x,y){gosokP(x,y)}};
const TABS={w:['Warna',WARNA,2],t:['Telinga',EAR,0],e:['Ekor',TAIL,0],c:['Corak',CORAK,0],m:['Mata',MATA,-1],h:['Hidung',()=>hidungU(S_.d),0],a:['Aksesoris',AKSES,0]};let mt='w';
const isiTab=k=>{const D=TABS[k][1];return typeof D==='function'?D():D},pilT=k=>k==='h'?hidungK(S_.d):S_.d[k];
function gTab(k){mt=k;$('#mtab').innerHTML=Object.entries(TABS).map(([a,v])=>`<button type="button" data-t="${a}" class="${a===k?'on':''}">${v[0]}</button>`).join('');const n=TABS[k][2],D=isiTab(k);$('#opsi').innerHTML=Object.entries(D).map(([o,v])=>`<button type="button" data-o="${o}" class="${pilT(k)===o?'on':''}"><canvas width="132" height="132"></canvas>${n<0?v:v[n]}</button>`).join('');
  document.querySelectorAll('#opsi button').forEach(b=>{const c=b.querySelector('canvas').getContext('2d'),d={...S_.d,[k]:b.dataset.o};c.translate(66,k==='h'?206:k==='m'||k==='w'?148:k==='a'?181:k==='t'?146:124);const s=k==='h'?1.36:k==='m'?.94:k==='w'?.74:k==='t'?.56:k==='a'?.86:.62;c.scale(s,s);if(k==='m')c.translate(0,20);if(k==='e')c.translate(18,0);drawPet(c,mini({d},{noSh:1,fx:k==='e'?.9:k==='h'?.06:.2,t:k==='a'?.3:0}))})}
$('#mtab').onclick=e=>{const b=e.target.closest('button');if(b){audio();X.klik();gTab(b.dataset.t);const o=$('#opsi'),n=o.querySelector('.on');if(n)o.scrollLeft=n.offsetLeft-o.offsetLeft-o.clientWidth/2+n.offsetWidth/2}};
$('#opsi').onclick=e=>{const b=e.target.closest('button');if(!b)return;audio();X.pop();S_.d[mt]=b.dataset.o;me.d=S_.d;me.sv+=2.6;me.muka('happy',.7);const x=$('#opsi').scrollLeft;gTab(mt);$('#opsi').scrollLeft=x};
const NAMA=['Klepon','Cimol','Onde','Moci','Getuk','Combro','Lemper','Cireng','Serabi','Risol','Bakwan','Cenil','Nastar','Lupis','Cilok','Wajik'];
$('#acak').onclick=()=>{audio();X.pop();for(const k in TABS)S_.d[k]=pick(Object.keys(isiTab(k)));me.d=S_.d;me.jump();gTab(mt)};
// dua tahap: bikin rupanya, lalu kasih nama
function tahapM(n){$('#rupa').hidden=!!n;$('#namai').hidden=!n;if(!n)return;usulan();me.muka('wow',1.6);me.talk('Namaku siapa?',3)}
function usulan(){const L_=[...NAMA].sort(()=>R()-.5).slice(0,4);$('#usul').innerHTML=L_.map(n=>`<button type="button">${n}</button>`).join('')+'<button type="button" data-u="1">Yang lain</button>'}
const namaJadi=()=>$('#nama').value.replace(/\s+/g,' ').trim().slice(0,12);
const tombolNama=()=>{const n=namaJadi();$('#jadi').textContent=n?`Halo, ${n}!`:'Pakai nama ini'};
$('#lnama').onclick=()=>{audio();X.klik();tahapM(1);tombolNama();if(!SENTUH)$('#nama').focus()};
$('#balikr').onclick=()=>{audio();X.klik();$('#nama').blur();tahapM(0)};
$('#usul').onclick=e=>{const b=e.target.closest('button');if(!b)return;audio();X.pop();if(b.dataset.u)return usulan();$('#nama').value=b.textContent;tombolNama();me.jump();me.muka('happy',1.2);me.talk(b.textContent+'?',1.6)};
$('#nama').addEventListener('input',()=>{tombolNama();me.sv+=1.2});
// papan ketik HP: naikkan kotaknya supaya tidak ketutup
if(window.visualViewport){const f=()=>{const v=visualViewport;document.documentElement.style.setProperty('--kb',Math.max(0,Math.round(innerHeight-v.height-v.offsetTop))+'px')};visualViewport.addEventListener('resize',f);visualViewport.addEventListener('scroll',f)}
$('#maker form').onsubmit=e=>{e.preventDefault();if(sceneName!=='maker'||tirai)return;if($('#namai').hidden)return $('#lnama').onclick();audio();const n=namaJadi();if(!n){X.kalah();me.talk('Kasih nama dulu, dong.');me.muka('open',1.4,{m:'sad'});return}
  cadangkan();S_.nama=n;S_.jadi=1;S_.lihat=BARU_V;S_.smp=sampahAwal();petiAda(S_);S_.hg=1;S_.hari=1;S_.tod=ATH.bangun+1;S_.hri=hriBaru();gantiMisi();X.menang();$('#nama').blur();me.d=S_.d;me.wear=S_.wear;potret();simpan();siapJudul();pergi('home');mauSambut(1500)};
// Buntel yang diganti tidak langsung hilang: disimpan satu, bisa dikembalikan dari Pengaturan
const KLAMA=KUNCI+'-lama';
const bacaLokal=k=>{try{const s=JSON.parse(localStorage.getItem(k));return s&&s.jadi?s:null}catch(e){return null}};
function cadangkan(){const s=bacaLokal(KUNCI);if(s&&s.id!==S_.id)try{localStorage.setItem(KLAMA,JSON.stringify(s))}catch(e){}}
function batalMaker(){const s=bacaLokal(KUNCI);S_=baru();if(s)pakaiSimpanan(s);me.d=S_.d;me.wear=S_.wear;siapJudul();pergi('judul','menu')}
function bukaMaker(){$('#title').hidden=true;pergi('temu')}
function masukRumah(){me.d=S_.d;me.wear=S_.wear;potret();pergi('home');simpan();mauSambut(1500)}

// ---------- INPUT ----------
let ptr=null;
new ResizeObserver(ukurBawah).observe($('#bawah'));
// dua jari: mencubit untuk zoom, digeser untuk melihat-lihat
const JR_=new Map();let CUB=null;
const jr2=()=>{const[a,b]=[...JR_.values()];return{d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,x:(a[0]+b[0])/2,y:(a[1]+b[1])/2}};
function jrLepas(e){JR_.delete(e.pointerId);if(CUB&&!JR_.size)CUB=null}
cv.addEventListener('wheel',e=>{if(!bisaZoom()||!$('#lapis').hidden)return;e.preventDefault();if(abs(e.deltaX)>abs(e.deltaY)){const X0=scene.x0||0;cam.tx=cam.x=scene.w-X0<=VW?cam.x:clamp(cam.x+e.deltaX/SC,X0,scene.w-VW);cam.manual=10}else setZoom((menata?Zt:ZU)*Math.exp(-clamp(e.deltaY*(e.deltaMode?30:1),-120,120)*.0016),e.clientX,e.clientY)},{passive:false});
cv.addEventListener('pointerdown',e=>{audio();JARI=e.pointerType==='mouse'?0:clamp(20/Zt,16,34);if(tirai||!scene)return;if(e.pointerType==='touch'){if(e.isPrimary)JR_.clear();JR_.set(e.pointerId,[e.clientX,e.clientY]);if(JR_.size===2&&bisaZoom()&&!(ptr&&ptr.h&&mode==='mandi')){if(ptr&&scene.up)scene.up(-1,-1,0);ptr=null;const j=jr2();CUB={d:j.d,z:menata?Zt:ZU,x:j.x,y:j.y}}if(CUB||JR_.size>1)return}cv.setPointerCapture?.(e.pointerId);const[x,y]=keDunia(e.clientX,e.clientY);if(kenaTitah(x,y)&&!DLG){X.pop();toast(`${TH.c} Sisa ${Math.ceil(TH.sisa)} detik.`);ptr=null;return}ptr={x:e.clientX,y:e.clientY,m:0,h:scene.down&&scene.down(x,y)}});
cv.addEventListener('pointermove',e=>{if(JR_.has(e.pointerId))JR_.set(e.pointerId,[e.clientX,e.clientY]);if(CUB){if(JR_.size>1){const j=jr2(),z=CUB.z*j.d/CUB.d;setZoom(z,j.x,j.y);const X0=scene.x0||0;if(scene.w-X0>VW)cam.tx=cam.x=clamp(cam.x-(j.x-CUB.x)/SC,X0,scene.w-VW);CUB.x=j.x}return}const[x,y]=keDunia(e.clientX,e.clientY);if(!ptr){if(e.pointerType==='mouse'&&me&&!me.path&&(mode===null||mode==='maker')){me.lx=clamp((x-me.x)/200,-1,1);me.ly=clamp((y-me.y+110)/200,-1,1)}return}
  const dx=e.clientX-ptr.x;if(!ptr.m&&Math.hypot(dx,e.clientY-ptr.y)>(e.pointerType==='mouse'?8:16))ptr.m=1;if(ptr.h)scene.move&&scene.move(x,y);else if(ptr.m&&mode!=='lomba'&&mode!=='judul'&&mode!=='maker'&&mode!=='temu'&&mode!=='kisah'){{const X0=scene.x0||0;cam.tx=scene.w-X0<=VW?(scene.w+X0-VW)/2:clamp(cam.tx-dx/SC,X0,scene.w-VW)}cam.x=cam.tx;cam.manual=mode==='mandi'||mode==='makan'||mode==='sosial'?1.6:10;ptr.x=e.clientX}});
const angkat=e=>{jrLepas(e);if(!ptr)return;const p=ptr;ptr=null;if(!scene)return;const[x,y]=keDunia(e.clientX,e.clientY);scene.up&&scene.up(x,y,!p.m);if(!p.h&&!p.m&&scene.tap){cam.manual=0;scene.tap(x,y);if(me.path&&!mode)tutEmit('jalan')}};
cv.addEventListener('pointerup',angkat);cv.addEventListener('pointercancel',e=>{jrLepas(e);if(ptr&&scene.up)scene.up(-1,-1,0);ptr=null});
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='Escape'){if(!$('#lapis').hidden)tutup();else if(!$('#tray').hidden)scene.batal?scene.batal():tray();return}if(!$('#lapis').hidden||!scene||tirai||DLG)return;if(mode==='lomba'&&scene.tombol){if(!e.repeat&&scene.tombol(e.key))e.preventDefault();return}
  if((e.key===' '||e.key==='Enter')&&mode==='lomba'&&!e.repeat){e.preventDefault();if(sceneName==='pancing'&&g&&g.st==='siap')return;scene.down(500,600)}
  if(/^Arrow/.test(e.key)&&mode===null&&me.y){e.preventDefault();const d={ArrowLeft:[-170,0],ArrowRight:[170,0],ArrowUp:[0,-60],ArrowDown:[0,60]}[e.key];me.walk(clamp(me.x+d[0],(scene.x0||0)+90,scene.w-90),clamp(me.y+d[1],655,812),330)}});
addEventListener('keyup',e=>{if(e.key===' '&&sceneName==='pancing'&&g)g.tahan=0});
$('#mulai').onclick=()=>{audio();X.menang();bukaMenu()};
function bukaMenu(){if(COBA)return bukaCoba();$('#mulai').hidden=true;$('#menu').hidden=false;$('#title').classList.add('mn');siapJudul();gambarLogo();ukurBawah()}
$('#lanjut').onclick=()=>{audio();if(tirai)return;if(!S_.jadi){X.klik();return bukaKode()}X.menang();masukRumah()};
$('#baru_').onclick=()=>{audio();X.klik();if(tirai)return;if(!S_.jadi)return bukaMaker();
  lembar('Game baru?',null,()=>`<div class="crt">${ic('ui:aku')}<p><b>${esc(S_.nama)}, level ${S_.lv}</b>Kalau mulai baru, dia digantikan Buntel yang baru.</p></div><p>${esc(S_.nama)} disimpan dulu di perangkat ini dan bisa dibalikin lewat Pengaturan. Cuma muat satu, jadi kalau mau aman, salin juga kodenya.</p><div class="aksi"><button class="kue" data-a="kode">Salin kode simpanan</button><button class="kue" data-a="tutup">Nggak jadi</button><button class="kue utama" data-a="barulagi">Mulai baru</button></div>`)};
AKSI.barulagi=()=>{tutup.f=null;tutup();simpan();if(BR&&BR.status!=='mati')BR.keluar(1);S_=baru();$('#nama').value='';bukaMaker()};
AKSI.lama=()=>{const s=bacaLokal(KLAMA);if(!s)return;lembar('Balikin '+String(s.nama).slice(0,12)+'?',null,()=>`<p><b>${esc(String(s.nama).slice(0,12))}</b>, level ${+s.lv||1}, bakal dimainkan lagi.${S_.jadi?` ${esc(S_.nama)} gantian yang disimpan, jadi nggak ada yang hilang.`:''}</p><div class="aksi"><button class="kue" data-a="tutup">Nggak jadi</button><button class="kue utama" data-a="lamaya">Balikin</button></div>`)};
AKSI.lamaya=()=>{const s=bacaLokal(KLAMA);if(!s)return;tutup.f=null;tutup();if(S_.jadi)simpan();const kini=bacaLokal(KUNCI);if(BR&&BR.status!=='mati')BR.keluar(1);pakaiSimpanan(s);try{kini?localStorage.setItem(KLAMA,JSON.stringify(kini)):localStorage.removeItem(KLAMA)}catch(e){}X.menang();masukRumah()};
AKSI.kemenu=()=>{tutup.f=null;tutup();if(mode&&scene.batal&&mode!=='rt')scene.batal();simpan();TUT=null;tutTampil();pandu();siapJudul();pergi('judul','menu')};
$('#pilihan').onclick=()=>{audio();X.klik();setelan()};
// tombol ini cuma muncul di perangkat yang bahasanya bukan Indonesia atau serumpunnya
{const b=$('#inggrisb');b.hidden=BHS_==='en'||(navigator.languages||[navigator.language||'id']).some(l=>/^(id|ms|jv|su|in)\b/i.test(l));b.onclick=()=>{audio();AKSI.bhs('en')}}
// browser cuma mau menutup tab yang dibuka oleh skrip, jadi selalu ada layar pamit yang jelas
$('#keluarg').onclick=()=>{audio();X.kalah();simpan();kirim();if(BR&&BR.status!=='mati')BR.keluar(1);const w=$('#dadah'),c=w.querySelector('canvas').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,440,440);c.translate(220,410);c.scale(1.5,1.5);drawPet(c,mini({d:S_.d,wear:S_.wear},{noSh:1,eye:'happy',arm:1}));w.querySelector('p').textContent=S_.jadi?`${S_.nama} sudah kesimpan. ${window.APK?'Aplikasinya':'Tab ini'} aman ditutup.`:window.APK?'Sampai ketemu lagi.':'Sampai ketemu lagi. Tab ini aman ditutup.';w.hidden=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});A.c&&setTimeout(()=>$('#dadah').hidden||A.c.suspend(),900);setTimeout(()=>{try{window.close()}catch(e){}},700)};
$('#dadah button').onclick=()=>{$('#dadah').hidden=true;A.c&&A.c.resume();audio();X.klik()};

// ---------- PUTARAN ----------
let akhir=0,sv=0,kr=0,rata=0,tq=-1.5,bukaS=0,FT=0;
// Waktu jendela terbuka, hitungan dunianya cukup 12 kali per detik. Gambarnya berhenti dulu selama jendelanya muncul,
// dan di HP yang sudah turun ke 30 bingkai gambarnya diam terus sampai jendelanya ditutup (toh ketutup).
// Di layar 120 Hz tetap 60 bingkai: mata tidak melihat bedanya di game ini, tapi HP kerja setengahnya.
function bingkai(ts){requestAnimationFrame(bingkai);const santai=!$('#lapis').hidden||!!$('#iklan:not([hidden])'),lam=TKG[TK][1]===30,jr=ts-akhir;if(jr<(santai?80:lam?27:9.5))return;const asli=jr/1000||.016,dt=Math.min(santai?.1:.05,asli);akhir=ts;FR++;FT=asli;
  if(!santai)bukaS=0;else if(!bukaS)bukaS=ts;
  // ukur lajunya cuma waktu main biasa: tidak waktu tirai, jendela, atau sedetik sesudah pindah tempat
  if(santai||tirai){rata=0;tq=-1.2}else if(asli<.25){tq+=asli;if(tq>0){rata=rata?lerp(rata,asli,.04):asli;if(tq>2.4&&rata>(lam?.041:.0215)){tq=-1.2;rata=0;turunTk()}}}
  langkah(dt);const w=performance.now();if(gbrU||tirai||!(santai&&(lam||ts-bukaS<380))&&w>=tahG){gbrU=0;lukisan(dt)}kacaStep();
  if(!santai&&!tirai&&!me.path&&mode!=='lomba'&&FR%(lam?3:5)===0&&performance.now()-w<9)siapIkon()}
// IKON disiapkan sedikit-sedikit waktu HP menganggur, supaya jendela yang baru pertama dibuka tidak menggambar 20 ikon sekaligus
let IKA=null;function siapIkon(){if(!IKA)IKA=typeof IKAWAL==='string'?IKAWAL.split(';').map(s=>s.split('|')):[];const q=IKA.shift();if(!q)return;const w=Math.round(+q[1]*Math.min(2,devicePixelRatio||1));if(!IKJ.has(q[0]+'|'+w))try{urlIc(q[0],w)}catch(e){}}
function langkah(dt){T+=dt;const L_=TM.filter(a=>a[0]<=T);TM=TM.filter(a=>a[0]>T);for(const a of L_)a[1]();musik();
  waktuStep(dt);kabarBaru();DLG&&DLG.step(dt);if(S_.jadi&&mode!=='judul'){sv+=dt;kr+=dt;if(sv>5){sv=0;hud();simpan()}if(kr>20){kr=0;kirim()}}
  if(cam.manual>0)cam.manual=Math.max(0,cam.manual-dt);
  me.step(dt);sifatStep(dt);isengStep(dt);tuyulStep(dt);sitaCek();kapStep(dt);BR&&BR.step(dt);scene.step&&scene.step(dt);panduStep(dt);kamera(0,dt);tajamStep(dt);
  if(tirai){tirai.t+=dt*2.6;if(tirai.t>=1&&!tirai.d){tirai.d=1;tirai.n=0;tirai.ganti()}
    // tirainya baru dibuka sesudah tempat barunya selesai digambar, jadi bukaannya tidak patah-patah
    if(tirai.d&&!tirai.b){tirai.n++;tirai.t=1;if(tirai.n>2&&(FT<.042||tirai.n>8))tirai.b=1}
    if(tirai.t>=2)tirai=null}}
function lukisan(dt){layarnya();C.fillStyle='#ff9fb4';C.fillRect(0,0,innerWidth,innerHeight);dunia();scene.draw(C,dt);
  if(pegang&&pegang.x){C.save();C.translate(pegang.x,pegang.y);C.rotate(sin(T*8)*.06);if(pegang.k.startsWith('it:')){const I=ITEM[pegang.k.slice(3)];if(!I.z)C.translate(0,I.h/2);I.g(C);I.live&&I.live(C,T,{})}else ikon(C,pegang.k,92);C.restore()}
  if(mode==='mandi'&&ptr&&ptr.h&&alat){const[x,y]=[ptr.lx||0,ptr.ly||0];if(x){C.save();C.translate(x,y);if(alat==='gayung')C.rotate(-.7);ikon(C,'ui:'+alat,92);C.restore()}}
  if(tirai){const t=tirai.t;layarnya();const w=innerWidth,h=innerHeight,m=Math.hypot(w,h)/2+90,u=t<1?1-t:t-1,r=m*u*u,cx=w/2,cy=h*.52;for(const[a,k]of[[0,'#ff8fa8'],[26,'#fff8ee'],[52,'#ff8fa8'],[78,'#ffc7d2']]){const q=new Path2D();q.rect(0,0,w,h);q.addPath(el(cx,cy,r+a*(u>.02?1:0)));C.fillStyle=k;C.fill(q,'evenodd')}}}
cv.addEventListener('pointerdown',e=>{if(ptr)[ptr.lx,ptr.ly]=keDunia(e.clientX,e.clientY)});cv.addEventListener('pointermove',e=>{if(ptr)[ptr.lx,ptr.ly]=keDunia(e.clientX,e.clientY)});
// waktu layar berputar ukurannya berubah berkali-kali: yang pertama langsung diikuti, sisanya cukup sekali di akhir.
// Sesudahnya gambar latar dibuat ulang, jadi penilai kecepatan HP diistirahatkan dulu supaya gambarnya tidak ikut diburamkan.
{let t=0,a=-1e4;const f=()=>{a=performance.now();rata=0;tq=-2.5;ukur()};addEventListener('resize',()=>{clearTimeout(t);if(performance.now()-a>400)f();else t=setTimeout(f,140)})}
addEventListener('visibilitychange',()=>{if(document.hidden){simpan();kirim();A.c&&A.c.suspend()}else A.c&&A.c.resume()});addEventListener('pagehide',()=>{simpan();kirim()});

// di HP: layar penuh supaya bilah alamat browser tidak makan tempat
{const b=$('#penuhb'),u=()=>{b.hidden=!!window.APK||!SENTUH||!document.fullscreenEnabled||!!document.fullscreenElement||matchMedia('(display-mode:standalone)').matches};b.onclick=()=>{audio();X.klik();document.documentElement.requestFullscreen({navigationUI:'hide'}).then(()=>setTimeout(u,200),()=>toast('Browser ini nggak bisa layar penuh.'))};document.addEventListener('fullscreenchange',u);u()}
function siapJudul(){const b=$('#mulai');b.disabled=false;b.innerHTML=`<span>${COBA?'Pilih mini game':'Ketuk untuk mulai'}</span>`;const l=$('#lanjut'),c=l.querySelector('canvas').getContext('2d');l.querySelector('canvas').hidden=!S_.jadi;l.querySelector('small').textContent=S_.jadi?`${S_.nama}, level ${S_.lv}`:'Punya kode simpanan? Tempel di sini';l.style.order=S_.jadi?0:1;$('#baru_').style.background=S_.jadi?'':'var(--kunyit)';l.style.background=S_.jadi?'':'var(--santan)';$('#keluarg').parentNode.style.order=2;$('#penuhb').style.order=3;$('#inggrisb').style.order=4;
  if(S_.jadi){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,116,116);c.translate(58,146);c.scale(.76,.76);drawPet(c,mini({d:S_.d,wear:S_.wear},{noSh:1}))}}
function pakaiSimpanan(s){S_=rapikan(s);
  // pemain lama yang sudah punya baju dapat lemari plastik gratis, karena sekarang ganti baju lewat lemari
  if(S_.lihat<14&&!S_.lmr0){S_.lmr0=1;if(S_.baju.length&&!LMRI.some(k=>S_.inv[k]>0||S_.items.some(i=>i.k===k)))S_.inv.lemariplastik=1}S_.hari=S_.hg;gantiMisi();me.d=S_.d;me.wear=S_.wear}
async function boot(d){d=d&&d.jadi?d:null;try{const q=JSON.parse(localStorage.getItem('buntel-suara'));if(q)[A.sfx,A.musik,A.alam=true]=q}catch(e){}
  let s=d;if(!s)try{s=JSON.parse(localStorage.getItem(KUNCI))}catch(e){lokal=false}
  S_=baru();me=new Pet(S_.d,{});if(COBA)mulaiCoba();else if(s&&s.jadi)pakaiSimpanan(s);ukur();pergi('judul');requestAnimationFrame(bingkai);
  try{await Promise.race([Promise.all(['400 30px "Cherry Bomb One"','500 20px Fredoka','800 20px Fredoka'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))]);PLC.clear();lap.clear();spr.clear();UBN.clear()}catch(e){}
  // huruf papan nama yang telat datang di jaringan pelan: gambar ulang sekali lagi begitu siap
  document.fonts.ready.then(()=>{PLC.clear();lap.clear();spr.clear();UBN.clear();gambarLogo()}).catch(()=>{});
  if(S_.jadi)siapJudul();else setTimeout(siapJudul,4500);
  const t0=S_.t,r=await awan();const di=()=>sceneName==='judul';
  if(!r){if(!S_.jadi)siapJudul();return}
  if(r.s&&r.s.jadi&&(!S_.jadi||r.s.id!==S_.id||r.s.t>t0+3000)){if(!di())return tawar(r);if(!S_.jadi||r.s.t>t0)pakaiSimpanan(r.s)}db=r.ref;
  kotor=S_.jadi?true:false;simpanDi='akun kamu';if(di())siapJudul()}
function tawar(r){lembar('Ada simpanan lain',null,()=>`<p>Di akun kamu ada <b>${esc(r.s.nama)}</b>, level ${+r.s.lv||1}, disimpan ${new Date(+r.s.t||0).toLocaleString('id-ID',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}. Mau lanjut sama yang mana?</p><div class="aksi"><button class="kue" data-a="tawar|0">${esc(S_.nama)} yang ini</button><button class="kue utama" data-a="tawar|1">${esc(r.s.nama)} dari akun</button></div>`);AKSI.tawar=k=>{tutup();db=r.ref;simpanDi='akun kamu';if(k==='1'){pakaiSimpanan(r.s);masukRumah()}else kotor=true}}
{const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>S_&&S_.jadi?JSON.parse(JSON.stringify(S_)):{});if(h&&h.ready)h.ready(boot);else boot(h&&h.data)}

// ARAH LAYAR: pilihan di Pengaturan. Auto = ikut miringnya HP, selain itu dikunci.
// Langkahnya sengaja satu-satu dan dibatasi waktunya: HP bisa macet kalau disuruh masuk layar penuh sambil memutar layar,
// dan ada HP yang tidak pernah menjawab permintaan kunci. Di aplikasi biasanya langsung bisa dikunci tanpa minta layar penuh.
const ARAHL={auto:0,tegak:'portrait',datar:'landscape'},bisaArah=()=>SENTUH&&!!(screen.orientation&&screen.orientation.lock);
const arahI=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}},jedaMs=ms=>new Promise(r=>setTimeout(r,ms)),batasi=(p,ms)=>Promise.race([p,jedaMs(ms).then(()=>{throw 0})]);
let ARHP='auto',arhP=0,arhC=0,arhS=0,arhU=0;
{const k=arahI('buntel-arah2');arahI('buntel-arah',null);
 // PENGAMAN: tandanya baru dihapus kalau game masih jalan sesudah layarnya dikunci. Kalau tandanya masih ada waktu dibuka, berarti tadi macet: balik ke auto.
 if(arahI('buntel-arah-coba')){arahI('buntel-arah-coba',null);arahI('buntel-arah2','auto');setTimeout(()=>toast('Arah layarnya balik ke auto putar, soalnya tadi macet.'),2500)}else if(ARAHL[k])ARHP=k}
const pasSudah=()=>innerWidth===innerHeight||(innerWidth>innerHeight)===(ARHP==='datar');
// dianggap berhasil kalau layarnya memang sudah menghadap ke sana, walau HP-nya tidak menjawab
const kunciA=async()=>{try{await batasi(screen.orientation.lock(ARAHL[ARHP]),1800);return 1}catch(e){return e===0&&pasSudah()?1:0}};
async function pasangArah(sentuh){if(!bisaArah())return 0;const u=++arhU,beda=()=>u!==arhU;
 if(!ARAHL[ARHP]){try{screen.orientation.unlock()}catch(e){}if(arhP&&document.fullscreenElement){arhP=0;await jedaMs(450);if(!beda())document.exitFullscreen().catch(()=>{})}return 1}
 arahI('buntel-arah-coba','1');clearTimeout(arhS);
 try{if(await kunciA())return 1;
  if(beda()||!sentuh||document.fullscreenElement||!document.fullscreenEnabled)return 0;
  try{await batasi(document.documentElement.requestFullscreen({navigationUI:'hide'}),1500);arhP=1}catch(e){return 0}
  await jedaMs(450);return beda()?1:await kunciA()}
 finally{if(!beda()){const f=FR;arhS=setTimeout(()=>{if(FR>f)arahI('buntel-arah-coba',null)},2500)}}}
AKSI.arah=async k=>{if(k===ARHP||!(k in ARAHL)||AKSI.arah.t)return;AKSI.arah.t=1;ARHP=k;arhC=9;arahI('buntel-arah2',k);lembar.segar();
 let ok=0;try{ok=await pasangArah(1)}finally{AKSI.arah.t=0}if(ok)return;
 ARHP='auto';arahI('buntel-arah2','auto');if($('#isi [data-a^="arah|"]'))lembar.segar();pasangArah(0);toast('Nggak bisa dikunci dari sini. Pakai kunci putar di HP-mu, ya.')};
if(ARAHL[ARHP]&&bisaArah()){pasangArah(0).then(ok=>{if(!ok)arhC=1})}
// pilihan yang tersimpan dipasang lagi di sentuhan pertama
addEventListener('click',()=>{if(arhC===1){arhC=9;if(ARAHL[ARHP])pasangArah(1)}});
// kalau pemain keluar sendiri, itu bukan macet
addEventListener('pagehide',()=>arahI('buntel-arah-coba',null));
