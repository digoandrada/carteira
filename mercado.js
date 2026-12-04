'use strict';
/* =====================================================================
   Carteira · Mercados: leitura de tickets (OCR), análise de compras,
   comparativa de preços por mercado e listas de compras.
   OCR: Tesseract.js (Apache-2.0) a correr no próprio telemóvel.
   ===================================================================== */
const MERCADOS0=['Mercadona','Lidl','Carrefour','Aldi','Dia','Alcampo','Eroski','Consum','Ahorramás','BM','Hipercor','El Corte Inglés','Spar','Froiz','Gadis','Bonpreu','Caprabo','Covirán','Simply','Makro','Costco','Primaprix','Action','Pepco'];
function mercInit(){S.compras=S.compras||[];S.aliases=S.aliases||[];S.listas=S.listas||[];}
mercInit();
const normKey=t=>String(t||'').toUpperCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Z ]/g,' ').replace(/\s+/g,' ').trim();
const aliasId=(tipo,k)=>(tipo+':'+k).replace(/[\/.]/g,'_').replace(/ /g,'_').slice(0,140);
function aliasGet(tipo,raw){const k=normKey(raw);if(!k)return null;const a=S.aliases.find(x=>x.id===aliasId(tipo,k));return a?a.nome:null;}
function aliasSet(tipo,raw,nome){const k=normKey(raw);if(!k||!nome)return;const id=aliasId(tipo,k);const a=S.aliases.find(x=>x.id===id);
  if(a){if(a.nome!==nome){a.nome=nome;a.n=(a.n||0)+1;}}else S.aliases.push({id,tipo,raw:k,nome,n:1});}
function sim(a,b){a=normKey(a);b=normKey(b);if(!a||!b)return 0;if(a===b)return 1;const m=a.length,n=b.length;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c;}return 1-p[n]/Math.max(m,n);}
/* ---- base inicial: aba LISTA DE COMPRAS do PLANO_FINANCEIRO (preços estimados nov/2026; 12 atualizados com a lista real de 28/11/2026) ---- */
const REF_LISTA=[{"sec":"Frutas e verduras","prod":"Abobrinha (calabacín)","loja":"Alcampo","un":"kg","preco":1.45,"sem":[0,1,1.6,0.4],"extra":0,"kw":["CALABACIN","ABOBRINHA"]},{"sec":"Frutas e verduras","prod":"Banana","loja":"Lidl","un":"kg","preco":1.58,"sem":[2.5,2.9,2.5,2.5],"extra":0,"kw":["BANANA","PLATANO","PLATANOS"]},{"sec":"Frutas e verduras","prod":"Batata","loja":"Lidl","un":"kg","preco":1.65,"sem":[6.2,2.4,2.2,2.6],"extra":0,"kw":["PATATA","PATATAS","BATATA"]},{"sec":"Frutas e verduras","prod":"Batata-doce (boniato)","loja":"Lidl","un":"kg","preco":1.9,"sem":[0,0,2,0],"extra":0,"kw":["BONIATO","BATATA DOCE"]},{"sec":"Frutas e verduras","prod":"Brócolis","loja":"Lidl","un":"kg","preco":2.6,"sem":[0.5,0.5,1.1,1],"extra":0,"kw":["BROCOLI","BROCOLIS","BROCOL"]},{"sec":"Frutas e verduras","prod":"Cebola","loja":"Dia","un":"kg","preco":1.59,"sem":[1.55,1.2,1,1.1],"extra":0,"kw":["CEBOLLA","CEBOLLAS","CEBOLA"]},{"sec":"Frutas e verduras","prod":"Cenoura","loja":"Lidl","un":"kg","preco":1.1,"sem":[0.9,0.55,0.4,1.1],"extra":0,"kw":["ZANAHORIA","ZANAHORIAS","CENOURA"]},{"sec":"Frutas e verduras","prod":"Laranja (malha)","loja":"Lidl","un":"kg","preco":1.4,"sem":[4,0,3.4,0],"extra":0,"kw":["NARANJA","NARANJAS","LARANJA"]},{"sec":"Frutas e verduras","prod":"Maçã","loja":"Alcampo","un":"kg","preco":1.69,"sem":[2,2,2,2],"extra":0,"kw":["MANZANA","MANZANAS","MACA"]},{"sec":"Frutas e verduras","prod":"Pepino","loja":"Lidl","un":"kg","preco":1.6,"sem":[0,0.3,0,0],"extra":0,"kw":["PEPINO"]},{"sec":"Frutas e verduras","prod":"Couve / repolho (berza)","loja":"Mercado / açougue","un":"kg","preco":1.4,"sem":[1.8,0,0.8,0],"extra":0,"kw":["BERZA","REPOLLO","COUVE"]},{"sec":"Frutas e verduras","prod":"Abóbora","loja":"Mercadona","un":"kg","preco":1.5,"sem":[1.6,0,0,0],"extra":0,"kw":["CALABAZA","ABOBORA"]},{"sec":"Frutas e verduras","prod":"Alface","loja":"Mercadona","un":"un","preco":1.05,"sem":[1.5,1.5,2.5,2.5],"extra":0,"kw":["LECHUGA","ICEBERG","ALFACE","COGOLLO","COGOLLOS"]},{"sec":"Frutas e verduras","prod":"Alho (cabeça)","loja":"Mercadona","un":"un","preco":0.4,"sem":[1.7,0.9,0.9,1.3],"extra":0,"kw":["AJO","AJOS","ALHO"]},{"sec":"Frutas e verduras","prod":"Ervilha congelada","loja":"Mercadona","un":"kg","preco":1.9,"sem":[0,0.3,0,0.4],"extra":0,"kw":["GUISANTE","GUISANTES","ERVILHA"]},{"sec":"Frutas e verduras","prod":"Espinafre congelado","loja":"Mercadona","un":"kg","preco":2,"sem":[0,0.8,0,0.4],"extra":0,"kw":["ESPINACA","ESPINACAS","ESPINAFRE"]},{"sec":"Frutas e verduras","prod":"Pera","loja":"Mercadona","un":"kg","preco":2.2,"sem":[0,1.5,0,1.5],"extra":0,"kw":["PERA","PERAS"]},{"sec":"Frutas e verduras","prod":"Pimentão","loja":"Mercadona","un":"kg","preco":2.4,"sem":[0.3,0.7,0.3,0.6],"extra":0,"kw":["PIMIENTO","PIMIENTOS","PIMENTAO"]},{"sec":"Frutas e verduras","prod":"Tangerina","loja":"Mercadona","un":"kg","preco":2,"sem":[0,2.5,0,2.5],"extra":0,"kw":["MANDARINA","MANDARINAS","CLEMENTINA","CLEMENTINAS","TANGERINA"]},{"sec":"Frutas e verduras","prod":"Tomate","loja":"Lidl","un":"kg","preco":2.16,"sem":[1.4,1.1,1.1,0.6],"extra":0,"kw":["TOMATE","TOMATES"]},{"sec":"Carnes e peixes","prod":"Merluza congelada (filés)","loja":"Lidl","un":"kg","preco":6.8,"sem":[0.8,0.8,0.8,0.8],"extra":0,"kw":["MERLUZA"]},{"sec":"Carnes e peixes","prod":"Costela de porco","loja":"Mercado / açougue","un":"kg","preco":5.5,"sem":[0.5,0,0,0],"extra":0,"kw":["COSTILLA","COSTILLAS","COSTELA"]},{"sec":"Carnes e peixes","prod":"Frango inteiro","loja":"Mercado / açougue","un":"kg","preco":3.2,"sem":[1.6,0,0,0],"extra":0,"kw":["POLLO ENTERO","FRANGO INTEIRO"]},{"sec":"Carnes e peixes","prod":"Bacon / panceta","loja":"Mercadona","un":"kg","preco":7,"sem":[0.15,0,0.25,0],"extra":0,"kw":["BACON","PANCETA"]},{"sec":"Carnes e peixes","prod":"Carne de porco para guisar (magro/paleta)","loja":"Mercadona","un":"kg","preco":5.5,"sem":[0,0,0,1],"extra":0,"kw":["MAGRO","PALETA CERDO","CERDO GUISAR"]},{"sec":"Carnes e peixes","prod":"Carne moída mista","loja":"Mercadona","un":"kg","preco":6.5,"sem":[0.4,1,0.8,0.7],"extra":0,"kw":["CARNE PICADA","PICADA MIXTA","CARNE MOIDA"]},{"sec":"Carnes e peixes","prod":"Chouriço / linguiça","loja":"Mercadona","un":"kg","preco":7.5,"sem":[0.6,0,0.2,0.1],"extra":0,"kw":["CHORIZO","LONGANIZA","LINGUICA","CHOURICO"]},{"sec":"Carnes e peixes","prod":"Coxa e sobrecoxa de frango","loja":"Mercadona","un":"kg","preco":3.4,"sem":[0,2.8,1,1],"extra":0,"kw":["CONTRAMUSLO","CONTRAMUSLOS","MUSLO","MUSLOS","JAMONCITO"]},{"sec":"Laticínios e ovos","prod":"Manteiga","loja":"Lidl","un":"kg","preco":8.5,"sem":[0.1,0.1,0.1,0.1],"extra":0,"kw":["MANTEQUILLA","MANTEIGA"]},{"sec":"Laticínios e ovos","prod":"Ovos (dúzia)","loja":"Mercadona","un":"dz","preco":2.24,"sem":[2.83,2.5,2.5,1.33],"extra":0,"kw":["HUEVOS","HUEVO","OVOS"]},{"sec":"Laticínios e ovos","prod":"Queijo ralado / mussarela","loja":"Lidl","un":"kg","preco":8.5,"sem":[0.2,0.2,0.3,0.8],"extra":0,"kw":["QUESO RALLADO","MOZZARELLA","MUSSARELA"]},{"sec":"Laticínios e ovos","prod":"Iogurte natural","loja":"Mercadona","un":"un","preco":0.2,"sem":[16,16,16,16],"extra":0,"kw":["YOGUR","YOGURES","IOGURTE"]},{"sec":"Laticínios e ovos","prod":"Leite","loja":"Mercadona","un":"L","preco":1.12,"sem":[8,8.45,8.2,9.45],"extra":0,"kw":["LECHE","LEITE"]},{"sec":"Laticínios e ovos","prod":"Peito de peru / presunto cozido","loja":"Mercadona","un":"kg","preco":8,"sem":[0.45,0.3,0.3,0.3],"extra":0,"kw":["PAVO","JAMON COCIDO","FIAMBRE","PECHUGA PAVO"]},{"sec":"Laticínios e ovos","prod":"Queijo fresco / tierno","loja":"Mercadona","un":"kg","preco":7.5,"sem":[0.4,0.4,0.55,0.55],"extra":0,"kw":["QUESO FRESCO","QUESO TIERNO","BURGOS","QUEIJO FRESCO"]},{"sec":"Padaria","prod":"Barra de pão","loja":"Dia","un":"un","preco":0.55,"sem":[7,9,8,9.5],"extra":0,"kw":["BARRA","BAGUETTE","PAN BARRA"]},{"sec":"Padaria","prod":"Pão de forma integral","loja":"Mercadona","un":"un","preco":1.23,"sem":[4,3,3,3],"extra":0,"kw":["PAN MOLDE","PAN DE MOLDE","PAN INTEGRAL"]},{"sec":"Despensa","prod":"Arroz (redondo/largo)","loja":"Lidl","un":"kg","preco":1.3,"sem":[1,1.75,0.6,0],"extra":0,"kw":["ARROZ"]},{"sec":"Despensa","prod":"Aveia em flocos","loja":"Lidl","un":"kg","preco":1.6,"sem":[0.4,0.4,0.4,0.4],"extra":0,"kw":["AVENA","COPOS AVENA","AVEIA"]},{"sec":"Despensa","prod":"Cacau solúvel","loja":"Lidl","un":"kg","preco":4,"sem":[0.15,0.15,0.15,0.25],"extra":0,"kw":["CACAO","COLACAO","NESQUIK","CACAU"]},{"sec":"Despensa","prod":"Farinha de trigo","loja":"Lidl","un":"kg","preco":0.8,"sem":[0.3,0.3,1.3,1.65],"extra":0,"kw":["HARINA","HARINA TRIGO","FARINHA TRIGO"]},{"sec":"Despensa","prod":"Macarrão / espaguete","loja":"Lidl","un":"kg","preco":1.5,"sem":[0.5,0,0,0.8],"extra":0,"kw":["ESPAGUETI","ESPAGUETIS","SPAGHETTI","MACARRON","MACARRONES","MACARRAO"]},{"sec":"Despensa","prod":"Óleo de girassol","loja":"Lidl","un":"L","preco":1.8,"sem":[0.15,0.27,0.35,0.15],"extra":1,"kw":["GIRASOL"]},{"sec":"Despensa","prod":"Farinha de mandioca (farofa)","loja":"Loja latina","un":"kg","preco":3.5,"sem":[0.15,0,0,0],"extra":0,"kw":["MANDIOCA","FAROFA"]},{"sec":"Despensa","prod":"Feijão preto (alubia negra) seco","loja":"Loja latina","un":"kg","preco":3.2,"sem":[0.8,0,0,0],"extra":0,"kw":["ALUBIA NEGRA","FRIJOL NEGRO","FEIJAO PRETO"]},{"sec":"Despensa","prod":"Polvilho azedo (almidón de yuca)","loja":"Loja latina","un":"kg","preco":5,"sem":[0,0.5,0,0],"extra":0,"kw":["ALMIDON","POLVILHO","YUCA"]},{"sec":"Despensa","prod":"Atum em lata (80 g)","loja":"Mercadona","un":"un","preco":0.82,"sem":[0,2,6,3],"extra":0,"kw":["ATUN","ATUM"]},{"sec":"Despensa","prod":"Azeite de oliva","loja":"Mercadona","un":"L","preco":5.5,"sem":[0,0,0,0],"extra":2,"kw":["OLIVA","AZEITE"]},{"sec":"Despensa","prod":"Açúcar","loja":"Mercadona","un":"kg","preco":1.1,"sem":[0.25,0.25,0.25,0.25],"extra":0,"kw":["AZUCAR","ACUCAR"]},{"sec":"Despensa","prod":"Café moído","loja":"Mercadona","un":"kg","preco":11,"sem":[0.15,0.15,0.15,0.15],"extra":0,"kw":["CAFE"]},{"sec":"Despensa","prod":"Feijão branco (alubia blanca) seco","loja":"Mercadona","un":"kg","preco":2.4,"sem":[0,0,0,0.7],"extra":0,"kw":["ALUBIA BLANCA","FEIJAO BRANCO"]},{"sec":"Despensa","prod":"Feijão carioca (alubia pinta) seco","loja":"Mercadona","un":"kg","preco":2.4,"sem":[0,0,0.7,0],"extra":0,"kw":["ALUBIA PINTA","FEIJAO CARIOCA"]},{"sec":"Despensa","prod":"Fermento químico (envelope)","loja":"Mercadona","un":"un","preco":0.3,"sem":[1,1,3,3],"extra":0,"kw":["LEVADURA","GASIFICANTE","FERMENTO"]},{"sec":"Despensa","prod":"Fideos (macarrão de sopa)","loja":"Mercadona","un":"kg","preco":1.6,"sem":[0,0,0.2,0.2],"extra":0,"kw":["FIDEO","FIDEOS"]},{"sec":"Despensa","prod":"Geleia (mermelada)","loja":"Mercadona","un":"un","preco":1.6,"sem":[0.5,0.5,0.5,0.5],"extra":0,"kw":["MERMELADA","CONFITURA","GELEIA"]},{"sec":"Despensa","prod":"Grão-de-bico (garbanzo) seco","loja":"Mercadona","un":"kg","preco":2,"sem":[0,0.8,0.6,0],"extra":0,"kw":["GARBANZO","GARBANZOS","GRAO DE BICO"]},{"sec":"Despensa","prod":"Lentilha pardina","loja":"Mercadona","un":"kg","preco":2.1,"sem":[0.8,0,0,0],"extra":0,"kw":["LENTEJA","LENTEJAS","LENTILHA"]},{"sec":"Despensa","prod":"Milho em lata","loja":"Mercadona","un":"un","preco":0.86,"sem":[0,3,0,1],"extra":0,"kw":["MAIZ","MILHO"]},{"sec":"Despensa","prod":"Pan rallado","loja":"Mercadona","un":"kg","preco":1.5,"sem":[0,0.1,0,0],"extra":0,"kw":["PAN RALLADO"]},{"sec":"Despensa","prod":"Sal, especiarias, caldos, vinagre, açafrão/cúrcuma","loja":"Mercadona","un":"un","preco":6,"sem":[0,0,0,0],"extra":1,"kw":["SAL","CALDO","VINAGRE","CURCUMA","AZAFRAN","ESPECIAS","OREGANO","PIMIENTA NEGRA"]},{"sec":"Despensa","prod":"Tomate frito (400 g)","loja":"Mercadona","un":"un","preco":0.85,"sem":[0,0,2,2],"extra":2,"kw":["TOMATE FRITO"]},{"sec":"Despensa","prod":"Tomate triturado","loja":"Mercadona","un":"kg","preco":1.1,"sem":[0.5,2,0.4,1.9],"extra":0,"kw":["TOMATE TRITURADO"]}];
const REF_DATA='2026-11-01';
function refProduto(raw){ // palavra-chave (ES/PT) do ticket → produto da lista do Excel; vence a chave mais comprida
  const k=' '+normKey(raw)+' ';let best=null,bl=0;
  for(const r of REF_LISTA)for(const w of r.kw){if(w.length>bl&&k.includes(' '+w+' ')){best=r;bl=w.length;}}
  return best;}
function refDe(prod){const k=normKey(prod);return REF_LISTA.find(r=>normKey(r.prod)===k)||null;}
function aliasSugerir(raw){const exact=aliasGet('p',raw);if(exact)return{nome:exact,auto:'exato'};
  let best=null,bs=0;for(const a of S.aliases){if(a.tipo!=='p')continue;const s=sim(raw,a.raw);if(s>bs){bs=s;best=a;}}
  if(best&&bs>=0.82)return{nome:best.nome,auto:'parecido'};
  const r=refProduto(raw);return r?{nome:r.prod,auto:'lista'}:null;}
function produtos(){const set=new Map();S.compras.forEach(c=>c.itens.forEach(i=>{if(i.prod)set.set(i.prod,(set.get(i.prod)||0)+1);}));S.listas.forEach(l=>l.itens.forEach(i=>{if(i.prod&&!set.has(i.prod))set.set(i.prod,0);}));REF_LISTA.forEach(r=>{if(!set.has(r.prod))set.set(r.prod,0);});return [...set.keys()].sort((a,b)=>a.localeCompare(b,'pt'));}
function mercadosConhecidos(){return [...new Set(MERCADOS0.concat(S.compras.map(c=>c.mercado)).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt'));}

/* ---------------- escolha: ticket ou manual ---------------- */
function openNovo(preset){
  preset=preset||{};
  if(preset.tipo==='Transferencia'){openEdit(null,preset);return;}
  openSheet(`<div class="top"><button class="lnk" id="nvC">Cancelar</button><h2>Novo movimento</h2><span style="width:60px"></span></div>
  ${preset.conta?`<p class="hint" style="text-align:center">Conta: <b>${esc(preset.conta)}</b></p>`:''}
  <button class="btn" id="nvF" style="padding:18px">📷 Fotografar / escolher ticket</button>
  <button class="btn sec" id="nvM" style="padding:18px">✍️ Registo manual</button>
  <p class="hint">Com o ticket, a app lê o total, a data e (nos supermercados) cada artigo. Antes de gravar, tudo passa pela vossa revisão.</p>`);
  $('#nvC').onclick=closeSheet;
  $('#nvM').onclick=()=>openEdit(null,preset);
  $('#nvF').onclick=()=>escolherFoto(preset);
}
function escolherFoto(preset){abrirScanner(preset);}
function escolherFicheiro(preset){
  const inp=document.createElement('input');inp.type='file';inp.accept='image/*';
  inp.onchange=async()=>{const f=inp.files&&inp.files[0];if(!f)return;try{const cv=await ficheiroParaCanvas(f);editarRecorte(cv,preset);}catch(e){toast('Não foi possível abrir a imagem');}};
  inp.click();
}
async function ficheiroParaCanvas(file){
  const url=URL.createObjectURL(file);
  const img=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=url;});
  const max=2400,k=Math.min(1,max/Math.max(img.width,img.height));
  const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);return c;
}
/* ---- deteção dos limites do ticket (zona com texto impresso) ---- */
function detetarTalao(src){
  /* 1) zona com texto (alta frequência) — funciona com fundo claro ou escuro, ignora sombras */
  const sw=src.videoWidth||src.width,sh=src.videoHeight||src.height;
  const W=240,H=Math.max(8,Math.round(sh*W/sw));
  const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,W,H);
  const p=g.getImageData(0,0,W,H).data;const N=W*H;const L=new Float32Array(N);
  for(let i=0,j=0;i<p.length;i+=4,j++)L[j]=0.299*p[i]+0.587*p[i+1]+0.114*p[i+2];
  const box=(A,rx,ry)=>{const I=new Float64Array((W+1)*(H+1));for(let y=0;y<H;y++){let row=0;for(let x=0;x<W;x++){row+=A[y*W+x];I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+row;}}
    const O=new Float32Array(N);for(let y=0;y<H;y++){const y0=Math.max(0,y-ry),y1=Math.min(H-1,y+ry);for(let x=0;x<W;x++){const x0=Math.max(0,x-rx),x1=Math.min(W-1,x+rx);
      const s=I[(y1+1)*(W+1)+x1+1]-I[y0*(W+1)+x1+1]-I[(y1+1)*(W+1)+x0]+I[y0*(W+1)+x0];O[y*W+x]=s/((y1-y0+1)*(x1-x0+1));}}return O;};
  const M=box(L,2,2);const HP=new Float32Array(N);for(let j=0;j<N;j++)HP[j]=Math.abs(L[j]-M[j]);
  const ord=Array.from(HP).sort((a,b)=>a-b);const thr=Math.max(6,ord[Math.floor(N*0.85)]);
  const E=new Float32Array(N);for(let j=0;j<N;j++)E[j]=HP[j]>thr?1:0;
  const D=box(E,10,3);const B=new Uint8Array(N);for(let j=0;j<N;j++)B[j]=D[j]>0.10?1:0;
  const lab=new Int32Array(N);let bestN=0,bb=null,id=0;const st=[],comps=[];
  for(let s0=0;s0<N;s0++){if(!B[s0]||lab[s0])continue;id++;let n=0,x0=W,y0=H,x1=0,y1=0;st.push(s0);lab[s0]=id;
    while(st.length){const q=st.pop();n++;const x=q%W,y=(q/W)|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      if(x>0&&B[q-1]&&!lab[q-1]){lab[q-1]=id;st.push(q-1);}if(x<W-1&&B[q+1]&&!lab[q+1]){lab[q+1]=id;st.push(q+1);}
      if(y>0&&B[q-W]&&!lab[q-W]){lab[q-W]=id;st.push(q-W);}if(y<H-1&&B[q+W]&&!lab[q+W]){lab[q+W]=id;st.push(q+W);}}
    comps.push({n,x0,y0,x1,y1});if(n>bestN){bestN=n;bb={x0,y0,x1,y1};}}
  /* junta blocos de texto vizinhos (linhas muito espaçadas) */
  if(bb){let mud=true;const gap=Math.round(H*0.06);while(mud){mud=false;for(const q of comps){if(q.u||q.n<bestN*0.04)continue;
    const mg=W*0.06,sobX=q.x0>=bb.x0-mg&&q.x1<=bb.x1+mg,gy=Math.max(q.y0-bb.y1,bb.y0-q.y1);
    if(sobX&&gy<=gap){q.u=1;bestN+=q.n;bb={x0:Math.min(bb.x0,q.x0),y0:Math.min(bb.y0,q.y0),x1:Math.max(bb.x1,q.x1),y1:Math.max(bb.y1,q.y1)};mud=true;}}}}
  const k=sw/W;
  if(!bb||bestN<N*0.03)return{x:0,y:0,w:sw,h:sh,ok:false};
  const mx=Math.round(W*0.025),my=Math.round(H*0.015);
  const x0=Math.max(0,bb.x0-mx),y0=Math.max(0,bb.y0-my),x1=Math.min(W-1,bb.x1+mx),y1=Math.min(H-1,bb.y1+my);
  const area=(x1-x0)*(y1-y0)/N;
  return{x:x0*k,y:y0*k,w:(x1-x0+1)*k,h:(y1-y0+1)*k,ok:area<0.92};
}
/* ---- câmara com deteção ao vivo ---- */
let SCN=null;
function fecharScanner(){if(SCN){clearInterval(SCN.t);if(SCN.stream)SCN.stream.getTracks().forEach(t=>t.stop());SCN.el.remove();SCN=null;}}
async function abrirScanner(preset){
  closeSheet();fecharScanner();
  const el=document.createElement('div');el.className='scan';
  el.innerHTML=`<video playsinline muted autoplay></video><canvas class="ov"></canvas>
  <div class="scanTop"><button id="scX">✕ Cancelar</button><span id="scS">A abrir a câmara…</span></div>
  <div class="scanBot"><button id="scF" aria-label="Escolher da fototeca">🖼️</button><button id="scC" class="shot" aria-label="Fotografar"></button><button id="scM" aria-label="Registo manual">✍️</button></div>`;
  document.body.appendChild(el);SCN={el,preset,box:null};
  el.querySelector('#scX').onclick=()=>fecharScanner();
  el.querySelector('#scF').onclick=()=>{fecharScanner();escolherFicheiro(preset);};
  el.querySelector('#scM').onclick=()=>{fecharScanner();openEdit(null,preset);};
  const v=el.querySelector('video'),ov=el.querySelector('canvas');
  try{
    const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false});
    if(!SCN){stream.getTracks().forEach(t=>t.stop());return;}
    SCN.stream=stream;v.srcObject=stream;await v.play().catch(()=>{});
    el.querySelector('#scS').textContent='Enquadre o ticket inteiro no ecrã';
    SCN.t=setInterval(()=>{if(!v.videoWidth)return;
      const bx=detetarTalao(v);SCN.box=bx;
      const r=v.getBoundingClientRect();ov.width=r.width;ov.height=r.height;const g=ov.getContext('2d');g.clearRect(0,0,ov.width,ov.height);
      const sc=Math.max(r.width/v.videoWidth,r.height/v.videoHeight),ox=(r.width-v.videoWidth*sc)/2,oy=(r.height-v.videoHeight*sc)/2;
      g.lineWidth=4;g.strokeStyle=bx.ok?'#34C759':'#FFCC00';g.setLineDash(bx.ok?[]:[10,8]);
      g.strokeRect(ox+bx.x*sc,oy+bx.y*sc,bx.w*sc,bx.h*sc);
      el.querySelector('#scS').textContent=bx.ok?'Ticket detetado ✓ — fotografe':'Enquadre o ticket inteiro no ecrã';},350);
  }catch(e){
    el.querySelector('#scS').textContent='Câmara indisponível — use a fototeca';
    fecharScanner();escolherFicheiro(preset);return;
  }
  el.querySelector('#scC').onclick=()=>{if(!v.videoWidth)return;const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);fecharScanner();editarRecorte(c,preset);};
}
/* ---- ajustar o recorte ---- */
function editarRecorte(cv,preset){
  const bx=detetarTalao(cv);let R={x:bx.x,y:bx.y,w:bx.w,h:bx.h};
  openSheet(`<div class="top"><button class="lnk" id="rcC">Cancelar</button><h2>Recorte do ticket</h2><button class="lnk" id="rcOk"><b>Ler</b></button></div>
  <p class="hint">${bx.ok?'Limites detetados automaticamente.':'Não detetei os limites com segurança.'} Arraste os cantos para ajustar.</p>
  <div id="rcW" style="position:relative;touch-action:none;user-select:none"><canvas id="rcI" style="width:100%;display:block;border-radius:10px"></canvas><canvas id="rcO" style="position:absolute;inset:0;width:100%;height:100%"></canvas></div>
  <button class="btn" id="rcOk2">Ler o ticket</button>
  <div class="row2"><button class="btn sec" id="rcT" style="margin:0">Usar a foto inteira</button><button class="btn sec" id="rcR" style="margin:0">Repetir foto</button></div>`);
  const ci=$('#rcI'),co=$('#rcO');const maxW=1000,k=Math.min(1,maxW/cv.width);ci.width=Math.round(cv.width*k);ci.height=Math.round(cv.height*k);ci.getContext('2d').drawImage(cv,0,0,ci.width,ci.height);
  const draw=()=>{const r=ci.getBoundingClientRect();co.width=r.width;co.height=r.height;const s=r.width/cv.width;const g=co.getContext('2d');g.clearRect(0,0,co.width,co.height);
    g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,0,co.width,co.height);g.clearRect(R.x*s,R.y*s,R.w*s,R.h*s);
    g.strokeStyle='#34C759';g.lineWidth=3;g.strokeRect(R.x*s,R.y*s,R.w*s,R.h*s);g.fillStyle='#34C759';
    [[R.x,R.y],[R.x+R.w,R.y],[R.x,R.y+R.h],[R.x+R.w,R.y+R.h]].forEach(([x,y])=>{g.beginPath();g.arc(x*s,y*s,11,0,7);g.fill();});};
  requestAnimationFrame(draw);
  let drag=-1;const pos=e=>{const r=co.getBoundingClientRect();const s=cv.width/r.width;return[(e.clientX-r.left)*s,(e.clientY-r.top)*s];};
  co.onpointerdown=e=>{const [x,y]=pos(e);const cs=[[R.x,R.y],[R.x+R.w,R.y],[R.x,R.y+R.h],[R.x+R.w,R.y+R.h]];const tol=cv.width*0.08;
    drag=cs.findIndex(([a,b])=>Math.hypot(a-x,b-y)<tol);if(drag>=0){co.setPointerCapture(e.pointerId);e.preventDefault();}};
  co.onpointermove=e=>{if(drag<0)return;let [x,y]=pos(e);x=Math.max(0,Math.min(cv.width,x));y=Math.max(0,Math.min(cv.height,y));
    let x0=R.x,y0=R.y,x1=R.x+R.w,y1=R.y+R.h;if(drag===0||drag===2)x0=Math.min(x,x1-20);else x1=Math.max(x,x0+20);if(drag<2)y0=Math.min(y,y1-20);else y1=Math.max(y,y0+20);
    R={x:x0,y:y0,w:x1-x0,h:y1-y0};draw();};
  co.onpointerup=co.onpointercancel=()=>{drag=-1;};
  const ler=(rr)=>{const c=document.createElement('canvas');c.width=Math.round(rr.w);c.height=Math.round(rr.h);c.getContext('2d').drawImage(cv,rr.x,rr.y,rr.w,rr.h,0,0,c.width,c.height);lerTalao(c,preset);};
  $('#rcC').onclick=closeSheet;
  $('#rcOk').onclick=$('#rcOk2').onclick=()=>ler(R);
  $('#rcT').onclick=()=>ler({x:0,y:0,w:cv.width,h:cv.height});
  $('#rcR').onclick=()=>abrirScanner(preset);
}
function prepararImagem(src){
  /* largura ~1800 px, remove sombras (divide pela média local) e binariza */
  const k=Math.min(1800/src.width,5000/src.height);
  const W=Math.max(1,Math.round(src.width*k)),H=Math.max(1,Math.round(src.height*k));
  const c=document.createElement('canvas');c.width=W;c.height=H;
  const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingQuality='high';g.drawImage(src,0,0,W,H);
  const d=g.getImageData(0,0,W,H),p=d.data,N=W*H,L=new Float32Array(N);
  for(let i=0,j=0;j<N;i+=4,j++)L[j]=0.299*p[i]+0.587*p[i+1]+0.114*p[i+2];
  const r=Math.max(8,Math.round(W/40)),I=new Float64Array((W+1)*(H+1));
  for(let y=0;y<H;y++){let row=0;for(let x=0;x<W;x++){row+=L[y*W+x];I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+row;}}
  for(let y=0;y<H;y++){const y0=Math.max(0,y-r),y1=Math.min(H-1,y+r);
    for(let x=0;x<W;x++){const x0=Math.max(0,x-r),x1=Math.min(W-1,x+r);
      const m=(I[(y1+1)*(W+1)+x1+1]-I[y0*(W+1)+x1+1]-I[(y1+1)*(W+1)+x0]+I[y0*(W+1)+x0])/((y1-y0+1)*(x1-x0+1));
      const v=L[y*W+x]/Math.max(1,m)*235<200?0:255;const q=(y*W+x)*4;p[q]=p[q+1]=p[q+2]=v;}}
  g.putImageData(d,0,0);return c;
}
let OCRW=null;
const OCR_CDN='https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/';
const carregaScript=src=>new Promise((ok,ko)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>ko(new Error(src));document.head.appendChild(s);});
async function ocrWorker(prog){
  if(OCRW)return OCRW;
  const base=new URL('ocr/',location.href).href,log=m=>prog&&prog(m);
  let local=true;
  if(!window.Tesseract){
    try{await carregaScript(base+'tesseract.min.js');}
    catch(e){local=false;try{await carregaScript(OCR_CDN+'tesseract.min.js');}
      catch(e2){throw new Error('Não foi possível carregar o leitor de tickets: falta a pasta «ocr» no Netlify e não há ligação à internet para o descarregar.');}}
  }
  if(local){
    try{OCRW=await Tesseract.createWorker('spa',1,{workerPath:base+'worker.min.js',corePath:base,langPath:base+'lang',gzip:true,logger:log});await OCRW.setParameters({tessedit_pageseg_mode:'6'});return OCRW;}
    catch(e){console.warn('OCR local falhou, a usar CDN',e);}
  }
  try{OCRW=await Tesseract.createWorker('spa',1,{logger:log});await OCRW.setParameters({tessedit_pageseg_mode:'6'});}
  catch(e){throw new Error('Não foi possível carregar o leitor de tickets ('+(e&&e.message||e)+').');}
  return OCRW;
}
async function lerTalao(srcCanvas,preset){
  openSheet(`<div class="top"><span></span><h2>A ler o ticket…</h2><span></span></div>
  <div class="card" style="text-align:center"><div style="font-size:42px">🧾</div><p id="ocrP">A preparar a imagem…</p><div class="bar"><i id="ocrB" style="width:3%"></i></div>
  <p class="hint">A primeira leitura descarrega o leitor (cerca de 9 MB) e pode demorar mais. Fica guardado para as próximas.</p></div>
  <button class="btn sec" id="ocrX">Cancelar e registar à mão</button>`);
  let cancel=false;$('#ocrX').onclick=()=>{cancel=true;openEdit(null,preset);};
  try{
    const cv=prepararImagem(srcCanvas);
    const w=await ocrWorker(m=>{if(cancel||!$('#ocrP'))return;const pc=Math.round((m.progress||0)*100);
      $('#ocrP').textContent=(m.status==='recognizing text'?'A ler o texto… ':m.status==='loading language traineddata'?'A carregar o idioma… ':'A preparar o leitor… ')+pc+'%';
      $('#ocrB').style.width=Math.max(3,m.status==='recognizing text'?40+pc*0.6:pc*0.4)+'%';});
    if(cancel)return;
    const r=await w.recognize(cv);
    if(cancel)return;
    const T=analisarTalao(r.data.text||'');T.textoOCR=r.data.text||'';
    escolherTipo(T,preset);
  }catch(e){if(cancel)return;
    openSheet(`<div class="top"><span></span><h2>Não foi possível ler</h2><span></span></div><p>${esc(e.message||String(e))}</p>
    <button class="btn" id="ocrM">Registar à mão</button><button class="btn sec" id="ocrC">Cancelar</button>`);
    $('#ocrM').onclick=()=>openEdit(null,preset);$('#ocrC').onclick=closeSheet;}
}

/* ---------------- interpretação do texto do ticket ---------------- */
const num2=s=>{const v=parseFloat(String(s).replace(/\s/g,'').replace(',','.'));return isNaN(v)?NaN:v;};
const NAO_ITEM=/\b(TOTAL|SUBTOTAL|I\.?V\.?A|BASE IMP\w*|CUOTA|TARJETA|EFECTIVO|CAMBIO|ENTREGAD\w*|VISA|MASTERCARD|CONTACTLESS|N\.?I\.?F|C\.?I\.?F|TEL[EÉ]FONO|TELF|FACTURA|TICKET|OPERACI\w*|AUTORIZ\w*|IMPORTE|PAGAD\w*|DEVOLUCI\w*|SALDO|PUNTOS|CAJERO|ATENDID\w*|GRACIAS|COPIA|ARQC|AID|FECHA|HORA)\b/i;
const R_DESC=/^\W*(DESC|DTO|DESCUENTO|PROMO|AHORRO|REBAJA|OFERTA|CUP[OÓ]N)|PROMO|LIDL PLUS/i;
const R_PESO=/(\d+[.,]\d{3})\s*k[gq9y]/i;
function precoFinal(l){ // preço no fim da linha, tolera letra de IVA (A/B/C) colada ou lida como dígito
  const m=l.match(/(-?)\s?(\d{1,4})\s?[.,]\s?(\d{2})\d?\s*[A-Za-z€*]{0,2}\s*$/);
  if(m)return{v:num2(m[1]+m[2]+'.'+m[3]),i:m.index,s:m[2]};
  const ms=[...l.matchAll(/-?\d{1,4}[.,]\d{2}(?!\d)/g)].filter(x=>!/^\s*(€|EUR)?\s*\/\s*k/i.test(l.slice(x.index+x[0].length)));
  if(!ms.length)return null;const x=ms[ms.length-1];return{v:num2(x[0]),i:x.index,s:x[0].replace(/^-/,'').split(/[.,]/)[0]};
}
function limpaNome(t){
  t=t.replace(/[^0-9A-Za-zÀ-ÿ%\s]/g,' ').replace(/\s+/g,' ').trim();
  const tk=t.split(' '),out=[];
  for(const w of tk){
    if(/^[A-ZÀ-ÖØ-Þ%]+$/.test(w)||/^\d{1,3}(KG|K6|G|GR|L|ML|CL|UD|UDS|X)?$/i.test(w)){out.push(w);continue;}
    if(out.length)break;          // 1.º token "estranho" depois do nome = ruído do OCR
  }
  while(out.length>1&&(/^\d+$/.test(out[out.length-1])||(/^[A-ZÀ-Þ]{1,2}$/.test(out[out.length-1])&&!/^(G|L|KG|ML|CL|UD)$/.test(out[out.length-1]))))out.pop();
  return out.join(' ').replace(/\bK6\b/g,'KG');
}
function analisarTalao(txt){
  const linhas=txt.split(/\r?\n/).map(l=>l.replace(/[|]/g,' ').replace(/\s+/g,' ').trim()).filter(Boolean);
  const T={linhas,mercado:'',data:'',total:NaN,itens:[],cabecalho:linhas[0]||''};
  // mercado
  const up=normKey(linhas.slice(0,8).join(' '));
  const am=aliasGet('m',linhas[0]||'');
  if(am)T.mercado=am;else{for(const m of MERCADOS0.concat(S.compras.map(c=>c.mercado))){if(m&&up.includes(normKey(m))){T.mercado=m;break;}}}
  // data (preferir a linha que também tem hora)
  const datas=[];
  for(const l of linhas){for(const m of l.matchAll(/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})\b/g)){let [_,d,mo,y]=m;y=+y<100?2000+ +y:+y;
    if(+mo>=1&&+mo<=12&&+d>=1&&+d<=31&&y>2015&&y<2100)datas.push({v:`${y}-${pad(+mo)}-${pad(+d)}`,h:/\d{1,2}:\d{2}/.test(l)});}}
  T.data=(datas.find(x=>x.h)||datas[0]||{}).v||'';
  // total: candidatos em TOTAL / ENTREGA / IMP / TARJETA; vence o valor mais repetido
  const cand=[];
  for(const l of linhas){if(/SUBTOTAL|TOTAL\s*ART|N[ºO]?\s*ART|BASE|CUOTA/i.test(l))continue;
    if(/TOTAL|ENTREGA|^IMP|A PAGAR|TARJETA|^SUMA/i.test(l)){const ms=l.match(/\d+[.,]\d{2}(?!\d)/g);if(ms){const v=num2(ms[ms.length-1]);if(!isNaN(v)&&v>0)cand.push(r2(v));}}}
  let tot=NaN;
  // itens
  let fim=linhas.findIndex(l=>/TOTAL|ENTREGA/i.test(l)&&!/SUBTOTAL/i.test(l));if(fim<0)fim=linhas.length;
  let ini=linhas.findIndex((l,i)=>i<fim&&(/DESCRIPCI|ARTICULO|ARTÍCULO|P\.?\s?UNIT|IMPORTE/i.test(l)||/^\W*EUR\W*$/i.test(l)));ini=ini<0?0:ini+1;
  let pend='';const I=T.itens;
  for(let i=ini;i<fim;i++){
    const l=linhas[i];
    if(R_DESC.test(l)){ // desconto → abate no artigo anterior
      const m=l.match(/(\d{1,3})\s?[.,]?\s?(\d{2})\D*$/);if(m&&I.length){const v=num2(m[1]+'.'+m[2]);const it=I[I.length-1];
        if(v>0&&v<it.valor){it.valor=r2(it.valor-v);it.desc=r2((it.desc||0)+v);}}
      continue;}
    const peso=l.match(R_PESO);
    if(peso&&/\bx\b|\/\s*k/i.test(l)&&!pend&&I.length&&!I[I.length-1].kg){ // linha de peso depois do artigo já com preço (Lidl)
      const it=I[I.length-1];it.qtd=num2(peso[1]);it.kg=true;continue;}
    const pr=precoFinal(peso?l.replace(/\d+[.,]\d{2}\s*(€|EUR)?\s*\/\s*k\w*/ig,' '):l);
    if(!pr){if(/[A-Za-zÀ-ú]{3,}/.test(l)&&!NAO_ITEM.test(l))pend=limpaNome(l)||pend;continue;}
    if(NAO_ITEM.test(l)){pend='';continue;}
    let nome=limpaNome(l.slice(0,pr.i).replace(R_PESO,' ').replace(/-?\d{1,4}[.,]\d{2,3}/g,' '));
    let qtd=1;const mq=nome.match(/^(\d{1,2})\s?X?\s+(.+)/i);if(mq){qtd=+mq[1];nome=mq[2];}
    if(peso)qtd=num2(peso[1]);
    if(!/[A-Za-zÀ-ú]{3,}/.test(nome)){if(pend)nome=pend;else continue;}
    pend='';
    if(isNaN(pr.v)||pr.v<=0||pr.v>2000)continue;
    I.push({raw:nome,qtd:qtd>0?qtd:1,valor:r2(pr.v),kg:!!peso,s:pr.s});
  }
  // total: o valor mais repetido; em empate, o mais próximo da soma dos artigos
  const soma=()=>r2(I.reduce((s,i)=>s+i.valor,0));
  if(cand.length){const f={};cand.forEach(v=>f[v]=(f[v]||0)+1);const s0=soma();
    tot=+Object.keys(f).sort((a,b)=>f[b]-f[a]||(I.length?Math.abs(a-s0)-Math.abs(b-s0):cand.indexOf(+a)-cand.indexOf(+b)))[0];}
  // correção: um dígito a mais no início (ex.: "70,60" lido em vez de "0,60") quando isso fecha a soma com o total
  if(!isNaN(tot)&&Math.abs(soma()-tot)>0.009){let best=null,bd=Math.abs(soma()-tot);
    for(const it of I){if(it.s&&it.s.length>=2&&it.valor>=10){const alt=r2(it.valor-(+it.s[0])*Math.pow(10,it.s.length-1));const d=Math.abs(soma()-it.valor+alt-tot);
      if(alt>=0&&d<bd&&d<=Math.max(0.5,tot*0.03)){bd=d;best=[it,alt];}}}
    if(best)best[0].valor=best[1];}
  I.forEach(i=>delete i.s);
  if(isNaN(tot)&&I.length)tot=soma();
  T.total=tot;T.somaItens=I.length?soma():NaN;
  return T;
}

/* ---------------- tipo de compra ---------------- */
function escolherTipo(T,preset){
  openSheet(`<div class="top"><button class="lnk" id="tpC">Cancelar</button><h2>Ticket lido</h2><span style="width:60px"></span></div>
  <div class="card"><div class="kpis"><div><small>Mercado / loja</small><b>${esc(T.mercado||'—')}</b></div><div><small>Data</small><b>${T.data?T.data.split('-').reverse().join('/'):'—'}</b></div><div><small>Total</small><b>${isNaN(T.total)?'—':fmt(T.total)}</b></div></div>
  <p class="hint" style="margin:8px 0 0;text-align:center">${T.itens.length} linha(s) de artigos encontradas</p></div>
  <p style="text-align:center;font-weight:600">Que tipo de compra é?</p>
  <button class="btn" id="tpS" style="padding:18px">🛒 Supermercado / mercado</button>
  <button class="btn sec" id="tpO" style="padding:18px">🧾 Outro gasto</button>
  <details class="hint"><summary>Ver texto lido</summary><pre style="white-space:pre-wrap;font-size:11px">${esc(T.textoOCR||'')}</pre></details>`);
  $('#tpC').onclick=closeSheet;
  $('#tpO').onclick=()=>{const p={...preset};if(!isNaN(T.total))p.valorTxt=String(T.total).replace('.',',');if(T.data)p.data=T.data;if(T.mercado)p.desc=T.mercado;p.fromTicket=true;openEdit(null,p);};
  $('#tpS').onclick=()=>revisaoCompra(T,preset);
}

/* ---------------- duplicados ---------------- */
function gastoDuplicado(data,valor,conta){
  const t=Date.parse(data+'T12:00');
  return S.recs.find(r=>r.estado!=='excluido'&&r.tipo==='Despesa'&&Math.abs(r.valor-valor)<0.011&&(!conta||r.conta===conta)&&Math.abs(Date.parse(r.data+'T12:00')-t)<=86400000*1.5);
}
function confirmarGasto(data,valor,conta,desc,ok,cancel){
  const d=gastoDuplicado(data,valor,conta);
  openSheet(`<div class="top"><span></span><h2>Registar o gasto?</h2><span></span></div>
  <div class="card"><b>${esc(desc)}</b><br>${fmt(valor)} · ${esc(conta)} · ${data.split('-').reverse().join('/')}</div>
  ${d?`<div class="card" style="border:2px solid var(--org)">⚠️ <b>Possível duplicado:</b> já existe «${esc(d.desc)}» de ${fmt(d.valor)} em ${d.data.split('-').reverse().join('/')} (${esc(d.conta)}).</div>`:''}
  <button class="btn" id="cgS">${d?'Registar mesmo assim':'Sim, registar'}</button>
  <button class="btn sec" id="cgN">${d?'Não registar (já existe)':'Não registar o gasto'}</button>`);
  $('#cgS').onclick=()=>ok(true);$('#cgN').onclick=()=>ok(false);
}

/* ---------------- revisão da compra de supermercado ---------------- */
let RV=null;
function revisaoCompra(T,preset,compraExist){
  const c=compraExist;
  RV={id:c?c.id:null,recId:c?c.recId:'',mercado:c?c.mercado:(T.mercado||''),data:c?c.data:(T.data||today()),conta:c?c.conta:(preset.conta||(S.contas.find(x=>x.tipo==='cartao')||S.contas[0]).nome),
    total:c?c.total:(isNaN(T.total)?0:T.total),cab:c?c.cab:T.cabecalho,
    itens:c?c.itens.map(i=>({...i})):T.itens.map(i=>{const s=aliasSugerir(i.raw);return{raw:i.raw,prod:s?s.nome:titulo(i.raw),auto:s?s.auto:'',qtd:i.qtd,valor:i.valor,kg:i.kg,ok:true};}),
    gasto:!c};
  desenhaRevisao();
}
const titulo=t=>String(t||'').toLowerCase().replace(/\s+/g,' ').trim().replace(/(^|\s)\S/g,m=>m.toUpperCase());
function desenhaRevisao(){
  const R=RV;const soma=r2(R.itens.filter(i=>i.ok).reduce((s,i)=>s+(+i.valor||0),0));const dif=r2(R.total-soma);
  const prods=produtos();
  openSheet(`<div class="top"><button class="lnk" id="rvC">Cancelar</button><h2>${R.id?'Editar compra':'Rever compra'}</h2><button class="lnk" id="rvG"><b>Guardar</b></button></div>
  <div class="row2"><label class="f"><small>Mercado</small><input id="rvM" list="dlMerc" value="${esc(R.mercado)}"><datalist id="dlMerc">${mercadosConhecidos().map(m=>`<option value="${esc(m)}">`).join('')}</datalist></label>
  <label class="f"><small>Data</small><input type="date" id="rvD" value="${R.data}"></label></div>
  <div class="row2"><label class="f"><small>Conta / cartão</small><select id="rvA">${S.contas.map(c=>`<option value="${esc(c.nome)}" ${c.nome===R.conta?'selected':''}>${accEmoji(c)} ${esc(c.nome)}</option>`).join('')}</select></label>
  <label class="f"><small>Total do ticket (€)</small><input id="rvT" inputmode="decimal" value="${isNaN(R.total)?'':(+R.total).toFixed(2).replace('.',',')}"></label></div>
  <div class="card" style="padding:10px 12px">Soma dos artigos: <b>${fmt(soma)}</b> ${Math.abs(dif)>0.009?`<span class="neg"> · diferença ${fmt(dif)}</span>`:'<span class="pos"> · confere ✓</span>'}</div>
  <p class="hint">Revejam o nome de cada artigo. A app aprende: da próxima vez que o mesmo texto aparecer num ticket, usa o vosso nome. <span class="tag p">aprendido</span> = nome já conhecido; <span class="tag">parecido</span> = sugestão a confirmar.</p>
  <datalist id="dlProd">${prods.map(p=>`<option value="${esc(p)}">`).join('')}</datalist>
  <div class="list" id="rvL">${R.itens.map((i,k)=>`<div class="item" style="display:block">
    <div style="display:flex;gap:8px;align-items:center"><input type="checkbox" data-ok="${k}" ${i.ok?'checked':''} style="width:22px;height:22px">
    <input class="search" style="margin:0;flex:1" data-n="${k}" list="dlProd" value="${esc(i.prod)}" placeholder="Nome do artigo">
    <button class="lnk" data-x="${k}" aria-label="Remover">✕</button></div>
    <div style="display:flex;gap:8px;align-items:center;margin-top:6px;font-size:12.5px;color:var(--sub)"><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">ticket: ${esc(i.raw||'—')} ${i.auto==='exato'?'<span class="tag p">aprendido</span>':i.auto==='parecido'?'<span class="tag">parecido</span>':i.auto==='lista'?'<span class="tag">lista Excel</span>':''}</span>
    <label>${i.kg?'kg':'qtd'} <input class="search" style="margin:0;width:62px;padding:6px" inputmode="decimal" data-q="${k}" value="${String(i.qtd).replace('.',',')}"></label>
    <label>€ <input class="search" style="margin:0;width:74px;padding:6px" inputmode="decimal" data-v="${k}" value="${(+i.valor||0).toFixed(2).replace('.',',')}"></label></div></div>`).join('')||'<div class="empty">Nenhum artigo lido. Adicione à mão.</div>'}</div>
  <button class="btn sec" id="rvAdd">＋ Adicionar artigo</button>
  ${R.id?'':`<div class="sw"><span>Registar também o gasto (Supermercado) na conta</span><input type="checkbox" id="rvGasto" ${R.gasto?'checked':''}></div>`}
  <button class="btn" id="rvG2">Guardar compra</button>
  ${R.id?'<button class="btn del" id="rvDel">Eliminar compra</button>':''}`);
  const grab=()=>{R.mercado=$('#rvM').value.trim();R.data=$('#rvD').value;R.conta=$('#rvA').value;const t=num($('#rvT').value);R.total=isNaN(t)?0:r2(t);
    document.querySelectorAll('[data-n]').forEach(e=>{const i=R.itens[+e.dataset.n];const v=e.value.trim();if(v!==i.prod){i.prod=v;i.auto='';}});
    document.querySelectorAll('[data-q]').forEach(e=>{const v=num(e.value);if(!isNaN(v)&&v>0)R.itens[+e.dataset.q].qtd=v;});
    document.querySelectorAll('[data-v]').forEach(e=>{const v=num(e.value);if(!isNaN(v))R.itens[+e.dataset.v].valor=r2(v);});
    document.querySelectorAll('[data-ok]').forEach(e=>R.itens[+e.dataset.ok].ok=e.checked);
    if($('#rvGasto'))R.gasto=$('#rvGasto').checked;};
  $('#rvC').onclick=closeSheet;
  $('#rvAdd').onclick=()=>{grab();R.itens.push({raw:'',prod:'',qtd:1,valor:0,ok:true});desenhaRevisao();setTimeout(()=>{const l=document.querySelectorAll('[data-n]');l[l.length-1]&&l[l.length-1].focus();},50);};
  document.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{grab();R.itens.splice(+b.dataset.x,1);desenhaRevisao();});
  ['#rvT'].forEach(s=>$(s).onchange=()=>{grab();desenhaRevisao();});
  document.querySelectorAll('[data-v],[data-ok]').forEach(e=>e.onchange=()=>{grab();desenhaRevisao();});
  $('#rvG').onclick=$('#rvG2').onclick=()=>{grab();guardarCompra();};
  if($('#rvDel'))$('#rvDel').onclick=()=>confirmBox('Eliminar esta compra? (o gasto registado, se existir, mantém-se)',()=>{const c0=S.compras.find(x=>x.id===R.id);if(c0&&c0.expN){S.comprasDel=S.comprasDel||[];S.comprasDel.push({id:c0.id,data:c0.data,n:c0.expN});}S.compras=S.compras.filter(x=>x.id!==R.id);save();openMercados('compras');});
}
function guardarCompra(){
  const R=RV;
  if(!R.mercado){toast('Indique o mercado');return;}
  if(!R.data){toast('Indique a data');return;}
  const itens=R.itens.filter(i=>i.ok&&i.prod&&+i.valor!==0).map(i=>({prod:i.prod.trim(),raw:i.raw||'',qtd:+i.qtd||1,valor:r2(+i.valor),kg:!!i.kg,unit:r2((+i.valor)/(+i.qtd||1))}));
  if(!itens.length){toast('Sem artigos para guardar');return;}
  // aprendizagem
  R.itens.forEach(i=>{if(i.ok&&i.raw&&i.prod)aliasSet('p',i.raw,i.prod.trim());});
  if(R.cab)aliasSet('m',R.cab,R.mercado);
  const fim=(recId)=>{
    const now=new Date().toISOString();
    if(R.id){const c=S.compras.find(x=>x.id===R.id);Object.assign(c,{mercado:R.mercado,data:R.data,conta:R.conta,total:R.total,itens,mod:now,ver:(c.ver||1)+1});}
    else S.compras.push({id:'C'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),mercado:R.mercado,data:R.data,conta:R.conta,total:R.total||r2(itens.reduce((s,i)=>s+i.valor,0)),itens,recId:recId||'',quem:S.quem,criado:now,cab:R.cab||'',ver:1});
    save();toast('Compra guardada · '+itens.length+' artigos');cur=ym(R.data);openMercados('compras');render();
  };
  if(!R.id&&R.gasto){
    const valor=R.total||r2(itens.reduce((s,i)=>s+i.valor,0));
    confirmarGasto(R.data,valor,R.conta,R.mercado,(sim)=>{
      let recId='';
      if(sim){const rec=newRec({tipo:'Despesa',valor:r2(valor),cat:(S.cats.find(c=>/supermerc/i.test(c.nome))||{nome:'Supermercado'}).nome,conta:R.conta,destino:'',desc:R.mercado,quant:false,nota:'Ticket · '+itens.length+' artigos',data:R.data});S.recs.push(rec);recId=rec.id;}
      fim(recId);});
  } else fim(R.recId);
}

/* ---------------- ecrã Mercados ---------------- */
let MTAB='compras',MQ='';
function openMercados(tab){
  MTAB=tab||MTAB;
  const tabs=[['compras','🧾 Compras'],['comparar','📊 Comparar'],['listas','📝 Listas']];
  let body='';
  if(MTAB==='compras'){
    const l=[...S.compras].sort((a,b)=>b.data.localeCompare(a.data));
    body=`<button class="btn" id="mNovo">📷 Novo ticket de supermercado</button>`+(l.length?`<div class="list">${l.map(c=>`<div class="item" data-c="${c.id}"><div class="ico" style="background:#FFF2CC">🛒</div><div class="mid"><div>${esc(c.mercado)}</div><small>${c.data.split('-').reverse().join('/')} · ${c.itens.length} artigos · ${esc(c.conta)}${c.quem?' · '+esc(c.quem):''}</small></div><div class="val">${fmt(c.total)}</div></div>`).join('')}</div>`:'<div class="empty">Ainda não há compras analisadas.<br>Registe um gasto com <b>+</b> → 📷 ticket → 🛒 Supermercado.</div>');
  } else if(MTAB==='comparar'){
    const P=precosPorProduto();const nomes=Object.keys(P).filter(p=>!MQ||normKey(p).includes(normKey(MQ))).sort((a,b)=>a.localeCompare(b,'pt'));
    body=`<input class="search" id="mQ" placeholder="🔍 Procurar artigo" value="${esc(MQ)}">
    <p class="hint">Último preço por unidade (ou por kg) de cada artigo em cada mercado. ✅ = mais barato. Os artigos sem compras registadas mostram o preço estimado da aba LISTA DE COMPRAS do Excel; o primeiro ticket substitui essa estimativa nesse mercado.</p>
    ${nomes.length?nomes.map(p=>{const ms=Object.entries(P[p]).sort((a,b)=>a[1].unit-b[1].unit);const min=ms[0][1].unit;
      return `<div class="card" style="padding:10px 12px"><div style="display:flex;justify-content:space-between;gap:8px"><b>${esc(p)}</b><button class="lnk" data-addl="${esc(p)}" style="padding:0;font-size:13px">＋ lista</button></div>
      <table class="mini">${ms.map(([m,v])=>`<tr><td>${v.unit===min&&ms.length>1?'✅ ':''}${esc(m)} <small style="color:var(--sub)">${v.ref?'estimativa do plano (Excel)':v.data.split('-').reverse().join('/')+' · '+v.n+'×'}</small></td><td><b>${fmt(v.unit)}</b>${v.un&&v.un!=='un'?'/'+v.un:v.kg?'/kg':''}${ms.length>1&&v.unit>min?` <small class="neg">+${Math.round((v.unit/min-1)*100)}%</small>`:''}</td></tr>`).join('')}</table></div>`;}).join(''):'<div class="empty">Sem preços ainda.</div>'}`;
  } else {
    body=`<button class="btn" id="lNova">＋ Nova lista de compras</button><button class="btn sec" id="lPlano">📋 Lista a partir do plano (Excel)</button>`+(S.listas.length?`<div class="list">${[...S.listas].sort((a,b)=>(b.criado||'').localeCompare(a.criado||'')).map(l=>`<div class="item" data-l="${l.id}"><div class="ico" style="background:#E2EFDA">📝</div><div class="mid"><div>${esc(l.nome)}</div><small>${l.itens.length} artigos · ${l.itens.filter(i=>i.feito).length} feitos</small></div><div class="val" style="color:var(--sub)">›</div></div>`).join('')}</div>`:'<div class="empty">Sem listas.</div>');
  }
  openSheet(`<div class="top"><button class="lnk" id="mC">Fechar</button><h2>Mercados</h2><span style="width:60px"></span></div>
  <div class="seg" id="mT">${tabs.map(([k,l])=>`<button data-t="${k}" class="${MTAB===k?'on':''}">${l}</button>`).join('')}</div>${body}`);
  $('#mC').onclick=closeSheet;
  $('#mT').onclick=e=>{const b=e.target.closest('button');if(b)openMercados(b.dataset.t);};
  if($('#mNovo'))$('#mNovo').onclick=()=>escolherFoto({});
  document.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>{const c=S.compras.find(x=>x.id===e.dataset.c);if(c)revisaoCompra({},{},c);});
  if($('#mQ'))$('#mQ').oninput=()=>{MQ=$('#mQ').value;const pos=$('#mQ').selectionStart;openMercados('comparar');const n=$('#mQ');n.focus();n.setSelectionRange(pos,pos);};
  document.querySelectorAll('[data-addl]').forEach(b=>b.onclick=()=>escolherListaPara(b.dataset.addl));
  if($('#lPlano'))$('#lPlano').onclick=listaDoPlano;
  if($('#lNova'))$('#lNova').onclick=()=>{const l={id:'L'+Date.now().toString(36),nome:'Compras '+new Date().toLocaleDateString(locale()),itens:[],criado:new Date().toISOString()};S.listas.push(l);save();abrirLista(l.id);};
  document.querySelectorAll('[data-l]').forEach(e=>e.onclick=()=>abrirLista(e.dataset.l));
}
/* preço por unidade normalizado: kg se foi pesado; se o texto traz o peso/volume da embalagem («5KG», «500 G», «1,5 L») → €/kg ou €/L; senão €/un */
function precoUnit(i){
  let un='un',q=+i.qtd||1;
  if(i.kg)un='kg';
  else{const m=String(i.raw||'').match(/(\d+(?:[.,]\d+)?)\s*(KG|K|GR|G|ML|CL|L)\b/i);
    if(m){let n=num2(m[1]);const u=m[2].toUpperCase();if(u==='G'||u==='GR'||u==='ML')n/=1000;if(u==='CL')n/=100;
      if(n>0){un=/L$/.test(u)?'L':'kg';q=q*n;}}}
  return{un,q,u:(+i.valor)/q};
}
const unidadeIgual=(lista,app)=>lista===app||((lista==='un'||lista==='dz')&&app==='un');
function precosPorProduto(){
  const P={};
  [...S.compras].sort((a,b)=>a.data.localeCompare(b.data)).forEach(c=>c.itens.forEach(i=>{
    if(!i.prod)return;const pu=precoUnit(i);const u=r2(pu.u);if(!(u>0))return;
    const ref=refDe(i.prod);if(ref&&!unidadeIgual(ref.un,pu.un))return; // unidade diferente da lista (ex.: saco vs kg) → não compara
    P[i.prod]=P[i.prod]||{};const o=P[i.prod][c.mercado]||{n:0};P[i.prod][c.mercado]={unit:u,data:c.data,n:o.n+1,kg:pu.un==='kg',un:pu.un};}));
  REF_LISTA.forEach(r=>{P[r.prod]=P[r.prod]||{};if(!P[r.prod][r.loja])P[r.prod][r.loja]={unit:r.preco,data:REF_DATA,n:0,kg:r.un==='kg',ref:true,un:r.un};});
  return P;
}
function escolherListaPara(prod){
  if(!S.listas.length){const l={id:'L'+Date.now().toString(36),nome:'Compras '+new Date().toLocaleDateString(locale()),itens:[],criado:new Date().toISOString()};S.listas.push(l);}
  const l=[...S.listas].sort((a,b)=>(b.criado||'').localeCompare(a.criado||''))[0];
  if(!l.itens.some(i=>i.prod===prod))l.itens.push({id:'i'+Date.now().toString(36),prod,qtd:1,feito:false});
  save();toast(`«${prod}» adicionado a ${l.nome}`);
}

/* ---------------- listas de compras ---------------- */
let LVIEW='itens';
function abrirLista(id){
  const l=S.listas.find(x=>x.id===id);if(!l){openMercados('listas');return;}
  const P=precosPorProduto();const prods=produtos();
  let body='';
  if(LVIEW==='itens'){
    body=`<div class="row2" style="grid-template-columns:1fr auto"><label class="f" style="margin:0"><small>Adicionar artigo (da lista ou novo)</small><input id="laN" list="dlProd2" placeholder="ex.: Leite meio-gordo"><datalist id="dlProd2">${prods.map(p=>`<option value="${esc(p)}">`).join('')}</datalist></label><button class="btn" id="laA" style="margin:0;width:64px">＋</button></div>
    <div class="list" style="margin-top:10px">${l.itens.map((i,k)=>`<div class="chk" style="padding:9px 12px;background:var(--card)"><input type="checkbox" data-f="${k}" ${i.feito?'checked':''}><div><div style="${i.feito?'text-decoration:line-through;color:var(--sub)':''}">${esc(i.prod)}</div><small style="color:var(--sub)">${P[i.prod]?'melhor: '+melhor(P[i.prod]).m+' · '+fmt(melhor(P[i.prod]).u):'sem preço registado'}</small></div>
      <input class="search" style="margin:0;width:56px;padding:6px;text-align:center" inputmode="decimal" data-qq="${k}" value="${String(i.qtd).replace('.',',')}"><button class="lnk" data-xx="${k}">✕</button></div>`).join('')||'<div class="empty">Lista vazia</div>'}</div>`;
  } else {
    const grupos={};let semPreco=[];
    l.itens.forEach(i=>{const p=P[i.prod];if(!p){semPreco.push(i);return;}const b=melhor(p);(grupos[b.m]=grupos[b.m]||[]).push({...i,u:b.u,kg:b.kg});});
    const ms=Object.keys(grupos).sort((a,b)=>grupos[b].length-grupos[a].length);
    let totalG=0;
    body=ms.map(m=>{const t=r2(grupos[m].reduce((s,i)=>s+i.u*(+i.qtd||1),0));totalG+=t;
      return `<div class="card"><div style="display:flex;justify-content:space-between"><b>🛒 ${esc(m)}</b><b>${fmt(t)}</b></div><table class="mini">${grupos[m].map(i=>`<tr><td>${i.feito?'✔ ':''}${esc(i.prod)} <small style="color:var(--sub)">× ${String(i.qtd).replace('.',',')}${i.kg?' kg':''}</small></td><td>${fmt(r2(i.u*(+i.qtd||1)))}</td></tr>`).join('')}</table></div>`;}).join('')
      +(semPreco.length?`<div class="card"><b>❔ Sem preço registado</b><table class="mini">${semPreco.map(i=>`<tr><td>${esc(i.prod)}</td><td>× ${String(i.qtd).replace('.',',')}</td></tr>`).join('')}</table></div>`:'')
      +`<div class="card" style="text-align:center">Total estimado (comprando cada artigo no mais barato): <b>${fmt(r2(totalG))}</b></div>
      <p class="hint">Estimativa com o último preço registado de cada artigo em cada mercado.</p>`;
  }
  openSheet(`<div class="top"><button class="lnk" id="laV">‹ Listas</button><h2 style="max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(l.nome)}</h2><button class="lnk" id="laR">Nome</button></div>
  <div class="seg" id="laT"><button data-v="itens" class="${LVIEW==='itens'?'on':''}">📝 Artigos</button><button data-v="merc" class="${LVIEW==='merc'?'on':''}">🛒 Por mercado</button></div>
  ${body}
  <button class="btn sec" id="laS">Partilhar / copiar lista</button>
  <button class="btn del" id="laX">Eliminar lista</button>`);
  $('#laV').onclick=()=>openMercados('listas');
  $('#laT').onclick=e=>{const b=e.target.closest('button');if(b){LVIEW=b.dataset.v;abrirLista(id);}};
  $('#laR').onclick=()=>{openSheet(`<div class="top"><button class="lnk" id="rnC">Voltar</button><h2>Nome da lista</h2><button class="lnk" id="rnS"><b>Guardar</b></button></div><label class="f"><small>Nome</small><input id="rnN" value="${esc(l.nome)}"></label>`);$('#rnC').onclick=()=>abrirLista(id);$('#rnS').onclick=()=>{l.nome=$('#rnN').value.trim()||l.nome;save();abrirLista(id);};};
  const add=()=>{const v=$('#laN').value.trim();if(!v)return;if(!l.itens.some(i=>normKey(i.prod)===normKey(v)))l.itens.push({id:'i'+Date.now().toString(36),prod:v,qtd:1,feito:false});save();abrirLista(id);setTimeout(()=>$('#laN')&&$('#laN').focus(),50);};
  if($('#laA'))$('#laA').onclick=add;
  if($('#laN'))$('#laN').onkeydown=e=>{if(e.key==='Enter')add();};
  document.querySelectorAll('[data-f]').forEach(c=>c.onchange=()=>{l.itens[+c.dataset.f].feito=c.checked;save();abrirLista(id);});
  document.querySelectorAll('[data-qq]').forEach(c=>c.onchange=()=>{const v=num(c.value);if(!isNaN(v)&&v>0){l.itens[+c.dataset.qq].qtd=v;save();}});
  document.querySelectorAll('[data-xx]').forEach(b=>b.onclick=()=>{l.itens.splice(+b.dataset.xx,1);save();abrirLista(id);});
  $('#laS').onclick=async()=>{const P2=precosPorProduto();const g={};l.itens.forEach(i=>{const b=P2[i.prod]?melhor(P2[i.prod]).m:'Sem preço';(g[b]=g[b]||[]).push(i);});
    const t=l.nome+'\n'+Object.entries(g).map(([m,is])=>'\n'+m+':\n'+is.map(i=>(i.feito?'✔ ':'- ')+i.prod+(i.qtd!=1?' x'+i.qtd:'')).join('\n')).join('\n');
    try{if(navigator.share){await navigator.share({text:t});return;}}catch(e){if(e&&e.name==='AbortError')return;}
    try{await navigator.clipboard.writeText(t);toast('Lista copiada');}catch(e){toast('Não foi possível copiar');}};
  $('#laX').onclick=()=>confirmBox('Eliminar a lista «'+l.nome+'»?',()=>{S.listas=S.listas.filter(x=>x.id!==id);save();openMercados('listas');});
}
function listaDoPlano(){
  const op=[['A','Semana A'],['B','Semana B'],['C','Semana C'],['D','Semana D'],['M','Mês inteiro (média × 4,33 + despensa)']];
  openSheet(`<div class="top"><button class="lnk" id="lpC">Voltar</button><h2>Lista do plano</h2><span style="width:60px"></span></div>
  <p class="hint">Quantidades da aba LISTA DE COMPRAS do Excel (cardápio de 4 semanas). Depois podem editar a lista à vontade.</p>
  ${op.map(o=>`<button class="btn sec" data-lp="${o[0]}">${o[1]}</button>`).join('')}`);
  $('#lpC').onclick=()=>openMercados('listas');
  document.querySelectorAll('[data-lp]').forEach(b=>b.onclick=()=>{const k=b.dataset.lp;const ix='ABCD'.indexOf(k);
    const itens=REF_LISTA.map(r=>{const q=ix>=0?r.sem[ix]:(r.sem.reduce((a,b)=>a+b,0)/4*4.33+r.extra);return{prod:r.prod,q:Math.round(q*100)/100};}).filter(x=>x.q>0)
      .map((x,j)=>({id:'i'+Date.now().toString(36)+j,prod:x.prod,qtd:x.q,feito:false}));
    const l={id:'L'+Date.now().toString(36),nome:'Plano · '+(ix>=0?'Semana '+k:'Mês')+' · '+new Date().toLocaleDateString(locale()),itens,criado:new Date().toISOString()};
    S.listas.push(l);save();LVIEW='merc';abrirLista(l.id);});
}
/* linhas de artigos (tickets) para o CSV — o Excel usa-as para atualizar a aba LISTA DE COMPRAS */
function artigosCsv(d,a,todos){
  const out=[];
  (S.compras||[]).filter(c=>c.data>=d&&c.data<=a&&(todos||!c.expArt||c.expArt!==(c.ver||1))).forEach(c=>c.itens.forEach((i,k)=>{
    const pu=precoUnit(i),un=pu.un,q=pu.q;
    out.push({c,cols:[c.id+'-'+k,c.ver||1,'ativo',c.data,'Artigo',i.prod,c.mercado,un,(+i.valor).toFixed(2),'Nao',String(Math.round(q*1000)/1000),((+i.valor)/q).toFixed(3),i.raw||'',c.quem||S.quem||'',c.criado||'']});}));
  (S.compras||[]).forEach(c=>{if(c.expN&&c.expN>c.itens.length&&c.expArt!==(c.ver||1)&&c.data>=d&&c.data<=a)for(let k=c.itens.length;k<c.expN;k++)out.push({c,cols:[c.id+'-'+k,c.ver||1,'excluido',c.data,'Artigo','',c.mercado,'','0.00','Nao','0','0','','','']});});
  (S.comprasDel||[]).forEach(x=>{for(let k=0;k<x.n;k++)out.push({del:x,cols:[x.id+'-'+k,99,'excluido',x.data,'Artigo','','','','0.00','Nao','0','0','','','']});});
  return out;
}
function melhor(pm){let b=null;for(const [m,v] of Object.entries(pm)){if(!b||v.unit<b.u)b={m,u:v.unit,kg:v.kg};}return b;}
