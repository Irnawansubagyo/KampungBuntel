// ===================================================================
// RUMAH: ruang, perabot, makan, mandi, bola, hias, Bu RT, ayam nyasar
// ===================================================================
const TAG={jadul:'jadul',nyaman:'nyaman',tanaman:'tanaman',elektronik:'elektronik',lampu:'lampu',lucu:'lucu',mewah:'mewah'};
function bgRuang(c,W,dn,ln,jd,pt,km=0,rm='',Z=[[0,W,dn,ln]],W0=W){
  const tiapZ=(y,h,f)=>{for(const z of Z){c.save();c.beginPath();c.rect(z[0],y,z[1]-z[0],h);c.clip();c.translate(z[0],0);f(z,z[1]-z[0]);c.restore()}};
  const Y=GAYA[rm]||{b1:'#a8683a',b2:'#8a5430',g:km===2?null:'#ff8fa8',k:'#a8683a',d:km===2?'#7d6248':km?'#6b8f8a':'#3f9c9a'};
  if(rm==='kolong'){bgKolong(c,W);LANTAI.kolong.g(c,W);F(c,rr(0,600,W,300),G(c,0,600,0,900,'rgba(50,20,70,.34)','rgba(50,20,70,.02)','rgba(50,20,70,.18)'));for(const[x,t]of pt)papan(c,x,430,t,'#fff3ea',22);return}
  tiapZ(0,600,(z,w)=>DINDING[z[2]].g(c,w));
  F(c,rr(0,0,W,600),G(c,0,0,0,600,'rgba(70,20,70,.28)','rgba(70,20,70,0)','rgba(70,20,70,.10)'));
  S(c,rr(-10,-20,W+20,62,0),Y.b1,6);if(Y.b2)for(let x=80;x<W;x+=240)S(c,rr(x,-20,34,78,5),Y.b2,5);
  tiapZ(600,300,(z,w)=>LANTAI[z[3]].g(c,w));F(c,rr(0,600,W,300),G(c,0,600,0,900,'rgba(70,20,70,.34)','rgba(70,20,70,.02)','rgba(70,20,70,.18)'));
  if(km===2){for(let x=-20;x<W;x+=230)S(c,rr(x,584,190+(x*7)%60,20,2),'#8f6f4c',4)}else S(c,rr(-10,578,W+20,28,0),GAYA[rm]?Y.b1:km?'#d9b88a':'#fff3ea',5);F(c,rr(0,604,W,5),'rgba(70,20,70,.3)');
  if(Y.ex)Y.ex(c,W0,jd.filter(x=>x<W0));
  // kusen di antara dua ruangan
  for(let i=1;i<Z.length;i++){const x=Z[i][0];F(c,rr(x-3,604,6,296,0),'rgba(70,20,70,.2)');F(c,rr(x+15,42,16,560,0),'rgba(60,20,60,.16)');for(const s of[-1,1])S(c,P(`M${x+s*12},58h${s*54}q${-s*40},8 ${-s*54},62Z`),Y.b1,4);S(c,rr(x-15,34,30,572,2),Y.b1,6);S(c,rr(x-20,574,40,34,3),lt(Y.b1,.2),4)}
  for(const x of jd){S(c,rr(x-112,170,224,250,10),Y.k,7);S(c,rr(x-124,412,248,22,6),lt(Y.k,.25),5);c.clearRect(x-94,188,188,210);S(c,rr(x-6,188,12,210),Y.k,3);S(c,rr(x-94,282,188,10),Y.k,3);
    c.globalAlpha=.2;F(c,P(`M${x-94},188h70l-70,130Z`),'#fff');c.globalAlpha=1;if(!Y.g)continue;
    for(const s of[-1,1])S(c,P(`M${x+s*118},156C${x+s*20},170 ${x+s*96},300 ${x+s*70},350L${x+s*122},356Z`),Y.g,7,c=>{for(let i=0;i<5;i++)L(c,P(`M${x+s*(40+i*18)},150Q${x+s*(70+i*12)},260 ${x+s*(74+i*11)},360`),'rgba(255,240,240,.55)',4)});
    S(c,rr(x-132,146,264,16,8),dk(Y.k,.15),4)}
  if(km&&!GAYA[rm]&&(km>1||Z.length<2))kumuh(c,W0,jd,km);
  for(const[x,t]of pt){pintu(c,x,604,142,290,Y.d);papan(c,x,286,t,'#fff3ea',22);if(km<2){F(c,el(x,640,82,15),'#d9775a');F(c,el(x,640,70,11),'#f2a07f')}}
  if(km)lampuGantung(c,W0*.7|0,km);
}
function gambarItem(c,it,dt){const I=ITEM[it.k];if(it.x+I.w<cam.x-60||it.x-I.w>cam.x+VW+60)return;c.save();c.translate(it.x,it.y-(it.tg||0));if(it.tg)F(c,el(2,1,I.w*.4,3.4),'rgba(60,25,50,.24)');else if(!I.z){bayangG(c,0,0,I.w);c.globalAlpha=1}
  if(it.jt>0){it.jt-=dt;const q=Math.max(0,it.jt/.16);c.translate(0,-q*q*42);if(it.jt<=0){delete it.jt;it.gy=.34;debuJ(it,I)}}
  if(it.gy>0){it.gy-=dt;const a=sin(it.gy*30)*it.gy*.14;c.rotate(a);c.scale(1+a*.4,1-a*.4)}
  const v=sprite(it.k,it.f,I.vr?it.v|0:0);c.drawImage(v,-v._w/2,-v._o,v._w,v._h);if(I.live){if(it.f)c.scale(-1,1);I.live(c,T,it)}c.restore()}
const kotakItem=it=>{const I=ITEM[it.k];return I.z?[it.x-I.w/2,it.y-I.h/2,I.w,I.h]:[it.x-I.w/2,it.y-I.h-(it.tg||0),I.w,I.h]};
// ---------- barang kecil di atas perabot: tg = tinggi permukaannya, y = y perabotnya + 0,5 ----------
const alasnya=(L_,i,x,y)=>{let b=null;for(const s of L_){const Q=ITEM[s.k].pm;if(!Q||s===i||s.tg)continue;const dx=abs(x-s.x);if(dx>Q[1]+16||y>s.y+10||y<s.y-Q[0]-110)continue;const d=dx*.3+abs(y-(s.y-Q[0]));if(!b||d<b[1])b=[s,d]}return b&&b[0]};
function letakKecil(i,x,y,L_,W){const s=alasnya(L_,i,x,y),I=ITEM[i.k];if(s){const Q=ITEM[s.k].pm,m=Math.max(0,Q[1]-I.w*.32);i.x=clamp(x,s.x-m,s.x+m);i.y=s.y+.5;i.tg=Q[0]}else{delete i.tg;i.x=x;i.y=y;batas(i,W)}}
const anaknya=(L_,s)=>ITEM[s.k].pm?L_.filter(i=>i.tg&&abs(i.y-.5-s.y)<.01&&abs(i.x-s.x)<=ITEM[s.k].pm[1]+20):[];
// kalau perabot di bawahnya sudah tidak ada, barang kecilnya turun ke lantai
const turunin=(L_,W)=>{for(const i of L_)if(i.tg&&!L_.some(s=>s!==i&&anaknya([i],s).length)){delete i.tg;batas(i,W)}};
const kenaItem=(L_,x,y,z)=>[...L_].sort((a,b)=>urut(b)-urut(a)).find(i=>{const[a,b,w,h]=kotakItem(i),p=(ITEM[i.k].w<100?12:0)+JARI*.5;return x>a-p&&x<a+w+p&&y>b-p&&y<b+h+p});
const urut=i=>{const z=ITEM[i.k].z;return z==='w'?0:z==='r'?1:i.y};
function gambarRuang(c,o,dt){const W=o.W,n=gelap(S_.tod),km=Math.max(0,o.km||0),rm=o.rm||'';if(rm!=='kolong')luarRumah(c,W,rm||'keluarga');else if(VW>W){F(c,rr(cam.x-10,H-VH-10,VW+20,VH+20),'#2e1c2b');for(const s of[0,1])S(c,rr(s?W-4:-30,-40,34,1000,0),'#5a3d2c',5)}
  if(rm==='kolong'){gambarJauh(c,W);if(HJ>.05){const q=new Path2D();for(let i=0;i<70;i++){const u=cam.x+((i*61+7)%(VW+40))-20,v=150+(i*97+T*900)%470;q.moveTo(u,v);q.lineTo(u-6,v+28)}c.globalAlpha=HJ*.55;L(c,q,'#e6f3ff',2.6);c.globalAlpha=1}}
  for(const x of o.jd){c.save();c.beginPath();c.rect(x-96,186,192,214);c.clip();const[a,b]=langit(S_.tod);F(c,rr(x-96,180,200,230),G(c,0,180,0,400,a,b));warnaUfuk(c,x-96,200,180,372);const k=mix(mix('#ffffff','#93a1b5',MD*.75),a,n*.8);for(let i=0;i<3;i++){const u=((T*7+i*130+x)%330)-70;F(c,el(x-96+u,236+i*34,30,12),k);F(c,el(x-78+u,228+i*34,20,13),k)}F(c,P(`M${x-100},370Q${x-50},318 ${x},352T${x+100},334V420H${x-100}Z`),mix('#7cc079','#2b2f5e',n*.8));F(c,P(`M${x-100},392Q${x},362 ${x+100},386V420H${x-100}Z`),mix('#a8d98a','#353a68',n*.8));if(HJ>.05){const q=new Path2D();for(let i=0;i<14;i++){const u=x-96+(i*37)%192,v=186+(i*53+T*620)%214;q.moveTo(u,v);q.lineTo(u-4,v+20)}c.globalAlpha=HJ*.6;L(c,q,'#e6f3ff',2.4)}c.restore()}
  if(H-VH<0&&rm==='kolong')F(c,rr(cam.x-4,H-VH-4,VW+8,VH-H+8),'#7d7680');const Z=o.rl===undefined?[[0,W,o.dinding,o.lantai]]:potongR(o),W0=o.rl===undefined?W:LBR[o.rl],lr=lapis_('r'+rm+Z.join()+o.kunci+W+km,W,900,c=>bgRuang(c,W,o.dinding,o.lantai,o.jd,o.pt,km,rm,Z,W0));c.drawImage(lr,0,0,W,900);if(rm==='kolong')lantaiBawah(c,lr,W);
  if(n<.9){c.globalAlpha=.34*(1-n)*(1-MD);for(const x of o.jd){if(MD>.8)break;const k=S_.tod>16?'#ffb070':'#fff6c4';for(const[a,b]of[[-92,-6],[6,92]])for(const[y,z]of[[616,672],[682,752]]){const s=(y-560)*.9,t=(z-560)*.9;F(c,pg(x+a*1.05+s,y,x+b*1.05+s,y,x+b*1.05+t,z,x+a*1.05+t,z),k)}}c.globalAlpha=1}
  const it=[...o.items].sort((a,b)=>urut(a)-urut(b));for(const i of it)if(ITEM[i.k].z)gambarItem(c,i,dt);
  for(const m of o.lumpur||[]){c.save();c.translate(m.x,m.y);c.rotate(m.r||0);c.globalAlpha=.75;for(const a of[-.6,0,.6])L(c,P(`M0,4L${sin(a)*15},${-cos(a)*11}`),'#7a4d2b',5);F(c,el(0,5,5,4),'#7a4d2b');c.restore()}
  if(km===2&&HJ>.25)for(const[u,q]of[[.24,740],[.56,690],[.83,780]]){const x=W*u|0,t=(T*.9+u*7)%1;c.globalAlpha=.4*HJ;F(c,el(x,q,34,9),'#8fbfdc');c.globalAlpha=1;if(t<.55)F(c,el(x,60+(q-60)*(t/.55)**2,3.5,7),'#bfe3f5');else{c.globalAlpha=(1-t)*2;L(c,el(x,q,(t-.55)*70,(t-.55)*20),'#e6f6ff',2.5);c.globalAlpha=1}}
  const D=it.filter(i=>!ITEM[i.k].z).map(i=>[i.y,()=>o.isi&&o.isi[0]===i?o.isi[1](i):gambarItem(c,i,dt)]);for(const a of o.aktor)D.push([a.y+(a.bz?1.5:0),a.f]);D.sort((a,b)=>a[0]-b[0]);for(const d of D)d[1]();
  partikel(c,dt);
  const G_=[];for(const i of o.items){const I=ITEM[i.k];if(I.gl&&!i.off)G_.push([i.x+I.gl[0]*(i.f?-1:1),i.y-(i.tg||0)+I.gl[1],I.gl[2],I.gl[3]])}
  for(let i=0;i<(o.ex||0);i++)G_.push([W0+i*RUA+280,150,430,'#8a5a30']);if(rm!=='kolong')G_.push(km?[W0*.7,156,km===2?400+(R()<.02?-120:0):480,'#9a6a34']:[W0/2,150,620,'#8a5a30']);malam(c,W,.6,G_);
}

// tidur di kardus: badannya masuk ke dalam, bibir depan kardusnya nutupin kakinya
const diKardus=()=>me.bz>0?TDR?TDR.it&&TDR.it.k==='petik'?TDR.it:null:KSD&&me.x===KSD.x&&me.y===KSD.y?KSD:null:null;
const buntelKd=(c,i)=>{const p=Object.create(me);p.s=me.s*.88;p.noSh=1;p.x=0;p.y=0;c.save();c.translate(i.x,i.y);if(i.f)c.scale(-1,1);bayangG(c,0,0,ITEM.petik.w);isiKd(c,0,0,SKD,()=>gambarBuntel(c,p),0,1);c.restore()};
const Hm={get rl(){return S_?S_.rl:2},get ex(){return S_?S_.ex||0:0},get W(){return lebarR(this.rl,this.ex)},get w(){return this.W},/* tempat kumpul tamu: tengah rumah, tapi tidak terlalu jauh dari pintu depan */get tgh(){return Math.max(this.W/2,this.W-1000)},get jd(){return ruangRL(this.rl,S_&&S_.rm,this.ex).jd},get pt(){return ruangRL(this.rl,0,this.ex).pt},get km(){return Math.max(0,2-this.rl)},kunci:'home'};
let mode=null,alat=null,ayam=null,pilih=null,pegang=null,tamu=null,ayamT=45,aiT=3,usap=0,tunjuk=null;
const lalat=(c,p)=>{for(let i=0;i<3;i++){const a=T*(4+i)+i*2,x=p.x+cos(a)*(50+i*14),y=p.y-p.z-130+sin(a*1.4)*46;F(c,el(x,y,4),INK);F(c,el(x-4,y-4,4,2.4,.6+sin(T*60)),'rgba(255,255,255,.85)');F(c,el(x+4,y-4,4,2.4,-.6+sin(T*60)),'rgba(255,255,255,.85)')}};
const gambarBuntel=(c,p)=>{drawPet(c,p);if(p===me&&(S_.st.bersih<25||S_.sht.bau))lalat(c,p)};
const bak=(c,x,y,d)=>{c.save();c.translate(x,y);if(!d){bayangG(c,0,2,250);S(c,el(0,-62,132,30),'#3b7fc4',5);F(c,el(0,-58,118,23),AIR)}else{const q=P('M-132,-62C-126,-36 -70,-30 0,-30C70,-30 126,-36 132,-62L112,-2Q0,18 -112,-2Z');S(c,q,'#4f9fe4',8);L(c,P('M-131,-62C-122,-36 -70,-31 0,-31C70,-31 122,-36 131,-62'),'#8cc8f5',8)}c.restore()};


function aiRumah(dt){if(mode||me.path||me.makan||me.say)return;aiT-=dt;if(aiT>0)return;aiT=rnd(3.5,7.5);const s=S_.st,low=NB_.filter(k=>s[k]<(k==='suasana'?14:28));if(s.air<20&&punyaWC()&&R()<.8)return keWC();
  if(low.length&&R()<.65){const k=pick(low);me.talk(pick(KATA[k]));me.muka('open',2,{m:'sad'});return}
  if(me.bz&&R()<.6){if(me.eye==='closed')me.talk('Zzz…');return}
  const u=S_.items.filter(i=>ITEM[i.k].use&&!/^(petik|lemari|rias|masak|mandi|wc|kopi)$/.test(ITEM[i.k].use)&&abs(i.x-me.x)<900);
  if(u.length&&R()<.34){const q=pick(u);return ITEM[q.k].use==='hobi'?ITEM[q.k].use0&&pakai(q,ITEM[q.k].use0):pakai(q)}if(R()<.34)return me.talk(pick(KATA.biasa));
  me.walk(clamp(me.x+rnd(-330,330),150,Hm.W-150),rnd(660,790)).then(()=>{aiT=rnd(2,5)})}

async function pakai(it,u_){const I=u_?{...ITEM[it.k],use:u_}:ITEM[it.k],my=tok;it.gy=.35;
  if(I.use==='petik'){const ok=await me.walk(clamp(it.x+(me.x<it.x?-120:120),110,Hm.W-110),it.y+18);if(ok&&tok===my){me.dir=it.x>me.x?1:-1;petikKakek(it)}return}
  emit('pakai');
  if(!I.use){X.klik();return}
  if(PAKE[I.use])return PAKE[I.use](it,I,my);
  if(I.use==='nyala'){it.off=!it.off;X.klik();if(it.k==='tv'&&!it.off){await me.walk(clamp(it.x+130,120,Hm.W-120),Math.min(810,it.y+50));if(tok!==my)return;me.dir=-1;me.talk('Wah, sinetron!');me.muka('wow',2);naik('senang',3)}simpan();return}
  if(I.use==='duduk'||I.use==='tidur'){const ok=await me.walk(it.x+(it.k==='sofa'?pick([-46,46]):it.k==='sofapanjang'?pick([-100,0,100]):it.k==='kasur'?-10:0),it.y+16);if(!ok||tok!==my||!S_.items.includes(it))return;me.y=it.y+1;me.jump(560);me.bz=I.seat;X.lompat();me.land=()=>{it.gy=.3;X.pop();if(I.bunyi==='siram')jeda(1.6).then(()=>{if(me.bz){desis(.9,.35,900);me.talk(pick(['Jangan diintip!','Lega.','Lagi mikir di sini.']))}});me.land=null};if(I.use==='tidur'){await jeda(.9);if(me.bz){me.talk(sifat()>2?'Empuk. Punyaku.':'Empuk…');naik('senang',3);naik('energi',2)}}else{me.muka('happy',1.6);naik('senang',3)}aiT=rnd(7,12);return}
  const s=me.x<it.x?-1:1;const ok=await me.walk(clamp(it.x+s*(I.w/2+66),110,Hm.W-110),it.y+14);if(!ok||tok!==my)return;me.dir=-s;it.gy=.5;
  if(I.use==='kipas'){it.off=false;me.talk('A-a-a-a-a-a-aku robot!',2.6);me.muka('happy',2.6);const e=T+2.6;const f=()=>{if(T<e&&tok===my){me.eb=.55+sin(T*40)*.12;requestAnimationFrame(f)}};f();naik('senang',4)}
  if(I.use==='kulkas'){if(S_.kulkas===S_.hg){me.talk('Isinya tinggal es batu.');return}S_.kulkas=S_.hg;const k=pick(['klepon','pisang','doger','cilok','telur']);S_.food[k]=(S_.food[k]||0)+1;me.hold='fd:'+k;me.talk('Nemu '+FOOD[k].n+'!');me.muka('happy',1.6,{arm:1});X.menang();await jeda(1.8);me.hold=null;simpan()}
  if(I.use==='bakso'){if(S_.bks===S_.hg){me.talk('Baksonya habis, besok lagi.');return}S_.bks=S_.hg;S_.food.bakso=(S_.food.bakso||0)+1;X.ting();me.talk('Bakso gratis!');me.muka('happy',1.6,{arm:1})}
  if(I.use==='motor'){me.talk('Brum brum brum!');me.muka('happy',2);for(let i=0;i<8;i++){it.gy=.4;nada(70+i*9,.16,'sawtooth',.18,30);debu(it.x-s*90,it.y-10,3,'#b7a9b5');await jeda(.16)}naik('senang',5)}
  if(I.use==='gong'){for(const[f,v]of[[98,.5],[147,.2],[196,.12]])nada(f,2.2,'sine',v,-4);it.gy=.9;me.muka('wow',1.6);me.talk(pick(['Gooong!','Rapat dimulai.','Sekali lagi, ah.']));naik('senang',4);return}
  if(I.use==='musik'){me.talk('Goyang!');for(let i=0;i<12;i++){nada(pick([523,587,659,784,880]),.16,'square',.07);me.jump(210);me.dir*=-1;it.gy=.2;par({x:it.x+rnd(-60,60),y:it.y-120,vy:-110,vx:rnd(-40,40),l:1,k:'bintang',c:pick(['#ffd23f','#ff8fa8','#8fe4ff']),r:11});await jeda(.24)}me.muka('happy',1.4,{arm:1});naik('senang',6)}
}
// makan
let trayMakan=function(){mode='makan';const L_=Object.keys(FOOD).filter(k=>S_.food[k]>0);tray(`<div class="jdl"><b>Makan</b>Geser makanannya ke mulut ${esc(S_.nama)}.</div><div class="baris">${L_.map(k=>`<button class="ub" data-f="${k}">${ic('fd:'+k)}${FOOD[k].n}<em>${S_.food[k]}</em></button>`).join('')||'<p style="margin:8px">Dapur kosong.</p>'}<button class="ub" data-msk="1">${ic('ui:wajan')}Masak</button><button class="ub" data-toko="1">${ic('ui:toko')}Beli</button></div>`)};
function kasih(p,id,f){const m=FOOD[id];S_.food[id]--;p.stop();p.lx=p.ly=0;p.makan={id,b:0,t:.3,f:()=>{p.muka('happy',1.4);hati(p.x,p.y-190*p.s,4);p===me&&naik('air',-9);f&&f(m)}};if(mode==='makan')trayMakan()}
const BKSO='Kok baksonya banyak banget, ambil untungnya gimana ya?';
function makan(id){if(me.makan||!S_.food[id])return;if(id==='obatpkm'){if(!sakit())return void me.talk('Aku sehat. Jangan dicekokin.');return kasih(me,id,()=>minumObat())}if(S_.st.perut>=97){me.talk('Udah kenyang, perutku bulat.');me.muka('closed',1.4,{m:'flat'});return}
  kasih(me,id,m=>{const mth=mentah(id)&&!/^(tomat|timun|stroberi|nanas|semangka)$/.test(id);naik('perut',mth?Math.round(m.ny*.45):m.ny);if(mth){naik('air',-16);naik('senang',-3);toast(`${m.n} mentah nggak enak dimakan begitu saja. Masak dulu, yuk.`)}else naik('senang',m.sen||3);naik('bersih',-3);me.talk(id==='bakso'&&sifat()&&R()<.5?BKSO:mth?pick(['Mentah…','Perutku mules.','Ini harusnya dimasak.']):sifat()?sifat()>2?pick(['Hmm. Boleh.','Kurang garam. Lagi.','Nyam. Tambah.','Kremes!']):pick(['Nyam!','Enak banget!','Lagi, lagi!','Kremes!']):pick(['…enak.','…makasih.','Hangat.']));xp(1);betah(sifat()?1:4);if(m.en){naik('energi',sakit()?Math.min(enM(m),Math.max(0,55-S_.st.energi)):enM(m))}if(m.obat&&sakit()&&S_.sht.sk)toast('Jamunya anget, tapi ini butuh obat dari puskesmas.');else if(m.obat&&sakit()){S_.skt=0;toast('Badannya enakan. Sembuh!',1);X.naik()}if(id==='durian'){tambahH('mdur');if(kaliH('mdur')>2){naik('senang',-8);naik('air',-18);me.muka('dizzy',2.6);me.talk('Hik. Mabuk durian.',2.6);toast('Kebanyakan durian. Dua sehari cukup, ya.')}}lewat(JAM.makan);titahEmit('makan:'+(m.asal||id));emit('makan')})}
// mandi
let MND=null; // mandinya di mana: bak rendam terdekat kalau punya, kalau tidak bak biasa di dekatnya
async function mandi(t){const br=t&&t.k==='bakrendam'?t:S_.items.filter(i=>i.k==='bakrendam').sort((a,b)=>abs(a.x-me.x)-abs(b.x-me.x))[0];MND=br?{x:br.x,y:br.y-1,it:br}:{x:clamp(me.x,240,Hm.W-240),y:704};mode='mandi';alat='sabun';cam.manual=0;const my=tok;tray('<div class="jdl"><b>Mandi</b>Masuk bak dulu…</div>');const bx=MND.x,ok=await me.walk(bx,MND.it?Math.min(806,MND.y+26):704,340);if(tok!==my||mode!=='mandi')return;me.y=MND.y;me.jump(520);me.bz=MND.it?38:16;X.lompat();me.land=()=>{X.plung();for(let i=0;i<14;i++)par({x:bx+rnd(-90,90),y:MND.y-52,vx:rnd(-160,160),vy:rnd(-420,-160),g:1000,l:.8,k:'tetes',r:rnd(5,10)});me.land=null};trayMandi()}
const penuhBs=()=>me.foam.length>=36;
function trayMandi(){tray(`<div class="jdl"><b>${alat==='sabun'?penuhBs()?'Busanya sudah penuh':'Gosok pakai sabun':'Bilas pakai gayung'}</b>${alat==='sabun'?penuhBs()?'Ambil gayung, lalu bilas.':'Seret di badan sampai penuh busa.':me.foam.length?'Seret sampai busanya hilang.':'Belum ada busanya. Sabun dulu.'}</div><div class="baris" style="justify-content:safe center">${['sabun','gayung'].map(k=>`<button class="ub ${alat===k?'on':''}${k==='gayung'&&alat==='sabun'&&penuhBs()||k==='sabun'&&alat==='gayung'&&!me.foam.length?' ajak':''}" data-m="${k}">${ic('ui:'+k)}${k==='sabun'?'Sabun':'Gayung'}</button>`).join('')}</div>`)}
const dekatB=(x,y)=>abs(x-me.x)<140*me.s&&y<me.y-me.z+70&&y>me.y-me.z-250*me.s;
let gosokT=0;function gosok(x,y){if(!me.bz||!me.kena(x,y))return;const lx=x-me.x,ly=y-me.y+me.z;if(T<gosokT)return;gosokT=T+.045;me.eye='closed';me.et=.5;me.sv+=rnd(-.5,.5);
  if(alat==='sabun'){if(me.foam.length<36){me.foam.push({x:clamp(lx+rnd(-20,20),-72,72),y:clamp(ly+rnd(-20,20),-180,-40),r:rnd(9,19)});S_.st.bersih=Math.min(92,S_.st.bersih+1.4);hud();if(R()<.4)X.gosok();if(R()<.3)par({x,y,vx:rnd(-40,40),vy:rnd(-90,-30),l:1.1,k:'busa',r:rnd(4,9)});if(me.foam.length>=36){me.talk('Penuh busa! Ambil gayungnya.');X.pop();trayMandi()}}else{const f=pick(me.foam);f.r=clamp(f.r+rnd(-2,3),9,20);if(R()<.4)X.gosok();if(R()<.3)par({x,y,vx:rnd(-40,40),vy:rnd(-90,-30),l:1.1,k:'busa',r:rnd(4,9)})}}
  else{X.basah();gosokT=T+.09;for(let i=0;i<5;i++)par({x:x+rnd(-26,26),y:y-20,vx:rnd(-50,50),vy:rnd(60,220),g:900,l:.5,k:'tetes',r:rnd(5,10)});me.foam=me.foam.filter(f=>Math.hypot(f.x-lx,f.y-ly)>46);if(!me.foam.length&&!gosok.b){gosok.b=1;if(S_.st.bersih>=75)kinclong();else{me.talk('Belum bersih. Sabunin lagi, dong.');gosok.b=0;trayMandi()}}}}
async function kinclong(){S_.st.bersih=100;S_.sht.bau=0;naik('senang',6);me.muka('happy',1.8,{arm:1});me.talk(sifat()>2?'Aku memang selalu kinclong.':'Kinclong!');betah(2);X.menang();bintang(me.x,me.y-110,20);if(!kaliH('mandi'))xp(3);tambahH('mandi');emit('mandi');lewat(JAM.mandi);await jeda(1.2);gosok.b=0;Hm.batal()}
// hias
// Buntelnya minggir dulu supaya tidak menutupi barang yang mau digeser
function hias(){mode='hias';lepasP();HSK='';pilihB_=null;me.stop();trayHias();if(sceneName==='home')me.walk(Hm.W-(Hm.rl?90:62),642,360).then(ok=>{if(ok)me.dir=-1})}
// Barang yang lagi dipegang baru jadi tetap setelah dicentang. pilihA = keadaan sebelum dipindah, buat tombol batal
let pilihA=null,HSK='';
function ambilP(i,b=0){if(pilih&&pilih!==i)okP(1);if(pilih===i)return;pilih=i;pilihA={b,x:i.x,y:i.y,tg:i.tg,f:i.f,v:i.v,an:anaknya(S_.items,i).map(a=>[a,a.x,a.y])}}
function lepasP(){pilih=pilihA=null;$('#okp').hidden=true}
function okP(d){if(!pilih)return;const i=pilih,br=pilihA&&pilihA.b;lepasP();if(d||TENANG())i.gy=.3;else i.jt=.16;X.menang();if(br&&mode==='hias')Hm.br=i;if(!d)bintang(i.x,i.y-(i.tg||0)-ITEM[i.k].h/2,10);if(!d)trayHias();simpan()}
function batalP(){if(!pilih)return;const i=pilih,a=pilihA||{};lepasP();if(a.b){S_.items=S_.items.filter(o=>o!==i);S_.inv[i.k]=(S_.inv[i.k]||0)+1;turunin(S_.items)}else{for(const k of['x','y','tg','f','v'])a[k]===undefined?delete i[k]:i[k]=a[k];for(const[o,x,y]of a.an||[]){o.x=x;o.y=y}i.gy=.3}X.pop();trayHias();simpan()}
// tombol silang dan centang di kanan bawah, tepat di atas baki
document.body.insertAdjacentHTML('beforeend',`<div id="okp" hidden><button class="kue" data-ok="0" aria-label="Batal">${ic('ui:x')}</button><button class="kue" data-ok="1" aria-label="Taruh di sini">${ic('ui:cek')}</button></div>`);
$('#okp').onclick=e=>{const b=e.target.closest('button');if(!b)return;audio();b.dataset.ok==='1'?okP():batalP()};
function letakOk(){const e=$('#okp'),t=mode==='hias'&&pilih&&!tirai&&$('#lapis').hidden;if(e.hidden===!!t){e.hidden=!t;if(t)lukis(e)}if(!t)return;const r=$('#tray').getBoundingClientRect(),k=`${Math.round(innerWidth-r.right+4)}|${Math.round(innerHeight-r.top+12)}`;if(e._k!==k){e._k=k;const[a,b]=k.split('|');e.style.right=a+'px';e.style.bottom=b+'px'}}
function trayHias(){turunin(S_.items);const s=pilih&&S_.items.includes(pilih)?pilih:null,I=s&&ITEM[s.k];
  if(s)return $('#tray').classList.add('plh'),tray(`<div class="jdl"><b>${I.n}</b>Geser ke tempatnya, lalu centang.</div><div class="baris" style="justify-content:safe center">${I.vr?`<div class="wrs" role="group" aria-label="Warna">${I.vr.map((w,i)=>`<button class="wrn${(s.v|0)===i?' on':''}" data-h="warna|${i}" aria-label="Warna ${i+1}" style="--w:${w}"></button>`).join('')}</div>`:''}${I.w>40?`<button class="ub" data-h="flip">${ic('ui:flip')}Balik</button>`:''}${s.k==='petik'?S_.kis.s[5]?`<button class="ub" data-h="buangk">${ic('ui:x')}Buang</button>`:'':`<button class="ub" data-h="gudang">${ic('ui:gudang')}Simpan</button>`}${[['-14|0',90,'Kiri'],['0|-14',180,'Atas'],['0|14',0,'Bawah'],['14|0',-90,'Kanan']].map(([g,r,n])=>`<button class="ub gsr" aria-label="Geser ${n}" data-h="geser|${g}"><i style="transform:rotate(${r}deg)"></i></button>`).join('')}${s.k==='petik'?'':`<button class="ub" data-h="jual">${ic('ui:koin')}Jual ${jualI(s.k)}</button>`}</div>`);
  $('#tray').classList.remove('plh');
  // gudang dipilah menurut kategori yang sama dengan toko. Yang tampil cuma satu kelompok
  const G={};for(const k in S_.inv)if(S_.inv[k]>0&&ITEM[k])(G[ktgI(k)]||(G[ktgI(k)]=[])).push(k);const K_=Object.keys(KTG).filter(r=>G[r]);if(!G[HSK])HSK=K_[0]||'';
  const jm=r=>G[r].reduce((a,k)=>a+S_.inv[k],0);
  tray(`<div class="jdl"><b>Hias</b>${isiRumah()} dari ${muat()} barang</div><div class="hs"><div class="hsa"><button data-toko="1" class="ut">${ic('ui:toko')}Beli</button><button data-h="denah">${ic('ui:denah')}Denah</button><button data-h="ruang">${ic('dn:'+S_.dinding)}Ruangan</button><button data-h="rumah">${ic('ui:rumah')}Rumah</button><button data-h="rt">${ic('ui:rt')}Bu RT</button></div>
  ${K_.length?`<div class="hsg"><b>${KTG[HSK][0]}</b><div class="hsk" role="tablist">${K_.map(r=>`<button role="tab" aria-selected="${r===HSK}" aria-label="${KTG[r][0]}, ${jm(r)} barang" class="${r===HSK?'on':''}" data-hsk="${r}">${ic(KTG[r][2])}<em>${jm(r)}</em></button>`).join('')}</div></div><div class="baris">${G[HSK].sort((a,b)=>ITEM[a].p-ITEM[b].p).map(k=>`<button class="ub" data-pj="${k}">${ic('it:'+k)}<span>${ITEM[k].n}</span>${S_.inv[k]>1?`<em>${S_.inv[k]}</em>`:''}</button>`).join('')}</div>`:'<p class="hsn">Gudangnya kosong. Barang yang kamu beli muncul di sini.</p>'}</div>`)}
document.head.insertAdjacentHTML('beforeend',`<style>
#okp{position:fixed;z-index:5;display:flex;gap:9px}#okp[hidden]{display:none}#okp button{width:46px;height:44px;border-radius:15px;display:grid;place-items:center;background:var(--muda,#ff8fa8)}#okp button:first-child{background:#ff8fa8}#okp button:last-child{background:#d5f3c8;box-shadow:0 5px 0 #6cb86a,0 10px 18px rgba(75,33,54,.3)}#tray.plh .tutup{display:none}#okp canvas{width:27px;height:27px}
.ajak{animation:ajak .7s ease-in-out infinite alternate}@keyframes ajak{to{box-shadow:0 0 0 5px var(--kunyit);transform:translateY(-3px)}}@media(prefers-reduced-motion:reduce){.ajak{animation:none;box-shadow:0 0 0 5px var(--kunyit)}}
#tray:has(.hs){display:grid;grid-template-columns:minmax(0,1fr) 44px;gap:6px 8px;align-items:center}#tray:has(.hs) .jdl{max-width:none}#tray:has(.hs) .hs{grid-column:1/-1;grid-row:2}
.hs{display:grid;gap:8px;min-width:0}.hsa{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.hsa button{display:grid;justify-items:center;align-content:center;gap:1px;min-height:56px;border-radius:14px;background:#fff;box-shadow:inset 0 0 0 2px #f3d3da;font-weight:800;font-size:13.5px;line-height:1.1;padding:4px 2px;white-space:nowrap}.hsa canvas{width:28px;height:28px;border-radius:8px}.hsa .ut{background:var(--kunyit);box-shadow:none}
.hsg{display:flex;align-items:center;gap:10px;min-width:0}.hsg>b{font-size:14px;flex:none;width:74px;line-height:1.15}.hsk{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:3px;touch-action:pan-x}.hsk button{flex:none;display:flex;align-items:center;gap:3px;height:42px;padding:2px 9px 2px 5px;border-radius:21px;background:#fbe3e8}.hsk canvas{width:32px;height:32px}.hsk em{font-style:normal;font-weight:800;font-size:14px;color:var(--soft)}.hsk .on{background:var(--talas)}.hsk .on em{color:#fff}
#tray .hs .baris{grid-row:auto}.hs .baris .ub{width:82px;align-content:start}.hs .ub span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:30px}.hsn{margin:4px 4px 6px;font-size:15px}
@media(max-width:359px){.hsa{gap:4px}.hsa button{font-size:12px}}
@media(max-height:480px) and (orientation:landscape){.hs{grid-template-columns:auto minmax(0,1fr);gap:5px 12px}.hsa{grid-column:1;grid-row:1;grid-template-columns:repeat(5,auto)}.hsa button{display:flex;align-items:center;gap:5px;min-height:38px;padding:2px 8px}.hsa canvas{width:22px;height:22px}.hsg{grid-column:2;grid-row:1}.hs .baris,.hsn{grid-column:1/-1}.hsk button{height:36px}.hs .ub span{-webkit-line-clamp:1;min-height:0}#tray:has(.hs) .jdl b{display:inline;margin-right:8px}}
</style>`);
const URR='tamu kamar dapur mandi main taman lampu dinding karpet hias'.split(' '),URG=k=>URR.indexOf(ITEM[k].rg);
// barang kecil di atas meja tidak dihitung
const isiRumah=()=>S_.items.filter(i=>i.k!=='petik'&&!i.tg).length;
function pajang(k,x,y){if(isiRumah()>=muat()){X.kalah();toast(S_.rm==='kolong'?`Di kolong jembatan cuma muat ${muat()} barang.`:S_.rl<2?'Rumahnya sudah penuh. Cari rumah yang lebih besar lewat tombol Rumah.':'Rumahnya sudah penuh.');return}const z=ITEM[k].z;if(z==='w'&&S_.rm==='kolong'){X.kalah();toast('Mau digantung di mana? Di sini nggak ada dindingnya.');return}S_.inv[k]--;const it={k,x:x??clamp(cam.x+VW/2,120,Hm.W-120),y:y??(z==='w'?260:z==='r'?760:720)};if(ITEM[k].vr&&S_.wv[k])it.v=S_.wv[k];
  // barang kecil langsung dicarikan meja yang masih kosong di layar
  if(ITEM[k].at){if(x!==undefined)letakKecil(it,x,y,S_.items);else{const w=ITEM[k].w,m=S_.items.filter(s=>ITEM[s.k].pm&&!s.tg&&s.x>cam.x+40&&s.x<cam.x+VW-40).map(s=>[s,anaknya(S_.items,s).reduce((a,i)=>a+ITEM[i.k].w*.9,0)]).find(([s,n])=>n+w*.8<=ITEM[s.k].pm[1]*2);if(m){it.x=m[0].x-ITEM[m[0].k].pm[1]+m[1]+w*.45;it.y=m[0].y+.5;it.tg=ITEM[m[0].k].pm[0]}else batas(it)}}
  S_.items.push(it);if(!it.tg)batas(it);it.gy=.4;ambilP(it,1);X.pop();trayHias();emit('pasang');simpan();return it}
function batas(i,W=Hm.W){const I=ITEM[i.k];i.x=clamp(i.x,I.w/2+10,W-10-I.w/2);i.y=I.ct?I.h/2+38:I.z==='w'?clamp(i.y,I.h/2+60,560-I.h/2):clamp(i.y,I.z?660:632,I.z?795:808)}
$('#tray').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('tutup'))return;const d=b.dataset;audio();
  if(d.f&&!d.dg){if(!e.detail)return SOSL==='kasih'&&SOSP?kasihKe(SOSP,d.f):makan(d.f);geserYuk(b);return} // lewat papan ketik tetap bisa pakai Enter
  if(d.msk){X.klik();return bukaMasak()}
  if(d.toko){X.klik();const m=mode;bukaToko(m==='makan'?'makan':'perabot');tutup.f=()=>{if(m==='makan')trayMakan();if(m==='hias')trayHias()}}
  if(d.m){alat=d.m;X.klik();trayMandi()}
  if(d.hsk){HSK=d.hsk;X.klik();return trayHias()}
  if(d.pj)pajang(d.pj);
  if(d.h){X.klik();if(d.h==='rt')return bukaMisi('rt');if(d.h==='rumah')return bukaRumah();if(d.h==='denah'){bukaDenah(S_.imp);tutup.f=()=>{if(mode==='hias')trayHias()};return}if(d.h==='ruang'){bukaRuang();tutup.f=()=>{if(mode==='hias')trayHias()};return}if(!pilih)return;if(d.h==='buangk'){const i=pilih;lepasP();buangKardus(i);return trayHias()}if(d.h.startsWith('warna')){pilih.v=+d.h.split('|')[1];if(!pilih.v)delete pilih.v;S_.wv[pilih.k]=pilih.v|0;pilih.gy=.25;X.pop();trayHias();simpan();return}if(d.h.startsWith('geser')){const[,x,y]=d.h.split('|');geserB(pilih,pilih.x+ +x,pilih.y-(pilih.tg||0)+ +y);trayHias();simpan();return}if(d.h==='flip'){pilih.f=pilih.f?0:1;pilih.gy=.3}else{S_.items=S_.items.filter(i=>i!==pilih);if(d.h==='gudang')S_.inv[pilih.k]=(S_.inv[pilih.k]||0)+1;else koin(jualI(pilih.k),pilih.x,pilih.y-60);lepasP();turunin(S_.items)}trayHias();simpan()}
  if(d.go){X.klik();const g=d.go.split('|');tray();pergi(g[0],g[1])}
  if(d.bn)tanam(d.bn)});
// pindahkan satu barang; yang ada di atasnya ikut
function geserB(i,x,y){if(ITEM[i.k].at)return letakKecil(i,x,y,S_.items);const A_=anaknya(S_.items,i),x0=i.x;i.x=x;i.y=y;batas(i);for(const a of A_){a.x+=i.x-x0;a.y=i.y+.5}}
// seret dari baki ke dunia
let tarik=null;$('#tray').addEventListener('pointerdown',e=>{const b=e.target.closest('.ub');if(!b||!b.dataset.f&&!b.dataset.pj)return;tarik={k:b.dataset.f?'fd:'+b.dataset.f:'it:'+b.dataset.pj,x:e.clientX,y:e.clientY,b}});
addEventListener('pointermove',e=>{if(tarik&&!pegang){const dx=e.clientX-tarik.x,dy=e.clientY-tarik.y;if(dy<-10&&-dy>abs(dx)*.7||e.pointerType==='mouse'&&Math.hypot(dx,dy)>9){pegang={k:tarik.k};X.pop();tarik.b.dataset.dg=1}}if(pegang){pegang.sx=e.clientX;pegang.sy=e.clientY;const[x,y]=keDunia(e.clientX,e.clientY);pegang.x=x;pegang.y=y}});
// diketuk saja tidak dimakan: makanannya melompat ke atas sebagai contoh gerakannya
let gyT=-9;const namaMkn=()=>SOSL==='kasih'&&SOSP?nW(SOSP.id):S_.nama;
function geserYuk(b){X.klik();const v=b.querySelector('canvas');v&&v.animate&&v.animate([{transform:'none'},{transform:'translateY(-34px) scale(1.12)',offset:.55},{transform:'none'}],{duration:620,easing:'cubic-bezier(.3,1.3,.5,1)'});if(T-gyT>2.6){gyT=T;toast(`Geser makanannya ke mulut ${namaMkn()}.`)}}
const kenaMulut=(p,x,y)=>p.kena(x,y)||Math.hypot(x-p.x,y-(p.y-p.z-95*p.s))<125;
// mulutnya ngikut makanan yang lagi dipegang
function nganga(){if(!pegang||!pegang.x||!pegang.k.startsWith('fd:'))return;const p=SOSL==='kasih'&&SOSP||me;if(p.makan)return;const d=Math.hypot(pegang.x-p.x,pegang.y-(p.y-p.z-90));p.lx=clamp((pegang.x-p.x)/120,-1,1);p.ly=clamp((pegang.y-p.y+110)/120,-1,1);p.mo=clamp(1.3-d/190,0,1);if(abs(pegang.x-p.x)>40)p.dir=pegang.x>p.x?1:-1}
const lepas=e=>{if(pegang){const p=pegang;pegang=null;const b=tarik&&tarik.b;b&&setTimeout(()=>delete b.dataset.dg,0);const id=p.k.slice(3);if(p.k.startsWith('fd:')){const w=SOSL==='kasih'&&SOSP||me;w.lx=w.ly=0;if(!w.makan)w.mo=0;if(kenaMulut(w,p.x,p.y))w===me?makan(id):kasihKe(w,id);else if(T-gyT>2.6){gyT=T;toast(`Kurang dekat. Geser sampai ke mulut ${namaMkn()}.`)}}else if(p.y<H-140&&S_.inv[id]>0&&p.x){const I=ITEM[id];pajang(id,p.x,I.z?p.y:p.y+I.h/2)}}tarik=null};
addEventListener('pointerup',lepas);addEventListener('pointercancel',()=>{pegang=null;tarik=null});
const keDunia=(x,y)=>[x/SC+cam.x,y/SC+H-VH];

// ayam nyasar
function ayamMasuk(){ayam={x:Hm.W-130,y:650,z:0,dir:-1,t:0,run:1,hp:3,l:15,vz:0,tx:Hm.tgh,ty:740,j:0,s:1};X.petok();me.stop();me.muka('wow',1.6);me.talk('Ayam siapa itu?!');toast('Ada ayam nyasar! Ketuk 3 kali buat ngusir.')}
function stepAyam(a,dt,W,mud){a.t+=dt;a.l-=dt;if(a.vz||a.z>0){a.vz-=1400*dt;a.z=Math.max(0,a.z+a.vz*dt);if(!a.z)a.vz=0}const dx=a.tx-a.x,dy=a.ty-a.y,q=Math.hypot(dx,dy)||1,s=(a.kb?430:270)*dt;if(q<s+2){if(a.kb)return true;a.tx=rnd(240,W-240);a.ty=rnd(660,810)}else{a.x+=dx/q*s;a.y+=dy/q*s;if(abs(dx)>4)a.dir=dx>0?1:-1}a.j-=dt;if(mud&&a.j<0&&!a.kb){a.j=.75;if(S_.lumpur.length<9)S_.lumpur.push({x:a.x|0,y:a.y|0,r:a.dir*1.4})}if(a.l<0&&!a.kb){a.kb=1;a.tx=W-130;a.ty=640}}
function pukulAyam(a,x,y){a.hp--;a.vz=430;X.petok();for(let i=0;i<8;i++)par({x:a.x,y:a.y-50,vx:rnd(-160,160),vy:rnd(-200,-40),g:200,l:1,k:'bulu',r:rnd(7,13)});a.tx=rnd(160,Hm.W-160);a.ty=rnd(660,790);if(a.hp<=0){a.kb=1;a.tx=Hm.W-130;a.ty=640;S_.food.telur=(S_.food.telur||0)+1;tulis(a.x,a.y-90,'Dapat telur!');koin(1,a.x,a.y-40);emit('ayam');xp(2);me.muka('happy',1.6);me.talk('Hus! Hus!')}}

// Bu RT
const TEMA=[['Rumah adem',{tanaman:1,nyaman:2}],['Rumah nenek',{jadul:6,tanaman:2}],['Terang terus',{lampu:2,elektronik:2,nyaman:3}],['Bikin ngakak',{lucu:3,nyaman:3},['jadul',4]],['Kos modern',{elektronik:4,lampu:1},['jadul',2]],['Hutan kota',{tanaman:5,nyaman:3},['elektronik',2]],['Rasa sultan',{mewah:4,lampu:2},['lucu',1]]];
function tema(r){if(r<=TEMA.length)return TEMA[r-1];let s=r*7919;const n=m=>(s=(s*48271)%2147483647)%m,K=Object.keys(TAG).sort(()=>n(3)-1),o={};o[K[0]]=3+n(3);o[K[1]]=2+n(3);o[K[2]]=2+n(2);return['Tema kejutan '+r,o,[K[3],n(3)+1]]}
function syarat(){const[,m,x]=tema(S_.rt),n=t=>S_.items.filter(i=>ITEM[i.k].t.includes(t)).length;const L_=Object.entries(m).map(([t,k])=>({t:`${k} barang ${t} (ada ${n(t)})`,ok:n(t)>=k,k:t}));if(x)L_.push({t:`Maksimal ${x[1]} barang ${x[0]} (ada ${n(x[0])})`,ok:n(x[0])<=x[1],k:'no '+x[0]});L_.push({t:'Lantai bebas jejak ayam',ok:!S_.lumpur.length,k:'lumpur'},{t:`${S_.nama} nggak bau`,ok:S_.st.bersih>=50,k:'bau'});return L_}
const NILAI={kerupuk:'Kalengnya kosong nggak ini?',motor:'Kok motor diparkir di dalam?!',tv:'Volumenya kecilin kalau malam, ya.',galon:'Galonnya jangan lupa dibayar.',guci:'Asli atau dari pasar malam?',kipas:'Adem. Saya berdiri sini dulu.',gerobak:'Ini rumah atau warung?',dangdut:'Seleranya… berani.',lidah:'Lidah mertua. Awas tajam.',jam:'Jamnya kecepetan lima menit.',kalender:'Kalender gratisan. Saya juga punya.',kursi:'Kursinya masih kuat, tuh.',monstera:'Daunnya bolong semua, dimakan siapa?',ac:'Token listriknya kuat?',kasur:'Empuk. Boleh dicoba?',cermin:'Hmm, saya cantik juga.',gong:'Jangan dibunyiin malam-malam, ya.',ondel:'Kok dia ngelihatin saya terus?',tungku:'Apinya aman? Ada APAR?',noken:'Nokennya asli? Bagus.',tedung:'Payung di dalam rumah. Hujan, ya?',kamboja:'Wangi. Tapi kok merinding.',kristal:'Listriknya berapa ini?',sofasultan:'Saya berdiri saja. Takut lecet.',carano:'Isinya sirih, kan? Bukan permen?',gebyok:'Ukirannya halus. Kayak saya.',
 kursiplastik:'Ini punya RT, ya? Ada nomornya di bawah.',kursigoyang:'Awas buntut keinjek.',sofapanjang:'Muat satu RW ini.',lemaripajang:'Gelasnya buat tamu. Jangan dipakai sendiri.',telepon:'Masih bisa nelepon, tuh?',jamkukuk:'Kaget saya. Burungnya keluar.',lemaribaju:'Boleh saya intip? Nggak? Ya sudah.',ranjangkelambu:'Ini kamar atau panggung?',kasurtingkat:'Yang atas siapa?',bonekajumbo:'Lebih besar dari saya.',kompor:'Apinya dimatikan kalau pergi, ya.',ricecooker:'Nasinya jangan sampai kering.',gasmelon:'Regulatornya sudah dicek?',kulkasdua:'Isinya apa? Oh. Es batu.',bakrendam:'Bebeknya ikut mandi juga?',kloset:'Bersih. Saya apresiasi.',mesincuci:'Boleh nitip cucian?',dingdong:'Satu koin saja, ya. Buat tes.',piano:'Ini bisa main dangdut?',trampolin:'Plafonnya aman?',kolambola:'Ada yang ketinggalan sandal di dalam.',gitar:'Jangan genjreng lewat jam sepuluh.',bonsai:'Pohonnya kurang gizi, kah?',kaktus:'Dia senyum ke saya.',pisanghias:'Pisangnya mana?',lampulava:'Itu lampu apa sup?',lukisan:'Dua gunung, satu matahari. Klasik.',gunungan:'Wah. Kapan pagelarannya?',topeng:'Matanya ngikutin saya.',neon:'Kopinya mana?',permadani:'Saya copot sandal dulu.',tvlebar:'Sinetronnya jadi kelihatan pori-porinya.'};
async function inspeksi(){if(mode)Hm.batal();if(!lagiJam(8,20))return void toast('Bu RT terima panggilan jam 08.00 sampai 20.00.');lewat(JAM.rt);mode='rt';ayam=null;tray();$('#dock').hidden=true;me.stop();me.bz=0;const my=tok;const q=syarat(),ok=q.every(a=>a.ok),t=tamu=npc('rt',{x:Hm.W-130,y:650,spd:260});me.walk(Hm.tgh-60,770);X.tepuk();t.talk('Permisi! Bu RT mau lihat-lihat.');await jeda(2);
  const L_=S_.items.filter(i=>ITEM[i.k].z!=='r').sort(()=>R()-.5).slice(0,3).sort((a,b)=>b.x-a.x);
  for(const i of L_){const s=i.x<Hm.tgh?1:-1;await t.walk(clamp(i.x+s*(ITEM[i.k].w/2+60),110,Hm.W-110),ITEM[i.k].z?720:clamp(i.y+20,700,800));t.dir=-s;t.muka('wow',.8);i.gy=.4;t.talk(NILAI[i.k]||pick(['Hmm, boleh juga.','Ini beli di Mang Udin, ya?','Debunya dikit. Lumayan.','Saya catat, ya.']));await jeda(2.2)}
  await t.walk(Hm.tgh+110,775);t.dir=-1;me.dir=1;t.talk('Hmm… saya hitung dulu…');t.muka('closed',1.8,{m:'flat'});[0,.35,.7,1.05,1.3,1.5].forEach(a=>nada(220,.08,'square',.06,0,a));await jeda(2.1);if(tok!==my)return;
  if(ok){t.muka('happy',4,{arm:1});me.muka('happy',4,{arm:1});me.jump();t.talk('Lulus! Rumah teladan bulan ini!',3);X.menang();bintang(Hm.tgh+80,560,34);const k=20+Math.min(100,S_.rt*8);const g=Object.keys(ITEM).filter(i=>!ITEM[i].ms&&ITEM[i].p<=60+S_.rt*25&&!S_.inv[i]&&!S_.items.some(a=>a.k===i)),h=g.length?pick(g):null;await jeda(1.6);S_.rt++;koin(k,Hm.tgh+160,600);if(h)S_.inv[h]=(S_.inv[h]||0)+1;xp(26);catatH('ui:rt','Lulus penilaian Bu RT.');emit('rt');lembar('Lulus penilaian',null,()=>`<div class="hasil">${ic('ui:rt')}<strong>+${k} koin</strong><p>${h?`Dapat hadiah <b>${ITEM[h].n}</b>. Ada di gudang, pajang lewat Hias.`:'Warga satu RT ikut bangga.'}</p>${h?ic('it:'+h):''}<p>Tema berikutnya: <b>${tema(S_.rt)[0]}</b></p><div class="aksi"><button class="kue utama" data-a="tutup">Mantap</button></div></div>`)}
  else{const g=q.find(a=>!a.ok);t.muka('open',3,{m:'sad'});me.muka('open',3,{m:'sad'});X.kalah();t.talk(g.k==='lumpur'?'Ini jejak ayam di lantai. Belum lulus.':g.k==='bau'?`${S_.nama} belum mandi, ya? Belum lulus.`:g.k.startsWith('no')?`Kebanyakan barang ${g.k.slice(3)}. Belum lulus.`:`Barang ${g.k}-nya kurang. Belum lulus.`,3.4);await jeda(3.4)}
  await t.walk(Hm.W-130,645);if(tamu===t)tamu=null;mode=null;$('#dock').hidden=false}
AKSI.rt=()=>{if(S_.rm==='kolong'){X.kalah();toast('Bu RT nggak bisa nilai kolong jembatan. Cari rumah dulu, ya.');return}tutup.f=null;tutup();if(sceneName!=='home'){pergi('home');toast('Bu RT bisa dipanggil dari rumah.');return}inspeksi()};

// ---------- bersih-bersih & renovasi ----------
const kenaSampah=(x,y)=>S_.smp.find(s=>abs(s.x-x)<44+JARI&&y>s.y-58-JARI&&y<s.y+14+JARI);
function bersihin(s){me.walk(s.x+(me.x<s.x?-62:62),s.y+2,350).then(async ok=>{if(!ok||!S_.smp.includes(s))return;const my=tok;me.dir=s.x>me.x?1:-1;for(let i=0;i<3;i++){me.sv+=2.4;me.rot=.12;X.gosok();desis(.12,.3,1800);debu(s.x,s.y,5,'#c9b8a4');await jeda(.1);me.rot=0;await jeda(.12);if(tok!==my)return}
  S_.smp=S_.smp.filter(q=>q!==s);X.pop();me.muka('happy',1);naik('senang',2);let t='Bye, '+SMP[s.k].n+'!';if(R()<.35){const k=pick(['kayu','bata']);S_.bahan[k]++;tulis(s.x,s.y-90,'+1 '+k);t='Eh, ada '+k+' bekas. Simpan!'}else koin(1,s.x,s.y-50);if(!S_.smp.length)t=S_.rl?'Kinclong!':'Bersih! Tapi… kosong banget, ya.';me.talk(t);xp(3);emit('sampah');simpan()})}
Object.assign(Hm,{
 dock:()=>[['ui:perut','Makan',trayMakan],['ui:bersih','Mandi',mandi],['ui:wc','WC',keWC],['ui:tidur','Tidur',pilihTidur],['ui:bola','Main',()=>bisa('bola')&&pergi('bola')],['ui:hias','Hias',hias],['ui:toko','Toko',()=>bukaToko('perabot'),1],['ui:keluar','Keluar',()=>{mode='keluar';tray(`<div class="jdl"><b>Mau ke mana?</b></div><div class="baris" style="justify-content:safe center"><button class="ub" style="width:110px" data-go="yard">${ic('ui:halaman')}Halaman</button><button class="ub" style="width:110px" data-go="desa">${ic('ui:kampung')}Kampung</button></div>`)}]],
 masuk(o){turunin(S_.items);const pg=o==='pagi';if(pg)o=null;mode=null;ayam=null;tamu=null;lepasP();Object.assign(me,{x:o==='yard'?210:o==='desa'?Hm.W-210:Hm.W/2,y:o?700:750,z:0,bz:0,dir:o==='desa'?-1:1,foam:[],hold:null,s:1,karung:0,rot:0,ilang:0});if(o)me.walk(o==='yard'?Math.min(Hm.W/2-90,640):Math.max(Hm.W/2+90,Hm.W-640),740);tampil(1,1,0);ayamT=Math.min(ayamT,40);aiT=4;if(pg)sapaPagi()},
 keluar(){mode=null;pegang=null;lepasP()},
 batal(){if(mode==='tidur')return bangun();if(mode==='wc'){$('#dock').classList.remove('sbk');me.ilang=0;me.bz=0;me.stop()}if(mode==='mandi'){me.foam=[];alat=null;gosok.b=0;if(me.bz){me.bz=0;me.vz=300;me.z=20;me.walk(clamp((MND?MND.x:Hm.W/2)+(MND&&MND.it?190:140),110,Hm.W-110),775)}}if(pilih)okP(1);const br=mode==='hias'&&Hm.br;Hm.br=null;mode=null;pilihB_=null;me.lx=me.ly=0;tray();simpan();if(br)lihatBaru(br)},
 step(dt){me.dirt=clamp((45-S_.st.bersih)/60,0,.6);aiRumah(dt);if(tamu)tamu.step(dt);
  if(ayam){if(stepAyam(ayam,dt,Hm.W,1))ayam=null}else if(mode!=='rt'&&mode!=='mandi'&&!mode){ayamT-=dt;if(ayamT<0){ayamT=rnd(170,320);if(S_.tod<20)ayamMasuk()}}
},
 fokus(){return tamu&&!tamu.tl?tamu.x:me.x},
 draw(c,dt){const m=mode==='mandi',kd=diKardus(),A_=kd||me.ilang?[]:[{y:me.y,bz:m?0:me.bz,f:()=>gambarBuntel(c,me)}];if(m&&MND&&!MND.it)A_.push({y:703.5,f:()=>bak(c,MND.x,704,0)},{y:704.5,f:()=>bak(c,MND.x,704,1)});for(const s of S_.smp)A_.push({y:s.y,f:()=>gambarSampah(c,s)});
  const sk=SEKITAR('rumahku');for(const p of sk)A_.push({y:p.y,bz:p.bz,f:()=>petLain(c,p)});
  if(tamu)A_.push({y:tamu.y,f:()=>petLain(c,tamu)});if(TYL)A_.push({y:TYL.y,f:()=>gambarTuyul(c)});if(ayam)A_.push({y:ayam.y,f:()=>drawAyam(c,ayam)});
  gambarRuang(c,{W:Hm.W,km:Hm.km,rm:S_.rm,jd:Hm.jd,pt:Hm.pt,kunci:'home',rl:S_.rl,ex:S_.ex,rz:S_.rz,dinding:S_.dinding,lantai:S_.lantai,items:S_.items,lumpur:S_.lumpur,aktor:A_,isi:kd&&[kd,i=>buntelKd(c,i)]},dt);
  if(mode==='hias')gambarBayang(c);if(mode==='hias'){c.save();c.setLineDash([12,9]);c.lineDashOffset=-T*30;for(const i of pilih?[pilih]:[]){const[a,b,w,h]=kotakItem(i);L(c,rr(a-10,b-10,w+20,h+20,16),'#fff8ee',9);L(c,rr(a-10,b-10,w+20,h+20,16),'#7f61c4',5)}c.restore()}letakOk();
  for(const p of sk){label(c,p);balon(c,p)}balon(c,me);tamu&&balon(c,tamu);if(mode==='tidur')gambarTidur(c)},
 down(x,y){this.g=null;
  if(kenaTuyul(x,y)){pukulTuyul();return 1}
  if(ayam&&abs(x-ayam.x)<58+JARI&&y>ayam.y-ayam.z-120-JARI&&y<ayam.y+24+JARI){pukulAyam(ayam);return 1}
  if(mode==='mandi')return dekatB(x,y)?1:0; // di luar badannya, geserannya buat kamera
  if(mode==='hias'){let i=kenaItem(S_.items,x,y);if(pilih){const[a,b,w,h]=kotakItem(pilih);if(x>a-14&&x<a+w+14&&y>b-14&&y<b+h+14)i=pilih}if(i){const b_=pilih!==i;ambilP(i);this.g={i,dx:i.x-x,dy:i.y-(i.tg||0)-y};if(b_){X.klik();trayHias()}return 1}return 0}
  if(mode==='rt')return 1;
  if(!mode&&kenaSampah(x,y))return 0;
  const l=S_.lumpur.find(m=>Math.hypot(m.x-x,(m.y-y)*1.4)<36+JARI*1.3);if(l){this.sapu=1;this.sapuin(x,y);return 1}
  if(me.kena(x,y)){usap={x,y,d:0,n:0};return 1}},
 sapuin(x,y){const n=S_.lumpur.length;S_.lumpur=S_.lumpur.filter(m=>Math.hypot(m.x-x,(m.y-y)*1.4)>40+JARI*1.3);if(S_.lumpur.length<n){debu(x,y,6,'#c9a27a');X.gosok();koin(n-S_.lumpur.length,x,y-10)}},
 move(x,y){if(mode==='mandi')gosok(x,y);else if(this.g){geserB(this.g.i,x+this.g.dx,y+this.g.dy)}else if(this.sapu)this.sapuin(x,y);
  else if(usap){usap.d+=Math.hypot(x-usap.x,y-usap.y);usap.x=x;usap.y=y;me.stop();me.eye='happy';me.et=.6;me.lx=clamp((x-me.x)/60,-1,1);if(usap.d>130){usap.d=0;usap.n++;hati(x,y,2);nada(rnd(500,760),.1,'sine',.16,140);naik('senang',2);if(usap.n===3){emit('elus');if(kaliH('elus')<3)xp(1);tambahH('elus');betah(sifat()?1:4)}}}},
 up(x,y,k){if(this.g){this.g.i.gy=.25;X.jatuh();this.g=null;simpan()}this.sapu=0;if(usap){if(usap.d<30&&!usap.n&&k){me.jump();X.lompat();me.muka('happy',.9);me.talk(PK([['…?','(kaget)'],['Eh!','Hihi.','Maaf, ngalangin, ya?'],['Hihi!','Geli!','Apa?','Hap!'],['Apa.','Jangan pencet-pencet.','Aku bukan tombol.'],['Bikin janji dulu.','Ada perlu apa?','Kuku kamu dipotong, dong.']],sifat()))}usap=0;me.lx=0}},
 tap(x,y){if(mode==='tidur'){if(me.kena(x,y)||me.rot&&Math.hypot(x-me.x,y-me.y+60)<120)bangun();return}if(mode==='hias')return void ketukBayang(x,y);if(mode&&mode!=='makan')return;const sm=kenaSampah(x,y);if(sm)return bersihin(sm);const tm=SEKITAR('rumahku').find(p=>p.kena(x,y));if(tm)return BR.ketuk(tm);for(const[px_,t]of Hm.pt)if(abs(x-px_)<80+JARI*.5&&y>250&&y<660){me.walk(px_,650,340).then(o=>o&&pergi(t==='Halaman'?'yard':'desa'));return}
  const i=kenaItem(S_.items.filter(i=>ITEM[i.k].z!=='r'),x,y);if(i){aiT=7;return pakai(i)}if(y>610){aiT=6;par({x,y:Math.max(650,y),l:.4,k:'cincin',r:14,vr:0,rot:0});me.walk(clamp(x,90,Hm.W-90),clamp(y,650,800),320)}}
});
ADEGAN.home=Hm;

// ---------- kegunaan perabot baru ----------
const deketin=async(it,I,my)=>{const s=me.x<it.x?-1:1,ok=await me.walk(clamp(it.x+s*(Math.min(I.w/2,120)+58),110,Hm.W-110),Math.min(806,it.y+16));if(!ok||tok!==my||!S_.items.includes(it))return 0;me.dir=-s;it.gy=.4;return s||1};
const notM=(it,n,k=['#ffd23f','#ff8fa8','#8fe4ff'])=>{for(let i=0;i<n;i++)par({x:it.x+rnd(-50,50),y:it.y-(it.tg||0)-70,vy:-110,vx:rnd(-40,40),l:1,k:'bintang',c:pick(k),r:10})};
const PAKE={
 async angetin(it,I,my){if(!await deketin(it,I,my))return;for(let i=0;i<5;i++){it.gy=.08;desis(.2,.07,420);await jeda(.24);if(tok!==my)return}for(let i=0;i<3;i++)nada(1240,.12,'square',.07,0,i*.2);me.talk(pick(['Pinggirnya panas, tengahnya dingin.','Ting! Eh, nggak ada isinya.','Telur jangan dimasukin. Aku pernah.']));naik('senang',3)},
 async kopi(it,I,my){if(!await deketin(it,I,my))return;desis(1,.16,1700);it.gy=.3;await jeda(1.1);if(tok!==my)return;if(kaliH('kopi')){me.talk(pick(['Satu gelas aja sehari. Kata Bu RT.','Aku udah melek banget.']));return}tambahH('kopi');naik('energi',6);naik('air',-10);me.muka('wow',1.4);me.talk(pick(['Melek!','Pahit. Kayak hidupku dulu.','Sekarang jantungku ngebut.']));simpan()},
 async barbel(it,I,my){if(!await deketin(it,I,my))return;if(S_.st.energi<12)return void me.talk('Nanti. Angkat badan sendiri aja berat.');for(let i=0;i<4;i++){me.muka('kencang',.5,{arm:1});me.sv+=3;nada(150+i*26,.14,'square',.09,40);tulis(me.x,me.y-200,['satu','dua','dua','…dua'][i],'#fff8ee');await jeda(.55);if(tok!==my)return}tenaga(3);naik('senang',6);me.muka('dizzy',1.2);me.talk(pick(['Lihat ototku. Lihat.','Besok lagi. Atau lusa.','Yang gerak cuma perutku.']))},
 async radio(it,I,my){if(!await deketin(it,I,my))return;me.talk(pick(['Lagu kesukaan Wak Kosim!','Kresek kresek… nah, dapat.','Ini berita atau dangdut?']));for(let i=0;i<8;i++){nada(pick([392,440,523,587,659]),.2,'triangle',.08);it.gy=.12;if(i%2)notM(it,1);await jeda(.22);if(tok!==my)return}me.muka('happy',1.4);naik('senang',4)},
 async telepon(it,I,my){if(!await deketin(it,I,my))return;for(let i=0;i<2;i++){for(let j=0;j<8;j++)nada(j%2?1180:980,.05,'square',.05,0,i*.6+j*.05);it.gy=.3}await jeda(1.3);if(tok!==my)return;me.talk(pick(['Halo? Salah sambung.','Iya. Iya. Oke. Siapa ini?','Halo, pesan bakso satu.','Nggak ada yang ngomong…']),2.4);naik('sosial',3)},
 async lemari(it,I,my){if(await deketin(it,I,my)){X.pop();bukaLemari()}},
 async rias(it,I,my){if(await deketin(it,I,my)){me.muka('happy',1.2);X.ting();bukaLemari('muka')}},
 async masak(it,I,my){if(await deketin(it,I,my)){desis(.4,.2,1500);bukaMasak()}},
 mandi(it){mandi(it)},
 async air(it,I,my){if(!await deketin(it,I,my))return;it.ar=1.6;desis(1.5,.22,2400);naik('bersih',4);me.talk(pick(['Seger!','Cuci tangan dulu.','Airnya nyala!']))},
 async putar(it){X.klik();for(let i=0;i<20;i++){it.pt=(it.pt||0)+(20-i)*.035;await jeda(.03)}me.talk(pick(['Kita di mana?','Kampung kita nggak ada di sini.','Ini semua laut?']));naik('senang',2)},
 async nasi(it,I,my){if(!await deketin(it,I,my))return;X.ting();me.talk(pick(['Nasinya sudah matang!','Kerak nasinya buat aku.','Jangan dibuka dulu!']));naik('senang',2)},
 async cuci(it,I,my){if(!await deketin(it,I,my))return;it.pc=4;me.talk('Muter… muter… muter…',3);me.eye='dizzy';me.et=3;for(let i=0;i<14;i++){it.gy=.16;desis(.16,.12,700+i%2*500);await jeda(.24);if(tok!==my)return}X.ting();naik('bersih',5)},
 async gitar(it,I,my){if(!await deketin(it,I,my))return;const A_=[[196,247,294,392],[220,262,330,440],[147,220,294,370],[196,247,294,392]];for(const k of A_){k.forEach((f,i)=>nada(f,.7,'triangle',.11,0,i*.05));it.gy=.2;notM(it,1);await jeda(.55);if(tok!==my)return}me.muka('happy',1.6);me.talk(pick(['Fals dikit, biar.','Terima saweran.']));naik('senang',5)},
 async main(it,I,my){if(!await deketin(it,I,my))return;me.muka('wow',2.4);for(let i=0;i<9;i++){nada(pick([523,659,784,988,1175]),.07,'square',.06);it.gy=.1;await jeda(.16);if(tok!==my)return}const m=R()<.5;me.talk(m?pick(['Menang!','Rekor baru!']):pick(['Kalah. Sekali lagi!','Tombolnya macet!']));m?(X.menang(),notM(it,5)):X.kalah();naik('senang',6)},
 async lompat(it,I,my){const ok=await me.walk(it.x,it.y+16);if(!ok||tok!==my||!S_.items.includes(it))return;me.y=it.y+1;me.jump(560);me.bz=I.seat;X.lompat();for(let i=0;i<5;i++){await jeda(.62);if(tok!==my||!me.bz)return;me.jump(620+i*50);it.gy=.3;nada(300+i*80,.16,'sine',.2,200);me.muka('happy',.8,{arm:1})}naik('senang',7);aiT=2}
};
document.head.insertAdjacentHTML('beforeend',`<style>.wrs{flex:none;display:grid;grid-auto-flow:column;grid-template-rows:auto auto;gap:6px;align-content:center;padding:0 4px}.wrn{width:32px;height:32px;border-radius:11px;background:var(--w);box-shadow:inset 0 0 0 2.5px rgba(75,33,54,.16)}.wrn.on{box-shadow:inset 0 0 0 3px #fff8ee,0 0 0 3px var(--talas)}</style>`);
