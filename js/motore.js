/* Motore successorio (c.c. artt. 565-586, 536-540, 467): quote per legge, legittima, testamento, simulazione. */
// ---- motore successorio (c.c. artt. 565-586, 536-540, 467 rappresentazione)
function stirpe(p,A){if(A.has(p))return new Map([[p,O]]);const m=new Map(),ks=kids(p).map(k=>stirpe(k,A)).filter(x=>x.size);ks.forEach(x=>x.forEach((f,k)=>m.set(k,add(m.get(k)||Z,div(f,F(ks.length))))));return m}
function desc(D,A){const ks=kids(D).map(k=>stirpe(k,A)).filter(x=>x.size),m=new Map();ks.forEach(x=>x.forEach((f,k)=>m.set(k,add(m.get(k)||Z,div(f,F(ks.length))))));return{m,n:ks.length}}
function asc(D,A){const ps=pars(D);for(let d=1;d<9;d++){const L=ps.map(q=>{let x=[q];for(let i=1;i<d;i++)x=x.flatMap(pars);return x.filter(y=>A.has(y))}).filter(l=>l.length);if(L.length){const m=new Map();L.forEach(l=>l.forEach(x=>m.set(x,add(m.get(x)||Z,F(1,L.length*l.length)))));return{m,d}}}return{m:new Map(),d:0}}
function sibs(D,A){const pd=pars(D),m=new Map();S.people.forEach(s=>{if(s.id==D)return;const ps=pars(s.id);if(!ps.some(x=>pd.includes(x)))return;const full=pd.length>1&&ps.length==pd.length&&ps.every(x=>pd.includes(x));stirpe(s.id,A).forEach((f,k)=>m.set(k,add(m.get(k)||Z,mul(f,full?O:F(1,2)))))});return m}
function legal(D,A){const s=spo(D,A),{m:c,n}=desc(D,A),a=asc(D,A),b=sibs(D,A),am=(!b.size||a.d==1)?a.m:new Map(),M=new Map(),put=(m,f)=>m.size&&sc(norm(m),f).forEach((v,k)=>M.set(k,add(M.get(k)||Z,v)));
const rest=(t,minA)=>{if(am.size&&b.size){const ca=F(am.size);let x=mul(t,div(ca,add(ca,sum(b))));if(lt(x,minA))x=minA;put(am,x);put(b,sub(t,x))}else put(am.size?am:b,t)};
if(c.size){if(s){M.set(s,n>1?F(1,3):F(1,2));put(c,n>1?F(2,3):F(1,2))}else put(c,O)}
else if(s){if(!am.size&&!b.size)M.set(s,O);else{M.set(s,F(2,3));rest(F(1,3),F(1,4))}}else rest(O,F(1,2));return M}
function resv(D,A){const s=spo(D,A),{m:c,n}=desc(D,A),a=asc(D,A).m,R=new Map(),put=(m,f)=>sc(norm(m),f).forEach((v,k)=>R.set(k,add(R.get(k)||Z,v)));
if(c.size){if(s)R.set(s,F(1,4));put(c,s?(n>1?F(1,2):F(1,3)):(n>1?F(2,3):F(1,2)))}else{if(s)R.set(s,F(1,2));if(a.size)put(a,s?F(1,4):F(1,3))}return R}
function dist(D,A){const L=legal(D,A),R=resv(D,A),T=new Map();(S.wills[D]||[]).filter(x=>A.has(x.p)&&x.pct>0).forEach(x=>T.set(x.p,add(T.get(x.p)||Z,F(Math.round(x.pct*100),10000))));
let tt=sum(T);if(lt(O,tt)){T.forEach((v,k)=>T.set(k,div(v,tt)));tt=O}
const U=sub(O,tt),fin=new Map();new Set([...L.keys(),...T.keys(),...R.keys()]).forEach(k=>fin.set(k,add(T.get(k)||Z,mul(U,L.get(k)||Z))));
let def=Z,red=false;R.forEach((r,k)=>{const f=fin.get(k)||Z;if(lt(f,r))def=add(def,sub(r,f))});
if(def.n>0){red=true;const ex=new Map();let te=Z;fin.forEach((f,k)=>{const x=sub(f,R.get(k)||Z);if(x.n>0){ex.set(k,x);te=add(te,x)}});
fin.forEach((f,k)=>{const r=R.get(k)||Z;if(lt(f,r))fin.set(k,r);else if(ex.has(k))fin.set(k,sub(f,mul(def,div(ex.get(k),te))))})}
return{L,R,T,U,fin,red,disp:sub(O,sum(R))}}
function run(ev){let al=new Set(S.people.filter(p=>p.alive).map(p=>p.id)),H={},st=[],stato=0;
S.hold.forEach(h=>(H[h.p]=H[h.p]||[]).push({n:h.name,t:h.type,v:h.value*h.pct/100}));
ev.forEach(e=>{e=e.filter(x=>al.has(x));if(!e.length)return;const A=new Set([...al].filter(x=>!e.includes(x))),res=[];
e.forEach(d=>{const items=H[d]||[],tot=items.reduce((a,i)=>a+i.v,0),D=dist(d,A);
D.fin.forEach((f,h)=>{H[h]=H[h]||[];items.forEach(i=>{const x=H[h].find(y=>y.n==i.n&&y.t==i.t),v=i.v*val(f);x?x.v+=v:H[h].push({...i,v})})});
const lost=sub(O,sum(D.fin));if(lost.n>0)stato+=tot*val(lost);H[d]=[];res.push({d,tot,D,lost})});st.push({e,res});al=A});
const fin={};al.forEach(p=>fin[p]=(H[p]||[]).reduce((a,i)=>a+i.v,0));return{st,fin,stato,al}}
const perms=a=>a.length<2?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
