// ===================================================================
// PELAJARAN: berhitung, bahasa Inggris, angklung, Nusantara, sambung pipa, dan ujian. Bank soalnya di 6c-bank.js.
// Satu adegan 'kelas'. Tiap soal: {tp jenis, t teks papan, g gambar papan, J jawaban, b nomor yang benar}
// ===================================================================
// ---------- alat gambar bersama untuk mini game kerja & sekolah ----------
const tgn=(c,t,x,y,z=30,k='#fff8ee',o={})=>{c.font=o.f?`${o.f} ${z}px Fredoka,sans-serif`:`400 ${z}px "Cherry Bomb One",sans-serif`;c.textAlign=o.al||'center';if(o.tb!==0){c.lineJoin='round';c.lineWidth=o.tb||z*.3;c.strokeStyle=o.ks||'#4b2136';c.strokeText(t,x,y)}c.fillStyle=k;c.fillText(t,x,y)};
const barisT=(c,t,w,z)=>{c.font=`400 ${z}px "Cherry Bomb One",sans-serif`;const L_=[];let l='';for(const a of String(t).split(' ')){if(l&&c.measureText(l+' '+a).width>w){L_.push(l);l=a}else l=l?l+' '+a:a}L_.push(l);return L_};
// ukuran layar dalam satuan dunia: y0 atas, yt di bawah tombol kembali, w lebar aman, lb layar melebar
const LYR=(mx=640)=>{const y0=H-VH,w=Math.min(VW-22,mx),cx=cam.x+VW/2;return{y0,yt:y0+(66+SAT)/SC,yb:H-(12+SAB)/SC,w,cx,x0:cx-w/2,x1:cx+w/2,lb:VW>VH*1.15}};
// tombol empuk di kanvas, bentuknya sama dengan tombol di menu
function tbK(c,b){const p=b.p>0?6:0,k=b.k||'#fff8ee',a=b.a||'#ffc7d2',d=b.d||'#ff8fa8',r=b.r||22;c.save();if(b.off)c.globalAlpha=.45;F(c,rr(b.x,b.y+12,b.w,b.h,r),d);F(c,rr(b.x,b.y+6,b.w,b.h,r),a);F(c,rr(b.x,b.y+p,b.w,b.h,r),k);const cx=b.x+b.w/2,cy=b.y+p+b.h/2;
  if(b.ic){const z=b.iz||Math.min(b.h*(b.t?.58:.84),b.w*.8);c.save();c.translate(cx,b.t?b.y+p+z*.5+6:cy);ikon(c,b.ic,z);c.restore();if(b.t)tgn(c,b.t,cx,b.y+p+b.h-11,b.z||20,b.kt||'#4b2136',{tb:0})}else if(b.t){const z=b.z||30,L_=barisT(c,b.t,b.w-20,z);L_.forEach((l,i)=>tgn(c,l,cx,cy+z*.36+(i-(L_.length-1)/2)*z*1.12,z,b.kt||'#4b2136',{tb:0}))}c.restore()}
// letak tombol dihitung ulang tiap layar atau kameranya berubah
const cekTata=A_=>{const k=[VW|0,H|0,cam.x|0].join();if(g&&g.ky!==k){g.ky=k;A_.tata()}};
const kenaT=(L_,x,y,m=6)=>L_.find(b=>!b.off&&x>b.x-m&&x<b.x+b.w+m&&y>b.y-m&&y<b.y+b.h+12+m);
// bilah waktu di kanan tombol kembali
function bilahW(c,v,kn='',k){const L_=LYR(),x=cam.x+(138)/SC,w=cam.x+VW-16/SC-x-(kn?92/SC:0),y=L_.y0+(23+SAT)/SC,h=24/SC;S(c,rr(x-5/SC,y-5/SC,w+10/SC,h+10/SC,17/SC),'#fff8ee',3);F(c,rr(x,y,w,h,12/SC),'#f3dbe0');v=clamp(v,0,1);if(v>.02)F(c,rr(x,y,Math.max(h,w*v),h,12/SC),k||(v<.25?'#e5324b':v<.5?'#ffbf2e':'#4c9a5b'));
  if(kn){S(c,rr(x+w+12/SC,y-9/SC,78/SC,42/SC,14/SC),'#fff8ee',3);tgn(c,kn,x+w+51/SC,y+19/SC,20/SC,'#4b2136',{tb:0})}}
const nyawaK=(c,n,kr,m=3,ya=0)=>{const L_=LYR(),z=30/SC;for(let i=0;i<m;i++){c.globalAlpha=i<n?1:.3;c.save();c.translate(kr?cam.x+(kr+i*32)/SC:cam.x+VW-(26+i*32)/SC,ya||L_.y0+(80+SAT)/SC);ikon(c,'ui:senang',z);c.restore()}c.globalAlpha=1};
const petunjukK=(c,T_,y)=>{const x=cam.x+VW/2,z=Math.min(26,21/SC);T_.forEach((t,i)=>tgn(c,t,x,y+i*z*1.3,z,'#fff8ee',{f:800,tb:z*.32}))};
// ---------- bank soal ----------
const ac=(a,b)=>a+Math.floor(R()*(b-a+1)),kocok=L_=>{const A_=[...L_];for(let i=A_.length-1;i>0;i--){const j=ac(0,i);[A_[i],A_[j]]=[A_[j],A_[i]]}return A_};
const pilihJ=(b,L_,n=4)=>{const o=[b];for(const x of L_)if(o.length<n&&!o.some(y=>y===x))o.push(x);const J=kocok(o);return[J,J.indexOf(b)]};
function barisI(c,k,x,y){const n=x+y,z=Math.min(54,430/(n+1.2)),w=(n+.9)*z;let u=-w/2+z/2;for(let i=0;i<n;i++){if(i===x){tgn(c,'+',u+z*.1,12,z*.8,'#ffe08a',{tb:0});u+=z*.9}c.save();c.translate(u,0);ikon(c,k,z*.95);c.restore();u+=z}}
// ---------- adegan ----------
const PUJIG=['Pintar!','Betul!','Nah, itu dia!','Bagus sekali!','Tepat!'],TEGUR=['Hampir!','Coba lagi yang berikutnya.','Belum tepat.','Pelan-pelan saja.'];
const NADA5=[523,587,659,784,880],WANG=['#ffc84a','#8fd07e','#7fc4e8','#ff9fb4','#b39ae8'];
ADEGAN.kelas={hty:()=>VW>VH?.47:.33,w:1000,fokus:()=>500,balik:()=>pergi('desa','sekolah'),
 masuk(o){const q=S_.skl,j=clamp(q.j||q.l,1,4);siapkan({x:350,y:640,s:.86,dir:1});$('#back span').textContent='Sekolah';const wr=JJG[j].wr;me.wear={...S_.wear,body:wr[0],...(j===1?{head:'topisd'}:{})};const uj=o&&o.mp==='ujian',mp=o&&MP[o.mp]?o.mp:'hitung';
  g={on:0,mp:uj?'ujian':mp,uj,j,nyata:!!q.j,no:0,N:uj?10:mp==='angklung'||mp==='pipa'?5:8,pl:uj?daftarU(j):0,bn:0,sl:0,q:null,t:1,T:1,fb:0,pk:[],TB:[],gg:0};this.gr=npc('guru',{x:640,y:640,s:.92});this.gr.dir=-1;this.gr.talk(uj?'Ujian dimulai. Jangan nyontek ayam.':pick(['Duduk yang manis, ya.','Buka bukunya. Bukan dimakan.','Hari ini kita belajar '+MP[mp].n.toLowerCase()+'.']),2.4);hitung()},
 keluar(){g=null;mode=null;me.s=1;me.wear=S_.wear},
 soal(){const j=g.j,u=g.uj?1:0,mp=u?g.pl[g.no]:g.mp;if(mp==='angklung'){let U,n=0;do U=Array.from({length:2+g.no+(j>1)+(j>3)},()=>ac(0,j===1?3:4));while(++n<30&&(g.pk.some(k=>k.startsWith(U.slice(0,2).join('')))||U.some((a,i)=>i>1&&a===U[i-1]&&a===U[i-2])));g.pk.push(U.join(''));g.q={tp:'angklung',U,st:'dengar',i:0,tm:.7,kl:-1,gy:[0,0,0,0,0]}}
  else g.q=mp==='hitung'?soalHitung(j,u,g.no):mp==='eja'?soalEja(j,u):mp==='nusantara'?soalNus(j,u):soalPipa(j,u,g.no);
  const q=g.q;g.T=mp==='angklung'?6+q.U.length*1.5:mp==='hitung'?[[0,12,14,16,18],[0,17,21,24,28]][u][j]:mp==='eja'?[[0,16,19,23,27],[0,18,22,27,33]][u][j]:mp==='nusantara'?(u?11:13):14+q.w*q.h*(u?2.5:2.2);g.t=g.T;g.dt=0;this.tata()},
 // letak jawaban, menyesuaikan layar tegak atau melebar
 tata(){const q=g.q,L_=LYR(q.tp==='pilih'?640:660),lb=L_.lb,yb=L_.yb-20;if(q.tp==='pilih'){const n=q.J.length,kl=lb?n:2,br=Math.ceil(n/kl),gp=14,w=((lb?Math.min(VW-40,1000):L_.w)-gp*(kl-1))/kl,h=lb?96:q.J[0].ic?108:92,tw=w*kl+gp*(kl-1);g.TB=q.J.map((a,i)=>({x:L_.cx-tw/2+(i%kl)*(w+gp),y:yb-(br-(i/kl|0))*(h+22)+8,w,h,t:a.t,ic:a.ic,z:a.t&&a.t.length>13?23:a.t&&a.t.length>7?27:38,i}))}
  else if(q.tp==='eja'){const n=q.U.length,kl=lb?n:n<=4?n:Math.min(6,Math.ceil(n/2)),br=Math.ceil(n/kl),gp=9,w=Math.min(118,((lb?Math.min(VW-40,1080):L_.w)-gp*(kl-1))/kl),h=Math.min(84,Math.max(66,w));g.TB=q.U.map((a,i)=>{const r=i/kl|0,m=r===br-1?n-r*kl:kl,tw=w*m+gp*(m-1);return{x:L_.cx-tw/2+(i%kl)*(w+gp),y:yb-(br-r)*(h+22)+8,w,h,t:a.t,z:a.t.length>3?26:a.t.length>1?31:38,i,k:['#fff3cf','#e2f1ff','#e4f5dc','#ffe6ec'][i%4]}})}
  else if(q.tp==='pipa')g.TB=[];
  else{const n=g.j===1?4:5,gp=8,w=(L_.w-gp*(n-1))/n;g.TB=Array.from({length:n},(_,i)=>({x:L_.x0+i*(w+gp),y:yb-196,w,h:176,i,ak:1}))}},
 papan(){const L_=LYR(),q=g&&g.q,pi=q&&q.tp==='pipa',bw=L_.lb?pi?Math.min(VW-400,860):Math.min(VW*.5,800):Math.min(L_.w-14,pi?610:560),by=L_.yt+22,mx=pi?L_.lb?L_.yb-by-22:Math.min(L_.yb-by-236,760):L_.lb?clamp(L_.yb-180-by,232,370):290,o={L_,bw,by,bh:mx,bx:L_.cx-bw/2,cx:L_.cx};
  if(pi){o.z=Math.min((bw-26)/(q.w+1.86),(mx-28)/q.h,128);const s=mx-o.z*q.h;o.jd=s>96?52:0;o.bh=Math.min(mx,o.z*q.h+44+o.jd);o.by+=(mx-o.bh)*(L_.lb?.3:.36)}return o},
 pipa(){const P_=this.papan(),q=g.q,z=P_.z;return{z,jd:P_.jd,x:P_.cx-z*q.w/2,y:P_.by+P_.jd+(P_.bh-P_.jd-z*q.h)/2}},
 jawab(ok,b){if(g.fb)return;g.fb={ok,t:ok?.75:1.35,i:b};const G_=this.gr;if(ok){g.bn++;X.menang();me.jump(380);me.muka('happy',1,{arm:1});G_.muka('happy',1);if(R()<.6)G_.talk(pick(PUJIG),1.2);bintang(me.x,me.y-140,10)}else{g.sl++;X.kalah();me.muka(sifat()>2?'marah':'open',1.2,{m:'sad'});G_.talk(g.t<=0?'Waktunya habis.':pick(TEGUR),1.4)}const q=g.q;if(q.tp==='eja'){g.fb.t=ok?1.15:2;sebutE(q.kata.join(''))}else if(q.tp==='pipa'){g.fb.t=ok?1.3:1.9;if(!ok){for(const u of q.U)if(u.jl)u.r=u.r0+Math.ceil((u.r-u.r0)/4)*4;alirP(q)}}},
 lanjut(){g.fb=0;g.no++;g.q=null;if(g.no>=g.N||g.uj&&g.sl>2)this.selesai()},
 selesai(){g.on=0;g.fin=1;const q=S_.skl,k=g.mp,b=g.bn,N=g.N;naik('perut',-4);tenaga(0);
  if(g.uj){const ok=b>=8;const j=g.j;if(ok){const J=lulusS();const sr=seru(22);X.naik();for(let i=0;i<60;i++)par({x:cam.x+rnd(0,VW),y:H-VH-rnd(0,300),vx:rnd(-40,40),vy:rnd(120,260),g:40,l:rnd(2.4,4),k:'remah',c:pick(KONFETI),r:rnd(8,15)});if(j===4)me.wear={...me.wear,head:'toga'};me.muka('happy',9,{arm:1});this.gr.muka('happy',9,{arm:1});this.gr.talk(j===4?'Saya terharu. Kacamata saya burem.':'Lulus! Ibu bangga!',4);
    jeda(2.6).then(()=>{if(sceneName!=='kelas')return;tutup.f=()=>pergi('desa','sekolah');lembar(`Lulus ${J.s==='Kuliah'?'kuliah':J.s}!`,null,()=>{const e=S_.nunggu.findIndex(e=>e.t.startsWith('Lulus '));return`<div class="hasil">${ic('it:'+J.it)}<strong>${b} dari 10 benar</strong><p>${['','Sekarang kamu bisa jadi kasir di toko Mang Udin.','Dapur Mbak Sri nungguin kamu.','Motor kurirnya sudah dipanasin.','Bang Jamin punya meja kosong di koperasi.'][j]} Ijazahnya bisa dipajang di rumah.</p>${barSeru(sr)}<div class="aksi">${e>=0?`<button class="kue utama" data-a="klaim|ng|${e}">Ambil ijazah dan ${J.k} koin</button>`:'<button class="kue utama" data-a="tutup">Pulang dengan bangga</button>'}</div></div>`})})}
   else{q.u=S_.hg;const sr=seru(3);simpan();emit('belajar');jeda(1).then(()=>{if(sceneName!=='kelas')return;tutup.f=()=>{pergi('desa','sekolah')};lembar('Belum lulus',null,()=>`<div class="hasil">${ic('ui:ujian')}<strong>${b} benar</strong><p>Boleh salah dua kali, kamu salah tiga. Bu Tutik bilang besok boleh coba lagi.</p>${barSeru(sr)}<div class="aksi"><button class="kue utama" data-a="tutup">Oke, Bu</button></div></div>`)})}return}
  const n=k==='angklung'?(b>=5?3:b>=3?2:b>=2?1:0):b>=7?3:b>=5?2:b>=3?1:0,br=g.nyata&&q.h[k]!==S_.hg&&n>0;tambahH('kelas');if(br){q.m[k]=(q.m[k]||0)+n;q.h[k]=S_.hg}const sr=seru(4+n*2);betah(1);xp(br?4+n*3:2);emit('belajar');simpan();const J=JJG[q.j];(n?X.naik:X.kalah)();
  jeda(.9).then(()=>{if(sceneName!=='kelas')return;tutup.f=()=>pergi('desa','sekolah');lembar(MP[k].n+' selesai',null,()=>`<div class="hasil">${ic('ui:'+k)}${bintangT(n)}<strong>${b} dari ${N} benar</strong><p>${n===3?'Bu Tutik nempel stiker di jidatnya.':n===2?'Lumayan! Tinggal dikit lagi sempurna.':n?'Lulus tipis. Yang penting lulus.':'Belum dapat bintang. Coba lagi, yuk.'}${br&&J?siapUjian()?' Bintangnya cukup, sekarang bisa ikut ujian!':` Sekarang ${bintangS()} dari ${J.bt} bintang.`:g.nyata&&n?' Bintang hari ini sudah diambil, jadi ini hitungannya latihan.':''}</p>${barSeru(sr)}<div class="aksi"><button class="kue" data-a="tutup">Kampung</button><button class="kue utama" data-a="kelasb">Pelajaran lain</button></div></div>`)})},
 step(dt){if(!g)return;this.gr.step(dt);for(const b of g.TB)b.p=Math.max(0,(b.p||0)-dt);if(g.on&&!g.q&&!g.fin)this.soal();const q=g.q;if(!q)return;if(!g.fb){const k=[VW|0,H|0,cam.x|0].join();if(g.ky!==k){const o=g.TB;g.ky=k;this.tata();g.TB.forEach((b,i)=>o[i]&&(b.off=o[i].off))}}
  if(q.tp==='pipa')for(const u of q.U){u.a=lerp(u.a,u.r,1-Math.pow(.00002,dt));if(u.r-u.a<.01)u.a=u.r}
  if(g.fb){g.fb.t-=dt;if(g.fb.t<=0)this.lanjut();return}
  if(q.tp==='angklung'){q.gy=q.gy.map(a=>Math.max(0,a-dt));if(q.st==='dengar'){q.tm-=dt;if(q.tm<=0){if(q.i>=q.U.length){q.st='tiru';q.i=0;q.kl=-1}else{q.kl=q.U[q.i];this.bunyi(q.kl);q.i++;q.tm=Math.max(.4,.68-g.no*.05)}}return}}
  g.t-=dt;if(g.t<=0){this.jawab(0,-1)}else if(g.t<3&&Math.ceil(g.t)!==g.dt){g.dt=Math.ceil(g.t);nada(880,.05,'square',.06)}},
 bunyi(i){g.q.gy[i]=.42;for(const a of[0,.05,.1,.15])nada(NADA5[i]*(a?1.003:1),.3,'triangle',.17,0,a);desis(.06,.08,2600)},
 down(x,y){if(!g||!g.on||!g.q||g.fb)return 1;const q=g.q;if(q.tp==='pipa'){const o=this.pipa(),i=Math.floor((x-o.x)/o.z),k=Math.floor((y-o.y)/o.z);if(i<0||k<0||i>=q.w||k>=q.h){if(me.kena(x,y)){me.jump();X.lompat()}return 1}const u=q.U[k*q.w+i],n0=q.U.filter(u=>u.air).length;u.r++;nada(300+R()*40,.07,'square',.09,60);desis(.05,.12,1800);const ok=alirP(q),n1=q.U.filter(u=>u.air).length;if(n1>n0)nada(520+Math.min(12,n1)*45,.13,'sine',.22,180);if(ok)this.jawab(1);return 1}
  const b=kenaT(g.TB,x,y);if(!b){if(me.kena(x,y)){me.jump();X.lompat()}if(q.tp==='eja'&&q.isi.length&&y<g.TB[0].y){const i=q.isi.pop();g.TB[i].off=0;X.klik()}return 1}b.p=.14;
  if(q.tp==='pilih')this.jawab(b.i===q.b,b.i);
  else if(q.tp==='eja'){q.isi.push(b.i);b.off=1;nada(420+q.isi.length*60,.08,'triangle',.25,90);if(q.isi.length>=q.kata.length)this.jawab(q.isi.map(i=>q.U[i].t).join('')===q.kata.join(''))}
  else if(q.st==='tiru'){this.bunyi(b.i);if(b.i!==q.U[q.i])this.jawab(0,b.i);else if(++q.i>=q.U.length)this.jawab(1)}return 1},
 tombol(k){const n='1234567890'.indexOf(k);if(n<0||!g||!g.TB[n])return;const b=g.TB[n];this.down(b.x+b.w/2,b.y+b.h/2);return 1},
 latar(c){F(c,rr(-400,-200,1800,1200),'#ffe9c4');for(let i=0;i<23;i++)F(c,rr(-400+i*80,-200,40,860),'rgba(255,255,255,.28)');S(c,rr(-420,560,1840,90,0),'#d99a6a',6);F(c,rr(-400,646,1800,360),'#c98a5c');for(let i=0;i<14;i++)L(c,P(`M${-400+i*140},650l${(i-6.5)*22},260`),'rgba(90,40,20,.22)',4);for(const y of[700,780])L(c,P(`M-400,${y}H1400`),'rgba(90,40,20,.16)',3);
  for(const[x,k,t]of[[-190,'#7fc4e8','A B C'],[-40,'#a9d99c','1 2 3'],[1010,'#ff9fb4','DO RE MI'],[1160,'#ffc84a','RAJIN']]){S(c,rr(x-58,190,116,150,4),'#fffdf6',5);F(c,rr(x-46,204,92,86,3),k);tgn(c,t,x,322,20,'#4b2136',{tb:0})}},
 draw(c,dt){const L_=LYR();F(c,rr(cam.x-10,L_.y0-10,VW+20,VH+20),'#ffe9c4');c.drawImage(lapis_('kelas',1800,1100,c=>{c.translate(400,200);this.latar(c)}),-400,-200,1800,1100);
  const{bw,bx,by,bh}=this.papan(),pi=g&&g.q&&g.q.tp==='pipa';S(c,rr(bx-12,by-12,bw+24,bh+24,8),'#a8683a',6);S(c,rr(bx,by,bw,bh,3),'#3c6b58',5);S(c,rr(bx+bw-120,by+bh+4,84,12,3),'#8a5430',3);F(c,rr(bx+bw-110,by+bh-1,26,8,2),'#fff8ee');
  // guru & murid di antara papan tulis dan jawaban
  const py=L_.lb?L_.yb-(pi?70:150):pi?L_.yb-30:Math.min(650,(g&&g.TB.length?g.TB[0].y:900)-14),dx=L_.lb?bw/2+92:Math.min(150,VW*.31),G_=this.gr;const sk=pi?.84:clamp((py-(by+bh))/232,.44,.86);G_.x=L_.cx+(L_.lb?dx:dx);G_.y=py;G_.s=L_.lb?.86:sk*1.02;me.x=L_.cx-dx;me.y=py;me.s=L_.lb?.86:sk;
  drawPet(c,G_);drawPet(c,me);
  if(!L_.lb)for(const[x,k]of[[me.x,1]]){const w=150*sk*1.16;S(c,rr(x-w/2,py-34*sk,w,14,4),'#d9a860',4);S(c,rr(x-w/2+8,py-22*sk,10,26*sk,2),'#a8683a',2);S(c,rr(x+w/2-18,py-22*sk,10,26*sk,2),'#a8683a',2);S(c,P(`M${x-24},${py-36*sk}l24,-7l24,7l0,5l-24,-6l-24,6Z`),'#fffdf6',2)}
  if(!g)return;const q=g.q,cx=L_.cx,ks={ks:'#2a4d3f'};
  if(!q){tgn(c,g.uj?`Ujian ${JJG[g.j].s}`:MP[g.mp].n,cx,by+bh*.24,44,'#fff8ee',{tb:0});const T_=barisT(c,g.uj?'10 soal, boleh salah 2 kali.':MP[g.mp].t,bw-50,25);T_.forEach((t,i)=>tgn(c,t,cx,by+bh*.24+42+i*30,25,'#ffe9a6',{tb:0}))}
  else if(q.tp==='pilih'&&q.L){const z=Math.min(62,bw/8.4),n=q.L.length,y=by+bh*(q.s?.42:.5)+z*.35-(n-1)*z*.62;q.L.forEach((t,i)=>tgn(c,t,cx,y+i*z*1.24,z,'#fff8ee',{tb:0}));if(q.s)tgn(c,q.s,cx,by+bh-26,34,'#ffe08a',{tb:0})}
  else if(q.tp==='pilih'){const ga=q.g||q.gb,z=q.t.length>26?31:q.t.length>16?38:ga?40:66,T_=barisT(c,q.t,bw-44,z);const ty=ga?by+42:by+bh*(q.s?.42:.5)+z*.35-(T_.length-1)*z*.58;T_.forEach((t,i)=>tgn(c,t,cx,ty+i*z*1.16,z,'#fff8ee',{tb:0}));if(q.s)tgn(c,q.s,cx,by+bh-32,34,'#ffe08a',{tb:0});
   if(ga){const h=bh-60;c.save();c.translate(cx,by+50+h/2);if(q.g)q.g(c);else{S(c,rr(-h*.62,-h*.49,h*1.24,h*.98,10),'#d9eef8',4);ikon(c,q.gb,h*.96)}c.restore()}}
  // bahasa Inggris: gambar dan artinya di atas, kotak hurufnya di bawah
  else if(q.tp==='eja'){const n=q.kata.length,gp=n>8?5:8,w=Math.min(84,(bw-34-gp*(n-1))/n),h=Math.min(70,Math.max(48,w)),tw=n*w+gp*(n-1),y=by+bh-h-20,a=by+14,z=y-a-(q.gb?44:14),zh=Math.min(36,w*.82);
   if(q.gb){c.save();c.translate(cx,a+z/2);S(c,rr(-z*.68,-z/2,z*1.36,z,10),'#e9f4fb',4);ikon(c,q.gb,z*.9);c.restore();tgn(c,q.arti,cx,y-12,30,'#ffe9a6',{tb:0})}else{tgn(c,q.arti,cx,a+z/2+4,Math.min(56,(bw-40)/q.arti.length*1.7),'#ffe9a6',{tb:0});tgn(c,'bahasa Inggrisnya?',cx,a+z/2+40,24,'#cfe6da',{tb:0})}
   for(let i=0;i<n;i++){const x=cx-tw/2+i*(w+gp),a=q.isi[i],sl=g.fb&&!g.fb.ok,t=sl?q.kata[i]:a===undefined?'':q.U[a].t,bn=sl&&a!==undefined&&q.U[a].t===q.kata[i];S(c,rr(x,y,w,h,9),!t?'#2f5747':g.fb?g.fb.ok||bn?'#a9e09a':'#ffd98a':'#fff3cf',t?4:2);if(t)tgn(c,t,x+w/2,y+h/2+zh*.36,zh,'#4b2136',{tb:0});else if(!i&&q.pt)tgn(c,q.kata[0],x+w/2,y+h/2+zh*.36,zh,'rgba(255,248,238,.4)',{tb:0})}}
  // sambung pipa
  else if(q.tp==='pipa'){const o=this.pipa(),z=o.z;if(o.jd)tgn(c,q.T.length>1?'Dua rumah harus kebagian air':'Alirkan air ke rumah',cx,by+44,30,'#ffe9a6',{tb:0});F(c,rr(o.x-5,o.y-5,z*q.w+10,z*q.h+10,8),'#2f5747');for(const u of q.U){F(c,rr(o.x+u.x*z+2,o.y+u.y*z+2,z-4,z-4,z*.12),(u.x+u.y)%2?'#4a7f69':'#457663')}
   const ys=o.y+(q.sy+.5)*z,pj=(x,y,on)=>{S(c,rr(x,y-z*.15,z*.2,z*.3,2),on?'#2f93dc':'#a9c3d2',3)};pj(o.x-z*.18,ys,1);c.save();c.translate(o.x-z*.5,ys-z*.06);torenP(c,z*.84,T);c.restore();q.T.forEach((t,i)=>{const y=o.y+(t+.5)*z;pj(o.x+z*q.w-z*.02,y,q.nyala[i]);c.save();c.translate(o.x+z*q.w+z*.52,y-z*.02);rumahP(c,z*.86,q.nyala[i],T);c.restore()});
   for(const u of q.U){c.save();c.translate(o.x+(u.x+.5)*z,o.y+(u.y+.5)*z);ubinP(c,u,z);c.restore()}}
  else{tgn(c,q.st==='dengar'?'Dengarkan…':g.fb?g.fb.ok?'Merdu!':'Fals dikit':'Giliranmu!',cx,by+bh*.4,48,q.st==='dengar'?'#ffe9a6':'#a9e8b8',{tb:0});const n=q.U.length,gp=Math.min(46,(bw-60)/n);for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*gp,on=i<q.i;S(c,el(x,by+bh*.66,gp*.34),on?q.st==='dengar'?'#ffe08a':'#8fe0a0':'#2f5747',on?3:1)}}
  // tombol jawaban
  for(const b of g.TB){if(b.ak){const gy=q&&q.gy?q.gy[b.i]:0;tbK(c,{...b,p:gy>.2?1:b.p,k:gy>0?lt(WANG[b.i],.35):'#fff8ee'});c.save();c.translate(b.x+b.w/2,b.y+b.h/2-14);angklungG(c,WANG[b.i],Math.min(1.02,b.w/108),gy);c.restore();tgn(c,['Do','Re','Mi','Sol','La'][b.i],b.x+b.w/2,b.y+b.h-10,22,'#4b2136',{tb:0});continue}
   let k=b.k;if(g.fb&&q&&q.tp==='pilih')k=b.i===q.b?'#a9e09a':b.i===g.fb.i?'#ffb3bd':'#fff8ee';tbK(c,{...b,k})}
  partikel(c,dt);bilahW(c,q?g.t/g.T:1,`${Math.min(g.no+1,g.N)}/${g.N}`);if(g.uj)nyawaK(c,3-g.sl);
  if(this.gr.say)balon(c,this.gr)}};
AKSI.kelasb=()=>{tutup.f=null;tutup();pergi('desa','sekolah');const t0=Date.now(),i=setInterval(()=>{if(Date.now()-t0>5000)return clearInterval(i);if(sceneName!=='desa'||tirai)return;clearInterval(i);me.stop();bukaSekolah()},60)};
// ikon yang disimpan jadi gambar, untuk yang muncul berkali-kali di mini game
const IKC=new Map();function ikC(c,k,z){let v=IKC.get(k);if(!v){v=document.createElement('canvas');v.width=v.height=150;const q=v.getContext('2d');q.translate(75,75);ikon(q,k,126);if(IKC.size>60)IKC.clear();IKC.set(k,v)}c.drawImage(v,-z*.595,-z*.595,z*1.19,z*1.19)}
