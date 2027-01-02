// ===================================================================
// SIMPANAN AWAN: masuk dengan Google (pilihan), lalu simpanannya ikut ditaruh di Firebase.
// Tidak memakai pustaka Firebase, cukup alamat REST-nya. Kalau AWK kosong, semua tombolnya tidak tampil.
// AWK bukan rahasia: kunci web Firebase memang terbaca di browser. Yang menjaga datanya adalah aturan di sumber/awan/aturan.rules.
// ===================================================================
const AWK={k:'AIzaSyB-rVjBBpOehkjjSXKyaIQrBgBZC4WCx5A',p:'kampung-buntel',c:'854635999406-istcqvr8hofc3eavqmghaprvaqq8la9j.apps.googleusercontent.com'}; // k = kunci web, p = nama proyek, c = client ID Google
const AWN=(()=>{
const KA='buntel-akun',KM='buntel-masuk',JEDA=180000,siap=()=>!COBA&&!!(AWK.k&&AWK.p&&AWK.c);
const baca=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},catat=(k,v)=>{try{v?localStorage.setItem(k,JSON.stringify(v)):localStorage.removeItem(k);return true}catch(e){return false}};
const akun=()=>{const a=siap()&&baca(KA);return a&&a.u&&a.r?a:null},ubahA=o=>{const a=baca(KA);if(a)catat(KA,Object.assign(a,o))};
const acak=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(v=>v.toString(16).padStart(2,'0')).join('');
const gagal=k=>Object.assign(new Error(k),{k});
// st: mati, cari, nyala, luring, pilih (dua simpanan beda), masuk (perlu login lagi), rusak, hapus
let st='mati',tok='',tokB=0,lagi=0,nanti=0,akhir=0,beda=null,antre=0;
const segar=()=>{if(!$('#lapis').hidden&&$('#isi .akg'))lembar.segar()};
const jadiSt=k=>{st=k;segar()};
async function minta(u,o={}){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(u,{signal:c.signal,cache:'no-store',...o});let j=null;try{j=await r.json()}catch(e){}return{ok:r.ok,st:r.status,j,ps:String(j&&j.error&&(j.error.status||'')+' '+(j.error.message||j.error)||'')}}catch(e){throw gagal('luring')}finally{clearTimeout(t)}}
async function token(){if(tok&&Date.now()<tokB-300000)return tok;const a=akun();if(!a)throw gagal('mati');
 const r=await minta('https://securetoken.googleapis.com/v1/token?key='+AWK.k,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(a.r)});
 if(!r.ok)throw gagal(/TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN/.test(r.ps)?'masuk':'luring');
 tok=r.j.id_token;tokB=Date.now()+(+r.j.expires_in||3600)*1000;if(r.j.refresh_token)ubahA({r:r.j.refresh_token});return tok}
async function dok(cara,tanya='',isi=null,cepat=0){for(let i=0;;i++){const t=await token(),a=akun();if(!a)throw gagal('mati');const b=isi?JSON.stringify(isi):null;
  const r=await minta(`https://firestore.googleapis.com/v1/projects/${AWK.p}/databases/(default)/documents/simpanan/${encodeURIComponent(a.u)}${tanya}`,{method:cara,headers:{authorization:'Bearer '+t,...(b?{'content-type':'application/json'}:{})},body:b,keepalive:!!cepat&&(!b||b.length<60000)});
  if(r.st===401&&!i){tok='';continue}return r}}
const nilai=f=>f?f.stringValue??(f.integerValue!=null?+f.integerValue:null):null;
async function ambil(){const r=await dok('GET');if(r.st===404)return null;if(!r.ok)throw gagal('luring');const f=r.j.fields||{};return{t:r.j.updateTime,cap:nilai(f.cap),d:nilai(f.d),lama:nilai(f.lama),w:nilai(f.w)||0}}
const baca1=d=>{try{const s=JSON.parse(d);return s&&typeof s==='object'&&s.jadi?bersihkan(s):null}catch(e){return null}};
const lokalS=()=>{try{const d=localStorage.getItem(KUNCI),s=JSON.parse(d);return s&&s.jadi?{d,s}:null}catch(e){return null}};
// Tulisan kita sendiri dikenali dari cap acaknya, karena jawaban server bisa tidak sempat sampai waktu game ditutup
function punyaKita(c){const a=akun();if(!a||!c)return false;if(c===a.cap)return true;const k=(a.kk||[]).find(k=>k[0]===c);if(k)ubahA({cap:c,s:k[1],id:k[2]});return!!k}
const galatA=e=>{const k=e&&e.k||'luring';nanti=Date.now()+60000;jadiSt(k==='masuk'||k==='mati'?k:'luring')};

// ---- mengirim. Yang dikirim isi simpanan di perangkat, jadi tidak mungkin keadaan setengah jadi
async function kirim(paksa,simpanLama){const a=akun();if(!a||lagi)return;const now=Date.now();
 if(st==='luring'){if(now>nanti||paksa===2)cek();return}
 if(st!=='nyala'||!paksa&&now-akhir<JEDA||paksa===1&&now-akhir<8000)return;
 const L_=lokalS();if(!L_||L_.s.t===a.s&&L_.s.id===a.id&&!simpanLama||L_.d.length>440000)return;
 lagi=1;akhir=now;try{
  const cap=acak(),f={d:{stringValue:L_.d},cap:{stringValue:cap},nama:{stringValue:String(L_.s.nama).slice(0,12)},lv:{integerValue:String(L_.s.lv|0)},hg:{integerValue:String(L_.s.hg|0)},w:{integerValue:String(now)}};
  let t=a.t;
  // Buntelnya beda dari yang di awan (mulai baru, pakai kode): yang lama disisihkan dulu, tidak ditimpa
  if(t&&(simpanLama||a.id&&a.id!==L_.s.id)){const d=await ambil();if(d){if(!simpanLama&&!punyaKita(d.cap)){lagi=0;return void tanya(d)}t=d.t;const s=baca1(d.d);if(s&&(s.lv>=3||simpanLama)&&d.d.length<440000)f.lama={stringValue:d.d}}else t=''}
  ubahA({kk:[[cap,L_.s.t,L_.s.id],...(a.kk||[])].slice(0,8)});
  const r=await dok('PATCH','?currentDocument.'+(t?'updateTime='+encodeURIComponent(t):'exists=false')+Object.keys(f).map(k=>'&updateMask.fieldPaths='+k).join(''),{fields:f},paksa===1);
  if(r.ok){ubahA({t:r.j.updateTime,cap,s:L_.s.t,id:L_.s.id,w:now});segar()}
  else if(r.st===409||r.st===404||r.st===412||/FAILED_PRECONDITION|ALREADY_EXISTS/.test(r.ps)){lagi=0;st='cari';return void await cek()}
  else throw gagal('luring')}catch(e){galatA(e)}lagi=0}

// ---- mencocokkan simpanan di sini dengan yang di awan
async function cek(){const a=akun();if(!a||lagi||st==='hapus')return;lagi=1;jadiSt('cari');let d;
 try{d=await ambil()}catch(e){lagi=0;return galatA(e)}lagi=0;if(!akun())return jadiSt('mati');
 const L_=lokalS(),b=akun();
 if(!d){ubahA({t:'',cap:'',id:''});akhir=0;jadiSt('nyala');return L_?kirim(2):b.baru?(ubahA({baru:0}),void toast('Belum ada simpanan di akun ini. Mulai baru saja, nanti tersimpan sendiri.')):0}
 if(punyaKita(d.cap)&&L_){ubahA({t:d.t,baru:0});jadiSt('nyala');return}
 const s=baca1(d.d);if(!s)return jadiSt('rusak');
 const c=akun();if(!L_||c.id===L_.s.id&&c.s===L_.s.t&&sceneName==='judul')return pakai(d,s);
 tanya(d)}
function pakai(d,s,ikutLokal){const L_=lokalS(),ni=S_.ni;if(L_&&(ikutLokal||L_.s.id!==s.id))try{localStorage.setItem(KLAMA,L_.d)}catch(e){}
 if(BR&&BR.status!=='mati')BR.keluar(1);pakaiSimpanan(s);if(ni)S_.ni=ni;S_.t=+s.t||Date.now();try{localStorage.setItem(KUNCI,JSON.stringify(S_))}catch(e){}
 ubahA({t:d.t,cap:d.cap,s:S_.t,id:S_.id,w:d.w,baru:0});akhir=Date.now();beda=null;jadiSt('nyala');siapJudul();
 if(sceneName==='judul')toast(`${S_.nama}, level ${S_.lv}, sudah siap dilanjutkan.`);else masukRumah()}
const tgl1=w=>new Date(w).toLocaleString(BHS_==='en'?'en-GB':'id-ID',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
const tenang=()=>$('#lapis').hidden&&!tirai&&!DLG&&!RKH&&!TDR&&$('#iklan').hidden&&(sceneName==='judul'&&!$('#menu').hidden||S_.jadi&&!mode&&['home','yard','desa'].includes(sceneName));
function tanya(d){beda=d;jadiSt('pilih');const f=()=>{if(st!=='pilih')return antre=0;if(tenang()){antre=0;return bukaPilih()}antre=setTimeout(f,900)};if(!antre)antre=setTimeout(f,300)}
function bukaPilih(){const L_=lokalS(),s=beda&&baca1(beda.d);if(!s||!L_)return;if(S_.jadi)simpan();
 const k=(i,j,q,w)=>`<button class="plh" data-a="awp|${i}"><b>${j}</b><span>${esc(q.nama)}, level ${q.lv}, hari ke-${q.hg}, ${rb((q.koin|0)+(q.bank|0))} koin</span><small>Disimpan ${tgl1(w)}</small></button>`;
 lembar('Mau lanjut yang mana?',null,()=>`<p>Simpanan di perangkat ini dan di akun Google berbeda. Yang nggak dipilih disisihkan dulu, jadi masih bisa dibalikin.</p><div class="plw">${k(0,'Di perangkat ini',L_.s,L_.s.t||Date.now())}${k(1,'Di akun Google',s,beda.w||+s.t)}</div>`)}
AKSI.awp=async i=>{const d=beda,s=d&&baca1(d.d);if(!s)return;tutup.f=null;tutup();X.menang();if(i==='1')return pakai(d,s,1);
 beda=null;ubahA({t:d.t,cap:d.cap});st='nyala';akhir=0;await kirim(2,1);if(st==='nyala')toast('Oke, yang di perangkat ini yang dipakai.')};

// ---- masuk, keluar, hapus
function masuk(tj){if(!siap())return;if(navigator.onLine===false)return toast('Butuh internet buat masuk.');if(S_.jadi)simpan();let w=window;try{if(top.location.origin===location.origin)w=top}catch(e){}
 const q={st:acak(),nc:acak(),p:w.location.pathname+w.location.search,n:w.history.length,tj:tj||'',w:Date.now()};if(!catat(KM,q))return toast('Browser ini menolak menyimpan, jadi belum bisa masuk.');
 if(S_.jadi&&sceneName!=='judul')try{sessionStorage.setItem('buntel-lanjut','1')}catch(e){}
 w.location.href='https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:AWK.c,redirect_uri:new URL(AKAR+(window.APK?'../':'')+'masuk.html',location.href).href,response_type:'id_token',scope:'openid email',state:q.st,nonce:q.nc,prompt:'select_account'})}
// kembali dari halaman Google lewat masuk.html, yang menitipkan jawabannya di simpanan browser
async function terima(){const m=baca(KM);if(!m||!m.h)return 0;catat(KM,null);const q=new URLSearchParams(String(m.h).replace(/^#/,'')),id=q.get('id_token');
 if(q.get('error'))return toast('Nggak jadi masuk.'),0;
 let p=null;try{p=JSON.parse(atob(id.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')))}catch(e){}
 if(!p||q.get('state')!==m.st||p.nonce!==m.nc||p.aud!==AWK.c||Date.now()-m.w>1800000)return toast('Masuknya gagal. Coba sekali lagi, ya.'),0;
 st='cari';try{const r=await minta('https://identitytoolkit.googleapis.com/v1/accounts:signInWithIdp?key='+AWK.k,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({postBody:'id_token='+encodeURIComponent(id)+'&providerId=google.com',requestUri:location.origin,returnSecureToken:true,returnIdpCredential:false})});
  if(!r.ok||!r.j.refreshToken)throw 0;const a=baca(KA),sama=a&&a.u===r.j.localId;catat(KA,{...(sama?a:{t:'',cap:'',s:0,id:''}),u:r.j.localId,e:r.j.email||p.email||'',r:r.j.refreshToken,baru:1});tok=r.j.idToken;tokB=Date.now()+(+r.j.expiresIn||3600)*1000}
 catch(e){st='mati';toast('Masuknya gagal. Cek internetnya, lalu coba lagi.');return 0}
 if(m.tj==='hapus'){st='hapus';const f=()=>tenang()?AKSI.awh():setTimeout(f,600);f();return 1}
 X.menang();toast('Berhasil masuk.');st='mati';await cek();return 1}
AKSI.awm=()=>masuk();
AKSI.awk=async()=>{toast('Sebentar…');if(S_.jadi)simpan();if(st==='nyala')await kirim(2);lupa();toast('Sudah keluar. Game di perangkat ini tetap ada.');AKSI.akun()};
function lupa(){catat(KA,null);tok='';tokB=0;beda=null;st='mati'}
AKSI.awh=()=>lembar('Hapus akun?',null,()=>`<p><b>${esc((akun()||{}).e||'')}</b></p><p>Alamat email dan simpanan di akun Google dihapus untuk selamanya.</p><p>Game di perangkat ini tetap ada, cuma nggak punya cadangan lagi.</p><div class="aksi"><button class="kue" data-a="akun">Nggak jadi</button><button class="kue utama" data-a="awhy">Hapus akun</button></div>`);
AKSI.awhy=async()=>{if(lagi)return;lagi=1;st='hapus';toast('Menghapus…');try{const t=await token(),r=await dok('DELETE');if(!r.ok&&r.st!==404)throw 0;
  const h=await minta('https://identitytoolkit.googleapis.com/v1/accounts:delete?key='+AWK.k,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({idToken:t})});
  if(!h.ok&&/CREDENTIAL_TOO_OLD/.test(h.ps)){lagi=0;toast('Masuk sekali lagi, ya, buat memastikan ini kamu.');return setTimeout(()=>masuk('hapus'),1200)}
  if(!h.ok&&!/USER_NOT_FOUND/.test(h.ps))throw 0;lagi=0;lupa();tutup.f=null;tutup();X.klik();toast('Akun dan simpanan awannya sudah dihapus.')}
 catch(e){lagi=0;if(e&&e.k==='masuk')return masuk('hapus');st='luring';nanti=Date.now()+600000;toast('Belum berhasil dihapus. Cek internetnya, lalu coba lagi.')}};
AKSI.awl=async()=>{if(lagi||st!=='nyala')return;toast('Sebentar…');let d=null;try{d=await ambil()}catch(e){return galatA(e)}const s=d&&d.lama&&baca1(d.lama);if(!s)return toast('Nggak ada Buntel lama di akun ini.');
 lembar('Balikin '+String(s.nama).slice(0,12)+'?',null,()=>`<p><b>${esc(s.nama)}</b>, level ${s.lv}, bakal dimainkan lagi.${S_.jadi?` ${esc(S_.nama)} gantian yang disimpan, jadi nggak ada yang hilang.`:''}</p><div class="aksi"><button class="kue" data-a="akun">Nggak jadi</button><button class="kue utama" data-a="awly">Balikin</button></div>`);
 AKSI.awly=()=>{tutup.f=null;tutup();if(S_.jadi)simpan();const k=lokalS();if(k)try{localStorage.setItem(KLAMA,k.d)}catch(e){}const ni=S_.ni;if(BR&&BR.status!=='mati')BR.keluar(1);pakaiSimpanan(s);if(ni)S_.ni=ni;X.menang();masukRumah();akhir=0;kirim(2)}};
AKSI.awr=()=>{if(st==='pilih')return bukaPilih();if(st==='masuk')return masuk();akhir=0;st==='nyala'?(S_.jadi&&simpan(),kirim(2)):cek()};

// ---- tampilan
const tbG=()=>`<button class="ggl" data-a="awm"><svg viewBox="0 0 256 262" width="20" height="20" aria-hidden="true"><path fill="#4285f4" d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"/><path fill="#34a853" d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"/><path fill="#fbbc05" d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"/><path fill="#eb4335" d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"/></svg>Masuk dengan Google</button>`;
const kapan=w=>{const m=Math.floor((Date.now()-w)/60000);return m<1?'barusan':m<60?m+' menit lalu':m<1440?Math.floor(m/60)+' jam lalu':tgl1(w)};
const kabarA=a=>st==='nyala'?a.w?`Tersimpan di akun ${kapan(a.w)}.`:'Tersimpan sendiri begitu kamu mulai main.':st==='cari'?'Lagi dicocokkan…':st==='pilih'?'Ada dua simpanan yang berbeda. Pilih salah satu dulu.':st==='masuk'?'Perlu masuk lagi supaya simpanannya jalan terus.':st==='rusak'?'Simpanan di akun ini nggak kebaca, jadi nggak kami timpa. Main di perangkat ini tetap aman.':'Lagi nggak tersambung. Nanti tersimpan sendiri kalau internetnya ada.';
AKSI.akun=()=>{if(st==='hapus'&&!lagi){st='mati';cek()}lembar('Akun Google',null,()=>{const a=akun();if(!a)return`<div class="akg"><p>Masuk dengan Google biar ${S_.jadi?esc(S_.nama):'Buntelmu'} aman kalau ganti HP atau gamenya terhapus.</p>${tbG()}<p class="stk">Nggak wajib. Yang kami simpan cuma alamat email dan kemajuan gamenya, dan bisa dihapus kapan saja.</p></div>`;
 return`<div class="akg"><p><b>${esc(a.e)}</b></p><p>${kabarA(a)}</p><div class="aksi" style="padding-top:4px"><button class="kue utama" data-a="awr" ${st==='cari'||st==='rusak'?'disabled':''}>${st==='pilih'?'Pilih simpanan':st==='masuk'?'Masuk lagi':st==='luring'?'Coba lagi':'Simpan sekarang'}</button></div><div class="set" style="margin-top:14px">${st==='nyala'?'<button data-a="awl">Buntel lama di akun ini<b>Lihat</b></button>':''}<button data-a="awk">Keluar dari akun<b>Keluar akun</b></button><button data-a="awh">Hapus akun dan simpanannya<b>Hapus akun</b></button></div></div>`})};
if(siap())document.head.insertAdjacentHTML('beforeend',`<style>.ggl{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;max-width:340px;margin:12px auto 4px;min-height:52px;padding:0 18px;border-radius:26px;background:#fff;border:1.5px solid #747775;color:#1f1f1f;font:500 16px/1 Roboto,Arial,sans-serif}.akg>p{margin:4px 2px 8px;overflow-wrap:anywhere}
.plw{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:10px}.plh{display:grid;gap:4px;justify-items:start;text-align:left;padding:14px 16px;border-radius:18px;background:#f0e8fd;border:3px solid var(--talas)}.plh b{font-size:17px}.plh span{font-size:15px;line-height:1.3}.plh small{font-size:13px;color:var(--soft)}
.atau{text-align:center;color:var(--soft);font-weight:700;margin:14px 0 2px}</style>`);

async function mulai(){if(!siap())return;if(!await terima()&&akun())await cek()}
if(siap()){addEventListener('pageshow',e=>{if(e.persisted)terima()});addEventListener('online',()=>{if(st==='luring')cek()})}
return{siap,akun,mulai,kirim,tbG,cek,get st(){return st},
 // tombol Lanjut ditekan waktu masih mencocokkan: tunggu sebentar, paling lama 5 detik
 tunggu(f){if(st!=='cari')return false;const t=Date.now(),l=$('#lanjut small');if(l)l.textContent='Mencari simpanan…';const g=()=>st!=='cari'||Date.now()-t>5000?(siapJudul(),f()):setTimeout(g,150);g();return true}}})();
