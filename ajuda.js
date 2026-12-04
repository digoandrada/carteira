/* =====================================================================
   Mi Casa · Ajuda interativa: tópicos com pesquisa, manual por capítulos,
   tour guiado e downloads (PDF). Textos em pt-BR / es / en.
   ===================================================================== */
'use strict';
const DOCS=[
  {f:'docs/Manual_MiCasa_v3.0.pdf',t:['Manual completo (PDF)','Manual completo (PDF)','Full manual (PDF)']},
  {f:'docs/Guia_rapida_1_Exportar_e_importar.pdf',t:['Guia rápida 1 · Exportar e importar no Excel','Guía rápida 1 · Exportar e importar en el Excel','Quick guide 1 · Export and import into Excel']},
  {f:'docs/Guia_rapida_2_Registrar_movimiento.pdf',t:['Guia rápida 2 · Registrar um movimento','Guía rápida 2 · Registrar un movimiento','Quick guide 2 · Record a transaction']},
  {f:'docs/Guia_rapida_4_Calendario_y_tareas.pdf',t:['Guia rápida 4 · Calendário e tarefas','Guía rápida 4 · Calendario y tareas','Quick guide 4 · Calendar and tasks']},
];
/* [ícone, [títulos pt,es,en], [corpos pt,es,en]] */
const HELP=[
['🚀',['Primeiros passos','Primeros pasos','Getting started'],[
`<ol><li>Abra a app no Safari e toque em <b>Compartilhar → Adicionar à Tela de Início</b>.</li><li>Abra a app pelo ícone <b>Mi Casa</b> e escolha quem usa o celular (Rodrigo ou Taciana).</li><li>Em <b>Mais → Ajustes</b> escolha o idioma e a aparência (claro, escuro ou automático).</li><li>Se usam a nuvem, ligue a sincronização em <b>Mais → Sincronização</b>.</li></ol>`,
`<ol><li>Abre la app en Safari y pulsa <b>Compartir → Añadir a la pantalla de inicio</b>.</li><li>Abre la app desde el icono <b>Mi Casa</b> y elige quién usa el móvil (Rodrigo o Taciana).</li><li>En <b>Más → Ajustes</b> elige el idioma y la apariencia (claro, oscuro o automático).</li><li>Si usáis la nube, activa la sincronización en <b>Más → Sincronización</b>.</li></ol>`,
`<ol><li>Open the app in Safari and tap <b>Share → Add to Home Screen</b>.</li><li>Open the app from the <b>Mi Casa</b> icon and choose who uses the phone (Rodrigo or Taciana).</li><li>In <b>More → Settings</b> choose the language and the appearance (light, dark or automatic).</li><li>If you use the cloud, turn on sync in <b>More → Sync</b>.</li></ol>`]],
['🏠',['Início (portada)','Inicio (portada)','Home screen'],[
`A portada reúne os seis apartados: <b>Carteira</b>, <b>Registros</b>, <b>Estatísticas</b>, <b>Orçamento</b>, <b>Calendário e tarefas</b> e <b>Mercado</b>. Toque num cartão para entrar. A barra inferior tem só <b>Início</b> (volta à portada) e <b>Mais</b> (ajuda, exportar, sincronização, ajustes).`,
`La portada reúne los seis apartados: <b>Cartera</b>, <b>Registro</b>, <b>Estadística</b>, <b>Presupuesto</b>, <b>Calendario y tareas</b> y <b>Mercado</b>. Pulsa una tarjeta para entrar. La barra inferior tiene solo <b>Inicio</b> (vuelve a la portada) y <b>Más</b> (ayuda, exportar, sincronización, ajustes).`,
`The home screen gathers the six sections: <b>Wallet</b>, <b>Records</b>, <b>Statistics</b>, <b>Budget</b>, <b>Calendar and tasks</b> and <b>Groceries</b>. Tap a card to open it. The bottom bar only has <b>Home</b> (back to the home screen) and <b>More</b> (help, export, sync, settings).`]],
['💳',['Carteira: contas e cartões','Cartera: cuentas y tarjetas','Wallet: accounts and cards'],[
`<ul><li><b>Receitas</b> = saldo da Conta / débito no fim do mês anterior + receitas do mês; <b>Saldo</b> = Receitas − Gastos.</li><li>Cada conta ou cartão tem o seu cartão com o saldo; <b>＋ Registar</b> abre um movimento já com essa conta.</li><li>✎ edita nome, tipo, saldo inicial (no cartão: <b>dívida</b>), cor e ícone.</li><li>Total = contas e fundos − dívida dos cartões.</li></ul>`,
`<ul><li><b>Ingresos</b> = saldo de Conta / débito al final del mes anterior + ingresos del mes; <b>Saldo</b> = Ingresos − Gastos.</li><li>Cada cuenta o tarjeta tiene su tarjeta con el saldo; <b>＋ Registrar</b> abre un movimiento con esa cuenta.</li><li>✎ edita nombre, tipo, saldo inicial (en la tarjeta: <b>deuda</b>), color e icono.</li><li>Total = cuentas y fondos − deuda de las tarjetas.</li></ul>`,
`<ul><li><b>Income</b> = balance of Conta / débito at the end of last month + this month's income; <b>Balance</b> = Income − Spending.</li><li>Each account or card has its own card with the balance; <b>＋ Add</b> opens a transaction with that account.</li><li>✎ edits name, type, opening balance (for a card: <b>debt</b>), colour and icon.</li><li>Total = accounts and funds − card debt.</li></ul>`]],
['➕',['Registrar um movimento','Registrar un movimiento','Recording a transaction'],[
`<ol><li>Toque em <b>+</b> → <b>Registo manual</b> (ou 📷 para ler um ticket).</li><li>Escolha <b>Despesa</b>, <b>Receita</b> ou <b>Transferência</b> e escreva o valor.</li><li>Categoria, conta e data → <b>Guardar</b>.</li></ol><b>Transferência</b>: «Sai de» = origem, «Entra em» = destino (pagar o cartão: da Conta / débito para o cartão). <b>Compra parcelada</b>: total, nº de parcelas e periodicidade (mensal, bimestral, trimestral, semestral ou anual).`,
`<ol><li>Pulsa <b>+</b> → <b>Registro manual</b> (o 📷 para leer un ticket).</li><li>Elige <b>Gasto</b>, <b>Ingreso</b> o <b>Transferencia</b> y escribe el importe.</li><li>Categoría, cuenta y fecha → <b>Guardar</b>.</li></ol><b>Transferencia</b>: «Sale de» = origen, «Entra en» = destino (pagar la tarjeta: de Conta / débito a la tarjeta). <b>Compra a plazos</b>: total, número de cuotas y periodicidad (mensual, bimestral, trimestral, semestral o anual).`,
`<ol><li>Tap <b>+</b> → <b>Manual entry</b> (or 📷 to read a receipt).</li><li>Choose <b>Expense</b>, <b>Income</b> or <b>Transfer</b> and type the amount.</li><li>Category, account and date → <b>Save</b>.</li></ol><b>Transfer</b>: «From» = source, «To» = destination (paying the card: from Conta / débito to the card). <b>Instalments</b>: total, number of instalments and frequency (monthly, every 2, 3, 6 or 12 months).`]],
['🧾',['Ler um ticket de compra','Leer un ticket de compra','Reading a receipt'],[
`<ol><li><b>+</b> → 📷 <b>Fotografar / escolher ticket</b>.</li><li>Enquadre o ticket inteiro; o marco fica verde quando é detetado.</li><li>Ajuste o recorte e toque em <b>Ler o ticket</b>.</li><li>Escolha <b>Supermercado</b> (artigos e preços) ou <b>Outro gasto</b>.</li><li>Reveja nomes e preços: a app aprende os nomes que corrigir.</li></ol>`,
`<ol><li><b>+</b> → 📷 <b>Fotografiar / elegir ticket</b>.</li><li>Encuadra el ticket entero; el marco se pone verde cuando lo detecta.</li><li>Ajusta el recorte y pulsa <b>Leer el ticket</b>.</li><li>Elige <b>Supermercado</b> (artículos y precios) u <b>Otro gasto</b>.</li><li>Revisa nombres y precios: la app aprende los nombres que corrijas.</li></ol>`,
`<ol><li><b>+</b> → 📷 <b>Take / choose receipt photo</b>.</li><li>Frame the whole receipt; the frame turns green when it is detected.</li><li>Adjust the crop and tap <b>Read receipt</b>.</li><li>Choose <b>Supermarket</b> (items and prices) or <b>Other expense</b>.</li><li>Check names and prices: the app learns the names you correct.</li></ol>`]],
['📋',['Registros, Estatísticas e Orçamento','Registro, Estadística y Presupuesto','Records, Statistics and Budget'],[
`<ul><li><b>Registros</b>: todos os movimentos do mês, por dia, com pesquisa. Toque num para editar ou eliminar.</li><li><b>Estatísticas</b>: gastos por categoria, por conta e evolução de 6 meses.</li><li><b>Orçamento</b>: meta de cada categoria e quanto falta; toque numa categoria para mudar a meta.</li><li>Use ‹ › no topo para mudar de mês.</li></ul>`,
`<ul><li><b>Registro</b>: todos los movimientos del mes, por día, con búsqueda. Pulsa uno para editarlo o eliminarlo.</li><li><b>Estadística</b>: gastos por categoría, por cuenta y evolución de 6 meses.</li><li><b>Presupuesto</b>: meta de cada categoría y lo que queda; pulsa una categoría para cambiar la meta.</li><li>Usa ‹ › arriba para cambiar de mes.</li></ul>`,
`<ul><li><b>Records</b>: all transactions of the month, by day, with search. Tap one to edit or delete it.</li><li><b>Statistics</b>: spending by category, by account and 6-month trend.</li><li><b>Budget</b>: target per category and what is left; tap a category to change its target.</li><li>Use ‹ › at the top to change month.</li></ul>`]],
['📅',['Calendário e tarefas','Calendario y tareas','Calendar and tasks'],[
`Três separadores:<ul><li><b>☑️ Rotina</b>: check list diário das tarefas de casa; recomeça todos os dias. Pode escolher os dias da semana.</li><li><b>📌 Pendências</b>: tarefas com check, com ou sem data e hora.</li><li><b>🗓️ Calendário</b>: mês a mês, com pontos nos dias com pendências; toque num dia para ver o detalhe.</li></ul>Toque em <b>+</b> para criar. Cada pessoa vê só as suas tarefas; marque <b>Compartilhar</b> para aparecer também na lista e no calendário do outro.`,
`Tres pestañas:<ul><li><b>☑️ Rutina</b>: check list diario de las tareas de casa; se reinicia cada día. Puedes elegir los días de la semana.</li><li><b>📌 Pendientes</b>: tareas con check, con o sin fecha y hora.</li><li><b>🗓️ Calendario</b>: mes a mes, con puntos en los días con pendientes; pulsa un día para ver el detalle.</li></ul>Pulsa <b>+</b> para crear. Cada persona ve solo sus tareas; marca <b>Compartir</b> para que aparezca también en la lista y el calendario del otro.`,
`Three tabs:<ul><li><b>☑️ Routine</b>: daily checklist of house chores; it restarts every day. You can choose the weekdays.</li><li><b>📌 To-dos</b>: tasks with a check box, with or without date and time.</li><li><b>🗓️ Calendar</b>: month by month, with dots on days with to-dos; tap a day to see the detail.</li></ul>Tap <b>+</b> to create. Each person only sees their own tasks; tick <b>Share</b> so it also appears in the other person's list and calendar.`]],
['🔔',['Lembretes','Recordatorios','Reminders'],[
`<ul><li>Numa pendência com data e hora, escolha <b>Lembrete</b> (na hora, 15 min, 1 h, 1 dia antes…).</li><li><b>Adicionar ao calendário do iPhone</b>: o Calendário do iPhone avisa à hora marcada, mesmo com a app fechada.</li><li>Com a app aberta, a app também avisa (ative em <b>Mais → Avisos das tarefas</b>). Os lembretes que passaram aparecem na portada até tocar em «Visto».</li><li>Se mudar a data na app, volte a adicioná-la ao calendário do iPhone.</li></ul>`,
`<ul><li>En un pendiente con fecha y hora, elige <b>Recordatorio</b> (a la hora, 15 min, 1 h, 1 día antes…).</li><li><b>Añadir al calendario del iPhone</b>: el Calendario del iPhone avisa a la hora marcada, aunque la app esté cerrada.</li><li>Con la app abierta, la app también avisa (actívalo en <b>Más → Avisos de las tareas</b>). Los recordatorios pasados aparecen en la portada hasta pulsar «Visto».</li><li>Si cambias la fecha en la app, vuelve a añadirla al calendario del iPhone.</li></ul>`,
`<ul><li>In a to-do with date and time, choose a <b>Reminder</b> (at time, 15 min, 1 h, 1 day before…).</li><li><b>Add to iPhone calendar</b>: the iPhone Calendar alerts you at the set time, even with the app closed.</li><li>With the app open, the app also alerts you (turn it on in <b>More → Task reminders</b>). Past reminders show on the home screen until you tap «Got it».</li><li>If you change the date in the app, add it to the iPhone calendar again.</li></ul>`]],
['📤',['Exportar para o Excel','Exportar al Excel','Export to Excel'],[
`<ol><li><b>Mais → Exportar para o Excel</b>: confira as datas e toque em <b>Exportar ficheiro CSV</b>.</li><li>Guarde o CSV no OneDrive.</li><li>No Excel PLANO_FINANCEIRO: aba <b>INICIO → Importar movimentos da app</b>.</li></ol>O CSV leva os gastos, os preços dos tickets (LISTA DE COMPRAS) e a lista de contas («Pago com»). Importar duas vezes não duplica.`,
`<ol><li><b>Más → Exportar al Excel</b>: revisa las fechas y pulsa <b>Exportar archivo CSV</b>.</li><li>Guarda el CSV en OneDrive.</li><li>En el Excel PLANO_FINANCEIRO: pestaña <b>INICIO → Importar movimentos da app</b>.</li></ol>El CSV lleva los gastos, los precios de los tickets (LISTA DE COMPRAS) y la lista de cuentas («Pago com»). Importar dos veces no duplica.`,
`<ol><li><b>More → Export to Excel</b>: check the dates and tap <b>Export CSV file</b>.</li><li>Save the CSV to OneDrive.</li><li>In the PLANO_FINANCEIRO workbook: <b>INICIO</b> sheet → <b>Importar movimentos da app</b>.</li></ol>The CSV carries expenses, receipt prices (LISTA DE COMPRAS) and the account list («Pago com»). Importing twice does not duplicate anything.`]],
['☁️',['Sincronização e privacidade','Sincronización y privacidad','Sync and privacy'],[
`Com a sincronização (Firebase) ligada, movimentos, contas, categorias, compras e listas são partilhados entre os dois celulares em segundos. As <b>tarefas</b> são privadas de cada um: só as marcadas como <b>compartilhadas</b> chegam ao outro. Ligar: <b>Mais → Sincronização</b> → colar a configuração → e-mail e senha. <b>📋 Copiar configuração</b> serve para outro celular.`,
`Con la sincronización (Firebase) activa, movimientos, cuentas, categorías, compras y listas se comparten entre los dos móviles en segundos. Las <b>tareas</b> son privadas de cada uno: solo las marcadas como <b>compartidas</b> llegan al otro. Activar: <b>Más → Sincronización</b> → pegar la configuración → e-mail y contraseña. <b>📋 Copiar configuración</b> sirve para otro móvil.`,
`With sync (Firebase) on, transactions, accounts, categories, purchases and lists are shared between both phones within seconds. <b>Tasks</b> are private to each person: only those marked <b>shared</b> reach the other. Turn on: <b>More → Sync</b> → paste the configuration → e-mail and password. <b>📋 Copy configuration</b> is for another phone.`]],
['💾',['Cópia de segurança','Copia de seguridad','Backup'],[
`<b>Mais → Cópia de segurança → Guardar cópia (JSON)</b> e guarde o ficheiro no OneDrive ou iCloud. <b>Restaurar</b> substitui todos os dados do celular pelos da cópia.`,
`<b>Más → Copia de seguridad → Guardar copia (JSON)</b> y guarda el archivo en OneDrive o iCloud. <b>Restaurar</b> sustituye todos los datos del móvil por los de la copia.`,
`<b>More → Backup → Save backup (JSON)</b> and keep the file in OneDrive or iCloud. <b>Restore</b> replaces all data on the phone with the backup.`]],
['🌐',['Idioma e aparência','Idioma y apariencia','Language and appearance'],[
`<b>Mais → Ajustes</b>: Español, Português (Brasil) ou English, e tema claro, escuro ou automático. O idioma é de cada celular. Os nomes das categorias e contas não mudam (são os mesmos do Excel).`,
`<b>Más → Ajustes</b>: Español, Português (Brasil) o English, y tema claro, oscuro o automático. El idioma es de cada móvil. Los nombres de categorías y cuentas no cambian (son los mismos del Excel).`,
`<b>More → Settings</b>: Español, Português (Brasil) or English, and light, dark or automatic theme. The language is per phone. Category and account names do not change (they match the Excel workbook).`]],
['🛠️',['Problemas frequentes','Problemas frecuentes','Troubleshooting'],[
`<ul><li><b>A app não mostra a versão nova</b>: feche-a totalmente e volte a abrir.</li><li><b>☁️ ⚠</b>: veja o erro em Mais → Sincronização (regras do Firestore, e-mail ou domínio autorizado).</li><li><b>Leitor de tickets não carrega</b>: falta a pasta <i>ocr</i> no servidor.</li><li><b>Avisos não aparecem</b>: use «Adicionar ao calendário do iPhone»; os avisos da app precisam da app aberta.</li></ul>`,
`<ul><li><b>La app no muestra la versión nueva</b>: ciérrala del todo y vuelve a abrirla.</li><li><b>☁️ ⚠</b>: mira el error en Más → Sincronización (reglas de Firestore, e-mail o dominio autorizado).</li><li><b>El lector de tickets no carga</b>: falta la carpeta <i>ocr</i> en el servidor.</li><li><b>No llegan los avisos</b>: usa «Añadir al calendario del iPhone»; los avisos de la app necesitan la app abierta.</li></ul>`,
`<ul><li><b>The app does not show the new version</b>: close it completely and open it again.</li><li><b>☁️ ⚠</b>: see the error in More → Sync (Firestore rules, e-mail or authorised domain).</li><li><b>Receipt reader does not load</b>: the <i>ocr</i> folder is missing on the server.</li><li><b>Reminders do not appear</b>: use «Add to iPhone calendar»; in-app reminders need the app open.</li></ul>`]],
];
const gi=()=>({pt:0,es:1,en:2})[LANG()]??0;
let HLP={aba:'ajuda',q:'',cap:0};
function openHelp(aba){
  if(aba)HLP.aba=aba;const g=gi();
  const abas=[['ajuda','❓',L('Ajuda','Ayuda','Help')],['manual','📖',L('Manual','Manual','Manual')],['down','⬇️',L('Downloads','Descargas','Downloads')]];
  let body='';
  if(HLP.aba==='ajuda'){
    const q=HLP.q.trim().toLowerCase();const plain=h=>h.replace(/<[^>]+>/g,' ');
    const l=HELP.map((h,i)=>({h,i})).filter(({h})=>!q||(h[1][g]+' '+plain(h[2][g])).toLowerCase().includes(q));
    const mark=s=>q?s.replace(new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![^<]*>)','gi'),'<mark>$1</mark>'):s;
    body=`<input class="search" id="hQ" placeholder="🔍 ${L('Pesquisar na ajuda','Buscar en la ayuda','Search help')}" value="${esc(HLP.q)}">
    <button class="btn" id="hTour">🧭 ${L('Tour guiado pela app','Recorrido guiado por la app','Guided tour of the app')}</button>
    <div class="hlp">${l.map(({h,i})=>`<details ${q?'open':''}><summary><span>${h[0]}</span>${mark(h[1][g])}</summary><div class="hb">${mark(h[2][g])}</div></details>`).join('')||`<div class="empty">${L('Nada encontrado.','No se encontró nada.','Nothing found.')}</div>`}</div>`;
  } else if(HLP.aba==='manual'){
    const k=Math.max(0,Math.min(HELP.length-1,HLP.cap));const h=HELP[k];
    body=`<label class="f"><small>${L('Capítulo','Capítulo','Chapter')}</small><select id="hCap">${HELP.map((x,i)=>`<option value="${i}" ${i===k?'selected':''}>${i+1}. ${x[1][g]}</option>`).join('')}</select></label>
    <div class="card hlp"><h3 style="text-transform:none;font-size:18px;color:var(--txt)">${h[0]} ${k+1}. ${h[1][g]}</h3><div class="hb">${h[2][g]}</div></div>
    <div class="row2"><button class="btn sec" id="hPrev" ${k===0?'disabled':''}>‹ ${L('Anterior','Anterior','Previous')}</button><button class="btn" id="hNext" ${k===HELP.length-1?'disabled':''}>${L('Seguinte','Siguiente','Next')} ›</button></div>
    <p class="hint">${k+1} / ${HELP.length}</p>`;
  } else {
    body=`<div class="list menu">${DOCS.map(d=>`<a class="item" href="${d.f}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><div class="ico" style="background:#FCE4D6">📄</div><div class="mid"><div>${d.t[g]}</div><small>PDF · ${L('em espanhol','en español','in Spanish')}</small></div><div class="val" style="color:var(--sub)">⬇️</div></a>`).join('')}</div>
    <p class="hint">${L('O PDF abre no visualizador do iPhone: toque em Compartilhar → Salvar em Arquivos para o guardar.','El PDF se abre en el visor del iPhone: pulsa Compartir → Guardar en Archivos para guardarlo.','The PDF opens in the iPhone viewer: tap Share → Save to Files to keep it.')}</p>`;
  }
  openSheet(`<div class="top"><button class="lnk" id="hC">${L('Fechar','Cerrar','Close')}</button><h2>${L('Ajuda','Ayuda','Help')} · Mi Casa</h2><span style="width:60px"></span></div>
  <div class="seg" id="hT">${abas.map(a=>`<button data-h="${a[0]}" class="${HLP.aba===a[0]?'on':''}">${a[1]} ${a[2]}</button>`).join('')}</div>${body}`);
  $('#hC').onclick=closeSheet;
  $('#hT').onclick=e=>{const b=e.target.closest('button');if(b)openHelp(b.dataset.h);};
  if($('#hQ')){const i=$('#hQ');i.oninput=()=>{HLP.q=i.value;const p=i.selectionStart;openHelp();const n=$('#hQ');n.focus();n.setSelectionRange(p,p);};}
  if($('#hTour'))$('#hTour').onclick=()=>{closeSheet();tour();};
  if($('#hCap'))$('#hCap').onchange=()=>{HLP.cap=+$('#hCap').value;openHelp();};
  if($('#hPrev'))$('#hPrev').onclick=()=>{HLP.cap--;openHelp();$('#pane').scrollTop=0;};
  if($('#hNext'))$('#hNext').onclick=()=>{HLP.cap++;openHelp();$('#pane').scrollTop=0;};
}

/* ---------------- tour guiado ---------------- */
function tour(){
  view='home';render();window.scrollTo(0,0);
  const P=[
    ['.tile[data-go="cart"]',L('Carteira','Cartera','Wallet'),L('Saldo de cada conta e cartão, receitas do mês e o total da família.','Saldo de cada cuenta y tarjeta, ingresos del mes y el total de la familia.','Balance of each account and card, monthly income and the family total.')],
    ['.tile[data-go="regs"]',L('Registros','Registro','Records'),L('Todos os movimentos do mês, com pesquisa. Toque num para editar.','Todos los movimientos del mes, con búsqueda. Pulsa uno para editarlo.','All transactions of the month, with search. Tap one to edit it.')],
    ['.tile[data-go="stats"]',L('Estatísticas','Estadística','Statistics'),L('Gastos por categoria e por conta, e a evolução dos últimos meses.','Gastos por categoría y por cuenta, y la evolución de los últimos meses.','Spending by category and account, and the trend of recent months.')],
    ['.tile[data-go="budget"]',L('Orçamento','Presupuesto','Budget'),L('Meta de cada categoria e quanto ainda pode gastar.','Meta de cada categoría y cuánto puedes gastar todavía.','Target per category and how much is left to spend.')],
    ['.tile[data-go="agenda"]',L('Calendário e tarefas','Calendario y tareas','Calendar and tasks'),L('Pendências, rotina diária e calendário com lembretes. Privado de cada um, salvo se compartilhar.','Pendientes, rutina diaria y calendario con recordatorios. Privado de cada uno, salvo si compartes.','To-dos, daily routine and calendar with reminders. Private to each person unless shared.')],
    ['.tile[data-go="merc"]',L('Mercado','Mercado','Groceries'),L('Tickets do supermercado, comparativa de preços e listas de compras.','Tickets del súper, comparativa de precios y listas de la compra.','Supermarket receipts, price comparison and shopping lists.')],
    ['#tabs',L('Barra inferior','Barra inferior','Bottom bar'),L('Início volta à portada; Mais tem a ajuda, exportar, sincronização e ajustes.','Inicio vuelve a la portada; Más tiene la ayuda, exportar, sincronización y ajustes.','Home goes back to the home screen; More has help, export, sync and settings.')],
    ['#tabs [data-v="more"]',L('Mais','Más','More'),L('Aqui estão a ajuda, o idioma (Ajustes), a exportação para o Excel e a cópia de segurança.','Aquí están la ayuda, el idioma (Ajustes), la exportación al Excel y la copia de seguridad.','Here you find help, language (Settings), export to Excel and backup.')],
  ];
  const ov=document.createElement('div');ov.className='tour';ov.innerHTML='<div class="hole"></div><div class="bub"></div>';document.body.appendChild(ov);
  let k=0;
  const show=()=>{const [sel,t,b]=P[k];const el=document.querySelector(sel);if(!el){k++;if(k<P.length)show();else fim();return;}
    el.scrollIntoView({block:'center'});const r=el.getBoundingClientRect();const hole=ov.querySelector('.hole');
    Object.assign(hole.style,{left:(r.left-6)+'px',top:(r.top-6)+'px',width:(r.width+12)+'px',height:(r.height+12)+'px'});
    const bub=ov.querySelector('.bub');const emBaixo=r.top<window.innerHeight/2;
    bub.style.top=emBaixo?(Math.min(window.innerHeight-190,r.bottom+16))+'px':'auto';bub.style.bottom=emBaixo?'auto':(window.innerHeight-r.top+16)+'px';
    bub.innerHTML=`<b>${t}</b>${b}<div class="bt"><button class="sk" id="tSk">${L('Sair','Salir','Skip')}</button><span style="color:var(--sub);font-size:13px">${k+1}/${P.length}</span><button id="tNx">${k===P.length-1?L('Concluir','Terminar','Finish'):L('Seguinte','Siguiente','Next')} ›</button></div>`;
    bub.querySelector('#tSk').onclick=fim;bub.querySelector('#tNx').onclick=()=>{k++;if(k<P.length)show();else fim();};};
  const fim=()=>{ov.remove();S.ui.tourVisto=true;save();};
  setTimeout(show,150);
}
