// ===================================================================
// LOMBA: makan kerupuk, balap karung, mancing
// ===================================================================
let g=null; // keadaan mini game yang sedang jalan
// tingkat susah ikut kemampuan pemain: menang naik sedikit, kalah turun lebih banyak, jadi rata-rata menang dua dari tiga
// balap karung mulainya lebih gampang dan boleh turun lebih jauh, karena iramanya butuh dibiasakan
const SLA={krupuk:[0,-3],balap:[-2.5,-8]},tkS=k=>S_.sl[k]??SLA[k][0];
const sulit=(k,mx)=>clamp(tkS(k),SLA[k][1],mx),aturS=(k,j)=>{S_.sl[k]=clamp(tkS(k)+(j===1?.5:j===2?-.7:-1.1),SLA[k][1],12)};
const besar=(t,k='#ffd23f')=>par({x:cam.x+VW/2,y:H-VH+VH*(scene&&scene.hty?scene.hty():.36),vy:-26,l:.95,k:'teks',x_:t,c:k,vr:0,rot:0});
async function hitung(){const my=tok;for(const a of['3','2','1']){besar(a,'#fff8ee');nada(440,.14,'square',.12);await jeda(.75);if(tok!==my)return}besar('Mulai!');nada(880,.35,'square',.14);if(g)g.on=1}
// menang lebih bikin senang daripada kalah
const SENANGJ=[0,18,12,9,6];
// lomba resmi cuma sekali sehari per jenis (akhir pekan dua kali), sisanya latihan tanpa hadiah
const jatahL=()=>1+(tgl().hr>4?1:0)+(gr('panggung')?1:0),sisaL=k=>Math.max(0,jatahL()-kaliH('l_'+k));
function hadiah(k,juara,dasar){const rs=sisaL(k)>0,m=(riang()?1.25:1)*(1+ahli('lomba')*.04)*(gr('panggung')?1.25:1),n=rs?Math.max(1,Math.round(dasar*m))+(juara===1&&jago('lomba',9)?10:0):0;tambahH('l_'+k);naik('perut',-4);naik('bersih',-8);const sr=seru((SENANGJ[juara]||6)*(rs?1:.5)*(jago('lomba',6)?2:1));emit('lomba');aturS(k,juara);if(juara===1){if(rs)S_.best[k]=(S_.best[k]||0)+1;emit('juara');emit('juara_'+k);X.menang();if(rs)catatH('ui:'+k,`Juara 1 ${k==='krupuk'?'makan kerupuk':'balap karung'}.`)}else X.kalah();S_.koin+=n;S_.hri.m+=n;xp(rs?juara===1?16:8:3);ahliX('lomba',(juara===1?9:5)*(rs?1:.5));betah(1);simpan();const ls=sisaL(k)<1;
  tutup.f=()=>pergi('desa','lapangan');lembar(['','Juara 1!','Juara 2','Juara 3','Juara harapan'][juara],null,()=>`<div class="hasil">${ic(k==='krupuk'?'ui:krupuk':'ui:balap')}<strong>${rs?`+${n} koin`:'Latihan'}</strong><p>${juara===1?'Satu kampung tepuk tangan.':juara===2?'Dikit lagi! Kalah tipis.':'Yang penting kenyang ketawa.'}${rs&&riang()?' Termasuk bonus lagi bahagia.':''}${rs?'':' Lomba berhadiah cuma sekali sehari, tapi latihan bikin makin jago.'}</p>${barSeru(sr)}<div class="aksi"><button class="kue" data-a="tutup">Kampung</button><button class="kue utama" data-a="lomba|${k}">${ls?'Latihan':'Lomba lagi'}<small class="byk">${biaya(k)}</small></button></div></div>`)}
$('#back').onclick=()=>{audio();X.klik();if(!tirai)sceneName==='maker'?batalMaker():sceneName==='bola'?pergi('home'):scene.balik?scene.balik():pergi('desa',sceneName==='pancing'?'empang':'lapangan')};
const siapkan=o=>{tenaga(tg(sceneName));S_.kgt=(S_.kgt||0)+jmK(sceneName);mode='lomba';me.stop();Object.assign(me,{z:0,bz:0,vz:0,dir:1,hold:null,foam:[],rot:0,karung:0,eye:'open',et:0,say:null,makan:null,land:null},o);tampil(0,0,1);$('#back span').textContent=sceneName==='bola'?'Rumah':'Kampung'};
function lapanganBg(c,W,y=600){gambarJauh(c,W);const v=lapis_('rumput'+y,1000,900-y+40,c=>{c.translate(0,-(y-40));S(c,rr(-20,y-26,1040,60,0),'#5aa857',6);rumputBatu(c,1000,y-10,900,'#8fd06f')});for(let x=Math.floor(cam.x/1000)*1000;x<cam.x+VW;x+=1000)c.drawImage(v,x,y-40,1001,900-y+40)}
const NONTON=Object.keys(WARNA);
function penonton(c,x0,n,y,j=112){for(let i=0;i<n;i++){const s=x0+i;const x=s*j;if(x<cam.x-90||x>cam.x+VW+90)continue;const q=((s%40)+40)%40,sn=(s+(T*.7|0))%3===0,v=wajahP(q,sn),hp=abs(sin(T*(4+q%3)+s))*16;bayangG(c,x,y,60);c.drawImage(v,x-75,y-hp-168,150,180)}}
function wajahP(q,sn){const id='pn'+q+(sn?'h':'');let v=spr.get(id);if(!v){v=document.createElement('canvas');v.width=150*RS;v.height=180*RS;const c=v.getContext('2d');c.scale(RS,RS);drawPet(c,mini({d:{w:NONTON[(q*3)%8],t:Object.keys(EAR)[(q*2)%5],e:'pompom',c:Object.keys(CORAK)[(q*7)%5],m:'bulat',wg:1}},{x:75,y:168,s:.56,noSh:1,tw:q,eye:sn?'happy':'open',arm:q%2?1:0,mo:(q%2)*.6,fx:sin(q)*.5,dir:q%2?1:-1}));spr.set(id,v)}return v}

// ---------- MAKAN KERUPUK ----------
// Satu jari saja: geser ke kiri dan kanan, mulutnya ikut jarimu. Selama nempel di kerupuk, dia makan sendiri.
// Makin pas di tengah makin cepat habis. Nempel terus sampai lingkarannya penuh = mode lahap.
// Tidak ada hukuman: lepas dari kerupuk cuma berhenti makan. Tiga kerupuk, siapa yang habis duluan.
const KRP=[{r:38,k:0,n:10},{r:43,k:1,n:13},{r:50,k:2,n:17}],WKR=['#ffedc4','#ffb9c6','#ffd07a']; // ukuran, warna, banyaknya kunyahan
const SBR=112,LHP=2.6; // setengah lebar gerak mulut, lama nempel sampai jadi lahap
ADEGAN.krupuk={w:1000,fokus:()=>500,
 masuk(){siapkan({x:500,y:806,s:1.2,noSh:0});const w=sulit('krupuk',10);g={on:0,t:0,w,tx:500,vx:0,sk:0,lh:0,an:rnd(6,8),ag:0,ad:1,pas:0,L:[{p:npc('ucup',{x:306,y:712,s:.72}),x:306,F:63-w*2.1},{p:me,x:500,aku:1},{p:npc('kumis',{x:694,y:712,s:.74}),x:694,F:69-w*2.3}],urut:[]};
  for(const l of g.L){Object.assign(l,{r:0,b:0,gn:.5,gg:0,ph:rnd(0,9),sr:rnd(.93,1.07),kx:l.x,ky:0,th:0,ny:1,nt:0});if(!l.aku)l.p.dir=l.x<500?1:-1}me.dir=1;hitung()},
 keluar(){g=null;mode=null;me.s=1;me.rot=0},
 R(){return 56-Math.max(0,g.w)*1.3},
 step(dt){if(!g)return;const jl=g.on&&!g.fin;if(jl)g.t+=dt;
  // mulutnya ngikut jari
  const v=clamp((g.tx-me.x)*13,-900,900);g.vx=lerp(g.vx,v,1-Math.pow(.00002,dt));me.x=clamp(me.x+g.vx*dt,500-SBR-60,500+SBR+60);me.wk=Math.min(1,abs(g.vx)/300);me.wl+=dt*abs(g.vx)*.045;me.rot=clamp(g.vx*.00022,-.12,.12);
  // angin: kerupuk pemain terayun lebih lebar sebentar
  g.ag=Math.max(0,g.ag-dt*.55);if(jl){g.an-=dt;if(g.an<0){g.an=rnd(7,10)-Math.max(0,g.w)*.2;g.ag=1;g.ad=R()<.5?-1:1;besar('Angin!','#8fe4ff');desis(.7,.22,700);for(let i=0;i<14;i++)par({x:cam.x+(g.ad>0?-20:VW+20)+rnd(-60,60),y:rnd(280,640),vx:g.ad*rnd(500,800),vy:rnd(-30,30),l:rnd(.7,1.2),k:'bulu',r:rnd(6,11)})}}
  for(const l of g.L){const p=l.p,s=l.r>=3;if(!l.aku)p.step(dt);if(s)continue;const K=KRP[l.r],w=Math.max(0,g.w);
   if(jl)l.ph+=dt*(1.45+l.r*.2+w*.05)*l.sr;l.gn=Math.max(0,l.gn-dt);
   const A0=l.aku?52+l.r*17+w*3.4:20,x0=l.kx;l.kx=l.x+sin(l.ph)*A0+sin(l.ph*1.9+1)*A0*.28+(l.aku?g.ag*g.ad*sin(l.ph*2.6)*(34+w*3):0);if(l.aku)l.kx=clamp(l.kx,500-SBR-42,500+SBR+42);
   const my=p.y-88*p.s;l.ky=my-K.r*p.s*.02-12*abs(sin(l.ph))-(l.gn>0?Math.pow(l.gn/.5,2)*150:0);l.th=clamp((l.kx-l.x)*.0016+(l.kx-x0)/Math.max(.001,dt)*.0005,-.4,.4);
   if(l.aku){const d=abs(l.kx-me.x),R_=this.R(),kena=jl&&l.gn<=.1&&d<R_;me.lx=clamp((l.kx-me.x)/60,-1,1);me.ly=-.4;l.nt=kena?0:l.nt+dt;
    if(kena){const pas=d<R_*.34;g.pas+=((pas?1:0)-g.pas)*Math.min(1,dt*6);const q=(pas?1.5:d<R_*.68?1.15:.8)*(g.lh>0?1.9:1);l.b+=q*dt/K.n;if(g.lh<=0){g.sk+=dt*(pas?1.35:1);if(g.sk>=LHP){g.sk=0;g.lh=2.6;besar('LAHAP!','#ffd23f');X.naik();bintang(me.x,me.y-150,18)}}
     me.eye=g.lh>0?'bintang':pas?'happy':'open';me.et=.12;me.mo=.45+.45*sin(T*(g.lh>0?34:22));l.gg-=dt*q;
     if(l.gg<=0){l.gg=.24;X.krauk();if(pas)nada(520+g.sk*170,.06,'triangle',.13,120);me.sv+=g.lh>0?2.4:1.3;for(let i=0;i<(g.lh>0?7:4);i++)par({x:l.kx+rnd(-14,14),y:my+4,vx:rnd(-170,170),vy:rnd(-180,40),g:800,l:.6,k:'remah',c:pick([WKR[K.k],'#f3c98f']),r:rnd(4,9)});if(navigator.vibrate&&A.sfx&&SENTUH&&R()<.5)navigator.vibrate(6)}}
    else{g.pas=Math.max(0,g.pas-dt*4);g.sk=Math.max(0,g.sk-dt*1.1);if(jl){me.mo=.5+.25*sin(T*8);me.et=0;me.eye='open'}}
    g.lh=Math.max(0,g.lh-dt)}
   else{// lawan: iramanya naik turun, tapi jumlah waktunya sudah ditentukan
    l.ai=(l.ai||0)-dt;if(l.ai<0){l.ai=rnd(1.2,2.6);l.ny=rnd(.55,1.5)}p.lx=clamp((l.kx-p.x)/50,-1,1);p.x=lerp(p.x,l.kx,1-Math.pow(l.ny>.75?.02:.4,dt));if(jl&&l.gn<=0){const tn=KRP.reduce((a,k)=>a+k.n,0);l.b+=l.ny*dt/(l.F*K.n/tn)*.98;if(l.ny>.75){p.mo=.4+.4*sin(T*20+l.x);p.eye='happy';p.et=.1;if((l.gg-=dt)<0){l.gg=.36;p.sv+=1;par({x:p.x,y:my,vx:rnd(-80,80),vy:rnd(-100,10),g:700,l:.5,k:'remah',c:'#f3c98f',r:rnd(3,6)})}}else{p.mo=.3;p.et=0;p.eye='open'}}}
   if(l.b>=1){l.r++;l.b=0;l.gn=.5;X.pop();for(let i=0;i<12;i++)par({x:l.kx,y:l.ky,vx:rnd(-240,240),vy:rnd(-320,40),g:800,l:.8,k:'remah',c:pick([WKR[K.k],'#f3c98f','#fff8ee']),r:rnd(4,10)});
    if(l.r>=3){g.urut.push(l);p.muka('happy',9,{arm:1});if(l.aku){bintang(l.x,520,28);besar('Habis semua!')}else tulis(p.x,p.y-190,l.p.nama+' habis!','#ff8fa8')}
    else if(l.aku){tulis(l.kx,l.ky-60,l.r===1?'Satu habis!':'Tinggal satu!','#ffd23f');X.menang();me.jump(260)}}}
  const aku=g.L[1];if(g.on&&!g.fin&&(aku.r>=3||g.urut.length>=2)){g.fin=1;me.rot=0;const j=aku.r>=3?g.urut.indexOf(aku)+1:3;if(j===3)me.muka('open',3,{m:'sad'});jeda(1.4).then(()=>hadiah('krupuk',j,[0,14,6,3][j]))}},
 draw(c,dt){lapanganBg(c,1000);bendera(c,-60,330,500,300);bendera(c,500,300,1060,330);penonton(c,-1,12,652,96);cipratan(c);
  for(const x of[-40,150,850,1040])S(c,rr(x-9,250,18,450,4),'#d8b27a',5);S(c,rr(-80,244,1160,20,9),'#d8b27a',5);for(let x=-60;x<1080;x+=90)F(c,rr(x,244,6,20),'#a97c45');
  const gt=l=>{if(l.r>=3)return;const K=KRP[l.r],r=K.r*l.p.s;L(c,P(`M${l.x},262Q${(l.x+l.kx)/2},${(262+l.ky)/2} ${l.kx},${l.ky-r*.9}`),'#fff8ee',l.aku?4:3);c.save();c.translate(l.kx,l.ky);c.rotate(-l.th);krupuk(c,r,l.b,WKR[K.k]);c.restore()};
  const a=g.L[1];for(const l of g.L)if(!l.aku){drawPet(c,l.p);gt(l)}drawPet(c,me);
  // lingkaran di sekitar kerupuk: hijau waktu nempel, isinya menuju lahap
  if(a.r<3&&!g.fin){const K=KRP[a.r],r=K.r*me.s+15,ok=g.on&&a.nt<.05;if(g.w<4&&a.nt>.5&&g.on){c.globalAlpha=.5+.4*sin(T*9);L(c,el(a.kx,a.ky,r,r),'#fff8ee',5);const s=a.kx>me.x?1:-1;L(c,P(`M${me.x+s*78},${a.ky-14}l${s*16},14l${-s*16},14`),'#ffd23f',8);c.globalAlpha=1}
   if(g.lh>0){c.globalAlpha=.8;L(c,P(arkP(a.kx,a.ky,r,g.lh/2.6)),'#ffd23f',9);c.globalAlpha=1}else if(g.sk>.1){c.globalAlpha=.35;L(c,el(a.kx,a.ky,r,r),'#fff8ee',7);c.globalAlpha=1;L(c,P(arkP(a.kx,a.ky,r,g.sk/LHP)),ok?'#6fd06a':'#ffb347',7)}}
  gt(a);
  malam(c,1000,.72,[[190,300,260,'#ffb84a'],[810,300,260,'#ffb84a']]);partikel(c,dt);
  // papan kemajuan: tiap baris tiga kerupuk
  {const w=Math.min(300,VW-40),x=cam.x+VW/2-w/2,y=H-VH+(84+SAT)/SC;S(c,rr(x-12,y-12,w+24,104,18),'#fff8ee',4);[g.L[1],g.L[0],g.L[2]].forEach((l,i)=>{const v=y+i*30,q=(w-92)/3;c.fillStyle='#4b2136';c.font='800 17px Fredoka,sans-serif';c.textAlign='left';c.fillText((l.aku?S_.nama:l.p.nama.replace(/^(Dek|Pak) /,'')).slice(0,9),x,v+13);for(let j=0;j<3;j++){const u=l.r>j?1:l.r===j?l.b:0,X_=x+88+j*q;F(c,rr(X_,v,q-6,16,8),'#ffd3db');if(u>.02)F(c,rr(X_,v,Math.max(12,(q-6)*u),16,8),l.aku?'#ffb01f':'#ff8fa8')}});
   if(!g.on||a.r<1&&a.b<.35){c.textAlign='center';c.font='800 25px Fredoka,sans-serif';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#4b2136';c.fillStyle='#fff8ee';['Geser jarimu ke kiri dan kanan.','Mulutnya ikut, tempelin ke kerupuk.'].forEach((t,i)=>{c.strokeText(t,cam.x+VW/2,y+128+i*32);c.fillText(t,cam.x+VW/2,y+128+i*32)})}}},
 down(x){if(g){this.ph=1;g.tx=clamp(x,500-SBR-50,500+SBR+50)}return 1},
 move(x){if(g)g.tx=clamp(x,500-SBR-50,500+SBR+50)},up(){}};
{const tb={},kr=()=>sceneName==='krupuk'&&g,ub=()=>{if(kr()&&(tb.l||tb.r))g.tx=me.x+((tb.r?1:0)-(tb.l?1:0))*46};
 addEventListener('keydown',e=>{if(!kr()||/INPUT|TEXTAREA/.test(e.target.tagName))return;if(['ArrowLeft','a'].includes(e.key))tb.l=1;else if(['ArrowRight','d'].includes(e.key))tb.r=1;else return;e.preventDefault();ub()});
 addEventListener('keyup',e=>{if(['ArrowLeft','a'].includes(e.key))tb.l=0;if(['ArrowRight','d'].includes(e.key))tb.r=0;if(kr()&&!tb.l&&!tb.r)g.tx=me.x});setInterval(ub,40);
 // pakai mouse: tidak perlu ditekan, mulutnya ikut penunjuk
 cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&kr()){const[x]=keDunia(e.clientX,e.clientY);ADEGAN.krupuk.move(x)}})}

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
   else if(!q){c.save();c.translate(x,y-4);bayangG(c,0,7,54);S(c,P('M-5,-27L5,-29C7,-18 12,-9 24,-3C34,2 36,9 28,11C17,9 9,3 4,-4C5,3 7,10 2,14C-5,14 -9,5 -6,-4C-12,3 -22,9 -32,7C-34,0 -25,-4 -17,-9C-9,-13 -6,-19 -5,-27Z'),'#ffd84d',5);F(c,rr(-5,-31,10,7,2),'#7a5a2a');c.restore()}})},
 draw(c,dt){lapanganBg(c,5400,600);const a0=Math.floor(cam.x/112)-1;penonton(c,a0,Math.ceil(VW/112)+3,634);
  for(let x=Math.floor(cam.x/560)*560;x<cam.x+VW+560;x+=560){S(c,rr(x-6,330,12,300,3),'#d8b27a',3);bendera(c,x,338,x+560,338)}
  F(c,rr(cam.x-20,648,VW+40,240),'#c99563');F(c,rr(cam.x-20,648,VW+40,8),'#a87348');for(const y of[717,772,829]){c.setLineDash([46,30]);L(c,P(`M${Math.floor(cam.x/76)*76},${y}H${cam.x+VW+80}`),'rgba(255,248,238,.75)',5);c.setLineDash([])}cipratan(c,664);
  for(let x=Math.floor(cam.x/130)*130;x<cam.x+VW;x+=130)F(c,el(x+(x*7)%60,664+(x*13)%210,9,4),'rgba(110,60,40,.22)');
  const garis=(x)=>{for(let j=0;j<8;j++)for(let i=0;i<2;i++)F(c,rr(x+i*24,652+j*29.5,24,29.5),(i+j)%2?'#4b2136':'#fffaf4')};garis(236);garis(AKHIR);
  c.save();c.translate(AKHIR+24,0);for(const s of[-1,1])S(c,rr(s*8-9,s<0?330:360,18,s<0?320:530,4),'#d8b27a',4);{const kn=g=>{for(let i=0;i<9;i++){F(g,P(`M${8+i*34},0q7,34 -3,70h11q9,-36 1,-70Z`),'rgba(90,10,40,.2)');F(g,P(`M${20+i*34},0q7,34 -3,70h6q9,-36 1,-70Z`),'rgba(255,255,255,.14)')}};S(c,P('M-150,302Q0,314 150,302V364Q0,378 -150,364Z'),'#e5324b',5,c=>{c.save();c.translate(-150,302);kn(c);c.restore()});hurufB(c,0,337,[{t:'Finis',sz:42,y:16}],300,70,'cat','#fffaf0','#e5324b',{sh:'#8e1c3a',id:'fn',al:kn});for(const s of[-1,1])for(const v of[306,358])F(c,el(s*143,v,3),'#e8d9b8')}c.restore();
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
const umpanM=()=>5+(jago('pancing',3)?1:0)+(gr('dermaga')?1:0);
ADEGAN.pancing={w:1000,fokus:()=>500,
 masuk(){siapkan({x:345,y:806,dir:1,bz:0});g={st:'siap',um:umpanM(),dapat:[],I:Array.from({length:8},(_,i)=>!i&&lagiLele()?ikanJadi('mbahlele'):ikanBaru()),px:0,py:0,te:0,pr:0,tahan:0,on:1};me.talk(lagiLele()?'Itu dia Mbah Lele! Gede banget!':'Lempar ke dekat bayangan ikan!',3)},
 keluar(){g=null;mode=null},
 ujung(){return[me.x+122,me.y-me.z-212+(g.st==='tarik'?18+sin(T*30)*3:0)]},
 habis(){g.um--;g.f=null;if(g.um<=0){g.st='selesai';jeda(1.6).then(()=>{const n=g.dapat.length,sr=seru(10);naik('bersih',-6);tutup.f=()=>pergi('desa','empang');lembar('Umpan habis',null,()=>`<div class="hasil"><div class="aksi">${g&&n?g.dapat.map(k=>ic(FOOD[k]?'fd:'+k:'tm:'+k,'width:72px;height:72px')).join(''):ic('ui:pancing')}</div><p>${n?`Dapat ${n} tangkapan. Ikannya bisa dimakan, atau dijual di Mang Udin.`:'Nggak dapat apa-apa. Ikannya lagi rapat.'}</p>${barSeru(sr)}<div class="aksi"><button class="kue" data-a="tutup">Kampung</button><button class="kue utama" data-a="lomba|pancing">Mancing lagi<small class="byk">${biaya('pancing')}</small></button></div></div>`)})}else g.st='siap'},
 step(dt){if(!g)return;for(const f of g.I){f.t+=dt;if(f===g.f&&g.st!=='siap')continue;const dx=f.tx-f.x,dy=f.ty-f.y,q=Math.hypot(dx,dy);if(q<12){f.tx=rnd(320,985);f.ty=rnd(510,735);f.v=rnd(26,64)}else{f.x+=dx/q*f.v*dt;f.y+=dy/q*f.v*dt;f.dir=dx>0?1:-1}}
  if(g.st==='lempar'){g.t+=dt*2;if(g.t>=1){g.st='tunggu';g.t=0;g.wt=rnd(.6,1.8);X.plung();for(let i=0;i<2;i++)par({x:g.px,y:g.py,l:.8+i*.3,k:'cincin',r:16,vr:0,rot:0})}}
  else if(g.st==='tunggu'){g.t+=dt;if(g.t>g.wt&&!g.f){const L_=g.I.filter(f=>Math.hypot(f.x-g.px,f.y-g.py)<330).sort((a,b)=>Math.hypot(a.x-g.px,a.y-g.py)-Math.hypot(b.x-g.px,b.y-g.py));g.f=L_[0]||null;g.wt=g.t+.7;g.ci=1+(R()*3|0)}
   if(g.f){const f=g.f,dx=g.px-f.x-(f.x<g.px?26:-26),dy=g.py+6-f.y,q=Math.hypot(dx,dy);f.dir=g.px>f.x?1:-1;if(q>5){f.x+=dx/q*105*dt;f.y+=dy/q*105*dt}else{g.st='cicip';g.t=.5}}}
  else if(g.st==='cicip'){g.t-=dt;if(g.t<0){if(g.ci-->0){g.t=rnd(.35,.8);g.dip=.22;nada(700,.05,'sine',.15,-200);par({x:g.px,y:g.py,l:.5,k:'cincin',r:10,vr:0,rot:0})}else{g.st='gigit';g.t=.85;X.plung();tulis(g.px,g.py-50,'!','#ffd23f');me.muka('wow',.9)}}}
  else if(g.st==='gigit'){g.t-=dt;if(g.t<0){me.talk('Yah, lepas.');g.f.tx=g.px+400*g.f.dir*-1;g.f.v=200;this.habis()}}
  else if(g.st==='tarik'){const f=g.f,s=f.s;g.sg-=dt;if(g.sg<0){g.kuat=!g.kuat&&R()<.75;g.sg=g.kuat?rnd(.6,1.1):rnd(.8,1.7);g.vx=rnd(-1,1)*80}if(g.tahan){g.pr+=dt*(g.kuat?9:31)/Math.sqrt(s);g.te+=dt*(g.kuat?95:30)*Math.sqrt(s)*(jago('pancing',9)?.8:1)}else{g.te-=dt*62;g.pr-=dt*5}g.te=Math.max(0,g.te);g.pr=clamp(g.pr,0,100);const a=g.pr/100;g.px=clamp(g.px+g.vx*dt*(1-a),330,960);g.x_=lerp(g.px,me.x+110,a*a);g.y_=lerp(g.py,745,a*a);f.x=g.x_;f.y=g.y_;f.dir=me.x<f.x?1:-1;if(R()<dt*(g.kuat?26:9))par({x:g.x_+rnd(-26,26),y:g.y_,vx:rnd(-90,90),vy:rnd(-280,-110),g:900,l:.6,k:'tetes',r:rnd(4,9)});if(g.tahan&&R()<dt*14)nada(190+g.te*3,.04,'square',.05);me.rot=-.1-(g.tahan?.08:0)+sin(T*26)*.02*(g.te/60);me.mo=g.te>65?.7:0;
   if(g.te>=100){me.rot=0;X.jatuh();me.talk('Putus!');me.muka('dizzy',1.4);f.v=240;f.tx=990;tulis(g.x_,g.y_-60,'Putus!','#ff8fa8');this.habis()}
   else if(g.pr>=100){me.rot=0;const k=f.k;g.I=g.I.filter(i=>i!==f);g.I.push(ikanBaru());g.dapat.push(k);X.basah();bintang(me.x+60,me.y-160,10);if(FOOD[k]){me.hold='fd:'+k;me.muka('happy',1.8,{arm:1});me.talk(FOOD[k].n+'!');X.menang();dapatIkan(k,f.cm);emit('ikan');if(k==='mbahlele'){emit('boslele');catatH('fd:mbahlele','Mbah Lele ketangkep!')}xp(2+f.l*2);ahliX('pancing',[0,4,8,16,36][f.l]||4);tambahH('ikan')}else temu(k);const my=tok;jeda(1.7).then(()=>{if(tok===my)me.hold=null});this.habis()}}},
 down(x,y){if(!g)return 1;g.tahan=1;if(g.st==='siap'){if(y>490&&x>300){g.px=clamp(x,330,970);g.py=clamp(y,510,735);g.st='lempar';g.t=0;g.f=null;me.sv+=3;X.lompat()}else me.talk('Ketuk airnya buat lempar kail.')}
  else if(g.st==='cicip'||g.st==='tunggu'&&g.f&&g.t>.4){me.talk('Kecepetan, ikannya kabur!');if(g.f){g.f.v=230;g.f.tx=g.px>600?330:985}this.habis()}
  else if(g.st==='tunggu')g.st='siap';
  else if(g.st==='gigit'){g.st='tarik';g.te=22;g.pr=8;g.sg=.9;g.kuat=0;g.vx=0;X.basah();tulis(g.px,g.py-60,'Tarik!','#ffd23f')}return 1},
 up(){if(g)g.tahan=0},
 draw(c,dt){gambarJauh(c,1000);const n=gelap(S_.tod);S(c,P('M-400,470Q0,420 400,446T1400,440V520H-400Z'),'#7cc45f',8);for(const[x,s]of[[-120,1],[90,.8],[640,.9],[900,1.1],[1150,1]])semak(c,x,470,s,'#5aa857');kelapa(c,820,466,.8);kelapa(c,30,466,.9);
  F(c,rr(-600,478,2400,440),G(c,0,478,0,900,mix('#8fe0ea','#4a5aa0',n*.6),mix('#3fa3c4','#23306e',n*.6)));for(let i=0;i<16;i++){const x=((i*173+T*14*(1+i%3*.4))%1700)-350,y=498+(i*47)%360;L(c,P(`M${x},${y}q22,-7 44,0t44,0`),'rgba(255,255,255,.38)',4)}cipratan(c,500);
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
