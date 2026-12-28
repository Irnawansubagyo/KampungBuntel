// ===================================================================
// POLES: kartu hasil berbintang, angka yang menghitung, tombol yang terasa dipencet
// ===================================================================
// bintang hasil. n = 0 sampai 3; muncul satu-satu lengkap dengan nadanya
const bt3=n=>`<div class="bt3" role="img" aria-label="${n} dari 3 bintang">${[0,1,2].map(i=>`<span class="${i<n?'on':''}">${ic('ui:bintang')}</span>`).join('')}</div>`;
const nBt=v=>v>=80?3:v>=45?2:v>=15?1:0;
const TENANG=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.hidden;
// angka yang naik pelan-pelan: <b data-hit="120">120</b>
function hitungE(e,a,b,ms,f){const t0=performance.now();cancelAnimationFrame(e._r);const l=t=>{const u=Math.min(1,(t-t0)/ms),q=1-Math.pow(1-u,3);e.textContent=Math.round(a+(b-a)*q);if(u<1&&e.isConnected)e._r=requestAnimationFrame(l);else{e._r=0;e.textContent=b;f&&f()}};e._r=requestAnimationFrame(l)}
function konfeti(w,n=26){const W_=['#ff8fa8','#ffc84a','#8fd3ea','#8fd07e','#c9a4ee'],f=document.createDocumentFragment(),q=w.getBoundingClientRect(),bx=q.left+q.width/2,by=q.top+q.height*.6;for(let i=0;i<n;i++){const e=document.createElement('i');e.className='knf';e.style.cssText=`left:${bx}px;top:${by}px;background:${W_[i%5]};width:${rnd(8,13)|0}px;height:${rnd(8,15)|0}px;border-radius:${i%3?3:9}px`;f.append(e);const x=rnd(-190,190),y=rnd(-120,-30);
 requestAnimationFrame(()=>{e.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${x*.75}px,${y}px) rotate(${rnd(-300,300)}deg)`,opacity:1,offset:.34,easing:'cubic-bezier(.4,0,.8,.6)'},{transform:`translate(${x}px,${rnd(230,360)}px) rotate(${rnd(-900,900)}deg)`,opacity:0}],{duration:rnd(1500,2300),easing:'cubic-bezier(.1,.8,.4,1)',fill:'both'}).onfinish=()=>e.remove()})}$('#lapis').append(f)}
// dipanggil tiap jendela digambar. prt = baru dibuka, jadi boleh beranimasi
function hiasHasil(w,prt){const h=w.querySelector('.hasil');if(!h||!prt||TENANG())return;const S_b=[...h.querySelectorAll('.bt3 .on')],semua=h.querySelectorAll('.bt3 span').length;
 S_b.forEach((e,i)=>{const d=280+i*230;e.firstElementChild.animate([{transform:'scale(0) rotate(-70deg)',opacity:0},{transform:'scale(1.4) rotate(10deg)',opacity:1,offset:.6},{transform:'none',opacity:1}],{duration:380,delay:d,easing:'cubic-bezier(.3,1.3,.5,1)',fill:'backwards'});setTimeout(()=>{if(!e.isConnected)return;nada([523,659,880][i],.32,'triangle',.26);nada([1046,1318,1760][i],.2,'sine',.1);if(A.sfx&&navigator.vibrate)navigator.vibrate(10)},d+140)});
 if(semua&&S_b.length===3)setTimeout(()=>{if(h.isConnected){konfeti(h.querySelector('.bt3'));X.naik()}},1080);
 for(const e of h.querySelectorAll('[data-hit]')){const n=+e.dataset.hit;if(n>1){e.textContent=0;setTimeout(()=>e.isConnected&&hitungE(e,0,n,Math.min(1000,300+n*7)),260)}}}
// uang di pojok layar berhitung, bukan melompat
function uangH(v){const e=$('#kn'),a=+e.textContent;if(e._v===v&&(e._r||a===v))return;const b=e._v;e._v=v;if(b===undefined||!(a>=0)||a===v||TENANG()||$('#hud').hidden){cancelAnimationFrame(e._r);e._r=0;e.textContent=v;return}
 hitungE(e,a,v,Math.min(650,240+Math.abs(v-a)*3));const k=$('#koin');k.classList.remove('nk','trn');void k.offsetWidth;k.classList.add(v>a?'nk':'trn')}
document.head.insertAdjacentHTML('beforeend',`<style>
.bt3{display:flex;align-items:flex-end;justify-content:center;gap:4px;height:84px;margin:2px 0 0}.bt3 span{position:relative;display:block;width:66px;height:66px}.bt3 span:nth-child(2){width:80px;height:80px;margin-bottom:6px}.hasil .bt3 canvas{width:100%;height:100%}.bt3 span:first-child{rotate:-9deg}.bt3 span:last-child{rotate:9deg}.bt3 span::before{content:"";position:absolute;inset:9%;background:rgba(75,33,54,.13);clip-path:polygon(50% 0,63% 34%,98% 36%,71% 58%,81% 93%,50% 73%,19% 93%,29% 58%,2% 36%,37% 34%)}.bt3 canvas{position:relative}.bt3 span:not(.on) canvas{visibility:hidden}.hasil .aksi:last-child{position:sticky;bottom:0;z-index:1;width:100%;background:linear-gradient(rgba(255,248,238,0),var(--santan) 22%)}
.hasil{position:relative}.hasil strong [data-hit]{font-weight:inherit;font-variant-numeric:tabular-nums}.hasil:has(.bt3)>canvas{width:88px;height:92px}.knf{position:fixed;z-index:2;pointer-events:none}
button:active:not(:disabled){scale:.96}button{transition:scale .09s}.kue{transition:transform .08s,box-shadow .08s,scale .09s}
#koin.nk #kn{animation:nkk .4s}#koin.trn #kn{animation:trk .4s}@keyframes nkk{40%{transform:scale(1.18);color:#2f8a48}}@keyframes trk{40%{transform:scale(.88);color:#d23c55}}#kn{display:inline-block;font-variant-numeric:tabular-nums}
@media(max-height:480px) and (orientation:landscape){.bt3{height:58px}.bt3 span{width:44px;height:44px}.bt3 span:nth-child(2){width:54px;height:54px}.hasil:has(.bt3)>canvas{width:60px;height:60px}}
@media(prefers-reduced-motion:reduce){#koin #kn{animation:none!important}button:active:not(:disabled){scale:none}}
</style>`);
