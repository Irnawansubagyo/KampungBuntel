// Khusus versi web mandiri: pasang di layar utama + main tanpa internet
{let undang=null;const app=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();undang=e});addEventListener('appinstalled',()=>{undang=null;toast('Kampung Buntel terpasang di layar utama.')});
window.WEB={tombol:()=>window.APK||app()||self!==top?'':undang?'<button data-a="pasang">Pasang di layar utama <b>Pasang</b></button>':ios?'<p style="margin:4px 0">Biar jadi aplikasi di iPhone: tekan Bagikan di Safari, lalu pilih Tambah ke Layar Utama.</p>':''};
AKSI.pasang=()=>{if(!undang)return;const u=undang;undang=null;u.prompt();u.userChoice.finally(()=>lembar.segar())};
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register(AKAR+'sw.js').then(()=>BHS_==='en'&&navigator.serviceWorker.ready.then(r=>r.active.postMessage('en'))).catch(()=>{}));
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}
