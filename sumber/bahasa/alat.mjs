// Alat dua bahasa. Sumber game tetap bahasa Indonesia dan tidak diubah.
//   node pasang.mjs           -> dipakai rakit.py untuk membuat halaman Inggris
import {createRequire} from 'module';
const acorn=createRequire(import.meta.url)('./acorn.cjs');
export const huruf=/[A-Za-zÀ-ÿ]/;
// potong tulisan ber-tag jadi bagian teks; isi: [{t:teks,a:awal,z:akhir}]
export function bagian(s){
  if(!/<\/?[a-z\uE000]/i.test(s))return[{a:0,z:s.length}];
  const o=[];let i=0,a=0;
  while(i<s.length){
    if(s[i]==='<'&&/[a-z/!\uE000]/i.test(s[i+1]||'')){if(i>a)o.push({a,z:i});let q=null,j=i+1;for(;j<s.length;j++){if(q){if(s[j]===q)q=null}else if((s[j]==='"'||s[j]==="'")&&s[j-1]==='=')q=s[j];else if(s[j]==='>')break}
      const tag=s.slice(i,j+1),r=/\b(aria-label|title|placeholder|alt)="([^"]*)"/g;let m;while(m=r.exec(tag)){const b=i+m.index+m[1].length+2;if(m[2])o.push({a:b,z:b+m[2].length,at:1})}
      i=j+1;if(/^<style/i.test(tag)){const e=s.indexOf('</style>',i);i=e<0?s.length:e}
      a=i}
    else i++}
  if(a<s.length)o.push({a,z:s.length});return o}
const PH=i=>'\uE000'+String.fromCharCode(0xE100+i);// penanda isian
export const tampil=s=>s.replace(/\uE000(.)/g,(_,c)=>'{'+(c.charCodeAt(0)-0xE100)+'}');
// kunjungi semua tulisan di sebuah berkas JS
export function tulisan(kode,cb){
  const ast=acorn.parse(kode,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true,allowAwaitOutsideFunction:true});
  const isStr=n=>n.type==='Literal'&&typeof n.value==='string'||n.type==='TemplateLiteral';
  const rata=n=>n.type==='BinaryExpression'&&n.operator==='+'?[...rata(n.left),...rata(n.right)]:[n];
  const jalan=(n,ind,kunci)=>{
    if(!n||typeof n!=='object')return;if(Array.isArray(n)){n.forEach(x=>jalan(x,ind,kunci));return}if(!n.type)return;
    if(n.type==='TaggedTemplateExpression'){jalan(n.quasi.expressions,n,kunci);return}
    let B=null;
    if(n.type==='BinaryExpression'&&n.operator==='+'){
      // a+b+'x'+c : bagian depan yang bukan tulisan digabung jadi satu isian
      const urai=x=>x.type==='BinaryExpression'&&x.operator==='+'&&ada(x.left)?[...urai(x.left),x.right]:x.type==='BinaryExpression'&&x.operator==='+'&&isStr(x.right)?[x.left,x.right]:[x];
      const ada=x=>isStr(x)||x.type==='BinaryExpression'&&x.operator==='+'&&(ada(x.left)||isStr(x.right));
      if(ada(n))B=urai(n)}
    else if(isStr(n))B=[n];
    if(B){let s='',X=[];const pos=[];// pos: asal tiap potong
      for(const p of B){if(p.type==='Literal'&&typeof p.value==='string')s+=p.value;
        else if(p.type==='TemplateLiteral')p.quasis.forEach((q,i)=>{s+=q.value.cooked;if(i<p.expressions.length){s+=PH(X.length);X.push(p.expressions[i])}});
        else{s+=PH(X.length);X.push(p)}}
      cb({n,s,X,ind,kunci,B});
      X.forEach(x=>jalan(x,n,kunci));return}
    if(n.type==='Property'){if(n.computed)jalan(n.key,n);jalan(n.value,n,n.key.name||n.key.value);return}
    if(n.type==='ImportExpression')return;
    for(const k in n){if(k==='type'||k==='start'||k==='end'||k==='key'&&!n.computed)continue;const v=n[k];if(v&&typeof v==='object')jalan(v,n,kunci)}};
  jalan(ast,null,'');}
// kira-kira ini tulisan untuk pemain, bukan kode, warna, atau garis gambar?
export function layak(v){const w=v.replace(/\{\d+\}/g,'');
  if(/^#[0-9a-f]{3,8}$/i.test(v)||/^[MmQqCcLlHhVvZzAaTtSs\d\-., ]*$/.test(w)&&!/[a-z]{4}/.test(w)||/^M\{?\d/.test(v)||/^M-?\d/.test(v))return false;
  if(/^[a-z0-9_]+(:[a-z0-9_{}]+)?$/.test(v)||!v.includes(' ')&&/^[a-z~!][A-Za-z0-9_\-|:/{}]*$/.test(v))return false;
  if(/\dpx|sans-serif|rgba|var\(|^data-|prefers-|pointer:|display-mode|^(scale|translate|rotate|url|cubic-bezier|hsl)\(|^style=|^stun:/.test(v)||/^[#.\[]\S/.test(v)&&!/^\.\.\./.test(v)||/\[(data-|aria)/.test(v)||/^[a-z]+=/.test(v))return false;
  return/[A-Z]| |[…?!.]/.test(v)}
