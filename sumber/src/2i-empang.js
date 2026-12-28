// ===================================================================
// TOKO PANCING & isinya: warung kayu di depan empang, dijaga Kang Joran
// ===================================================================
function tokoPancing(c,x,y){if(!lht(x,200))return;ukurR(c,x,y,1,c=>{jatuhB(c,0,0,210,190);tapak(c,0,2,216);
  // badan warung dari papan, atap seng
  S(c,rr(-96,-150,192,150,3),'#7fa9b5',5,c=>{for(let i=0;i<13;i++)L(c,P(`M${-96+i*16},-150V0`),'rgba(30,60,80,.24)',2.4)});F(c,rr(-96,-150,192,20),'rgba(40,24,50,.24)');
  S(c,rr(-82,-128,164,72,3),'#3c3548',4);
  // dagangan yang digantung: kail, pelampung, senar
  const K=['#e5574b','#ffc84a','#5fae4c','#3f8fd8','#e98a3a','#8a6fd6'];for(let i=0;i<7;i++){const u=-70+i*23;L(c,P(`M${u},-128v${12+i%3*6}`),'#cfc6bb',1.6);S(c,el(u,-108+i%3*6,5.5,7),K[i%6],2);F(c,el(u,-104+i%3*6,5,3),'#fff8ee')}
  // toples umpan
  for(const[u,k]of[[-62,'#8a5a3a'],[-40,'#c9563f'],[42,'#d9a544'],[64,'#6f9a5c']]){S(c,rr(u-9,-80,18,24,4),'#e2f0ee',2.6);F(c,rr(u-7,-70,14,12,2),k);S(c,rr(u-10,-85,20,6,2),'#b5533c',2)}
  S(c,rr(-102,-58,204,14,3),'#c9a468',4);S(c,rr(-92,-46,184,46,2),'#5b8794',4,c=>{for(let i=0;i<12;i++)L(c,P(`M${-90+i*17},-46v46`),'rgba(30,50,70,.26)',2)});
  // ikan kayu hiasan di meja
  S(c,P('M-46,-24C-34,-38 -4,-38 10,-24C-4,-10 -34,-10 -46,-24ZM8,-24l18,-12v24Z'),'#ffc84a',3);F(c,el(-32,-27,2.6),INK);L(c,P('M-14,-33q6,9 0,18'),'#c98a2a',2.4);
  for(const u of[-98,98])S(c,rr(u-6,-172,12,174,2),'#8a5430',3);
  S(c,P('M-124,-156L-104,-196H104L124,-156Z'),'#a7b0ba',5,c=>{for(let i=0;i<20;i++)L(c,P(`M${-122+i*13},-154l${3-i*.3},-44`),'rgba(70,74,96,.36)',2.4)});F(c,P('M-120,-156H120l3,7H-123Z'),'#6f7884');
  // joran bersandar dan ember
  for(const[a,b,k]of[[116,-190,'#b8803f'],[128,-176,'#c9563f'],[140,-198,'#3f7f7c']]){L(c,P(`M${a-10},2L${a+16},${b}`),k,4);L(c,P(`M${a+16},${b}q9,30 2,58`),'rgba(255,255,255,.7)',1.4)}
  S(c,P('M-138,-26h34l-4,28h-26Z'),'#3f8fd8',3);L(c,P('M-138,-25q17,-22 34,0'),'#d6dde8',2.4);
  papan(c,0,-190,'Toko Pancing','#fff3ea',21)})}
