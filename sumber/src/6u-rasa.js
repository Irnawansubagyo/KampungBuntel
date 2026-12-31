// ===================================================================
// RASA: jendela yang menutup dengan halus, perayaan naik level, kartu misi yang hidup
// ===================================================================
// jendela sudah dianggap tertutup sejak dipencet; yang tersisa cuma gambarnya yang pamit
function pamitJ(w,ms=150){if(w.hidden||TENANG())return;w.classList.add('pg');clearTimeout(w._pg);w._pg=setTimeout(()=>w.classList.remove('pg'),ms)}
function gantiTab(a,b){if(!TENANG())$('#isi').animate([{opacity:.2,transform:`translateX(${b<a?-20:20}px)`},{opacity:1,transform:'none'}],{duration:170,easing:'ease-out'})}
// ---------- naik level ----------
// ditunda sampai layarnya lega: tidak menimpa mini game, jendela, atau percakapan
document.body.insertAdjacentHTML('beforeend','<div id="nlv" role="status" hidden><i class="sn"></i><section><div class="bt"><canvas></canvas><b></b></div><h2></h2><p></p><small></small></section></div>');
let NLV=null;
const lega=()=>!tirai&&$('#lapis').hidden&&!DLG&&!SIAP_&&!TUT&&mode!=='lomba'&&mode!=='temu'&&mode!=='kisah'&&mode!=='maker'&&mode!=='judul'&&mode!=='rt'&&!document.hidden;
function naikLv(u,b){const a=NLV;NLV={b:(a?a.b:0)+b,u:[...new Set([...(a?a.u:[]),...u])],t0:a?a.t0:performance.now()};if(!a)tungguNlv()}
function tungguNlv(){if(!NLV)return;if(!lega())return void setTimeout(tungguNlv,350);const{u,b}=NLV,w=$('#nlv');NLV=null;w.querySelector('.bt').innerHTML=ic('ui:bintang')+`<b>${S_.lv}</b>`;w.querySelector('h2').textContent='Naik level!';w.querySelector('p').textContent=u.length?'Baru kebuka: '+u.slice(0,3).join(', ')+(u.length>3?`, dan ${u.length-3} lainnya`:''):'';w.querySelector('p').hidden=!u.length;w.querySelector('small').textContent=`Bonus ${b} koin nunggu di buku catatan.`;w.classList.remove('pg');w.hidden=false;lukis(w);X.naik();if(!TENANG())konfeti(w.querySelector('.bt'),22,document.body);if(me){bintang(me.x,me.y-120,22);if(!me.path&&!mode)me.jump(420);me.muka('happy',1.6)}
 clearTimeout(w._t);w._t=setTimeout(()=>{pamitJ(w,220);w.hidden=true},u.length?3400:2600)}
// ---------- kartu misi yang dipin ----------
// tiap maju satu, angkanya melompat; begitu ganti langkah, kartunya berkedip hijau dan tulisan barunya masuk
function rasaMisi(e,q){const l=e._q,n=q?{t:q.t,c:q.lapor?q.n:q.c}:null;e._q=n;e.style.setProperty('--pq',q?(q.lapor?100:Math.round(q.c/q.n*100))+'%':'0%');if(!l||!n||TENANG())return;
 if(l.t===n.t){if(n.c>l.c)e.querySelector('b').animate([{transform:'scale(1)'},{transform:'scale(1.55)',color:'#2f8a48',offset:.35},{transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.3,1.4,.5,1)'});return}
 e.animate([{backgroundColor:'#bfe8b4',transform:'scale(1.04)'},{backgroundColor:'#fff8ee',transform:'none'}],{duration:650,easing:'ease-out'});const s=e.querySelector('span');s&&s.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:320,delay:120,fill:'backwards',easing:'ease-out'})}
// langkah kaki yang empuk, bunyinya ikut alasnya: rumput, lantai rumah, atau jalan semen
function tapakS(){if(mode==='lomba'||!A.sfx)return;if(sceneName==='yard')desis(.05,.075,1500+R()*600);else if(sceneName==='home'||sceneName==='tamu'){desis(.028,.17,420+R()*90);nada(118+R()*16,.05,'sine',.15,-40)}else{desis(.03,.12,880+R()*240);nada(150+R()*22,.04,'sine',.09,-50)}}
// ---------- belanja: barangnya melompat waktu dibeli, tanda "Punya" ikut berdenyut ----------
function rasaBeli(da){if($('#lapis').hidden||TENANG())return;const b=[...$('#isi').querySelectorAll('[data-a]')].find(b=>b.dataset.a===da);if(!b)return;let k=b.parentElement;while(k&&k.id!=='isi'&&!k.querySelector('canvas'))k=k.parentElement;if(!k||k.id==='isi')return;const c=k.querySelector('canvas'),p=[...k.querySelectorAll('*')].find(x=>!x.children.length&&/^(Punya|Own) /.test(x.textContent));
 c.animate([{transform:'none'},{transform:'translateY(-16px) scale(1.18) rotate(-7deg)',offset:.35},{transform:'translateY(0) scale(1.06,.92)',offset:.68},{transform:'none'}],{duration:460,easing:'cubic-bezier(.3,.9,.5,1)'});if(p)p.animate([{transform:'scale(1)'},{transform:'scale(1.4)',offset:.4},{transform:'scale(1)'}],{duration:420,delay:120,easing:'cubic-bezier(.3,1.5,.5,1)'})}
// ---------- menata rumah ----------
// barang yang ditaruh jatuh sedikit, mendarat dengan debu
function debuJ(it,I){if(I.z==='w'||it.tg)return;X.pop();for(let i=0;i<8;i++){const a=i<4?-1:1;par({x:it.x+a*I.w*rnd(.25,.5),y:it.y+rnd(-6,6),vx:a*rnd(40,130),vy:rnd(-50,-12),l:.6,k:'debu',c:'#e6d6c2',r:rnd(8,15)})}}
// selesai menata, piaraannya datang melihat barang barunya
async function lihatBaru(it){const my=tok;await jeda(.35);if(tok!==my||mode||tamu||DLG||!S_.items.includes(it))return;const I=ITEM[it.k],s=me.x<it.x?-1:1,ok=await me.walk(clamp(it.x+s*(Math.min(I.w/2,130)+74),110,Hm.W-110),I.z==='w'?720:clamp(it.y+14,690,806),300);if(!ok||tok!==my||mode||!S_.items.includes(it))return;me.dir=-s;it.gy=.3;hati(me.x,me.y-190,2);me.muka(sifat()>2?'happy':'wow',1.8,{arm:.7});me.talk(sifat()?sifat()>2?pick(['Boleh juga seleramu.','Taruh situ. Pas.','Ini buat aku. Semua.']):pick(['Wah, baru!','Aku duluan yang nyoba.','Ini buat aku, kan?']):pick(['…buat aku?','Bagus.','…boleh dipegang?']),2.4);naik('senang',2)}
// ---------- bangun pagi: ayam berkokok, cahaya pagi menyapu ruangan ----------
document.body.insertAdjacentHTML('beforeend','<div id="fajar" hidden></div>');
function fajar(){kokok(.075,.2);if(TENANG())return;const f=$('#fajar');f.hidden=false;clearTimeout(f._t);f._t=setTimeout(()=>f.hidden=true,2100)}
document.head.insertAdjacentHTML('beforeend',`<style>
#fajar{position:fixed;inset:0;z-index:1;pointer-events:none;background:linear-gradient(115deg,rgba(255,214,120,.75),rgba(255,176,120,.35) 45%,rgba(255,170,150,0) 80%);animation:fjr 2.1s ease-out both}@keyframes fjr{0%{opacity:0}18%{opacity:1}100%{opacity:0;transform:translateX(12%)}}
.rkh .hti canvas{animation:htP .42s cubic-bezier(.3,1.7,.5,1) backwards}.rkh .hti canvas:nth-child(1){animation-delay:.18s}.rkh .hti canvas:nth-child(2){animation-delay:.3s}.rkh .hti canvas:nth-child(3){animation-delay:.42s}.rkh .hti canvas:nth-child(4){animation-delay:.54s}.rkh .hti canvas:nth-child(5){animation-delay:.66s}@keyframes htP{from{transform:scale(0) rotate(-30deg)}}
.rkh+.rinci li,.rkh+.rinci~.rzk li,.rkh+.rinci~.kbr{animation:brN .34s ease-out backwards}.rkh+.rinci li:nth-child(1){animation-delay:.75s}.rkh+.rinci li:nth-child(2){animation-delay:.85s}.rkh+.rinci li:nth-child(3){animation-delay:.95s}.rkh+.rinci~.rzk li,.rkh+.rinci~.kbr{animation-delay:1.05s}@keyframes brN{from{opacity:0;transform:translateY(12px)}}
#lapis{animation:lpM .16s ease-out}@keyframes lpM{from{background:rgba(75,33,54,0)}}
#lapis.pg[hidden]{display:grid!important;pointer-events:none;animation:lpK .15s ease-in both}@keyframes lpK{to{background:rgba(75,33,54,0)}}
#lapis.pg #sheet{animation:shK .15s ease-in both}@keyframes shK{to{opacity:0;transform:translateY(30px) scale(.95)}}
#dlg.pg[hidden]{display:flex!important;pointer-events:none;animation:dgK .14s ease-in both}#dlg.pg section{animation:shK .14s ease-in both}@keyframes dgK{to{background-size:100% 0;opacity:0}}
#dock,#tray{animation:bwM .24s cubic-bezier(.2,1.35,.45,1)}@keyframes bwM{from{transform:translateY(46px);opacity:0}}
#tip{animation:tpM .26s cubic-bezier(.2,1.4,.5,1)}@keyframes tpM{from{opacity:0;translate:0 -14px}}
#hud.gtg #quest{position:relative;padding-bottom:9px}#hud.gtg #quest::before{content:"";position:absolute;left:12px;right:12px;bottom:4px;height:4px;border-radius:4px;background:linear-gradient(var(--talas),var(--talas)) 0/var(--pq,0%) 100% no-repeat #f3dfe2;transition:background-size .4s}
#nlv{position:fixed;inset:0;z-index:9;pointer-events:none;display:grid;place-items:start center;padding:calc(clamp(92px,40vh - 160px,230px) + var(--sat)) 18px 0}#nlv section{position:relative;display:grid;justify-items:center;gap:5px;width:min(100%,320px);background:var(--santan);border-radius:26px;padding:0 18px 18px;margin-top:52px;text-align:center;box-shadow:0 6px 0 var(--muda),0 12px 0 var(--lapis),0 26px 34px rgba(75,33,54,.32);animation:nlM .46s cubic-bezier(.2,1.6,.45,1)}
#nlv .bt{position:relative;width:118px;height:118px;margin:-64px 0 -12px;animation:nlB .7s .05s cubic-bezier(.25,1.7,.45,1) backwards}#nlv .bt canvas{width:100%;height:100%;filter:drop-shadow(0 5px 0 rgba(75,33,54,.22))}#nlv .bt b{position:absolute;inset:7px 0 0;display:grid;place-items:center;font:400 38px/1 "Cherry Bomb One",sans-serif;color:var(--ink)}
#nlv h2{font-size:32px}#nlv p{margin:0;font-weight:700;line-height:1.35;text-wrap:balance}#nlv small{font-size:14px;color:var(--soft);font-weight:600}
#nlv .sn{position:absolute;left:50%;top:calc(clamp(92px,40vh - 160px,230px) + var(--sat) + 45px);width:340px;height:340px;margin:-170px;border-radius:50%;background:repeating-conic-gradient(rgba(255,236,170,.85) 0 12deg,transparent 12deg 30deg);-webkit-mask:radial-gradient(closest-side,#000 20%,transparent);mask:radial-gradient(closest-side,#000 20%,transparent);animation:nlS 9s linear infinite,nlO .4s ease-out}
@keyframes nlM{from{opacity:0;transform:translateY(-46px) scale(.7)}}@keyframes nlB{from{transform:scale(0) rotate(-80deg)}}@keyframes nlS{to{rotate:360deg}}@keyframes nlO{from{opacity:0}}
#nlv.pg[hidden]{display:grid!important}#nlv.pg section{animation:shK .22s ease-in both}#nlv.pg .sn{opacity:0;transition:opacity .2s}
@media(max-height:480px) and (orientation:landscape){#nlv{padding:14px 0 0 calc(12px + var(--sal));place-items:start}#nlv section{width:min(38%,300px)}#nlv .bt{width:84px;height:84px;margin-top:-44px}#nlv .bt b{font-size:28px}#nlv .sn{top:60px;left:min(19%,150px)}}
</style>`);
