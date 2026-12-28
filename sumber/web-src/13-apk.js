// ===================================================================
// VERSI APLIKASI (Play Store): dimuat hanya kalau window.APK. Tanpa mabar, tanpa mikrofon.
// ===================================================================
if(window.APK){
document.head.insertAdjacentHTML('beforeend',`<style>#brg{grid-column:3;grid-row:2;justify-self:end;display:flex;gap:8px}#brg button{height:44px;padding:0 12px 0 6px;display:flex;align-items:center;gap:5px;font-size:15px}#brg canvas{width:32px;height:32px}</style>`);
$('#hud').insertAdjacentHTML('beforeend',`<div id="brg"><button id="tobrol" class="kue" aria-label="Emot">${ic('ui:emot')}</button></div>`);
$('#tobrol').onclick=()=>{audio();X.klik();if(!mode||mode==='makan')trayEmot()};
simpanDi='perangkat ini';
// Tombol kembali Android: tutup dulu yang paling atas, keluar aplikasi paling akhir.
let jaga=0,keluarT=0;const pasangJ=()=>{if(!jaga){jaga=1;history.pushState({buntel:1},'')}};
function kembaliA(){
  if(!$('#iklan').hidden||tirai)return 1;
  if(!$('#dadah').hidden)return 0;
  if(!$('#lapis').hidden){X.klik();tutup();return 1}
  if(!$('#menuhp').hidden){menuHp();return 1}
  if(DLG){DLG.lanjut();return 1}
  if(!$('#tray').hidden){X.klik();scene.batal?scene.batal():tray();return 1}
  if(!$('#back').hidden){$('#back').click();return 1}
  if(sceneName==='judul'&&!$('#menu').hidden||sceneName==='home'||sceneName==='judul'){if(Date.now()-keluarT<2600)return 0;keluarT=Date.now();simpan();toast('Tekan kembali sekali lagi buat keluar. Sudah tersimpan.');return 1}
  if((sceneName==='yard'||sceneName==='desa')&&!mode){X.klik();pergi('home')}
  return 1}
addEventListener('popstate',()=>{jaga=0;if(kembaliA())pasangJ();else history.back()});
addEventListener('pointerdown',pasangJ,true);addEventListener('keydown',pasangJ,true)}
