const KEY='bso_roles_repo_v1';
export const $ = sel => document.querySelector(sel);
export const $$ = sel => Array.from(document.querySelectorAll(sel));
export const el = (tag, attrs={}, html='') => {
  const n=document.createElement(tag);
  Object.entries(attrs).forEach(([k,v])=> n.setAttribute(k,String(v)));
  if(html) n.innerHTML=html;
  return n;
};
export const toast = (msg)=>{ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),1200); };
export const today = ()=> new Date().toISOString().slice(0,10);

function seed(){
  const s=JSON.parse(localStorage.getItem(KEY)||'{}');
  if(s.projects) return s;
  const out={
    projects:[{id:'T100',name:'Test projekt 1'},{id:'T101',name:'Test projekt 2'}],
    activities:[
      {id:'TA11',projectId:'T100',name:'Mark'},
      {id:'TA12',projectId:'T100',name:'Grund'},
      {id:'TA21',projectId:'T101',name:'Stomme'}
    ],
    locations:[
      {id:'TL10',projectId:'T100',name:'Plan 1'},
      {id:'TL11',projectId:'T100',name:'Plan 2'},
      {id:'TL21',projectId:'T101',name:'Hus A'}
    ],
    materials:[], risks:[], entries:[]
  };
  localStorage.setItem(KEY, JSON.stringify(out));
  return out;
}
export let DS = seed();
export const save = ()=> localStorage.setItem(KEY, JSON.stringify(DS));
export const reset = ()=>{ localStorage.removeItem(KEY); DS = seed(); save(); location.reload(); };

export const store = {
  get role(){ return localStorage.getItem('bso_role') || 'Arbetare'; },
  set role(v){ localStorage.setItem('bso_role', v); },
  get tab(){ return localStorage.getItem('bso_tab') || 'time'; },
  set tab(v){ localStorage.setItem('bso_tab', v); }
};
