// ===================================================================
// VOICE CHAT: ngobrol langsung di kamar atau circle.
// Jalur utama: sambungan langsung antar pemain (WebRTC), paling jernih.
// Kalau jaringannya melarang, suara lewat server yang sama dengan game (terenkripsi, hanya saat bicara).
// ===================================================================
{
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}],AW=window.AudioContext||window.webkitAudioContext;
let mik=null,nyalaM=false,diamT=0,minta_=false,aku_={v:0,an:null},enk=null,cap_=null,kirimB=[],seq=0;
const K=new Map(),M=new Map(),bisu=new Set(),tahu=new Map(),RING={},utk=(id,d)=>BR.siar('suara',d,id);
const adaMik=()=>!!mik,relayList=()=>[...K].filter(([,k])=>k.st==='relay').map(([id])=>id);

// ---------- mikrofon ----------
async function hidupkan(){if(minta_)return;if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return toast('Browser ini belum bisa voice chat.');minta_=true;
  try{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});if(BR.status!=='nyala'){s.getTracks().forEach(t=>t.stop());return}
    mik=s;nyalaM=true;audio();aku_.an=pantau(s);s.getAudioTracks()[0].onended=()=>matikan();toast('Mik nyala. Semua di '+(BR.cr?'circle':'kamar')+' yang online bisa dengar.');X.ting();kabari();for(const id of BR.teman.keys())sambungKe(id)}
  catch(e){toast(e.name==='NotAllowedError'?'Mik-nya belum diizinkan. Ketuk ikon di sebelah kiri alamat web, lalu izinkan mikrofon.':e.name==='NotFoundError'?'Nggak ketemu mikrofon di perangkat ini.':'Mik-nya nggak bisa dipakai. Mungkin lagi dipakai aplikasi lain.')}
  finally{minta_=false;gambarT()}}
function matikan(){if(!mik)return;mik.getTracks().forEach(t=>{t.onended=null;t.stop()});mik=null;nyalaM=false;aku_.an&&aku_.an.src.disconnect();aku_={v:0,an:null};for(const id of[...K.keys()])putusK(id);stopRelay();kabari();gambarT()}
const kabari=ke=>utk(ke,{j:'on',m:mik?(nyalaM?2:1):0});
function geserMik(){if(!mik)return hidupkan();nyalaM=!nyalaM;mik.getAudioTracks().forEach(t=>t.enabled=nyalaM);diamT=T;X.klik();toast(nyalaM?'Mik nyala.':'Mik dibisukan.');kabari();gambarT()}

// ---------- sambungan langsung ----------
const kumpul=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const t=setTimeout(r,1800);pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete'){clearTimeout(t);r()}}});
function putusK(id){const k=K.get(id);if(!k)return;K.delete(id);clearTimeout(k.h);k.pc&&k.pc.close()}
async function sambungKe(id){if(!mik)return;putusK(id);const k={st:'coba',n:Math.random().toString(36).slice(2,8)};K.set(id,k);const ganti=()=>{if(K.get(id)!==k||k.st==='relay')return;k.pc&&k.pc.close();k.pc=null;k.st='relay';mulaiRelay()};
  if(!window.RTCPeerConnection)return ganti();k.h=setTimeout(()=>k.st==='p2p'||ganti(),9000);
  try{const pc=k.pc=new RTCPeerConnection({iceServers:ICE});pc.onconnectionstatechange=()=>{const s=pc.connectionState;if(s==='connected'){k.st='p2p';clearTimeout(k.h);BR.bukaSegar()}if(s==='failed')ganti();if(s==='disconnected')k.h=setTimeout(()=>pc.connectionState!=='connected'&&ganti(),5000)};
    for(const t of mik.getAudioTracks())pc.addTrack(t,mik);await pc.setLocalDescription(await pc.createOffer());await kumpul(pc);if(K.get(id)===k&&k.pc===pc)utk(id,{j:'tawar',n:k.n,s:pc.localDescription.sdp})}catch(e){ganti()}}
function putusM(id){const m=M.get(id);if(!m)return;M.delete(id);m.pc&&m.pc.close();if(m.el){m.el.srcObject=null;m.el.remove()}m.an&&m.an.src.disconnect();m.dek&&m.dek.state!=='closed'&&m.dek.close();m.g&&m.g.disconnect()}
async function dengarkan(id,d){putusM(id);if(!window.RTCPeerConnection)return;const m={v:0};M.set(id,m);const pc=m.pc=new RTCPeerConnection({iceServers:ICE});
  pc.ontrack=e=>{const s=e.streams[0]||new MediaStream([e.track]),el=m.el=document.createElement('audio');el.autoplay=true;el.playsInline=true;el.srcObject=s;el.muted=bisu.has(id);el.style.display='none';document.body.append(el);const main=()=>el.play().catch(()=>addEventListener('pointerdown',main,{once:true}));main();m.an=pantau(s)};
  try{await pc.setRemoteDescription({type:'offer',sdp:d.s});await pc.setLocalDescription(await pc.createAnswer());await kumpul(pc);if(M.get(id)===m)utk(id,{j:'jawab',n:d.n,s:pc.localDescription.sdp})}catch(e){/* nanti lewat server */}}
// pengukur keras suara, untuk gerak mulut
function pantau(s){if(!A.c)return null;try{const src=A.c.createMediaStreamSource(s),an=A.c.createAnalyser();an.fftSize=512;src.connect(an);return{src,an,b:new Float32Array(512)}}catch(e){return null}}
const keras=p=>{if(!p)return 0;p.an.getFloatTimeDomainData(p.b);let s=0;for(const v of p.b)s+=v*v;return Math.sqrt(s/p.b.length)};

// ---------- cadangan lewat server ----------
const b64=u=>btoa(String.fromCharCode(...u)),un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const PEKERJA=`registerProcessor('kb-rekam',class extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2880);this.n=0}process(i){const x=i[0][0];if(x){for(let k=0;k<x.length;k++){this.b[this.n++]=x[k];if(this.n===2880){this.port.postMessage(this.b.slice());this.n=0}}}return true}})`;
let ramai=0;
async function mulaiRelay(){if(enk||!mik)return;if(!window.AudioEncoder||!window.AudioWorkletNode){for(const k of K.values())if(k.st==='relay')k.st='gagal';BR.bukaSegar();return}
  const ini=enk=new AudioEncoder({output:c=>{const u=new Uint8Array(c.byteLength);c.copyTo(u);kirimB.push(b64(u));if(kirimB.length>=(c.duration>=5e4?2:6)){const u=relayList();if(u.length)BR.siar('suara',{j:'d',u,q:seq++,c:kirimB});kirimB=[]}},error:()=>stopRelay()});
  try{const cfg={codec:'opus',sampleRate:48000,numberOfChannels:1,bitrate:18000,opus:{frameDuration:60000}};const ok=await AudioEncoder.isConfigSupported(cfg).catch(()=>null);if(!ok||!ok.supported)delete cfg.opus;ini.configure(cfg);
    const c=cap_=new AW({sampleRate:48000});const url=URL.createObjectURL(new Blob([PEKERJA],{type:'text/javascript'}));await c.audioWorklet.addModule(url);URL.revokeObjectURL(url);if(cap_!==c||!mik)return stopRelay();c.resume();
    const w=new AudioWorkletNode(c,'kb-rekam',{numberOfOutputs:0});c.createMediaStreamSource(mik).connect(w);let t=0;
    w.port.onmessage=({data:f})=>{if(enk!==ini||ini.state!=='configured')return;let s=0;for(const v of f)s+=v*v;if(nyalaM&&Math.sqrt(s/f.length)>.008)ramai=performance.now()+450;t+=6e4;if(performance.now()>ramai||!relayList().length)return;const a=new AudioData({format:'f32-planar',sampleRate:48000,numberOfFrames:f.length,numberOfChannels:1,timestamp:t,data:f});ini.encode(a);a.close()};BR.bukaSegar()}
  catch(e){stopRelay();for(const k of K.values())if(k.st==='relay')k.st='gagal';BR.bukaSegar()}}
function stopRelay(){const e=enk,c=cap_;enk=null;cap_=null;kirimB=[];if(e&&e.state!=='closed')e.close();c&&c.state!=='closed'&&c.close().catch(()=>{})}
function putarRelay(id,d){if(!A.c||!window.AudioDecoder||!Array.isArray(d.c))return;let m=M.get(id);if(!m||!m.dek||m.dek.state==='closed'){putusM(id);m={v:0,nx:0,ts:0,tv:0};M.set(id,m);m.g=A.c.createGain();m.g.gain.value=bisu.has(id)?0:1;m.g.connect(A.c.destination);
    m.dek=new AudioDecoder({output:a=>{const f=new Float32Array(a.numberOfFrames);a.copyTo(f,{planeIndex:0,format:'f32-planar'});const sr=a.sampleRate;a.close();if(!A.c||A.c.state!=='running')return;const b=A.c.createBuffer(1,f.length,sr);b.copyToChannel(f,0);const now=A.c.currentTime;if(m.nx<now+.02)m.nx=now+.16;if(m.nx>now+.9)return;const s=A.c.createBufferSource();s.buffer=b;s.connect(m.g);s.start(m.nx);m.nx+=b.duration;let e=0;for(const v of f)e+=v*v;m.v=Math.sqrt(e/f.length);m.tv=T;m.dgr=(m.dgr||0)+1},error:()=>{}});m.dek.configure({codec:'opus',sampleRate:48000,numberOfChannels:1})}
  for(const s of d.c.slice(0,12)){if(typeof s!=='string'||s.length>2400)return;try{m.dek.decode(new EncodedAudioChunk({type:'key',timestamp:m.ts+=6e4,data:un64(s)}))}catch(e){return}}}

// ---------- tampilan ----------
document.head.insertAdjacentHTML('beforeend',`<style>#tmik.on{transform:none;box-shadow:var(--lp);background:#d8f2d0}@media(max-width:620px){#hud.gtg #brg{flex-direction:column;align-items:flex-end}#hud.gtg #misi{max-width:calc(100% - 60px)}}@media(max-height:480px) and (orientation:landscape){#brg{flex-direction:row}}
.tmn .bs{background:#fff;padding:2px 8px;min-width:48px;display:grid;place-items:center}.tmn .bs canvas{width:32px;height:32px}</style>`);
$('#brg').insertAdjacentHTML('afterbegin',`<button id="tmik" class="kue" hidden aria-label="Mikrofon">${ic('ui:mikmati')}</button>`);
$('#tmik').onclick=()=>{audio();geserMik()};
function gambarT(){const b=$('#tmik');b.hidden=BR.status!=='nyala'||!BR.teman.size;b.classList.toggle('on',adaMik()&&nyalaM);b.setAttribute('aria-label',nyalaM?'Bisukan mikrofon':'Nyalakan mikrofon');b.querySelector('canvas').dataset.ic=nyalaM?'ui:mik':'ui:mikmati';if(!$('#hud').hidden)lukis(b);BR.bukaSegar()}
AKSI.sr=(f,id)=>{audio();if(f==='mik')geserMik();if(f==='lepas')matikan();if(f==='bisu'){bisu.has(id)?bisu.delete(id):bisu.add(id);const m=M.get(id);if(m){if(m.el)m.el.muted=bisu.has(id);if(m.g)m.g.gain.value=bisu.has(id)?0:1}BR.bukaSegar()}};
SR={
 kartu(){if(!BR.teman.size)return'';const g_=[...K].filter(([,k])=>k.st==='gagal').map(([id])=>BR.teman.get(id)).filter(Boolean),r=relayList().length;return`<div class="kotak" style="background:#d8f2d0">${ic(nyalaM?'ui:mik':'ui:mikmati')}<span><b>Voice chat</b>${!mik?'Nyalakan mik buat ngobrol langsung. Dengar teman nggak perlu mik.':(nyalaM?'Mik kamu nyala.':'Mik kamu dibisukan.')+(r?' Sebagian suara lewat server, jadi agak telat.':'')+(g_.length?' Suara kamu nggak tembus ke '+g_.map(t=>esc(t.nama)).join(', ')+'.':'')}</span></div><div class="aksi" style="padding-top:0"><button class="kue ${nyalaM?'':'utama'}" data-a="sr|mik">${!mik?'Nyalakan mik':nyalaM?'Bisukan':'Buka bisu'}</button>${mik?'<button class="kue" data-a="sr|lepas">Matikan mik</button>':''}</div>`},
 tombol(t){const s=tahu.get(t.id);return s?`<button class="bs" data-a="sr|bisu|${t.id}" aria-label="${bisu.has(t.id)?'Dengarkan':'Bisukan'} ${esc(t.nama)}">${ic(bisu.has(t.id)||s===1?'ui:mikmati':'ui:mik')}</button>`:''},
 datang(id){if(mik){kabari(id);sambungKe(id)}gambarT()},
 pergi(id){putusK(id);putusM(id);tahu.delete(id);if(!relayList().length)stopRelay();gambarT()},
 tutup(){matikan();for(const id of[...M.keys()])putusM(id);tahu.clear();bisu.clear();$('#tmik').hidden=true},
 terima(d,id){if(!d||typeof d!=='object')return;
  if(d.j==='on'){const a=tahu.get(id)||0,m=d.m===2?2:d.m===1?1:0;m?tahu.set(id,m):tahu.delete(id);if(!m)putusM(id);const t=BR.teman.get(id);if(t&&!a&&m===2)toast(t.nama+' nyalain mik.');gambarT();return}
  if(d.j==='tawar'&&typeof d.s==='string'&&d.s.length<20000)return void dengarkan(id,{s:d.s,n:String(d.n).slice(0,8)});
  if(d.j==='jawab'&&typeof d.s==='string'){const k=K.get(id);if(k&&k.pc&&k.n===d.n&&k.pc.signalingState==='have-local-offer')k.pc.setRemoteDescription({type:'answer',sdp:d.s}).catch(()=>{});return}
  if(d.j==='d'&&Array.isArray(d.u)&&d.u.includes(BR.self))putarRelay(id,d)},
 step(dt){if(!!$('#tmik').hidden===(BR.status==='nyala'&&BR.teman.size>0))gambarT();
  if(mik&&!nyalaM&&T-diamT>120)matikan();let ada=0;const mulut=(p,v)=>{if(v>.012&&!p.makan){p.mo=clamp(v*7,.12,1);p.bcr=T+.25;ada=1}else if(p.bcr&&T>p.bcr){p.bcr=0;if(!p.say&&p.et<=0)p.mo=0}};
  if(mik){aku_.v=nyalaM?keras(aku_.an):0;mulut(me,aku_.v)}
  for(const[id,m]of M){const t=BR.teman.get(id);if(!t)continue;const v=bisu.has(id)?0:m.an?keras(m.an):T-m.tv<.2?m.v:0;m.v_=v;mulut(t.p,v)}
  if(A.m&&A.musik)A.m.gain.value=lerp(A.m.gain.value,ada?.18:VMUS,1-Math.pow(.2,dt))},
 tanda(c,p){if(!p.bcr)return;const w=c.measureText(p.nama).width/2+16,y=p.y+24;for(let i=0;i<3;i++){const h=6+abs(sin(T*9+i*1.3))*14*p.mo;L(c,P(`M${p.x+w+i*8},${y-h/2}v${h}`),'#4b2136',8);L(c,P(`M${p.x+w+i*8},${y-h/2}v${h}`),'#8fe06a',4.5)}},
 info:()=>({mik:adaMik(),nyalaM,K:[...K].map(([id,k])=>k.st),M:[...M].map(([id,m])=>({p2p:m.pc?m.pc.connectionState:null,relay:m.dgr||0,v:m.v_||0}))})};
}
