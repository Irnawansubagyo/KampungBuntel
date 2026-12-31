// ===================================================================
// KOTAK DIALOG, PERKENALAN, DAN TUTORIAL SINGKAT
// ===================================================================
document.head.insertAdjacentHTML('beforeend',`<style>
#dlg{position:fixed;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:12px calc(12px + var(--sar)) calc(24px + var(--sab)) calc(12px + var(--sal));background:linear-gradient(rgba(75,33,54,0) 35%,rgba(75,33,54,.5))}
#dlg section{width:100%;max-width:640px;background:var(--santan);border-radius:24px;box-shadow:0 6px 0 var(--muda),0 12px 0 var(--lapis),0 20px 26px rgba(75,33,54,.4);padding:14px 16px 16px;display:grid;grid-template-columns:92px minmax(0,1fr);gap:4px 14px;animation:naik .2s cubic-bezier(.2,1.5,.5,1);max-height:100%;overflow-y:auto}
#dlg .mk{width:92px;height:92px;border-radius:22px;background:var(--muda);grid-row:1/3}
#dlg h3{font-size:23px;color:var(--talas);align-self:end}#dlg section>p{margin:0;font-weight:800;font-size:17px;line-height:1.4;min-height:72px;grid-column:2}
#dlg .bw{grid-column:1/-1;display:grid;gap:10px;margin-top:6px}#dlg .bw:empty{display:none}
#dlg .hdh{padding:10px 12px}#dlg .jdc{font:400 22px/1.2 "Cherry Bomb One",sans-serif;margin:0}
#dlg .sjc{margin:-6px 0 0;font-weight:800;line-height:1.3}
#dlg .tb{display:flex;gap:12px;flex-wrap:wrap}#dlg .tb button{flex:1 1 auto;min-height:48px;padding:6px 16px}
#dlg .lj{justify-self:end;font-size:14px;font-weight:800;color:var(--soft)}
#lewati{position:fixed;right:calc(14px + var(--sar));top:calc(14px + var(--sat));z-index:9;min-height:44px;padding:0 18px;border-radius:14px;background:rgba(75,33,54,.82);color:var(--santan);font-weight:800}
.kcs{display:flex;gap:8px;justify-content:center}.kcs span{display:grid;justify-items:center;font-size:13px;font-weight:800;gap:2px;flex:1;max-width:96px;background:rgba(255,255,255,.6);border-radius:14px;padding:6px 2px}.kcs canvas{width:44px;height:44px}.kcs span{position:relative}.kcs .maaf{background:#dff0d8}.kcs .maaf::after{content:"";position:absolute;right:9px;top:6px;width:7px;height:13px;border:solid #2f7d43;border-width:0 4px 4px 0;transform:rotate(42deg)}
#tip{position:fixed;left:50%;transform:translateX(-50%);top:calc(188px + var(--sat));z-index:4;width:min(94%,440px);background:var(--kunyit);border-radius:20px;box-shadow:0 4px 0 #d99a10,0 12px 18px rgba(75,33,54,.3);padding:10px 12px;display:flex;gap:10px;align-items:center;font-weight:800;line-height:1.3;pointer-events:none}
@keyframes nongolH{0%{opacity:0;transform:scale(.6)}60%{opacity:1;transform:scale(1.08)}100%{transform:none}}
body.tut:not(.tut-st) #stats,body.tut:not(.tut-jm) #jamku,body.tut:not(.tut-ms) #misi{visibility:hidden}body.tut-st #stats,body.tut-jm #jamku,body.tut-ms #misi{animation:nongolH .38s ease-out}body.tut .hsa,body.tut .hsg{display:none}
@media(min-height:481px),(orientation:portrait){body.tut #tip{top:calc(76px + var(--sat))}body.tut.tut-st #tip{top:calc(120px + var(--sat))}body.tut.tut-st #tip[data-bk=st]{top:calc(190px + var(--sat))}body.tut.tut-st #tip[data-bk=jm]{top:calc(146px + var(--sat))}body.tut.tut-st #tip[data-bk=ms]{top:calc(246px + var(--sat))}}
#tip canvas{width:52px;height:52px;flex:none;border-radius:14px;background:rgba(255,255,255,.55)}#tip span{flex:1}#tip small{display:block;font-size:13px;opacity:.75}#tip button{pointer-events:auto;flex:none;min-height:44px;padding:4px 14px;border-radius:13px;background:var(--santan);font-weight:800}
@media(max-height:480px) and (orientation:landscape){#tip{top:calc(72px + var(--sat));left:calc(12px + var(--sal));transform:none;width:min(46%,320px);font-size:14px}#dlg section>p{min-height:48px}#dlg .mk{width:68px;height:68px}#dlg section{grid-template-columns:68px minmax(0,1fr)}}
</style>`);
document.body.insertAdjacentHTML('beforeend','<div id="dlg" role="dialog" aria-modal="true" hidden><section><canvas class="mk" width="184" height="184"></canvas><h3></h3><p aria-live="polite"></p><div class="bw"></div></section></div><div id="tip" role="status" hidden></div>');
let DLG=null;
UI.aku=c=>{c.translate(0,48);c.scale(.5,.5);drawPet(c,mini({d:S_.d,wear:S_.wear},{noSh:1,eye:'happy'}))};
const kotakKunci=()=>`<div class="kcs">${WARGA.map(k=>`<span class="${S_.kunci[k]?'maaf':''}">${ic((S_.kunci[k]?'':'~')+'np:'+k)}${nW(k).split(' ')[1]}</span>`).join('')}</div>`;
// o: ic gambar, nm nama, t baris teks, b tombol di baris terakhir [[nilai, tulisan]], p pet yang ngomong,
// jd judul misi, h hadiah, dapat = hadiahnya sudah di tangan, kc potongan kunci, gl gelar, kp kotak kunci
// kalau pemain lagi buka toko atau buku, obrolannya nunggu sampai jendelanya ditutup
async function antreD(){const my=tok;while(!$('#lapis').hidden||DLG||tirai){await new Promise(r=>setTimeout(r,250));if(tok!==my)return false}return true}
function dialog(o){if(!$('#lapis').hidden)return antreD().then(ok=>ok?dialog(o):'');return new Promise(r=>{if(DLG)DLG.tutup('');tahan(70);const w=$('#dlg'),T_=Array.isArray(o.t)?o.t:[o.t],q=w.querySelector('p'),bw=w.querySelector('.bw');let i=-1,n=0,t0=0;
  w.querySelector('h3').textContent=o.nm;const m=w.querySelector('.mk').getContext('2d');m.setTransform(1,0,0,1,0,0);m.clearRect(0,0,184,184);m.translate(92,92);ikon(m,o.ic,170);
  const D=DLG={o,tutup(v){if(DLG!==D)return;DLG=null;pamitJ(w,140);w.hidden=true;document.body.classList.remove('dlg');ukurBawah();if(o.p)o.p.mo=0;r(v)},
   lanjut(){if(n<T_[i].length){n=T_[i].length;q.textContent=T_[i];akhir_();return}if(i<T_.length-1)baris();else if(!o.b)D.tutup('ok')},
   step(dt){if(i<0||n>=T_[i].length)return;t0+=dt;const k=Math.min(T_[i].length,Math.floor(t0*46));if(k>n){if((k>>2)!==(n>>2)&&T_[i][k-1]!==' ')nada((330+R()*120)*(o.p?o.p.pitch:1),.05,'triangle',.11,(R()-.4)*120);n=k;q.textContent=T_[i].slice(0,n);if(o.p)o.p.mo=abs(sin(T*15))*.55;if(n>=T_[i].length)akhir_()}}};
  const akhir_=()=>{if(o.p)o.p.mo=0;if(i<T_.length-1||!o.b){bw.innerHTML='<span class="lj">Ketuk buat lanjut</span>';return}
   const h=o.h?teksHadiah(o.h):'',e=(o.kc?`<li>${ic('ui:kcp')}Cap maaf</li>`:'')+(o.gl?`<li>${ic('ui:bintang')}Gelar ${esc(o.gl)}</li>`:'');
   bw.innerHTML=(o.jd?`<p class="jdc">${esc(o.jd)}</p>`:'')+(o.sj?`<p class="sjc">${esc(o.sj)}</p>`:'')+(o.kp?kotakKunci():'')+(h||e?`<ul class="hdh">${h+e}</ul>`:'')+`<div class="tb">${o.b.map(([v,x],j)=>`<button class="kue${j?'':' utama'}" data-v="${v}">${x}</button>`).join('')}</div>`;lukis(bw)};
  const baris=()=>{i++;n=0;t0=0;q.textContent='';bw.innerHTML='';X.klik()};
  o.jln||me&&me.stop();tray();w.classList.remove('pg');w.hidden=false;document.body.classList.add('dlg');baris();ukurBawah()})}
new ResizeObserver(ukurBawah).observe($('#dlg section'));
$('#dlg').addEventListener('click',e=>{if(!DLG)return;const b=e.target.closest('[data-v]');audio();if(b){X.klik();DLG.tutup(b.dataset.v)}else if(!e.target.closest('.tb'))DLG.lanjut()});
addEventListener('keydown',e=>{if(!DLG||e.repeat)return;if(e.key===' '||e.key==='Enter'){if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#dlg'))return;e.preventDefault();e.stopImmediatePropagation();const b=$('#dlg .tb button');b?DLG.tutup(b.dataset.v):DLG.lanjut()}else if(e.key==='Escape'){e.stopImmediatePropagation();const b=[...document.querySelectorAll('#dlg .tb button')].pop();b?DLG.tutup(b.dataset.v):DLG.lanjut()}},true);

// ---------- tutorial ----------
// tiap langkah selesai begitu pemain melakukannya; tidak ada yang mengunci layar
let TUT=null;
const LANGKAHT=[
 {t:()=>`${S_.nama} belum makan dari kemarin. Tekan Makan, terus geser makanannya ke mulutnya.`,ev:'makan',arah:()=>HINT.makan.arah()},
 {t:()=>'Elus biar dia tenang. Tahan jarimu di badannya, usap bolak-balik.',ev:'elus',arah:()=>HINT.elus.arah()},
 {t:()=>`Udah bisa berdiri. Ketuk lantai, ${S_.nama} bakal nyoba jalan ke situ.`,ev:'jalan',arah:()=>me.path?null:pt(cam.x+VW*.3,775)},
 {t:()=>'Lantaimu berantakan. Ketuk satu sampah buat dibersihin.',ev:'sampah',arah:()=>HINT.sampah.arah(),bila:()=>S_.smp.length>0},
 {t:()=>'Lingkaran di atas itu keadaannya. Kalau isinya menyusut, berarti minta diurus.',ok:1,bk:'st',arah:()=>({el:$('#stats')})},
 {t:()=>'Ini hari kalian. Tiap kegiatan makan jam dan tenaga, jadi nggak semuanya muat dalam sehari. Pilih yang penting.',ok:1,bk:'jm',arah:()=>({el:$('#jamku')})},
 {t:()=>'Kalau sudah malam, tekan Tidur. Lewat tengah malam dia bisa ketiduran di mana saja.',ok:1,arah:()=>({el:tDock('Tidur')})},
 {t:()=>'Kalau dapat misi, catatannya ada di buku ini. Nggak bakal nongol di layar, kecuali kamu pin.',ok:1,bk:'ms',arah:()=>({el:$('#quest')})}];
// layar atas dibuka satu-satu: selama belajar cuma ada yang lagi dijelaskan
function tutHud(){const B=document.body.classList;B.toggle('tut',!!TUT);for(const k of['st','jm','ms'])B.toggle('tut-'+k,!!TUT&&LANGKAHT.findIndex(a=>a.bk===k)<=TUT.i)}
function tutTampil(){const w=$('#tip');w.style.top='';tutHud();if(!TUT){w.hidden=true;return}const a=LANGKAHT[TUT.i];w.dataset.bk=a.bk||'';w.innerHTML=`${ic('ui:aku')}<span>${esc(a.t())}<small>${TUT.i+1} dari ${LANGKAHT.length}</small></span><button>${a.ok?'Oke':'Lewati'}</button>`;w.hidden=false;lukis(w);w.querySelector('button').onclick=()=>{audio();X.klik();a.ok?tutMaju():tutUsai(1)};PD={f:a.arah,t:0}}
function tutMaju(){if(!TUT)return;do TUT.i++;while(LANGKAHT[TUT.i]&&LANGKAHT[TUT.i].bila&&!LANGKAHT[TUT.i].bila());if(TUT.i>=LANGKAHT.length)return tutUsai();tutTampil()}
const tutEmit=ev=>{if(TUT&&LANGKAHT[TUT.i].ev===ev&&!TUT.tg){const u=TUT;u.tg=1;X.ting();PD=null;$('#panah').hidden=true;jeda(ev==='makan'||ev==='sampah'?1.3:.8).then(()=>{if(TUT!==u)return;u.tg=0;if(ev==='makan'&&mode==='makan'&&scene.batal)scene.batal();tutMaju()})}};
async function tutUsai(lewat){TUT=null;tutTampil();PD=null;$('#panah').hidden=true;const baru_=!S_.tut;S_.tut=1;simpan();const my=tok;if(sceneName!=='home'||!baru_)return;
 await jeda(lewat?1.2:.8);if(tok!==my||mode||DLG)return;
 // tetangga pertama yang nongol: Bu RT, yang ternyata sudah kenal
 const p=tamu=npc('rt',{x:Hm.W-150,y:660,spd:250});tamu.tl=1;X.tepuk();p.talk('Permisi! Rame amat di sini.',2);p.walk(Hm.tgh+105,752).then(()=>{p.dir=-1});me.walk(Hm.tgh-95,762).then(()=>{me.dir=1});await jeda(2.2);if(tok!==my||tamu!==p)return;
 if(S_.crt.rt.s===0&&S_.crt.rt.i===0)await tawarCerita('rt',p,crtDef('rt'),1);if(tok!==my||tamu!==p)return;
 p.talk('Warga lain juga kesal sama dia. Nanti minta maaf satu-satu, ya.',3.6);await jeda(3);toast('Tujuan kalian: minta maaf ke 4 warga.',1);if(tok!==my||tamu!==p)return;await p.walk(Hm.W-130,645);if(tamu===p)tamu=null}
const mauSambut=ms=>S_.tut||setTimeout(()=>{if(sceneName==='home'&&!tamu&&!mode&&!DLG&&!S_.tut)sambutan()},ms);
// malam pertama di rumah. Bisa diulang dari Pengaturan
async function sambutan(){const my=tok;ayamT=90;me.stop();aiT=14;const ul=S_.tut,sm=(()=>{try{return sessionStorage.getItem('buntel-semalam')==='1'}catch(e){return false}})();
 const v=await dialog({ic:'ui:rumah',nm:ul?'Belajar lagi':'Sampai di rumah',t:ul?['Nggak ada yang ingat semuanya sekali dengar. Kita ulangi pelan-pelan.']:['Ini gubukmu. Bocor di mana-mana, tapi sekarang ada yang nemenin.',sm?`Semalam aja, katamu. ${S_.nama} sudah milih pojokan.`:`${S_.nama} langsung milih pojokan yang nggak kena tetesan.`,'Dia masih lemes. Rawat pelan-pelan, ya. Mau diajari caranya?'],b:[['ya','Ajari, dong'],['','Aku bisa sendiri']]});
 if(tok!==my)return;if(v){TUT={i:0};tutTampil()}else tutUsai(1)}
AKSI.tutorial=()=>{tutup.f=null;tutup();if(mode&&scene.batal&&mode!=='rt')scene.batal();const f=()=>{if(sceneName==='home'&&!tamu&&!mode)sambutan();else toast('Selesaikan dulu yang ini.')};if(sceneName==='home')f();else{pergi('home');setTimeout(()=>{sceneName==='home'&&f()},1100)}};
