// ===================================================================
// MESIN KARIR BARU: kios (gabung barang), doksep (operasi kilat), rak (tiga serupa), gudang (senter), manajer (kartu keputusan),
// lab (IPA), sortir (ban berjalan). Bentuknya sama dengan mesin di 6f-karir.js.
// ===================================================================
// ---------- JURAGAN KIOS: geser papan, barang yang sama jadi satu ukuran lebih besar, lalu jual ke yang pesan ----------
const BRK=[['Saset','#ffd3db'],['Pak','#ffe08a'],['Renteng','#bfe6b4'],['Dus','#a9d8f3'],['Karton','#d9c2f7'],['Peti','#ffbf8f'],['Truk','#ff9fb4'],['Gudang','#fff2a8']];
const barangK=(c,t,z)=>{c.save();c.scale(z/100,z/100);if(t===0){S(c,rr(-20,-26,40,52,5),'#fffdf8',5);F(c,rr(-20,-10,40,20),'#e2577a');L(c,P('M-20,-20H20M-20,20H20'),'#d9c4c9',3)}
 else if(t===1){S(c,rr(-32,-18,64,40,8),'#7fc4e8',5);S(c,P('M-14,-16C-18,-34 -6,-38 0,-30C6,-40 20,-34 14,-16Z'),'#fffdf8',4)}
 else if(t===2){L(c,P('M0,-44V-36'),'#8a5f70',4);for(let i=0;i<3;i++)S(c,rr(-15+(i%2)*4,-36+i*25,28,22,4),['#e2577a','#ffc84a','#4c9a5b'][i],4)}
 else if(t===3){S(c,rr(-34,-24,68,52,4),'#d9a860',6);F(c,rr(-6,-24,12,52),'#f3dfb8')}
 else if(t===4){S(c,rr(-40,-2,40,34,3),'#d9a860',4);S(c,rr(2,-2,40,34,3),'#cf9a4e',4);S(c,rr(-20,-36,40,34,3),'#e5b872',4);for(const[x,y]of[[-22,-2],[20,-2],[0,-36]])F(c,rr(x-4,y,8,34),'#f3dfb8')}
 else if(t===5){S(c,rr(-38,-30,76,62,4),'#a8683a',6);for(const y of[-14,2,18])L(c,P(`M-36,${y}H36`),'#7a4a2c',3);L(c,P('M-36,30L36,-28'),'#c98d52',6)}
 else if(t===6){S(c,rr(-42,-28,54,44,4),'#e2577a',5);S(c,P('M12,-12H30L42,2V16H12Z'),'#fff3ea',5);for(const x of[-24,24])S(c,el(x,20,11),'#3a3044',3)}
 else{S(c,P('M-44,-8L0,-38L44,-8V34H-44Z'),'#f2b632',6);S(c,rr(-24,2,48,32,2),'#8a5430',4);for(const y of[10,18,26])L(c,P(`M-22,${y}H22`),'#6a3f22',2)}c.restore()};
GMK.kios={n:'Gabung barang',w:88,t:{_:['Geser papannya. Barang yang sama bergabung jadi lebih besar.','Ketuk pembeli kalau pesanannya sudah ada.']},
 mulai(){g.G=Array(16).fill(null);g.rp=0;g.C=[null,null,null];g.TG=520+g.lvl*60;g.ge=0;for(let i=0;i<4;i++)this.isi();for(let i=0;i<3;i++)this.pbl(i)},
 isi(t){const K=[];g.G.forEach((a,i)=>a||K.push(i));if(!K.length)return;const i=pick(K);g.G[i]={t:t??(R()<.78?0:1),x:i%4,y:i>>2,s:0}},
 pbl(i){const mx=Math.max(...g.G.map(a=>a?a.t:0)),b=Math.min(6,Math.max(1,mx+pick([-1,0,0,1,1])));g.C[i]={...tamuK(),t:b,x:1}},
 geser(dx,dy){const L_=(i)=>[0,1,2,3].map(j=>dx?i*4+(dx>0?3-j:j):(dy>0?3-j:j)*4+i);let ub=0,gb=0;for(let i=0;i<4;i++){const I=L_(i),K=I.map(k=>g.G[k]).filter(Boolean),o=[];for(const a of K){const b=o[o.length-1];if(b&&!b.gb&&b.t===a.t&&a.t<7){b.t++;b.gb=1;b.s=1.35;gb=Math.max(gb,b.t);b.x=a.x;b.y=a.y;ub=1}else o.push(a)}I.forEach((k,j)=>{const a=o[j]||null;if(g.G[k]!==a)ub=1;g.G[k]=a})}for(const a of g.G)if(a)delete a.gb;if(!ub)return;X.tepuk();if(gb){nada(300+gb*90,.12,'triangle',.26,140);if(gb>3){const[cx,cy]=this.ps(5.5);bintang(cx,cy,gb*3)}}this.isi();
  if(!g.G.includes(null)&&!g.G.some((a,i)=>i%4<3&&g.G[i+1].t===a.t||i<12&&g.G[i+4].t===a.t)){pesanK('Sesak! Yang kecil dikilo.','#ff8fa8');X.kalah();g.sl++;g.G=g.G.map(a=>a.t<2?null:a);if(!g.G.includes(null))g.G[0]=null}},
 ps(i){const U=this.U();return[U.x+(i%4+.5)*U.s,U.y+((i>>2)+.5)*U.s]},
 U(){const L_=LYR(620),s=Math.min((L_.w-16)/4,(L_.yb-L_.yt-(L_.lb?60:210))/4,L_.lb?120:140),x=L_.cx-(L_.lb?-120:0)-s*2,y=L_.yb-14-s*4;return{L_,s,x,y}},
 step(dt){for(let i=0;i<16;i++){const a=g.G[i];if(!a)continue;const k=1-Math.pow(.0000001,dt);a.x=lerp(a.x,i%4,k);a.y=lerp(a.y,i>>2,k);a.s=lerp(a.s,1,1-Math.pow(.0005,dt))}for(let i=0;i<3;i++){const p=g.C[i];p.x=Math.max(0,p.x-dt*3);if(p.ok){p.ok+=dt;if(p.ok>.5)this.pbl(i)}}},
 kp(i){const U=this.U(),L_=U.L_;const H3=(L_.yb-L_.yt-8)/3;return L_.lb?[L_.x0+66,L_.yt+(i+1)*H3-6,150,Math.min(1.15,(H3-10)/150)]:[L_.x0+L_.w/3*(i+.5),U.y-34,L_.w/3-10,clamp((U.y-L_.yt-40)/152,1,1.75)]},
 down(x,y){for(let i=0;i<3;i++){const[a,b,w,tz]=this.kp(i),p=g.C[i];if(abs(x-a)<w/2+6&&y>b-150*tz&&y<b+16&&!p.ok){const j=g.G.findIndex(q=>q&&q.t===p.t);if(j<0){tulis(a,b-120,'Belum ada','#ffe9a6');X.klik();return}const[ex,ey]=this.ps(j),h=Math.round(5*Math.pow(2.05,p.t));g.G[j]=null;g.rp+=h;p.ok=.01;g.bn++;koinP(a,b-60,3+p.t);tulis(a,b-130,'+'+h,'#ffe27a');X.koin();bintang(ex,ey,8);return}}this.d=[x,y]},
 move(x,y){if(!this.d)return;const dx=x-this.d[0],dy=y-this.d[1];if(Math.max(abs(dx),abs(dy))<34)return;this.d=null;abs(dx)>abs(dy)?this.geser(Math.sign(dx),0):this.geser(0,Math.sign(dy))},up(){this.d=null},
 tombol(k){const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(m){this.geser(...m);return 1}},
 angka:()=>g.rp,nilai:()=>[g.rp/g.TG*100,`Kiosnya laku ${rb(g.rp)}. Barang paling besar: ${BRK[Math.max(0,...g.G.map(a=>a?a.t:0))][0].toLowerCase()}.`],
 draw(c,dt,L_){const U=this.U();
  for(let i=0;i<3;i++){const p=g.C[i],[x,y,w,tz]=this.kp(i),kh=L_.lb?136:136*tz,ad=g.G.some(a=>a&&a.t===p.t),h=p.ok?p.ok*2:0;c.save();c.translate(x,y+p.x*p.x*90);if(L_.lb)c.scale(tz,tz);c.globalAlpha=1-Math.min(1,h);if(ad&&!p.ok){c.globalAlpha=1;S(c,rr(-w/2,-kh,w,kh+12,20),'#fff2b8',5);F(c,rr(-w/2+5,-kh+5,w-10,kh+2,16),`rgba(255,191,46,${.25+.2*sin(T*8)})`)}else kotK(c,-w/2,-kh,w,kh+12,'#fffdf6',20,4);if(tz>1.2){const fz=Math.min(1.15,w/112),yn=-26,yi=-kh+44;/* balon pesanan di atas, orangnya di tengah, nama barang di bawah */S(c,(()=>{const p=rr(-w/2+9,-kh+9,w-18,70,16);p.addPath(pg(-10,-kh+77,10,-kh+77,0,-kh+91));return p})(),ad?'#fffdf6':'#fdeef1',3);icZ_(c,p.t,0,yi,58);c.save();c.beginPath();c.rect(-w/2,-kh+84,w,kh-84+yn);c.clip();c.drawImage(wajahP(p.q,ad),-42*fz,yn+4-101*fz,84*fz,101*fz);c.restore();F(c,rr(-w/2+7,yn,w-14,30,11),ad?'#ffbf2e':'#f7dfe5');tgP(c,ad?'Jual!':BRK[p.t][0],0,yn+22,w-26,ad?24:20,'#4b2136')}else{c.drawImage(wajahP(p.q,ad),-w*.46,-96,84,101);icZ_(c,p.t,w*.2,-78,58);tgP(c,BRK[p.t][0],w*.2,-30,w*.5,19);if(ad)tgP(c,'Jual!',w*.2,-6,w*.5,22,'#c4532f')}c.restore()}
  S(c,rr(U.x-8,U.y-8,U.s*4+16,U.s*4+16,20),'#a8683a',7);for(let i=0;i<16;i++)F(c,rr(U.x+(i%4)*U.s+4,U.y+(i>>2)*U.s+4,U.s-8,U.s-8,14),'#8a5430');
  for(const a of g.G)if(a){const x=U.x+(a.x+.5)*U.s,y=U.y+(a.y+.5)*U.s,z=(U.s-10)*Math.max(.1,a.s);S(c,rr(x-z/2,y-z/2,z,z,14),BRK[a.t][1],4);icZ_(c,a.t,x,y-z*.06,z*.72);tgP(c,BRK[a.t][0],x,y+z*.44,z*.9,Math.max(12,z*.17))}}};
const icZ_=(c,t,x,y,z)=>{c.save();c.translate(x,y);barangK(c,t,z);c.restore()};
// ---------- PENATA RAK: tiga barang sama di satu rak langsung laku ----------
const RKI=['fd:klepon','fd:tomat','fd:telur','fd:doger','fd:semangka','fd:cabai','fd:bakso','fd:pisang','fd:terong','ui:tisu','fd:jamu','fd:nanas'];
GMK.rak={n:'Tiga serupa',w:82,t:{_:['Susun tiga barang yang sama di satu rak.','Ketuk barangnya, lalu ketuk rak yang kosong.']},
 mulai(){g.gb=0;g.kt=-9;this.truk()},
 truk(){const nr=12,n=Math.min(10,7+(g.lvl>>1)),J=kocok(RKI).slice(0,n);let ok=0,B=[],c=0;while(!ok&&c++<60){B=kocok([...J,...J,...J,...Array(nr*3-n*3).fill('')]);ok=1;for(let r=0;r<nr;r++)if(B[r*3]&&B[r*3]===B[r*3+1]&&B[r*3]===B[r*3+2])ok=0}g.K=B.map((k,i)=>k?{k,i,x:null,s:0}:null);g.pl=-1;g.gb++;if(g.gb>1){besar('Truk datang!');X.ting()}},
 U(){const L_=LYR(660),kl=L_.lb?4:3,br=12/kl,y0=L_.yt+(L_.lb?8:26),h=(L_.yb-y0-10)/br,w=L_.w/kl;return{L_,kl,br,y0,w,h:Math.min(h,L_.lb?170:178)}},
 rk(r,U){const y0=U.y0+Math.max(0,(U.L_.yb-U.y0-10-U.h*U.br)/2);return[U.L_.x0+(r%U.kl)*U.w,y0+(r/U.kl|0)*U.h]},
 ps(i,U){const[x,y]=this.rk(i/3|0,U);return[x+U.w*(.21+.29*(i%3)),y+U.h*.54]},
 step(dt){const U=this.U(),k=1-Math.pow(.000001,dt);for(const a of g.K)if(a){const[x,y]=this.ps(a.i,U);if(a.x===null){a.x=x;a.y=y}a.x=lerp(a.x,x,k);a.y=lerp(a.y,y,k);a.s=lerp(a.s,a.i===g.pl?1.22:1,1-Math.pow(.0005,dt))}g.pp=(g.pp||[]).filter(p=>(p.t+=dt)<.4)},
 pindah(i,r){const a=g.K[i],L_=[0,1,2].map(j=>r*3+j).filter(j=>!g.K[j]);if(!a||!L_.length)return 0;const j=L_[0];if((i/3|0)===r)return 0;g.K[i]=null;a.i=j;g.K[j]=a;g.pl=-1;X.pop();const R_=[0,1,2].map(q=>g.K[r*3+q]);if(R_.every(q=>q&&q.k===a.k)){const my=tok;jeda(.17).then(()=>{if(tok!==my||!g||g.K[r*3]!==R_[0])return;const U=this.U();for(let q=0;q<3;q++){const b=g.K[r*3+q];g.K[r*3+q]=null;g.pp.push({k:b.k,x:b.x,y:b.y,t:0})}g.bn++;const cb=T-g.kt<4.5;g.kb=cb?g.kb+1:1;g.kt=T;const[x,y]=this.rk(r,U);tulis(x+U.w/2,y+20,g.kb>1?`${g.kb} beruntun!`:'Laku!',g.kb>1?'#ffd23f':'#8ff0a0');for(let s=0;s<3;s++)nada(520+g.kb*60+s*130,.12,'triangle',.2,0,s*.06);bintang(x+U.w/2,y+U.h/2,8+g.kb*3);g.sk=(g.sk||0)+1+Math.min(3,g.kb-1)*.35;if(!g.K.some(Boolean))this.truk()})}return 1},
 kena(x,y,U){for(let r=0;r<12;r++){const[a,b]=this.rk(r,U);if(x>a&&x<a+U.w&&y>b&&y<b+U.h)return[r,r*3+clamp(Math.floor((x-a)/U.w*3),0,2)]}},
 down(x,y){const U=this.U(),q=this.kena(x,y,U);if(!q)return;const[r,i]=q;this.dr=null;if(g.pl>=0&&g.pl!==i&&(!g.K[i]||(g.pl/3|0)!==r&&[0,1,2].some(j=>!g.K[r*3+j]))){if(this.pindah(g.pl,r))return}if(g.K[i]){g.pl=g.pl===i?-1:i;X.klik();this.dr=[x,y,i]}else g.pl=-1},
 move(x,y){if(this.dr&&Math.hypot(x-this.dr[0],y-this.dr[1])>16){const a=g.K[this.dr[2]];if(a){a.x=x;a.y=y;this.sr=[x,y]}}},
 up(){if(this.dr&&this.sr&&g&&g.K){const q=this.kena(this.sr[0],this.sr[1],this.U());if(q)this.pindah(this.dr[2],q[0]);g.pl=-1}this.dr=this.sr=null},
 nilai:()=>[(g.sk||0)/17*100,`${g.bn} kelompok barang laku dari rak.`],
 draw(c,dt){const U=this.U();for(let r=0;r<12;r++){const[x,y]=this.rk(r,U),n=[0,1,2].filter(j=>g.K[r*3+j]).length,bk=g.pl>=0&&n<3&&(g.pl/3|0)!==r;S(c,rr(x+4,y+4,U.w-8,U.h-8,12),'#c98d52',5);F(c,rr(x+11,y+11,U.w-22,U.h-30,8),bk?'#fff3cf':'#7a4a2c');if(bk){c.globalAlpha=.3+.25*sin(T*7);F(c,rr(x+11,y+11,U.w-22,U.h-30,8),'#ffbf2e');c.globalAlpha=1}F(c,rr(x+6,y+U.h-20,U.w-12,12,4),'#e0a96a')}
  const z=Math.min(U.w*.38,U.h*.66),D=g.K.filter(Boolean).sort((a,b)=>(a.i===g.pl)-(b.i===g.pl));for(const a of D){if(a.x===null)continue;if(a.i===g.pl){c.globalAlpha=.6;L(c,el(a.x,a.y,z*.6,z*.6),'#fff',5);c.globalAlpha=1}icZ(c,a.k,a.x,a.y-(a.i===g.pl?6:0),z*a.s)}
  for(const p of g.pp||[]){c.globalAlpha=1-p.t/.4;icZ(c,p.k,p.x,p.y-p.t*120,z*(1+p.t*1.6));c.globalAlpha=1}}};
// ---------- PENJAGA GUDANG: gelap, cuma ada senter. Sorot tikusnya, jangan bikin kaget kucing jaga ----------
GMK.gudang={n:'Ronda malam',w:70,t:{_:['Geser senternya. Tahan cahayanya di mata merah: itu tikus.','Mata hijau itu kucing jaga. Jangan disorot lama-lama.']},
 mulai(){g.E=[];g.sp=.4;g.lx=null;g.dus=[0,0,0,0,0,0];g.rk=0},
 U(){const L_=LYR(680),y0=L_.yt+(L_.lb?6:20);return{L_,y0,h:L_.yb-y0-6,r:Math.min(L_.w*.2,104)}},
 step(dt){const U=this.U(),L_=U.L_;if(g.lx===null){g.lx=g.sx=L_.cx;g.ly=g.sy=U.y0+U.h*.5}g.sx=lerp(g.sx,g.lx,1-Math.pow(.00001,dt));g.sy=lerp(g.sy,g.ly,1-Math.pow(.00001,dt));if(!g.on)return;g.sp-=dt;const tk=g.E.filter(e=>e.j==='t').length;
  if(g.sp<0&&g.E.length<4+(g.lvl>>1)){g.sp=rnd(.7,1.5)-g.lvl*.06;const j=R()<.28&&g.E.length>1&&!g.E.some(e=>e.j==='k')?'k':'t',d=ac(0,5);g.E.push({j,x:R()<.5?L_.x0-20:L_.x1+20,y:rnd(U.y0+60,U.y0+U.h-40),d,tx:0,ty:0,w:0,s:0,t:0,mk:0,bl:rnd(1,3)})}
  for(const e of g.E){e.t+=dt;e.bl-=dt;if(e.bl<-.14)e.bl=rnd(1,3);const[dx_,dy_]=this.pd(e.d,U);if(e.j==='k'&&e.w<=0){e.tx=rnd(L_.x0+50,L_.x1-50);e.ty=rnd(U.y0+60,U.y0+U.h-40);e.w=rnd(2,4)}if(e.j==='t'&&!e.lr){e.tx=dx_+sin(e.t*2)*10;e.ty=dy_+34}e.w-=dt;const D=Math.hypot(e.tx-e.x,e.ty-e.y),v=(e.j==='k'?90:e.lr?460:150+g.lvl*9)*dt;if(D>v){e.x+=(e.tx-e.x)/D*v;e.y+=(e.ty-e.y)/D*v;e.dir=e.tx>e.x?1:-1;e.jl=1}else{e.jl=0;if(e.lr)e.hps=1;else if(e.j==='t'){e.mk+=dt;if(R()<dt*6)par({x:e.x+rnd(-14,14),y:e.y-20,vx:rnd(-60,60),vy:rnd(-120,-30),g:500,l:.5,k:'remah',c:'#d9a860',r:rnd(3,6)});if(e.mk>2.6){g.dus[e.d]=Math.min(3,g.dus[e.d]+1);e.mk=0;g.sl++;X.krauk();tulis(e.x,e.y-60,'Digigit!','#ff8fa8');e.d=ac(0,5)}}}
   const kn=Math.hypot(e.x-g.sx,e.y-14-g.sy)<U.r*.72;if(kn&&!e.lr){e.s+=dt*(e.j==='k'?.75:1);if(e.j==='t'&&R()<dt*8)nada(900+e.s*600,.03,'square',.04);if(e.s>=(e.j==='k'?.85:.5)){e.lr=1;e.tx=e.x<L_.cx?L_.x0-90:L_.x1+90;e.ty=e.y;if(e.j==='t'){g.bn++;X.pop();nada(1300,.16,'sine',.2,-500);tulis(e.x,e.y-60,pick(['Cicit!','Ketahuan!','Kabur!']),'#8ff0a0');bintang(e.x,e.y-20,7)}else{g.sl+=2;X.kalah();tulis(e.x,e.y-70,'MEONG!','#ff8fa8');const i=ac(0,5);g.dus[i]=Math.min(3,g.dus[i]+1)}}}else e.s=Math.max(0,e.s-dt*1.6)}
  g.E=g.E.filter(e=>!e.hps)},
 pd(i,U){const L_=U.L_,kl=L_.lb?3:2,br=6/kl;return[L_.x0+L_.w*((i%kl)+.5)/kl,U.y0+U.h*((i/kl|0)+.62)/br]},
 down(x,y){g.lx=x;g.ly=y-(SENTUH?46:0)},move(x,y){g.lx=x;g.ly=y-(SENTUH?46:0)},
 nilai:()=>[g.bn/24*100-g.sl*2.5,`${g.bn} tikus diusir.${g.sl?` Barang yang rusak ${g.dus.reduce((a,b)=>a+b,0)}.`:' Gudangnya utuh!'}`],
 tikus(c,e){c.save();c.translate(e.x,e.y-(e.jl?abs(sin(e.t*18))*5:0));c.scale(e.dir||1,1);L(c,P(`M-24,-8Q-46,-4 -52,-22`),'#d9a0aa',5);S(c,P('M-28,0C-32,-28 4,-34 22,-20L36,-8Q34,0 24,0Z'),'#8a8496',5);S(c,el(8,-28,8,9),'#d9a0aa',3);F(c,el(37,-8,3.6),'#e5324b');F(c,el(24,-15,3.4),INK);for(const x of[-16,14])F(c,el(x+(e.jl?sin(e.t*20)*5:0),1,7,3.4),'#d9a0aa');c.restore()},
 kucing(c,e){const p=this.kc||(this.kc=mini({d:{w:'arang',t:'kucing',e:'kucing',c:'polos',m:'bulat',wg:1},wear:{}},{}));p.x=e.x;p.y=e.y+6;p.s=.5;p.dir=e.dir||1;p.t=T;p.wk=e.jl?1:0;p.wl=T*9;p.eye=e.s>.3?'wow':'open';drawPet(c,p)},
 draw(c,dt,L_){const U=this.U();F(c,rr(cam.x-20,L_.y0-20,VW+40,VH+40),'#6b5a78');for(let i=0;i<9;i++)F(c,rr(cam.x-20,U.y0+i*U.h/8,VW+40,3),'rgba(40,24,60,.25)');
  for(let i=0;i<6;i++){const[x,y]=this.pd(i,U),w=Math.min(L_.w/(L_.lb?3:2)-26,220),k=g.dus[i];S(c,rr(x-w/2,y+30,w,14,3),'#8a5430',4);for(const s of[-1,1])S(c,rr(x+s*(w/2-10)-5,y+40,10,30,2),'#6a3f22',3);for(let j=0;j<3;j++){const u=x+(j-1)*w*.3;c.save();c.translate(u,y+30);if(j<k){c.rotate((j-1)*.3);S(c,P('M-26,0L-30,-22L-6,-16L4,-28L26,-20L22,0Z'),'#b98a4c',4);F(c,el(0,-8,8,5),'#4b2136')}else paketG(c,.95);c.restore()}}
  for(const e of g.E)e.j==='t'?this.tikus(c,e):this.kucing(c,e);
  if(g.lx===null)return;const r=U.r*(1+sin(T*23)*.008),q=new Path2D();q.rect(cam.x-30,L_.y0-30,VW+60,VH+60);q.addPath(el(g.sx,g.sy,r));c.save();c.fillStyle='rgba(18,9,36,.9)';c.fill(q,'evenodd');const G_=c.createRadialGradient(g.sx,g.sy,r*.5,g.sx,g.sy,r);G_.addColorStop(0,'rgba(255,240,180,.10)');G_.addColorStop(.75,'rgba(255,225,150,.16)');G_.addColorStop(1,'rgba(18,9,36,.9)');F(c,el(g.sx,g.sy,r+1),G_);L(c,el(g.sx,g.sy,r),'rgba(255,236,170,.4)',4);c.restore();
  for(const e of g.E){if(e.bl<0||e.lr)continue;if(Math.hypot(e.x-g.sx,e.y-14-g.sy)>r*.95){const k=e.j==='k'?['#8ff0a0',11,7.5,-54]:['#ff5a6b',6,4,-17];for(const s of[-1,1]){c.globalAlpha=.3;F(c,el(e.x+s*k[1]+(e.j==='t'?(e.dir||1)*22:0),e.y+k[3],k[2]*2.1),k[0]);c.globalAlpha=1;F(c,el(e.x+s*k[1]+(e.j==='t'?(e.dir||1)*22:0),e.y+k[3],k[2]),k[0])}}else if(e.s>0)L(c,P(arkP(e.x,e.y-20,40,Math.min(.98,e.s/(e.j==='k'?.85:.5)))),e.j==='k'?'#ff8fa8':'#8ff0a0',7)}}};
// ---------- MANAJER: satu kartu, dua pilihan, empat hal yang harus seimbang ----------
const MJR=[['ui:koin','Kas'],['ui:hati','Warga'],['ui:kerja','Pegawai'],['ui:bintang','Nama baik']];
// [siapa, omongannya, pilihan kiri, akibatnya, pilihan kanan, akibatnya] akibat = [kas, warga, pegawai, nama]
const KMJ=[
 ['kumis','Pinjam 500 buat beli ayam jago. Jaminannya ayam jago yang lama.','Tolak',[4,-12,0,2],'Kasih',[-14,14,0,-3]],
 ['sri','Kasir kita ketiduran di meja. Ngorok, lagi.','Bangunin',[4,0,-10,4],'Selimutin',[-6,4,14,-4]],
 ['ucup','Aku mau nabung! Isinya kelereng, boleh?','Terima',[-4,14,-4,2],'Koin saja',[5,-9,0,3]],
 ['rt','Brosur koperasi salah ketik. Tertulis "simpan pinjam sampai lupa".','Cetak ulang',[-15,0,-4,12],'Biarin, lucu',[2,9,3,-13]],
 ['jamin','Pegawai minta libur sehari. Alasannya: kucingnya ulang tahun.','Boleh',[-7,2,15,-3],'Nggak bisa',[7,0,-15,2]],
 ['udin','Bunga tabungan dinaikin, dong. Warung sebelah lebih tinggi.','Naikin',[-16,15,0,5],'Tetap',[8,-12,0,-2]],
 ['babeh','Ada orang nawarin investasi. Katanya sebulan jadi sepuluh kali lipat.','Usir',[0,-2,2,13],'Ikut dikit',[-20,-6,-4,-16]],
 ['guru','Anak sekolah mau kunjungan. Jumlahnya enam puluh.','Silakan',[-8,12,-8,13],'Lain kali',[4,-8,8,-8]],
 ['kumis','Ada 200 koin ketinggalan di loket. Nggak ada namanya.','Umumkan',[-2,10,2,15],'Masuk kas',[13,-8,-3,-15]],
 ['rt','AC ruang tunggu bocor. Warga bawa ember sendiri.','Servis',[-13,8,5,4],'Tambah ember',[3,-9,-3,-5]],
 ['sri','Arisan ibu-ibu mau pinjam aula. Sampai malam. Pakai orkes.','Pinjamkan',[4,14,-9,-3],'Tolak halus',[-2,-13,7,3]],
 ['jamin','Komputer lemot. Nyalainnya sambil didoain.','Beli baru',[-17,3,15,3],'Doanya dikencengin',[4,-4,-12,0]],
 ['ucup','Kenapa pintunya didorong? Tulisannya tarik.','Ganti tulisan',[-4,8,2,6],'Ganti pintunya',[-14,5,4,4]],
 ['udin','Kasbon Mang Udin lewat sebulan. Dia bawa semangka sebagai gantinya.','Terima semangka',[-9,11,9,-4],'Tagih baik-baik',[11,-10,0,4]],
 ['babeh','Lampu parkiran mati. Dua motor saling salah ambil.','Pasang lampu',[-10,12,3,7],'Tempel stiker nama',[-3,-3,0,-6]],
 ['guru','Pegawai baru pintar, tapi datangnya selalu siang.','Kasih jam siang',[-3,2,13,3],'Potong gaji',[8,0,-13,3]],
 ['rt','Wartawan kampung mau wawancara. Rambutmu belum disisir.','Sisir dulu',[-2,3,0,13],'Langsung aja',[2,6,3,-8]],
 ['kumis','Mesin hitung uang macet. Isinya kerupuk.','Servis',[-12,0,6,3],'Hitung pakai tangan',[4,-5,-12,2]],
 ['sri','Ada yang bayar cicilan pakai klepon. Enak, sih.','Terima',[-8,13,11,-5],'Koin, ya, Bu',[9,-9,-5,4]],
 ['jamin','Pegawai kompak minta kenaikan gaji. Bawa spanduk. Tulisannya rapi.','Naikin',[-17,3,18,4],'Bulan depan',[6,-2,-17,-4]],
 ['udin','Laporan keuangan selisih tiga koin.','Lembur cari',[3,0,-13,11],'Tombokin sendiri',[-4,0,7,-3]],
 ['ucup','Balonku nyangkut di papan nama koperasi.','Ambilin',[-2,13,-4,7],'Jadi hiasan',[2,3,3,-7]],
 ['babeh','Orang kampung sebelah mau gabung. Orangnya banyak, ributnya juga.','Terima',[15,-8,-10,5],'Penuh',[-7,8,8,-4]],
 ['guru','Mau bikin beasiswa anak kampung. Dananya dari kita.','Setuju',[-16,14,0,17],'Belum sanggup',[8,-11,0,-11]],
 ['rt','Kucing masuk ruang arsip. Sekarang dia yang ngatur.','Angkat jadi pegawai',[-4,9,13,-3],'Pindahin',[2,-7,-6,5]],
 ['kumis','Kopi pegawai habis tiap jam sepuluh pagi.','Tambah kopi',[-8,0,14,0],'Teh saja',[4,0,-9,0]],
 ['jamin','Kunci brankas hilang. Eh, ada di kantong saya.','Bikin duplikat',[-7,0,3,8],'Kasih gantungan besar',[-3,3,4,-3]],
 ['sri','Antreannya panjang. Ada yang sudah buka tikar.','Tambah loket',[-14,15,-6,6],'Bagi teh gratis',[-6,8,-3,3]],
 ['udin','Kalender koperasi mau dicetak. Modelnya siapa?','Pemandangan',[-7,2,0,8],'Pegawai kita',[-7,8,13,-2]],
 ['babeh','Katanya koperasi kita angker. Gara-gara lampu kedip.','Ganti lampu',[-7,7,4,6],'Bikin wisata malam',[13,-4,-9,-9]]];
GMK.manajer={n:'Keputusan',w:999,t:{_:['Geser kartunya ke kiri atau ke kanan.','Jaga keempatnya. Jangan sampai habis, jangan sampai kepenuhan.']},
 mulai(){g.M=[50,50,50,50];g.D=kocok(KMJ);g.no=0;g.kr=0;g.N=15;g.dx=0;g.vx=0;g.ar=1;g.MV=[50,50,50,50]},
 tata(){},K(){return g.D[g.no%g.D.length]},
 pilih(a){if(g.lp||g.ar>.1)return;const E_=this.K()[a<0?3:5];g.lp=.01;g.ls=a;X.basah();E_.forEach((v,i)=>{g.M[i]=clamp(g.M[i]+Math.round(v*(1.5+g.lvl*.07)),0,100);if(v){const[x,y]=this.mp(i);tulis(x,y+66,(v>0?'+':'−')+abs(v),v>0?'#8ff0a0':'#ff8fa8')}});const j=g.M.findIndex(m=>m<=0||m>=100);if(j>=0){g.kr++;const hb=g.M[j]<=0;jeda(.35).then(()=>{if(!g||g.m!==this)return;besar(hb?['Kas kosong!','Warga demo!','Pegawai mogok!','Nama tercoreng!'][j]:['Kasnya dicurigai!','Warga keenakan!','Pegawai kemalasan!','Kepedean!'][j],'#ff8fa8');X.kalah();g.M[j]=50})}else{g.bn++;nada(520+g.bn*22,.12,'triangle',.24,120)}},
 step(dt){g.ar=Math.max(0,g.ar-dt*3.6);for(let i=0;i<4;i++)g.MV[i]=lerp(g.MV[i],g.M[i],1-Math.pow(.004,dt));if(g.lp){g.lp+=dt;g.dx+=g.ls*dt*2600;if(g.lp>.34){g.lp=0;g.dx=0;g.no++;g.ar=1;if(g.no>=g.N)ADEGAN.karir.usai()}}else if(!this.d)g.dx=lerp(g.dx,0,1-Math.pow(.0005,dt))},
 mp(i){const L_=LYR(560);return[L_.x0+L_.w*(i+.5)/4,L_.yt+22]},
 down(x,y){if(g.lp)return;this.d=[x,g.dx]},move(x){if(this.d&&!g.lp){g.dx=this.d[1]+x-this.d[0];g.gs=1}},up(){if(!this.d||!g||!g.on)return this.d=null;const v=g.dx;this.d=null;if(abs(v)>70)this.pilih(Math.sign(v))},
 tombol(k){if(k==='ArrowLeft'||k==='ArrowRight'){g.dx=k==='ArrowLeft'?-60:60;this.pilih(k==='ArrowLeft'?-1:1);return 1}},
 angka:()=>Math.min(g.N,g.no+1)+'/'+g.N,nilai:()=>[g.no?Math.max(0,(g.no-g.kr*4)/g.N*92+Math.max(0,8-Math.max(...g.M.map(m=>abs(m-50)))/6)):0,g.kr?`Kantornya krisis ${g.kr} kali, tapi masih berdiri.`:`${g.no} keputusan tanpa satu pun krisis.`],
 draw(c,dt){const L_=LYR(560),K=this.K(),a=g.dx/130,E_=abs(g.dx)>26&&!g.lp?K[g.dx<0?3:5]:null;
  for(let i=0;i<4;i++){const[x,y]=this.mp(i),w=L_.w/4-12,v=g.MV[i],bh=v<20||v>80;kotK(c,x-w/2,y,w,86,bh?'#ffd9dd':'#fffdf6',16,4);icZ(c,MJR[i][0],x,y+26,38);tgP(c,MJR[i][1],x,y+59,w-10,16,'#8a5f70');F(c,rr(x-w/2+9,y+67,w-18,11,6),'#f1e2e6');F(c,rr(x-w/2+9,y+67,Math.max(9,(w-18)*v/100),11,6),bh?'#e5324b':'#4c9a5b');if(E_&&E_[i])F(c,el(x+w/2-10,y+10,abs(E_[i])>10?7:4.5),'#ffbf2e')}
  const y0=L_.yt+128,h=Math.min(L_.yb-y0-70,L_.lb?330:520),w=Math.min(L_.w*.86,h*.84,400),cy=y0+h/2;c.save();c.translate(L_.cx,cy+20);c.rotate(-.05);kotK(c,-w/2,-h/2,w,h,'#e9d9c4',26,6);c.rotate(.09);kotK(c,-w/2,-h/2,w,h,'#f3e6d3',26,6);c.restore();
  c.save();c.translate(L_.cx+g.dx,cy+abs(a)*14);c.rotate(clamp(a*.12,-.5,.5));const f=1-g.ar;c.scale(Math.max(.02,f<.5?1:f),1);kotK(c,-w/2,-h/2,w,h,'#fffdf6',26,8);const fh=h*.46;c.save();c.clip(rr(-w/2+12,-h/2+12,w-24,fh,18));F(c,rr(-w/2,-h/2,w,fh+20),{kumis:'#cfe6d8',sri:'#ffd3db',ucup:'#cfe4f5',rt:'#e3d5f7',jamin:'#d5ead9',udin:'#ffe3a8',babeh:'#f3dfb8',guru:'#e6f0d0'}[K[0]]||'#ffe3a8');const p=DIAM['mj'+K[0]]||(DIAM['mj'+K[0]]=npc(K[0],{}));p.t=T;p.x=0;p.y=-h/2+12+fh+34;p.s=fh/190;p.dir=1;p.eye=a<-.5?'marah':a>.5?'happy':'open';p.mo=.15+.15*sin(T*9);drawPet(c,p);c.restore();
  tgn(c,NPCD[K[0]].n,0,-h/2+fh+44,26,'#7f61c4',{tb:0});const z=Math.min(24,w/15.5),B_=barisT(c,K[1],w-44,z);B_.forEach((t,i)=>tgn(c,t,0,-h/2+fh+44+z*1.6+i*z*1.32,z,'#4b2136',{tb:0,f:800}));
  if(abs(g.dx)>14){const s=g.dx<0?-1:1;c.save();c.globalAlpha=Math.min(1,abs(g.dx)/70);c.translate(-s*w*.02,-h/2+44);c.rotate(-s*.08);const t=K[s<0?2:4];c.font='400 30px "Cherry Bomb One",sans-serif';const tw=Math.min(w-30,c.measureText(t).width+34);S(c,rr(-tw/2,-26,tw,50,14),s<0?'#ff8fa8':'#8fd07e',5);tgP(c,t,0,10,tw-22,30);c.restore()}c.restore();
  if(!g.lp&&g.on)for(const s of[-1,1]){const y=L_.yb-34,x=L_.cx+s*L_.w*.25,on=s*g.dx>20;S(c,rr(x-L_.w*.235,y-31,L_.w*.47,46,19),on?s<0?'#ff8fa8':'#8fd07e':'#fffdf6',5);tgP(c,s<0?'‹ '+K[2]:K[4]+' ›',x,y,L_.w*.42,25,'#4b2136')}}};
JNJ.tisu[2]=['Juragan kios','kios'];JNJ.sol[3]=['Dokter sepatu','doksep'];JNJ.kasir[1]=['Penata rak','rak'];JNJ.kasir[2]=['Penjaga gudang','gudang'];JNJ.kantor[3]=['Manajer','manajer'];JNJ.kurir[1]=['Tukang sortir','sortir'];
