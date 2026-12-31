// ===================================================================
// STRUK: tiap ada uang masuk atau keluar, potongan pajaknya kelihatan. Kertas kecil di atas layar, hilang sendiri.
// Sekalian aturan: hadiah lomba selalu di bawah upah kerja, dan kerja atau belajar bikin semua kebutuhan turun.
// ===================================================================
UI.pajak=c=>{S(c,P('M-26,-38H26V34l-9,-7l-9,7l-8,-7l-8,7l-9,-7l-9,7Z'),'#fffdf8',5);for(const[y,w]of[[-26,34],[-15,24]])F(c,rr(-17,y,w,5,2.5),'#d9c4c9');c.save();c.translate(3,8);c.rotate(-.25);L(c,rr(-25,-12,50,24,5),'#e5324b',4);c.fillStyle='#e5324b';c.font='800 17px Fredoka,sans-serif';c.textAlign='center';c.fillText('11%',0,6);c.restore()};
document.body.insertAdjacentHTML('beforeend','<div id="struk" role="status" hidden></div>');
let STR=null;
// a = harga sebelum pajak, p = pajak, t = yang benar-benar dibayar atau diterima, m = 1 kalau uang masuk
function struk(a,p,t,m,nm){if(!(p>0)||!S_.jadi||!kenaPj())return;const e=$('#struk');if(STR&&STR.m===m&&!e.hidden&&T-STR.t<2.2)a+=STR.a,p+=STR.p,t+=STR.n;STR={a,p,n:t,m,t:T};e.innerHTML=`<canvas width="64" height="64"></canvas><span><small>${nm||(m?'Hasil jual':'Harga')}</small><b>${rb(a)}</b></span><i>${m?'−':'+'}</i><span class="pj"><small>Pajak 11%</small><b>${rb(p)}</b></span><i>=</i><span><small>${m?'Diterima':'Total'}</small><b>${rb(t)}</b></span>`;const c=e.firstChild.getContext('2d');c.translate(32,32);ikon(c,'ui:pajak',60);
 e.hidden=false;e.classList.remove('msk');void e.offsetWidth;e.classList.add('msk');clearTimeout(struk.t);struk.t=setTimeout(()=>e.hidden=true,3000)}
// potong pajak dari uang masuk, dan catat. Balikannya uang bersih
function potongPj(n,nm){const p=n>1?Math.max(1,Math.round(n*PPN)):0;if(!kenaPj())return n-p;S_.pjk=(S_.pjk||0)+p;S_.pjb=(S_.pjb||0)+p;if(nm)struk(n,p,n-p,1,nm);return n-p}
const setaraPj=()=>{const n=S_.pjk||0;return n<60?'Setara satu paku jembatan.':n<300?`Setara ${Math.ceil(n/60)} ember aspal. Aspalnya belum datang.`:n<1500?`Setara ${Math.ceil(n/150)} tiang lampu jalan. Yang nyala separuh.`:n<8000?`Setara ${Math.ceil(n/600)} meter trotoar. Sudah dipakai jualan.`:`Setara ${Math.ceil(n/4000)} jembatan kecil. Namamu nggak ditulis di situ.`};
// tiap tanggal 1 ada surat dari kelurahan
function malamPajak(h0){const a=tgl(h0),b=tgl();if(a.ms===b.ms&&a.th===b.th)return;const n=S_.pjb||0;S_.pjb=0;if(n)KBM.push(['ui:pajak',`Surat kelurahan: bulan lalu kamu bayar pajak ${rb(n)} koin. Terima kasih, warga baik.`])}
// ---------- lomba ----------
// upah paling besar yang bisa didapat sekarang jadi patokan. Juara satu paling banyak 60% dari situ
const upahT=()=>Math.max(8,...Object.keys(KRJ).filter(bukaJ).map(maksU)),batasL=j=>Math.max([0,8,4,2,1][j]||1,Math.floor(upahT()*[0,.6,.32,.15,.08][j]||0));
// ---------- capek ----------
const CPK={kerja:{perut:9,bersih:9,senang:13,sosial:6,air:9,suasana:5},belajar:{perut:6,bersih:4,senang:11,sosial:5,air:6,suasana:4}};
function capek(j,m=1){const o=[];for(const k in CPK[j]){const a=S_.st[k],n=Math.round(CPK[j][k]*m);S_.st[k]=Math.max(k==='perut'||k==='bersih'?Math.min(a,2):0,a-n);if(a-S_.st[k]>=.5)o.push([k,Math.round(a-S_.st[k])])}hud();return o}
const barCapek=(L_,t)=>L_.length?`<div class="cpk"><b>${t}</b><div>${L_.map(([k,n])=>`<span>${ic(NBI[k][2])}−${n}</span>`).join('')}</div></div>`:'';
// ---------- senang tidak gampang didapat ----------
// hal kecil yang diulang-ulang makin nggak seru: sesudah 26 poin sehari jadi separuh, sesudah 46 poin tinggal seperlima
function senangH(n){const a=kaliH('sng'),d=Math.max(0,n*(a>=46?.2:a>=26?.5:1));tambahH('sng',d);return d}
document.head.insertAdjacentHTML('beforeend',`<style>
#struk{position:fixed;left:50%;top:calc(8px + var(--sat));transform:translateX(-50%);width:max-content;max-width:calc(100vw - 12px);box-sizing:border-box;z-index:11;display:flex;align-items:center;gap:clamp(5px,2vw,9px);background:#fffdf6;color:#4b2136;padding:7px 16px 11px 9px;font-family:Fredoka,sans-serif;pointer-events:none;filter:drop-shadow(0 6px 8px rgba(75,33,54,.35));--g:6px;clip-path:polygon(0 0,100% 0,100% calc(100% - var(--g)),95% 100%,90% calc(100% - var(--g)),85% 100%,80% calc(100% - var(--g)),75% 100%,70% calc(100% - var(--g)),65% 100%,60% calc(100% - var(--g)),55% 100%,50% calc(100% - var(--g)),45% 100%,40% calc(100% - var(--g)),35% 100%,30% calc(100% - var(--g)),25% 100%,20% calc(100% - var(--g)),15% 100%,10% calc(100% - var(--g)),5% 100%,0 calc(100% - var(--g)))}#struk[hidden]{display:none}
#struk canvas{width:34px;height:34px}#struk span{display:grid;justify-items:center;line-height:1.05;white-space:nowrap}#struk small{font-size:12px;font-weight:700;color:#8a5f70}#struk b{font:400 21px/1.1 "Cherry Bomb One",sans-serif;font-variant-numeric:tabular-nums}#struk i{font-style:normal;font-weight:800;font-size:18px;color:#a98a98}#struk .pj b,#struk .pj small{color:#d1263f}
#struk.msk{animation:strk 3s cubic-bezier(.2,1.2,.4,1)}@keyframes strk{0%{translate:0 -90px}9%{translate:0 0}90%{translate:0 0;opacity:1}100%{translate:0 -24px;opacity:0}}@media(prefers-reduced-motion:reduce){#struk.msk{animation:none}}
.cpk{width:100%;max-width:380px;box-sizing:border-box;margin:4px auto 6px;padding:9px 12px;border-radius:18px;background:#f1e6ee;text-align:left}.cpk>b{font-size:14px;display:block;margin:0 0 5px 2px}.cpk>div{display:flex;flex-wrap:wrap;gap:5px 6px}.cpk span{display:flex;align-items:center;gap:3px;background:#fff;border-radius:11px;padding:3px 9px 3px 4px;font-weight:800;font-size:15px;color:#b3263f}.hasil .cpk canvas,.cpk canvas{width:25px!important;height:25px!important;margin:0!important}
.rinci .pjr b,.rinci .pjr{color:#c3283f}.pjt{display:flex;gap:12px;align-items:center;background:#fdeef0;border-radius:18px;padding:11px 14px 11px 10px;margin-bottom:10px;font-size:14px;line-height:1.35}.pjt canvas{width:58px;height:58px;flex:none}.pjt b{display:block;font-size:16px}.pjt strong{font:400 24px/1.1 "Cherry Bomb One",sans-serif;color:#d1263f}
</style>`);
