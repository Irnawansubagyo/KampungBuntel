# Natural Earth 1:50m (domain publik) -> bentuk ringkas untuk bola dunia
import json,math,sys
t=json.load(open('node_modules/world-atlas/countries-50m.json'));sx,sy=t['transform']['scale'];tx,ty=t['transform']['translate']
arcs=[]
for a in t['arcs']:
    x=y=0;q=[]
    for dx,dy in a:x+=dx;y+=dy;q.append((x*sx+tx,y*sy+ty))
    arcs.append(q)
G=t['objects']['countries']['geometries']
nm=lambda g:g['properties']['name']
def polys(g):return [] if g['type'] is None else [g['arcs']] if g['type']=='Polygon' else g['arcs']
pakai={}
for i,g in enumerate(G):
    for P in polys(g):
        for r in P:
            for a in r:pakai.setdefault(a if a>=0 else ~a,set()).add(i)
HALUS={'Indonesia','Malaysia','Philippines','Timor-Leste','Brunei','Singapore','Papua New Guinea'}
def un(q):# bujur dibuat menyambung
    o=[q[0]]
    for x,y in q[1:]:
        while x-o[-1][0]>180:x-=360
        while x-o[-1][0]<-180:x+=360
        o.append((x,y))
    return o
def dp(q,e):
    if len(q)<3:return q
    keep=[False]*len(q);keep[0]=keep[-1]=True;st=[(0,len(q)-1)]
    while st:
        a,b=st.pop();ax,ay=q[a];bx,by=q[b];m=0;k=-1
        for i in range(a+1,b):
            px,py=q[i];kx=math.cos(math.radians(py));dx,dy=(bx-ax)*kx,by-ay;L=dx*dx+dy*dy;ux,uy=(px-ax)*kx,py-ay;u=max(0,min(1,(ux*dx+uy*dy)/L)) if L else 0;d=math.hypot(ux-u*dx,uy-u*dy)
            if d>m:m=d;k=i
        if m>e:keep[k]=True;st+=[(a,k),(k,b)]
    return [p for p,z in zip(q,keep) if z]
S=[]
for i,a in enumerate(arcs):
    n={nm(G[j]) for j in pakai.get(i,[])};e=.07 if n&HALUS else .2
    q=un(a)
    if q[0]==q[-1] or (abs(q[0][0]-q[-1][0])<1e-9 and abs(q[0][1]-q[-1][1])<1e-9):# lingkaran penuh: belah dua supaya tidak menciut
        h=max(range(len(q)),key=lambda k:math.hypot(q[k][0]-q[0][0],q[k][1]-q[0][1]));q=dp(q[:h+1],e)[:-1]+dp(q[h:],e)
    else:q=dp(q,e)
    S.append(q)
def ring(r):
    o=[]
    for a in r:
        q=S[a] if a>=0 else S[~a][::-1]
        o+=q if not o else q[1:]
    return un(o)
def luas(q):
    a=0
    for i in range(len(q)):
        x0,y0=q[i];x1,y1=q[(i+1)%len(q)];a+=(x0*y1-x1*y0)*math.cos(math.radians((y0+y1)/2))
    return a/2
ID=json.load(open('nama.json'))
GAB={'Somaliland':'Somalia','Hong Kong':'China','N. Cyprus':'Cyprus','Siachen Glacier':'India'}# yang terlalu kecil ikut tetangganya
D={}
for g in G:
    n=nm(g);
    for P in polys(g):
        if n=='Antarctica' and len(P)>1:P=P[1:]# cincin pertamanya cuma garis di kutub
        q=ring(P[0]);lb=[ring(r) for r in P[1:]];putar=abs(q[0][0]-q[-1][0])>300
        if putar:# mengelilingi kutub: tutup lewat kutub selatan
            if q[0][0]>q[-1][0]:q=q[::-1]
            q=q+[(q[-1][0],-90),(q[0][0],-90)]
        A=abs(luas(q));cx=sum(p[0] for p in q)/len(q);cy=sum(p[1] for p in q)/len(q)
        m=n
        if n=='Russia' and 32<cx<37 and 44<cy<46.5:m='Ukraine'
        m=GAB.get(m,m)
        D.setdefault(m,[]).append((A,q,[l for l in lb if abs(luas(l))>.15]))
out={};tot=0
for n,L in D.items():
    L.sort(key=lambda a:-a[0]);mn=.012 if n=='Indonesia' else .05 if n in HALUS|{'Japan','New Zealand','Greece','Solomon Is.','Vanuatu','Fiji','Bahamas','Chile'} else .3
    K=[a for a in L if a[0]>mn] or ([L[0]] if L[0][0]>.02 else [])
    if not K:continue
    out[n]=K
hil=[n for n in D if n not in out];print('dibuang',hil)
tnm=[n for n in out if n not in ID];print('BELUM ADA NAMA',tnm)
# tetangga dari garis yang dipakai bersama
nb={n:set() for n in out}
for s in pakai.values():
    s=[GAB.get(nm(G[j]),nm(G[j])) for j in s];s=[a for a in s if a in out]
    for a in s:
        for b in s:
            if a!=b:nb[a].add(b)
# negara yang dekat walau dipisah laut juga jangan sewarna
def kot(n):
    q=out[n][0][1];return sum(p[0] for p in q)/len(q),sum(p[1] for p in q)/len(q)
for a in out:
    for b in out:
        if a<b:
            (x,y),(u,v)=kot(a),kot(b)
            if math.hypot(((x-u+180)%360-180)*math.cos(math.radians(y)),y-v)<9:nb[a].add(b);nb[b].add(a)
W={'Indonesia':0,'Antarctica':6,'Greenland':3,'Australia':1,'Russia':2,'Canada':0,'United States of America':4,'Brazil':3,'China':1,'India':4}
from collections import Counter
for n in sorted(out,key=lambda n:(-len(nb[n]),-out[n][0][0])):
    if n in W:continue
    pk={W[b] for b in nb[n] if b in W};c=Counter(W.values());k=[i for i in range(6) if i not in pk] or [min(range(6),key=lambda i:sum(W.get(b)==i for b in nb[n]))];W[n]=min(k,key=lambda i:c[i])
# sandi: 2 huruf untuk titik awal tiap angka, lalu selisih dalam 0,1 derajat
AL='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_'
def ang(v):# selisih: zigzag, 5 bit per huruf
    v=v*2 if v>=0 else -v*2-1;s=''
    while True:
        b=v&31;v>>=5
        s+=AL[b|(32 if v else 0)]
        if not v:return s
def sandi(q,sk):
    s='';px=py=0;Z=[]
    for x,y in q:
        X,Y=round(x*sk),round(y*sk)
        if Z and (X,Y)==Z[-1]:continue
        Z.append((X,Y))
    if Z[0]==Z[-1]:Z.pop()
    for X,Y in Z:s+=ang(X-px)+ang(Y-py);px,py=X,Y
    return s,len(Z)
R=[]
for n in sorted(out,key=lambda n:-out[n][0][0]):
    sk=20 if n=='Indonesia' else 10;P=[]
    for A,q,lb in out[n]:
        for r in [q]:
            s,k=sandi(r,sk)
            if k>2:P.append(s);tot+=k
    R.append([ID[n][0],ID[n][1],W[n],P,n,sk])

print('negara',len(R),'titik',tot,'huruf',sum(len(s) for r in R for s in r[3]))
isi=';\n'.join('|'.join([a if a==b else a+'='+b,str(w)+('+' if sk==20 else ''),' '.join(P)]) for a,b,w,P,n,sk in R)
assert '`' not in isi and '${' not in isi
open('/home/claude/buntel/src/6q-peta.js','w').write('''// ===================================================================
// PETA DUNIA untuk bola dunia: garis batas negara dari Natural Earth 1:50m (domain publik), disederhanakan.
// Dibuat otomatis, jangan diubah dengan tangan. Tiap baris: nama Indonesia=Inggris|warna|bentuk-bentuknya, dari yang paling luas.
// Titiknya disimpan sebagai selisih 0,1 derajat (yang warnanya diberi + pakai 0,05 derajat). Dibaca bacaPeta() di 6q-dunia.js.
// ===================================================================
const PETA_D=`'''+isi+'''`;
''')
