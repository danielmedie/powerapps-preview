import {DS, save, el} from '../state.js';

export function viewSite(){
  if(!DS.materials) DS.materials=[];
  if(!DS.risks) DS.risks=[];
  const wrap = el('div', {class:'card'});
  wrap.innerHTML = `
    <h3 class="title">Platsledning</h3>
    <div class="grid grid-2">
      <div>
        <h4 class="title">Materialbeställningar</h4>
        <div style="display:flex;gap:8px;margin-bottom:8px">
          <input id="matItem" placeholder="Artikel"/>
          <input id="matQty" type="number" min="1" value="1" style="max-width:120px"/>
          <button class="btn" id="addMat">Lägg till</button>
        </div>
        <table><thead><tr><th>Artikel</th><th>Antal</th><th>Status</th><th></th></tr></thead><tbody id="matBody"></tbody></table>
      </div>
      <div>
        <h4 class="title">Kritiska frågor & risker</h4>
        <div style="display:flex;gap:8px;margin-bottom:8px">
          <input id="riskTitle" placeholder="Rubrik"/>
          <button class="btn" id="addRisk">Lägg till</button>
        </div>
        <table><thead><tr><th>Rubrik</th><th>Status</th><th></th></tr></thead><tbody id="riskBody"></tbody></table>
      </div>
    </div>`;

  const render = ()=>{
    const mb=wrap.querySelector('#matBody'); const rb=wrap.querySelector('#riskBody');
    mb.innerHTML=''; rb.innerHTML='';
    DS.materials.forEach((m,i)=>{
      const tr=el('tr'); tr.innerHTML=`<td>${m.item}</td><td>${m.qty}</td><td>${m.status||'Öppen'}</td><td><button class="btn" data-i="${i}">Ta bort</button></td>`;
      tr.querySelector('button').addEventListener('click', ()=>{ DS.materials.splice(i,1); save(); render(); });
      mb.appendChild(tr);
    });
    DS.risks.forEach((r,i)=>{
      const tr=el('tr'); tr.innerHTML=`<td>${r.title}</td><td>${r.status||'Öppen'}</td><td><button class="btn" data-i="${i}">Ta bort</button></td>`;
      tr.querySelector('button').addEventListener('click', ()=>{ DS.risks.splice(i,1); save(); render(); });
      rb.appendChild(tr);
    });
  };
  wrap.querySelector('#addMat').addEventListener('click', ()=>{
    const it=wrap.querySelector('#matItem').value.trim(); const q=parseFloat(wrap.querySelector('#matQty').value||'1'); if(!it) return;
    DS.materials.push({item:it,qty:q,status:'Öppen'}); save(); render();
  });
  wrap.querySelector('#addRisk').addEventListener('click', ()=>{
    const t=wrap.querySelector('#riskTitle').value.trim(); if(!t) return; DS.risks.push({title:t,status:'Öppen'}); save(); render();
  });
  render();
  return wrap;
}
