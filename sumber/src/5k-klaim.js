// ===================================================================
// AMBIL HADIAH: hadiah misi nunggu di buku catatan sampai diambil sendiri.
// q.a = hadiahnya sudah diambil, S_.nunggu = hadiah sisa kemarin, minggu lalu, atau bonus level
// ===================================================================
const beresQ=q=>q&&q.c>=q.n&&!q.a;
const XPJ={hr:4,mg:14,ms:30,mb:14,bl:40};
const dataAc=k=>{const id=(/^[a-z]+/.exec(k)||[])[0];return THN.find(a=>a.id===id)||BLNN.find(a=>a.id===id)};
// semua yang bisa diambil sekarang: {id, tab, koin, p bintang, x pengalaman, hs isi hadiah, f tandai sudah}
function klaimL(){if(!S_||!S_.hr)return[];const L_=[],K=S_.kal,tb=(id,tab,o,f)=>L_.push({id,tab,koin:0,p:0,x:0,hs:[],...o,f});
  const misi=(q,j,i)=>beresQ(q)&&tb(j+'|'+i,j==='mb'?'mg':j,{koin:HADIAH[j][0],p:HADIAH[j][1],x:XPJ[j]},()=>{q.a=1});
  S_.nunggu.forEach(e=>tb('ng|'+S_.nunggu.indexOf(e),'hr',e,()=>{S_.nunggu=S_.nunggu.filter(z=>z!==e)}));
  S_.hr.q.forEach((q,i)=>misi(q,'hr',i));if(S_.hr.ok&&!S_.hr.a)tb('hr|k','hr',{p:15,hs:[kotakHr()]},()=>{S_.hr.a=1});
  S_.mg.q.forEach((q,i)=>misi(q,'mg',i));misi(S_.mg.b,'mb',0);if(S_.mg.ok&&!S_.mg.a)tb('mg|k','mg',{p:60,hs:[kotakMg()]},()=>{S_.mg.a=1});
  S_.ms.q.forEach((q,i)=>misi(q,'ms',i));TANGGA.forEach((_,i)=>bisaAmbil(i)&&tb('ms|t'+i,'ms',{hs:[hadiahTangga(i)]},()=>{S_.ms.a|=1<<i}));{const n=lebih();if(n>0)tb('ms|x','ms',{koin:n*25},()=>{S_.ms.x+=n})}
  if(K){K.q.forEach((q,i)=>misi(q,'bl',i));if(K.ok&&!K.a)tb('bl|k','bl',{hs:[petiBl()]},()=>{K.a=1});HADIR.forEach(([x,h],i)=>hariHadir()>=x&&!(K.am>>i&1)&&tb('bl|h'+i,'bl',{hs:[h]},()=>{K.am|=1<<i}));
    for(const k in K.ac){const s=K.ac[k],a=dataAc(k);if(s.ok&&!s.a&&a)tb('ac|'+k,'ac',{p:10*s.q.length,x:30,hs:[a.h]},()=>{s.a=1})}}
  return L_}
// titip hadiah yang belum sempat diambil waktu harinya ganti, jadi tidak ada yang hangus
function titip(t,o){const e={t,koin:0,p:0,x:0,hs:[],...o};if(!e.koin&&!e.p&&!e.hs.length)return;S_.nunggu.push(e);while(S_.nunggu.length>10){const[a,b]=S_.nunggu;S_.nunggu.splice(0,2,{t:'Hadiah lama',koin:a.koin+b.koin,p:a.p+b.p,x:a.x+b.x,hs:a.hs.concat(b.hs).slice(0,20)})}}
function titipMisi(t,j,L_,kotak){const n=L_.filter(beresQ).length;titip(t,{koin:n*HADIAH[j][0],p:n*HADIAH[j][1]+(kotak?kotak.p:0),x:n*XPJ[j],hs:kotak?[kotak.h]:[]})}
function bersihNunggu(v,bl,ada){return(Array.isArray(v)?v:[]).filter(e=>e&&typeof e==='object').slice(0,12).map(e=>({t:String(e.t||'Hadiah').slice(0,40),koin:bl(e.koin,0,0,99999),p:bl(e.p,0,0,9999),x:bl(e.x,0,0,9999),hs:(Array.isArray(e.hs)?e.hs:[]).filter(h=>h&&typeof h==='object').slice(0,20).map(h=>({...(h.koin?{koin:bl(h.koin,0,0,99999)}:{}),...(ada(ITEM,h.it)?{it:h.it}:{}),...(ada(BAJU,h.wr)?{wr:h.wr}:{}),...(ada(FOOD,h.fd)?{fd:h.fd,fn:bl(h.fn,2,1,99)}:{}),...(h.bahan?{bahan:bl(h.bahan,0,0,999)}:{})}))}))}
// ---------- mengambil ----------
const jmlK=k=>k.koin+k.hs.reduce((a,h)=>a+(h.koin||0),0);
let KLB=0;
function cairkan(L_){const k0=S_.koin,p0=S_.ms.p;for(const k of L_){k.f();S_.koin+=k.koin;k.hs.forEach(beri)}S_.hri.m+=Math.max(0,S_.koin-k0);for(const k of L_)if(k.p)poinMusim(k.p);const x=L_.reduce((a,k)=>a+k.x,0);x&&xp(x);hud();simpan();return{k0,k1:S_.koin,p:S_.ms.p-p0}}
const barang=L_=>{const m=new Map(),t=(i,n,q)=>{const o=m.get(i)||{i,n,q:0};o.q+=q;m.set(i,o)};for(const k of L_)for(const h of k.hs){h.it&&t('it:'+h.it,ITEM[h.it].n,1);h.wr&&t('wr:'+h.wr,BAJU[h.wr].n,1);h.fd&&t('fd:'+h.fd,FOOD[h.fd].n,h.fn||2);h.bahan&&WEBB()&&t('ui:kayu','Bahan bangunan',h.bahan)}return[...m.values()]};
const kotakDari=e=>{const r=e&&e.getBoundingClientRect();if(!r||!r.width)return null;const s=$('#isi').getBoundingClientRect(),d=e.closest('#isi');return{x:r.left+r.width/2,y:d?clamp(r.top+r.height/2,s.top+10,s.bottom-10):r.top+r.height/2}};
AKSI.klaim=(...a)=>{if(KLB)return;const id=a.join('|'),k=klaimL().find(k=>k.id===id);if(!k)return lembar.segar();const e=document.querySelector(`#isi [data-a="klaim|${id}"]`),p=kotakDari(e);if(e)e.classList.add('kena');const r=cairkan([k]);hujanKoin([{...k,dr:p}],r);setTimeout(()=>!$('#lapis').hidden&&lembar.segar(),190)};
AKSI.klaimS=()=>{if(KLB)return;const L_=klaimL();if(!L_.length)return;KLB=1;const b=document.querySelector('.ambs button'),pb=kotakDari(b),E_=L_.map(k=>document.querySelector(`#isi [data-a="klaim|${k.id}"]`));b&&b.classList.add('kena');
  const Q=L_.map((k,i)=>({...k,dr:kotakDari(E_[i])||pb})),r=cairkan(L_);hujanKoin(Q,r);const jd=Math.min(110,900/L_.length);E_.forEach((e,i)=>e&&setTimeout(()=>e.classList.add('kena'),i*jd));setTimeout(()=>{KLB=0;if(!$('#lapis').hidden)lembar.segar()},L_.length*jd+260)};
// tombol "Ambil" lama untuk hadiah musim dan stempel, sekarang lewat jalan yang sama
AKSI.ambil=i=>AKSI.klaim('ms','t'+i);AKSI.ambilX=()=>AKSI.klaim('ms','x');AKSI.hadir=i=>AKSI.klaim('bl','h'+i);
// ---------- hujan koin ----------
const GBR={};const gambarK=k=>GBR[k]||(GBR[k]=(()=>{const v=document.createElement('canvas');v.width=v.height=88;const c=v.getContext('2d');c.translate(44,44);ikon(c,k,84);return`url(${v.toDataURL()})`})());
let DMP=null;
// kalau tidak ada jendela yang terbuka, koinnya langsung terbang ke dompet di pojok layar
function dompetH(k0){const e=$('#koin'),d={hud:1,n:k0,p:0,ik:e.querySelector('canvas'),animate:(...a)=>e.animate(...a)};$('#kn').textContent=k0;return d}
document.body.insertAdjacentHTML('beforeend','<div id="hujan" aria-hidden="true"></div>');
function dompet(k0){const w=$('#hujan');
  if(!DMP){DMP=document.createElement('div');DMP.className='dmp';DMP.innerHTML=`<span><i style="background-image:${gambarK('ui:koin')}"></i><b></b></span><span class="btg" hidden><i style="background-image:${gambarK('ui:bintang')}"></i><b></b></span>`;w.append(DMP);DMP.n=k0;DMP.t=k0;DMP.p=0}
  clearTimeout(DMP.h);DMP.classList.remove('pergi');return DMP}
function angkaD(h){if(h&&h.hud){const e=$('#kn');cancelAnimationFrame(e._r);e._r=0;e._v=S_.koin;e.textContent=Math.round(h.n);return}if(!DMP)return;DMP.querySelector('b').textContent=Math.round(DMP.n);const s=DMP.querySelector('.btg');s.hidden=!DMP.p;s.querySelector('b').textContent='+'+Math.round(DMP.p)}
const denyut=(e,s=1.16)=>e.animate([{transform:'scale(1)'},{transform:`scale(${s})`},{transform:'scale(1)'}],{duration:190,easing:'ease-out'});
function hujanKoin(Q,r){const hd=$('#lapis').hidden&&!$('#hud').hidden,d=hd?dompetH(r.k0):dompet(r.k0);angkaD(d);const tk=Q.reduce((a,k)=>a+jmlK(k),0),bk=r.k1-r.k0-tk,B_=barang(Q),akhir=()=>{if(hd){d.n=r.k1;$('#kn').textContent=S_.koin;return}if(DMP!==d)return;d.n=r.k1;angkaD();d.h=setTimeout(()=>{d.classList.add('pergi');setTimeout(()=>{if(DMP===d&&d.classList.contains('pergi')){d.remove();DMP=null}},260)},1500)};
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden){d.p+=r.p;X.koin();akhir();B_.length&&toast('Dapat '+B_.map(b=>(b.q>1?b.q+' ':'')+b.n).join(', '),1);return}
  const w=$('#hujan'),tj=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},[ex,ey]=tj(hd?d.ik:d.querySelector('i')),pusat={x:innerWidth/2,y:innerHeight*.55};if(!hd&&r.p>0)d.querySelector('.btg').hidden=false;const[bx,by]=!hd&&r.p>0?tj(d.querySelector('.btg i')):[ex,ey];
  const maks=Q.length>6?4:Q.length>3?6:10,jd=Math.min(110,900/Q.length);let lama=0,no=0;
  const terbang=(ic,a,t,x,y,f)=>{const e=document.createElement('i');e.className='tbk';e.style.backgroundImage=gambarK(ic);w.append(e);const s=R()*TAU,j=rnd(34,86),mx=a.x+cos(s)*j,my=a.y+sin(s)*j*.7-18,dr=rnd(520,680),pt=rnd(-300,300);lama=Math.max(lama,t+dr);
    const z=(x,y,s,r)=>`translate(${x-19}px,${y-19}px) scale(${s}) rotate(${r}deg)`;e.animate([{transform:z(a.x,a.y,.2,0),opacity:0},{transform:z(mx,my,1.12,pt*.4),opacity:1,offset:.34,easing:'cubic-bezier(.5,-.1,.75,.5)'},{transform:z(x,y,.6,pt),opacity:1}],{duration:dr,delay:t,easing:'cubic-bezier(.1,.8,.3,1)',fill:'backwards'}).onfinish=()=>{e.remove();f()}};
  Q.forEach((k,i)=>{const a=k.dr||pusat,t=i*jd,n=jmlK(k),jk=n?clamp(Math.round(n/5),3,maks):0,js=k.p?clamp(Math.round(k.p/8),2,maks>>1):0;setTimeout(()=>{desis(.07,.2,2400);nada(280+i*26,.09,'triangle',.24,160);navigator.vibrate&&A.sfx&&navigator.vibrate(9)},t);
    for(let c=0;c<jk;c++)terbang('ui:koin',a,t+c*34,ex,ey,()=>{d.n=Math.min(r.k1,d.n+n/jk);angkaD(d);if(no++%2===0){nada(660*Math.pow(2,Math.min(no,24)/16),.09,'sine',.2);denyut(d)}});
    for(let c=0;c<js;c++)terbang('ui:bintang',a,t+60+c*40,bx,by,()=>{d.p+=k.p/js;if(!hd){angkaD();c||denyut(d.querySelector('.btg'),1.2)}})});
  setTimeout(()=>{if(bk>0){d.n=r.k1}akhir();X.koin();denyut(d,1.26);navigator.vibrate&&A.sfx&&navigator.vibrate([12,40,18])},lama+60);
  if(B_.length)pamer(B_,Math.min(420,Q.length*jd))}
// hadiah di luar buku catatan (cerita, sifat, koleksi): langsung diberikan sesudah tombolnya ditekan, efeknya sama
function beriK(h,dr){const k0=S_.koin;beri(h);hujanKoin([{koin:0,p:0,hs:[h],dr:dr||{x:innerWidth/2,y:innerHeight*.86}}],{k0,k1:S_.koin,p:0})}
// barang yang didapat dipamerkan sebentar di tengah layar
function pamer(B_,t){setTimeout(()=>{const p=document.createElement('div');p.className='pmr';const L_=B_.slice(0,6);p.innerHTML=L_.map((b,i)=>`<div style="animation-delay:${i*110}ms"><i style="background-image:${gambarK(b.i)}"></i><b>${b.n}</b>${b.q>1?`<em>${b.q}</em>`:''}</div>`).join('')+(B_.length>6?`<div style="animation-delay:660ms"><b>dan ${B_.length-6} lagi</b></div>`:'');$('#hujan').append(p);L_.forEach((_,i)=>setTimeout(()=>{nada(520*Math.pow(2,i/6),.16,'triangle',.3,180);desis(.06,.12,3000)},i*110+60));
    setTimeout(()=>p.classList.add('pergi'),1500+L_.length*230);setTimeout(()=>p.remove(),1850+L_.length*230)},t)}
// ---------- tampilan di buku ----------
const isiK=(koin,p)=>`${koin?`<span>${ic('ui:koin')}${koin}</span>`:''}${p?`<span>${ic('ui:bintang')}${p}</span>`:''}`;
const tbAmbil=(id,koin,p,t='Ambil')=>`<button class="amb" data-a="klaim|${id}">${isiK(koin,p)}<b>${t}</b></button>`;
function barKlaim(kal){const L_=kal&&!klaimKal().length?[]:klaimL();if(typeof queueMicrotask==='function')queueMicrotask(tandaTab);if(!L_.length)return'';const k=L_.reduce((a,b)=>a+jmlK(b),0),p=L_.reduce((a,b)=>a+b.p,0),n=barang(L_).reduce((a,b)=>a+1,0);return`<div class="ambs"><span><b>${L_.length} hadiah nunggu</b><em>${isiK(k,p)}${n?`<span>${ic('ui:kado')}${n}</span>`:''}</em></span><button data-a="klaimS">Ambil${L_.length>1?' semua':''}</button></div>`}
const kartuN=()=>S_.nunggu.map((e,i)=>`<div class="tg siap">${ic('ui:kado')}<span><b>${esc(e.t)}</b>${e.hs.length?`<ul class="hdh kc">${e.hs.map(teksHadiah).join('')}</ul>`:''}</span>${tbAmbil('ng|'+i,e.koin,e.p)}</div>`).join('');
// angka di tiap tab, biar ketahuan hadiahnya di sebelah mana
function tandaTab(){if($('#lapis').hidden)return;const n={};for(const k of klaimL()){const t={bl:'bln',ac:'kal'}[k.tab]||k.tab;n[t]=(n[t]||0)+1}n.kol=siapKol();document.querySelectorAll('#sheet .tab button').forEach(b=>{const v=n[b.dataset.t];if(v)b.dataset.n=v;else delete b.dataset.n})}
const klaimBuku=()=>klaimL().filter(k=>k.tab!=='bl'&&k.tab!=='ac'),klaimKal=()=>klaimL().filter(k=>k.tab==='bl'||k.tab==='ac');
document.head.insertAdjacentHTML('beforeend',`<style>
#hujan{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:50;contain:strict}
.tbk{position:absolute;left:0;top:0;width:38px;height:38px;background-size:contain;will-change:transform}
.dmp{position:absolute;left:50%;top:calc(10px + var(--sat));translate:-50% 0;display:flex;gap:16px;align-items:center;background:var(--santan);color:var(--ink);border-radius:18px;padding:5px 18px 5px 10px;box-shadow:0 5px 0 var(--lapis),0 14px 24px rgba(75,33,54,.35);font:400 27px/1 "Cherry Bomb One",sans-serif;animation:dmp .24s cubic-bezier(.2,1.6,.5,1);transition:opacity .22s}
.dmp.pergi{opacity:0}.dmp span{display:flex;align-items:center;gap:6px}.dmp span[hidden]{display:none}.dmp i{width:38px;height:38px;background-size:contain}.dmp b{font-weight:400;min-width:1.6em;font-variant-numeric:tabular-nums}
@keyframes dmp{from{transform:translateY(-60px) scale(.7)}}
.pmr{position:absolute;left:50%;top:50%;translate:-50% -50%;display:flex;flex-wrap:wrap;gap:10px;justify-content:center;width:min(94%,420px);transition:opacity .3s,transform .3s}.pmr.pergi{opacity:0;transform:translateY(60px) scale(.7)}
.pmr div{position:relative;background:var(--santan);border-radius:20px;padding:8px 10px 10px;width:122px;min-height:60px;display:grid;justify-items:center;align-content:center;text-align:center;box-shadow:0 5px 0 var(--kunyit),0 16px 30px rgba(75,33,54,.4);animation:pmr .42s cubic-bezier(.2,1.9,.4,1) backwards}.pmr i{width:74px;height:74px;background-size:contain}.pmr b{font-size:15px;line-height:1.15;font-weight:800;color:var(--ink)}
.pmr em{position:absolute;right:6px;top:6px;background:var(--talas);color:#fff;font-style:normal;font-weight:800;border-radius:10px;padding:1px 8px;font-size:15px}
@keyframes pmr{from{transform:scale(0) rotate(-14deg)}}
.ambs{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:12px;background:var(--talas);color:#fff;border-radius:18px;padding:10px 10px 12px 16px;margin:0 0 12px;box-shadow:0 6px 0 var(--santan),0 -12px 0 var(--santan)}.ambs>span{flex:1}.ambs span b{display:block;font-size:17px}.ambs em{font-style:normal;font-weight:800;display:flex;gap:12px;font-size:15px}.ambs em span{display:flex;gap:4px;align-items:center}.ambs em canvas{width:22px;height:22px}
.ambs button{min-height:50px;padding:6px 18px;border-radius:15px;background:var(--kunyit);color:var(--ink);font-weight:800;font-size:17px;box-shadow:0 4px 0 #d8940c;animation:ajak 1.7s ease-in-out infinite;flex:none}
.amb{flex:none;align-self:center;min-width:88px;min-height:52px;padding:6px 5px 5px;border-radius:16px;background:#fffdf7;color:var(--ink);font-weight:800;display:grid;justify-items:center;gap:1px;box-shadow:0 4px 0 #d8940c;animation:ajak 1.7s ease-in-out infinite}.amb span{display:flex;gap:4px;align-items:center;line-height:1.2}.amb canvas{width:21px;height:21px}.amb b{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:6px 10px;border-radius:12px;background:var(--kunyit);font-size:16px;line-height:1.2;text-align:center}.amb b:first-child{margin-top:0}.tg.siap{background:#fff0c2}.tg.siap u{background:var(--kunyit)}.tg.siap:nth-of-type(even) .amb{animation-delay:-.8s}
@keyframes ajak{0%,72%,100%{transform:none}80%{transform:scale(1.06) rotate(-2deg)}88%{transform:scale(1.06) rotate(2deg)}}
.amb:active,.ambs button:active{translate:0 3px;box-shadow:0 1px 0 #d8940c}.amb.kena,.ambs button.kena,.tgg button.kena,.hdr button.kena{animation:kena .2s ease-in forwards!important}@keyframes kena{40%{transform:scale(1.18)}100%{transform:scale(0)}}
.kotak .amb{box-shadow:0 4px 0 #c07f06}.kotak.siap>canvas{animation:gyg 1s ease-in-out infinite}@keyframes gyg{0%,60%,100%{transform:none}70%{transform:rotate(-9deg) scale(1.08)}80%{transform:rotate(9deg) scale(1.08)}90%{transform:rotate(-5deg)}}.acr .amb{width:100%;margin-top:8px}
.tg .sdh{font-size:14px;color:#3d7a4c;align-self:center;font-weight:800}.hdh.kc{padding:6px 10px;margin-top:6px;gap:4px 12px}.hdh.kc canvas{width:26px;height:26px}
.tab button{position:relative}#lapis #sheet .tab{padding-top:11px;margin-top:-11px}.tab button[data-n]::after,#quest[data-n]::after{content:attr(data-n);position:absolute;right:-5px;top:-9px;min-width:20px;height:20px;padding:0 5px;border-radius:11px;background:#e5324b;color:#fff;font:800 13px/20px Fredoka,sans-serif;text-align:center;border:0;box-shadow:0 0 0 2px var(--santan)}
#quest[data-n]{animation:ajak 1.7s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){.amb,.ambs button,#quest[data-n],.kotak.siap>canvas{animation:none}}
</style>`);
