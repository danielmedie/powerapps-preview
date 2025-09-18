import {DS, save, $, el, toast} from '../state.js';

const canApproveRole = (role)=> ['Lagbas','Platsledare','Projektledare','Admin'].includes(role);

export function viewAttest(role){
  const wrap = el('div', {class:'card'});
  wrap.innerHTML = `
    <h3 class="title">Attest</h3>
    <div class="muted" id="hint"></div>
    <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0">
      <label>Projekt
        <select id="fProj"><option value="">(alla)</option></select>
      </label>
      <label>Status
        <select id="fStatus">
          <option value="Pending">Väntar</option>
          <option value="All">Alla</option>
        </select>
      </label>
      <button class="btn btn-ok" id="okAll">Godkänn alla synliga</button>
      <button class="btn" id="seed">Skapa 3 test-rader</button>
      <span class="muted" id="count"></span>
    </div>
    <table><thead><tr><th>Datum</th><th>Projekt</th><th>Aktivitet</th><th>Timmar</th><th>Notering</th><th>Status</th><th>Åtgärd</th></tr></thead><tbody id="rows"></tbody></table>`;

  const projSel = wrap.querySelector('#fProj');
  DS.projects.forEach(p=> projSel.appendChild(new Option(`${p.id} – ${p.name}`, p.id)));

  const render = ()=>{
    const want = wrap.querySelector('#fStatus').value || 'Pending';
    const proj = wrap.querySelector('#fProj').value || '';
    const rows = DS.entries.filter(x => (want==='All'||x.status===want) && (!proj||x.projectId===proj));
    wrap.querySelector('#count').textContent = rows.length + ' rader';
    wrap.querySelector('#hint').textContent = canApproveRole(role) ? 'Du kan godkänna rader.' : 'Endast visning.';
    const tb = wrap.querySelector('#rows'); tb.innerHTML='';
    rows.forEach(e=>{
      const tr = el('tr');
      const projName=(DS.projects.find(p=>p.id===e.projectId)||{}).name||e.projectId;
      const actName=(DS.activities.find(a=>a.id===e.activityId)||{}).name||e.activityId;
      const pill = e.status==='Approved'?'approved':(e.status==='Rejected'?'rejected':'pending');
      tr.innerHTML = `<td>${e.date}</td><td>${e.projectId} – ${projName}</td><td>${e.activityId} – ${actName}</td><td>${e.hours}</td><td>${e.note||''}</td><td><span class="pill ${pill}">${e.status}</span></td><td></td>`;
      const td = tr.lastElementChild;
      if(canApproveRole(role) && e.status==='Pending'){
        const ok = el('button', {class:'btn btn-ok'}, 'Godkänn');
        ok.addEventListener('click', ()=>{ e.status='Approved'; save(); render(); toast('Godkänd'); });
        const no = el('button', {class:'btn btn-bad'}, 'Avvisa');
        no.style.marginLeft='6px';
        no.addEventListener('click', ()=>{ e.status='Rejected'; save(); render(); toast('Avvisad'); });
        td.append(ok,no);
      }else{
        td.textContent='-';
      }
      tb.appendChild(tr);
    });
  };

  wrap.querySelector('#okAll').addEventListener('click', ()=>{
    if(!canApproveRole(role)) return;
    const want = wrap.querySelector('#fStatus').value;
    const proj = wrap.querySelector('#fProj').value;
    let n=0;
    DS.entries.forEach(e=>{
      if((want==='All'||e.status===want) && (!proj||e.projectId===proj) && e.status==='Pending'){ e.status='Approved'; n++; }
    });
    save(); render(); toast('Godkände '+n+' rader');
  });
  wrap.querySelector('#seed').addEventListener('click', ()=>{
    const pid = wrap.querySelector('#fProj').value || (DS.projects[0]&&DS.projects[0].id) || 'T100';
    const aid = (DS.activities.find(a=>a.projectId===pid)||DS.activities[0]||{id:'TA11'}).id;
    for(let i=0;i<3;i++){ DS.entries.unshift({id:'R'+Math.random().toString(36).slice(2,8), date:new Date().toISOString().slice(0,10), hours:7+i*0.5, projectId:pid, activityId:aid, locationId:'', note:'Seed '+(i+1), status:'Pending'}); }
    save(); render(); toast('Skapade 3 rader');
  });
  wrap.querySelector('#fProj').addEventListener('change', render);
  wrap.querySelector('#fStatus').addEventListener('change', render);

  render();
  return wrap;
}
