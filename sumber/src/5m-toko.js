// ===================================================================
// KARTU BARANG & TOKO: satu bentuk kartu untuk semua jendela.
// Tiap kartu punya empat baris (gambar, nama, label, tombol) yang tingginya disamakan sebaris,
// jadi tombolnya selalu sejajar walau namanya dua baris.
// ===================================================================
// g gambar, n nama, l label (html), b tombol (html), s stiker kanan atas, r stiker kiri atas, c kelas tambahan
const kartu=o=>`<div class="kart ${o.c||''}"><div class="gbr">${ic(o.g)}${o.r||''}${o.s?`<em>${o.s}</em>`:''}</div><b>${o.n}</b><div class="lbl">${o.l||''}</div>${o.b||'<i></i>'}</div>`;
const lbl=(t,k='')=>`<span class="${k}">${t}</span>`;
// tombol harga: cukup, belum cukup, atau masih terkunci
const harga=(n,l,a)=>S_.lv<l?`<button disabled>${ic('ui:kunci')}Level ${l}</button>`:`<button data-a="${a}" class="hrg${uangL()<n?' krg':''}">${ic('ui:koin')}${n}</button>`;
const kotakK=L_=>`<div class="grid">${L_.join('')}</div>`;
const judulK=(t,n)=>`<h3 class="bbj">${t}${n?` <small>${n}</small>`:''}</h3>`;
const pita=(i,t)=>`<div class="pita">${ic(i)}<span>${t}</span></div>`;
// ---------- toko ----------
let TKF='';
const ASALK={joglo:'Jawa',gadang:'Minang',tongkonan:'Toraja',honai:'Papua',betang:'Dayak',kebaya:'Betawi',bali:'Bali',sultan:'sultan'};
AKSI.tkf=k=>{TKF=k;lembar.segar();$('#isi').scrollTop=0};
const dompetP=()=>`${ic('ui:toko')}<div><h2>Mang Udin</h2><span class="lv">Toko serba ada, asal ada uang</span></div><span class="uang">${ic(S_.byr==='saldo'&&S_.kop?'ui:bank':'ui:koin')}${S_.byr==='saldo'&&S_.kop?S_.bank:S_.koin}</span>`;
const punyaI=k=>(S_.inv[k]||0)+S_.items.filter(a=>a.k===k).length;
function cariRT(){const[nm,m]=tema(S_.rt),n=t=>S_.items.filter(i=>ITEM[i.k].t.includes(t)).length;return{nm,L_:Object.entries(m).map(([t,k])=>({t,k,n:n(t),ok:n(t)>=k}))}}
// kelompok ruangan, urutannya sama dengan di baki Hias
const RGN={tamu:'Ruang tamu',kamar:'Kamar',dapur:'Dapur',mandi:'Kamar mandi',main:'Hiburan',taman:'Tanaman',lampu:'Lampu',dinding:'Hiasan dinding',karpet:'Karpet',hias:'Pajangan'};
const titik=I=>I.vr?`<span class="dts" role="img" aria-label="${I.vr.length} pilihan warna">${I.vr.map(w=>`<i style="--w:${w}"></i>`).join('')}</span>`:'';
function tokoPerabot(){const R_=cariRT(),mau=new Set(R_.L_.filter(a=>!a.ok).map(a=>a.t)),L_=Object.entries(ITEM).filter(([,i])=>!i.ms).sort((a,b)=>a[1].lv-b[1].lv||a[1].p-b[1].p).filter(([,i])=>TKF==='semua'||(TKF==='rt'?i.t.some(t=>mau.has(t)):TKF==='adat'?i.kh:TKF==='kecil'?i.at:i.rg===TKF)),
  k_=([k,i])=>{const n=punyaI(k);return kartu({g:'it:'+k,n:i.n,s:n?'Punya '+n:'',l:i.t.map(t=>lbl(t,mau.has(t)?'cr':'')).join('')+(i.kh&&TKF==='adat'?lbl(ASALK[i.kh],'ok'):'')+titik(i),b:harga(hargaP(i.p),i.lv,'beli|'+k),c:S_.lv<i.lv?'kci':''})},A_=L_.filter(([,i])=>i.lv<=S_.lv),B_=L_.filter(([,i])=>i.lv>S_.lv);
  if(!TKF){const n_=f=>Object.values(ITEM).filter(i=>!i.ms&&f(i)).length,bl=R_.L_.some(a=>!a.ok);
   return`${pilihB()}${diskon()<1?pita('ui:toko','<b>Pasar malam!</b> Semua perabot diskon 20%.'):''}<button class="tmb" data-a="tkf|rt">${ic('ui:rt')}<span><b>Tema Bu RT: ${R_.nm}</b><span class="lbl">${R_.L_.map(a=>lbl(`${a.t} ${Math.min(a.n,a.k)}/${a.k}`,a.ok?'ok':'cr')).join('')}</span></span>${bl?'<i>›</i>':''}</button>
   <div class="ktg">${[...Object.entries(RGN).map(([k,n])=>[k,n,n_(i=>i.rg===k)]),['kecil','Di atas meja',n_(i=>i.at)],['adat','Khas daerah',n_(i=>i.kh)],['semua','Semua barang',n_(()=>1)]].map(([k,n,j])=>`<button data-a="tkf|${k}">${ic(KTG[k])}<b>${n}</b><small>${j} barang</small></button>`).join('')}</div>`}
  return`<div class="kbl"><button data-a="tkf|">‹ Kategori</button><h3>${RGN[TKF]||{semua:'Semua barang',kecil:'Di atas meja',adat:'Khas daerah',rt:'Tema Bu RT'}[TKF]}</h3></div>${pilihB()}${TKF==='rt'?`<div class="tmb">${ic('ui:rt')}<span><b>${R_.nm}</b><span class="lbl">${R_.L_.map(a=>lbl(`${a.t} ${Math.min(a.n,a.k)}/${a.k}`,a.ok?'ok':'cr')).join('')}</span></span></div>`:''}${TKF==='kecil'?pita('it:lampumeja','Barang kecil bisa ditaruh di atas meja, rak, atau mesin cuci. Yang di atas meja nggak dihitung barang.'):''}
  ${A_.length?kotakK(A_.map(k_)):`<p>${TKF==='rt'?'Barang untuk tema ini sudah cukup. Panggil Bu RT dari buku catatan.':'Belum ada yang bisa dibeli di sini.'}</p>`}${B_.length?judulK('Kebuka nanti',B_.length+' barang')+kotakK(B_.map(k_)):''}`}
// ---------- dinding dan lantai, bisa beda tiap ruangan ----------
let ZNP=-1;AKSI.znp=i=>{ZNP=+i;lembar.segar()};
const bahanZ=(g,i)=>i<0?S_[g==='dn'?'dinding':'lantai']:(S_.rz[i]&&S_.rz[i][g==='dn'?0:1])||S_[g==='dn'?'dinding':'lantai'];
function tokoRuang(){if(S_.rm==='kolong')return`<div class="hasil">${ic('rm:kolong')}<p>Kolong jembatan nggak bisa dicat. Punya pemerintah.</p></div>`;const n=zonaR(S_.rl,S_.ex).length;if(ZNP>=n)ZNP=-1;const rata=ZNP<0&&Object.keys(S_.rz).length;
  return`${pilihB()}${n>1?`<p class="kcl_">Mau ganti yang mana?</p><div class="sub">${[-1,...Array(n).keys()].map(i=>`<button data-a="znp|${i}" class="${i===ZNP?'on':''}">${i<0?'Semua ruangan':'Ruangan '+(i+1)}</button>`).join('')}</div>`:''}${kartuX()}`+[['dn',DINDING,'Dinding'],['lt',LANTAI,'Lantai']].map(([g,D,j])=>{const pk=bahanZ(g,ZNP);return judulK(j,Object.values(D).filter(d=>d.p).length+' pilihan')+kotakK(Object.entries(D).filter(([k,d])=>d.p||S_[g].includes(k)).map(([k,d])=>{const on=pk===k&&!rata;return kartu({g:g+':'+k,n:d.n,s:on?'Dipakai':S_[g].includes(k)?'Punya':'',b:on?'<button disabled>Lagi dipakai</button>':S_[g].includes(k)?`<button class="pk" data-a="ruang|${g}|${k}">Pasang</button>`:harga(pajak(d.p),1,`ruang|${g}|${k}`)})}))}).join('')}
// harga makanan: siang lebih murah, jamu setengah harga kalau taman toga sudah jadi
const hargaM=k=>{const f=FOOD[k];return pajak(k==='jamu'?Math.ceil(f.p*(gr('toga')?.5:1)):hargaMkn(f.p))};
const ketPj=()=>'<p class="cil">Semua harga sudah termasuk pajak 11%.</p>';
// dari baki Hias: langsung ke ruangan yang lagi dilihat, tanpa lewat toko
function bukaRuang(){ZNP=sceneName==='home'&&S_.ex+S_.rl>0?zonaR(S_.rl,S_.ex).findIndex(([a,b])=>cam.x+VW/2>=a&&cam.x+VW/2<b):-1;lembar('Dinding dan lantai',null,tokoRuang)}
function bukaToko(tab){if(!cekBuka('toko'))return;TKF='';lembar('Toko Mang Udin',[['perabot','Perabot'],['ruang','Ruangan'],['makan','Makanan'],['baju','Baju'],['jual','Jual']],t=>{
  if(t==='perabot')return tokoPerabot()+ketPj();
  if(t==='ruang')return tokoRuang()+ketPj();
  if(t==='makan')return pilihB()+(siang()?pita('fd:nasi','<b>Jam makan siang.</b> Semua makanan potong 30%.'):'')+kotakK(Object.entries(FOOD).filter(([,f])=>f.p).map(([k,f])=>kartu({g:'fd:'+k,n:f.n,s:S_.food[k]?'Punya '+S_.food[k]:'',l:lbl(ic('ui:perut')+f.ny,'ik')+(f.en?lbl(ic('ui:energi')+f.en,'ik'):'')+(f.sen>0?lbl(ic('ui:senang')+f.sen,'ik'):'')+(f.obat?lbl('obat','ok'):''),b:harga(hargaM(k),1,'mkn|'+k)})));
  if(t==='baju')return pilihB()+kartuBaju()+ketPj();
  const L_=Object.keys(FOOD).filter(k=>FOOD[k].jual&&S_.food[k]>0);return(dobelIkan()?pita('ui:pancing','<b>Lomba mancing.</b> Harga ikan dobel hari ini.'):pita('ui:koin','Harganya sudah dipotong pajak 11%. Makin banyak barang yang sama dijual, makin murah. Besok balik lagi.'))+(L_.length?kotakK(L_.map(k=>kartu({g:'fd:'+k,n:FOOD[k].n,s:'Punya '+S_.food[k],l:S_.food[k]>1?`<button class="jsm" data-a="jual|${k}|1">Jual semua ${hargaSemua(k)}</button>`:kaliH('j_'+k)?lbl('besok harganya naik lagi'):'',b:`<button data-a="jual|${k}" class="hrg">Jual ${ic('ui:koin')}${hargaJ(k)}</button>`}))):`<div class="hasil">${ic('fd:tomat')}<p>Belum ada yang bisa dijual.<br>Mang Udin nerima hasil kebun, ikan, telur, dan masakan.</p></div>`)},tab,dompetP)}
// hidung dan aksesoris gratis diganti kapan saja, jadi pemain lama juga kebagian
AKSI.rupa=(g,k)=>{S_.d[g]=k;me.d=S_.d;potret();X.pop();me.sv+=2;me.muka('happy',1.4);simpan();lembar.segar()};
const kartuRupa=()=>[['h','hd',S_.d.t==='gajah'?'Belalai':'Hidung',hidungU(S_.d),hidungK(S_.d)],['a','ak','Aksesoris',AKSES,S_.d.a||'polos']].map(([g,i,n,D,pk])=>judulK(n,'Gratis')+kotakK(Object.entries(D).map(([k,v])=>kartu({g:i+':'+k,n:v[0],s:k===pk?'Dipakai':'',b:k===pk?'<button disabled>Lagi dipakai</button>':`<button class="pk" data-a="rupa|${g}|${k}">Pakai</button>`})))).join('');
const SLOTB={head:'Kepala',face:'Muka',body:'Badan'};
const kartuBaju=()=>{const L_=Object.entries(BAJU).filter(([k,b])=>b.p||S_.baju.includes(k)).sort((a,b)=>a[1].lv-b[1].lv),k_=([k,b])=>{const pk=S_.wear[b.s]===k,ad=S_.baju.includes(k);return kartu({g:'wr:'+k,n:b.n,s:pk?'Dipakai':'',b:pk?`<button class="lps" data-a="baju|${k}">Lepas</button>`:ad?`<button class="pk" data-a="baju|${k}">Pakai</button>`:harga(pajak(b.p),b.lv,'baju|'+k),c:!ad&&S_.lv<b.lv?'kci':''})};
  return Object.keys(SLOTB).map(s=>{const Q=L_.filter(([,b])=>b.s===s);return Q.length?judulK(SLOTB[s],Q.filter(([k])=>S_.baju.includes(k)).length+' dari '+Q.length+' punya')+kotakK(Q.map(k_)):''}).join('')};
document.head.insertAdjacentHTML('beforeend',`<style>
#lapis .grid{grid-template-columns:repeat(auto-fill,minmax(144px,1fr));gap:0 12px}
#lapis .kart{display:flex;flex-direction:column;margin-bottom:12px;padding:8px;border-radius:20px;font-size:14px;min-width:0}#lapis .kart>*{flex:none}
#lapis .kart>i{display:none}
#lapis .kart .gbr{position:relative;background:#fff8f0;border-radius:14px;display:grid;place-items:center;height:104px}#lapis .kart .gbr canvas{width:86px;height:86px}
#lapis .kart .gbr em{position:absolute;right:5px;top:5px;background:var(--talas);color:#fff;font-style:normal;font-weight:800;font-size:13px;line-height:1;padding:4px 8px;border-radius:9px}
#lapis .kart>b{font-size:16px;line-height:1.15;padding:8px 2px 2px;text-align:center;min-height:37px;overflow-wrap:anywhere}
.lbl{display:flex;flex-wrap:wrap;gap:4px 5px;justify-content:center;align-content:flex-start;padding:2px 0}.lbl span{font-size:13px;line-height:1;font-weight:700;color:var(--soft);background:#fbdce1;border-radius:8px;padding:4px 7px}.lbl .cr{background:#ffe08a;color:var(--ink)}.lbl .ok{background:#cfe8cd;color:#2c6b3c}.lbl .ik{display:inline-flex;align-items:center;gap:4px;background:transparent;padding:0 3px;font-weight:800;font-size:14px}.lbl .ik canvas{width:21px!important;height:21px!important}.lbl:empty{padding:0}
.ktg{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:9px;padding-bottom:6px}.ktg button{display:flex;flex-direction:column;align-items:center;gap:2px;background:#ffe9ec;border-radius:20px;padding:9px 6px 11px;text-align:center}.ktg button:active{translate:0 2px}.ktg canvas{width:66px;height:66px;background:#fff8f0;border-radius:16px;padding:5px;box-sizing:border-box;margin-bottom:4px}.ktg b{font-size:15px;line-height:1.15;overflow-wrap:anywhere}.ktg small{font-size:13px;color:var(--soft);font-weight:600;margin-top:auto}
.kbl{display:flex;align-items:center;gap:12px;margin:0 0 12px}.kbl button{flex:none;min-height:44px;padding:4px 15px 4px 11px;border-radius:22px;background:#ffe1e6;font-weight:800;font-size:15px}.kbl h3{margin:0;font-size:22px;line-height:1.1}button.tmb{width:100%;text-align:left;box-sizing:border-box}.tmb>i{margin-left:auto;font-style:normal;font-weight:800;font-size:26px;color:var(--talas)}
#lapis .kart>button{margin-top:auto;min-height:44px;border-radius:13px;font-size:16px}#lapis .kart>.lbl{margin-bottom:7px}
#lapis .kart .hrg canvas{width:25px;height:25px;background:#fff8ee;border-radius:50%;padding:1px;box-sizing:border-box}
#lapis .kart .krg{background:#f6d3d9;color:#96586a}#lapis .kart .lps{background:#fff8f0;color:var(--talas);box-shadow:inset 0 0 0 2.5px var(--talas)}
#lapis .kart.kci .gbr canvas{opacity:.42;filter:grayscale(.7)}#lapis .kart.kci>b,#lapis .kart.kci .lbl{opacity:.6}#lapis .kart button:disabled{background:#f1dfe2;color:#8a6673}
.jsm{background:#fff8f0;border-radius:10px;font-weight:800;font-size:13px;min-height:34px;padding:2px 10px}.byk{display:flex;gap:4px;align-items:center;justify-content:center;font-weight:800;font-size:14px}.kue .by canvas{background:#fff8ee;border-radius:50%;padding:1px;box-sizing:border-box}.kue .byk{display:flex;justify-content:center;margin-top:3px;opacity:.95}.uang{flex:none;display:flex;align-items:center;gap:6px;min-height:44px;box-sizing:border-box;padding:4px 14px 4px 8px;border-radius:15px;background:var(--kunyit);font:400 23px/1 "Cherry Bomb One",sans-serif}.uang canvas{width:32px;height:32px;background:#fff8ee;border-radius:50%;padding:1px;box-sizing:border-box}
.tmb,.pita{display:flex;gap:10px;align-items:center;border-radius:18px;padding:9px 14px 9px 10px;margin-bottom:12px;background:#f0e8fd}.tmb>canvas,.pita>canvas{width:46px;height:46px;flex:none}.tmb>span>b{display:block;font-size:16px;margin-bottom:4px}.tmb .lbl{justify-content:flex-start;padding:0}.pita{background:#fff0c2;line-height:1.3}
#lapis .sub{overflow-x:auto;scrollbar-width:none;touch-action:pan-x}#lapis .sub button{flex:1 0 auto;padding:4px 14px;white-space:nowrap}
@media(hover:hover) and (pointer:fine){#lapis .sub{flex-wrap:wrap;overflow:visible}#lapis .sub:has(:nth-child(6)) button{flex:0 1 auto}}
@media(min-width:960px){#tray:has(.gsr){max-width:900px}}
#isi .bbj{font-size:23px;line-height:1.1;margin:14px 0 10px;display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}#isi>.bbj:first-child{margin-top:2px}#isi .bbj small{font-size:14px;margin:0}
#lapis .kl .gbr>i{position:absolute;left:5px;top:5px;font-style:normal;font-weight:800;font-size:13px;line-height:1;color:#fff;border-radius:9px;padding:4px 8px}#lapis .kl .gbr em{background:#2f7d43}#lapis .kl .lbl{display:block;text-align:center;font-size:13px;line-height:1.3;color:var(--soft);font-weight:600}#lapis .kl .lbl strong{display:block;color:var(--ink);font-size:14px}#lapis .kl.blm b{letter-spacing:2px;color:var(--soft)}
#lapis .lpg{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}#lapis .lpg .lbl{display:block;text-align:center;font-size:14px;line-height:1.35;color:var(--soft);font-weight:600}
#sheet header{padding-left:16px}
@media(hover:hover) and (pointer:fine){#sheet #isi{scrollbar-width:thin;scrollbar-color:#f0b9c4 transparent;scrollbar-gutter:stable;padding-right:5px}}
#isi .set button{align-items:center;gap:14px;line-height:1.25;font-weight:600}#isi .set button b{flex:none;color:var(--talas);text-align:right}#isi .tg.siap{align-items:center}
.rt canvas[data-ic="ui:koin"],.hdh canvas[data-ic="ui:koin"],.kotak canvas[data-ic="ui:koin"]{background:#fff8ee;border-radius:50%}
@media(max-width:420px){#lapis .sub{gap:6px}#lapis .sub button{padding:4px 9px}#kep .lv{font-size:13px}#kep:has(.uang)>canvas{display:none}#lapis .grid{gap:0 10px;grid-template-columns:repeat(auto-fill,minmax(136px,1fr))}#lapis .kart .gbr{height:92px}#lapis .kart .gbr canvas{width:78px;height:78px}.uang{font-size:20px;padding-right:11px}.uang canvas{width:28px;height:28px}#kep h2{font-size:24px}#kep:has(.uang) h2{font-size:21px;overflow:visible}#kep:has(.uang) .lv{display:none}}
</style>`);
