// ARAH LAYAR (Pengaturan, bagian Layar): 'tegak' atau 'datar'. Otomatis = berkas ini langsung selesai dan gamenya jalan seperti biasa.
// Gamenya dibuka di dalam bingkai, lalu bingkainya yang diputar. Tidak memakai screen.orientation.lock, karena itu bikin HP Xiaomi macet.
// Dua kali gagal kebuka = balik sendiri ke Otomatis, jadi pemain tidak mungkin terkunci di layar kosong.
(function(){
  if(window.top!==window.self)return;
  var K='buntel-layar',a='',n=0;
  try{a=localStorage.getItem(K)||'';n=+localStorage.getItem(K+'-coba')||0;
    if(a!=='tegak'&&a!=='datar')return;
    if(n>1){localStorage.removeItem(K);localStorage.removeItem(K+'-coba');return}
    localStorage.setItem(K+'-coba',n+1)}catch(e){return}
  // sisa halamannya (seluruh game) dijadikan tulisan biasa, jadi tidak ada yang jalan dobel. Gamenya jalan di bingkai
  document.write('<body><plaintext id="sisa" hidden>');
  var D=document,H=D.documentElement,B=D.body||H.appendChild(D.createElement('body')),f=D.createElement('iframe'),u=D.createElement('div'),siap=0,sisi=+(localStorage.getItem(K+'-sisi')||1)||1,tb=+(localStorage.getItem(K+'-tb')||1)||1,pt=0;
  var gy=D.createElement('style');gy.textContent='html,body{margin:0;height:100%;overflow:hidden;background:#ff9fb4;touch-action:none;overscroll-behavior:none}iframe{position:fixed;left:0;top:0;border:0;transform-origin:0 0;display:block}#tepi{position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}';
  (D.head||H).appendChild(gy);u.id='tepi';B.appendChild(u);
  f.title='Kampung Buntel';f.allow='autoplay; fullscreen; microphone; screen-wake-lock; web-share; clipboard-write; clipboard-read; payment';f.allowFullscreen=true;
  function ukur(){
    var W=innerWidth,T=innerHeight,lebar=W>T,o=window.screen&&screen.orientation,s=o&&o.angle!=null?o.angle:+window.orientation||0;s=(s%360+360)%360;
    // sisi HP yang terakhir di bawah diingat, supaya gambarnya tidak kebalik waktu pindah posisi
    if(lebar&&(s===90||s===270)){var q=s===270?-1:1;if(q!==sisi){sisi=q;try{localStorage.setItem(K+'-sisi',q)}catch(e){}}}
    pt=a==='tegak'&&lebar?(s===270?90:-90)*tb:a==='datar'&&!lebar?90*sisi:0;
    f.style.width=(pt?T:W)+'px';f.style.height=(pt?W:T)+'px';
    f.style.transform=pt===90?'translate('+W+'px,0) rotate(90deg)':pt===-90?'translate(0,'+T+'px) rotate(-90deg)':'none';
    tepi()}
  // jarak aman dari poni kamera ikut diputar
  function tepi(){if(!siap)return;var c=getComputedStyle(u),p=[c.paddingTop,c.paddingRight,c.paddingBottom,c.paddingLeft],r=pt===90?[p[1],p[2],p[3],p[0]]:pt===-90?[p[3],p[0],p[1],p[2]]:p;
    try{var e=f.contentDocument.documentElement;['--sat','--sar','--sab','--sal'].forEach(function(k,i){e.style.setProperty(k,r[i])});e.classList.toggle('kbp',!!pt);f.contentWindow.dispatchEvent(new Event('resize'))}catch(_){}}
  window.KB_LAYAR={
    siap:function(){siap=1;try{localStorage.removeItem(K+'-coba')}catch(e){}tepi()},
    ubah:function(k){a=k;ukur()},
    balik:function(){var t=a==='tegak';if(t)tb=-tb;else sisi=-sisi;try{localStorage.setItem(K+(t?'-tb':'-sisi'),t?tb:sisi)}catch(e){}ukur()},
    putar:function(){return pt}};
  addEventListener('resize',ukur);addEventListener('orientationchange',function(){ukur();setTimeout(ukur,300)});
  if(window.screen&&screen.orientation&&screen.orientation.addEventListener)screen.orientation.addEventListener('change',ukur);
  addEventListener('focus',function(){try{f.contentWindow.focus()}catch(e){}});
  D.addEventListener('DOMContentLoaded',function(){var s=D.getElementById('sisa');if(s)s.remove()});
  f.onload=function(){try{f.contentWindow.focus()}catch(e){}};
  ukur();f.src=location.href;B.appendChild(f);
  setTimeout(function(){if(!siap){try{localStorage.removeItem(K);localStorage.removeItem(K+'-coba')}catch(e){}location.reload()}},30000)
})();
