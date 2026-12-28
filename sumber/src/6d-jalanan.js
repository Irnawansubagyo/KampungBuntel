// ===================================================================
// KERJA JALANAN: ngamen (irama), jual tisu (lampu merah), sol sepatu (lem, jahit, semir)
// ===================================================================
const kelapak=()=>pergi('desa','lapak');
function jalanBg(c,y){gambarJauh(c,1000);const x=cam.x-20,w=VW+40;F(c,rr(x,y-150,w,170),'#e9c9a4');for(let i=Math.floor(x/92);i*92<x+w;i++)S(c,rr(i*92+3,y-150,86,30,3),i%2?'#d98f6a':'#e2a07a',3);for(let i=Math.floor(x/260);i*260<x+w;i++){const u=i*260+60;S(c,rr(u,y-104,120,84,4),['#7fc4e8','#ffc84a','#a9d99c'][((i%3)+3)%3],4);tgn(c,['BENSIN ECER','TERIMA KOS','SEDOT WC'][((i%3)+3)%3],u+60,y-54,17,'#4b2136',{tb:0})}F(c,rr(x,y,w,30),'#d8d0c8');F(c,rr(x,y+26,w,8),'#a59dac')}
// ---------- NGAMEN ----------
// not jatuh di tiga jalur. Lagunya dibuat acak dari empat kunci, jadi tidak pernah sama persis
const KCK=[[523,659,784],[440,523,659],[698,880,1047],[587,784,988]],WNOT=['#ffc84a','#ff8fa8','#7fc4e8'];
function laguBaru(l){const bt=60/(100+l*5),N_=[];let t=2.4,b=0,la=1;while(t<34){const p=pick(l<2?[[1],[1],[.5,.5],[1.5,.5]]:[[1],[.5,.5],[.5,.5],[.5,.25,.25],[.75,.25],[1.5,.5]]);for(const d of p){let a=ac(0,2);if(a===la&&R()<.6)a=(a+ac(1,2))%3;la=a;N_.push({t,a,b:b/4|0});t+=d*bt;b+=d}if(R()<.12)t+=bt,b++}return{bt,N:N_}}
ADEGAN.ngamen={w:1000,fokus:()=>500,balik:kelapak,
 masuk(o){siapKerja('ngamen',o,{x:500,y:360});Object.assign(g,laguBaru(g.lvl),{skor:0,kb:0,top:0,pk:[0,0,0],kt:0,nt:-1,sw:0});if(A.m)A.m.gain.value=0},
 keluar(){g=null;mode=null;me.s=1;if(A.m)A.m.gain.value=A.musik?VMUS:0},
 uk(){const L_=LYR(480),lw=L_.w/3,yh=L_.yb-104,ys=L_.y0+VH*(L_.lb?.5:.45);return{...L_,lw,yh,ys,v:(yh-ys)/Math.max(.85,1.35-g.lvl*.05)}},
 step(dt){if(!g)return;for(let i=0;i<3;i++)g.pk[i]=Math.max(0,g.pk[i]-dt);const u=Math.min(1,g.t/36),v=g.skor/(g.N.length*2)*100;if(razia(dt,u,v*u,`Sempat dapat ${g.sw} saweran.`))return;if(!g.on)return;g.t+=dt;
  const n=Math.floor(g.t/g.bt);if(n!==g.nt&&g.t>.4){g.nt=n;const K=KCK[(n>>2)%4];nada(K[n%2?2:0]/(n%2?2:4),.26,'triangle',.26);if(n%2)for(const f of K)nada(f/2,.06,'triangle',.07);me.sv+=1}
  me.arm=.55+.35*sin(g.t*TAU/g.bt);me.rot=sin(g.t*PI/g.bt)*.05;me.mo=g.kb>3?.3+.3*sin(T*9):0;if(g.kb>5&&me.eye!=='happy')me.muka('happy',.4);
  for(const a of g.N)if(!a.h&&g.t>a.t+.17){a.h=-1;g.kb=0;if(!g.kt||T-g.kt>.5){g.kt=T}}
  if(g.t>g.N[g.N.length-1].t+1.2)usaiKerja(v,v>=80?`Merdu! Kombo terpanjang ${g.top}. Ada yang sampai nangis. Kena asap knalpot, katanya.`:v>=45?`Kombo terpanjang ${g.top}. Penonton goyang dikit-dikit.`:'Falsnya merata. Untung lucu.')},
 pukul(i){const L_=g.N.filter(a=>!a.h&&a.a===i&&abs(a.t-g.t)<.17),a=L_[0],U=this.uk(),x=U.x0+U.lw*(i+.5);g.pk[i]=.13;if(!a){if(g.t>1.6){g.kb=0;nada(150,.12,'sawtooth',.09,-30)}return}const d=abs(a.t-g.t),pas=d<.075;a.h=1;g.skor+=pas?2:1;g.kb++;g.top=Math.max(g.top,g.kb);const f=KCK[a.b%4][i];nada(f,.3,'triangle',.32);nada(f*2,.14,'sine',.1);nada(f/2,.2,'triangle',.12);tulis(x,U.yh-60,pas?'Pas!':'Oke',pas?'#8ff0a0':'#ffe9a6');for(let j=0;j<5;j++)par({x,y:U.yh,vx:rnd(-130,130),vy:rnd(-220,-40),g:500,l:.5,k:'bintang',c:WNOT[i],r:rnd(6,11)});
  if(g.kb%8===0){g.sw++;X.koin();const s=R()<.5?-1:1;for(let j=0;j<3;j++)par({x:500+s*rnd(150,220),y:U.ys-120,vx:-s*rnd(90,170),vy:rnd(-330,-240),g:760,l:.9,k:'ui:koin',r:30,vr:0,rot:0});besar(g.kb+' kombo!','#ffd23f')}},
 down(x){if(raziaTap(x)||!g||!g.on)return 1;const U=this.uk();this.pukul(clamp(Math.floor((x-U.x0)/U.lw),0,2));return 1},
 tombol(k){const i={ArrowLeft:0,a:0,ArrowDown:1,s:1,' ':1,ArrowRight:2,d:2}[k];if(i===undefined||!g)return;if(raziaTap())return 1;if(g.on)this.pukul(i);return 1},
 draw(c,dt){if(!g){jalanBg(c,420);return}const U=this.uk(),yl=U.ys-34;jalanBg(c,yl);F(c,rr(cam.x-20,yl+34,VW+40,900),'#6b6577');
  penonton(c,Math.floor((U.cx-VW/2)/118),Math.ceil(VW/118)+2,yl-2,118);me.x=U.cx;me.y=yl+22;me.s=clamp((yl-U.yt)/250,.6,1);S(c,el(U.cx,yl+22,118,20),'#c98d52',4);drawPet(c,me);c.save();c.translate(me.x+6,me.y-52*me.s);c.rotate(-.5+me.rot*2);c.scale(me.s*1.25,me.s*1.25);UI.kentrung(c);c.restore();S(c,P(`M${U.cx+96},${yl+26}h52l-7,24h-38Z`),'#c58a3f',4);F(c,el(U.cx+122,yl+27,25,6),'#ffc84a');
  // jalur
  S(c,rr(U.x0-10,U.ys,U.w+20,U.yb-U.ys+40,18),'#3a2a44',5);for(let i=0;i<3;i++){const x=U.x0+i*U.lw;F(c,rr(x+3,U.ys+6,U.lw-6,U.yb-U.ys+30,12),i%2?'rgba(255,255,255,.07)':'rgba(255,255,255,.12)');if(g.pk[i]>0){c.globalAlpha=g.pk[i]/.13*.35;F(c,rr(x+3,U.ys+6,U.lw-6,U.yb-U.ys+30,12),WNOT[i]);c.globalAlpha=1}
   const r=Math.min(46,U.lw*.36);L(c,el(x+U.lw/2,U.yh,r,r*.9),WNOT[i],7);F(c,el(x+U.lw/2,U.yh,r-9,r*.9-9),'rgba(255,255,255,.12)')}
  c.save();c.beginPath();c.rect(U.x0-10,U.ys+4,U.w+20,900);c.clip();for(const a of g.N){if(a.h===1)continue;const y=U.yh-(a.t-g.t)*U.v;if(y<U.ys-40||y>U.yb+50)continue;const x=U.x0+U.lw*(a.a+.5),r=Math.min(36,U.lw*.29);c.globalAlpha=a.h<0?.35:1;S(c,el(x,y,r,r*.88),WNOT[a.a],6);F(c,el(x,y,r*.5,r*.44),'#fffdf6');L(c,P(`M${x-6},${y+7}v-15l12,-4v14`),'#4b2136',3.4);F(c,el(x-9,y+8,4.6,3.6),'#4b2136');F(c,el(x+3,y+4,4.6,3.6),'#4b2136')}c.globalAlpha=1;c.restore();
  partikel(c,dt);bilahW(c,1-g.t/(g.N[g.N.length-1].t+1),String(g.skor),'#7f61c4');if(g.kb>2)tgn(c,g.kb+'x',U.x1-20,U.ys+44,38,'#ffd23f');if(g.t<2.2)petunjukK(c,['Ketuk jalurnya waktu','notnya sampai di lingkaran.'],U.ys+70);raziaG(c)}};
// ---------- JUAL TISU ----------
const WMB=['#e2577a','#7f61c4','#3f9c9a','#ffc84a','#5a86c9','#e8e2ee','#d9743f'];
function mobilG(c,m){const r=T*(m.v?26:0);c.save();c.translate(m.x,m.y);bayangG(c,0,3,170,1.2);S(c,P('M-46,-52L-30,-96Q-28,-101 -20,-101H26Q34,-101 40,-95L62,-52Z'),lt(m.k,.12),5);c.save();c.beginPath();c.addPath?0:0;const j=P('M-35,-54L-22,-90H22Q29,-90 33,-86L49,-54Z');F(c,j,m.t==='marah'?'#cfd8e6':'#d9f1fb');c.clip(j);const v=wajahP(m.d,m.t==='mau'||m.t==='kasih');c.drawImage(v,-46,-112,84,101);c.restore();L(c,j,dk(m.k,.25),4);
  S(c,P('M-88,-14V-38Q-88,-55 -70,-55H64Q86,-52 90,-34V-14Q90,-6 82,-6H-80Q-88,-6 -88,-14Z'),m.k,8);F(c,rr(-88,-22,178,7),dk(m.k,.16));S(c,rr(78,-42,13,13,5),'#fff3b0',2);S(c,rr(-89,-42,9,14,3),'#e5324b',2);L(c,P('M-6,-52V-10'),dk(m.k,.25),3);F(c,rr(4,-40,14,4,2),dk(m.k,.3));
  for(const u of[-50,52]){c.save();c.translate(u,-8);c.rotate(r);S(c,el(0,0,19),'#3a3044',3);S(c,el(0,0,9),'#d6dde8',2);L(c,P('M-9,0H9M0,-9V9'),'#8a83a0',2);c.restore()}c.restore()}
function gelembungM(c,m){if(m.t==='diam'||m.v)return;const y=m.y-134+sin(T*5+m.x)*4,u=Math.min(1,(m.a||0)*6),q=m.tb/m.T;c.save();c.translate(m.x+4,y);c.scale(u,u);const k=m.t==='mau'?'#fff8ee':m.t==='kasih'?'#ffe08a':'#ffb3bd';F(c,pg(-9,24,9,24,0,42),k);S(c,rr(-38,-30,76,58,20),k,4);ikC(c,m.t==='mau'?'ui:tisu':m.t==='kasih'?'ui:koin':'em:ngambek',48);if(m.t!=='marah'){F(c,rr(-28,32,56,7,4),'rgba(75,33,54,.25)');F(c,rr(-28,32,Math.max(7,56*q),7,4),q<.35?'#e5324b':'#4c9a5b')}c.restore()}
ADEGAN.tisu={w:1000,fokus:()=>500,balik:kelapak,
 masuk(o){siapKerja('tisu',o,{x:500,y:850,s:.72});Object.assign(g,{pr:0,PR:5,laku:0,ny:3,f:'masuk',ft:1.3,M:[],tj:null,ks:0,tr:0});this.isi()},
 keluar(){g=null;mode=null;me.s=1},
 uk(){const L_=LYR(1000),yt=L_.yt+(L_.lb?96:150),tr=L_.yb-58,n=3,sp=(tr-74-yt)/(n-1)/1.02;return{...L_,yt,tr,n,sp:Math.min(sp,220),kl:clamp(Math.floor(VW/205),2,5)}},
 isi(){const U=this.uk();g.M=[];for(let r=0;r<U.n;r++)for(let i=0;i<U.kl;i++){const lj=Math.min(VW-58,1120),lb=lj/U.kl,tx=U.cx-29-lj/2+lb*(i+.5)+(r%2?12:-12);g.M.push({r,tx,x:tx-VW-rnd(60,240),y:U.yt+r*U.sp,k:pick(WMB),d:ac(0,39),t:'diam',tb:0,T:1,j:rnd(.2,1.6),v:1,a:0})}},
 step(dt){if(!g)return;const U=this.uk(),v=g.laku/(g.PR*(3.6+U.kl*.45))*100;if(razia(dt,(g.pr+.5)/g.PR,v,`Laku ${g.laku} bungkus.`))return;
  for(const m of g.M){m.y=U.yt+m.r*U.sp;if(g.f==='masuk')m.x=lerp(m.x,m.tx,1-Math.pow(.004,dt)),m.v=abs(m.x-m.tx)>6;else if(g.f==='hijau'){m.v=1;m.x+=dt*(260+(1.3-g.ft)*760)}else m.v=0}
  if(!g.on&&!g.fin){me.x=U.cx;me.y=U.tr+34;if(g.f==='masuk')g.ft=1.3;return}if(g.fin)return;g.ft-=dt;g.ks=Math.max(0,g.ks-dt);
  // jalan ke mobil atau ke trotoar
  if(g.ks<=0){const t=g.tj,tx=t?t.m?t.m.x-8:t.x:me.x,ty=t?t.m?t.m.y+30:U.tr+34:me.y,dx=tx-me.x,dy=ty-me.y,q=Math.hypot(dx,dy),s=1050*dt;if(t){if(q<=s){me.x=tx;me.y=ty;me.wk=0;if(t.m)this.tawar(t.m);g.tj=null}else{me.x+=dx/q*s;me.y+=dy/q*s;me.dir=dx>0?1:-1;me.wk=1;me.wl+=dt*24}}else me.wk=lerp(me.wk,0,1-Math.pow(.001,dt))}else{me.eye='dizzy';me.et=.1}
  g.tr=me.y>U.tr-6;
  if(g.f==='masuk'&&g.ft<=0){g.f='merah';g.ft=g.FT=Math.max(6.4,9-g.lvl*.3);g.tk=0}
  else if(g.f==='merah'){for(const m of g.M){m.a+=dt;if(m.t==='diam'){if(m.lk)continue;m.j-=dt;if(m.j<=0&&g.M.filter(a=>a.t!=='diam').length<3+(U.kl>2?1:0)){const r=R();m.t=r<.68?'mau':r<.78?'kasih':'marah';m.T=m.tb=rnd(1.9,2.9)-g.lvl*.1;m.a=0;if(m.t!=='marah')nada(700,.06,'sine',.12,200)}}else{m.tb-=dt;if(m.tb<=0){m.t='diam';m.j=rnd(.5,1.6)}}}
   if(g.ft<2.1&&!g.kn){g.kn=1;X.ting()}if(g.ft<2.1&&Math.ceil(g.ft*2)!==g.tk){g.tk=Math.ceil(g.ft*2);nada(990,.07,'square',.07)}
   if(g.ft<=0){g.f='hijau';g.ft=1.3;g.kn=0;for(const m of g.M)m.t='diam';if(!g.tr){g.ny--;g.ks=1;g.tj=null;const r=Math.min(2,g.laku);g.laku-=r;nada(330,.5,'sawtooth',.16);nada(392,.5,'sawtooth',.16);besar('TIIIN!','#ff8fa8');tulis(me.x,me.y-170,r?'−'+r+' tisu':'Kaget!','#ff8fa8');me.jump(520);me.muka('dizzy',1)}else{tulis(me.x,me.y-170,'Aman!','#8ff0a0')}}}
  else if(g.f==='hijau'){if(!g.tr&&g.ks<.55)g.tj={x:U.cx},g.ks=0;if(g.ft<=0){g.pr++;if(g.pr>=g.PR||g.ny<=0)return usaiKerja(v,g.ny<=0?`Keburu diklakson tiga kali. Laku ${g.laku} bungkus.`:`Laku ${g.laku} bungkus dalam ${g.PR} kali lampu merah.`);g.f='masuk';g.ft=1.3;this.isi()}}},
 tawar(m){if(g.f!=='merah')return;if(m.t==='mau'||m.t==='kasih'){const n=m.t==='kasih'?2:1;g.laku+=n;m.lk=1;X.koin();koinP(m.x,m.y-90,3);tulis(m.x,m.y-140,n>1?'Lebihin! +2':'Laku!',n>1?'#ffe27a':'#8ff0a0');me.muka('happy',.6,{arm:1});me.sv+=3;m.t='diam';m.j=99}else if(m.t==='marah'){g.ks=.55;X.kalah();tulis(m.x,m.y-140,pick(['Nggak!','Udah punya!','Kacanya baru dilap!']),'#ff8fa8');m.t='diam';m.j=2}},
 down(x,y){if(raziaTap(x,y)||!g||!g.on||g.ks>0)return 1;const U=this.uk();if(y>U.tr-34){g.tj={x:clamp(x,U.cx-VW/2+60,U.cx+VW/2-60)};X.klik();return 1}const m=g.M.filter(m=>abs(m.x-x)<104&&y>m.y-172&&y<m.y+26).sort((a,b)=>(b.t!=='diam')-(a.t!=='diam')||abs(a.y-60-y)-abs(b.y-60-y))[0];if(m&&g.f==='merah'){g.tj={m};X.lompat()}return 1},
 tombol(k){if(raziaTap())return 1;if(k===' '||k==='ArrowDown'){g&&g.on&&(g.tj={x:LYR().cx});return 1}},
 draw(c,dt){if(!g){jalanBg(c,300);return}const U=this.uk(),y0=U.yt-128;jalanBg(c,y0);F(c,rr(cam.x-20,y0+34,VW+40,U.tr-y0),'#7a7488');for(let r=0;r<U.n;r++){const y=U.yt+r*U.sp+U.sp*.24;if(r<U.n-1){c.setLineDash([48,34]);L(c,P(`M${cam.x-20},${y+18|0}H${cam.x+VW+20}`),'rgba(255,248,238,.65)',6);c.setLineDash([])}}
  F(c,rr(cam.x-20,U.tr-4,VW+40,300),'#e0d3c6');F(c,rr(cam.x-20,U.tr-10,VW+40,12),'#fff3ea');for(let i=Math.floor((cam.x-20)/70);i*70<cam.x+VW+20;i++){F(c,rr(i*70,U.tr-10,35,12),'#e5324b');S(c,rr(i*70+2,U.tr+10,66,34,4),i%2?'#d3c3b4':'#dccfc1',2)}
  const D=[...g.M.map(m=>[m.y,()=>mobilG(c,m)]),[me.y,()=>{drawPet(c,me);c.save();c.translate(me.x+me.dir*44,me.y-me.z-52);ikon(c,'ui:tisu',44);c.restore()}]];D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());for(const m of g.M)gelembungM(c,m);
  // lampu lalu lintas
  {const x=cam.x+VW-32,y=U.yt-66+(U.lb?20:0),f=g.f==='hijau'||g.f==='masuk'?2:g.ft<2.1?1:0;S(c,rr(x-5,y,10,U.tr-y-2,2),'#5a5066',3);S(c,rr(x-24,y-60,48,122,14),'#3a3044',5);['#e5324b','#ffc84a','#4fc06a'].forEach((k,i)=>{const on=i===f&&(i!==1||sin(T*18)>-.3);if(on){c.globalAlpha=.4;F(c,el(x,y-38+i*38,25),k);c.globalAlpha=1}F(c,el(x,y-38+i*38,14),on?k:'#5d5268')})}
  if(g.on&&g.f==='merah'&&g.ft<2.1&&!g.tr){const b={x:U.cx-130,y:U.tr-6+sin(T*16)*4,w:260,h:62,t:'MINGGIR!',z:36,k:'#ffbf2e',a:'#ffe08a',d:'#d8940c'};tbK(c,b)}
  partikel(c,dt);bilahW(c,g.f==='merah'?g.ft/g.FT:g.f==='hijau'?0:1,`${Math.min(g.PR,g.pr+1)}/${g.PR}`,g.f==='merah'&&g.ft>=2.1?'#e5324b':'#ffbf2e');nyawaK(c,g.ny,122,3,U.lb?U.y0+VH-24/SC:0);tgn(c,'Laku '+g.laku,cam.x+22/SC,U.lb?U.y0+VH-14/SC:U.y0+(92+SAT)/SC,24/SC,'#fff8ee',{al:'left'});if(!g.on&&!g.fin)petunjukK(c,['Ketuk mobil yang mau tisu.','Balik ke trotoar sebelum hijau!'],U.yt+U.sp*1.3);raziaG(c)}};
const koinP=(x,y,n)=>{for(let i=0;i<n;i++)par({x,y,vx:rnd(-90,90),vy:rnd(-300,-180),g:800,l:.7,k:'ui:koin',r:26,vr:0,rot:0})};
// ---------- SOL SEPATU ----------
// tiap sepatu: tahan lem sampai pas, tarik benang lewat titik-titiknya, lalu gosok sampai kinclong
const SPT=[
 {n:'Sepatu sekolah',k:'#3a3044',g:(c,k)=>{S(c,P('M-140,34C-146,-20 -132,-70 -112,-78L-40,-74C-20,-30 30,-8 90,0C136,6 148,18 146,40Z'),k,12);F(c,P('M60,-4C100,2 138,8 144,30L146,40H64Z'),lt(k,.16));for(const u of[0,1,2])L(c,P(`M${-52+u*26},${-50+u*15}l30,-16`),'#fff8ee',7)}},
 {n:'Pantofel',k:'#8a4a2c',g:(c,k)=>{S(c,P('M-138,34C-146,-14 -140,-58 -118,-66C-92,-62 -64,-40 -36,-24C10,-34 60,-26 104,-6C140,6 150,20 148,40Z'),k,12);S(c,rr(-24,-30,48,18,6),'#ffc84a',4);F(c,rr(-16,-26,32,10,4),k)}},
 {n:'Sepatu bot',k:'#c9803f',g:(c,k)=>{S(c,P('M-132,34C-138,-60 -130,-120 -124,-140H-34C-34,-90 -30,-40 0,-22C40,-10 128,-14 146,18L146,40Z'),k,12);S(c,rr(-136,-150,114,26,10),lt(k,.35),5);for(const y of[-104,-78,-52])L(c,P(`M-62,${y}h34`),'#5a3524',6)}},
 {n:'Sepatu merah',k:'#d9343f',g:(c,k)=>{S(c,P('M-140,34C-148,-10 -138,-66 -116,-74C-84,-70 -76,-40 -50,-30C-20,-36 -8,-52 6,-56C24,-40 60,-14 104,-6C142,4 150,20 148,40Z'),k,12);S(c,el(-20,-34,16),'#fff8ee',4);F(c,bintang5(9,-20,-34),k)}}];
const solG=c=>{S(c,P('M-146,32H150Q158,56 146,62H-140Q-154,56 -146,32Z'),'#f3e2c4',5);F(c,P('M-146,50H152L146,62H-140Z'),'#c9a878')};
ADEGAN.sol={w:1000,fokus:()=>500,balik:kelapak,
 masuk(o){siapKerja('sol',o,{x:300,y:330,s:.7});g.T=58;g.sl=0;g.jd=0;this.baru()},keluar(){g=null;mode=null;me.s=1},
 baru(){const n=Math.min(11,7+(g.lvl/2|0)+(g.jd>3?1:0)),jl=ac(0,2),D=Array.from({length:n},(_,i)=>{const u=i/(n-1);return jl===0?[-132+u*264,42+sin(u*PI)*-4]:jl===1?[-118+u*236,12-sin(u*PI)*30*(i%2?1:.35)]:[-124+u*250,(i%2?36:4)]});g.S={i:(g.S?g.S.i+ac(1,3):ac(0,3))%4,f:'lem',lem:0,z:[.6,.6+Math.max(.15,.24-g.lvl*.01)],D,d:0,gk:0,x:1,u:0,pl:Object.keys(NPCD)[ac(0,3)]};g.jr=null},
 uk(){const L_=LYR(560),s=Math.min(1.45,(L_.w-60)/330),yc=L_.lb?L_.y0+VH*.56:L_.y0+VH*.57;return{...L_,s,yc}},
 tb(U){return{x:U.cx-150,y:U.yb-92,w:300,h:70,t:'Tahan lemnya',z:30,k:'#ffbf2e',a:'#ffe08a',d:'#d8940c'}},
 step(dt){if(!g)return;const s=g.S,u=Math.min(1,g.t/g.T),v=g.jd/6.5*100-g.sl*2;if(razia(dt,u,v,`Beres ${g.jd} sepatu.`))return;if(s.x>0)s.x=Math.max(0,s.x-dt*3.2);if(!g.on)return;g.t+=dt;if(s.u>0){s.u+=dt*2.6;if(s.u>=1.6)this.baru()}
  if(s.f==='lem'&&g.th){s.lem=Math.min(1,s.lem+dt*(.62+g.lvl*.03));if(R()<.4)nada(200+s.lem*400,.03,'sine',.05)}
  if(g.t>=g.T)usaiKerja(v,`Beres ${g.jd} sepatu. ${g.sl?`Lemnya meleset ${g.sl} kali.`:'Lemnya pas terus!'}`)},
 down(x,y){if(raziaTap(x,y)||!g||!g.on)return 1;const U=this.uk(),s=g.S;if(s.u>0||s.x>.3)return 1;if(s.f==='lem'){g.th=1;return 1}this.geser(x,y);this.px=[x,y];return 1},
 move(x,y){if(!g||!g.on||g.rz)return;if(g.S.f!=='lem'&&!g.S.u)this.geser(x,y)},
 up(){if(!g)return;this.px=null;if(g.th&&g.S.f==='lem'){g.th=0;const s=g.S,U=this.uk();if(s.lem>=s.z[0]&&s.lem<=s.z[1]){s.f='jahit';X.pop();tulis(U.cx,U.yc-150*U.s,'Pas!','#8ff0a0')}else if(s.lem>.04){tulis(U.cx,U.yc-150*U.s,s.lem>s.z[1]?'Kebanyakan!':'Kurang!','#ff8fa8');X.kalah();g.sl++;s.lem=0}}},
 geser(x,y){const U=this.uk(),s=g.S,p=[(x-U.cx)/U.s,(y-U.yc)/U.s];
  if(s.f==='jahit'){while(s.d<s.D.length&&Math.hypot(p[0]-s.D[s.d][0],p[1]-s.D[s.d][1])<40+JARI*.4){s.d++;nada(480+s.d*48,.07,'triangle',.24,80);par({x:U.cx+s.D[s.d-1][0]*U.s,y:U.yc+s.D[s.d-1][1]*U.s,l:.35,k:'cincin',c:'#ffd23f',r:12,vr:0,rot:0})}if(s.d>=s.D.length){s.f='semir';X.pop();tulis(U.cx,U.yc-150*U.s,'Rapi!','#8ff0a0');this.px=[x,y]}}
  else if(s.f==='semir'&&this.px){const d=Math.hypot(x-this.px[0],y-this.px[1])/U.s;this.px=[x,y];if(abs(p[0])<190&&p[1]>-190&&p[1]<100){s.gk+=d;if(R()<.35)X.gosok();if(R()<.3)par({x:x+rnd(-20,20),y:y+rnd(-20,20),vy:-40,l:.5,k:'bintang',c:'#fff',r:rnd(5,10)});if(s.gk>=950){s.f='jadi';s.u=.01;g.jd++;X.menang();koinP(U.cx,U.yc-90*U.s,4);bintang(U.cx,U.yc-40,18);tulis(U.cx,U.yc-160*U.s,'Kinclong!','#ffe27a');me.muka('happy',1,{arm:1})}}}else this.px=[x,y]},
 tombol(k){if(raziaTap())return 1},
 draw(c,dt){if(!g){jalanBg(c,300);return}const U=this.uk(),s=g.S,yl=U.lb?U.yt+140:U.yt+218;jalanBg(c,yl-8);F(c,rr(cam.x-20,yl+24,VW+40,900),'#cdb39a');for(let j=0;j<8;j++)for(let i=Math.floor((cam.x-20)/96);i*96<cam.x+VW+20;i++)S(c,rr(i*96+(j%2)*48,yl+28+j*74,90,68,5),(i+j)%2?'#c4a88d':'#d6bfa8',2);
  me.x=U.cx-(U.lb?330:Math.min(128,VW*.28));me.y=yl+34;me.s=U.lb?.6:.74;const o=DIAM['s'+s.pl]||(DIAM['s'+s.pl]=npc(s.pl,{}));o.t=T;o.x=U.cx+(U.lb?330:Math.min(128,VW*.28));o.y=yl+34;o.s=me.s*(NPCD[s.pl].s||1);o.dir=-1;o.eye=s.f==='jadi'?'happy':'open';o.arm=s.f==='jadi'?1:0;drawPet(c,o);drawPet(c,me);
  // meja kerja & sepatu
  S(c,rr(U.cx-Math.min(U.w,560)/2,U.yc+64*U.s,Math.min(U.w,560),26,8),'#a8683a',6);c.save();c.translate(U.cx+(s.x>0?s.x*s.x*VW:0)-(s.u>1?(s.u-1)*VW*1.5:0),U.yc);c.scale(U.s,U.s);const M=SPT[s.i];M.g(c,mix(mix(M.k,'#8d8391',.55),M.k,s.f==='jadi'?1:clamp(s.gk/950,0,1)));solG(c);
  if(s.f!=='lem'){L(c,P('M-140,34H146'),'#ffe9a6',4)}
  if(s.f==='jahit'||s.f==='semir'||s.f==='jadi'){const D=s.D;if(s.d>1)L(c,P('M'+D.slice(0,s.d).map(a=>a.map(v=>v|0).join(',')).join('L')),'#fff8ee',5);if(s.f==='jahit'){L(c,P('M'+D.slice(Math.max(0,s.d-1)).map(a=>a.map(v=>v|0).join(',')).join('L')),'rgba(255,248,238,.35)',4);D.forEach((a,i)=>{const on=i<s.d,nx=i===s.d;if(nx)L(c,el(a[0],a[1],20+sin(T*9)*4),'#ffd23f',5);S(c,el(a[0],a[1],nx?13:10),on?'#8fe0a0':nx?'#ffd23f':'#fff8ee',3)})}}
  if(s.f==='semir'||s.f==='jadi'){const q=clamp(s.gk/950,0,1);c.globalAlpha=q*.75;F(c,P('M-120,-30C-122,-54 -112,-66 -100,-66C-108,-52 -110,-30 -106,-6Z'),'#fff');F(c,el(84,12,30,7,.16),'#fff');c.globalAlpha=1}c.restore();
  // petunjuk tahap
  const T_=s.f==='lem'?'1. Lem sampai garis hijau':s.f==='jahit'?'2. Tarik benang lewat titik':'3. Gosok sampai kinclong',yk=U.lb?U.yt+44:U.yc+64*U.s+76;if(s.f!=='jadi')tgn(c,T_,U.cx,yk,Math.min(30,VW*.062),'#fff8ee');
  if(s.f==='lem'){const w=Math.min(U.w-40,420),x=U.cx-w/2,y=U.yb-150;S(c,rr(x-8,y-8,w+16,42,18),'#fff8ee',4);F(c,rr(x,y,w,26,13),'#f3dbe0');F(c,rr(x+w*s.z[0],y,w*(s.z[1]-s.z[0]),26),'#8fd07e');F(c,rr(x,y,Math.max(10,w*s.lem),26,13),'rgba(232,166,58,.92)');tbK(c,{...this.tb(U),p:g.th?1:0,t:g.th?'Lepas pas hijau':'Tahan lemnya'})}
  else if(s.f==='semir'){const w=Math.min(U.w-40,420),x=U.cx-w/2,y=U.yb-70;S(c,rr(x-8,y-8,w+16,42,18),'#fff8ee',4);F(c,rr(x,y,w,26,13),'#f3dbe0');F(c,rr(x,y,Math.max(26,w*s.gk/950),26,13),'#7fc4e8')}
  partikel(c,dt);bilahW(c,1-g.t/g.T,String(g.jd));raziaG(c)}};
