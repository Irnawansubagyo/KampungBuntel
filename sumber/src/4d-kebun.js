// ===================================================================
// KEBUN: tanaman tumbuh per hari, dan cuma kalau hari itu disiram (atau kehujanan).
// Tiap musim bibitnya beda. Yang belum matang layu waktu musimnya lewat.
// h hari tumbuh, n hasil sekali petik, p harga bibit, lv level, ms musimnya (kosong = semua), ul berbuah lagi tiap berapa hari
// gb bentuk tanamannya, b warna buah, y titik buah
// ===================================================================
Object.assign(FOOD,{
 bayam:{n:'Bayam',p:0,ny:9,jual:4,g:c=>{for(const[a,s]of[[-.55,.9],[.55,.9],[0,1.1]]){c.save();c.rotate(a);c.scale(s,s);L(c,P('M0,34V-4'),'#8fc46a',5);S(c,P('M0,6C-20,0 -20,-30 0,-42C20,-30 20,0 0,6Z'),'#5aa84c',5);L(c,P('M0,2V-32'),'#a5d584',2.5);c.restore()}S(c,rr(-11,20,22,8,3),'#e6cf9a',2.5)}},
 cabai:{n:'Cabai',p:0,ny:5,jual:8,g:c=>{for(const[x,r,k]of[[-13,-.3,'#e5432e'],[10,.25,'#d9331f']]){c.save();c.translate(x,2);c.rotate(r);S(c,P('M-9,-22C-12,2 -4,28 6,38C8,22 12,0 10,-22Q0,-28 -9,-22Z'),k,5);F(c,el(-3,-4,2.4,10),'rgba(255,255,255,.5)');L(c,P('M0,-24Q0,-34 7,-38'),'#4c9a4a',5);c.restore()}}},
 kacang:{n:'Kacang panjang',p:0,ny:10,jual:4,g:c=>{for(const[x,q]of[[-20,-14],[-8,10],[5,-8],[18,14]])L(c,P(`M${x},-36Q${x+q},0 ${x+q*.3},38`),'#3f7f3a',10);for(const[x,q]of[[-20,-14],[-8,10],[5,-8],[18,14]])L(c,P(`M${x},-36Q${x+q},0 ${x+q*.3},38`),'#7cc05a',6);S(c,rr(-24,-10,48,9,3),'#e6cf9a',3)}},
 timun:{n:'Timun',p:0,ny:12,jual:7,g:c=>{c.rotate(.7);S(c,rr(-14,-40,28,80,14),'#5fae4c',7,c=>{for(const x of[-7,1,8])L(c,P(`M${x},-36V36`),'rgba(230,250,200,.55)',3)});for(const[x,y]of[[-5,-18],[5,-2],[-4,16],[6,24]])F(c,el(x,y,2),'#3f7f3a');L(c,P('M0,-40V-48'),'#3f7f3a',6)}},
 terong:{n:'Terong',p:0,ny:13,jual:11,g:c=>{c.rotate(.5);S(c,P('M-10,-20C-24,0 -26,40 0,42C26,40 24,0 10,-20Z'),'#6b3f96',7);F(c,el(-9,14,3.4,12,.15),'rgba(255,255,255,.4)');S(c,P('M-16,-14L-10,-28H10L16,-14L6,-20L0,-10L-6,-20Z'),'#5fae4c',4);L(c,P('M0,-28V-40'),'#4c8a3f',6)}},
 singkong:{n:'Singkong',p:0,ny:22,jual:10,g:c=>{for(const[r,s]of[[-.5,.9],[.12,1],[.7,.85]]){c.save();c.rotate(r);c.scale(s,s);S(c,P('M-11,-26C-16,0 -10,26 0,42C10,26 16,0 11,-26Q0,-32 -11,-26Z'),'#9a6238',6);L(c,P('M-9,-8q8,4 17,0M-8,10q8,4 14,0'),'rgba(60,30,14,.4)',2.4);c.restore()}F(c,el(0,-27,13,7),'#fff6e0')}},
 labu:{n:'Labu',p:0,ny:36,jual:58,g:c=>{for(const x of[-22,22])S(c,el(x,8,20,27),'#ee9434',6);S(c,el(0,8,19,30),'#f5a546',6);F(c,el(-8,-2,3.4,12),'rgba(255,255,255,.45)');S(c,P('M-5,-20Q-6,-36 6,-40L10,-32Q4,-30 5,-20Z'),'#7a8a3a',4)}},
 stroberi:{n:'Stroberi',p:0,ny:9,sen:6,jual:11,g:c=>{S(c,P('M-30,-10C-32,-28 32,-28 30,-10C28,16 10,36 0,40C-10,36 -28,16 -30,-10Z'),'#ec3f57',7);for(const[x,y]of[[-15,-6],[0,-10],[15,-6],[-9,8],[8,8],[0,22]])F(c,el(x,y,2.2,3.4),'#ffe08a');F(c,P('M0,-30L-22,-22L-8,-18L-12,-8L0,-16L12,-8L8,-18L22,-22Z'),'#4c9a4a')}},
 nanas:{n:'Nanas',p:0,ny:26,sen:8,jual:34,g:c=>{for(const[a,k]of[[-.6,'#4c9a4a'],[.6,'#4c9a4a'],[-.25,'#5fb05a'],[.25,'#5fb05a'],[0,'#74c06a']]){c.save();c.translate(0,-14);c.rotate(a);S(c,P('M-6,0Q-7,-22 0,-34Q7,-22 6,0Z'),k,3);c.restore()}S(c,el(0,14,23,28),'#f2b233',7,c=>{for(let i=-3;i<4;i++){L(c,P(`M${i*13-30},-20l60,70`),'rgba(150,84,20,.4)',2.4);L(c,P(`M${i*13+30},-20l-60,70`),'rgba(150,84,20,.4)',2.4)}})}},
 jamu:{n:'Jamu Mbak Sri',p:18,ny:4,sen:-4,en:10,obat:1,g:c=>{S(c,P('M-15,-20C-15,-8 -26,-4 -26,12V34Q-26,40 -20,40H20Q26,40 26,34V12C26,-4 15,-8 15,-20Z'),'#d98a2b',6,c=>F(c,rr(-30,6,60,40),'#c4741c'));S(c,rr(-11,-38,22,20,4),'#fff3ea',4);S(c,rr(-16,8,32,18,3),'#fff8ee',2.5);F(c,el(0,17,8,4,-.5),'#e5a13c')}}});
// harga makanan dan hasil kebun, dikumpulkan di sini. en = tambahan tenaga sekali makan
for(const[k,o]of Object.entries({klepon:{p:5,ny:16,en:2},cilok:{p:5,ny:15,sen:4,en:2},pisang:{p:7,ny:22,en:3},doger:{p:10,ny:14,sen:16,en:4},nasi:{p:13,ny:44,en:6},bakso:{p:14,ny:40,sen:6,en:7},telur:{ny:14,jual:4,en:2},tomat:{ny:12,jual:6,en:1},jagung:{ny:22,jual:12,en:3},semangka:{ny:30,sen:10,jual:30,en:4},durian:{jual:5,en:4},mangga:{jual:4,en:3},madu:{jual:5,en:5}}))Object.assign(FOOD[k],o);
const SEMUSIM=null,BIBIT={
 bayam:{h:2,n:2,p:3,lv:1,gb:'daun',k:'#5aa84c'},
 tomat:{h:4,n:3,p:6,lv:1,ms:['kembang','mangga'],gb:'semak',b:'#ee4a3c'},
 kacang:{h:4,n:3,p:9,lv:1,ms:['durian','kembang'],ul:3,gb:'rambatT',b:'#8fd06f'},
 jagung:{h:6,n:3,p:12,lv:2,ms:['durian','layangan'],gb:'tinggi'},
 singkong:{h:9,n:4,p:10,lv:2,gb:'ketela'},
 cabai:{h:5,n:2,p:11,lv:3,ms:['durian','layangan','mangga'],ul:4,gb:'semak',b:'#e5432e',lj:1},
 timun:{h:3,n:3,p:8,lv:3,ms:['kembang','layangan'],gb:'rambatT',b:'#5fae4c'},
 terong:{h:5,n:2,p:14,lv:4,ms:['layangan','mangga'],ul:4,gb:'semak',b:'#6b3f96',lj:1},
 stroberi:{h:6,n:3,p:24,lv:6,ms:['kembang'],ul:4,gb:'rendah',b:'#ec3f57'},
 semangka:{h:9,n:2,p:26,lv:5,ms:['layangan'],gb:'merayap'},
 labu:{h:10,n:1,p:30,lv:7,ms:['mangga'],gb:'merayap',lb:1},
 nanas:{h:12,n:2,p:40,lv:9,ms:['layangan','mangga','durian'],ul:6,gb:'nanas'}};
const musimnya=(k,m=musimK())=>!BIBIT[k].ms||BIBIT[k].ms.includes(m);
// enam petak pertama di halaman, enam lagi kebuka dari gotong royong
const PLOT=[...[0,1,2,3,4,5].map(i=>({x:1090+i%3*160-(i>2?30:0),y:i>2?800:695})),...[0,1,2,3,4,5].map(i=>({x:1690+i%3*160-(i>2?30:0),y:i>2?800:695}))];
const jmlPetak=()=>S_&&S_.gr&&S_.gr.kebun?12:6;
const umur=p=>{const b=BIBIT[p.k];return b?clamp((p.u||0)/b.h,0,1):0};
const bersihPlot=(s,ada,n)=>Array.from({length:18},(_,i)=>{const p=Array.isArray(s)?s[i]:0;if(!p||!ada(BIBIT,p.k))return 0;const b=BIBIT[p.k],u=p.u===undefined?p.t&&p.d?Math.round(clamp((Date.now()-p.t)/1000/n(p.d,60,1,1e5),0,1)*b.h):0:Math.floor(n(p.u,0,0,b.h));return{k:p.k,u,w:p.w?1:0}});
// malam di kebun: yang disiram tumbuh sehari. Pergantian musim bikin tanaman musim lama layu
let KBM=[];
function malamKebun(h0){KBM=[];const m0=musimK(h0),m1=musimK(S_.hg);let ly=0,pt_={},mt=0;for(let i=0;i<S_.plot.length;i++){const p=S_.plot[i];if(!p)continue;const b=BIBIT[p.k];if(p.w&&p.u<b.h){p.u++;if(p.u>=b.h)mt++}p.w=0;
  if(m0!==m1&&!musimnya(p.k,m1)){if(p.u>=b.h){pt_[p.k]=(pt_[p.k]||0)+b.n;S_.food[p.k]=(S_.food[p.k]||0)+b.n}else ly++;S_.plot[i]=0}}
 if(mt)KBM.push(['ui:halaman',`${mt} tanaman matang. Siap dipetik.`]);const L_=Object.entries(pt_);if(L_.length)KBM.push(['np:sri',`Musim ganti. Mbak Sri sempat metikin ${L_.map(([k,n])=>n+' '+FOOD[k].n.toLowerCase()).join(', ')}.`]);if(ly)KBM.push(['fd:'+(L_[0]?L_[0][0]:'bayam'),`${ly} tanaman layu karena musimnya lewat.`])}
// ---------- gambar ----------
function gambarPetak(c,n){for(let i=0;i<n;i++){const p=PLOT[i];S(c,el(p.x,p.y+4,66,25),'#8a5a3a',6);for(const x of[-32,0,32])L(c,P(`M${p.x+x-10},${p.y-6}q10,16 20,16`),'rgba(50,20,20,.22)',4)}}
const daunK=(c,x,y,r,s=1,k='#5fae4c')=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);S(c,P('M0,0C-12,-8 -12,-26 0,-36C12,-26 12,-8 0,0Z'),k,3);L(c,P('M0,-3V-27'),'rgba(230,250,200,.55)',2);c.restore()};
const buahK=(c,b,x,y,r=11)=>{if(b.lj)S(c,el(x,y,r*.62,r*1.35),b.b,3.4);else S(c,el(x,y,r),b.b,3.6);F(c,el(x-r*.3,y-r*.35,r*.28),'rgba(255,255,255,.6)')};
const RUPAK={
 daun:(c,b,m)=>{for(const x of[-34,0,34])for(const[a,s]of[[-.8,.8],[.8,.8],[-.35,1],[.35,1],[0,1.15]])daunK(c,x,2,a,s,b.k)},
 semak:(c,b,m,u)=>{S(c,P('M-36,2C-48,-34 -26,-72 0,-78C26,-72 48,-34 36,2Z'),'#4fa457',7,c=>{for(const[x,y]of[[-20,-20],[6,-34],[22,-14],[-8,-56]])L(c,P(`M${x-8},${y+4}q8,-12 16,0`),'rgba(230,250,200,.4)',3)});const T_=[[-20,-28],[17,-44],[3,-14],[-7,-58],[24,-18]];if(m)for(const[x,y]of T_)buahK(c,b,x,y);else if(u>.6)for(const[x,y]of T_.slice(0,3))F(c,el(x,y,5),'#fff08a')},
 rambatT:(c,b,m,u)=>{for(const x of[-28,0,28])S(c,rr(x-3,-104,6,108,2),'#c9a468',2.4);L(c,P('M-34,-98H34'),'#a8834a',4);for(const x of[-28,0,28])for(const[y,s]of[[-14,1],[-40,-1],[-66,1],[-90,-1]])daunK(c,x,y+12,s*1.1,.62);if(m)for(const[x,y]of[[-18,-62],[12,-74],[36,-52],[-36,-32],[8,-30]])if(b.b==='#8fd06f')L(c,P(`M${x},${y}q4,18 0,34`),b.b,5);else S(c,rr(x-5,y,11,26,5),b.b,3);else if(u>.6)for(const[x,y]of[[-18,-62],[12,-74]])F(c,el(x,y,5),'#fff')},
 tinggi:(c,b,m)=>{for(const x of[-24,4,28]){L(c,P(`M${x},4V-96`),'#5fae4c',7);S(c,P(`M${x},-20q-34,-20 -36,-44q22,4 36,34Z`),'#6fbf5c',4);S(c,P(`M${x},-44q30,-20 34,-42q-22,4 -34,32Z`),'#6fbf5c',4);if(m){c.save();c.translate(x+9,-52);c.scale(.36,.42);FOOD.jagung.g(c);c.restore()}}},
 ketela:(c,b,m)=>{for(const x of[-24,22]){L(c,P(`M${x},4Q${x+4},-40 ${x},-84`),'#9a7248',6);for(const[y,s]of[[-84,1],[-58,.86]])for(let i=-2;i<3;i++)daunK(c,x,y,i*.55,.7*s,'#4c9a5b')}if(m)for(const x of[-34,-8,14,36]){S(c,el(x,4,7,11,(x%3)*.3),'#9a6238',3)}},
 rendah:(c,b,m,u)=>{for(const x of[-32,2,34])for(const a of[-1,-.4,.4,1])daunK(c,x,0,a,.72,'#4fa457');const T_=[[-40,-6],[-18,-2],[10,-8],[28,-2],[46,-8]];if(m)for(const[x,y]of T_){c.save();c.translate(x,y);c.scale(.27,.27);FOOD.stroberi.g(c);c.restore()}else if(u>.6)for(const[x,y]of T_.slice(0,3))F(c,el(x,y-8,5),'#fff')},
 merayap:(c,b,m,u)=>{S(c,P('M-52,4C-52,-20 -22,-30 0,-20C20,-34 54,-18 52,4Z'),'#4fa457',5);for(const[x,r]of[[-40,-.6],[42,.6],[-14,-.1]])daunK(c,x,-4,r,.8,'#5fb05a');if(!m)return F(c,el(0,-20,7),'#fff08a');if(b.lb){c.save();c.translate(6,-20);c.scale(.78,.74);FOOD.labu.g(c);c.restore()}else S(c,el(8,-18,34,28),'#3f8f46',7,c=>{for(let i=-2;i<3;i++)L(c,P(`M${8+i*13},-50q${i*7},30 0,64`),'#2b6b34',5)})},
 nanas:(c,b,m)=>{for(const x of m?[-30,30]:[-30,0,30])for(const a of[-1.2,-.6,0,.6,1.2])daunK(c,x,4,a,.95,'#5f9f6a');if(m)for(const x of[-30,30]){c.save();c.translate(x,-34);c.scale(.6,.6);FOOD.nanas.g(c);c.restore()}}};
function tanaman(c,p,i){const o=PLOT[i],b=BIBIT[p.k],u=umur(p),m=u>=1,z=m?1+sin(T*5+i)*.03:1;c.save();c.translate(o.x,o.y);if(p.w){c.globalAlpha=.3;F(c,el(0,4,60,21),'#3a2a5a');c.globalAlpha=1}
  if(u<.2){for(const x of[-22,0,22]){L(c,P(`M${x},4v-9`),'#4c9a5b',4);F(c,el(x-5,-7,6,3,.5),'#8fd06f');F(c,el(x+5,-9,6,3,-.5),'#8fd06f')}}
  else{const h=lerp(.42,1,clamp((u-.2)/.7,0,1));c.scale(h*z,h*z);c.rotate(sin(T*1.8+i)*.045);RUPAK[b.gb](c,b,m,u)}
  c.restore();if(m){const y=o.y-118+sin(T*4+i)*5;c.save();c.translate(o.x,y);S(c,el(0,0,23),'#fff8ee',3);c.scale(.36,.36);FOOD[p.k].g(c);c.restore()}else if(!p.w){c.save();c.translate(o.x+42,o.y-52+sin(T*4+i)*4);c.scale(.3,.3);UI.siram(c);c.restore()}}
// ---------- pilih bibit ----------
const hargaB=k=>pajak(Math.max(1,Math.round(BIBIT[k].p*(jago('kebun',9)?.5:1))));
let plotP=-1;
function trayBibit(){const m=musimK(),ss=musimSisa(),L_=Object.entries(BIBIT).filter(([k])=>musimnya(k,m)).sort((a,b)=>(S_.lv<a[1].lv)-(S_.lv<b[1].lv)||a[1].p-b[1].p);
 tray(`<div class="jdl"><b>Tanam apa?</b>${ss<9?`Musimnya tinggal ${ss} hari.`:'Siram tiap hari biar tumbuh.'}</div><div class="baris">${L_.map(([k,b])=>{const kc=S_.lv<b.lv,kb=b.h>=ss&&!musimnya(k,URM[(tgl().ms+1)%4]);return`<button class="ub bbt" data-bn="${k}" ${kc||kb?'disabled':''}>${ic('fd:'+k)}${FOOD[k].n}<span>${kc?'Level '+b.lv:kb?'Nggak keburu':`${hargaB(k)} koin`}</span><small>${b.h} hari${b.ul?', berbuah terus':''}</small></button>`}).join('')}</div>`)}
document.head.insertAdjacentHTML('beforeend',`<style>.ub.bbt{width:104px}.ub.bbt span{font-weight:800}.ub.bbt small{font-size:12px;line-height:1.15;font-weight:700;color:var(--soft)}</style>`);
function tanam(k){const b=BIBIT[k];if(!b||plotP<0||S_.plot[plotP]||!musimnya(k)||S_.lv<b.lv)return;const hb=hargaB(k);if(!kuat(1.5)||!bayar(hb,{tunai:1}))return;const i=plotP;plotP=-1;tray();mode=null;const o=PLOT[i];me.walk(o.x-70,o.y+4,330).then(ok=>{if(!ok||S_.plot[i]){S_.koin+=hb;S_.hri.k=Math.max(0,S_.hri.k-hb);hud();return}me.dir=1;me.sv+=3;S_.plot[i]={k,u:0,w:cuaca()==='hujan'?1:0};X.gali();debu(o.x,o.y,8,'#8a5a3a');if(R()<.4)me.talk(pick(['Tumbuh yang gede, ya!','Jangan dipatok ayam.','Besok aku tengok.']));tenaga(1.5);lewat(JAM.tanam);emit('tanam');ahliX('kebun',1);simpan()})}
// ketuk petak: kosong = tanam, matang = petik, kering = siram
function ketukPetak(i){const p=S_.plot[i],o=PLOT[i];if(!p){plotP=i;mode='bibit';return trayBibit()}
 me.walk(o.x-72,o.y+4,360).then(ok=>{if(!ok||S_.plot[i]!==p)return;me.dir=1;const b=BIBIT[p.k];
  if(umur(p)>=1){const n=b.n+(R()<ahli('kebun')*.06?1:0)+(jago('kebun',6)?1:0);if(b.ul){p.u=b.h-b.ul;p.w=1}else S_.plot[i]=0;S_.food[p.k]=(S_.food[p.k]||0)+n;X.pop();for(let j=0;j<Math.min(5,n);j++)par({x:o.x+j*24-24,y:o.y-50,vx:rnd(-70,70),vy:-380,g:800,l:.9,k:'fd:'+p.k,r:52,vr:2,rot:0});tulis(o.x,o.y-110,'+'+n+' '+FOOD[p.k].n);me.muka('happy',1.3,{arm:1});lewat(JAM.petik);tambahH('panen',n);emit('panen',n);xp(2+Math.round(b.h/3));ahliX('kebun',2+b.h/2|0);simpan()}
  else if(!p.w){if(!jago('kebun',3)&&!kuat(1))return;p.w=1;X.basah();for(let j=0;j<16;j++)par({x:o.x+rnd(-50,50),y:o.y-110,vy:rnd(100,260),g:500,l:.5,k:'tetes',r:rnd(5,9)});me.sv+=2;if(!jago('kebun',3))tenaga(1);lewat(JAM.siram);emit('siram');ahliX('kebun',1);simpan()}
  else{const s=b.h-p.u;me.talk(s===1?'Besok bisa dipetik.':`${s} hari lagi, kalau rajin disiram.`)}})}
