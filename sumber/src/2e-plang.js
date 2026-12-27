// ===================================================================
// PLANG: hurufnya bagian dari papannya, bukan tulisan yang ditempel di atas gambar.
//  ukir   = dipahat ke dalam kayu. Serat papan lewat di dalam huruf, dinding kiri atasnya gelap, bibir kanan bawahnya kena cahaya
//  timbul = potongan kayu yang dipaku ke papan. Punya tebal dan bayangan jatuh
//  enamel = plat seng dipres. Hurufnya menggembung, tepinya gompal berkarat
//  cat    = dicat tangan di permukaannya. Sambungan papan dan goresan tetap kelihatan di dalam huruf
//  sablon = tinta cap di kardus atau karung, tipis dan tidak rata
// Arah cahaya sama dengan yang lain: kiri atas.
// ===================================================================
const FHP='"Cherry Bomb One",sans-serif',PLC=new Map();
const kanvasK=(w,h,q)=>{const v=document.createElement('canvas');v.width=Math.max(1,Math.ceil(w*q));v.height=Math.max(1,Math.ceil(h*q));const c=v.getContext('2d');c.setTransform(q,0,0,q,0,0);return[v,c]};
// cetakan huruf. B: baris [{t,sz,x,y}], gy = seberapa tidak rata (buatan tangan), lk = lengkung (gapura)
function cetakH(w,h,q,B,gy=0,lk){const[v,c]=kanvasK(w,h,q);c.textAlign='center';c.fillStyle='#000';
  for(const b of B){c.font=b.f||`400 ${b.sz}px ${FHP}`;const jr=b.jr===undefined?b.sz*.04:b.jr;let l=0;const A_=[...b.t].map(k=>{const z=c.measureText(k).width,x=l+z/2;l+=z+jr;return[x,k]});l-=jr;
   A_.forEach(([x,k],i)=>{const u=x-l/2,[dy,r]=lk?lk(u):[0,0];c.save();c.translate(b.x+u,b.y+dy+(acakT(b.t.length,i+9)-.5)*gy*b.sz*.9);c.rotate(r+(acakT(b.t.length+3,i)-.5)*gy);c.fillText(k,0,0);c.restore()})}return v}
const _TH=[null,null];
// tempelkan cetakan dengan satu warna. kr: sisakan cuma sabitnya (dikurangi cetakan yang digeser)
function capH(c,M,q,col,dx=0,dy=0,a=1,kr){const v=_TH[0]||(_TH[0]=document.createElement('canvas'));v.width=M.width;v.height=M.height;const g=v.getContext('2d');g.drawImage(M,0,0);if(kr){g.globalCompositeOperation='destination-out';g.drawImage(M,kr[0]*q,kr[1]*q)}g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,v.width,v.height);
  c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha*=a;c.drawImage(v,dx*q,dy*q);c.restore()}
// isi huruf dengan warna lalu gambar bahan di dalamnya
function isiH(c,M,q,f,a=1){const v=_TH[1]||(_TH[1]=document.createElement('canvas'));v.width=M.width;v.height=M.height;const g=v.getContext('2d');g.drawImage(M,0,0);g.globalCompositeOperation='source-atop';g.setTransform(q,0,0,q,0,0);f(g);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha*=a;c.drawImage(v,0,0);c.restore()}
// serat kayu memanjang dan mata kayunya
const seratK=(c,x,y,w,h,k,sd,a=1)=>{const g=dk(k,.62),n=Math.max(3,Math.round(h/5.5)),A0=c.globalAlpha;for(let i=0;i<n;i++){const v=y+(i+.25+acakT(sd,i)*.5)*h/n,e=(acakT(sd,i+30)-.5)*5,x0=x-3+acakT(sd,i+60)*w*.34,x1=x+w+3-acakT(sd,i+80)*w*.34;c.globalAlpha=A0*a*(.13+acakT(sd,i+15)*.2);L(c,P(`M${x0.toFixed(1)},${v.toFixed(1)}Q${((x0+x1)/2).toFixed(1)},${(v+e).toFixed(1)} ${x1.toFixed(1)},${(v+e*.2).toFixed(1)}`),g,.8+acakT(sd,i+5)*.9)}
  for(let i=0;i<Math.max(1,Math.round(w/130));i++){const u=x+w*(.08+acakT(sd,i+90)*.84),v=y+h*(.25+acakT(sd,i+95)*.5);c.globalAlpha=A0*a*.3;L(c,el(u,v,4.6,2.5),g,1);c.globalAlpha=A0*a*.4;F(c,el(u,v,2,1.1),g)}c.globalAlpha=A0};
// cat yang mengelupas: serpihan kecil tak beraturan yang memperlihatkan bahan di bawahnya
const gompalK=(c,x,y,w,h,k,sd,n,r=3)=>{for(let i=0;i<n;i++){const a=x+acakT(sd,i)*w,b=y+acakT(sd,i+50)*h,z=r*(.4+acakT(sd,i+100)*.9);let d='';for(let j=0;j<6;j++){const t=j/6*TAU,o=z*(.6+acakT(sd+i,j+7)*.8);d+=(j?'L':'M')+`${(a+cos(t)*o*1.5).toFixed(1)},${(b+sin(t)*o*.7).toFixed(1)}`}F(c,P(d+'Z'),k)}};
const baut=(c,x,y,k='#8d8691',r=2.7)=>{F(c,el(x+.9,y+1.3,r+.4),'rgba(40,16,34,.4)');F(c,el(x,y,r),k);F(c,el(x-.7,y-.8,r*.42),'rgba(255,255,255,.75)');L(c,P(`M${(x-r*.55).toFixed(1)},${(y+.5).toFixed(1)}L${(x+r*.6).toFixed(1)},${(y-.2).toFixed(1)}`),'rgba(40,16,34,.55)',.8)};
/* papan kayunya sendiri: bilah-bilah dengan ujung tidak rata, tebal di bawah dan kanan, catnya terkelupas di tepi */
function bilahK(c,x,y,w,h,k,sd,o={}){const n=o.n||1,e=o.tb===undefined?4:o.tb,z=h/n,ky=o.ky||'#a87a4e';
  const B=[];for(let i=0;i<n;i++){const s=o.rt?0:(acakT(sd,i+3)-.5)*(n>1?9:0),t=o.rt?0:(acakT(sd,i+13)-.5)*(n>1?9:0);B.push([x+s,y+i*z,w-s+t,z])}
  for(const[a,b,l,t]of B){F(c,rr(a+1.5,b+1,l+e*.62-1.5,t+e-1,1.5),dk(k,.52))}
  B.forEach(([a,b,l,t],i)=>{const q=i%2?dk(k,.045):k,K=rr(a,b,l,t-(i<n-1?.8:0),1.8);F(c,K,q);c.save();c.clip(K);if(!o.st)seratK(c,a,b,l,t,q,sd+i*7,o.sr||1);
   F(c,rr(a,b,l,1.7),'rgba(255,250,228,.7)');F(c,rr(a,b,1.7,t),'rgba(255,250,228,.45)');F(c,rr(a,b+t-2.6,l,2.6),'rgba(70,26,44,.17)');F(c,rr(a+l-2.4,b,2.4,t),'rgba(70,26,44,.14)');
   if(o.cat){const m=Math.max(4,l/26|0);gompalK(c,a,b-1.4,l,2.8,ky,sd+i,m,2.6);gompalK(c,a,b+t-1.8,l,2.8,ky,sd+i+4,m,2.6);gompalK(c,a-1,b,2.4,t,ky,sd+i+8,3,2.4);gompalK(c,a+l-1.6,b,2.4,t,ky,sd+i+12,3,2.4)}c.restore();
   if(i)F(c,rr(Math.max(a,B[i-1][0]),b-1.2,Math.min(l,B[i-1][2]),1.6),dk(k,.6))});return B}
// plat seng berlapis cat enamel
function platK(c,x,y,w,h,k,sd){F(c,rr(x+1.5,y+2,w,h,5),dk(k,.5));const K=rr(x,y,w,h,5);F(c,K,k);c.save();c.clip(K);F(c,P(`M${x+w*.1},${y+h}L${x+w*.3},${y}h${w*.13}L${x+w*.23},${y+h}Z`),'rgba(255,255,255,.4)');F(c,P(`M${x+w*.27},${y+h}L${x+w*.47},${y}h${w*.035}L${x+w*.305},${y+h}Z`),'rgba(255,255,255,.3)');
  for(const[a,b]of[[x+4,y+3],[x+w-3,y+h-3],[x+w-7,y+2],[x+w*.62,y+h-1]])gompalK(c,a-5,b-3,10,6,'#8a4a34',sd+(a|0),4,3.2);c.restore();
  L(c,rr(x+4,y+4,w-8,h-8,3.5),dk(k,.3),1.3);L(c,rr(x+5,y+5,w-8,h-8,3.5),'rgba(255,255,255,.75)',1.1);L(c,rr(x+.8,y+.8,w-1.6,h-1.6,4.5),'rgba(255,255,255,.55)',1.4)}
/* huruf di atas permukaan p. al(g) = gambar bahan permukaan itu lagi, supaya menerus di dalam huruf */
function pahatH(c,M,q,j,sz,k,p,o={}){const al=o.al||(()=>{}),W=M.width/q,H_=M.height/q,sd=o.sd||3;
  if(j==='ukir'){const d=Math.max(1.2,sz*.068);capH(c,M,q,lt(p,.8),d*.66,d*.76,.95);capH(c,M,q,dk(p,.5),-d*.3,-d*.36,.4);
   isiH(c,M,q,g=>{F(g,rr(0,0,W,H_),k);g.globalAlpha=.8;al(g,k);g.globalAlpha=1});
   capH(c,M,q,dk(k,.62),0,0,.85,[d,d*1.15]);capH(c,M,q,mix(k,p,.5),0,0,.6,[-d*.34,-d*.4])}
  else if(j==='timbul'){const s_=o.s||mix(k,'#7d4a30',.7),d=Math.max(2.2,sz*(o.d||.12));capH(c,M,q,INK,d*1.5+1,d*1.9+1.4,.12);capH(c,M,q,INK,d*.95+.6,d*1.4+1,.26);for(let i=d;i>.2;i-=.6)capH(c,M,q,i>d-1?dk(s_,.42):i>d*.5?dk(s_,.12):s_,i*.5,i);
   isiH(c,M,q,g=>{F(g,rr(0,0,W,H_),k);g.globalAlpha=.6;seratK(g,0,0,W,H_,k,sd+31,.9);g.globalAlpha=1;gompalK(g,0,0,W,H_,dk(k,.24),sd+5,W*H_/560|0,1.5)});
   capH(c,M,q,dk(k,.4),0,0,.55,[-d*.3,-d*.36]);capH(c,M,q,lt(k,.66),0,0,.9,[d*.24,d*.3])}
  else if(j==='enamel'){const d=Math.max(1.2,sz*.07);capH(c,M,q,dk(p,.42),d*1.05,d*1.2,.55);capH(c,M,q,'#ffffff',-d*.8,-d*.9,.95);isiH(c,M,q,g=>{F(g,rr(0,0,W,H_),k);al(g,k)});capH(c,M,q,lt(k,.6),0,0,.75,[d*.6,d*.7]);capH(c,M,q,dk(k,.5),0,0,.6,[-d*.6,-d*.7])}
  else if(j==='cat'){if(o.sh!==0)capH(c,M,q,o.sh||dk(p,.5),sz*.075,sz*.085,.85);isiH(c,M,q,g=>{F(g,rr(0,0,W,H_),k);g.globalAlpha=.55;al(g,k);g.globalAlpha=1;gompalK(g,0,0,W,H_,mix(k,p,.6),sd,W*H_/620|0,1.1)},.97);capH(c,M,q,lt(k,.7),0,0,.35,[sz*.03,sz*.04])}
  else{isiH(c,M,q,g=>{F(g,rr(0,0,W,H_),k);al(g,k);gompalK(g,0,0,W,H_,mix(k,p,.75),sd,W*H_/520|0,.6)},.9)}}
const skalaK=c=>{const t=c.getTransform();return clamp(Math.ceil(Math.hypot(t.a,t.b)*4)/4,1.25,3)};
const simpanK=(id,f)=>{let v=PLC.get(id);if(v){PLC.delete(id);PLC.set(id,v);return v}v=f();PLC.set(id,v);while(PLC.size>46)PLC.delete(PLC.keys().next().value);return v};
// benda yang dicermin (gerobak balik arah, perabot dibalik) hurufnya tetap kebaca
const tegakH=(c,x,f)=>{if(c.getTransform().a>=0)return f();c.save();c.translate(x*2,0);c.scale(-1,1);f();c.restore()};
/* satu plang jadi, digambar sekali lalu disimpan.
   o: k warna papan, h warna huruf, j jenis huruf, b bahan (kayu/seng), n jumlah bilah, w/t ukuran, br baris tambahan [{t,sz,k,j,f}], gy tidak rata, kv cat, rg garis tepi */
const lebarH=(t,sz,f)=>{const c=kanvasK(1,1,1)[1];c.font=f||`400 ${sz}px ${FHP}`;let l=0;for(const k of t)l+=c.measureText(k).width+sz*.04;return l-sz*.04};
function plang(c,x,y,t,o={}){const q=skalaK(c),sz=o.sz||26,id=[t,q,sz,o.k,o.h,o.j,o.b,o.n,o.w,o.t,o.gy,o.rg,(o.br||[]).map(b=>b.t).join('/'),o.s,o.kv,o.bt].join('|');
  const v=simpanK('p'+id,()=>{const k=o.k||'#ecdcc0',terang=(([r,g,b])=>r*.3+g*.6+b*.1>150)(hx(k)),j=o.j||(terang?'ukir':'timbul'),h=o.h||(terang?'#6b2c36':'#fff3dc'),br=o.br||[],w=o.w||Math.round(lebarH(t,sz)+sz*1.1+14),tg=o.t||Math.round(sz*1.62+br.reduce((a,b)=>a+b.sz*1.2,0)),m=20,W=w+m*2,H_=tg+m*2,sd=(t.length*7+w)%97,[v,g]=kanvasK(W,H_,q);
   F(g,rr(m+5,m+8,w,tg,3),'rgba(58,26,51,.2)');let al=()=>{};
   if(o.b==='seng'){platK(g,m,m,w,tg,k,sd)}else{const n=o.n||1,z=tg/n;bilahK(g,m,m,w,tg,k,sd,{n,cat:o.kv!==0,rt:n<2});al=(g_,k_)=>{for(let i=0;i<n;i++){seratK(g_,m,m+i*z,w,z,k_,sd+i*7,1.5);if(i)F(g_,rr(m,m+i*z-1.2,w,1.6),dk(k_,.6))}}}
   if(o.rg!==0&&o.b!=='seng'&&(o.n||1)<2){L(g,rr(m+5,m+5,w-10,tg-10,2.5),dk(k,.42),1.5);L(g,rr(m+6.2,m+6.3,w-10,tg-10,2.5),'rgba(255,250,228,.55)',1.1)}
   const jb=br.reduce((a,b)=>a+b.sz*1.2,0),y0=m+(tg-jb)/2+sz*.34;pahatH(g,cetakH(W,H_,q,[{t,sz,x:W/2,y:y0}],o.gy===undefined?.035:o.gy),q,j,sz,h,k,{al,sd,s:o.s,sh:o.sh,d:o.d});
   let v0=y0+sz*.26;for(const b of br){v0+=b.sz*1.1;pahatH(g,cetakH(W,H_,q,[{t:b.t,sz:b.sz,x:W/2,y:v0,f:b.f}],0),q,b.j||'cat',b.sz,b.k||h,k,{al,sd:sd+3,sh:b.sh})}
   if(o.bt!==0){const u=o.b==='seng'?9:9;for(const s of[m+u,m+w-u])for(const e of tg>58?[m+u,m+tg-u]:[m+u])baut(g,s,e)}
   v._w=W;v._h=H_;return v});tegakH(c,x,()=>c.drawImage(v,x-v._w/2,y-v._h/2,v._w,v._h))}
// huruf saja, di atas benda yang sudah ada (gerobak, kardus, gapura). al dipakai supaya bahannya menerus
function hurufB(c,x,y,B,w,h,j,k,p,o={}){const q=skalaK(c);B=B.map(b=>({...b,x:w/2+(b.x||0),y:h/2+(b.y||0)}));const v=simpanK('h'+[q,w,h,j,k,p,o.id,B.map(b=>b.t+b.sz).join()].join('|'),()=>{const[v,g]=kanvasK(w,h,q);pahatH(g,cetakH(w,h,q,B,o.gy||0,o.lk),q,j,B[0].sz,k,p,o);return v});tegakH(c,x,()=>c.drawImage(v,x-w/2,y-h/2,w,h))}
// papan nama yang dipakai di seluruh kampung: papan terang dipahat, papan gelap hurufnya timbul
const papan=(c,x,y,t,k='#fff3ea',sz=24,o)=>{if(!lht(x,200))return;plang(c,x,y,t,{k:k==='#fff3ea'?'#f3e3c6':k,sz:sz*1.18,...o})};
