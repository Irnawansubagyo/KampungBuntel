// ===================================================================
// JUDUL, PEMBUATAN PET, INPUT, PUTARAN UTAMA
// ===================================================================
ADEGAN.judul={w:3400,fokus:()=>330,
 masuk(){tampil(0,0,0);$('#title').hidden=false;$('#maker').hidden=true;mode='judul';Object.assign(me,{d:S_.d,wear:S_.wear,x:330,y:762,s:1.15,z:0,bz:0,dir:1,hold:null,foam:[],dirt:0,karung:0,ox:0});this.o=[npc('ucup',{ox:-150,y:796}),npc('sri',{ox:160,y:716,dir:-1}),npc('kumis',{ox:362,y:742,dir:-1}),npc('rt',{ox:-345,y:735}),new Pet({w:'klepon',t:'gajah',e:'rubah',c:'totol',m:'bulat'},{wear:{head:'caping'},ox:560,y:716,dir:-1}),new Pet({w:'arang',t:'kucing',e:'kucing',c:'celup',m:'ngantuk'},{wear:{body:'syal'},ox:-545,y:712})];this.ay={x:0,y:806,z:0,dir:-1,t:0,run:0,s:.9};this.jt=1},
 keluar(){$('#title').hidden=true;me.s=1;mode=null},
 step(dt){for(const p of[me,...this.o])p.x=cam.x+VW/2+p.ox;this.ay.x=cam.x+VW/2+232;for(const o of this.o)o.step(dt);this.jt-=dt;if(this.jt<0){this.jt=rnd(.6,1.4);const p=pick([me,me,...this.o]);p.muka('happy',1.3,{arm:1});p.jump(rnd(260,430))}},
 draw(c,dt){gambarJauh(c,WD);gambarBg(c,'desa',WD,bgDesa);[me,...this.o].sort((a,b)=>a.y-b.y).forEach(p=>drawPet(c,p));drawAyam(c,this.ay);partikel(c,dt);malam(c,3400,.8,(lampuJ.desa||[]).map(([x,y,w,h])=>[x+w/2,y+h/2,140,'#ffb84a']))}};
ADEGAN.maker={w:1000,fokus:()=>500,
 masuk(){mode='maker';tampil(0,0,0);$('#maker').hidden=false;Object.assign(me,{d:S_.d,wear:{},x:500,z:0,bz:0,s:1.5,dir:1,eye:'open',et:0,dirt:0});gTab('w')},
 keluar(){$('#maker').hidden=true;me.s=1;mode=null},
 step(){const f=$('#maker form'),p=innerHeight<480&&innerWidth>innerHeight;me.x=p?cam.x+VW*.215:500;me.y=p?H-VH*.13:H-VH+(innerHeight-f.offsetHeight-22)/SC-54;me.s=p?VH/390:clamp((me.y-(H-VH))/330,.8,1.7)},
 draw(c,dt){const y0=H-VH;['#ffd3db','#fff0ee','#ff9fb4','#fff0ee','#a9d99c','#fff0ee','#ffb9c6','#ff8fa8'].forEach((k,i)=>{const y=y0+(i-.4)*VH*.13+sin(T*.6+i)*6;F(c,P(`M-900,${y}Q-400,${y-34} 100,${y}T1100,${y}T2100,${y}V1200H-900Z`),k)});
  c.globalAlpha=.2;F(c,el(me.x+10,me.y+16,190*me.s/1.5,40),INK);c.globalAlpha=1;S(c,el(me.x,me.y+4,184*me.s/1.5,38),'#e4c07a',6);F(c,el(me.x,me.y-2,160*me.s/1.5,30),'#f3d79c');for(let i=-6;i<7;i++)L(c,P(`M${me.x+i*22*me.s/1.5},${me.y-26+abs(i)*2.4}l14,${48-abs(i)*5}`),'rgba(150,95,35,.25)',4);drawPet(c,me);partikel(c,dt)},
 down(x,y){if(me.kena(x,y)){me.jump();X.lompat();me.muka('happy',1)}return 1}};
const TABS={w:['Warna',WARNA,2],t:['Telinga',EAR,0],e:['Ekor',TAIL,0],c:['Corak',CORAK,0],m:['Mata',MATA,-1]};let mt='w';
function gTab(k){mt=k;$('#mtab').innerHTML=Object.entries(TABS).map(([a,v])=>`<button type="button" data-t="${a}" class="${a===k?'on':''}">${v[0]}</button>`).join('');const[,D,n]=TABS[k];$('#opsi').innerHTML=Object.entries(D).map(([o,v])=>`<button type="button" data-o="${o}" class="${S_.d[k]===o?'on':''}"><canvas width="132" height="132"></canvas>${n<0?v:v[n]}</button>`).join('');
  document.querySelectorAll('#opsi button').forEach(b=>{const c=b.querySelector('canvas').getContext('2d'),d={...S_.d,[k]:b.dataset.o};c.translate(66,k==='m'||k==='w'?148:k==='t'?146:124);const s=k==='m'?.94:k==='w'?.74:k==='t'?.56:.62;c.scale(s,s);if(k==='m')c.translate(0,20);if(k==='e')c.translate(18,0);drawPet(c,mini({d},{noSh:1,fx:k==='e'?.9:.2}))})}
$('#mtab').onclick=e=>{const b=e.target.closest('button');if(b){audio();X.klik();gTab(b.dataset.t)}};
$('#opsi').onclick=e=>{const b=e.target.closest('button');if(!b)return;audio();X.pop();S_.d[mt]=b.dataset.o;me.d=S_.d;me.sv+=2.6;me.muka('happy',.7);const x=$('#opsi').scrollLeft;gTab(mt);$('#opsi').scrollLeft=x};
const NAMA=['Klepon','Cimol','Onde','Buntel','Moci','Getuk','Combro','Lemper','Cireng','Serabi','Risol','Bakwan'];
$('#acak').onclick=()=>{audio();X.pop();for(const k in TABS)S_.d[k]=pick(Object.keys(TABS[k][1]));me.d=S_.d;me.jump();$('#nama').value=pick(NAMA);gTab(mt)};
$('#maker form').onsubmit=e=>{e.preventDefault();audio();S_.nama=$('#nama').value.trim()||pick(NAMA);S_.jadi=1;S_.bab=1;S_.lihat=BARU_V;S_.smp=sampahAwal();mulaiBab();S_.h0=lokalHari();S_.hari=1;gantiMisi();X.menang();$('#nama').blur();masukRumah();const my=S_;setTimeout(()=>{if(S_===my&&sceneName==='home'){me.talk(`Halo! Aku ${S_.nama}. Ini… rumah kita?`,4);pandu(S_.tugas[0])}},1700)};
function bukaMaker(){$('#title').hidden=true;pergi('maker')}
function masukRumah(){me.d=S_.d;me.wear=S_.wear;potret();pergi('home');simpan()}

// ---------- INPUT ----------
let ptr=null;
new ResizeObserver(ukurBawah).observe($('#bawah'));
cv.addEventListener('pointerdown',e=>{audio();JARI=e.pointerType==='mouse'?0:20;if(tirai||!scene)return;cv.setPointerCapture?.(e.pointerId);const[x,y]=keDunia(e.clientX,e.clientY);ptr={x:e.clientX,y:e.clientY,m:0,h:scene.down&&scene.down(x,y)}});
cv.addEventListener('pointermove',e=>{const[x,y]=keDunia(e.clientX,e.clientY);if(!ptr){if(e.pointerType==='mouse'&&me&&!me.path&&(mode===null||mode==='maker')){me.lx=clamp((x-me.x)/200,-1,1);me.ly=clamp((y-me.y+110)/200,-1,1)}return}
  const dx=e.clientX-ptr.x;if(!ptr.m&&Math.hypot(dx,e.clientY-ptr.y)>(e.pointerType==='mouse'?8:16))ptr.m=1;if(ptr.h)scene.move&&scene.move(x,y);else if(ptr.m&&mode!=='lomba'&&mode!=='judul'&&mode!=='maker'){cam.tx=clamp(cam.tx-dx/SC,0,Math.max(0,scene.w-VW));cam.x=cam.tx;cam.manual=10;ptr.x=e.clientX}});
const angkat=e=>{if(!ptr)return;const p=ptr;ptr=null;if(!scene)return;const[x,y]=keDunia(e.clientX,e.clientY);scene.up&&scene.up(x,y,!p.m);if(!p.h&&!p.m&&scene.tap){cam.manual=0;scene.tap(x,y)}};
cv.addEventListener('pointerup',angkat);cv.addEventListener('pointercancel',()=>{if(ptr&&scene.up)scene.up(-1,-1,0);ptr=null});
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='Escape'){if(!$('#lapis').hidden)tutup();else if(!$('#tray').hidden)scene.batal?scene.batal():tray();return}if(!$('#lapis').hidden||!scene||tirai)return;if((e.key===' '||e.key==='Enter')&&mode==='lomba'&&!e.repeat){e.preventDefault();if(sceneName==='pancing'&&g&&g.st==='siap')return;scene.down(500,600)}
  if(/^Arrow/.test(e.key)&&mode===null&&me.y){e.preventDefault();const d={ArrowLeft:[-170,0],ArrowRight:[170,0],ArrowUp:[0,-60],ArrowDown:[0,60]}[e.key];me.walk(clamp(me.x+d[0],90,scene.w-90),clamp(me.y+d[1],655,812),330)}});
addEventListener('keyup',e=>{if(e.key===' '&&sceneName==='pancing'&&g)g.tahan=0});
$('#mulai').onclick=()=>{audio();X.menang();if(S_.jadi)masukRumah();else bukaMaker()};

// ---------- PUTARAN ----------
let akhir=0,sv=0,kr=0,rata=.016,tq=0;
// waktu lembar terbuka, dunia di belakangnya cukup 12 bingkai per detik: hemat baterai
function bingkai(ts){requestAnimationFrame(bingkai);const santai=!$('#lapis').hidden||!!$('#iklan:not([hidden])');if(santai&&ts-akhir<80)return;const asli=(ts-akhir)/1000||.016,dt=Math.min(santai?.1:.05,asli);akhir=ts;FR++;
  if(asli<.25&&!santai){rata=lerp(rata,asli,.03);tq+=asli;if(rata>.027&&tq>3&&DPR>1){MUTU=Math.max(1,DPR-.35);tq=0;rata=.016;ukur()}}langkah(dt);lukisan(dt)}
function langkah(dt){T+=dt;const L_=TM.filter(a=>a[0]<=T);TM=TM.filter(a=>a[0]>T);for(const a of L_)a[1]();musik();
  waktuStep(dt);ceritaStep();if(S_.jadi&&mode!=='judul'){if(mode!=='lomba'&&$('#lapis').hidden){const s=S_.st;s.perut=Math.max(0,s.perut-dt*.075);s.bersih=Math.max(0,s.bersih-dt*.05);s.senang=Math.max(0,s.senang-dt*.06)}S_.gali=Math.min(8,S_.gali+dt/22);sv+=dt;kr+=dt;if(sv>5){sv=0;hud();simpan()}if(kr>20){kr=0;kirim()}}
  if(cam.manual>0)cam.manual=Math.max(0,cam.manual-dt);
  me.step(dt);BR&&BR.step(dt);scene.step&&scene.step(dt);panduStep(dt);kamera(0,dt);
  if(tirai){tirai.t+=dt*2.6;if(tirai.t>=1&&!tirai.d){tirai.d=1;tirai.ganti()}if(tirai.t>=2)tirai=null}}
function lukisan(dt){layarnya();C.fillStyle='#ff9fb4';C.fillRect(0,0,innerWidth,innerHeight);dunia();scene.draw(C,dt);
  if(pegang&&pegang.x){C.save();C.translate(pegang.x,pegang.y);C.rotate(sin(T*8)*.06);if(pegang.k.startsWith('it:')){const I=ITEM[pegang.k.slice(3)];if(!I.z)C.translate(0,I.h/2);I.g(C);I.live&&I.live(C,T,{})}else ikon(C,pegang.k,92);C.restore()}
  if(mode==='mandi'&&ptr&&alat){const[x,y]=[ptr.lx||0,ptr.ly||0];if(x){C.save();C.translate(x,y);if(alat==='gayung')C.rotate(-.7);ikon(C,'ui:'+alat,92);C.restore()}}
  if(tirai){const t=tirai.t;layarnya();const w=innerWidth,h=innerHeight,m=Math.hypot(w,h)/2+90,u=t<1?1-t:t-1,r=m*u*u,cx=w/2,cy=h*.52;for(const[a,k]of[[0,'#ff8fa8'],[26,'#fff8ee'],[52,'#ff8fa8'],[78,'#ffc7d2']]){const q=new Path2D();q.rect(0,0,w,h);q.addPath(el(cx,cy,r+a*(u>.02?1:0)));C.fillStyle=k;C.fill(q,'evenodd')}}}
cv.addEventListener('pointerdown',e=>{if(ptr)[ptr.lx,ptr.ly]=keDunia(e.clientX,e.clientY)});cv.addEventListener('pointermove',e=>{if(ptr)[ptr.lx,ptr.ly]=keDunia(e.clientX,e.clientY)});
addEventListener('resize',ukur);addEventListener('visibilitychange',()=>{if(document.hidden){simpan();kirim();A.c&&A.c.suspend()}else A.c&&A.c.resume()});addEventListener('pagehide',()=>{simpan();kirim()});

// di HP: layar penuh supaya bilah alamat browser tidak makan tempat
{const b=$('#penuhb'),u=()=>{b.hidden=!SENTUH||!document.fullscreenEnabled||!!document.fullscreenElement||matchMedia('(display-mode:standalone)').matches};b.onclick=()=>{audio();X.klik();document.documentElement.requestFullscreen({navigationUI:'hide'}).then(()=>setTimeout(u,200),()=>toast('Browser ini nggak bisa layar penuh.'))};document.addEventListener('fullscreenchange',u);u()}
$('#punya').onclick=()=>{audio();X.klik();bukaKode()};
function siapJudul(){$('#punya').hidden=!!S_.jadi;const b=$('#mulai');b.disabled=false;b.textContent=S_.jadi?`Lanjut sama ${S_.nama}`:'Mulai'}
function pakaiSimpanan(s){S_=rapikan(s);if(!S_.tugas){S_.bab=1;mulaiBab()}if(!S_.h0)S_.h0=lokalHari()-S_.hari+1;if(S_.tugas.every(q=>q.c>=q.n))CERITA=3;gantiMisi();me.d=S_.d;me.wear=S_.wear}
async function boot(d){d=d&&d.jadi?d:null;try{const q=JSON.parse(localStorage.getItem('buntel-suara'));if(q)[A.sfx,A.musik]=q}catch(e){}
  let s=d;if(!s)try{s=JSON.parse(localStorage.getItem(KUNCI))}catch(e){lokal=false}
  S_=baru();me=new Pet(S_.d,{});if(s&&s.jadi)pakaiSimpanan(s);ukur();pergi('judul');requestAnimationFrame(bingkai);
  try{await Promise.race([document.fonts.load('400 30px "Mochiy Pop One",sans-serif'),new Promise(r=>setTimeout(r,2500))]);lap.clear();spr.clear()}catch(e){}
  if(S_.jadi)siapJudul();else setTimeout(siapJudul,4500);
  const t0=S_.t,r=await awan();const di=()=>sceneName==='judul';
  if(!r){if(!S_.jadi)siapJudul();return}
  if(r.s&&r.s.jadi&&(!S_.jadi||r.s.id!==S_.id||r.s.t>t0+3000)){if(!di())return tawar(r);if(!S_.jadi||r.s.t>t0)pakaiSimpanan(r.s)}db=r.ref;
  kotor=S_.jadi?true:false;simpanDi='akun kamu';if(di())siapJudul()}
function tawar(r){lembar('Ada simpanan lain',null,()=>`<p>Di akun kamu ada <b>${esc(r.s.nama)}</b>, level ${+r.s.lv||1}, disimpan ${new Date(+r.s.t||0).toLocaleString('id-ID',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}. Mau lanjut sama yang mana?</p><div class="aksi"><button class="kue" data-a="tawar|0">${esc(S_.nama)} yang ini</button><button class="kue utama" data-a="tawar|1">${esc(r.s.nama)} dari akun</button></div>`);AKSI.tawar=k=>{tutup();db=r.ref;simpanDi='akun kamu';if(k==='1'){pakaiSimpanan(r.s);masukRumah()}else kotor=true}}
{const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>S_&&S_.jadi?JSON.parse(JSON.stringify(S_)):{});if(h&&h.ready)h.ready(boot);else boot(h&&h.data)}
