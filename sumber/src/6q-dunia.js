// ===================================================================
// PUTAR DUNIA: bola dunia meja seperti aslinya. Porosnya miring 23,5 derajat, negaranya berwarna, dan diputar pakai jari.
// Yang dicari tinggal diketuk. Petanya dari 6q-peta.js: dilukis sekali jadi peta datar, lalu dibungkuskan ke bola.
// ===================================================================
const GBHS=0;// 0 nama Indonesia, 1 nama Inggris (diganti waktu merakit halaman Inggris)
const MRG=23.5*PI/180,CMR=Math.cos(MRG),SMR=Math.sin(MRG),RAD=PI/180;
const WNG=['#f79a83','#ffd277','#9fd38a','#f6b1cf','#b9a5e2','#f7b87a','#f8fbff'];
let NEG=null;
function bacaPeta(){if(NEG)return NEG;const AL='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_',K={};[...AL].forEach((h,i)=>K[h]=i);
  return NEG=PETA_D.split(';').map(b=>{const[n,w,r]=b.trim().split('|'),nm=n.split('='),sk=w[1]==='+'?20:10,R_=r.split(' ').map(s=>{const o=[];let i=0,x=0,y=0;const a=()=>{let v=0,g_=0,d;do{d=K[s[i++]];v|=(d&31)<<g_;g_+=5}while(d&32);return v&1?-(v+1>>1):v>>1};while(i<s.length){x+=a();y+=a();o.push([x/sk,y/sk])}
    let x0=1e3,x1=-1e3,y0=99,y1=-99;for(const[a_,c_]of o){x0=Math.min(x0,a_);x1=Math.max(x1,a_);y0=Math.min(y0,c_);y1=Math.max(y1,c_)}o.k=[x0,x1,y0,y1];return o});
    return{id:nm[0],n:nm[GBHS]||nm[0],w:+w[0],R:R_}})}
const cariN=id=>bacaPeta().find(n=>n.id===id);
// danau besar yang kelihatan dari jauh: [bujur, lintang, lebar, tinggi, miring]
const DNU=[[-87.5,47.7,3.9,1,-.1],[-87,43.8,.8,2.3,.1],[-82.4,44.8,1.5,1.6,.5],[-81.2,42.2,2.2,.55,-.4],[-77.8,43.7,1.8,.45,-.05],[33,-1,1.5,1.4,0],[29.6,-6.2,.42,2.6,.2],[34.5,-12,.4,2,0],[108,53.6,.6,3,.75],[-114.5,61.7,2.6,.7,-.4],[-120.5,66,2.4,1,0],[-97.8,52.3,.7,2.2,-.3],[31.5,60.8,1.3,.8,0]];
// samudra: nama, lalu letak tulisannya di peta [kode, bujur, lintang, besar huruf]
const SMN={hin:'Samudra Hindia',pas:'Samudra Pasifik',atl:'Samudra Atlantik',sel:'Samudra Selatan',ark:'Samudra Arktik'},SMD=[['hin',80,-22,1.15],['pas',-140,-8,1.7],['pas',170,20,1.3],['atl',-38,28,1.05],['atl',-14,-24,.95],['sel',60,-60,.9],['sel',-120,-62,.9],['ark',-150,79.5,.8]];
// laut apa ini? null kalau laut kecil
function samudra(lo,la){lo=(lo+540)%360-180;if(la>71)return'ark';if(la<-57)return'sel';if(la>30&&la<46.5&&lo>-5.5&&lo<42)return null;if(la>46&&lo>4&&lo<60)return null;if(la>12&&lo>32&&lo<44)return null;
  if(lo>22&&lo<=146&&la<26&&(lo<98||la<-9.5&&lo<130||la<-32||lo<105&&la<-6))return'hin';if(lo>98&&lo<128&&la<24&&la>-9)return null;
  if(lo>128||lo<-100||lo<-68&&la<7||lo<-83&&la<13)return'pas';if(lo>-98&&lo<-60&&la>7&&la<31&&!(lo>-64)&&!(la>24&&lo>-79))return null;if(lo<-70&&la>50)return null;if(lo>=-82&&lo<=22)return'atl';return null}
const dlm=(R_,x,y)=>{let c=false;for(let i=0,j=R_.length-1;i<R_.length;j=i++){const[a,b]=R_[i],[d,e]=R_[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
// negara di titik ini. Yang paling kecil dicek dulu, karena bisa berada di tengah yang besar
function negaraDi(lo,la){const N=bacaPeta();for(let i=N.length-1;i>=0;i--)for(const r of N[i].R){const[x0,x1,y0,y1]=r.k;if(la<y0||la>y1)continue;for(const g_ of[-360,0,360]){const x=lo+g_;if(x>=x0&&x<=x1&&dlm(r,x,la))return N[i]}}return null}
// titik di dalam badan utamanya, sedekat mungkin ke tengah (negara yang melengkung tengahnya bisa jatuh di luar)
function tengahN(n){const r=n.R[0],[x0,x1,y0,y1]=r.k,mx=(x0+x1)/2,my=(y0+y1)/2;let d=1e9,o=[mx,my];for(let i=1;i<16;i++)for(let j=1;j<16;j++){const x=lerp(x0,x1,i/16),y=lerp(y0,y1,j/16),q=((x-mx)/(x1-x0))**2+((y-my)/(y1-y0))**2;if(q<d&&dlm(r,x,y)){d=q;o=[x,y]}}return o}
// ---------- peta datar: lebar 360 derajat, tinggi 180 ----------
function petaDatar(W){const H_=W/2,v=document.createElement('canvas');v.width=W;v.height=H_;const c=v.getContext('2d'),s=W/360,z=W/2048,N=bacaPeta(),X_=x=>(x+180)*s,Y=y=>(90-y)*s;c.lineJoin='round';
  {const q=c.createLinearGradient(0,0,0,H_);for(const[a,k]of[[0,'#d3f0fb'],[.16,'#8fd3f0'],[.42,'#63bfe9'],[.58,'#63bfe9'],[.84,'#86cdee'],[1,'#d3f0fb']])q.addColorStop(a,k);c.fillStyle=q;c.fillRect(0,0,W,H_)}
  const J=N.map(n=>{const p=new Path2D();for(const r of n.R)for(const g_ of[-360,0,360]){if(r.k[1]+g_<-180||r.k[0]+g_>180)continue;r.forEach(([x,y],i)=>i?p.lineTo(X_(x+g_),Y(y)):p.moveTo(X_(x+g_),Y(y)));p.closePath()}return p});
  // air dangkal di sekitar pantai
  if(W>600)for(const[w,k]of[[22,'rgba(214,243,252,.30)'],[8,'rgba(230,249,255,.55)']]){c.strokeStyle=k;c.lineWidth=w*z;const p=new Path2D();J.forEach(q=>p.addPath(q));c.stroke(p)}
  // garis lintang dan bujur
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=1.5*z;c.beginPath();for(let i=0;i<24;i++){c.moveTo(i*15*s,10*s);c.lineTo(i*15*s,170*s)}for(let i=1;i<12;i++){c.moveTo(0,i*15*s);c.lineTo(W,i*15*s)}c.stroke();
  // pantai, isi, lalu batas negara
  c.strokeStyle='#3f7fa6';c.lineWidth=3.2*z;{const p=new Path2D();J.forEach(q=>p.addPath(q));c.stroke(p)}
  N.forEach((n,i)=>{const k=WNG[n.w];c.fillStyle=k;c.fill(J[i]);if(W>600){c.save();c.clip(J[i]);c.strokeStyle=dk(k,.2);c.globalAlpha=.55;c.lineWidth=9*z;c.stroke(J[i]);c.restore()}c.strokeStyle='#8a5a62';c.lineWidth=1.4*z;c.stroke(J[i])});
  for(const[lo,la,a,b,m]of DNU){c.beginPath();c.ellipse(X_(lo),Y(la),a*s,b*s,-m,0,TAU);c.fillStyle='#7ccbef';c.fill();if(W>600){c.strokeStyle='#3f7fa6';c.lineWidth=1.3*z;c.stroke()}}
  // khatulistiwa dan garis balik
  c.strokeStyle='rgba(214,60,84,.75)';c.lineWidth=3*z;c.beginPath();c.moveTo(0,H_/2);c.lineTo(W,H_/2);c.stroke();c.setLineDash([12*z,9*z]);c.lineWidth=1.8*z;c.strokeStyle='rgba(214,60,84,.5)';c.beginPath();for(const l of[23.44,-23.44]){c.moveTo(0,Y(l));c.lineTo(W,Y(l))}c.stroke();c.setLineDash([]);
  if(W>600){c.textAlign='center';c.textBaseline='middle';for(const[n,lo,la,b]of SMD){const k=1/Math.max(.3,Math.cos(la*RAD));const[a_,b_]=SMN[n].split(' ');/* ditulis tiga kali, supaya yang di sambungan peta (garis 180 derajat) tidak kepotong */for(const ul of[-360,0,360]){c.save();c.translate(X_(lo+ul),Y(la));c.scale(k,1);c.font=`italic 700 ${26*b*z}px Fredoka,sans-serif`;c.fillStyle='rgba(24,84,130,.62)';hurufR(c,a_.toUpperCase(),0,-15*b*z,4*b*z);hurufR(c,b_.toUpperCase(),0,15*b*z,4*b*z);c.restore()}}}
  return v}
// tulisan yang hurufnya direnggangkan, seperti nama laut di peta
function hurufR(c,t,x,y,r){const w=[...t].map(h=>c.measureText(h).width+r),n=w.reduce((a,b)=>a+b,0)-r;let q=x-n/2;const al=c.textAlign;c.textAlign='left';[...t].forEach((h,i)=>{c.fillText(h,q,y);q+=w[i]});c.textAlign=al}
// ---------- membungkus peta ke bola ----------
// jalur utama lewat kartu gambar HP (halus dan ringan). Kalau tidak ada, dihitung titik demi titik
function bolaGL(n,peta){try{const v=document.createElement('canvas');v.width=v.height=n;const q=v.getContext('webgl',{alpha:true,antialias:false,depth:false});if(!q||q.getParameter(q.MAX_TEXTURE_SIZE)<peta.width)return null;
  const sh=(j,s)=>{const a=q.createShader(j);q.shaderSource(a,s);q.compileShader(a);if(!q.getShaderParameter(a,q.COMPILE_STATUS))throw 0;return a},pr=q.createProgram();
  q.attachShader(pr,sh(q.VERTEX_SHADER,'attribute vec2 a;varying vec2 p;void main(){p=a*1.004;gl_Position=vec4(a,0.,1.);}'));
  q.attachShader(pr,sh(q.FRAGMENT_SHADER,`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D t;uniform float b;varying vec2 p;void main(){float r=dot(p,p);if(r>1.){gl_FragColor=vec4(0.);return;}float z=sqrt(1.-r),x=p.x*${CMR.toFixed(6)}-p.y*${SMR.toFixed(6)},y=p.x*${SMR.toFixed(6)}+p.y*${CMR.toFixed(6)};gl_FragColor=vec4(texture2D(t,vec2(atan(x,z)*.15915494+b,acos(clamp(y,-1.,1.))*.31830989)).rgb,1.);}`));
  q.linkProgram(pr);if(!q.getProgramParameter(pr,q.LINK_STATUS))throw 0;q.useProgram(pr);q.bindBuffer(q.ARRAY_BUFFER,q.createBuffer());q.bufferData(q.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),q.STATIC_DRAW);const l=q.getAttribLocation(pr,'a');q.enableVertexAttribArray(l);q.vertexAttribPointer(l,2,q.FLOAT,false,0,0);
  q.bindTexture(q.TEXTURE_2D,q.createTexture());q.texImage2D(q.TEXTURE_2D,0,q.RGB,q.RGB,q.UNSIGNED_BYTE,peta);q.generateMipmap(q.TEXTURE_2D);q.texParameteri(q.TEXTURE_2D,q.TEXTURE_MIN_FILTER,q.LINEAR_MIPMAP_LINEAR);q.texParameteri(q.TEXTURE_2D,q.TEXTURE_WRAP_T,q.CLAMP_TO_EDGE);const e=q.getExtension('EXT_texture_filter_anisotropic');e&&q.texParameterf(q.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,q.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  const ub=q.getUniformLocation(pr,'b');q.viewport(0,0,n,n);if(q.getError())throw 0;
  return{v,n,gl:1,mati:()=>q.isContextLost(),lukis(b){q.uniform1f(ub,((b+180)/360%1+1)%1);q.drawArrays(q.TRIANGLES,0,3)},buang(){const x=q.getExtension('WEBGL_lose_context');x&&x.loseContext()}}}catch(e){return null}}
function bolaCPU(n,peta){const v=document.createElement('canvas');v.width=v.height=n;const c=v.getContext('2d'),W=peta.width,H_=peta.height,T_=new Uint32Array(peta.getContext('2d').getImageData(0,0,W,H_).data.buffer),im=c.createImageData(n,n),o=new Uint32Array(im.data.buffer),I=new Int32Array(n*n).fill(-1),U_=new Int32Array(n*n);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const px=(i+.5)/n*2-1,py=1-(j+.5)/n*2,r=px*px+py*py;if(r>1)continue;const z=Math.sqrt(1-r),x=px*CMR-py*SMR,y=px*SMR+py*CMR;I[j*n+i]=Math.min(H_-1,Math.acos(clamp(y,-1,1))/PI*H_|0)*W;U_[j*n+i]=Math.round((Math.atan2(x,z)/TAU+1)*W)}
  return{v,n,mati:()=>false,lukis(b){const g_=Math.round(((b+180)/360%1+1)%1*W);for(let k=0;k<I.length;k++)if(I[k]>=0)o[k]=T_[I[k]+(U_[k]+g_)%W];c.putImageData(im,0,0)},buang(){}}}
// letak titik bumi di bola yang porosnya miring: [x, y ke atas, z ke depan]
const titikB=(lo,la,b)=>{const a=(lo-b)*RAD,l=la*RAD,x=Math.sin(a)*Math.cos(l),y=Math.sin(l);return[x*CMR+y*SMR,-x*SMR+y*CMR,Math.cos(a)*Math.cos(l)]};
const kebalik=(X_,Y,b)=>{const r=X_*X_+Y*Y;if(r>1){const h=Math.sqrt(r);X_/=h;Y/=h}const z=Math.sqrt(Math.max(0,1-X_*X_-Y*Y)),x=X_*CMR-Y*SMR,y=X_*SMR+Y*CMR;return[Math.atan2(x,z)/RAD+b,Math.asin(clamp(y,-1,1))/RAD]};
// satu negara di atas bola, buat disorot
function sorotN(n,cx,cy,r,b){const p=new Path2D();for(const R_ of n.R){let ada=0;const V=R_.map(([a,l])=>{const q=titikB(a,l,b);if(q[2]>0)ada=1;else{const h=Math.hypot(q[0],q[1])||1;q[0]/=h;q[1]/=h}return q});if(!ada)continue;V.forEach((q,i)=>i?p.lineTo(cx+q[0]*r,cy-q[1]*r):p.moveTo(cx+q[0]*r,cy-q[1]*r));p.closePath()}return p}
// gambar negara di kartu, pas di kotak berukuran s
function bentukN(c,n,x,y,s){const R_=n.R,[a0,a1,b0,b1]=R_.reduce((k,r)=>r.length<4&&k[0]<900?k:[Math.min(k[0],r.k[0]),Math.max(k[1],r.k[1]),Math.min(k[2],r.k[2]),Math.max(k[3],r.k[3])],[999,-999,99,-99]);// pulau yang jauh sekali (Alaska, Hawaii, Siberia timur) tidak bikin gambarnya mengecil
  const u=R_[0].k,L_=a1-a0>90||(a1-a0)>2.6*(u[1]-u[0])&&n.id!=='Indonesia'?u:[a0,a1,b0,b1],lm=(L_[2]+L_[3])/2,kx=Math.cos(lm*RAD),w=(L_[1]-L_[0])*kx,h=L_[3]-L_[2],z=s/Math.max(w,h),mx=(L_[0]+L_[1])/2,p=new Path2D();for(const r of R_){if(r.k[0]<L_[0]-1||r.k[1]>L_[1]+1||r.k[2]<L_[2]-1||r.k[3]>L_[3]+1)continue;r.forEach(([a,b],i)=>i?p.lineTo(x+(a-mx)*kx*z,y-(b-lm)*z):p.moveTo(x+(a-mx)*kx*z,y-(b-lm)*z));p.closePath()}L(c,p,'#8a5a62',3.4);F(c,p,WNG[n.w])}
// ---------- permainannya ----------
// makin ke kanan makin susah. Yang diawali ~ adalah samudra
const TJN=['Indonesia,Australia,Rusia,Tiongkok,Amerika Serikat,Brasil,India,Kanada,Arab Saudi,Antartika,~hin,~pas,~atl','Jepang,Mesir,Argentina,Meksiko,Mongolia,Afrika Selatan,Turki,Iran,Malaysia,Filipina,Thailand,Papua Nugini,Spanyol,Prancis,Inggris Raya,Selandia Baru,Madagaskar,Greenland,Kazakhstan,Aljazair,Peru','Italia,Jerman,Norwegia,Finlandia,Islandia,Ukraina,Pakistan,Vietnam,Myanmar,Korea Selatan,Nigeria,Etiopia,Somalia,Libya,Maroko,Chili,Kolombia,Venezuela,Kuba,Irak,Yaman,Kenya,Tanzania','Polandia,Swedia,Yunani,Portugal,Rumania,Nepal,Bangladesh,Sri Lanka,Kamboja,Laos,Uzbekistan,Suriah,Yordania,Sudan,Ghana,Angola,Zambia,Mozambik,Namibia,Bolivia,Ekuador,Paraguay,Uruguay,Panama,Timor Leste,Brunei'].map(s=>s.split(','));
const LTS={hin:[78,-15],pas:[-150,0],atl:[-32,10]};
let PTB_=null,BLA=null;
Object.assign(HBG.globe,{n:'Putar dunia',w:60,bg:'#ffdf9c',t:['Geser buat muter bola dunianya.','Ketuk tempat yang dicari!'],
 mulai(){bacaPeta();if(!PTB_)PTB_=petaDatar(2048);g.b=110;g.v=16;g.n=0;g.sl=0;g.udh=[];g.pk=null;g.is=rnd(9,12);g.it=0;g.th=0;this.cr()},
 // pilih yang belum keluar, makin lama makin susah
 cr(){const t=clamp(Math.floor((g.n+g.lv*.5)/4),0,3),a=R()<.62?t:ac(0,t);let P=TJN[a].filter(n=>!g.udh.includes(n));if(!P.length)P=TJN.flat().filter(n=>!g.udh.includes(n));if(!P.length){g.udh=[];P=TJN[1]}const q=pick(P),s=q[0]==='~',id=s?q.slice(1):q;g.udh.push(q);const N=s?null:cariN(id);g.tj={id,s,n:s?SMN[id]:N.n,N,p:s?LTS[id]:id==='Antartika'?[g.b,-80]:tengahN(N),sus:a>=3||a===2&&g.lv>4};g.wk=0;g.th=0;g.kt=.35},
 step(dt){g.kt=Math.max(0,(g.kt||0)-dt);if(g.pk&&(g.pk.t+=dt)>1.5)g.pk=null;g.it=Math.max(0,g.it-dt);
  if(g.tr!=null){g.b+=(((g.tr-g.b+540)%360+360)%360-180)*(1-Math.pow(.004,dt));g.v=0}
  else if(!g.dr){g.b+=g.v*dt;const d=g.on&&g.st1?1.25:0;g.v*=Math.exp(-d*dt);if(d&&abs(g.v)<2)g.v=0}
  g.b=((g.b+180)%360+360)%360-180;if(!g.on)return;
  // waktunya tidak jalan selama hasilnya diperlihatkan
  if(g.st>0){g.t-=dt;g.st-=dt;if(g.st<=0){g.tr=null;this.cr()}return}
  g.wk+=dt;
  // Buntel iseng ikut muterin
  if(g.n>=4){g.is-=dt;if(g.is<.55&&!g.it)g.it=.95;if(g.is<0){g.is=rnd(8,13);g.st1=1;if(g.dr)g.dr=null;g.v=(R()<.5?-1:1)*(150+Math.min(150,g.n*9));X.lompat();const M=this.uk();tulis(M.px,M.py-150*M.ps,'Putaaar!','#ffd23f')}}},
 uk(){const L_=LYR(620),lb=L_.lb,r=Math.min(L_.w*(lb?.34:.425),VH*(lb?.3:.25)),cx=L_.cx+(lb?r*.45:-r*.05),cy=lb?L_.yt+12+r*1.16:Math.max(L_.yt+128+r*1.16,L_.y0+VH*.485),ym=cy+r*1.46;return{L_,lb,r,cx,cy,ym,px:cx-r*(lb?1.75:.86),py:Math.min(L_.yb-8,ym+r*(lb?.2:.62)),ps:r/170*(lb?.95:.8)}},
 down(x,y){const M=this.uk();if(g.st>0||g.tr!=null)return;if(Math.hypot(x-M.cx,y-M.cy)>M.r*1.45)return;g.dr={x,y,x0:x,y0:y,t:T,m:0,cpt:abs(g.v)>70,vs:0,tm:performance.now()};g.st1=1;g.v=0},
 // permukaan bolanya ikut persis di bawah jari, searah putaran porosnya
 move(x,y){const d=g.dr;if(!d)return;if(!d.m&&Math.hypot(x-d.x0,y-d.y0)<9/SC)return;if(!d.m){d.m=1;d.x=x;d.y=y;d.tm=performance.now();return}const M=this.uk(),w=performance.now(),q=((x-d.x)*CMR+(y-d.y)*SMR)/(CMR*CMR)/M.r/RAD,dt=Math.max(.004,(w-d.tm)/1e3);g.b-=q;d.vs=lerp(d.vs,-q/dt,Math.min(1,dt*30));d.x=x;d.y=y;d.tm=w},
 up(x,y){const d=g&&g.dr;if(!d)return;g.dr=null;if(x===-1&&y===-1)return;if(d.m){if(performance.now()-d.tm<90)g.v=clamp(d.vs,-620,620);return}if(!d.cpt&&T-d.t<.6)this.ketuk(d.x0,d.y0)},
 // lo, la di bawah jari. Negara kecil diberi kelonggaran selebar ujung jari
 kena(x,y){const M=this.uk(),L_=[[0,0]];for(const r of[8,16])for(let i=0;i<10;i++)L_.push([Math.cos(i/10*TAU)*r/SC,Math.sin(i/10*TAU)*r/SC]);let A_=null;for(const[a,b]of L_){const X_=(x+a-M.cx)/M.r,Y=(M.cy-y-b)/M.r;if(Math.hypot(X_,Y)>1)continue;const[lo,la]=kebalik(X_,Y,g.b),N=negaraDi(lo,la),id=N?N.id:samudra(lo,la);if(!A_)A_={N,id,lo,la};if(id===g.tj.id)return{N,id,lo,la,ok:1};if(g.tj.s)break}return A_},
 ketuk(x,y){const M=this.uk();if(!g.on||g.st>0||Math.hypot(x-M.cx,y-M.cy)>M.r*1.05)return;const k=this.kena(x,y);if(!k)return;
  if(k.ok){g.n++;g.sl=0;g.kb++;const cp=g.wk<3?5:g.wk<6?3:0,n=10+cp+Math.min(5,g.kb-1);g.sk+=n;g.t=Math.max(0,g.t-Math.max(1,3.4-g.n*.14));g.pk={lo:k.lo,la:k.la,N:k.N,t:0,ok:1,n:g.tj.n};g.st=.8;X.menang();nada(620+Math.min(8,g.kb)*60,.16,'triangle',.24,180);tulis(x,y-66,(cp===5?'Cepet! ':'')+'+'+n,'#8ff0a0');bintang(x,y,12);me.muka('happy',.9,{arm:1});me.jump(300);if(g.kb%5===0){besar(g.kb+' beruntun!');X.naik()}return}
  g.kb=0;g.sl++;g.t+=2;X.kalah();me.muka('wow',.9);const nm=k.N?k.N.n:k.id?SMN[k.id]:'';tulis(clamp(x,M.cx-M.r*.5,M.cx+M.r*.5),y-60,nm?`Itu ${nm}`:'Itu laut','#ff8fa8');g.pk={lo:k.lo,la:k.la,N:k.N,t:.4,ok:0};
  // dua kali salah: ditunjukkan letaknya, lalu ganti yang lain
  if(g.sl>=2){g.sl=0;g.st=2;const[lo,la]=g.tj.p;g.tr=lo;g.pk={lo,la,N:g.tj.N,t:-.7,ok:1,n:g.tj.n}}},
 tombol(k){const s={ArrowLeft:-1,ArrowRight:1}[k];if(s){g.st1=1;g.v=clamp(g.v-s*70,-300,300);return 1}},
 angka:()=>g.sk,nilai:()=>[g.sk/3,g.n?`${g.n} tempat ketemu. Kampung kita tetap nggak ada di peta.`:'Dunia ternyata luas, ya.'],
 // dinding, meja, dan kaki bola dunianya tidak berubah: dilukis sekali, lalu ditempel
 diam(c,M){const{L_,lb,r,cx,cy,ym}=M,s0=r/170;for(let x=Math.floor(cam.x/56)*56;x<cam.x+VW+56;x+=56)F(c,rr(x,L_.y0-20,28,VH+40,0),'#ffd68a');F(c,rr(cam.x-20,ym-r*.34,VW+40,VH),'#e8b56a');F(c,rr(cam.x-20,ym-r*.38,VW+40,r*.06),'#fff1cf');
  F(c,rr(cam.x-20,ym,VW+40,VH),'#b5723f');F(c,rr(cam.x-20,ym,VW+40,10),'#d9945a');for(let i=0;i<9;i++)L(c,P(`M${cam.x+(i*173)%VW|0},${ym+26+(i*37)%Math.max(30,L_.yb-ym)|0}h${60+i%3*40}`),'rgba(90,46,20,.22)',3);
  const ky=ym+r*.2;
  {c.save();c.translate(cx+r*(lb?1.75:.94),ky+r*.24);c.scale(s0*.9,s0*.9);F(c,el(4,2,62,9),'rgba(60,26,20,.25)');[['#e2577a',104,24],['#3f8fd8',92,20],['#4c9a5b',98,22]].reduce((y,[k,w,h])=>{S(c,rr(-w/2,y-h,w,h,4),k,4);F(c,rr(-w/2+8,y-h+6,w-22,h-12,2),'#fff8ee');return y-h},0);c.translate(-6,-66);for(const[x,q,k]of[[-10,-.16,'#ffc84a'],[2,.04,'#8fd07e'],[13,.2,'#ff8fa8']]){c.save();c.translate(x,-34);c.rotate(q);S(c,rr(-4.4,-36,9,44,2),k,3);S(c,P('M-4.4,-36L0,-48L4.4,-36Z'),'#ffe6c4',2);c.restore()}S(c,rr(-22,-40,44,42,5),'#7f61c4',5);c.restore()}
  // kaki kayu bubut
  F(c,el(cx+6,ky+r*.1,r*.64,r*.09),'rgba(60,26,20,.3)');S(c,P(`M${cx-r*.52},${ky+r*.08}Q${cx-r*.5},${ky-r*.04} ${cx-r*.26},${ky-r*.06}H${cx+r*.26}Q${cx+r*.5},${ky-r*.04} ${cx+r*.52},${ky+r*.08}Q${cx},${ky+r*.15} ${cx-r*.52},${ky+r*.08}Z`),'#8a4a28',6);S(c,rr(cx-r*.22,ky-r*.12,r*.44,r*.08,r*.03),'#a85f34',4);S(c,P(`M${cx-r*.06},${ky-r*.1}Q${cx-r*.17},${ky-r*.24} ${cx-r*.055},${ky-r*.54}H${cx+r*.055}Q${cx+r*.17},${ky-r*.22} ${cx+r*.06},${ky-r*.1}Z`),'#a85f34',5);
  // busur logam dari kutub ke kutub, ikut miring, ada angka derajatnya
  const a0=-PI/2+MRG,q=(R_,a)=>`${(cx+Math.cos(a)*R_).toFixed(1)},${(cy+Math.sin(a)*R_).toFixed(1)}`,bs=R_=>P(`M${q(R_,a0)}A${R_},${R_} 0 0 1 ${q(R_,a0+PI)}`);L(c,bs(r*1.115),'#4b2136',r*.105+5);L(c,bs(r*1.115),'#c98f2a',r*.105);L(c,bs(r*1.148),'#ffd977',r*.03);for(let i=1;i<18;i++){const a=a0+i*PI/18,b=i%3?1.1:1.13;L(c,P(`M${q(r*1.075,a)}L${q(r*b,a)}`),'#7a5310',i%3?1.8:2.8)}},
 draw(c,dt){const M=this.uk(),{L_,lb,r,cx,cy,ym}=M;
  {const k=[cv.width,cv.height,VW|0,VH|0,cam.x|0,DPR].join();if(!BLA||BLA.k!==k){const v=BLA&&BLA.v||document.createElement('canvas');v.width=cv.width;v.height=cv.height;const q=v.getContext('2d');q.setTransform(c.getTransform());this.diam(q,M);BLA={v,k}}c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(BLA.v,0,0);c.restore()}
  // bolanya
  const n=Math.min(1024,Math.round(r*2*SC*DPR));let B=this.B;if(!B||abs(B.n-n)>2||B.mati()){if(B&&!B.mati())B.buang();B=this.B=!this.cpu&&bolaGL(n,PTB_)||bolaCPU(Math.min(560,n),PTB_)}
  F(c,el(cx,cy,r,r),'#63bfe9');B.lukis(g.b);c.drawImage(B.v,cx-r,cy-r,r*2,r*2);
  const bl=el(cx,cy,r,r);c.save();c.clip(bl);
  if(g.pk&&g.pk.N&&g.pk.t>=0){const p=sorotN(g.pk.N,cx,cy,r,g.b);c.globalAlpha=clamp((1.5-g.pk.t)*3,0,1);if(g.pk.ok)F(c,p,'#ffe14d');L(c,p,g.pk.ok?'#fff':'#e5324b',g.pk.ok?4:3);c.globalAlpha=1}
  // terang dan gelapnya bola
  {let q=c.createRadialGradient(cx-r*.34,cy-r*.4,r*.1,cx-r*.1,cy-r*.12,r*1.12);q.addColorStop(0,'rgba(255,255,255,.26)');q.addColorStop(.42,'rgba(255,255,255,0)');q.addColorStop(.74,'rgba(24,30,90,.08)');q.addColorStop(1,'rgba(20,22,84,.46)');F(c,rr(cx-r,cy-r,r*2,r*2,0),q)}c.restore();
  c.save();c.globalAlpha=.55;L(c,P(`M${cx-r*.83|0},${cy-r*.26|0}A${r*.87|0},${r*.87|0} 0 0 1 ${cx-r*.27|0},${cy-r*.83|0}`),'#fff',r*.045);F(c,el(cx-r*.86,cy-r*.1,r*.024),'#fff');c.restore();L(c,bl,'#4b2136',5);
  // pasak di kedua kutub
  for(const s of[1,-1]){c.save();c.translate(cx+SMR*s*r*1.06,cy-CMR*s*r*1.06);c.rotate(MRG);S(c,rr(-r*.032,-r*.07,r*.064,r*.14,3),'#c98f2a',3);S(c,el(0,-s*r*.07,r*.06),'#ffd23f',4);c.restore()}
  // jarum penanda
  if(g.pk&&g.pk.t>=0){const[x,y,z]=titikB(g.pk.lo,g.pk.la,g.b);if(z>.03){const u=Math.min(1,g.pk.t*6),X_=cx+x*r,Y=cy-y*r-(1-u)*50;if(g.pk.ok){S(c,P(`M${X_|0},${Y|0}C${X_-24|0},${Y-32|0} ${X_-18|0},${Y-58|0} ${X_|0},${Y-58|0}C${X_+18|0},${Y-58|0} ${X_+24|0},${Y-32|0} ${X_|0},${Y|0}Z`),'#e5324b',4.5);F(c,el(X_,Y-38,7),'#fff');if(g.tr!=null)tgn(c,g.pk.n,clamp(X_,cx-r*.5,cx+r*.5),Y-74,30,'#ffe27a')}}}
  // sudah lama belum ketemu: panah ke arah putarannya, lalu lingkaran di sekitarnya
  if(g.on&&!g.st&&g.tj&&g.wk>(g.lv<2?6:9)){const[lo,la]=g.tj.p,d=((lo-g.b+540)%360)-180,[x,y,z]=titikB(lo,la,g.b);c.globalAlpha=.75+.25*sin(T*7);if(abs(d)>38||z<.35){const s=d>0?1:-1,X_=cx+s*(r*.72+sin(T*7)*6);c.save();c.translate(X_,cy);c.scale(-s,1);S(c,P('M-30,-13H4V-30L36,0L4,30V13H-30Z'),'#ffd23f',5);c.restore()}else if(g.wk>(g.lv<2?10:14))L(c,el(cx+x*r,cy-y*r,r*.2+sin(T*7)*4),'#fff',5);c.globalAlpha=1}
  // piaraan
  me.x=M.px;me.y=M.py;me.s=M.ps;me.dir=1;me.sx=undefined;if(g.it>0)me.arm=1;else if(!g.st)me.arm=.12;drawPet(c,me);
  // kartu yang dicari, dengan bentuk negaranya
  if(!g.tj)return;const w=lb?Math.min(330,cx-r*1.3-cam.x-20):Math.min(L_.w*.9,400),x=lb?Math.max(cam.x+14,cx-r*1.4-w):L_.cx-w/2,y=L_.yt+16,k=1+(g.kt||0)*.12;c.save();c.translate(x+w/2,y+44);c.scale(k,k);c.translate(-x-w/2,-y-44);kotK(c,x,y,w,88,'#fffdf6',22,6);F(c,rr(x+9,y+9,84,70,16),'#cdeefb');if(g.tj.N&&!g.tj.sus)bentukN(c,g.tj.N,x+51,y+44,54);else if(g.tj.s){for(const q of[-14,2,18])L(c,P(`M${x+25},${y+44+q}q6.5,-9 13,0t13,0t13,0t13,0`),'#2f86c4',5)}else tgn(c,'?',x+51,y+57,40,'#fff');tgP(c,'Cari',x+102+(w-114)/2,y+30,90,17,'#8a5f70');tgP(c,g.tj.n,x+102+(w-114)/2,y+65,w-122,31,'#c4532f');c.restore()}});
{const f=ADEGAN.hobi.keluar;ADEGAN.hobi.keluar=function(){const M=HBG.globe;if(M.B){M.B.buang();M.B=null;PTB_=null;BLA=null}return f.apply(this,arguments)}}
// ---------- bola dunia pajangan di rumah: peta yang sama, versi kecil ----------
Object.assign(ITEM.globe,{g:c=>{S(c,el(0,-4,22,6),'#8a5430',3);S(c,rr(-4,-20,8,16,2),'#8a5430',2);const q=a=>`${(2+Math.cos(a)*32).toFixed(1)},${(-48+Math.sin(a)*32).toFixed(1)}`,a0=-PI/2+MRG;L(c,P(`M${q(a0)}A32,32 0 0 1 ${q(a0+PI)}`),'#4b2136',8);L(c,P(`M${q(a0)}A32,32 0 0 1 ${q(a0+PI)}`),'#d9a02f',4.5)},live:(c,t,it)=>{c.drawImage(GLBK(((it&&it.pt||0)*57+t*14)%360),2-29,-48-29,58,58)}});
const GLBC=new Map();let GLBM=null;function GLBK(b){const k=(Math.round(b/8)*8%360+360)%360;let v=GLBC.get(k);if(!v){if(!GLBM)GLBM=bolaCPU(156,petaDatar(512));v=document.createElement('canvas');v.width=v.height=150;const c=v.getContext('2d'),r=27;c.scale(150/58,150/58);c.translate(29,29);GLBM.lukis(k+110);c.save();c.clip(el(0,0,r));c.drawImage(GLBM.v,-r,-r,r*2,r*2);const q=c.createRadialGradient(-9,-11,4,-3,-3,30);q.addColorStop(0,'rgba(255,255,255,.35)');q.addColorStop(.5,'rgba(255,255,255,0)');q.addColorStop(1,'rgba(20,22,84,.4)');F(c,rr(-r,-r,r*2,r*2,0),q);c.restore();L(c,el(0,0,r),'#4b2136',2.4);GLBC.set(k,v)}return v}
