// ===================================================================
// LEMPAR GELANG: tarik ke belakang seperti ketapel, lepas waktu bayangannya pas di botol.
// Sasarannya tiga baris. Makin jauh makin mahal, dan satu sasaran cuma dihitung penuh sekali, jadi semuanya harus diincar.
// Ayam Wak Kosim lewat dua kali saja: lari, berhenti matuk sebentar, lari lagi. Sekali kena, dia kapok dan tidak balik.
// ===================================================================
UI.gelang=c=>{S(c,rr(-7,-34,14,44,6),'#4c9a5b',4);S(c,rr(-11,8,22,26,5),'#5fae4c',4);F(c,rr(-9,14,18,12),'#fff3cf');L(c,el(0,-2,28,10),'#a3203a',10);L(c,el(0,-2,28,10),'#ff5a6b',6)};
const SGL=[// [baris, geser, nilai, gambar]
 ...[-1.5,-.5,.5,1.5].map((u,i)=>[0,u,10,i%2?1:0]),...[-1,0,1].map((u,i)=>[1,u*1.25,20,i===1?2:3]),...[-.75,.75].map((u,i)=>[2,u*1.4,35,i?4:5])];
const botolG=[c=>{S(c,P('M-7,-74H7V-54Q18,-46 18,-34V0H-18V-34Q-18,-46 -7,-54Z'),'#c23a4a',5);F(c,rr(-18,-30,36,18),'#fff3cf');S(c,rr(-9,-82,18,11,3),'#ffc84a',3)},c=>{S(c,P('M-7,-74H7V-54Q18,-46 18,-34V0H-18V-34Q-18,-46 -7,-54Z'),'#4c9a5b',5);F(c,rr(-18,-30,36,18),'#fff3cf');S(c,rr(-9,-82,18,11,3),'#fff8ee',3)},c=>{S(c,rr(-22,-58,44,58,6),'#3f8fd8',5);S(c,rr(-25,-66,50,12,5),'#e8eef7',3);F(c,rr(-22,-38,44,20),'#ffd23f');S(c,rr(-4,-80,8,16,3),'#e8eef7',3)},c=>{S(c,P('M-8,-70H8L10,-50Q22,-40 20,-20Q18,0 0,0Q-18,0 -20,-20Q-22,-40 -10,-50Z'),'#d9a24a',5);L(c,P('M-16,-26Q0,-18 16,-26'),'#8a5430',4);S(c,rr(-10,-78,20,10,3),'#8a5430',3)},c=>{S(c,el(0,-24,24,24),'#ff9fb4',5);S(c,el(0,-56,16,15),'#ff9fb4',4);for(const s of[-1,1]){S(c,el(s*12,-70,7,7),'#ff9fb4',3);F(c,el(s*5,-57,2.4),INK)}F(c,el(0,-51,3,2),INK);F(c,el(0,-22,13,13),'#ffe6e8')},c=>{S(c,P('M-16,-62H16L13,-22H-13Z'),'#ffc832',5);for(const s of[-1,1])L(c,P(`M${s*16},-56Q${s*32},-52 ${s*24},-38Q${s*20},-32 ${s*13},-34`),'#e0a01f',5);S(c,rr(-5,-24,10,14,2),'#ffc832',3);S(c,rr(-18,-12,36,12,3),'#8a5430',4);F(c,bintang5(8,0,-42),'#fff3cf')}];
const GYG=w=>.088+w*.0085,RGL=w=>.06-Math.min(.018,w*.0018);
ADEGAN.gelang={w:1000,hty:()=>VW>VH*1.15?.36:.71,fokus:()=>500,
 masuk(){siapkan({x:500,y:860,s:1});const w=sulit('gelang',10);g={on:0,t:0,w,sk:0,sis:10,kb:0,R:[],L:[{p:npc('ucup',{}),n:'Ucup',s:0,k:.62+w*.03},{p:npc('kumis',{}),n:'Wak Kosim',s:0,k:.52+w*.032}],an:0,ay:{on:0,x:-3,v:0,t:0,h:0,d:1},aj:[ac(7,8),ac(3,5)],B:SGL.map(([b,u,n,i])=>({b,u,n,i,g:0,gy:0})),ti:null};hitung()},
 keluar(){g=null;mode=null;me.s=1},
 uk(){const L_=LYR(620),lb=L_.lb,y0=L_.y0+VH*(lb?.3:.27),y1=L_.y0+VH*(lb?.62:.6),w=Math.min(L_.w,lb?620:560);return{L_,y0,y1,w,bx:L_.cx,by:L_.y0+VH*(lb?.86:.82)}},
 // d kedalaman 0 (dekat) sampai 1 (jauh), u geser kiri kanan
 ly(u,d){const U=this.uk(),z=lerp(1,.62,d);return[U.L_.cx+u*U.w*.23*z,lerp(U.y1,U.y0,d),z]},
 dep:[.08,.5,.92],
 // letak jatuh menurut tarikannya, sudah kena angin dan tangan gemetar
 bidik(){const q=g.ti,U=this.uk(),dx=q.x-q.x0,dy=q.y-q.y0,R_=Math.min(U.w*.42,VH*.24),d=clamp(dy/R_,0,1.12),g_=this.goyang(q.t);return{u:clamp(-dx/R_*2.6*1.05,-2.6,2.6)+g_[0]+g.an*(.35+d*.5),d:clamp(d*1.08-.08,-.12,1.12)+g_[1],k:d}},
 // tangan gemetar: lingkarannya berayun lewat di atas sasaran, jadi lepasnya harus pas. Kelamaan ditahan, tangannya pegal
 goyang(t){const a=Math.min(1,t/.7)*GYG(g.w)*(1+clamp((t-3)*.22,0,.7));return[sin(t*3.3)*a/.23,sin(t*4.7+1)*a*.55/.62]},
 step(dt){if(!g)return;const U=this.uk();me.x=U.bx-U.w*.3;me.y=U.L_.yb-6;me.s=U.L_.lb?.72:.95;if(!g.on&&!g.fin)return;g.t+=dt;if(g.ti)g.ti.t+=dt;for(const b of g.B)b.gy=Math.max(0,b.gy-dt);
  g.at=(g.at||0)-dt;if(g.at<0){g.at=rnd(3.5,6);g.ta=g.w<1?0:rnd(-1,1)*Math.min(.62,.12+g.w*.06)}g.an=lerp(g.an,g.ta||0,1-Math.pow(.4,dt));
  this.ayam(dt);
  for(const r of g.R){if(r.f)continue;r.t+=dt;if(r.t>=r.T){r.f=1;this.jatuh(r)}}g.R=g.R.filter(r=>!r.f||r.b||(r.m=(r.m||0)+dt)<.7);
  if(!g.fin&&g.sis<=0&&!g.R.some(r=>!r.f)&&!g.L.some(l=>l.bl)){g.fin=1;const L_=[{s:g.sk,aku:1},...g.L].sort((a,b)=>b.s-a.s||(a.aku?-1:1)),j=L_.findIndex(l=>l.aku)+1;me.muka(j===1?'happy':'open',5,j===1?{arm:1}:{m:'sad'});if(j===1)bintang(me.x,me.y-140,30);jeda(1.4).then(()=>hadiah('gelang',j,[0,20,10,5][j]))}},
 ayam(dt){const a=g.ay;a.t+=dt;if(!a.on){if(!a.kpk&&g.on&&!g.fin&&g.aj.length&&g.sis<=g.aj[0]){g.aj.shift();const s=R()<.5?-1:1;Object.assign(a,{on:1,x:-2.9*s,d:s,md:1,w:rnd(.6,1),sp:rnd(1.2,1.7),h:0});X.petok()}return}
  if(a.h>0){a.h-=dt;a.v=0;if(a.h<=0){a.md=2;a.sp=3.4}return}
  if(a.md<2&&(a.w-=dt)<0){a.md=a.md?0:1;a.w=a.md?rnd(.4,1):rnd(.5,.9)-Math.min(.25,g.w*.025);if(a.md){a.sp=rnd(1.2,2.1)*(1+g.w*.05);if(abs(a.x)<1.5&&R()<.3)a.d*=-1}}
  a.v=lerp(a.v,a.md?a.sp*a.d:0,1-Math.pow(.0004,dt));a.x+=a.v*dt;if(a.x*a.d>2.95)a.on=0},
 lempar(){const b=this.bidik();g.ti=null;if(b.k<.1)return;g.sis--;g.R.push({u:b.u,d:b.d,t:0,T:.72+Math.max(0,b.d)*.22,p:ac(0,3)});X.basah();nada(520,.24,'sine',.14,300);me.muka('open',.6,{arm:1});me.sv-=3;
  // lawannya ikut melempar bergantian
  g.L.forEach((l,i)=>{l.bl=(l.bl||0)+1;jeda(.5+i*.35+R()*.3).then(()=>{if(!g)return;l.bl--;const r=R(),k=clamp(l.k,.16,.96),n=r<k*.45?10:r<k*.8?20:r<k?35:r>.965?40:0;l.s+=n;l.nt=T;l.nn=n})})},
 jatuh(r){const[x,y,z]=this.ly(r.u,r.d);let s=null,j0=9;for(const b of g.B){const j=Math.hypot((b.u-r.u)*.23,(this.dep[b.b]-r.d)*.62);if(j<j0){j0=j;s=b}}const a=g.ay,ja=Math.hypot((a.x-r.u)*.23,(.29-r.d)*.62),RG=RGL(g.w);
  if(a.on&&ja<RG*1.1&&a.h<=0&&!a.kpk){a.h=1.6;a.kpk=1;r.m=9;g.kb++;const n=40;g.sk+=n;X.petok();X.naik();besar('AYAMNYA KENA!','#ffd23f');tulis(x,y-90,'+'+n,'#ffe27a');bintang(x,y-40,22);return}
  if(j0<RG&&s.g){r.b=s;s.g++;s.gy=.5;g.sk+=2;X.pop();tulis(x,y-96*z,'Sudah ada gelangnya! +2','#ffe9a6');return}
  if(j0<RG){r.b=s;s.g++;s.gy=.5;g.kb++;const n=s.n+Math.min(10,(g.kb-1)*2);g.sk+=n;if(g.B.every(b=>b.b!==s.b||b.g)){const q=[15,20,25][s.b];g.sk+=q;jeda(.35).then(()=>{if(g){besar('Satu baris! +'+q,'#8ff0a0');X.naik()}})}X.menang();nada(780+g.kb*70,.14,'triangle',.26,160);tulis(x,y-96*z,(g.kb>1?g.kb+'x ':'')+'+'+n,'#8ff0a0');bintang(x,y-40,8+g.kb*2);me.muka('happy',1.1,{arm:1});return}
  g.kb=0;X.jatuh();debu(x,y,6,'#c9a27a');if(j0<RG*2){s.gy=.4;tulis(x,y-80*z,'Nyaris!','#ffe9a6')}else tulis(x,y-50*z,pick(['Luput!','Meleset!','Ke mana itu?']),'#ff8fa8')},
 down(x,y){if(!g||!g.on||g.fin||g.sis<=0)return 1;g.ti={x0:x,y0:y,x,y,t:0};X.klik();return 1},move(x,y){if(g&&g.ti){g.ti.x=x;g.ti.y=y}},up(){if(g&&g.ti)this.lempar()},
 tombol(k){if(k!==' '||!g||!g.on)return;return 1},
 gelangG(c,x,y,z,k,dpn){const w=34*z,h=13*z,P1=['#ff5a6b','#ffc84a','#5aa9e6','#6fd07e'][k];c.save();c.beginPath();c.rect(x-w*2,dpn===1?y:y-h*3,w*4,h*3);if(dpn!==undefined)c.clip();L(c,el(x,y,w,h),dk(P1,.35),10*z);L(c,el(x,y,w,h),P1,6.5*z);c.restore()},
 draw(c,dt){if(!g){lapanganBg(c,1000);return}const U=this.uk(),L_=U.L_;lapanganBg(c,1000,U.y0-60);bendera(c,-60,U.y0-250,500,U.y0-280);bendera(c,500,U.y0-280,1060,U.y0-250);penonton(c,Math.floor((L_.cx-VW/2)/96)-1,Math.ceil(VW/96)+3,U.y0-26,96);
  // tikar sasaran dalam perspektif
  const[ax,ay]=this.ly(-2.5,1.06),[bx,by]=this.ly(2.5,1.06),[dx,dy]=this.ly(2.5,-.14),[ex,ey]=this.ly(-2.5,-.14);S(c,pg(ax,ay,bx,by,dx,dy,ex,ey),'#e4c07a',8);for(let i=0;i<9;i++){const u=-2.4+i*.6,[a,b]=this.ly(u,1.04),[p,q]=this.ly(u,-.12);L(c,P(`M${a},${b}L${p},${q}`),'rgba(150,95,35,.25)',4)}for(const[i,k]of['#e2577a','#3f8fd8','#7f61c4'].entries()){const[a,b]=this.ly(-2.45,this.dep[i]-.12),[p]=this.ly(2.45,this.dep[i]-.12);L(c,P(`M${a},${b}H${p}`),k,5)}
  if(L_.yb+60>dy)F(c,rr(cam.x-20,dy+6,VW+40,5),'rgba(60,30,20,.12)');
  const D=[];for(const b of g.B){const[x,y,z]=this.ly(b.u,this.dep[b.b]);D.push([y,()=>{c.save();c.translate(x,y);F(c,el(0,2,26*z,9*z),'rgba(60,30,30,.25)');if(b.g)this.gelangG(c,0,-4*z,z,b.i%4,0);c.save();c.scale(z*1.05,z*1.05);if(b.gy>0)c.rotate(sin(b.gy*34)*b.gy*.25);botolG[b.i](c);c.restore();if(b.g)this.gelangG(c,0,-4*z,z,b.i%4,1);const w=34*z;S(c,rr(-w/2,8*z,w,19*z,5),'#fffdf6',2.5);tgn(c,String(b.n),0,22*z,15*z,'#4b2136',{tb:0});c.restore()}])}
  if(g.ay.on){const a=g.ay,[x,y,z]=this.ly(a.x,.29);D.push([y,()=>{drawAyam(c,{x,y,z:a.h>0?abs(sin(a.h*9))*26:0,dir:a.d,t:a.t*1.2,run:a.md||a.h>0?1:0,s:.8*z});if(a.kpk)this.gelangG(c,x+a.d*16,y-62*z,z*.6,1);else tgn(c,'40',x,y-92*z,20,'#ffd23f')}])}
  for(const r of g.R){if(r.b)continue;const u=Math.min(1,r.t/r.T),[x,y,z]=this.ly(r.u,r.d),px=lerp(me.x+30,x,u),py=lerp(me.y-110*me.s,y,u)-sin(u*PI)*VH*.17,zz=lerp(1.5,z,u);D.push([r.f?y:y+4,()=>{c.globalAlpha=r.f&&r.m>.4?Math.max(0,(.7-r.m)/.3):1;if(!r.f)F(c,el(x,y,26*z*u,9*z*u),'rgba(60,30,30,.22)');this.gelangG(c,px,py-(r.f?4:0),zz,r.p);c.globalAlpha=1}])}
  D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());
  // bidikan: bayangan gelang di tikar dan busur putus-putus
  if(g.ti){const b=this.bidik(),[x,y,z]=this.ly(b.u,b.d);if(b.k>=.1){const sx=me.x+30,sy=me.y-110*me.s,n=g.w<4?12:7;for(let i=1;i<=n;i++){const u=i/13;F(c,el(lerp(sx,x,u),lerp(sy,y,u)-sin(u*PI)*VH*.17,5-u*2),'rgba(255,248,238,.9)')}c.globalAlpha=.85;L(c,el(x,y,34*z,13*z),'#fff',5);L(c,el(x,y,34*z,13*z),'#ff5a6b',2.5);F(c,el(x,y,4),'#ff5a6b');c.globalAlpha=1}
   const q=g.ti;L(c,P(`M${q.x0|0},${q.y0|0}L${q.x|0},${q.y|0}`),'rgba(255,255,255,.5)',6);F(c,el(q.x0,q.y0,9),'rgba(255,255,255,.6)');this.gelangG(c,q.x,q.y,1.1,g.sis%4)}
  drawPet(c,me);if(!g.ti&&g.sis>0&&!g.fin){this.gelangG(c,me.x+34*me.s,me.y-70*me.s,.95,g.sis%4)}
  malam(c,1000,.72,[[L_.cx-200,U.y0-150,260,'#ffb84a'],[L_.cx+200,U.y0-150,260,'#ffb84a']]);partikel(c,dt);
  // papan nilai, sisa gelang, angin
  const w=Math.min(L_.w,440),x=L_.cx-w/2,y=L_.yt+14,N=[[S_.nama,g.sk,1],...g.L.map(l=>[l.n,l.s,0,l])].sort((a,b)=>b[1]-a[1]);kotK(c,x,y,w,70,'#fffdf6',18,5);N.forEach((n,i)=>{const X_=x+w*(i+.5)/3;if(n[2])F(c,rr(x+w*i/3+5,y+5,w/3-10,60,13),'#ffe08a');tgP(c,n[0],X_,y+27,w/3-20,19,'#8a5f70');tgn(c,String(n[1]),X_,y+56,28,n[2]?'#c4532f':'#4b2136',{tb:0});if(n[3]&&T-(n[3].nt||-9)<1)tgn(c,n[3].nn?'+'+n[3].nn:'luput',X_,y+92,20,n[3].nn?'#ffd23f':'#ff8fa8')});
  for(let i=0;i<g.sis;i++)this.gelangG(c,cam.x+VW-(26+(i%5)*30)/SC,L_.yb-(14+(i/5|0)*20)/SC,.55/SC*1.1,i%4);
  if(abs(g.an)>.05){const s=Math.sign(g.an),n=abs(g.an)>.4?3:abs(g.an)>.2?2:1;tgn(c,'Angin '+(s>0?'›':'‹').repeat(n),L_.cx,y+(U.L_.lb?96:118),24,'#8fe4ff')}
  if(g.on&&g.sis===10&&!g.ti||!g.on&&!g.fin)petunjukK(c,['Tarik ke bawah, lalu lepas.','Satu sasaran cukup satu gelang!'],U.y1+(U.L_.lb?40:74))}};
Object.assign(TNG,{gelang:11});Object.assign(JAM,{gelang:1});SLA.gelang=[0,-3];LMB_.push('gelang');LMBS.push('gelang');
const NLB={krupuk:'makan kerupuk',balap:'balap karung',gelang:'lempar gelang'};
