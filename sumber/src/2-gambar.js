// ===================================================================
// GAMBAR: semua sprite dibuat dari bentuk + satu arah cahaya (kiri atas)
// ===================================================================
const TAU=Math.PI*2,R=Math.random,sin=Math.sin,cos=Math.cos,abs=Math.abs,PI=Math.PI;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,pick=a=>a[R()*a.length|0],rnd=(a,b)=>a+R()*(b-a);
const _mix=new Map(),hx=h=>{if(h.length===4)h='#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3];const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
function mix(a,b,t){t=Math.round(clamp(t,0,1)*64)/64;const k=a+b+t;let v=_mix.get(k);if(!v){const A=hx(a),B=hx(b);v='#'+A.map((x,i)=>Math.round(x+(B[i]-x)*t).toString(16).padStart(2,'0')).join('');_mix.set(k,v)}return v}
const dk=(c,t=.2)=>mix(c,'#5a1c4a',t),lt=(c,t=.42)=>mix(c,'#fffbe0',t);
// bentuk tetap disimpan supaya tidak diurai ulang tiap bingkai (penting di HP)
const _P=new Map();const P=s=>{if(s.includes('.'))return new Path2D(s);let p=_P.get(s);if(!p){p=new Path2D(s);if(_P.size>1600)_P.clear();_P.set(s,p)}return p};
// saat menggambar satu ubin latar, yang di luar ubin dilewati
let UB_=null;const lht=(x,r=300)=>!UB_||x+r>UB_[0]&&x-r<UB_[1];
const rr=(x,y,w,h,r=0)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p};
const el=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,TAU);return p};
const pg=(...a)=>{const p=new Path2D();for(let i=0;i<a.length;i+=2)i?p.lineTo(a[i],a[i+1]):p.moveTo(a[0],a[1]);p.closePath();return p};
const F=(c,p,col)=>{c.fillStyle=col;c.fill(p)};
const L=(c,p,col,w=3)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(p)};
const BIG=new Path2D();BIG.rect(-9000,-3000,18000,6000);
const _G=new WeakMap();const geser=(p,x,y)=>{let m=_G.get(p);if(!m)_G.set(p,m={});const k=x+'_'+y;if(m[k])return m[k];const q=new Path2D(BIG);q.addPath(p,new DOMMatrix([1,0,0,1,x,y]));return m[k]=q};
// S: isi, bayangan sabit di kanan bawah, tepi terang di kiri atas
let RATA=0; // 1 = lagi menggambar lingkungan, bukan piaraan
function S(c,p,col,d=6,isi){
  const s=c.getTransform().a<0?-1:1;
  if(RATA){F(c,p,col);c.save();c.clip(p);if(isi)isi(c);c.globalAlpha*=isi?.5:1;c.fillStyle=dk(col,isi?.5:.17);c.fill(geser(p,-d*.95*s,-d*.3),'evenodd');c.restore();return}
  F(c,p,col);c.save();c.clip(p);if(isi)isi(c);
  c.globalAlpha*=isi?.45:1;c.fillStyle=dk(col,isi?.6:.2);c.fill(geser(p,-d*s,-d*1.1),'evenodd');
  c.globalAlpha*=isi?1.3:.75;c.fillStyle=lt(col);c.fill(geser(p,d*.42*s,d*.5),'evenodd');
  c.restore();
}
const G=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const INK='#3a1a33';

// ---------------- BUNTEL ----------------
const WARNA={klepon:['#86cf86','#e2f7cd','Klepon'],lapis:['#ff9cb2','#ffe6e8','Kue lapis'],kunyit:['#ffc84a','#fff2cb','Kunyit'],talas:['#b39ae8','#efe6ff','Talas'],doger:['#74c9e8','#dff7ff','Es doger'],kopi:['#c98f63','#f8e3ca','Kopi susu'],santan:['#ffefdc','#ffffff','Santan'],arang:['#6d5e7b','#d6cadf','Arang']};
const BODY=P('M0,-174C44,-174 57,-142 59,-114C61,-93 74,-76 74,-47C74,-14 45,-3 0,-3C-45,-3 -74,-14 -74,-47C-74,-76 -61,-93 -59,-114C-57,-142 -44,-174 0,-174Z');
const dalam=k=>k==='#ff9cb2'?'#f0708e':'#ff9fb0';
const EAR={
 kucing:['Kucing',(c,k,b)=>{S(c,P('M-24,18C-27,-22 -17,-54 -7,-58C6,-58 25,-26 23,8C20,34 -18,38 -24,18Z'),k,6);F(c,P('M-12,12C-13,-16 -8,-36 -4,-38C3,-36 13,-14 14,12Z'),dalam(k))}],
 kelinci:['Kelinci',(c,k,b)=>{S(c,P('M-17,16C-25,-30 -20,-96 0,-98C20,-96 24,-30 16,12C10,30 -12,30 -17,16Z'),k,6);F(c,P('M-7,8C-12,-30 -9,-78 0,-80C9,-78 12,-30 7,8Z'),dalam(k))}],
 beruang:['Beruang',(c,k,b)=>{S(c,el(2,-12,27,26),k,6);F(c,el(2,-9,14,13),b)}],
 kambing:['Kambing',(c,k,b)=>{S(c,P('M-12,-4C-10,-30 -2,-44 10,-46C8,-34 14,-18 14,0Z'),'#e9d3a4',4);c.save();c.translate(16,8);c.rotate(1.75);S(c,P('M-13,6C-18,-24 -10,-52 2,-54C14,-50 18,-22 12,8Z'),k,5);F(c,P('M-5,2C-8,-20 -4,-40 1,-42C7,-38 9,-18 5,2Z'),dalam(k));c.restore()}],
 gajah:['Gajah',(c,k,b)=>{c.save();c.rotate(.35);S(c,P('M-14,22C-26,-6 -10,-40 20,-40C50,-38 60,0 46,26C34,46 4,44 -14,22Z'),k,7);F(c,P('M0,16C-6,-4 4,-26 22,-26C40,-24 46,0 38,16C30,28 10,28 0,16Z'),dalam(k));c.restore()}]};
// letak pangkal kuping di kepala [x, y, seberapa ikut goyang]. Pangkalnya selalu di dalam kepala, jadi kuping tidak pernah copot
const PKL={kucing:[35,-150,.8],kelinci:[33,-152,1],beruang:[37,-150,.7],kambing:[36,-150,.62],gajah:[47,-113,.62]};
const TAIL={
 kucing:['Kucing',(c,k,b)=>{L(c,P('M0,14C34,20 50,-4 42,-34C38,-52 52,-60 60,-54'),dk(k,.14),19);L(c,P('M-1,12C32,17 47,-6 39,-35C36,-52 50,-61 58,-56'),k,13)}],
 pompom:['Pompom',(c,k,b)=>{S(c,P('M4,-16C10,-26 24,-26 28,-16C40,-16 44,0 36,8C38,20 24,28 14,20C2,24 -6,10 0,2C-6,-4 -4,-14 4,-16Z'),b,6)}],
 ikal:['Ikal',(c,k,b)=>{L(c,P('M0,8C16,14 34,8 32,-6C30,-18 14,-16 16,-4C18,10 42,8 46,-12'),dk(k,.1),11)}],
 rubah:['Rubah',(c,k,b)=>{S(c,P('M-4,18C20,34 62,24 72,-10C76,-32 66,-54 56,-62C52,-44 34,-46 22,-30C10,-14 0,0 -4,18Z'),k,8);F(c,P('M72,-10C76,-32 66,-54 56,-62C52,-50 46,-46 40,-43C48,-34 62,-26 72,-10Z'),b)}]};
const CORAK={
 polos:['Polos',()=>{}],
 totol:['Totol',(c,k)=>{for(const[x,y,r]of[[-46,-148,15],[34,-164,14],[60,-92,13],[-68,-74,17],[56,-30,16],[-44,-14,13],[66,-128,9]])F(c,el(x,y,r,r*.9),dk(k,.28))}],
 belang:['Belang',(c,k)=>{const q=dk(k,.3);for(const s of[-1,1])for(const y of[-104,-76,-48])F(c,P(`M${s*82},${y-9}L${s*42},${y}L${s*82},${y+8}Z`),q);for(const x of[-18,0,18])F(c,P(`M${x-6},-182L${x},${x?-148:-138}L${x+6},-182Z`),q)}],
 topeng:['Topeng',(c,k)=>{const q=dk(k,.34);F(c,el(-30,-115,25,21,-.3),q);F(c,el(30,-115,25,21,.3),q)}],
 celup:['Celup',(c,k)=>{F(c,P('M-90,-50C-60,-68 -50,-40 -24,-50C0,-60 10,-38 34,-48C56,-58 66,-44 90,-54L90,10L-90,10Z'),dk(k,.3))}]};
const MATA={bulat:'Bulat',ngantuk:'Ngantuk',lentik:'Lentik'};
// hidung ada di (0,-102). Mulutnya mulai di -91, jadi yang besar digambar agak naik
const kilap=(c,x,y,a,b)=>F(c,el(x,y,a,b,-.4),'rgba(255,255,255,.72)');
const HIDUNG={
 mungil:['Mungil',c=>F(c,P('M-7,-105Q0,-109 7,-105Q5,-98 0,-97Q-5,-98 -7,-105Z'),'#8e3350')],
 titik:['Titik',c=>F(c,el(0,-101,3.8,3.1),INK)],
 bulat:['Kancing',c=>{F(c,el(0,-103,8.6,7),INK);kilap(c,-2.8,-105.4,2.7,1.8)}],
 segitiga:['Segitiga',c=>{F(c,P('M-9.5,-107Q0,-110.5 9.5,-107Q11,-104 1.6,-97Q0,-96 -1.6,-97Q-11,-104 -9.5,-107Z'),'#ff8ba2');F(c,P('M-9.5,-107Q0,-110.5 9.5,-107Q0,-105.4 -9.5,-107Z'),'#ffc0cd');L(c,P('M0,-97V-91'),INK,2.4)}],
 hati:['Hati',c=>{F(c,P('M0,-95.5C-13,-102 -12,-111 -6,-111C-2.5,-111 0,-108.5 0,-106.5C0,-108.5 2.5,-111 6,-111C12,-111 13,-102 0,-95.5Z'),'#e2486b');kilap(c,-5,-107.4,2.4,1.6)}],
 besar:['Beruang',c=>{F(c,P('M-14,-106Q-12,-112 0,-112Q12,-112 14,-106Q12,-96.5 0,-96Q-12,-96.5 -14,-106Z'),'#4a2430');kilap(c,-4.6,-108.4,4.6,2)}],
 moncong:['Moncong',c=>{S(c,P('M-17,-104.5Q-16,-114.5 0,-114.5Q16,-114.5 17,-104.5Q16,-95 0,-95Q-16,-95 -17,-104.5Z'),'#ffa9ba',3);for(const s of[-1,1])F(c,el(s*5.6,-104.6,2.5,3.8),'#a8405f')}],
 tomat:['Tomat',c=>{S(c,el(0,-105,10.8,10),'#ee3f4d',4);kilap(c,-3.8,-109,3.2,2.2)}]};
// gajah tidak punya hidung lain, jadi yang dipilih bentuk belalainya. g = ayunan
const BELALAI={
 lengkung:['Melengkung',g=>[`M-12,-107Q0,-112 12,-107Q13,-90 ${11+g},-80Q${10+g},-70 ${19+g},-70Q${25+g},-70 ${25+g},-77Q${32+g},-72 ${29+g},-64Q${22+g},-55 ${9+g},-58Q-10,-62 -11,-82Z`,'M-9,-97q9,4 19,0M-9,-88q9,4 19,0M-8,-79q9,4 18,-1']],
 lurus:['Menjuntai',g=>[`M-12,-107Q0,-112 12,-107Q13,-84 ${11+g},-62Q${10+g},-54 ${g},-54Q${-10+g},-54 ${-10+g},-62Q-13,-84 -12,-107Z`,`M-9,-97q9,4 19,0M-9,-87q9,4 19,0M-9,-77q9,4 18,0M${-7+g},-67q8,4 16,0`]],
 naik:['Terompet',g=>[`M-12,-107Q0,-112 12,-107Q11,-88 17,-81Q25,-75 33,-79Q38,-84 ${36+g},-94L${49+g},-97Q54,-77 42,-67Q28,-57 11,-63Q-9,-70 -12,-90Z`,'M-9,-97q9,4 19,0M-8,-87q9,3 18,-2M2,-73q8,1 11,-8M22,-66q2,-5 1,-11']],
 pendek:['Pendek',g=>[`M-12,-107Q0,-112 12,-107Q14,-92 ${10+g},-82Q${9+g},-76 ${g},-76Q${-9+g},-76 ${-10+g},-82Q-14,-92 -12,-107Z`,'M-9,-97q9,4 19,0M-9,-88q9,4 18,0']]};
// aksesoris bawaan: gratis, menempel di badannya sendiri, dan boleh dipakai bareng baju dari toko
// tm: m = di muka, k = di kepala (disembunyikan kalau pakai topi), t = di kuping
const ANT_={kucing:[12,-22],kelinci:[13,-50],beruang:[19,-13],kambing:[2,-28],gajah:[40,18]};
const AKSES={
 polos:['Polos'],
 plester:['Plester','m',c=>{c.translate(-37,-143);c.rotate(-.5);S(c,rr(-13,-5,26,10,5),'#eec091',2.4);F(c,rr(-5,-4.4,10,8.8,1.5),'#fbe3c4');for(const[a,b]of[[-2,-1.6],[2,-1.6],[-2,1.8],[2,1.8]])F(c,el(a,b,.8),'#c98f63')}],
 lalat:['Tahi lalat','m',c=>F(c,el(17,-86,2.7),'#4a2430')],
 bintik:['Bintik','m',(c,k)=>{for(const s of[-1,1])for(const[a,b]of[[40,-101],[47,-96],[53,-102]])F(c,el(s*a,b,2.1),dk(k,.42))}],
 bintang:['Bintang','m',c=>{c.translate(-46,-94);c.rotate(-.2);S(c,P('M0,-10L3,-3.6L10,-2.8L5,2L6.4,9L0,5.4L-6.4,9L-5,2L-10,-2.8L-3,-3.6Z'),'#ffc93a',2)}],
 anting:['Anting','t'],
 bunga:['Bunga','k',c=>{S(c,P('M38,-156Q52,-168 58,-158Q52,-150 40,-150Z'),'#4f9a5c',2.4);kSepatu(c,40,-157,13)}],
 jepit:['Stroberi','k',c=>{c.translate(27,-154);c.rotate(.42);S(c,rr(-13,-3,26,6,3),'#ff8fa8',2);S(c,P('M-8,-5Q0,-11 8,-5Q8,5 0,12Q-8,5 -8,-5Z'),'#ee3f4d',2.6);for(const[a,b]of[[-3,-1],[3,-1],[0,4]])F(c,el(a,b,1.1,1.5),'#ffe9a6');F(c,P('M-7,-6L0,-3.5L7,-6L3,-11L0,-8.5L-3,-11Z'),'#5fae4c')}],
 perban:['Perban','k',c=>{c.save();c.clip(BODY);S(c,P('M-80,-163Q0,-137 80,-158V-142Q0,-121 -80,-147Z'),'#fff8ec',3);L(c,P('M-80,-157Q0,-131 80,-152M-80,-152Q0,-126 80,-147'),'rgba(150,110,110,.28)',1.4);c.restore();c.translate(-54,-146);S(c,P('M0,0L-17,-8L-14,2L-20,9L-4,7Z'),'#fff8ec',2.4)}]};
const HDG={...HIDUNG,...BELALAI},hidungU=d=>d.t==='gajah'?BELALAI:HIDUNG,hidungK=d=>{const D=hidungU(d);return D[d.h]?d.h:Object.keys(D)[0]};
const BAJU={
 caping:{n:'Caping',s:'head',p:45,lv:1,g:c=>{c.translate(0,-154);S(c,P('M-84,14C-50,-8 -14,-42 0,-56C14,-42 50,-8 84,14C50,28 -50,28 -84,14Z'),'#e8c06f',7);for(const x of[-50,-25,0,25,50])L(c,P(`M0,-52Q${x*.5},-14 ${x},${20-abs(x)*.1}`),'rgba(120,70,30,.28)',2)}},
 pita:{n:'Pita',s:'head',p:30,lv:1,g:c=>{c.translate(26,-166);c.rotate(.35);S(c,P('M0,0C-14,-24 -38,-22 -38,-2C-38,16 -14,16 0,0Z'),'#f2486b',5);S(c,P('M0,0C14,-24 38,-22 38,-2C38,16 14,16 0,0Z'),'#f2486b',5);S(c,el(0,-1,9),'#ff8ba2',3)}},
 baling:{n:'Topi baling-baling',s:'head',p:70,lv:2,g:(c,t)=>{c.translate(0,-150);S(c,P('M-50,6C-50,-34 -26,-46 0,-46C26,-46 50,-34 50,6Z'),'#3f8fd8',6,c=>{F(c,rr(-17,-60,34,80),'#ffd23f')});S(c,rr(-58,0,116,13,7),'#f2486b',3);L(c,P('M0,-46V-62'),INK,4);const w=36*cos(t*14);F(c,el(0,-64,abs(w)+3,6),'#f2486b')}},
 ultah:{n:'Topi pesta',s:'head',p:55,lv:2,g:c=>{c.translate(0,-160);S(c,pg(-32,10,0,-70,32,10),'#8a6fd6',6,c=>{for(let i=0;i<5;i++)L(c,P(`M-50,${-6-i*18}L50,${-30-i*18}`),'#ffd23f',6)});S(c,el(0,-70,11),'#ff8fa8',3)}},
 blangkon:{n:'Blangkon',s:'head',p:90,lv:3,g:c=>{c.translate(0,-148);S(c,P('M-58,8C-60,-26 -34,-42 0,-42C34,-42 60,-26 58,8C30,-6 -30,-6 -58,8Z'),'#6b3f2a',7,c=>{for(let i=-3;i<4;i++)for(let j=0;j<3;j++)F(c,el(i*18+(j%2)*9,-32+j*14,5,3.4,.7),'#e9bd72')});F(c,P('M-12,-8L0,-22L12,-8L0,-2Z'),'#e9bd72')}},
 mahkota:{n:'Mahkota kardus',s:'head',p:180,lv:5,g:c=>{c.translate(0,-158);S(c,P('M-42,14L-50,-36L-24,-12L0,-48L24,-12L50,-36L42,14Q0,24 -42,14Z'),'#ffc832',6);for(const x of[-26,0,26])F(c,el(x,4,5),'#f2486b')}},
 sanggul:{n:'Sanggul',s:'head',g:c=>{S(c,el(0,-186,34,26),'#33202f',7);S(c,P('M-62,-112C-66,-160 -40,-182 0,-182C40,-182 66,-160 62,-112C50,-140 26,-150 0,-150C-26,-150 -50,-140 -62,-112Z'),'#33202f',5);for(const a of[0,1,2,3,4])F(c,el(34+cos(a*TAU/5)*8,-182+sin(a*TAU/5)*8,6),'#fff');F(c,el(34,-182,5),'#ffc832')}},
 kacamata:{n:'Kacamata bulat',s:'face',p:40,lv:1,g:c=>{for(const x of[-27,27]){c.globalAlpha=.3;F(c,el(x,-115,19),'#fff');c.globalAlpha=1;L(c,el(x,-115,19),INK,4)}L(c,P('M-8,-117Q0,-122 8,-117'),INK,4)}},
 hitam:{n:'Kacamata pantai',s:'face',p:60,lv:2,g:c=>{for(const s of[-1,1])S(c,P(`M${s*6},-127H${s*50}C${s*52},-104 ${s*40},-98 ${s*28},-98C${s*14},-98 ${s*8},-108 ${s*6},-127Z`),'#2c1f38',4);L(c,P('M-46,-126H46'),'#2c1f38',5);L(c,P('M-40,-118L-32,-108M16,-118L24,-108'),'rgba(255,255,255,.6)',4)}},
 kumis:{n:'Kumis palsu',s:'face',p:75,lv:3,g:c=>{S(c,P('M0,-96C-10,-104 -30,-98 -34,-88C-38,-82 -46,-84 -48,-90C-52,-74 -34,-70 -20,-76C-10,-80 -4,-84 0,-88C4,-84 10,-80 20,-76C34,-70 52,-74 48,-90C46,-84 38,-82 34,-88C30,-98 10,-104 0,-96Z'),'#33202f',3)}},
 // kumis tipis yang sudah beruban, punya Wak Kosim (tidak dijual)
 kumiswak:{n:'Kumis tipis',s:'face',g:c=>{S(c,P('M0,-90C-6,-95 -17,-94 -23,-86C-15,-85 -6,-84 0,-86C6,-84 15,-85 23,-86C17,-94 6,-95 0,-90Z'),'#75645a',2.4)}},
 sarung:{n:'Sarung kotak',s:'body',p:50,lv:1,g:c=>{c.save();c.clip(BODY);S(c,P('M-90,-58Q0,-40 90,-58V10H-90Z'),'#2f8f83',9,c=>{for(let x=-84;x<90;x+=24)F(c,rr(x,-70,8,90),'rgba(255,255,255,.3)');for(let y=-48;y<10;y+=20)F(c,rr(-90,y,180,7),'rgba(30,20,60,.3)')});L(c,P('M-90,-58Q0,-40 90,-58'),'#ffd98a',5);c.restore()}},
 syal:{n:'Syal lapis',s:'body',p:55,lv:2,g:c=>{S(c,P('M30,-78L52,-30L30,-24L16,-70Z'),'#ff7d98',5);S(c,P('M-62,-88Q0,-62 62,-88Q66,-74 58,-68Q0,-44 -58,-68Q-66,-74 -62,-88Z'),'#ff7d98',5,c=>{for(let x=-60;x<70;x+=22)F(c,rr(x,-96,9,60),'#fff0f2')})}},
 jersey:{n:'Kaus 17-an',s:'body',p:80,lv:2,g:c=>{c.save();c.clip(BODY);S(c,P('M-90,-86Q0,-62 90,-86V-22Q0,-8 -90,-22Z'),'#fffaf4',8,c=>F(c,rr(-90,-100,180,54),'#e5324b'));c.fillStyle='#e5324b';c.font='800 26px Fredoka,sans-serif';c.textAlign='center';c.fillText('17',0,-24);c.restore()}},
 celemek:{n:'Celemek',s:'body',p:45,lv:1,g:c=>{c.save();c.clip(BODY);S(c,P('M-36,-76H36L50,-12Q0,2 -50,-12Z'),'#fff4e0',6);S(c,rr(-20,-46,40,24,8),'#ffb7c4',3);L(c,P('M-36,-75Q-60,-80 -70,-92M36,-75Q60,-80 70,-92'),'#fff4e0',7);c.restore()}},
 kebaya:{n:'Kebaya',s:'body',g:c=>{c.save();c.clip(BODY);S(c,P('M-90,-88Q0,-58 90,-88V-34Q0,-20 -90,-34Z'),'#c23c78',8,c=>{for(let i=0;i<22;i++)F(c,el(-76+(i%8)*22,-82+(i/8|0)*20,4),'rgba(255,214,120,.75)')});S(c,P('M-90,-34Q0,-20 90,-34V10H-90Z'),'#7a4a2c',6,c=>{for(let i=-5;i<6;i++)L(c,P(`M${i*18},-40l12,18l-12,18`),'#e9bd72',4)});L(c,P('M0,-68V-24'),'#ffd678',4);c.restore()}}};
const AIR='#8fdcf5';
function wajah(c,p,k,b){
  const e=p.eye,ls=p.lx||0,ly=p.ly||0,kedip=p.kd?0.08:1;
  F(c,p.d.t==='gajah'?el(0,-96-NBL*.8,23,16):el(0,-96,23,15),b);
  for(const s of[-1,1]){const x=s*27,y=-115,w=s*p.fx<-.35?.86:1;
    if(e==='happy')L(c,P(`M${x-11},${y+3}Q${x},${y-13} ${x+11},${y+3}`),INK,5.5);
    else if(e==='closed')L(c,P(`M${x-10},${y}Q${x},${y+8} ${x+10},${y}`),INK,5);
    else if(e==='cinta'){c.save();c.translate(x,y+1);c.scale(.42,.42);F(c,P('M0,36C-40,8 -44,-28 -20,-32C-8,-33 0,-24 0,-18C0,-24 8,-33 20,-32C44,-28 40,8 0,36Z'),'#f2486b');F(c,el(-14,-14,7,5,-.6),'#ffd3dc');c.restore()}
    else if(e==='bintang'){F(c,P(`M${x|0},${y-19}l5,12l13,1l-10,9l3,13l-11,-7l-11,7l3,-13l-10,-9l13,-1Z`),'#ffb81f');F(c,el(x-3,y-4,3.4),'#fff6cf')}
    else if(e==='nangis'){L(c,P(`M${x-11},${y-3}Q${x},${y+9} ${x+11},${y-3}`),INK,5.5);F(c,el(x,y+13,8,6),'#8fdcf5')}
    else if(e==='kencang'){L(c,P(s<0?`M${x-9},${y-9}L${x+8},${y}L${x-9},${y+9}`:`M${x+9},${y-9}L${x-8},${y}L${x+9},${y+9}`),INK,5.5)}
    else if(e==='marah'){F(c,el(x+ls*2,y+3,9,10*kedip),INK);F(c,el(x-3,y,3.4),'#fff');L(c,P(`M${x-s*13},${y-5}L${x+s*13},${y-16}`),INK,6)}
    else if(e==='dizzy'){L(c,P(`M${x-8},${y-8}l16,16M${x+8},${y-8}l-16,16`),INK,5)}
    else if(p.d.wg){c.save();c.translate(x*.9+ls*2,y+3+ly*2);c.scale(1,kedip);const be=e==='wow'?1.3:1;F(c,el(0,0,6.6*be,8.4*be),INK);F(c,el(-1.8+ls,-2.6+ly*2,2.3*be),'#fff');c.restore();const m=p.mt||p.d.m;if(m==='ngantuk'&&e!=='wow')L(c,P(`M${x*.9-11|0},${y-6-s}L${x*.9+11|0},${y-6+s}`),INK,4);if(m==='lentik')L(c,P(`M${x*.9+s*6|0},${y+1}l${s*7},-2M${x*.9+s*5|0},${y+6}l${s*7},1`),INK,2.8)}
    else{c.save();c.translate(x+ls*2,y+ly*2);c.scale(w,kedip);const be=e==='wow'?1.25:1;F(c,el(0,0,11*be,14*be),INK);F(c,el(-3.4+ls*2,-5+ly*2,4.6*be),'#fff');F(c,el(4,6,2.2*be),'#fff');c.restore();
      if((p.mt||p.d.m)==='ngantuk'&&e!=='wow'){c.save();c.clip(el(x,y,14,16));F(c,rr(x-16,y-22,32,15),dk(k,.12));c.restore();L(c,P(`M${x-13},${y-6}H${x+13}`),INK,4)}
      if(p.d.m==='lentik')L(c,P(`M${x+s*8},${y-10}l${s*8},-7M${x+s*11},${y-4}l${s*9},-2`),INK,3.6)}
    const pp=p.d.wg?.26:.55;c.globalAlpha*=pp;F(c,el(s*46,-96,11,7),'#ff6f8d');c.globalAlpha/=pp}
  const m=p.mo;
  if(m>.05){const h=5+m*15,w=8+m*7;c.save();const q=P(`M${-w},-91Q0,-94 ${w},-91Q${w},${-91+h*1.25} 0,${-91+h*1.25}Q${-w},${-91+h*1.25} ${-w},-91Z`);F(c,q,'#7a2136');c.clip(q);F(c,el(0,-91+h*1.2,w*.75,h*.55),'#ff7f95');c.restore()}
  // mulut yang lagi mingkem ketutup belalai, kecuali belalainya pendek
  else if(p.d.t==='gajah'&&p.d.h!=='pendek');
  else if(p.mouth==='sad')L(c,P('M-9,-83Q0,-93 9,-83'),INK,3.6);
  else if(p.mouth==='flat')L(c,P('M-7,-87H7'),INK,3.6);
  else L(c,P('M-10,-91Q-5,-83 0,-90Q5,-83 10,-91'),INK,3.6);
  if(p.d.t!=='gajah'||p.d.wg)(HIDUNG[p.d.h]||HIDUNG.mungil)[1](c);
  const x=AKSES[p.d.a];if(x&&x[1]==='m'){c.save();x[2](c,k,b,p);c.restore()}
}
// ciri tiap jenis: b digambar di belakang badan (jambang bulu), m di atas muka (kumis, belalai, jenggot, gigi)
const JAMBANG='M-50,-126L-69,-117L-60,-110L-75,-97L-61,-93L-66,-80L-46,-84Z',JAMBANG2='M50,-126L69,-117L60,-110L75,-97L61,-93L66,-80L46,-84Z';
const perutB=fx=>{const x=fx*13|0;return P(`M${x-40},-50Q${x-37},-57 ${x-31},-61Q${x-25},-65 ${x-20},-72Q${x-11},-72 ${x-5},-78Q${x+1},-74 ${x+6},-78Q${x+12},-72 ${x+20},-72Q${x+25},-65 ${x+31},-61Q${x+37},-57 ${x+40},-50A43,40 0 1 1 ${x-40},-50Z`)};
const jambul=(c,k)=>S(c,P('M-15,-166Q-16,-184 -5,-191Q-6,-181 0,-178Q4,-190 14,-189Q8,-180 14,-168Q0,-162 -15,-166Z'),k,3);
const KUMISH=P('M-40,-98L-70,-103M-40,-92L-69,-89M40,-98L70,-103M40,-92L69,-89');
const NBL=11; // seberapa naik belalainya
const CIRI={
 kucing:{b:(c,k)=>{S(c,P(JAMBANG),k,3);S(c,P(JAMBANG2),k,3)},m:(c,k,b,p)=>{if(p.d.c!=='belang')L(c,P('M-15,-141Q-12,-148 -11,-155M0,-139V-156M15,-141Q12,-148 11,-155'),k==='#ffefdc'?'#e3b98e':dk(k,.24),5);c.save();c.globalAlpha*=.42;L(c,KUMISH,INK,2);c.restore()}},
 kelinci:{b:(c,k)=>{S(c,P(JAMBANG),k,3);S(c,P(JAMBANG2),k,3);jambul(c,k)},m:(c,k,b,p)=>{if(p.mo<.05&&p.mouth!=='sad'&&p.mouth!=='flat'){S(c,rr(-6,-88,6,9,2),'#fffef8',1.6);S(c,rr(0,-88,6,9,2),'#fffef8',1.6)}F(c,P('M-20,-101h.1M-14,-96h.1'),INK);for(const[x,y]of[[-17,-97],[-13,-92],[17,-97],[13,-92]])F(c,el(x,y,1.5),dk(k,.34))}},
 beruang:{b:(c,k)=>jambul(c,k),m(){}},
 kambing:{b:(c,k)=>{S(c,P(JAMBANG),k,3);S(c,P(JAMBANG2),k,3)},m:(c,k,b,p)=>{if(!p.d.wg)return;/* jenggot dan jambul cuma buat warga, piaraanmu polos */const o=(p.mo||0)*13|0;S(c,P(`M-11,${-79+o}Q-9,${-62+o} 1,${-57+o}Q0,${-64+o} 5,${-61+o}Q11,${-70+o} 11,${-79+o}Q0,${-74+o} -11,${-79+o}Z`),mix(b,k,.42),3);jambul(c,b)}},
 gajah:{b:()=>{},m:(c,k,b,p)=>{c.save();c.translate(0,-NBL);const g=sin(p.t*2.1)*2|0;const[a,r]=(BELALAI[p.d.h]||BELALAI.lengkung)[1](g);S(c,P(a),k,4);L(c,P(r),dk(k,.24),2.4);for(const s of[-1,1])S(c,P(`M${s*13},-90q${s*3},12 ${s*13},13q${s*-1},-10 ${s*-5},-16Z`),'#fffdf3',2.4);c.restore()}}};
// warga: warna diredam ke arah tanah, supaya piaraanmu yang paling menonjol
const _WW={};const warnaW=w=>_WW[w]||(_WW[w]=[mix((WARNA[w]||WARNA.lapis)[0],'#a3907f',.36),mix((WARNA[w]||WARNA.lapis)[1],'#e9dccb',.5)]);
// tanda pengenal piaraanmu: tali rafia merah dengan sobekan kardus tempat dia ditemukan
const kalungK=(c,fx,t)=>{const x=fx*12|0,o=t==='gajah'?22:0;L(c,P(`M-58,-86Q${x},${-60+o} 58,-86`),'#b3202f',7);L(c,P(`M-58,-87Q${x},${-62+o} 58,-87`),'#ee4a55',4);c.save();c.translate(x,-61+o*.62);c.rotate(-fx*.08);L(c,el(0,-9,3.4,3.8),'#b9791c',2.6);S(c,el(0,1,10.5,10),'#ffcb3d',4);c.save();c.beginPath();c.ellipse(0,1,10.5,10,0,0,TAU);c.clip();F(c,rr(-13,.4,26,3.4,0),'#e29a1f');F(c,el(-4,-4.4,3.4,2.3,-.5),'rgba(255,255,255,.85)');c.restore();F(c,el(0,6.6,1.9),'#7a4a12');L(c,P('M0,7V11'),'#7a4a12',1.8);c.restore()};
const KRG=new Map();
// tekstur goni cukup dibuat sekali
const goni=k=>{let v=KRG.get(k);if(!v){v=document.createElement('canvas');v.width=v.height=24;const c=v.getContext('2d');c.fillStyle=k;c.fillRect(0,0,24,24);c.fillStyle='rgba(120,76,34,.2)';for(let i=0;i<4;i++)for(let j=0;j<4;j++)c.fillRect(i*6+(j%2)*3,j*6,3,2.4);c.fillStyle='rgba(255,240,205,.26)';for(let i=0;i<4;i++)for(let j=0;j<4;j++)c.fillRect(i*6+(j%2)*3,j*6+3,3,2);KRG.set(k,v)}return v};
function karungG(c,p){const u=clamp((p.z-(p.bz||0))/90,0,1),q=clamp(-(p.sq||0)*2.2,-.5,.7),g_=sin((p.t||0)*13)*u*5|0,b=lerp(9,-3,u)|0,l=lerp(90,64,u)+q*-16|0,k='#d8b07a';
 // badan karung: melebar waktu menapak, menguncup waktu di udara
 const Q=P(`M-78,-80C-86,-58 ${-l-3},-34 ${-l},${b-14}Q${-l+2},${b+3} ${-l+24},${b+2}Q${-28+g_},${b-(u>.3?9:3)} ${g_},${b+3}Q${28+g_},${b-(u>.3?9:3)} ${l-24},${b+2}Q${l-2},${b+3} ${l},${b-14}C${l+3},-34 86,-58 78,-80Q0,-64 -78,-80Z`);
 S(c,Q,k,9,c=>{const t=c.createPattern(goni(k),'repeat');c.fillStyle=t;c.fillRect(-110,-100,220,130);
  // lipatan kain mengikuti kaki
  for(const[x,w]of[[-56,8],[-30,-6],[31,7],[57,-8]])L(c,P(`M${x},-76Q${x+w},-44 ${x+w*.4-Math.sign(x)*u*12|0},${b-4}`),'rgba(104,62,26,.3)',5);for(const s of[-1,1])F(c,el(s*lerp(38,24,u),b-12,24,15),'rgba(255,238,200,.28)');
  // tambalan merah di kanan, jahitan samping di kiri
  c.save();c.translate(52,-26);c.rotate(.16);S(c,rr(-15,-14,30,27,3),'#c9503c',3);c.setLineDash([4,3.4]);L(c,rr(-11.5,-10.5,23,20,2),'#ffe9c4',2.2);c.setLineDash([]);c.restore();c.setLineDash([6,5]);L(c,P(`M-70,-74Q-80,-40 ${-l+10},${b-8}`),'#8a5430',3);c.setLineDash([])});
 // bibir karung digulung
 S(c,P('M-84,-83Q-88,-70 -78,-66Q0,-48 78,-66Q88,-70 84,-83Q80,-88 74,-84Q0,-67 -74,-84Q-80,-88 -84,-83Z'),'#c4975c',5);for(let i=-5;i<6;i++)L(c,P(`M${i*14},${-73+(25-i*i)*.42|0}l5,9`),'rgba(104,62,26,.35)',3)}
function drawPet(c,p){
  const d=p.d,wg=d.wg,W=wg?warnaW(d.w):WARNA[d.w]||WARNA.lapis,k=W[0],b=W[1],fx=p.fx,wr=p.wear||{};
  c.save();c.translate(p.x+(p.ex||0),p.y+(p.ey||0));
  if(!p.noSh){const z=p.z-(p.bz||0),h=Math.max(.35,1-z/420),y0=-(p.bz||0),s=p.s;c.globalAlpha=.13;F(c,el(15*s,y0+3*s,82*s*h,13*s*h),INK);const a=1-Math.min(1,(z+(p.hop||0))/46);if(a>0){c.globalAlpha=.2*a;F(c,el(3*s,y0+1*s,60*s,7*s),INK);c.globalAlpha=.24*a;for(const u of[-1,1]){const o=u>0?p.wl:p.wl+PI,n=Math.max(0,sin(o))*p.wk;if(n<.5)F(c,el((u*31+fx*5+cos(o)*14*p.wk*p.dir+2)*s,y0+3*s,25*s,5.5*s),INK)}}c.globalAlpha=1}
  c.translate(0,-p.z-(p.hop||0));{const zm=p.s*(p.zm||1);const bd=d.bd||[1,1];c.scale(zm*bd[0]*(p.gd||1)*(p.sx===undefined?1:abs(p.sx)<.06?.06:p.sx),zm*bd[1])}
  if(p.rot){c.translate(0,-80);c.rotate(p.rot);c.translate(0,80)}
  const q=p.sq+(p.br||0),nf=(p.nf||0)*(1-(p.wk||0));c.scale((1+q*.75)*(1+nf*.014),(1-q)*(1+nf*.024));
  if(wr.back&&BAJU[wr.back]){c.save();c.translate(-fx*7,0);BAJU[wr.back].g(c,p.t);c.restore()}
  if(!p.tbn){c.save();c.translate(-fx*46-p.dir*14,-40);c.scale(-p.dir,1);c.rotate(sin(p.tw)*.2);(TAIL[d.e]||TAIL.kucing)[1](c,k,b);c.restore()}
  for(const s of[-1,1]){const o=s>0?p.wl:p.wl+PI,ux=cos(o)*14*p.wk*p.dir,uy=Math.max(0,sin(o))*15*p.wk;{const u=s*31+fx*5+ux|0,v=-7-uy|0,kk=dk(k,.12);/* sandal jepit: warnanya boleh beda kiri dan kanan */if(d.sd)S(c,rr(u-27,v+3,54,10,5),d.sd[s>0?1:0],4);S(c,el(u,v,24,12),kk,4);if(d.sd){L(c,P(`M${u-17},${v+5}Q${u-9},${v-9} ${u+(fx*4|0)},${v-10}Q${u+9},${v-9} ${u+17},${v+5}`),dk(d.sd[s>0?1:0],.5),8.5);L(c,P(`M${u-17},${v+5}Q${u-9},${v-9} ${u+(fx*4|0)},${v-10}Q${u+9},${v-9} ${u+17},${v+5}`),d.sd[s>0?1:0],5)}if(!wg)L(c,P(`M${u-7+(fx*4|0)},${v+4}q1,5 0,7M${u+7+(fx*4|0)},${v+4}q-1,5 0,7`),dk(k,.4),2.6)}}
  {const[kx,ky,kg]=PKL[d.t]||PKL.kucing,ea=clamp(p.ea,-.34,.34)*kg,eb=clamp(p.eb,-.4,.42)*kg;for(const s of[-1,1]){c.save();c.translate(s*kx+fx*7,ky);c.rotate(ea+s*(.24+eb+nf*.045));c.scale(s*(1-s*fx*.15),1);(EAR[d.t]||EAR.kucing)[1](c,k,b);if(s>0&&d.a==='anting'){const[u,v]=ANT_[d.t]||ANT_.kucing;L(c,el(u+3,v+7,7.5,8.5),'#b9791c',4.6);L(c,el(u+3,v+7,7.5,8.5),'#ffd04a',3);F(c,el(u,v-1,3),'#ffe9a6')}c.restore()}}
  if(!wg)(CIRI[d.t]||CIRI.kucing).b(c,k,b,fx);S(c,BODY,k,11);
  c.save();c.clip(BODY);(CORAK[d.c]||CORAK.polos)[1](c,k);if(wg)F(c,el(fx*13,-36,43,40),b);else{c.save();c.translate(0,-36);c.scale(1+nf*.05,1+nf*.045);c.translate(0,36);F(c,perutB(fx),b);c.restore();L(c,P('M-15,-58q4,5 8,0M7,-60q4,5 8,0M-4,-47q4,5 8,0'),dk(b,.16),2.4)}c.globalAlpha=.16;c.fillStyle='#4a1040';c.fill(geser(BODY,-12,-13),'evenodd');c.globalAlpha=1;
  if(p.dirt>.02){c.globalAlpha=Math.min(.6,p.dirt);for(const[x,y,r]of[[-44,-60,17],[34,-28,20],[-14,-22,12],[48,-88,11],[-38,-140,12]])F(c,P(`M${x-r},${y}q${r*.4},${-r} ${r},${-r*.7}q${r},${r*.1} ${r},${r*.8}q${-r*.2},${r*.8} ${-r},${r*.6}q${-r},${r*.2} ${-r},${-r*.7}Z`),'#6e4726');c.globalAlpha=1}
  c.restore();
  if(wr.body&&BAJU[wr.body]){c.save();BAJU[wr.body].g(c,p.t);c.restore()}
  if(wr.back&&BAJU[wr.back]&&BAJU[wr.back].gd){c.save();c.translate(fx*3,0);BAJU[wr.back].gd(c,p.t);c.restore()}
  // corak dada digambar sebelum kalung, supaya loncengnya selalu di depan
  if(!wg&&(CIRI[d.t]||{}).d){c.save();c.translate(fx*14,5);CIRI[d.t].d(c,k,b,p);c.restore()}
  if(!wg&&!wr.body&&!p.karung&&!p.polos&&d.w!=='lumpur'&&S_&&(S_.jadi||sceneName==='judul'))kalungK(c,fx,d.t);
  if(p.karung){karungG(c,p);hurufB(c,-2,-36,[{t:'BERAS',sz:22,y:9,f:'800 22px Fredoka,sans-serif'}],104,38,'sablon','#8a3b32','#d9b27c',{gy:.04,id:'kr',al:g=>{for(let i=0;i<15;i++)F(g,rr(i*8+2,0,1.4,40),'rgba(217,178,124,.45)')}})}
  for(const s of p.tanpaTgn?[]:p.hrm?[-1]:[-1,1]){const a=p.arm;c.save();c.translate(s*57+fx*4,-76);c.rotate(s*(-.35-nf*.075-a*2.1+(p.wk?sin(p.wl)*.45*s*p.dir:0)+(a?sin(p.t*16)*.2*a:0)));S(c,P('M-12,-6C-12,-16 12,-16 12,-6C14,12 12,34 0,34C-12,34 -14,12 -12,-6Z'),k,5);if(!wg)L(c,P('M-4,25v6M4,25v6'),dk(k,.36),2.2);c.restore()}
  c.save();c.translate(fx*15,(p.ly||0)*3);wajah(c,p,k,b);if(!wg||d.t==='gajah'||d.t==='kambing')(CIRI[d.t]||CIRI.kucing).m(c,k,b,p);if(wr.face&&BAJU[wr.face]){c.save();BAJU[wr.face].g(c,p.t);c.restore()}c.restore();
  {const x=AKSES[d.a];if(x&&x[1]==='k'&&!wr.head){c.save();c.translate(fx*(d.a==='perban'?9:7),0);x[2](c,k,b,p);c.restore()}}
  if(wr.head&&BAJU[wr.head]){c.save();c.translate(fx*6,0);BAJU[wr.head].g(c,p.t);c.restore()}
  if(p.foam)for(const f of p.foam)busa(c,f.x,f.y,f.r);
  if(p.makan){c.save();c.translate(fx*22,-66);c.scale(.62,.62);gigit(c,p.makan.b,c=>FOOD[p.makan.id].g(c));c.restore()}
  if(p.hold){c.save();c.translate(0,-236);c.rotate(sin(p.t*3)*.08);ikon(c,p.hold,96);c.restore()}
  if(p.em&&EMOT[p.em.k]&&EMOT[p.em.k].g){c.save();EMOT[p.em.k].g(c,p,p.em.t);c.restore()}
  c.restore();
}
function busa(c,x,y,r){F(c,el(x,y,r),'#e3f6ff');F(c,el(x-r*.1,y-r*.12,r*.84),'#fff');c.globalAlpha*=.7;F(c,el(x+r*.3,y+r*.35,r*.2),'#ffd3df');c.globalAlpha/=.7}
function gigit(c,b,f){c.save();const q=new Path2D(BIG);[[34,-26],[36,16],[2,34]].slice(0,b).forEach(([x,y])=>q.addPath(el(x,y,21)));c.clip(q,'evenodd');f(c);c.restore()}

function drawAyam(c,a){c.save();c.translate(a.x,a.y);bayangG(c,0,0,48);c.translate(0,-(a.z||0)-abs(sin(a.t*18))*7*(a.run?1:0));c.scale(a.dir*(a.s||1),a.s||1);
  const l=a.run?sin(a.t*18)*12:0;L(c,P(`M-6,-18L${-6+l},0h8M8,-18L${8-l},0h8`),'#f0a23a',4.5);
  S(c,P('M-20,-30C-46,-40 -50,-66 -42,-78C-34,-70 -30,-74 -24,-66Z'),'#a34a2a',5);
  S(c,P('M-34,-44C-34,-66 0,-58 12,-78C14,-94 36,-94 38,-76C40,-54 34,-14 2,-14C-20,-14 -34,-26 -34,-44Z'),'#fff3e0',8);
  F(c,P('M14,-90C12,-102 22,-104 24,-96C28,-106 38,-100 34,-88Z'),'#ea3b4d');F(c,P('M36,-80L52,-75L37,-70Z'),'#f0a23a');F(c,el(38,-64,5,8),'#ea3b4d');F(c,el(28,-79,3.6,4.6),INK);
  c.save();c.translate(-6,-44);c.rotate(a.run?sin(a.t*26)*.5-.3:0);S(c,P('M-20,-8C-8,-18 14,-12 16,2C6,14 -14,12 -20,-8Z'),'#f3c98f',4);c.restore();c.restore()}

// ---------------- MAKANAN & TEMUAN (100x100, tengah 0,0) ----------------
const daun=(c,w=44)=>S(c,P(`M${-w},14Q${-w*.4},-2 ${w},8Q${w*.6},32 ${-w*.5},30Z`),'#4f9a4a',4);
const ikanG=(k,w=40,h=20)=>c=>{S(c,P(`M${w*.55},0L${w*1.12},-${h}Q${w*.98},0 ${w*1.12},${h}Z`),dk(k,.1),3);S(c,P(`M-${w},2C-${w*.6},-${h*1.3} ${w*.4},-${h*1.2} ${w*.72},0C${w*.4},${h*1.2} -${w*.6},${h*1.25} -${w},2Z`),k,6);F(c,P(`M-6,-${h}Q6,-${h*1.8} 18,-${h*.8}Z`),dk(k,.2));F(c,el(-w*.6,-3,5),'#fff');F(c,el(-w*.62,-3,3),INK);L(c,P(`M-${w*.3},-${h*.6}Q-${w*.12},0 -${w*.3},${h*.6}`),dk(k,.24),2.5)};
const FOOD={
 klepon:{n:'Klepon',p:6,ny:18,g:c=>{daun(c);for(const[x,y]of[[-18,4],[20,6],[0,-16]]){S(c,el(x,y,18),'#74bf58',5);for(let i=0;i<7;i++)F(c,el(x+cos(i*2.4)*11,y+sin(i*2.4)*11,2.4,1.5,i),'#fff')}}},
 pisang:{n:'Pisang goreng',p:8,ny:24,g:c=>{for(const a of[-.5,.1,.6]){c.save();c.rotate(a);S(c,P('M-36,8C-30,-14 24,-18 38,-4C40,8 30,16 0,16C-20,18 -36,18 -36,8Z'),'#e59a35',6);F(c,el(-12,-2,5,3),'#ffcf72');F(c,el(12,4,6,3),'#ffcf72');c.restore()}}},
 nasi:{n:'Nasi bungkus',p:15,ny:45,g:c=>{S(c,P('M-42,26L-24,-24Q0,-34 24,-24L42,26Q0,38 -42,26Z'),'#b98553',7);S(c,P('M-26,2Q-16,-28 0,-28Q18,-28 28,2Q0,14 -26,2Z'),'#fffdf3',5);S(c,el(10,-14,13,9),'#c4532f',3);F(c,el(-12,-10,7,4,.4),'#5fae4c');F(c,el(-4,-20,4),'#f2486b')}},
 doger:{n:'Es doger',p:12,ny:15,sen:16,g:c=>{S(c,P('M-26,-18H26L18,38H-18Z'),'#ff9ab0',6,c=>{F(c,rr(-30,14,60,30),'#ffd7de')});S(c,P('M-28,-18C-26,-42 26,-46 28,-18Z'),'#ffc3cf',5);for(const[x,y]of[[-12,-28],[8,-34],[16,-24]])F(c,el(x,y,4,2.4,x),'#5fae4c');L(c,P('M10,-30L22,-50'),'#5a3a86',5)}},
 cilok:{n:'Cilok',p:5,ny:14,sen:4,g:c=>{L(c,P('M-34,34L32,-36'),'#d8b27a',5);for(const[x,y]of[[-16,16],[2,-4],[20,-22]]){S(c,el(x,y,16),'#f0dcc0',5);F(c,P(`M${x-14},${y-4}Q${x},${y-20} ${x+14},${y-2}Q${x+6},${y+6} ${x+2},${y}Q${x-6},${y+8} ${x-14},${y-4}Z`),'#b3432b')}}},
 bakso:{n:'Bakso',p:14,ny:38,sen:6,g:c=>{S(c,P('M-42,-6H42C40,24 20,34 0,34C-20,34 -40,24 -42,-6Z'),'#fffaf0',7);F(c,rr(-38,8,76,5,2),'#3f8fd8');S(c,el(0,-6,42,13),'#c98544',4);for(const[x,y]of[[-16,-12],[6,-16],[22,-8]])S(c,el(x,y,11),'#a8755a',4);F(c,el(-2,-3,8,3),'#5fae4c')}},
 telur:{n:'Telur',p:0,ny:16,jual:6,g:c=>S(c,P('M0,-34C20,-34 30,-6 30,8C30,24 18,34 0,34C-18,34 -30,24 -30,8C-30,-6 -20,-34 0,-34Z'),'#ffe3c0',8)},
 tomat:{n:'Tomat',p:0,ny:16,jual:9,g:c=>{S(c,el(0,4,32,28),'#ee4a3c',8);F(c,P('M0,-20L-16,-28L-6,-18L-18,-10L0,-14L18,-10L6,-18L16,-28Z'),'#4c9a4a')}},
 jagung:{n:'Jagung',p:0,ny:26,jual:16,g:c=>{c.rotate(.5);S(c,P('M0,-42C16,-34 18,10 10,30H-10C-18,10 -16,-34 0,-42Z'),'#ffc832',5,c=>{for(let y=-36;y<30;y+=9)for(let x=-14;x<16;x+=9)F(c,el(x,y,3.6),'#ffe07c')});S(c,P('M-10,32C-30,14 -24,-10 -18,-16C-12,0 -4,16 2,34Z'),'#5fae4c',4);S(c,P('M10,32C30,14 24,-10 18,-16C12,0 4,16 -2,34Z'),'#5fae4c',4)}},
 semangka:{n:'Semangka',p:0,ny:40,sen:10,jual:34,g:c=>{S(c,P('M-44,-14A44,44 0 0 0 44,-14Z'),'#3f8f46',5);F(c,P('M-38,-14A38,38 0 0 0 38,-14Z'),'#e9f7c9');F(c,P('M-33,-14A33,33 0 0 0 33,-14Z'),'#f2556a');for(const[x,y]of[[-16,-4],[0,4],[16,-4],[-6,-6],[8,8]])F(c,el(x,y,2.4,4),INK)}},
 nila:{n:'Ikan nila',p:0,ny:24,jual:12,g:ikanG('#7fa9b8')},
 lele:{n:'Lele',p:0,ny:30,jual:20,g:c=>{ikanG('#6d6a7c',42,13)(c);L(c,P('M-38,4Q-50,14 -48,24M-36,6Q-42,18 -36,26'),'#4a475c',2.5)}},
 gurame:{n:'Gurame',p:0,ny:48,jual:42,g:ikanG('#d98a5a',42,27)}};
const TEMUAN={
 sandal:['Sandal jepit kiri','Kanannya entah di mana.',c=>{c.rotate(.3);S(c,P('M-16,40C-24,20 -22,-36 0,-40C22,-38 24,18 14,40Q0,46 -16,40Z'),'#fff',5);L(c,P('M0,-20C-10,-10 -14,2 -14,12M0,-20C10,-10 14,2 13,12'),'#3f8fd8',6)}],
 gigi:['Gigi palsu','Masih ada yang nyari, pasti.',c=>{S(c,P('M-34,-8C-30,-32 30,-32 34,-8V6H-34Z'),'#ff8fa8',5);S(c,P('M-34,24C-30,40 30,40 34,24V12H-34Z'),'#ff8fa8',5);for(let i=0;i<6;i++){S(c,rr(-30+i*10,-8,9,13,3),'#fffdf3',2);S(c,rr(-30+i*10,9,9,12,3),'#fffdf3',2)}}],
 kaset:['Kaset kusut','Side B isinya suara hujan.',c=>{S(c,rr(-40,-26,80,52,7),'#5b4a86',6);S(c,rr(-30,-18,60,24,4),'#ffe2a8',3);for(const x of[-14,14]){F(c,el(x,-5,8),'#fff');F(c,el(x,-5,3.5),INK)}L(c,P('M-20,26C-30,44 -4,34 -10,46M14,26C10,40 32,34 24,46'),'#6b3f2a',3)}],
 kunci:['Kunci misterius','Bukan kunci motor. Udah dicoba.',c=>{c.rotate(-.7);L(c,el(0,-24,14),'#d9992b',9);L(c,P('M0,-8V38M0,36H13M0,24H10'),'#d9992b',8)}],
 akik:['Batu akik','Sempat ditawar tetangga 2 juta.',c=>{S(c,P('M-24,20C-34,34 34,34 24,20L16,0H-16Z'),'#cdd2dc',5);S(c,el(0,-10,28,22),'#1fa37a',7);F(c,el(-9,-18,8,4,-.5),'#c9ffe8')}],
 panci:['Panci bolong','Bagus buat topi darurat.',c=>{S(c,P('M-34,-18H34L28,28H-28Z'),'#b9c3d2',7);F(c,el(8,8,9,7),INK);S(c,rr(-40,-26,80,10,5),'#d6dde8',3);L(c,P('M34,-12H50'),INK,8)}],
 surat:['Surat cinta basah','Tulisannya luntur, sisa "Dari: B".',c=>{c.rotate(-.12);S(c,rr(-38,-26,76,52,4),'#fff0dc',5);L(c,P('M-38,-24L0,8L38,-24'),'#d9a77e',4);F(c,P('M0,14C-12,2 -14,-8 -6,-10C-2,-10 0,-6 0,-4C0,-6 2,-10 6,-10C14,-8 12,2 0,14Z'),'#f2486b')}],
 robot:['Robot tanpa tangan','Tetap semangat.',c=>{S(c,rr(-20,-2,40,34,6),'#4aa3a2',5);S(c,rr(-24,-38,48,34,8),'#ffc832',5);F(c,el(-9,-22,6),INK);F(c,el(10,-22,6),INK);L(c,P('M0,-38V-48'),INK,3);F(c,el(0,-48,5),'#f2486b');S(c,rr(-16,32,12,12,3),INK,2);S(c,rr(4,32,12,12,3),INK,2)}],
 koki:['Ikan mas koki','Kok bisa ada di empang?',ikanG('#ff8a2b',30,22)],
 ban:['Ban bekas','Lubangnya pas buat pantat.',c=>{S(c,el(0,0,40),'#443a4e',7);F(c,el(0,0,19),'#ffe6ea');for(let i=0;i<14;i++){const a=i*TAU/14;L(c,P(`M${cos(a)*32},${sin(a)*32}L${cos(a)*39},${sin(a)*39}`),'#6b5f78',4)}}]};

// ---------------- PERABOT (lantai: titik 0,0 di bawah; dinding: di tengah) ----------------
const kaki=(c,xs,h,k='#7a4a2c',w=9)=>xs.forEach(x=>S(c,rr(x-w/2,-h,w,h,3),k,3));
const pot=(c,w,h,k='#d2693f')=>{S(c,P(`M${-w/2},${-h}H${w/2}L${w*.36},0H${-w*.36}Z`),k,6);S(c,rr(-w/2-5,-h-9,w+10,14,5),k,4)};
const ITEM={
 tikar:{n:'Tikar pandan',p:20,lv:1,t:['jadul','nyaman'],z:'r',w:340,h:90,g:c=>{const q=pg(-138,-38,138,-38,168,38,-168,38);S(c,q,'#e4c07a',4,c=>{for(let i=-24;i<24;i++)L(c,P(`M${i*16-20},-40l40,80M${i*16+20},-40l-40,80`),'rgba(150,95,35,.22)',4);for(const y of[-30,24])F(c,rr(-180,y,360,7),'#e2577a');for(const y of[-20,15])F(c,rr(-180,y,360,4),'#4c9a5b')})}},
 karpet:{n:'Karpet kue lapis',p:65,lv:2,t:['lucu','nyaman'],z:'r',w:320,h:100,g:c=>{['#e2577a','#fff3ea','#ff8fa8','#fff3ea','#6fbf78','#fff3ea','#ff8fa8'].forEach((k,i)=>F(c,el(0,0,158-i*22,48-i*6.6),k));}},
 kursi:{n:'Kursi rotan',p:45,lv:1,t:['jadul','nyaman'],w:128,h:150,use:'duduk',seat:52,g:c=>{kaki(c,[-44,44],40,'#a8692f');S(c,P('M-56,-44C-66,-110 -46,-150 0,-150C46,-150 66,-110 56,-44Z'),'#dca35a',8);c.save();c.clip(P('M-42,-50C-48,-104 -34,-134 0,-134C34,-134 48,-104 42,-50Z'));F(c,rr(-60,-150,120,110),'#b87a38');for(let i=-9;i<10;i++)L(c,P(`M${i*12-30},-150l60,110M${i*12+30},-150l-60,110`),'#f0c27e',3);c.restore();S(c,rr(-60,-62,120,24,12),'#f2738e',6);S(c,rr(-62,-42,124,12,6),'#dca35a',3)}},
 sofa:{n:'Sofa gembul',p:140,lv:3,t:['nyaman','mewah'],w:270,h:135,use:'duduk',seat:52,g:c=>{kaki(c,[-104,104],16,'#6b3f2a',14);S(c,rr(-112,-132,224,96,34),'#8a6fd6',9);S(c,rr(-104,-70,106,34,14),'#a58df0',6);S(c,rr(-2,-70,106,34,14),'#a58df0',6);S(c,rr(-134,-96,44,84,20),'#8a6fd6',7);S(c,rr(90,-96,44,84,20),'#8a6fd6',7);S(c,rr(-92,-36,184,24,6),'#7459c4',5);c.save();c.translate(-62,-88);c.rotate(-.2);S(c,rr(-24,-22,48,44,12),'#ffc84a',5);c.restore()}},
 meja:{n:'Meja teh',p:30,lv:1,t:['jadul'],w:150,h:88,g:c=>{kaki(c,[-54,54],52,'#8a5430',10);S(c,P('M-72,-60H72L64,-36Q48,-46 32,-36Q16,-46 0,-36Q-16,-46 -32,-36Q-48,-46 -64,-36Z'),'#fff4ea',4,c=>{for(let x=-70;x<80;x+=18)F(c,rr(x,-64,8,40),'#ffb3c1')});S(c,rr(-76,-66,152,13,6),'#b8763f',4);S(c,P('M-40,-66C-44,-90 -4,-90 -8,-66Z'),'#4aa3a2',4);L(c,P('M-10,-76Q4,-80 8,-88M-40,-80Q-54,-78 -46,-68'),'#4aa3a2',5);F(c,el(-24,-87,4),'#ffc84a');S(c,rr(16,-80,18,14,4),'#fffaf0',3);S(c,rr(42,-80,18,14,4),'#fffaf0',3)}},
 tv:{n:'TV tabung',p:85,lv:2,t:['elektronik','jadul'],w:150,h:182,use:'nyala',g:c=>{S(c,rr(-66,-64,132,60,6),'#a8683a',6);S(c,rr(-58,-54,54,40,4),'#c58550',3);S(c,rr(4,-54,54,40,4),'#c58550',3);F(c,el(-10,-34,3),INK);F(c,el(10,-34,3),INK);L(c,P('M-6,-158L-30,-184M6,-158L34,-182'),'#6b5f78',4);S(c,rr(-64,-160,128,98,14),'#e0533f',8);S(c,rr(-54,-150,88,78,16),'#3b2f4a',4);F(c,el(48,-138,7),'#ffe2a8');F(c,el(48,-118,7),'#ffe2a8');for(let i=0;i<4;i++)L(c,P(`M42,${-98+i*8}h12`),'#8e2c22',3)},
  live:(c,t,it)=>{if(it.off)return;c.save();c.clip(rr(-49,-145,78,68,12));F(c,rr(-60,-150,100,80),mix('#79d3f0','#ffd66b',.5+.5*sin(t*2)));F(c,el(-12+sin(t*3)*14,-92,22,18),'#ff7d98');F(c,el(-12+sin(t*3)*14,-116-abs(sin(t*6))*5,13),'#ff7d98');F(c,rr(-60,-86,100,12),'#6b4fb8');c.globalAlpha=.25;F(c,P('M-49,-145h30l-40,68Z'),'#fff');c.restore()},gl:[-10,-110,120,'#9fe3ff']},
 kipas:{n:'Kipas angin',p:55,lv:1,t:['elektronik'],w:100,h:190,use:'kipas',g:c=>{S(c,el(0,-7,40,10),'#5a78c4',4);S(c,rr(-5,-110,10,104,4),'#dfe6f2',3);S(c,rr(-14,-108,28,26,8),'#5a78c4',4)},
  live:(c,t,it)=>{c.save();c.translate(0,-140);F(c,el(0,0,46),'rgba(210,228,250,.55)');c.save();c.rotate(it.off?.4:t*16);for(let i=0;i<3;i++){c.rotate(TAU/3);S(c,P('M0,-4C10,-34 30,-34 32,-16C26,-4 12,4 0,4Z'),'#7fb0ee',3)}c.restore();for(let i=0;i<8;i++)L(c,P(`M0,0L${cos(i*TAU/8)*46},${sin(i*TAU/8)*46}`),'rgba(255,255,255,.65)',2);L(c,el(0,0,46),'#eef3fb',6);L(c,el(0,0,26),'rgba(255,255,255,.7)',2.5);S(c,el(0,0,10),'#f2486b',3);c.restore()}},
 kulkas:{n:'Kulkas',p:150,lv:3,t:['elektronik','mewah'],w:116,h:222,use:'kulkas',g:c=>{kaki(c,[-44,44],10,INK,12);S(c,rr(-56,-222,112,214,16),'#8fd6c6',9);L(c,P('M-54,-150H54'),dk('#8fd6c6',.35),4);S(c,rr(32,-204,9,38,4),'#fff',2);S(c,rr(32,-138,9,56,4),'#fff',2);S(c,rr(-38,-128,26,32,3),'#fff7d6',2);L(c,P('M-33,-118h16M-33,-111h12'),'#a58',2);S(c,el(-6,-190,9),'#ff8fa8',2);S(c,P('M-36,-184l9,-14l9,14Z'),'#ffc84a',2);S(c,el(6,-116,7),'#7f61c4',2)}},
 kerupuk:{n:'Kaleng kerupuk',p:35,lv:1,t:['jadul','lucu'],w:92,h:112,g:c=>{S(c,rr(-42,-98,84,98,10),'#3f8fd8',8);S(c,rr(-46,-110,92,18,8),'#e8eef7',4);F(c,rr(-42,-30,84,8),'#ffd23f');S(c,rr(-28,-82,56,46,8),'#fff6e6',3);c.save();c.clip(rr(-26,-80,52,42,7));for(const[x,y]of[[-16,-50],[4,-46],[18,-56],[-6,-62],[14,-72],[-20,-70]])S(c,el(x,y,13),'#ffe9bd',3);c.restore()}},
 lampu:{n:'Lampu tidur jangkung',p:60,lv:1,t:['lampu','nyaman'],w:90,h:200,use:'nyala',g:c=>{S(c,el(0,-6,30,9),'#8a5430',3);S(c,rr(-4,-140,8,134,3),'#b8763f',2);S(c,P('M-24,-200H24L44,-134Q0,-122 -44,-134Z'),'#ffd98a',6,c=>{for(let x=-40;x<50;x+=16)L(c,P(`M${x*.5},-202L${x},-120`),'rgba(220,120,60,.3)',3)})},gl:[0,-150,240,'#ffc56b']},
 monstera:{n:'Janda bolong',p:40,lv:1,t:['tanaman'],w:130,h:172,g:c=>{for(const[x,y,a,s]of[[-34,-104,-.7,.85],[36,-98,.75,.85],[-14,-132,-.2,1],[22,-140,.35,.95],[0,-88,0,.8]]){L(c,P(`M0,-40Q${x*.3},${y*.6} ${x},${y+14}`),'#3b7a44',5);c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);S(c,P('M0,24C-34,20 -38,-14 -22,-30L-12,-20L-12,-36C-6,-42 6,-42 12,-36L12,-20L22,-30C38,-14 34,20 0,24Z'),'#4fa457',6);L(c,P('M0,22V-34'),'#8fd07e',2.5);for(const[u,v]of[[-16,-2],[16,-2],[-10,10],[11,10]])F(c,el(u,v,4,2.6,u*.05),'#2f6f3c');c.restore()}pot(c,56,42)}},
 lidah:{n:'Lidah mertua',p:25,lv:1,t:['tanaman','jadul'],w:80,h:140,g:c=>{for(const[x,h,a]of[[-16,70,-.18],[16,76,.2],[-5,96,-.05],[8,88,.08]]){c.save();c.translate(x,-34);c.rotate(a);const q=P(`M-10,0C-14,${-h*.5} -6,${-h*.85} 0,${-h}C8,${-h*.85} 14,${-h*.5} 10,0Z`);S(c,q,'#e6d46a',2);c.save();c.scale(.66,.95);S(c,q,'#3f8d50',4,c=>{for(let i=1;i<6;i++)L(c,P(`M-12,${-i*h/6}q12,8 24,0`),'rgba(190,230,150,.5)',3)});c.restore();c.restore()}pot(c,56,36,'#f2ead8');F(c,rr(-24,-24,48,6),'#3f8fd8')}},
 kasur:{n:'Kasur kapuk',p:95,lv:2,t:['nyaman'],w:280,h:120,use:'tidur',seat:60,g:c=>{S(c,rr(-138,-118,18,118,8),'#a8683a',5);S(c,rr(122,-84,18,84,8),'#a8683a',5);S(c,rr(-128,-42,258,26,6),'#8a5430',5);S(c,rr(-126,-74,254,38,16),'#fffaf0',6);S(c,rr(-118,-94,66,30,14),'#ffc3cf',5);S(c,P('M-44,-78Q40,-86 128,-76V-34H-52Z'),'#4aa3a2',7,c=>{for(let i=-3;i<9;i++)for(let j=0;j<3;j++)F(c,P(`M${i*20+(j%2)*10},${-74+j*18}l7,7l-7,7l-7,-7Z`),'#ffe2a8')})}},
 akuarium:{n:'Akuarium',p:170,lv:4,t:['mewah','tanaman'],w:180,h:172,g:c=>{S(c,rr(-78,-70,156,70,6),'#6b4a80',6);S(c,rr(-66,-58,60,46,4),'#8460a0',3);S(c,rr(6,-58,60,46,4),'#8460a0',3)},
  live:(c,t)=>{const q=rr(-84,-166,168,98,10);F(c,q,'#54bfe6');c.save();c.clip(q);F(c,rr(-90,-90,180,30),'#e8c98a');for(const x of[-60,-46,54]){L(c,P(`M${x},-86Q${x+sin(t*2+x)*10},-116 ${x+sin(t*1.7+x)*9},-140`),'#4c9a5b',8)}for(const[i,k]of[[0,'#ff8a2b'],[1,'#ffd23f'],[2,'#ff7d98']]){const u=t*(.5+i*.13)+i*2,x=sin(u)*58,y=-140+i*22+sin(t*2+i)*4;c.save();c.translate(x,y);c.scale(cos(u)>0?-.38:.38,.38);ikanG(k,34,20)(c);c.restore()}for(let i=0;i<4;i++){const y=(t*30+i*26)%90;F(c,el(20+sin(t*3+i)*5,-76-y,3),'rgba(255,255,255,.7)')}c.globalAlpha=.25;F(c,P('M-84,-166h40l-60,100Z'),'#fff');c.restore();L(c,q,'#e6f4fb',5)},gl:[0,-120,140,'#8fe4ff']},
 rak:{n:'Rak buku',p:75,lv:2,t:['jadul','nyaman'],w:140,h:206,g:c=>{S(c,rr(-68,-206,136,204,8),'#a8683a',8);const K=['#e0533f','#3f8fd8','#ffc84a','#4c9a5b','#8a6fd6','#ff8fa8','#fff3ea'];for(let r=0;r<3;r++){const y=-196+r*66;F(c,rr(-58,y,116,56,3),'#6b3f2a');let x=-54;for(let i=0;x<(r==1?14:46);i++){const w=9+(i*7+r*5)%7,h=36+(i*11+r*7)%14;S(c,rr(x,y+56-h,w,h,2),K[(i*3+r*2)%7],2);x+=w+1}}c.save();c.translate(36,-102);c.scale(.4,.4);FOOD.telur.g(c);c.restore();S(c,el(36,-92,16,5),'#fffaf0',2)}},
 galon:{n:'Dispenser galon',p:80,lv:2,t:['elektronik'],w:76,h:186,g:c=>{S(c,P('M-26,-126H26L30,-176Q30,-186 18,-186H-18Q-30,-186 -30,-176Z'),'#6fb8ea',6,c=>{F(c,rr(-40,-156,80,40),'#4f9fdc')});S(c,rr(-36,-126,72,124,10),'#f4f6fb',7);S(c,rr(-26,-108,52,36,6),'#c9d5e6',3);S(c,rr(-16,-104,10,14,3),'#3f8fd8',2);S(c,rr(6,-104,10,14,3),'#e0533f',2)}},
 motor:{n:'Motor bebek (parkir)',p:260,lv:4,t:['lucu','mewah'],w:230,h:150,use:'motor',g:c=>{for(const x of[-72,76]){S(c,el(x,-30,30),'#3b3044',4);F(c,el(x,-30,16),'#d9dee8');F(c,el(x,-30,6),'#6b5f78')}L(c,P('M76,-30L60,-110'),'#aab2c0',9);S(c,P('M-104,-74C-96,-96 -30,-96 -14,-74C-4,-52 18,-46 36,-54L52,-104L70,-100C74,-70 62,-34 34,-26H-34C-44,-52 -66,-58 -78,-56Z'),'#e5324b',8);S(c,P('M-92,-88Q-90,-104 -60,-102L-6,-92Q2,-78 -10,-78Z'),'#3b3044',5);S(c,P('M44,-54Q62,-70 100,-54Q92,-64 76,-68L58,-68Z'),'#e5324b',3);S(c,rr(46,-128,26,28,10),'#e5324b',5);F(c,el(72,-114,8,11),'#fff3b0');L(c,P('M56,-126L40,-138'),INK,7);L(c,P('M60,-128L52,-150'),'#aab2c0',3);S(c,el(50,-154,11,7),'#cfe6f7',2);S(c,rr(-52,-34,80,14,7),'#aab2c0',4)}},
 guci:{n:'Guci warisan',p:110,lv:3,t:['mewah','jadul'],w:80,h:130,g:c=>{S(c,P('M-16,-126H16C10,-106 36,-92 38,-60C40,-26 20,-4 18,0H-18C-20,-4 -40,-26 -38,-60C-36,-92 -10,-106 -16,-126Z'),'#fbfdff',9,c=>{L(c,P('M-50,-86H50M-50,-30H50'),'#3565b8',5);for(let i=-2;i<3;i++){L(c,el(i*22,-58,9),'#3565b8',4);F(c,el(i*22,-58,3),'#3565b8')}});S(c,rr(-22,-132,44,10,5),'#3565b8',3)}},
 gerobak:{n:'Gerobak bakso',p:300,lv:5,t:['lucu','jadul'],w:220,h:250,use:'bakso',g:c=>gerobak(c)},
 orgen:{n:'Orgen tunggal',p:220,lv:5,t:['elektronik','lucu'],w:190,h:120,use:'musik',g:c=>{L(c,P('M-56,-4L40,-70M56,-4L-40,-70'),'#5a5066',8);S(c,rr(-92,-104,184,36,8),'#3b3044',6);S(c,rr(-84,-86,168,16,2),'#fff',2);for(let i=1;i<18;i++)L(c,P(`M${-84+i*9.3},-86v16`),'#c9c2d4',1.5);for(let i=0;i<17;i++)if(![2,6,9,13].includes(i))F(c,rr(-78+i*9.3,-86,5,9,1),INK);for(let i=0;i<8;i++)F(c,el(-74+i*13,-95,3.6),['#f2486b','#ffc84a','#6fd0c0','#ff8fa8'][i%4]);S(c,rr(40,-101,36,11,3),'#8fe4ff',2)}},
 jam:{n:'Jam dinding',p:25,lv:1,t:['elektronik'],z:'w',w:84,h:84,g:c=>{S(c,el(0,0,42),'#f2738e',6);S(c,el(0,0,33),'#fffaf0',3);for(let i=0;i<12;i++)F(c,el(sin(i*TAU/12)*27,cos(i*TAU/12)*27,i%3?1.8:3.2),INK)},
  live:(c,t)=>{const h=typeof S_!=='undefined'&&S_?S_.tod:8,a=h/12*TAU,b=h%1*TAU;L(c,P(`M0,0L${sin(a)*14},${-cos(a)*14}`),INK,5);L(c,P(`M0,0L${sin(b)*23},${-cos(b)*23}`),INK,3.4);F(c,el(0,0,4),'#f2486b')}},
 kalender:{n:'Kalender toko emas',p:15,lv:1,t:['jadul'],z:'w',w:84,h:116,g:c=>{S(c,rr(-40,-56,80,112,4),'#fffaf0',4);F(c,rr(-40,-56,80,42,4),'#e0533f');S(c,el(0,-34,14),'#ffc84a',3);for(let y=0;y<4;y++)for(let x=0;x<5;x++)F(c,rr(-33+x*14,-4+y*13,9,7,1),x==0?'#e0533f':'#8a7a92');F(c,el(0,-56,4),INK)}},
 foto:{n:'Papan jangan berisik',p:35,lv:1,t:['nyaman'],z:'w',w:120,h:94,g:c=>{L(c,P('M-40,-16L0,-44L40,-16'),'#a07a52',4);F(c,el(0,-44,5),'#6a4a3a');S(c,rr(-58,-20,116,64,9),'#d9a05f',6);for(const y of[-6,12,30])L(c,P(`M-50,${y}q24,-4 50,0t50,-1`),'rgba(122,74,40,.28)',2.4);S(c,rr(-47,-10,94,44,7),'#4d4a86',3);S(c,P('M-16,-4A17,17 0 1 0 -12,25A13.5,13.5 0 1 1 -16,-4Z'),'#ffd75e',2.6);for(const[x,y,r]of[[-38,26,3],[-2,-3,2.6],[38,27,3]])F(c,bintang5(r+1.6,x,y),'#fff6c8');for(const[x,y,s]of[[4,24,.8],[17,14,1.1],[32,2,1.4]])L(c,P(`M${x},${y-7*s}h${8*s}l${-8*s},${8*s}h${8*s}`),'#fff8ee',3.2);for(const x of[-40,40])F(c,el(x,-16,3.4),'#7a4a28')}},
 gantung:{n:'Sirih gading gantung',p:45,lv:2,t:['tanaman'],z:'w',w:110,h:150,g:c=>{L(c,P('M-30,-10L0,-74L30,-10'),'#d8b27a',4);for(const[x,l]of[[-34,60],[-16,84],[6,64],[26,82],[38,46]]){L(c,P(`M${x*.7},-4Q${x*1.3},${l*.4} ${x},${l}`),'#4c9a5b',4);for(let i=1;i<5;i++)S(c,el(x*(.75+i*.08)+(i%2?8:-8),l*i/4-4,9,6,i%2?.6:-.6),i%2?'#6fbf5c':'#a7d75f',3)}S(c,P('M-36,-14H36C34,12 -34,12 -36,-14Z'),'#fff3ea',5)}},
 tumblr:{n:'Lampu tumblr',p:50,lv:2,t:['lampu','lucu'],z:'w',w:240,h:60,g:c=>{L(c,P('M-118,-22Q-60,30 0,-8Q60,30 118,-22'),'#4c6b4a',3)},
  live:(c,t)=>{for(let i=0;i<11;i++){const u=i/10,x=-114+u*228,y=-20+abs(sin(u*TAU))*26,k=['#ffd23f','#ff8fa8','#8fe4ff','#b9f08a'][i%4],n=.6+.4*sin(t*3+i*1.7);c.globalAlpha=.35*n;F(c,el(x,y+8,13),k);c.globalAlpha=1;S(c,el(x,y+8,6,8),k,2)}},gl:[0,0,170,'#ffb5c0']},
 layangan:{n:'Layangan',p:30,lv:1,t:['lucu','jadul'],z:'w',w:120,h:130,g:c=>{c.rotate(.2);L(c,P('M0,48Q-20,60 -6,70Q10,78 -8,90'),'#8a5f70',2.5);S(c,pg(0,-60,46,-12,0,50,-46,-12),'#ffc84a',5,c=>{F(c,pg(0,-60,46,-12,0,-12),'#e2577a');F(c,pg(0,50,-46,-12,0,-12),'#3f8fd8')});F(c,P('M-9,60l12,6l-10,8Z'),'#e2577a')}},
 cermin:{n:'Cermin ukir',p:90,lv:3,t:['mewah'],z:'w',w:100,h:140,g:c=>{S(c,el(0,0,48,66),'#e0a832',7);for(let i=0;i<14;i++)S(c,el(cos(i*TAU/14)*46,sin(i*TAU/14)*64,7),'#f0c050',2);F(c,el(0,0,36,54),'#bfe9f5');c.save();c.clip(el(0,0,36,54));F(c,P('M-40,10L20,-70L36,-60L-30,40Z'),'rgba(255,255,255,.55)');c.restore()}},
 ac:{n:'AC setengah PK',p:190,lv:4,t:['elektronik','mewah'],z:'w',w:170,h:62,g:c=>{S(c,rr(-84,-30,168,56,14),'#fbfcff',6);F(c,rr(-70,10,140,8,4),'#b9c6da');F(c,el(66,-14,4),'#5fd07a');L(c,P('M-66,-14h40'),'#d5deeb',4)},
  live:(c,t)=>{c.globalAlpha=.5;for(let i=0;i<5;i++){const y=34+((t*24+i*11)%46);L(c,P(`M${-56+i*28},${y}q6,7 0,14`),'#e6f6ff',3.5)}c.globalAlpha=1}},
 dangdut:{n:'Poster orkes',p:30,lv:2,t:['lucu'],z:'w',w:96,h:128,g:c=>{S(c,rr(-46,-62,92,124,3),'#5b2f86',4,c=>{for(let i=0;i<12;i++)F(c,pg(0,10,cos(i*TAU/12)*120,10+sin(i*TAU/12)*120,cos(i*TAU/12+.26)*120,10+sin(i*TAU/12+.26)*120),i%2?'#7a3fb0':'#e2577a')});c.save();c.translate(0,48);c.scale(.42,.42);S(c,BODY,'#ffc84a',10);F(c,el(-24,-114,11,13),INK);F(c,el(24,-114,11,13),INK);F(c,el(0,-84,10,9),'#7a2136');c.restore();c.fillStyle='#fff3b0';c.font='800 15px Fredoka,sans-serif';c.textAlign='center';c.fillText('OM GOYANG',0,-42)}}
};
function gerobak(c){for(const x of[-58,62]){S(c,el(x,-30,30),'#8a5430',4);F(c,el(x,-30,20),'#e9c48a');for(let i=0;i<4;i++)L(c,P(`M${x-cos(i*PI/4)*22},${-30-sin(i*PI/4)*22}L${x+cos(i*PI/4)*22},${-30+sin(i*PI/4)*22}`),'#8a5430',4)}
  // gagang di sisi pendorongnya, menembus ke rangka
  for(const v of[-100,-112]){S(c,rr(-132,v,46,7,3.5),v<-105?'#a8683a':'#7d4a2c',2.4);F(c,rr(-132,v,13,7,3.5),'#4a2f3a')}
  S(c,rr(-96,-118,190,74,6),'#2f8f83',7,c=>{for(let i=0;i<7;i++){F(c,rr(-70+i*27,-118,1.8,74),'rgba(16,44,52,.5)');F(c,rr(-68+i*27,-118,1.2,74),'rgba(190,240,226,.35)')}});L(c,rr(-88,-110,174,58,5),'#f3dc9a',2.4);for(const[a,b]of[[-88,-110],[86,-110],[-88,-52],[86,-52]])F(c,el(a,b,4.5),'#e5533b');
  hurufB(c,-1,-81,[{t:'BAKSO',sz:34,y:12}],150,56,'cat','#fff0b8','#2f8f83',{sh:'#b3352f',id:'bk',al:(g,k)=>{for(let i=0;i<7;i++)F(g,rr(4+i*27,0,1.8,60),'rgba(60,50,40,.75)')}});gompalK(c,-94,-117,186,5,'#a8764c',4,7,2.4);gompalK(c,-94,-50,186,5,'#a8764c',9,8,2.6);
  F(c,rr(-90,-186,178,68),'rgba(205,238,250,.75)');for(const x of[-92,0,84])S(c,rr(x,-190,7,74),'#c58a3f',2);for(let i=0;i<4;i++){S(c,el(-68+i*16,-128,10),'#b98468',3)}S(c,P('M20,-122H76C74,-140 60,-150 48,-150C36,-150 22,-140 20,-122Z'),'#cfd6e2',4);
  S(c,P('M-112,-188L-92,-232H94L114,-188Z'),'#e5324b',6,c=>{for(let i=-5;i<6;i+=2)F(c,pg(i*20,-240,i*20+20,-240,i*24+24,-180,i*24,-180),'#fff3ea')})}

// ---------------- DINDING & LANTAI ----------------
const DINDING={
 anyam:{n:'Gedek bambu',p:0,g:(c,W)=>{F(c,rr(0,0,W,600),'#efca8b');for(let y=0,j=0;y<600;y+=26,j++)for(let x=-52+(j%4)*26;x<W;x+=104){F(c,rr(x,y+2,76,21,4),j%2?'#e6b970':'#f8dda6');F(c,rr(x+2,y+3,70,5,2),'rgba(255,250,220,.45)')}for(let x=0;x<=W;x+=400)S(c,rr(x-13,0,26,600),'#a8683a',5)}},
 lapis:{n:'Garis kue lapis',p:60,g:(c,W)=>{F(c,rr(0,0,W,600),'#ffd3db');for(let x=0;x<W;x+=80){F(c,rr(x,0,40,600),'#ffb9c6');F(c,rr(x+56,0,6,600),'#fff0ee')}F(c,rr(0,430,W,170),'#fff3ea');F(c,rr(0,424,W,12),'#e2577a')}},
 daun:{n:'Daun pisang',p:90,g:(c,W)=>{F(c,rr(0,0,W,600),'#2f8c7c');for(let y=20,j=0;y<640;y+=92,j++)for(let x=(j%2)*62;x<W+60;x+=124){c.save();c.translate(x,y);c.rotate(j%2?.7:-.6);S(c,P('M0,46C-26,20 -24,-24 0,-48C24,-24 26,20 0,46Z'),j%2?'#46ab8d':'#3f9f88',4);L(c,P('M0,40V-40'),'#7fd0a8',2.5);c.restore()}}},
 langit:{n:'Awan sore',p:90,g:(c,W)=>{F(c,rr(0,0,W,600),G(c,0,0,0,600,'#8fcdf0','#ffd9d0'));for(let i=0;i<16;i++){const x=(i*211)%W,y=50+(i*97)%420;for(const[a,b,r]of[[-34,6,20],[0,-6,30],[34,6,22],[0,12,36]])F(c,el(x+a,y+b,r,r*.7),'#ffffff')}}},
 malam:{n:'Malam berbintang',p:120,g:(c,W)=>{F(c,rr(0,0,W,600),'#4a3c8c');for(let i=0;i<90;i++){const x=(i*137)%W,y=(i*83)%590,s=3+i%5;F(c,P(`M${x},${y-s*2}Q${x},${y} ${x+s*2},${y}Q${x},${y} ${x},${y+s*2}Q${x},${y} ${x-s*2},${y}Q${x},${y} ${x},${y-s*2}Z`),i%3?'#ffe08a':'#ffb3c6')}}}};
// LTZ = seberapa kuat garis lantainya menuju satu titik. 1 = ruangan biasa, makin kecil kalau rumahnya panjang, supaya ubin di ujung tidak terlalu miring
let LTZ=1;const px=(u,z,W)=>W/2+u/(1+(z-1)*LTZ),py=z=>300+600/z;
const ubin=(c,W,f)=>{const U=170,n=Math.ceil(W/2*(1+LTZ)/U)+1;for(let j=0;j<6;j++){const a=1+j/6,b=1+(j+1)/6;for(let i=-n;i<n;i++){const q=(u,v)=>{const z=a+(b-a)*v;return[px((i+u)*U,z,W),py(z)]};f(c,q,i,j)}}};
const poly=(c,q,k,...uv)=>{const a=[];for(let i=0;i<uv.length;i+=2)a.push(...q(uv[i],uv[i+1]));F(c,pg(...a),k)};
const LANTAI={
 tegel:{n:'Tegel kunci',p:0,g:(c,W)=>ubin(c,W,(c,q,i,j)=>{poly(c,q,'#f8e6c2',0,0,1,0,1,1,0,1);poly(c,q,'#3f9c9a',.5,.1,.9,.5,.5,.9,.1,.5);poly(c,q,'#f8e6c2',.5,.26,.74,.5,.5,.74,.26,.5);poly(c,q,'#e2577a',.5,.38,.62,.5,.5,.62,.38,.5);for(const[x,y]of[[0,0],[1,0],[0,1],[1,1]]){const s=x?-1:1,t=y?-1:1;poly(c,q,'#ffc84a',x,y,x+s*.24,y,x,y+t*.24)}const[a,b]=q(0,0),[d,e]=q(1,0),[g,h]=q(0,1);L(c,P(`M${g},${h}L${a},${b}L${d},${e}`),'rgba(110,60,60,.25)',2)})},
 kayu:{n:'Papan kayu',p:55,g:(c,W)=>ubin(c,W,(c,q,i,j)=>{const o=j%2*.5;poly(c,q,mix('#c98a52','#a8683a',((i*7+j*5)%5+5)%5/5),o,0,1+o,0,1+o,1,o,1);const[a,b]=q(o,1),[d,e]=q(1+o,1),[g,h]=q(o,0);L(c,P(`M${g},${h}L${a},${b}L${d},${e}`),'rgba(80,35,20,.4)',2.5);const[m,n]=q(.2+o,.5),[r]=q(.7+o,.5);L(c,P(`M${m},${n}H${r}`),'rgba(255,220,160,.25)',3)})},
 keramik:{n:'Keramik kinclong',p:70,g:(c,W)=>ubin(c,W,(c,q,i,j)=>{poly(c,q,(i+j)%2?'#ffffff':'#bfe3ee',0,0,1,0,1,1,0,1);poly(c,q,'rgba(255,255,255,.5)',.1,.1,.5,.1,.1,.6)})},
 stroberi:{n:'Ubin stroberi',p:80,g:(c,W)=>ubin(c,W,(c,q,i,j)=>{poly(c,q,(i+j)%2?'#ffb3c1':'#fff0ee',0,0,1,0,1,1,0,1);if(!((i+j)%2))poly(c,q,'#e2577a',.5,.35,.65,.5,.5,.65,.35,.5)})}};

// ---------------- KAMPUNG ----------------
function bendera(c,x0,y0,x1,y1){L(c,P(`M${x0},${y0}Q${(x0+x1)/2},${(y0+y1)/2+46} ${x1},${y1}`),'#fff',3);const n=Math.round(abs(x1-x0)/32);for(let i=1;i<n;i++){const u=i/n,x=lerp(x0,x1,u);if(!lht(x,16)||!UB_&&(x<cam.x-20||x>cam.x+VW+20))continue;const y=lerp(y0,y1,u)+u*(1-u)*92;S(c,pg(x-12,y,x+12,y,x,y+26),i%2?'#e5324b':'#fffaf4',3)}}
function rumputBatu(c,W,y0,y1,k){F(c,rr(0,y0,W,y1-y0),k);for(let i=0;i<W/9;i++){const x=(i*97.3)%W;if(!lht(x,12))continue;const y=y0+8+(i*53.7)%(y1-y0-12);L(c,P(`M${x},${y}l-4,-9M${x},${y}l1,-12M${x},${y}l6,-8`),i%3?'rgba(60,120,50,.28)':'rgba(255,255,190,.5)',2.6)}}
function gapura(c,x,y){if(!lht(x,360))return;jatuhB(c,x,y-2,330,300,.09);for(const s of[-1,1]){jatuhB(c,x+s*150,y+4,26,280);tapak(c,x+s*150,y+4,52);S(c,rr(x+s*150-21,y-16,42,20,3),'#b8aca4',3);S(c,rr(x+s*150-13,y-270,26,274,6),'#d8b27a',5);for(let i=0;i<5;i++)F(c,rr(x+s*150-13,y-240+i*52,26,14),i%2?'#fffaf4':'#e5324b')}S(c,P(`M${x-186},${y-262}Q${x},${y-330} ${x+186},${y-262}V${y-208}Q${x},${y-268} ${x-186},${y-208}Z`),'#d63a45',7,c=>{for(let i=-6;i<7;i++){F(c,rr(x+i*31-1,y-330,2,130),'rgba(90,14,40,.32)');F(c,rr(x+i*31+1,y-330,1.2,130),'rgba(255,210,200,.3)')}});L(c,P(`M${x-180},${y-254}Q${x},${y-321} ${x+180},${y-254}M${x-180},${y-218}Q${x},${y-277} ${x+180},${y-218}`),'#ffe0a0',2.4);for(const s of[-1,1])for(const v of[-246,-224])baut(c,x+s*170,y+v,'#e8d9b8',3);
  hurufB(c,x,y-268,[{t:'Lapangan',sz:36,y:11}],260,90,'timbul','#fff6e2','#d63a45',{gy:.03,id:'lp',s:'#a8683a',lk:u=>[u*u*128/138384,u*256/138384]});bendera(c,x-150,y-196,x+150,y-196);umbul(c,x-216,y+8,250,'#ffc84a');umbul(c,x+206,y+8,250,'#3f9c9a')}

// ---------------- IKON ----------------
const UI={
 koin:c=>{S(c,el(0,0,38),'#ffc832',7);L(c,el(0,0,25),'#d98e12',4);c.fillStyle='#b86a08';c.font='400 34px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('B',0,13)},
 perut:c=>{S(c,P('M-40,-4H40C38,26 20,34 0,34C-20,34 -38,26 -40,-4Z'),'#e0533f',7);S(c,P('M-34,-4C-34,-30 -14,-36 0,-36C14,-36 34,-30 34,-4Z'),'#fffdf3',6);F(c,rr(-40,8,80,6,2),'#ffd23f')},
 bersih:c=>{S(c,rr(-34,-14,68,42,18),'#ff9cb2',7);busa(c,-20,-18,16);busa(c,8,-24,19);busa(c,28,-10,12)},
 senang:c=>S(c,P('M0,36C-40,8 -44,-28 -20,-32C-8,-33 0,-24 0,-18C0,-24 8,-33 20,-32C44,-28 40,8 0,36Z'),'#f2486b',7),
 bola:c=>{S(c,el(0,0,36),'#fff6ea',8,c=>{for(let i=0;i<3;i++){c.save();c.rotate(i*TAU/3);F(c,P('M0,0L-22,-50H22Z'),['#e2577a','#3f9c9a','#ffc84a'][i]);c.restore()}});S(c,el(0,0,8),'#fff6ea',2)},
 sabun:c=>UI.bersih(c),
 gayung:c=>{S(c,rr(16,-12,34,11,5),'#e2577a',3);S(c,P('M-40,-22H20L14,28H-34Z'),'#ff7d98',7);F(c,el(-10,-20,28,8),AIR)},
 hias:c=>{c.translate(0,36);c.scale(.5,.5);ITEM.kursi.g(c)},
 toko:c=>{S(c,rr(-33,-12,66,46),'#d9b67a',4);F(c,rr(-27,-6,54,22),'#5a3a34');for(const[x,k]of[[-22,'#f0b23a'],[-12,'#e5574b'],[-2,'#6fbf5c'],[8,'#7fb8dc'],[18,'#f0b23a']])S(c,rr(x-4,0,8,13,1),k,2);S(c,rr(-36,15,72,8,2),'#a8683a',3);S(c,rr(-26,-40,52,17,2),'#fff0cf',3);c.fillStyle='#c0392f';c.font='400 13px "Cherry Bomb One",sans-serif';c.textAlign='center';c.fillText('TOKO',0,-27);S(c,P('M-36,-22H36L43,-4q-8,5 -14,0t-14,0t-15,0t-15,0t-14,0t-14,0Z'),'#3f7fc4',4)},
 keluar:c=>{for(const s of[-1,1]){c.save();c.translate(s*18,0);c.rotate(s*.12);S(c,P('M-14,34C-19,16 -17,-32 0,-34C17,-32 19,14 12,34Q0,40 -14,34Z'),'#fffaf0',4);L(c,P('M0,-18C-8,-8 -11,2 -11,10M0,-18C8,-8 11,2 11,10'),'#3f8fd8',5.5);c.restore()}},
 rumah:c=>{S(c,rr(-26,-8,52,42,3),'#ffe2a8',5);S(c,rr(-9,8,18,26,3),'#7a4a2c',3);S(c,P('M-42,-4L-20,-36H20L42,-4Z'),'#e0633f',5)},
 halaman:c=>{S(c,P('M-40,30Q0,6 40,30Z'),'#8a5a3a',4);L(c,P('M0,20V-10'),'#4c9a4a',6);S(c,P('M0,-6C-30,-4 -34,-26 -32,-30C-14,-32 0,-22 0,-6Z'),'#6dbb5c',4);S(c,P('M0,-10C26,-10 34,-30 30,-38C10,-38 0,-26 0,-10Z'),'#6dbb5c',4)},
 kampung:c=>{c.save();c.translate(-14,2);c.scale(.8,.8);UI.rumah(c);c.restore();c.save();c.translate(28,34);c.scale(.22,.22);kelapa(c,0,0);c.restore()},
 tugas:c=>{S(c,rr(-28,-34,56,70,8),'#c58a3f',5);S(c,rr(-21,-24,42,54,3),'#fffdf3',3);for(const y of[-10,4,18]){L(c,P(`M-13,${y}l4,4l6,-9`),'#4c9a5b',4);L(c,P(`M4,${y}h11`),'#b7a4ae',4)}S(c,rr(-12,-42,24,14,5),'#d6dde8',3)},
 cek:c=>L(c,P('M-28,2L-8,24L30,-22'),'#3f8f4c',15),belum:c=>L(c,el(0,0,26),'#b86a08',9),
 x:c=>L(c,P('M-24,-24L24,24M24,-24L-24,24'),'#fff8ee',15),balik:c=>L(c,P('M12,-28L-18,0L12,28'),'#4b2136',14),
 menu:c=>{for(const y of[-20,0,20])L(c,P(`M-26,${y}H26`),'#4b2136',11)},
 setel:c=>{for(const[y,x]of[[-24,14],[0,-14],[24,8]]){L(c,P(`M-34,${y}H34`),'#e9b9c4',9);S(c,el(x,y,12),'#7f61c4',4)}},
 kunci:c=>{L(c,P('M-15,-6V-18A15,15 0 0 1 15,-18V-6'),'#a08a96',9);S(c,rr(-26,-8,52,40,9),'#c7b2bd',5)},
 bareng:c=>{for(const[x,k,s]of[[-19,'#74c9e8',.36],[19,'#ff9cb2',.36]]){c.save();c.translate(x,32);c.scale(s,s);for(const e of[-1,1])S(c,el(e*34,-160,22),k,6);S(c,BODY,k,12);F(c,el(-22,-112,12,15),INK);F(c,el(26,-112,12,15),INK);L(c,P('M-8,-86Q2,-76 12,-86'),INK,6);c.restore()}},
 salam:c=>{for(const s of[-1,1]){c.save();c.translate(s*8,4);c.rotate(s*.18);S(c,P('M-10,32C-16,4 -12,-32 0,-38C12,-32 16,4 10,32Z'),s<0?'#ffc84a':'#ff9cb2',5);c.restore()}},
 ngobrol:c=>{S(c,P('M-40,-28Q-40,-34 -32,-34H32Q40,-34 40,-26V8Q40,16 32,16H-6L-24,34L-20,16H-32Q-40,16 -40,8Z'),'#fffdf3',5);for(const x of[-18,0,18])F(c,el(x,-9,5),'#7f61c4')},
 kado:c=>{S(c,rr(-32,-10,64,44,5),'#f2486b',6);S(c,rr(-36,-20,72,16,4),'#ff8fa8',4);F(c,rr(-6,-20,12,54),'#ffd23f');S(c,P('M0,-20C-26,-44 -30,-14 0,-20C30,-14 26,-44 0,-20Z'),'#ffd23f',4)},
 flip:c=>{S(c,pg(-8,-28,-8,28,-38,28),'#7f61c4',4);S(c,pg(8,-28,8,28,38,28),'#c9b8f0',4)},
 gudang:c=>{S(c,rr(-34,-14,68,46,5),'#d8a866',6);S(c,P('M-40,-28H40L34,-12H-34Z'),'#e9c48a',4);F(c,rr(-9,-28,18,30),'#f2dcb4')},
 krupuk:c=>krupuk(c,36,0),balap:c=>{S(c,P('M-26,-26Q0,-18 26,-26L32,32Q0,42 -32,32Z'),'#d9b27c',7);L(c,P('M-26,-26Q0,-18 26,-26'),'#a97c45',6);L(c,P('M-12,0h24M-12,12h24'),'#8a3b32',5)},
 pancing:c=>{L(c,P('M-34,34L26,-36'),'#c58a3f',7);L(c,P('M26,-36Q34,0 14,14'),'#8a7a92',3);c.save();c.translate(12,26);c.scale(.5,.5);FOOD.nila.g(c);c.restore()},
 siram:c=>F(c,P('M0,-34C20,-6 28,4 28,14C28,28 14,36 0,36C-14,36 -28,28 -28,14C-28,4 -20,-6 0,-34Z'),'#4fb4e8'),
 rt:c=>{c.translate(0,60);c.scale(.56,.56);drawPet(c,mini(NPCD.rt,{noSh:1,fx:.2}))},baju:c=>{c.translate(0,74);c.save();c.scale(1.05,1.05);c.beginPath();BAJU.jersey.g(c);c.restore()},
 album:c=>{S(c,rr(-32,-36,66,72,6),'#7f61c4',6);S(c,rr(-20,-24,44,36,3),'#fffdf3',2);c.save();c.translate(2,-6);c.scale(.36,.36);TEMUAN.sandal[2](c);c.restore()}};
function krupuk(c,r,b,k='#ffedc4'){const q=new Path2D();for(let i=0;i<=40;i++){const a=i/40*TAU,k=r*(1+.045*sin(a*9));q[i?'lineTo':'moveTo'](cos(a)*k,sin(a)*k)}c.save();if(b){const y=r*1.06-2.12*r*b;c.beginPath();c.rect(-r*1.2,-r*1.2,r*2.4,r*1.2+y);c.clip();const h=new Path2D(BIG);for(const x of[-.72,-.24,.24,.72])h.addPath(el(x*r,y+r*.04,r*.25));c.clip(h,'evenodd')}S(c,q,k,r*.12);const w=new Path2D();for(let j=-2;j<=2;j++){w.moveTo(-r*.8,j*r*.32);for(let i=1;i<=10;i++)w.quadraticCurveTo(-r*.8+(i-.5)*r*.16,j*r*.32+(i%2?-1:1)*r*.17,-r*.8+i*r*.16,j*r*.32)}c.clip(q);L(c,w,'rgba(214,150,70,.55)',r*.055);c.restore()}
const NPCD={
 kumis:{n:'Wak Kosim',d:{w:'kopi',t:'beruang',e:'pompom',c:'polos',m:'ngantuk',wg:1,bd:[1.14,.97],sd:['#4f86c9','#e2b23c']},wear:{face:'kumiswak',body:'sarung'},s:1.06,pitch:.7},
 sri:{n:'Mbak Sri',d:{w:'lapis',t:'kelinci',e:'pompom',c:'celup',m:'lentik',wg:1,bd:[.92,1.05]},wear:{head:'pita',body:'celemek'},s:.98,pitch:1.35},
 ucup:{n:'Dek Ucup',d:{w:'kunyit',t:'kambing',e:'ikal',c:'totol',m:'bulat',wg:1,bd:[.94,.98]},wear:{head:'baling',body:'jersey'},s:.74,pitch:1.8},
 rt:{n:'Bu RT',d:{w:'talas',t:'beruang',e:'kucing',c:'polos',m:'lentik',wg:1,bd:[.95,1.1]},wear:{head:'sanggul',face:'kacamata',body:'kebaya'},s:1.04,pitch:1.05}};
const mini=(n,o)=>Object.assign({d:n.d,wear:n.wear||{},x:0,y:0,z:0,s:1,sq:0,rot:0,dir:1,fx:.35,t:0,ea:0,eb:0,tw:0,wl:0,wk:0,eye:'open',mouth:'smile',mo:0,arm:0,dirt:0},o);
// '~' di depan = siluet, untuk yang belum ditemukan atau belum kebuka
// ukur batas gambar sekali, lalu pasin ke kotak ikon supaya tidak terpotong
const MUATI=new Map();function pasIk(c,id,f,r=47){let q=MUATI.get(id);if(!q){const v=document.createElement('canvas');v.width=v.height=96;const k=v.getContext('2d',{willReadFrequently:true});k.translate(48,48);k.scale(.6,.6);f(k);const d=k.getImageData(0,0,96,96).data;let a=96,b=0,e=96,h=0;for(let y=0;y<96;y++)for(let x=0;x<96;x++)if(d[(y*96+x)*4+3]>40){if(x<a)a=x;if(x>b)b=x;if(y<e)e=y;if(y>h)h=y}if(b<a){a=e=0;b=h=95}const w=(b-a+1)/.6,t=(h-e+1)/.6;q=[Math.min(1.5,2*r/Math.max(w,t)),((a+b+1)/2-48)/.6,((e+h+1)/2-48)/.6];MUATI.set(id,q)}c.scale(q[0],q[0]);c.translate(-q[1],-q[2])}
// potret warga: diukur sekali biar kuping, sanggul, dan topinya tidak kepotong
const UNP={};function ukurNp(k){if(UNP[k])return UNP[k];const v=document.createElement('canvas');v.width=120;v.height=150;const c=v.getContext('2d',{willReadFrequently:true});c.translate(60,148);c.scale(.45,.45);let h=190;try{drawPet(c,mini(NPCD[k],{noSh:1}));const d=c.getImageData(0,0,120,150).data;for(let i=3;i<d.length;i+=4)if(d[i]>40){h=(148-(i>>2)/120)/.45;break}}catch(e){}return UNP[k]=Math.min(.5,95/h)}
function ikon(c,id,sz){if(id[0]==='~'){const v=document.createElement('canvas');v.width=v.height=160;const q=v.getContext('2d');q.translate(80,80);ikon(q,id.slice(1),140);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#b79aa8';q.fillRect(0,0,160,160);c.drawImage(v,-sz*.571,-sz*.571,sz*1.143,sz*1.143);return}
  const[a,k]=id.split(':');c.save();c.scale(sz/100,sz/100);
  if(a==='fd')FOOD[k].g(c);else if(a==='tm'){pasIk(c,'tm'+k,TEMUAN[k][2],46);TEMUAN[k][2](c)}else if(a==='ui')UI[k](c);
  else if(a==='it'){const I=ITEM[k],s=92/Math.max(I.w,I.h);c.scale(s,s);if(!I.z)c.translate(0,I.h/2);I.g(c);I.live&&I.live(c,1.2,{})}
  else if(a==='hd'||a==='ak'){const d={...S_.d,[a==='hd'?'h':'a']:k},s=a==='hd'?.86:.6;c.clip(rr(-50,-50,100,100,20));F(c,rr(-50,-50,100,100,20),'#ffeef0');c.scale(s,s);c.translate(0,a==='hd'?106:128);drawPet(c,mini({d},{noSh:1,fx:.15,polos:1}))}
  else if(a==='wr'&&(BAJU[k].s==='back'||BAJU[k].st)){const B=BAJU[k],h=B.s==='head',f=c=>{c.save();c.scale(.36,.36);c.translate(0,h?150:96);if(h){c.save();c.clip(BODY);F(c,el(0,-124,58,50),'#ffd3db');c.restore()}else if(B.s==='body')F(c,BODY,'#ffd3db');B.g(c,.2);if(B.s==='back'){F(c,BODY,'#ffd3db');B.gd&&B.gd(c,.2)}c.restore()};pasIk(c,'wr'+k,f,48);f(c)}
  else if(a==='wr'){const B=BAJU[k];const o={head:[0,1.0,166],face:[0,1.05,106],body:[0,.86,87]}[B.s];c.scale(o[1]*.62,o[1]*.62);c.translate(0,o[2]);if(B.s!=='head'){c.globalAlpha=.9;F(c,BODY,'#ffd3db');c.globalAlpha=1}else{c.save();c.clip(BODY);F(c,el(0,-124,58,50),'#ffd3db');c.restore()}B.g(c,.2)}
  else if(a==='bd'){const[r,v]=k.split('.'),d={...S_.d,[r]:v},s=r==='m'?.72:r==='t'?.5:r==='e'?.56:.52;c.clip(rr(-50,-50,100,100,20));F(c,rr(-50,-50,100,100,20),'#ffeef0');c.scale(s,s);c.translate(r==='e'?18:0,r==='m'?104:r==='t'?92:r==='e'?62:82);drawPet(c,mini({d},{noSh:1,fx:r==='e'?.9:.2,polos:r==='m'?1:0}))}
  else if(a==='st'){const w={};for(const b of SETEL[k].k)w[BAJU[b].s]=b;const f=c=>{c.save();c.translate(0,40);c.scale(.36,.36);drawPet(c,mini({d:S_.d,wear:w},{noSh:1,eye:'happy',fx:.2,t:.4}));c.restore()};pasIk(c,'st'+k,f,49);f(c)}
  else if(a==='rm'){c.translate(0,42);c.scale(.27,.27);const n=JENDELA.length;(LUAR[k]||LUAR.gubuk)(c);JENDELA.length=n}
  else if(a==='jr')JORAN[k].g(c);else if(a==='um')UMPAN[k].g(c);
  else if(a==='sr'){pasIk(c,'sr'+k,c=>SRG[k][4](c,.19));SRG[k][4](c,.19)}
  else if(a==='em'){const E=EMOT[k],o=mini({d:S_.d},{noSh:1,x:0,y:0,bz:0,pitch:1,em:{k,t:0}});const p=par,n=nada,z=A.sfx;A.sfx=false;emDiam=1;try{const e={t:E.i,n:99,s0:1,s1:1};E.f(o,E.i,0,e)}finally{emDiam=0;A.sfx=z}o.z=Math.min(o.z||0,12);o.em={k,t:E.i};o.ex=(o.ex||0)*.3;if(E.pas){o.zm=1;const f=c=>{c.save();c.translate(0,40);c.scale(.36,.36);drawPet(c,o);c.restore()};pasIk(c,'em'+k,f,48);f(c)}else{c.translate(0,44);c.scale(.46,.46);drawPet(c,o)}}
  else if(a==='pt'){c.translate(0,48);c.scale(.5,.5);BR&&BR.potret(c,k)}
  else if(a==='ag'){c.translate(0,48);c.scale(.5,.5);CR&&CR.potret(c,k)}
  else if(a==='pe'){c.translate(0,48);c.scale(.5,.5);const w={kucing:['kunyit','kucing'],beruang:['kopi','pompom'],kambing:['santan','pompom'],kelinci:['lapis','pompom'],gajah:['talas','kucing']}[k];drawPet(c,mini({d:{w:w[0],t:k,e:w[1],c:'polos',m:'bulat'}},{noSh:1}))}
  else if(a==='ay'){c.save();c.scale(1.15,1.15);c.translate(0,32);drawAyam(c,{x:0,y:0,z:0,dir:1,t:0,s:1});c.restore()}
  else if(a==='np'){const z=ukurNp(k);c.translate(0,48);c.scale(z,z);drawPet(c,mini(NPCD[k],{noSh:1}))}
  else if(a==='dn'||a==='lt'){c.beginPath();c.roundRect(-44,-44,88,88,14);c.clip();if(a==='dn'){c.scale(.24,.24);c.translate(-380,-260);DINDING[k].g(c,800)}else{c.scale(.3,.3);c.translate(-800,-745);LANTAI[k].g(c,1600)}}
  c.restore()}
// IKON JADI GAMBAR LATAR, bukan kanvas hidup. Tiap kanvas yang punya konteks jadi satu lapisan sendiri di kartu gambar HP,
// dan satu jendela bisa berisi 20 lebih. Sebagai gambar latar semuanya menyatu dengan jendelanya, dan ikon yang sama tinggal dipakai lagi.
// Yang bergantung pada rupa piaraan ikut menyimpan rupanya di kuncinya. pt dan ag (teman mabar) tetap digambar langsung.
const IKJ=new Map(),HIDUP=/^~?(pt|ag):|^it:petik$/,RUPAI=/^~?(hd|ak|bd|em|st):|^ui:aku$/,rupaI=()=>S_?JSON.stringify([S_.d,S_.wear]):'';
function urlIc(id,w){const k=id+'|'+w+(RUPAI.test(id)?rupaI():'');let q=IKJ.get(k);if(q){IKJ.delete(k);IKJ.set(k,q);return q}
  const v=document.createElement('canvas');v.width=v.height=w;const c=v.getContext('2d',{willReadFrequently:true});c.translate(w/2,w/2);ikon(c,id,w);q=`url(${v.toDataURL()})`;v.width=0;if(IKJ.size>=360)IKJ.delete(IKJ.keys().next().value);IKJ.set(k,q);return q}
function lukisSatu(v,w){const id=v.dataset.ic,k=id+w+(RUPAI.test(id)?rupaI():'');if(v._k===k)return;v._k=k;if(v.width!==w)v.width=v.height=w;
  if(HIDUP.test(id)){v.style.backgroundImage='';const c=v.getContext('2d');v._c=1;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,w);c.translate(w/2,w/2);return ikon(c,id,w)}
  if(v._c)v.getContext('2d').clearRect(0,0,w,w);v.style.backgroundImage=urlIc(id,w)}
document.head.insertAdjacentHTML('beforeend','<style>canvas.ic{background-size:100% 100%!important;background-repeat:no-repeat!important;background-origin:content-box!important}</style>');
let NTI=null; // di dalam jendela, gambar di bawah lipatan menunggu sampai digulir mendekat
const nantiGbr=()=>NTI||(NTI=new IntersectionObserver(L_=>{const A_=L_.filter(e=>e.isIntersecting).map(e=>[e.target,ukurIc(e.target)]);for(const[v,w]of A_){NTI.unobserve(v);v.gbr?v.gbr():lukisSatu(v,w)}},{root:document.querySelector('#isi'),rootMargin:'320px 160px'}));
const ukurIc=v=>Math.round((v.clientWidth||48)*Math.min(2,devicePixelRatio||1));
function lukis(root){const y=innerHeight+60,A_=[];root.querySelectorAll('canvas[data-ic]').forEach(v=>{const isi=v.closest('#isi');A_.push([v,ukurIc(v),isi&&v.getBoundingClientRect().top>y])});for(const[v,w,nt]of A_)nt?v._k||nantiGbr().observe(v):lukisSatu(v,w);if(typeof lukisDenah==='function')lukisDenah(root)}
const ic=(k,s='')=>`<canvas class="ic" data-ic="${k}"${s?` style="${s}"`:''}></canvas>`;
