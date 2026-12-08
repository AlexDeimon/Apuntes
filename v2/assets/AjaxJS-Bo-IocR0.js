import{d as Z,u as ee,r as c,h as H,z as se,c as l,b as e,e as i,f as t,a as E,F as g,l as f,g as m,t as o,w as ae,j as S,A as te,i as D,k as M,q as oe,o as n,_ as ne}from"./index-DEWsVduY.js";import{C as d}from"./CodeBlock-D9hAd26e.js";import{R as re}from"./ReferenceSection-BSFPRDcs.js";import{_ as le}from"./portada-DiCtIBfT.js";const ie={class:"module-content"},de={class:"topic-section"},ce={class:"card info"},ue={class:"format-grid"},pe={class:"format-name"},ve={class:"format-mime"},me={class:"format-desc"},ge={class:"topic-section"},fe={class:"cards-grid"},be={class:"card info"},he={class:"table-responsive"},ye={class:"custom-table"},xe={class:"cards-grid"},Se={class:"card demo-card"},Te={class:"demo-row"},we=["disabled"],Ce={key:0,class:"spinner"},Ee={class:"log-box"},je={key:0,class:"log-empty"},Pe={key:0,class:"user-list"},Ae={class:"u-avatar"},ke={class:"u-info"},Oe={class:"topic-section"},Le={class:"section-desc"},Re={class:"cards-grid"},Ne={class:"card info"},He={class:"card warning"},De={class:"card info"},Me={class:"table-responsive"},Ue={class:"custom-table"},ze={class:"cards-grid"},Je={class:"cards-grid"},qe={class:"card demo-card"},$e={class:"demo-row"},Fe=["disabled"],Ie=["disabled"],Xe={class:"demo-status"},Be={key:0,class:"spinner"},_e={key:0,class:"user-list"},Ge={class:"u-avatar"},Ve={class:"u-info"},Qe={key:1,class:"user-error"},We={key:2,class:"log-empty"},Ye={class:"topic-section"},Ke={class:"card info"},Ze={class:"table-responsive"},es={class:"custom-table"},ss={class:"cards-grid"},as={class:"card info"},ts={class:"card info"},os={class:"cards-grid"},ns={class:"card demo-card"},rs={class:"field"},ls=["disabled"],is={class:"field"},ds=["disabled"],cs={class:"demo-row"},us=["disabled"],ps={key:0,class:"spinner"},vs={class:"cards-grid"},ms={class:"card info"},gs={class:"card recommended"},fs={class:"topic-section"},bs={class:"cards-grid"},hs={class:"card demo-card"},ys={class:"demo-row"},xs=["disabled"],Ss={key:0,class:"blob-info"},Ts=["src"],ws={class:"topic-section"},Cs={class:"cards-grid"},Es={class:"card info"},js={class:"card info"},Ps={class:"topic-section"},As={class:"cards-grid"},ks={class:"card info"},Os={class:"error-table"},Ls={class:"error-desc"},Rs={class:"card recommended"},Ns={class:"topic-section"},Hs={class:"cards-grid"},Ds={class:"topic-section"},Ms={class:"card info"},Us={class:"table-responsive"},zs={class:"custom-table"},Js={class:"cards-grid"},qs={class:"card recommended"},$s={class:"card info"},Fs={class:"topic-section"},Is={class:"cards-grid"},Xs={class:"card warning"},k="https://jsonplaceholder.typicode.com",Bs=Z({__name:"AjaxJS",setup(_s){const U=ee(),z=(r,s)=>{var v;const a=(v=oe[r])==null?void 0:v.find(K=>K.id===s);a&&U.addTab({id:`${r}-${s}`,title:a.name,route:`/${r}/${s}`,moduleId:s,techId:r})},J=[{name:"JSON",mime:"application/json",desc:"El estándar actual. Ligero y nativo de JavaScript (res.json())."},{name:"XML",mime:"application/xml",desc:"Formato original de AJAX. Más pesado; se lee con DOMParser."},{name:"HTML",mime:"text/html",desc:"Fragmentos listos para insertar (usado por HTMX)."},{name:"Texto",mime:"text/plain",desc:"Contenido sin estructura (res.text())."},{name:"Binario",mime:"image/*, application/pdf",desc:"Imágenes, audio, PDF (res.blob() / arrayBuffer())."}],q=[{name:"UNSENT",desc:"El objeto fue creado pero open() aún no se ha llamado."},{name:"OPENED",desc:"open() fue llamado; se pueden fijar cabeceras y llamar a send()."},{name:"HEADERS_RECEIVED",desc:"send() fue llamado y ya llegaron las cabeceras y el status."},{name:"LOADING",desc:"Se está descargando el cuerpo (responseText parcial)."},{name:"DONE",desc:"La operación terminó (con éxito o con error)."}],$=[{name:"json()",returns:"Promise<any>",desc:"Convierte el cuerpo JSON en un objeto de JavaScript. El más usado."},{name:"text()",returns:"Promise<string>",desc:"Lee texto plano, HTML o XML. Siempre se decodifica como UTF-8."},{name:"blob()",returns:"Promise<Blob>",desc:"Archivos binarios (mp3, pdf, jpg...) para mostrarlos o descargarlos sin manipular su contenido."},{name:"arrayBuffer()",returns:"Promise<ArrayBuffer>",desc:"Archivos binarios en bruto cuando necesitas manipular los bytes."},{name:"bytes()",returns:"Promise<Uint8Array>",desc:"Atajo moderno: los bytes ya como Uint8Array (soporte reciente)."},{name:"formData()",returns:"Promise<FormData>",desc:"Lee cuerpos multipart/form-data o urlencoded."},{name:"clone()",returns:"Response",desc:"Crea una copia idéntica para poder leer el cuerpo dos veces."}],F=[{name:"GET",use:"Obtener recursos",body:"No",idem:!0},{name:"POST",use:"Crear un recurso o ejecutar una acción",body:"Sí",idem:!1},{name:"PUT",use:"Reemplazar un recurso completo",body:"Sí",idem:!0},{name:"PATCH",use:"Modificar parcialmente un recurso",body:"Sí",idem:!1},{name:"DELETE",use:"Eliminar un recurso",body:"Opcional",idem:!0}],I=[{kind:"Red",cls:"ek-net",desc:"Sin conexión, DNS, CORS bloqueado: fetch se RECHAZA (TypeError)."},{kind:"HTTP",cls:"ek-http",desc:"404, 500...: fetch se CUMPLE con res.ok = false."},{kind:"Abort",cls:"ek-abort",desc:"Cancelada o timeout: se rechaza con AbortError / TimeoutError."},{kind:"Parseo",cls:"ek-parse",desc:"res.json() falla si el cuerpo no es JSON válido (SyntaxError)."}],X=[{feature:"Basado en",xhr:"Eventos / callbacks",xhrCls:"text-danger",fetch:"Promesas",fetchCls:"text-success",lib:"Promesas",libCls:"text-success"},{feature:"Sintaxis",xhr:"Verbosa",xhrCls:"text-danger",fetch:"Concisa",fetchCls:"text-success",lib:"Muy concisa",libCls:"text-success"},{feature:"JSON automático",xhr:"No",xhrCls:"text-danger",fetch:"Manual (res.json())",fetchCls:"",lib:"Sí",libCls:"text-success"},{feature:"Rechaza en errores HTTP",xhr:"No",xhrCls:"text-danger",fetch:"No",fetchCls:"text-danger",lib:"Sí",libCls:"text-success"},{feature:"Progreso de subida",xhr:"Sí",xhrCls:"text-success",fetch:"No (sin soporte simple)",fetchCls:"text-danger",lib:"Sí (Axios)",libCls:"text-success"},{feature:"Cancelación",xhr:"abort()",xhrCls:"",fetch:"AbortController",fetchCls:"text-success",lib:"AbortController",libCls:"text-success"},{feature:"Streams",xhr:"No",xhrCls:"text-danger",fetch:"Sí (res.body)",fetchCls:"text-success",lib:"Limitado",libCls:""},{feature:"Dependencias",xhr:"Nativo",xhrCls:"text-success",fetch:"Nativo",fetchCls:"text-success",lib:"Paquete externo",libCls:""}],B=["UNSENT","OPENED","HEADERS_RECEIVED","LOADING","DONE"],h=c(!1),j=c([]),T=c([]);function _(){h.value=!0,j.value=[],T.value=[];const r=Date.now(),s=v=>j.value.push(`[+${Date.now()-r} ms] ${v}`),a=new XMLHttpRequest;a.onreadystatechange=()=>{const v=a.readyState>=2?` · status ${a.status}`:"";s(`readyState ${a.readyState} · ${B[a.readyState]}${v}`)},a.onload=()=>{a.status>=200&&a.status<300?(T.value=JSON.parse(a.responseText),s(`onload → ${T.value.length} usuarios parseados`)):s(`onload → error HTTP ${a.status}`),h.value=!1},a.onerror=()=>{s("onerror → fallo de red"),h.value=!1},a.timeout=8e3,a.ontimeout=()=>{s("ontimeout → tiempo agotado"),h.value=!1},a.open("GET",`${k}/users`),a.send()}const u=c("idle"),O=c([]),L=c(""),G=H(()=>({idle:"sin consultar",loading:"cargando…",ok:"éxito",error:"error"})[u.value]);async function R(r){u.value="loading",O.value=[],L.value="";try{const s=await fetch(`${k}/${r}`);if(!s.ok)throw new Error(`HTTP ${s.status}: no se encontró el recurso`);const a=await s.json();O.value=Array.isArray(a)?a:[a],u.value="ok"}catch(s){L.value=s.message,u.value="error"}}const w=c("Mi primer post con fetch"),P=c("Contenido enviado desde la demo de AJAX."),y=c(!1),b=c(null),C=c(""),V=H(()=>`const res = await fetch('${k}/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    title: '${w.value}',
    body: '${P.value}',
    userId: 1
  })
});

console.log(res.status);          // ${b.value??"201"}
const creado = await res.json();  // { ..., id: 101 }`);async function Q(){y.value=!0,b.value=null,C.value="";try{const r=await fetch(`${k}/posts`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:w.value,body:P.value,userId:1})});b.value=r.status,C.value=JSON.stringify(await r.json(),null,2)}catch(r){b.value=0,C.value=JSON.stringify({error:r.message},null,2)}finally{y.value=!1}}const A=c(!1),p=c(""),x=c(null);function N(){p.value&&URL.revokeObjectURL(p.value),p.value="",x.value=null}async function W(){A.value=!0,N();try{const r=await fetch(le);if(!r.ok)throw new Error(`HTTP ${r.status}`);const s=await r.blob();p.value=URL.createObjectURL(s),x.value={type:s.type||r.headers.get("content-type")||"desconocido",size:`${(s.size/1024).toFixed(1)} KB (${s.size} bytes)`,url:p.value.length>46?p.value.slice(0,46)+"…":p.value}}catch(r){x.value={type:"error",size:"—",url:r.message}}finally{A.value=!1}}function Y(){const r=document.createElement("a");r.href=p.value,r.download="portada.webp",r.click()}return se(N),(r,s)=>(n(),l("div",ie,[s[78]||(s[78]=e("div",{class:"header-section"},[e("h1",{class:"main-title js"},"AJAX"),e("p",{class:"subtitle"},[t("Comunicarse con el servidor desde JavaScript, intercambiar datos y actualizar la interfaz "),e("strong",null,"sin recargar la página"),t(".")])],-1)),e("section",de,[s[6]||(s[6]=E('<h2 class="section-title js" data-v-24e25859>¿Qué es AJAX?</h2><p class="section-desc" data-v-24e25859><strong data-v-24e25859>AJAX</strong> no es una tecnología, sino un <strong data-v-24e25859>enfoque</strong> que combina HTML, CSS, JavaScript y el DOM con peticiones HTTP asíncronas. Permite realizar actualizaciones rápidas e incrementales en la interfaz, haciendo la aplicación más ágil y receptiva a las acciones del usuario.</p><div class="cards-grid" data-v-24e25859><div class="card info" data-v-24e25859><div class="card-header" data-v-24e25859><h3 data-v-24e25859>Las dos ideas clave</h3></div><ul class="def-list" data-v-24e25859><li data-v-24e25859><span class="def-term" data-v-24e25859>Peticiones sin recarga:</span> se hacen solicitudes al servidor sin que el navegador recargue toda la página.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Trabajar con la respuesta:</span> se reciben datos (JSON, XML, HTML, texto o archivos) y se usan para modificar solo una parte del DOM.</li></ul><p data-v-24e25859>Aunque la X significa XML, hoy se prefiere <strong data-v-24e25859>JSON</strong>: es nativo de JavaScript y más ligero.</p></div><div class="card recommended" data-v-24e25859><div class="card-header" data-v-24e25859><h3 data-v-24e25859>Flujo de una petición AJAX</h3></div><div class="flow" data-v-24e25859><div class="flow-step fs-1" data-v-24e25859><span data-v-24e25859>1</span> El usuario hace una acción (clic, escribir, scroll)</div><div class="flow-arrow" data-v-24e25859>↓</div><div class="flow-step fs-2" data-v-24e25859><span data-v-24e25859>2</span> JavaScript envía la petición (fetch / XHR)</div><div class="flow-arrow" data-v-24e25859>↓</div><div class="flow-step fs-3" data-v-24e25859><span data-v-24e25859>3</span> El servidor procesa y responde con datos</div><div class="flow-arrow" data-v-24e25859>↓</div><div class="flow-step fs-4" data-v-24e25859><span data-v-24e25859>4</span> JavaScript actualiza solo una parte del DOM</div></div></div></div><br data-v-24e25859><br data-v-24e25859><div class="card info" data-v-24e25859><div class="card-header" data-v-24e25859><h3 data-v-24e25859>Web tradicional vs AJAX</h3></div><div class="table-responsive" data-v-24e25859><table class="custom-table" data-v-24e25859><thead data-v-24e25859><tr data-v-24e25859><th data-v-24e25859>Aspecto</th><th data-v-24e25859>Petición tradicional</th><th data-v-24e25859>AJAX</th></tr></thead><tbody data-v-24e25859><tr data-v-24e25859><td data-v-24e25859>Recarga de página</td><td class="text-danger" data-v-24e25859>Completa en cada acción</td><td class="text-success" data-v-24e25859>Ninguna</td></tr><tr data-v-24e25859><td data-v-24e25859>Datos transferidos</td><td class="text-danger" data-v-24e25859>HTML completo</td><td class="text-success" data-v-24e25859>Solo los datos necesarios (JSON)</td></tr><tr data-v-24e25859><td data-v-24e25859>Estado de la interfaz</td><td class="text-danger" data-v-24e25859>Se pierde (scroll, formularios)</td><td class="text-success" data-v-24e25859>Se conserva</td></tr><tr data-v-24e25859><td data-v-24e25859>Experiencia del usuario</td><td class="text-danger" data-v-24e25859>Parpadeos y esperas</td><td class="text-success" data-v-24e25859>Fluida e incremental</td></tr></tbody></table></div></div><br data-v-24e25859><br data-v-24e25859>',8)),e("div",ce,[s[5]||(s[5]=e("div",{class:"card-header"},[e("h3",null,"Formatos de datos habituales")],-1)),e("div",ue,[(n(),l(g,null,f(J,a=>e("div",{key:a.name,class:"format-card"},[e("div",pe,o(a.name),1),e("div",ve,o(a.mime),1),e("div",me,o(a.desc),1)])),64))])])]),s[79]||(s[79]=e("hr",{class:"divider"},null,-1)),e("section",ge,[s[9]||(s[9]=e("h2",{class:"section-title js"},"XMLHttpRequest (XHR)",-1)),s[10]||(s[10]=e("p",{class:"section-desc"},[t("El objeto original de AJAX. Permite recuperar datos de una URL sin actualizar la página completa. Funciona con "),e("strong",null,"eventos y callbacks"),t(", y aunque hoy se usa "),e("code",null,"fetch"),t(", sigue presente en código heredado y es el único que ofrece progreso de "),e("em",null,"subida"),t(" de forma sencilla.")],-1)),e("div",fe,[e("div",be,[s[8]||(s[8]=e("div",{class:"card-header"},[e("h3",null,"Ciclo de vida: readyState")],-1)),e("div",he,[e("table",ye,[s[7]||(s[7]=e("thead",null,[e("tr",null,[e("th",null,"Valor"),e("th",null,"Constante"),e("th",null,"Significado")])],-1)),e("tbody",null,[(n(),l(g,null,f(q,(a,v)=>e("tr",{key:v},[e("td",null,[e("code",null,o(v),1)]),e("td",null,[e("code",null,o(a.name),1)]),e("td",null,o(a.desc),1)])),64))])])])]),e("div",null,[i(d,{language:"javascript",code:`const xhr = new XMLHttpRequest();

xhr.open('GET', 'https://jsonplaceholder.typicode.com/users');

xhr.onload = () => {
  if (xhr.status >= 200 && xhr.status < 300) {
    const usuarios = JSON.parse(xhr.responseText);
    console.log(usuarios);
  } else {
    console.error('Error HTTP:', xhr.status);
  }
};

xhr.onerror = () => console.error('Fallo de red');
xhr.ontimeout = () => console.error('Tiempo agotado');
xhr.timeout = 5000;

xhr.send();`})])]),s[11]||(s[11]=e("h3",{class:"subsection-title"},"Demo 1: Get data users con XMLHttpRequest",-1)),e("div",xe,[e("div",Se,[e("div",Te,[e("button",{class:"run-btn",disabled:h.value,onClick:_},o(h.value?"Cargando…":"▶ Get data users"),9,we),h.value?(n(),l("span",Ce)):m("",!0)]),e("div",Ee,[j.value.length?m("",!0):(n(),l("div",je,"Pulsa el botón para ver cómo cambia readyState…")),(n(!0),l(g,null,f(j.value,(a,v)=>(n(),l("div",{key:v,class:"log-line"},o(a),1))),128))]),T.value.length?(n(),l("ul",Pe,[(n(!0),l(g,null,f(T.value.slice(0,5),a=>(n(),l("li",{key:a.id},[e("span",Ae,o(a.name.charAt(0)),1),e("span",ke,[e("strong",null,o(a.name),1),e("small",null,o(a.email),1)])]))),128))])):m("",!0)]),e("div",null,[i(d,{language:"javascript",code:`const READY = ['UNSENT', 'OPENED', 'HEADERS_RECEIVED', 'LOADING', 'DONE'];

const xhr = new XMLHttpRequest();

// Se dispara cada vez que cambia readyState
xhr.onreadystatechange = () => {
  console.log('readyState', xhr.readyState, READY[xhr.readyState]);
};

xhr.open('GET', 'https://jsonplaceholder.typicode.com/users'); // → 1
xhr.send();                                                    // → 2, 3, 4

// Eventos modernos de XHR
xhr.onloadstart = () => console.log('Empieza');
xhr.onprogress  = (e) => console.log(e.loaded, 'bytes');
xhr.onloadend   = () => console.log('Terminó (éxito o error)');

// Subida con progreso (algo que fetch aún no hace fácil)
xhr.upload.onprogress = (e) => {
  const porcentaje = Math.round((e.loaded / e.total) * 100);
  console.log('Subiendo', porcentaje + '%');
};`})])])]),s[80]||(s[80]=e("hr",{class:"divider"},null,-1)),e("section",Oe,[s[29]||(s[29]=e("h2",{class:"section-title js"},"Fetch API",-1)),e("p",Le,[s[12]||(s[12]=t("Interfaz moderna, basada en ")),s[13]||(s[13]=e("strong",null,"promesas",-1)),s[14]||(s[14]=t(", para trabajar con peticiones y respuestas HTTP. El método global ")),s[15]||(s[15]=e("code",null,"fetch()",-1)),s[16]||(s[16]=t(" devuelve una promesa que se resuelve con un objeto ")),s[17]||(s[17]=e("code",null,"Response",-1)),s[18]||(s[18]=t(". Se combina de forma natural con ")),e("a",{href:"#",onClick:s[0]||(s[0]=ae(a=>z("js","asyncawait"),["prevent"])),class:"link-external"},"async/await"),s[19]||(s[19]=t("."))]),e("div",Re,[e("div",Ne,[s[20]||(s[20]=e("div",{class:"card-header"},[e("h3",null,"Sintaxis básica")],-1)),i(d,{language:"javascript",code:`// fetch(url, opciones?) → Promise<Response>

// Con .then()
fetch('https://jsonplaceholder.typicode.com/users')
  .then(res => res.json())
  .then(usuarios => console.log(usuarios))
  .catch(err => console.error(err));

// Con async/await (recomendado)
async function obtenerUsuarios() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const usuarios = await res.json();
  return usuarios;
}`})]),e("div",He,[s[21]||(s[21]=e("div",{class:"card-header"},[e("h3",null,"fetch no rechaza con errores HTTP"),e("span",{class:"badge warning"},"Importante")],-1)),s[22]||(s[22]=e("p",null,[t("La promesa solo se rechaza ante "),e("strong",null,"fallos de red"),t(". Un "),e("code",null,"404"),t(" o "),e("code",null,"500"),t(" es una respuesta válida: comprueba "),e("code",null,"res.ok"),t(" (status 200–299).")],-1)),i(d,{language:"javascript",code:`async function getJSON(url, opciones) {
  const res = await fetch(url, opciones);

  if (!res.ok) {
    // res.status → 404, res.statusText → 'Not Found'
    throw new Error(\`HTTP \${res.status}: \${res.statusText}\`);
  }

  // 204 No Content no trae cuerpo
  if (res.status === 204) return null;

  return res.json();
}`})])]),s[30]||(s[30]=e("br",null,null,-1)),s[31]||(s[31]=e("br",null,null,-1)),e("div",De,[s[24]||(s[24]=e("div",{class:"card-header"},[e("h3",null,"Métodos para leer el cuerpo (Response)")],-1)),s[25]||(s[25]=e("p",{class:"sectios-desc"},[t("El cuerpo solo se puede leer "),e("strong",null,"una vez"),t(". Si necesitas leerlo dos veces, usa "),e("code",null,"res.clone()"),t(" antes.")],-1)),e("div",Me,[e("table",Ue,[s[23]||(s[23]=e("thead",null,[e("tr",null,[e("th",null,"Método"),e("th",null,"Devuelve"),e("th",null,"Cuándo usarlo")])],-1)),e("tbody",null,[(n(),l(g,null,f($,a=>e("tr",{key:a.name},[e("td",null,[e("code",null,o(a.name),1)]),e("td",null,[e("code",null,o(a.returns),1)]),e("td",null,o(a.desc),1)])),64))])])])]),s[32]||(s[32]=e("br",null,null,-1)),s[33]||(s[33]=e("br",null,null,-1)),e("div",ze,[s[26]||(s[26]=E('<div class="card info" data-v-24e25859><div class="card-header" data-v-24e25859><h3 data-v-24e25859>Propiedades de Response</h3></div><ul class="def-list" data-v-24e25859><li data-v-24e25859><span class="def-term" data-v-24e25859>ok:</span> true si el status está entre 200 y 299.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>status / statusText:</span> código HTTP y su texto.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>headers:</span> objeto Headers (res.headers.get(&#39;content-type&#39;)).</li><li data-v-24e25859><span class="def-term" data-v-24e25859>url / redirected:</span> URL final y si hubo redirecciones.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>type:</span> basic, cors, opaque... según el origen.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>body:</span> ReadableStream para leer por trozos.</li></ul></div>',1)),e("div",null,[i(d,{language:"javascript",code:`const res = await fetch('/api/datos');

console.log(res.ok);          // true
console.log(res.status);      // 200
console.log(res.statusText);  // 'OK'
console.log(res.url);         // URL final
console.log(res.redirected);  // false

console.log(res.headers.get('content-type'));
// 'application/json; charset=utf-8'

for (const [clave, valor] of res.headers) {
  console.log(clave, valor);
}

// Leer el cuerpo dos veces
const copia = res.clone();
const texto = await res.text();
const json  = await copia.json();`})])]),s[34]||(s[34]=e("h3",{class:"subsection-title"},"Demo 2: GET con fetch",-1)),e("div",Je,[e("div",qe,[e("div",$e,[e("button",{class:"run-btn",disabled:u.value==="loading",onClick:s[1]||(s[1]=a=>R("users"))},o(u.value==="loading"?"Consultando…":"▶ Get data users"),9,Fe),e("button",{class:"seg-btn",disabled:u.value==="loading",onClick:s[2]||(s[2]=a=>R("users/9999"))},"Forzar error 404",8,Ie)]),e("div",Xe,[s[27]||(s[27]=e("span",{class:"status-label"},"Estado:",-1)),e("span",{class:S(["status-pill","pill-"+u.value])},[u.value==="loading"?(n(),l("span",Be)):m("",!0),t(" "+o(G.value),1)],2)]),u.value==="ok"?(n(),l("ul",_e,[(n(!0),l(g,null,f(O.value.slice(0,5),a=>(n(),l("li",{key:a.id},[e("span",Ge,o(a.name.charAt(0)),1),e("span",Ve,[e("strong",null,o(a.name),1),e("small",null,o(a.email),1)])]))),128))])):u.value==="error"?(n(),l("div",Qe,[s[28]||(s[28]=e("strong",null,"catch →",-1)),t(" "+o(L.value),1)])):u.value==="idle"?(n(),l("div",We,"Aún no se ha hecho ninguna consulta.")):m("",!0)]),e("div",null,[i(d,{language:"javascript",code:`const lista = document.querySelector('#lista');

async function cargarUsuarios() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);

    const usuarios = await res.json();

    lista.innerHTML = '';
    for (const u of usuarios) {
      const li = document.createElement('li');
      li.textContent = \`\${u.name} (\${u.email})\`;  // textContent: seguro
      lista.append(li);
    }
  } catch (error) {
    lista.textContent = 'Error: ' + error.message;
  }
}

document.querySelector('#boton').addEventListener('click', cargarUsuarios);`})])])]),s[81]||(s[81]=e("hr",{class:"divider"},null,-1)),e("section",Ye,[s[46]||(s[46]=e("h2",{class:"section-title js"},"Enviar datos: POST, PUT, PATCH y DELETE",-1)),s[47]||(s[47]=e("p",{class:"section-desc"},[t("Con el segundo parámetro de "),e("code",null,"fetch"),t(" se define el método, las cabeceras y el cuerpo. Al enviar JSON, recuerda usar "),e("code",null,"JSON.stringify()"),t(" y la cabecera "),e("code",null,"Content-Type"),t(".")],-1)),e("div",Ke,[e("div",Ze,[e("table",es,[s[35]||(s[35]=e("thead",null,[e("tr",null,[e("th",null,"Método"),e("th",null,"Uso típico"),e("th",null,"Cuerpo"),e("th",null,"Idempotente")])],-1)),e("tbody",null,[(n(),l(g,null,f(F,a=>e("tr",{key:a.name},[e("td",null,[e("code",null,o(a.name),1)]),e("td",null,o(a.use),1),e("td",null,o(a.body),1),e("td",{class:S(a.idem?"text-success":"text-danger")},o(a.idem?"Sí":"No"),3)])),64))])])])]),s[48]||(s[48]=e("br",null,null,-1)),s[49]||(s[49]=e("br",null,null,-1)),e("div",ss,[e("div",as,[s[36]||(s[36]=e("div",{class:"card-header"},[e("h3",null,"POST con JSON")],-1)),i(d,{language:"javascript",code:`const nuevo = { title: 'Mi post', body: 'Contenido', userId: 1 };

const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(nuevo)
});

console.log(res.status);        // 201 Created
const creado = await res.json();
console.log(creado.id);         // id asignado por el servidor`})]),e("div",ts,[s[37]||(s[37]=e("div",{class:"card-header"},[e("h3",null,"PUT, PATCH y DELETE")],-1)),i(d,{language:"javascript",code:`const base = 'https://jsonplaceholder.typicode.com/posts/1';
const json = { 'Content-Type': 'application/json' };

// PUT: reemplaza el recurso completo
await fetch(base, {
  method: 'PUT',
  headers: json,
  body: JSON.stringify({ id: 1, title: 'Nuevo', body: 'Texto', userId: 1 })
});

// PATCH: modifica solo algunos campos
await fetch(base, {
  method: 'PATCH',
  headers: json,
  body: JSON.stringify({ title: 'Solo el título' })
});

// DELETE: elimina el recurso
await fetch(base, { method: 'DELETE' });`})])]),s[50]||(s[50]=e("h3",{class:"subsection-title"},"Demo 3: Enviar datos con POST",-1)),e("div",os,[e("div",ns,[e("label",rs,[s[38]||(s[38]=e("span",null,"title",-1)),D(e("input",{"onUpdate:modelValue":s[3]||(s[3]=a=>w.value=a),class:"text-input",type:"text",disabled:y.value},null,8,ls),[[M,w.value]])]),e("label",is,[s[39]||(s[39]=e("span",null,"body",-1)),D(e("textarea",{"onUpdate:modelValue":s[4]||(s[4]=a=>P.value=a),class:"text-input",rows:"3",disabled:y.value},null,8,ds),[[M,P.value]])]),e("div",cs,[e("button",{class:"run-btn",disabled:y.value||!w.value.trim(),onClick:Q},o(y.value?"Enviando…":"▶ Send data"),9,us),y.value?(n(),l("span",ps)):m("",!0)]),b.value!==null?(n(),l("div",{key:0,class:S(["post-result",b.value>=200&&b.value<300?"pr-ok":"pr-err"])},[s[40]||(s[40]=t(" Respuesta: ")),e("strong",null,"HTTP "+o(b.value),1)],2)):m("",!0),C.value?(n(),te(d,{key:1,language:"json",code:C.value},null,8,["code"])):m("",!0)]),e("div",null,[i(d,{language:"javascript",code:V.value},null,8,["code"]),s[41]||(s[41]=e("br",null,null,-1)),s[42]||(s[42]=e("br",null,null,-1)),s[43]||(s[43]=e("div",{class:"card info"},[e("p",null,[t("jsonplaceholder "),e("strong",null,"simula"),t(" la creación: responde con "),e("code",null,"201"),t(" y un "),e("code",null,"id"),t(", pero no guarda realmente el recurso.")])],-1))])]),s[51]||(s[51]=e("br",null,null,-1)),s[52]||(s[52]=e("br",null,null,-1)),e("div",vs,[e("div",ms,[s[44]||(s[44]=e("div",{class:"card-header"},[e("h3",null,"FormData y URLSearchParams")],-1)),i(d,{language:"javascript",code:`// FormData: envía formularios y archivos (multipart/form-data)
const form = document.querySelector('#formulario');
const datos = new FormData(form);
datos.append('extra', 'valor');

await fetch('/api/subir', {
  method: 'POST',
  body: datos   // NO pongas Content-Type: el navegador lo calcula
});

// URLSearchParams: formularios clásicos (x-www-form-urlencoded)
const params = new URLSearchParams({ nombre: 'Alex', rol: 'admin' });
await fetch('/api/login', { method: 'POST', body: params });

// Query string en un GET
const consulta = new URLSearchParams({ q: 'javascript', pagina: 2 });
const res = await fetch(\`/api/buscar?\${consulta}\`);`})]),e("div",gs,[s[45]||(s[45]=e("div",{class:"card-header"},[e("h3",null,"Opciones útiles de fetch")],-1)),i(d,{language:"javascript",code:`fetch('https://api.ejemplo.com/datos', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + token,
    'Accept': 'application/json'
  },
  body: JSON.stringify(datos),

  mode: 'cors',               // cors | same-origin | no-cors
  credentials: 'include',     // enviar cookies a otro origen
  cache: 'no-cache',          // default | no-store | reload | force-cache
  redirect: 'follow',         // follow | error | manual
  keepalive: true,            // sigue aunque se cierre la página
  signal: controller.signal   // para cancelar la petición
});`})])])]),s[82]||(s[82]=e("hr",{class:"divider"},null,-1)),e("section",fs,[s[57]||(s[57]=e("h2",{class:"section-title js"},"Leer archivos: blob() y arrayBuffer()",-1)),s[58]||(s[58]=e("p",{class:"section-desc"},[t("Con "),e("code",null,"fetch"),t(" también puedes descargar recursos binarios (imágenes, PDF, audio). Usa "),e("code",null,"blob()"),t(" para trabajar con el archivo directamente (mostrarlo, descargarlo) y "),e("code",null,"arrayBuffer()"),t(" cuando necesites manipular sus bytes.")],-1)),e("div",bs,[e("div",hs,[s[56]||(s[56]=e("div",{class:"card-header"},[e("h3",null,"Demo 4: Descargar una imagen como Blob")],-1)),e("div",ys,[e("button",{class:"run-btn",disabled:A.value,onClick:W},o(A.value?"Descargando…":"▶ Ver imagen"),9,xs),p.value?(n(),l("button",{key:0,class:"seg-btn",onClick:Y},"⬇ Guardar archivo")):m("",!0)]),x.value?(n(),l("div",Ss,[e("div",null,[s[53]||(s[53]=e("span",null,"type",-1)),e("code",null,o(x.value.type),1)]),e("div",null,[s[54]||(s[54]=e("span",null,"size",-1)),e("code",null,o(x.value.size),1)]),e("div",null,[s[55]||(s[55]=e("span",null,"URL",-1)),e("code",null,o(x.value.url),1)])])):m("",!0),p.value?(n(),l("img",{key:1,src:p.value,class:"blob-img",alt:"Imagen descargada con fetch como Blob"},null,8,Ts)):m("",!0)]),e("div",null,[i(d,{language:"javascript",code:`// Mostrar una imagen descargada con fetch
const res = await fetch('/assets/portada.webp');
const blob = await res.blob();

console.log(blob.type); // 'image/webp'
console.log(blob.size); // bytes

const url = URL.createObjectURL(blob);   // blob:http://...
document.querySelector('#img').src = url;

// Liberar la memoria cuando ya no se use
img.onload = () => URL.revokeObjectURL(url);

// Forzar la descarga de un archivo
const a = document.createElement('a');
a.href = url;
a.download = 'imagen.webp';
a.click();`}),i(d,{language:"javascript",code:`// arrayBuffer: acceso a los bytes crudos
const res = await fetch('/documento.pdf');
const buffer = await res.arrayBuffer();
const bytes = new Uint8Array(buffer);

// Firma de un PDF: %PDF  (0x25 0x50 0x44 0x46)
console.log(bytes.slice(0, 4)); // Uint8Array [37, 80, 68, 70]

// Abrir un PDF en otra pestaña
const pdf = await (await fetch('/documento.pdf')).blob();
window.open(URL.createObjectURL(pdf), '_blank');`})])])]),s[83]||(s[83]=e("hr",{class:"divider"},null,-1)),e("section",ws,[s[61]||(s[61]=e("h2",{class:"section-title js"},"Cancelación, timeouts y progreso",-1)),e("div",Cs,[e("div",Es,[s[59]||(s[59]=e("div",{class:"card-header"},[e("h3",null,"AbortController y AbortSignal")],-1)),i(d,{language:"javascript",code:`// Cancelar manualmente (ej. el usuario escribe otra búsqueda)
let controlador;

async function buscar(texto) {
  controlador?.abort();                 // cancela la petición anterior
  controlador = new AbortController();

  try {
    const res = await fetch('/api/buscar?q=' + texto, {
      signal: controlador.signal
    });
    return await res.json();
  } catch (error) {
    if (error.name === 'AbortError') return;   // cancelada: ignorar
    throw error;
  }
}

// Timeout automático (3 segundos)
const res = await fetch('/api/lento', { signal: AbortSignal.timeout(3000) });
// rechaza con error.name === 'TimeoutError'

// Combinar varias señales (usuario + timeout)
const senal = AbortSignal.any([controlador.signal, AbortSignal.timeout(5000)]);`})]),e("div",js,[s[60]||(s[60]=e("div",{class:"card-header"},[e("h3",null,"Progreso de descarga con streams")],-1)),i(d,{language:"javascript",code:`const res = await fetch('/archivo-grande.zip');
const total = Number(res.headers.get('content-length'));

const reader = res.body.getReader();
let recibido = 0;
const trozos = [];

while (true) {
  const { done, value } = await reader.read();
  if (done) break;

  trozos.push(value);
  recibido += value.length;
  console.log(Math.round((recibido / total) * 100) + '%');
}

const blob = new Blob(trozos);`})])])]),s[84]||(s[84]=e("hr",{class:"divider"},null,-1)),e("section",Ps,[s[64]||(s[64]=e("h2",{class:"section-title js"},"Manejo de errores y reintentos",-1)),s[65]||(s[65]=e("p",{class:"section-desc"},[t("Hay dos tipos de fallo: de "),e("strong",null,"red"),t(" (la promesa se rechaza) y "),e("strong",null,"HTTP"),t(" (la promesa se cumple con "),e("code",null,"ok = false"),t("). Trátalos por separado.")],-1)),e("div",As,[e("div",ks,[s[62]||(s[62]=e("div",{class:"card-header"},[e("h3",null,"Distinguir el tipo de error")],-1)),e("div",Os,[(n(),l(g,null,f(I,a=>e("div",{key:a.kind,class:"error-row"},[e("span",{class:S(["error-kind",a.cls])},o(a.kind),3),e("span",Ls,o(a.desc),1)])),64))]),i(d,{language:"javascript",code:`class HttpError extends Error {
  constructor(res) {
    super(\`HTTP \${res.status}\`);
    this.status = res.status;
  }
}

async function pedir(url) {
  let res;
  try {
    res = await fetch(url);
  } catch {
    throw new Error('Sin conexión o servidor caído');   // red
  }

  if (!res.ok) throw new HttpError(res);                // HTTP
  return res.json();
}`})]),e("div",Rs,[s[63]||(s[63]=e("div",{class:"card-header"},[e("h3",null,"Reintentos con espera creciente")],-1)),i(d,{language:"javascript",code:`const sleep = ms => new Promise(r => setTimeout(r, ms));

async function conReintentos(url, intentos = 3) {
  for (let i = 0; i < intentos; i++) {
    try {
      const res = await fetch(url);

      // Reintentar solo errores del servidor o límite de peticiones
      if (res.status >= 500 || res.status === 429) {
        throw new Error('HTTP ' + res.status);
      }
      return res;
    } catch (error) {
      if (i === intentos - 1) throw error;
      await sleep(2 ** i * 500);     // 500, 1000, 2000 ms
    }
  }
}`})])])]),s[85]||(s[85]=e("hr",{class:"divider"},null,-1)),e("section",Ns,[s[67]||(s[67]=e("h2",{class:"section-title js"},"CORS: peticiones entre orígenes",-1)),s[68]||(s[68]=e("p",{class:"section-desc"},[t("Por seguridad ("),e("em",null,"Same-Origin Policy"),t("), el navegador bloquea las peticiones a un "),e("strong",null,"origen distinto"),t(" (protocolo, dominio o puerto) salvo que el servidor lo permita con cabeceras "),e("strong",null,"CORS"),t(". El error aparece en la consola del navegador, no en tu código JavaScript.")],-1)),e("div",Hs,[s[66]||(s[66]=E('<div class="card info" data-v-24e25859><div class="card-header" data-v-24e25859><h3 data-v-24e25859>Cómo se decide</h3></div><ul class="def-list" data-v-24e25859><li data-v-24e25859><span class="def-term" data-v-24e25859>Petición simple:</span> GET/POST con cabeceras básicas. El navegador la envía y revisa Access-Control-Allow-Origin en la respuesta.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Petición con preflight:</span> si usas PUT, DELETE, Authorization o JSON, el navegador envía antes un OPTIONS para preguntar si está permitido.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Cookies:</span> requieren credentials: &#39;include&#39; y Access-Control-Allow-Credentials: true; el origen no puede ser *.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>no-cors:</span> no arregla nada; devuelve una respuesta <em data-v-24e25859>opaca</em> que no puedes leer.</li></ul></div>',1)),e("div",null,[i(d,{language:"javascript",code:`// Cabeceras que debe enviar el SERVIDOR
// Access-Control-Allow-Origin: https://mi-app.com
// Access-Control-Allow-Methods: GET, POST, PUT, DELETE
// Access-Control-Allow-Headers: Content-Type, Authorization

// Express con el paquete 'cors'
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({
  origin: 'https://mi-app.com',
  credentials: true
}));`})])])]),s[86]||(s[86]=e("hr",{class:"divider"},null,-1)),e("section",Ds,[s[72]||(s[72]=e("h2",{class:"section-title js"},"XHR, Fetch y librerías modernas",-1)),e("div",Ms,[e("div",Us,[e("table",zs,[s[69]||(s[69]=e("thead",null,[e("tr",null,[e("th",null,"Característica"),e("th",null,"XMLHttpRequest"),e("th",null,"Fetch API"),e("th",null,"Axios / ky")])],-1)),e("tbody",null,[(n(),l(g,null,f(X,a=>e("tr",{key:a.feature},[e("td",null,o(a.feature),1),e("td",{class:S(a.xhrCls)},o(a.xhr),3),e("td",{class:S(a.fetchCls)},o(a.fetch),3),e("td",{class:S(a.libCls)},o(a.lib),3)])),64))])])])]),s[73]||(s[73]=e("br",null,null,-1)),s[74]||(s[74]=e("br",null,null,-1)),e("div",Js,[e("div",qs,[s[70]||(s[70]=e("div",{class:"card-header"},[e("h3",null,"Ejemplo con Axios")],-1)),i(d,{language:"javascript",code:`import axios from 'axios';

// Instancia con configuración común
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 5000
});

// JSON automático y rechazo en errores HTTP
try {
  const { data } = await api.get('/users', { params: { _limit: 5 } });
  console.log(data);

  await api.post('/posts', { title: 'Hola', userId: 1 });
} catch (error) {
  if (error.response) console.log('HTTP', error.response.status);
  else console.log('Sin respuesta', error.message);
}`})]),e("div",$s,[s[71]||(s[71]=E('<div class="card-header" data-v-24e25859><h3 data-v-24e25859>Más allá de las peticiones puntuales</h3></div><ul class="def-list" data-v-24e25859><li data-v-24e25859><span class="def-term" data-v-24e25859>TanStack Query / SWR:</span> caché, reintentos, revalidación y estados de carga para datos remotos.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Server-Sent Events:</span> el servidor envía eventos continuos al cliente (EventSource).</li><li data-v-24e25859><span class="def-term" data-v-24e25859>WebSocket:</span> comunicación bidireccional en tiempo real.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>HTMX:</span> AJAX declarativo con atributos HTML; el servidor devuelve fragmentos de HTML.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Fetch en Node.js:</span> fetch es global desde Node 18, igual que en el navegador.</li></ul>',2)),i(d,{language:"javascript",code:`// Server-Sent Events: flujo de eventos desde el servidor
const eventos = new EventSource('/api/notificaciones');
eventos.onmessage = (e) => console.log('Nueva:', e.data);
eventos.onerror = () => eventos.close();`})])])]),s[87]||(s[87]=e("hr",{class:"divider"},null,-1)),e("section",Fs,[s[77]||(s[77]=e("h2",{class:"section-title js"},"Seguridad y buenas prácticas",-1)),e("div",Is,[e("div",Xs,[s[75]||(s[75]=e("div",{class:"card-header"},[e("h3",null,"Evita XSS al pintar la respuesta")],-1)),i(d,{language:"javascript",code:`const comentario = await (await fetch('/api/comentario/1')).json();

// Peligroso: ejecuta HTML/JS que venga en los datos
contenedor.innerHTML = comentario.texto;

// Seguro: trata el texto como texto
contenedor.textContent = comentario.texto;

// Si necesitas HTML, sanitízalo (DOMPurify o Sanitizer API)
contenedor.innerHTML = DOMPurify.sanitize(comentario.html);`})]),s[76]||(s[76]=E('<div class="card recommended" data-v-24e25859><div class="card-header" data-v-24e25859><h3 data-v-24e25859>Checklist</h3></div><ul class="def-list" data-v-24e25859><li data-v-24e25859><span class="def-term" data-v-24e25859>Comprueba res.ok:</span> y trata errores de red y de HTTP por separado.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Muestra estados:</span> cargando, éxito, vacío y error en la interfaz.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Cancela peticiones obsoletas:</span> con AbortController (búsquedas, cambios de ruta).</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Centraliza la lógica:</span> un cliente (getJSON, instancia de Axios) en lugar de fetch repartidos.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>No expongas secretos:</span> las API keys en el cliente son públicas; usa un backend como intermediario.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Protege contra CSRF:</span> cookies SameSite y tokens para acciones que modifican datos.</li><li data-v-24e25859><span class="def-term" data-v-24e25859>Usa HTTPS:</span> y valida siempre los datos también en el servidor.</li></ul></div>',1))])]),s[88]||(s[88]=e("hr",{class:"divider"},null,-1)),i(re,{references:[{techId:"js",moduleId:"promesas",text:"Promesas"},{techId:"js",moduleId:"asyncawait",text:"Async / Await"},{techId:"js",moduleId:"callbacks",text:"Callbacks"},{techId:"nodejs",moduleId:"cors",text:"CORS"},{techId:"nodejs",moduleId:"http",text:"Módulo HTTP"}]})]))}}),Ys=ne(Bs,[["__scopeId","data-v-24e25859"]]);export{Ys as default};
