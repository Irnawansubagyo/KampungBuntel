// ===================================================================
// DINDING & LANTAI tambahan, plus pembagian ruangan.
// Rumah dibagi jadi beberapa ruangan (zona). Tiap ruangan boleh punya dinding dan lantai sendiri.
// S_.ex = berapa ruangan tambahan yang sudah dibangun, S_.rz = {nomor ruangan: [dinding, lantai]}
// ===================================================================
const RUA=560,MAKSX=[0,1,3,4],BATASZ=[[],[620],[800],[743,1257]];
const lebarR=(rl,ex=0)=>LBR[rl]+ex*RUA;
// batas tiap ruangan: [x awal, x akhir]
const zonaR=(rl,ex=0)=>{const B_=[0,...BATASZ[rl],LBR[rl]];for(let i=0;i<ex;i++)B_.push(LBR[rl]+(i+1)*RUA);return B_.slice(1).map((b,i)=>[B_[i],b])};
const bersihRz=(s,ada)=>{const o={};if(s&&typeof s==='object')for(let i=0;i<8;i++){const a=s[i];if(Array.isArray(a)){const d=ada(DINDING,a[0])?a[0]:'',l=ada(LANTAI,a[1])?a[1]:'';if(d||l)o[i]=[d,l]}}return o};
// potongan yang digambar: ruangan bawaan yang bahannya sama digabung, jadi rumah lama tampak persis seperti sebelumnya
function potongR(o){const ex=o.ex||0,rz=o.rz||{},n0=BATASZ[o.rl??2].length+1,A_=[];zonaR(o.rl??2,ex).forEach(([a,b],i)=>{const d=(rz[i]&&rz[i][0])||o.dinding,l=(rz[i]&&rz[i][1])||o.lantai,q=A_[A_.length-1];if(q&&i<n0&&q[2]===d&&q[3]===l)q[1]=b;else A_.push([a,b,d,l])});return A_}
{const cat=(k,k2,b='#fffaf2')=>(c,W)=>{F(c,rr(0,0,W,600),k);for(let x=0;x<W;x+=120)F(c,rr(x,0,60,430),k2);F(c,rr(0,430,W,170),b);for(let x=14;x<W;x+=110){F(c,rr(x,458,84,112,4),'rgba(120,70,90,.09)');F(c,rr(x+4,462,80,108,4),b)}S(c,rr(-8,422,W+16,16,3),b,4)};
const ubinT=(k,k2,sela,w=72,h=36)=>(c,W)=>{F(c,rr(0,0,W,600),sela);for(let y=0,j=0;y<600;y+=h,j++)for(let x=-w+(j%2)*w/2,i=0;x<W;x+=w,i++){F(c,rr(x+1.5,y+1.5,w-3,h-3,3),(i*5+j*3)%7===0?k2:k);F(c,rr(x+5,y+4,w*.5,3,1.5),'rgba(255,255,255,.55)')}};
const bunga=(c,x,y,r,k,t='#ffd66b',n=6)=>{for(let i=0;i<n;i++){const a=i*TAU/n;F(c,el(x+cos(a)*r*.62,y+sin(a)*r*.62,r*.46,r*.34,a),k)}F(c,el(x,y,r*.32),t)};
Object.assign(DINDING,{
 catkrem:{n:'Cat krem',p:90,g:cat('#f7e3c1','#f3dbb2')},
 catmint:{n:'Cat mint',p:90,g:cat('#bfe5d6','#b2ddcc')},
 catlila:{n:'Cat lila',p:90,g:cat('#dccdf3','#d2c1ee')},
 catbiru:{n:'Cat biru laut',p:110,g:cat('#8fc3dc','#83b9d4')},
 kotakpiknik:{n:'Kotak piknik',p:200,g:(c,W)=>{F(c,rr(0,0,W,600),'#fffaf2');for(let x=0;x<W;x+=60)F(c,rr(x,0,30,600),'rgba(226,87,122,.32)');for(let y=0;y<600;y+=60)F(c,rr(0,y,W,30),'rgba(226,87,122,.32)')}},
 ubinputih:{n:'Ubin putih',p:220,g:ubinT('#fbfdff','#eaf4f8','#c9dce4')},
 ubinhijau:{n:'Ubin dapur hijau',p:240,g:ubinT('#8fcfb6','#7cc2a6','#e8f4ec',60,60)},
 ubinpink:{n:'Ubin merah muda',p:240,g:ubinT('#ffc3d0','#ffb1c2','#fff3f2',60,60)},
 bata:{n:'Bata ekspos',p:260,g:(c,W)=>{F(c,rr(0,0,W,600),'#e3cdb6');for(let y=0,j=0;y<600;y+=30,j++)for(let x=-64+(j%2)*32,i=0;x<W;x+=64,i++){F(c,rr(x+2,y+2,59,25,3),['#c4694a','#b95c40','#cf7a58','#bd6446'][(i*3+j*5)%4]);F(c,rr(x+6,y+5,40,3,1.5),'rgba(255,220,190,.28)')}}},
 papanputih:{n:'Papan putih',p:260,g:(c,W)=>{for(let x=0,i=0;x<W;x+=58,i++){F(c,rr(x,0,58,600),['#fdf8ee','#f7f0e2','#fbf5e9'][i%3]);F(c,rr(x,0,2.5,600),'rgba(120,90,80,.22)');for(let k=0;k<3;k++)L(c,P(`M${x+14+k*13},${(i*97+k*170)%420+30}q4,60 0,130`),'rgba(150,120,90,.12)',2)}}},
 kembangretro:{n:'Kembang jadul',p:320,g:(c,W)=>{F(c,rr(0,0,W,600),'#f3b45a');for(let y=40,j=0;y<640;y+=96,j++)for(let x=(j%2)*60+20,i=0;x<W+60;x+=120,i++){F(c,el(x,y,46),(i+j)%2?'#e98a4a':'#f7ca7c');bunga(c,x,y,40,(i+j)%2?'#fff0cf':'#d9604a','#8a4a3a',8)}}},
 kawung:{n:'Batik kawung',p:380,g:(c,W)=>{F(c,rr(0,0,W,600),'#6b3f2a');for(let y=0;y<640;y+=76)for(let x=0;x<W+76;x+=76){for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]]){c.save();c.translate(x+a*19,y+b*19);c.rotate(a*b*PI/4);F(c,el(0,0,23,13),'#f0d9a8');F(c,el(0,0,15,6),'#c08a4a');c.restore()}F(c,pg(x,y-6,x+6,y,x,y+6,x-6,y),'#f0d9a8')}F(c,rr(0,0,W,600),'rgba(107,63,42,.12)')}},
 tropis:{n:'Hutan tropis',p:520,g:(c,W)=>{F(c,rr(0,0,W,600),'#1f5f56');for(let y=30,j=0;y<660;y+=110,j++)for(let x=(j%2)*70-10,i=0;x<W+80;x+=140,i++){c.save();c.translate(x,y);c.rotate((i*37+j*53)%60/20-1.5);if((i+j)%2){S(c,P('M0,66C-44,44 -50,-14 -24,-44L-14,-24L-10,-54C-4,-62 4,-62 10,-54L14,-24L24,-44C50,-14 44,44 0,66Z'),'#3f9a72',4);L(c,P('M0,62V-46'),'#8fd6a0',3)}else for(let k=-4;k<5;k++){c.save();c.translate(0,k*13);L(c,P('M0,0Q24,-6 46,-22M0,0Q-24,-6 -46,-22'),'#2f8a68',9);c.restore()}c.restore()}for(let i=0;i<W/190;i++)bunga(c,(i*233+90)%W,110+(i*167)%420,24,['#ff8fa8','#ffc84a','#fff3ea'][i%3],'#e2577a',5)}},
 bawahlaut:{n:'Bawah laut',p:560,g:(c,W)=>{F(c,rr(0,0,W,600),G(c,0,0,0,600,'#8fdcf0','#3f8fc4'));for(let i=0;i<W/130;i++)F(c,pg(i*130+20,-10,i*130+66,-10,i*130-40,600,i*130-130,600),'rgba(255,255,255,.1)');for(let i=0;i<W/46;i++){const x=(i*113)%W;L(c,P(`M${x},604q${14-(i%3)*14},-40 0,-${70+i%4*22}t0,-46`),['#3fa27c','#5fbf8c','#2f8f78'][i%3],10)}for(let i=0;i<W/170;i++){const x=(i*211+70)%W,y=120+(i*137)%330,k=['#ffb02e','#ff7d98','#ffe27a','#fff3ea'][i%4];c.save();c.translate(x,y);c.scale(i%2?-1:1,1);S(c,P('M-28,0Q-6,-26 24,0Q-6,26 -28,0ZM-22,0l-20,-14v28Z'),k,4);F(c,el(10,-4,3),INK);c.restore()}for(let i=0;i<W/60;i++)L(c,el((i*157)%W,40+(i*91)%480,4+i%4*2),'rgba(255,255,255,.6)',2)}},
 langitanak:{n:'Balon udara',p:480,g:(c,W)=>{F(c,rr(0,0,W,600),G(c,0,0,0,600,'#bfe6f7','#fff0dc'));for(let i=0;i<W/150;i++){const x=(i*233+40)%W,y=60+(i*127)%430;for(const[a,b,r]of[[-26,5,16],[0,-4,24],[27,5,17],[0,9,28]])F(c,el(x+a,y+b,r,r*.66),'rgba(255,255,255,.85)')}for(let i=0;i<W/230;i++){const x=(i*271+130)%W,y=130+(i*151)%300,k=['#e2577a','#ffc84a','#3f9c9a','#8a6fd6'][i%4];L(c,P(`M${x-16},${y+34}l8,30M${x+16},${y+34}l-8,30`),'#8a5f70',2);S(c,P(`M${x},${y+44}C${x-14},${y+30} ${x-44},${y+16} ${x-42},${y-14}C${x-40},${y-56} ${x+40},${y-56} ${x+42},${y-14}C${x+44},${y+16} ${x+14},${y+30} ${x},${y+44}Z`),k,6,c=>{F(c,el(x,y-4,15,60),'#fff8ee')});S(c,rr(x-10,y+62,20,16,3),'#b8763f',3)}}}
});
const petak2=(a,b)=>(c,W)=>ubin(c,W,(c,q,i,j)=>poly(c,q,(i+j)%2?a:b,0,0,1,0,1,1,0,1));
Object.assign(LANTAI,{
 ubinmandi:{n:'Ubin kamar mandi',p:160,g:(c,W)=>ubin(c,W,(c,q,i,j)=>{poly(c,q,'#cfe3ea',0,0,1,0,1,1,0,1);for(const[a,b]of[[0,0],[.5,0],[0,.5],[.5,.5]])poly(c,q,(a+b===.5)?'#eef7fa':'#ffffff',a+.02,b+.03,a+.48,b+.03,a+.48,b+.47,a+.02,b+.47)})},
 catur:{n:'Ubin catur',p:240,g:petak2('#4a3a4e','#fff8ea')},
 caturpink:{n:'Ubin permen',p:240,g:petak2('#ff9fb4','#fff6ee')},
 teraso:{n:'Teraso',p:320,g:(c,W)=>{F(c,rr(0,600,W,300),G(c,0,600,0,900,'#efe3d8','#f9f0e6'));for(let i=0;i<W/3.2;i++){const x=(i*97.3)%W,v=(i*61.7)%300,y=600+v,s=.5+v/330;F(c,pg(x,y-5*s,x+(6+i%4*2)*s,y-1*s,x+(3+i%3)*s,y+4*s,x-(5+i%5)*s,y+2*s),['#e2856b','#8fb8a8','#d9a860','#b9a3c9','#fff'][i%5])}}},
 parket:{n:'Kayu parket',p:420,g:(c,W)=>ubin(c,W,(c,q,i,j)=>{const t=(i+j)%2,n=4;for(let k=0;k<n;k++){const a=k/n,b=(k+1)/n,w=['#c98f58','#bb8049','#d49c66','#c28850'][(k+i*2+j*3&3)];t?poly(c,q,w,0,a,1,a,1,b,0,b):poly(c,q,w,a,0,b,0,b,1,a,1)}const[a,b]=q(0,0),[d,e]=q(1,0),[g,h]=q(0,1);L(c,P(`M${g},${h}L${a},${b}L${d},${e}`),'rgba(80,40,20,.3)',2)})},
 rumputan:{n:'Rumput sintetis',p:260,g:(c,W)=>{F(c,rr(0,600,W,300),G(c,0,600,0,900,'#6fb566','#8fd07e'));for(let i=0;i<W/4;i++){const x=(i*97.3)%W,v=(i*53.7)%292,s=.5+v/300;L(c,P(`M${x|0},${608+v|0}l${-4*s|0},${-11*s|0}M${x|0},${608+v|0}l${4*s|0},${-13*s|0}`),i%3?'rgba(50,120,60,.4)':'rgba(230,255,190,.6)',2.4)}}},
 karpetpenuh:{n:'Karpet lembut',p:380,g:(c,W)=>{F(c,rr(0,600,W,300),G(c,0,600,0,900,'#e9a9ba','#f7c5d0'));for(let i=0;i<W/5;i++){const x=(i*113.7)%W,v=(i*61.3)%296,s=.5+v/300;F(c,el(x,602+v,7*s,2.6*s),i%2?'rgba(255,240,240,.35)':'rgba(180,90,120,.14)')}}},
 batualam:{n:'Batu alam',p:300,g:(c,W)=>ubin(c,W,(c,q,i,j)=>{poly(c,q,'#8f8a94',0,0,1,0,1,1,0,1);const n=(i*7+j*11)%4,k=['#c3bdc4','#b5aeb9','#cfc8cc','#aaa3b0'];poly(c,q,k[(n+4)%4],.04,.08,.5+n*.05,.05,.46+n*.05,.92,.06,.94);poly(c,q,k[(n+5)%4],.55+n*.05,.06,.96,.08,.95,.5,.52+n*.05,.46);poly(c,q,k[(n+6)%4],.52+n*.05,.55,.95,.58,.96,.93,.5+n*.05,.93)})},
 peranakan:{n:'Tegel peranakan',p:460,g:(c,W)=>ubin(c,W,(c,q,i,j)=>{poly(c,q,(i+j)%2?'#fff3df':'#ffe6cc',0,0,1,0,1,1,0,1);const k=(i+j)%2?'#3f8f8a':'#d9604a';for(const[x,y,s,t]of[[.5,.5,0,-1],[.5,.5,1,0],[.5,.5,0,1],[.5,.5,-1,0]])poly(c,q,k,x,y,x+s*.2+t*.13,y+t*.2+s*.13,x+s*.42,y+t*.42,x+s*.2-t*.13,y+t*.2-s*.13);poly(c,q,'#ffc84a',.5,.42,.58,.5,.5,.58,.42,.5);for(const[x,y]of[[0,0],[1,0],[0,1],[1,1]]){const s=x?-1:1,t=y?-1:1;poly(c,q,'#e79aa8',x,y,x+s*.2,y,x+s*.1,y+t*.1,x,y+t*.2)}})}
});}
