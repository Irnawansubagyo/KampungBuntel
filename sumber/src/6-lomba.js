// ===================================================================
// LOMBA: makan kerupuk, balap karung, mancing
// ===================================================================
let g=null; // keadaan mini game yang sedang jalan
const besar=(t,k='#ffd23f')=>par({x:cam.x+VW/2,y:H-VH+VH*.36,vy:-26,l:.95,k:'teks',x_:t,c:k,vr:0,rot:0});
async function hitung(){const my=tok;for(const a of['3','2','1']){besar(a,'#fff8ee');nada(440,.14,'square',.12);await jeda(.75);if(tok!==my)return}besar('Mulai!');nada(880,.35,'square',.14);if(g)g.on=1}
function hadiah(k,juara,dasar){const f=upahHari(),m=(riang()?1.5:1)*(soreH()?1.5:1)*f,n=Math.max(1,Math.round(dasar*m));naik('perut',-7);naik('bersih',-9);naik('senang',12);emit('lomba');if(juara===1){S_.best[k]=(S_.best[k]||0)+1;emit('juara');emit('juara_'+k);X.menang()}else X.kalah();S_.koin+=n;xp(juara===1?22:10);simpan();
  tutup.f=()=>pergi('desa','lapangan');lembar(['','Juara 1!','Juara 2','Juara 3','Juara harapan'][juara],null,()=>`<div class="hasil">${ic(k==='krupuk'?'ui:krupuk':'ui:balap')}<strong>+${n} koin</strong><p>${juara===1?'Satu kampung tepuk tangan. Lawan berikutnya lebih jago.':juara===2?'Dikit lagi! Kalah tipis.':'Yang penting kenyang ketawa.'}${riang()?' Termasuk bonus Buntel bahagia.':''}${soreH()?' Ada bonus lomba sore juga.':''}${f<1?' Sudah lebih dari 5 lomba hari ini, jadi koinnya berkurang.':''}</p><div class="aksi"><button class="kue" data-a="tutup">Kampung</button><button class="kue utama" data-a="lomba|${k}">Main lagi</button></div></div>`)}
$('#back').onclick=()=>{audio();X.klik();if(!tirai)sceneName==='bola'?pergi('home'):pergi('desa',sceneName==='pancing'?'empang':'lapangan')};
const siapkan=o=>{mode='lomba';me.stop();Object.assign(me,{z:0,bz:0,vz:0,dir:1,hold:null,foam:[],rot:0,karung:0,eye:'open',et:0,say:null,makan:null,land:null},o);tampil(0,0,1);$('#back span').textContent=sceneName==='bola'?'Rumah':'Kampung'};
function lapanganBg(c,W,y=600){gambarJauh(c,W);const v=lapis_('rumput'+y,1000,900-y+40,c=>{c.translate(0,-(y-40));S(c,rr(-20,y-26,1040,60,0),'#5aa857',6);rumputBatu(c,1000,y-10,900,'#8fd06f')});for(let x=Math.floor(cam.x/1000)*1000;x<cam.x+VW;x+=1000)c.drawImage(v,x,y-40,1001,900-y+40)}
const NONTON=Object.keys(WARNA);
function penonton(c,x0,n,y,j=112){for(let i=0;i<n;i++){const s=x0+i;const x=s*j;if(x<cam.x-90||x>cam.x+VW+90)continue;const q=((s%40)+40)%40,sn=(s+(T*.7|0))%3===0,v=wajahP(q,sn),hp=abs(sin(T*(4+q%3)+s))*16;c.globalAlpha=.2;F(c,el(x,y,36,7),INK);c.globalAlpha=1;c.drawImage(v,x-75,y-hp-168,150,180)}}
function wajahP(q,sn){const id='pn'+q+(sn?'h':'');let v=spr.get(id);if(!v){v=document.createElement('canvas');v.width=150*RS;v.height=180*RS;const c=v.getContext('2d');c.scale(RS,RS);drawPet(c,mini({d:{w:NONTON[(q*3)%8],t:Object.keys(EAR)[(q*2)%5],e:'pompom',c:Object.keys(CORAK)[(q*7)%5],m:'bulat'}},{x:75,y:168,s:.56,noSh:1,tw:q,eye:sn?'happy':'open',arm:q%2?1:0,mo:(q%2)*.6,fx:sin(q)*.5,dir:q%2?1:-1}));spr.set(id,v)}return v}

// ---------- MAKAN KERUPUK ----------
const NB=12;
ADEGAN.krupuk={w:1000,fokus:()=>500,
 masuk(){siapkan({x:500,y:772,s:1.22,noSh:0});const w=Math.min(9,S_.best.krupuk||0);g={on:0,w,L:[{p:npc('ucup',{x:352,y:762}),x:352},{p:me,x:500,aku:1},{p:npc('kumis',{x:650,y:762,s:.94}),x:650}],urut:[]};for(const l of g.L)Object.assign(l,{b:0,ph:rnd(0,6),A:l.aku?96:44,gt:-1,kn:0,ai:rnd(.9,1.3),dz:0});hitung()},
 keluar(){g=null;mode=null;me.s=1},
 sudah(l){return l.b>=NB},
 gigit(l){if(l.gt>=0||l.dz>0||l.b>=NB)return;l.gt=0;l.kn=0;if(l.aku)X.lompat()},
 step(dt){if(!g)return;for(const l of g.L){const p=l.p,s=this.sudah(l);if(!l.aku)p.step(dt);if(!s)l.ph+=dt*(l.aku?3+l.b*.2+g.w*.16:2.6);l.kx=l.x+sin(l.ph)*l.A;l.ky=520-(1-cos(sin(l.ph)*.3))*200;
   if(l.dz>0){l.dz-=dt;p.eye='dizzy';p.et=.1}
   else if(!s&&g.on){p.lx=clamp((l.kx-p.x)/50,-1,1);p.ly=-1;if(l.gt<0)p.mo=.35+.2*sin(T*9)}
   if(l.gt>=0){l.gt+=dt;const u=l.gt/.36,hh=772-520-92*p.s+14;p.z=sin(Math.min(1,u)*PI)*hh;p.mo=u<.45?1:.15;p.sq=u<.5?-.13:.04;if(!l.kn&&u>.3){l.kn=1;const d=abs(l.kx-l.x);if(d<(l.aku?44:999)){const n=l.aku&&d<15?2:1;l.b=Math.min(NB,l.b+n);X.krauk();p.muka('happy',.35);for(let i=0;i<9;i++)par({x:l.kx,y:l.ky+20,vx:rnd(-160,160),vy:rnd(-200,40),g:800,l:.7,k:'remah',c:pick(['#ffedc4','#f3c98f']),r:rnd(4,10)});if(l.aku)tulis(l.kx,l.ky-60,n>1?'Pas! Krauk 2x':'Krauk!',n>1?'#ffd23f':'#fff8ee');if(this.sudah(l)){g.urut.push(l);p.muka('happy',9,{arm:1});if(l.aku)bintang(l.x,480,26)}}
      else{l.dz=.6;X.jatuh();tulis(l.x,l.ky-50,'Luput!','#ff8fa8')}}
     if(u>=1){l.gt=-1;p.z=0;p.sv+=3}}
   if(!l.aku&&g.on&&!s){l.ai-=dt;if(l.ai<0){l.ai=rnd(.7,1.22)/(.88+g.w*.08);R()<.09?(l.dz=.8,tulis(l.x,470,'Aduh!','#fff8ee')):this.gigit(l)}}}
  const aku=g.L[1];if(g.on&&!g.fin&&(this.sudah(aku)||g.urut.length>=2)){g.fin=1;const j=this.sudah(aku)?g.urut.indexOf(aku)+1:3;if(j===3)me.muka('open',3,{m:'sad'});jeda(1.5).then(()=>hadiah('krupuk',j,[0,18,9,4][j]))}},
 draw(c,dt){lapanganBg(c,1000);bendera(c,-60,330,500,300);bendera(c,500,300,1060,330);penonton(c,-1,12,668,96);
  for(const x of[-40,215,785,1040])S(c,rr(x-9,250,18,470,4),'#d8b27a',5);S(c,rr(-80,244,1160,20,9),'#d8b27a',5);for(let x=-60;x<1080;x+=90)F(c,rr(x,244,6,20),'#a97c45');
  for(const l of g.L){L(c,P(`M${l.x},262L${l.kx},${l.ky-(this.sudah(l)?0:30)}`),'#fff8ee',4);if(this.sudah(l))F(c,el(l.kx,l.ky,6),'#fff8ee')}
  for(const l of g.L)drawPet(c,l.p);
  for(const l of g.L)if(!this.sudah(l)){c.save();c.translate(l.kx,l.ky+18);c.rotate(-sin(l.ph)*.3);krupuk(c,l.aku?52:40,l.b/NB);c.restore()}
  for(const l of g.L){const w=l.aku?128:100,y=812;S(c,rr(l.x-w/2,y,w,20,10),'#4b2136',2);F(c,rr(l.x-w/2+4,y+4,Math.max(12,(w-8)*l.b/NB),12,6),l.aku?'#ffbf2e':'#ff8fa8');c.fillStyle='#fff8ee';c.font='800 19px "M PLUS Rounded 1c",sans-serif';c.textAlign='center';c.lineWidth=6;c.strokeStyle='#4b2136';const t=l.aku?S_.nama:l.p.nama;c.strokeText(t,l.x,y+44);c.fillText(t,l.x,y+44)}
  malam(c,1000,.72,[[215,300,260,'#ffb84a'],[785,300,260,'#ffb84a']]);partikel(c,dt)},
 down(){if(g&&g.on)this.gigit(g.L[1]);return 1}};

// ---------- BALAP KARUNG ----------
const AKHIR=4800;
ADEGAN.balap={w:5400,fokus:()=>me.x+VW*.1,
 masuk(){siapkan({x:170,y:800,karung:1,s:.98});const w=Math.min(8,S_.best.balap||0);g={on:0,w,t:0,k:0,urut:[],L:[npc('kumis',{y:690}),npc('sri',{y:745}),me,npc('ucup',{y:858})].map((p,i)=>{p.x=170;p.karung=1;p.dir=1;return{p,aku:p===me,st:0,t:0,d:0,T:.5,v:[1.0,1.06,0,.97][i]}}),ay:{x:2300,y:560,z:0,dir:1,t:0,run:1,s:1,tm:4}};g.hint=1;hitung()},
 keluar(){g=null;mode=null;me.karung=0;me.s=1;me.rot=0},
 lompat(l,d,t){l.st=1;l.t=0;l.d=d;l.x0=l.p.x;l.T=t;l.p.sv=-2.6;l.pas=0;l.cpt=0;debu(l.p.x-20,l.p.y,3)},
 jatuh(l,t){l.st=2;l.t=t;X.jatuh();l.p.vr=0;l.p.eye='dizzy';l.p.et=t;debu(l.p.x+30,l.p.y,9);tulis(l.p.x,l.p.y-190,pick(['Gubrak!','Aduh!','Brukk!']),'#ff8fa8')},
 gerakan(l,dt){const p=l.p;
   if(l.st===1){l.t+=dt;const u=Math.min(1,l.t/l.T);p.x=l.x0+l.d*u;p.z=sin(u*PI)*(46+l.d*.25);p.rot=sin(u*TAU)*.07;if(u>=1){l.st=0;l.t=0;p.z=0;p.rot=0;p.sv+=3.2;if(l.aku){X.tepuk();if(l.cpt){g.k=0;this.jatuh(l,.6)}else if(l.pas){g.k++;this.pas(l)}}}}
   else if(l.st===2){l.t-=dt;p.rot=lerp(p.rot,l.t>.18?1.45:0,1-Math.pow(.00001,dt));if(l.t<=0){l.st=0;l.t=0;p.rot=0}}
   else{l.t+=dt;if(l.v&&g.on&&!l.fin&&l.t>.03)R()<.018?this.jatuh(l,1):this.lompat(l,rnd(88,117)*l.v*(1+g.w*.033),.47)}
   if(l.fin&&l.st===0&&p.x<AKHIR+170)this.lompat(l,90,.45)},
 step(dt){if(!g)return;if(g.on)g.t+=dt;for(const l of g.L){const p=l.p;if(!l.aku)p.step(dt);this.gerakan(l,dt);
   if(!l.fin&&p.x>=AKHIR){l.fin=1;g.urut.push(l);p.muka('happy',9,{arm:1});if(l.aku){bintang(p.x,p.y-130,30);X.naik()}}}
  const a=g.ay;a.t+=dt;if(g.on){a.tm-=dt;if(a.tm<0&&!a.go){const q=g.L.filter(l=>!l.aku&&!l.fin).sort((m,n)=>n.p.x-m.p.x)[0];if(q&&q.p.x>me.x-80){a.go=q;a.x=q.p.x+330;a.y=590;a.dir=-1}else a.tm=2}if(a.go){const p=a.go.p,dx=p.x+30-a.x,dy=p.y-a.y,q=Math.hypot(dx,dy);if(q<46){X.petok();if(a.go.st!==2)this.jatuh(a.go,1.3);for(let i=0;i<8;i++)par({x:a.x,y:a.y-40,vx:rnd(-160,160),vy:rnd(-220,-40),g:200,l:1,k:'bulu',r:10});a.go=null;a.tm=rnd(4,7);a.kb=1.6}else{a.x+=dx/q*380*dt;a.y+=dy/q*380*dt}}else if(a.kb>0){a.kb-=dt;a.y-=240*dt;a.x+=200*dt;a.dir=1}}
  const aku=g.L[2];if(!g.fin&&(aku.fin||g.urut.length>=3)){g.fin=1;const j=aku.fin?g.urut.indexOf(aku)+1:4;jeda(1.6).then(()=>hadiah('balap',j,[0,26,15,8,3][j]))}},
 pas(l){const k=Math.min(g.k,12);tulis(l.p.x,l.p.y-210,g.k>1?'Pas! '+g.k+'x':'Pas!','#ffd23f');nada(520+k*45,.1,'triangle',.25,60);this.lompat(l,84+k*3.6,Math.max(.36,.5-k*.012))},
 down(){if(!g||!g.on)return 1;const l=g.L.find(l=>l.aku);if(l.fin||l.st===2)return 1;if(l.st===0){if(l.t<.15&&l.d){g.k++;this.pas(l)}else{g.k=0;this.lompat(l,92,.5);X.lompat()}}else{const s=l.T-l.t;if(s<.17)l.pas=1;else if(l.t>.09&&!l.cpt){l.cpt=1;tulis(l.p.x,l.p.y-210,'Kecepetan!','#ff8fa8')}}return 1},
 draw(c,dt){lapanganBg(c,5400,600);const a0=Math.floor(cam.x/112)-1;penonton(c,a0,Math.ceil(VW/112)+3,634);
  for(let x=Math.floor(cam.x/560)*560;x<cam.x+VW+560;x+=560){S(c,rr(x-6,330,12,300,3),'#d8b27a',3);bendera(c,x,338,x+560,338)}
  F(c,rr(cam.x-20,648,VW+40,240),'#c99563');F(c,rr(cam.x-20,648,VW+40,8),'#a87348');for(const y of[717,772,829]){c.setLineDash([46,30]);L(c,P(`M${Math.floor(cam.x/76)*76},${y}H${cam.x+VW+80}`),'rgba(255,248,238,.75)',5);c.setLineDash([])}
  for(let x=Math.floor(cam.x/130)*130;x<cam.x+VW;x+=130)F(c,el(x+(x*7)%60,664+(x*13)%210,9,4),'rgba(110,60,40,.22)');
  const garis=(x)=>{for(let j=0;j<8;j++)for(let i=0;i<2;i++)F(c,rr(x+i*24,652+j*29.5,24,29.5),(i+j)%2?'#4b2136':'#fffaf4')};garis(236);garis(AKHIR);
  c.save();c.translate(AKHIR+24,0);for(const s of[-1,1])S(c,rr(s*8-9,s<0?330:360,18,s<0?320:530,4),'#d8b27a',4);S(c,rr(-150,300,300,66,12),'#e5324b',7);c.fillStyle='#fffaf4';c.font='400 40px "Mochiy Pop One",sans-serif';c.textAlign='center';c.fillText('Finis',0,348);c.restore();
  if(g.ay.go||g.ay.kb>0)drawAyam(c,g.ay);
  for(const l of g.L){if(l.aku){const u=l.st===1?1-l.t/l.T:0,ok=l.st===0?l.t<.15:l.T-l.t<.17;L(c,el(l.st===1?l.x0+l.d:me.x,me.y,70+u*90,15+u*19),ok?'#ffd23f':'rgba(255,248,238,.9)',ok?8:5)}drawPet(c,l.p)}
  malam(c,5400,.72,[]);partikel(c,dt);
  layarnya();const W=innerWidth,w=Math.min(420,W-186),x0=W-w-24,y0=36+SAT;S(c,rr(x0,y0-7,w,14,7),'#4b2136',2);for(const l of[...g.L].sort((a,b)=>a.aku-b.aku)){const u=clamp((l.p.x-170)/(AKHIR-170),0,1);c.save();c.translate(x0+u*w,y0);F(c,el(0,0,l.aku?17:13),l.aku?'#ffd23f':'#fff8ee');F(c,el(0,0,l.aku?13:10),WARNA[l.p.d.w][0]);F(c,el(-4,-1,1.8,2.4),INK);F(c,el(4,-1,1.8,2.4),INK);c.restore()}dunia();
  if(g.t<4&&g.on||!g.on){c.font='800 25px "M PLUS Rounded 1c",sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#4b2136';c.fillStyle='#fff8ee';const t='Ketuk pas lingkarannya kuning';c.strokeText(t,cam.x+VW/2,H-VH+150);c.fillText(t,cam.x+VW/2,H-VH+150)}}};

// ---------- MANCING ----------
const ikanBaru=()=>{const k=ikanUndi(),jk=k[0]==='~',l=jk?1:IKAN[k][1],cm=jk?0:ikanCm(k),d=R()<.5?1:-1;return{k:jk?k.slice(1):k,cm,l,s:jk?.8:[0,1,1.25,1.7,2.4][l]*(.85+.3*(cm-IKAN[k][2])/(IKAN[k][3]-IKAN[k][2])),x:rnd(330,980),y:rnd(520,720),dir:d,v:rnd(28,60),t:R()*9,tx:rnd(330,980),ty:rnd(510,730)}};
ADEGAN.pancing={w:1000,fokus:()=>500,
 masuk(){siapkan({x:345,y:806,dir:1,bz:0});g={st:'siap',um:5,dapat:[],I:Array.from({length:8},ikanBaru),px:0,py:0,te:0,pr:0,tahan:0,on:1};me.talk('Lempar ke dekat bayangan ikan!',3)},
 keluar(){g=null;mode=null},
 ujung(){return[me.x+122,me.y-me.z-212+(g.st==='tarik'?18+sin(T*30)*3:0)]},
 habis(){g.um--;g.f=null;if(g.um<=0){g.st='selesai';jeda(1.6).then(()=>{const n=g.dapat.length;naik('senang',10);tutup.f=()=>pergi('desa','empang');lembar('Umpan habis',null,()=>`<div class="hasil"><div class="aksi">${g&&n?g.dapat.map(k=>ic(FOOD[k]?'fd:'+k:'tm:'+k,'width:72px;height:72px')).join(''):ic('ui:pancing')}</div><p>${n?`Dapat ${n} tangkapan. Ikannya bisa dimakan, atau dijual di Mang Udin.`:'Nggak dapat apa-apa. Ikannya lagi rapat.'}</p><div class="aksi"><button class="kue" data-a="tutup">Kampung</button><button class="kue utama" data-a="lomba|pancing">Mancing lagi</button></div></div>`)})}else g.st='siap'},
 step(dt){if(!g)return;for(const f of g.I){f.t+=dt;if(f===g.f&&g.st!=='siap')continue;const dx=f.tx-f.x,dy=f.ty-f.y,q=Math.hypot(dx,dy);if(q<12){f.tx=rnd(320,985);f.ty=rnd(510,735);f.v=rnd(26,64)}else{f.x+=dx/q*f.v*dt;f.y+=dy/q*f.v*dt;f.dir=dx>0?1:-1}}
  if(g.st==='lempar'){g.t+=dt*2;if(g.t>=1){g.st='tunggu';g.t=0;g.wt=rnd(.6,1.8);X.plung();for(let i=0;i<2;i++)par({x:g.px,y:g.py,l:.8+i*.3,k:'cincin',r:16,vr:0,rot:0})}}
  else if(g.st==='tunggu'){g.t+=dt;if(g.t>g.wt&&!g.f){const L_=g.I.filter(f=>Math.hypot(f.x-g.px,f.y-g.py)<330).sort((a,b)=>Math.hypot(a.x-g.px,a.y-g.py)-Math.hypot(b.x-g.px,b.y-g.py));g.f=L_[0]||null;g.wt=g.t+.7;g.ci=1+(R()*3|0)}
   if(g.f){const f=g.f,dx=g.px-f.x-(f.x<g.px?26:-26),dy=g.py+6-f.y,q=Math.hypot(dx,dy);f.dir=g.px>f.x?1:-1;if(q>5){f.x+=dx/q*105*dt;f.y+=dy/q*105*dt}else{g.st='cicip';g.t=.5}}}
  else if(g.st==='cicip'){g.t-=dt;if(g.t<0){if(g.ci-->0){g.t=rnd(.35,.8);g.dip=.22;nada(700,.05,'sine',.15,-200);par({x:g.px,y:g.py,l:.5,k:'cincin',r:10,vr:0,rot:0})}else{g.st='gigit';g.t=.85;X.plung();tulis(g.px,g.py-50,'!','#ffd23f');me.muka('wow',.9)}}}
  else if(g.st==='gigit'){g.t-=dt;if(g.t<0){me.talk('Yah, lepas.');g.f.tx=g.px+400*g.f.dir*-1;g.f.v=200;this.habis()}}
  else if(g.st==='tarik'){const f=g.f,s=f.s;g.sg-=dt;if(g.sg<0){g.kuat=!g.kuat&&R()<.75;g.sg=g.kuat?rnd(.6,1.1):rnd(.8,1.7);g.vx=rnd(-1,1)*80}if(g.tahan){g.pr+=dt*(g.kuat?9:31)/Math.sqrt(s);g.te+=dt*(g.kuat?95:30)*Math.sqrt(s)}else{g.te-=dt*62;g.pr-=dt*5}g.te=Math.max(0,g.te);g.pr=clamp(g.pr,0,100);const a=g.pr/100;g.px=clamp(g.px+g.vx*dt*(1-a),330,960);g.x_=lerp(g.px,me.x+110,a*a);g.y_=lerp(g.py,745,a*a);f.x=g.x_;f.y=g.y_;f.dir=me.x<f.x?1:-1;if(R()<dt*(g.kuat?26:9))par({x:g.x_+rnd(-26,26),y:g.y_,vx:rnd(-90,90),vy:rnd(-280,-110),g:900,l:.6,k:'tetes',r:rnd(4,9)});if(g.tahan&&R()<dt*14)nada(190+g.te*3,.04,'square',.05);me.rot=-.1-(g.tahan?.08:0)+sin(T*26)*.02*(g.te/60);me.mo=g.te>65?.7:0;
   if(g.te>=100){me.rot=0;X.jatuh();me.talk('Putus!');me.muka('dizzy',1.4);f.v=240;f.tx=990;tulis(g.x_,g.y_-60,'Putus!','#ff8fa8');this.habis()}
   else if(g.pr>=100){me.rot=0;const k=f.k;g.I=g.I.filter(i=>i!==f);g.I.push(ikanBaru());g.dapat.push(k);X.basah();bintang(me.x+60,me.y-160,10);if(FOOD[k]){me.hold='fd:'+k;me.muka('happy',1.8,{arm:1});me.talk(FOOD[k].n+'!');X.menang();dapatIkan(k,f.cm);emit('ikan');xp(5+f.l*3)}else temu(k);const my=tok;jeda(1.7).then(()=>{if(tok===my)me.hold=null});this.habis()}}},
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
  if(g.st==='tarik'){const w=270,x=cam.x+VW/2-w/2,y=H-VH+Math.min(130,VH*.13)+SAT/SC;S(c,rr(x-14,y-14,w+28,86,18),'#fff8ee',4);c.fillStyle='#4b2136';c.font='800 18px "M PLUS Rounded 1c",sans-serif';c.textAlign='left';c.fillText('Tali',x,y+14);c.fillText('Ikan',x,y+48);for(const[j,v,k]of[[0,g.te,g.te>70?'#e5324b':'#ffbf2e'],[1,g.pr,'#4c9a5b']]){F(c,rr(x+48,y+j*34,w-48,18,9),'#ffd3db');F(c,rr(x+48,y+j*34,Math.max(10,(w-48)*Math.min(1,v/100)),18,9),k)}
   c.textAlign='center';c.font='400 26px "Mochiy Pop One",sans-serif';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#4b2136';c.fillStyle=g.kuat?'#ff8fa8':'#fff8ee';const t=g.kuat?'Ikannya ngamuk, lepas dulu!':'Tahan buat narik';c.strokeText(t,cam.x+VW/2,y+114);c.fillText(t,cam.x+VW/2,y+114)}
  layarnya();S(c,rr(innerWidth-128,12+SAT,116,46,16),'#fff8ee',3);c.fillStyle='#4b2136';c.font='800 18px "M PLUS Rounded 1c",sans-serif';c.textAlign='center';c.fillText('Umpan '+g.um,innerWidth-70,41+SAT);dunia();balon(c,me)}};
