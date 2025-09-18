import {DS, el} from '../state.js';

export function viewDash(){
  const wrap = el('div', {class:'card'});
  const a=DS.entries.filter(e=>e.status==='Approved').reduce((s,e)=>s+e.hours,0);
  const p=DS.entries.filter(e=>e.status==='Pending').reduce((s,e)=>s+e.hours,0);
  wrap.innerHTML = `<h3 class="title">Projekt-dashboard</h3>
    <div class="grid grid-3" style="margin-bottom:10px">
      <div><div class="muted">Godkända timmar</div><b>${a.toFixed(1)}h</b></div>
      <div><div class="muted">Väntar attest</div><b>${p.toFixed(1)}h</b></div>
      <div><div class="muted">Rader totalt</div><b>${DS.entries.length}</b></div>
    </div>
    <h4 class="title">Senaste</h4>
    <table><thead><tr><th>Datum</th><th>Projekt</th><th>Timmar</th><th>Status</th></tr></thead><tbody id="recent"></tbody></table>`;
  const tb=wrap.querySelector('#recent');
  DS.entries.slice(0,7).forEach(e=>{
    const proj=(DS.projects.find(x=>x.id===e.projectId)||{}).name||e.projectId;
    const tr=el('tr'); tr.innerHTML=`<td>${e.date}</td><td>${e.projectId} – ${proj}</td><td>${e.hours}</td><td>${e.status}</td>`;
    tb.appendChild(tr);
  });
  return wrap;
}
