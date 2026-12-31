// ===================================================================
// IKLAN 5 DETIK sebelum petunjuk kebuka atau upah digandakan.
// Isinya iklan bohongan warga kampung. Kalau nanti punya akun iklan sungguhan,
// isi window.IKLAN_ASLI dengan fungsi yang mengembalikan Promise (true = ditonton sampai habis).
// ===================================================================
const IKLAN=[
 ['Klepon Mbak Sri','Digigit muncrat, dikunyah senyum.','Buka tiap hari, kecuali kalau lupa.','#4c9a5b','fd:klepon','sri'],
 ['Toko Mang Udin','Murah itu relatif. Kami relatif.','Kembalian boleh permen.','#7f61c4','ui:toko',null],
 ['Sandal Kiri Official','Kanannya dijual terpisah.','Tersedia ukuran kiri, kiri banget, dan agak kiri.','#3f8fd8','tm:sandal','ucup'],
 ['Bakso Mang Bakso','Ting ting ting.','Itu aja iklannya.','#e5533b','fd:bakso',null],
 ['Kursus Balap Karung','Bareng Dek Ucup. Lulus dijamin jatuh.','Karung bawa sendiri.','#f0a23a','ui:balap','ucup'],
 ['Sabun Kinclong','Lalat pun minta maaf.','Sudah diuji ke Wak Kosim. Ayamnya ikut wangi.','#e2577a','ui:sabun','kumis'],
 ['Orkes Satu Lagu','Siap panggil: hajatan, sunatan, dan tanpa alasan.','Bonus ayam nyasar.','#5b2f86','it:orgen','kumis'],
 ['Durian Tanpa Duri','Tinggal pegang, langsung kecewa.','Ternyata nangka.','#7fa03a','fd:durian','rt'],
 ['Empang Wak Kosim','Ikannya senyum. Kamu juga harus.','Dilarang mancing keributan.','#2f8f83','ui:pancing','kumis'],
 ['Genteng Bu RT','Bocor? Itu fitur, bukan cacat.','Konsultasi gratis, dimarahin juga gratis.','#b5533c','ui:rumah','rt']];
document.head.insertAdjacentHTML('beforeend',`<style>
#iklan{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:16px;background:rgba(75,33,54,.72)}
#iklan section{width:min(100%,430px);background:var(--santan);border-radius:26px;overflow:hidden;box-shadow:0 6px 0 var(--muda),0 12px 0 var(--lapis),0 30px 40px rgba(75,33,54,.5);text-align:center}
#iklan canvas{display:block;width:100%;aspect-ratio:43/30}#iklan h2{font-size:27px;padding:16px 18px 4px}#iklan p{margin:0;padding:0 20px;font-weight:800;font-size:17px}#iklan small{display:block;padding:4px 20px 14px;color:var(--soft);font-size:14px}
#iklan footer{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:0 18px 20px}#iklan footer span{font-size:13px;font-weight:800;color:var(--soft);text-align:left}#iklan footer button{min-width:150px}
#iklan .bar{height:8px;background:var(--muda)}#iklan .bar i{display:block;height:100%;background:var(--talas);width:0}
.ikl{margin-top:10px;min-height:44px;padding:4px 16px 4px 8px;border-radius:13px;background:var(--kunyit);font-weight:800;display:inline-flex;align-items:center;gap:6px}.ikl canvas{width:34px;height:34px;flex:none;margin:0!important}.ikl span{text-align:left;line-height:1.15}.ikl small{display:block;font-size:13px;font-weight:500}</style>`);
const KTSIAR=window.APK?'siaran warga':'iklan';
document.body.insertAdjacentHTML('beforeend','<div id="iklan" role="dialog" aria-modal="true" aria-label="'+KTSIAR+'" hidden><section><canvas width="860" height="600"></canvas><div class="bar"><i></i></div><h2></h2><p></p><small></small><footer><span>'+(window.APK?'Siaran':'Iklan')+' warga<br>Kampung Buntel</span><button class="kue utama" disabled></button></footer></section></div>');
UI.putar=c=>{S(c,rr(-40,-30,80,60,12),'#7f61c4',5);F(c,P('M-13,-17L20,0L-13,17Z'),'#fff8ee')};
let iklT=-1;
// t = tulisan tombol sesudah iklannya selesai
function iklan(t_='Buka petunjuk'){if(S_&&S_.ni)return Promise.resolve(true);if(window.IKLAN_ASLI)return Promise.resolve(window.IKLAN_ASLI()).catch(()=>true);const w=$('#iklan');if(!w.hidden)return Promise.resolve(false);let i;do i=R()*IKLAN.length|0;while(i===iklT);iklT=i;const[n,s,k,wr,gb,or]=IKLAN[i],b=w.querySelector('button'),c=w.querySelector('canvas').getContext('2d'),t0=performance.now(),dur=(window.IKLAN_CEPAT||5)*1000;
  w.querySelector('h2').textContent=n;w.querySelector('p').textContent=s;w.querySelector('small').textContent=k;w.hidden=false;b.disabled=true;[523,659,784,659,1047].forEach((f,j)=>nada(f,.2,'triangle',.2,0,j*.16));
  return new Promise(res=>{let hd=0,lalu=t0;const jln=t=>{if(w.hidden)return;requestAnimationFrame(jln);if(document.hidden)return;if(t-lalu>1000)hd+=t-lalu;lalu=t;const u=(t-t0-hd)/1000,sisa=dur/1000-u;
    c.setTransform(1,0,0,1,0,0);F(c,rr(0,0,860,600),wr);c.save();c.translate(430,330);c.rotate(u*.25);for(let j=0;j<14;j+=2){const a=j*TAU/14,q=(j+1)*TAU/14;F(c,pg(0,0,cos(a)*700,sin(a)*700,cos(q)*700,sin(q)*700),lt(wr,.16))}c.restore();
    c.save();c.translate(or?330:430,300+sin(u*3)*14);c.rotate(sin(u*2.2)*.09);const z=Math.min(1,u*3);c.globalAlpha=.25;F(c,el(0,0,190*z),'#fff');c.globalAlpha=1;ikon(c,gb,300*z);c.restore();
    if(or){c.save();c.translate(660,560-abs(sin(u*5))*44);const N=NPCD[or];c.scale(1.9*N.s,1.9*N.s);drawPet(c,mini(N,{noSh:1,eye:'happy',arm:1,t:u,tw:u*9,dir:-1,fx:-.4,mo:abs(sin(u*9))*.6}));c.restore()}
    w.querySelector('.bar i').style.width=clamp(u/(dur/1000)*100,0,100)+'%';if(sisa>0)b.textContent='Tunggu '+Math.ceil(sisa);else if(b.disabled){b.disabled=false;b.textContent=t_;X.ting()}};
   requestAnimationFrame(jln);b.onclick=()=>{if(b.disabled)return;w.hidden=true;X.klik();res(true)}})}
