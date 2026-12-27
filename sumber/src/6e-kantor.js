// ===================================================================
// KERJA PAKAI IJAZAH: kasir (SD), tukang goreng (SMP), kurir (SMA), staf koperasi (kuliah)
// ===================================================================
function warungBg(c,y,k1='#fff0c9',k2='#ffe3a8'){const L_=LYR(),x=cam.x-20;F(c,rr(x,L_.y0-20,VW+40,VH+40),k1);for(let i=Math.floor(x/90);i*90<x+VW+40;i++)F(c,rr(i*90,L_.y0-20,45,y-L_.y0+20),k2);F(c,rr(x,y,VW+40,900),'#c98a5c');for(let i=Math.floor(x/120);i*120<x+VW+40;i++)L(c,P(`M${i*120},${y}V${L_.yb+40|0}`),'rgba(90,40,20,.2)',4);S(c,rr(x,y-12,VW+40,16,0),'#a8683a',4)}
const tamuK=()=>({q:ac(0,39),x:1,t:0});
// ---------- KASIR ----------
const DGG=[['klepon',2],['pisang',3],['cilok',4],['nasi',9],['doger',6],['bakso',8],['telur',3],['tomat',2],['jagung',5],['semangka',7]];
ADEGAN.kasir={w:1000,fokus:()=>500,balik:kelapak,
 masuk(o){siapKerja('kasir',o,{s:.7});g.T=62;g.D=kocok(DGG).slice(0,8);g.jd=0;g.sl=0;this.baru()},keluar(){g=null;mode=null;me.s=1},
 baru(){const n=g.jd<2?2:R()<.6?2:3,P_=kocok(g.D).slice(0,n).map(([k,h])=>({k,h,n:ac(1,g.lvl>3?3:2),a:0}));const tot=P_.reduce((a,b)=>a+b.h*b.n,0),by=[10,20,30,50,100].find(x=>x>tot);g.P={...tamuK(),P:P_,tot,by,f:'ambil',kb:by-tot,s:0,sb:g.SB=Math.max(9,17-g.lvl*.7),bk:0};this.tata()},
 tata(){const L_=LYR(620),lb=L_.lb,p=g.P;if(p.f==='ambil'){const kl=lb?8:4,gp=10,w=((lb?Math.min(VW-40,1020):L_.w)-gp*(kl-1))/kl,h=lb?116:Math.min(148,w*1.36),tw=w*kl+gp*(kl-1);g.TB=g.D.map(([k,h_],i)=>({x:L_.cx-tw/2+(i%kl)*(w+gp),y:L_.yb-14-(lb?1:2-(i/kl|0))*(h+22)+6,w,h,ic:'fd:'+k,t:h_+' koin',z:21,k:'#fff8ee',iz:h*.56,id:k}))}
  else{const K=[1,2,5,10],gp=10,w=Math.min(150,(L_.w-gp*3)/4),h=112,tw=w*4+gp*3;g.TB=[...K.map((v,i)=>({x:L_.cx-tw/2+i*(w+gp),y:L_.yb-20-h-86,w,h,v,t:'',k:'#fff8ee'})),{x:L_.cx-110,y:L_.yb-70,w:220,h:50,t:'Ulang',z:25,ul:1,k:'#ffe6ec'}]}},
 step(dt){if(!g)return;for(const b of g.TB)b.p=Math.max(0,(b.p||0)-dt);const p=g.P;if(!p.ok)cekTata(this);p.x=Math.max(0,p.x-dt*3.4);if(!g.on)return;g.t+=dt;if(p.ok){p.ok+=dt;if(p.ok>1.75)this.baru()}else if(p.x<=0){p.sb-=dt;if(p.sb<=0){g.sl++;p.ok=1.05;p.pg=1;X.kalah();tulis(LYR().cx,LYR().yt+120,'Kelamaan! Pulang.','#ff8fa8')}}
  if(g.t>=g.T)usaiKerja(g.jd/7.5*100-g.sl*3,`Melayani ${g.jd} pelanggan. ${g.sl?`Salah ${g.sl} kali.`:'Nggak ada yang salah!'}`)},
 salah(t){g.sl++;g.P.sb-=1.6;X.kalah();const L_=LYR();tulis(L_.cx,L_.yt+260,t,'#ff8fa8')},
 down(x,y){if(!g||!g.on||g.P.ok||g.P.x>.2)return 1;const b=kenaT(g.TB,x,y,4),p=g.P;if(!b)return 1;b.p=.13;
  if(p.f==='ambil'){const q=p.P.find(a=>a.k===b.id&&a.a<a.n);if(!q){this.salah('Bukan itu!');return 1}q.a++;X.pop();if(p.P.every(a=>a.a>=a.n)){p.f='kembali';X.koin();this.tata()}}
  else if(b.ul){p.s=0;p.L=[];X.klik()}else{p.s+=b.v;(p.L=p.L||[]).push(b.v);nada(700+b.v*40,.1,'triangle',.24,60);if(p.s===p.kb){p.ok=.01;g.jd++;X.menang();const L_=LYR();koinP(L_.cx,L_.yt+190,5);tulis(L_.cx,L_.yt+140,'Pas!','#8ff0a0');g.TB=[]}else if(p.s>p.kb){this.salah('Kelebihan!');p.s=0;p.L=[]}}return 1},
 tombol(k){const n='12345678'.indexOf(k);if(n>=0&&g&&g.TB[n]){const b=g.TB[n];this.down(b.x+5,b.y+5);return 1}},
 draw(c,dt){const L_=LYR(620);if(!g){warungBg(c,L_.y0+400);return}const lb=L_.lb,ym=lb?L_.yt+218:L_.yt+248,p=g.P;warungBg(c,ym);
  // pelanggan dan pesanannya
  const px=L_.cx-(lb?250:L_.w*.32)-(p.x>0?p.x*p.x*VW*.7:0)-(p.ok>1.1?(p.ok-1.1)*VW*1.2:0),sn=p.ok&&!p.pg||p.sb>g.SB*.45;c.drawImage(wajahP(p.q,sn),px-92,ym-212+(sn?abs(sin(T*4))*-5:0),184,221);
  if(!p.pg&&p.x<=.05&&!(p.ok>1)){const bx=L_.cx-(lb?130:L_.w*.13),bw=lb?430:L_.w*.63,by=L_.yt+14,bh=ym-by-70;F(c,pg(bx+4,by+bh*.55,bx+4,by+bh*.85,bx-24,by+bh*.8),'#fffdf6');S(c,rr(bx,by,bw,bh,20),'#fffdf6',4);
   if(p.f==='ambil'){const n=p.P.length,w=(bw-20)/n;p.P.forEach((a,i)=>{const x=bx+10+w*(i+.5),ok=a.a>=a.n;c.save();c.translate(x,by+bh*.4);c.globalAlpha=ok?.4:1;ikC(c,'fd:'+a.k,Math.min(82,w*.8,bh*.6));c.restore();if(ok){c.save();c.translate(x,by+bh*.4);ikon(c,'ui:cek',44);c.restore()}tgn(c,`${a.a}/${a.n}`,x,by+bh-14,27,ok?'#3f8f4c':'#4b2136',{tb:0})})}
   else{tgn(c,`Total ${p.tot}, bayar ${p.by}`,bx+bw/2,by+bh*.34,Math.min(27,bw/13.5),'#8a5f70',{tb:0});tgn(c,`Kembali ${p.kb}`,bx+bw/2,by+bh*.72,Math.min(46,bw/7.4),'#7f61c4',{tb:0})}
   if(!p.ok){F(c,rr(px-60,ym-8+22,120,13,7),'#4b2136');F(c,rr(px-57,ym+17,Math.max(8,114*clamp(p.sb/g.SB,0,1)),7,4),p.sb<g.SB*.3?'#e5324b':'#8fd07e')}}
  // meja kasir
  const my=ym+44,mh=lb?64:96;S(c,rr(L_.cx-(lb?420:L_.w/2),my,lb?840:L_.w,mh,14),'#7f61c4',8);if(p.f==='ambil'){let i=0;const A_=p.P.flatMap(a=>Array(a.a).fill(a.k)),z=Math.min(58,(L_.w-20)/Math.max(6,A_.length));for(const k of A_){c.save();c.translate(L_.cx+(i-(A_.length-1)/2)*z,my+mh/2);ikC(c,'fd:'+k,z);c.restore();i++}if(!A_.length)tgn(c,'Ketuk barang yang dipesan',L_.cx,my+mh/2+9,Math.min(26,L_.w/18),'#fff8ee',{tb:0})}
  else{tgn(c,String(p.s),L_.cx-L_.w*.36,my+mh/2+15,44,'#ffe08a',{tb:0});(p.L||[]).slice(-8).forEach((v,i)=>{c.save();c.translate(L_.cx-L_.w*.2+i*Math.min(44,L_.w*.085),my+mh/2);koinN(c,v,21);c.restore()})}
  for(const b of g.TB){tbK(c,b);if(b.v){c.save();c.translate(b.x+b.w/2,b.y+(b.p>0?6:0)+b.h/2);koinN(c,b.v,Math.min(44,b.w*.36));c.restore()}}
  partikel(c,dt);bilahW(c,1-g.t/g.T,String(g.jd))}};
const koinN=(c,v,r)=>{const k={1:'#d99a6a',2:'#d6dde8',5:'#ffd84d',10:'#ffb52e'}[v];S(c,el(0,0,r),k,Math.max(3,r*.18));L(c,el(0,0,r*.76),dk(k,.22),Math.max(2,r*.08));tgn(c,String(v),0,r*.36,r*1.05,dk(k,.6),{tb:0})};
// ---------- TUKANG GORENG ----------
const GRG=[['pisang','Pisang'],['telur','Telur'],['cilok','Cilok']],MTG=[3.1,5.2]; // detik matang, detik gosong
ADEGAN.dapur={w:1000,fokus:()=>500,balik:kelapak,
 masuk(o){siapKerja('dapur',o,{s:.7});g.T=64;g.W=[0,1,2].map(()=>null);g.P=[null,null,null];g.tp=[.2,1.6,3.4];g.jd=0;g.gs=0;g.pg=0;this.tata()},keluar(){g=null;mode=null;me.s=1},
 uk(){const L_=LYR(600);return{...L_,yp:L_.yt+(L_.lb?156:206),yw:L_.lb?L_.yb-190:L_.yb-300,zw:Math.min(L_.w/3,190)}},
 tata(){const U=this.uk(),gp=12,w=(U.w-gp*2)/3,h=U.lb?84:104;g.TB=GRG.map(([k,n],i)=>({x:U.x0+i*(w+gp),y:U.yb-h-18,w,h,ic:'fd:'+k,t:n,z:23,iz:h*.6,k:'#fff8ee',id:k}))},
 step(dt){if(!g)return;for(const b of g.TB)b.p=Math.max(0,(b.p||0)-dt);cekTata(this);if(!g.on)return;g.t+=dt;const cp=1+g.lvl*.05;
  g.P.forEach((p,i)=>{if(!p){g.tp[i]-=dt;if(g.tp[i]<=0){const n=R()<.35+g.lvl*.05?2:1;g.P[i]={...tamuK(),L:Array.from({length:n},()=>pick(GRG)[0]),sb:0,SB:Math.max(9,15-g.lvl*.5)+n*2.2};g.P[i].sb=g.P[i].SB}return}p.x=Math.max(0,p.x-dt*3);if(p.ok){p.ok+=dt;if(p.ok>.9){g.P[i]=null;g.tp[i]=rnd(.5,1.7)/cp}return}p.sb-=dt;if(p.sb<=0){p.ok=.01;p.mr=1;g.pg++;X.kalah();const U=this.uk();tulis(U.x0+U.w/3*(i+.5),U.yp-120,'Lama!','#ff8fa8')}});
  for(const w of g.W)if(w){const a=w.t;w.t+=dt*cp;if(a<MTG[0]&&w.t>=MTG[0]){nada(980,.1,'triangle',.22,200)}if(a<MTG[1]&&w.t>=MTG[1]){g.gs++;desis(.3,.3,700)}if(R()<dt*8)desis(.03,.03,3600)}
  if(g.t>=g.T)usaiKerja(g.jd/13*100-g.gs*2-g.pg*2,`Nganter ${g.jd} gorengan.${g.gs?` Gosong ${g.gs}.`:' Nggak ada yang gosong!'}${g.pg?` ${g.pg} pelanggan keburu pulang.`:''}`)},
 down(x,y){if(!g||!g.on)return 1;const U=this.uk(),b=kenaT(g.TB,x,y,4);if(b){b.p=.13;const i=g.W.findIndex(w=>!w);if(i<0){X.kalah();tulis(U.cx,U.yw-90,'Wajannya penuh!','#ffe9a6');return 1}g.W[i]={k:b.id,t:0};desis(.3,.35,1500);return 1}
  const i=g.W.findIndex((w,i)=>w&&abs(x-(U.x0+U.w/3*(i+.5)))<U.w/6&&abs(y-U.yw)<96);if(i<0)return 1;const w=g.W[i],wx=U.x0+U.w/3*(i+.5);
  if(w.t<MTG[0]){tulis(wx,U.yw-80,'Belum matang','#ffe9a6');X.klik();return 1}g.W[i]=null;if(w.t>=MTG[1]){X.jatuh();debu(wx,U.yw-20,8,'#4a4054');return 1}
  const n=g.P.map((p,j)=>[p,j]).filter(([p])=>p&&!p.ok&&p.x<.3&&p.L.includes(w.k)).sort((a,b)=>a[0].sb-b[0].sb)[0];if(!n){tulis(wx,U.yw-80,'Nggak ada yang pesan','#ff8fa8');X.kalah();return 1}const[p,j]=n;p.L.splice(p.L.indexOf(w.k),1);g.jd++;const tx=U.x0+U.w/3*(j+.5);par({x:wx,y:U.yw-20,vx:(tx-wx)/.42,vy:(U.yp-60-U.yw+20)/.42,l:.42,k:'fd:'+w.k,r:66,vr:4,rot:0});X.pop();if(!p.L.length){p.ok=.01;p.sb=Math.max(p.sb,1);jeda(.3).then(()=>{X.koin();koinP(tx,U.yp-90,4);tulis(tx,U.yp-150,'Makasih!','#8ff0a0')})}return 1},
 tombol(k){const n='123'.indexOf(k);if(n>=0&&g){const b=g.TB[n];this.down(b.x+5,b.y+5);return 1}const m='qwe'.indexOf(k);if(m>=0&&g){const U=this.uk();this.down(U.x0+U.w/3*(m+.5),U.yw);return 1}},
 draw(c,dt){const U0=this.uk();if(!g){warungBg(c,U0.yp,'#ffe3e8','#ffd3db');return}const U=U0;warungBg(c,U.yp+8,'#ffe3e8','#ffd3db');
  g.P.forEach((p,i)=>{const x=U.x0+U.w/3*(i+.5);if(!p)return;const sn=p.ok?!p.mr:p.sb>p.SB*.4,dy=p.x*p.x*150+(p.ok>.5?(p.ok-.5)*380:0);c.save();c.beginPath();c.rect(cam.x-20,U.y0-20,VW+40,U.yp-U.y0+24);c.clip();const z=U.lb?.72:.86;c.drawImage(wajahP(p.q,sn),x-75*z,U.yp-172*z+dy,150*z,180*z);c.restore();
   if(p.x<.2&&!p.ok){const n=p.L.length,w=n*50+22,y=U.yp-(U.lb?166:206);S(c,rr(x-w/2,y,w,58,18),'#fffdf6',3);F(c,pg(x-9,y+56,x+9,y+56,x,y+70),'#fffdf6');p.L.forEach((k,j)=>{c.save();c.translate(x+(j-(n-1)/2)*50,y+29);ikC(c,'fd:'+k,46);c.restore()})}});
  S(c,rr(cam.x-20,U.yp-4,VW+40,38,0),'#e2577a',6);g.P.forEach((p,i)=>{if(!p||p.ok)return;const x=U.x0+U.w/3*(i+.5),w=U.w/3-34;F(c,rr(x-w/2,U.yp+8,w,14,7),'#4b2136');F(c,rr(x-w/2+3,U.yp+11,Math.max(8,(w-6)*clamp(p.sb/p.SB,0,1)),8,4),p.sb<p.SB*.3?'#ff6b7d':'#8fd07e')});
  // kompor & wajan
  S(c,rr(cam.x-20,U.yw+30,VW+40,58,0),'#8f8b9b',6);g.W.forEach((w,i)=>{const x=U.x0+U.w/3*(i+.5),y=U.yw,z=U.zw/190;c.save();c.translate(x,y);c.scale(z,z);for(let k=-2;k<3;k++)F(c,P(`M${k*20-9},46Q${k*20+sin(T*12+k+i)*5|0},${18-abs(sin(T*9+k*2+i))*9|0} ${k*20+9},46Z`),k%2?'#5a9be0':'#ff9a3c');
   S(c,rr(66,-8,40,14,6),'#6a3f2a',3);S(c,P('M-80,-10H80C78,30 40,44 0,44C-40,44 -78,30 -80,-10Z'),'#4b4458',9);S(c,el(0,-10,80,22),'#5d5570',4);F(c,el(0,-8,68,16),w?'#f0b445':'#c99a4a');
   if(w){const m=w.t<MTG[0]?w.t/MTG[0]*.5:w.t<MTG[1]?.5:1;for(let k=0;k<6;k++)F(c,el(sin(T*7+k*2)*52,-8+cos(T*5+k*3)*9,4),'rgba(255,255,255,.75)');c.save();c.translate(0,-24+sin(T*16)*1.6);ikC(c,'fd:'+w.k,86);if(m<.5){c.globalAlpha=.62*(1-m*2);F(c,el(0,0,40,30),'#fff3dc')}else if(m>=1){c.globalAlpha=.8;F(c,el(0,0,42,32),'#2c2433')}c.globalAlpha=1;c.restore();
    const u=w.t<MTG[0]?w.t/MTG[0]:w.t<MTG[1]?1-(w.t-MTG[0])/(MTG[1]-MTG[0]):0,k=w.t<MTG[0]?'#ffc84a':w.t<MTG[1]?'#6fd07e':'#4b2136';L(c,P(`M-52,-84H52`),'#4b2136',14);if(u>.02)L(c,P(`M-52,-84H${-52+104*u|0}`),k,8);if(w.t>=MTG[0]&&w.t<MTG[1])tgn(c,'Angkat!',0,-100+sin(T*12)*4,30,'#8ff0a0');else if(w.t>=MTG[1]){tgn(c,'Gosong',0,-100,28,'#ff8fa8');for(let k=0;k<3;k++){const q=(T*.7+k*.33)%1;c.globalAlpha=(1-q)*.5;F(c,el(sin(q*6+k)*14,-40-q*90,10+q*16),'#4a4054')}c.globalAlpha=1}}
   c.restore()});
  for(const b of g.TB)tbK(c,b);partikel(c,dt);bilahW(c,1-g.t/g.T,String(g.jd));if(!g.on&&!g.fin)petunjukK(c,['Taruh di wajan, angkat waktu hijau.'],U.yw-130)}};
// ---------- KURIR ----------
const gerobakR=c=>{c.save();c.scale(.62,.62);ITEM.gerobak.g(c);c.restore()};
const paketG=(c,z=1)=>{c.save();c.scale(z,z);S(c,rr(-30,-52,60,50,5),'#d9a860',6);F(c,rr(-6,-52,12,50),'#f3dfb8');L(c,P('M12,-14v-14m-6,6l6,-7l6,7'),'#8a3b32',3);c.restore()};
ADEGAN.kurir={w:1000,fokus:()=>500,balik:kelapak,
 masuk(o){siapKerja('kurir',o,{s:.66});Object.assign(g,{T:50,x:0,v:0,ln:1,ly:1,pk:0,an:0,ny:3,kb:0,O:[],nx:560,ke:0})},keluar(){g=null;mode=null;me.s=1;me.rot=0},
 uk(){const L_=LYR(),ya=L_.y0+VH*(L_.lb?.52:.48),sp=(L_.yb-40-ya)/2;return{...L_,ya,sp,sx:cam.x+(L_.lb?VW*.2:Math.min(130,VW*.27)),y:l=>ya+l*sp}},
 step(dt){if(!g)return;const U=this.uk();if(g.on){g.t+=dt;g.v=lerp(g.v,(360+g.lvl*10+g.t*3.4)*(g.kb>1?.45:1),1-Math.pow(.08,dt));g.kb=Math.max(0,g.kb-dt)}else g.v=lerp(g.v,g.fin?0:120,1-Math.pow(.1,dt));g.x+=g.v*dt;g.ly=lerp(g.ly,g.ln,1-Math.pow(.0004,dt));if(R()<dt*g.v/40)par({x:U.sx-84,y:U.y(g.ly)-10,vx:-80,vy:rnd(-40,-10),l:.4,k:'debu',c:'#cfc6da',r:rnd(6,12)});
  while(g.nx<g.x+VW+300){const x=g.nx;g.ke++;const l=ac(0,2),r=R();if(g.ke%5===0&&g.pk+g.O.filter(o=>o.k==='paket').length>0){g.O.push({k:'antar',l,x,w:ac(0,3)});const q=(l+ac(1,2))%3;g.O.push({k:pick(['ayam','lubang','gerobak']),l:q,x:x+rnd(-20,40)})}else if(r<.46){g.O.push({k:'paket',l,x});if(R()<.55)g.O.push({k:pick(['ayam','lubang','gerobak']),l:(l+ac(1,2))%3,x:x+rnd(-30,30)})}else{const q=kocok([0,1,2]);g.O.push({k:pick(['ayam','lubang','gerobak']),l:q[0],x});if(R()<.35+g.lvl*.03)g.O.push({k:pick(['ayam','lubang','gerobak']),l:q[1],x:x+rnd(-20,60)});else if(R()<.5)g.O.push({k:'koin',l:q[1],x})}g.nx+=rnd(330,410)}
  g.O=g.O.filter(o=>o.x>g.x-300&&!o.h);if(!g.on)return;const mx=g.x+(U.sx-cam.x);
  for(const o of g.O){if(o.k==='ayam')o.x-=dt*46;if(o.dn||abs(o.x-mx)>62||abs(g.ly-o.l)>.46)continue;o.dn=1;const y=U.y(o.l);
   if(o.k==='paket'){o.h=1;g.pk++;X.pop();tulis(U.sx+40,y-150,'+1 paket','#ffe9a6')}else if(o.k==='koin'){o.h=1;g.kn=(g.kn||0)+1;X.koin();tulis(U.sx+40,y-150,'Tip!','#ffe27a')}
   else if(o.k==='antar'){if(g.pk>0){g.pk--;g.an++;o.ok=1;X.menang();koinP(U.sx+30,y-100,4);tulis(U.sx+50,y-170,'Paket sampai!','#8ff0a0');me.muka('happy',.8,{arm:1})}else tulis(U.sx+50,y-150,'Paketnya kosong','#ffe9a6')}
   else if(g.kb<=0){g.ny--;g.kb=1.5;X.jatuh();if(o.k==='ayam')X.petok();if(g.pk>0){g.pk--;par({x:U.sx,y:y-90,vx:-160,vy:-320,g:900,l:.9,k:'it:petik',r:60,vr:6,rot:0})}tulis(U.sx+40,y-170,{ayam:'Ayam!',lubang:'Jeglek!',gerobak:'Brak!'}[o.k],'#ff8fa8');me.muka('dizzy',.9);if(g.ny<=0)return usaiKerja(g.an/8*100,`Motornya mogok. Sempat nganter ${g.an} paket.`)}}
  if(g.t>=g.T)usaiKerja(g.an/8*100+(g.kn||0)*2,`Nganter ${g.an} paket.${g.kn?` Dapat ${g.kn} kali tip.`:''}`)},
 ke(d){if(!g||!g.on)return;const l=clamp(g.ln+d,0,2);if(l!==g.ln){g.ln=l;nada(380+l*60,.08,'triangle',.16,60)}},
 down(x,y){if(!g||!g.on)return 1;const U=this.uk(),l=clamp(Math.round((y+40-U.ya)/U.sp),0,2);if(l!==g.ln)this.ke(Math.sign(l-g.ln)*abs(l-g.ln));return 1},
 tombol(k){const d={ArrowUp:-1,w:-1,ArrowDown:1,s:1}[k];if(d){this.ke(d);return 1}},
 draw(c,dt){const U=this.uk(),x0=g?g.x:0,yt=U.ya-U.sp*.62;gambarJauh(c,1000);const v=lapis_('kurir',1600,420,c=>{F(c,rr(0,330,1600,90),'#8fd06f');[[210,'#ffd9a0','#e0633f','#3f9c9a'],[610,'#bfe3d6','#b5533c','#8a5430'],[1010,'#ffc3cf','#8a6fd6','#fff3ea'],[1410,'#cfe0ff','#3f8fd8','#ffc84a']].forEach(([x,k,a,d])=>rumah(c,x,384,{w:270,k,a,d}));for(const x of[10,412,812,1212,1610])semak(c,x,392,.9)});const ox=-((x0*.8)%1600);for(let i=0;ox+i*1600<VW+20;i++)c.drawImage(v,cam.x+ox+i*1600,yt-396,1601,420);
  F(c,rr(cam.x-20,yt,VW+40,900),'#8a8398');F(c,rr(cam.x-20,yt,VW+40,12),'#f3e6da');for(let l=0;l<2;l++){const y=U.y(l)+U.sp*.42;c.save();c.setLineDash([54,42]);c.lineDashOffset=x0%96;L(c,P(`M${cam.x-20},${y|0}H${cam.x+VW+40}`),'rgba(255,248,238,.6)',6);c.restore()}F(c,rr(cam.x-20,U.yb+4,VW+40,100),'#8fd06f');if(!g)return;
  const D=[];for(const o of g.O){const x=cam.x+o.x-g.x,y=U.y(o.l);if(x<cam.x-120||x>cam.x+VW+120)continue;D.push([y-(o.k==='lubang'||o.k==='antar'?60:0),()=>{c.save();c.translate(x,y);
    if(o.k==='lubang'){S(c,el(0,-4,52,19),'#5d5568',4);F(c,el(0,-2,42,13),'#3a3044')}
    else if(o.k==='antar'){const k=['#e2577a','#3f9c9a','#7f61c4','#e8a81a'][o.w];c.globalAlpha=.3+.14*sin(T*7);F(c,el(0,-4,86,30),o.ok?'#8fe0a0':'#ffd23f');c.globalAlpha=1;L(c,el(0,-4,86,30),o.ok?'#4c9a5b':'#ffbf2e',6);S(c,rr(-4,-118,8,112,2),'#8a5430',3);S(c,rr(-46,-152,92,44,10),k,4);tgn(c,o.ok?'Beres':'Antar',0,-121,24,'#fff8ee',{tb:0})}
    else if(o.k==='paket'){bayangG(c,0,0,58);c.translate(0,-6-abs(sin(T*4+o.x))*9);paketG(c)}
    else if(o.k==='koin'){c.translate(0,-40-abs(sin(T*4+o.x))*9);ikC(c,'ui:koin',50)}
    else if(o.k==='gerobak'){bayangG(c,0,0,140);gerobakR(c)}
    c.restore();if(o.k==='ayam')drawAyam(c,{x,y,z:0,dir:-1,t:T+o.x,run:1,s:1})}])}
  const my=U.y(g.ly);D.push([my+1,()=>{if(g.kb>0&&sin(T*30)>.3)c.globalAlpha=.45;c.save();c.translate(U.sx,my);const bg=(g.ln-g.ly)*.12;c.rotate(bg*.6+(g.kb>1.1?sin(T*30)*.06:0));const hp=abs(sin(T*15))*2.4;c.globalAlpha*=.2;F(c,el(4,2,96,13),INK);c.globalAlpha*=5;c.translate(0,-hp);for(let i=0;i<Math.min(4,g.pk);i++){c.save();c.translate(-64,-74-i*34);paketG(c,.72);c.restore()}me.x=6;me.y=-44;me.z=0;me.s=.66;me.dir=1;me.wl+=0;drawPet(c,me);c.scale(.86,.86);ITEM.motor.g(c);c.restore();c.globalAlpha=1}]);D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());
  partikel(c,dt);bilahW(c,1-g.t/g.T,String(g.an));nyawaK(c,g.ny);{const x=cam.x+20/SC,y=U.y0+(94+SAT)/SC;c.save();c.translate(x+14/SC,y);paketG(c,.55/SC);c.restore();tgn(c,'×'+g.pk,x+36/SC,y-4/SC,24/SC,'#fff8ee',{al:'left'})}if(!g.on&&!g.fin)petunjukK(c,['Ketuk jalur buat pindah.','Ambil paket, antar ke lingkaran kuning.'],U.ya-U.sp*.25)}};
// ---------- STAF KOPERASI ----------
const NMO=['Ujang','Neneng','Bambang','Tuti','Slamet','Wati','Joko','Dewi','Agus','Rini','Cecep','Yanti','Budi','Lastri','Gita','Asep'],JMO=['it:motor','it:tv','it:kulkas','ui:sertif','it:guci','fd:telur','it:orgen'],TPO=['caping','pita','baling','mahkota','blangkon'].filter(k=>BAJU[k]);
const ATK=[{t:m=>`Pinjaman paling besar ${m}`,s:'Pinjamannya kegedean!'},{t:()=>'Harus ada jaminan',s:'Jaminannya kosong!'},{t:()=>'Harus ada cap RT',s:'Nggak ada cap RT!'},{t:()=>'Di foto nggak boleh pakai topi',s:'Fotonya pakai topi!'}];
ADEGAN.kantor={w:1000,fokus:()=>500,balik:kelapak,
 masuk(o){siapKerja('kantor',o,{s:.7});Object.assign(g,{N:15,no:0,bn:0,sl:0,mx:pick([200,300,400,500]),D:null,at:g.lvl>=3?3:2});this.baru()},keluar(){g=null;mode=null;me.s=1},
 baru(){const lama=g.at;g.at=Math.max(g.at,g.no>=9?4:g.no>=4?3:2);if(g.at>lama&&g.no){besar('Aturan baru!','#ffd23f');X.ting()}const sah=R()<.48,ln=sah?-1:g.at>lama&&R()<.7?g.at-1:ac(0,g.at-1);g.T=Math.max(4.6,8.6-g.no*.2-g.lvl*.12);g.dt=g.T;
  g.D={nm:pick(NMO),d:{w:pick(Object.keys(WARNA)),t:pick(Object.keys(EAR)),e:'pompom',c:pick(Object.keys(CORAK)),m:'bulat'},p:ln===0?g.mx+pick([10,50,100,150]):Math.max(10,g.mx-pick([0,10,50,90,100,150])),j:ln===1?'':pick(JMO),cp:ln===2||g.at<3&&R()<.4?0:1,tp:ln===3||g.at<4&&R()<.35?pick(TPO):'',sah,ln,x:1,u:0,g:null};this.tata()},
 tata(){const L_=LYR(560),gp=16,w=(L_.w-gp)/2,h=L_.lb?82:104;g.TB=[{x:L_.x0,y:L_.yb-h-18,w,h,t:'Tolak',z:42,k:'#ffb3bd',a:'#ff8fa0',d:'#d9455c',v:0},{x:L_.x0+w+gp,y:L_.yb-h-18,w,h,t:'Terima',z:42,k:'#b9eab0',a:'#8fd07e',d:'#4c9a5b',v:1}]},
 step(dt){if(!g)return;for(const b of g.TB)b.p=Math.max(0,(b.p||0)-dt);const D=g.D;cekTata(this);D.x=Math.max(0,D.x-dt*4);if(D.u>0){D.u+=dt;if(D.u>(D.ok?.75:1.5)){g.no++;if(g.no>=g.N)return g.fin?0:usaiKerja(g.bn/g.N*100,`${g.bn} dari ${g.N} berkas diputus dengan benar.`);if(!g.fin)this.baru()}return}if(!g.on||D.x>0)return;g.dt-=dt;if(g.dt<=0)this.putus(-1)},
 putus(v){const D=g.D,ok=v>=0&&!!v===D.sah;D.u=.01;D.v=v;D.ok=ok;nada(120,.12,'square',.2,-40);desis(.08,.5,700);const L_=LYR(),yt=g.TB[0].y-46;if(ok){g.bn++;X.menang();tulis(L_.cx,yt,'Betul!','#8ff0a0')}else{g.sl++;X.kalah();tulis(L_.cx,yt,v<0?'Kelamaan!':D.sah?'Padahal lengkap!':ATK[D.ln].s,'#ff8fa8')}},
 down(x,y){if(!g||!g.on||g.D.u||g.D.x>.3)return 1;const b=kenaT(g.TB,x,y);if(b){b.p=.15;this.putus(b.v)}return 1},
 tombol(k){const v={ArrowLeft:0,ArrowRight:1,a:0,d:1}[k];if(v!==undefined&&g&&g.on&&!g.D.u&&g.D.x<=.3){g.TB[v].p=.15;this.putus(v);return 1}},
 draw(c,dt){const L_=LYR(560),lb=L_.lb;warungBg(c,L_.y0+VH*(lb?.62:.5),'#d9efe0','#cbe6d5');if(!g)return;const D=g.D;
  // papan aturan
  const n=g.at,rh=34,rw=lb?Math.min(420,VW*.32):L_.w,rx=lb?L_.cx-Math.min(VW/2-24,560):L_.x0,ry=L_.yt+16,rH=n*rh+58;S(c,rr(rx,ry,rw,rH,10),'#fff3cf',6);F(c,el(rx+rw/2,ry+4,8),'#e5324b');tgn(c,'Aturan hari ini',rx+rw/2,ry+36,25,'#a3322a',{tb:0});for(let i=0;i<n;i++){const bad=D.u&&!D.ok&&D.ln===i;if(bad)F(c,rr(rx+8,ry+46+i*rh,rw-16,rh-2,8),'#ffb3bd');tgn(c,`${i+1}. ${ATK[i].t(g.mx)}`,rx+20,ry+69+i*rh,Math.min(23,rw/19),'#4b2136',{tb:0,al:'left'})}
  // berkas
  const by0=lb?L_.yt+20:ry+rH+22,by1=g.TB[0].y-26,bh=Math.min(by1-by0,400),bw=Math.min(lb?460:L_.w,bh*1.55),bx=L_.cx-bw/2+(D.x>0?D.x*D.x*VW:0)+(D.u>(D.ok?.45:1.2)?(D.u-(D.ok?.45:1.2))*(D.v===1?1:-1)*VW*2.4:0),by=by0+(by1-by0-bh)/2;c.save();c.translate(bx,by);c.rotate(sin(g.no*7)*.012);S(c,rr(0,0,bw,bh,8),'#fffdf6',7);F(c,rr(0,0,bw,bh*.15,[8,8,0,0]),'#7f61c4');tgn(c,'PENGAJUAN PINJAMAN',bw/2,bh*.108,Math.min(24,bh*.075),'#fff8ee',{tb:0});
  const fz=bh*.42,fx=bw*.045,fy=bh*.2;S(c,rr(fx,fy,fz,fz,6),'#d9eef8',3);c.save();c.beginPath();c.rect(fx,fy,fz,fz);c.clip();c.translate(fx+fz/2,fy+fz*1.17);c.scale(fz/205,fz/205);drawPet(c,D.pt||(D.pt=mini({d:D.d,wear:D.tp?{head:D.tp}:{}},{noSh:1,s:.86})));c.restore();
  const tx=fx+fz+bw*.05,z=Math.min(27,bh*.085),tt=(a,b,y)=>{tgn(c,a,tx,y,z*.72,'#8a5f70',{tb:0,al:'left',f:800});tgn(c,b,tx,y+z*1.12,z*1.2,'#4b2136',{tb:0,al:'left'})};tt('Nama',D.nm,bh*.255);tt('Mau pinjam',D.p+' koin',bh*.255+z*2.5);
  const yj=bh*.72;tgn(c,'Jaminan',fx,yj+z*.1,z*.72,'#8a5f70',{tb:0,al:'left',f:800});S(c,rr(fx,yj+z*.4,bh*.2,bh*.16,6),D.j?'#ffe9b0':'#f3e6ea',2);if(D.j){c.save();c.translate(fx+bh*.1,yj+z*.4+bh*.08);ikC(c,D.j,bh*.15);c.restore()}else tgn(c,'—',fx+bh*.1,yj+z*.4+bh*.11,z,'#b79aa8',{tb:0});
  if(D.cp){c.save();c.translate(bw*.8,bh*.81);c.rotate(-.16);c.globalAlpha=.85;L(c,el(0,0,bh*.115),'#e5324b',4);tgn(c,'RT 01',0,bh*.022,bh*.062,'#e5324b',{tb:0});c.restore()}else{c.save();c.globalAlpha=.4;c.setLineDash([7,6]);L(c,el(bw*.8,bh*.81,bh*.105),'#b79aa8',2.5);c.restore()}
  if(D.u&&D.v>=0){const u=Math.min(1,D.u*9);c.save();c.translate(bw*.52,bh*.56);c.rotate(-.22);c.scale(2.2-u*1.2,2.2-u*1.2);c.globalAlpha=u;const k=D.v?'#3f8f4c':'#d9343f';L(c,rr(-bw*.24,-bh*.12,bw*.48,bh*.24,10),k,8);tgn(c,D.v?'DITERIMA':'DITOLAK',0,bh*.052,bh*.14,k,{tb:0});c.restore()}c.restore();
  if(lb){const p=DIAM.jm||(DIAM.jm=npc('jamin',{}));p.t=T;p.x=L_.cx+Math.min(VW/2-120,430);p.y=L_.y0+VH*.62+60;p.s=.9;p.dir=-1;p.eye=D.u?D.ok?'happy':'open':'open';drawPet(c,p)}
  for(const b of g.TB)tbK(c,b);partikel(c,dt);bilahW(c,D.u?1:g.dt/g.T,`${Math.min(g.N,g.no+1)}/${g.N}`)}};
