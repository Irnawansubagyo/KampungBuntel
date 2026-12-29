// ===================================================================
// OBROLAN ANTARWARGA: dua warga ketemu di dekat pemain, ngobrol gantian, lalu Buntel boleh nyeletuk.
// OBW['a-b'] = daftar obrolan. Baris: [0 = a, 1 = b, kalimat, gerakan]. Baris 'n' = celetukan Buntel. {n} = nama piaraan
// ===================================================================
const OBW={
 'kumis-sri':[
  [[0,'Klepon saya tadi pagi kurang satu, Mbak.'],[1,'Bukan kurang, Pak. Itu pajak kumis.','ketawa'],[0,'Kumis saya nggak pernah minta makan.'],[1,'Nggak minta. Tapi gulanya nempel di situ.']],
  [[1,'Pak Kumis, tanaman saya kok layu, ya?'],[0,'Diajak ngobrol, nggak?'],[1,'Diajak. Saya ceritain utang tetangga.'],[0,'Pantes layu. Itu stres namanya.','mikir'],['n','Aku juga layu kalau dengar utang.']],
  [[0,'Tadi malam saya main orgen. Kedengaran, nggak?'],[1,'Kedengaran, Pak. Satu RT.'],[0,'Bagus, dong?','malu'],[1,'Ayam saya sampai nggak mau bertelur.'],['n','Aku kira itu suara apa semalam.']]],
 'kumis-ucup':[
  [[1,'Pak Kumis, uang bapak jatuh pak!!','kaget'],[0,'mana cup?'],[1,'Hihuuu...','ketawa'],[0,'Dek Ucup jangan begitu yaa sama orang tua.','ngambek'],['n','Sabar pak Kumis, Hihuu..']],
  [[0,'Dek Ucup, ada yang ketinggalan itu.'],[1,'ketinggalan apa pak Kumis?'],[0,'jejak kaki kamu, xixixi'],[1,'Bhaaap..','ngambek'],[0,'kenaa deh..','ketawa']],
  [[1,'Hei'],[0,'Hei'],[1,'Hei-hei-heiii, angkot mau lewat! Tiiin!','joget'],[0,'Dek ucup, bener-bener ya kamu..'],['n','hahaha..']]],
 'kumis-rt':[
  [[1,'Pak Kumis, iuran bulan ini belum, ya.'],[0,'Sudah, Bu. Saya titip ke ayam.'],[1,'Ayamnya mana?'],[0,'Nah, itu yang lagi saya cari.','mikir'],[1,'Saya catat: iuran dibawa kabur ayam.']],
  [[0,'Bu RT, map itu isinya apa, sih?'],[1,'Aturan kampung, Pak. Lengkap.'],[0,'Ada aturan soal kumis?'],[1,'Ada. Halaman tujuh. Bapak sudah melanggar.','ketawa']],
  [[1,'Yang jaga ronda malam ini siapa, Pak?'],[0,'Saya, Bu. Siap sampai pagi!'],[1,'Kemarin juga bilang begitu. Jam sembilan sudah ngorok.'],[0,'Itu taktik, Bu. Biar malingnya takut.','malu'],['n','Aku denger. tapi beneran seram loh ngoroknya.']]],
 'sri-rt':[
  [[0,'Bu RT apa iya di Desa ga pakai dollar? jelasin pakai bahasa bayi dong bu RT.'],[1,'Saya ga suka ngejelasin pakai bahasa bayi Mbak Sri'],[0,'kenapa gitu Bu RT?'],[1,'Soalnya kalo bahasa bayi: Oweeek, Oweek, Owekkk!!','nangis'],['n','masa iya ga pake dollar Mbak Sri, ga mungkinlah...']],
  [[0,'Bu, {n} sekarang gemukan, ya.'],[1,'Saya catat naik dua kilo.'],['n','Aku dengar, lho. Ini bukan gemukan yaa, ini BULU!!']]],
 'ucup-rt':[
  [[1,'Ucup, siapa yang main bola kena jemuran saya?'],[0,'Angin, Bu.'],[1,'Anginnya pakai sepatu?'],[0,'…Anginnya mau latihan, Bu.','malu']],
  [[0,'Bu RT, kapan ada tujuh belasan lagi?'],[1,'Agustus, Cup. Seperti biasa.'],[0,'Bisa dimajuin jadi besok, nggak?'],[1,'Harus rapat dulu.','ketawa']],
  [[0,'Bu, aku mau jadi ketua RT juga.'],[1,'Bagus. Tugas pertama: nyatat iuran.'],[0,'Ada tugas yang lari-lari, nggak?'],[1,'Ada. Nagih iurannya.','ketawa']]],
 'kumis-babeh':[
  [[0,'Beh, caturnya lanjut, nggak?'],[1,'Lanjut. Kemarin sampai mana?'],[0,'Sampai kita ketiduran.','ketawa'],[1,'Berarti sekarang giliran lu bangun duluan.']],
  [[1,'Kumis lu makin tebel aje.'],[0,'Rahasianya sabar, Beh.'],[1,'Jenggot gua juga sabar. Sabar nungguin rambut.','mikir'],['n','Kumisnya bisa dipinjam, nggak?']]],
 'sri-babeh':[
  [[0,'Beh, utang kopinya sudah tiga gelas, ya.'],[1,'Catat dulu. Lapak lagi sepi.'],[0,'Dari tahun lalu sepinya, Beh.','ketawa'],[1,'Konsisten, namanya.']]],
 'ucup-babeh':[
  [[0,'Beh, aku boleh mangkal di sini?'],[1,'Lu sekolah dulu. Mangkal mah nggak ke mana-mana.'],[0,'Kalau sudah lulus?'],[1,'Nah, itu. Ijazahnya sini, titip.','ketawa'],['n','Punyaku juga di situ, Cup.']]],
 'rt-babeh':[
  [[0,'Babeh, lapaknya ada izinnya?'],[1,'Ada, Bu. Yang ngasih izin saya sendiri.'],[0,'Itu nggak sah, Beh.','ngambek'],[1,'Sah. Saksinya Pak Kumis. Lagi tidur, tapi hadir.'],['n','Aku juga saksi. Bayarannya klepon.']]]};
const OBTAS={};let obT=6,OBJ=null,obNo=0;
const obrolBaru=k=>{if(!(OBTAS[k]||[]).length)OBTAS[k]=kocok(OBW[k].map((_,i)=>i));return OBW[k][OBTAS[k].pop()]};
const orgOb=k=>k==='babeh'?DIAM.babeh:ADEGAN.desa.o.find(n=>n.id===k);
const senggang=n=>!!n&&!n.plg&&!n.em&&n!==SOSP&&!n.ob&&(n.id==='babeh'||posW(n.id)!==null);
const bubar=()=>{if(!OBJ)return;for(const p of OBJ.P){p.ob=0;p.w8=rnd(2,5);if(p.id==='babeh')p.say=null}OBJ=null;obT=rnd(22,38)};
const obHidup=o=>OBJ===o&&sceneName==='desa'&&!mode&&!DLG&&!tirai&&!SOSP&&o.P.every(p=>p.id==='babeh'||ADEGAN.desa.o.includes(p)&&!p.plg&&posW(p.id)!==null);
// q = yang ditemui (dekat pemain), t = yang datang
function mulaiOb(paksa){if(me.path)return false;const L_=[];for(const k in OBW){if(paksa&&k!==paksa)continue;const A_=k.split('-').map(orgOb);if(!A_.every(senggang))continue;for(const i of[0,1]){const q=A_[i],t=A_[1-i];if(t.id!=='babeh'&&abs(q.x-me.x)<(q.id==='babeh'?250:620)&&abs(t.x-q.x)<3600)L_.push([k,A_,q,t])}}
 if(!L_.length)return false;const dkt=L_.filter(a=>abs(a[2].x-a[3].x)<900),[k,A_,q,t]=pick(dkt.length&&R()<.7?dkt:L_);ngobrolW(k,A_,q,t);return true}
async function ngobrolW(k,A_,q,t){const o=OBJ={P:A_,k,id:++obNo};for(const p of A_){p.ob=1;p.say=null}if(q.id!=='babeh')q.stop();
 // Buntel di tengah, mereka berdiri di kiri dan kanannya, jadi semuanya kelihatan di layar HP
 let s=q.x>=me.x?1:-1;const J=155,y=clamp(me.y-12,706,790),mx=clamp(me.x,X0D+290,WD-290);
 const W_=[t.walk(mx-s*J,y,abs(t.x-me.x)>900?430:240)];if(q.id!=='babeh')W_.push(q.walk(mx+s*J,y,240));const ok=(await Promise.all(W_)).every(Boolean);if(!ok||!obHidup(o))return OBJ===o&&bubar();
 t.dir=s;q.dir=-s;await jeda(.4);const B=obrolBaru(k);
 for(const[w,x,g_]of B){if(!obHidup(o))return OBJ===o&&bubar();const x_=x.replace('{n}',S_.nama);
  if(w==='n'){if(abs(me.x-q.x)<330&&!me.path&&!me.say&&!me.em&&!me.makan){me.dir=q.x>me.x?1:-1;me.talk(x_,2.8);me.muka('happy',1.8,{arm:1});naik('sosial',2);const p=pick(A_.filter(p=>p.id!=='babeh'));await jeda(1.1);if(obHidup(o)&&p)emot(p,'ketawa');await jeda(1.9)}break}
  const p=A_[w],d=1.7+x_.length*.045;for(const z of A_)if(z!==p)z.say=null;if(p.id!=='babeh')g_?emot(p,g_):p.muka('happy',d*.7,{arm:R()<.5?1:0});p.talk(x_,d);await jeda(d+.15)}
 if(OBJ===o)bubar()}
{const D=ADEGAN.desa,st=D.step,dr=D.draw,ms=D.masuk;
 D.masuk=function(...a){OBJ=null;obT=rnd(5,9);if(DIAM.babeh){DIAM.babeh.ob=0;DIAM.babeh.say=null}return ms.apply(this,a)};
 D.step=function(dt){st.call(this,dt);const b=DIAM.babeh;if(b&&b.say&&(b.say.t+=dt)>b.say.d)b.say=null;if(OBJ){/* Buntel ikut nyimak, tidak iseng sendiri */diam=0;aiT=Math.max(aiT,2);if(!obHidup(OBJ))bubar();return}if(mode||DLG||tirai||!$('#lapis').hidden)return;obT-=dt;if(obT<0&&!mulaiOb())obT=rnd(5,9)};
 D.draw=function(c,dt){dr.call(this,c,dt);if(DIAM.babeh&&DIAM.babeh.say)balon(c,DIAM.babeh)}}
