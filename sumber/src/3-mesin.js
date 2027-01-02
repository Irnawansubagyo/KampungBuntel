// ===================================================================
// MESIN: kamera, suara, simpanan, aktor, partikel, UI umum
// ===================================================================
const $=s=>document.querySelector(s),cv=$('#stage'),C=cv.getContext('2d',{alpha:false});
// main bareng: diisi oleh 9-bareng.js di versi web, kosong di versi lain
let BR=null,CR=null;const SEKITAR=w=>BR?BR.sekitar(w):[];const label=(c,p)=>{c.font='800 19px Fredoka,sans-serif';c.textAlign='center';c.lineJoin='round';c.lineWidth=6;c.strokeStyle='#4b2136';c.fillStyle='#fff8ee';c.strokeText(p.nama,p.x,p.y+30);c.fillText(p.nama,p.x,p.y+30)};
// JARI: kelonggaran sentuhan. Jari lebih besar dari mouse, jadi sasaran kecil diperlebar.
const SENTUH=matchMedia('(pointer:coarse)').matches;let JARI=SENTUH?20:0,FR=0;let MUTU=2,SAT=0,SAB=0;let DPR=1,SC=1,VW=900,VH=900,RS=1,T=0,scene=null,sceneName='',S_=null,me=null,tok=0;
const cam={x:0,tx:0,manual:0,f:null,lw:null,st:0};
// H = batas bawah layar di dunia. Biasanya 900, tapi naik saat ada baris tombol,
// supaya lantai dan semua yang bisa diketuk selalu berada di atas tombol.
let H=900,Ht=900,SC0=1,Z=1,Zt=1,menata=0;
function ukurBawah(){const a=$('#dock'),b=$('#tray'),k=$('#bawah');const d=$('#dlg'),dl=d&&!d.hidden?d.firstChild.offsetHeight+26:0,h=dl?Math.max(dl,scene&&scene.bawah&&scene!==ADEGAN.judul?scene.bawah+SAB:0):(a.hidden&&b.hidden?scene&&scene.bawah?scene.bawah+SAB:0:k.offsetHeight);if(menata&&h){const t=innerHeight-h-SAT-10;Zt=clamp(clamp(t/(846*SC0),.42,1)*ZT_,.36,1.8);const s=SC0*Zt;Ht=Math.max(900,850+h/s);const v=innerHeight/s;if(ZT_>1)Ht=clamp(ZTY+v/2,Math.min(v,Ht),Ht)}else{const z_=bisaZoom();Zt=scene&&scene.zum||(z_?Math.max(ZU,zMn()):1);const s=SC0*Zt;Ht=900+(h?clamp(h/s-(Zt>1?20:52),0,innerHeight/s*(dl?.46:.3)):0);/* layar jauh lebih tinggi dari dunianya: sisanya dibagi ke langit dan tanah */if(z_&&!dl){const v=innerHeight/s;if(v>Ht)Ht+=(v-Ht)*.34}}}
// ZOOM pakai dua jari. ZU diingat per perangkat, ZT_ cuma waktu menata rumah
const ZMIN=.5,ZMAX=1.6;let ZT_=1,ZTY=450,ZU=(()=>{let z=0;try{z=+localStorage.getItem('buntel-zoom')}catch(e){}return z>=ZMIN&&z<=ZMAX?z:innerHeight>innerWidth?.8:1})();
// paling jauh sampai seluruh tempatnya kelihatan, supaya pinggir layar tidak kosong
const zMn=()=>scene?Math.max(ZMIN,Math.min(1,innerWidth/SC0/(scene.w-(scene.x0||0)))):ZMIN;
const bisaZoom=()=>!!scene&&!scene.zum&&['home','yard','desa','tamu','circle','rumahteman'].includes(sceneName)&&mode!=='lomba'&&mode!=='temu';
function setZoom(z,x=innerWidth/2,y=innerHeight/2){if(!bisaZoom())return;const wx=x/SC+cam.x,wy=y/SC+H-VH;if(menata){const d=Zt/ZT_;ZT_=clamp(z/d,.7,1.8);ZTY=wy}else{ZU=clamp(z,zMn(),ZMAX);try{localStorage.setItem('buntel-zoom',ZU.toFixed(3))}catch(e){}}ukurBawah();Z=Zt;skala();H=Ht;cam.manual=10;const X0=scene.x0||0,W=scene.w;cam.tx=cam.x=W-X0<=VW?(W+X0-VW)/2:clamp(wx-x/SC,X0,W-VW)}
const skala=()=>{SC=SC0*Z;VW=innerWidth/SC;VH=innerHeight/SC};
function ukur(){DPR=Math.min(MUTU,devicePixelRatio||1);{const q=document.createElement('i');q.style.cssText='position:fixed;visibility:hidden;padding:var(--sat) 0 var(--sab)';document.body.append(q);const s=getComputedStyle(q);SAT=parseFloat(s.paddingTop)||0;SAB=parseFloat(s.paddingBottom)||0;q.remove()}const w=innerWidth,h=innerHeight;cv.width=w*DPR;cv.height=h*DPR;tahG=0;gbrU=1;SC0=Math.max(h/900,w/1580);skala();ukurBawah();if(scene)kamera(1);RS=RSK();rsT=0}
// TINGKAT GAMBAR: [ketajaman, bingkai per detik]. Mulai dari yang paling bagus; kalau HP-nya tidak kuat, turun satu tingkat.
// 30 bingkai yang rata terasa lebih mulus daripada 45 yang loncat-loncat, jadi kecepatannya dikunci dulu sebelum gambarnya diburamkan.
// Hasilnya diingat 3 hari supaya besok tidak berat lagi di menit pertama, sesudah itu dicoba naik setingkat.
const TKG=[[2,60],[1.5,60],[1.5,30],[1.25,30],[1,30]];let TK=(()=>{try{const[i,t]=JSON.parse(localStorage.getItem('buntel-gambar'));if(TKG[i])return Date.now()-t>2592e5?Math.max(0,i-1):i}catch(e){}return 0})();MUTU=TKG[TK][0];
function turunTk(){const d=devicePixelRatio||1,w=i=>Math.min(TKG[i][0],d)+'|'+TKG[i][1],a=w(TK);let i=TK+1;while(TKG[i]&&w(i)===a)i++;if(!TKG[i])return;TK=i;const m=Math.min(TKG[i][0],d);MUTU=TKG[i][0];if(m!==DPR)ukur();try{localStorage.setItem('buntel-gambar',JSON.stringify([i,Date.now()]))}catch(e){}}
// waktu tombol atau jendela baru muncul, dunia di belakangnya berhenti digambar sebentar supaya HP bisa mengurus yang baru dulu
let tahG=0,gbrU=1;const tahan=ms=>{tahG=Math.max(tahG,performance.now()+ms)};
// KETAJAMAN: gambar simpanan (latar, perabot) dibuat ulang pelan-pelan sesudah zoom berhenti, satu per bingkai.
// Selama itu gambar lama tetap dipakai, jadi tidak ada kedip dan HP tidak kerja sekaligus.
const RSX=SENTUH?2:3,LPX=SENTUH?8e6:12e6;let rsT=0,jtT=1,jtS=4;const RSK=()=>clamp(SC*DPR,.6,RSX);
function tajamStep(dt){jtT=1;jtS=4;if(Z!==Zt||typeof JR_!=='undefined'&&JR_.size>1||abs(RSK()/RS-1)<.04){rsT=0;return}rsT+=dt;if(rsT>.22){RS=RSK();rsT=0}}
const basi_=(a,b)=>!a||b>a*1.12||b<a*.6;
// cache gambar statis
const lap=new Map(),spr=new Map(),UBN=new Map();
function lapis_(k,w,h,f){let v=lap.get(k);const r=Math.min(RS,Math.sqrt(LPX/(w*h)));if(v&&jtT>0&&basi_(v._r,r)){jtT--;v=0}if(!v){lap.delete(k);/* buang yang sudah tidak kepakai supaya memori HP tetap lega */let n=w*h*r*r;for(const l of lap.values())n+=l.width*l.height;for(const[q,l]of lap)if(n>LPX*1.3&&(l._f||0)<FR-3){n-=l.width*l.height;l.width=0;lap.delete(q)}v=document.createElement('canvas');v._r=r;v.width=w*r;v.height=h*r;const c=v.getContext('2d');c.scale(r,r);RATA=1;try{f(c)}finally{RATA=0}lap.set(k,v)}v._f=FR;return v}
// tempel: gambar kecil yang bentuknya tetap (awan, sampah, buah jatuh) disimpan sekali, lalu tinggal ditempel. kotak = [x,y,lebar,tinggi]
const TPL_=new Map();function tempel(c,k,[x,y,w,h],f,z=1){let v=TPL_.get(k);const r=Math.min(3,RS*z);if(!v||basi_(v._r,r)){if(!v&&TPL_.size>=60)TPL_.delete(TPL_.keys().next().value);v=document.createElement('canvas');v._r=r;v.width=Math.ceil(w*r);v.height=Math.ceil(h*r);const g=v.getContext('2d');g.scale(r,r);g.translate(-x,-y);f(g);TPL_.set(k,v)}c.drawImage(v,x,y,v.width/r,v.height/r)}
function sprite(k,flip,w=0){const id=k+(w?'#'+w:'')+(flip?'!':'');let v=spr.get(id);if(v&&jtS>0&&basi_(v._r,RS)){jtS--;v=0}if(!v){const I=ITEM[k],pw=I.w+44,ph=I.h+44;v=document.createElement('canvas');v._r=RS;v.width=pw*RS;v.height=ph*RS;const c=v.getContext('2d');c.scale(RS,RS);c.translate(pw/2,I.z?ph/2:ph-16);if(flip)c.scale(-1,1);I.g(c,I.vr&&I.vr[w]);v._w=pw;v._h=ph;v._o=I.z?ph/2:ph-16;if(spr.size>170)for(const k of[...spr.keys()].slice(0,40))spr.delete(k);spr.set(id,v)}return v}
// latar panjang dipotong jadi ubin 600 satuan, dibuat saat mau kelihatan. Hemat memori HP dan tetap tajam.
const UB=600;
// kejenuhan warna latar dikurangi sekali saja waktu ubinnya dibuat, jadi tidak ada beban tiap bingkai
const REDAM={desa:.2,halaman:.16,jauh:.2};
const redamK=(v,a)=>{const g=v.getContext('2d'),u=document.createElement('canvas');u.width=v.width;u.height=v.height;u.getContext('2d').drawImage(v,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='saturation';g.globalAlpha=a;g.fillStyle='#8a8178';g.fillRect(0,0,v.width,v.height);g.globalAlpha=1;g.globalCompositeOperation='destination-in';g.drawImage(u,0,0);g.restore();u.width=0};
function gambarBg(c,k,W,f){const m=k+musimK()+(S_?S_.rm:''),n=Math.ceil(W/UB),n0=k==='desa'?Math.floor(X0D/UB):0,a=clamp(Math.floor(cam.x/UB),n0,n-1),b=clamp(Math.floor((cam.x+VW)/UB),n0,n-1);let baru_=0;
  const ambil=i=>{const id=m+'#'+i;let v=UBN.get(id);if(v&&!(jtT>0&&basi_(v._r,RS))){UBN.delete(id);UBN.set(id,v);return v}if(v)jtT--;baru_=1;v=document.createElement('canvas');v._r=RS;const x0=i*UB-1;v.width=Math.ceil((UB+2)*RS);v.height=Math.ceil(900*RS);const g=v.getContext('2d');g.scale(RS,RS);g.translate(-x0,0);UB_=[x0,x0+UB+2];JENDELA.length=0;RATA=1;try{f(g,W)}finally{UB_=null;RATA=0}if(REDAM[k])redamK(v,REDAM[k]);const L_=lampuJ[k]||(lampuJ[k]=[]);for(const j of JENDELA)if(!L_.some(l=>l[0]===j[0]&&l[1]===j[1]))L_.push([...j]);UBN.delete(id);UBN.set(id,v);while(UBN.size>Math.ceil(VW/UB)+(RS>1.5?2:3))UBN.delete(UBN.keys().next().value);return v};
  for(let i=a;i<=b;i++)c.drawImage(ambil(i),i*UB-1,0,UB+2,900);
  if(H>900.5){c.save();c.beginPath();c.rect(cam.x-4,899,VW+8,H-896);c.clip();for(let i=a;i<=b;i++){const v=ambil(i);c.drawImage(v,0,v.height-3,v.width,2,i*UB-1,898,UB+2,H-894)}c.restore()}
  cipratan(c);
  // siapkan ubin tetangga lebih dulu supaya jalannya tidak tersendat
  const lj=me&&me.path&&abs(me.path.x-me.x)>300?me.dir:0;if(!baru_&&FR%(lj?3:12)===0){const u=lj>0||!lj&&cam.x+VW>b*UB+UB*.55?b+1:lj<0||cam.x<a*UB+UB*.45?a-1:n0-1;if(u>=n0&&u<n)ambil(u)}}
const lantaiBawah=(c,v,W)=>{if(H<=900.5)return;c.save();c.beginPath();c.rect(cam.x-4,899,VW+8,H-896);c.clip();c.translate(0,1800);c.scale(1,-1);c.drawImage(v,0,0,W,900);c.restore()};
// pet selain punya pemain digambar ulang tiap 3 bingkai saja; posisinya tetap mulus
const PCH=new WeakMap();
function petLain(c,p){if(p.x<cam.x-170||p.x>cam.x+VW+170)return;if(p.z>3&&!p.bz||p.rot||p.em||p.s>1.4)return drawPet(c,p);const r=Math.min(SC*DPR,2)*p.s;let q=PCH.get(p);const w=Math.ceil(290*r),h=Math.ceil(430*r);if(!q||q.v.width!==w){const v=document.createElement('canvas');v.width=w;v.height=h;PCH.set(p,q={v,n:(R()*3|0),k:-9})}
  if(FR-q.k>=3||p.eye!==q.e){q.k=FR+(q.k<0?q.n-2:0);q.e=p.eye;const g=q.v.getContext('2d'),o=Object.create(p);o.x=o.y=0;o.s=1;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.setTransform(r,0,0,r,145*r,395*r);if(p.bz)o.z=p.z/p.s;drawPet(g,o)}
  c.drawImage(q.v,p.x-145*p.s,p.y-395*p.s,290*p.s,430*p.s)}
const layarnya=()=>C.setTransform(DPR,0,0,DPR,0,0);
const dunia=()=>C.setTransform(SC*DPR,0,0,SC*DPR,-cam.x*SC*DPR,-(H-VH)*SC*DPR);
function kamera(inst,dt=.016){const nt=mode==='hias'||mode==='hiasC'?1:0;if(nt!==menata){menata=nt;ZT_=1;document.body.classList.toggle('nata',!!nt);ukurBawah()}
  if(Z!==Zt&&(inst||!pegang&&!(ptr&&ptr.h))){const cx=cam.x+VW/2,tx=cam.tx+VW/2;Z=inst||abs(Zt-Z)<.002?Zt:lerp(Z,Zt,1-Math.pow(.0009,dt));skala();cam.x=cx-VW/2;cam.tx=tx-VW/2}
  if(inst)H=Ht;else if(!pegang&&!(ptr&&ptr.h))H=abs(Ht-H)<.5?Ht:lerp(H,Ht,1-Math.pow(.0009,dt));const W=scene.w;let t=cam.tx;const X0=scene.x0||0,jepit=t=>W-X0<=VW?(W+X0-VW)/2:clamp(t,X0,W-VW);
  if(!cam.manual&&!menata&&scene.fokus!==false&&me){const lw=SOSP||DLG&&DLG.o.p!==me&&DLG.o.p||null,f=lw?(me.x+lw.x)/2:scene.fokus?scene.fokus():me.x,m=lw?VW*.02:VW*.18;
   if(mode!=='lomba')return void ikuti(f,m,lw,inst,dt,jepit);
   const cx=cam.tx+VW/2;if(inst)t=f-VW/2;else if(f<cx-m)t=f+m-VW/2;else if(f>cx+m)t=f-m-VW/2}else cam.f=null;cam.tx=jepit(t);cam.x=inst?cam.tx:lerp(cam.x,cam.tx,1-Math.pow(.004,dt))}
// Kamera ikut jalan secepat yang diikuti (cam.st = seberapa lengket), jadi secepat apa pun larinya dia tidak pernah keluar layar.
// Waktu lari, kameranya geser sedikit ke depan supaya kelihatan dia mau ke mana. Waktu diam, dia boleh gerak kecil tanpa kameranya ikut goyang.
function ikuti(f,m,lw,inst,dt,jepit){if(inst){cam.f=f;cam.lw=lw;cam.st=0;cam.x=cam.tx=jepit(f-VW/2);return}
  const df=cam.f===null||cam.lw!==lw||abs(f-cam.f)>400?0:f-cam.f,v=abs(df)/Math.max(dt,.001),lari=v>90;cam.f=f;cam.lw=lw;cam.st=lerp(cam.st||0,lari?1:0,1-Math.exp(-dt*(lari?16:7)));
  let c=cam.x+VW/2+df*cam.st;const d0=abs(f-c),tj=lari?f+(lw||f!==me.x?0:Math.sign(df)*VW*.13):clamp(c,f-m,f+m);
  c=lerp(c,tj,1-Math.exp(-dt*(d0>VW*.4?7:lari?3.4:4.5)));cam.x=cam.tx=jepit(c-VW/2)}

// ---------------- SIMPANAN ----------------
const COBA=/[?&]coba(?:[=&]|$)/.test(location.search),KUNCI=COBA?'buntel-coba':'buntel-v1';let MBB=0/* main bebas di ruang coba, lihat 7a-coba.js */,db=null,kotor=false,simpanDi='browser ini',lokal=true;
const baru=()=>({v:1,id:Math.random().toString(36).slice(2),t:0,nama:'Buntel',d:{w:'lapis',t:'kucing',e:'kucing',c:'polos',m:'bulat',h:'mungil',a:'polos'},st:{perut:22,bersih:60,senang:34,energi:42,sosial:45,air:72,suasana:26},bt:0,vv:2,pj:1,skt:0,br:0,kgt:0,hri:hriBaru(),ah:{},rsp:{},gr:{},gp:{},rpr:[],rwt:[0,0],kdm:null,hb:{},ngk:0,dk:{},tau:{},sos:null,kal:null,pb:null,nunggu:[],km:1,jk:1,hg:1,koin:15,bank:0,byr:'tunai',shu:0,utang:null,gad:[],rm:'gubuk',rp:['gubuk'],rd:{},tpl:{},kop:0,tyl:0,skl:sklBaru(),sls:{},ex:0,rz:{},wv:{},krj:krjBaru(),skn:0,krn:0,xp:0,lv:1,rl:0,smp:[],ikn:{},srg:{},kol:{},lmb:null,inv:{},items:[],dn:['lapuk'],lt:['tanah'],dinding:'lapuk',lantai:'tanah',baju:[],wear:{},emt:[],ni:0,food:{pisang:1,klepon:1},plot:Array(18).fill(0),gali:8,crt:crtBaru(),cv:2,kis:kisBaru(),kunci:{},peti:0,gl2:1,sl:{},pin:'',bantu:0,tut:0,gelar:[],hr:null,mg:null,ms:null,circle:null,bahan:{kayu:0,bata:0},h0:0,lihat:0,imp:'',impd:{},idb:{},album:{},rt:1,fr:{kumis:0,sri:0,ucup:0,rt:0},salam:{},best:{},pnc:pncBaru(),lh:lhBaru(),pbb:{r:0,t:0},pjk:0,pjb:0,umf:{},bsi:{},bbh:bbhBaru(),jrg:0,glt:gltBaru(),sht:shtBaru(),tod:6,hari:1,lumpur:[]});
function simpan(){if(COBA||!S_||!S_.jadi||mode==='temu'||TDR&&TDR.mlm&&!RKH)return; // jam yang lagi dipercepat waktu tidur jangan ikut kesimpan
  S_.t=Date.now();kotor=true;try{localStorage.setItem(KUNCI,JSON.stringify(S_))}catch(e){lokal=false}}
let nulis=false;async function kirim(p){if(typeof AWN==='object')AWN.kirim(p);if(!db||!kotor||nulis||!S_?.jadi)return;nulis=true;kotor=false;try{await db.set(JSON.parse(JSON.stringify(S_)))}catch(e){kotor=true}nulis=false}
async function awan(){try{if(COBA||!window.claude?.use)return null;const[d,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!d||!u)return null;const id=await u.id();if(!id)return null;const ref=d.doc('data/users/'+id+'/save');const s=await ref.get();if(s.metadata?.fromCache&&!s.exists)return null;return{ref,s:s.exists?JSON.parse(JSON.stringify(s.data())):null}}catch(e){return null}}
// simpanan bisa datang dari luar (kode tempelan), jadi setiap nilai dicek dulu
const btLama=v=>{const a=[0,26,130,360,850,1700],b=[0,12,70,240,650,1300];for(let i=1;i<a.length;i++)if(v<a[i])return Math.round(lerp(b[i-1],b[i],(v-a[i-1])/(a[i]-a[i-1])));return 1200};
function bersihkan(s){const b=baru(),n=(v,d,a=0,z=1e9)=>{v=+v;return Number.isFinite(v)?clamp(v,a,z):d},bl=(v,d,a,z)=>Math.floor(n(v,d,a,z)),ada=(D,k)=>typeof k==='string'&&Object.prototype.hasOwnProperty.call(D,k),peta=(m,ok)=>{const o={};for(const k in m||{})if(ok(k)&&Number.isFinite(+m[k]))o[k]=clamp(+m[k],0,1e6);return o},daftar=v=>Array.isArray(v)?v:[],satu=v=>v&&typeof v==='object'?v:{};
  const v2=+s.vv>=2,d=satu(s.d),D={w:WARNA,t:EAR,e:TAIL,c:CORAK,m:MATA,h:HDG,a:AKSES},o={...b,id:String(s.id||b.id).replace(/[^a-z0-9]/gi,'').slice(0,24)||b.id,t:n(s.t,Date.now(),0,Date.now()+864e5),jadi:1,nama:String(s.nama||'Buntel').trim().slice(0,12)||'Buntel'};
  o.d={};for(const k in D)o.d[k]=ada(D[k],d[k])?d[k]:b.d[k];o.st={};for(const k in b.st)o.st[k]=n(satu(s.st)[k],k==='energi'||k==='sosial'||k==='air'?70:50,0,100);
  o.koin=bl(s.koin,0);o.xp=n(s.xp,0);o.lv=bl(s.lv,1,1,999);o.rt=bl(s.rt,1,1,9999);o.gali=n(s.gali,8,0,11);o.tod=n(s.tod,8,6,v2?23.99:20);o.hari=bl(s.hari,1,1);
  o.inv=peta(s.inv,k=>ada(ITEM,k));o.food=peta(s.food,k=>ada(FOOD,k));o.album=peta(s.album,k=>ada(TEMUAN,k));o.best=peta(s.best,k=>['bola','krupuk','balap','timang','gelang'].includes(k)||/^h_[a-z]{3,16}$/.test(k));o.sl={};for(const k of['krupuk','balap','gelang'])o.sl[k]=v2?n(satu(s.sl)[k],k==='balap'?-2.5:0,-8,12):clamp(Math.min(5,(satu(s.best)[k]||0)*.5)-(satu(s.kl)[k]||0)*.7,-2,5);/* lempar gelang aturannya baru, jadi tingkat susah yang lama tidak dibawa penuh */if(!s.gl2)o.sl.gelang=Math.min(o.sl.gelang,2);o.gl2=1;o.salam=peta(v2?s.salam:{},k=>/^[ob]?(kumis|sri|ucup|rt)$/.test(k));o.fr={...b.fr,...peta(s.fr,k=>k in b.fr)};
  // pemain lama sudah lama merawat Buntelnya, jadi sifatnya tidak mulai dari lemes
  o.bt=s.bt===undefined?Math.min(700,130+bl(s.lv,1,1,999)*45):bl(s.bt,0,0,1e6);if(!v2){o.bt=btLama(o.bt);for(const k in o.st)o.st[k]=Math.max(k==='energi'?75:50,o.st[k])}o.dk={};o.tau={};for(const k in b.fr){o.dk[k]=satu(s.dk)[k]===undefined?Math.min(100,o.fr[k]*10):n(s.dk[k],0,0,100);const t=satu(s.tau)[k];if(typeof t==='string')o.tau[k]=t.replace(/[^a-z,]/g,'').slice(0,400)}
  if(s.tau0)o.tau0=1;if(s.tau1)o.tau1=1;o.imp=ada(BP,s.imp)?s.imp:'';o.impd=peta(s.impd,k=>ada(BP,k));o.idb={...peta(s.idb,k=>ada(BP,k)),...o.impd,...(o.imp?{[o.imp]:1}:{})};o.pl=peta(s.pl,k=>/^[a-z0-9_]{2,34}$/i.test(k));o.sos=v2&&s.sos&&Number.isFinite(+s.sos.k)?{k:+s.sos.k,n:peta(s.sos.n,k=>/^[a-z]{3,16}$/.test(k))}:null;o.pb=v2&&s.pb&&Number.isFinite(+s.pb.k)?{k:+s.pb.k,b:bl(s.pb.b,0,0,99999),n:bl(s.pb.n,0,0,99999),r:[0,1].map(i=>Number.isFinite(+(s.pb.r||[])[i])&&(s.pb.r||[])[i]!==null?bl(s.pb.r[i],0,0,99999):null)}:null;
  o.items=daftar(s.items).filter(i=>i&&ada(ITEM,i.k)).slice(0,320).map(i=>({k:i.k,x:n(i.x,800,0,4400),y:n(i.y,700,0,900),...(i.f?{f:1}:{}),...(i.off?{off:true}:{}),...(ITEM[i.k].vr&&bl(i.v,0,0,ITEM[i.k].vr.length-1)?{v:bl(i.v,0,0,ITEM[i.k].vr.length-1)}:{}),...(ITEM[i.k].at&&+i.tg>0?{tg:n(i.tg,0,0,240)}:{})}));o.wv=peta(s.wv,k=>ada(ITEM,k)&&ITEM[k].vr);
  o.dn=[...new Set(['lapuk',...daftar(s.dn).filter(k=>ada(DINDING,k))])];o.lt=[...new Set(['tanah',...daftar(s.lt).filter(k=>ada(LANTAI,k))])];o.dinding=ada(DINDING,s.dinding)?s.dinding:'lapuk';o.lantai=ada(LANTAI,s.lantai)?s.lantai:'tanah';
  o.baju=[...new Set(daftar(s.baju).filter(k=>ada(BAJU,k)))];o.wear={};for(const k of['head','face','body','back']){const w=satu(s.wear)[k];if(ada(BAJU,w)&&BAJU[w].s===k)o.wear[k]=w}
  // pemain dari sebelum emot dijual tetap punya semua emot yang sudah kebuka waktu itu
  o.ni=s.ni===1?1:0;
  o.emt=s.emt===undefined?Object.keys(EMOT).filter(k=>ELAMA[k]&&o.lv>=ELAMA[k]):[...new Set(daftar(s.emt).filter(k=>ada(EMOT,k)&&EMOT[k].p))];
  o.plot=bersihPlot(s.plot,ada,n);o.lumpur=daftar(s.lumpur).slice(0,9).map(m=>({x:n(m&&m.x,800,0,2000),y:n(m&&m.y,700,0,900),r:n(m&&m.r,0,-9,9)}));
  // misi harian dan kawan-kawan
  const ms=v=>daftar(v).filter(q=>q&&ada(EV,q.e)).slice(0,6).map(q=>{const k=bl(q.n,1,1,999);return{e:q.e,n:k,c:bl(q.c,0,0,k),...(q.b?{b:1}:{}),...(q.a||!s.km&&q.c>=k?{a:1}:{})}}),per=(v,k)=>{v=satu(v);const q=ms(v.q);return q.length===k&&v.k!==undefined?{...v,q}:null};
  // cerita: simpanan lama masih berupa bab, jadi dipindahkan
  o.kunci={};for(const k of WARGA)if(satu(s.kunci)[k])o.kunci[k]=1;{const L_=s.crt&&typeof s.crt==='object';o.crt=bersihCrt(L_?s.crt:pindahBab(bl(s.bab,1,1,9999)),n,!L_||!(s.cv>=2),o.kunci,bl(s.rl,0,0,9))}o.cv=2;o.kis=bersihKis(s.kis,bl);if(!v2)for(const k of WARGA)o.crt[k].td=0;
  o.peti=s.peti?1:0;o.bantu=n(s.bantu,0,0,Date.now()+36e5+6e4);o.tut=s.crt?s.tut?1:0:1;o.gelar=daftar(s.gelar).filter(g=>typeof g==='string').map(g=>g.slice(0,24)).map(g=>(window.GLR||{})[g]||g).filter((g,i,a)=>a.indexOf(g)===i).slice(0,12);o.pin=/^(c:(rt|kumis|sri|ucup)|(hr|mg|ms|bl|ac):\d|mb:0|bp:0)$/.test(s.pin)?s.pin:'';o.jk=1;o.vv=2;o.pj=bl(s.pj,1,0,2);o.kgt=n(s.kgt,0,0,6);o.hg=bl(s.hg,1,1,9e5);o.lihat=bl(s.lihat,0,0,99);o.ah=peta(s.ah,k=>ada(AHLI,k));o.rsp=peta(s.rsp,k=>ada(RESEP,k));[o.gr,o.gp]=bersihGr(s.gr,s.gp,bl);o.rpr=daftar(s.rpr).filter(r=>Array.isArray(r)).slice(0,99).map(r=>[bl(r[0],1,1,9999),bl(r[1],0,0,40)]);o.rprB=s.rprB?1:0;o.rwt=Array.isArray(s.rwt)?[n(s.rwt[0],0,0,1e4),n(s.rwt[1],0,0,1e4)]:[0,0];o.kdm=s.kdm&&Number.isFinite(+s.kdm.k)?{k:+s.kdm.k,n:peta(s.kdm.n,k=>/^[a-z]{2,6}$/.test(k))}:null;o.ngk=bl(s.ngk,0,0,1e5);o.skt=bl(s.skt,0,0,1e6);o.br=bl(s.br,0,0,5);o.hri=bersihHri(v2?s.hri:null,bl,n);o.bahan={kayu:bl(satu(s.bahan).kayu,0,0,9999),bata:bl(satu(s.bahan).bata,0,0,9999)};
  // rumah lama (sebelum ada gubuk) tetap sebesar semula
  // jenis rumah; simpanan lama cuma punya tingkat 0, 1, 2
  o.rm=ada(RMH,s.rm)?s.rm:RMLAMA[s.rl===undefined?2:bl(s.rl,2,0,2)];o.rl=RMH[o.rm].rl;o.rp=[...new Set([...daftar(s.rp).filter(k=>ada(RMH,k)&&k!=='kolong'),...(o.rm==='kolong'?[]:[o.rm])])];o.hb={};for(const k of o.rp){const h=v2?satu(s.hb)[k]:HRLAMA[k];if(+h>0)o.hb[k]=bl(h,0,0,1e6)}o.rd={};for(const k in satu(s.rd))if(ada(RMH,k)){const d=satu(s.rd[k]);if(ada(DINDING,d.dn)&&ada(LANTAI,d.lt))o.rd[k]={dn:d.dn,lt:d.lt,ex:bl(d.ex,0,0,MAKSX[RMH[k].rl]),rz:bersihRz(d.rz,ada)}}o.ex=bl(s.ex,0,0,MAKSX[o.rl]);o.rz=bersihRz(s.rz,ada);o.tpl={};for(const k in satu(s.tpl))if(ada(RMH,k)&&+s.tpl[k]>0)o.tpl[k]=+s.tpl[k]>1?2:1;
  o.bank=bl(s.bank,0);o.byr=s.byr==='saldo'?'saldo':'tunai';o.shu=bl(s.shu,0,0,100);o.kop=s.kop?1:0;o.skn=s.skn?1:0;o.krn=s.krn?1:0;o.skl=bersihSkl(s.skl,bl,bl(s.hg,1,1,9e5));o.sls=bersihSls(s.sls);o.krj=bersihKrj(s.krj,bl,bl(s.hg,1,1,9e5));o.tyl=bl(s.tyl,0,0,9e5);o.gad=daftar(s.gad).filter(g=>g&&ada(ITEM,g.k)).slice(0,3).map(g=>({k:g.k,n:bl(g.n,5,1,1e5),tmp:bl(g.tmp,1,0,1e6)}));{const u=s.utang&&satu(s.utang);o.utang=u&&o.rp.includes(u.rm)&&bl(u.sisa,0)>0?{rm:u.rm,sisa:bl(u.sisa,1,1,1e6),awal:Math.max(bl(u.awal,1,1,1e6),bl(u.sisa,1,1,1e6)),tmp:bl(u.tmp,1,0,1e6),...(u.tl?{tl:1}:{}),...(u.sita?{sita:1}:{})}:null}
  o.smp=daftar(s.smp).filter(q=>q&&ada(SMP,q.k)).slice(0,9).map(q=>({k:q.k,x:n(q.x,400,60,1940),y:n(q.y,720,640,800)}));
  o.ikn={};for(const k in satu(s.ikn))if(ada(IKAN,k)&&Array.isArray(s.ikn[k])&&+s.ikn[k][0]>0)o.ikn[k]=[bl(s.ikn[k][0],1,1,1e6),n(s.ikn[k][1],1,0,400)];o.srg=peta(s.srg,k=>ada(SRG,k));o.kol=peta(s.kol,k=>ada(SET,k));o.lmb=v2&&s.lmb&&Number.isFinite(+s.lmb.k)?{k:+s.lmb.k,n:bl(s.lmb.n,0,0,999)}:null;
  o.lh=bersihLh(s.lh,bl);o.pbb={r:bl(satu(s.pbb).r,0,0,12),t:bl(satu(s.pbb).t,0,0,1e7)};o.pjk=bl(s.pjk,0);o.pjb=bl(s.pjb,0);o.umf=bersihUmf(s.umf,ada,bl);o.bsi=peta(s.bsi,k=>ada(FOOD,k));o.bbh=bersihBbh(s.bbh,bl);o.jrg=bl(s.jrg,0,0,4);o.glt=bersihGlt(s.glt,bl);if(s.msk0)o.msk0=1;if(s.lmr0)o.lmr0=1;o.sht=bersihSht(s.sht,bl);
  o.pnc=s.pnc?bersihPnc(s.pnc):{...pncBaru(),um:{cacing:12}};
  o.circle=typeof bersihCircle==='function'&&s.circle?bersihCircle(s.circle):null;
  o.km=1;o.nunggu=bersihNunggu(s.nunggu,bl,ada);o.kal=typeof bersihKal==='function'?bersihKal(s.kal,n,ms):null;const a=per(s.hr,3),w=per(s.mg,3),z=per(s.ms,5);o.hr=a&&{k:bl(a.k,0),q:a.q,ok:a.ok?1:0,a:a.a||!s.km&&a.ok?1:0,br:bl(a.br,0,0,9999)};o.mg=w&&{k:bl(w.k,0),q:w.q,ok:w.ok?1:0,a:w.a||!s.km&&w.ok?1:0,b:ms([w.b])[0]||null};o.ms=z&&/^\d+-(durian|kembang|layangan|mangga)$/.test(z.k)?{k:z.k,q:z.q,p:bl(z.p,0,0,1e6),a:bl(z.a,0,0,4095),x:bl(z.x,0,0,9999)}:null;
  for(const k of['kulkas','bks'])if(v2&&Number.isFinite(+s[k]))o[k]=+s[k];return o}
const keKode=()=>'BUNTEL1.'+btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(S_))));
const dariKode=t=>{try{const m=String(t).replace(/\s+/g,'').match(/BUNTEL1\.([A-Za-z0-9+/=]+)/);const s=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1]),c=>c.charCodeAt(0))));return s&&typeof s==='object'&&s.jadi?bersihkan(s):null}catch(e){return null}};
function rapikan(s){s=bersihkan(s);const b=baru();for(const k in b)if(s[k]===undefined)s[k]=b[k];s.items=s.items.filter(i=>ITEM[i.k]);petiAda(s);return s}

// ---------------- AKTOR ----------------
class Pet{
 constructor(d,o){Object.assign(this,{d,wear:{},x:0,y:740,z:0,bz:0,vz:0,s:1,sq:0,sv:0,rot:0,vr:0,dir:1,fx:.6,t:R()*9,ea:0,ev:0,eb:0,tw:0,wl:0,wk:0,eye:'open',mouth:'smile',mo:0,arm:0,bl:2,kd:0,foam:[],dirt:0,spd:215,say:null,path:null,et:0,pitch:1,lx:0,ly:0,hop:0,br:0,nf:0,np:R(),ng:0},o)}
 walk(x,y=this.y,spd){if(this.em)akhirEmot(this);if(this.bz){this.bz=0;this.z=Math.max(this.z,20)}this.eye==='closed'&&(this.eye='open');this.path&&this.path.r(false);return new Promise(r=>{this.path={x,y,r,spd:(spd||this.spd)*(this===me&&mode!=='lomba'?laju():1)}})}
 stop(){if(this.path){const p=this.path;this.path=null;p.r(false)}}
 jump(v=430){if(this.z<=this.bz+1){this.vz=v;this.sv=-3;return true}}
 talk(t,d){this.say={x:t,t:0,d:d||1.5+t.length*.05};suara(this.pitch,clamp(t.length/7|0,2,6))}
 muka(e,s=1.4,o={}){this.eye=e;this.et=s;this.mo=o.mo||0;this.arm=o.arm||0;this.mouth=o.m||'smile'}
 step(dt){this.t+=dt;const p=this.path;let v=0;
  if(p){const dx=p.x-this.x,dy=p.y-this.y,q=Math.hypot(dx,dy),s=p.spd*dt;if(q<=s){this.x=p.x;this.y=p.y;this.path=null;p.r(true)}else{this.x+=dx/q*s;this.y+=dy/q*s;if(abs(dx)>6)this.dir=dx>0?1:-1;const l0=this.wl/PI|0;this.wl+=dt*p.spd*.052;if(this===me&&(this.wl/PI|0)!==l0)tapakS();v=dx/q*p.spd}}
  this.wk=lerp(this.wk,this.path?1:0,1-Math.pow(.0001,dt));this.hop=abs(sin(this.wl))*11*this.wk;
  if(this.vz||this.z>this.bz){this.vz-=1700*dt;this.z+=this.vz*dt;if(this.z<=this.bz){this.z=this.bz;if(this.vz<-150){this.sv+=clamp(-this.vz*.007,1.5,5);this.land&&this.land()}this.vz=0}}else this.z=this.bz;
  this.sv+=(-240*this.sq-13*this.sv)*dt;this.sq=clamp(this.sq+this.sv*dt,-.35,.35);this.br=this.wk*sin(this.wl*2+1)*.025;
  this.ng=clamp(this.ng+(this.path?dt*.5:-dt*.22),0,1);this.np=(this.np+dt/(this.eye==='closed'?5:lerp(3.9,2,this.ng)))%1;{const u=this.np,h=x=>x*x*(3-2*x);this.nf=(u<.4?h(u/.4):u<.48?1:u<.9?1-h((u-.48)/.42):0)*(1+this.ng*.5)}
  this.fx=lerp(this.fx,this.dir*(this.path?.95:.45),1-Math.pow(.001,dt));
  const te=clamp(-v*.0011-this.vz*.0004*this.dir,-.3,.3);this.ev+=((te-this.ea)*130-9*this.ev)*dt;this.ea+=this.ev*dt;this.eb=clamp(-this.vz*.0008,-.4,.5)+this.sq*.8;
  this.tw+=dt*(this.eye==='happy'?15:2.3);this.bl-=dt;this.kd=this.bl<.11;if(this.bl<0)this.bl=rnd(1.6,4.5);
  if(this.vr){this.rot+=this.vr*dt}
  if(this.et>0){this.et-=dt;if(this.et<=0){this.eye='open';this.mouth='smile';this.mo=0;this.arm=0}}
  if(this.makan){this.makan.t-=dt;const k=this.makan;this.mo=abs(sin(this.t*11))*.8;this.arm=.45;if(k.t<=0){k.t=.42;k.b++;X.makan();this.sv+=1.6;for(let i=0;i<5;i++)par({x:this.x+this.fx*20,y:this.y-70,vx:rnd(-90,90),vy:rnd(-160,-40),g:700,l:.6,k:'remah',c:'#f3c98f',r:rnd(2,5)});if(k.b>3){const f=k.f;this.makan=null;this.mo=0;this.arm=0;f&&f()}}}
  if(this.em)emStep(this,dt);
  if(this.say){this.say.t+=dt;if(!this.makan&&this.say.t<this.say.d*.6)this.mo=abs(sin(this.t*14))*.55;else if(this.mo&&!this.makan&&this.et<=0)this.mo=0;if(this.say.t>this.say.d)this.say=null}
 }
 kena(x,y){return abs(x-this.x)<72*this.s+JARI*.4&&y<this.y-this.z+10+JARI*.4&&y>this.y-this.z-205*this.s}
}
const npc=(k,o)=>{const n=NPCD[k];return new Pet(n.d,Object.assign({wear:typeof PRB!=='undefined'&&S_&&lagiUltah(k)?{...n.wear,head:'ultah'}:n.wear,s:n.s,pitch:n.pitch,id:k,nama:n.n},o))};

// ---------------- PARTIKEL & BALON KATA ----------------
let PA=[];let emDiam=0;const par=o=>{if(!emDiam&&PA.length<(SENTUH?170:260))PA.push(Object.assign({x:0,y:0,vx:0,vy:0,g:0,l:1,t:0,r:6,rot:R()*6,vr:rnd(-5,5)},o))};
const hati=(x,y,n=5)=>{for(let i=0;i<n;i++)par({x:x+rnd(-40,40),y:y+rnd(-20,20),vx:rnd(-40,40),vy:rnd(-150,-70),l:rnd(.8,1.3),k:'ui:senang',r:rnd(20,34),vr:0,rot:rnd(-.3,.3)})};
const debu=(x,y,n=6,c='#d8b894')=>{for(let i=0;i<n;i++)par({x,y,vx:rnd(-110,110),vy:rnd(-70,-5),l:rnd(.3,.6),k:'debu',c,r:rnd(7,15)})};
const bintang=(x,y,n=12)=>{for(let i=0;i<n;i++){const a=R()*TAU,v=rnd(90,320);par({x,y,vx:cos(a)*v,vy:sin(a)*v-90,g:420,l:rnd(.6,1.1),k:'bintang',c:pick(['#ffd23f','#ff8fa8','#8fe4ff','#b9f08a','#fff']),r:rnd(6,13)})}};
// tulisan yang muncul berdekatan disusun ke atas, supaya tidak saling menimpa
const selaT=(x,y,b=0)=>{for(let i=0;i<5;i++){const p=PA.find(p=>p.k==='teks'&&p.t<.7&&abs(p.x-x)<(b||p.b_?150:84)&&abs(p.y-y)<34);if(!p)break;y=p.y-36}return y};
const tulis=(x,y,t,c='#fff8ee')=>par({x,y:selaT(x,y),vy:-75,l:1.2,k:'teks',x_:t,c,vr:0,rot:0});
const koinan=(x,y,n)=>{for(let i=0;i<Math.min(9,1+n/5);i++)par({x,y,vx:rnd(-130,130),vy:rnd(-380,-220),g:900,l:.8,k:'ui:koin',r:rnd(24,32),vr:0,rot:0});tulis(x,y-30,'+'+n,'#ffe27a')};
function partikel(c,dt){PA=PA.filter(p=>(p.t+=dt)<p.l);for(const p of PA){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;const u=p.t/p.l;c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.globalAlpha=u>.65?(1-u)/.35:1;
  if(p.k==='debu')F(c,el(0,0,p.r*(1+u)),p.c);else if(p.k==='remah')F(c,rr(-p.r/2,-p.r/2,p.r,p.r,1.5),p.c);else if(p.k==='tetes')F(c,el(0,0,p.r*.6,p.r),p.c||AIR);else if(p.k==='busa')busa(c,0,0,p.r);
  else if(p.k==='bintang'){const r=p.r;F(c,P(`M0,${-r}Q0,0 ${r},0Q0,0 0,${r}Q0,0 ${-r},0Q0,0 0,${-r}Z`),p.c)}
  else if(p.k==='bulu')F(c,el(0,0,p.r,p.r*.35),'#fff3e0');else if(p.k==='cincin'){L(c,el(0,0,p.r*(1+u*2),p.r*.4*(1+u*2)),p.c||'#fff',4)}
  else if(p.k==='teks'){c.globalAlpha=1;c.font='400 32px "Cherry Bomb One",sans-serif';/* muncul membal, hilang mengecil, dan tidak pernah kepotong tepi layar */const w=c.measureText(p.x_).width/2+9,z=p.t<.22?1+2.7*Math.pow(p.t/.22-1,3)+1.7*Math.pow(p.t/.22-1,2):Math.min(1,(p.l-p.t)/.16);if(w*2<VW)c.translate(clamp(p.x,cam.x+w,cam.x+VW-w)-p.x,0);c.scale(Math.max(.01,z),Math.max(.01,z));c.textAlign='center';c.lineJoin='round';c.lineWidth=9;c.strokeStyle='#4b2136';c.strokeText(p.x_,0,0);c.fillStyle=p.c;c.fillText(p.x_,0,0)}
  else ikon(c,p.k,p.r);c.restore()}}
// BALON UCAPAN: digambar seperti benda di dunianya, bukan seperti tombol. Bentuknya lembut, ada bayangan tepi,
// kertasnya ketularan warna badan yang bicara, dan ikut cahaya sore serta malam. Titik (0,0) = ujung ekor di atas kepala.
const warnaB=p=>{const d=p&&p.d,W=d?(d.wg?warnaW(d.w):WARNA[d.w]||WARNA.lapis)[0]:'#e9a23b',o=['desa','yard','tamu'].includes(sceneName)?1:.6,h=S_?S_.tod:12,n=Math.round(gelap(h)*20)/20*o,r=h>16&&h<19.5?Math.round(sin((h-16)/3.5*PI)*10)/10*o:0;
  return[mix(mix(mix('#fff7e8',W,.13),'#ffb48a',r*.24),'#a394dd',n*.36),mix('#43182f',W,.1),W]};
function bentukB(w,h,e){const a=w/2,b=h/2,r=Math.min(26,b),y0=-h-17,y1=-17,m=y0+b,t=e>0?1:-1;
  return new Path2D(`M${-a},${m}Q${-a},${y0+2} ${-a+r},${y0+2}Q0,${y0-5} ${a-r},${y0}Q${a},${y0} ${a+2},${m}Q${a},${y1} ${a-r},${y1}Q${(a-r+e)/2+7},${y1+3} ${e+13},${y1+1}Q${e+6*t+3},${y1+9} ${e+t*2},0Q${e-7},${y1+10} ${e-12},${y1+2}Q${(-a+r+e)/2-6},${y1+3} ${-a+r},${y1-1}Q${-a-2},${y1-1} ${-a},${m}Z`)}
function kertasB(c,q,K){c.save();c.translate(0,5);c.globalAlpha*=.16;F(c,q,'#43182f');c.restore();S(c,q,K[0],5)}
let KTB=[],ktbT=-1;// tempat balon yang sudah digambar di bingkai ini, supaya balon berikutnya tidak menimpa
function balon(c,p){if(p===me)gambarTitah(c);const s=p.say;if(!s||DLG)return;
  const t3=s.x==='...',v=s.t*5.5,u=(v<1?1-Math.pow(1-v,3)*(1-v*1.4):1)*clamp((s.d-s.t)*7,0,1);if(u<=.01)return;c.save();c.font='700 21px Fredoka,sans-serif';
  if(!s.ln){s.ln=[];let l='';for(const w of s.x.split(' ')){if(l&&c.measureText(l+' '+w).width>240){s.ln.push(l);l=w}else l=l?l+' '+w:w}s.ln.push(l);s.w=t3?84:Math.max(...s.ln.map(l=>c.measureText(l).width))+40;s.h=t3?42:s.ln.length*26+22}
  const hy=p.y-p.z-(p.d.t==='kelinci'?250:p.wear.head?232:212)*p.s,x=clamp(p.x,cam.x+s.w/2+10,cam.x+VW-s.w/2-10),y=Math.max(hy,H-VH+s.h+134),e=Math.round(clamp(p.x-x,-s.w/2+30,s.w/2-30)/3)*3,K=warnaB(p);
  if(ktbT!==T){ktbT=T;KTB=[]}let nk=0;for(let i=0;i<KTB.length;i++)for(const b of KTB)if(abs(b.x-x)<(b.w+s.w)/2+4&&y-nk>b.a-4&&y-nk-s.h-22<b.b)nk=y-b.a+2;if(y-nk<H-VH+s.h+134)nk=0;
  s.nk=s.nk===undefined?nk:lerp(s.nk,nk,.16);KTB.push({x,w:s.w,a:y-nk-s.h-22,b:y-nk});
  if(s.qe!==e){s.qe=e;s.q=bentukB(s.w,s.h,e)}
  // muncul dan bergoyang dari ujung ekornya, jadi terasa menempel ke yang bicara
  c.translate(x+e,y-s.nk);c.rotate(sin(s.t*2.1)*.014);c.scale(u,u*(1+sin(s.t*3.3)*.008));c.translate(-e,0);kertasB(c,s.q,K);
  if(t3)for(let i=0;i<3;i++)F(c,el((i-1)*19,-38-Math.max(0,sin(s.t*7-i*.9))*6,5.6),mix(K[2],'#43182f',.5));
  else{c.fillStyle=K[1];c.textAlign='center';s.ln.forEach((l,i)=>c.fillText(l,0,-s.h-17+31+i*26))}c.restore()}

// ---------------- WAKTU, LANGIT ----------------
const LG=[[0,'#1d2456','#48448c'],[4.6,'#1d2456','#48448c'],[5.6,'#7d6bb0','#f2a58f'],[6.2,'#8fa9dc','#ffd3a4'],[7,'#84c4ea','#ffeccb'],[8,'#5fbdea','#d5f3ff'],[15.5,'#5fbdea','#d5f3ff'],[16.6,'#7fb4e0','#ffe3b4'],[17.4,'#9a86c8','#ffc07c'],[18.1,'#5f4f9c','#ff9a78'],[19,'#33307a','#8a5a9c'],[21,'#1d2456','#48448c'],[24,'#1d2456','#48448c']];
const langit=h=>{let i=0;while(LG[i+1][0]<h)i++;const a=LG[i],b=LG[i+1],t=(h-a[0])/(b[0]-a[0]),n=gelap(h),k=mix('#8ea2b8','#1a2040',n),u=MD*.72;return[mix(mix(a[1],b[1],t),k,u),mix(mix(a[2],b[2],t),mix('#c4d0da','#39406a',n),u)]};
const gelap=h=>h<4.6?1:h<7?1-(h-4.6)/2.4:h<16.6?0:h<19.6?(h-16.6)/3:1;
// semburat di kaki langit: pagi keemasan, senja jingga lalu merah muda. Paling kuat tepat waktu matahari di garis bukit
const semburat=h=>{const f=clamp(1-abs(h-6)/1.35,0,1),s=clamp(1-abs(h-17.8)/1.25,0,1),n=Math.max(f,s)*(1-MD*.85);return n>.02?[n,f>s?'#ffe2a0':'#ffc06a',f>s?'#ffab94':'#ff7f78']:null};
function warnaUfuk(c,x,w,ya,yb){const q=semburat(S_.tod);if(!q)return;const r=k=>{const[a,b,d]=hx(k);return[a,b,d].join()},g=c.createLinearGradient(0,ya,0,yb);g.addColorStop(0,`rgba(${r(q[2])},0)`);g.addColorStop(.5,`rgba(${r(q[2])},${.5*q[0]})`);g.addColorStop(1,`rgba(${r(q[1])},${.92*q[0]})`);F(c,rr(x,ya,w,yb-ya),g)}
function gambarLangit(c,W,y1=640){const[a,b]=langit(S_.tod),y0_=Math.min(-300,H-VH-10);F(c,rr(cam.x-20,y0_,VW+40,y1-y0_),G(c,0,H-VH,0,y1,a,b));warnaUfuk(c,cam.x-20,VW+40,H-VH+90,400);if(semburat(S_.tod))F(c,rr(cam.x-20,399,VW+40,y1-399),mix(b,semburat(S_.tod)[1],.92*semburat(S_.tod)[0]));const n=gelap(S_.tod);if(n>.3&&MD<.9){for(let k=0;k<3;k++){const q=new Path2D();for(let i=k;i<45;i+=3){const x=cam.x+(i*223)%VW,y=40+(i*71)%300,r=1.4+(i%4)*.6;q.moveTo(x+r,y);q.arc(x,y,r,0,TAU)}c.globalAlpha=(n-.3)*(1-MD)*(.75+.25*sin(T*2+k*2.1));F(c,q,'#fff6cf')}c.globalAlpha=1}
  const u=(S_.tod+18)%24/12,s=u<1;const x=cam.x+VW*(.08+.84*(s?u:(u-1))),y=430-sin((s?u:u-1)*PI)*300;c.save();if(MD>.02){c.globalAlpha=1-MD;c.beginPath();if(MD<.97)c.rect(-9e3,-9e3,18e3,18e3);c.clip()}if(s){c.globalAlpha=.25*(1-MD);F(c,el(x,y,74),'#fff3b0');c.globalAlpha=1-MD;F(c,el(x,y,46),'#fff0a0')}else{const p=new Path2D();p.rect(x-60,y-60,120,120);p.arc(x+14,y-9,31,0,TAU);c.globalAlpha=.1*(1-MD);F(c,el(x,y,82),'#fff3c4');F(c,el(x,y,58),'#fff3c4');c.globalAlpha=1-MD;c.clip(p,'evenodd');F(c,el(x,y,36),'#fff6d8')}c.restore();gambarPelangi(c);layangJauh(c);
  const sb=semburat(S_.tod),k=mix(mix(mix('#ffffff','#8d99ad',MD*.7),sb?sb[2]:'#ffffff',sb?sb[0]*.42:0),a,n*.62+.08);for(let i=0;i<7;i++){const s=.7+(i%3)*.35,x=cam.x*.7+((i*331+T*(9+i%3*5))%(VW+W*.3+400))-200,y=110+(i*67)%210;if(x+90*s<cam.x||x-90*s>cam.x+VW)continue;c.save();c.translate(x,y);c.scale(s,s);tempel(c,'awanA'+k,[-84,-54,172,94],c=>{c.globalAlpha=.85;for(const[a,b,r]of[[-52,8,26],[-14,-10,38],[30,0,32],[62,12,20]])F(c,el(a,b,r),k);F(c,rr(-74,4,152,28,14),k)},1.3);c.restore()}langitAtas(c,k)}
const cahaya=k=>{let v=spr.get('cahaya'+k);if(!v){v=document.createElement('canvas');v.width=v.height=128;const c=v.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,k);g.addColorStop(1,'#000000');c.fillStyle=g;c.fillRect(0,0,128,128);spr.set('cahaya'+k,v)}return v};
function malam(c,W,kuat,lampu=[]){const n=gelap(S_.tod);const sore=S_.tod>16&&S_.tod<19.5?sin((S_.tod-16)/3.5*PI)*.5:0;if(n>.01||sore>.01){c.save();c.globalCompositeOperation='multiply';c.fillStyle=mix(mix('#ffffff','#ffb48a',sore*(kuat<.7?.6:1)),kuat<.7?'#d2c1ea':'#988fdc',n*(kuat<.7?1:kuat));c.fillRect(cam.x-10,H-VH-10,VW+20,VH+20);c.restore()}
  const m=Math.max(n,kuat<.7?.22:0);/* cahaya lembut yang ikut piaraannya, biar mukanya tetap kelihatan malam-malam */if(kuat>=.7&&m>.05&&me&&(sceneName==='desa'||sceneName==='yard'))lampu=[...lampu,[me.x,me.y-84,170,'#855c4e']];if(m>.05){c.save();c.globalCompositeOperation='screen';c.globalAlpha=m*.75;for(const[x,y,r,k]of lampu){if(x+r<cam.x||x-r>cam.x+VW)continue;c.drawImage(cahaya(mix(k,'#3a1500',kuat<.7?.42:.12)),x-r,y-r,r*2,r*2)}c.restore()}if(kuat>=.7)gambarCuaca(c)}

// ---------------- UMUM ----------------
const jeda=s=>new Promise(r=>TM.push([T+s,r]));let TM=[];
const esc=s=>String(s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
function toast(t,b){const d=document.createElement('div');d.textContent=t;if(b)d.className='bsr';const w=$('#toast');w.append(d);while(w.children.length>3)w.firstChild.remove();setTimeout(()=>d.remove(),2800)}
const riang=()=>(S_.st.perut+S_.st.bersih+S_.st.senang+S_.st.energi+S_.st.sosial)/5>=72;
function koin(n,x,y){S_.koin+=n;if(n>0){S_.hri.m+=n;X.koin();if(x!==undefined)koinan(x,y,n)}hud();simpan()}
const butuh=l=>30+l*30+l*l*14;
function xp(n){if(gr('gapura'))n=Math.round(n*1.15);S_.xp+=n;while(S_.xp>=butuh(S_.lv)){S_.xp-=butuh(S_.lv);S_.lv++;catatH('ui:bintang','Naik ke level '+S_.lv+'.');const u=[...Object.values(ITEM),...Object.values(BAJU)].filter(i=>i.lv===S_.lv&&i.p&&!i.ms).map(i=>i.n);if(S_.lv===2&&!S_.crt.kumis.ok.maling)u.unshift('Mancing di empang');if(S_.lv===3)u.unshift('Balap karung');for(const k in RMH)if(RMH[k].lv===S_.lv&&S_.lv>1)u.unshift(RMH[k].n);for(const k in KRJ)if(KRJ[k].lv===S_.lv&&S_.lv>1)u.unshift('Kerja '+KRJ[k].n.toLowerCase());for(const k in GR)if(GR[k].l===S_.lv&&S_.lv>1)u.unshift('Proyek '+GR[k].n.toLowerCase());for(const k in BIBIT)if(BIBIT[k].lv===S_.lv&&S_.lv>1)u.unshift('Bibit '+FOOD[k].n.toLowerCase());for(const k in EMOT)if(EMOT[k].p&&EMOT[k].lv===S_.lv)u.push('Emot '+EMOT[k].n);for(const k in SETEL)if(SETEL[k].lv===S_.lv)u.unshift('Kostum '+SETEL[k].n);for(const[O,f]of[[TPT,v=>'Mancing di '+v.n.toLowerCase()],[TPG,v=>'Menggali di '+v.n.toLowerCase()],[JORAN,v=>v.n],[ALG,v=>v.n],[JRG,v=>v.n],[LHN,v=>'Lahan '+v.n.toLowerCase()]])for(const v of Object.values(O))if(v&&v.lv===S_.lv&&S_.lv>2)u.unshift(f(v));for(const O of[SETEL,RMH])for(const v of Object.values(O))if(v.lv===S_.lv)u.unshift(O===RMH?v.n:'Kostum '+v.n);const b=Math.min(150,u.length?6+S_.lv*3:S_.lv*5);titip('Bonus naik level '+S_.lv,{koin:b});naikLv(u,b)}hud()}
// layar HP: tegak yang sempit, atau miring yang pendek
const HPQ='(max-width:620px),(max-height:480px) and (orientation:landscape)';
const naik=(k,n)=>{if(k==='senang'&&n>0&&!naik.pol)n=senangH(n);S_.st[k]=clamp(S_.st[k]+n,0,100);hud();if(n>=2&&!$('#hud').hidden){const e=$('#s-'+k);e&&e.animate&&e.animate([{transform:'scale(1)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],{duration:260,easing:'ease-out'})}};
// habis main: senangnya naik, dan naiknya kelihatan di layar hasil
const seru=n=>{const a=S_.st.senang;naik.pol=1;naik('senang',n);naik.pol=0;return{a,b:S_.st.senang}};
const barSeru=({a,b})=>`<div class="seru" style="--a:${a.toFixed(1)}%;--b:${b.toFixed(1)}%">${ic('ui:senang')}<b>Senang</b><i><u></u></i><em>${b-a>=.5?'+'+Math.round(b-a):'Penuh'}</em></div>`;
document.head.insertAdjacentHTML('beforeend',`<style>.seru{display:flex;align-items:center;gap:10px;width:100%;max-width:380px;box-sizing:border-box;margin:4px auto 6px;padding:8px 14px 8px 10px;border-radius:18px;background:#ffe9ec;font-weight:800}.hasil .seru canvas,.seru canvas{width:36px;height:36px;flex:none}.seru i{flex:1;height:16px;border-radius:9px;background:#f3cfd6;overflow:hidden}.seru u{display:block;height:100%;border-radius:9px;background:#f2486b;width:var(--b);animation:seru 1s .35s cubic-bezier(.3,1.3,.5,1) backwards}@keyframes seru{from{width:var(--a)}}.seru em{font:400 22px/1 "Cherry Bomb One",sans-serif;color:#d92f55;min-width:42px;text-align:right}@media(prefers-reduced-motion:reduce){.seru u{animation:none}}</style>`);
// HUD
function hud(){if(!S_||!S_.jadi)return;$('#nm').textContent=S_.nama;$('#lv').textContent='Level '+S_.lv;$('#xp').style.width=S_.xp/butuh(S_.lv)*100+'%';{const b=$('#badge');b.dataset.l=S_.lv;b.style.setProperty('--xp',S_.xp/butuh(S_.lv)*100+'%')}uangH(S_.koin);$('#bn').textContent=S_.bank?'+'+rb(S_.bank):'';$('#koin').classList.toggle('ada',genting());$('#koin').classList.toggle('pjg',S_.koin>9999);const s=$('#stats');if(!s.children.length)s.innerHTML=NB_.map(k=>`<div class="st" id="s-${k}" role="img" style="--w:${NBI[k][1]}">${ic(NBI[k][2])}<i><u style="background:${NBI[k][1]}"></u></i></div>`).join('');
  for(const k of NB_){const e=$('#s-'+k);e.querySelector('u').style.width=S_.st[k]+'%';e.style.setProperty('--p',Math.round(S_.st[k])+'%');e.classList.toggle('low',S_.st[k]<(k==='suasana'?14:25));e.setAttribute('aria-label',`${NBI[k][0]} ${Math.round(S_.st[k])} dari 100`)}
  const q=terpin(),lap=WARGA.some(k=>S_.crt[k].s===2),e=$('#quest');if(!q&&S_.pin)S_.pin='';const h=q?`${ic(q.ic)}<span>${esc(q.t)}<small>${esc(q.s)}</small></span><b>${q.lapor?'!':q.c+'/'+q.n}</b>`:ic('ui:tugas');e.classList.toggle('kcl',!q);$('#hud').classList.toggle('gtg',!!q);e.setAttribute('aria-label',q?'':'Buku catatan');{const n=klaimBuku().length;if(n)e.dataset.n=n;else delete e.dataset.n;e.classList.toggle('ada',!n&&lap&&!q)}$('#badge').classList.toggle('ada',siapKol()>0);$('#jamku').classList.toggle('ada',kalAda());if(e._h!==h){e.innerHTML=h;e._h=h;rasaMisi(e,q)}
  const b=$('#bantu'),j=ic('ui:bantu')+`<b>${bantuan()?bantuSisa()+' mnt':''}</b>`;b.classList.toggle('on',bantuan());if(b._h!==j){b.innerHTML=j;b._h=j}if(!$('#hud').hidden)lukis($('#hud'))}
function potret(){const c=$('#muka').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,100,100);c.translate(50,128);c.scale(.66,.66);drawPet(c,mini({d:S_.d,wear:S_.wear},{noSh:1}))}
const tampil=(h,d,b)=>{document.body.classList.toggle('main',!!b);$('#hud').hidden=!h;$('#dock').hidden=!d;$('#back').hidden=!b;if(h){hud();lukis($('#hud'))}if(b)lukis($('#back'))};
function dock(L_){tahan(70);const d=$('#dock');d.classList.remove('sbk');d.innerHTML=L_.map(([k,t,,s],i)=>`<button class="kue${s?' lbh':''}" data-i="${i}">${ic(k)}<span>${t}</span></button>`).join('');d.onclick=e=>{const b=e.target.closest('button');if(!b)return;audio();X.klik();cam.manual=0;L_[b.dataset.i][2](b)};lukis(d)}
function tray(h){if(h)tahan(70);const t=$('#tray');if(!h||!h.includes('Geser ke tempatnya'))t.classList.remove('plh');if(!h){t.hidden=true;t.innerHTML='';$('#dock').hidden=!(scene&&scene.dock);return}t.classList.remove('sbk');t.innerHTML=h+`<button class="tutup" aria-label="Selesai">${ic('ui:x')}</button>`;t.hidden=false;$('#dock').hidden=true;lukis(t);t.querySelector('.tutup').onclick=()=>{X.klik();scene.batal?scene.batal():tray()}}
let shTab=null;
function lembar(jdl,tabs,isi,tab,kep){const w=$('#lapis');w.classList.remove('pg');w.hidden=false;const hj=$('#sheet header>h2'),kp=$('#kep');hj.textContent=jdl;hj.hidden=!!kep;kp.hidden=!kep;$('#sheet').setAttribute('aria-label',jdl);const tb=$('#sheet .tab');shTab=tab??tabs?.[0]?.[0]??null;let prt=1;const g=()=>{const o=$('#isi').scrollTop;NTI&&NTI.disconnect();$('#isi').innerHTML=isi(shTab);if(COBA&&!MBB)for(const b of $('#isi').querySelectorAll('.aksi [data-a=tutup]'))if(b.textContent==='Kampung')b.textContent='Daftar';if(kep)kp.innerHTML=kep();lukis($('#sheet'));hiasHasil($('#isi'),prt);prt=0;$('#isi').scrollTop=o;for(const u of $('#isi').querySelectorAll('.sub')){const a=u.querySelector('.on');if(a&&u.scrollWidth>u.clientWidth)u.scrollLeft=a.offsetLeft-u.offsetLeft-(u.clientWidth-a.offsetWidth)/2}};tb.innerHTML=(tabs||[]).map(([k,n])=>`<button data-t="${k}" class="${k===shTab?'on':''}">${n}</button>`).join('');tb.style.display=tabs?'':'none';tb.onclick=e=>{const b=e.target.closest('button');if(!b)return;X.klik();const K_=(tabs||[]).map(t=>t[0]),l_=K_.indexOf(shTab);shTab=b.dataset.t;tb.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));$('#isi').scrollTop=0;g();gantiTab(l_,K_.indexOf(shTab))};lembar.segar=g;$('#isi').scrollTop=0;g()}
const tutup=()=>{pamitJ($('#lapis'));$('#lapis').hidden=true;const f=tutup.f;tutup.f=null;f&&f()};
$('#sheet .tutup').onclick=()=>{X.klik();tutup()};$('#lapis').addEventListener('pointerdown',e=>{if(e.target.id==='lapis')tutup()});
$('#sheet').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;X.klik();const u0=S_?uangL():0,da=b.dataset.a,[f,...a]=da.split('|');AKSI[f](...a);if(S_&&uangL()<u0)rasaBeli(da)});
const AKSI={tutup};
// pindah tempat dengan tirai lingkaran
let tirai=null;
function pergi(n,arg){if(tirai)return;SIAP_&&SIAP_.tutup();if(COBA){if(!MBB)[n,arg]=ruteCoba(n,arg);else if(!ruteBebas(n))return}audio();const ganti=()=>{if(TDR&&TDR.mlm&&!RKH)S_.tod=TDR.t0;RKH=null;TDR=null;if(mode==='lomba'&&DLG)DLG.tutup('');tok++;scene&&scene.keluar&&scene.keluar();me&&me.stop();PA=[];TM=[];scene=ADEGAN[n];sceneName=n;cam.manual=0;tray();tray.k=null;scene.masuk(arg);if(COBA&&!MBB&&mode==='lomba')$('#back span').textContent='Daftar';if(mode!=='lomba'&&S_.jadi)lunasi();if(scene.dock){dock(scene.dock());$('#dock').hidden=false}else $('#dock').hidden=true;ukurBawah();kamera(1);simpan()};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!scene)return ganti();tirai={t:0,ganti};X.basah()}
const ADEGAN={};
