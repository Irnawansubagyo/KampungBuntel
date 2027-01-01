// ===================================================================
// LAYAR HP DIBUAT LEGA: satu baris di atas, kebutuhan jadi lingkaran kecil, tombol yang jarang dipakai masuk satu menu
// ===================================================================
document.head.insertAdjacentHTML('beforeend',`<style>
#lain,#menuhp{display:none}#hud:not(.tm) #tobrol{display:none}
@media ${HPQ}{
#hud{grid-template-columns:auto minmax(0,1fr) auto;gap:14px 8px}
#hud #badge{grid-column:1;grid-row:1;position:relative;width:46px;height:46px;min-width:0;padding:4px;display:block;border-radius:16px;background:conic-gradient(var(--talas) var(--xp,0%),var(--santan) 0)}
#badge span{display:none}#hud #badge #muka{display:block;width:38px;height:38px;border-radius:12px}
#badge::before{content:attr(data-l);position:absolute;right:-6px;bottom:-5px;min-width:21px;height:21px;padding:0 4px;box-sizing:border-box;border-radius:11px;background:var(--talas);color:#fff;font:800 13px/21px Fredoka,sans-serif;text-align:center}
#hud #jamku{grid-column:2;grid-row:1;order:0;justify-self:stretch;width:auto;max-width:210px;min-width:0;height:46px;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:1fr auto;gap:0 6px;padding:6px 11px 9px 5px;border-radius:16px}
#jamku canvas{grid-row:1/3;width:30px;height:30px;align-self:center}#jamku b{font-size:14px;align-self:center}#jamku .t{overflow:hidden;text-align:left}#jamku .j{text-align:right}#jamku i{grid-column:2/4;grid-row:2;height:6px}#jamku u{top:-4px;width:14px;height:14px;margin-left:-7px;border-width:3px}
#hud #kanan{grid-column:3;grid-row:1;gap:8px}#koin{height:46px;padding:0 11px 0 5px;gap:5px;border-radius:16px;font-size:17px}#koin canvas{width:28px;height:28px}#koin.pjg{font-size:14px;gap:3px;padding:0 8px 0 4px}#koin.pjg canvas{width:23px;height:23px}#hud:has(#koin.pjg) #jamku{gap:0 4px;padding:6px 8px 9px 4px}#hud:has(#koin.pjg) #jamku canvas{width:24px;height:24px}#hud:has(#koin.pjg) #jamku b{font-size:12.5px}
#set{display:none!important}#lain{display:grid;place-items:center;width:46px;height:46px;border-radius:16px;flex:none}#lain canvas{width:28px;height:28px}#lain.on{background:var(--kunyit)}
#hud #stats{grid-column:1/-1;grid-row:2;order:0;justify-self:start;justify-content:flex-start;flex-wrap:nowrap;gap:7px;width:auto;max-width:none}
#hud #stats .st{flex:none;width:36px;height:36px;border-radius:50%;justify-content:center;background:conic-gradient(var(--w) var(--p,0%),rgba(75,33,54,.45) 0);box-shadow:0 2px 0 rgba(75,33,54,.25);position:relative}
#hud #stats .st::before{content:"";position:absolute;inset:4px;border-radius:50%;background:var(--santan)}#hud #stats .st canvas{width:24px;height:24px;margin:0;position:relative}#hud #stats .st i{display:none}
#hud #stats .low::before{background:#ffd3d8}
/* buku misi dan lampu petunjuk selalu berdampingan, dipin atau tidak */
#hud #misi{grid-column:1/-1;grid-row:3;justify-self:start;order:0;max-width:min(100%,400px)}#quest.kcl{width:42px;height:42px;border-radius:14px}#quest.kcl canvas{width:30px!important;height:30px!important}#hud #bantu{height:42px;min-width:42px;border-radius:14px;padding:0 5px}#hud #bantu canvas{width:30px;height:30px}#hud.gtg #quest{height:42px;padding:0 13px 0 7px;gap:7px;border-radius:14px}#hud.gtg #quest canvas{width:26px;height:26px}#hud.gtg #quest span{white-space:normal;-webkit-line-clamp:2;font-size:14px;line-height:1.15}#hud.gtg #quest small{display:none}
#hud #brg{display:none}#hud.tm #brg{display:flex;flex-direction:row;grid-column:1/-1;grid-row:3;justify-self:end}#hud.tm #tbareng{display:none}#hud.tm #brg button{width:46px;height:46px;padding:0;justify-content:center;border-radius:16px}#hud.tm #misi{max-width:calc(100% - 112px)}
#dock{gap:0;max-width:460px;padding:5px 5px 8px;box-sizing:border-box;border-radius:24px;background:var(--santan);box-shadow:var(--lp)}
#dock button{max-width:none;min-width:0;padding:4px 0;border-radius:18px;background:none;box-shadow:none;font-size:13px}#dock button:active{background:#ffe6ea;transform:none;box-shadow:none}#dock canvas{width:42px;height:42px}#dock .lbh{display:none}
/* dok rumah isinya delapan, jadi gambarnya dikecilkan supaya semuanya muat sejajar */
#dock:has(>button:nth-child(8)){padding-inline:6px;gap:0}#dock:has(>button:nth-child(8)) button{flex:1 1 0;width:0;font-size:12.5px}#dock button{grid-template-columns:minmax(0,1fr)}#dock button span{white-space:nowrap;justify-self:center}#dock:has(>button:nth-child(8)) canvas{width:37px;height:37px}
#menuhp:not([hidden]){display:grid;position:fixed;z-index:6;right:calc(12px + var(--sar));top:calc(68px + var(--sat));width:min(264px,78vw);padding:7px;gap:2px;transform:none;animation:mhp .14s ease-out}
#menuhp button{display:flex;align-items:center;gap:11px;min-height:52px;padding:4px 12px 4px 7px;border-radius:14px;text-align:left;font-weight:800;font-size:16px}#menuhp button:active{background:#ffe6ea}#menuhp canvas{width:36px;height:36px;flex:none}#menuhp small{margin-left:auto;font-size:14px;color:var(--soft);white-space:nowrap}
body #toast{top:calc(186px + var(--sat))}#tip{top:calc(194px + var(--sat))}#jamku::after{top:calc(100% + 42px)}
}
@keyframes mhp{from{opacity:0;transform:translateY(-8px)}}
@media(max-width:384px){#dock:has(>button:nth-child(8)) button{font-size:12px}#lapis #sheet .tab:has(button:nth-child(5)){gap:3px;padding-inline:14px}#lapis #sheet .tab:has(button:nth-child(5)) button{padding-inline:3px!important}#hud #jamku{gap:0 4px;padding:6px 8px 9px 4px}#jamku canvas{width:24px;height:24px}#jamku b{font-size:12.5px}#koin{font-size:15px;gap:4px;padding:0 9px 0 4px}#koin canvas{width:25px;height:25px}}
@media(max-width:359px){#jamku .t{display:none}#hud #jamku{gap:0 4px;padding-right:9px}#jamku i{grid-column:2/4}#jamku .j{grid-column:2/4!important}#koin{padding-right:9px}#dock{padding-inline:2px}#dock button{font-size:12px}#dock:has(>button:nth-child(8)) button{font-size:11px}}
@media(max-height:480px) and (orientation:landscape){
#hud{grid-template-columns:auto 168px auto minmax(0,1fr) auto}#hud #stats{grid-column:3;grid-row:1;align-self:center;margin-left:6px}#hud #misi{grid-column:4;grid-row:1;justify-self:end;align-self:center;max-width:100%}#hud.gtg #misi{grid-column:1/-1;grid-row:2;justify-self:start;max-width:min(70%,420px)}#hud #kanan{grid-column:5}#hud.tm #brg{grid-row:2}
#dock{padding:3px 5px 6px}#dock button{padding:2px 0}#dock canvas,#dock:has(>button:nth-child(8)) canvas{width:32px;height:32px}body #toast{top:calc(72px + var(--sat))}body:has(#hud.gtg) #toast{top:calc(124px + var(--sat))}#tip{top:calc(136px + var(--sat))}#jamku::after{top:100%}}
</style>`);
$('#kanan').insertAdjacentHTML('beforeend',`<button id="lain" class="kue" aria-label="Menu" aria-expanded="false">${ic('ui:menu')}</button>`);
$('#hud').insertAdjacentHTML('afterend','<div id="menuhp" class="kue" role="menu" hidden></div>');
// [tombol aslinya, ikon, nama, keterangan]
const MNH=()=>[...(BR&&!MBB?[['tbareng','ui:bareng','Main bareng',$('#jml').textContent?$('#jml').textContent+' orang':'']]:[]),['set','ui:setel','Pengaturan',''],...(S_.jadi&&BYR.h.hapus_iklan&&!S_.ni?[['!hpi','ui:hpikl',window.APK?'Hapus siaran warga':'Hapus iklan',esc(BYR.h.hapus_iklan)]]:[])];
function menuHp(b){const m=$('#menuhp');m.hidden=!b;$('#lain').classList.toggle('on',!!b);$('#lain').setAttribute('aria-expanded',!!b);if(b){m.innerHTML=MNH().map(([k,i,n,s])=>`<button role="menuitem" data-k="${k}">${ic(i)}<span>${n}</span><small>${s}</small></button>`).join('');lukis(m)}}
$('#lain').onclick=()=>{audio();X.klik();if(mode!=='rt')menuHp($('#menuhp').hidden)};
$('#menuhp').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;menuHp();const k=b.dataset.k;if(k[0]==='!'){audio();X.klik();AKSI[k.slice(1)]()}else $('#'+k).click()};
document.addEventListener('pointerdown',e=>{if(!$('#menuhp').hidden&&!e.target.closest('#menuhp,#lain'))menuHp()},true);
addEventListener('resize',()=>{if(!layarHp())menuHp()});
