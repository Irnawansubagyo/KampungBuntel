// ===================================================================
// LAGU REKAMAN: enam lagu di folder musik/, diunduh satu-satu di belakang layar sesudah game terbuka.
// Selama belum terunduh (atau gagal, atau tidak ada internet), lagu hitungan di 3a-suara yang bunyi.
// Disimpan di simpanan sendiri (lagubuntel-1), jadi tidak terunduh ulang tiap kali game diperbarui.
// Kalau lagunya diganti: naikkan angka di RKV supaya nama berkasnya baru.
// ===================================================================
const RKV={pagi:2,siang:2,sore:2,malam:2,kisah:2,lomba:2},RKC='lagubuntel-1',RVOL=1.5,RKB={},RKX={};let RKC2=null,RK=null,RKJ=0,RKD=null,RKU=0,RKM=0,RKS=0,RKMLM=0;
// Lagu lomba berputar tanpa jeda. Berkasnya dilebihkan setengah detik di depan dan belakang, jadi titik putarnya aman walau tiap HP mengurai MP3 sedikit beda.
const PTRL={lomba:[.5,48.5]};
// RKS = lagu berikutnya paling cepat mulai kapan (menunggu lagu sebelumnya reda), RKMLM = sejak kapan lagunya tidak cocok lagi dengan siang/malam
const alamatL=k=>[location.pathname.replace(/\/(app\/)?(en\/)?(index\.html)?$/,''),'musik',[k,RKV[k],'.mp3'].join('')].join('/');
async function ambilL(k){const u=alamatL(k);let s=null;try{s=await caches.open(RKC)}catch(e){}
  let r=s&&await s.match(u).catch(()=>null);if(!r){r=await fetch(u);if(!r.ok)throw 0;if(s)await s.put(u,r.clone()).catch(()=>{})}RKB[k]=await r.arrayBuffer()}
// lagu yang lagi cocok didahulukan. Mode hemat data: cukup yang cocok saja. Gagal: coba lagi semenit kemudian
async function unduhL(){if(RKU||!/^http/.test(location.protocol)||typeof fetch!=='function')return;RKU=1;const hemat=navigator.connection&&navigator.connection.saveData;
  try{for(;;){const m=laguCocok(),k=RKB[m]||RKX[m]?!hemat&&Object.keys(RKV).find(k=>!RKB[k]&&!RKX[k]):m;if(!k)break;await ambilL(k);await new Promise(r=>setTimeout(r,1500))}
   try{const s=await caches.open(RKC),b=Object.keys(RKV).map(k=>new URL(alamatL(k),location.href).href);for(const q of await s.keys())if(!b.includes(q.url))await s.delete(q)}catch(e){}
   RKU=hemat?0:2}catch(e){setTimeout(()=>{RKU=0},6e4)}}
const beda2=(a,b)=>['lomba','kisah'].some(q=>(a===q)!==(b===q));
const henR=(d=.8)=>{if(!RK)return;const{s,g,c}=RK,t=c.currentTime;RK=null;RKS=t+d+.1;try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(RVOL,t);g.gain.linearRampToValueAtTime(0,t+d);s.stop(t+d+.05)}catch(e){}};
// true = urusan lagu dipegang rekaman, lagu hitungan tidak perlu jalan
function rekamL(mau,now){const c=A.c,beda=k=>beda2(mau,k);if(!RKU&&!RKB[mau]&&!RKX[mau])unduhL();
  if(RKC2!==c){RKC2=c;RK=null;RKJ=RKS=RKMLM=0}
  if(RK){if(!beda(RK.k)){if(now<RK.ak){
      // hari sudah berganti malam (atau sebaliknya): lagunya mereda pelan, tidak menunggu habis
      if((mau==='malam')===(RK.k==='malam')||mau==='lomba'||mau==='kisah'||!RKB[mau])RKMLM=0;else if(!RKMLM)RKMLM=now;else if(now-RKMLM>4){RKMLM=0;henR(3);RKS+=.8;RKJ=0}
      return true}RKJ=now+(RK.k==='lomba'?1:rnd(8,18));RK=null}else{henR();RKJ=0}}
  if(now<RKS||now<RKJ&&!beda(A.lg))return true;
  // baru dibuka: tunggu sebentar, siapa tahu lagunya sudah tersimpan, supaya tidak ganti lagu di tengah jalan
  if(!RKB[mau]){RKM=RKM||performance.now();return RKU===1&&!RKX[mau]&&performance.now()-RKM<2500}
  if(RKD)return true;
  const j=RKD={k:mau},gagal=()=>{if(RKD===j)RKD=null;delete RKB[mau];RKX[mau]=1;/* berkasnya rusak: pakai lagu hitungan, buang simpanannya */try{caches.open(RKC).then(s=>s.delete(alamatL(mau))).catch(()=>{})}catch(e){}};
  // diurai di 32 kHz supaya hemat memori; satu lagu saja yang ada di memori
  let D=c;try{D=new OFL(2,1,32000)}catch(e){}
  try{const p=D.decodeAudioData(RKB[mau].slice(0),b=>{if(RKD!==j)return;RKD=null;const m=laguCocok();if(A.c!==c||beda2(m,j.k))return;
    // lagu hitungan yang lagi jalan: kalau suasananya sama, tunggu potongan birama terakhirnya selesai; kalau beda, redakan dulu
    const kini=c.currentTime,ada=SUM.length>0;let t=kini+.08;if(ada&&A.lg&&!beda2(A.lg,j.k)&&SAK>kini&&SAK<kini+16){SUG++;SUP=null;SUM=[];t=SAK+.7}else{hentiLagu();if(ada)t=kini+.6}
    const s=c.createBufferSource(),g=c.createGain(),q=PTRL[j.k];s.buffer=b;if(q&&b.duration>=q[1]){s.loop=true;s.loopStart=q[0];s.loopEnd=q[1]}g.gain.value=RVOL;s.connect(g);g.connect(A.m);if(s.loop){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(RVOL,t+.02);s.start(t,q[0])}else s.start(t);s.onended=()=>{try{g.disconnect()}catch(e){}};A.lg=j.k;A.i=0;A.pl=1;RK={k:j.k,s,g,c,ak:s.loop?1/0:t+b.duration};RKJ=RKMLM=0},gagal);p&&p.catch&&p.catch(()=>{})}catch(e){gagal();return false}
  return true}
