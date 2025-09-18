import {ACCESS, LABELS, firstAllowed} from './access.js';
import {DS, save, $, $$, el, toast, today, store} from './state.js';
import {viewTime} from './views/time.js';
import {viewAttest} from './views/attest.js';
import {viewSite} from './views/site.js';
import {viewDash} from './views/dash.js';
import {viewAdmin} from './views/admin.js';

const routes = {
  time: viewTime,
  attest: (role)=> viewAttest(role),
  site: viewSite,
  dash: viewDash,
  admin: viewAdmin
};
const allTabs = ['time','attest','site','dash','admin'];

function roleHint(){
  const list=(ACCESS[store.role]||[]).map(k=>LABELS[k]).join(', ');
  $('#roleHint').textContent = `Behörighet (${store.role}): ${list}`;
}

function renderNav(){
  const nav = $('#nav'); nav.innerHTML='';
  (ACCESS[store.role]||['time']).forEach(t=>{
    const a = el('a', {'data-tab':t, href:'#'+t}, LABELS[t]);
    if(store.tab===t) a.classList.add('active');
    nav.appendChild(a);
  });
}

function renderKPIs(){
  const hrs=DS.entries.reduce((s,e)=>s+e.hours,0);
  const pend=DS.entries.filter(e=>e.status==='Pending').length;
  const wrap = $('#kpis');
  wrap.innerHTML = `
    <div class="card"><div class="muted">Registrerade Timmar</div><b>${hrs.toFixed(1)}h</b><small class="muted">Denna vecka</small></div>
    <div class="card"><div class="muted">Väntande Attest</div><b>${pend}</b><small class="muted">Kräver godkännande</small></div>
    <div class="card"><div class="muted">Aktiva projekt</div><b>${DS.projects.length}</b><small class="muted">Pågående</small></div>`;
}

function setTab(tab){
  const allowed = new Set(ACCESS[store.role]||[]);
  const target = allowed.has(tab) ? tab : firstAllowed(store.role);
  store.tab = target;
  renderNav();
  const app = $('#app'); app.innerHTML='';
  app.appendChild(routes[target](store.role));
  renderKPIs();
}

function initRoleAndTab(){
  if (!ACCESS[store.role]) store.role = Object.keys(ACCESS)[0]; // 'Arbetare'
  const roleSel = $('#roleSel');
  roleSel.value = store.role;
  roleSel.addEventListener('change', ()=>{ store.role = roleSel.value; setTab(firstAllowed(store.role)); roleHint(); });
  renderNav();
  roleHint();
  setTab(store.tab);
}


document.addEventListener('click', (e)=>{
  const a = e.target.closest('a[data-tab]');
  if(!a) return;
  e.preventDefault();
  setTab(a.getAttribute('data-tab'));
});

initRoleAndTab();
