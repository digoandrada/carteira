/* =====================================================================
   Mi Casa · Huchas de Isac e Alice (tarefas semanais com prémio)
   Dados sincronizados (família): hucha (config), huchasem (semanas),
   huchamar (uma marca = um documento), huchapag (pagamentos).
   Depende de index.html (S, save, render, openSheet, closeSheet, toast, esc,
   fmt, r2, uid, today, isoDate) e casa.js (L, dowIso, locale).
   ===================================================================== */
'use strict';
(function css(){const st=document.createElement('style');st.textContent=`
.hz-top{border-radius:16px;padding:14px 16px;color:#fff;margin-bottom:12px;display:flex;align-items:center;gap:10px}
.hz-top .nm{font-size:22px;font-weight:800;flex:1}.hz-top .nm small{display:block;font-size:12px;font-weight:600;opacity:.85;text-transform:uppercase;letter-spacing:.5px}
.hz-top button{background:rgba(255,255,255,.22);border:0;color:#fff;border-radius:50%;width:36px;height:36px;font-size:18px}
.hz-wk{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px;gap:8px}
.hz-wk b{font-size:15px;text-align:center;flex:1}.hz-wk button{border:0;background:var(--card);border-radius:50%;width:34px;height:34px;color:var(--pri2);font-size:18px}
.hz-wk button:disabled{opacity:.3}
.hz-grid{background:var(--card);border-radius:16px;padding:10px 8px;margin-bottom:12px;overflow:hidden}
.hz-row{display:grid;grid-template-columns:minmax(84px,1fr) repeat(7,32px);gap:3px;align-items:center;padding:3px 0}
.hz-row .tn{font-size:13.5px;line-height:1.2;padding:6px 8px;border-radius:9px;background:var(--hzl);color:var(--txt)}
.hz-hd div{text-align:center;font-size:11px;font-weight:700;color:#fff;background:var(--hzc);border-radius:50% 50% 50% 50%/60% 60% 40% 40%;height:24px;line-height:24px}
.hz-hd div.hoje{outline:2px solid var(--txt);outline-offset:1px}
.hz-hd .tn{background:none;color:var(--sub);font-size:11px;text-transform:uppercase;letter-spacing:.4px}
.hz-c{width:32px;height:32px;border-radius:9px;border:0;background:var(--hzl);font-size:17px;font-weight:800;color:var(--hzc);padding:0}
.hz-c.on{background:var(--hzc);color:#fff}
.hz-c:disabled:not(.on){opacity:.35}
.hz-c.fut{background:transparent;border:1px dashed var(--line)}
.hz-v{width:32px;height:32px}
.hz-st{display:block;font-size:12px;font-weight:600;color:var(--sub);margin-top:2px}
.hz-iso{display:inline-block;font-size:12px;font-weight:800;color:#fff;background:var(--hzc);border-radius:8px;padding:2px 7px;margin-right:4px;vertical-align:1px}
.hz-g{margin:10px 0 4px;padding:6px 10px;border-radius:10px;background:var(--hzc);color:#fff;font-weight:700;font-size:15px}
.hz-bar{height:10px;background:var(--line);border-radius:6px;overflow:hidden;margin:8px 0}.hz-bar i{display:block;height:100%;background:var(--hzc)}
.hz-big{font-size:26px;font-weight:800}
.hz-pz{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.hz-pz input{flex:1;min-width:90px}
.hz-tag{display:inline-block;font-size:11px;padding:1px 7px;border-radius:9px;background:var(--hzl);color:var(--txt);margin-left:4px}
.hz-in{background:var(--bg)!important;border:1px solid var(--line)!important}
.tile .tv{font-weight:800;font-size:20px;margin-top:auto;color:var(--tc)}
`;document.head.appendChild(st);})();

/* ---------------- dados ---------------- */
const HZ_COR={m:'#2962FF',f:'#FF4081'};
function hzSeed(id,nome,gen,lista){
  const g1=id+'_g1';
  const t=lista.map((x,i)=>({id:id+'_t'+(i+1),g:g1,titulo:x,ativo:true}));
  return {id,nome,gen,cor:HZ_COR[gen],premioDef:{tipo:'eur',valor:5,texto:''},grupos:[{id:g1,nome:'Tareas',ativo:true}],tarefas:t,ordem:gen==='m'?1:2};
}
function hzInit(){['hucha','huchasem','huchamar','huchapag'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[];});
  if(!S.hucha.length&&!S.ui.huchaSeed){
    S.hucha.push(hzSeed('isac','Isac','m',['Tender la cama','Vestirse','Desayunar','Lavar los dientes (mañana)','Repasar Cartilla y leer','Jugar y recoger juguetes','Cenar','Lavar los dientes (noche)','Dormir']));
    S.hucha.push(hzSeed('alice','Alice','f',['Tender la cama','Vestirse','Desayunar','Lavar los dientes (mañana)','Repasar Música','Repasar Lengua y Mates','Jugar y recoger juguetes','Cenar','Lavar los dientes (noche)','Dormir']));
    S.ui.huchaSeed=1;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
}
hzInit();
const huchas=()=>(S.hucha||[]).slice().sort((a,b)=>(a.ordem||9)-(b.ordem||9));
const hzGet=id=>(S.hucha||[]).find(h=>h.id===id);
const addDias=(iso,n)=>{const d=new Date(iso+'T12:00');d.setDate(d.getDate()+n);return isoDate(d);};
const segunda=iso=>addDias(iso,-(dowIso(iso)-1));
const semAtual=()=>segunda(today());
const hzSemId=(h,ini)=>h.id+'_'+ini;
const hzLetras=()=>LANG()==='es'?['L','M','X','J','V','S','D']:LANG()==='en'?['M','T','W','T','F','S','S']:['S','T','Q','Q','S','S','D'];
function hzSem(h,ini,criar){let s=S.huchasem.find(x=>x.id===hzSemId(h,ini));
  if(!s&&criar){s={id:hzSemId(h,ini),h:h.id,ini,premio:{...(h.premioDef||{tipo:'eur',valor:0,texto:''})},fechada:false,criado:new Date().toISOString()};S.huchasem.push(s);}
  return s;}
function hzTarefasAbertas(h){const gs=(h.grupos||[]).filter(g=>g.ativo!==false);
  const out=[];gs.forEach(g=>(h.tarefas||[]).filter(t=>t.g===g.id&&t.ativo!==false).forEach(t=>out.push({id:t.id,g:g.id,gNome:g.nome,titulo:t.titulo})));return out;}
function hzTarefas(h,s){return s&&s.fechada?(s.tarefas||[]):hzTarefasAbertas(h);}
function hzMarcado(h,s,tid,iso){if(s&&s.fechada)return !!(s.marcas&&s.marcas[tid]&&s.marcas[tid].includes(iso));
  return S.huchamar.some(m=>m.id===h.id+'_'+tid+'_'+iso);}
function hzCalc(h,s){const ts=hzTarefas(h,s);const ini=s?s.ini:semAtual();
  if(s&&s.fechada)return {total:s.total||0,feitas:s.feitas||0,pct:s.pct||0,ganho:s.ganho||0};
  let feitas=0;ts.forEach(t=>{for(let k=0;k<7;k++)if(hzMarcado(h,s,t.id,addDias(ini,k)))feitas++;});
  const total=ts.length*7;const pct=total?feitas/total:0;const p=(s&&s.premio)||h.premioDef||{};
  return {total,feitas,pct,ganho:p.tipo==='eur'?r2((+p.valor||0)*pct):0};}
function hzPendente(h){const g=S.huchasem.filter(s=>s.h===h.id&&s.fechada&&s.premio&&s.premio.tipo==='eur').reduce((a,s)=>a+(+s.ganho||0),0);
  const p=S.huchapag.filter(x=>x.h===h.id).reduce((a,x)=>a+(+x.valor||0),0);return r2(g-p);}
/* fecha as semanas que já terminaram (só com os dados completos: sem sincronização, ou já sincronizado) */
function hzSyncOk(){return typeof SY==='undefined'||!SY.cfg||(typeof syncPronto!=='undefined'&&syncPronto);}
function hzFecharVencidas(){if(!hzSyncOk())return false;const atual=semAtual();let mud=false;
  huchas().forEach(h=>{
    // semanas com marcas mas sem documento (por ex. marcadas noutro telemóvel antes da sincronização)
    S.huchamar.filter(m=>m.h===h.id&&m.sem<atual).forEach(m=>{if(!hzSem(h,m.sem)){hzSem(h,m.sem,true);mud=true;}});
    S.huchasem.filter(s=>s.h===h.id&&!s.fechada&&s.ini<atual).forEach(s=>{hzFechar(h,s);mud=true;});
    // marcas tardias de semanas já fechadas: apagam-se (a semana fechada não muda)
    const fech=new Set(S.huchasem.filter(s=>s.h===h.id&&s.fechada).map(s=>s.ini));
    const n0=S.huchamar.length;S.huchamar=S.huchamar.filter(m=>!(m.h===h.id&&fech.has(m.sem)));if(S.huchamar.length!==n0)mud=true;
  });
  if(mud)save();return mud;}
function hzFechar(h,s){const ts=hzTarefasAbertas(h);const c=hzCalc(h,s);const marcas={};
  ts.forEach(t=>{const l=[];for(let k=0;k<7;k++){const iso=addDias(s.ini,k);if(hzMarcado(h,s,t.id,iso))l.push(iso);}if(l.length)marcas[t.id]=l;});
  Object.assign(s,{fechada:true,tarefas:ts,marcas,total:c.total,feitas:c.feitas,pct:Math.round(c.pct*1000)/1000,ganho:c.ganho,fechadaEm:new Date().toISOString(),fechadaPor:S.quem||''});
  S.huchamar=S.huchamar.filter(m=>!(m.h===h.id&&m.sem===s.ini));}
/* número ISO da semana (segunda a domingo; a semana 1 é a que tem a primeira quinta-feira do ano) */
function hzIsoSem(iso){const d=new Date(iso+'T12:00');const dia=(d.getDay()+6)%7;d.setDate(d.getDate()-dia+3);
  const ano=d.getFullYear();const q1=new Date(ano,0,4,12);const n=1+Math.round(((d-q1)/864e5-3+((q1.getDay()+6)%7))/7);return {n,ano};}
function hzIsoTxt(ini){const w=hzIsoSem(ini);return L('S','S','W')+String(w.n).padStart(2,'0')+'/'+w.ano;}
function hzRange(ini){const o={day:'numeric',month:'short'};const a=new Date(ini+'T12:00'),b=new Date(addDias(ini,6)+'T12:00');
  return a.toLocaleDateString(locale(),o)+' – '+b.toLocaleDateString(locale(),o);}
const hzPremioTxt=p=>!p?'—':p.tipo==='eur'?fmt(+p.valor||0):(p.texto?'🎁 '+esc(p.texto):L('(prêmio por definir)','(premio por definir)','(prize not set)'));
const hzNomeApartado=h=>L('Cofrinho','Hucha','Piggy bank')+' '+esc(h.nome);

/* ---------------- portada: cartões das huchas ---------------- */
function hzTiles(){return huchas().map(h=>`<button class="tile" data-go="hucha:${h.id}" style="--tc:${h.cor}"><div class="ti">${h.gen==='f'?'👧':'👦'}</div><b>${hzNomeApartado(h)}</b><small>${L('Por pagar','Pendiente de pago','To be paid')}</small><div class="tv">${fmt(hzPendente(h))}</div></button>`).join('');}

/* ---------------- vista de uma hucha ---------------- */
let HV={id:'isac',ini:null};
function abrirHucha(id){HV={id,ini:null};view='hucha';render();window.scrollTo(0,0);}
function vHucha(){
  hzFecharVencidas();
  const h=hzGet(HV.id)||huchas()[0];if(!h){view='home';render();return;}HV.id=h.id;
  const atual=semAtual();const ini=HV.ini||atual;const aberta=ini===atual;const futura=ini>atual;const passada=ini<atual;
  const s=hzSem(h,ini);const semDados=passada&&!(s&&s.fechada);
  const ts=hzTarefas(h,s);const c=hzCalc(h,s);const p=(s&&s.premio)||h.premioDef||{tipo:'eur',valor:0};
  const hoje=today();const cl=h.cor+'2E';
  $('#ttl').textContent=L('Cofrinho','Hucha','Piggy bank')+' '+h.nome;
  // navegação livre semana a semana: passadas (fechadas ou sem registos) e futuras (só consulta, sem casas)
  const ant=ini>addDias(atual,-7*104)?addDias(ini,-7):null;const seg=ini<addDias(atual,7*52)?addDias(ini,7):null;
  // grelha
  const let7=hzLetras();
  let grid=`<div class="hz-row hz-hd"><div class="tn">${L('Tarefas','Tareas','Tasks')}</div>${let7.map((d,k)=>`<div class="${addDias(ini,k)===hoje?'hoje':''}">${d}</div>`).join('')}</div>`;
  let gAnt=null;
  const variosG=new Set(ts.map(t=>t.g)).size>1;
  ts.forEach(t=>{if(variosG&&t.g!==gAnt){gAnt=t.g;grid+=`<div class="hz-g">${esc(t.gNome||'')}</div>`;}
    grid+=`<div class="hz-row"><div class="tn">${esc(t.titulo)}</div>${[0,1,2,3,4,5,6].map(k=>{const iso=addDias(ini,k);const on=hzMarcado(h,s,t.id,iso);const fut=iso>hoje;
      if(futura)return `<div class="hz-v"></div>`;
      return `<button class="hz-c ${on?'on':''} ${fut&&!on?'fut':''}" data-t="${t.id}" data-d="${iso}" ${(!aberta||fut)?'disabled':''} aria-label="${esc(t.titulo)} ${iso}">${on?'✓':''}</button>`;}).join('')}</div>`;});
  if(!ts.length)grid+=`<div class="empty">${L('Sem tarefas ativas. Toque em ⚙️ para criar.','Sin tareas activas. Pulsa ⚙️ para crearlas.','No active tasks. Tap ⚙️ to add some.')}</div>`;
  const pct=Math.round(c.pct*100);
  const pd=h.premioDef||{tipo:'eur',valor:0};
  const premioCard=futura?`<div class="card"><b>📅 ${L('Semana futura','Semana futura','Future week')}</b>
      <div style="margin-top:6px">${L('Ainda não se pode marcar. Prêmio por defeito','Aún no se puede marcar. Premio por defecto','Cannot be ticked yet. Default prize')}: ${hzPremioTxt(pd)}</div>
      <small style="color:var(--sub)">${L('As tarefas são as ativas hoje; podem mudar até a semana começar.','Las tareas son las activas hoy; pueden cambiar hasta que empiece la semana.','Tasks are the ones active today; they may change before the week starts.')}</small></div>`
    :semDados?`<div class="card"><b>🔒 ${L('Semana sem registros','Semana sin registros','Week without records')}</b>
      <div style="margin-top:6px">${s?L('Ainda por fechar: abra a app com a sincronização ligada.','Pendiente de cerrar: abre la app con la sincronización activa.','Not closed yet: open the app with sync on.'):L('Não há casas marcadas nem prêmio desta semana.','No hay casillas marcadas ni premio de esta semana.','No ticked boxes or prize for this week.')}</div></div>`
    :aberta?`
    <div class="card"><b>🏆 ${L('Prêmio desta semana','Premio de esta semana','This week\'s prize')}</b>
      <div class="seg" id="hzTp" style="margin:8px 0"><button data-p="eur" class="${p.tipo==='eur'?'on':''}">💶 ${L('Dinheiro','Dinero','Money')}</button><button data-p="txt" class="${p.tipo!=='eur'?'on':''}">🎁 ${L('Outro prêmio','Otro premio','Other prize')}</button></div>
      <div class="hz-pz">${p.tipo==='eur'?`<input class="search hz-in" id="hzV" inputmode="decimal" style="margin:0" value="${String(+p.valor||0).replace('.',',')}"> <span>€</span>`:`<input class="search hz-in" id="hzX" style="margin:0" value="${esc(p.texto||'')}" placeholder="${L('ex.: ir ao cinema','ej.: ir al cine','e.g. cinema trip')}">`}</div>
      <div class="hz-bar"><i style="width:${pct}%"></i></div>
      <div>${L('Feito','Hecho','Done')} <b>${c.feitas}</b> ${L('de','de','of')} ${c.total} (${pct} %)${p.tipo==='eur'?` → ${L('ganha','gana','earns')} <b>${fmt(c.ganho)}</b> ${L('de','de','of')} ${fmt(+p.valor||0)}`:''}</div>
      <small style="color:var(--sub)">${L('A semana fecha sozinha no domingo à noite; depois já não se pode mudar.','La semana se cierra sola el domingo por la noche; después ya no se puede cambiar.','The week closes by itself on Sunday night; after that it cannot be changed.')}</small></div>`
    :`<div class="card"><b>🔒 ${L('Semana fechada','Semana cerrada','Week closed')}</b>
      <div class="hz-bar"><i style="width:${pct}%"></i></div>
      <div>${L('Feito','Hecho','Done')} <b>${c.feitas}</b> ${L('de','de','of')} ${c.total} (${pct} %) · ${L('Prêmio','Premio','Prize')}: ${hzPremioTxt(p)}${p.tipo==='eur'?` → <b>${fmt(c.ganho)}</b>`:''}</div>
      ${p.tipo!=='eur'?`<div class="sw" style="margin-top:8px"><span>${L('Prêmio entregue','Premio entregado','Prize given')}</span><input type="checkbox" id="hzEnt" ${s&&s.entregue?'checked':''}></div>`:''}
      <small style="color:var(--sub)">${L('Fechada','Cerrada','Closed')} ${s&&s.fechadaEm?new Date(s.fechadaEm).toLocaleDateString(locale()):''}${s&&s.fechadaPor?' · '+esc(s.fechadaPor):''}</small></div>`;
  const pend=hzPendente(h);
  const pags=S.huchapag.filter(x=>x.h===h.id).sort((a,b)=>b.data.localeCompare(a.data));
  const hist=S.huchasem.filter(x=>x.h===h.id&&x.fechada).sort((a,b)=>b.ini.localeCompare(a.ini));
  $('#view').innerHTML=`<div style="--hzc:${h.cor};--hzl:${cl}">
    <div class="hz-top" style="background:${h.cor}"><div class="nm"><small>${L('Tarefas de','Tareas de','Tasks of')}</small>${esc(h.nome)}</div><button id="hzCfg" aria-label="config">⚙️</button></div>
    <div class="hz-wk"><button id="hzA" ${ant?'':'disabled'}>‹</button><b><span class="hz-iso">${hzIsoTxt(ini)}</span> ${hzRange(ini)}<small class="hz-st">${aberta?L('Esta semana','Esta semana','This week'):futura?'📅 '+L('Futura · só consulta','Futura · solo consulta','Future · view only'):semDados?'🔒 '+L('Sem registros','Sin registros','No records'):'🔒 '+L('Fechada','Cerrada','Closed')}</small></b><button id="hzS" ${seg?'':'disabled'}>›</button></div>
    ${aberta?'':`<button class="btn sec" id="hzHoje" style="margin:0 0 10px;padding:8px">↩︎ ${L('Voltar a esta semana','Volver a esta semana','Back to this week')}</button>`}
    <div class="hz-grid">${grid}</div>
    ${premioCard}
    <div class="card"><b>${h.gen==='f'?'👧':'👦'} ${hzNomeApartado(h)}</b>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:6px"><div><small style="color:var(--sub)">${L('Pendente de pagamento','Pendiente de pago','To be paid')}</small><div class="hz-big">${fmt(pend)}</div></div>
      <button class="btn" id="hzPag" style="width:auto;margin:0;padding:10px 16px" ${pend>0?'':'disabled'}>💶 ${L('Pagar','Pagar','Pay')}</button></div>
      <small style="color:var(--sub)">${L('Soma dos prêmios em dinheiro das semanas fechadas menos os pagamentos.','Suma de los premios en dinero de las semanas cerradas menos los pagos.','Money prizes of closed weeks minus payments.')}</small></div>
    ${hist.length?`<div class="day"><span>${L('Semanas fechadas','Semanas cerradas','Closed weeks')}</span></div><div class="list">${hist.map(x=>`<div class="item" data-sem="${x.ini}"><div class="mid"><div>${hzIsoTxt(x.ini)} · ${hzRange(x.ini)}</div><small>${Math.round((x.pct||0)*100)} % · ${hzPremioTxt(x.premio)}${x.premio&&x.premio.tipo!=='eur'&&x.entregue?' ✓':''}</small></div><div class="val">${x.premio&&x.premio.tipo==='eur'?fmt(x.ganho||0):''}</div></div>`).join('')}</div>`:''}
    ${pags.length?`<div class="day"><span>${L('Pagamentos','Pagos','Payments')}</span></div><div class="list">${pags.map(x=>`<div class="item" data-pag="${x.id}"><div class="mid"><div>${new Date(x.data+'T12:00').toLocaleDateString(locale())}</div><small>${esc(x.por||'')}${x.nota?' · '+esc(x.nota):''}</small></div><div class="val neg">−${fmt(+x.valor||0)}</div></div>`).join('')}</div>`:''}
  </div>`;
  // eventos
  $('#hzCfg').onclick=()=>hzConfig(h);
  $('#hzA').onclick=()=>{if(ant){HV.ini=ant===atual?null:ant;render();}};
  $('#hzS').onclick=()=>{if(seg){HV.ini=seg===atual?null:seg;render();}};
  if($('#hzHoje'))$('#hzHoje').onclick=()=>{HV.ini=null;render();};
  document.querySelectorAll('.hz-c[data-t]').forEach(b=>b.onclick=()=>{const tid=b.dataset.t,iso=b.dataset.d;const id=h.id+'_'+tid+'_'+iso;
    hzSem(h,ini,true);const i=S.huchamar.findIndex(m=>m.id===id);
    if(i>=0)S.huchamar.splice(i,1);else S.huchamar.push({id,h:h.id,sem:ini,t:tid,d:iso,por:S.quem||''});
    save();const y=window.scrollY;render();window.scrollTo(0,y);});
  if($('#hzTp'))$('#hzTp').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=hzSem(h,ini,true);x.premio={...x.premio,tipo:b.dataset.p};save();render();};
  if($('#hzV'))$('#hzV').onchange=()=>{const v=num($('#hzV').value);if(isNaN(v)||v<0){toast(L('Valor inválido','Importe no válido','Invalid amount'));return;}const x=hzSem(h,ini,true);x.premio={...x.premio,tipo:'eur',valor:r2(v)};save();setTimeout(render,0);};
  if($('#hzX'))$('#hzX').onchange=()=>{const x=hzSem(h,ini,true);x.premio={...x.premio,tipo:'txt',texto:$('#hzX').value.trim()};save();setTimeout(render,0);};
  if($('#hzEnt'))$('#hzEnt').onchange=()=>{s.entregue=$('#hzEnt').checked;save();render();};
  $('#hzPag').onclick=()=>hzPagar(h);
  document.querySelectorAll('[data-sem]').forEach(e=>e.onclick=()=>{HV.ini=e.dataset.sem;render();window.scrollTo(0,0);});
  document.querySelectorAll('[data-pag]').forEach(e=>e.onclick=()=>{const x=S.huchapag.find(y=>y.id===e.dataset.pag);if(!x)return;
    confirmBox(L('Anular este pagamento de ','¿Anular este pago de ','Undo this payment of ')+fmt(+x.valor||0)+'?',()=>{S.huchapag=S.huchapag.filter(y=>y.id!==x.id);save();closeSheet();render();});});
}
function hzPagar(h){const pend=hzPendente(h);
  openSheet(`<div class="top"><button class="lnk" id="hpC">${L('Cancelar','Cancelar','Cancel')}</button><h2>💶 ${L('Pagar a','Pagar a','Pay')} ${esc(h.nome)}</h2><span style="width:60px"></span></div>
  <div class="card">${L('Pendente','Pendiente','Pending')}: <b>${fmt(pend)}</b></div>
  <label class="f"><small>${L('Valor pago (€)','Importe pagado (€)','Amount paid (€)')}</small><input id="hpV" inputmode="decimal" value="${String(pend).replace('.',',')}"></label>
  <label class="f"><small>${L('Data','Fecha','Date')}</small><input type="date" id="hpD" value="${today()}"></label>
  <label class="f"><small>${L('Nota (opcional)','Nota (opcional)','Note (optional)')}</small><input id="hpN"></label>
  <button class="btn" id="hpOk">${L('Registrar pagamento','Registrar pago','Record payment')}</button>
  <p class="hint">${L('Com o valor todo, o pendente fica em 0,00 €. Um pagamento tocado na lista pode ser anulado.','Con el importe completo, el pendiente queda en 0,00 €. Un pago pulsado en la lista se puede anular.','Paying the full amount leaves 0.00 € pending. Tap a payment in the list to undo it.')}</p>`);
  $('#hpC').onclick=closeSheet;
  $('#hpOk').onclick=()=>{const v=num($('#hpV').value);if(isNaN(v)||v<=0){toast(L('Valor inválido','Importe no válido','Invalid amount'));return;}
    if(v>pend+0.001){toast(L('O valor é maior que o pendente','El importe es mayor que el pendiente','Amount is above the pending total'));return;}
    S.huchapag.push({id:'P'+uid(),h:h.id,data:$('#hpD').value||today(),valor:r2(v),nota:$('#hpN').value.trim(),por:S.quem||''});save();closeSheet();render();
    toast(L('Pagamento registrado','Pago registrado','Payment recorded'));};
}
/* ---------------- configuração: grupos, tarefas e prêmio por defeito ---------------- */
function hzConfig(h){const E=JSON.parse(JSON.stringify(h));
  const draw=()=>{const pd=E.premioDef||{tipo:'eur',valor:0,texto:''};
    openSheet(`<div class="top"><button class="lnk" id="hcC">${L('Cancelar','Cancelar','Cancel')}</button><h2>⚙️ ${hzNomeApartado(E)}</h2><button class="lnk" id="hcS"><b>${L('Guardar','Guardar','Save')}</b></button></div>
    <div class="row2"><label class="f"><small>${L('Nome','Nombre','Name')}</small><input id="hcN" value="${esc(E.nome)}"></label>
      <label class="f"><small>${L('Cor','Color','Colour')}</small><input type="color" id="hcK" value="${E.cor}" style="height:42px;padding:2px"></label></div>
    <div class="card"><b>🏆 ${L('Prêmio por defeito de cada semana nova','Premio por defecto de cada semana nueva','Default prize for each new week')}</b>
      <div class="seg" id="hcTp" style="margin:8px 0"><button data-p="eur" class="${pd.tipo==='eur'?'on':''}">💶 ${L('Dinheiro','Dinero','Money')}</button><button data-p="txt" class="${pd.tipo!=='eur'?'on':''}">🎁 ${L('Outro','Otro','Other')}</button></div>
      ${pd.tipo==='eur'?`<input class="search hz-in" id="hcV" inputmode="decimal" style="margin:0" value="${String(+pd.valor||0).replace('.',',')}" placeholder="€">`:`<input class="search hz-in" id="hcX" style="margin:0" value="${esc(pd.texto||'')}" placeholder="${L('vazio = escrever em cada semana','vacío = escribirlo en cada semana','empty = write it each week')}">`}
      <small style="color:var(--sub)">${L('O prêmio da semana em curso muda-se na própria hucha.','El premio de la semana en curso se cambia en la propia hucha.','This week\'s prize is changed on the piggy bank screen.')}</small></div>
    ${(E.grupos||[]).map(g=>`<div class="card" style="padding:10px 12px">
      <div style="display:flex;gap:6px;align-items:center"><input class="search hz-in" style="margin:0;font-weight:700" data-gn="${g.id}" value="${esc(g.nome)}">
        <label style="display:flex;align-items:center;gap:4px;font-size:12px;white-space:nowrap"><input type="checkbox" data-ga="${g.id}" ${g.ativo!==false?'checked':''}>${L('ativo','activo','active')}</label></div>
      ${(E.tarefas||[]).filter(t=>t.g===g.id).map(t=>`<div style="display:flex;gap:6px;align-items:center;margin-top:6px">
        <input class="search hz-in" style="margin:0" data-tn="${t.id}" value="${esc(t.titulo)}">
        <label style="display:flex;align-items:center;gap:3px;font-size:12px"><input type="checkbox" data-ta="${t.id}" ${t.ativo!==false?'checked':''}></label>
        <button class="lnk" data-tu="${t.id}" title="↑">↑</button><button class="lnk" data-tx="${t.id}" style="color:var(--red)">✕</button></div>`).join('')}
      <div style="display:flex;gap:10px;margin-top:8px"><button class="lnk" data-tadd="${g.id}">＋ ${L('Tarefa','Tarea','Task')}</button>${(E.tarefas||[]).some(t=>t.g===g.id)?'':`<button class="lnk" data-gx="${g.id}" style="color:var(--red)">${L('Eliminar grupo','Eliminar grupo','Delete group')}</button>`}</div></div>`).join('')}
    <button class="btn sec" id="hcG">＋ ${L('Novo grupo (opcional, ex.: Férias)','Nuevo grupo (opcional, ej.: Vacaciones)','New group (optional, e.g. Holidays)')}</button>
    <button class="btn" id="hcS2">${L('Guardar','Guardar','Save')}</button>
    <p class="hint">${L('Cada tarefa tem um visto: desmarcado, sai da semana em curso sem se apagar (útil para tarefas só de férias). Os grupos são opcionais: com um só grupo a ficha não mostra títulos. As semanas fechadas guardam as tarefas que tinham e não mudam.','Cada tarea tiene una casilla: desmarcada, sale de la semana en curso sin borrarse (útil para tareas solo de vacaciones). Los grupos son opcionales: con un solo grupo la ficha no muestra títulos. Las semanas cerradas guardan las tareas que tenían y no cambian.','Each task has a tick box: unticked, it leaves the current week without being deleted (useful for holiday-only tasks). Groups are optional: with one group the sheet shows no headings. Closed weeks keep their tasks and do not change.')}</p>`);
    const grab=()=>{E.nome=$('#hcN').value.trim()||E.nome;E.cor=$('#hcK').value;
      if($('#hcV')){const v=num($('#hcV').value);E.premioDef={tipo:'eur',valor:isNaN(v)?0:r2(v),texto:''};}
      if($('#hcX'))E.premioDef={tipo:'txt',valor:0,texto:$('#hcX').value.trim()};
      document.querySelectorAll('[data-gn]').forEach(i=>{const g=E.grupos.find(x=>x.id===i.dataset.gn);if(g)g.nome=i.value.trim()||g.nome;});
      document.querySelectorAll('[data-ga]').forEach(i=>{const g=E.grupos.find(x=>x.id===i.dataset.ga);if(g)g.ativo=i.checked;});
      document.querySelectorAll('[data-tn]').forEach(i=>{const t=E.tarefas.find(x=>x.id===i.dataset.tn);if(t)t.titulo=i.value.trim()||t.titulo;});
      document.querySelectorAll('[data-ta]').forEach(i=>{const t=E.tarefas.find(x=>x.id===i.dataset.ta);if(t)t.ativo=i.checked;});};
    $('#hcC').onclick=closeSheet;
    $('#hcTp').onclick=e=>{const b=e.target.closest('button');if(!b)return;grab();E.premioDef={...(E.premioDef||{}),tipo:b.dataset.p};draw();};
    document.querySelectorAll('[data-tadd]').forEach(b=>b.onclick=()=>{grab();E.tarefas.push({id:E.id+'_'+uid(),g:b.dataset.tadd,titulo:L('Nova tarefa','Nueva tarea','New task'),ativo:true});draw();
      const l=document.querySelectorAll(`[data-tn]`);const n=l[l.length-1];if(n){n.focus();n.select();}});
    document.querySelectorAll('[data-tx]').forEach(b=>b.onclick=()=>{grab();E.tarefas=E.tarefas.filter(t=>t.id!==b.dataset.tx);draw();});
    document.querySelectorAll('[data-tu]').forEach(b=>b.onclick=()=>{grab();const i=E.tarefas.findIndex(t=>t.id===b.dataset.tu);const g=E.tarefas[i].g;
      let j=i-1;while(j>=0&&E.tarefas[j].g!==g)j--;if(j>=0){const x=E.tarefas[i];E.tarefas[i]=E.tarefas[j];E.tarefas[j]=x;}draw();});
    document.querySelectorAll('[data-gx]').forEach(b=>b.onclick=()=>{grab();E.grupos=E.grupos.filter(g=>g.id!==b.dataset.gx);draw();});
    $('#hcG').onclick=()=>{grab();E.grupos.push({id:E.id+'_g'+uid(),nome:L('Novo grupo','Nuevo grupo','New group'),ativo:true});draw();};
    $('#hcS').onclick=$('#hcS2').onclick=()=>{grab();const x=hzGet(h.id);Object.assign(x,E);save();closeSheet();render();toast(L('Guardado','Guardado','Saved'));};
  };
  draw();
}
