// ===================================================================
// MENGGALI: mulai dari injak-injak, lama-lama pakai alat yang makin nekat.
// Alat menentukan seberapa dalam dan seberapa langka temuannya, sama seperti joran di empang.
// ===================================================================
Object.assign(TNG,{gali:7});Object.assign(JAM,{gali:.4});
const TPG={h:{n:'Halaman',lv:1,ic:'ui:halaman',o:0,j:0,t:'Barang rumah yang dulu hilang entah ke mana.',w:['#8fd16f','#a56a3f','#8f5834','#74452b','#5b3527']},
 s:{n:'Pinggir sungai',lv:4,ic:'tm:bebekkaret',o:4,j:.4,t:'Barang hanyut dari hulu. Tanahnya becek.',w:['#a8c46a','#b08a5a','#94714a','#76593f','#5a4538']},
 p:{n:'Bekas pabrik gula',lv:8,ic:'tm:lori',o:8,j:.6,t:'Peninggalan zaman kakek buyut. Banyak karatnya.',w:['#8fb85f','#9a5f44','#7f4c3a','#653b32','#4c2c2a']},
 t:{n:'Situs tua',lv:12,ic:'tm:arcaayam',o:14,j:.8,t:'Di atas bukit, sepi, dan semua isinya kuno.',w:['#7faa5a','#86705a','#6f5c4e','#574843','#413638']}};
/* kk kuat sekali ayun, ay jumlah ayunan, mx paling langka yang sanggup, tp tempat, lb sel ikut kena [kolom, baris, bagian kekuatan] */
const ALG={
 injak:{n:'Injak-injak',l:1,p:0,lv:1,kk:1,ay:12,mx:1,tp:'h',lb:[],bo:[1,0,0,0],t:'Modal kaki. Tanahnya sampai minta ampun.',g:c=>{c.save();c.rotate(-.12);S(c,P('M-22,18C-34,6 -30,-14 -12,-16C4,-20 26,-14 28,4C30,22 18,34 0,34C-10,34 -16,26 -22,18Z'),'#ff9fb6',6);S(c,el(2,14,14,11),'#ffd2dd',3);for(const[x,y]of[[-22,-20],[-6,-30],[12,-30],[27,-18]])S(c,el(x,y,7.4,8.6),'#ff9fb6',4);c.restore();for(const[x,y]of[[-38,36],[36,38]])F(c,el(x,y,6,4),'#a56a3f')}},
 sendok:{n:'Sendok nasi',l:1,p:60,lv:2,kk:1,ay:15,mx:2,tp:'h',lb:[],bo:[1,.8,0,0],t:'Pinjam dapur, jangan bilang siapa-siapa.',g:c=>{c.save();c.rotate(.7);S(c,rr(-5,-2,10,48,5),'#c98f4a',4.4);S(c,P('M0,-46C18,-46 22,-26 18,-12C14,2 6,4 0,4C-6,4 -14,2 -18,-12C-22,-26 -18,-46 0,-46Z'),'#e0ab62',5.4);L(c,P('M-7,-34Q-10,-20 -6,-8'),'#f5d09a',4);c.restore()}},
 sekop:{n:'Sekop kebun',l:2,p:260,lv:4,kk:2,ay:14,mx:2,tp:'hs',lb:[],bo:[1,1.4,0,0],t:'Akhirnya pakai alat yang bener.',g:c=>{c.save();c.rotate(.7);S(c,rr(-4.6,-34,9,44,3),'#c98f4a',4);L(c,P('M-13,-44H13M0,-44V-32'),INK,11);L(c,P('M-13,-44H13M0,-44V-32'),'#e5574b',6.4);S(c,P('M-17,6H17V22C17,36 8,44 0,50C-8,44 -17,36 -17,22Z'),'#aeb8c6',5.4);L(c,P('M0,10V36'),'#7f8a9c',3);c.restore()}},
 pacul:{n:'Pacul',l:2,p:900,lv:7,kk:2,ay:14,mx:3,tp:'hsp',lb:[[1,0,.5]],bo:[.9,1.4,1.6,0],t:'Warisan sawah. Tanah sebelahnya ikut nyerah.',g:c=>{c.save();c.rotate(.55);S(c,rr(-5,-40,10,88,4),'#a8743a',4.6);S(c,P('M-8,-46H10V-28C-4,-26 -20,-18 -36,-4L-42,-14C-34,-32 -22,-42 -8,-46Z'),'#9aa6b8',5.6);L(c,P('M-36,-6L-41,-14'),'#e8eef5',4);c.restore()}},
 ayam:{n:'Ayam cakar',l:3,p:2600,lv:10,kk:3,ay:12,mx:3,tp:'hspt',lb:[[1,0,.67],[-1,0,.67]],bo:[.7,1.4,2.6,0],t:'Ayam Pak Kumis yang sudah dilatih. Upahnya beras.',g:c=>{c.save();c.translate(0,42);c.scale(1.02,1.02);drawAyam(c,{x:0,y:0,z:0,dir:-1,t:.2,run:0,s:.95});c.restore()}},
 bor:{n:'Bor odong-odong',l:3,p:7200,lv:14,kk:4,ay:12,mx:4,tp:'hspt',lb:[[0,1,.75],[0,2,.5]],bo:[.6,1.3,3,3.4],t:'Mesinnya dari odong-odong. Lagunya ikut muter.',g:c=>{S(c,rr(-30,-44,60,34,9),'#ffc84a',6);F(c,rr(-30,-30,60,8),'#e5574b');for(const x of[-14,14])S(c,el(x,-36,5),'#fff',2.4);L(c,P('M-34,-22H-46M34,-22H46'),INK,9);S(c,rr(-8,-10,16,14,3),'#8a94a4',4);S(c,P('M-17,4H17L10,18L6,32L0,48L-6,32L-10,18Z'),'#c3ccd6',5);L(c,P('M-14,12L13,8M-9,24L10,19M-5,36L6,31'),'#7f8a9c',3.4)}},
 eks:{n:'Ekskavator Pak RW',l:4,p:19000,lv:18,kk:6,ay:12,mx:4,tp:'hspt',lb:[[1,0,1],[0,1,.8],[1,1,.8]],bo:[.4,1,3.2,5],t:'Disewa buat selokan, dipakai buat cari harta. Pak RW belum tahu.',g:c=>{S(c,rr(-40,20,54,18,9),'#5a5464',5);for(const x of[-28,-13,2])F(c,el(x,29,5),'#8a94a4');S(c,rr(-36,-18,42,38,6),'#ffb52e',6);S(c,rr(-28,-12,20,18,3),'#bfe6f7',3);const p=P('M4,8L20,-34L40,-14');L(c,p,INK,14);L(c,p,'#ffb52e',8);S(c,P('M28,-16L48,-14L46,8Q32,14 26,2Z'),'#8a94a4',5);L(c,P('M28,6l-3,7M36,10v7M44,8l3,6'),INK,3.4)}}};
const gltBaru=()=>({a:'injak',pn:['injak'],n:0});
function bersihGlt(s,bl){const o=gltBaru();if(!s||typeof s!=='object')return o;const ad=k=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(ALG,k);o.pn=[...new Set(['injak',...(Array.isArray(s.pn)?s.pn:[]).filter(ad)])];o.a=o.pn.includes(s.a)?s.a:'injak';o.n=bl(s.n,0,0,1e6);return o}
for(const k in ALG)UI['alg_'+k]=ALG[k].g;
const alatG=()=>ALG[S_.glt.a]||ALG.injak;
const sisaG=()=>Math.floor((S_.gali||0)/2);// dulu 8 cangkulan sehari, sekarang 4 kali jalan
const isiTp=t=>Object.keys(TEMUAN).filter(k=>TMT[k]===t);
// koki dan ban nyangkut di empang; yang belum punya sedikit lebih gampang keluar
function undiT(t,mx){const A_=alatG(),L_=isiTp(t).filter(k=>TML[k]<=(mx||A_.mx)&&TML[k]<=A_.mx);return undiL(L_,k=>{const l=TML[k];return BOBOT[l]*A_.bo[l-1]*(S_.album[k]?1:1.3)*(l>2&&jago('jelajah',9)?1.6:1)})}
let TGL='h';
const HPL=[1,1,2,2,3,3,4,4];
// ---------- adegan ----------
ADEGAN.gali={w:1000,fokus:()=>500,balik:()=>pergi('yard'),
 masuk(o){TGL=TPG[o]?o:'h';siapkan({x:500,y:500,s:1});$('#back span').textContent='Selesai';me.wear=S_.wear;const A_=alatG(),tg=VW/VH<1.05,K=tg?7:12,B=tg?8:5;S_.gali=Math.max(0,S_.gali-2);S_.glt.n++;
  g={on:0,K,B,A:A_,C:[],ay:A_.ay+(jago('jelajah',6)?3:0),dpt:[],baru:0,t:0,kr:K>>1,br:-1,px:null,py:null,f:0,k:null,pm:null,koin:0,sy:0};g.a0=g.ay;
  for(let r=0;r<B;r++)for(let k=0;k<K;k++){const h=HPL[Math.min(7,Math.round(r/(B-1)*7))];g.C.push({r,k,mx:h,hp:h,t:0,i:null,o:0,s:R(),g:0})}
  const kosong=(a,b)=>g.C.filter(c=>!c.i&&!c.t&&c.r>=a&&c.r<=b),tr=(a,b,i)=>{const L_=kosong(Math.round(a*(B-1)),Math.round(b*(B-1)));if(L_.length)pick(L_).i=i};
  const nT=A_.l+1+(R()<.4?1:0),pk=new Set();for(let i=0;i<nT;i++){let k=undiT(TGL),u=0;while(pk.has(k)&&u++<6)k=undiT(TGL);pk.add(k);const l=TML[k],m=A_.l<2?.45:1;tr([0,.14,.28,.55,.72][l]*m,[0,.5,.75,.95,1][l]*m,{j:'tm',k})}
  const kn=A_.l;for(let i=0;i<3;i++)tr(0,.9,{j:'koin',n:ac(1,3)+kn+(i===2?kn*2:0)});for(let i=0;i<2;i++)tr(0,.6,{j:'um',k:'cacing',n:ac(2,3)});if(WEBB())tr(.2,.9,{j:'bh',k:pick(['kayu','bata']),n:ac(1,2)+(kn>>1)});if(R()<.35)tr(0,.7,{j:'fd',k:pick(['tomat','cilok','singkong'].filter(k=>FOOD[k]))});
  for(let i=0;i<K*B/9;i++){const L_=kosong(1,B-1);if(L_.length){const c=pick(L_);c.t=1;c.mx=c.hp=c.mx+3}}
  if(R()<.6){const L_=kosong(2,B-1);if(L_.length)pick(L_).t=2}
  g.on=1;if(S_.glt.n<3)g.tj=7},
 keluar(){g=null;mode=null;me.s=1;me.rot=0;me.arm=0;me.z=0},
 U(){const L_=LYR(g.K>8?1000:560),yb=L_.y0+VH-14/SC,s=Math.min((L_.w-8)/g.K,(yb-L_.y0-(148+SAT)/SC)/g.B);return{L_,s,x:L_.cx-s*g.K/2,y:yb-s*g.B}},
 sel(r,k){return r<0||k<0||r>=g.B||k>=g.K?null:g.C[r*g.K+k]},
 buka(r,k){return r<0||!!(this.sel(r,k)||{}).o},
 raih(c){return c.r===0||this.buka(c.r-1,c.k)||this.buka(c.r,c.k-1)&&c.k>0||this.buka(c.r,c.k+1)&&c.k<g.K-1||c.r<g.B-1&&this.buka(c.r+1,c.k)},
 // berdiri di mana waktu memukul sel ini
 pijak(c){if(this.buka(c.r-1,c.k))return[c.r-1,c.k];for(const d of[-1,1])if(this.sel(c.r,c.k+d)&&this.buka(c.r,c.k+d))return[c.r,c.k+d];return[c.r+1,c.k]},
 step(dt){if(!g)return;g.t+=dt;const U=this.U(),x=U.x+(g.kr+.5)*U.s,y=U.y+(g.br+1)*U.s-3,z=U.s/215;if(g.px===null){g.px=x;g.py=y}g.px=lerp(g.px,x,1-Math.pow(.0000001,dt));g.py=lerp(g.py,y,1-Math.pow(.0000001,dt));me.x=g.px;me.y=g.py;me.s=z;g.f=Math.max(0,g.f-dt);if(g.tj)g.tj=Math.max(0,g.tj-dt);if(g.pm&&(g.pm.t-=dt)<=0)g.pm=null;for(const c of g.C)c.g=Math.max(0,c.g-dt);
  if(g.on&&g.ay<=0&&!g.pm&&g.f<=0){g.on=0;jeda(.7).then(()=>sceneName==='gali'&&g&&this.usai())}},
 down(x,y){if(!g||!g.on||g.f>0)return 1;const U=this.U(),k=Math.floor((x-U.x)/U.s),r=Math.floor((y-U.y)/U.s),c=this.sel(r,k);if(!c||c.o)return 1;g.tj=0;if(!this.raih(c)){c.g=.25;X.klik();if(!g.tl||T-g.tl>2){g.tl=T;tulis(x,y-20,'Dari pinggir lubang dulu','#fff8ee')}return 1}if(g.ay<=0)return 1;this.pukul(c);return 1},
 pukul(c){const A_=g.A,[br,kr]=this.pijak(c),U=this.U();g.br=br;g.kr=kr;g.ay--;g.f=S_.glt.a==='bor'?.2:.17;g.k=c;me.dir=c.k>kr?1:c.k<kr?-1:me.dir||1;me.sv+=3;me.eye='kencang';me.et=.3;X.gali();if(A.sfx&&navigator.vibrate)navigator.vibrate(9);
  const d=c.k<kr?-1:1;this.kena(c,A_.kk);for(const[a,b,m]of A_.lb){const q=this.sel(c.r+b,c.k+(A_.lb.length===2&&!b?a:a*d));if(q&&!q.o)this.kena(q,A_.kk*m)}
  naik('bersih',-.5)},
 kena(c,k){const U=this.U(),x=U.x+(c.k+.5)*U.s,y=U.y+(c.r+.5)*U.s,W_=TPG[TGL].w;c.hp-=k;c.g=.2;for(let i=0;i<(c.hp<=0?8:4);i++)par({x:x+rnd(-14,14),y,vx:rnd(-150,150),vy:rnd(-260,-60),g:900,l:.6,k:'remah',c:c.t===1?'#9aa2b2':pick([W_[1],W_[2],W_[3]]),r:rnd(4,9)});if(c.hp>.01)return;c.o=1;
  if(c.t===2){g.ay=Math.max(0,g.ay-2);X.jatuh();tulis(x,y,'Sarang semut! -2','#ffb0a0');me.sv-=6;return}
  if(!c.i)return;const i=c.i;c.i=null;c.dp=i;emit('gali');
  if(i.j==='tm')return void this.temu(i.k,x,y);
  if(i.j==='koin'){const n=Math.round(i.n*(1+ahli('jelajah')*.04));g.koin+=n;koin(n,x,y);X.koin();return}
  X.pop();if(i.j==='um'){tambahU(i.k,i.n);emit('cacing',i.n);tulis(x,y-10,`+${i.n} cacing`,'#ffd0d6')}else if(i.j==='bh'){S_.bahan[i.k]+=i.n;tulis(x,y-10,`+${i.n} ${i.k}`)}else{S_.food[i.k]=(S_.food[i.k]||0)+1;tulis(x,y-10,FOOD[i.k].n+'?!')}},
 temu(k,x,y){const b=!S_.album[k],l=TML[k];S_.album[k]=(S_.album[k]||0)+1;g.dpt.push(k);const n=[0,2,6,15,45][l];if(!b){koin(n,x,y);g.koin+=n}else g.baru++;g.pm={k,b,n,t:b?1.7:1.05,t0:b?1.7:1.05,x,y};X.menang();if(l>2)X.naik();bintang(x,y,8+l*6);me.eye='wow';me.et=1.4;if(b)koleksiBaru('tmu',TEMUAN[k][0]);emit('album');ahliX('jelajah',2+l*2);simpan()},
 // bintang petunjuk: 2 = persis di sebelah, 1 = selang satu petak
 dekat(c){let d=9;for(const q of g.C)if(q.i&&q.i.j==='tm'&&!q.o)d=Math.min(d,Math.max(abs(q.r-c.r),abs(q.k-c.k)));return d<2?2:d<3?1:0},
 usai(){if(!g||g.fin)return;g.fin=1;g.on=0;const sr=seru(6+g.baru*3),L_=g.dpt,kn_=g.koin,br_=g.baru,sis=g.C.filter(c=>c.i&&c.i.j==='tm').length;xp(2+L_.length);ahliX('jelajah',2);simpan();const lagi=sisaG()>0;
  tutup.f=()=>pergi('yard');lembar(L_.length?'Hasil galian':'Capek duluan',null,()=>`<div class="hasil"><div class="aksi">${L_.length?L_.map(k=>ic('tm:'+k,'width:72px;height:72px')).join(''):ic('ui:alg_'+S_.glt.a)}</div><p>${L_.length?`${L_.length} barang${br_?`, ${br_} di antaranya baru`:''}. Yang dobel langsung ditukar koin.`:'Tanahnya menang hari ini.'}</p>${sis?`<p><b>Masih ada ${sis} yang kelewat di bawah sana.</b></p>`:'<p><b>Bersih, nggak ada yang kelewat!</b></p>'}${kn_?`<p>Koin yang ikut kegali: <b>${kn_}</b></p>`:''}<div class="aksi"><button class="kue" data-a="glt|pilih">Ganti tempat</button><button class="kue utama" data-a="glt|lagi" ${lagi?'':'disabled'}>${lagi?`Gali lagi (${sisaG()})`:'Besok lagi'}</button></div></div>`)},
 draw(c,dt){if(!g)return;const U=this.U(),{L_,s}=U,W_=TPG[TGL].w,yt=U.y,yb=L_.y0+VH+20;
  // langit dan latar tempat
  F(c,rr(cam.x-20,L_.y0-20,VW+40,yt-L_.y0+30),G(c,0,L_.y0,0,yt,'#8fd3f5','#e6f6fb'));for(let i=0;i<4;i++){const x=cam.x+((i*330+g.t*6)%(VW+300))-150,y=L_.y0+VH*(.05+.03*(i%3))+40;for(const[a,b,r]of[[-26,4,20],[0,-6,27],[28,4,19]])F(c,el(x+a,y+b,r,r*.72),'rgba(255,255,255,.75)')}
  this.latar(c,U);
  // lapisan tanah
  for(let r=0;r<g.B;r++){const u=r/(g.B-1),i=1+Math.min(3,Math.floor(u*3.99));F(c,rr(cam.x-20,yt+r*s,VW+40,s+(r===g.B-1?yb-yt-r*s:1.5),0),W_[i])}
  // gelombang batas lapisan
  let ak=0;for(let r=1;r<g.B;r++){const i=1+Math.min(3,Math.floor(r/(g.B-1)*3.99)),j=1+Math.min(3,Math.floor((r-1)/(g.B-1)*3.99));if(i!==j){const q=[`M${cam.x-20},${yt+r*s+8}`];for(let x=cam.x-20;x<cam.x+VW+40;x+=34)q.push(`Q${(x+17).toFixed(0)},${(yt+r*s-9).toFixed(1)} ${(x+34).toFixed(0)},${(yt+r*s+1).toFixed(1)}`);q.push('V'+(yt+r*s+9).toFixed(1)+'H'+(cam.x-20)+'Z');F(c,P(q.join('')),W_[i]);ak++}}
  for(let i=0;i<46;i++){const x=cam.x+(i*83.7)%VW,y=yt+16+(i*57.3)%(yb-yt-24);F(c,el(x,y,3+i%3*1.6,2.4+i%2),i%3?'rgba(255,235,205,.13)':'rgba(30,12,20,.16)')}
  // rumput
  F(c,rr(cam.x-20,yt-9,VW+40,17,6),W_[0]);for(let x=cam.x-10;x<cam.x+VW+10;x+=17)F(c,P(`M${x|0},${(yt+6)|0}q5,${10+(x|0)%5} 10,0Z`),W_[0]);for(let i=0;i<14;i++){const x=cam.x+(i*131)%VW;L(c,P(`M${x|0},${(yt-7)|0}q-2,-9 -7,-12M${x|0},${(yt-7)|0}q2,-10 6,-13`),dk(W_[0],.14),3)}
  // sel
  for(const q of g.C){const x=U.x+q.k*s,y=yt+q.r*s,gy=q.g>0?sin(T*70)*2.4:0;if(q.o){F(c,rr(x-1,y-1,s+2,s+2,s*.16),'#2f1a1c');F(c,rr(x+3,y+5,s-6,s-7,s*.18),'rgba(255,220,190,.06)');continue}
   const rh=g.on&&this.raih(q);if(q.t===1){S(c,P(`M${(x+s*.12+gy).toFixed(1)},${(y+s*.62).toFixed(1)}Q${(x+s*.08+gy).toFixed(1)},${(y+s*.2).toFixed(1)} ${(x+s*.42+gy).toFixed(1)},${(y+s*.14).toFixed(1)}Q${(x+s*.86+gy).toFixed(1)},${(y+s*.08).toFixed(1)} ${(x+s*.9+gy).toFixed(1)},${(y+s*.52).toFixed(1)}Q${(x+s*.86+gy).toFixed(1)},${(y+s*.9).toFixed(1)} ${(x+s*.5+gy).toFixed(1)},${(y+s*.88).toFixed(1)}Q${(x+s*.18+gy).toFixed(1)},${(y+s*.9).toFixed(1)} ${(x+s*.12+gy).toFixed(1)},${(y+s*.62).toFixed(1)}Z`),'#8f97a8',4)}
   else if(rh||q.g>0){F(c,rr(x+3+gy,y+3,s-6,s-6,s*.17),'rgba(255,232,200,.17)');L(c,rr(x+4+gy,y+4,s-8,s-8,s*.16),'rgba(255,240,215,.34)',2)}
   const u=1-q.hp/q.mx;if(u>.05){L(c,P(`M${(x+s*.5).toFixed(1)},${(y+s*.12).toFixed(1)}l${(s*-.12).toFixed(1)},${(s*.24).toFixed(1)}l${(s*.2).toFixed(1)},${(s*.16).toFixed(1)}l${(s*-.1).toFixed(1)},${(s*.3).toFixed(1)}`+(u>.45?`M${(x+s*.46).toFixed(1)},${(y+s*.4).toFixed(1)}l${(s*-.28).toFixed(1)},${(s*.1).toFixed(1)}M${(x+s*.6).toFixed(1)},${(y+s*.54).toFixed(1)}l${(s*.26).toFixed(1)},${(s*-.12).toFixed(1)}`:'')),'rgba(34,14,20,.62)',3.4)}}
  // petunjuk bintang di lubang kosong
  if(!g.fin)for(const q of g.C)if(q.o&&!q.dp&&!(q.r===g.br&&q.k===g.kr)){const n=q.t===2?0:this.dekat(q),x=U.x+(q.k+.5)*s,y=yt+(q.r+.5)*s;if(q.t===2){c.save();c.translate(x,y);c.scale(s/120,s/120);SRG.rangrang[4](c,T);c.restore()}else if(n===2){F(c,bintang5(s*(.24+.03*sin(T*6+q.k)),x,y),'#ffd23f')}else if(n===1){F(c,bintang5(s*.13,x,y),'rgba(255,232,170,.6)')}}
  // yang kelewat kelihatan waktu sudah selesai
  if(g.fin)for(const q of g.C)if(q.i&&q.i.j==='tm'){const x=U.x+(q.k+.5)*s,y=yt+(q.r+.5)*s;F(c,el(x,y,s*.46),'rgba(255,248,238,.3)');icZ(c,'~tm:'+q.i.k,x,y,s*.8)}
  // piaraan dan alatnya
  const a=g.f>0?sin((1-g.f/.17)*PI):0,z=s/100,q=g.k,ky=S_.glt.a,bw=q&&q.r>g.br&&q.k===g.kr;if(ky==='injak')me.z=a*s*.42/me.s*.6;me.arm=a*.8;
  if(ky==='bor'||ky==='eks'){c.save();c.translate(me.x+(bw||!q?0:me.dir*s*.34),me.y+(bw?s*.16:-s*.34)+(a?sin(T*90)*2:0));if(!bw&&q&&ky==='bor')c.rotate(-me.dir*PI/2);if(ky==='eks'&&me.dir<0)c.scale(-1,1);c.scale(z*.8,z*.8);if(!bw||ky==='eks')ALG[ky].g(c);c.restore()}
  drawPet(c,me);
  if(ky==='ayam'){const n=q?q.k-g.kr:0;drawAyam(c,{x:me.x+(n?n*s*.3:s*.34),y:me.y,z:a*14,dir:n<0?-1:1,t:T*(a?4:.6),run:a>0?1:0,s:z*.62})}
  else if(ky==='bor'&&bw){c.save();c.translate(me.x+(a?sin(T*90)*2:0),me.y+s*.1);c.scale(z*.72,z*.72);ALG.bor.g(c);c.restore()}
  else if(ky!=='injak'&&ky!=='bor'&&ky!=='eks'){c.save();c.translate(me.x+me.dir*s*.3,me.y-s*.44);c.scale(me.dir,1);c.rotate(-.5+a*1.7);c.translate(s*.12,-s*.1);c.scale(z*.62,z*.62);c.rotate(ky==='pacul'?0:PI);ALG[ky].g(c);c.restore()}
  partikel(c,dt);
  // papan atas: sisa ayunan dan yang sudah didapat
  const h=(74+SAT)/SC,bx=L_.cx-L_.w/2+(g.K>8?170:0),by=L_.y0+h;const w=g.K>8?300:L_.w-8,y0=g.K>8?L_.y0+(16+SAT)/SC:by;kotK(c,bx+4,y0,w,46,'#fff8ee',18,5);icZ(c,'ui:alg_'+ky,bx+32,y0+23,40);const lw=w-130;F(c,rr(bx+58,y0+15,lw,16,8),'#f3dbe0');F(c,rr(bx+58,y0+15,Math.max(14,lw*g.ay/g.a0),16,8),g.ay<5?'#e5324b':'#ffbf2e');tgn(c,String(g.ay),bx+w-34,y0+33,27,'#4b2136',{tb:0});
  if(g.dpt.length&&!g.fin)g.dpt.slice(-6).forEach((k,i)=>icZ(c,'tm:'+k,(g.K>8?bx+w+34:bx+w-22-g.dpt.slice(-6).length*36+36)+i*36,g.K>8?y0+23:y0-24,34));
  if(g.tj>0&&g.on){const t='Ketuk tanahnya. Bintang besar artinya ada barang persis di sebelahnya.',B_=barisT(c,t,L_.w-70,21),y=yt+s*2.2;kotK(c,L_.cx-(L_.w-34)/2,y,L_.w-34,B_.length*28+24,'#fffdf6',20,6);B_.forEach((b,i)=>tgn(c,b,L_.cx,y+32+i*28,21,'#4b2136',{tb:0}))}
  if(g.pm){const m=g.pm,u=1-m.t/m.t0,e=Math.min(1,u*5),x=lerp(m.x,L_.cx,e),y=lerp(m.y,L_.y0+VH*.42,e),zz=lerp(.5,1,e)*(m.t<.2?m.t*5:1),l=TML[m.k];c.save();c.translate(x,y);c.scale(zz,zz);c.save();c.rotate(T*.5);for(let i=0;i<10;i++){c.rotate(TAU/10);F(c,P('M0,0L-18,-150L18,-150Z'),i%2?'rgba(255,240,180,.55)':'rgba(255,255,255,.35)')}c.restore();S(c,el(0,0,74),'#fff8ee',7);icZ(c,'tm:'+m.k,0,0,112);tgn(c,TEMUAN[m.k][0],0,-92,30,m.b?'#ffd23f':'#fff8ee');kotK(c,-66,84,132,34,LANGKA[l][1],14,4);tgn(c,m.b?'Baru!':`+${m.n} koin`,0,108,21,'#fff8ee',{tb:0});c.restore()}},
 latar(c,U){const L_=U.L_,y=U.y;if(TGL==='h'){for(let i=0;i<VW/30+2;i++)S(c,rr(cam.x-10+i*30,y-62,22,60,5),i%2?'#c99a5e':'#d8aa6c',3);F(c,rr(cam.x-20,y-46,VW+40,7),'#a8743a')}
  else if(TGL==='s'){F(c,rr(cam.x-20,y-40,VW+40,40),'#5fb6d9');for(let i=0;i<8;i++)L(c,P(`M${(cam.x+(i*97+T*22)%VW)|0},${(y-30+i%3*9)|0}q12,-6 24,0`),'rgba(255,255,255,.6)',3);for(const u of[.08,.9])for(let i=-2;i<3;i++)L(c,P(`M${(cam.x+VW*u+i*8)|0},${y|0}q${i*2},-30 ${i*6},-${70-abs(i)*9}`),i%2?'#5f9a44':'#7fb85a',5)}
  else if(TGL==='p'){S(c,P(`M${cam.x+VW*.62},${y}V${y-104}H${cam.x+VW*.7}V${y-52}L${cam.x+VW*.78},${y-74}V${y-52}L${cam.x+VW*.86},${y-74}V${y-52}L${cam.x+VW*.94},${y-74}V${y}Z`),'#b5694a',4);for(const u of[.75,.83,.9])F(c,rr(cam.x+VW*u-8,y-38,16,20,2),'#5a3230');for(let i=0;i<5;i++)L(c,P(`M${(cam.x+VW*.1+i*13)|0},${y|0}q${i%2?4:-4},-30 0,-${64+i*5}`),'#8fb85f',6)}
  else{for(const[u,h,w]of[[.12,.5,1],[.86,.8,1.2]]){const x=cam.x+VW*u;for(let i=0;i<4;i++)S(c,rr(x-(40-i*8)*w,y-(i+1)*22*h-4,(80-i*16)*w,23*h,3),i%2?'#8f97a8':'#a1a9b8',3.4);S(c,el(x,y-94*h-4,9*w,12*h),'#8f97a8',3)}for(let i=0;i<6;i++)F(c,el(cam.x+VW*(.2+i*.13),y-4,30,14),'#6f9a52')}}};
// ---------- pilih tempat, alat, dan toko alat ----------
function bukaGali(){lembar('Menggali',null,()=>{const A_=alatG(),ky=S_.glt.a;return`<div class="alt"><button data-a="glt|toko">${ic('ui:alg_'+ky)}<span><small>Alat gali</small><b>${A_.n}</b></span></button><button data-a="glt|jaring">${ic('ui:jrg'+(S_.jrg||0))}<span><small>Jaring serangga</small><b>${jarg().n}</b></span></button></div>
 <p class="wkt">${sisaG()?`Hari ini masih bisa menggali ${sisaG()} kali.`:'Tanganmu sudah lecet. Besok lagi, ya.'} Alat yang bagus sanggup sampai ke barang yang langka.</p>
 ${Object.entries(TPG).map(([k,t])=>{const L_=isiTp(k),d=L_.filter(i=>S_.album[i]).length,kc=S_.lv<t.lv,jr=!A_.tp.includes(k);return`<div class="tmpt ${kc?'kci':''}">${ic(t.ic)}<div><b>${t.n}</b><span>${t.t}</span><i><u style="width:${d/L_.length*100}%"></u></i><small>${d} dari ${L_.length} barang ketemu</small></div><button class="kue ${kc||jr?'':'utama'}" data-a="glt|pergi|${k}" ${kc||!sisaG()?'disabled':''}>${kc?ic('ui:kunci')+'Level '+t.lv:jr?'Butuh alat lain':t.o?`Ongkos ${ic('ui:koin')}${pajak(t.o)}`:'Gali'}</button></div>`}).join('')}
 <p class="byk">${biaya('gali')}</p>`})}
const GLT={
 toko(){bukaAlat('gali')},jaring(){bukaAlat('jaring')},balik(){bukaGali()},pilih(){tutup.f=null;tutup();pergi('yard');jeda(.9).then(()=>sceneName==='yard'&&$('#lapis').hidden&&bukaGali())},
 lagi(){tutup.f=null;tutup();GLT.pergi(TGL,1)},
 pergi(k){const t=TPG[k];if(!t||S_.lv<t.lv)return;if(!sisaG()){if(sceneName==='gali')pergi('yard');return void toast('Hari ini sudah cukup menggalinya. Besok lagi.')}if(!alatG().tp.includes(k)){X.kalah();toast(`${alatG().n} belum sanggup dibawa ke ${t.n.toLowerCase()}.`);return bukaAlat('gali')}if(!bisa('gali')||t.o&&!bayar(pajak(t.o))){if(sceneName==='gali')pergi('yard');return}if(t.j)lewat(t.j);tutup.f=null;tutup();pergi('gali',k)},
 beli(k){const A_=ALG[k];if(!A_||S_.glt.pn.includes(k)||S_.lv<A_.lv||!bayar(pajak(A_.p)))return;S_.glt.pn.push(k);S_.glt.a=k;X.menang();xp(8+A_.l*8);emit('alatg');toast(A_.n+' jadi milikmu!',1);simpan();lembar.segar()},
 pakai(k){if(!S_.glt.pn.includes(k))return;S_.glt.a=k;X.pop();simpan();lembar.segar()},
 beliJ(i){i=+i;const J=JRG[i];if(!J||i!==(S_.jrg||0)+1||S_.lv<J.lv||!bayar(pajak(J.p)))return;S_.jrg=i;X.menang();xp(6+i*6);emit('alatg');toast(J.n+' jadi milikmu!',1);simpan();lembar.segar()}};
AKSI.glt=(f,...a)=>GLT[f]&&GLT[f](...a);
function bukaAlat(tab){lembar('Toko Alat Mang Udin',[['gali','Alat gali'],['jaring','Jaring']],t=>{const br=(v,m)=>`<i><u style="width:${v/m*100}%"></u></i>`;
 if(t==='jaring')return pilihB()+JRG.map((J,i)=>{const pn=(S_.jrg||0)>=i,pk=(S_.jrg||0)===i,kc=!pn&&S_.lv<J.lv;return`<div class="jrn ${kc?'kci':''} ${pk?'pk':''}">${ic('ui:jrg'+i)}<div><b>${J.n}</b><p>${J.t}</p><dl><dt>Jangkauan</dt><dd>${br(J.r+16,66)}</dd></dl><small>${J.bo[3]?J.bo[3]>1?'Serangga legenda sering mampir':'Serangga legenda kadang mampir':'Sampai serangga langka'}</small></div>${pk?'<button disabled>Dipakai</button>':pn?'<button disabled>Sudah punya</button>':i>(S_.jrg||0)+1?`<button disabled>${ic('ui:kunci')}Beli yang sebelumnya dulu</button>`:harga(pajak(J.p),J.lv,'glt|beliJ|'+i)}</div>`}).join('');
 return pilihB()+Object.entries(ALG).map(([k,A_])=>{const ad=S_.glt.pn.includes(k),pk=S_.glt.a===k,kc=!ad&&S_.lv<A_.lv;return`<div class="jrn ${kc?'kci':''} ${pk?'pk':''}">${ic('ui:alg_'+k)}<div><b>${A_.n}</b><span class="lbl">${lblR(A_.l)}${lbl([...A_.tp].map(x=>TPG[x].n).join(', '))}</span><p>${A_.t}</p><dl><dt>Kuat</dt><dd>${br(A_.kk+A_.lb.length*.6,7.8)}</dd><dt>Ayunan</dt><dd>${br(A_.ay,16)}</dd></dl><small>Sampai temuan ${LANGKA[A_.mx][0].toLowerCase()}</small></div>${pk?'<button disabled>Dipakai</button>':ad?`<button class="pk_" data-a="glt|pakai|${k}">Pakai</button>`:harga(pajak(A_.p),A_.lv,'glt|beli|'+k)}</div>`}).join('')},tab||'gali')}
// ketuk rumput di halaman: jalan ke sana, lalu muncul balon kecil. Menggali baru mulai kalau balonnya diketuk;
// didiamkan atau ketuk tempat lain, balonnya hilang sendiri
let GKF=null;const gkfXY=()=>{const w=104,x=clamp(GKF.x+142,cam.x+w+8,Math.max(cam.x+w+8,cam.x+VW-w-8));return[x,GKF.y-96+sin(T*3)*3,w,35]};
function gkfG(c){if(!GKF)return;if(T-GKF.t>7||mode||sceneName!=='yard'||me.path&&T-GKF.t>.3){GKF=null;return}
 const u=Math.min(1,(T-GKF.t)*6),[x,y,w,h]=gkfXY();c.save();c.globalAlpha=Math.min(u,(7-T+GKF.t)*2);
 c.setLineDash([9,8]);L(c,el(GKF.x+14,GKF.y+4,40,13),'#fff8ee',4);c.setLineDash([]);
 c.translate(x,y);c.scale(.7+.3*u,.7+.3*u);S(c,P(`M${-w+22},${h-6}L${-w+4},${h+24}L${-w+52},${h-6}Z`),'#fffdf7',5);S(c,rr(-w,-h,w*2,h*2,24),'#fffdf7',5);F(c,P(`M${-w+25},${h-8}L${-w+11},${h+14}L${-w+48},${h-8}Z`),'#fffdf7');
 c.save();c.translate(-w+38,0);ikon(c,'ui:alg_'+S_.glt.a,52);c.restore();
 c.textAlign='left';c.textBaseline='alphabetic';c.fillStyle='#4b2136';c.font='400 25px "Cherry Bomb One",sans-serif';c.fillText('Gali di sini',-w+70,1);c.fillStyle='#8a5f72';c.font='600 17px Fredoka,sans-serif';c.fillText(`Sisa ${sisaG()} kali`,-w+70,22);c.restore()}
{const Y=ADEGAN.yard,d=Y.down,g_=Y.draw,m=Y.masuk;
Y.masuk=function(...a){GKF=null;return m.apply(this,a)};
Y.draw=function(c,dt){g_.call(this,c,dt);gkfG(c)};
Y.down=function(x,y,...a){if(GKF&&!mode){const[X_,Y_,w,h]=gkfXY();const kn=abs(x-X_)<w+8&&abs(y-Y_)<h+10;GKF=null;if(kn){X.klik();GLT.pergi('h');return 1}}return d.call(this,x,y,...a)}}
galiDi=async function(x,y){if(!sisaG()){me.talk('Tanahnya udah aku acak-acak semua. Besok lagi.');return}if(gali)return;const my=tok;gali=1;const ok=await me.walk(x-30,y,340);gali=0;if(!ok||tok!==my||mode)return;me.dir=1;GKF={x,y,t:T};aiT=8;X.pop()};
{const d=ADEGAN.yard.dock;ADEGAN.yard.dock=()=>{const L_=d();L_.splice(3,0,['ui:alg_sekop','Gali',bukaGali]);return L_}}
Object.assign(EV,{alatg:['Beli alat gali atau jaring','ui:alg_sekop'],fotosrg:['Foto serangga yang dilindungi','sr:brooke']});
Object.assign(HINT.gali,{s:'Di Halaman, tekan Gali',t:()=>'Di Halaman, tekan Gali, atau ketuk rumputnya lalu ketuk balon Gali di sini. Ketuk tanah selapis demi selapis. Bintang besar di lubang artinya ada barang persis di sebelahnya. Sehari bisa 4 kali.'});
Object.assign(HINT.album,{s:'Gali halaman atau tempat lain',t:()=>'Tekan Gali di Halaman, lalu pilih tempatnya. Tiap tempat isinya beda. Barang langka ada di lapisan bawah, jadi butuh alat yang lebih kuat. Ikan mas koki dan ban bekas adanya di Empang.'});
Object.assign(HINT.serangga,{s:'Ketuk yang terbang atau merayap',t:()=>'Serangga muncul di Halaman, di jalan kampung, dan di dekat empang. Jenisnya beda tiap jam, cuaca, dan musim. Ketuk pas di badannya. Jaring bikin lebih gampang, belinya lewat tombol Gali di Halaman.'});
Object.assign(HINT,{alatg:{s:'Tombol Gali di Halaman',t:()=>'Di Halaman, tekan Gali, lalu tekan gambar alat atau jaringnya. Di situ bisa beli yang lebih bagus.',arah(){const b=diLembar('[data-a^="glt|beli"]:not(:disabled)')||diLembar('[data-a="glt|toko"]');if(b)return{el:b};return ke('yard')?null:{el:tDock('Gali')}}}});
document.head.insertAdjacentHTML('beforeend','<style>.alt.stu{grid-template-columns:1fr}.kl .asl{display:block;margin-top:3px;color:var(--talas);font-size:13px;font-family:inherit}</style>');

{const a=HINT.gali.arah;HINT.gali.arah=()=>{if(sceneName==='yard'&&GKF){const[x,y,,h]=gkfXY();return{x,y:y-h}}return a()}}
