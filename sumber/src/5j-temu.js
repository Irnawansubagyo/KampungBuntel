// ===================================================================
// MALAM ITU: menemukan makhluk dekil di kardus, ngasih makan, bawa pulang, mandiin
// ===================================================================
Object.defineProperty(WARNA,'lumpur',{value:['#8f7a68','#a8937f','Lumpur'],enumerable:false});
// pisang yang tinggal diseret: melayang pelan, dan titik-titik kecil menunjukkan arahnya selama belum dipegang
function pisangLayang(c,x,y,tx,ty,pegang){const u=.5+.5*sin(T*3.2);c.save();c.globalAlpha=.2+.1*u;F(c,el(x,y,74+u*8),'#ffe9a8');c.globalAlpha=.32;F(c,el(x,y,52+u*5),'#fff3c9');c.globalAlpha=1;
 if(!pegang)for(let i=0;i<5;i++){const k=((T*.45+i/5)%1),e=.22+k*.56,dx=lerp(x,tx,e)+(x>tx?1:-1)*sin(e*PI)*34,dy=lerp(y,ty,e);c.globalAlpha=sin(k*PI)*.9;F(c,el(dx,dy,5.5),'#fff3c9')}
 c.globalAlpha=1;c.translate(x,y);c.rotate(sin(T*2.1)*.09+(pegang?-.12:0));const z=pegang?1.12:1+u*.04;c.scale(z,z);ikon(c,'fd:klepon',104);c.restore()}
// petunjuk mengusap: cahaya kecil yang bolak-balik di atas kepala, lalu ikut ujung jari
function cahayaUsap(c,o,m){const p=o.us?0:1,x=p?m.x+sin(T*2.6)*62:o.ux,y=p?m.y-168*m.s-abs(sin(T*2.6))*-10:o.uy;c.save();if(p){c.globalAlpha=.5;c.lineCap='round';L(c,P(`M${m.x-62},${m.y-158*m.s}Q${m.x},${m.y-182*m.s} ${m.x+62},${m.y-158*m.s}`),'#fff3c9',5)}c.globalAlpha=.3;F(c,el(x,y,30+sin(T*6)*3),'#ffe9a8');c.globalAlpha=.95;F(c,el(x,y,11),'#fffaf0');c.restore()}
// rupa aslinya sudah ditentukan dari awal, jadi yang di kardus sama dengan yang nanti dimandiin
let RUPA=null;const rupaAcak=()=>{const d={};for(const k in TABS)d[k]=pick(Object.keys(TABS[k][1]));if(R()<.55)d.a='polos';return d};
const KRD=760; // letak kardusnya di kampung, di depan warung Mang Udin yang sudah tutup
ADEGAN.temu={w:WD,get zum(){return innerWidth>innerHeight&&innerHeight<520?.98:1.2},get bawah(){return innerWidth>innerHeight?0:176},fokus:()=>KRD+(ADEGAN.temu.gs||0),
 masuk(o){this.ul=o==='ulang'?S_.tod:0;mode='temu';tampil(0,0,0);$('#title').hidden=true;$('#maker').hidden=true;RUPA=this.ul?{...S_.d}:rupaAcak();Object.assign(me,{d:{w:'lumpur',t:RUPA.t,e:RUPA.e,c:'polos',m:'ngantuk'},wear:{},x:KRD,y:706,z:0,bz:0,dir:-1,s:.74,gd:.84,rot:0,hold:null,foam:[],dirt:.85,eye:'closed',et:0,say:null,path:null,karung:0,noSh:1});this.gs=0;this.f=0;this.ty=330;this.px=0;this.py=0;this.mk=0;this.el=0;this.o=[];this.bk=0;this.nk=1;this.bt=0;me.y=796;
  const b=tombolLewati(()=>this.selesai());b.hidden=false;const my=tok;jeda(.9).then(()=>tok===my&&this.cerita(my))},
 keluar(){tombolLewati().hidden=true;$('#tip').hidden=true;DLG&&DLG.tutup('');me.s=1;me.noSh=0;me.hold=null;mode=null;if(this.ul){S_.tod=this.ul;RUPA=null;Object.assign(me,{d:S_.d,wear:S_.wear,dirt:0,gd:1,ex:0,eb:0,eye:'open',makan:null})}},
 selesai(){if(tirai)return;DLG&&DLG.tutup('');this.ul?pergi('home'):pergi('maker','baru')},
 petunjuk(t){const w=$('#tip');w.innerHTML=`${ic(this.f===1?'fd:klepon':'ui:elus')}<span>${t}</span>`;w.style.top='calc(76px + var(--sat))';w.hidden=!t;t&&lukis(w)},
 async cerita(my){const N_=(t,b)=>dialog({ic:'ui:hujan',nm:'Malam itu',t,b,jln:1}),sah=()=>tok===my;
  await N_(['Hujan deras. Kamu baru pulang kerja, uang di dompet tinggal cukup untuk besok.','Di depan warung Mang Udin yang sudah tutup, ada kardus. Kardusnya bergerak-gerak.']);if(!sah())return;this.nk=0;this.gy=1;X.gosok();await jeda(1);if(!sah())return;
  // tutupnya kebuka, dan dia baru kelihatan
  this.bk=1;X.pop();debu(KRD-60,748,6);debu(KRD+60,748,6);await jeda(.9);if(!sah())return;
  let j=await N_(['Isinya makhluk kecil. Dekil, kurus, badannya dingin. Napasnya tersengal-sengal.','Kamu cuma punya satu klepon. Rencananya buat makan malam.'],[['a','Kasih kleponnya'],['b','Pura-pura nggak lihat']]);if(!sah())return;
  if(j==='b'){for(let i=0;i<10;i++){this.gt=-(i+1)*46;desis(.05,.16,700);await jeda(.2);if(!sah())return}await N_(['Sepuluh langkah. Dia nggak manggil. Cuma ngeliatin. Kasihan banget ngeliatnya.','...']);if(!sah())return;this.gt=0;for(let i=0;i<5;i++){desis(.05,.2,900);await jeda(.12)}if(!sah())return;await N_(['Ah, sudahlah.']);if(!sah())return}
  // 1: seret pisangnya ke mulut
  me.eye='open';this.f=1;this.px=cam.x+VW*.8;this.py=H-VH*.12;this.petunjuk('Seret kleponnya ke dia.');await this.tunggu();if(!sah())return;this.petunjuk('');await jeda(.6);if(!sah())return;
  await N_(['Habis dalam tiga gigitan.']);if(!sah())return;
  // 2: usap kepalanya
  this.f=2;this.petunjuk('Usap kepalanya pelan-pelan.');await this.tunggu();if(!sah())return;this.petunjuk('');me.muka('closed',3);await jeda(.7);if(!sah())return;
  j=await N_(['Dia nggak kabur, malah nempelin aja.','Hidup sudah susah, tapi melihatnya lebih susah, rasanya tidak tega.'],[['a','Yuk, pulang'],['b','Semalam aja, ya']]);if(!sah())return;try{sessionStorage.setItem('buntel-semalam',j==='b'?1:0)}catch(e){}
  me.muka('wow',2);me.talk(j==='b'?'…':'?',1.4);await jeda(1.1);if(sah())this.selesai()},
 tunggu(){return new Promise(r=>{this.rs=r})},
 step(dt){S_.tod=21.5;MD=lerp(MD,1,.1);HJ=lerp(HJ,.95,.1);S_.tod=21.5;me.lx=0;this.gs=lerp(this.gs,this.gt||0,1-Math.pow(.01,dt));this.gy=Math.max(0,(this.gy||0)-dt);if(this.bk)me.y=lerp(me.y,706,1-Math.pow(.004,dt));else if(this.nk&&(this.bt+=dt)>2.1){this.bt=0;this.gy=.7;desis(.12,.12,520)}const l=this.f===3?0:1;me.ex=sin(T*44)*(me.makan?0:1.5*l);me.eb=.42;me.dirt=.85;if(me.et<=0&&!me.makan&&this.f<1)me.eye='closed';
  if(this.f===1&&!this.tr){this.px=lerp(this.px,cam.x+VW*.74,1-Math.pow(.02,dt));this.py=lerp(this.py,H-VH*.17+sin(T*3)*8,1-Math.pow(.02,dt))}
  if(this.f===1){const d=Math.hypot(this.px-me.x,this.py-(me.y-90*me.s));me.lx=clamp((this.px-me.x)/90,-1,1);me.ly=clamp((this.py-me.y+80)/90,-1,1);if(!me.makan)me.mo=clamp(1.5-d/130,0,1);if(d<72){this.f=1.5;this.tr=0;me.lx=me.ly=0;me.eye='wow';me.et=1;me.makan={id:'klepon',b:0,t:.2,f:()=>{me.muka('cinta',1.6);hati(me.x,me.y-170,2);const r=this.rs;this.rs=null;r&&r()}}}}},
 draw(c,dt){gambarJauh(c,WD);gambarBg(c,'desa',WD,bgDesa);warungTutup(c);depanG(c,'desa');const x=KRD,y=748,k=this.gy?sin(T*40)*3:0;malam(c,WD,1,[...(lampuJ.desa||[]).map(([x,y,w,h])=>[x+w/2,y+h/2,w<40?230:140,'#ffb84a']),[x-10,600,330,'#ffcf86']]);
  bayangG(c,x,y+3,210);if(this.bk)isiKd(c,x+k-4,y+4,1,()=>drawPet(c,me));else{c.save();c.translate(x-4,y+4);c.rotate(this.gy?sin(T*34)*.022:0);kardusD(c,k,0,1,0,1+(this.gy?abs(sin(T*17)):0));c.restore()}
  partikel(c,dt);if(this.f===1)pisangLayang(c,this.px,this.py,me.x,me.y-90*me.s,this.tr);if(this.f===2)cahayaUsap(c,this,me);gambarCuaca(c);balon(c,me)},
 down(x,y){if(this.f===1){this.tr=1;this.px=x;this.py=y-30}if(this.f===2){this.us={x,y};this.ux=x;this.uy=y}return 1},
 move(x,y){if(this.f===1&&this.tr){this.px=x;this.py=y-30}else if(this.f===2&&this.us){const d=Math.hypot(x-this.us.x,y-this.us.y);this.us={x,y};this.ux=x;this.uy=y;if(abs(x-me.x)<130&&y<me.y+20&&y>me.y-230){this.el+=d;me.eye='happy';me.et=.5;me.rot=clamp((x-me.x)/900,-.1,.1);if(this.el>92*(this.mk+1)){this.mk++;hati(me.x,me.y-160,2);nada(rnd(420,560),.12,'sine',.14,120)}if(this.el>500){this.f=3;me.rot=0;const r=this.rs;this.rs=null;r&&r()}}}},
 up(){this.tr=0;this.us=null}};
UI.elus=c=>{hatiK(c,0,8,.62);for(const[r,k]of[[30,5],[42,4]])L(c,P(`M${-r*.8},${-r*.42-6}Q0,${-r-8} ${r*.8},${-r*.42-6}`),'#ffb52e',k)};
function tombolLewati(f){let b=$('#lewati');if(!b){document.body.insertAdjacentHTML('beforeend','<button id="lewati">Lewati</button>');b=$('#lewati')}if(f)b.onclick=()=>{audio();X.klik();f()};return b}
// ---------- mandi pertama, di layar pembuatan ----------
// Baru sesudah lumpurnya luntur ketahuan warna aslinya
let MDP=null;
// mandinya di gubuk malam itu juga: hujan masih turun, lampu satu, atap netes. Sesudah bersih baru pindah ke latar kue lapis
const GBM={W:1000,rm:'gubuk',dinding:'lapuk',lantai:'tanah',jd:[338],pt:[],km:2,items:[],kunci:'mandi'};
function gubukMandi(c,dt){const q=[S_.tod,HJ,MD],m=me.s;S_.tod=21.5;HJ=.9;MD=1;try{
 if(H-VH<0)F(c,rr(cam.x-4,H-VH-4,VW+8,VH-H+8),'#54382b');if(H>896)F(c,rr(cam.x-4,896,VW+8,H-880),'#5d4238');
 gambarRuang(c,{...GBM,aktor:[]},dt);
 c.save();c.globalCompositeOperation='multiply';c.fillStyle='#8f86cc';c.fillRect(cam.x-10,H-VH-10,VW+20,VH+20);c.globalCompositeOperation='screen';for(const[x,y,r,a]of[[700,150,420,.8],[me.x,me.y-90,380,.55]]){c.globalAlpha=a;c.drawImage(cahaya('#d08a45'),x-r,y-r,r*2,r*2)}c.restore();
 c.save();c.translate(me.x,me.y+6*m);c.scale(m*.86,m*.86);bak(c,0,0,0);c.restore();drawPet(c,me);c.save();c.translate(me.x,me.y+6*m);c.scale(m*.86,m*.86);bak(c,0,0,1);c.restore();partikel(c,dt);balon(c,me)}finally{[S_.tod,HJ,MD]=q}}
function mandiPertama(){MDP={n:0};$('#maker').hidden=true;Object.assign(S_.d,RUPA||rupaAcak());RUPA=null;Object.assign(me,{d:{...S_.d,w:'lumpur',m:'bulat',c:'polos'},dirt:1,foam:[]});const w=$('#tip');w.innerHTML=`${ic('ui:sabun')}<span>Mandiin dulu. Gosok badannya sampai lumpurnya luntur.</span>`;w.style.top='calc(76px + var(--sat))';w.hidden=false;lukis(w);tombolLewati(()=>mandiBeres()).hidden=false;jeda(.6).then(()=>MDP&&me.talk('…dingin.',2))}
function gosokP(x,y){if(!MDP||!me.kena(x,y))return;const lx=(x-me.x)/me.s,ly=(y-me.y)/me.s;if(T<(MDP.t||0))return;MDP.t=T+.04;MDP.n++;me.eye=MDP.n>26?'happy':'closed';me.et=.5;me.sv+=rnd(-.4,.4);if(me.foam.length<34)me.foam.push({x:clamp(lx+rnd(-20,20),-72,72),y:clamp(ly+rnd(-20,20),-178,-34),r:rnd(9,19)});if(R()<.4)X.gosok();par({x,y,vx:rnd(-60,60),vy:rnd(20,160),g:700,l:.6,k:'tetes',c:pick(['#7a5a3c','#9a7a58','#8fdcf5']),r:rnd(5,9)});me.dirt=Math.max(0,1-MDP.n/40);if(MDP.n>=52)mandiBeres()}
function mandiBeres(){if(!MDP)return;MDP=null;$('#tip').hidden=true;tombolLewati().hidden=true;X.basah();for(let i=0;i<26;i++)par({x:me.x+rnd(-90,90),y:me.y-rnd(20,230)*me.s,vx:rnd(-160,160),vy:rnd(-260,60),g:760,l:.9,k:i%2?'tetes':'busa',r:rnd(6,14)});me.foam=[];me.dirt=0;me.d=S_.d;me.jump(420);X.menang();bintang(me.x,me.y-150,24);me.muka('wow',1.6);jeda(.7).then(()=>{if(sceneName!=='maker')return;$('#maker').hidden=false;$('#rupa h2').textContent='Ternyata aslinya begini';gTab('w');me.talk('Itu… aku?',2.4)})}
