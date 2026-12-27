// ===================================================================
// LOMBA: makan kerupuk, balap karung, mancing
// ===================================================================
let g=null; // keadaan mini game yang sedang jalan
// makin sering menang makin susah, kalah berturut-turut bikin lawannya sedikit melunak
const sulit=(k,mx)=>clamp((S_.best[k]||0)-(S_.kl[k]||0)*.7,-2,mx);
const besar=(t,k='#ffd23f')=>par({x:cam.x+VW/2,y:H-VH+VH*.36,vy:-26,l:.95,k:'teks',x_:t,c:k,vr:0,rot:0});
async function hitung(){const my=tok;for(const a of['3','2','1']){besar(a,'#fff8ee');nada(440,.14,'square',.12);await jeda(.75);if(tok!==my)return}besar('Mulai!');nada(880,.35,'square',.14);if(g)g.on=1}
// menang lebih bikin senang daripada kalah
const SENANGJ=[0,18,12,9,6];
function hadiah(k,juara,dasar){const f=upahHari(),m=(riang()?1.5:1)*(soreH()?1.5:1)*f,n=Math.max(1,Math.round(dasar*m));naik('perut',-7);naik('bersih',-9);const sr=seru(SENANGJ[juara]||6);emit('lomba');S_.kl[k]=juara===1?0:Math.min(5,(S_.kl[k]||0)+1);if(juara===1){S_.best[k]=(S_.best[k]||0)+1;emit('juara');emit('juara_'+k);X.menang()}else X.kalah();S_.koin+=n;xp(juara===1?22:10);simpan();
  tutup.f=()=>pergi('desa','lapangan');lembar(['','Juara 1!','Juara 2','Juara 3','Juara harapan'][juara],null,()=>`<div class="hasil">${ic(k==='krupuk'?'ui:krupuk':'ui:balap')}<strong>+${n} koin</strong><p>${juara===1?'Satu kampung tepuk tangan. Lawan berikutnya lebih jago.':juara===2?'Dikit lagi! Kalah tipis.':'Yang penting kenyang ketawa.'}${riang()?' Termasuk bonus Buntel bahagia.':''}${soreH()?' Ada bonus lomba sore juga.':''}${f<1?' Sudah lebih dari 5 lomba hari ini, jadi koinnya berkurang.':''}</p>${barSeru(sr)}<div class="aksi"><button class="kue" data-a="tutup">Kampung</button><button class="kue utama" data-a="lomba|${k}">Main lagi</button></div></div>`)}
$('#back').onclick=()=>{audio();X.klik();if(!tirai)sceneName==='maker'?batalMaker():sceneName==='bola'?pergi('home'):pergi('desa',sceneName==='pancing'?'empang':'lapangan')};
const siapkan=o=>{tenaga(TNG[sceneName]||0);mode='lomba';me.stop();Object.assign(me,{z:0,bz:0,vz:0,dir:1,hold:null,foam:[],rot:0,karung:0,eye:'open',et:0,say:null,makan:null,land:null},o);tampil(0,0,1);$('#back span').textContent=sceneName==='bola'?'Rumah':'Kampung'};
function lapanganBg(c,W,y=600){gambarJauh(c,W);const v=lapis_('rumput'+y,1000,900-y+40,c=>{c.translate(0,-(y-40));S(c,rr(-20,y-26,1040,60,0),'#5aa857',6);rumputBatu(c,1000,y-10,900,'#8fd06f')});for(let x=Math.floor(cam.x/1000)*1000;x<cam.x+VW;x+=1000)c.drawImage(v,x,y-40,1001,900-y+40)}
const NONTON=Object.keys(WARNA);
function penonton(c,x0,n,y,j=112){for(let i=0;i<n;i++){const s=x0+i;const x=s*j;if(x<cam.x-90||x>cam.x+VW+90)continue;const q=((s%40)+40)%40,sn=(s+(T*.7|0))%3===0,v=wajahP(q,sn),hp=abs(sin(T*(4+q%3)+s))*16;c.globalAlpha=.2;F(c,el(x,y,36,7),INK);c.globalAlpha=1;c.drawImage(v,x-75,y-hp-168,150,180)}}
function wajahP(q,sn){const id='pn'+q+(sn?'h':'');let v=spr.get(id);if(!v){v=document.createElement('canvas');v.width=150*RS;v.height=180*RS;const c=v.getContext('2d');c.scale(RS,RS);drawPet(c,mini({d:{w:NONTON[(q*3)%8],t:Object.keys(EAR)[(q*2)%5],e:'pompom',c:Object.keys(CORAK)[(q*7)%5],m:'bulat'}},{x:75,y:168,s:.56,noSh:1,tw:q,eye:sn?'happy':'open',arm:q%2?1:0,mo:(q%2)*.6,fx:sin(q)*.5,dir:q%2?1:-1}));spr.set(id,v)}return v}

// ---------- MAKAN KERUPUK ----------
// Kerupuknya bandul sungguhan: tiap gigitan bikin ayunannya makin liar, dan makan kecepetan bikin seret.
// Ketuk tempat kerupuknya bakal lewat; Buntel loncat ke situ dan baru menggigit sesaat kemudian.
const NB=40,GIGIT=.42,LAMA_L=.43; // jumlah gigitan, saat gigit (bagian dari loncatan), lama loncat
ADEGAN.krupuk={w:1000,fokus:()=>500,
 masuk(){siapkan({x:500,y:772,s:1.16,noSh:0});const w=sulit('krupuk',9);g={on:0,w,an:rnd(5,7),L:[{p:npc('ucup',{x:318,y:756}),x:318,F:28-w*.8},{p:me,x:500,aku:1},{p:npc('kumis',{x:684,y:756,s:.94}),x:684,F:32-w*1.05}],urut:[]};for(const l of g.L)Object.assign(l,{b:0,th:rnd(-.3,.3),om:rnd(-.5,.5),tl:250,sr:0,bt:0,gt:-1,kn:0,ai:rnd(.7,1.2),dz:0});hitung()},
 keluar(){g=null;mode=null;me.s=1},
 sudah(l){return l.b>=NB},
 w2(l){return 6+(l.aku?g.w*.55:0)},
 // perkiraan letak kerupuk dt detik lagi, dipakai penanda untuk pemain yang masih belajar
 tebak(l,s){let a=l.th,o=l.om;for(let i=0;i<8;i++){o-=this.w2(l)*sin(a)*s/8;a+=o*s/8}return l.x+sin(a)*l.tl},
 gigit(l,tx){if(l.gt>=0||l.dz>0||l.bt>0||l.b>=NB)return;l.gt=0;l.kn=0;l.x0=l.p.x;l.tx=clamp(tx,l.x-160,l.x+160);if(abs(l.tx-l.p.x)>8)l.p.dir=l.tx>l.p.x?1:-1;if(l.aku)X.lompat()},
 step(dt){if(!g)return;if(g.on&&!g.fin){g.an-=dt;if(g.an<0){g.an=rnd(5.5,9)-g.w*.25;const d=R()<.5?-1:1;for(const l of g.L)l.om+=d*rnd(.7,1.15)*(l.aku?1+g.w*.04:.6);besar('Angin!','#8fe4ff');desis(.7,.25,700);for(let i=0;i<14;i++)par({x:cam.x+(d>0?-20:VW+20)+rnd(-60,60),y:rnd(280,640),vx:d*rnd(500,800),vy:rnd(-30,30),l:rnd(.7,1.2),k:'bulu',r:rnd(6,11)})}}
  for(const l of g.L){const p=l.p,s=this.sudah(l);if(!l.aku)p.step(dt);
   {const w2=this.w2(l),A0=l.aku?.3+g.w*.012:.17,am=Math.sqrt(l.th*l.th+l.om*l.om/w2);l.om+=(-w2*sin(l.th)-(am>A0?.32:-.5)*l.om)*dt;if(am>.62)l.om*=1-dt*3;l.th+=l.om*dt;l.tl=250+sin(T*.9+l.x)*(l.aku?8+g.w*3:6)}
   l.kx=l.x+sin(l.th)*l.tl;l.ky=262+cos(l.th)*l.tl;
   if(!(l.bt>0))l.sr=Math.max(0,l.sr-dt*11);
   if(l.bt>0){l.bt-=dt;p.eye='kencang';p.et=.1;p.mo=.5+.5*sin(T*22);if(R()<dt*16)par({x:p.x,y:p.y-100*p.s,vx:rnd(-130,130),vy:rnd(-120,20),g:600,l:.5,k:'remah',c:'#ffedc4',r:rnd(3,7)})}
   else if(l.dz>0){l.dz-=dt;p.eye='dizzy';p.et=.1}
   else if(!s&&g.on){p.lx=clamp((l.kx-p.x)/60,-1,1);p.ly=-1;if(l.gt<0){p.mo=.35+.2*sin(T*9);p.x=lerp(p.x,l.x,1-Math.pow(.12,dt))}}
   if(l.gt>=0){l.gt+=dt;const u=l.gt/LAMA_L,q=Math.min(1,u/GIGIT),hh=Math.max(20,p.y-l.ky-92*p.s+18);p.x=lerp(l.x0,l.tx,q*(2-q));p.z=sin(Math.min(1,u)*PI)*hh;p.mo=u<GIGIT?1:.15;p.sq=u<.5?-.13:.04;
     if(!l.kn&&u>=GIGIT){l.kn=1;const d=l.aku?abs(l.kx-p.x):l.pt?0:99;if(d<(l.aku?44-g.w:50)){const pas=l.aku?d<17:l.pt===2,n=pas?2:1;l.b=Math.min(NB,l.b+n);X.krauk();p.muka('happy',.35);l.om+=(R()<.5?-1:1)*rnd(.35,.8)*(l.aku?1+g.w*.05:.4);if(l.aku){l.sr+=pas?16:13;if(l.sr>=100&&!this.sudah(l)){l.sr=85;l.bt=2;X.kalah();tulis(p.x,p.y-300,'Uhuk! Seret!','#ff8fa8')}}
       for(let i=0;i<9;i++)par({x:l.kx,y:l.ky+20,vx:rnd(-160,160),vy:rnd(-200,40),g:800,l:.7,k:'remah',c:pick(['#ffedc4','#f3c98f']),r:rnd(4,10)});if(l.aku&&!l.bt)tulis(l.kx,l.ky-60,pas?'Pas! Krauk!':'Krauk!',pas?'#ffd23f':'#fff8ee');if(this.sudah(l)){g.urut.push(l);p.muka('happy',9,{arm:1});if(l.aku)bintang(l.x,480,26)}}
      else{l.dz=l.aku?.7:.6;X.jatuh();tulis(p.x,l.ky-50,pick(['Luput!','Gigit angin!','Kelewat!']),'#ff8fa8')}}
     if(u>=1){l.gt=-1;p.z=0;p.sv+=3}}
   if(!l.aku&&g.on&&!s){l.ai-=dt;if(l.ai<0){l.ai=l.F/NB*1.26*rnd(.75,1.25);l.pt=R()<.1?0:R()<.4?2:1;this.gigit(l,l.pt?this.tebak(l,LAMA_L*GIGIT):l.kx+90)}}}
  const aku=g.L[1];if(g.on&&!g.fin&&(this.sudah(aku)||g.urut.length>=2)){g.fin=1;const j=this.sudah(aku)?g.urut.indexOf(aku)+1:3;if(j===3)me.muka('open',3,{m:'sad'});jeda(1.5).then(()=>hadiah('krupuk',j,[0,22,10,4][j]))}},
 draw(c,dt){lapanganBg(c,1000);bendera(c,-60,330,500,300);bendera(c,500,300,1060,330);penonton(c,-1,12,668,96);
  for(const x of[-40,190,810,1040])S(c,rr(x-9,250,18,470,4),'#d8b27a',5);S(c,rr(-80,244,1160,20,9),'#d8b27a',5);for(let x=-60;x<1080;x+=90)F(c,rr(x,244,6,20),'#a97c45');
  for(const l of g.L){const h=this.sudah(l)?0:30;L(c,P(`M${l.x},262L${l.kx-sin(l.th)*h},${l.ky-cos(l.th)*h}`),'#fff8ee',4);if(h===0)F(c,el(l.kx,l.ky,6),'#fff8ee')}
  const a=g.L[1];if(g.w<3&&!this.sudah(a)&&!g.fin){const x=this.tebak(a,LAMA_L*GIGIT+.06),q=8+sin(T*8)*3;c.globalAlpha=a.gt>=0||a.dz>0||a.bt>0?.25:.95;L(c,el(x,a.ky+16,62+q,62+q),'#ffd23f',6);c.globalAlpha=1}
  for(const l of g.L)drawPet(c,l.p);
  for(const l of g.L)if(!this.sudah(l)){c.save();c.translate(l.kx,l.ky+18);c.rotate(-l.th);krupuk(c,l.aku?54:42,l.b/NB);c.restore()}
  for(const l of g.L){const w=l.aku?140:100,y=812;S(c,rr(l.x-w/2,y,w,20,10),'#4b2136',2);F(c,rr(l.x-w/2+4,y+4,Math.max(12,(w-8)*l.b/NB),12,6),l.aku?'#ffbf2e':'#ff8fa8');c.fillStyle='#fff8ee';c.font='800 19px Fredoka,sans-serif';c.textAlign='center';c.lineWidth=6;c.strokeStyle='#4b2136';const t=l.aku?S_.nama:l.p.nama;c.strokeText(t,l.x,y+44);c.fillText(t,l.x,y+44)}
  malam(c,1000,.72,[[190,300,260,'#ffb84a'],[810,300,260,'#ffb84a']]);partikel(c,dt);
  {const w=250,x=cam.x+VW/2-w/2,y=H-VH+(76+SAT)/SC,v=a.sr/100;S(c,rr(x-14,y-10,w+28,38,15),'#fff8ee',4);c.fillStyle='#4b2136';c.font='800 18px Fredoka,sans-serif';c.textAlign='left';c.fillText('Seret',x,y+15);F(c,rr(x+56,y,w-56,18,9),'#ffd3db');if(v>.03)F(c,rr(x+56,y,Math.max(14,(w-56)*v),18,9),v>.68?'#e5324b':'#4c9a5b');
   if(!g.on||a.b<4){c.textAlign='center';c.font='800 25px Fredoka,sans-serif';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#4b2136';c.fillStyle='#fff8ee';const L_=g.w<3?['Ketuk lingkaran kuningnya.','Jangan rakus, nanti seret.']:['Ketuk tempat kerupuknya bakal lewat.'];L_.forEach((t,i)=>{c.strokeText(t,cam.x+VW/2,y+66+i*32);c.fillText(t,cam.x+VW/2,y+66+i*32)})}}},
 down(x){if(g&&g.on){const a=g.L[1];if(!this.sudah(a))this.gigit(a,x)}return 1},
 tombol(k){if(k===' '||k==='Enter'){const a=g&&g.on&&g.L[1];a&&this.gigit(a,a.kx);return 1}}};

// ---------- BALAP KARUNG ----------
// Dua lompatan: biasa (ikut irama, makin kencang) dan tinggi (lewat rintangan). Dua-duanya harus pas mendarat.
const AKHIR=4800,TGG=208,TGT=.86;
const bijiR=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
// rintangan dari satu biji angka, supaya di balap bareng semua orang dapat lintasan yang sama
function lintasan(biji,w){const r=bijiR(biji),L_=[];let x=860;while(x<AKHIR-330){const u=r();L_.push({k:u<.42?'bambu':u<.74?'lumpur':'pisang',x:Math.round(x)});x+=430+r()*250-w*13}return L_}
ADEGAN.balap={w:5400,bawah:100,fokus:()=>me.x+VW*.25,
 masuk(){siapkan({x:170,y:800,karung:1,s:.98});const w=sulit('balap',7);g={on:0,w,t:0,k:0,urut:[],R:lintasan(Date.now(),w),L:[npc('kumis',{y:690}),npc('sri',{y:745}),me,npc('ucup',{y:858})].map((p,i)=>{p.x=170;p.karung=1;p.dir=1;return{p,aku:p===me,st:0,t:0,d:0,T:.5,pt:new Set(),v:[226,240,0,214][i]*(.905+w*.037)}}),ay:{x:2300,y:560,z:0,dir:1,t:0,run:1,s:1,tm:rnd(5,8)}};hitung()},
 keluar(){g=null;mode=null;me.karung=0;me.s=1;me.rot=0},
 // akibat lompatan dari x0 sejauh d: 'tb' bambu yang ketabrak di tengah jalan, 'lc' yang bikin kepeleset waktu mendarat
 akibat(l,x0,d,tg){const o={tb:-1,lc:-1},x1=x0+d;g.R.forEach((r,i)=>{if(l.pt&&l.pt.has(i))return;if(r.k==='bambu'){if(!tg&&o.tb<0&&x0<r.x-12&&x1>r.x-30)o.tb=i}else if(o.lc<0&&abs(x1-r.x)<(r.k==='lumpur'?40:26))o.lc=i});return o},
 lompat(l,d,t,tg){const jauh=tg===undefined?d>150:tg;l.st=1;l.t=0;l.d=d;l.x0=l.p.x;l.T=t;l.p.sv=-2.6;l.pas=0;l.cpt=0;l.tg=0;l.tgi=jauh;l.tb=l.lc=-1;if(l.aku||l.v)Object.assign(l,this.akibat(l,l.x0,d,jauh));debu(l.p.x-20,l.p.y,jauh?7:3)},
 jatuh(l,t,s){l.st=2;l.t=t;X.jatuh();l.p.vr=0;l.p.eye='dizzy';l.p.et=t;debu(l.p.x+30,l.p.y,9);tulis(l.p.x,l.p.y-190,s||pick(['Gubrak!','Aduh!','Brukk!']),'#ff8fa8')},
 gerakan(l,dt){const p=l.p;
   if(l.st===1){l.t+=dt;const u=Math.min(1,l.t/l.T);p.x=l.x0+l.d*u;p.z=sin(u*PI)*(l.tgi?150:46+l.d*.25);p.rot=sin(u*TAU)*.07;
    if(l.tb>=0&&p.x>=g.R[l.tb].x-24){const i=l.tb;l.pt.add(i);if(l.aku)g.k=0;this.jatuh(l,l.aku?.95:1,'Kesandung!');return}
    if(u>=1){l.st=0;l.t=0;p.z=0;p.rot=0;p.sv+=3.2;if(l.lc>=0){const r=g.R[l.lc];l.pt.add(l.lc);if(l.aku)g.k=0;if(r.k==='lumpur')for(let i=0;i<12;i++)par({x:p.x,y:p.y-8,vx:rnd(-170,170),vy:rnd(-300,-90),g:800,l:.7,k:'tetes',c:'#8a5a34',r:rnd(5,10)});this.jatuh(l,l.aku?.85:.9,r.k==='lumpur'?'Kecebur!':'Kepeleset!');return}
     if(l.aku){X.tepuk();if(l.cpt){g.k=0;this.jatuh(l,.7)}else if(l.pas)this.pas(l,l.tg,l.pf)}}}
   else if(l.st===2){l.t-=dt;p.z=lerp(p.z,0,1-Math.pow(.0002,dt));p.rot=lerp(p.rot,l.t>.18?1.45:0,1-Math.pow(.00001,dt));if(l.t<=0){l.st=0;l.t=0;l.d=0;p.rot=0;p.z=0}}
   else{l.t+=dt;if(l.v&&g.on&&!l.fin&&l.t>.03){const d=rnd(94,116),a=this.akibat(l,p.x,d,0),awas=a.tb>=0||a.lc>=0,ok=R()>.28-g.w*.024,k=l.v*(1+clamp((me.x-p.x)/5200,-.06,.09));awas&&ok?this.lompat(l,TGG,TGG/Math.min(k,TGG/TGT),1):R()<.006?this.jatuh(l,1):this.lompat(l,d,d/k,0)}}
   if(l.fin&&l.st===0&&p.x<AKHIR+170)this.lompat(l,90,.45,0)},
 step(dt){if(!g)return;if(g.on)g.t+=dt;for(const l of g.L){const p=l.p;if(!l.aku)p.step(dt);this.gerakan(l,dt);
   if(!l.fin&&p.x>=AKHIR){l.fin=1;g.urut.push(l);p.muka('happy',9,{arm:1});if(l.aku){bintang(p.x,p.y-130,30);X.naik()}}}
  // ayam: menyeruduk siapa pun yang paling depan. Kalau itu kamu, dia datang dari depan dan harus dilompati tinggi
  const a=g.ay;a.t+=dt;if(g.on&&!g.fin){a.tm-=dt;if(a.tm<0&&!a.go&&!a.lr){const q=g.L.filter(l=>!l.fin).sort((m,n)=>n.p.x-m.p.x)[0];if(q&&q.aku&&q.p.x<AKHIR-900){a.lr=1;a.x=me.x+VW*1.25;a.y=me.y+4;a.dir=-1;besar('Ayam!','#ffd23f');X.petok()}else if(q&&!q.aku){a.go=q;a.x=q.p.x+330;a.y=590;a.dir=-1}else a.tm=2}
   if(a.lr){a.x-=(150+g.w*10)*dt;const l=g.L.find(l=>l.aku);if(abs(a.x-me.x)<34&&me.z<55&&l.st!==2&&!l.fin){g.k=0;this.jatuh(l,1,'Diseruduk!');X.petok();for(let i=0;i<8;i++)par({x:a.x,y:a.y-40,vx:rnd(-160,160),vy:rnd(-220,-40),g:200,l:1,k:'bulu',r:10});a.lr=0;a.kb=1.6;a.tm=rnd(6,10)}else if(a.x<me.x-VW*.4){a.lr=0;a.tm=rnd(5,9)}}
   if(a.go){const p=a.go.p,dx=p.x+30-a.x,dy=p.y-a.y,q=Math.hypot(dx,dy);if(q<46){X.petok();if(a.go.st!==2)this.jatuh(a.go,1.2);for(let i=0;i<8;i++)par({x:a.x,y:a.y-40,vx:rnd(-160,160),vy:rnd(-220,-40),g:200,l:1,k:'bulu',r:10});a.go=null;a.tm=rnd(6,10);a.kb=1.6}else{a.x+=dx/q*400*dt;a.y+=dy/q*400*dt}}else if(a.kb>0){a.kb-=dt;a.y-=240*dt;a.x+=200*dt;a.dir=1}}
  const aku=g.L[2];if(!g.fin&&(aku.fin||g.urut.length>=3)){g.fin=1;const j=aku.fin?g.urut.indexOf(aku)+1:4;jeda(1.6).then(()=>hadiah('balap',j,[0,30,16,8,3][j]))}},
 jrk(){return 88+Math.min(g.k,12)*2.6},
 pas(l,tg,pf){if(!tg||!g.k)g.k++;const k=Math.min(g.k,12);tulis(l.p.x,l.p.y-210,(pf?'Sempurna!':'Pas!')+(g.k>1?' '+g.k+'x':''),pf?'#8ff0a0':'#ffd23f');nada(520+k*45,.1,'triangle',.25,60);this.lompat(l,tg?TGG:this.jrk()+(pf?6:0),tg?TGT:.5-k*.0085,tg?1:0)},
 tekan(tg){if(!g||!g.on)return;const l=g.L.find(l=>l.aku);if(!l||l.fin||l.st===2)return;const k=Math.min(g.k,12);
  if(l.st===0){if(l.d&&l.t<.11-k*.003)this.pas(l,tg,l.t<.045);else{g.k>>=1;this.lompat(l,tg?TGG-40:90,tg?TGT:.5,tg?1:0);X.lompat()}}
  else{const s=l.T-l.t;if(s<.15-k*.005){l.pas=1;l.tg=tg;l.pf=s<.05}else if(l.t>.09&&!l.cpt&&!l.pas){l.cpt=1;tulis(l.p.x,l.p.y-210,'Kecepetan!','#ff8fa8')}}},
 down(x){this.tekan((x-cam.x)/VW>.5?1:0);return 1},
 tombol(k){const i=k===' '||k==='Enter'||k==='ArrowRight'?0:k==='ArrowUp'||k==='w'||k==='W'?1:-1;if(i<0)return 0;g&&(g.kbd=1);this.tekan(i);return 1},
 // tiap lintasan punya rintangannya sendiri; dasar=1 untuk genangan yang rata tanah, digambar paling dulu
 halang(c,l,dasar){g.R.forEach((r,i)=>{if(r.x<cam.x-70||r.x>cam.x+VW+70||(r.k==='lumpur')!==!!dasar)return;const y=l.p.y,q=l.pt&&l.pt.has(i),x=r.x;
   if(r.k==='lumpur'){S(c,P(`M${x-46},${y+2}C${x-50},${y-16} ${x-18},${y-20} ${x-4},${y-17}C${x+18},${y-22} ${x+50},${y-14} ${x+47},${y+3}C${x+50},${y+18} ${x+20},${y+20} ${x+2},${y+18}C${x-22},${y+22} ${x-46},${y+16} ${x-46},${y+2}Z`),'#7a4d2b',4);F(c,el(x-8,y-2,24,7),'#94643a');F(c,el(x+24,y+7,8,3.5),'#94643a')}
   else if(r.k==='bambu'){if(q){c.save();c.translate(x+16,y);c.rotate(.12);S(c,rr(-34,-8,68,11,5),'#b9c25a',4);c.restore();return}for(const s of[-1,1])S(c,rr(x+s*9-5,y+s*15-52,10,54,4),'#8fa03c',4);S(c,P(`M${x-13},${y-60}L${x-1},${y-64}L${x+16},${y-30}L${x+4},${y-24}Z`),'#d3dc72',4)}
   else if(!q){c.save();c.translate(x,y-4);c.globalAlpha=.2;F(c,el(2,8,32,6),INK);c.globalAlpha=1;S(c,P('M-5,-27L5,-29C7,-18 12,-9 24,-3C34,2 36,9 28,11C17,9 9,3 4,-4C5,3 7,10 2,14C-5,14 -9,5 -6,-4C-12,3 -22,9 -32,7C-34,0 -25,-4 -17,-9C-9,-13 -6,-19 -5,-27Z'),'#ffd84d',5);F(c,rr(-5,-31,10,7,2),'#7a5a2a');c.restore()}})},
 draw(c,dt){lapanganBg(c,5400,600);const a0=Math.floor(cam.x/112)-1;penonton(c,a0,Math.ceil(VW/112)+3,634);
  for(let x=Math.floor(cam.x/560)*560;x<cam.x+VW+560;x+=560){S(c,rr(x-6,330,12,300,3),'#d8b27a',3);bendera(c,x,338,x+560,338)}
  F(c,rr(cam.x-20,648,VW+40,240),'#c99563');F(c,rr(cam.x-20,648,VW+40,8),'#a87348');for(const y of[717,772,829]){c.setLineDash([46,30]);L(c,P(`M${Math.floor(cam.x/76)*76},${y}H${cam.x+VW+80}`),'rgba(255,248,238,.75)',5);c.setLineDash([])}
  for(let x=Math.floor(cam.x/130)*130;x<cam.x+VW;x+=130)F(c,el(x+(x*7)%60,664+(x*13)%210,9,4),'rgba(110,60,40,.22)');
  const garis=(x)=>{for(let j=0;j<8;j++)for(let i=0;i<2;i++)F(c,rr(x+i*24,652+j*29.5,24,29.5),(i+j)%2?'#4b2136':'#fffaf4')};garis(236);garis(AKHIR);
  c.save();c.translate(AKHIR+24,0);for(const s of[-1,1])S(c,rr(s*8-9,s<0?330:360,18,s<0?320:530,4),'#d8b27a',4);S(c,rr(-150,300,300,66,12),'#e5324b',7);c.fillStyle='#fffaf4';c.font='400 40px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('Finis',0,348);c.restore();
  if(H>888)F(c,rr(cam.x-20,884,VW+40,H-876),'#7cc45f');for(const l of g.L)this.halang(c,l,1);if(g.ay.go||g.ay.kb>0)drawAyam(c,g.ay);
  const ak=g.L.find(l=>l.aku),nx=ak?ak.st===1?ak.x0+ak.d:me.x:0,bh=ak&&g.on&&!ak.fin&&ak.st!==2?this.akibat(ak,nx,this.jrk()):null,awas=bh&&(bh.tb>=0||bh.lc>=0);
  for(const l of g.L){this.halang(c,l,0);if(l.aku){const u=l.st===1?1-l.t/l.T:0,k=Math.min(g.k,12),ok=l.st===0?l.t<.11-k*.003:l.st===1&&l.T-l.t<.15-k*.005;L(c,el(l.st===1?l.x0+l.d:me.x,me.y,70+u*90,15+u*19),ok?'#ffd23f':'rgba(255,248,238,.9)',ok?8:5);if(g.ay.lr)drawAyam(c,g.ay)}drawPet(c,l.p)}
  malam(c,5400,.72,[]);partikel(c,dt);
  layarnya();const W=innerWidth,w=Math.min(420,W-186),x0=W-w-24,y0=36+SAT;S(c,rr(x0,y0-7,w,14,7),'#4b2136',2);for(const l of[...g.L].sort((a,b)=>a.aku-b.aku)){const u=clamp((l.p.x-170)/(AKHIR-170),0,1);c.save();c.translate(x0+u*w,y0);F(c,el(0,0,l.aku?17:13),l.aku?'#ffd23f':'#fff8ee');F(c,el(0,0,l.aku?13:10),WARNA[l.p.d.w][0]);F(c,el(-4,-1,1.8,2.4),INK);F(c,el(4,-1,1.8,2.4),INK);c.restore()}
  // dua tombol besar. Separuh layar kiri dan kanan juga bisa dipencet
  {const Wx=g.bareng?W-128:W,bw=Math.min(250,(Wx-36)/2),yb=innerHeight-88-SAB,T_=[['Lompat',14,0],['Tinggi',Wx-14-bw,1]];for(const[t,x,i]of T_){const on=i===1&&awas&&g.w<3;const y=yb+(on?sin(T*14)*3:0);F(c,rr(x,y+9,bw,62,20),'#ff8fa8');F(c,rr(x,y+4.5,bw,62,20),'#ffc7d2');F(c,rr(x,y,bw,62,20),on?'#ffbf2e':'#fff8ee');c.save();c.translate(x+34,yb+36);c.beginPath();c.moveTo(-13,i?4:7);c.lineTo(0,i?-14:-7);c.lineTo(13,i?4:7);c.lineWidth=6;c.lineCap=c.lineJoin='round';c.strokeStyle='#7f61c4';c.stroke();if(i){c.beginPath();c.moveTo(-13,17);c.lineTo(0,-1);c.lineTo(13,17);c.stroke()}c.restore();c.fillStyle='#4b2136';c.font='400 20px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText(t,x+bw/2+16,yb+41)}}
  dunia();
  if(g.t<5&&g.on||!g.on){c.font='800 25px Fredoka,sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#4b2136';c.fillStyle='#fff8ee';[SENTUH?'Ketuk pas lingkarannya kuning.':'Tekan spasi pas lingkarannya kuning.',SENTUH?'Ada rintangan? Pakai Tinggi.':'Ada rintangan? Tekan panah atas.'].forEach((t,i)=>{c.strokeText(t,cam.x+VW/2,H-VH+130+i*34);c.fillText(t,cam.x+VW/2,H-VH+130+i*34)})}}};

// ---------- MANCING ----------
const lagiLele=()=>S_.crt&&S_.crt.kumis.s===1&&(crtLangkah('kumis')||{}).e==='boslele';
const ikanBaru=()=>ikanJadi(ikanUndi());
const ikanJadi=k=>{const jk=k[0]==='~',l=jk?1:IKAN[k][1],cm=jk?0:ikanCm(k),d=R()<.5?1:-1;return{k:jk?k.slice(1):k,cm,l,s:jk?.8:[0,1,1.25,1.7,2.4][l]*(.85+.3*(cm-IKAN[k][2])/(IKAN[k][3]-IKAN[k][2])),x:rnd(330,980),y:rnd(520,720),dir:d,v:rnd(28,60),t:R()*9,tx:rnd(330,980),ty:rnd(510,730)}};
ADEGAN.pancing={w:1000,fokus:()=>500,
 masuk(){siapkan({x:345,y:806,dir:1,bz:0});g={st:'siap',um:5,dapat:[],I:Array.from({length:8},(_,i)=>!i&&lagiLele()?ikanJadi('mbahlele'):ikanBaru()),px:0,py:0,te:0,pr:0,tahan:0,on:1};me.talk(lagiLele()?'Itu dia Mbah Lele! Gede banget!':'Lempar ke dekat bayangan ikan!',3)},
 keluar(){g=null;mode=null},
 ujung(){return[me.x+122,me.y-me.z-212+(g.st==='tarik'?18+sin(T*30)*3:0)]},
 habis(){g.um--;g.f=null;if(g.um<=0){g.st='selesai';jeda(1.6).then(()=>{const n=g.dapat.length,sr=seru(10);tutup.f=()=>pergi('desa','empang');lembar('Umpan habis',null,()=>`<div class="hasil"><div class="aksi">${g&&n?g.dapat.map(k=>ic(FOOD[k]?'fd:'+k:'tm:'+k,'width:72px;height:72px')).join(''):ic('ui:pancing')}</div><p>${n?`Dapat ${n} tangkapan. Ikannya bisa dimakan, atau dijual di Mang Udin.`:'Nggak dapat apa-apa. Ikannya lagi rapat.'}</p>${barSeru(sr)}<div class="aksi"><button class="kue" data-a="tutup">Kampung</button><button class="kue utama" data-a="lomba|pancing">Mancing lagi</button></div></div>`)})}else g.st='siap'},
 step(dt){if(!g)return;for(const f of g.I){f.t+=dt;if(f===g.f&&g.st!=='siap')continue;const dx=f.tx-f.x,dy=f.ty-f.y,q=Math.hypot(dx,dy);if(q<12){f.tx=rnd(320,985);f.ty=rnd(510,735);f.v=rnd(26,64)}else{f.x+=dx/q*f.v*dt;f.y+=dy/q*f.v*dt;f.dir=dx>0?1:-1}}
  if(g.st==='lempar'){g.t+=dt*2;if(g.t>=1){g.st='tunggu';g.t=0;g.wt=rnd(.6,1.8);X.plung();for(let i=0;i<2;i++)par({x:g.px,y:g.py,l:.8+i*.3,k:'cincin',r:16,vr:0,rot:0})}}
  else if(g.st==='tunggu'){g.t+=dt;if(g.t>g.wt&&!g.f){const L_=g.I.filter(f=>Math.hypot(f.x-g.px,f.y-g.py)<330).sort((a,b)=>Math.hypot(a.x-g.px,a.y-g.py)-Math.hypot(b.x-g.px,b.y-g.py));g.f=L_[0]||null;g.wt=g.t+.7;g.ci=1+(R()*3|0)}
   if(g.f){const f=g.f,dx=g.px-f.x-(f.x<g.px?26:-26),dy=g.py+6-f.y,q=Math.hypot(dx,dy);f.dir=g.px>f.x?1:-1;if(q>5){f.x+=dx/q*105*dt;f.y+=dy/q*105*dt}else{g.st='cicip';g.t=.5}}}
  else if(g.st==='cicip'){g.t-=dt;if(g.t<0){if(g.ci-->0){g.t=rnd(.35,.8);g.dip=.22;nada(700,.05,'sine',.15,-200);par({x:g.px,y:g.py,l:.5,k:'cincin',r:10,vr:0,rot:0})}else{g.st='gigit';g.t=.85;X.plung();tulis(g.px,g.py-50,'!','#ffd23f');me.muka('wow',.9)}}}
  else if(g.st==='gigit'){g.t-=dt;if(g.t<0){me.talk('Yah, lepas.');g.f.tx=g.px+400*g.f.dir*-1;g.f.v=200;this.habis()}}
  else if(g.st==='tarik'){const f=g.f,s=f.s;g.sg-=dt;if(g.sg<0){g.kuat=!g.kuat&&R()<.75;g.sg=g.kuat?rnd(.6,1.1):rnd(.8,1.7);g.vx=rnd(-1,1)*80}if(g.tahan){g.pr+=dt*(g.kuat?9:31)/Math.sqrt(s);g.te+=dt*(g.kuat?95:30)*Math.sqrt(s)}else{g.te-=dt*62;g.pr-=dt*5}g.te=Math.max(0,g.te);g.pr=clamp(g.pr,0,100);const a=g.pr/100;g.px=clamp(g.px+g.vx*dt*(1-a),330,960);g.x_=lerp(g.px,me.x+110,a*a);g.y_=lerp(g.py,745,a*a);f.x=g.x_;f.y=g.y_;f.dir=me.x<f.x?1:-1;if(R()<dt*(g.kuat?26:9))par({x:g.x_+rnd(-26,26),y:g.y_,vx:rnd(-90,90),vy:rnd(-280,-110),g:900,l:.6,k:'tetes',r:rnd(4,9)});if(g.tahan&&R()<dt*14)nada(190+g.te*3,.04,'square',.05);me.rot=-.1-(g.tahan?.08:0)+sin(T*26)*.02*(g.te/60);me.mo=g.te>65?.7:0;
   if(g.te>=100){me.rot=0;X.jatuh();me.talk('Putus!');me.muka('dizzy',1.4);f.v=240;f.tx=990;tulis(g.x_,g.y_-60,'Putus!','#ff8fa8');this.habis()}
   else if(g.pr>=100){me.rot=0;const k=f.k;g.I=g.I.filter(i=>i!==f);g.I.push(ikanBaru());g.dapat.push(k);X.basah();bintang(me.x+60,me.y-160,10);if(FOOD[k]){me.hold='fd:'+k;me.muka('happy',1.8,{arm:1});me.talk(FOOD[k].n+'!');X.menang();dapatIkan(k,f.cm);emit('ikan');if(k==='mbahlele')emit('boslele');xp(5+f.l*3)}else temu(k);const my=tok;jeda(1.7).then(()=>{if(tok===my)me.hold=null});this.habis()}}},
 down(x,y){if(!g)return 1;g.tahan=1;if(g.st==='siap'){if(y>490&&x>300){g.px=clamp(x,330,970);g.py=clamp(y,510,735);g.st='lempar';g.t=0;g.f=null;me.sv+=3;X.lompat()}else me.talk('Ketuk airnya buat lempar kail.')}
  else if(g.st==='cicip'||g.st==='tunggu'&&g.f&&g.t>.4){me.talk('Kecepetan, ikannya kabur!');if(g.f){g.f.v=230;g.f.tx=g.px>600?330:985}this.habis()}
  else if(g.st==='tunggu')g.st='siap';
  else if(g.st==='gigit'){g.st='tarik';g.te=22;g.pr=8;g.sg=.9;g.kuat=0;g.vx=0;X.basah();tulis(g.px,g.py-60,'Tarik!','#ffd23f')}return 1},
 up(){if(g)g.tahan=0},
 draw(c,dt){gambarJauh(c,1000);const n=gelap(S_.tod);S(c,P('M-400,470Q0,420 400,446T1400,440V520H-400Z'),'#7cc45f',8);for(const[x,s]of[[-120,1],[90,.8],[640,.9],[900,1.1],[1150,1]])semak(c,x,470,s,'#5aa857');kelapa(c,820,466,.8);kelapa(c,30,466,.9);
  F(c,rr(-600,478,2400,440),G(c,0,478,0,900,mix('#8fe0ea','#4a5aa0',n*.6),mix('#3fa3c4','#23306e',n*.6)));for(let i=0;i<16;i++){const x=((i*173+T*14*(1+i%3*.4))%1700)-350,y=498+(i*47)%360;L(c,P(`M${x},${y}q22,-7 44,0t44,0`),'rgba(255,255,255,.38)',4)}
  for(const f of g.I){if(f.k==='x')continue;c.save();c.translate(f.x,f.y+16);c.scale(-f.dir*f.s*.95,f.s*.62);c.globalAlpha=.36;const w=sin(f.t*(f===g.f?14:5))*7;F(c,P(`M-34,0C-20,-20 14,-18 28,0L48,${-13+w}Q42,0 48,${13+w}L28,0C14,18 -20,20 -34,0Z`),'#0f2b52');c.restore()}
  for(const[x,y]of[[130,560],[935,560],[960,620],[80,700]]){teratai(c,x,y);L(c,P(`M${x-4},${y}l-32,2M${x-4},${y}l-16,-9M${x-4},${y}l-12,10`),'#8fd07e',2.5)}for(const a of[-.9,-.45,0,.45,.9]){c.save();c.translate(960,606);c.rotate(a);F(c,P('M0,4Q-10,-14 0,-30Q10,-14 0,4Z'),'#ff9cb2');c.restore()}
  S(c,rr(-600,786,1060,54,4),'#c58a3f',7);for(let x=-590;x<450;x+=62)L(c,P(`M${x},788v50`),'rgba(90,40,20,.35)',3);for(const x of[60,250,430])S(c,rr(x-13,826,26,100,4),'#8a5430',5);S(c,rr(430,752,20,60,5),'#8a5430',4);
  const[ux,uy]=this.ujung();const tr=g.st==='lempar'||g.st==='tunggu'||g.st==='cicip'||g.st==='gigit'||g.st==='tarik';
  drawPet(c,me);const bd=g.st==='tarik'?g.te*.5:0;L(c,P(`M${me.x+34},${me.y-64}Q${me.x+70},${me.y-190+bd*.2} ${ux},${uy+bd*.4}`),'#8a5430',8);S(c,el(me.x+46,me.y-88,10),'#e5324b',3);
  if(tr){let x=g.px,y=g.py;if(g.st==='lempar'){x=lerp(ux,g.px,g.t);y=lerp(uy,g.py,g.t)-sin(g.t*PI)*110}if(g.st==='tarik'){x=g.x_||g.px;y=g.y_||g.py}g.dip=Math.max(0,(g.dip||0)-dt);const d=g.st==='gigit'?20:g.dip?9:sin(T*3)*2.5;L(c,P(`M${ux},${uy+bd*.4}Q${(ux+x)/2},${(uy+y)/2+(g.st==='tarik'?0:46)} ${x},${y+d-12}`),'rgba(255,255,255,.9)',2.4);if(g.st!=='tarik'){c.save();if(g.st!=='lempar'){c.beginPath();c.rect(x-40,y-90,80,96);c.clip()}S(c,P(`M${x-11},${y+d}Q${x},${y+d-34} ${x+11},${y+d}Z`),'#e5324b',3);S(c,P(`M${x-11},${y+d}H${x+11}Q${x},${y+d+18} ${x-11},${y+d}Z`),'#fffaf4',3);c.restore()}}
  malam(c,1000,.75,[[430,740,260,'#ffb84a']]);partikel(c,dt);
  if(g.st==='tarik'){const w=270,x=cam.x+VW/2-w/2,y=H-VH+Math.min(130,VH*.13)+SAT/SC;S(c,rr(x-14,y-14,w+28,86,18),'#fff8ee',4);c.fillStyle='#4b2136';c.font='800 18px Fredoka,sans-serif';c.textAlign='left';c.fillText('Tali',x,y+14);c.fillText('Ikan',x,y+48);for(const[j,v,k]of[[0,g.te,g.te>70?'#e5324b':'#ffbf2e'],[1,g.pr,'#4c9a5b']]){F(c,rr(x+48,y+j*34,w-48,18,9),'#ffd3db');F(c,rr(x+48,y+j*34,Math.max(10,(w-48)*Math.min(1,v/100)),18,9),k)}
   c.textAlign='center';c.font='400 26px "Cherry Bomb One",sans-serif';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#4b2136';c.fillStyle=g.kuat?'#ff8fa8':'#fff8ee';const t=g.kuat?'Ikannya ngamuk, lepas dulu!':'Tahan buat narik';c.strokeText(t,cam.x+VW/2,y+114);c.fillText(t,cam.x+VW/2,y+114)}
  layarnya();S(c,rr(innerWidth-128,12+SAT,116,46,16),'#fff8ee',3);c.fillStyle='#4b2136';c.font='800 18px Fredoka,sans-serif';c.textAlign='center';c.fillText('Umpan '+g.um,innerWidth-70,41+SAT);dunia();balon(c,me)}};
