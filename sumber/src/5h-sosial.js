// ===================================================================
// INTERAKSI SOSIAL: cara bergaul ala The Sims.
// Tiap warga punya selera. Salah pilih, kedekatannya turun. Diulang-ulang, mereka bosen.
// ===================================================================
UI.canda=c=>{S(c,el(0,0,36),'#ffd84d',6);L(c,P('M-22,-8L-8,-2M22,-8L8,-2'),INK,6);S(c,P('M-20,6H20Q16,28 0,28Q-16,28 -20,6Z'),'#7a2136',2);F(c,el(0,23,10,5),'#ff7f95')};
UI.puji=c=>{F(c,bintang5(38,0,2),'#e8a81a');F(c,bintang5(30,0,2),'#ffd84d');F(c,el(-8,-4,3.5,5),INK);F(c,el(8,-4,3.5,5),INK);L(c,P('M-7,8Q0,14 7,8'),INK,4)};
UI.gosip=c=>{S(c,el(-14,6,20,24),'#ffd3b5',5);L(c,P('M-20,2Q-14,-6 -8,2Q-6,12 -14,14'),'#c98a5a',4);for(const r of[14,24,34])L(c,P(`M${10+r*.5},${-r*.7}Q${16+r*.8},0 ${10+r*.5},${r*.7}`),'#7f61c4',5)};
UI.curhat=c=>{S(c,P('M-36,-28H36V16H-2L-20,34V16H-36Z'),'#fff8ee',6);hatiK(c,0,-6,.42,'#7f61c4')};
UI.jahil=c=>{S(c,el(0,4,34,30),'#e2577a',6);S(c,P('M-28,-12L-34,-38L-12,-24Z'),'#e2577a',4);S(c,P('M28,-12L34,-38L12,-24Z'),'#e2577a',4);L(c,P('M-20,-6L-8,0M20,-6L8,0'),INK,5);L(c,P('M-14,14Q0,26 16,10'),INK,5)};
UI.minta=c=>{S(c,P('M-34,2H34C32,26 18,32 0,32C-18,32 -32,26 -34,2Z'),'#9fd0e8',6);L(c,P('M0,-34V-10M-9,-20L0,-9L9,-20'),'#e5324b',6)};
UI.peluk=c=>{for(const s of[-1,1])S(c,el(s*13,6,21,26),s>0?'#ff9fb4':'#8fd0ff',5);hatiK(c,0,-24,.36)};
UI.jogetb=c=>{L(c,P('M-10,24V-20L20,-28V14'),'#7f61c4',6);F(c,el(-18,24,11,8,-.3),'#7f61c4');F(c,el(12,14,11,8,-.3),'#7f61c4')};
// s = selera tiap warga (-2 benci sampai 2 suka banget), dk = kedekatan minimal
const SOS={
 ngobrol:{n:'Ngobrol',ic:'ui:ngobrol',s:{kumis:0,sri:1,ucup:0,rt:1},b:['…halo.','Halo. Cuacanya ada, ya.','Tahu nggak, tadi aku mimpi jadi kerupuk.','Aku mau cerita. Dengerin. Jangan motong.','Sini. Aku kasih waktu dua menit.']},
 canda:{n:'Bercanda',ic:'ui:canda',s:{kumis:0,sri:1,ucup:2,rt:0},b:['Anu… tebak-tebakan?','Ayam apa yang nyebelin? Ayam ketemu lagi.','Ikan apa yang suka berhenti? Ikan pause.','Kenapa klepon hijau? Belum mateng.','Aku lucu, kan? Ketawa. Sekarang.']},
 puji:{n:'Puji',ic:'ui:puji',s:{kumis:2,sri:1,ucup:0,rt:1},b:['Kamu… baik.','Bajunya bagus, deh.','Kamu keren hari ini!','Lumayan. Dari jauh.','Kamu hampir sebagus aku.']},
 gosip:{n:'Gosip',ic:'ui:gosip',s:{kumis:-1,sri:2,ucup:1,rt:-1},b:['Katanya…','Eh, denger-denger nih…','Sst. Tahu kenapa sandal Wak Kosim beda sebelah?','Ini rahasia, jadi aku ceritain ke semua orang.','Laporkan gosip terbaru.']},
 curhat:{n:'Curhat',ic:'ui:curhat',s:{kumis:1,sri:2,ucup:-1,rt:1},b:['Dulu aku kedinginan terus…','Aku takut disuruh pergi lagi.','Kadang aku kangen kardusku. Padahal masih ada.','Orang rumahku susah diatur.','Jadi bos itu sepi, tau.']},
 joget:{n:'Ajak joget',ic:'ui:jogetb',s:{kumis:1,sri:0,ucup:2,rt:-1},b:['Joget… dikit?','Joget, yuk?','Musik! Mana musik!','Ikutin aku. Jangan malu-maluin.','Kamu jadi latar belakang.']},
 minta:{n:'Minta makan',ic:'ui:minta',s:{kumis:-1,sri:1,ucup:0,rt:-1},b:['…laper.','Anu… ada sisa?','Ada cemilan nggak?','Itu yang di tangan buat aku, kan?','Upeti hari ini mana?']},
 jahil:{n:'Jahilin',ic:'ui:jahil',s:{kumis:-1,sri:-1,ucup:2,rt:-2},b:['(nyolek pelan)','Dor! …maaf.','Tali sepatumu lepas! Bohong.','Sandalmu ketuker. Bohong. Bener. Bohong.','Kamu dipecat. Bercanda. Mungkin.']},
 peluk:{n:'Peluk',ic:'ui:peluk',dk:45,s:{kumis:1,sri:2,ucup:0,rt:1},b:['…boleh?','Peluk, ya?','Sini, peluk!','Sebentar aja. Jangan cerita ke siapa-siapa.','Aku izinkan kamu dipeluk.']}};
const BLS={
 kumis:{ya:['Hahaha! Ayam saya sampai nengok.','Nah, ini baru obrolan bapak-bapak.','Kamu ngerti selera saya.'],tidak:['Hmph. Mending saya ngitung ikan.','Saya lagi mikirin ayam.','Ulangi, tapi jangan.'],bosen:'Itu lagi, itu lagi.',puji:'Empangnya? Ah, bisa aja. Lanjutkan.',jahil:'HEH! Sandal saya jangan diumpetin!'},
 sri:{ya:['Aduh, lucu banget. Nih, klepon.','Hihi, terus gimana, terus?','Sini duduk, cerita lagi.'],tidak:['Saya lagi ngulek, nanti ya.','Hmm. Gitu, ya.','Aduh, gosong kleponnya.'],bosen:'Tadi sudah, Sayang.',gosip:'SERIUS?! Terus, terus?',jahil:'Eh! Sendok saya balikin.'},
 ucup:{ya:['HAHAHAHA! Lagi, lagi!','Gila, keren!','Kamu asik juga ternyata.'],tidak:['Hah? Nggak ngerti.','Bosen. Balap aja, yuk.','Itu lawakan bapakku.'],bosen:'Udah pernaaah.',curhat:'Aku dengerin sambil main, ya. Eh, tadi apa?',jahil:'Hahaha! Awas ya, aku bales!'},
 rt:{ya:['Bagus. Saya catat.','Kamu sopan juga akhirnya.','Boleh, boleh. Tapi jangan bilang-bilang.'],tidak:['Saya sibuk. Lihat map ini.','Itu ada aturannya, lho.','Saya pura-pura nggak dengar.'],bosen:'Sudah masuk notulen yang tadi.',gosip:'Saya nggak suka gosip. …Siapa memangnya?',jahil:'Ini saya bawa ke rapat RT.'}};
const TINGKAT=[[0,'Baru kenal'],[15,'Kenal'],[40,'Akrab'],[70,'Sahabat'],[95,'Kayak keluarga']];
const tingkatDk=v=>TINGKAT.filter(a=>v>=a[0]).pop()[1];
// kedekatan 0-100; tiap 10 poin = 1 tingkat pertemanan lama, yang membuka hadiah di 4 dan 9
// makin akrab makin pelan naiknya, dan dari ngobrol ada batasnya tiap hari
function dekat(k,n){const a=S_.dk[k]||0;if(n>0)n*=(1+ahli('gaul')*.04)*(1-a/125);const b=S_.dk[k]=clamp(a+n,0,100),f0=S_.fr[k]||0,f1=Math.max(f0,Math.floor(b/10));if(f1>f0){S_.fr[k]=f1;const h=(RT_[k]||HRT).h;for(const t in h)if(f0<t&&f1>=t){const[g,i]=h[t].split(':');if(g==='wr'){if(!S_.baju.includes(i))S_.baju.push(i)}else S_.inv[i]=(S_.inv[i]||0)+1;jeda(1.2).then(()=>{toast(`${nW(k)} ngasih ${(g==='wr'?BAJU:ITEM)[i].n}!`,1);X.naik()})}}
 if(tingkatDk(b)!==tingkatDk(a)&&n>0)jeda(.6).then(()=>toast(`Kamu dan ${nW(k)} sekarang: ${tingkatDk(b).toLowerCase()}`,1));simpan();return b-a}
const HRT={h:{4:'wr:kacamata',9:'it:galon'}};
const sosHari=()=>{if(!S_.sos||S_.sos.k!==lokalHari())S_.sos={k:lokalHari(),n:{}};return S_.sos.n};
// SOSL: '' = pilihan utama, 'topik' = macam-macam obrolan, 'kasih' = ngasih makanan, 'makan' = dia lagi makan
let SOSP=null,SOSL='';
// bakinya tetap di tempat selama mereka lagi beraksi, cuma tidak bisa dipencet dulu, jadi layarnya tidak naik turun
const sibukS=()=>$('#tray').classList.add('sbk');
const urutS=(k,a)=>{const s=SOS[a].s[k];return sudahTau(k,a)?s>0?-s-1:s<0?4:3:0};
function bakiSosial(k,v){const mb=(l,i,t,x='')=>`<button class="ub" data-sos="${l}"${x}>${ic(i)}${t}</button>`,blk=mb('atas','ui:balik','Balik');
 if(SOSL==='topik')return['Mau ngobrolin apa?',blk+Object.entries(SOS).filter(([,a])=>v>=(a.dk||0)).sort((a,b)=>urutS(k,a[0])-urutS(k,b[0])).map(([a,q])=>{const t=sudahTau(k,a),s=q.s[k];return`<button class="ub" data-sos="${a}">${ic(q.ic)}${q.n}${t?`<em class="${s>0?'sk_':s<0?'tk_':'bs_'}">${s>0?'suka':s<0?'nggak':'biasa'}</em>`:''}</button>`}).join('')];
 if(SOSL==='kasih'){if(!bisaKado(k))return[kaliH('kd_'+k)?'Hari ini sudah dikasih':'Minggu ini sudah cukup',blk+`<p style="margin:auto 8px">Kasih lagi ${kaliH('kd_'+k)?'besok':'minggu depan'}, ya.</p>`];const L_=Object.keys(FOOD).filter(f=>S_.food[f]>0).sort((a,b)=>(sudahTau(k,b)?suka(k,b):0)-(sudahTau(k,a)?suka(k,a):0));return[`Geser makanannya ke mulutnya`,blk+(L_.map(f=>{const s=sudahTau(k,f)?suka(k,f):0;return`<button class="ub" data-f="${f}">${ic('fd:'+f)}${FOOD[f].n}${s?`<b class="${s>0?'sk_':'tk_'}">${s>0?'suka':'nggak'}</b>`:''}<em>${S_.food[f]}</em></button>`}).join('')||'<p style="margin:auto 8px">Kamu nggak bawa makanan.</p>')]}
 return[tingkatDk(v),(S_.crt[k].s===2||S_.crt[k].s===0&&crtDef(k)?mb('cerita','ui:tugas','Dengar ceritanya',' style="background:var(--kunyit);font-size:13px;line-height:1.15;padding-inline:2px"'):'')+(S_.salam[k]===hariG()?'':mb('sapa','ui:salam','Sapa',' style="background:#d8f2d0"'))+mb('topik','ui:ngobrol','Ngobrol')+mb('kasih','ui:kado','Kasih')+mb('kenal','np:'+k,'Kenali')]}
function bukaSosial(p,lv){if(DLG||!S_.crt)return;const k=p.id;SOSP=p;SOSL=lv||'';mode='sosial';cam.manual=0;if(SOSL==='makan')return sibukS();p.stop();p.w8=99;const v=S_.dk[k]||0,n=sosHari();if(lagiUltah(k)&&!n[k+'ul']){n[k+'ul']=1;p.talk(PRB[k].ul,3.4);p.muka('happy',2,{arm:1})}
 const[t,h]=bakiSosial(k,v);tray(`<div class="jdl jds"><b>${nW(k)}</b><span>${t}</span><i class="dkt" role="img" aria-label="Kedekatan ${Math.round(v)} dari 100"><u style="width:${v}%"></u></i></div><div class="baris${SOSL?'':' utm'}">${h}</div>`)}
document.head.insertAdjacentHTML('beforeend',`<style>#tray.sbk .baris{pointer-events:none;opacity:.45}.utm{justify-content:safe center}.utm .ub{width:auto;flex:1 1 76px;max-width:118px;padding:6px 4px 8px;font-size:14px}.utm .ub canvas{width:52px;height:52px}.ub b.sk_,.ub b.tk_{font-size:12px;line-height:1;color:#fff;border-radius:7px;padding:3px 6px;margin-top:2px;background:#4c9a5b}.ub b.tk_{background:#e5324b}.dkt{display:block;height:10px;width:110px;border-radius:9px;background:#f3dbe0;overflow:hidden;margin-top:4px}.dkt u{display:block;height:100%;background:#f2486b;border-radius:9px}.ub em.sk_{background:#4c9a5b}.ub em.tk_{background:#e5324b}.ub em.bs_{background:#8a5f70}.tmr{display:grid;gap:10px}.tmr>div{display:flex;gap:12px;align-items:center;background:#ffe9ec;border-radius:18px;padding:10px 12px}.tmr canvas{width:68px;height:68px;flex:none;border-radius:16px;background:var(--muda)}.tmr span{flex:1;font-size:14px;line-height:1.35}.tmr b{display:block;font:400 21px/1.15 "Cherry Bomb One",sans-serif}.tmr i{display:block;height:12px;border-radius:9px;background:#f3cfd6;overflow:hidden;margin:4px 0}.tmr u{display:block;height:100%;background:#f2486b;border-radius:9px}</style>`);
$('#tray').addEventListener('click',e=>{const b=e.target.closest('[data-sos]');if(!b||!SOSP)return;audio();X.klik();const p=SOSP,a=b.dataset.sos;if(a==='cerita'){tutupSosial();temuWarga(p);return}if(a==='sapa')return sapa(p);if(a==='kenal')return bukaProfil('teman',p.id);if(a==='atas')return bukaSosial(p);if(a==='topik'||a==='kasih')return bukaSosial(p,a);lakukan(p,a)});
function tutupSosial(){SOSP&&(SOSP.w8=2);SOSP=null;SOSL='';if(mode==='sosial')mode=null;tray()}
const DKHR=1; // kedekatan paling banyak dari ngobrol, per orang per hari
async function lakukan(p,a){if(!jago('gaul',3)&&!kuat(1))return tutupSosial();const q=SOS[a],k=p.id,my=tok,n=sosHari(),ke_=n[k+a]=(n[k+a]||0)+1,s=q.s[k],B=BLS[k];sibukS();me.dir=p.x>me.x?1:-1;p.dir=-me.dir;
 const pl=.6+s*.17+(S_.dk[k]||0)*.0022+(S_.st.senang-50)*.002-(ke_-1)*.24+(sifat()===0?.12:0),ya=ke_<4&&R()<pl;
 me.talk('...',2.2);if(a==='joget'){emot(me,pick(['joget','samba']))}if(a==='jahil'){me.sv+=3;me.jump(300)}if(a==='curhat')me.muka('open',2,{m:'sad'});if(!jago('gaul',3))tenaga(1);lewat(JAM.sosial);
 await jeda(a==='joget'?1.2:1.9);if(tok!==my||SOSP!==p)return;let d;
 if(ya){d=Math.max(0,Math.min((1+s*.5)/(ke_>1?1.8:1),DKHR-kaliH('dk_'+k)/10));tambahH('dk_'+k,Math.round(d*10));p.say=null;if(a==='joget')emot(p,pick(['joget','samba','goyang']));else if(a==='peluk'){me.walk(p.x-me.dir*78,p.y+1,200);await jeda(.5);if(tok!==my)return;emot(p,'hati');me.muka('closed',2,{arm:1})}else if(s>1||R()<.4)emot(p,a==='puji'?'malu':'ketawa');else p.muka('happy',2,{arm:R()<.5?1:0});
  p.talk(B[a]&&s>0?B[a]:a==='jahil'?B.jahil:pick(B.ya),2.8);hati((me.x+p.x)/2,p.y-150,4+s*2);X.pop();naik('sosial',15);naik('senang',4);betah(1);emit('akrab');if(kaliH('akrab')<8)xp(2);tambahH('akrab');if(d>0)ahliX('gaul',3);
  if(a==='minta'&&!n[k+'dpt']){n[k+'dpt']=1;const f=k==='sri'?'klepon':pick(['pisang','cilok']);S_.food[f]=(S_.food[f]||0)+1;jeda(.9).then(()=>toast(`Dikasih ${FOOD[f].n.toLowerCase()}.`,1))}
  if(a==='jahil'&&R()<.4){koin(2,me.x,me.y-160);jeda(.9).then(()=>me.talk('Dapat recehnya.'))}}
 else{d=ke_>3?-1:Math.min(-1,-2+s);p.say=null;if(s<0)emot(p,'ngambek');else p.muka('open',2,{m:'flat'});p.talk(ke_>2?B.bosen:B[a]&&s<0?B[a]:pick(B.tidak),2.8);X.kalah();naik('sosial',5);if(a==='jahil')jeda(.5).then(()=>{me.muka('wow',1.4);me.walk(clamp(me.x-me.dir*170,90,scene.w-90),me.y,430)})}
 const dl=dekat(k,d);tulis(p.x,p.y-250*p.s,ya&&d<=0?'Udah akrab hari ini':(dl>0?'+':'')+dl.toFixed(1).replace('.',','),ya?'#ff8fa8':'#cfd6ea');if(!(S_.tau[k]||'').includes(a+','))S_.tau[k]=(S_.tau[k]||'')+a+',';emit('ngobrol');
 await jeda(1.9);if(tok!==my||SOSP!==p)return;if(a==='jahil'&&!ya)return tutupSosial();/* kalau obrolan barusan membereskan tugasnya, langsung ke pilihan utama supaya tombol ceritanya kelihatan */bukaSosial(p,S_.crt[k].s===2?'':'topik')}
