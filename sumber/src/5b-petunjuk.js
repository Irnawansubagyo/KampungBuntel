// ===================================================================
// PETUNJUK TUGAS: teks bantuan + panah yang mengantar pemain
// s = petunjuk pendek di bawah nama tugas, t = lengkap, arah = yang ditunjuk sekarang
// ===================================================================
// di HP beberapa tombol ngumpet di menu, jadi panahnya nunjuk ke menu dulu
const tunjukHp=e=>{if(e.offsetParent||!layarHp()||!['tobrol','tbareng','set'].includes(e.id))return e;return $('#menuhp').hidden?$('#lain'):$(`#menuhp [data-k="${e.id}"]`)};
const layarHp=()=>matchMedia(HPQ).matches;
const tDock=n=>{const b=[...$('#dock').children].find(b=>b.textContent.trim()===n&&!$('#dock').hidden);return b&&n==='Toko'&&!b.offsetParent?tDock('Hias'):b};
const diTray=q=>$('#tray').hidden?null:$('#tray '+q),diLembar=q=>$('#lapis').hidden?null:$('#isi '+q);
// antar cuma sekali, dan hanya kalau pemain menekan Tunjukkan. Sesudah itu pemain bebas ke mana saja.
const ke=(n,a)=>{if(sceneName===n)return false;if(PD&&PD.antar&&!tirai){PD.antar=0;pergi(n,a)}return true};
const pt=(x,y,o={})=>({x,y,...o});
// nunjuk ke warga: yang lagi kelihatan di jalan, atau pintu rumahnya kalau dia di dalam. L_ = siapa saja yang boleh
function arahW(L_=WARGA){if(!L_.length)L_=WARGA;if(sceneName==='tamu'&&tamu)return L_.includes(tamu.id)?{el:tDock('Ngobrol')}:{el:tDock('Pulang')};if(ke('desa','kumis')||mode||me.path)return;
 const n=ADEGAN.desa.o.filter(o=>L_.includes(o.id)&&!o.plg).sort((a,b)=>abs(a.x-me.x)-abs(b.x-me.x))[0];if(n)return pt(n.x,n.y-230*n.s);const k=L_.find(k=>RT_[k]&&posW(k)===null&&lagiBuka(k));return k?pt(TEMPAT.find(t=>t.n===k).x,548):null}
const kurangRT=()=>syarat().find(a=>!a.ok);
const lombaArah=k=>()=>{const b=diLembar(`[data-a="lomba|${k}"]`);if(b)return{el:b};if(/krupuk|balap|lari/.test(sceneName)||ke('desa','lapangan'))return;return{el:tDock('Lomba')}};
const HINT={
 makan:{s:'Tekan Makan di bawah',t:()=>`Di rumah, tekan Makan. Geser makanannya sampai ke mulut ${S_.nama}. Kalau dapur kosong, beli di Toko.`,arah(){if(me.makan||ke('home'))return;const f=diTray('[data-f]');return f?{el:f,seret:me}:diTray('[data-toko]')?{el:diTray('[data-toko]')}:{el:tDock('Makan')}}},
 mandi:{s:'Tekan Mandi di bawah',t:()=>`Di rumah, tekan Mandi. Gosok ${S_.nama} pakai sabun sampai penuh busa, lalu bilas pakai gayung sampai busanya habis.`,arah(){if(ke('home'))return;return mode==='mandi'?me.bz?pt(me.x+sin(T*5)*46,me.y-150):null:{el:tDock('Mandi')}}},
 elus:{s:'Usap badannya bolak-balik',t:()=>`Tahan jari atau mouse di badan ${S_.nama}, lalu usap bolak-balik sampai keluar hati beberapa kali.`,arah(){if(!me.kena||tirai)return;return mode?null:pt(me.x+sin(T*6)*50,me.y-me.z-150*me.s)}},
 gali:{s:'Ketuk rumput di halaman',t:()=>'Pergi ke Halaman, lalu ketuk rumput di antara rumah dan kebun. Sehari bisa gali 8 kali.',arah(){if(ke('yard'))return;return gali||me.path?null:pt(640,750)}},
 beli:{s:'Tekan Hias, lalu Beli',t:()=>'Di rumah, tekan Hias lalu Beli, buka kategorinya, dan pilih yang harganya cukup. Barangnya masuk gudang, tinggal dipajang.',arah(){const b=[...document.querySelectorAll('#isi [data-a^="beli|"]')].find(b=>!b.disabled&&!b.style.opacity);if(!$('#lapis').hidden)return b?{el:b}:diLembar('.ktg [data-a="tkf|nyaman"]')?{el:diLembar('.ktg [data-a="tkf|nyaman"]')}:null;if(!['home','desa'].includes(sceneName)&&ke('home'))return;return{el:diTray('[data-toko]')||tDock('Toko')}}},
 salam:{s:'Ketuk tetangga yang kamu temui',t:()=>'Di Kampung, ketuk tetangga yang kamu temui. Salaman pertama tiap hari jalan sendiri. Kalau dia lagi di rumah, ketuk rumahnya.',arah(){return arahW(WARGA.filter(k=>S_.salam[k]!==hariG()))}},
 ngobrol:{s:'Ketuk tetangga di kampung',t:()=>'Pergi ke Kampung, lalu ketuk tetangga yang lagi jalan. Bisa juga ngobrol di dalam rumah mereka.',arah(){return arahW()}},
 lomba:{s:'Tekan Lomba di kampung',t:()=>'Di Kampung, tekan Lomba lalu pilih Makan kerupuk. Geser jarimu, mulutnya ikut. Selama nempel di kerupuk, dia makan sendiri. Kalah pun tetap dihitung ikut.',arah:lombaArah('krupuk')},
 juara:{s:'Jadi nomor 1 di lomba apa saja',t:()=>'Menangkan lomba apa saja di Lapangan. Di makan kerupuk, tempel terus sampai lingkarannya penuh, nanti dia jadi lahap..',arah:lombaArah('krupuk')},
 juara_balap:{s:'Ketuk pas lingkarannya kuning',t:()=>S_.lv<3?'Balap karung kebuka di level 3. Main yang lain dulu biar naik level.':'Di Kampung, tekan Lomba lalu Balap karung. Ketuk tiap lingkarannya kuning, tepat waktu mendarat. Sebelah kiri layar lompat biasa, sebelah kanan lompat tinggi buat melewati rintangan.',arah(){return S_.lv<3?null:lombaArah('balap')()}},
 rt:{s:'Ketuk buat lihat syaratnya',t:()=>{const k=kurangRT();return k?`Tema sekarang: ${tema(S_.rt)[0]}. Yang belum: ${k.t.toLowerCase()}. ${k.k==='bau'?'Mandikan dulu.':k.k==='lumpur'?'Usap jejaknya di lantai.':k.k.startsWith('no')?'Simpan kelebihannya lewat Hias.':'Beli di Toko, lalu pajang lewat Hias.'}`:'Semua syarat sudah terpenuhi. Buka Misi, tab Bu RT, lalu tekan Panggil Bu RT.'},
  arah(){const k=kurangRT();if(!k){if(!$('#lapis').hidden&&!diLembar('[data-a="rt"]'))return null;if(!$('#lapis').hidden){const b=diLembar('[data-a="rt"]');return b?{el:b}:null}return ke('home')?null:{el:$('#quest')}}if(ke('home')||!$('#lapis').hidden)return;if(k.k==='bau')return HINT.mandi.arah();if(k.k==='lumpur'){const m=S_.lumpur[0];return pt(m.x,m.y-14)}if(k.k.startsWith('no'))return{el:tDock('Hias')};const g=Object.keys(S_.inv).find(i=>S_.inv[i]>0&&ITEM[i]&&ITEM[i].t.includes(k.k));return g?{el:diTray(`[data-pj="${g}"]`)||tDock('Hias')}:{el:diTray('[data-toko]')||tDock('Toko')}}},
 tanam:{s:'Ketuk gundukan tanah di kebun',t:()=>'Pergi ke Halaman, jalan ke kebun di sebelah kanan, lalu ketuk gundukan yang kosong dan pilih bibitnya.',arah(){if(ke('yard'))return;const b=diTray('[data-bn]:not(:disabled)');if(b)return{el:b};const i=S_.plot.findIndex(p=>!p);return i<0||me.path?null:pt(PLOT[i].x,PLOT[i].y-30)}},
 panen:{s:'Tanam, siram, lalu petik',t:()=>'Di Halaman, tanam bibit, terus siram tiap hari dengan mengetuk tanamannya. Kalau gambar buahnya muncul di atas, ketuk buat panen.',arah(){if(ke('yard')||me.path)return;const b=diTray('[data-bn]:not(:disabled)');if(b)return{el:b};let i=S_.plot.findIndex(p=>p&&umur(p)>=1);if(i<0)i=S_.plot.findIndex(p=>p&&!p.w);if(i<0&&!S_.plot.some(p=>p))i=0;return i<0?null:pt(PLOT[i].x,PLOT[i].y-(S_.plot[i]?130:30))}},
 bola:{s:'8 sundulan tanpa jatuh',t:()=>'Di rumah, tekan Main. Geser jari buat lari, ketuk buat lompat. Sundul bolanya 8 kali berturut-turut tanpa jatuh. Bola di tengah kepala mantulnya lurus.',arah(){return HINT.main.arah()}},
 ikan:{s:'Buka Peta, tekan Empang',t:()=>S_.lv<2?'Empang kebuka di level 2. Main yang lain dulu biar naik level.':'Di Kampung, tekan Peta, lalu Empang. Ketuk air di dekat bayangan ikan, tunggu tanda seru, lalu ketuk dan tahan buat menarik. Lepas dulu kalau ikannya ngamuk.',arah(){if(S_.lv<2)return;if(sceneName==='pancing'){if(!g||g.st!=='siap')return;const f=[...g.I].sort((a,b)=>abs(a.x-cam.x-VW/2)-abs(b.x-cam.x-VW/2))[0];return pt(clamp(f.x,360,940),f.y-14)}if(ke('desa','empang')||me.path)return;return tTempat('empang','Empang')}},
 album:{s:'Gali halaman atau mancing',t:()=>'Barang temuan kebanyakan terkubur di Halaman, jadi gali rumputnya. Ikan mas koki dan ban bekas cuma ada di Empang. Lihat koleksinya dengan menekan foto Buntel di pojok kiri atas.',arah(){return HINT.gali.arah()}},
 ayam:{s:'Tunggu di rumah, ketuk 3 kali',t:()=>'Ayam nyasar datang sendiri kalau kamu santai di dalam rumah, biasanya semenit dua menit sekali. Begitu masuk, ketuk ayamnya 3 kali.',arah(){if(ke('home'))return;return ayam&&!ayam.kb?pt(ayam.x,ayam.y-ayam.z-112):null}}};
const hintOf=q=>HINT[isiT(q)[1]]||null;
// ---------- panah ----------
document.body.insertAdjacentHTML('beforeend','<div id="panah" hidden aria-hidden="true"><canvas width="128" height="128"></canvas></div>');
{const c=$('#panah canvas').getContext('2d');c.translate(64,60);c.scale(1.25,1.25);const q=P('M-13,-40H13V-2H32L0,40L-32,-2H-13Z');L(c,q,'#4b2136',13);L(c,q,'#fff8ee',5);S(c,q,'#ffbf2e',6)}
let PD=null;
function pandu(q,antar){PD=q?{ev:q.e,t:0,q,antar}:null;if(!q)$('#panah').hidden=true}
function panduStep(dt){if(!PD)return;PD.t+=dt;if(PD.q&&(PD.t>45||mode==='rt'||(PD.q.w?!crtSama(PD.q):PD.q.c>=PD.q.n))){pandu();return}
  const e=$('#panah');if(tirai||pegang||DLG){e.hidden=true;return}let a=null;try{a=PD.f?PD.f():HINT[PD.ev].arah()}catch(_){}if(!a||a.el===undefined&&a.x===undefined||a.el===null){e.hidden=true;return}
  // contoh gerakan geser: panahnya jalan dari makanannya ke mulut yang dituju
  if(a.seret&&a.el){const r=a.el.getBoundingClientRect(),p=a.seret,q=clamp((PD.t*.8)%1.45,0,1),w=q*q*(3-2*q);if(!r.width){e.hidden=true;return}e.hidden=false;e.style.transform=`translate(${lerp(r.left+r.width/2,(p.x-cam.x)*SC,w)-32}px,${lerp(r.top,(p.y-p.z-100*p.s-H+VH)*SC,w)-62}px)`;return}
  if(a.el)a={...a,el:tunjukHp(a.el)};let x,y,bawah=0;if(a.el){if(!$('#lapis').hidden&&!a.el.closest('#sheet')){e.hidden=true;return}const r=a.el.getBoundingClientRect();if(!r.width){e.hidden=true;return}x=r.left+r.width/2;y=r.top;if(y<74){y=r.bottom;bawah=1}x=clamp(x,30,innerWidth-30)}else{if(!$('#lapis').hidden){e.hidden=true;return}x=(a.x-cam.x)*SC;y=(a.y-H+VH)*SC;const m=34;if(x<m||x>innerWidth-m){const kiri=x<m;e.hidden=false;e.style.transform=`translate(${kiri?6:innerWidth-70}px,${innerHeight*.5}px) rotate(${kiri?90:-90}deg)`;return}}
  e.hidden=false;const o=abs(sin(T*5))*14;e.style.transform=`translate(${x-32}px,${bawah?y+6+o:y-66-o}px)${bawah?' rotate(180deg)':''}`}
