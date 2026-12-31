// ===================================================================
// SUARA: efek dan suara alam dibuat dari hitungan. Lagu rekamannya diurus 3c-lagu.js, lagu hitungan di sini jadi cadangan.
// Aturan rasa: serangan lembut, tidak ada gelombang kotak atau gergaji, nada tinggi diredam, ada gema ruang tipis.
// Alat musiknya: petikan senar nilon (ukulele, kacapi), kalimba, marimba kayu, suling bambu, bas, bantalan, kendang pelan.
// Jalurnya: efek (A.g), musik (A.m), alam (A.a) -> gema dan peredam puncak -> pengeras suara
// ===================================================================
const A={c:null,sfx:true,musik:true,alam:true,g:null,m:null,a:null,a2:null,r:null,o:null,next:0,i:0,lg:null,ol:0};
const VMUS=.4,VSFX=.62,VALM=.6;
function rangkaiA(c){A.c=c;const jl=(v,f)=>{const g=c.createGain(),l=c.createBiquadFilter();g.gain.value=v;l.type='lowpass';l.frequency.value=f;l.Q.value=.3;g.connect(l);return[g,l]};
  const o=A.o=c.createDynamicsCompressor();o.threshold.value=-15;o.knee.value=14;o.ratio.value=3.2;o.attack.value=.006;o.release.value=.24;o.connect(c.destination);
  // gema: kamar kecil dari kayu, 1,2 detik
  const sr=c.sampleRate,n=sr*1.2|0,b=c.createBuffer(2,n,sr);for(let k=0;k<2;k++){const q=b.getChannelData(k);let l=0;for(let i=0;i<n;i++){const t=i/n,z=.55-.45*t;l+=((R()*2-1)-l)*z;q[i]=l*Math.pow(1-t,3.2)*(i<sr*.012?i/(sr*.012):1)}}
  const v=c.createConvolver();v.buffer=b;const w=c.createGain();w.gain.value=.5;v.connect(w);w.connect(o);A.r=v;
  let l;[A.g,l]=jl(VSFX,6200);l.connect(o);const k1=c.createGain();k1.gain.value=.3;l.connect(k1);k1.connect(v);
  A.m=c.createGain();A.m.gain.value=A.musik?VMUS:0;A.m.connect(o);{/* jalur cadangan: lagu dibunyikan langsung kalau perangkatnya tidak bisa menyiapkan lagu lebih dulu */const[a,q]=jl(1,5200),k2=c.createGain();q.connect(A.m);k2.gain.value=.5;q.connect(k2);k2.connect(v);A.ml=a}
 
  [A.a,l]=jl(A.alam?VALM:0,7000);A.af=l;l.connect(o);const k3=c.createGain();k3.gain.value=.34;l.connect(k3);k3.connect(v);
  // suara yang berputar terus (angin, hujan, jangkrik) tidak lewat gema, supaya gemanya bisa istirahat
  [A.a2,l]=jl(A.alam?VALM:0,7000);A.af2=l;l.connect(o);
  PTK.clear();hujanS=anginS=jangkS=null;A.next=c.currentTime+.15;A.i=0;A.lg=null;A.pl=0;SUP=null;SUG++;SUM=[]}
function audio(){if(A.c)return A.c.resume();/* di HP, cadangan suaranya sedikit lebih panjang (0,06 detik) supaya tidak putus waktu HP-nya sibuk */try{const K=window.AudioContext||window.webkitAudioContext;let c;try{c=new K(SENTUH?{latencyHint:.06}:{})}catch(e){c=new K()}rangkaiA(c)}catch(e){A.c=null}}
const geserS=(g,p,out)=>{if(p&&A.c.createStereoPanner){const s=A.c.createStereoPanner();s.pan.value=p;g.connect(s);s.connect(out)}else g.connect(out)};
const boleh=out=>A.c&&(out||A.sfx);
// ---------- dasar ----------
// nada polos. Nama gelombang lama yang tajam (square, sawtooth) dibulatkan jadi segitiga
function nada(f,d=.12,ty='sine',v=.3,sl=0,at=0,out){if(!boleh(out))return;const c=A.c,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain(),k=ty==='square'||ty==='sawtooth';o.type=k?'triangle':ty;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+sl),t+d);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*(k?1.25:.86),t+Math.min(.014,d*.3));g.gain.exponentialRampToValueAtTime(.0008,t+d*1.25);o.connect(g);g.connect(out||A.g);o.start(t);o.stop(t+d*1.25+.03)}
let DSB=null;
function desis(d=.15,v=.2,f=2000,at=0,out,Q=.8){if(!boleh(out))return;const c=A.c,t=c.currentTime+at;if(!DSB||DSB.sampleRate!==c.sampleRate){const n=c.sampleRate;DSB=c.createBuffer(1,n,n);const q=DSB.getChannelData(0);for(let i=0;i<n;i++)q[i]=R()*2-1}
  const s=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain();s.buffer=DSB;l.type='bandpass';l.frequency.value=Math.min(f,3600);l.Q.value=Q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*1.15,t+Math.min(.006,d*.2));g.gain.linearRampToValueAtTime(v*.42,t+d*.42);g.gain.linearRampToValueAtTime(0,t+d);s.connect(l);l.connect(g);g.connect(out||A.g);s.start(t,R()*.7,d+.03)}
// ---------- alat musik ----------
// senar nilon: getarannya dihitung (Karplus-Strong), lalu disimpan per nada
const PTK=new Map();
function senarB(f){const k=Math.round(f*2);let b=PTK.get(k);if(b){PTK.delete(k);PTK.set(k,b);return b}const sr=A.c.sampleRate,N=Math.max(8,Math.floor(sr/f-.5)),n=sr*clamp(1.9-f/700,.7,1.7)|0,q=new Float32Array(n);let l=0,m=0;for(let i=0;i<N;i++){l+=((R()*2-1)-l)*.34;q[i]=l;m+=l}m/=N;for(let i=0;i<N;i++)q[i]-=m;for(let i=N-1,p=N*.22|0;i>=p;i--)q[i]-=q[i-p]*.6;
  const g=Math.pow(.001,1/(f*clamp(2.3-f/520,.7,1.9)));for(let i=N;i<n;i++)q[i]=g*.5*(q[i-N]+(i>N?q[i-N-1]:q[N-1]));let z=0;for(let i=0;i<n;i++)z=Math.max(z,abs(q[i]));for(let i=0;i<n;i++)q[i]*=.9/z*Math.min(1,i/60)*Math.min(1,(n-i)/(sr*.12));
  b=A.c.createBuffer(1,n,sr);b.copyToChannel(q,0);b._r=f*(N+.5)/sr;if(PTK.size>=100)PTK.delete(PTK.keys().next().value);PTK.set(k,b);return b}
function petik(f,at=0,v=.3,out,p=0,d=0){if(!boleh(out))return;const c=A.c,t=c.currentTime+at,b=senarB(f),s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=b._r;g.gain.setValueAtTime(v,t);if(d){g.gain.setValueAtTime(v,t+d);g.gain.exponentialRampToValueAtTime(.001,t+d+.09)}s.connect(g);geserS(g,p,out||A.g);s.start(t);if(d)s.stop(t+d+.12)}
// kalimba: nada dasar yang panjang ditambah denting pendek di atasnya
function kalimba(f,at=0,v=.25,out,p=0,d=1.15){if(!boleh(out))return;const c=A.c,t=c.currentTime+at,g=c.createGain();g.gain.value=v;for(const[r,a,e]of[[1,1,d],[2.01,.16,d*.5],[5.42,.07,.09]]){if(f*r>9000)continue;const o=c.createOscillator(),h=c.createGain();o.frequency.value=f*r;h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(a,t+.007);h.gain.exponentialRampToValueAtTime(.0008,t+e);o.connect(h);h.connect(g);o.start(t);o.stop(t+e+.02)}geserS(g,p,out||A.g)}
const marimba=(f,at=0,v=.25,out,p=0)=>{if(!boleh(out))return;const c=A.c,t=c.currentTime+at,g=c.createGain(),e=clamp(.75-f/2600,.22,.6);g.gain.value=v;for(const[r,a,l]of[[1,1,e],[3.93,.14,e*.28]]){const o=c.createOscillator(),h=c.createGain();o.frequency.value=f*r;h.gain.setValueAtTime(0,t);h.gain.linearRampToValueAtTime(a,t+.006);h.gain.exponentialRampToValueAtTime(.0008,t+l);o.connect(h);h.connect(g);o.start(t);o.stop(t+l+.02)}geserS(g,p,out||A.g)};
// suling bambu: napas dulu, baru nadanya bergetar pelan
function suling(f,at=0,d=.6,v=.16,out,p=0){if(!boleh(out))return;const c=A.c,t=c.currentTime+at,g=c.createGain(),o=c.createOscillator(),o2=c.createOscillator(),h=c.createGain(),lf=c.createOscillator(),lg=c.createGain();o.type='sine';o2.type='triangle';h.gain.value=.16;o.frequency.setValueAtTime(f*.982,t);o.frequency.exponentialRampToValueAtTime(f,t+.07);o2.frequency.value=f;lf.frequency.value=4.8;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(d>.5?f*.0055:0,t+Math.min(d,.6));lf.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.075,d*.4));g.gain.setValueAtTime(v*.92,t+Math.max(.08,d*.72));g.gain.linearRampToValueAtTime(0,t+d+.13);o.connect(g);o2.connect(h);h.connect(g);geserS(g,p,out||A.g);for(const x of[o,o2,lf]){x.start(t);x.stop(t+d+.16)}desis(Math.min(.16,d),v*.12,f*2.1,at,out||A.g,1.6)}
function bas(f,at=0,v=.3,out,d=.5){if(!boleh(out))return;const c=A.c,t=c.currentTime+at,g=c.createGain(),l=c.createBiquadFilter();l.type='lowpass';l.frequency.value=420;for(const[ty,a]of[['sine',1],['triangle',.35]]){const o=c.createOscillator(),h=c.createGain();o.type=ty;h.gain.value=a;o.frequency.value=f;o.connect(h);h.connect(g);o.start(t);o.stop(t+d+.1)}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.018);g.gain.exponentialRampToValueAtTime(.001,t+d+.06);g.connect(l);l.connect(out||A.g)}
function bantal(F_,at,d,v,out){if(!boleh(out))return;const c=A.c,t=c.currentTime+at,g=c.createGain(),l=c.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(500,t);l.frequency.linearRampToValueAtTime(950,t+d*.5);l.frequency.linearRampToValueAtTime(480,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.34);g.gain.setValueAtTime(v,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d*1.14);for(const f of F_)for(const e of[-3,3]){const o=c.createOscillator();o.type='triangle';o.frequency.value=f;o.detune.value=e;o.connect(g);o.start(t);o.stop(t+d*1.15)}g.connect(l);l.connect(out||A.g)}
const kendang=(at,v,out,k=1)=>{nada(150*k,.17,'sine',v,-76*k,at,out);desis(.03,v*.3,700,at,out)};
const kayuS=(f,at=0,v=.2,out)=>{nada(f,.055,'sine',v,-f*.32,at,out);nada(f*2.7,.02,'sine',v*.22,0,at,out)};
// ---------- efek ----------
const PL=[523,587,659,784,880,1047,1175,1319,1568];
const X={klik:()=>kayuS(720,0,.3),pop:()=>{nada(360,.095,'sine',.4,420);kalimba(1047,.03,.08,0,0,.35)},
 koin:()=>{kalimba(1319,0,.13,0,-.1,.5);kalimba(1976,.075,.12,0,.12,.8)},
 makan:()=>{desis(.1,.62,900,0,0,1.1);desis(.08,.44,620,.075,0,1.1);nada(170,.09,'sine',.26,-50)},
 krauk:()=>{for(let i=0;i<4;i++)desis(.026+R()*.02,.55-.07*i,1500+R()*1500,i*.024+R()*.008,0,1.4);nada(190,.05,'sine',.12,-60)},
 basah:()=>{desis(.26,.2,1000);for(let i=0;i<3;i++)nada(420+R()*260,.08,'sine',.11,360,.03+i*.07+R()*.03)},
 gosok:()=>desis(.1,.09,2300,0,0,.6),lompat:()=>{nada(290,.18,'sine',.36,260);desis(.05,.1,900)},
 jatuh:()=>{nada(190,.17,'sine',.52,-110);desis(.08,.4,420)},gali:()=>{desis(.15,1,520);desis(.12,.7,340,.06);nada(120,.1,'sine',.2,-40)},
 menang:()=>{[523,659,784,1047].forEach((f,i)=>{petik(f/2,i*.1,.13,0,-.15);kalimba(f,i*.1,.12,0,.15)});[523,659,784].forEach(f=>petik(f,.46,.07));kalimba(1568,.5,.08,0,.2,1.5);bas(131,.4,.13,0,.8)},
 kalah:()=>{marimba(392,0,.18);marimba(330,.17,.16);marimba(262,.36,.17);suling(523,.36,.34,.035)},
 naik:()=>{[0,2,4,5,8].forEach((n,i)=>{kalimba(PL[n],i*.075,.11,0,-.3+i*.15);petik(PL[n]/2,i*.075,.09)});bantal([262,330,392],.3,1.1,.02);bas(131,.3,.12,0,.9)},
 petok:()=>[0,.1,.21].forEach((a,i)=>ngomel(i===2?610:430,i===2?.17:.07,a,.13,[900,1900],i===2?-170:70)),
 ting:()=>[0,.2,.4].forEach((a,i)=>{const v=.1-i*.02;for(const[r,q,d]of[[1,1,.55],[2.74,.36,.3],[5.1,.1,.12]])nada(1568*r,d,'sine',v*q,0,a)}),
 plung:()=>{nada(560,.17,'sine',.32,-400);nada(300,.1,'sine',.13,330,.11);desis(.16,.08,900,.02)},tepuk:()=>[0,.011,.024].forEach((a,i)=>desis(.05+i*.03,.46,1150,a,0,1.1))};
// ocehan: bunyi lewat dua rongga mulut, jadi terdengar seperti a-i-u-e-o, bukan bip
function ngomel(f,d,at,v,[a,b],sl=0){if(!boleh())return;const c=A.c,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(Math.max(60,f+sl),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.022,d*.3));g.gain.setValueAtTime(v,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);
  for(const[q,w,z]of[[a,1,5],[b,.32,7],[f*1.1,.5,1.4]]){const l=c.createBiquadFilter(),h=c.createGain();l.type='bandpass';l.frequency.value=q;l.Q.value=z;h.gain.value=w;o.connect(l);l.connect(h);h.connect(g)}g.connect(A.g);o.start(t);o.stop(t+d+.02)}
const VKL=[[760,1250],[330,2100],[360,820],[500,1750],[520,950]];let vkA=0;
const suara=(p=1,n=4)=>{if(!A.sfx)return;for(let i=0;i<n;i++){vkA=(vkA+1+(R()*3|0))%5;const u=i===n-1;ngomel((205+R()*70)*Math.pow(p,.8),u?.13:.085,i*.088,.13,VKL[vkA],u?-28:R()*50-18)}};
// ---------- lagu ----------
// ditulis per baris: satu titik nada = seperdelapan, '.' menahan nada sebelumnya, '_' diam
const NT_={c:0,d:2,e:4,f:5,g:7,a:9,b:11},hzN=m=>440*Math.pow(2,(m-69)/12);
const nadaM=s=>{const m=/^([a-g])(#|b)?(\d)$/.exec(s);return NT_[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)};
const AKR={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],M7:[0,4,7,11],6:[0,4,7,9]};
const akorM=s=>{const m=/^([A-G])(#|b)?(.*)$/.exec(s),r=NT_[m[1].toLowerCase()]+(m[2]==='#'?1:m[2]==='b'?-1:0);return{r,t:AKR[m[3]].map(x=>r+x)}};
// nada akor yang jatuh di antara dua batas, dari rendah ke tinggi
const susunA=(k,a,b)=>{const o=[];for(let m=a;m<=b;m++)if(k.t.some(x=>(m-x)%12===0))o.push(m);return o};
const barisM=s=>{const a=s.trim().split(/\s+/),E=[];a.forEach((k,i)=>{if(k==='_')E.push([i,0]);else if(k!=='.')E.push([i,nadaM(k)])});const o=new Map();E.forEach(([i,m],j)=>m&&o.set(i,[m,(E[j+1]?E[j+1][0]:a.length)-i]));return o};
const LAGU={
 // keroncong santai, matahari baru naik
 pagi:{t:86,g:'kr',a:['F','Dm','Gm7','C7','F','A7','Dm Gm','C7 F'],b:['Bb','C','Am','Dm','Gm','C7','F','C7'],
  A:'c5 . a4 . c5 . f5 . e5 . d5 . . . a4 . bb4 . d5 . f5 . d5 . c5 . . . . . _ _ c5 . a4 . c5 . f5 . g5 . e5 . c#5 . e5 . d5 . f5 . bb4 . d5 . c5 . e5 . f5 . _ _',
  B:'d5 . . f5 d5 . bb4 . c5 . . e5 c5 . g4 . a4 . c5 . e5 . c5 . d5 . . . a4 . . . bb4 . a4 . g4 . bb4 . c5 . bb4 . a4 . g4 . a4 . . c5 f5 . . . e5 . d5 . c5 . _ _',in:['suling','kalimba','suling','marimba']},
 // siang di jalan kampung, riang tapi tidak buru-buru
 siang:{t:96,g:'kr',a:['G','Em','C','D7','G','Em','Am D7','G'],b:['C','G','Am','Em','C','G','A7','D7'],
  A:'d5 _ b4 d5 g5 _ d5 _ e5 _ b4 e5 g5 _ e5 _ c5 _ e5 _ g5 e5 c5 _ d5 . . _ a4 b4 c5 _ d5 _ b4 d5 g5 _ a5 _ b5 _ g5 _ e5 _ g5 _ a5 _ e5 _ f#5 _ d5 _ g5 . . _ _ _ _ _',
  B:'e5 . g5 . e5 . c5 . d5 . g5 . d5 . b4 . c5 . e5 . a5 . e5 . g5 . . . e5 . _ _ e5 _ e5 g5 _ e5 c5 _ d5 _ d5 g5 _ d5 b4 _ c#5 _ e5 _ g5 _ e5 _ f#5 . e5 . d5 . _ _',in:['marimba','suling','marimba','kalimba']},
 // sore: tangga nada degung (c e f g b), kacapi dan suling
 sore:{t:64,g:'dg',a:['C','C','F','G','C','Em','F','C'],b:['C','F','G','G','C','Em','F','C'],
  K:{C:'c3 g3 c4 e4 g4 e4 c4 g3',F:'f3 c4 e4 f4 g4 f4 e4 c4',G:'g3 b3 e4 g4 b4 g4 e4 b3',Em:'e3 b3 e4 g4 b4 g4 e4 b3'},
  A:'g4 . . . e4 . f4 . e4 . . . . . _ _ g4 . b4 . c5 . . . b4 . g4 . . . _ _ c5 . . b4 c5 . e5 . b4 . . . g4 . f4 . e4 . f4 . g4 . f4 e4 c4 . . . . . _ _',
  B:'e5 . . . c5 . b4 . c5 . . . . . _ _ b4 . g4 . f4 . g4 . b4 . . . . . _ _ c5 . e5 . f5 . e5 . c5 . b4 . g4 . . . f4 . g4 . b4 . g4 f4 e4 . . . . . _ _',in:['suling','kalimba','suling','petik']},
 // malam dan hujan: kalimba, bantalan, bas. Pelan sekali
 malam:{t:58,g:'lf',a:['CM7','Am7','FM7','G6','Em7','Am7','Dm7','G7'],b:['FM7','Em7','Dm7','CM7','FM7','Em7','Dm7','CM7'],
  A:'e5 . . . g5 . . . c5 . . . . . b4 . a4 . . . c5 . e5 . d5 . . . . . _ _ g5 . . . e5 . . . c5 . . . a4 . . . f5 . . . d5 . . . b4 . . . . . _ _',
  B:'a5 . . . g5 . f5 . g5 . . . e5 . . . f5 . . . e5 . d5 . e5 . . . . . _ _ c5 . . . a4 . c5 . b4 . . . g4 . . . a4 . . . d5 . . . c5 . . . . . _ _',in:['kalimba','suling','kalimba','petik']},
 // cerita Buntel: tema yang sama dari malam pertama sampai tamat
 kisah:{t:63,g:'lf',a:['CM7','Am7','FM7','G6','Em7','Am7','Dm7','C'],b:['FM7','Em7','Am7','G6','FM7','CM7','Dm7','G7'],
  A:'g4 . . c5 e5 . d5 . c5 . . . g4 . . . a4 . . c5 f5 . e5 . d5 . . . . . _ _ e5 . . g5 b5 . g5 . e5 . . . c5 . . . d5 . . e5 f5 . d5 . c5 . . . . . _ _',
  B:'a5 . . g5 f5 . e5 . g5 . . . . . _ _ e5 . . d5 c5 . e5 . d5 . . . . . _ _ a4 . . c5 f5 . a5 . g5 . . . e5 . . . f5 . . e5 d5 . f5 . d5 . . . . . _ _',in:['kalimba','suling','kalimba','petik']},
 // lomba tujuhbelasan
 lomba:{t:118,g:'lb',a:['D','D','G','A','D','Bm','G A','D'],b:['G','D','Em','A','G','D','A7','D'],
  A:'d5 _ f#5 _ a5 _ f#5 _ d5 _ f#5 a5 _ f#5 d5 _ g5 _ b5 _ a5 g5 e5 _ e5 _ c#5 _ a4 _ _ _ d5 _ f#5 _ a5 _ f#5 _ b5 _ a5 _ f#5 _ d5 _ g5 _ b5 _ a5 _ c#5 _ d5 _ d5 _ d5 . _ _',
  B:'b4 _ d5 _ g5 _ d5 _ a4 _ d5 _ f#5 _ d5 _ e5 _ g5 _ b5 _ g5 _ a5 . . . e5 _ _ _ b5 _ g5 b5 _ g5 d5 _ a5 _ f#5 a5 _ f#5 d5 _ c#5 _ e5 _ g5 _ e5 _ d5 _ f#5 _ d5 . _ _',in:['marimba','marimba','suling','marimba']}};
for(const k in LAGU){const l=LAGU[k];l.A=barisM(l.A);l.B=barisM(l.B);for(const s of['a','b'])l[s]=l[s].map(b=>b.split(' ').map(akorM));if(l.K)for(const q in l.K)l.K[q]=l.K[q].split(' ').map(nadaM)}
const LMBS=['krupuk','balap','lari','bola','timang'];
const laguCocok=()=>{if(LMBS.includes(sceneName))return'lomba';if(sceneName==='kisah'||sceneName==='temu')return'kisah';if(sceneName==='judul'||!S_||!S_.jadi)return sceneName==='temu'?'malam':'pagi';const h=S_.tod;return h>=18.5||h<5.5?'malam':typeof cuaca==='function'&&cuaca()==='hujan'?'malam':h<10.5?'pagi':h<15.5?'siang':'sore'};
// susunan satu lagu: pembuka, A, B, A, B, A, penutup. Sesudahnya hening dulu supaya suara kampungnya kedengaran
const SUSUN=[['a',4,0],['a',8,1,0],['b',8,1,1],['a',8,1,2],['b',8,1,3],['a',8,1,0],['a',2,0]],PJG=SUSUN.reduce((a,s)=>a+s[1]*8,0);
function langkahLagu(at){const l=LAGU[A.lg],q=60/l.t/2,O=A.ml;let i=A.i,j=0;while(i>=SUSUN[j][1]*8){i-=SUSUN[j][1]*8;j++}const[S,n,me_,al]=SUSUN[j],br=i>>3,s=i&7,K_=l[S][br%8],k=K_[K_.length>1&&s>3?1:0],akh=j===SUSUN.length-1,hm=()=>(R()-.5)*.014+.007,v=.82+R()*.3,M=me_&&(S==='a'?l.A:l.B).get(i%64);
  const ayun=s%2&&l.g!=='dg'?q*.1:0,t=at+ayun;
  if(akh){if(i===0){susunA(k,50,69).forEach((m,z)=>petik(hzN(m),t+z*.045,.22,O,-.2+z*.08));bas(hzN(36+k.r%12),t,.3,O,1.6);kalimba(hzN(72+k.t[1]%12),t+.3,.1,O,.2,1.8)}return q}
  const mn=(m,d,w)=>{const f=hzN(m),u=t+hm();w==='suling'?suling(f,u,d*q*.92,.1*v,O,.12):w==='kalimba'?kalimba(f*(m<72?2:1),u,.17*v,O,.2,1.3):w==='marimba'?marimba(f,u,.24*v,O,.15):petik(f,u,.3*v,O,.2)};
  if(M){mn(M[0],M[1],l.in[al]);if(l.g==='lf'&&M[1]>3&&R()<.4)kalimba(hzN(M[0]+12),t+q*2+hm(),.05,O,-.4,1.2)}
  if(l.g==='kr'||l.g==='lb'){const lb=l.g==='lb',U=susunA(k,60,71);if(s===0||s===4)bas(hzN((s?k.t[2]%12:k.r%12)+(((s?k.t[2]:k.r)%12)>7?24:36)),t,.2,O,q*2.4);
   if(s%2)U.slice(-3).forEach((m,z)=>petik(hzN(m),t+z*.012+hm(),(lb?.12:.1)*v,O,-.32,q*.75));else if(s%4===2)petik(hzN(U[0]),t+hm(),.12*v,O,-.32,q*1.3);
   // cello petik keroncong, di sela-sela
   if(!lb&&me_&&(s===2||s===3||s===6)&&R()<.7){const C_=susunA(k,45,57);petik(hzN(pick(C_)),t+hm(),.13*v,O,.34)}
   if(lb){if(s===0||s===3||s===6)kendang(t,.15,O,s?1.25:1);if(s%2)desis(.035,.045,3400,t,O)}else if(s%4===2)desis(.05,.02,3200,t,O)}
  else if(l.g==='dg'){const o=l.K[Object.keys(l.K).find(z=>akorM(z).r===k.r)]||l.K.C;petik(hzN(o[s]),t+hm(),(s?.15:.24)*v,O,-.25+s*.03);if(s===0)bas(hzN(o[0]-12),t,.14,O,q*4);if(s===4&&R()<.5)petik(hzN(o[4]+12),t+hm(),.07*v,O,.35);if(s===0&&br%4===0)kalimba(hzN(o[0]),t,.09,O,0,2.4)}
  else{if(s===0){bantal(susunA(k,55,67).slice(0,4).map(hzN),t,q*8,.028,O);bas(hzN(k.r%12+(k.r%12>7?24:36)),t,.18,O,q*3.2)}if(s===5&&R()<.6)bas(hzN(k.t[2]%12+36),t,.1,O,q*2);
   const C_=susunA(k,64,79);if(!M&&R()<(me_?.34:.6))kalimba(hzN(C_[(s*2+br)%C_.length]),t+hm(),.055*v,O,-.35+R()*.3,1.4);if(s===0||s===3)petik(hzN(susunA(k,52,60)[s?1:0]),t+hm(),.1*v,O,.25)}
  return q}
// LAGU DISIAPKAN DULUAN. Dua birama dirangkai sedikit-sedikit, dijadikan satu rekaman pendek di jalur terpisah (OfflineAudioContext),
// baru diputar. Jadi waktu HP sibuk membuka jendela, lagunya tetap jalan karena beberapa detik ke depan sudah jadi.
// SUP = potongan yang lagi dirangkai, SUG = nomor urut supaya potongan lagu lama tidak ikut terputar, SUM = potongan yang sudah dijadwalkan.
const OFL=window.OfflineAudioContext||window.webkitOfflineAudioContext,EKOR=2.6;let SUP=null,SUG=0,SUM=[],SAK=0;
function potongan(){if(A.pl){A.pl=0;A.lg=laguCocok()}const c=A.c,q=60/LAGU[A.lg].t/2,n=Math.min(16,PJG-A.i),o=new OFL(2,Math.ceil((n*q+EKOR+.1)*c.sampleRate),c.sampleRate),g=o.createGain(),l=o.createBiquadFilter(),k=o.createGain(),v=o.createConvolver(),w=o.createGain(),z=o.createGain(),ak=n*q+EKOR;
  l.type='lowpass';l.frequency.value=5200;l.Q.value=.3;k.gain.value=.5;w.gain.value=.5;v.buffer=A.r.buffer;g.connect(l);l.connect(z);l.connect(k);k.connect(v);v.connect(w);w.connect(z);z.gain.setValueAtTime(1,ak-.5);z.gain.linearRampToValueAtTime(0,ak);z.connect(o.destination);
  return{o,g,n,q,j:0,at:.02,gn:SUG,ak:A.i+n>=PJG}}
const hentiLagu=()=>{const t=A.c.currentTime;SUG++;SUP=null;for(const g of SUM){g.gain.setValueAtTime(1,t);g.gain.linearRampToValueAtTime(0,t+.5)}SUM=[];A.next=t+.1};
// fungsi alat musiknya sama dengan yang langsung; cukup dipinjami panggung lain sebentar
function rangkaiP(p,ms){const c=A.c,m=A.ml,t=performance.now();A.c=p.o;A.ml=p.g;try{while(p.j<p.n&&(performance.now()-t<ms||!p.j)){p.at+=langkahLagu(p.at);A.i++;p.j++}}finally{A.c=c;A.ml=m}}
function putarP(p,b){if(p.gn!==SUG||!A.c||A.c!==p.c)return;SUP=null;const c=A.c,s=c.createBufferSource(),g=c.createGain(),now=c.currentTime,t=Math.max(A.next||0,now+.06);s.buffer=b;s.connect(g);g.connect(A.m);s.start(t);s.onended=()=>{g.disconnect();SUM=SUM.filter(x=>x!==g)};SUM.push(g);A.next=SAK=t+p.at-.02;
  if(p.ak){A.i=0;A.pl=1;A.next+=A.lg==='lomba'?1:rnd(10,22)}}
function musik(){if(!A.c||A.c.state!=='running'||!A.musik)return;const now=A.c.currentTime,mau=laguCocok();if(rekamL(mau,now))return;
  const ganti=!A.lg||['lomba','kisah'].some(k=>(mau===k)!==(A.lg===k));
  if(!OFL||A.ol<0){if(A.next<now-.6)A.next=now+.1;if(ganti||A.pl){A.pl=0;A.lg=mau;A.i=mau==='lomba'||mau==='kisah'?32:0;A.next=Math.max(A.next<now+.6?A.next:0,now+.25)}
   while(A.next<now+.28){const q=langkahLagu(Math.max(0,A.next-now));A.next+=q;if(++A.i>=PJG){A.i=0;A.lg=laguCocok();A.next+=A.lg==='lomba'?1:rnd(10,22)}}return}
  if(ganti){hentiLagu();A.pl=0;A.lg=mau;A.i=mau==='lomba'||mau==='kisah'?32:0;A.next=now+.1}
  if(!SUP){if(A.next>now+5)return;try{SUP=potongan();SUP.c=A.c}catch(e){SUP=null;A.ol=-1;return}}
  const p=SUP;if(p.jln)return;rangkaiP(p,A.next<now+1?9:3);if(p.j<p.n)return;p.jln=1;
  try{const gagal=()=>{if(p.gn===SUG){A.ol=-1;SUP=null}};p.o.oncomplete=e=>putarP(p,e.renderedBuffer);const r=p.o.startRendering();r&&r.catch&&r.catch(gagal)}catch(e){A.ol=-1;SUP=null}}
// ---------- suara alam ----------
let hujanS=null,anginS=null,jangkS=null,alT=2,ktkJ=-1;const DLM=['home','tamu','rumahteman','circle','kelas','kantor'];
const ulangB=(d,f)=>{const c=A.c,n=c.sampleRate*d|0,b=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++)f(b.getChannelData(k),n,c.sampleRate,k);const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;g.gain.value=0;s.connect(g);g.connect(A.a2);s.start();return g};
// sambungan putarannya dilebur supaya tidak ada 'tik' tiap kali berulang
const leburB=(q,n,m)=>{for(let i=0;i<m;i++){const u=i/m;q[i]=q[i]*u+q[n-m+i]*(1-u)}};
function alamB(){const c=A.c;
  anginS=ulangB(6,(q,n,sr)=>{let l=0,m=0;for(let i=0;i<n;i++){l+=((R()*2-1)-l)*.02;m+=(l-m)*.2;q[i]=m*4*(.6+.4*sin(i/n*TAU*2))}leburB(q,n,sr*.4|0)});
  hujanS=ulangB(5,(q,n,sr)=>{let l=0,h=0;for(let i=0;i<n;i++){const w=R()*2-1;l+=(w-l)*.24;h+=(l-h)*.05;q[i]=(l-h)*.7}for(let j=0;j<220;j++){const a=R()*(n-sr*.05)|0,f=700+R()*1500,v=.1+R()*.22;for(let i=0;i<sr*.03;i++)q[a+i]+=sin(TAU*f*(1+i/sr*9)*i/sr)*v*Math.exp(-i/sr*130)}leburB(q,n,sr*.3|0)});
  // jangkrik: tiga ekor, masing-masing mengerik beruntun dengan jeda sendiri
  jangkS=ulangB(7,(q,n,sr,k)=>{for(const[f,P_,m,v,z]of[[3150,.62,3,.5,0],[2780,.94,4,.36,1],[3420,1.43,2,.26,.5]]){for(let t0=R()*.4;t0<n/sr-.5;t0+=P_*(.94+R()*.12))for(let e=0;e<m;e++){const a=(t0+e*.052)*sr|0,w=(k?z:1-z)*.8+.2;for(let i=0;i<sr*.034;i++){const u=i/(sr*.034);if(a+i<n)q[a+i]+=sin(TAU*f*i/sr)*sin(PI*u)*v*w}}}})}
const kicau=(j,p,v)=>{const O=A.a,b=2100+R()*1100;if(j===0){const n=2+(R()*3|0);for(let i=0;i<n;i++)burung(b*(1+.12*(i%2)),.075+R()*.03,i*.13,v,b*.3,p)}else if(j===1){for(let i=0;i<5+(R()*4|0);i++)burung(b*.92,.045,i*.075,v*.7,-b*.16,p)}else{burung(b*.8,.22,0,v,b*.2,p);burung(b*1.02,.28,.3,v,-b*.24,p)}};
function burung(f,d,at,v,sl,p){const c=A.c,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f+sl,t+d*.55);o.frequency.linearRampToValueAtTime(f+sl*.4,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);geserS(g,p,A.a);o.start(t);o.stop(t+d+.02)}
// perkutut Wak Kosim: kuk kuru kuuk
const perkutut=(v,p)=>[[620,.13,0],[700,.07,.24],[690,.07,.34],[650,.36,.46]].forEach(([f,d,a])=>burung(f,d,a,v,-26,p));
const kokok=(v,p)=>[[520,.13,0,60],[640,.12,.17,40],[700,.16,.32,60],[760,.62,.52,-260]].forEach(([f,d,a,s])=>{burung(f,d,a,v,s,p);burung(f*2,d,a,v*.3,s*2,p)});
const kodok=(v,p)=>{for(let i=0;i<3+(R()*3|0);i++){burung(i%2?210:180,.12,i*.24,v,-20,p);burung(i%2?420:360,.1,i*.24,v*.4,-30,p)}};
function alam(dt){if(!A.c||A.c.state!=='running'||!A.alam&&!anginS)return;if(!anginS)alamB();const h=S_&&S_.jadi?S_.tod:8,dl=DLM.includes(sceneName)&&!(sceneName==='home'&&S_.rm==='kolong'),lm=mode==='lomba'||LMBS.includes(sceneName),ml=h>=18.2||h<5.2?1:h>17.4?(h-17.4)/.8:0,tn=lm?.35:1;
  const ke=(g,v)=>{const x=g.gain;x.value=lerp(x.value,v,1-Math.pow(.25,dt))};ke(anginS,(.05+.03*sin(T*.23))*tn);ke(jangkS,ml*(1-HJ)*.05*tn);ke(hujanS,HJ*(dl?.34:.17)*tn);A.a2.gain.value=A.a.gain.value;A.af2.frequency.value=A.af.frequency.value=lerp(A.af.frequency.value,dl?1150:7000,1-Math.pow(.05,dt));
  alT-=dt;if(alT>0||!A.alam||lm)return;alT=rnd(3.5,9);const p=rnd(-.8,.8),z=R();
  if(HJ>.3){if(dl)for(let i=0;i<4;i++)kayuS(500+R()*500,R()*2,.05,A.a);else if(z<.5)kodok(.035,p);return}
  if(ml>.5){if(z<.3)kodok(.028,p);if(h>=22&&ktkJ!==S_.hg){ktkJ=S_.hg;for(let i=0;i<4;i++)kayuS(430,1+i*.42,.12,A.a)}return}
  if(h<7.5&&z<.3)kokok(.028,p);else if(z<.62)kicau(R()*3|0,p,.03);else if(z<.74&&sceneName==='desa')perkutut(.045,p)}
