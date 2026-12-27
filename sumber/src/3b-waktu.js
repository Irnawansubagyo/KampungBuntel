// ===================================================================
// WAKTU: satu kalender dunia game. Setahun = 4 musim, semusim = 28 hari, sehari mulai jam 6 pagi dan habis tengah malam (aturannya di 3d-hari.js).
// Semua misi, cuaca, musim, dan acara mengikuti hari di game (S_.hg), bukan tanggal asli.
// ===================================================================
const HMS=28,HTH=112,URM=['durian','kembang','layangan','mangga'],HRP=['Sen','Sel','Rab','Kam','Jum','Sab','Min'],HRL=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'];
const lokalHari=()=>S_?S_.hg:1; // nomor hari di game, mulai dari 1 (Senin)
const tgl=(h=lokalHari())=>{const n=Math.max(0,h-1);return{h,th:Math.floor(n/HTH)+1,ms:Math.floor(n%HTH/HMS),d:n%HMS+1,hr:n%7}};
const nomorH=(th,ms,d)=>(th-1)*HTH+ms*HMS+d;
const tglT=h=>{const t=tgl(h);return`${t.d} ${MUSIM[URM[t.ms]].n.replace('Musim ','')}`};
const acakTetap=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return(h>>>0)/4294967296};
const MUSIM={
 durian:{n:'Musim Durian',b:[11,0,1],brg:'durian',ic:'fd:durian',fd:'durian',hj:.46,t:'Hujan sering turun dan durian berjatuhan.',h:['lampudurian','jashujan','sofadurian','topidurian'],w:'#7fa03a'},
 kembang:{n:'Musim Kembang',b:[2,3,4],brg:'kembang',ic:'fd:madu',fd:'madu',hj:.26,t:'Kampung penuh kembang, isinya madu.',h:['rakkembang','mahkotakembang','ayunan','kalungkembang'],w:'#e2577a'},
 layangan:{n:'Musim Layangan',b:[5,6,7],brg:'layangan',ic:'it:layangan',fd:null,hj:.05,t:'Anginnya kencang, banyak layangan putus.',h:['lampion','ikatkepala','panggung','medali'],w:'#3f8fd8'},
 mangga:{n:'Musim Mangga',b:[8,9,10],brg:'mangga',ic:'fd:mangga',fd:'mangga',hj:.24,t:'Mangga matang di mana-mana.',h:['potmangga','topimangga','gerobakrujak','selempang'],w:'#f0a23a'}};
const musimK=(h=lokalHari())=>URM[tgl(h).ms];
const musimKunci=(h=lokalHari())=>tgl(h).th+'-'+musimK(h);
const musimSisa=(h=lokalHari())=>HMS-tgl(h).d+1;
const mingguKunci=(h=lokalHari())=>h-tgl(h).hr; // hari Senin minggu ini
const mingguSisa=()=>7-tgl().hr;
const lama=ms=>{const m=Math.max(1,Math.round(ms/6e4));return m<60?m+' menit':Math.floor(m/60)+' jam'+(m<600&&m%60?' '+m%60+' menit':'')};
// cuaca ditentukan per hari supaya bisa diramal. Hari hujan ada jedanya, di situ pelangi muncul
const bijiC=()=>S_&&S_.id||'x';
const cuacaHari=(h=lokalHari())=>{const p=MUSIM[musimK(h)].hj*1.05,r=acakTetap('cuaca'+bijiC()+h);return h<2?'cerah':r<p?'hujan':r<p+.18?'mendung':'cerah'};
const cuacaDi=(h=lokalHari(),j=S_?S_.tod:8)=>{const c=cuacaHari(h);if(c!=='hujan')return c;const b=j/2.5|0;return b<2||acakTetap('blok'+bijiC()+h+'.'+b)<.7?'hujan':acakTetap('jeda'+bijiC()+h+'.'+b)<.6?'cerah':'mendung'};
const cuaca=()=>window.PAKSA_CUACA||cuacaDi();
const pelangi=()=>{if(!S_||cuaca()!=='cerah'||S_.tod<6||S_.tod>17.5)return false;const b=S_.tod/2.5|0;return cuacaHari()==='hujan'&&S_.tod-b*2.5<1.7&&cuacaDi(lokalHari(),b*2.5-.1)==='hujan'};
let MD=0,HJ=0; // seberapa mendung & seberapa deras, pelan-pelan berubah
const siang=()=>S_.tod>=10&&S_.tod<15,pagi=()=>S_.tod>=5&&S_.tod<10,soreH=()=>S_.tod>=15&&S_.tod<18.5,malamH=()=>S_.tod>=18.5||S_.tod<5;
const waktuN=()=>pagi()?'Pagi':siang()?'Siang':soreH()?'Sore':'Malam';
const REZEKI=()=>[pagi()?['ui:halaman','Gali tanah lagi untung. Koinnya lebih banyak.']:siang()?['fd:nasi','Makanan di toko lagi murah, potong 30%.']:soreH()?['ui:krupuk','Lapangan lagi rame. Lombanya buka.']:['ui:malam','Ada kunang-kunang di halaman. Ketuk buat nangkap.'],...(cuaca()==='hujan'?[['ui:siram','Tanaman tersiram sendiri.'],['ui:pancing','Ikan besar lebih sering nongol.']]:malamH()?[['ui:pancing','Ikan besar lebih sering nongol.']]:[])];
const hargaMkn=p=>siang()?Math.ceil(p*.7):p;
const ikanDeras=()=>S_&&(cuaca()==='hujan'||malamH());

let waktuT=0;
function waktuStep(dt){const c=cuaca();MD=lerp(MD,c==='cerah'?0:c==='mendung'?.6:1,1-Math.pow(.55,dt));HJ=lerp(HJ,c==='hujan'?1:0,1-Math.pow(.5,dt));if(HJ<.004)HJ=0;
  if(S_.jadi&&mode!=='judul')hariStep(dt);else S_.tod=8;
  alam(dt);waktuT-=dt;if(waktuT>0||!S_.jadi)return;waktuT=1;gantiMisi();hudWaktu();
  if(c==='hujan')S_.plot.forEach(p=>{if(p&&!p.w&&umur(p)<1){p.w=1;emit('siram')}})}
// ---------- gambar cuaca (dipanggil di akhir tiap tempat terbuka) ----------
function gambarCuaca(c){gambarKA(c);const x0=cam.x,y0=H-VH,m=musimK();
  if(m==='kembang'||m==='mangga'){const k=m==='kembang'?['#ff8fa8','#ffd3dc','#fff3ea']:['#6dbb5c','#c9b24a','#4c9a5b'];for(let i=0;i<16;i++){const s=.6+(i%4)*.2,u=(T*(38+i%5*9)+i*211)%(VH+80),x=x0+((i*173+u*.5+sin(T*1.3+i)*34)%(VW+80)+VW+80)%(VW+80)-40;c.save();c.translate(x,y0+u-40);c.rotate(T*(1+i%3*.4)+i);F(c,el(0,0,9*s,4.6*s),k[i%3]);c.restore()}}
  if(MD>.02){c.save();c.globalAlpha=MD*.2*(1-gelap(S_.tod)*.6);c.fillStyle='#46577a';c.fillRect(x0-10,y0-10,VW+20,VH+20);c.restore()}
  if(HJ>.02){const q=new Path2D(),n=Math.round(clamp(VW/9,60,170));for(let i=0;i<n;i++){const v=1150+i%5*130,y=(i*97.3+T*v)%(VH+60)-30,x=((i*61.7-T*170+cam.x*-.2)%(VW+60)+VW+60)%(VW+60)-30;q.moveTo(x0+x,y0+y);q.lineTo(x0+x-6,y0+y+30)}
   c.save();c.globalAlpha=HJ*.55;L(c,q,'#dcefff',2.6);c.restore()}}
// lingkaran air di tanah. Digambar sebelum barang dan karakter, jadi tidak pernah nempel di badan benda
function cipratan(c,y0=704,y1=892){if(HJ<.02)return;const z=new Path2D(),P_=VW+80;for(let i=0;i<24;i++){const t=T*1.7+i*.37,u=t%1,b=Math.floor(t),w=acakTetap(i+'x'+b)*P_,x=cam.x-40+((w-cam.x)%P_+P_)%P_,y=y0+acakTetap(i+'y'+b)*(y1-y0),r=4+u*12;z.moveTo(x+r,y);z.ellipse(x,y,r,r*.36,0,0,TAU)}c.save();c.globalAlpha=HJ*.42;L(c,z,'#fff',2);c.restore()}
// percikan kecil waktu tetes hujan kena tepi atas benda: air pecah, loncat sedikit, jatuh lagi. G_ = garis [x0,y0,x1,y1]
function percik(c,G_,n=6){if(HJ<.02)return;const q=new Path2D(),z=new Path2D();for(let i=0;i<n;i++){const t=T*2.1+i*.618,u=t%1,b=Math.floor(t);if(u>.46)continue;const v=u/.46,g=G_[Math.floor(acakTetap(i+'g'+b)*G_.length)],k=acakTetap(i+'k'+b),x=g[0]+(g[2]-g[0])*k,y=g[1]+(g[3]-g[1])*k,r=2.3*(1-v*.6);z.moveTo(x-3-v*5,y);z.lineTo(x+3+v*5,y);for(const[a,h]of[[-9,15],[1.5,22],[10,13]]){const px=x+a*v,py=y-h*v*(1-v)*4*.72-1;q.moveTo(px+r,py);q.arc(px,py,r,0,TAU)}}c.save();c.globalAlpha=HJ*.8;F(c,q,'#eaf6ff');c.globalAlpha=HJ*.45;L(c,z,'#fff',2);c.restore()}
function gambarPelangi(c){if(!pelangi())return;const x=cam.x+VW*.62,y=560;c.save();c.globalAlpha=.42;['#ff7d8f','#ffc27a','#fff08a','#a8e6a0','#8fd0ff','#c0a8f0'].forEach((k,i)=>L(c,P(`M${x-420+i*15},${y}A${420-i*15},${420-i*15} 0 0 1 ${x+420-i*15},${y}`),k,16));c.restore()}
function layangJauh(c){if(musimK()!=='layangan'||HJ>.3||gelap(S_.tod)>.7)return;for(let i=0;i<4;i++){const x=cam.x*.8+((i*437)%(VW+300))-60+sin(T*.5+i*2)*46,y=130+(i*83)%150+cos(T*.8+i)*22;c.save();c.translate(x,y);L(c,P(`M0,26Q${-40-i*9},190 ${-90-i*20},420`),'rgba(255,255,255,.45)',1.6);c.rotate(sin(T*1.2+i)*.24);c.scale(.62,.62);layang(c,1,['#ffc84a','#8fe4ff','#fff3ea','#b39ae8'][i],['#e2577a','#3f8fd8','#e5324b','#ffc84a'][i]);c.restore()}}

// ---------- barang musiman yang bisa dipungut ----------
let JTH=[],jthT=6;
const TJTH={yard:[300,920,672,772],desa:[180,3200,694,772]};
function jatuhBaru(n){const m=musimK(),[a,b,y0,y1]=TJTH[n];const x=n==='desa'?clamp(me.x+rnd(-520,520),a,b):rnd(a,b);JTH.push({m,x,y:rnd(y0,y1),z:m==='kembang'?230:520,vz:0,t:0,rot:rnd(-.3,.3),nyala:0})}
function jatuhMasuk(){JTH=[];jthT=rnd(3,8)}
function jatuhStep(dt){const n=sceneName;if(!TJTH[n])return;jthT-=dt;if(jthT<0){jthT=rnd(26,50);if(JTH.length<3)jatuhBaru(n)}
  for(const j of JTH){j.t+=dt;if(j.z>0){if(j.m==='kembang'||j.m==='layangan')j.z=Math.max(0,j.z-dt*(j.m==='layangan'?130:90));else{j.vz-=1500*dt;j.z=Math.max(0,j.z+j.vz*dt)}if(!j.z){j.vz=0;j.sq=.3;if(j.m==='durian'){X.jatuh();debu(j.x,j.y,7,'#c9b48a')}else X.tepuk()}}j.sq=lerp(j.sq||0,0,1-Math.pow(.002,dt))}JTH=JTH.filter(j=>j.t<75)}
function gambarJatuh(c,j){const m=MUSIM[j.m],g=j.z>0,u=j.t>70?(75-j.t)/5:1;c.save();c.globalAlpha=.2*u;F(c,el(j.x,j.y+2,30*(1-Math.min(.5,j.z/900)),8),INK);c.globalAlpha=u;c.translate(j.x,j.y-j.z-24+(g?0:sin(T*3+j.x)*3));if(j.m==='kembang'||j.m==='layangan')c.rotate(g?sin(j.t*3)*.5:j.rot);else c.rotate(j.rot);const s=(1+(j.sq||0));c.scale(s,2-s);if(j.m==='layangan')layang(c,.8);else if(j.m==='kembang'){L(c,P('M0,8V26'),'#4c9a5b',5);kembang(c,0,-6,25)}else{c.scale(.62,.62);FOOD[m.fd].g(c)}c.restore();
  if(!g){c.globalAlpha=u*(.6+.4*sin(T*5+j.x));F(c,bintang5(8,j.x+24,j.y-56),'#fff6b0');c.globalAlpha=1}}
const kenaJatuh=(x,y)=>JTH.find(j=>j.z<=0&&abs(j.x-x)<48+JARI*.7&&y>j.y-74-JARI&&y<j.y+22+JARI);
function pungut(j){me.walk(j.x+(me.x<j.x?-42:42),j.y+2,360).then(ok=>{if(!ok||!JTH.includes(j))return;JTH=JTH.filter(k=>k!==j);const m=MUSIM[j.m];me.muka('happy',1.4,{arm:1});X.pop();bintang(j.x,j.y-40,8);me.hold=m.ic;const my=tok;jeda(1.3).then(()=>{if(tok===my&&me.hold===m.ic)me.hold=null});if(m.fd)S_.food[m.fd]=(S_.food[m.fd]||0)+1;koin(m.fd?2:4,j.x,j.y-60);tulis(j.x,j.y-110,'+1 '+m.brg);poinMusim(1);xp(2);emit('musim')})}

// ---------- kunang-kunang malam ----------
let KNG=[];
function kunangStep(dt){if(sceneName!=='yard'||!malamH()||HJ>.4){KNG=[];return}while(KNG.length<5)KNG.push({x:rnd(300,1500),y:rnd(420,640),a:R()*6,t:0});for(const k of KNG){k.t+=dt;k.a+=rnd(-3,3)*dt;k.x=clamp(k.x+cos(k.a)*46*dt,280,1540);k.y=clamp(k.y+sin(k.a)*30*dt,400,650)}}
function gambarKunang(c){for(const k of KNG){const n=Math.min(1,k.t)*(.5+.5*sin(T*3+k.x*.1));c.save();c.globalCompositeOperation='screen';const G_=c.createRadialGradient(k.x,k.y,0,k.x,k.y,44);G_.addColorStop(0,'#e8ff8a');G_.addColorStop(1,'#000000');c.globalAlpha=n*.8;c.fillStyle=G_;c.fillRect(k.x-44,k.y-44,88,88);c.restore();c.globalAlpha=.5+n*.5;F(c,el(k.x,k.y,5.5),'#fbffc9');c.globalAlpha=1}}
const kenaKunang=(x,y)=>KNG.find(k=>k.t>.5&&Math.hypot(k.x-x,k.y-y)<54+JARI);
function tangkapKunang(k){KNG=KNG.filter(q=>q!==k);nada(1200,.18,'sine',.2,500);bintang(k.x,k.y,8);koin(1,k.x,k.y);naik('senang',2);emit('kunang');emit('serangga');ahliX('jelajah',2);const b=!S_.srg.kunang;S_.srg.kunang=(S_.srg.kunang||0)+1;if(b)koleksiBaru('srg','Kunang-kunang')}

// ---------- chip waktu di layar ----------
document.head.insertAdjacentHTML('beforeend',`<style>#jamku{grid-column:1/-1;order:3;display:grid;grid-template-columns:auto auto 1fr auto;align-items:center;gap:8px;height:34px;padding:0 12px 0 4px;font-size:15px;line-height:1;font-variant-numeric:tabular-nums;border-radius:14px;width:100%;max-width:460px;justify-self:center;box-sizing:border-box;position:relative}
#jamku canvas{width:28px;height:28px}#jamku b{font-weight:800;white-space:nowrap}#jamku i{position:relative;display:block;height:10px;border-radius:9px;background:linear-gradient(90deg,#ffd98a 0 22%,#9fdcf5 22% 50%,#ffb37a 50% 69%,#6a5fb0 69% 89%,#e5324b 89%);overflow:visible}#jamku u{position:absolute;top:-4px;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#fffaf0;border:4px solid var(--talas);box-sizing:border-box}
#jamku.mlm u{border-color:#e5324b}#jamku.mlm .j{color:#e5324b}#jamku.lnc{animation:lnc .5s}@keyframes lnc{40%{transform:scale(1.06)}}
@media(min-width:621px){#hud #badge{grid-column:1;grid-row:1;justify-self:start}#hud #stats{grid-column:2;grid-row:1;flex-wrap:nowrap;gap:6px}#hud #stats .st{flex:1 1 40px}#hud #kanan{grid-column:3;grid-row:1;justify-self:end}#hud #misi{grid-column:1;grid-row:2}#hud #jamku{grid-column:2;grid-row:2;order:0}}
/* di HP: kalau tidak ada misi yang dipin, garis harinya nyempil di antara tombol buku dan tombol bareng */
@media(max-width:620px){#hud:not(.gtg):not(:has(#tmik:not([hidden]))) #jamku{grid-row:3;width:auto;margin:0 113px 0 108px;justify-self:stretch;max-width:none;height:46px;grid-template-columns:auto 1fr auto;grid-template-rows:1fr auto;gap:0 6px;padding:5px 10px 8px 4px}#hud:not(.gtg):not(:has(#tmik:not([hidden]))) #jamku canvas{grid-row:1/3}#hud:not(.gtg):not(:has(#tmik:not([hidden]))) #jamku b{font-size:14px;align-self:center}#hud:not(.gtg):not(:has(#tmik:not([hidden]))) #jamku .j{grid-column:3;grid-row:1;text-align:right}#hud:not(.gtg):not(:has(#tmik:not([hidden]))) #jamku i{grid-column:2/4;grid-row:2;height:8px}#jamku u{width:16px;height:16px}}@media(max-height:480px) and (orientation:landscape){#hud #misi{grid-column:2;grid-row:1}#hud #stats{grid-column:3;grid-row:1}#hud #kanan{grid-column:4;grid-row:1}#hud #jamku{grid-column:3;grid-row:2;order:0;width:auto;max-width:none;justify-self:stretch;margin:0 56px 0 0;height:32px}}
.kbr{display:flex;align-items:center;gap:14px;background:#ffe9ec;border-radius:18px;padding:12px 16px;margin-bottom:12px}.kbr canvas{width:56px;height:56px;flex:none}.kbr strong{font:400 27px/1.15 "Cherry Bomb One",sans-serif;display:block}.kbr span{flex:1}
.rzk{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:8px}.rzk li{display:flex;align-items:center;gap:10px;font-weight:800}.rzk canvas{width:34px;height:34px;flex:none}</style>`);
$('#stats').insertAdjacentHTML('afterend',`<button id="jamku" class="kue" aria-label="Kabar kampung"><canvas class="ic" data-ic="ui:cerah"></canvas><b class="t"></b><i><u></u></i><b class="j"></b></button>`);
const jamT=()=>String(S_.tod|0).padStart(2,'0')+'.'+String((S_.tod%1*60)|0).padStart(2,'0');
const cuacaIc=()=>pelangi()?'ui:pelangi':cuaca()==='hujan'?'ui:hujan':cuaca()==='mendung'?'ui:mendung':gelap(S_.tod)>.6?'ui:malam':'ui:cerah';
function hudWaktu(){const b=$('#jamku'),k=cuacaIc(),v=b.querySelector('canvas'),t=tgl();b.querySelector('.t').textContent=HRP[t.hr]+' '+t.d;b.querySelector('.j').textContent=jamT();b.querySelector('u').style.left=clamp((S_.tod-ATH.bangun)/(ATH.habis-ATH.bangun),0,1)*93+3.5+'%';b.classList.toggle('mlm',S_.tod>=jamNgt());if(v.dataset.ic!==k){v.dataset.ic=k;if(!$('#hud').hidden)lukis(b)}}
function bukaKabar(tab){KLY=null;KLP=0;gantiKal();lembar('Kabar kampung',[['ini','Hari ini'],['kal','Kalender'],['bln','Musim ini']],t=>{if(t==='kal')return isiKal();if(t==='bln')return isiBln();const m=MUSIM[musimK()],c=cuaca(),bs=cuacaHari(lokalHari()+1),t_=tgl();
  return`${barKlaim(1)}<div class="kbr">${ic(cuacaIc())}<span><strong>${HRL[t_.hr]}, ${tglT()}</strong>${waktuN()}, jam ${jamT()}. ${pelangi()?'Habis hujan, ada pelangi.':c==='hujan'?'Lagi hujan.':c==='mendung'?'Lagi mendung.':'Lagi cerah.'} Besok ${bs==='hujan'?'hujan':bs==='mendung'?'mendung':'cerah'}.</span></div>
  <div class="kbr">${ic(m.ic)}<span><strong>${m.n}, tahun ${t_.th}</strong>${m.t} Sisa ${musimSisa()} hari.</span></div>
  ${acaraKini().map(a=>kartuAc(a,1)).join('')}
  <p style="margin-bottom:8px"><b>Yang lagi untung sekarang</b></p><ul class="rzk">${REZEKI().map(([i,t])=>`<li>${ic(i)}${t}</li>`).join('')}</ul>
  ${jamBukaH()}<div class="set">${tbJam()}</div>`},tab||(klaimKal().length?klaimKal()[0].tab==='ac'?'kal':'bln':acaraKini().some(a=>S_.kal.ac[a.k]&&!S_.kal.ac[a.k].ok)?'kal':'ini'))}
const tbJam=()=>`<button data-a="lajuhr">Panjang hari <b>${LAJUN[S_.pj]}</b></button>`;
// hari di dunia game, dipakai untuk hal yang boleh diulang tiap pagi (salaman, sapaan)
const hariG=()=>S_.hg;
AKSI.lajuhr=()=>{S_.pj=(S_.pj+1)%3;simpan();lembar.segar()};
$('#jamku').onclick=()=>{audio();X.klik();if(mode!=='rt')bukaKabar()};
