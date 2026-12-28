// ===================================================================
// KEAHLIAN: tujuh hal yang makin jago kalau sering dilakukan. Tingkat 1 sampai 10, naiknya pelan.
// Tiap tingkat ada manfaat kecil, dan di tingkat 3, 6, 9 ada manfaat yang kerasa.
// ===================================================================
UI.jago=c=>{for(const[x,r]of[[-13,.28],[13,-.28]]){c.save();c.translate(x,14);c.rotate(r);S(c,rr(-8,-14,16,38,2),x<0?'#e5324b':'#f2738e',4);c.restore()}S(c,el(0,-8,27),'#ffc84a',7);S(c,el(0,-8,18),'#ffe08a',2.5);F(c,bintang5(13,0,-8),'#e08a1f')};
const AHLI={
 kebun:['Berkebun','ui:halaman','Nanam, nyiram, metik','Hasil kebun dijual 4% lebih mahal tiap tingkat.',{3:'Nyiram nggak pakai tenaga',6:'Tiap petik dapat satu lebih banyak',9:'Bibit setengah harga'}],
 pancing:['Memancing','ui:pancing','Mancing di empang','Ikan dijual 4% lebih mahal tiap tingkat.',{3:'Lemparan nambah satu',6:'Ikan langka lebih sering nongol',9:'Benang lebih kuat'}],
 jelajah:['Menjelajah','ui:album','Gali tanah, tangkap serangga','Makin sering nemu barang, bukan cacing.',{3:'Bisa gali 11 kali sehari',6:'Gali lebih hemat tenaga',9:'Barang langka lebih sering ketemu'}],
 lomba:['Lomba','ui:krupuk','Kerupuk, karung, gelang, timang bola','Hadiah lomba naik 4% tiap tingkat.',{3:'Lomba lebih hemat tenaga',6:'Senangnya dobel habis lomba',9:'Juara dapat bonus 10 koin'}],
 kerja:['Kerja','ui:kerja','Jalanan sampai kantoran','Upah naik 3% tiap tingkat.',{3:'Kerja lebih hemat tenaga',6:'Selesai setengah jam lebih cepat',9:'Tip pelanggan: upah tambah 10%'}],
 gaul:['Bergaul','ui:ngobrol','Ngobrol dan ngasih kado','Kedekatan naik 4% lebih cepat tiap tingkat.',{3:'Ngobrol nggak pakai tenaga',6:'Boleh kasih kado dua kali sehari',9:'Titipan warga dibayar lebih'}],
 masak:['Memasak','ui:wajan','Masak di rumah','Resep baru kebuka hampir tiap tingkat.',{3:'Masakan nambah tenaga 2 lebih banyak',6:'Kadang jadi dua porsi',9:'Masakan dijual 20% lebih mahal'}]};
const AHB=[0,25,80,180,350,600,950,1420,2050,2900,4000]; // poin terkumpul untuk tingkat 0 sampai 10
const ahliP=k=>(S_&&S_.ah&&S_.ah[k])||0;
const ahli=k=>{const p=ahliP(k);let l=0;while(l<10&&p>=AHB[l+1])l++;return l};
const jago=(k,l)=>ahli(k)>=l;
const jmlAhli=()=>Object.keys(AHLI).reduce((a,k)=>a+ahli(k),0);
function ahliX(k,n){if(!S_.ah)S_.ah={};const a=ahli(k);S_.ah[k]=ahliP(k)+n;const b=ahli(k);if(b<=a)return;const A_=AHLI[k],f=A_[4][b];jeda(.9).then(()=>{X.naik();me&&bintang(me.x,me.y-140,16);toast(`${A_[0]} naik ke tingkat ${b}!${f?' '+f+'.':''}`,1)});catatH(A_[1],`${A_[0]} naik ke tingkat ${b}.`);if(k==='masak')resepBaru(a,b);emit('ahli')}
// tenaga dan jam sesudah dikurangi keahlian
const LMB_=['krupuk','balap','bola'],KRJ_=['ngamen','tisu','sol','kasir','dapur','kurir','kantor'];
const tg=k=>Math.max(1,(TNG[k]||0)-(LMB_.includes(k)&&jago('lomba',3)?k==='bola'?2:3:KRJ_.includes(k)&&jago('kerja',3)?3:0));
const jmK=k=>Math.max(.25,(JAM[k]||0)-(KRJ_.includes(k)&&jago('kerja',6)?.5:0)-(k==='kelas'&&S_.gr&&S_.gr.pustaka?.5:0));
const isiAhli=()=>`<p class="wkt">Makin sering dilakukan, makin jago. Pelan-pelan aja.</p>${Object.entries(AHLI).map(([k,a])=>{const l=ahli(k),p=ahliP(k),u=l>=10?1:(p-AHB[l])/(AHB[l+1]-AHB[l]),N=[3,6,9].find(x=>x>l);return`<div class="ahl">${ic(a[1])}<div><b>${a[0]}<em>${l>=10?'Mentok':'Tingkat '+l}</em></b><i><u style="width:${u*100}%"></u></i><small>${l?a[3]:a[2]+'.'}</small><span class="lbl">${[3,6,9].map(x=>x<=l?lbl(a[4][x],'ok'):x===N?lbl(`Tingkat ${x}: ${a[4][x]}`):'').join('')}</span></div></div>`}).join('')}`;
document.head.insertAdjacentHTML('beforeend',`<style>.ahl{display:flex;gap:12px;align-items:flex-start;background:#ffe9ec;border-radius:18px;padding:12px 14px 12px 12px;margin-bottom:10px}.ahl>canvas{width:52px;height:52px;flex:none}.ahl>div{flex:1;min-width:0}.ahl b{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font:400 21px/1.15 "Cherry Bomb One",sans-serif}.ahl em{font:800 14px/1 Fredoka,sans-serif;color:var(--talas);white-space:nowrap}.ahl i{display:block;height:12px;border-radius:9px;background:#f3cfd6;overflow:hidden;margin:7px 0 6px}.ahl u{display:block;height:100%;border-radius:9px;background:var(--pandan)}.ahl small{font-size:14px;line-height:1.3;display:block}.ahl .lbl{justify-content:flex-start;margin-top:5px}.ahl .lbl span{line-height:1.2}.ahl .lbl:empty{display:none}</style>`);
