/* Stato dell'applicazione, salvataggio nel browser e funzioni di lettura delle relazioni. */
const $=s=>document.querySelector(s),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// ---- dati
function demo(){return{n:1,seq:[],wills:{},people:[],rel:[],hold:[]}}
function load(){let d;try{const h=location.hash.match(/d=(.+)/);if(h){d=JSON.parse(decodeURIComponent(escape(atob(h[1]))));history.replaceState(null,'',location.pathname)}else d=JSON.parse(localStorage.getItem('succ2'))}catch(e){}return Object.assign({seq:[],wills:{},n:100},d||demo())}
let S=load(),CMP='',CMPR=[],CMPI=-1,EXPJ='',DIRTY=false;
document.addEventListener('click',()=>{if(DIRTY){DIRTY=false;setTimeout(render,0)}});document.addEventListener('keydown',e=>{if(e.key=='Enter'&&DIRTY){DIRTY=false;render()}});const save=()=>{try{localStorage.setItem('succ2',JSON.stringify(S))}catch(e){}},go=()=>{save();render()};
const nm=id=>(S.people.find(p=>p.id==id)||{name:'?'}).name,kids=p=>S.rel.filter(r=>r.t=='f'&&r.a==p).map(r=>r.b),pars=p=>S.rel.filter(r=>r.t=='f'&&r.b==p).map(r=>r.a);
const spo=(p,A)=>{const r=S.rel.find(r=>r.t=='s'&&(r.a==p||r.b==p)),o=r&&(r.a==p?r.b:r.a);return o&&A.has(o)?o:null};
