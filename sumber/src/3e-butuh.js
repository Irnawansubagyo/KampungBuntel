// ===================================================================
// SUASANA RUMAH & BUANG AIR: dua kebutuhan yang ngikut isi rumah.
// Suasana  = seberapa enak rumahnya. Makin bagus rumah dan perabotnya, makin hilang stresnya.
// Buang air = turun pelan-pelan, lebih cepat sesudah makan. Punya kloset lebih cepat dan nggak malu.
// ===================================================================
NB_.splice(3,0,'air');NB_.push('suasana');// buang air tepat di sebelah mandi
Object.assign(NBI,{air:['Buang air','#18a999','ui:wc'],suasana:['Suasana','#7bbf3f','ui:suasana']});
UI.wc=c=>{S(c,rr(-21,-40,42,27,6),'#fffdf8',5);S(c,rr(-6,-35,12,6,3),'#ffbf2e',2.5);S(c,P('M-26,-2Q-21,20 -11,25L-14,38H14L11,25Q21,20 26,-2Z'),'#fffdf8',5);S(c,el(0,-5,29,11),'#fffdf8',5);F(c,el(0,-5,19,5.5),'#7fd0e8')};
UI.suasana=c=>{S(c,P('M0,-37L38,-4H27V33H-27V-4H-38Z'),'#ffd98a',6);F(c,el(-10,5,4,5.5),INK);F(c,el(10,5,4,5.5),INK);L(c,P('M-10,16Q0,26 10,16'),INK,4);for(const[x,y,r]of[[-32,-26,9],[33,-27,11]])F(c,P(`M${x},${y-r}Q${x},${y} ${x+r},${y}Q${x},${y} ${x},${y+r}Q${x},${y} ${x-r},${y}Q${x},${y} ${x},${y-r}Z`),'#7bbf3f')};
Object.assign(KS,{
 air:[['…kebelet.','(jalan di tempat)'],['Anu… WC-nya di mana, ya?','Aku kebelet. Maaf.'],['Kebelet, nih!','Aduh, aduh, aduh.'],['WC. Sekarang.','Minggir, ini darurat.'],['Ada rapat penting. Di WC.','Siapkan WC. Ini perintah.']],
 suasana:[['Rapih bener nih rumah.','Rumahnya berantakan kaya kapal pecah.'],['Rumahnya… sederhana, ya. Bagus, kok.'],['Tembok ini bikin pusing.','Rumah kita sepi barang, ya.'],['Pantesan aku stres. kamu ga liat ruangan ini.','Wheeen yaa punya rumah bagusss..'],['When yaa..','Dekorasinya mana? Aku stres.']]});
for(const k of['air','suasana'])Object.defineProperty(KATA,k,{get:()=>KS[k][sifat()]});
Object.assign(SARAN,{air:'Tekan WC di rumah, atau ke WC umum di kampung.',suasana:'Bersihin rumahnya, tambah perabot, atau ganti dinding dan lantainya.'});

// ---------- suasana ----------
const SRM={kolong:4,gubuk:14,petak:24,keluarga:34,sultan:50};
const poinB=I=>(1+Math.sqrt(I.p||60)/5.5)*(I.t.includes('mewah')?1.15:1);
// o = keadaan rumah: {rm, rl, ex, rz, dinding, lantai, items, smp, lumpur}. Dipakai juga buat menaksir denah
function rinciS(o=S_){const n={};let b=0;for(const i of o.items){if(i.k==='petik')continue;const k=n[i.k]=(n[i.k]||0)+1;b+=poinB(ITEM[i.k])*([1,.6,.35][k-1]||.12)}
 const hd=(D,k)=>D[k]?Math.min(5,(D[k].p||0)/280):0,Z=o.rm==='kolong'?[]:zonaR(o.rl,o.ex).map((_,i)=>{const r=(o.rz||{})[i]||[];return hd(DINDING,r[0]||o.dinding)+hd(LANTAI,r[1]||o.lantai)});
 const smp=o.smp||[],kt=smp.reduce((a,s)=>a+(/eek|ompol/.test(s.k)?7:3.5),0)+(o.lumpur||[]).length*1.2+(o===S_?Math.min(14,jmlBasi()*1.6):0);
 const r={rumah:SRM[o.rm]??40,barang:48*(1-Math.exp(-b/75)),bahan:Z.length?Z.reduce((a,v)=>a+v,0)/Z.length:0,bersih:kt?-Math.min(30,kt):4};r.total=clamp(r.rumah+r.barang+r.bahan+r.bersih,0,100);return r}
const suasanaR=o=>rinciS(o).total;
const SBT=[[80,'Surga dunia'],[60,'Adem banget'],[40,'Nyaman'],[22,'Lumayan'],[0,'Bikin mumet']],sebutS=v=>SBT.find(a=>v>=a[0])[1];
// di rumah, perasaannya pelan-pelan nyamain suasana rumahnya. Di luar, stresnya numpuk dikit-dikit
function suasanaJam(j){const s=S_.st;if(sceneName==='home')s.suasana=lerp(s.suasana,suasanaR(),1-Math.exp(-j*.6));else s.suasana=Math.max(8,s.suasana-1.6*j)}
// rumah enak bikin senangnya awet dan capeknya nggak terasa
const awetS=k=>k==='senang'?1.12-S_.st.suasana*.004:k==='energi'&&sceneName==='home'&&S_.st.suasana>=60?.35:1;
const tidurS=()=>Math.round((S_.st.suasana-30)/9);
const kartuS=()=>{const r=rinciS(),B=[['ui:rumah','Rumah',r.rumah],['it:sofa','Perabot',r.barang],['dn:'+S_.dinding,'Dinding dan lantai',r.bahan],['ui:bersih',r.bersih<0?'Berantakan':'Rapi',r.bersih]];
 return`<div class="ssn"><div>${ic('ui:suasana')}<span><b>${sebutS(r.total)}</b>Suasana rumah ${Math.round(r.total)} dari 100</span></div><ul>${B.map(([i,t,v])=>`<li class="${v<0?'mn':''}">${ic(i)}<span>${t}</span><b>${v<0?'−':'+'}${Math.abs(Math.round(v))}</b></li>`).join('')}</ul><p>${r.total<60?'Makin tinggi, makin hilang stresnya: senangnya awet dan tidurnya lebih nyenyak.':'Stresnya hilang di sini. Senangnya awet, dan tidurnya nambah tenaga.'}</p>${typeof bukaDenah==='function'?`<button data-a="denah">${ic('ui:denah')}${S_.imp?'Lihat rumah impianmu':'Pilih denah rumah impian'}</button>`:''}</div>`};

// ---------- buang air ----------
SMP.ompol={n:'genangan',g:c=>{c.globalAlpha=.85;F(c,P('M-34,-4C-40,-16 -16,-20 -4,-17C14,-22 40,-14 34,-3C38,8 10,9 -2,6C-18,10 -34,6 -34,-4Z'),'#f3dd6b');F(c,el(-10,-9,12,3),'rgba(255,255,255,.6)');c.globalAlpha=1}};
const punyaWC=()=>S_.items.filter(i=>ITEM[i.k].use==='wc').sort((a,b)=>abs(a.x-me.x)-abs(b.x-me.x))[0];
const usaiWC=my=>{$('#dock').classList.remove('sbk');me.ilang=0;if(tok===my&&mode==='wc'){mode=null;tray()}};
const mulaiWC=()=>{mode='wc';me.stop();$('#dock').classList.add('sbk')};
function legaWC(j){S_.st.air=100;naik('senang',3);tambahH('wc');lewat(j);hud();simpan()}
PAKE.wc=async(it,I,my)=>{if(S_.st.air>93)return void me.talk(PK([['…nggak kebelet.'],['Nanti aja, ya.'],['Belum kebelet.','Kosong. Tadi udah.'],['Aku bukan keran.'],['Jadwalnya bukan sekarang.']],sifat()));mulaiWC();
 const ok=await me.walk(it.x,it.y+16,360);if(!ok||tok!==my||mode!=='wc'||!S_.items.includes(it))return usaiWC(my);
 me.y=it.y+1;me.dir=1;me.jump(it.k==='jongkok'?300:560);me.bz=I.seat;X.lompat();me.land=()=>{it.gy=.3;X.pop();me.land=null};await jeda(.9);if(tok!==my)return usaiWC(my);
 me.muka('kencang',1.3);me.sq=.08;desis(1.2,.12,2600);await jeda(1.3);if(tok!==my)return usaiWC(my);me.muka('happy',1.8);me.talk(pick(['Jangan diintip!','Legaaa.','Lagi mikir di sini.','Tisunya mana?']),1.8);await jeda(.9);if(tok!==my)return usaiWC(my);
 desis(.9,.35,900);it.gy=.2;legaWC(JAM.wc);await jeda(.7);if(tok===my&&me.bz){me.bz=0;me.vz=260;me.z=Math.max(me.z,14);me.walk(clamp(it.x+(it.x<Hm.W/2?130:-130),110,Hm.W-110),Math.min(806,it.y+66))}usaiWC(my)};
// belum punya kloset: lari ke WC umum lewat pintu halaman. Lebih lama, dan pulangnya agak kucel
async function keWC(){if(sceneName!=='home'||mode||DLG||tamu||me.makan)return;const w=punyaWC(),my=tok;if(w)return PAKE.wc(w,ITEM[w.k],my);if(S_.st.air>93)return PAKE.wc(null,null,my);
 const pl=await pilihWC();if(!pl||tok!==my||sceneName!=='home'||mode)return;if(pl==='umum'&&!wcUmum())return;
 mulaiWC();const x=Hm.pt[0][0],ok=await me.walk(x,650,430);if(!ok||tok!==my||mode!=='wc')return usaiWC(my);me.ilang=1;X.tepuk();S_.tau1=1;if(pl==='pohon'){await jeda(.9);if(tok!==my)return usaiWC(my);desis(1,.16,2300);await jeda(1.2);if(tok!==my)return usaiWC(my);X.tepuk();legaWC(.2);pesing();usaiWC(my);me.x=x;me.y=652;me.muka('closed',1.6,{m:'flat'});me.walk(x+190,740);me.talk(pick(['Jangan cium-cium dulu.','Pohonnya marah kayaknya.','Ada semut di sana. Tadinya.']),2.2);toast('Badannya pesing. Mandiin lagi, ya.');return}
 await jeda(1);if(tok!==my)return usaiWC(my);me.talk(pick(['Ada orang!','Antre dong!','Bentar!','Gayungnya bolong.']),1.4);await jeda(1.5);if(tok!==my)return usaiWC(my);X.tepuk();legaWC(.5);usaiWC(my);me.x=x;me.y=652;me.muka('happy',1.6);me.walk(x+190,740);me.talk(PK([['…lega.'],['Lega. Makasih udah nungguin.'],['Legaaa!','Antreannya panjang.'],['Kapan kita punya kloset sendiri?'],['Bos kok antre. Beli kloset.']],sifat()),2.4)}
// telat: genangan di lantai, badannya bau, malu sendiri
async function ngompol(){const my=tok;S_.st.air=100;me.stop();me.eye='kencang';me.et=1.1;me.sq=.09;await jeda(.8);if(tok!==my)return;desis(.8,.16,2300);if(sceneName==='home'&&S_.smp.length<9)S_.smp.push({k:'ompol',x:clamp(me.x-me.dir*24,90,Hm.W-90)|0,y:clamp(me.y+6,660,790)|0});else for(let i=0;i<8;i++)par({x:me.x+rnd(-20,20),y:me.y-10,vx:rnd(-80,80),vy:rnd(-90,-20),g:700,l:.6,k:'tetes',c:'#f3dd6b',r:rnd(4,8)});
 pesing();naik('senang',-8);me.muka('open',2.2,{m:'sad'});me.talk(PK([['Maaf! Maaf…'],['Maaf. Nggak keburu.'],['Yah… nggak keburu.'],['Itu air hujan. Bocor.'],['...']],sifat()),2.4);toast('Nggak keburu ke WC. Mandiin dulu, ya.');catatH('ui:wc','Nggak keburu ke WC.');
 if(sceneName==='desa'){const n=ADEGAN.desa.o.find(o=>abs(o.x-me.x)<340);n&&jeda(.6).then(()=>{n.muka('wow',1.4);n.talk(pick(['Eh, eh, eh!','Waduh.','Saya nggak lihat apa-apa.']))})}simpan()}
let wcT=0;
function airStep(){const a=S_.st.air;if(a>38)wcT=0;if(me.path||me.makan||me.em||me.say)return false;if(a<=0){ngompol();return true}if(a<24&&!wcT){wcT=1;X.ting();me.talk(pick(KATA.air),2.2);if(sceneName!=='home')toast(sceneName==='desa'?'Dia kebelet. WC umum ada di samping rumah.':'Dia kebelet. Ajak pulang ke WC, ya.');return true}return false}
document.head.insertAdjacentHTML('beforeend',`<style>@media(min-width:900px){#hud #stats{max-width:640px}}@media(max-width:380px){#kep h2{font-size:21px!important}#sheet .tab button{padding:4px 5px!important;font-size:14px}}#dock.sbk button{pointer-events:none;opacity:.45}#stats .st{pointer-events:auto;cursor:pointer}
.ssn{background:#eaf5d8;border-radius:20px;padding:12px 14px;margin:14px 0 4px;display:grid;gap:10px}.ssn>div{display:flex;gap:10px;align-items:center;line-height:1.25}.ssn>div canvas{width:52px;height:52px;flex:none}.ssn>div b{display:block;font:400 23px/1.1 "Cherry Bomb One",sans-serif}.ssn ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:6px}.ssn li{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.75);border-radius:12px;padding:5px 9px 5px 6px;font-size:14px;line-height:1.15;font-weight:600}.ssn li canvas{width:28px;height:28px;flex:none;border-radius:7px}.ssn li span{flex:1}.ssn li b{color:#3c7d1e;font-size:16px}.ssn li.mn b{color:#c3283f}.ssn p{margin:0!important;font-size:15px;line-height:1.35}.ssn button{min-height:46px;border-radius:14px;background:var(--talas);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;gap:8px}.ssn button canvas{width:30px;height:30px}</style>`);
$('#stats').addEventListener('click',()=>{audio();X.klik();if(mode!=='rt'&&!DLG)bukaProfil('diri')});
