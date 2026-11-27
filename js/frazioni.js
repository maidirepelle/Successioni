/* Aritmetica con frazioni esatte (niente arrotondamenti: 1/3 resta 1/3). */
// ---- frazioni esatte
const g=(a,b)=>b?g(b,a%b):Math.abs(a),F=(n,d=1)=>{if(d<0){n=-n;d=-d}const k=g(n,d)||1;return{n:n/k,d:d/k}};
const add=(a,b)=>F(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>F(a.n*b.d-b.n*a.d,a.d*b.d),mul=(a,b)=>F(a.n*b.n,a.d*b.d),div=(a,b)=>F(a.n*b.d,a.d*b.n);
const Z=F(0),O=F(1),val=f=>f.n/f.d,lt=(a,b)=>a.n*b.d<b.n*a.d,sum=m=>[...m.values()].reduce(add,Z);
const fs=f=>f.d==1?''+f.n:f.n+'/'+f.d,pc=f=>+(val(f)*100).toFixed(1)+'%',cell=f=>f&&f.n?fs(f)+' <span class=mu>('+pc(f)+')</span>':'–';
const eur=v=>v.toLocaleString('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:0});
const sc=(m,f)=>new Map([...m].map(([k,v])=>[k,mul(v,f)])),norm=m=>sc(m,div(O,sum(m)));
