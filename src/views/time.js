import {DS, save, today, $, el, toast} from '../state.js';

function fillProjects(sel){
  sel.innerHTML=''; DS.projects.forEach(p=> sel.appendChild(new Option(`${p.id} – ${p.name}`, p.id)));
}
function fillActivities(sel, projectId){
  sel.innerHTML=''; DS.activities.filter(a=>a.projectId===projectId).forEach(a=> sel.appendChild(new Option(`${a.id} – ${a.name}`, a.id)));
}
function fillLocations(sel, projectId){
  sel.innerHTML=''; sel.appendChild(new Option('(valfritt)',''));
  DS.locations.filter(l=>l.projectId===projectId).forEach(l=> sel.appendChild(new Option(l.name, l.id)));
}

function collect(form){
  const data=new FormData(form);
  const hours=parseFloat(data.get('hours')||'0');
  const date=data.get('date')||today();
  const projectId=data.get('projectId');
  const activityId=data.get('activityId');
  const locationId=data.get('locationId')||'';
  const note=data.get('note')||'';
  if(!projectId||!activityId){ toast('Välj projekt/aktivitet'); return null; }
  return { id:'R'+Math.random().toString(36).slice(2,8), date, hours, projectId, activityId, locationId, note };
}

export function viewTime(){
  const frm = el('form', {class:'card grid grid-2'});
  frm.innerHTML = `
    <h3 class="title" style="grid-column:1/-1">Ny Tidsrapport</h3>
    <label>Datum <input name="date" type="date" /></label>
    <label>Timmar <input name="hours" type="number" value="8" min="0" step="0.5"/></label>
    <label style="grid-column:1/-1">Projekt <select name="projectId"></select></label>
    <label>Aktivitet <select name="activityId"></select></label>
    <label>Läge (valfritt) <select name="locationId"></select></label>
    <label style="grid-column:1/-1">Notering <textarea name="note" rows="3" placeholder="Beskriv utfört arbete..."></textarea></label>
    <div style="grid-column:1/-1;display:flex;gap:10px;flex-wrap:wrap">
      <button type="button" class="btn" id="draft">💾 Spara utkast</button>
      <button type="button" class="btn btn-primary" id="submit">✈️ Skicka för attest</button>
      <button type="button" class="btn" id="seed">🧪 Skapa demo-data</button>
    </div>`;
  const proj=frm.querySelector('[name=projectId]');
  const act =frm.querySelector('[name=activityId]');
  const loc =frm.querySelector('[name=locationId]');
  fillProjects(proj); fillActivities(act, proj.value); fillLocations(loc, proj.value);
  frm.querySelector('[name=date]').value = today();
  proj.addEventListener('change', ()=>{ fillActivities(act, proj.value); fillLocations(loc, proj.value); });
  frm.querySelector('#seed').addEventListener('click', ()=>{ fillProjects(proj); fillActivities(act, proj.value); fillLocations(loc, proj.value); toast('Demo-data klar'); });
  frm.querySelector('#draft').addEventListener('click', ()=>{ const e=collect(frm); if(!e) return; e.status='Draft'; DS.entries.unshift(e); save(); toast('Utkast sparat'); });
  frm.querySelector('#submit').addEventListener('click', ()=>{ const e=collect(frm); if(!e) return; e.status='Pending'; DS.entries.unshift(e); save(); toast('Skickat för attest'); });
  return frm;
}
