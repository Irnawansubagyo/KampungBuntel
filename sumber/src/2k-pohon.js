// ===================================================================
// POHON KAMPUNG: beringin tua dan pepaya, digambar dari bentuk aslinya
// ===================================================================
// tepi daun bergelombang: tiap gelombang satu rumpun kecil, bukan lingkaran
const gelomb=(x,y,a,b,n,sd,g=1.3)=>{const T_=[];for(let i=0;i<n;i++){const t=i/n*TAU-1.2+(acakT(sd,i)-.5)*.3,r=.84+acakT(sd,i+20)*.26;T_.push([x+cos(t)*a*r,y+sin(t)*b*r])}let d=`M${T_[0][0]|0},${T_[0][1]|0}`;for(let i=0;i<n;i++){const p=T_[i],q=T_[(i+1)%n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],k=g+acakT(sd,i+40)*.2;d+=`Q${x+(m[0]-x)*k|0},${y+(m[1]-y)*k|0} ${q[0]|0},${q[1]|0}`}return P(d+'Z')};
// satu gumpalan tajuk: bayangan di bawah, terang dari kiri atas, daun lepas di tepinya
const gumpal=(c,x,y,a,b,k,sd,n=11)=>{const D=gelomb(x,y,a,b,n,sd);c.save();c.translate(2,b*.16|0);F(c,D,dk(k,.4));c.restore();F(c,D,dk(k,.14));c.save();c.clip(D);F(c,gelomb(x-a*.1|0,y-b*.2|0,a*.86|0,b*.74|0,n-2,sd+3),k);F(c,gelomb(x-a*.22|0,y-b*.4|0,a*.58|0,b*.46|0,n-3,sd+6),lt(k,.14));F(c,gelomb(x-a*.3|0,y-b*.56|0,a*.3|0,b*.22|0,7,sd+9),lt(k,.28));c.restore();
 for(let i=0;i<16;i++){const u=acakT(sd,i+60),v=acakT(sd,i+80),t=u*TAU,r=Math.sqrt(v)*.92,px=x+cos(t)*a*r|0,py=y+sin(t)*b*r|0,at=py<y-b*.1;F(c,el(px,py,6.4,3,(u-.5)*2.4),at?lt(k,.3):dk(k,.3))}
 for(let i=0;i<9;i++){const t=PI+.25+i/8*(PI-.5)+(acakT(sd,i+90)-.5)*.2;F(c,el(x+cos(t)*a*1.04|0,y+sin(t)*b*1.05|0,6,3,t+PI/2+.5),i%2?lt(k,.1):k)}};
const akarG=(c,x0,y0,x1,y1,w,k)=>{const d=P(`M${x0|0},${y0|0}C${x0+(x1-x0)*.2-4|0},${y0+(y1-y0)*.35|0} ${x1+5|0},${y0+(y1-y0)*.66|0} ${x1|0},${y1|0}`);L(c,d,dk(k,.34),w+3);L(c,d,k,w)};
function beringin(c,x,y){if(!lht(x,330))return;jatuhB(c,x,y,340,300,.2);tapak(c,x,y,330,.26);c.save();c.translate(x,y);
 // tajuk belakang
 for(const[a,b,r,q,i]of[[-150,-196,86,50,1],[150,-198,88,52,2],[-62,-262,96,58,3],[78,-268,98,58,4],[0,-196,120,50,5]])gumpal(c,a,b,r,q,'#3f7a48',i*11);
 // dahan yang kelihatan di sela daun
 for(const[d,w]of[['M-20,-120C-60,-160 -110,-160 -158,-186',20],['M22,-122C60,-160 112,-160 156,-188',20],['M-6,-130C-20,-180 -50,-210 -60,-250',17],['M10,-130C24,-184 56,-212 72,-252',17]]){L(c,P(d),'#4f3526',w+5);L(c,P(d),'#86644a',w)}
 // akar gantung tipis di belakang batang
 for(let i=0;i<16;i++){const u=-176+i*23.5,h=58+acakT(31,i)*80;if(abs(u)>58)akarG(c,u,-164,u+(acakT(32,i)-.5)*12,-164+h,2.4,i%2?'#8a6c50':'#a3845f')}
 // akar tunjang yang sudah jadi tiang
 for(const[u,v,w]of[[-128,-122,11],[122,-126,12],[-88,-96,8],[92,-92,8]]){akarG(c,u,-168,v,-2,w,'#8d6c50');L(c,P(`M${v-w},2q${w},-12 ${w*2},0`),'#6b4c38',5)}
 // batang: beberapa pokok yang saling melilit
 S(c,P('M-104,6C-78,-6 -66,-18 -58,-50C-50,-90 -58,-116 -78,-150H84C62,-116 54,-88 60,-50C66,-18 82,-6 108,6C84,2 70,4 58,10C46,0 34,2 26,11C14,0 4,2 -6,11C-18,0 -30,2 -38,10C-52,2 -76,2 -104,6Z'),'#7d5c43',7);
 for(const[d,w,k]of[['M-62,2C-40,-30 -46,-76 -34,-104S-46,-140 -56,-156',25,'#8f6d50'],['M66,2C44,-28 52,-70 36,-104S46,-138 58,-156',25,'#86644a'],['M-26,6C-14,-34 -28,-70 -8,-106S-20,-140 -14,-160',27,'#a07d5d'],['M30,6C22,-32 30,-72 10,-108S24,-140 20,-160',25,'#967354'],['M2,8C-6,-30 10,-66 0,-100S4,-130 4,-156',20,'#ad8a68']]){L(c,P(d),'#553a2a',w+5);L(c,P(d),k,w);c.save();c.translate(-w*.2|0,0);L(c,P(d),lt(k,.18),w*.24);c.restore()}
 for(const d of['M-44,-14C-36,-50 -42,-80 -28,-108','M16,-10C10,-44 18,-70 6,-98','M46,-12C38,-44 46,-74 34,-96'])L(c,P(d),'rgba(60,36,28,.4)',3);
 S(c,el(-8,-62,9,13),'#4a3024',3);F(c,el(-8,-58,6,8),'#2f1c18');// lubang burung hantu
 for(const u of[-3.4,3.4]){F(c,el(-8+u,-63,2.7),'#ffe08a');F(c,el(-8+u,-63,1.2),INK)}
 for(const[a,b,r]of[[-72,-4,11],[-20,4,8],[74,-3,12],[40,5,8]])F(c,el(a,b,r,4),'#6f9a4f');// lumut di akar
 // tajuk depan, lebih terang
 for(const[a,b,r,q,i,k]of[[-178,-184,64,42,21,'#4a8a4e'],[180,-186,64,42,22,'#4a8a4e'],[-112,-226,84,54,23,'#549653'],[118,-228,84,54,24,'#549653'],[0,-300,98,56,25,'#62a558'],[-52,-240,74,46,26,'#5b9e56'],[62,-242,74,46,27,'#5b9e56'],[2,-192,66,30,28,'#4f8f50']])gumpal(c,a,b,r,q,k,i*7);
 // akar gantung di depan
 for(let i=0;i<13;i++){const u=-168+i*28,h=34+acakT(41,i)*66;if(abs(u)>34)akarG(c,u,-158-abs(u)*.04,u+(acakT(42,i)-.5)*10,-158+h,2.8,i%2?'#a3845f':'#8a6c50')}
 // ayunan ban, kesukaan anak kampung
 for(const u of[-6,6])L(c,P(`M${148+u*.4|0},-176L${148+u|0},-62`),'#d9c39a',2.6);L(c,el(148,-42,17,20),'#2f2733',11);L(c,el(148,-42,17,20),'#5a4f60',5);
 // bangku semen melingkar
 for(const s of[-1,1])S(c,rr(s*84-9,-20,18,24,2),'#a89d95',3);S(c,rr(-108,-30,216,14,6),'#cfc6bb',4);F(c,rr(-102,-28,204,4,2),'rgba(255,255,255,.45)');for(const[a,b]of[[-70,-33],[-52,-34],[38,-33]])F(c,el(a,b,5,2.4,.4),'#7fae4c');
 c.restore();for(const u of[-120,-96,104,126])liar(c,x+u,y+5,.9)}
// daun pepaya: tujuh jari, tiap jari bergerigi
const DPP=(()=>{const J=[[-2.35,.62],[-1.62,.84],[-.8,.96],[0,1],[.8,.96],[1.62,.84],[2.35,.62]],R0=40,t=(a,r,s)=>[Math.sin(a)*r*R0-Math.cos(a)*-0*R0+Math.cos(a)*s*R0,-Math.cos(a)*r*R0+Math.sin(a)*s*R0];let q=[[0,9]];J.forEach(([a,l],i)=>{for(const[r,s]of[[.46,-.16],[.66,-.24],[.64,-.33],[.83,-.17],[.84,-.23],[1.04,0],[.84,.23],[.83,.17],[.64,.33],[.66,.24],[.46,.16]])q.push(t(a,r*l,s*l))});return{d:'M'+q.map(p=>p.map(v=>v.toFixed(0)).join()).join('L')+'Z',v:J.map(([a,l])=>'M0,2L'+t(a,l*.86,0).map(v=>v.toFixed(0)).join()).join('')}})();
function pepaya(c,x,y,s=1){if(!lht(x,130*s))return;jatuhT(c,x,y,16*s,220*s,60*s,.14);tapak(c,x,y,44*s);c.save();c.translate(x,y);c.scale(s,s);
 const daun=(a,r,z,k,pt)=>{const u=cos(a)*r|0,v=-186+sin(a)*r|0,ly=v+(pt||0);const d=P(`M0,-184Q${u*.46|0},${v-14|0} ${u},${ly}`);L(c,d,dk('#a9c06a',.3),5);L(c,d,k==='#d9b84a'?'#d9c06a':'#b9cc7a',2.8);c.save();c.translate(u,ly);c.rotate(clamp((a+PI/2)*.8,-1.7,1.7));c.scale(z,z*.8);S(c,P(DPP.d),k,3);L(c,P(DPP.v),lt(k,.34),1.8);F(c,el(0,1,3),lt(k,.4));c.restore()};
 // daun belakang
 daun(-2.05,66,.96,'#3f7a42');daun(-1.08,68,.96,'#3f7a42');daun(-1.57,74,1,'#47864a');
 // batang lurus, bekas tangkai daun berbentuk ketupat
 S(c,P('M-14,4Q-10,-60 -9,-120Q-8,-160 -7,-188H8Q9,-160 10,-120Q11,-60 15,4Q0,-3 -14,4Z'),'#b3a884',5);for(let i=0;i<12;i++){const v=-14-i*13.4;for(const u of i%2?[-5,5]:[0])F(c,P(`M${u},${v-4|0}l4,4l-4,4l-4,-4Z`),'#857b5c')}F(c,P('M-9,-6Q-6,-90 -5,-184h3Q-3,-90 -4,-6Z'),'rgba(255,255,240,.28)');
 // daun samping
 daun(-2.86,64,.94,'#4c8f4a',16);daun(-.28,64,.94,'#4c8f4a',16);
 // buah bergerombol: yang bawah paling tua
 const bh=(a,b,z,k)=>{c.save();c.translate(a,b);c.scale(z,z);S(c,P('M0,-17C9,-16 12,-2 9,9C7,17 3,20 0,22C-3,20 -7,17 -9,9C-12,-2 -9,-16 0,-17Z'),k,4);F(c,el(-4,-3,2,6,.15),'rgba(255,255,255,.38)');c.restore()};
 for(const[a,b,z,k]of[[-6,-172,.5,'#8fbf5a'],[8,-170,.5,'#8fbf5a'],[-14,-158,.72,'#7fb04c'],[15,-156,.74,'#7fb04c'],[1,-160,.7,'#8cbc56'],[-17,-134,.95,'#8db24a'],[18,-132,.95,'#c9b64a'],[-1,-138,.98,'#7fa84a'],[-11,-112,1.05,'#e8a53a'],[11,-110,1.05,'#a9b84e']])bh(a,b,z,k);
 for(const[a,b]of[[-11,-182],[12,-180]])F(c,bintang5(5,a,b),'#fff6dc');
 // daun depan, satu sudah menguning dan melorot
 daun(-2.42,60,1.02,'#5fa556',4);daun(-.72,60,1.02,'#5fa556',4);daun(3,44,.62,'#d9b84a',44);
 c.restore();liar(c,x-20*s,y+4,.8*s);liar(c,x+22*s,y+4,.7*s)}
// tanah gundul di kaki pohon, supaya batangnya kelihatan tertanam
const tanahK=(c,x,y,w,h)=>{F(c,gelomb(x,y,w/2,h/2,12,x|0,1.12),'#a98a5c');F(c,gelomb(x-w*.08|0,y-1,w*.34|0,h*.28|0,10,(x|0)+3,1.12),'#bd9d6d');for(let i=0;i<8;i++)F(c,el(x+(acakT(x,i)-.5)*w*.8|0,y+(acakT(x,i+9)-.5)*h*.6|0,3,1.8),'#8f7248')};
