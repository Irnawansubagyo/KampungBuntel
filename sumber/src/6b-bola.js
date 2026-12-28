// ===================================================================
// TIMANG BOLA: mini game yang benar-benar dimainkan
// Geser jari (di mana saja) buat lari, ketuk buat lompat. Jangan sampai bola jatuh.
// ===================================================================
const lebarB=()=>Math.min(VW-22,680);
const JAJAN=[['klepon',5],['pisang',5],['cilok',7],['bakso',10]];
// ---------- papan juara kampung ----------
// Skor warga berubah tiap hari dan ditutup tiap Senin. Yang teratas ikut makin jago kalau rekormu naik.
// Papan pemain online menyusul di tahap polish
const LWB=[['ucup','Dek Ucup','np:ucup',1],['rt','Bu RT','np:rt',.84],['bakso','Mang Bakso','fd:bakso',.7],['sri','Mbak Sri','np:sri',.58],['udin','Mang Udin','ui:toko',.44],['kumis','Pak Kumis','np:kumis',.27]];
const HDB=[60,35,20],hdbN=r=>Math.min(HDB[r],batasL(r+1)*2);
const skorW=(k,m,w,b,d)=>Math.max(3,Math.round(Math.max(55,b*1.1)*m*(.84+.26*acakTetap('bl'+w+k))*(.58+.42*Math.min(1,(d+acakTetap('hr'+w+k))/6))));
function papanBola(P_=S_.pb,d=tgl().hr){const L_=LWB.map(([k,n,i,m])=>({n,i,s:skorW(k,m,P_.k,P_.b,d)}));if(P_.n>0)L_.push({n:S_.nama,i:'ui:aku',s:P_.n,aku:1});return L_.sort((a,b)=>b.s-a.s||(a.aku?-1:1))}
function gantiPapan(){const w=mingguKunci(),p=S_.pb;if(p&&p.k===w)return;if(p&&p.n>0){const r=papanBola(p,6).findIndex(a=>a.aku),h=r<3&&{koin:hdbN(r)};if(h){titip(`Juara ${r+1} papan bola`,{hs:[h]});toast(`Juara ${r+1} papan bola minggu lalu! Hadiahnya nunggu di buku catatan.`,1)}}S_.pb={k:w,b:S_.best.timang||0,n:0};simpan()}
const isiPapan=()=>{gantiPapan();const L_=papanBola(),r=L_.findIndex(a=>a.aku);return`<div class="ppn"><b>Papan juara kampung</b><small>Ditutup ${mingguSisa()===1?'besok':mingguSisa()+' hari lagi'}. Tiga teratas dapat ${hdbN(0)}, ${hdbN(1)}, dan ${hdbN(2)} koin.</small>${L_.map((a,i)=>`<div class="${a.aku?'aku':''}"><i>${i+1}</i>${ic(a.i)}<span>${esc(a.n)}</span><b>${a.s}</b></div>`).join('')}${r<0?`<p>${esc(S_.nama)} belum punya skor minggu ini.</p>`:r===0?'<p>Nomor satu! Dek Ucup lagi latihan diam-diam.</p>':`<p>Kurang ${L_[r-1].s-L_[r].s+1} poin buat nyalip ${esc(L_[r-1].n)}.</p>`}</div>`};
document.head.insertAdjacentHTML('beforeend',`<style>.ppn{background:#fff3cf;border-radius:20px;padding:14px;display:grid;gap:6px;margin-top:6px;text-align:left}.ppn>b{font:400 24px/1.1 "Cherry Bomb One",sans-serif}.ppn small{font-size:13px;font-weight:800;color:var(--soft);margin-bottom:4px}.ppn>div{display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px;padding:5px 12px 5px 8px;font-weight:800}.ppn>div.aku{background:var(--kunyit)}.ppn i{font:400 21px/1 "Cherry Bomb One",sans-serif;width:22px;text-align:center;color:var(--talas)}.ppn .hasil canvas,.ppn canvas{width:38px!important;height:38px!important;flex:none}.ppn span{flex:1}.ppn p{margin:4px 0 0!important}</style>`);
ADEGAN.bola={w:1000,fokus:()=>500,
 masuk(){gantiPapan();siapkan({x:500,y:800,s:.96});g={lw:papanBola().filter(a=>!a.aku).reverse(),on:0,skor:0,kombo:0,top:0,ny:3,B:[],J:[],S:[],tx:500,vx:0,jt:1.5,st:9,db:55,t:0,pus:0};this.bolaBaru(.9);hitung()},
 keluar(){g=null;mode=null;me.s=1;me.rot=0;me.z=0;me.wk=0},
 bolaBaru(j=0,x=500,k=0){g.B.push({x:clamp(x+rnd(-150,150),500-lebarB()/2+50,500+lebarB()/2-50),y:150,vx:rnd(70,150)*(R()<.5?-1:1),vy:0,r:0,j,k})},
 lompat(){if(g&&g.pus<=0&&me.jump(600)){X.lompat();me.z=Math.max(me.z,2)}},
 step(dt){if(!g)return;const a=500-lebarB()/2,z=500+lebarB()/2;g.t+=dt;
  if(g.pus>0){g.pus-=dt;me.eye='dizzy';me.et=.1;g.vx=0}else{const v=clamp((g.tx-me.x)*15,-1050,1050);g.vx=lerp(g.vx,v,1-Math.pow(.00001,dt));me.x=clamp(me.x+g.vx*dt,a+44,z-44)}
  me.wk=Math.min(1,abs(g.vx)/260);me.wl+=dt*abs(g.vx)*.05;if(abs(g.vx)>40)me.dir=g.vx>0?1:-1;if(!g.on||g.fin)return;
  const G0=900+Math.min(560,g.skor*5);
  for(const b of g.B){if(b.j>0){b.j-=dt;b.y=150;continue}b.vy+=G0*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vx*dt*.02;if(b.x<a+34||b.x>z-34){b.x=clamp(b.x,a+34,z-34);b.vx*=-.9;X.tepuk()}if(b.y<H-VH+110){b.y=H-VH+110;b.vy=abs(b.vy)*.4}
   const hy=me.y-me.z-170;if(b.vy>0&&g.pus<=0&&b.y+34>=hy&&b.y<hy+78&&abs(b.x-me.x)<80){const sm=me.vz>60,d=(b.x-me.x)/80;b.y=hy-34;b.vy=-(790+Math.min(150,g.skor*1.2))*(sm?1.14:1);b.vx=clamp(b.vx*.35+d*330+g.vx*.22,-430,430);me.sv+=sm?4.5:3;me.muka('happy',.35);g.kombo++;g.top=Math.max(g.top,g.kombo);const n=(sm?2:1)+(g.kombo/6|0);g.skor+=n;nada(400+Math.min(g.kombo,16)*38,.09,'triangle',.28,120);tulis(b.x,b.y-34,sm?'Sundul! +'+n:'+'+n,sm?'#8fe4ff':'#fff8ee');if(sm)bintang(b.x,b.y,8);
     if(g.kombo===8){emit('bola');bintang(me.x,me.y-180,20);X.menang();besar('Kombo 8!')}else if(g.kombo%10===0){besar('Kombo '+g.kombo+'!');X.naik()}}
   for(const j of g.J)if(!j.h&&Math.hypot(b.x-j.x,b.y-j.y)<66){j.h=1;if(j.n==='hati'){g.ny=Math.min(3,g.ny+1);tulis(j.x,j.y,'Nyawa +1','#ff8fa8');X.naik()}else{const n=j.p+(g.kombo/8|0);g.skor+=n;tulis(j.x,j.y,'+'+n,'#ffe27a');X.krauk()}for(let i=0;i<8;i++)par({x:j.x,y:j.y,vx:rnd(-160,160),vy:rnd(-200,60),g:700,l:.6,k:'remah',c:pick(['#ffedc4','#ff8fa8','#ffd23f']),r:rnd(5,10)})}
   if(b.y>me.y-26){b.mati=1;X.jatuh();debu(b.x,me.y,8,'#8fbf6a');if(!b.k){g.ny--;g.kombo=0;tulis(b.x,me.y-70,g.ny?'Jatuh!':'Habis!','#ff8fa8');me.muka('kencang',.8)}}}
  g.B=g.B.filter(b=>!b.mati);if(!g.B.some(b=>!b.k)){if(g.ny>0)this.bolaBaru(.9,me.x);else return this.habis()}
  g.J=g.J.filter(j=>!j.h&&(j.t+=dt)<8);g.jt-=dt;if(g.jt<0){g.jt=rnd(1.5,2.8);if(g.J.length<3){const h=g.ny<3&&R()<.12,[k,p]=pick(JAJAN);g.J.push({x:rnd(a+60,z-60),y:rnd(Math.max(250,H-VH+230),500),n:h?'hati':k,p,t:0})}}
  // sandal melayang: lompati
  if(g.skor>=20){g.st-=dt;if(g.st<0){g.st=rnd(5,9)-Math.min(3,g.skor/60);const d=R()<.5?1:-1;g.S.push({d,x:d>0?a-60:z+60,y:me.y-44,w:.9,r:0});nada(880,.1,'square',.08);nada(880,.1,'square',.08,0,.16)}}
  for(const s of g.S){if(s.w>0){s.w-=dt;continue}s.x+=s.d*(500+Math.min(260,g.skor*2))*dt;s.r+=dt*13;if(!s.k&&abs(s.x-me.x)<52&&me.z<62){s.k=1;g.pus=.75;g.kombo=0;me.sv+=5;X.jatuh();tulis(me.x,me.y-200,'Kena sandal!','#ff8fa8')}}g.S=g.S.filter(s=>s.x>a-120&&s.x<z+120);
  if(g.skor>=g.db){g.db+=60;this.bolaBaru(.6,500,1);besar('Bola dobel!');X.naik()}},
 habis(){g.fin=1;const s=g.skor,r=S_.best.timang||0,rk=s>r,f=kaliH('l_bola')<2?1:0;tambahH('l_bola');if(rk)S_.best.timang=s;const r0=papanBola().findIndex(a=>a.aku);S_.pb.n=Math.max(S_.pb.n,s);const r1=papanBola().findIndex(a=>a.aku),nk=r1>=0&&(r0<0||r1<r0);betah(1);const n=Math.round(Math.min(8,s/12)*(1+ahli('lomba')*.04)*f);S_.koin+=n;S_.hri.m+=n;ahliX('lomba',Math.min(6,1+s/18|0));const sr=seru(Math.min(22,6+s/4));naik('perut',-3);naik('bersih',-5);xp(Math.min(8,2+s/14|0));emit('main');if(s>=40)emit('timang');simpan();me.muka(rk?'bintang':'open',4,rk?{arm:1}:{m:'sad'});(rk?X.menang:X.kalah)();
  jeda(1.1).then(()=>{if(sceneName!=='bola')return;tutup.f=()=>pergi('home');lembar(nk&&r1<3?`Naik ke peringkat ${r1+1}!`:rk?'Rekor baru!':'Bolanya habis',null,()=>`<div class="hasil">${bt3(s>=90||rk&&s>=45?3:s>=40?2:s>=12?1:0)}${ic('ui:bola')}<strong><b data-hit="${s}">${s}</b> poin</strong><p>Kombo terpanjang ${g?g.top:0}. ${rk?r?'Rekor lama '+r+'.':'Rekor pertama kamu.':'Rekor kamu '+r+'.'}</p><p>${f?`+${n} koin`:'Koinnya cuma buat dua main pertama tiap hari.'}</p>${barSeru(sr)}</div>${isiPapan()}<div class="hasil"><div class="aksi"><button class="kue" data-a="tutup">Rumah</button><button class="kue utama" data-a="lomba|bola">Main lagi<small class="byk">${biaya('bola')}</small></button></div></div>`)})},
 draw(c,dt){lapanganBg(c,1000,640);cipratan(c);const a=500-lebarB()/2,z=500+lebarB()/2;
  for(const x of[a-6,z+6]){S(c,rr(x-9,H-VH-20,18,640+300,6),'#d8b27a',5);for(let y=200;y<800;y+=90)F(c,rr(x-9,y,18,40),'#e5324b')}
  if(g){for(const j of g.J){const u=Math.min(1,j.t*5)*(j.t>7?8-j.t:1);c.save();c.translate(j.x,j.y+sin(T*3+j.x)*8);c.scale(u,u);c.globalAlpha=.35;F(c,el(0,0,48),'#fff6cf');c.globalAlpha=1;ikon(c,j.n==='hati'?'ui:senang':'fd:'+j.n,72);c.restore()}
   for(const b of g.B){const u=clamp((me.y-b.y)/700,0,1);c.globalAlpha=.22*(1-u*.6);F(c,el(b.x,me.y+4,38-u*18,8-u*3),INK);c.globalAlpha=1}}
  drawPet(c,me);
  if(g){for(const s of g.S){if(s.w>0){if(sin(T*20)>0){const x=s.d>0?a+34:z-34;S(c,P(`M${x|0},${s.y-52|0}l26,46h-52Z`),'#ffbf2e',4);c.fillStyle='#4b2136';c.font='400 28px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('!',x,s.y-13)}continue}c.save();c.translate(s.x,s.y);c.rotate(s.r);ikon(c,'tm:sandal',62);c.restore()}
   for(const b of g.B){if(b.j>0&&sin(T*22)<0)continue;c.save();c.translate(b.x,b.y);c.rotate(b.r);if(b.k)c.globalAlpha=.85;UI.bola(c);c.restore()}}
  malam(c,1000,.72,[[a,300,300,'#ffb84a'],[z,300,300,'#ffb84a']]);partikel(c,dt);if(!g)return;
  const y0=H-VH+34+SAT/SC,cx=cam.x+VW/2;c.textAlign='center';c.lineJoin='round';c.strokeStyle='#4b2136';c.lineWidth=11;c.fillStyle='#fff8ee';c.font='400 54px "Cherry Bomb One",sans-serif';c.strokeText(g.skor,cx+40,y0+34);c.fillText(g.skor,cx+40,y0+34);for(let i=0;i<3;i++){c.globalAlpha=i<g.ny?1:.3;c.save();c.translate(cam.x+VW-34-i*40,y0+16);ikon(c,'ui:senang',38);c.restore()}c.globalAlpha=1;
  if(g.kombo>2){c.font='800 24px Fredoka,sans-serif';c.lineWidth=7;c.fillStyle='#ffd23f';c.strokeText('kombo '+g.kombo,cx+40,y0+64);c.fillText('kombo '+g.kombo,cx+40,y0+64)}
  {const L_=g.lw;if(g.on&&!g.fin)while(L_.length&&g.skor>L_[0].s){const a=L_.shift();if(g.skor>5){besar('Nyalip '+a.n+'!','#8ff0a0');X.naik()}}if(g.kombo<3&&g.t>=5.5){c.font='800 21px Fredoka,sans-serif';c.lineWidth=7;c.fillStyle='#ffe9b0';const t=L_.length?`Kejar ${L_[0].n}: ${L_[0].s}`:'Nomor satu di kampung!';c.strokeText(t,cx+40,y0+64);c.fillText(t,cx+40,y0+64)}}
  if(g.t<5.5){c.font='800 25px Fredoka,sans-serif';c.lineWidth=8;c.fillStyle='#fff8ee';for(const[t,y]of[['Geser jari buat lari',856],['Ketuk buat lompat',886]]){c.strokeText(t,500,y);c.fillText(t,500,y)}}},
 down(x,y){if(!g)return 1;this.p={x,tx:g.tx,m:0,t:T};return 1},
 move(x,y){if(!g||!this.p)return;const d=x-this.p.x;if(abs(d)>14)this.p.m=1;if(this.p.m)g.tx=clamp(this.p.tx+d*1.35,500-lebarB()/2+40,500+lebarB()/2-40)},
 up(){if(this.p&&!this.p.m&&g)this.lompat();this.p=null}};
{const tb={};addEventListener('keydown',e=>{if(sceneName!=='bola'||!g||/INPUT|TEXTAREA/.test(e.target.tagName))return;if([' ','ArrowUp','w'].includes(e.key)){e.preventDefault();if(!e.repeat)ADEGAN.bola.lompat()}if(['ArrowLeft','a'].includes(e.key))tb.l=1;if(['ArrowRight','d'].includes(e.key))tb.r=1;g.tx=me.x+((tb.r?1:0)-(tb.l?1:0))*90});
addEventListener('keyup',e=>{if(['ArrowLeft','a'].includes(e.key))tb.l=0;if(['ArrowRight','d'].includes(e.key))tb.r=0;if(sceneName==='bola'&&g&&/Arrow(Left|Right)|^[ad]$/.test(e.key))g.tx=me.x+((tb.r?1:0)-(tb.l?1:0))*90});
cv.addEventListener('pointermove',e=>{if(sceneName==='bola'&&g&&e.pointerType==='mouse'&&!e.buttons)g.tx=clamp(keDunia(e.clientX,e.clientY)[0],500-lebarB()/2+40,500+lebarB()/2-40)})}
