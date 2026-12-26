var me=Object.defineProperty;var ge=(k,x,S)=>x in k?me(k,x,{enumerable:!0,configurable:!0,writable:!0,value:S}):k[x]=S;var A=(k,x,S)=>ge(k,typeof x!="symbol"?x+"":x,S);import{d as be,r as v,h as fe,m as he,c as d,b as e,e as c,a as Q,f as r,F as h,l as y,g as f,t as n,A as oe,i as L,k as te,j as z,p as W,o as i,_ as ye}from"./index-CGv5ln3q.js";import{C as l}from"./CodeBlock-DILFub78.js";import{R as xe}from"./ReferenceSection-72vmbAQ0.js";const we={class:"module-content"},je={class:"topic-section"},Ee={class:"card info"},Re={class:"cards-grid inner-grid"},Te={class:"topic-section"},ke={class:"cards-grid"},Se={class:"card info"},Ce={class:"card info"},Ae={class:"table-responsive"},_e={class:"custom-table"},qe={class:"cards-grid"},Pe={class:"card demo-card"},Oe={class:"demo-row"},Ne=["disabled"],Ue={key:0,class:"spinner"},Le={key:0,class:"resp-box"},Ie={class:"resp-key"},De={class:"resp-val"},$e={key:1,class:"user-list"},Fe={class:"u-avatar"},He={class:"u-info"},Me={key:2,class:"user-error"},Be={class:"topic-section"},ze={class:"card info"},Je={class:"table-responsive"},Ve={class:"custom-table"},Xe={class:"cards-grid"},Ke={class:"card info"},Ge={class:"card info"},Qe={class:"cards-grid"},We={class:"card demo-card"},Ye={class:"field"},Ze=["disabled"],es={class:"field"},ss=["disabled"],as={class:"demo-row"},os=["disabled"],ts={key:0,class:"spinner"},ns={class:"topic-section"},rs={class:"card info"},is={class:"table-responsive"},ls={class:"custom-table"},ds={class:"cards-grid"},cs={class:"card info"},us={class:"card info"},ps={class:"topic-section"},vs={class:"cards-grid"},ms={class:"card info"},gs={class:"card info"},bs={class:"topic-section"},fs={class:"cards-grid"},hs={class:"cards-grid"},ys={class:"card demo-card"},xs={class:"check-row"},ws={class:"check-row"},js={class:"check-row"},Es={class:"demo-row"},Rs=["disabled"],Ts=["disabled"],ks={key:0,class:"spinner"},Ss={class:"log-box"},Cs={key:0,class:"log-empty"},As={class:"log-tag"},_s={class:"topic-section"},qs={class:"cards-grid"},Ps={class:"card info"},Os={class:"error-table"},Ns=["innerHTML"],Us={class:"card info"},Ls={class:"format-grid"},Is={class:"format-name"},Ds={class:"format-desc"},$s={class:"cards-grid"},Fs={class:"card demo-card"},Hs={class:"demo-row"},Ms=["disabled","onClick"],Bs={key:0,class:"spinner"},zs={class:"err-head"},Js={class:"err-badge"},Vs={class:"resp-row"},Xs={class:"resp-val"},Ks={class:"resp-row"},Gs={class:"resp-val"},Qs={class:"resp-row"},Ws={class:"resp-val"},Ys={key:1,class:"log-empty"},Zs={class:"topic-section"},ea={class:"cards-grid"},sa={class:"card info"},aa={class:"card info"},oa={class:"cards-grid"},ta={class:"card info"},na={class:"card info"},ra={class:"topic-section"},ia={class:"cards-grid"},la={class:"card info"},da={class:"card recommended"},ca={class:"topic-section"},ua={class:"compare-grid"},pa={class:"topic-section"},va={class:"card info"},ma={class:"table-responsive"},ga={class:"custom-table"},I="https://jsonplaceholder.typicode.com",ba=`<!DOCTYPE html>
<html lang='es'>
<body>
  <button id='boton'>Get data users</button>
  <ul id='lista'></ul>

  <!-- Axios queda disponible como variable global: axios -->
  <script src='https://unpkg.com/axios/dist/axios.min.js'><\/script>
  <script src='app.js'><\/script>
</body>
</html>`,fa=be({__name:"AxiosJS",setup(k){const x=[{name:"data",desc:"Cuerpo de la respuesta, ya parseado (JSON → objeto)."},{name:"status",desc:"Código HTTP numérico (200, 201, 404...)."},{name:"statusText",desc:"Texto del estado (OK, Not Found...). Puede venir vacío en HTTP/2."},{name:"headers",desc:"Cabeceras de respuesta (nombres en minúsculas)."},{name:"config",desc:"Configuración con la que se hizo la petición."},{name:"request",desc:"La petición nativa (XMLHttpRequest en el navegador)."}],S=[{name:"axios.get",sig:"get(url[, config])",use:"Obtener recursos."},{name:"axios.delete",sig:"delete(url[, config])",use:"Eliminar un recurso."},{name:"axios.head",sig:"head(url[, config])",use:"Solo cabeceras, sin cuerpo."},{name:"axios.options",sig:"options(url[, config])",use:"Consultar los métodos permitidos."},{name:"axios.post",sig:"post(url[, data[, config]])",use:"Crear recursos o ejecutar acciones."},{name:"axios.put",sig:"put(url[, data[, config]])",use:"Reemplazar un recurso completo."},{name:"axios.patch",sig:"patch(url[, data[, config]])",use:"Modificar un recurso parcialmente."},{name:"axios.postForm",sig:"postForm(url[, data[, config]])",use:"POST como multipart/form-data."},{name:"axios.request",sig:"request(config)",use:"Forma general con todo en un objeto."}],ne=[{name:"baseURL",desc:"Prefijo que se antepone a las URL relativas.",def:"undefined"},{name:"params",desc:"Objeto convertido en query string.",def:"undefined"},{name:"data",desc:"Cuerpo de la petición (POST, PUT, PATCH).",def:"undefined"},{name:"headers",desc:"Cabeceras personalizadas.",def:"{}"},{name:"timeout",desc:"Milisegundos antes de abortar. 0 = sin límite.",def:"0"},{name:"responseType",desc:"json, text, blob, arraybuffer, stream, document.",def:"json"},{name:"withCredentials",desc:"Enviar cookies en peticiones entre orígenes.",def:"false"},{name:"validateStatus",desc:"Función que decide si un status es éxito o error.",def:"status >= 200 && < 300"},{name:"signal",desc:"AbortSignal para cancelar la petición.",def:"undefined"},{name:"auth",desc:"Credenciales para autenticación HTTP Basic.",def:"undefined"},{name:"onUploadProgress / onDownloadProgress",desc:"Callbacks de progreso.",def:"undefined"},{name:"transformRequest / transformResponse",desc:"Funciones que transforman datos antes de enviar o al recibir.",def:"JSON ↔ objeto"}],re=[{kind:"response",cls:"ek-http",desc:"El servidor <strong>respondió</strong> con un status fuera de 2xx. Existe <code>error.response</code> con <code>status</code> y <code>data</code>."},{kind:"request",cls:"ek-net",desc:"La petición se envió pero <strong>no hubo respuesta</strong>: red caída, timeout, CORS. Existe <code>error.request</code>, no <code>error.response</code>."},{kind:"otro",cls:"ek-parse",desc:"Error al <strong>preparar</strong> la petición (configuración inválida) o fallo de tu propio código."}],ie=[{code:"ERR_BAD_REQUEST",desc:"Respuesta 4xx."},{code:"ERR_BAD_RESPONSE",desc:"Respuesta 5xx."},{code:"ERR_NETWORK",desc:"Fallo de red, DNS o CORS."},{code:"ECONNABORTED",desc:"Se superó el timeout."},{code:"ERR_CANCELED",desc:"Cancelada con AbortController."}],le=[{name:"fetch",what:"API nativa del navegador y de Node.js.",when:"Peticiones simples, sin dependencias."},{name:"ky",what:"Envoltorio ligero sobre fetch con reintentos, hooks y JSON.",when:"Quieres ergonomía tipo Axios con peso mínimo."},{name:"ofetch",what:"fetch mejorado (usado por Nuxt): JSON, reintentos, interceptores.",when:"Proyectos Nuxt/Nitro o universales."},{name:"got",what:"Cliente HTTP potente solo para Node.js.",when:"Backends con muchas opciones de red."},{name:"TanStack Query / SWR",what:"Capa de caché y estado para datos remotos (sobre fetch o Axios).",when:"Cachear, revalidar, paginar y evitar duplicados."}];class J extends Error{constructor(a,o,u,t,g=!1){super(a);A(this,"isAxiosError",!0);A(this,"code");A(this,"response");A(this,"request");A(this,"config");this.config=o,this.code=u,this.response=t,this.request=g}}function _(p={}){const s=[],a=[];async function o(t){const g=t.params?"?"+new URLSearchParams(Object.entries(t.params).map(([K,G])=>[K,String(G)])).toString():"",T=(t.baseURL??"")+"/"+(t.url??"").replace(/^\//,"")+g,w=new AbortController;let C=!1;const Z=t.timeout?window.setTimeout(()=>{C=!0,w.abort()},t.timeout):void 0,ee={...t.headers??{}};let se;t.data!==void 0&&(se=JSON.stringify(t.data),ee["Content-Type"]="application/json");let j;try{j=await fetch(T,{method:t.method??"GET",headers:ee,body:se,signal:w.signal})}catch{throw C?new J(`timeout of ${t.timeout}ms exceeded`,t,"ECONNABORTED",void 0,!0):new J("Network Error",t,"ERR_NETWORK",void 0,!0)}finally{Z&&window.clearTimeout(Z)}const X={};j.headers.forEach((K,G)=>X[G]=K);const ae={data:(X["content-type"]??"").includes("json")?await j.json():await j.text(),status:j.status,statusText:j.statusText,headers:X,config:t};if(!j.ok)throw new J(`Request failed with status code ${j.status}`,t,j.status>=500?"ERR_BAD_RESPONSE":"ERR_BAD_REQUEST",ae);return ae}async function u(t){let g={...p,...t,headers:{...p.headers,...t.headers}};for(const w of s)g=w(g);let T=o(g);for(const w of a)T=T.then(w.ok?C=>w.ok(C):void 0,w.err?C=>w.err(C):void 0);return T}return{interceptors:{request:{use:t=>s.push(t)},response:{use:(t,g)=>a.push({ok:t,err:g})}},request:u,get:(t,g={})=>u({...g,url:t,method:"GET"}),post:(t,g,T={})=>u({...T,url:t,data:g,method:"POST"})}}function ha(p){return p}const q=v(!1),D=v([]),$=v(null),F=v("");async function de(){q.value=!0,D.value=[],$.value=null,F.value="";const p=_({baseURL:I});try{const s=await p.get("users",{params:{_limit:3}});D.value=s.data,$.value={status:String(s.status),statusText:s.statusText||"OK",'headers["content-type"]':s.headers["content-type"]??"—","data.length":`${s.data.length} usuarios`,"config.url":s.config.url??"","config.params":JSON.stringify(s.config.params)}}catch(s){F.value="Error: "+s.message}finally{q.value=!1}}const P=v("Mi primer post con Axios"),H=v("Contenido enviado desde la demo de Axios."),R=v(!1),E=v(null),V=v(""),O=v(""),ce=fe(()=>`const { data, status } = await axios.post('${I}/posts', {
  title: '${P.value}',
  body: '${H.value}',
  userId: 1
});

console.log(status);   // ${E.value??201}
console.log(data.id);  // id asignado por el servidor`);async function ue(){var s;R.value=!0,E.value=null,O.value="";const p=_({baseURL:I});try{const a=await p.post("posts",{title:P.value,body:H.value,userId:1});E.value=a.status,V.value=a.statusText||"Created",O.value=JSON.stringify(a.data,null,2)}catch(a){const o=a;E.value=((s=o.response)==null?void 0:s.status)??0,V.value=o.message,O.value=JSON.stringify({code:o.code,message:o.message},null,2)}finally{R.value=!1}}const m=he({req:!0,res:!0,err:!1}),N=v(!1),M=v([]),U=v("");async function Y(p){N.value=!0,M.value=[],U.value="";const s=(o,u,t)=>M.value.push({tag:o,text:u,kind:t}),a=_({baseURL:I});m.req&&a.interceptors.request.use(o=>(o.headers={...o.headers,Authorization:"Bearer abc123","X-Request-Id":Math.random().toString(36).slice(2,8)},o.metadata={inicio:performance.now()},s("request",`Cabeceras añadidas: Authorization, X-Request-Id=${o.headers["X-Request-Id"]}`,"req"),o)),m.res&&a.interceptors.response.use(o=>{const u=o,t=u.config.metadata?Math.round(performance.now()-u.config.metadata.inicio):"?";return s("response",`${u.config.url} → ${u.status} en ${t} ms`,"res"),u.data}),m.err&&a.interceptors.response.use(void 0,o=>{const u=o,t=u.response?`El servidor respondió ${u.response.status}`:"No se pudo contactar con el servidor";return s("error",`Convertido a: «${t}»`,"err"),Promise.reject(new Error(t))}),s("info",`GET /${p} (interceptores activos: ${[m.req&&"request",m.res&&"response",m.err&&"error"].filter(Boolean).join(", ")||"ninguno"})`,"info");try{const o=await a.get(p);if(U.value=JSON.stringify(o,null,2).slice(0,700),s("then",m.res?"Recibido: solo los datos (response.data)":"Recibido: el objeto response completo","info"),!m.res){const u=o;U.value=JSON.stringify({status:u.status,statusText:u.statusText,data:u.data},null,2).slice(0,700)}}catch(o){s("catch",o.message,"err")}finally{N.value=!1}}const pe=[{key:"ok",label:"200 OK"},{key:"404",label:"404 Not Found"},{key:"timeout",label:"Timeout (1 ms)"},{key:"network",label:"Sin red / DNS"}],B=v(!1),b=v(null);async function ve(p){B.value=!0,b.value=null;const s=_({baseURL:I});try{p==="ok"?await s.get("users/1"):p==="404"?await s.get("users/9999"):p==="timeout"?await s.get("users",{timeout:1}):await _({baseURL:"https://dominio-inexistente.invalid"}).get("users"),b.value={ok:!0,branch:"sin error",title:"La promesa se cumplió",code:"—",message:"OK",status:"200"}}catch(a){const o=a;o.response?b.value={ok:!1,branch:"error.response",title:"El servidor respondió con un error",code:o.code??"—",message:o.message,status:String(o.response.status)}:o.request?b.value={ok:!1,branch:"error.request",title:"Se envió, pero no hubo respuesta",code:o.code??"—",message:o.message,status:"—"}:b.value={ok:!1,branch:"otro",title:"Error al preparar la petición",code:"—",message:o.message,status:"—"}}finally{B.value=!1}}return(p,s)=>(i(),d("div",we,[s[75]||(s[75]=e("div",{class:"header-section"},[e("h1",{class:"main-title js"},"Axios"),e("p",{class:"subtitle"},"Cliente HTTP basado en promesas para el navegador y Node.js, con JSON automático, interceptores, cancelación y manejo de errores simplificado.")],-1)),e("section",je,[s[10]||(s[10]=Q('<h2 class="section-title js" data-v-0b52ac28>¿Qué es Axios?</h2><p class="section-desc" data-v-0b52ac28><strong data-v-0b52ac28>Axios</strong> es una librería de código abierto para hacer peticiones HTTP, <strong data-v-0b52ac28>basada en promesas</strong> y con la misma API para el cliente y el servidor. En el navegador usa <code data-v-0b52ac28>XMLHttpRequest</code> (o <code data-v-0b52ac28>fetch</code> con el adaptador correspondiente) y en Node.js el módulo <code data-v-0b52ac28>http</code>.</p><div class="cards-grid" data-v-0b52ac28><div class="card info" data-v-0b52ac28><div class="card-header" data-v-0b52ac28><h3 data-v-0b52ac28>Qué aporta</h3></div><ul class="def-list" data-v-0b52ac28><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>JSON automático:</span> serializa el cuerpo al enviar y lo parsea al recibir.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Rechaza en errores HTTP:</span> cualquier status fuera de 2xx lanza un error (configurable con validateStatus).</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Interceptores:</span> ejecutan lógica común en todas las peticiones o respuestas.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Instancias:</span> axios.create() con baseURL, cabeceras y timeout propios.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Timeout, cancelación y progreso:</span> integrados.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Protección XSRF</span> y soporte de FormData, URLSearchParams y archivos.</li></ul></div></div><br data-v-0b52ac28><br data-v-0b52ac28>',5)),e("div",Ee,[s[9]||(s[9]=e("div",{class:"card-header"},[e("h3",null,"Instalación")],-1)),e("div",Re,[e("div",null,[s[7]||(s[7]=e("p",null,"Con un gestor de paquetes (proyectos con bundler: Vite, Webpack...)",-1)),c(l,{language:"bash",code:`npm install axios
# o
pnpm add axios
yarn add axios`}),c(l,{language:"javascript",code:`// ES Modules
import axios from 'axios';

// CommonJS (Node.js clásico)
const axios = require('axios');`})]),e("div",null,[s[8]||(s[8]=e("p",null,"Directamente en HTML, sin bundler (CDN, como en la v1)",-1)),c(l,{language:"html",code:ba})])])])]),s[76]||(s[76]=e("hr",{class:"divider"},null,-1)),e("section",Te,[s[14]||(s[14]=e("h2",{class:"section-title js"},"GET: obtener datos",-1)),s[15]||(s[15]=e("p",{class:"section-desc"},[e("code",null,"axios.get(url, config)"),r(" devuelve una promesa con un "),e("strong",null,"objeto de respuesta"),r(". Los datos ya parseados están en "),e("code",null,"response.data"),r(".")],-1)),e("div",ke,[e("div",Se,[s[11]||(s[11]=e("div",{class:"card-header"},[e("h3",null,"Petición básica")],-1)),c(l,{language:"javascript",code:`import axios from 'axios';

// Con async/await
async function obtenerUsuarios() {
  const response = await axios.get('https://jsonplaceholder.typicode.com/users');
  console.log(response.data);     // array ya parseado
  return response.data;
}

// Con .then()
axios.get('https://jsonplaceholder.typicode.com/users')
  .then(({ data }) => console.log(data))
  .catch(error => console.error(error))
  .finally(() => console.log('Fin'));

// Query string con params (se codifica solo)
const { data } = await axios.get('/users', {
  params: { _limit: 3, _sort: 'name' }
});
// → GET /users?_limit=3&_sort=name`})]),e("div",Ce,[s[13]||(s[13]=e("div",{class:"card-header"},[e("h3",null,"El objeto response")],-1)),e("div",Ae,[e("table",_e,[s[12]||(s[12]=e("thead",null,[e("tr",null,[e("th",null,"Propiedad"),e("th",null,"Contenido")])],-1)),e("tbody",null,[(i(),d(h,null,y(x,a=>e("tr",{key:a.name},[e("td",null,[e("code",null,n(a.name),1)]),e("td",null,n(a.desc),1)])),64))])])])])]),s[16]||(s[16]=e("h3",{class:"subsection-title"},"Demo 1: Get data users",-1)),e("div",qe,[e("div",Pe,[e("div",Oe,[e("button",{class:"run-btn",disabled:q.value,onClick:de},n(q.value?"Cargando…":"▶ Get data users"),9,Ne),q.value?(i(),d("span",Ue)):f("",!0)]),$.value?(i(),d("div",Le,[(i(!0),d(h,null,y($.value,(a,o)=>(i(),d("div",{key:o,class:"resp-row"},[e("span",Ie,n(o),1),e("code",De,n(a),1)]))),128))])):f("",!0),D.value.length?(i(),d("ul",$e,[(i(!0),d(h,null,y(D.value,a=>(i(),d("li",{key:a.id},[e("span",Fe,n(a.name.charAt(0)),1),e("span",He,[e("strong",null,n(a.name),1),e("small",null,n(a.email),1)])]))),128))])):f("",!0),F.value?(i(),d("div",Me,n(F.value),1)):f("",!0)]),e("div",null,[c(l,{language:"javascript",code:`const lista = document.querySelector('#lista');

document.querySelector('#boton').addEventListener('click', async () => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users', {
      params: { _limit: 3 }
    });

    console.log(response.status);                    // 200
    console.log(response.headers['content-type']);   // application/json...

    lista.innerHTML = '';
    for (const usuario of response.data) {
      const li = document.createElement('li');
      li.textContent = \`\${usuario.name} (\${usuario.email})\`;
      lista.append(li);
    }
  } catch (error) {
    lista.textContent = 'Error: ' + error.message;
  }
});`})])])]),s[77]||(s[77]=e("hr",{class:"divider"},null,-1)),e("section",Be,[s[26]||(s[26]=e("h2",{class:"section-title js"},"POST, PUT, PATCH y DELETE",-1)),s[27]||(s[27]=e("p",{class:"section-desc"},[r("El segundo argumento de "),e("code",null,"post"),r(", "),e("code",null,"put"),r(" y "),e("code",null,"patch"),r(" es el "),e("strong",null,"cuerpo"),r(". Si es un objeto, Axios lo envía como JSON y añade "),e("code",null,"Content-Type: application/json"),r(" automáticamente. ")],-1)),e("div",ze,[s[18]||(s[18]=e("div",{class:"card-header"},[e("h3",null,"Métodos de alias")],-1)),e("div",Je,[e("table",Ve,[s[17]||(s[17]=e("thead",null,[e("tr",null,[e("th",null,"Método"),e("th",null,"Firma"),e("th",null,"Uso")])],-1)),e("tbody",null,[(i(),d(h,null,y(S,a=>e("tr",{key:a.name},[e("td",null,[e("code",null,n(a.name),1)]),e("td",null,[e("code",null,n(a.sig),1)]),e("td",null,n(a.use),1)])),64))])])])]),s[28]||(s[28]=e("br",null,null,-1)),s[29]||(s[29]=e("br",null,null,-1)),e("div",Xe,[e("div",Ke,[s[19]||(s[19]=e("div",{class:"card-header"},[e("h3",null,"Ejemplos")],-1)),c(l,{language:"javascript",code:`const base = 'https://jsonplaceholder.typicode.com';

// POST: crear
const { data: creado, status } = await axios.post(base + '/posts', {
  title: 'Mi post',
  body: 'Contenido',
  userId: 1
});
console.log(status, creado.id);   // 201 101

// PUT: reemplazar todo el recurso
await axios.put(base + '/posts/1', { id: 1, title: 'Nuevo', body: 'Texto', userId: 1 });

// PATCH: modificar campos concretos
await axios.patch(base + '/posts/1', { title: 'Solo el título' });

// DELETE: eliminar
await axios.delete(base + '/posts/1');

// Forma general con un objeto de configuración
await axios({
  method: 'post',
  url: base + '/posts',
  data: { title: 'Hola' },
  headers: { 'X-App': 'apuntes' }
});`})]),e("div",Ge,[s[20]||(s[20]=e("div",{class:"card-header"},[e("h3",null,"Formularios y archivos")],-1)),c(l,{language:"javascript",code:`// FormData: multipart/form-data (el navegador pone el boundary)
const form = new FormData();
form.append('nombre', 'Alex');
form.append('avatar', inputArchivo.files[0]);
await axios.post('/api/perfil', form);

// Atajo equivalente
await axios.postForm('/api/perfil', {
  nombre: 'Alex',
  avatar: inputArchivo.files[0]
});

// application/x-www-form-urlencoded
const params = new URLSearchParams({ usuario: 'alex', clave: '1234' });
await axios.post('/api/login', params);

// Descargar un archivo como Blob
const { data: blob } = await axios.get('/informe.pdf', { responseType: 'blob' });
const url = URL.createObjectURL(blob);`})])]),s[30]||(s[30]=e("h3",{class:"subsection-title"},"Demo 2: Send data (POST)",-1)),e("div",Qe,[e("div",We,[e("label",Ye,[s[21]||(s[21]=e("span",null,"title",-1)),L(e("input",{"onUpdate:modelValue":s[0]||(s[0]=a=>P.value=a),class:"text-input",type:"text",disabled:R.value},null,8,Ze),[[te,P.value]])]),e("label",es,[s[22]||(s[22]=e("span",null,"body",-1)),L(e("textarea",{"onUpdate:modelValue":s[1]||(s[1]=a=>H.value=a),class:"text-input",rows:"3",disabled:R.value},null,8,ss),[[te,H.value]])]),e("div",as,[e("button",{class:"run-btn",disabled:R.value||!P.value.trim(),onClick:ue},n(R.value?"Enviando…":"▶ Send data"),9,os),R.value?(i(),d("span",ts)):f("",!0)]),E.value!==null?(i(),d("div",{key:0,class:z(["post-result",E.value>=200&&E.value<300?"pr-ok":"pr-err"])},[e("strong",null,n(E.value),1),r(" "+n(V.value),1)],2)):f("",!0),O.value?(i(),oe(l,{key:1,language:"json",code:O.value},null,8,["code"])):f("",!0)]),e("div",null,[c(l,{language:"javascript",code:ce.value},null,8,["code"]),s[23]||(s[23]=e("br",null,null,-1)),s[24]||(s[24]=e("br",null,null,-1)),s[25]||(s[25]=e("div",{class:"card info"},[e("p",null,[r("Observa la diferencia con "),e("code",null,"fetch"),r(": no hay "),e("code",null,"JSON.stringify"),r(", ni cabecera "),e("code",null,"Content-Type"),r(", ni "),e("code",null,"await res.json()"),r(".")])],-1))])])]),s[78]||(s[78]=e("hr",{class:"divider"},null,-1)),e("section",ns,[s[34]||(s[34]=e("h2",{class:"section-title js"},"Opciones de configuración",-1)),s[35]||(s[35]=e("p",{class:"section-desc"},"Todas se pasan en el objeto de configuración (último argumento) y pueden establecerse como valores por defecto.",-1)),e("div",rs,[e("div",is,[e("table",ls,[s[31]||(s[31]=e("thead",null,[e("tr",null,[e("th",null,"Opción"),e("th",null,"Descripción"),e("th",null,"Por defecto")])],-1)),e("tbody",null,[(i(),d(h,null,y(ne,a=>e("tr",{key:a.name},[e("td",null,[e("code",null,n(a.name),1)]),e("td",null,n(a.desc),1),e("td",null,[e("code",null,n(a.def),1)])])),64))])])])]),s[36]||(s[36]=e("br",null,null,-1)),s[37]||(s[37]=e("br",null,null,-1)),e("div",ds,[e("div",cs,[s[32]||(s[32]=e("div",{class:"card-header"},[e("h3",null,"Ejemplo completo")],-1)),c(l,{language:"javascript",code:`const respuesta = await axios({
  method: 'get',
  url: '/reportes',
  baseURL: 'https://api.ejemplo.com/v1',
  params: { anio: 2025 },
  headers: { Accept: 'application/json' },
  timeout: 5000,                       // ms
  responseType: 'json',
  withCredentials: true,               // enviar cookies a otro origen
  validateStatus: (status) => status < 500,   // 4xx NO lanzan error
  maxRedirects: 3
});`})]),e("div",us,[s[33]||(s[33]=e("div",{class:"card-header"},[e("h3",null,"Valores por defecto globales")],-1)),c(l,{language:"javascript",code:`// Afecta a TODAS las peticiones hechas con el axios global
axios.defaults.baseURL = 'https://api.ejemplo.com/v1';
axios.defaults.timeout = 8000;
axios.defaults.headers.common['Accept'] = 'application/json';
axios.defaults.headers.post['Content-Type'] = 'application/json';

// Prioridad de la configuración (de menor a mayor):
// 1. valores por defecto de la librería
// 2. defaults de la instancia
// 3. config de cada petición`})])])]),s[79]||(s[79]=e("hr",{class:"divider"},null,-1)),e("section",ps,[s[40]||(s[40]=e("h2",{class:"section-title js"},"Instancias con axios.create()",-1)),s[41]||(s[41]=e("p",{class:"section-desc"},[r("En lugar de repetir "),e("code",null,"baseURL"),r(", cabeceras y timeout en cada llamada, crea una "),e("strong",null,"instancia configurada"),r(" y exporta funciones por recurso. Es la forma recomendada de organizar un cliente HTTP en una app real.")],-1)),e("div",vs,[e("div",ms,[s[38]||(s[38]=e("div",{class:"card-header"},[e("h3",null,"src/api/client.js")],-1)),c(l,{language:"javascript",code:`import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,   // variable de entorno
  timeout: 8000,
  headers: { 'Accept': 'application/json' }
});

// Instancias distintas para APIs distintas
export const clima = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
  timeout: 5000
});`})]),e("div",gs,[s[39]||(s[39]=e("div",{class:"card-header"},[e("h3",null,"src/api/usuarios.js")],-1)),c(l,{language:"javascript",code:`import { api } from './client';

export const usuariosApi = {
  listar:   (params) => api.get('/usuarios', { params }).then(r => r.data),
  obtener:  (id)     => api.get(\`/usuarios/\${id}\`).then(r => r.data),
  crear:    (datos)  => api.post('/usuarios', datos).then(r => r.data),
  editar:   (id, d)  => api.patch(\`/usuarios/\${id}\`, d).then(r => r.data),
  eliminar: (id)     => api.delete(\`/usuarios/\${id}\`)
};

// Uso en cualquier componente
const usuarios = await usuariosApi.listar({ _limit: 10 });`})])])]),s[80]||(s[80]=e("hr",{class:"divider"},null,-1)),e("section",bs,[s[46]||(s[46]=e("h2",{class:"section-title js"},"Interceptores",-1)),s[47]||(s[47]=e("p",{class:"section-desc"},[r("Funciones que se ejecutan "),e("strong",null,"antes de enviar"),r(" cada petición o "),e("strong",null,"antes de entregar"),r(" cada respuesta. Son el lugar ideal para añadir el token de autenticación, medir tiempos, transformar datos o gestionar errores globales.")],-1)),e("div",fs,[s[42]||(s[42]=Q('<div class="card info" data-v-0b52ac28><div class="card-header" data-v-0b52ac28><h3 data-v-0b52ac28>Flujo</h3></div><div class="flow" data-v-0b52ac28><div class="flow-step fs-1" data-v-0b52ac28>Tu código llama a <code data-v-0b52ac28>api.get()</code></div><div class="flow-arrow" data-v-0b52ac28>↓</div><div class="flow-step fs-2" data-v-0b52ac28><strong data-v-0b52ac28>Interceptores de request</strong> (modifican la config)</div><div class="flow-arrow" data-v-0b52ac28>↓</div><div class="flow-step fs-3" data-v-0b52ac28>Petición HTTP al servidor</div><div class="flow-arrow" data-v-0b52ac28>↓</div><div class="flow-step fs-2" data-v-0b52ac28><strong data-v-0b52ac28>Interceptores de response</strong> (éxito o error)</div><div class="flow-arrow" data-v-0b52ac28>↓</div><div class="flow-step fs-4" data-v-0b52ac28>Tu <code data-v-0b52ac28>.then()</code> / <code data-v-0b52ac28>try-catch</code> recibe el resultado</div></div></div>',1)),e("div",null,[c(l,{language:"javascript",code:`// Petición: añadir el token a todas las llamadas
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = \`Bearer \${token}\`;
    return config;                       // ¡siempre devolver la config!
  },
  (error) => Promise.reject(error)
);

// Respuesta: manejo global de errores
api.interceptors.response.use(
  (response) => response,                // éxito: pasar tal cual
  (error) => {
    if (error.response?.status === 401) {
      cerrarSesion();
      location.href = '/login';
    }
    return Promise.reject(error);        // el catch local sigue funcionando
  }
);

// Quitar un interceptor
const id = api.interceptors.request.use(fn);
api.interceptors.request.eject(id);`})])]),s[48]||(s[48]=e("h3",{class:"subsection-title"},"Demo 3: Interceptores en acción",-1)),e("div",hs,[e("div",ys,[e("label",xs,[L(e("input",{"onUpdate:modelValue":s[2]||(s[2]=a=>m.req=a),type:"checkbox"},null,512),[[W,m.req]]),s[43]||(s[43]=e("span",null,[e("strong",null,"Request:"),r(" añade "),e("code",null,"Authorization"),r(" y "),e("code",null,"X-Request-Id")],-1))]),e("label",ws,[L(e("input",{"onUpdate:modelValue":s[3]||(s[3]=a=>m.res=a),type:"checkbox"},null,512),[[W,m.res]]),s[44]||(s[44]=e("span",null,[e("strong",null,"Response:"),r(" mide el tiempo y devuelve solo "),e("code",null,"data")],-1))]),e("label",js,[L(e("input",{"onUpdate:modelValue":s[4]||(s[4]=a=>m.err=a),type:"checkbox"},null,512),[[W,m.err]]),s[45]||(s[45]=e("span",null,[e("strong",null,"Error:"),r(" convierte el fallo en un mensaje amigable")],-1))]),e("div",Es,[e("button",{class:"run-btn",disabled:N.value,onClick:s[5]||(s[5]=a=>Y("users/1"))},"▶ GET /users/1",8,Rs),e("button",{class:"seg-btn",disabled:N.value,onClick:s[6]||(s[6]=a=>Y("users/9999"))},"GET /users/9999 (404)",8,Ts),N.value?(i(),d("span",ks)):f("",!0)]),e("div",Ss,[M.value.length?f("",!0):(i(),d("div",Cs,"Activa interceptores y lanza una petición…")),(i(!0),d(h,null,y(M.value,(a,o)=>(i(),d("div",{key:o,class:z(["log-line","lg-"+a.kind])},[e("span",As,n(a.tag),1),r(n(a.text),1)],2))),128))]),U.value?(i(),oe(l,{key:0,language:"json",code:U.value},null,8,["code"])):f("",!0)]),e("div",null,[c(l,{language:"javascript",code:`const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com' });

api.interceptors.request.use((config) => {
  config.headers.Authorization = 'Bearer abc123';
  config.headers['X-Request-Id'] = crypto.randomUUID();
  config.metadata = { inicio: performance.now() };
  return config;
});

api.interceptors.response.use(
  (response) => {
    const ms = Math.round(performance.now() - response.config.metadata.inicio);
    console.log(\`\${response.config.url} → \${response.status} en \${ms} ms\`);
    return response.data;                // el consumidor recibe solo los datos
  },
  (error) => {
    const msg = error.response
      ? \`El servidor respondió \${error.response.status}\`
      : 'No se pudo contactar con el servidor';
    return Promise.reject(new Error(msg));
  }
);

const usuario = await api.get('/users/1');   // ya es data, no response`})])])]),s[81]||(s[81]=e("hr",{class:"divider"},null,-1)),e("section",_s,[s[54]||(s[54]=e("h2",{class:"section-title js"},"Manejo de errores",-1)),s[55]||(s[55]=e("p",{class:"section-desc"},[r("Axios rechaza la promesa con un "),e("code",null,"AxiosError"),r(". Para actuar correctamente hay que distinguir "),e("strong",null,"qué tipo de fallo"),r(" ocurrió.")],-1)),e("div",qs,[e("div",Ps,[s[49]||(s[49]=e("div",{class:"card-header"},[e("h3",null,"Los tres casos")],-1)),e("div",Os,[(i(),d(h,null,y(re,a=>e("div",{key:a.kind,class:"error-row"},[e("span",{class:z(["error-kind",a.cls])},n(a.kind),3),e("span",{class:"error-desc",innerHTML:a.desc},null,8,Ns)])),64))])]),e("div",null,[c(l,{language:"javascript",code:`try {
  const { data } = await api.get('/usuarios/99');
} catch (error) {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      // 1. El servidor respondió con un status fuera de 2xx
      console.log(error.response.status);   // 404
      console.log(error.response.data);     // cuerpo del error
    } else if (error.request) {
      // 2. Se envió pero no hubo respuesta (red, timeout, CORS)
      console.log(error.code);              // ERR_NETWORK | ECONNABORTED
    }
  } else {
    // 3. Error de programación u otra causa
    console.log(error.message);
  }
}`})])]),s[56]||(s[56]=e("br",null,null,-1)),s[57]||(s[57]=e("br",null,null,-1)),e("div",Us,[s[50]||(s[50]=e("div",{class:"card-header"},[e("h3",null,"Códigos de error habituales (error.code)")],-1)),e("div",Ls,[(i(),d(h,null,y(ie,a=>e("div",{key:a.code,class:"format-card"},[e("div",Is,n(a.code),1),e("div",Ds,n(a.desc),1)])),64))])]),s[58]||(s[58]=e("h3",{class:"subsection-title"},"Demo 4: Clasifica el error",-1)),e("div",$s,[e("div",Fs,[e("div",Hs,[(i(),d(h,null,y(pe,a=>e("button",{key:a.key,class:"seg-btn",disabled:B.value,onClick:o=>ve(a.key)},n(a.label),9,Ms)),64)),B.value?(i(),d("span",Bs)):f("",!0)]),b.value?(i(),d("div",{key:0,class:z(["err-result",b.value.ok?"er-ok":"er-bad"])},[e("div",zs,[e("span",Js,n(b.value.branch),1),e("strong",null,n(b.value.title),1)]),e("div",Vs,[s[51]||(s[51]=e("span",{class:"resp-key"},"code",-1)),e("code",Xs,n(b.value.code),1)]),e("div",Ks,[s[52]||(s[52]=e("span",{class:"resp-key"},"message",-1)),e("code",Gs,n(b.value.message),1)]),e("div",Qs,[s[53]||(s[53]=e("span",{class:"resp-key"},"status",-1)),e("code",Ws,n(b.value.status),1)])],2)):(i(),d("div",Ys,"Elige un escenario para ver cómo se clasifica."))]),e("div",null,[c(l,{language:"javascript",code:`// 200 OK        → no hay error
await api.get('/users/1');

// 404           → error.response (el servidor respondió)
await api.get('/users/9999');
// error.code === 'ERR_BAD_REQUEST', error.response.status === 404

// Timeout       → error.request (sin respuesta a tiempo)
await api.get('/users', { timeout: 1 });
// error.code === 'ECONNABORTED'

// Sin red / DNS → error.request
await axios.get('https://dominio-inexistente.invalid');
// error.code === 'ERR_NETWORK'

// Cambiar qué se considera error
await api.get('/users/9999', { validateStatus: () => true });  // nunca lanza`})])])]),s[82]||(s[82]=e("hr",{class:"divider"},null,-1)),e("section",Zs,[s[63]||(s[63]=e("h2",{class:"section-title js"},"Cancelación, concurrencia y progreso",-1)),e("div",ea,[e("div",sa,[s[59]||(s[59]=e("div",{class:"card-header"},[e("h3",null,"Cancelar con AbortController")],-1)),c(l,{language:"javascript",code:`let controlador;

async function buscar(texto) {
  controlador?.abort();                      // cancela la anterior
  controlador = new AbortController();

  try {
    const { data } = await api.get('/buscar', {
      params: { q: texto },
      signal: controlador.signal
    });
    return data;
  } catch (error) {
    if (axios.isCancel(error)) return;       // ERR_CANCELED: ignorar
    throw error;
  }
}

// Timeout automático
await api.get('/lento', { signal: AbortSignal.timeout(3000) });

// CancelToken está obsoleto: usa AbortController`})]),e("div",aa,[s[60]||(s[60]=e("div",{class:"card-header"},[e("h3",null,"Peticiones en paralelo")],-1)),c(l,{language:"javascript",code:`// axios.all() está obsoleto: usa Promise.all
const [usuarios, posts, tareas] = await Promise.all([
  api.get('/users'),
  api.get('/posts'),
  api.get('/todos')
]);
console.log(usuarios.data.length, posts.data.length);

// Sin que una falla cancele a las demás
const resultados = await Promise.allSettled([
  api.get('/users'),
  api.get('/ruta-que-falla')
]);
resultados.forEach(r =>
  console.log(r.status, r.status === 'fulfilled' ? r.value.status : r.reason.message)
);`})])]),s[64]||(s[64]=e("br",null,null,-1)),s[65]||(s[65]=e("br",null,null,-1)),e("div",oa,[e("div",ta,[s[61]||(s[61]=e("div",{class:"card-header"},[e("h3",null,"Progreso de subida y descarga")],-1)),c(l,{language:"javascript",code:`await api.post('/archivos', formData, {
  onUploadProgress: (e) => {
    const porcentaje = Math.round((e.loaded * 100) / e.total);
    barra.value = porcentaje;
  }
});

await api.get('/video.mp4', {
  responseType: 'blob',
  onDownloadProgress: (e) => {
    if (e.total) console.log(Math.round(e.progress * 100) + '%');
  }
});`})]),e("div",na,[s[62]||(s[62]=e("div",{class:"card-header"},[e("h3",null,"Reintentos automáticos")],-1)),c(l,{language:"javascript",code:`// Opción 1: paquete axios-retry
import axiosRetry from 'axios-retry';

axiosRetry(api, {
  retries: 3,
  retryDelay: axiosRetry.exponentialDelay,
  retryCondition: (error) =>
    axiosRetry.isNetworkOrIdempotentRequestError(error) ||
    error.response?.status === 429
});

// Opción 2: a mano con un interceptor de respuesta
api.interceptors.response.use(null, async (error) => {
  const config = error.config;
  config.intentos = (config.intentos ?? 0) + 1;

  if (config.intentos <= 3 && error.response?.status >= 500) {
    await new Promise(r => setTimeout(r, 2 ** config.intentos * 300));
    return api(config);                  // reenviar la misma petición
  }
  return Promise.reject(error);
});`})])])]),s[83]||(s[83]=e("hr",{class:"divider"},null,-1)),e("section",ra,[s[68]||(s[68]=e("h2",{class:"section-title js"},"Axios con TypeScript y Vue",-1)),e("div",ia,[e("div",la,[s[66]||(s[66]=e("div",{class:"card-header"},[e("h3",null,"Tipado de respuestas")],-1)),c(l,{language:"typescript",code:`import axios, { AxiosError, type AxiosRequestConfig } from 'axios';

interface Usuario {
  id: number;
  name: string;
  email: string;
}

// El genérico tipa response.data
const { data } = await axios.get<Usuario[]>('/users');
data[0].name;                      // string ✔

// Con cuerpo tipado: post<Respuesta, AxiosResponse<Respuesta>, Cuerpo>
const { data: creado } = await axios.post<Usuario>('/users', {
  name: 'Alex',
  email: 'alex@mail.com'
});

// Errores tipados
try {
  await axios.get<Usuario>('/users/9999');
} catch (e) {
  if (axios.isAxiosError<{ mensaje: string }>(e)) {
    console.log(e.response?.status, e.response?.data.mensaje);
  }
}`})]),e("div",da,[s[67]||(s[67]=e("div",{class:"card-header"},[e("h3",null,"Composable useAxios para Vue")],-1)),c(l,{language:"typescript",code:`// composables/useAxios.ts
import { ref, shallowRef } from 'vue';
import axios, { type AxiosRequestConfig } from 'axios';

export function useAxios<T>(url: string, config?: AxiosRequestConfig) {
  const data = shallowRef<T | null>(null);
  const error = ref<string | null>(null);
  const loading = ref(false);

  async function ejecutar() {
    loading.value = true;
    error.value = null;
    try {
      const res = await axios.get<T>(url, config);
      data.value = res.data;
    } catch (e) {
      error.value = axios.isAxiosError(e) ? e.message : 'Error desconocido';
    } finally {
      loading.value = false;
    }
  }

  ejecutar();
  return { data, error, loading, recargar: ejecutar };
}

// En un componente
// const { data: usuarios, loading, error } = useAxios<Usuario[]>('/users');`})])])]),s[84]||(s[84]=e("hr",{class:"divider"},null,-1)),e("section",ca,[s[71]||(s[71]=e("h2",{class:"section-title js"},"El mismo código con Fetch y con Axios",-1)),e("div",ua,[e("div",null,[s[69]||(s[69]=e("div",{class:"compare-label cl-old"},"fetch",-1)),c(l,{language:"javascript",code:`async function crear(datos) {
  const res = await fetch('/api/usuarios', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: \`Bearer \${token}\`
    },
    body: JSON.stringify(datos),
    signal: AbortSignal.timeout(5000)
  });

  if (!res.ok) {
    throw new Error(\`HTTP \${res.status}\`);
  }
  return res.json();
}`})]),e("div",null,[s[70]||(s[70]=e("div",{class:"compare-label cl-new"},"axios",-1)),c(l,{language:"javascript",code:`async function crear(datos) {
  const { data } = await api.post('/usuarios', datos);
  return data;
}

// El token, el timeout y los errores HTTP
// ya los gestionan la instancia 'api'
// y sus interceptores.`})])])]),s[85]||(s[85]=e("hr",{class:"divider"},null,-1)),e("section",pa,[s[74]||(s[74]=Q('<h2 class="section-title js" data-v-0b52ac28>Buenas prácticas y alternativas</h2><div class="cards-grid" data-v-0b52ac28><div class="card recommended" data-v-0b52ac28><div class="card-header" data-v-0b52ac28><h3 data-v-0b52ac28>Checklist</h3></div><ul class="def-list" data-v-0b52ac28><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Una instancia por API:</span> centraliza baseURL, timeout y cabeceras.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Siempre un timeout:</span> por defecto Axios espera indefinidamente.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Maneja los tres tipos de error:</span> response, request y otros.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Cancela peticiones obsoletas:</span> búsquedas, cambios de ruta, desmontaje de componentes.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Extrae los datos en la capa API:</span> devuelve data, no la respuesta completa.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Fija versiones y revisa dependencias:</span> es una librería muy extendida, mantenla actualizada.</li></ul></div><div class="card warning" data-v-0b52ac28><div class="card-header" data-v-0b52ac28><h3 data-v-0b52ac28>Seguridad</h3></div><ul class="def-list" data-v-0b52ac28><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Tokens:</span> evita localStorage para credenciales sensibles (accesible por XSS); prefiere cookies HttpOnly + SameSite con withCredentials.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>CSRF:</span> Axios lee XSRF-TOKEN y envía X-XSRF-TOKEN; configúralo con xsrfCookieName y xsrfHeaderName.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>No registres secretos:</span> cuidado al imprimir error.config: contiene cabeceras con tokens.</li><li data-v-0b52ac28><span class="def-term" data-v-0b52ac28>Valida en el servidor:</span> los datos del cliente nunca son de fiar.</li></ul></div></div><br data-v-0b52ac28><br data-v-0b52ac28>',4)),e("div",va,[s[73]||(s[73]=e("div",{class:"card-header"},[e("h3",null,"Alternativas")],-1)),e("div",ma,[e("table",ga,[s[72]||(s[72]=e("thead",null,[e("tr",null,[e("th",null,"Opción"),e("th",null,"Qué es"),e("th",null,"Cuándo elegirla")])],-1)),e("tbody",null,[(i(),d(h,null,y(le,a=>e("tr",{key:a.name},[e("td",null,[e("code",null,n(a.name),1)]),e("td",null,n(a.what),1),e("td",null,n(a.when),1)])),64))])])])])]),s[86]||(s[86]=e("hr",{class:"divider"},null,-1)),c(xe,{references:[{techId:"js",moduleId:"ajax",text:"AJAX (XHR y Fetch)"},{techId:"js",moduleId:"asyncawait",text:"Async / Await"},{techId:"js",moduleId:"promesas",text:"Promesas"},{techId:"nodejs",moduleId:"cors",text:"CORS"}]})]))}}),Ta=ye(fa,[["__scopeId","data-v-0b52ac28"]]);export{Ta as default};
