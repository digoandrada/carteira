/* =====================================================================
   Mi Casa · portada, calendário e tarefas, lembretes e ajuda
   (depende de index.html: S, save, render, openSheet, closeSheet, toast,
    esc, cur, ym, addMonths, isoDate, today, pad, uid, fmt, LANG, locale)
   ===================================================================== */
'use strict';
/* texto em 3 idiomas: L('pt-BR','es','en') */
function L(pt,es,en){const g=LANG();return g==='es'?(es??pt):g==='en'?(en??pt):pt;}

(function css(){const st=document.createElement('style');st.textContent=`
.hero{padding:6px 4px 12px}.hero h2{margin:0;font-size:26px}.hero p{margin:2px 0 0;color:var(--sub);font-size:14px}
.tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 12px}
.tile{background:var(--card);border-radius:16px;padding:16px 16px 18px;border:1px solid var(--line);border-top:9px solid var(--tc,#1E88E5);text-align:left;color:var(--txt);min-height:150px;display:flex;flex-direction:column;gap:6px;box-shadow:0 2px 6px rgba(0,0,0,.06);cursor:pointer}
.tile:active{transform:scale(.98)}
.tile .ti{font-size:34px;line-height:1;margin-bottom:6px}
.tile b{font-size:19px;color:var(--tt,#0B2E59);line-height:1.15}
.tile small{color:var(--sub);font-size:14px;line-height:1.3}
:root[data-theme="dark"] .tile b{--tt:var(--txt)}
@media (prefers-color-scheme:dark){:root[data-theme="auto"] .tile b{--tt:var(--txt)}}
.tk{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-bottom:1px solid var(--line);background:var(--card)}
.tk:last-child{border-bottom:0}
.tk input[type=checkbox]{width:24px;height:24px;flex:none;margin-top:1px;accent-color:var(--grn)}
.tk .tt{flex:1;min-width:0}.tk .tt div{overflow:hidden;text-overflow:ellipsis}
.tk .tt small{display:block;color:var(--sub);font-size:12.5px;margin-top:2px}
.tk.done .tt div{text-decoration:line-through;color:var(--sub)}
.tk .ed{border:0;background:none;color:var(--pri2);font-size:15px;padding:2px 4px}
.chip{display:inline-block;font-size:11px;padding:1px 7px;border-radius:9px;background:#E2EFDA;color:#375623;margin-left:4px;vertical-align:1px}
.chip.sh{background:#EDE7F6;color:#5E35B1}.chip.late{background:#FCE8E6;color:#B3261E}.chip.ow{background:#DDEBF7;color:#1F4E78}
.cal{background:var(--card);border-radius:var(--r);padding:8px;margin-bottom:12px}
.cal .wk,.cal .gr{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
.cal .wk div{font-size:11px;color:var(--sub);padding:4px 0;text-transform:uppercase}
.cal .gr button{border:0;background:none;border-radius:10px;min-height:46px;padding:4px 0;color:var(--txt);font-size:14px;display:flex;flex-direction:column;align-items:center;gap:3px}
.cal .gr button.out{color:var(--sub);opacity:.45}
.cal .gr button.hoje span{background:var(--pri2);color:#fff;border-radius:50%;width:26px;height:26px;display:flex;align-items:center;justify-content:center}
.cal .gr button.sel{background:rgba(46,117,182,.22);box-shadow:inset 0 0 0 2px var(--pri2);color:var(--txt)}
:root[data-theme="dark"] .cal .gr button.sel{background:rgba(90,160,230,.30)}
@media (prefers-color-scheme:dark){:root[data-theme="auto"] .cal .gr button.sel{background:rgba(90,160,230,.30)}}
.cal .dots{display:flex;gap:2px;height:6px}.cal .dots i{width:6px;height:6px;border-radius:50%;background:var(--pri2)}
.cal .dots i.sh{background:#7E57C2}.cal .dots i.ok{background:#9AA0A6}
.prog{height:8px;background:var(--line);border-radius:4px;overflow:hidden;margin:6px 0 2px}.prog i{display:block;height:100%;background:var(--grn)}
.rnav{display:flex;align-items:center;gap:8px;margin:0 0 10px}.rnav button{border:0;background:var(--card);border-radius:50%;width:38px;height:38px;color:var(--pri2);font-size:20px;flex:none}
.rnav .rd{flex:1;text-align:center;display:flex;flex-direction:column}.rnav .rd small{color:var(--sub);font-size:13px}
.tk .tfoto{width:40px;height:40px;object-fit:cover;border-radius:8px;flex:none;cursor:zoom-in}
.daysel{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0}
.daysel button{border:1px solid var(--line);background:var(--card);color:var(--txt);border-radius:16px;padding:6px 10px;font-size:13px}
.daysel button.on{background:var(--pri2);color:#fff;border-color:var(--pri2)}
.alertbar{background:#FFF4E5;color:#7a4100;border-radius:var(--r);padding:10px 12px;margin:0 0 12px;font-size:14px}
:root[data-theme="dark"] .alertbar{background:#3a2a12;color:#ffcf8a}
.hlp details{background:var(--card);border-radius:var(--r);margin:0 0 8px;padding:0 12px}
.hlp summary{padding:12px 0;font-weight:600;cursor:pointer;list-style:none;display:flex;gap:8px;align-items:center}
.hlp summary::-webkit-details-marker{display:none}
.hlp summary::after{content:'›';margin-left:auto;color:var(--sub);transition:transform .2s}
.hlp details[open] summary::after{transform:rotate(90deg)}
.hlp .hb{padding:0 0 12px;font-size:14.5px;line-height:1.45}.hlp .hb ol,.hlp .hb ul{padding-left:20px;margin:6px 0}
.hlp .hb li{margin:3px 0}
.hlp mark{background:#FFF2CC;color:inherit;border-radius:3px}
.tour{position:fixed;inset:0;z-index:70;pointer-events:none}
.tour .hole{position:fixed;border-radius:14px;box-shadow:0 0 0 9999px rgba(0,0,0,.62);transition:all .25s;pointer-events:none}
.tour .bub{position:fixed;left:16px;right:16px;background:var(--card);color:var(--txt);border-radius:16px;padding:14px;pointer-events:auto;box-shadow:0 6px 24px rgba(0,0,0,.3)}
.tour .bub b{display:block;font-size:16px;margin-bottom:4px}
.tour .bub .bt{display:flex;justify-content:space-between;align-items:center;margin-top:10px}
.tour .bub button{border:0;border-radius:10px;padding:9px 14px;font-weight:600;background:var(--pri2);color:#fff}
.tour .bub button.sk{background:none;color:var(--sub)}
`;document.head.appendChild(st);})();

/* ---------------- dados ---------------- */
function tInit(){S.tarefas=S.tarefas||[];S.ui=S.ui||{};}
tInit();
const DSEM=()=>[L('Seg','Lun','Mon'),L('Ter','Mar','Tue'),L('Qua','Mié','Wed'),L('Qui','Jue','Thu'),L('Sex','Vie','Fri'),L('Sáb','Sáb','Sat'),L('Dom','Dom','Sun')];
const dowIso=iso=>{const d=new Date(iso+'T12:00').getDay();return d===0?7:d;}; // 1=seg … 7=dom
function meuId(){return (typeof FB!=='undefined'&&FB&&FB.user&&FB.user.email)||(typeof SY!=='undefined'&&SY.email)||S.quem||'eu';}
function souDono(t){return t.dono===meuId()||(!!S.quem&&t.donoNome===S.quem&&!String(t.dono).includes('@'))||t.dono===S.quem;}
function visivel(t){return souDono(t)||t.partilhada;}
function tarefas(tipo){const oc=(S.ui&&S.ui.tOcultas)||[];return (S.tarefas||[]).filter(t=>t.estado!=='excluido'&&visivel(t)&&!oc.includes(t.id)&&(!tipo||t.tipo===tipo));}
const difDias=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
function rotinaHoje(t,iso){if(t.tipo!=='rot'||(t.desde&&iso<t.desde))return false;
  if((+t.cada||0)>1)return difDias(t.desde||iso,iso)%(+t.cada)===0;
  return !t.dias||!t.dias.length||t.dias.includes(dowIso(iso));}
function rotFeita(t,iso){return !!(t.feitos&&t.feitos[iso]);}
/* ocorrência de rotina passada para outro dia, só desta vez: t.extras=[{id,de,para,feito}] — não mexe na periodicidade */
const movida=(t,iso)=>(t.extras||[]).some(x=>x.de===iso);
function extrasDia(iso){const out=[];tarefas('rot').forEach(t=>(t.extras||[]).forEach(x=>{if(x.para===iso)out.push({t,x});}));return out;}
function quando(t){if(!t.data)return '';const d=new Date(t.data+'T12:00');
  let s=d.toLocaleDateString(locale(),{weekday:'short',day:'2-digit',month:'short'});if(t.hora)s+=' · '+t.hora;return s;}
function atrasada(t){if(t.tipo!=='pend'||t.feito||!t.data)return false;const n=new Date();const lim=new Date(t.data+'T'+(t.hora||'23:59'));return lim<n;}
function donoTxt(t){if(souDono(t))return t.partilhada?'<span class="chip sh">'+L('compartilhada','compartida','shared')+'</span>':'';
  return '<span class="chip ow">'+esc(t.donoNome||'?')+'</span><span class="chip sh">'+L('compartilhada','compartida','shared')+'</span>';}
function guardarT(t){t.ver=(t.ver||0)+1;t.mod=new Date().toISOString();save();}

/* ---------------- portada ---------------- */
function vHome(){
  if(typeof hzFecharVencidas==='function')hzFecharVencidas();
  const h=new Date().getHours();const sau=h<12?L('Bom dia','Buenos días','Good morning'):h<20?L('Boa tarde','Buenas tardes','Good afternoon'):L('Boa noite','Buenas noches','Good evening');
  const dataTxt=new Date().toLocaleDateString(locale(),{weekday:'long',day:'numeric',month:'long'});
  // portada sem valores: só os apartados (cores vivas na borda superior)
  const tile=(v,ic,cor,tit,sub)=>`<button class="tile" data-go="${v}" style="--tc:${cor}"><div class="ti">${ic}</div><b>${tit}</b><small>${sub}</small></button>`;
  $('#view').innerHTML=`<div class="hero"><h2>${sau}${S.quem?', '+esc(S.quem):''}</h2><p>${esc(dataTxt.charAt(0).toUpperCase()+dataTxt.slice(1))}</p></div>
  ${typeof avisosPendentesHtml==='function'?avisosPendentesHtml():''}
  <div class="tiles">
    ${tile('cart','💳','#FF6D00',L('Carteira','Cartera','Wallet'),L('Contas, cartões e saldo','Cuentas, tarjetas y saldo','Accounts, cards and balance'))}
    ${tile('regs','📋','#1E88E5',L('Registros','Registro','Records'),L('Movimentos do mês','Movimientos del mes','This month\'s transactions'))}
    ${tile('stats','📊','#00C853',L('Estatísticas','Estadística','Statistics'),L('Gastos por categoria e evolução','Gastos por categoría y evolución','Spending by category and trend'))}
    ${tile('budget','🎯','#FFD600',L('Orçamento','Presupuesto','Budget'),L('Metas por categoria','Metas por categoría','Targets per category'))}
    ${tile('agenda','📅','#AA00FF',L('Calendário e tarefas','Calendario y tareas','Calendar and tasks'),L('Pendências, rotina e lembretes','Pendientes, rutina y recordatorios','To-dos, routine and reminders'))}
    ${tile('merc','🛒','#FF1744',L('Mercado','Mercado','Groceries'),L('Tickets, preços e listas de compras','Tickets, precios y listas de la compra','Receipts, prices and shopping lists'))}
    ${typeof hzTiles==='function'?hzTiles():''}
  </div>`;
  document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const v=b.dataset.go;
    if(v==='merc'){if(typeof mercInit==='function')mercInit();openMercados();return;}
    if(v.startsWith('hucha:')){abrirHucha(v.slice(6));return;}
    view=v;render();window.scrollTo(0,0);});
}

/* ---------------- calendário e tarefas ---------------- */
let AG={aba:'hoje',dia:null,rot:null,pdia:null};
function vAgenda(){
  tInit();const hojeIso=today();if(!AG.dia||ym(AG.dia)!==cur)AG.dia=(ym(hojeIso)===cur)?hojeIso:cur+'-01';
  const abas=[['hoje','☑️',L('Rotina','Rutina','Routine')],['pend','📌',L('Pendências','Pendientes','To-dos')],['cal','🗓️',L('Calendário','Calendario','Calendar')]];
  let body='';
  if(AG.aba==='hoje')body=htmlRotina(AG.rot||hojeIso);
  else if(AG.aba==='pend')body=htmlPend(AG.pdia||hojeIso);
  else body=htmlCal();
  $('#view').innerHTML=`${typeof avisosPendentesHtml==='function'?avisosPendentesHtml():''}
  <div class="seg" id="agT">${abas.map(a=>`<button data-a="${a[0]}" class="${AG.aba===a[0]?'on':''}">${a[1]} ${a[2]}</button>`).join('')}</div>${body}`;
  $('#agT').onclick=e=>{const b=e.target.closest('button');if(!b)return;AG.aba=b.dataset.a;vAgenda();};
  // navegação dia a dia (rotina: AG.rot · pendências: AG.pdia)
  if($('#cmA')){$('#cmA').onclick=()=>{cur=ym(addMonths(cur+'-01',-1));vAgenda();};$('#cmS').onclick=()=>{cur=ym(addMonths(cur+'-01',1));vAgenda();};}
  if($('#cmH'))$('#cmH').onclick=()=>{cur=ym(hojeIso);AG.dia=hojeIso;vAgenda();};
  const k=AG.aba==='pend'?'pdia':'rot';
  if($('#rA')){const base=AG[k]||hojeIso;$('#rA').onclick=()=>{AG[k]=addDiasR(base,-1);vAgenda();};$('#rS').onclick=()=>{AG[k]=addDiasR(base,1);vAgenda();};}
  if($('#rH'))$('#rH').onclick=()=>{AG[k]=null;vAgenda();};
  bindTarefas();
}
function itemTarefa(t,iso){
  const rot=t.tipo==='rot';const ok=rot?rotFeita(t,iso):t.feito;
  const sub=[];
  if(rot){const d=(+t.cada||0)>1?L('a cada ','cada ','every ')+t.cada+L(' dias',' días',' days'):(!t.dias||!t.dias.length||t.dias.length===7)?L('todos os dias','todos los días','every day'):t.dias.map(k=>DSEM()[k-1]).join(' ');sub.push('🔁 '+d+(t.hora?' · '+t.hora:''));}
  else if(t.data)sub.push('🗓️ '+quando(t)+(t.aviso!=null&&t.aviso!==''&&t.hora?' · 🔔':''));
  if(ok&&!rot&&t.feitoPor&&t.partilhada)sub.push('✔ '+esc(t.feitoPor));
  if(ok&&rot&&t.feitos[iso]&&t.partilhada&&t.feitos[iso]!==true)sub.push('✔ '+esc(t.feitos[iso]));
  if(t.nota)sub.push(esc(t.nota));
  return `<div class="tk ${ok?'done':''}"><input type="checkbox" data-tk="${t.id}" data-iso="${iso||''}" ${ok?'checked':''} aria-label="${esc(t.titulo)}">
    <div class="tt"><div>${esc(t.titulo)}${donoTxt(t)}${atrasada(t)?'<span class="chip late">'+L('atrasada','atrasada','overdue')+'</span>':''}</div>${sub.length?'<small>'+sub.join(' · ')+'</small>':''}</div>
    ${t.foto?`<img class="tfoto" data-foto="${t.id}" src="${t.foto}" alt="📷">`:''}<button class="ed" data-te="${t.id}" aria-label="${L('Editar','Editar','Edit')}">✎</button></div>`;
}
function navDia(iso,t0,tH,tO,tA){const hoje=today();
  const d=new Date(iso+'T12:00').toLocaleDateString(locale(),{weekday:'long',day:'numeric',month:'long'});
  const tit=iso===hoje?tH:iso===addDiasR(hoje,-1)?tO:iso===addDiasR(hoje,1)?tA:t0;
  return `<div class="rnav"><button id="rA" aria-label="${L('Dia anterior','Día anterior','Previous day')}">‹</button>
    <div class="rd"><b>${tit}</b><small>${esc(d.charAt(0).toUpperCase()+d.slice(1))}</small></div>
    <button id="rS" aria-label="${L('Dia seguinte','Día siguiente','Next day')}">›</button></div>
    ${iso!==hoje?`<button class="btn sec" id="rH" style="margin:0 0 10px;padding:8px">↩︎ ${L('Voltar a hoje','Volver a hoy','Back to today')}</button>`:''}`;}
function htmlRotina(iso){
  const hoje=today();const fut=iso>hoje;
  const l=tarefas('rot').filter(t=>rotinaHoje(t,iso)).sort((a,b)=>(a.hora||'99').localeCompare(b.hora||'99')||a.titulo.localeCompare(b.titulo));
  const mov=l.filter(t=>movida(t,iso)&&!rotFeita(t,iso));const reg=l.filter(t=>!mov.includes(t));
  const ex=extrasDia(iso);
  const tot=reg.length+ex.length;const ok=reg.filter(t=>rotFeita(t,iso)).length+ex.filter(e=>e.x.feito).length;
  const naoFeitas=iso<=hoje?reg.filter(t=>!rotFeita(t,iso)).length+ex.filter(e=>!e.x.feito).length:0;
  const dis=h=>fut?h.replace('<input type="checkbox"','<input type="checkbox" disabled'):h;
  return `${navDia(iso,L('Rotina','Rutina','Routine'),L('Rotina de hoje','Rutina de hoy','Today\'s routine'),L('Rotina de ontem','Rutina de ayer','Yesterday\'s routine'),L('Rotina de amanhã','Rutina de mañana','Tomorrow\'s routine'))}
    <div class="card"><div class="prog"><i style="width:${tot?Math.round(ok/tot*100):0}%"></i></div><small style="color:var(--sub)">${ok}/${tot} ${L('feitas','hechas','done')}${fut?' · '+L('dia futuro: só consulta','día futuro: solo consulta','future day: view only'):''}</small></div>
    ${tot?`<div class="list">${reg.map(t=>dis(itemTarefa(t,iso))).join('')}${ex.map(e=>dis(itemExtra(e.t,e.x))).join('')}</div>`:`<div class="empty">${L('Sem tarefas de rotina neste dia.','No hay tareas de rutina este día.','No routine tasks on this day.')}<br>${L('Toque em <b>+</b> e escolha «Rotina diária».','Pulsa <b>+</b> y elige «Rutina diaria».','Tap <b>+</b> and choose «Daily routine».')}</div>`}
    ${mov.length?`<div class="day"><span>↪ ${L('Passadas a outro dia','Pasadas a otro día','Moved to another day')} (${mov.length})</span></div><div class="list">${mov.map(t=>{const x=t.extras.find(y=>y.de===iso);return `<div class="tk done"><div class="tt"><div>${esc(t.titulo)}</div><small>↪ ${quando({data:x.para})}</small></div><button class="ed" data-undo="${t.id}|${x.id}" aria-label="${L('Desfazer','Deshacer','Undo')}">↩︎</button></div>`;}).join('')}</div>`:''}
    ${naoFeitas?`<button class="btn sec" id="rPassar" style="margin-top:10px">📤 ${L('Passar as não feitas para outro dia','Pasar las no hechas a otro día','Move undone ones to another day')} (${naoFeitas})</button>`:''}
    <p class="hint">${L('Só aparecem as rotinas do dia escolhido. Use ‹ › para ver outros dias; pode marcar hoje e dias anteriores. «Passar para outro dia» copia a tarefa só desta vez: a periodicidade não muda e, se no outro dia já houver a mesma rotina, aparecem as duas.','Solo aparecen las rutinas del día elegido. Usa ‹ › para ver otros días; se puede marcar hoy y días anteriores. «Pasar a otro día» lleva la tarea solo esta vez: la periodicidad no cambia y, si ese día ya tiene la misma rutina, salen las dos.','Only the chosen day\'s routines are shown. Use ‹ › for other days; you can tick today and earlier days. «Move to another day» moves the task this time only: the repeat pattern does not change, and if that day already has the same routine both show.')}</p>`;
}
function itemExtra(t,x){const ok=!!x.feito;const sub=['↪ '+L('de','del','from')+' '+quando({data:x.de})];if(ok&&x.feito!==true&&t.partilhada)sub.push('✔ '+esc(x.feito));
  return `<div class="tk ${ok?'done':''}"><input type="checkbox" data-tkx="${t.id}|${x.id}" ${ok?'checked':''} aria-label="${esc(t.titulo)}">
    <div class="tt"><div>${esc(t.titulo)}<span class="chip">${L('só desta vez','solo esta vez','this time only')}</span>${donoTxt(t)}</div><small>${sub.join(' · ')}</small></div>
    <button class="ed" data-undo="${t.id}|${x.id}" aria-label="${L('Desfazer','Deshacer','Undo')}">↩︎</button></div>`;}
function passarRotina(iso){const hoje=today();
  const reg=tarefas('rot').filter(t=>rotinaHoje(t,iso)&&!rotFeita(t,iso)&&!movida(t,iso));const ex=extrasDia(iso).filter(e=>!e.x.feito);
  const amanha=addDiasR(hoje,1);const def=iso<hoje?hoje:amanha;
  openSheet(`<div class="top"><button class="lnk" id="ppC">${L('Cancelar','Cancelar','Cancel')}</button><h2>📤 ${L('Passar para outro dia','Pasar a otro día','Move to another day')}</h2><span style="width:60px"></span></div>
    <label class="f"><small>${L('Para o dia','Al día','To day')}</small><input type="date" id="ppD" value="${def}" min="${hoje}"></label>
    <div class="list">${reg.map(t=>`<label class="tk"><input type="checkbox" data-pp="r|${t.id}" checked><div class="tt"><div>${esc(t.titulo)}</div></div></label>`).join('')}${ex.map(e=>`<label class="tk"><input type="checkbox" data-pp="x|${e.t.id}|${e.x.id}" checked><div class="tt"><div>${esc(e.t.titulo)}</div><small>↪ ${L('de','del','from')} ${quando({data:e.x.de})}</small></div></label>`).join('')}</div>
    <button class="btn" id="ppOk">${L('Passar','Pasar','Move')}</button>
    <p class="hint">${L('Só desta vez: a rotina continua com a sua periodicidade. No dia de origem fica em «Passadas a outro dia» (↩︎ desfaz).','Solo esta vez: la rutina sigue con su periodicidad. En el día de origen queda en «Pasadas a otro día» (↩︎ lo deshace).','This time only: the routine keeps its repeat pattern. On the original day it shows under «Moved to another day» (↩︎ undoes it).')}</p>`);
  $('#ppC').onclick=closeSheet;
  $('#ppOk').onclick=()=>{const d=$('#ppD').value;if(!d||d<hoje){toast(L('Escolha hoje ou um dia futuro','Elige hoy o un día futuro','Choose today or a future day'));return;}
    let n=0;document.querySelectorAll('[data-pp]').forEach(c=>{if(!c.checked)return;const k=c.dataset.pp.split('|');const t=S.tarefas.find(y=>y.id===k[1]);if(!t)return;t.extras=t.extras||[];
      if(k[0]==='r'){if(d===iso)return;t.extras.push({id:'X'+uid(),de:iso,para:d,feito:false});}
      else{const x=t.extras.find(y=>y.id===k[2]);if(!x||d===x.para)return;x.para=d;}
      const lim=isoDate(new Date(Date.now()-60*864e5));t.extras=t.extras.filter(y=>y.para>=lim||!y.feito);guardarT(t);n++;});
    closeSheet();render();toast(n+' '+L('passada(s) para','pasada(s) al','moved to')+' '+quando({data:d}));};
}
const addDiasR=(iso,n)=>{const d=new Date(iso+'T12:00');d.setDate(d.getDate()+n);return isoDate(d);};
function htmlPend(iso){
  const hoje=today();const all=tarefas('pend');const ord=(a,b)=>(a.hora||'99').localeCompare(b.hora||'99')||a.titulo.localeCompare(b.titulo);
  const dia=all.filter(t=>t.data===iso).sort(ord);const ok=dia.filter(t=>t.feito).length;
  const atr=iso===hoje?all.filter(t=>!t.feito&&t.data&&t.data<hoje).sort((a,b)=>(a.data+(a.hora||'99')).localeCompare(b.data+(b.hora||'99'))):[];
  const semData=all.filter(t=>!t.data&&!t.feito).sort(ord);const temFeitas=all.some(t=>t.feito);
  return `${navDia(iso,L('Pendências','Pendientes','To-dos'),L('Pendências de hoje','Pendientes de hoy','Today\'s to-dos'),L('Pendências de ontem','Pendientes de ayer','Yesterday\'s to-dos'),L('Pendências de amanhã','Pendientes de mañana','Tomorrow\'s to-dos'))}
    <div class="card"><div class="prog"><i style="width:${dia.length?Math.round(ok/dia.length*100):0}%"></i></div><small style="color:var(--sub)">${ok}/${dia.length} ${L('feitas','hechas','done')}</small></div>
    ${dia.length?`<div class="list">${dia.map(t=>itemTarefa(t)).join('')}</div>`:`<div class="empty">${L('Sem pendências neste dia.','No hay pendientes este día.','No to-dos on this day.')}<br>${L('Toque em <b>+</b> para criar.','Pulsa <b>+</b> para crear uno.','Tap <b>+</b> to add one.')}</div>`}
    ${atr.length?`<div class="day"><span>⚠️ ${L('Atrasadas','Atrasadas','Overdue')} (${atr.length})</span></div><div class="list">${atr.map(t=>itemTarefa(t)).join('')}</div>`:''}
    ${semData.length?`<div class="day"><span>${L('Sem data','Sin fecha','No date')} (${semData.length})</span></div><div class="list">${semData.map(t=>itemTarefa(t)).join('')}</div>`:''}
    ${temFeitas?`<div style="text-align:right;margin:8px 2px"><button class="lnk" id="tLimpa" style="font-size:13px;padding:0">${L('Apagar concluídas','Borrar hechas','Clear done')}</button></div>`:''}
    <p class="hint">${L('Aparecem as pendências com a data do dia escolhido; em hoje, também as atrasadas. As que não têm data ficam sempre em «Sem data». Use ‹ › para mudar de dia.','Aparecen los pendientes con la fecha del día elegido; en hoy, también los atrasados. Los que no tienen fecha están siempre en «Sin fecha». Usa ‹ › para cambiar de día.','Shows the to-dos dated on the chosen day; on today, also the overdue ones. Undated ones are always under «No date». Use ‹ › to change day.')}</p>`;
}
function htmlCal(){
  const [y,m]=cur.split('-').map(Number);const first=new Date(y,m-1,1);const off=(first.getDay()+6)%7;const nd=new Date(y,m,0).getDate();
  const hojeIso=today();const pend=tarefas('pend').filter(t=>t.data&&ym(t.data)===cur);
  let cells='';const start=new Date(y,m-1,1-off);
  for(let k=0;k<42;k++){const d=new Date(start);d.setDate(start.getDate()+k);const iso=isoDate(d);const out=ym(iso)!==cur;if(k>=35&&out&&d.getDate()<8)break;
    const pl=pend.filter(t=>t.data===iso);const dots=pl.slice(0,4).map(t=>`<i class="${t.feito?'ok':t.partilhada?'sh':''}"></i>`).join('');
    cells+=`<button data-day="${iso}" class="${out?'out':''} ${iso===hojeIso?'hoje':''} ${iso===AG.dia?'sel':''}"><span>${d.getDate()}</span><div class="dots">${dots}</div></button>`;}
  const iso=AG.dia;const dl=tarefas('pend').filter(t=>t.data===iso).sort((a,b)=>(a.hora||'99').localeCompare(b.hora||'99'));
  const rl=tarefas('rot').filter(t=>rotinaHoje(t,iso));
  const dTxt=new Date(iso+'T12:00').toLocaleDateString(locale(),{weekday:'long',day:'numeric',month:'long'});
  const mTxt=new Date(y,m-1,15).toLocaleDateString(locale(),{month:'long',year:'numeric'});
  return `<div class="rnav"><button id="cmA" aria-label="${L('Mês anterior','Mes anterior','Previous month')}">‹</button>
    <div class="rd"><b>${esc(mTxt.charAt(0).toUpperCase()+mTxt.slice(1))}</b></div>
    <button id="cmS" aria-label="${L('Mês seguinte','Mes siguiente','Next month')}">›</button></div>
    ${cur!==ym(hojeIso)?`<button class="btn sec" id="cmH" style="margin:0 0 10px;padding:8px">↩︎ ${L('Voltar ao mês atual','Volver al mes actual','Back to this month')}</button>`:''}
    <div class="cal"><div class="wk">${DSEM().map(x=>`<div>${x}</div>`).join('')}</div><div class="gr" id="calG">${cells}</div></div>
    <div class="day"><span>${esc(dTxt.charAt(0).toUpperCase()+dTxt.slice(1))}</span><button class="lnk" id="tNovoDia" style="font-size:13px;padding:0">＋ ${L('Nova neste dia','Nueva este día','New on this day')}</button></div>
    ${dl.length?`<div class="list">${dl.map(t=>itemTarefa(t)).join('')}</div>`:`<div class="empty" style="padding:14px">${L('Nada planejado neste dia.','Nada planificado este día.','Nothing planned on this day.')}</div>`}
    ${rl.length?`<div class="day"><span>${L('Rotina do dia','Rutina del día','Routine of the day')} (${rl.length})</span></div><div class="list">${rl.map(t=>itemTarefa(t,iso)).join('')}</div>`:''}
    <p class="hint">● ${L('minha','mía','mine')} · <span style="color:#7E57C2">●</span> ${L('compartilhada','compartida','shared')} · <span style="color:#9AA0A6">●</span> ${L('concluída','hecha','done')}. ${L('Use ‹ › por cima do calendário para mudar de mês.','Usa ‹ › encima del calendario para cambiar de mes.','Use ‹ › above the calendar to change month.')}</p>`;
}
function bindTarefas(){
  document.querySelectorAll('[data-tk]').forEach(c=>c.onchange=()=>{const t=S.tarefas.find(x=>x.id===c.dataset.tk);if(!t)return;
    if(t.tipo==='rot'){const iso=c.dataset.iso||today();t.feitos=t.feitos||{};if(c.checked)t.feitos[iso]=S.quem||true;else delete t.feitos[iso];
      const lim=isoDate(new Date(Date.now()-60*864e5));Object.keys(t.feitos).forEach(k=>{if(k<lim)delete t.feitos[k];});}
    else{t.feito=c.checked;t.feitoEm=c.checked?new Date().toISOString():'';t.feitoPor=c.checked?(S.quem||''):'';}
    guardarT(t);render();});
  document.querySelectorAll('[data-te]').forEach(b=>b.onclick=()=>editTarefa(S.tarefas.find(x=>x.id===b.dataset.te)));
  document.querySelectorAll('[data-foto]').forEach(i=>i.onclick=()=>{const t=S.tarefas.find(y=>y.id===i.dataset.foto);if(t&&t.foto)verFoto(t.foto);});
  document.querySelectorAll('[data-tkx]').forEach(c=>c.onchange=()=>{const [tid,xid]=c.dataset.tkx.split('|');const t=S.tarefas.find(y=>y.id===tid);const x=t&&(t.extras||[]).find(y=>y.id===xid);if(!x)return;
    x.feito=c.checked?(S.quem||true):false;guardarT(t);render();});
  document.querySelectorAll('[data-undo]').forEach(b=>b.onclick=()=>{const [tid,xid]=b.dataset.undo.split('|');const t=S.tarefas.find(y=>y.id===tid);if(!t)return;
    confirmBox(L('Desfazer: a tarefa volta ao dia de origem?','¿Deshacer: la tarea vuelve a su día de origen?','Undo: move the task back to its original day?'),()=>{t.extras=(t.extras||[]).filter(y=>y.id!==xid);guardarT(t);closeSheet();render();});});
  if($('#rPassar'))$('#rPassar').onclick=()=>passarRotina(AG.rot||today());
  if($('#calG'))$('#calG').onclick=e=>{const b=e.target.closest('button');if(!b)return;AG.dia=b.dataset.day;if(ym(AG.dia)!==cur)cur=ym(AG.dia);render();};
  if($('#tNovoDia'))$('#tNovoDia').onclick=()=>editTarefa(null,{tipo:'pend',data:AG.dia});
  if($('#tLimpa'))$('#tLimpa').onclick=()=>confirmBox(L('Apagar as pendências concluídas?','¿Borrar los pendientes hechos?','Delete completed to-dos?'),()=>{
    const fe=S.tarefas.filter(t=>t.tipo==='pend'&&t.feito&&visivel(t));const minhas=fe.filter(souDono),outras=fe.filter(t=>!souDono(t));
    S.tarefas=S.tarefas.filter(t=>!minhas.includes(t));
    if(outras.length){S.ui.tOcultas=[...new Set([...(S.ui.tOcultas||[]),...outras.map(t=>t.id)])];}
    S.ui.tOcultas=(S.ui.tOcultas||[]).filter(id=>S.tarefas.some(t=>t.id===id));
    save();closeSheet();render();
    toast(L('Apagadas: ','Borradas: ','Deleted: ')+minhas.length+(outras.length?' · '+L('ocultas neste celular (são de ','ocultas en este móvil (son de ','hidden on this phone (owned by ')+[...new Set(outras.map(t=>t.donoNome||'?'))].join(', ')+'): '+outras.length:''));});
  if($('#tIcsAll'))$('#tIcsAll').onclick=()=>{const l=tarefas('pend').filter(t=>!t.feito&&t.data&&t.data>=today());if(!l.length){toast(L('Sem pendências com data futura','Sin pendientes con fecha futura','No upcoming dated to-dos'));return;}abrirIcs(l,'mi-casa-tarefas.ics');};
}
function novaTarefa(){editTarefa(null,{tipo:AG.aba==='hoje'?'rot':'pend',data:AG.aba==='cal'?AG.dia:AG.aba==='pend'?(AG.pdia||today()):'',desde:AG.aba==='hoje'&&AG.rot&&AG.rot>today()?AG.rot:undefined});}
function editTarefa(t,preset){
  tInit();const novo=!t;const meu=novo||souDono(t);
  const E={...(t||{tipo:'pend',titulo:'',nota:'',data:'',hora:'',aviso:'15',partilhada:false,dias:[]}),...(preset||{})};
  if(E.tipo==='rot'&&!E.dias)E.dias=[];
  const avisos=[['',L('Sem aviso','Sin aviso','No reminder')],['0',L('Na hora','A la hora','At time')],['15','15 min'],['30','30 min'],['60','1 h'],['120','2 h'],['1440',L('1 dia antes','1 día antes','1 day before')]];
  const draw=()=>{
    openSheet(`<div class="top"><button class="lnk" id="teC">${L('Cancelar','Cancelar','Cancel')}</button><h2>${novo?L('Nova tarefa','Nueva tarea','New task'):L('Editar tarefa','Editar tarea','Edit task')}</h2><button class="lnk" id="teS"><b>${L('Guardar','Guardar','Save')}</b></button></div>
    ${novo?`<div class="seg" id="teT"><button data-t="pend" class="${E.tipo==='pend'?'on':''}">📌 ${L('Pendência','Pendiente','To-do')}</button><button data-t="rot" class="${E.tipo==='rot'?'on':''}">☑️ ${L('Rotina diária','Rutina diaria','Daily routine')}</button></div>`:''}
    <label class="f"><small>${L('Título','Título','Title')}</small><input id="teN" value="${esc(E.titulo)}" placeholder="${E.tipo==='rot'?L('ex.: Lavar a louça','ej.: Fregar los platos','e.g. Do the dishes'):L('ex.: Pagar o IBI','ej.: Pagar el IBI','e.g. Pay property tax')}" ${meu?'':'readonly'}></label>
    ${E.tipo==='pend'?`<div class="row2"><label class="f"><small>${L('Data','Fecha','Date')}</small><input type="date" id="teD" value="${esc(E.data||'')}"></label><label class="f"><small>${L('Hora','Hora','Time')}</small><input type="time" id="teH" value="${esc(E.hora||'')}"></label></div>
      <label class="f"><small>🔔 ${L('Lembrete','Recordatorio','Reminder')}</small><select id="teA">${avisos.map(a=>`<option value="${a[0]}" ${String(E.aviso??'')===a[0]?'selected':''}>${a[1]}</option>`).join('')}</select></label>`
    :`<div class="seg" id="teR" style="margin:4px 0 8px"><button type="button" data-r="sem" class="${(+E.cada||0)>1?'':'on'}">📆 ${L('Dias da semana','Días de la semana','Weekdays')}</button><button type="button" data-r="cada" class="${(+E.cada||0)>1?'on':''}">🔁 ${L('A cada X dias','Cada X días','Every X days')}</button></div>
      ${(+E.cada||0)>1?`<div class="row2"><label class="f"><small>${L('Repetir a cada (dias)','Repetir cada (días)','Repeat every (days)')}</small><input type="number" id="teK" min="2" max="365" inputmode="numeric" value="${+E.cada}"></label><label class="f"><small>${L('A partir de','A partir del','Starting')}</small><input type="date" id="teI0" value="${esc(E.desde||today())}"></label></div>`
      :`<div class="f"><small>${L('Dias da semana (nenhum = todos)','Días de la semana (ninguno = todos)','Weekdays (none = every day)')}</small><div class="daysel" id="teW">${DSEM().map((d,k)=>`<button type="button" data-w="${k+1}" class="${E.dias.includes(k+1)?'on':''}">${d}</button>`).join('')}</div></div>`}
      <label class="f"><small>${L('Hora (opcional)','Hora (opcional)','Time (optional)')}</small><input type="time" id="teH" value="${esc(E.hora||'')}"></label>`}
    <label class="f"><small>${L('Nota','Nota','Note')}</small><textarea id="teO" rows="2">${esc(E.nota||'')}</textarea></label>
    ${E.tipo==='pend'?`<div class="f"><small>📷 ${L('Foto ou imagem','Foto o imagen','Photo or image')}</small>
      ${E.foto?`<img src="${E.foto}" id="teFv" alt="" style="display:block;max-width:100%;max-height:220px;border-radius:10px;margin:6px 0;cursor:zoom-in">
        <div style="display:flex;gap:14px"><button type="button" class="lnk" id="teFc" style="padding:0">🔄 ${L('Trocar','Cambiar','Change')}</button><button type="button" class="lnk" id="teFx" style="padding:0;color:var(--red)">✕ ${L('Tirar','Quitar','Remove')}</button></div>`
      :`<button type="button" class="btn sec" id="teFc" style="margin:6px 0 0">📷 ${L('Adicionar foto','Añadir foto','Add photo')}</button>`}
      <input type="file" id="teF" accept="image/*" style="display:none"></div>`:''}
    ${meu?`<div class="sw"><span>👫 ${L('Compartilhar com','Compartir con','Share with')} ${S.quem==='Taciana'?'Rodrigo':'Taciana'}<br><small style="color:var(--sub)">${L('Aparece na lista e no calendário dos dois','Aparece en la lista y el calendario de los dos','Shows in both lists and calendars')}</small></span><input type="checkbox" id="teP" ${E.partilhada?'checked':''}></div>`:`<p class="hint">${L('Tarefa de','Tarea de','Task by')} ${esc(E.donoNome||'')} · ${L('compartilhada com você: pode marcar como feita e mudar data/hora.','compartida contigo: puedes marcarla como hecha y cambiar fecha/hora.','shared with you: you can tick it and change date/time.')}</p>`}
    <button class="btn" id="teS2">${L('Guardar','Guardar','Save')}</button>
    ${!novo&&meu?`<button class="btn del" id="teX">${L('Eliminar tarefa','Eliminar tarea','Delete task')}</button>`:''}
    ${!(typeof FB!=='undefined'&&FB&&FB.user)?`<p class="hint">${L('Sem sincronização, as tarefas ficam só neste celular e «compartilhar» só tem efeito depois de ligar a sincronização (Mais → Sincronização).','Sin sincronización, las tareas quedan solo en este móvil y «compartir» solo funciona tras activar la sincronización (Más → Sincronización).','Without sync, tasks stay on this phone and «share» only works once sync is on (More → Sync).')}</p>`:''}`);
    const grab=()=>{E.titulo=$('#teN').value.trim();E.nota=$('#teO').value.trim();if($('#teD'))E.data=$('#teD').value;if($('#teH'))E.hora=$('#teH').value;if($('#teA'))E.aviso=$('#teA').value;if($('#teP'))E.partilhada=$('#teP').checked;if($('#teK'))E.cada=Math.max(2,Math.min(365,parseInt($('#teK').value,10)||2));if($('#teI0'))E.desde=$('#teI0').value||today();};
    $('#teC').onclick=closeSheet;
    if($('#teFc'))$('#teFc').onclick=()=>{grab();$('#teF').click();};
    if($('#teF'))$('#teF').onchange=async()=>{const f=$('#teF').files[0];if(!f)return;try{E.foto=await fotoReduzida(f);draw();}catch(e){toast(L('Não foi possível ler a imagem','No se pudo leer la imagen','Could not read the image'));}};
    if($('#teFx'))$('#teFx').onclick=()=>{grab();delete E.foto;draw();};
    if($('#teFv'))$('#teFv').onclick=()=>verFoto(E.foto);
    if($('#teT'))$('#teT').onclick=e=>{const b=e.target.closest('button');if(!b)return;grab();E.tipo=b.dataset.t;E.dias=E.dias||[];draw();};
    if($('#teR'))$('#teR').onclick=e=>{const b=e.target.closest('button');if(!b)return;grab();if(b.dataset.r==='cada'){E.cada=(+E.cada||0)>1?E.cada:2;E.desde=E.desde||today();}else E.cada=0;draw();};
    if($('#teW'))$('#teW').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.w;E.dias=E.dias.includes(k)?E.dias.filter(x=>x!==k):E.dias.concat(k).sort();b.classList.toggle('on');};
    const ok=()=>{grab();if(!E.titulo){toast(L('Escreva o título','Escribe el título','Enter a title'));return;}
      if(novo){const n={id:'T'+uid(),tipo:E.tipo,titulo:E.titulo,nota:E.nota,dono:meuId(),donoNome:S.quem||'',partilhada:!!E.partilhada,criado:new Date().toISOString(),ver:0};
        if(E.tipo==='pend'){Object.assign(n,{data:E.data||'',hora:E.hora||'',aviso:E.aviso,feito:false});if(E.foto)n.foto=E.foto;}else Object.assign(n,{dias:(+E.cada||0)>1?[]:(E.dias||[]),cada:(+E.cada||0)>1?+E.cada:0,hora:E.hora||'',feitos:{},desde:(+E.cada||0)>1?(E.desde||today()):today()});
        S.tarefas.push(n);guardarT(n);toast(L('Tarefa criada','Tarea creada','Task created'));if(n.tipo==='pend'&&n.data){AG.dia=n.data;}}
      else{const x=S.tarefas.find(y=>y.id===t.id);if(!x)return;
        if(meu)Object.assign(x,{titulo:E.titulo,nota:E.nota,partilhada:!!E.partilhada});else x.nota=E.nota;
        if(x.tipo==='pend'&&meu){if(E.foto)x.foto=E.foto;else delete x.foto;}
        if(x.tipo==='pend'){const mud=x.data!==E.data||x.hora!==E.hora||String(x.aviso)!==String(E.aviso);Object.assign(x,{data:E.data||'',hora:E.hora||'',aviso:E.aviso});if(mud)delete x.avisado;}
        else{Object.assign(x,{dias:(+E.cada||0)>1?[]:(E.dias||[]),cada:(+E.cada||0)>1?+E.cada:0,hora:E.hora||''});if((+E.cada||0)>1)x.desde=E.desde||x.desde||today();}
        guardarT(x);toast(L('Tarefa guardada','Tarea guardada','Task saved'));}
      closeSheet();render();if(typeof verAvisos==='function')verAvisos();};
    $('#teS').onclick=$('#teS2').onclick=ok;
    if($('#teI'))$('#teI').onclick=()=>{grab();if(!E.data){toast(L('Indique a data','Indica la fecha','Set a date'));return;}abrirIcs([{...E,id:E.id||('T'+Date.now())}],'tarefa.ics');};
    if($('#teX'))$('#teX').onclick=()=>confirmBox(L('Eliminar esta tarefa?','¿Eliminar esta tarea?','Delete this task?'),()=>{S.tarefas=S.tarefas.filter(y=>y.id!==t.id);save();closeSheet();render();});
  };
  draw();
}

/* ---------------- foto da pendência: reduzida a 900 px e JPEG ~70 % (cabe no Firestore e no telemóvel) ---------------- */
function fotoReduzida(file){return new Promise((ok,ko)=>{const u=URL.createObjectURL(file);const im=new Image();
  im.onload=()=>{const M=900;const k=Math.min(1,M/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');
    c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);
    let q=.7,d=c.toDataURL('image/jpeg',q);while(d.length>350000&&q>.35){q-=.1;d=c.toDataURL('image/jpeg',q);}ok(d);};
  im.onerror=()=>{URL.revokeObjectURL(u);ko(new Error('img'));};im.src=u;});}
function verFoto(src){const ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:99;display:flex;align-items:center;justify-content:center';
  ov.innerHTML=`<img src="${src}" style="max-width:100%;max-height:100%">`;ov.onclick=()=>ov.remove();document.body.appendChild(ov);}
/* ---------------- calendário do iPhone (.ics com alarme) — já não se usa na app ---------------- */
function icsTxt(lista){
  const e=s=>String(s||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
  const st=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  const L2=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Mi Casa//Tarefas//PT','CALSCALE:GREGORIAN','METHOD:PUBLISH'];
  lista.forEach(t=>{const d=t.data.replace(/-/g,'');
    L2.push('BEGIN:VEVENT','UID:'+t.id+'@mi-casa','DTSTAMP:'+st,'SUMMARY:'+e(t.titulo));
    if(t.hora){const h=t.hora.replace(':','')+'00';const fim=new Date(t.data+'T'+t.hora);fim.setMinutes(fim.getMinutes()+30);
      L2.push('DTSTART:'+d+'T'+h,'DTEND:'+isoDate(fim).replace(/-/g,'')+'T'+pad(fim.getHours())+pad(fim.getMinutes())+'00');}
    else{const n=new Date(t.data+'T12:00');n.setDate(n.getDate()+1);L2.push('DTSTART;VALUE=DATE:'+d,'DTEND;VALUE=DATE:'+isoDate(n).replace(/-/g,''));}
    if(t.nota)L2.push('DESCRIPTION:'+e(t.nota));
    if(t.aviso!==''&&t.aviso!=null){const mins=+t.aviso;L2.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+e(t.titulo),
      t.hora?('TRIGGER:-PT'+mins+'M'):('TRIGGER:'+(mins>=1440?'-PT15H':'PT9H')),'END:VALARM');}
    L2.push('END:VEVENT');});
  L2.push('END:VCALENDAR');return L2.join('\r\n')+'\r\n';
}
function abrirIcs(lista,nome){
  const txt=icsTxt(lista);
  // iPhone: abrir o .ics mostra «Adicionar ao Calendário»; noutros sistemas descarrega o ficheiro
  const blob=new Blob([txt],{type:'text/calendar'});const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=nome;a.rel='noopener';
  if(/iPhone|iPad|iPod/.test(navigator.userAgent)){a.removeAttribute('download');a.target='_blank';}
  document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(url);a.remove();},60000);
  toast(L('Calendário: confirme «Adicionar»','Calendario: confirma «Añadir»','Calendar: confirm «Add»'));
}

/* ---------------- avisos com a app aberta ---------------- */
function momentoAviso(t){if(t.tipo!=='pend'||t.feito||!t.data||t.aviso===''||t.aviso==null)return null;
  const base=new Date(t.data+'T'+(t.hora||'09:00'));const mins=t.hora?(+t.aviso||0):((+t.aviso||0)>=1440?1440:0);return new Date(base.getTime()-mins*60000);}
function avisosDevidos(){const n=Date.now();return tarefas('pend').filter(t=>{const m=momentoAviso(t);return m&&m.getTime()<=n&&n-m.getTime()<7*864e5&&t.avisado!==m.toISOString();});}
function avisosPendentesHtml(){const l=avisosDevidos();if(!l.length)return '';
  return `<div class="alertbar">🔔 <b>${L('Lembretes','Recordatorios','Reminders')}:</b> ${l.slice(0,3).map(t=>esc(t.titulo)+' <small>('+quando(t)+')</small>').join(' · ')} <button class="lnk" id="avOk" style="font-size:13px;padding:0 0 0 6px">${L('Visto','Visto','Got it')}</button></div>`;}
document.addEventListener('click',e=>{if(e.target&&e.target.id==='avOk'){avisosDevidos().forEach(t=>{t.avisado=momentoAviso(t).toISOString();});save();render();}});
let SWREG=null;
async function swRegistar(){if(!('serviceWorker' in navigator))return null;try{SWREG=await navigator.serviceWorker.register('sw.js');}catch(e){SWREG=null;}return SWREG;}
// espera que o service worker fique ativo (no iPhone o 1.º registo demora uns segundos)
async function swPronto(ms=8000){if(!('serviceWorker' in navigator))return null;
  try{return await Promise.race([navigator.serviceWorker.ready,new Promise(r=>setTimeout(()=>r(null),ms))]);}catch(e){return null;}}
function avisosOk(){return !!(S.ui&&S.ui.avisos)&&('Notification' in window)&&Notification.permission==='granted';}
async function ativarAvisos(){
  const standalone=window.navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
  if(!('Notification' in window)){
    toast(standalone?L('Este iPhone não permite avisos (precisa de iOS 16.4 ou superior).','Este iPhone no permite avisos (necesita iOS 16.4 o superior).','This iPhone does not allow notifications (needs iOS 16.4 or later).')
      :L('Abra a app pelo ícone Mi Casa da tela de início (não pelo Safari) e volte a tocar em Ativar.','Abre la app desde el icono Mi Casa de la pantalla de inicio (no desde Safari) y vuelve a pulsar Activar.','Open the app from the Mi Casa Home Screen icon (not Safari) and tap Turn on again.'));return;}
  // o pedido de permissão tem de ser o primeiro passo do toque (regra do iPhone)
  const p=await Notification.requestPermission();
  S.ui.avisos=p==='granted';save();if(typeof render==='function')render();
  if(p!=='granted'){toast(L('Avisos não autorizados: Ajustes do iPhone → Notificações → Mi Casa','Avisos no autorizados: Ajustes del iPhone → Notificaciones → Mi Casa','Notifications not allowed: iPhone Settings → Notifications → Mi Casa'));return;}
  await swRegistar();
  toast(L('Avisos ativados','Avisos activados','Notifications on'));
  setTimeout(avisoTeste,1500);
}
async function avisoTeste(){
  const r=await notificar({id:'teste'+Date.now(),titulo:L('Aviso de teste','Aviso de prueba','Test notification'),data:today(),hora:'',nota:'Mi Casa'},true);
  if(r!=='ok')toast(L('O aviso de teste não pôde ser mostrado: ','No se pudo mostrar el aviso de prueba: ','Test notification failed: ')+r);
}
async function notificar(t,teste){const txt=quando(t)+(t.nota?' · '+t.nota:'');
  if(!avisosOk()){toast('🔔 '+t.titulo);return 'sem permissão';}
  try{await swRegistar();const r=await swPronto();
    if(r&&r.showNotification){await r.showNotification('🔔 '+t.titulo,{body:txt,tag:t.id,icon:'icon-192.png'});return 'ok';}
    if(!teste)toast('🔔 '+t.titulo);return 'service worker não ficou ativo';
  }catch(e){if(!teste)toast('🔔 '+t.titulo);return (e&&e.message)||String(e);}
}
let avisoMostrado={};
function verAvisos(){const n=Date.now();tarefas('pend').forEach(t=>{const m=momentoAviso(t);if(!m)return;const k=t.id+m.toISOString();
  if(m.getTime()<=n&&n-m.getTime()<10*60000&&!avisoMostrado[k]&&t.avisado!==m.toISOString()){avisoMostrado[k]=1;notificar(t);}});}
setInterval(verAvisos,30000);setTimeout(verAvisos,3000);
if(S.ui&&S.ui.avisos)swRegistar();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){verAvisos();if(view==='home'||view==='agenda')render();}});
