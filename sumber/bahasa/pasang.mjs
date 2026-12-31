// Ganti tulisan Indonesia di sumber dengan terjemahannya. Masukan (stdin): {html, skrip:[[nama,kode]]}. Keluaran: sama, sudah diterjemahkan.
import fs from 'fs';import {tulisan,bagian,tampil,huruf,layak} from './alat.mjs';
const D=new URL('./',import.meta.url).pathname,KM=JSON.parse(fs.readFileSync(D+'en.json','utf8')),KH=JSON.parse(fs.readFileSync(D+'khusus.json','utf8'));
const IN=JSON.parse(fs.readFileSync(0,'utf8')),kurang=new Map(),pakai=new Set();
const sama=new Set(KM.__sama||[]);delete KM.__sama;
const PHr=/\uE000(.)/g,esc=s=>s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
// nama game di logo tidak diterjemahkan
const TETAP={'7-mulai.js':['Kampung']};
function cari(t,f,ln){const v=tampil(t);if((TETAP[f]||[]).includes(v))return null;if(Object.prototype.hasOwnProperty.call(KM,v)){pakai.add(v);return KM[v]}if(!sama.has(v)&&!kurang.has(v)&&!['7a-coba.js','6q-peta.js'].includes(f)&&layak(v))kurang.set(v,f+':'+ln);return null}
function js(f,kode){
  for(const[g,a,b]of KH)if(g===f){const n=kode.split(a).length-1;if(!n){console.error('KHUSUS tidak ketemu',f,a);process.exitCode=1}kode=kode.split(a).join(b)}
  const G=[];tulisan(kode,o=>G.push(o));G.sort((a,b)=>a.n.start-b.n.start||b.n.end-a.n.end);
  const terap=(a,z,kec)=>{let o='',i=a;for(const g of G){if(g.n.start<i||g.n.end>z||g===kec)continue;o+=kode.slice(i,g.n.start)+satu(g);i=g.n.end}return o+kode.slice(i,z)};
  const satu=g=>{const s=g.s;let kel='',ada=0,i=0;
    // [teks,terjemahan?]
    const P=[];for(const b of bagian(s)){const t=s.slice(b.a,b.z),c=t.trim();if(!c||!huruf.test(c.replace(PHr,'')))continue;const e=cari(c,f,kode.slice(0,g.n.start).split('\n').length);if(e===null)continue;const w=b.a+t.indexOf(c);P.push([w,w+c.length,b.at?e.replace(/"/g,'&quot;'):e]);ada=1}
    if(!ada)return dalam(g);
    const isi=n=>'${'+terap(g.X[n].start,g.X[n].end,g)+'}',mentah=t=>t.split(/(\uE000.)/).map(q=>q[0]==='\uE000'?isi(q.charCodeAt(1)-0xE100):esc(q)).join('');
    for(const[a,z,e]of P){kel+=mentah(s.slice(i,a))+e.split(/(\{\d+(?:\|[^{}|]*\|[^{}|]*)?\})/).map(q=>{const m=/^\{(\d+)(?:\|([^{}|]*)\|([^{}|]*))?\}$/.exec(q);if(!m)return esc(q);if(m[2]===undefined)return isi(+m[1]);const x=terap(g.X[m[1]].start,g.X[m[1]].end,g);return'${('+x+')==1?'+JSON.stringify(m[2])+':'+JSON.stringify(m[3])+'}'}).join('');i=z}
    kel+=mentah(s.slice(i));
    if(!kel.includes('${')){const v=(0,eval)('`'+kel+'`');return JSON.stringify(v).replace(/<\/script/g,'<\\/script')}
    return'`'+kel+'`'};
  // tulisannya sendiri tetap, tapi isian di dalamnya bisa berisi tulisan lain
  const dalam=g=>{let o='',i=g.n.start;for(const x of g.X.slice().sort((a,b)=>a.start-b.start)){if(x.start<i)continue;o+=kode.slice(i,x.start)+terap(x.start,x.end,g);i=x.end}return o+kode.slice(i,g.n.end)};
  return terap(0,kode.length,null)}
function html(h){for(const[g,a,b]of KH)if(g==='1-page.html'){if(!h.includes(a)){console.error('KHUSUS tidak ketemu',a);process.exitCode=1}h=h.split(a).join(b)}let o='',i=0;for(const b of bagian(h)){const t=h.slice(b.a,b.z),c=t.trim();if(!c||!huruf.test(c))continue;const e=cari(c,'1-page.html',0);if(e===null)continue;const w=b.a+t.indexOf(c);o+=h.slice(i,w)+(b.at?e.replace(/"/g,'&quot;'):e);i=w+c.length}return o+h.slice(i)}
const out={html:html(IN.html),skrip:IN.skrip.map(([f,k])=>[f,f?js(f,k):k])};
fs.writeFileSync(1,JSON.stringify(out));
fs.mkdirSync(D+'hasil',{recursive:true});fs.writeFileSync(D+'hasil/kurang.json',JSON.stringify([...kurang],null,0));fs.writeFileSync(D+'hasil/sisa.json',JSON.stringify(Object.keys(KM).filter(k=>!pakai.has(k)),null,0));
