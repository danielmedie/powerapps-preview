import {DS, save, reset, el} from '../state.js';

export function viewAdmin(){
  const wrap = el('div', {class:'card'});
  const exportCSV = ()=>{
    const rows=[['Datum','Projekt','Aktivitet','Timmar','Status','Notering']]
      .concat(DS.entries.map(e=>[e.date,e.projectId,e.activityId,String(e.hours),e.status||'',(e.note||'').replace(/\n/g,' ')]));
    const csv=rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(',')).join('\n');
    const a=document.createElement('a'); a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv); a.download='bso-export.csv'; a.click();
  };
  wrap.innerHTML = `<h3 class="title">Admin</h3>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" id="exp">Exportera CSV</button>
      <button class="btn btn-bad" id="reset">Rensa demo-data</button>
      <button class="btn" id="dump">Visa entries i konsolen</button>
    </div>`;
  wrap.querySelector('#exp').addEventListener('click', exportCSV);
  wrap.querySelector('#reset').addEventListener('click', reset);
  wrap.querySelector('#dump').addEventListener('click', ()=> console.table(DS.entries));
  return wrap;
}
