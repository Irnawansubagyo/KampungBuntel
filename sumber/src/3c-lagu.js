// ===================================================================
// LAGU REKAMAN: enam lagu di folder musik/, diunduh satu-satu di belakang layar sesudah game terbuka.
// Selama belum terunduh (atau gagal, atau tidak ada internet), lagu hitungan di 3a-suara yang bunyi.
// Disimpan di simpanan sendiri (lagubuntel-1), jadi tidak terunduh ulang tiap kali game diperbarui.
// Kalau lagunya diganti: naikkan angka di RKV supaya nama berkasnya baru.
// ===================================================================
const RKV={pagi:1,siang:1,sore:1,malam:1,kisah:1,lomba:1},RKC='lagubuntel-1',RVOL=1.5,RKB={},RKX={};let RK=null,RKJ=0,RKD=null,RKU=0,RKM=0;
const alamatL=k=>[location.pathname.replace(/\/(app\/)?(en\/)?(index\.html)?$/,''),'musik',[k,RKV[k],'.mp3'].join('')].join('/');
async function ambilL(k){const u=alamatL(k);let s=null;try{s=await caches.open(RKC)}catch(e){}
  let r=s&&await s.match(u).catch(()=>null);if(!r){r=await fetch(u);if(!r.ok)throw 0;if(s)await s.put(u,r.clone()).catch(()=>{})}RKB[k]=await r.arrayBuffer()}
// lagu yang lagi cocok didahulukan. Mode hemat data: cukup yang cocok saja. Gagal: coba lagi semenit kemudian
async function unduhL(){if(RKU||!/^http/.test(location.protocol)||typeof fetch!=='function')return;RKU=1;const hemat=navigator.connection&&navigator.connection.saveData;
  try{for(;;){const m=laguCocok(),k=RKB[m]||RKX[m]?!hemat&&Object.keys(RKV).find(k=>!RKB[k]&&!RKX[k]):m;if(!k)break;await ambilL(k);await new Promise(r=>setTimeout(r,1500))}
   try{const s=await caches.open(RKC),b=Object.keys(RKV).map(k=>new URL(alamatL(k),location.href).href);for(const q of await s.keys())if(!b.includes(q.url))await s.delete(q)}catch(e){}
   RKU=hemat?0:2}catch(e){setTimeout(()=>{RKU=0},6e4)}}
const henR=(d=.8)=>{if(!RK)return;const{s,g,c}=RK,t=c.currentTime;RK=null;try{g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(RVOL,t);g.gain.linearRampToValueAtTime(0,t+d);s.stop(t+d+.05)}catch(e){}};
// true = urusan lagu dipegang rekaman, lagu hitungan tidak perlu jalan
function rekamL(mau,now){const c=A.c,beda=k=>['lomba','kisah'].some(q=>(mau===q)!==(k===q));if(!RKU&&!RKB[mau]&&!RKX[mau])unduhL();
  if(RK&&RK.c!==c){RK=null;RKJ=0}
  if(RK){if(!beda(RK.k)){if(now<RK.ak)return true;RKJ=now+(RK.k==='lomba'?1:rnd(10,22));RK=null}else{henR();RKJ=0}}
  if(now<RKJ&&!beda(A.lg))return true;
  // baru dibuka: tunggu sebentar, siapa tahu lagunya sudah tersimpan, supaya tidak ganti lagu di tengah jalan
  if(!RKB[mau]){RKM=RKM||performance.now();return RKU===1&&!RKX[mau]&&performance.now()-RKM<2500}
  if(RKD)return true;
  const j=RKD={k:mau},gagal=()=>{if(RKD===j)RKD=null;delete RKB[mau];RKX[mau]=1;/* berkasnya rusak: pakai lagu hitungan, buang simpanannya */try{caches.open(RKC).then(s=>s.delete(alamatL(mau))).catch(()=>{})}catch(e){}};
  // diurai di 32 kHz supaya hemat memori; satu lagu saja yang ada di memori
  let D=c;try{D=new OFL(2,1,32000)}catch(e){}
  try{const p=D.decodeAudioData(RKB[mau].slice(0),b=>{if(RKD!==j)return;RKD=null;const m=laguCocok();if(A.c!==c||['lomba','kisah'].some(q=>(m===q)!==(j.k===q)))return;
    hentiLagu();const s=c.createBufferSource(),g=c.createGain(),t=c.currentTime+.08;s.buffer=b;g.gain.value=RVOL;s.connect(g);g.connect(A.m);s.start(t);s.onended=()=>{try{g.disconnect()}catch(e){}};A.lg=j.k;A.i=0;A.pl=1;RK={k:j.k,s,g,c,ak:t+b.duration};RKJ=0},gagal);p&&p.catch&&p.catch(()=>{})}catch(e){gagal();return false}
  return true}
