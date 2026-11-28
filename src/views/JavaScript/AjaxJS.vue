<template>
  <div class="module-content">
    <div class="header-section">
      <h1 class="main-title js">AJAX</h1>
      <p class="subtitle">Comunicarse con el servidor desde JavaScript, intercambiar datos y actualizar la interfaz <strong>sin recargar la página</strong>.</p>
    </div>
    <section class="topic-section">
      <h2 class="section-title js">¿Qué es AJAX?</h2>
      <p class="section-desc"><strong>AJAX</strong> no es una tecnología, sino un <strong>enfoque</strong> que combina HTML, CSS, JavaScript y el DOM con peticiones HTTP asíncronas. Permite realizar actualizaciones rápidas e incrementales en la interfaz, haciendo la aplicación más ágil y receptiva a las acciones del usuario.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Las dos ideas clave</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">Peticiones sin recarga:</span> se hacen solicitudes al servidor sin que el navegador recargue toda la página.</li>
            <li><span class="def-term">Trabajar con la respuesta:</span> se reciben datos (JSON, XML, HTML, texto o archivos) y se usan para modificar solo una parte del DOM.</li>
          </ul>
          <p>Aunque la X significa XML, hoy se prefiere <strong>JSON</strong>: es nativo de JavaScript y más ligero.</p>
        </div>
        <div class="card recommended">
          <div class="card-header">
            <h3>Flujo de una petición AJAX</h3>
          </div>
          <div class="flow">
            <div class="flow-step fs-1"><span>1</span> El usuario hace una acción (clic, escribir, scroll)</div>
            <div class="flow-arrow">↓</div>
            <div class="flow-step fs-2"><span>2</span> JavaScript envía la petición (fetch / XHR)</div>
            <div class="flow-arrow">↓</div>
            <div class="flow-step fs-3"><span>3</span> El servidor procesa y responde con datos</div>
            <div class="flow-arrow">↓</div>
            <div class="flow-step fs-4"><span>4</span> JavaScript actualiza solo una parte del DOM</div>
          </div>
        </div>
      </div><br><br>
      <div class="card info">
        <div class="card-header">
          <h3>Web tradicional vs AJAX</h3>
        </div>
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Aspecto</th>
                <th>Petición tradicional</th>
                <th>AJAX</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Recarga de página</td>
                <td class="text-danger">Completa en cada acción</td>
                <td class="text-success">Ninguna</td>
              </tr>
              <tr>
                <td>Datos transferidos</td>
                <td class="text-danger">HTML completo</td>
                <td class="text-success">Solo los datos necesarios (JSON)</td>
              </tr>
              <tr>
                <td>Estado de la interfaz</td>
                <td class="text-danger">Se pierde (scroll, formularios)</td>
                <td class="text-success">Se conserva</td>
              </tr>
              <tr>
                <td>Experiencia del usuario</td>
                <td class="text-danger">Parpadeos y esperas</td>
                <td class="text-success">Fluida e incremental</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div><br><br>
      <div class="card info">
        <div class="card-header">
          <h3>Formatos de datos habituales</h3>
        </div>
        <div class="format-grid">
          <div v-for="f in formats" :key="f.name" class="format-card">
            <div class="format-name">{{ f.name }}</div>
            <div class="format-mime">{{ f.mime }}</div>
            <div class="format-desc">{{ f.desc }}</div>
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">XMLHttpRequest (XHR)</h2>
      <p class="section-desc">El objeto original de AJAX. Permite recuperar datos de una URL sin actualizar la página completa. Funciona con <strong>eventos y callbacks</strong>, y aunque hoy se usa <code>fetch</code>, sigue presente en código heredado y es el único que ofrece progreso de <em>subida</em> de forma sencilla.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Ciclo de vida: readyState</h3>
          </div>
          <div class="table-responsive">
            <table class="custom-table">
              <thead>
                <tr>
                  <th>Valor</th>
                  <th>Constante</th>
                  <th>Significado</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(r, i) in readyStates" :key="i">
                  <td><code>{{ i }}</code></td>
                  <td><code>{{ r.name }}</code></td>
                  <td>{{ r.desc }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <CodeBlock language="javascript" code="const xhr = new XMLHttpRequest();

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

xhr.send();" />
        </div>
      </div>
      <h3 class="subsection-title">Demo 1: Get data users con XMLHttpRequest</h3>
      <div class="cards-grid">
        <div class="card demo-card">
          <div class="demo-row">
            <button class="run-btn" :disabled="xhrRunning" @click="cargarXHR"> {{ xhrRunning ? 'Cargando…' : '▶ Get data users' }} </button>
            <span v-if="xhrRunning" class="spinner"></span>
          </div>
          <div class="log-box">
            <div v-if="!xhrLog.length" class="log-empty">Pulsa el botón para ver cómo cambia readyState…</div>
            <div v-for="(l, i) in xhrLog" :key="i" class="log-line">{{ l }}</div>
          </div>
          <ul v-if="xhrUsers.length" class="user-list">
            <li v-for="u in xhrUsers.slice(0, 5)" :key="u.id">
              <span class="u-avatar">{{ u.name.charAt(0) }}</span>
              <span class="u-info"><strong>{{ u.name }}</strong><small>{{ u.email }}</small></span>
            </li>
          </ul>
        </div>
        <div>
          <CodeBlock language="javascript" code="const READY = ['UNSENT', 'OPENED', 'HEADERS_RECEIVED', 'LOADING', 'DONE'];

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
};" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Fetch API</h2>
      <p class="section-desc">Interfaz moderna, basada en <strong>promesas</strong>, para trabajar con peticiones y respuestas HTTP. El método global <code>fetch()</code> devuelve una promesa que se resuelve con un objeto <code>Response</code>. Se combina de forma natural con <a href="#" @click.prevent="openModule('js', 'asyncawait')" class="link-external">async/await</a>.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Sintaxis básica</h3>
          </div>
          <CodeBlock language="javascript" code="// fetch(url, opciones?) → Promise<Response>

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
}" />
        </div>
        <div class="card warning">
          <div class="card-header">
            <h3>fetch no rechaza con errores HTTP</h3>
            <span class="badge warning">Importante</span>
          </div>
          <p>La promesa solo se rechaza ante <strong>fallos de red</strong>. Un <code>404</code> o <code>500</code> es una respuesta válida: comprueba <code>res.ok</code> (status 200–299).</p>
          <CodeBlock language="javascript" code="async function getJSON(url, opciones) {
  const res = await fetch(url, opciones);

  if (!res.ok) {
    // res.status → 404, res.statusText → 'Not Found'
    throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  }

  // 204 No Content no trae cuerpo
  if (res.status === 204) return null;

  return res.json();
}" />
        </div>
      </div><br><br>
      <div class="card info">
        <div class="card-header">
          <h3>Métodos para leer el cuerpo (Response)</h3>
        </div>
        <p class="sectios-desc" >El cuerpo solo se puede leer <strong>una vez</strong>. Si necesitas leerlo dos veces, usa <code>res.clone()</code> antes.</p>
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Método</th>
                <th>Devuelve</th>
                <th>Cuándo usarlo</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in responseMethods" :key="m.name">
                <td><code>{{ m.name }}</code></td>
                <td><code>{{ m.returns }}</code></td>
                <td>{{ m.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Propiedades de Response</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">ok:</span> true si el status está entre 200 y 299.</li>
            <li><span class="def-term">status / statusText:</span> código HTTP y su texto.</li>
            <li><span class="def-term">headers:</span> objeto Headers (res.headers.get('content-type')).</li>
            <li><span class="def-term">url / redirected:</span> URL final y si hubo redirecciones.</li>
            <li><span class="def-term">type:</span> basic, cors, opaque... según el origen.</li>
            <li><span class="def-term">body:</span> ReadableStream para leer por trozos.</li>
          </ul>
        </div>
        <div>
          <CodeBlock language="javascript" code="const res = await fetch('/api/datos');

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
const json  = await copia.json();" />
        </div>
      </div>
      <h3 class="subsection-title">Demo 2: GET con fetch</h3>
      <div class="cards-grid">
        <div class="card demo-card">
          <div class="demo-row">
            <button class="run-btn" :disabled="getState === 'loading'" @click="cargarFetch('users')"> {{ getState === 'loading' ? 'Consultando…' : '▶ Get data users' }} </button>
            <button class="seg-btn" :disabled="getState === 'loading'" @click="cargarFetch('users/9999')">Forzar error 404</button>
          </div>
          <div class="demo-status">
            <span class="status-label">Estado:</span>
            <span :class="['status-pill', 'pill-' + getState]">
              <span v-if="getState === 'loading'" class="spinner"></span>
              {{ getStateText }}
            </span>
          </div>
          <ul v-if="getState === 'ok'" class="user-list">
            <li v-for="u in fetchUsers.slice(0, 5)" :key="u.id">
              <span class="u-avatar">{{ u.name.charAt(0) }}</span>
              <span class="u-info"><strong>{{ u.name }}</strong><small>{{ u.email }}</small></span>
            </li>
          </ul>
          <div v-else-if="getState === 'error'" class="user-error"><strong>catch →</strong> {{ getError }}</div>
          <div v-else-if="getState === 'idle'" class="log-empty">Aún no se ha hecho ninguna consulta.</div>
        </div>
        <div>
          <CodeBlock language="javascript" code="const lista = document.querySelector('#lista');

async function cargarUsuarios() {
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const usuarios = await res.json();

    lista.innerHTML = '';
    for (const u of usuarios) {
      const li = document.createElement('li');
      li.textContent = `${u.name} (${u.email})`;  // textContent: seguro
      lista.append(li);
    }
  } catch (error) {
    lista.textContent = 'Error: ' + error.message;
  }
}

document.querySelector('#boton').addEventListener('click', cargarUsuarios);" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Enviar datos: POST, PUT, PATCH y DELETE</h2>
      <p class="section-desc">Con el segundo parámetro de <code>fetch</code> se define el método, las cabeceras y el cuerpo. Al enviar JSON, recuerda usar <code>JSON.stringify()</code> y la cabecera <code>Content-Type</code>.</p>
      <div class="card info">
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Método</th>
                <th>Uso típico</th>
                <th>Cuerpo</th>
                <th>Idempotente</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in httpMethods" :key="m.name">
                <td><code>{{ m.name }}</code></td>
                <td>{{ m.use }}</td>
                <td>{{ m.body }}</td>
                <td :class="m.idem ? 'text-success' : 'text-danger'">{{ m.idem ? 'Sí' : 'No' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>POST con JSON</h3>
          </div>
          <CodeBlock language="javascript" code="const nuevo = { title: 'Mi post', body: 'Contenido', userId: 1 };

const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(nuevo)
});

console.log(res.status);        // 201 Created
const creado = await res.json();
console.log(creado.id);         // id asignado por el servidor" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>PUT, PATCH y DELETE</h3>
          </div>
          <CodeBlock language="javascript" code="const base = 'https://jsonplaceholder.typicode.com/posts/1';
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
await fetch(base, { method: 'DELETE' });" />
        </div>
      </div>
      <h3 class="subsection-title">Demo 3: Enviar datos con POST</h3>
      <div class="cards-grid">
        <div class="card demo-card">
          <label class="field">
            <span>title</span>
            <input v-model="postTitle" class="text-input" type="text" :disabled="postLoading" />
          </label>
          <label class="field">
            <span>body</span>
            <textarea v-model="postBody" class="text-input" rows="3" :disabled="postLoading"></textarea>
          </label>
          <div class="demo-row">
            <button class="run-btn" :disabled="postLoading || !postTitle.trim()" @click="enviarPost"> {{ postLoading ? 'Enviando…' : '▶ Send data' }} </button>
            <span v-if="postLoading" class="spinner"></span>
          </div>
          <div v-if="postStatus !== null" :class="['post-result', postStatus >= 200 && postStatus < 300 ? 'pr-ok' : 'pr-err']"> Respuesta: <strong>HTTP {{ postStatus }}</strong> </div>
          <CodeBlock v-if="postResponse" language="json" :code="postResponse" />
        </div>
        <div>
          <CodeBlock language="javascript" :code="postCode" /><br><br>
          <div class="card info">
            <p>jsonplaceholder <strong>simula</strong> la creación: responde con <code>201</code> y un <code>id</code>, pero no guarda realmente el recurso.</p>
          </div>
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>FormData y URLSearchParams</h3>
          </div>
          <CodeBlock language="javascript" code="// FormData: envía formularios y archivos (multipart/form-data)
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
const res = await fetch(`/api/buscar?${consulta}`);" />
        </div>
        <div class="card recommended">
          <div class="card-header">
            <h3>Opciones útiles de fetch</h3>
          </div>
          <CodeBlock language="javascript" code="fetch('https://api.ejemplo.com/datos', {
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
});" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Leer archivos: blob() y arrayBuffer()</h2>
      <p class="section-desc">Con <code>fetch</code> también puedes descargar recursos binarios (imágenes, PDF, audio). Usa <code>blob()</code> para trabajar con el archivo directamente (mostrarlo, descargarlo) y <code>arrayBuffer()</code> cuando necesites manipular sus bytes.</p>
      <div class="cards-grid">
        <div class="card demo-card">
          <div class="card-header">
            <h3>Demo 4: Descargar una imagen como Blob</h3>
          </div>
          <div class="demo-row">
            <button class="run-btn" :disabled="blobLoading" @click="cargarBlob"> {{ blobLoading ? 'Descargando…' : '▶ Ver imagen' }} </button>
            <button v-if="blobUrl" class="seg-btn" @click="descargarBlob">⬇ Guardar archivo</button>
          </div>
          <div v-if="blobInfo" class="blob-info">
            <div><span>type</span><code>{{ blobInfo.type }}</code></div>
            <div><span>size</span><code>{{ blobInfo.size }}</code></div>
            <div><span>URL</span><code>{{ blobInfo.url }}</code></div>
          </div>
          <img v-if="blobUrl" :src="blobUrl" class="blob-img" alt="Imagen descargada con fetch como Blob" />
        </div>
        <div>
          <CodeBlock language="javascript" code="// Mostrar una imagen descargada con fetch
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
a.click();" />
          <CodeBlock language="javascript" code="// arrayBuffer: acceso a los bytes crudos
const res = await fetch('/documento.pdf');
const buffer = await res.arrayBuffer();
const bytes = new Uint8Array(buffer);

// Firma de un PDF: %PDF  (0x25 0x50 0x44 0x46)
console.log(bytes.slice(0, 4)); // Uint8Array [37, 80, 68, 70]

// Abrir un PDF en otra pestaña
const pdf = await (await fetch('/documento.pdf')).blob();
window.open(URL.createObjectURL(pdf), '_blank');" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Cancelación, timeouts y progreso</h2>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>AbortController y AbortSignal</h3>
          </div>
          <CodeBlock language="javascript" code="// Cancelar manualmente (ej. el usuario escribe otra búsqueda)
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
const senal = AbortSignal.any([controlador.signal, AbortSignal.timeout(5000)]);" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>Progreso de descarga con streams</h3>
          </div>
          <CodeBlock language="javascript" code="const res = await fetch('/archivo-grande.zip');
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

const blob = new Blob(trozos);" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Manejo de errores y reintentos</h2>
      <p class="section-desc">Hay dos tipos de fallo: de <strong>red</strong> (la promesa se rechaza) y <strong>HTTP</strong> (la promesa se cumple con <code>ok = false</code>). Trátalos por separado.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Distinguir el tipo de error</h3>
          </div>
          <div class="error-table">
            <div v-for="e in errorTypes" :key="e.kind" class="error-row">
              <span :class="['error-kind', e.cls]">{{ e.kind }}</span>
              <span class="error-desc">{{ e.desc }}</span>
            </div>
          </div>
          <CodeBlock language="javascript" code="class HttpError extends Error {
  constructor(res) {
    super(`HTTP ${res.status}`);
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
}" />
        </div>
        <div class="card recommended">
          <div class="card-header">
            <h3>Reintentos con espera creciente</h3>
          </div>
          <CodeBlock language="javascript" code="const sleep = ms => new Promise(r => setTimeout(r, ms));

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
}" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">CORS: peticiones entre orígenes</h2>
      <p class="section-desc">Por seguridad (<em>Same-Origin Policy</em>), el navegador bloquea las peticiones a un <strong>origen distinto</strong> (protocolo, dominio o puerto) salvo que el servidor lo permita con cabeceras <strong>CORS</strong>. El error aparece en la consola del navegador, no en tu código JavaScript.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Cómo se decide</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">Petición simple:</span> GET/POST con cabeceras básicas. El navegador la envía y revisa Access-Control-Allow-Origin en la respuesta.</li>
            <li><span class="def-term">Petición con preflight:</span> si usas PUT, DELETE, Authorization o JSON, el navegador envía antes un OPTIONS para preguntar si está permitido.</li>
            <li><span class="def-term">Cookies:</span> requieren credentials: 'include' y Access-Control-Allow-Credentials: true; el origen no puede ser *.</li>
            <li><span class="def-term">no-cors:</span> no arregla nada; devuelve una respuesta <em>opaca</em> que no puedes leer.</li>
          </ul>
        </div>
        <div>
          <CodeBlock language="javascript" code="// Cabeceras que debe enviar el SERVIDOR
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
}));" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">XHR, Fetch y librerías modernas</h2>
      <div class="card info">
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Característica</th>
                <th>XMLHttpRequest</th>
                <th>Fetch API</th>
                <th>Axios / ky</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in compare" :key="c.feature">
                <td>{{ c.feature }}</td>
                <td :class="c.xhrCls">{{ c.xhr }}</td>
                <td :class="c.fetchCls">{{ c.fetch }}</td>
                <td :class="c.libCls">{{ c.lib }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card recommended">
          <div class="card-header">
            <h3>Ejemplo con Axios</h3>
          </div>
          <CodeBlock language="javascript" code="import axios from 'axios';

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
}" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>Más allá de las peticiones puntuales</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">TanStack Query / SWR:</span> caché, reintentos, revalidación y estados de carga para datos remotos.</li>
            <li><span class="def-term">Server-Sent Events:</span> el servidor envía eventos continuos al cliente (EventSource).</li>
            <li><span class="def-term">WebSocket:</span> comunicación bidireccional en tiempo real.</li>
            <li><span class="def-term">HTMX:</span> AJAX declarativo con atributos HTML; el servidor devuelve fragmentos de HTML.</li>
            <li><span class="def-term">Fetch en Node.js:</span> fetch es global desde Node 18, igual que en el navegador.</li>
          </ul>
          <CodeBlock language="javascript" code="// Server-Sent Events: flujo de eventos desde el servidor
const eventos = new EventSource('/api/notificaciones');
eventos.onmessage = (e) => console.log('Nueva:', e.data);
eventos.onerror = () => eventos.close();" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Seguridad y buenas prácticas</h2>
      <div class="cards-grid">
        <div class="card warning">
          <div class="card-header">
            <h3>Evita XSS al pintar la respuesta</h3>
          </div>
          <CodeBlock language="javascript" code="const comentario = await (await fetch('/api/comentario/1')).json();

// Peligroso: ejecuta HTML/JS que venga en los datos
contenedor.innerHTML = comentario.texto;

// Seguro: trata el texto como texto
contenedor.textContent = comentario.texto;

// Si necesitas HTML, sanitízalo (DOMPurify o Sanitizer API)
contenedor.innerHTML = DOMPurify.sanitize(comentario.html);" />
        </div>
        <div class="card recommended">
          <div class="card-header">
            <h3>Checklist</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">Comprueba res.ok:</span> y trata errores de red y de HTTP por separado.</li>
            <li><span class="def-term">Muestra estados:</span> cargando, éxito, vacío y error en la interfaz.</li>
            <li><span class="def-term">Cancela peticiones obsoletas:</span> con AbortController (búsquedas, cambios de ruta).</li>
            <li><span class="def-term">Centraliza la lógica:</span> un cliente (getJSON, instancia de Axios) en lugar de fetch repartidos.</li>
            <li><span class="def-term">No expongas secretos:</span> las API keys en el cliente son públicas; usa un backend como intermediario.</li>
            <li><span class="def-term">Protege contra CSRF:</span> cookies SameSite y tokens para acciones que modifican datos.</li>
            <li><span class="def-term">Usa HTTPS:</span> y valida siempre los datos también en el servidor.</li>
          </ul>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <ReferenceSection :references="[
      { techId: 'js', moduleId: 'promesas', text: 'Promesas' },
      { techId: 'js', moduleId: 'asyncawait', text: 'Async / Await' },
      { techId: 'js', moduleId: 'callbacks', text: 'Callbacks' },
      { techId: 'nodejs', moduleId: 'cors', text: 'CORS' },
      { techId: 'nodejs', moduleId: 'http', text: 'Módulo HTTP' },
    ]" />
  </div>
</template>
<script setup lang="ts">
import { ref, computed, onBeforeUnmount } from 'vue'
import CodeBlock from '@/components/CodeBlock.vue'
import ReferenceSection from '@/components/ReferenceSection.vue'
import portadaUrl from '@/assets/images/portada.webp'
import { useEditorStore } from '@/stores/editor'
import { modules } from '@/constants/modules'

const store = useEditorStore()

const openModule = (techId: string, moduleId: string) => {
  const module = modules[techId]?.find((m) => m.id === moduleId)
  if (module) {
    store.addTab({
      id: `${techId}-${moduleId}`,
      title: module.name,
      route: `/${techId}/${moduleId}`,
      moduleId,
      techId,
    })
  }
}

const API = 'https://jsonplaceholder.typicode.com'

interface User { id: number; name: string; email: string }

const formats = [
  { name: 'JSON', mime: 'application/json', desc: 'El estándar actual. Ligero y nativo de JavaScript (res.json()).' },
  { name: 'XML', mime: 'application/xml', desc: 'Formato original de AJAX. Más pesado; se lee con DOMParser.' },
  { name: 'HTML', mime: 'text/html', desc: 'Fragmentos listos para insertar (usado por HTMX).' },
  { name: 'Texto', mime: 'text/plain', desc: 'Contenido sin estructura (res.text()).' },
  { name: 'Binario', mime: 'image/*, application/pdf', desc: 'Imágenes, audio, PDF (res.blob() / arrayBuffer()).' },
]

const readyStates = [
  { name: 'UNSENT', desc: 'El objeto fue creado pero open() aún no se ha llamado.' },
  { name: 'OPENED', desc: 'open() fue llamado; se pueden fijar cabeceras y llamar a send().' },
  { name: 'HEADERS_RECEIVED', desc: 'send() fue llamado y ya llegaron las cabeceras y el status.' },
  { name: 'LOADING', desc: 'Se está descargando el cuerpo (responseText parcial).' },
  { name: 'DONE', desc: 'La operación terminó (con éxito o con error).' },
]

const responseMethods = [
  { name: 'json()', returns: 'Promise<any>', desc: 'Convierte el cuerpo JSON en un objeto de JavaScript. El más usado.' },
  { name: 'text()', returns: 'Promise<string>', desc: 'Lee texto plano, HTML o XML. Siempre se decodifica como UTF-8.' },
  { name: 'blob()', returns: 'Promise<Blob>', desc: 'Archivos binarios (mp3, pdf, jpg...) para mostrarlos o descargarlos sin manipular su contenido.' },
  { name: 'arrayBuffer()', returns: 'Promise<ArrayBuffer>', desc: 'Archivos binarios en bruto cuando necesitas manipular los bytes.' },
  { name: 'bytes()', returns: 'Promise<Uint8Array>', desc: 'Atajo moderno: los bytes ya como Uint8Array (soporte reciente).' },
  { name: 'formData()', returns: 'Promise<FormData>', desc: 'Lee cuerpos multipart/form-data o urlencoded.' },
  { name: 'clone()', returns: 'Response', desc: 'Crea una copia idéntica para poder leer el cuerpo dos veces.' },
]

const httpMethods = [
  { name: 'GET', use: 'Obtener recursos', body: 'No', idem: true },
  { name: 'POST', use: 'Crear un recurso o ejecutar una acción', body: 'Sí', idem: false },
  { name: 'PUT', use: 'Reemplazar un recurso completo', body: 'Sí', idem: true },
  { name: 'PATCH', use: 'Modificar parcialmente un recurso', body: 'Sí', idem: false },
  { name: 'DELETE', use: 'Eliminar un recurso', body: 'Opcional', idem: true },
]

const errorTypes = [
  { kind: 'Red', cls: 'ek-net', desc: 'Sin conexión, DNS, CORS bloqueado: fetch se RECHAZA (TypeError).' },
  { kind: 'HTTP', cls: 'ek-http', desc: '404, 500...: fetch se CUMPLE con res.ok = false.' },
  { kind: 'Abort', cls: 'ek-abort', desc: 'Cancelada o timeout: se rechaza con AbortError / TimeoutError.' },
  { kind: 'Parseo', cls: 'ek-parse', desc: 'res.json() falla si el cuerpo no es JSON válido (SyntaxError).' },
]

const compare = [
  { feature: 'Basado en', xhr: 'Eventos / callbacks', xhrCls: 'text-danger', fetch: 'Promesas', fetchCls: 'text-success', lib: 'Promesas', libCls: 'text-success' },
  { feature: 'Sintaxis', xhr: 'Verbosa', xhrCls: 'text-danger', fetch: 'Concisa', fetchCls: 'text-success', lib: 'Muy concisa', libCls: 'text-success' },
  { feature: 'JSON automático', xhr: 'No', xhrCls: 'text-danger', fetch: 'Manual (res.json())', fetchCls: '', lib: 'Sí', libCls: 'text-success' },
  { feature: 'Rechaza en errores HTTP', xhr: 'No', xhrCls: 'text-danger', fetch: 'No', fetchCls: 'text-danger', lib: 'Sí', libCls: 'text-success' },
  { feature: 'Progreso de subida', xhr: 'Sí', xhrCls: 'text-success', fetch: 'No (sin soporte simple)', fetchCls: 'text-danger', lib: 'Sí (Axios)', libCls: 'text-success' },
  { feature: 'Cancelación', xhr: 'abort()', xhrCls: '', fetch: 'AbortController', fetchCls: 'text-success', lib: 'AbortController', libCls: 'text-success' },
  { feature: 'Streams', xhr: 'No', xhrCls: 'text-danger', fetch: 'Sí (res.body)', fetchCls: 'text-success', lib: 'Limitado', libCls: '' },
  { feature: 'Dependencias', xhr: 'Nativo', xhrCls: 'text-success', fetch: 'Nativo', fetchCls: 'text-success', lib: 'Paquete externo', libCls: '' },
]

const READY = ['UNSENT', 'OPENED', 'HEADERS_RECEIVED', 'LOADING', 'DONE']
const xhrRunning = ref(false)
const xhrLog = ref<string[]>([])
const xhrUsers = ref<User[]>([])

function cargarXHR() {
  xhrRunning.value = true
  xhrLog.value = []
  xhrUsers.value = []
  const t0 = Date.now()
  const push = (msg: string) => xhrLog.value.push(`[+${Date.now() - t0} ms] ${msg}`)

  const xhr = new XMLHttpRequest()

  xhr.onreadystatechange = () => {
    const extra = xhr.readyState >= 2 ? ` · status ${xhr.status}` : ''
    push(`readyState ${xhr.readyState} · ${READY[xhr.readyState]}${extra}`)
  }

  xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
      xhrUsers.value = JSON.parse(xhr.responseText) as User[]
      push(`onload → ${xhrUsers.value.length} usuarios parseados`)
    } else {
      push(`onload → error HTTP ${xhr.status}`)
    }
    xhrRunning.value = false
  }

  xhr.onerror = () => {
    push('onerror → fallo de red')
    xhrRunning.value = false
  }

  xhr.timeout = 8000
  xhr.ontimeout = () => {
    push('ontimeout → tiempo agotado')
    xhrRunning.value = false
  }

  xhr.open('GET', `${API}/users`)
  xhr.send()
}

type GetState = 'idle' | 'loading' | 'ok' | 'error'
const getState = ref<GetState>('idle')
const fetchUsers = ref<User[]>([])
const getError = ref('')

const getStateText = computed(() => ({
  idle: 'sin consultar',
  loading: 'cargando…',
  ok: 'éxito',
  error: 'error',
}[getState.value]))

async function cargarFetch(ruta: string) {
  getState.value = 'loading'
  fetchUsers.value = []
  getError.value = ''
  try {
    const res = await fetch(`${API}/${ruta}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}: no se encontró el recurso`)
    const data = await res.json()
    fetchUsers.value = Array.isArray(data) ? (data as User[]) : [data as User]
    getState.value = 'ok'
  } catch (e) {
    getError.value = (e as Error).message
    getState.value = 'error'
  }
}

const postTitle = ref('Mi primer post con fetch')
const postBody = ref('Contenido enviado desde la demo de AJAX.')
const postLoading = ref(false)
const postStatus = ref<number | null>(null)
const postResponse = ref('')

const postCode = computed(
  () =>
    `const res = await fetch('${API}/posts', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    title: '${postTitle.value}',\n    body: '${postBody.value}',\n    userId: 1\n  })\n});\n\nconsole.log(res.status);          // ${postStatus.value ?? '201'}\nconst creado = await res.json();  // { ..., id: 101 }`,
)

async function enviarPost() {
  postLoading.value = true
  postStatus.value = null
  postResponse.value = ''
  try {
    const res = await fetch(`${API}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: postTitle.value, body: postBody.value, userId: 1 }),
    })
    postStatus.value = res.status
    postResponse.value = JSON.stringify(await res.json(), null, 2)
  } catch (e) {
    postStatus.value = 0
    postResponse.value = JSON.stringify({ error: (e as Error).message }, null, 2)
  } finally {
    postLoading.value = false
  }
}

const blobLoading = ref(false)
const blobUrl = ref('')
const blobInfo = ref<{ type: string; size: string; url: string } | null>(null)

function liberarBlob() {
  if (blobUrl.value) URL.revokeObjectURL(blobUrl.value)
  blobUrl.value = ''
  blobInfo.value = null
}

async function cargarBlob() {
  blobLoading.value = true
  liberarBlob()
  try {
    const res = await fetch(portadaUrl)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const blob = await res.blob()
    blobUrl.value = URL.createObjectURL(blob)
    blobInfo.value = {
      type: blob.type || res.headers.get('content-type') || 'desconocido',
      size: `${(blob.size / 1024).toFixed(1)} KB (${blob.size} bytes)`,
      url: blobUrl.value.length > 46 ? blobUrl.value.slice(0, 46) + '…' : blobUrl.value,
    }
  } catch (e) {
    blobInfo.value = { type: 'error', size: '—', url: (e as Error).message }
  } finally {
    blobLoading.value = false
  }
}

function descargarBlob() {
  const a = document.createElement('a')
  a.href = blobUrl.value
  a.download = 'portada.webp'
  a.click()
}

onBeforeUnmount(liberarBlob)
</script>
<style scoped>
.subsection-title {
  margin: 1.8rem 0 0.9rem;
  font-size: 1.05rem;
  color: var(--text-primary);
}

.flow { display: flex; flex-direction: column; gap: 0.3rem; }

.flow-step {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  border: 1px solid;
  font-size: 0.85rem;
  color: var(--text-primary);
}

.flow-step span {
  flex-shrink: 0;
  width: 1.4rem;
  height: 1.4rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.72rem;
  font-weight: 700;
}

.fs-1 { background: rgba(99,102,241,0.07); border-color: rgba(99,102,241,0.3); }
.fs-1 span { background: rgba(99,102,241,0.25); color: #818cf8; }
.fs-2 { background: rgba(251,191,36,0.07); border-color: rgba(251,191,36,0.3); }
.fs-2 span { background: rgba(251,191,36,0.25); color: #fbbf24; }
.fs-3 { background: rgba(249,115,22,0.07); border-color: rgba(249,115,22,0.3); }
.fs-3 span { background: rgba(249,115,22,0.25); color: #fb923c; }
.fs-4 { background: rgba(52,211,153,0.07); border-color: rgba(52,211,153,0.3); }
.fs-4 span { background: rgba(52,211,153,0.25); color: #34d399; }

.flow-arrow { text-align: center; color: var(--text-secondary); line-height: 1; }

.format-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 0.8rem;
}

.format-card {
  padding: 0.8rem 1rem;
  border-radius: 10px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-left: 3px solid #fbbf24;
}

.format-name { font-weight: 700; color: #fbbf24; font-size: 0.95rem; }
.format-mime { font-family: monospace; font-size: 0.7rem; color: var(--text-secondary); margin-bottom: 0.4rem; }
.format-desc { font-size: 0.8rem; color: var(--text-secondary); line-height: 1.5; }

.demo-card { display: flex; flex-direction: column; gap: 0.9rem; }

.demo-row { display: flex; flex-wrap: wrap; gap: 0.7rem; align-items: center; }

.run-btn {
  padding: 0.55rem 1.2rem;
  border-radius: 8px;
  border: none;
  background: #fbbf24;
  color: #1a1a1a;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: transform 0.15s, opacity 0.2s;
}

.run-btn:hover:not(:disabled) { transform: translateY(-1px); }
.run-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.seg-btn {
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.15);
  background: rgba(255,255,255,0.04);
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.2s;
}

.seg-btn:hover:not(:disabled) { border-color: rgba(251,191,36,0.5); color: var(--text-primary); }
.seg-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.spinner {
  display: inline-block;
  width: 0.9rem;
  height: 0.9rem;
  border: 2px solid rgba(251,191,36,0.3);
  border-top-color: #fbbf24;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.log-box {
  background: rgba(0,0,0,0.3);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  padding: 0.7rem 0.9rem;
  font-family: monospace;
  font-size: 0.8rem;
  min-height: 6rem;
}

.log-empty { color: var(--text-secondary); opacity: 0.7; font-size: 0.85rem; }
.log-line { line-height: 1.8; color: #93c5fd; word-break: break-word; }

.demo-status { display: flex; align-items: center; gap: 0.6rem; }
.status-label { font-size: 0.85rem; color: var(--text-secondary); }

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.8rem;
  border-radius: 999px;
  font-family: monospace;
  font-size: 0.82rem;
  font-weight: 700;
  border: 1px solid;
}

.pill-idle { color: var(--text-secondary); border-color: rgba(255,255,255,0.15); background: rgba(255,255,255,0.03); }
.pill-loading { color: #fbbf24; border-color: rgba(251,191,36,0.4); background: rgba(251,191,36,0.1); }
.pill-ok { color: #34d399; border-color: rgba(52,211,153,0.4); background: rgba(52,211,153,0.1); }
.pill-error { color: #f87171; border-color: rgba(248,113,113,0.4); background: rgba(248,113,113,0.1); }

.user-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.user-list li {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.5rem 0.8rem;
  border-radius: 8px;
  background: rgba(52,211,153,0.06);
  border: 1px solid rgba(52,211,153,0.2);
}

.u-avatar {
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #fbbf24, #f97316);
  color: #1a1a1a;
  font-weight: 800;
  font-size: 0.9rem;
}

.u-info { display: flex; flex-direction: column; min-width: 0; }
.u-info strong { font-size: 0.85rem; color: var(--text-primary); }
.u-info small { font-size: 0.75rem; color: var(--text-secondary); overflow: hidden; text-overflow: ellipsis; }

.user-error {
  padding: 0.8rem 1rem;
  border-radius: 10px;
  background: rgba(248,113,113,0.08);
  border: 1px solid rgba(248,113,113,0.3);
  color: #f87171;
  font-family: monospace;
  font-size: 0.85rem;
}

.field { display: flex; flex-direction: column; gap: 0.3rem; font-size: 0.8rem; color: var(--text-secondary); font-family: monospace; }

.text-input {
  padding: 0.5rem 0.7rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.15);
  background: rgba(0,0,0,0.25);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.85rem;
  resize: vertical;
}

.post-result {
  padding: 0.6rem 1rem;
  border-radius: 8px;
  font-size: 0.85rem;
  border: 1px solid;
}

.pr-ok { background: rgba(52,211,153,0.08); border-color: rgba(52,211,153,0.3); color: #6ee7b7; }
.pr-err { background: rgba(248,113,113,0.08); border-color: rgba(248,113,113,0.3); color: #fca5a5; }

.blob-info {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.7rem 0.9rem;
  border-radius: 8px;
  background: rgba(0,0,0,0.3);
  border: 1px solid rgba(255,255,255,0.08);
  font-size: 0.8rem;
}

.blob-info div { display: flex; gap: 0.8rem; align-items: baseline; }
.blob-info span { min-width: 3rem; color: var(--text-secondary); }
.blob-info code { color: #fbbf24; word-break: break-all; }

.blob-img { width: 100%; max-width: 320px; border-radius: 10px; align-self: center; }

.error-table { display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 1rem; }
.error-row { display: flex; gap: 0.7rem; align-items: flex-start; font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5; }

.error-kind {
  flex-shrink: 0;
  min-width: 4.2rem;
  text-align: center;
  padding: 0.15rem 0.5rem;
  border-radius: 5px;
  font-family: monospace;
  font-size: 0.75rem;
  font-weight: 700;
}

.ek-net { background: rgba(248,113,113,0.18); color: #f87171; }
.ek-http { background: rgba(251,191,36,0.18); color: #fbbf24; }
.ek-abort { background: rgba(99,102,241,0.18); color: #818cf8; }
.ek-parse { background: rgba(168,85,247,0.18); color: #c084fc; }
</style>
