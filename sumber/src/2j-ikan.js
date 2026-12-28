// ===================================================================
// GAMBAR IKAN: semua digambar sendiri dengan gaya Kampung Buntel, yaitu gembul, garis tebal, dan bermuka malas.
// Semuanya menghadap kiri di kotak kira-kira 100 x 100
// ===================================================================
const _r=Math.round;
// badan: w setengah panjang, h setengah tinggi
const BDI={
 lonjong:(w,h)=>`M${-w},3C${_r(-w*.72)},${_r(-h*1.3)} ${_r(w*.3)},${_r(-h*1.24)} ${_r(w*.74)},-4V5C${_r(w*.3)},${_r(h*1.24)} ${_r(-w*.7)},${_r(h*1.34)} ${-w},3Z`,
 gembul:(w,h)=>`M${-w},2C${-w},${_r(-h*1.36)} ${_r(w*.42)},${_r(-h*1.36)} ${_r(w*.72)},-5V6C${_r(w*.42)},${_r(h*1.36)} ${-w},${_r(h*1.36)} ${-w},2Z`,
 torpedo:(w,h)=>`M${-w},1C${_r(-w*.6)},${_r(-h*1.24)} ${_r(w*.1)},${_r(-h*1.3)} ${_r(w*.8)},-2.5V3.5C${_r(w*.1)},${_r(h*1.34)} ${_r(-w*.6)},${_r(h*1.26)} ${-w},1Z`,
 tinggi:(w,h)=>`M${_r(-w*.86)},6C${_r(-w*.7)},${_r(-h*.3)} ${_r(-w*.3)},${_r(-h*1.14)} ${_r(w*.12)},${_r(-h*1.02)}C${_r(w*.5)},${_r(-h*.86)} ${_r(w*.58)},-9 ${_r(w*.74)},-5V6C${_r(w*.58)},10 ${_r(w*.5)},${_r(h*.9)} ${_r(w*.1)},${_r(h*1.02)}C${_r(-w*.34)},${_r(h*1.1)} ${_r(-w*.72)},${_r(h*.5)} ${_r(-w*.86)},6Z`,
 panjang:(w,h)=>`M${-w},2C${_r(-w*.86)},${_r(-h*1.1)} ${_r(-w*.4)},${_r(-h*1.16)} ${_r(w*.2)},${_r(-h*.98)}C${_r(w*.5)},${_r(-h*.9)} ${_r(w*.7)},-6 ${_r(w*.82)},-5V6C${_r(w*.66)},8 ${_r(w*.4)},${h} ${_r(-w*.1)},${_r(h*1.08)}C${_r(-w*.6)},${_r(h*1.16)} ${_r(-w*.9)},${_r(h*.9)} ${-w},2Z`,
 punuk:(w,h)=>`M${-w},6C${_r(-w*1.04)},${_r(-h*.7)} ${_r(-w*.82)},${_r(-h*1.42)} ${_r(-w*.42)},${_r(-h*1.24)}C${_r(w*.1)},${_r(-h*1.16)} ${_r(w*.5)},${_r(-h*.6)} ${_r(w*.74)},-5V6C${_r(w*.4)},${_r(h*1.2)} ${_r(-w*.8)},${_r(h*1.34)} ${-w},6Z`,
 pisau:(w,h)=>`M${-w},-1C${_r(-w*.8)},${_r(-h*.5)} ${_r(-w*.5)},${_r(-h*1.3)} ${_r(-w*.12)},${_r(-h*1.16)}C${_r(w*.4)},${_r(-h*.8)} ${_r(w*.8)},-4 ${w},2C${_r(w*.6)},${_r(h*.9)} ${_r(-w*.2)},${_r(h*1.24)} ${_r(-w*.62)},${_r(h*.8)}Q${_r(-w*.94)},${_r(h*.4)} ${-w},-1Z`,
 kotak:(w,h)=>`M${-w},4Q${_r(-w*.98)},${_r(-h*.94)} ${_r(-w*.6)},${-h}H${_r(w*.36)}Q${_r(w*.7)},${_r(-h*.9)} ${_r(w*.7)},-5V7Q${_r(w*.7)},${h} ${_r(w*.36)},${h}H${_r(-w*.66)}Q${_r(-w*.96)},${_r(h*.9)} ${-w},4Z`};
// ekor: x pangkal, l panjang, t setengah tinggi
const EKR={
 cagak:(x,l,t)=>`M${x-5},-4L${x+l},${-t}Q${_r(x+l*.5)},0 ${x+l},${t}L${x-5},5Z`,
 sabit:(x,l,t)=>`M${x-4},-3Q${_r(x+l*.5)},${_r(-t*.4)} ${x+l},${-t}Q${_r(x+l*.42)},0 ${x+l},${t}Q${_r(x+l*.5)},${_r(t*.4)} ${x-4},4Z`,
 kipas:(x,l,t)=>`M${x-5},-4Q${_r(x+l*.5)},${_r(-t*1.1)} ${_r(x+l*.9)},${_r(-t*.86)}Q${_r(x+l*1.14)},0 ${_r(x+l*.9)},${_r(t*.86)}Q${_r(x+l*.5)},${_r(t*1.1)} ${x-5},5Z`,
 bulat:(x,l,t)=>`M${x-5},-5C${_r(x+l*.4)},${_r(-t*1.1)} ${_r(x+l*1.1)},${_r(-t*.9)} ${_r(x+l*1.05)},0C${_r(x+l*1.1)},${_r(t*.9)} ${_r(x+l*.4)},${_r(t*1.1)} ${x-5},6Z`,
 pita:(x,l,t)=>`M${x-5},-4Q${_r(x+l*.5)},${_r(-t*1.6)} ${_r(x+l*1.1)},${_r(-t*.9)}Q${_r(x+l*.7)},${_r(-t*.4)} ${_r(x+l*.8)},0Q${_r(x+l*.7)},${_r(t*.6)} ${_r(x+l*1.2)},${_r(t*1.3)}Q${_r(x+l*.4)},${_r(t*1.7)} ${x-5},5Z`,
 lancip:(x,l,t)=>`M${x-6},-5L${x+l},1L${x-6},7Z`};
// muka malas khas kampung: mata besar, kelopak setengah turun
function mukaI(c,x,y,r=6.4,m='malas',k='#8a8',mx=0,my=0){F(c,el(x,y,r+1.6),INK);F(c,el(x,y,r),'#fffdf6');F(c,el(x-r*.22,y+(m==='malas'?r*.16:0),r*.62),INK);F(c,el(x-r*.42,y-r*.3+(m==='malas'?1:0),r*.24),'#fff');
  if(m==='malas'||m==='galak'){c.save();c.beginPath();c.rect(x-r-3,y-r-3,r*2+6,m==='galak'?r*.95+3:r*.86+3);c.clip();if(m==='galak'){c.translate(x,y);c.rotate(-.34);c.translate(-x,-y)}F(c,el(x,y,r+.4),dk(k,.16));c.restore();L(c,m==='galak'?P(`M${x-r-1},${y+1}L${x+r},${y-r*.62}`):P(`M${x-r},${y-r*.14}H${x+r}`),INK,2.2)}
  if(m==='kaget')L(c,el(x,y,r+.8),INK,2)}
const mulutI=(c,x,y,j='datar')=>j==='o'?S(c,el(x+2,y,3.6,4.4),'#7a2f45',2):j==='gigi'?(L(c,P(`M${x},${y}Q${x+9},${y+5} ${x+17},${y-1}`),INK,2.6),F(c,P(`M${x+4},${y+2}l2.4,5l2.6,-4ZM${x+10},${y+3}l2.6,4.6l2,-5.4Z`),'#fff')):L(c,P(j==='senyum'?`M${x},${y-1}q5,6 11,2`:j==='bete'?`M${x},${y+2}q6,-5 11,0`:`M${x},${y}q6,2 10,0`),INK,2.6);
const pipi=(c,x,y)=>{c.globalAlpha=.42;F(c,el(x,y,5.4,3.2),'#ff7f95');c.globalAlpha=1};
// corak digambar di dalam badan
const CRI={
 belang(c,w,h,k,o){const n=o.n||4;for(let i=0;i<n;i++){const x=-w*.46+i*w*1.06/(n-.4);F(c,P(`M${_r(x)},${-h*1.6}q${_r(w*.1)},${_r(h*1.6)} 0,${_r(h*3.2)}h${_r(w*(o.lb||.15))}q${_r(w*.1)},${_r(-h*1.6)} 0,${_r(-h*3.2)}Z`),k)}},
 pita(c,w,h,k,o){for(const x of o.x||[-.42,.18]){for(const[q,b]of[[INK,.3],[k,.2]])F(c,P(`M${_r((x-b/2)*w)},${-h*1.6}q${_r(w*.09)},${_r(h*1.6)} 0,${_r(h*3.2)}h${_r(b*w)}q${_r(w*.09)},${_r(-h*1.6)} 0,${_r(-h*3.2)}Z`),q)}},
 lajur(c,w,h,k,o){const n=o.n||1;for(let i=0;i<n;i++){const y=n===1?(o.y||0)*h:-h*.7+i*h*1.4/(n-1);L(c,P(`M${_r(-w*.62)},${_r(y)}Q0,${_r(y-3)} ${w},${_r(y*.4)}`),k,o.tb||(n>3?3:5.4))}},
 totol(c,w,h,k,o){const n=o.n||13;for(let i=0;i<n;i++){const u=(i*.618+.12)%1,v=(i*.7548+.3)%1;F(c,el(-w*.3+u*w*.98,-h*.84+v*h*1.5,(o.r||3.6)*(.72+(i%4)*.18)),k)}},
 loreng(c,w,h,k,o){for(let i=0;i<9;i++){const x=-w*.4+i*w*.14;L(c,P(`M${_r(x)},${_r(-h*1.1+acakT(51,i)*h*.4)}q${_r(4-acakT(52,i)*10)},${_r(h*.5)} ${_r(2-acakT(53,i)*8)},${_r(h*.8)}`),k,3.4)}},
 koi(c,w,h,k){for(const[a,b,r]of[[-.5,-.5,.3],[.08,-.46,.34],[.5,.1,.22]])F(c,el(a*w,b*h,r*w,r*w*.74,.2),k)},
 sisik(c,w,h,k,o){const q=new Path2D();for(let j=-3;j<4;j++)for(let i=-3;i<7;i++){const x=-w*.34+i*8+(j&1)*4,y=j*7;if(x<-w*.36)continue;q.moveTo(x+5,y-4);q.quadraticCurveTo(x-4,y,x+5,y+4)}L(c,q,k,1.8)},
 punggung(c,w,h,k,o){F(c,P(`M${-w-4},${_r(-h*1.6)}H${w}V${_r(-h*(o.b||.1))}Q0,${_r(h*.1)} ${-w-4},${_r(-h*.2)}Z`),k)},
 sirkuit(c,w,h,k,o){for(let j=0;j<4;j++)L(c,P(`M${_r(-w*.34)},${_r(-h*.8+j*h*.5)}q${_r(w*.16)},-9 ${_r(w*.3)},0t${_r(w*.3)},0t${_r(w*.34)},0`),j%2?o.k5||k:k,3.6)},
 separuh(c,w,h,k,o){F(c,P(`M${_r(w*(o.b||0))},${-h*2}q-8,${h*2} 0,${h*4}H${w*2}V${-h*2}Z`),k)},
 topeng(c,w,h,k){F(c,P(`M${-w-6},${-h*2}H${_r(-w*.36)}q9,${h*2} 0,${h*4}H${-w-6}Z`),k)},
 mata(c,w,h,k){F(c,el(w*.34,-h*.1,6.4),'#fff8ee');F(c,el(w*.34,-h*.1,4.4),k)}};
/* o: b bentuk badan, w, h, k warna, k2 sirip dan ekor, pt perut, c [[corak,warna,pilihan]], e ekor [bentuk,panjang,tinggi], d punggung, a sirip bawah,
   m mata, ml mulut, km kumis, mc moncong, tb tambahan */
function gI(o){const w=o.w||36,h=o.h||20;return c=>{const k=o.k,k2=o.k2||dk(k,.14),q=P(BDI[o.b||'lonjong'](w,h)),x0=_r(w*.72),[ej,el_,et]=o.e||['cagak',17,h*.9|0];c.save();c.translate(o.ox===undefined?-(w*.72+el_-w)/2:o.ox,o.oy||0);
  if(o.bl)o.bl(c,w,h,k,k2);
  S(c,P(EKR[ej](x0,el_,et)),o.ke||k2,3.4,o.ek?c=>o.ek(c,x0,el_,et):0);
  const D=o.d||'biasa',H2=_r(h*(o.dt||.62));
  if(D==='biasa')S(c,P(`M${_r(-w*.38)},${_r(-h*.84)}Q${_r(-w*.1)},${_r(-h*.9-H2)} ${_r(w*.24)},${_r(-h*.78-H2*.5)}L${_r(w*.4)},${_r(-h*.54)}Z`),k2,3);
  else if(D==='panjang'){S(c,P(`M${_r(-w*.42)},${_r(-h*.8)}Q${_r(-w*.34)},${_r(-h*.9-H2)} ${_r(w*.1)},${_r(-h*.86-H2)}T${_r(w*.62)},${_r(-h*.3-H2*.7)}L${_r(w*.56)},${_r(-h*.3)}Z`),k2,3)}
  else if(D==='duri'){const n=6;let s=`M${_r(-w*.42)},${_r(-h*.78)}`;for(let i=0;i<n;i++){const x=-w*.4+i*w*.86/n;s+=`L${_r(x+2)},${_r(-h*.86-H2*(1-i*.09))}L${_r(x+w*.12)},${_r(-h*.86-H2*.36)}`}S(c,P(s+`L${_r(w*.52)},${_r(-h*.4)}Z`),k2,3)}
  else if(D==='layar')S(c,P(`M${_r(-w*.5)},${_r(-h*.7)}C${_r(-w*.44)},${_r(-h-H2*1.5)} ${_r(w*.16)},${_r(-h-H2*1.6)} ${_r(w*.42)},${_r(-h*.7-H2*.4)}L${_r(w*.5)},${_r(-h*.4)}Z`),k2,3,o.dc);
  else if(D==='cambuk')L(c,P(`M${_r(-w*.1)},${_r(-h*.9)}C${_r(w*.1)},${_r(-h-H2*1.4)} ${_r(w*.6)},${_r(-h-H2*1.5)} ${_r(w*1.05)},${_r(-h*.6-H2)}`),k2,5);
  else if(D==='hiu')S(c,P(`M${_r(-w*.12)},${_r(-h*.86)}Q${_r(w*.04)},${_r(-h*.9-H2)} ${_r(w*.24)},${_r(-h*.94-H2)}Q${_r(w*.16)},${_r(-h*.9)} ${_r(w*.3)},${_r(-h*.66)}Z`),k,3);
  if(o.a!==0)S(c,P(`M${_r(w*.12)},${_r(h*.84)}Q${_r(w*.24)},${_r(h*1.34)} ${_r(w*.44)},${_r(h*1.24)}L${_r(w*.46)},${_r(h*.5)}Z`),k2,3);
  S(c,q,k,4.6,c=>{if(o.pt)F(c,P(`M${-w-4},${_r(h*.26)}Q0,${_r(h*.56)} ${w},${_r(h*.1)}V${h*2}H${-w-4}Z`),o.pt);for(const[n,kk,p]of o.c||[])CRI[n](c,w,h,kk,p||{});F(c,el(-w*.1,-h*.66,w*.42,h*.16,-.06),'rgba(255,255,255,.28)')});
  // sirip dada, insang, muka
  if(o.sd!==0)S(c,P(`M${_r(-w*.2)},${_r(h*.2)}Q${_r(w*.06)},${_r(h*.1)} ${_r(w*.16)},${_r(h*.52)}Q${_r(-w*.06)},${_r(h*.66)} ${_r(-w*.2)},${_r(h*.2)}Z`),lt(k2,.12),2.6);
  if(o.in!==0)L(c,P(`M${_r(-w*.34)},${_r(-h*.5)}q${_r(w*.1)},${_r(h*.5)} 0,${_r(h*.96)}`),'rgba(70,30,50,.34)',2.2);
  if(o.mc)o.mc(c,w,h,k,k2);const mx=_r(-w*(o.mx||.62)),my=_r(-h*(o.my===undefined?.24:o.my));mukaI(c,mx,my,o.mr||6.2,o.m||'malas',o.km_||k);pipi(c,mx+8,my+(o.mr||6.2)+5);if(o.ml!==0)mulutI(c,-w+(o.lx||4),_r(h*(o.ly||.3)),o.ml);
  if(o.km)for(const[a,b]of o.km===2?[[-3,16],[4,20],[9,15]]:[[-4,17],[4,19]])L(c,P(`M${-w+5},${_r(h*.34)}q${a-6},6 ${a-3},${b}`),dk(k,.42),2.4);
  if(o.tb)o.tb(c,w,h,k,k2);c.restore()}}
// ---------- yang bentuknya bukan ikan biasa ----------
const tw=(c,x,y,r,k='#fff6b0')=>F(c,P(`M${x},${y-r}Q${x},${y} ${x+r},${y}Q${x},${y} ${x},${y+r}Q${x},${y} ${x-r},${y}Q${x},${y} ${x},${y-r}Z`),k);
const gUlar=o=>c=>{const p=P('M-26,-6C-8,-34 6,26 22,-2S44,-14 44,12');L(c,p,dk(o.k,.3),(o.t||17)+4);L(c,p,o.k,o.t||17);if(o.k2)L(c,P('M-22,-1C-8,-24 6,34 21,5S42,-4 42,14'),o.k2,4.4);if(o.tt)for(let i=0;i<12;i++){const u=i/11,x=-18+u*58,y=[-10,-19,-14,-3,6,11,8,0,-6,-8,-4,4][i];F(c,el(x,y,2.6),o.tt)}
  S(c,P('M-48,2C-50,-20 -26,-24 -16,-10C-10,0 -18,16 -32,14Q-46,14 -48,2Z'),o.k,4);if(o.k2)F(c,P('M-46,5Q-34,13 -20,8Q-24,14 -34,13Q-44,12 -46,5Z'),o.k2);if(o.tt)for(const[x,y]of[[-24,-10],[-20,2],[-34,-14]])F(c,el(x,y,2.4),o.tt);mukaI(c,-34,-6,5.6,o.m||'malas',o.k);pipi(c,-27,2);mulutI(c,-46,5,o.ml)};
const gPari=o=>c=>{L(c,P('M8,14C24,22 34,34 46,30'),dk(o.k,.26),5.4);const q=o.manta?P('M-6,-26C10,-26 34,-34 48,-14C34,-14 24,-4 18,14Q2,26 -14,14C-20,-2 -30,-12 -46,-10C-34,-32 -16,-26 -6,-26Z'):P('M-4,-32C22,-34 44,-8 40,4C34,18 12,28 -4,28C-22,28 -44,16 -46,2C-44,-12 -26,-30 -4,-32Z');S(c,q,o.k,5,c=>{if(o.pt)F(c,el(-4,22,46,12),o.pt);if(o.c)for(let i=0;i<(o.n||15);i++)S(c,el(-38+((i*.618+.1)%1)*72,-24+((i*.7548+.2)%1)*44,o.r||3.4),o.c,o.cc?2:0);F(c,el(-8,-18,20,5),'rgba(255,255,255,.26)')});
  if(o.manta)for(const s of[-1,1])S(c,P(`M${-14+s*9},16q${s*2},14 ${-s*2},18q-5,-6 -4,-17Z`),o.k,3);const y=o.manta?4:6;mukaI(c,-16,y,5.4,o.m||'malas',o.k);mukaI(c,4,y,5.4,o.m||'malas',o.k);L(c,P(`M-12,${y+11}q6,4 12,0`),INK,2.6);pipi(c,-24,y+8);pipi(c,12,y+8);o.tb&&o.tb(c)};
const gUdang=o=>c=>{for(const[a,b]of[[-20,22],[-10,26],[0,27],[10,24]])L(c,P(`M${a},12q-2,8 -6,${b-14}`),dk(o.k,.2),3);L(c,P('M-34,-14C-52,-26 -30,-44 -4,-42M-36,-10C-54,-14 -50,-34 -38,-42'),dk(o.k,.25),2.6);
  S(c,P('M34,20L48,12Q52,24 44,34Q34,38 28,28Z'),o.k2,3);S(c,P('M-40,-6C-36,-24 -6,-28 14,-18C34,-8 42,8 36,24C30,30 24,24 22,18C14,10 -2,14 -16,14C-32,14 -42,6 -40,-6Z'),o.k,5,c=>{for(const x of[-2,10,20,28])L(c,P(`M${x},-26Q${x+4},0 ${x-10},22`),dk(o.k,.22),3);if(o.c)for(let i=0;i<4;i++)L(c,P(`M${-8+i*10},-26Q${i*10-2},0 ${-16+i*10},22`),o.c,4)});
  if(o.capit)for(const[a,b,s]of[[-42,16,1],[-30,24,.86]]){c.save();c.translate(a,b);c.scale(s,s);S(c,P('M14,-6Q0,-14 -10,-4Q-14,8 -4,12Q-6,4 2,2Q0,12 10,12Q20,6 14,-6Z'),o.k,4);c.restore()}mukaI(c,-26,-8,5.8,o.m||'malas',o.k);pipi(c,-18,0);mulutI(c,-38,3,o.ml)};
const gKepiting=o=>c=>{for(const s of[-1,1]){for(const[a,b]of[[24,10],[28,18],[24,26]])L(c,P(`M${s*20},${b-6}Q${s*(a+10)},${b-8} ${s*(a+14)},${b+8}`),dk(o.k,.15),5);L(c,P(`M${s*24},-2Q${s*38},-8 ${s*36},-18`),dk(o.k,.1),7);c.save();c.translate(s*36,-24);c.scale(s,1);S(c,P('M-10,8C-20,-8 -4,-24 10,-18Q2,-10 4,-6Q12,-14 16,-10C18,6 2,16 -10,8Z'),o.kc||o.k,4);c.restore();L(c,P(`M${s*9},-12V-22`),dk(o.k,.2),4)}
  S(c,P('M-32,4C-32,-18 32,-18 32,4C30,24 -30,24 -32,4Z'),o.k,5,c=>{F(c,el(0,-8,20,4),'rgba(255,255,255,.3)');if(o.c)for(let i=0;i<9;i++)F(c,el(-24+acakT(71,i)*48,-8+acakT(72,i)*20,3),o.c)});mukaI(c,-9,-24,6,o.m||'malas',o.k);mukaI(c,9,-24,6,o.m||'malas',o.k);L(c,P('M-7,8q7,5 14,0'),INK,3);pipi(c,-19,5);pipi(c,19,5)};
const gCumi=o=>c=>{for(let i=0;i<6;i++){const x=-15+i*6;L(c,P(`M${x},16Q${x+(i%2?-7:7)},28 ${x+(i%2?3:-3)},${40-abs(i-2.5)*2|0}`),dk(o.k,.3),8);L(c,P(`M${x},16Q${x+(i%2?-7:7)},28 ${x+(i%2?3:-3)},${40-abs(i-2.5)*2|0}`),dk(o.k,.06),4.6)}S(c,P('M-30,-18L0,-46L30,-18Q14,-22 0,-20Q-14,-22 -30,-18Z'),o.k2||dk(o.k,.1),4);S(c,P('M-20,18C-24,-10 -12,-42 0,-44C12,-42 24,-10 20,18Q0,26 -20,18Z'),o.k,5,c=>{for(let i=0;i<8;i++)F(c,el(-12+acakT(81,i)*24,-34+acakT(82,i)*28,2.4),dk(o.k,.25))});mukaI(c,-9,6,6,o.m||'malas',o.k);mukaI(c,9,6,6,o.m||'malas',o.k);L(c,P('M-4,16q4,3 8,0'),INK,2.6);pipi(c,-16,14);pipi(c,16,14)};
const gGurita=o=>c=>{for(let i=0;i<6;i++){const s=i<3?-1:1,j=i%3,x=s*(8+j*11);for(const[k,w]of[[dk(o.k,.3),12],[dk(o.k,.05),8.4]])L(c,P(`M${x*.6|0},10C${x},22 ${x+s*10},${20+j*2} ${x+s*4},${36-j*5}q${s*-1},6 ${s*8},${4-j}`),k,w)}S(c,P('M-28,2C-34,-46 34,-46 28,2Q24,20 0,20Q-24,20 -28,2Z'),o.k,5,c=>{F(c,el(-10,-26,9,6,-.4),'rgba(255,255,255,.34)');for(const[x,y]of[[12,-26],[18,-16],[4,-32]])F(c,el(x,y,2.8),dk(o.k,.2))});mukaI(c,-11,-2,7.4,o.m||'malas',o.k);mukaI(c,11,-2,7.4,o.m||'malas',o.k);S(c,el(0,11,4,3.4),'#7a2f45',2);pipi(c,-21,8);pipi(c,21,8)};
const gUbur=o=>c=>{for(let i=0;i<6;i++){const x=-20+i*8;L(c,P(`M${x},4q${i%2?-7:7},10 0,20t${i%2?5:-5},${16-i%3*5}`),i%2?o.k:o.k2,4.4)}c.globalAlpha=.94;S(c,P('M-32,6C-34,-44 34,-44 32,6Q24,0 16,7Q8,0 0,7Q-8,0 -16,7Q-24,0 -32,6Z'),o.k,5,c=>{F(c,el(-10,-22,11,7,-.4),'rgba(255,255,255,.5)');for(const x of[-16,0,16])L(c,P(`M${x*.4|0},-34Q${x},-18 ${x},4`),o.k2,2.6)});c.globalAlpha=1;mukaI(c,-10,-9,5.8,'malas',o.k);mukaI(c,10,-9,5.8,'malas',o.k);L(c,P('M-4,-1q4,3 8,0'),INK,2.4);pipi(c,-18,-2);pipi(c,18,-2)};
const gTeripang=o=>c=>{S(c,P('M-44,6C-46,-14 -22,-20 2,-18C28,-18 46,-10 44,6C44,20 20,20 0,20C-22,20 -44,22 -44,6Z'),o.k,5,c=>{F(c,rr(-50,8,100,20),lt(o.k,.3))});for(let i=0;i<9;i++)S(c,P(`M${-30+i*8},${-17+(i%2)*3+abs(i-4)*.8|0}l3,-8l4,8Z`),o.k2,2.4);for(let i=0;i<8;i++)F(c,el(-20+i*8,-2+(i%2)*6,2.6),o.k2);for(const a of[-6,0,6])L(c,P(`M-44,4q-8,${a} -7,${a*1.7|0}`),o.k2,3);mukaI(c,-28,-3,5.4,'malas',o.k);pipi(c,-20,4);mulutI(c,-40,7)};
const gKuda=o=>c=>{L(c,P('M6,8C18,20 14,40 0,38C-10,36 -8,24 0,26'),dk(o.k,.3),13);L(c,P('M6,8C18,20 14,40 0,38C-10,36 -8,24 0,26'),o.k,9);S(c,P('M14,-10L30,-16Q28,-2 16,2Z'),o.k2,3);S(c,P('M-6,-22C10,-34 26,-14 20,4C18,18 4,22 -4,12C-10,2 -2,-6 -6,-12Z'),o.k,4.6,c=>{for(let i=0;i<4;i++)L(c,P(`M-10,${-6+i*7}Q6,${-2+i*7} 26,${-8+i*7}`),dk(o.k,.2),2.6)});S(c,P('M-38,-18Q-30,-26 -20,-24C-14,-42 10,-42 10,-26C10,-14 -8,-10 -18,-14L-36,-10Q-42,-14 -38,-18Z'),o.k,4.6);S(c,P('M-10,-38l3,-9l5,6l6,-8l2,10l8,-3l-2,10Z'),o.k2,3);mukaI(c,-9,-25,5.6,'malas',o.k);pipi(c,-7,-16)};
const gHiu=o=>c=>gI({b:'torpedo',w:42,h:17,k:o.k,k2:o.k2||o.k,pt:o.pt||'#f2f4f8',e:['sabit',17,20],d:'hiu',dt:o.dt||.9,m:o.m||'galak',ml:o.ml||'gigi',lx:7,ly:.32,mr:5.2,mx:.6,c:o.c,sd:o.sd,...o.x,tb:(c,w,h,k,k2)=>{for(let i=0;i<3;i++)L(c,P(`M${-w*.36+i*5|0},-6q3,6 0,11`),'rgba(50,30,60,.42)',2);o.tb&&o.tb(c,w,h,k)}})(c);
const gSungut=o=>c=>{L(c,P('M-10,-26C-14,-48 -40,-44 -40,-28'),dk(o.k,.3),3.4);c.globalAlpha=.4;F(c,el(-40,-24,12),'#fff2a0');c.globalAlpha=1;S(c,el(-40,-24,6),'#ffe45c',3);gI({b:'gembul',w:34,h:26,k:o.k,k2:o.k2,e:['bulat',14,13],d:'duri',dt:.4,m:'bete'===o.m?'malas':'galak',ml:0,mr:7,my:.34,tb:(c,w,h)=>{S(c,P(`M${-w+1},4Q${-w*.5},14 ${-w*.06|0},6Q${-w*.3},24 ${-w*.7|0},20Q${-w},16 ${-w+1},4Z`),'#5c1f35',3);F(c,P(`M${-w+4},7l3,8l3,-6l4,7l3,-7l4,7l3,-8Z`),'#fff')}})(c)};
