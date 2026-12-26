<template>
  <div class="module-content">
    <div class="header-section">
      <h1 class="main-title js">Axios</h1>
      <p class="subtitle">Cliente HTTP basado en promesas para el navegador y Node.js, con JSON automático, interceptores, cancelación y manejo de errores simplificado.</p>
    </div>
    <section class="topic-section">
      <h2 class="section-title js">¿Qué es Axios?</h2>
      <p class="section-desc"><strong>Axios</strong> es una librería de código abierto para hacer peticiones HTTP, <strong>basada en promesas</strong> y con la misma API para el cliente y el servidor. En el navegador usa <code>XMLHttpRequest</code> (o <code>fetch</code> con el adaptador correspondiente) y en Node.js el módulo <code>http</code>.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Qué aporta</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">JSON automático:</span> serializa el cuerpo al enviar y lo parsea al recibir.</li>
            <li><span class="def-term">Rechaza en errores HTTP:</span> cualquier status fuera de 2xx lanza un error (configurable con validateStatus).</li>
            <li><span class="def-term">Interceptores:</span> ejecutan lógica común en todas las peticiones o respuestas.</li>
            <li><span class="def-term">Instancias:</span> axios.create() con baseURL, cabeceras y timeout propios.</li>
            <li><span class="def-term">Timeout, cancelación y progreso:</span> integrados.</li>
            <li><span class="def-term">Protección XSRF</span> y soporte de FormData, URLSearchParams y archivos.</li>
          </ul>
        </div>
      </div><br><br>
      <div class="card info">
        <div class="card-header">
          <h3>Instalación</h3>
        </div>
        <div class="cards-grid inner-grid">
          <div>
            <p>Con un gestor de paquetes (proyectos con bundler: Vite, Webpack...)</p>
            <CodeBlock language="bash" code="npm install axios
# o
pnpm add axios
yarn add axios" />
            <CodeBlock language="javascript" code="// ES Modules
import axios from 'axios';

// CommonJS (Node.js clásico)
const axios = require('axios');" />
          </div>
          <div>
            <p>Directamente en HTML, sin bundler (CDN, como en la v1)</p>
            <CodeBlock language="html" :code="cdnCode" />
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">GET: obtener datos</h2>
      <p class="section-desc"><code>axios.get(url, config)</code> devuelve una promesa con un <strong>objeto de respuesta</strong>. Los datos ya parseados están en <code>response.data</code>.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Petición básica</h3>
          </div>
          <CodeBlock language="javascript" code="import axios from 'axios';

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
// → GET /users?_limit=3&_sort=name" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>El objeto response</h3>
          </div>
          <div class="table-responsive">
            <table class="custom-table">
              <thead>
                <tr>
                  <th>Propiedad</th>
                  <th>Contenido</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="r in responseProps" :key="r.name">
                  <td><code>{{ r.name }}</code></td>
                  <td>{{ r.desc }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <h3 class="subsection-title">Demo 1: Get data users</h3>
      <div class="cards-grid">
        <div class="card demo-card">
          <div class="demo-row">
            <button class="run-btn" :disabled="getLoading" @click="demoGet">{{ getLoading ? 'Cargando…' : '▶ Get data users' }}</button>
            <span v-if="getLoading" class="spinner"></span>
          </div>
          <div v-if="getInfo" class="resp-box">
            <div v-for="(v, k) in getInfo" :key="k" class="resp-row">
              <span class="resp-key">{{ k }}</span>
              <code class="resp-val">{{ v }}</code>
            </div>
          </div>
          <ul v-if="getUsers.length" class="user-list">
            <li v-for="u in getUsers" :key="u.id">
              <span class="u-avatar">{{ u.name.charAt(0) }}</span>
              <span class="u-info"><strong>{{ u.name }}</strong><small>{{ u.email }}</small></span>
            </li>
          </ul>
          <div v-if="getError" class="user-error">{{ getError }}</div>
        </div>
        <div>
          <CodeBlock language="javascript" code="const lista = document.querySelector('#lista');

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
      li.textContent = `${usuario.name} (${usuario.email})`;
      lista.append(li);
    }
  } catch (error) {
    lista.textContent = 'Error: ' + error.message;
  }
});" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">POST, PUT, PATCH y DELETE</h2>
      <p class="section-desc">El segundo argumento de <code>post</code>, <code>put</code> y <code>patch</code> es el <strong>cuerpo</strong>. Si es un objeto, Axios lo envía como JSON y añade <code>Content-Type: application/json</code> automáticamente.
      </p>
      <div class="card info">
        <div class="card-header">
          <h3>Métodos de alias</h3>
        </div>
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Método</th>
                <th>Firma</th>
                <th>Uso</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in aliases" :key="m.name">
                <td><code>{{ m.name }}</code></td>
                <td><code>{{ m.sig }}</code></td>
                <td>{{ m.use }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Ejemplos</h3>
          </div>
          <CodeBlock language="javascript" code="const base = 'https://jsonplaceholder.typicode.com';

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
});" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>Formularios y archivos</h3>
          </div>
          <CodeBlock language="javascript" code="// FormData: multipart/form-data (el navegador pone el boundary)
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
const url = URL.createObjectURL(blob);" />
        </div>
      </div>
      <h3 class="subsection-title">Demo 2: Send data (POST)</h3>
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
            <button class="run-btn" :disabled="postLoading || !postTitle.trim()" @click="demoPost">{{ postLoading ? 'Enviando…' : '▶ Send data' }}</button>
            <span v-if="postLoading" class="spinner"></span>
          </div>
          <div v-if="postStatus !== null" :class="['post-result', postStatus >= 200 && postStatus < 300 ? 'pr-ok' : 'pr-err']">
            <strong>{{ postStatus }}</strong> {{ postStatusText }}
          </div>
          <CodeBlock v-if="postResponse" language="json" :code="postResponse" />
        </div>
        <div>
          <CodeBlock language="javascript" :code="postCode" /><br><br>
          <div class="card info">
            <p>Observa la diferencia con <code>fetch</code>: no hay <code>JSON.stringify</code>, ni cabecera <code>Content-Type</code>, ni <code>await res.json()</code>.</p>
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Opciones de configuración</h2>
      <p class="section-desc">Todas se pasan en el objeto de configuración (último argumento) y pueden establecerse como valores por defecto.</p>
      <div class="card info">
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Opción</th>
                <th>Descripción</th>
                <th>Por defecto</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in configOptions" :key="c.name">
                <td><code>{{ c.name }}</code></td>
                <td>{{ c.desc }}</td>
                <td><code>{{ c.def }}</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Ejemplo completo</h3>
          </div>
          <CodeBlock language="javascript" code="const respuesta = await axios({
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
});" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>Valores por defecto globales</h3>
          </div>
          <CodeBlock language="javascript" code="// Afecta a TODAS las peticiones hechas con el axios global
axios.defaults.baseURL = 'https://api.ejemplo.com/v1';
axios.defaults.timeout = 8000;
axios.defaults.headers.common['Accept'] = 'application/json';
axios.defaults.headers.post['Content-Type'] = 'application/json';

// Prioridad de la configuración (de menor a mayor):
// 1. valores por defecto de la librería
// 2. defaults de la instancia
// 3. config de cada petición" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Instancias con axios.create()</h2>
      <p class="section-desc">En lugar de repetir <code>baseURL</code>, cabeceras y timeout en cada llamada, crea una <strong>instancia configurada</strong> y exporta funciones por recurso. Es la forma recomendada de organizar un cliente HTTP en una app real.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>src/api/client.js</h3>
          </div>
          <CodeBlock language="javascript" code="import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,   // variable de entorno
  timeout: 8000,
  headers: { 'Accept': 'application/json' }
});

// Instancias distintas para APIs distintas
export const clima = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
  timeout: 5000
});" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>src/api/usuarios.js</h3>
          </div>
          <CodeBlock language="javascript" code="import { api } from './client';

export const usuariosApi = {
  listar:   (params) => api.get('/usuarios', { params }).then(r => r.data),
  obtener:  (id)     => api.get(`/usuarios/${id}`).then(r => r.data),
  crear:    (datos)  => api.post('/usuarios', datos).then(r => r.data),
  editar:   (id, d)  => api.patch(`/usuarios/${id}`, d).then(r => r.data),
  eliminar: (id)     => api.delete(`/usuarios/${id}`)
};

// Uso en cualquier componente
const usuarios = await usuariosApi.listar({ _limit: 10 });" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Interceptores</h2>
      <p class="section-desc">Funciones que se ejecutan <strong>antes de enviar</strong> cada petición o <strong>antes de entregar</strong> cada respuesta. Son el lugar ideal para añadir el token de autenticación, medir tiempos, transformar datos o gestionar errores globales.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Flujo</h3>
          </div>
          <div class="flow">
            <div class="flow-step fs-1">Tu código llama a <code>api.get()</code></div>
            <div class="flow-arrow">↓</div>
            <div class="flow-step fs-2"><strong>Interceptores de request</strong> (modifican la config)</div>
            <div class="flow-arrow">↓</div>
            <div class="flow-step fs-3">Petición HTTP al servidor</div>
            <div class="flow-arrow">↓</div>
            <div class="flow-step fs-2"><strong>Interceptores de response</strong> (éxito o error)</div>
            <div class="flow-arrow">↓</div>
            <div class="flow-step fs-4">Tu <code>.then()</code> / <code>try-catch</code> recibe el resultado</div>
          </div>
        </div>
        <div>
          <CodeBlock language="javascript" code="// Petición: añadir el token a todas las llamadas
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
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
api.interceptors.request.eject(id);" />
        </div>
      </div>
      <h3 class="subsection-title">Demo 3: Interceptores en acción</h3>
      <div class="cards-grid">
        <div class="card demo-card">
          <label class="check-row">
            <input v-model="icp.req" type="checkbox" />
            <span><strong>Request:</strong> añade <code>Authorization</code> y <code>X-Request-Id</code></span>
          </label>
          <label class="check-row">
            <input v-model="icp.res" type="checkbox" />
            <span><strong>Response:</strong> mide el tiempo y devuelve solo <code>data</code></span>
          </label>
          <label class="check-row">
            <input v-model="icp.err" type="checkbox" />
            <span><strong>Error:</strong> convierte el fallo en un mensaje amigable</span>
          </label>
          <div class="demo-row">
            <button class="run-btn" :disabled="icpLoading" @click="demoInterceptors('users/1')">▶ GET /users/1</button>
            <button class="seg-btn" :disabled="icpLoading" @click="demoInterceptors('users/9999')">GET /users/9999 (404)</button>
            <span v-if="icpLoading" class="spinner"></span>
          </div>
          <div class="log-box">
            <div v-if="!icpLog.length" class="log-empty">Activa interceptores y lanza una petición…</div>
            <div v-for="(l, i) in icpLog" :key="i" class="log-line" :class="'lg-' + l.kind">
              <span class="log-tag">{{ l.tag }}</span>{{ l.text }}
            </div>
          </div>
          <CodeBlock v-if="icpResult" language="json" :code="icpResult" />
        </div>
        <div>
          <CodeBlock language="javascript" code="const api = axios.create({ baseURL: 'https://jsonplaceholder.typicode.com' });

api.interceptors.request.use((config) => {
  config.headers.Authorization = 'Bearer abc123';
  config.headers['X-Request-Id'] = crypto.randomUUID();
  config.metadata = { inicio: performance.now() };
  return config;
});

api.interceptors.response.use(
  (response) => {
    const ms = Math.round(performance.now() - response.config.metadata.inicio);
    console.log(`${response.config.url} → ${response.status} en ${ms} ms`);
    return response.data;                // el consumidor recibe solo los datos
  },
  (error) => {
    const msg = error.response
      ? `El servidor respondió ${error.response.status}`
      : 'No se pudo contactar con el servidor';
    return Promise.reject(new Error(msg));
  }
);

const usuario = await api.get('/users/1');   // ya es data, no response" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Manejo de errores</h2>
      <p class="section-desc">Axios rechaza la promesa con un <code>AxiosError</code>. Para actuar correctamente hay que distinguir <strong>qué tipo de fallo</strong> ocurrió.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Los tres casos</h3>
          </div>
          <div class="error-table">
            <div v-for="e in errorKinds" :key="e.kind" class="error-row">
              <span :class="['error-kind', e.cls]">{{ e.kind }}</span>
              <span class="error-desc" v-html="e.desc"></span>
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="javascript" code="try {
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
}" />
        </div>
      </div><br><br>
      <div class="card info">
        <div class="card-header">
          <h3>Códigos de error habituales (error.code)</h3>
        </div>
        <div class="format-grid">
          <div v-for="c in errorCodes" :key="c.code" class="format-card">
            <div class="format-name">{{ c.code }}</div>
            <div class="format-desc">{{ c.desc }}</div>
          </div>
        </div>
      </div>
      <h3 class="subsection-title">Demo 4: Clasifica el error</h3>
      <div class="cards-grid">
        <div class="card demo-card">
          <div class="demo-row">
            <button v-for="s in errScenarios" :key="s.key" class="seg-btn" :disabled="errLoading" @click="demoError(s.key)">{{ s.label }}</button>
            <span v-if="errLoading" class="spinner"></span>
          </div>
          <div v-if="errResult" :class="['err-result', errResult.ok ? 'er-ok' : 'er-bad']">
            <div class="err-head">
              <span class="err-badge">{{ errResult.branch }}</span>
              <strong>{{ errResult.title }}</strong>
            </div>
            <div class="resp-row"><span class="resp-key">code</span><code class="resp-val">{{ errResult.code }}</code></div>
            <div class="resp-row"><span class="resp-key">message</span><code class="resp-val">{{ errResult.message }}</code></div>
            <div class="resp-row"><span class="resp-key">status</span><code class="resp-val">{{ errResult.status }}</code></div>
          </div>
          <div v-else class="log-empty">Elige un escenario para ver cómo se clasifica.</div>
        </div>
        <div>
          <CodeBlock language="javascript" code="// 200 OK        → no hay error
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
await api.get('/users/9999', { validateStatus: () => true });  // nunca lanza" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Cancelación, concurrencia y progreso</h2>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Cancelar con AbortController</h3>
          </div>
          <CodeBlock language="javascript" code="let controlador;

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

// CancelToken está obsoleto: usa AbortController" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>Peticiones en paralelo</h3>
          </div>
          <CodeBlock language="javascript" code="// axios.all() está obsoleto: usa Promise.all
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
);" />
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Progreso de subida y descarga</h3>
          </div>
          <CodeBlock language="javascript" code="await api.post('/archivos', formData, {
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
});" />
        </div>
        <div class="card info">
          <div class="card-header">
            <h3>Reintentos automáticos</h3>
          </div>
          <CodeBlock language="javascript" code="// Opción 1: paquete axios-retry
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
});" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Axios con TypeScript y Vue</h2>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Tipado de respuestas</h3>
          </div>
          <CodeBlock language="typescript" code="import axios, { AxiosError, type AxiosRequestConfig } from 'axios';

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
}" />
        </div>
        <div class="card recommended">
          <div class="card-header">
            <h3>Composable useAxios para Vue</h3>
          </div>
          <CodeBlock language="typescript" code="// composables/useAxios.ts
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
// const { data: usuarios, loading, error } = useAxios<Usuario[]>('/users');" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">El mismo código con Fetch y con Axios</h2>
      <div class="compare-grid">
        <div>
          <div class="compare-label cl-old">fetch</div>
          <CodeBlock language="javascript" code="async function crear(datos) {
  const res = await fetch('/api/usuarios', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(datos),
    signal: AbortSignal.timeout(5000)
  });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}" />
        </div>
        <div>
          <div class="compare-label cl-new">axios</div>
          <CodeBlock language="javascript" code="async function crear(datos) {
  const { data } = await api.post('/usuarios', datos);
  return data;
}

// El token, el timeout y los errores HTTP
// ya los gestionan la instancia 'api'
// y sus interceptores." />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title js">Buenas prácticas y alternativas</h2>
      <div class="cards-grid">
        <div class="card recommended">
          <div class="card-header">
            <h3>Checklist</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">Una instancia por API:</span> centraliza baseURL, timeout y cabeceras.</li>
            <li><span class="def-term">Siempre un timeout:</span> por defecto Axios espera indefinidamente.</li>
            <li><span class="def-term">Maneja los tres tipos de error:</span> response, request y otros.</li>
            <li><span class="def-term">Cancela peticiones obsoletas:</span> búsquedas, cambios de ruta, desmontaje de componentes.</li>
            <li><span class="def-term">Extrae los datos en la capa API:</span> devuelve data, no la respuesta completa.</li>
            <li><span class="def-term">Fija versiones y revisa dependencias:</span> es una librería muy extendida, mantenla actualizada.</li>
          </ul>
        </div>
        <div class="card warning">
          <div class="card-header">
            <h3>Seguridad</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">Tokens:</span> evita localStorage para credenciales sensibles (accesible por XSS); prefiere cookies HttpOnly + SameSite con withCredentials.</li>
            <li><span class="def-term">CSRF:</span> Axios lee XSRF-TOKEN y envía X-XSRF-TOKEN; configúralo con xsrfCookieName y xsrfHeaderName.</li>
            <li><span class="def-term">No registres secretos:</span> cuidado al imprimir error.config: contiene cabeceras con tokens.</li>
            <li><span class="def-term">Valida en el servidor:</span> los datos del cliente nunca son de fiar.</li>
          </ul>
        </div>
      </div><br><br>
      <div class="card info">
        <div class="card-header">
          <h3>Alternativas</h3>
        </div>
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Opción</th>
                <th>Qué es</th>
                <th>Cuándo elegirla</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="a in alternatives" :key="a.name">
                <td><code>{{ a.name }}</code></td>
                <td>{{ a.what }}</td>
                <td>{{ a.when }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <ReferenceSection :references="[
      { techId: 'js', moduleId: 'ajax', text: 'AJAX (XHR y Fetch)' },
      { techId: 'js', moduleId: 'asyncawait', text: 'Async / Await' },
      { techId: 'js', moduleId: 'promesas', text: 'Promesas' },
      { techId: 'nodejs', moduleId: 'cors', text: 'CORS' },
    ]" />
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import CodeBlock from '@/components/CodeBlock.vue'
import ReferenceSection from '@/components/ReferenceSection.vue'

const API = 'https://jsonplaceholder.typicode.com'

const cdnCode = `<!DOCTYPE html>
<html lang='es'>
<body>
  <button id='boton'>Get data users</button>
  <ul id='lista'></ul>

  <!-- Axios queda disponible como variable global: axios -->
  <script src='https://unpkg.com/axios/dist/axios.min.js'><` + `/script>
  <script src='app.js'><` + `/script>
</body>
</html>`

const responseProps = [
  { name: 'data', desc: 'Cuerpo de la respuesta, ya parseado (JSON → objeto).' },
  { name: 'status', desc: 'Código HTTP numérico (200, 201, 404...).' },
  { name: 'statusText', desc: 'Texto del estado (OK, Not Found...). Puede venir vacío en HTTP/2.' },
  { name: 'headers', desc: 'Cabeceras de respuesta (nombres en minúsculas).' },
  { name: 'config', desc: 'Configuración con la que se hizo la petición.' },
  { name: 'request', desc: 'La petición nativa (XMLHttpRequest en el navegador).' },
]

const aliases = [
  { name: 'axios.get', sig: 'get(url[, config])', use: 'Obtener recursos.' },
  { name: 'axios.delete', sig: 'delete(url[, config])', use: 'Eliminar un recurso.' },
  { name: 'axios.head', sig: 'head(url[, config])', use: 'Solo cabeceras, sin cuerpo.' },
  { name: 'axios.options', sig: 'options(url[, config])', use: 'Consultar los métodos permitidos.' },
  { name: 'axios.post', sig: 'post(url[, data[, config]])', use: 'Crear recursos o ejecutar acciones.' },
  { name: 'axios.put', sig: 'put(url[, data[, config]])', use: 'Reemplazar un recurso completo.' },
  { name: 'axios.patch', sig: 'patch(url[, data[, config]])', use: 'Modificar un recurso parcialmente.' },
  { name: 'axios.postForm', sig: 'postForm(url[, data[, config]])', use: 'POST como multipart/form-data.' },
  { name: 'axios.request', sig: 'request(config)', use: 'Forma general con todo en un objeto.' },
]

const configOptions = [
  { name: 'baseURL', desc: 'Prefijo que se antepone a las URL relativas.', def: 'undefined' },
  { name: 'params', desc: 'Objeto convertido en query string.', def: 'undefined' },
  { name: 'data', desc: 'Cuerpo de la petición (POST, PUT, PATCH).', def: 'undefined' },
  { name: 'headers', desc: 'Cabeceras personalizadas.', def: '{}' },
  { name: 'timeout', desc: 'Milisegundos antes de abortar. 0 = sin límite.', def: '0' },
  { name: 'responseType', desc: 'json, text, blob, arraybuffer, stream, document.', def: 'json' },
  { name: 'withCredentials', desc: 'Enviar cookies en peticiones entre orígenes.', def: 'false' },
  { name: 'validateStatus', desc: 'Función que decide si un status es éxito o error.', def: 'status >= 200 && < 300' },
  { name: 'signal', desc: 'AbortSignal para cancelar la petición.', def: 'undefined' },
  { name: 'auth', desc: 'Credenciales para autenticación HTTP Basic.', def: 'undefined' },
  { name: 'onUploadProgress / onDownloadProgress', desc: 'Callbacks de progreso.', def: 'undefined' },
  { name: 'transformRequest / transformResponse', desc: 'Funciones que transforman datos antes de enviar o al recibir.', def: 'JSON ↔ objeto' },
]

const errorKinds = [
  { kind: 'response', cls: 'ek-http', desc: 'El servidor <strong>respondió</strong> con un status fuera de 2xx. Existe <code>error.response</code> con <code>status</code> y <code>data</code>.' },
  { kind: 'request', cls: 'ek-net', desc: 'La petición se envió pero <strong>no hubo respuesta</strong>: red caída, timeout, CORS. Existe <code>error.request</code>, no <code>error.response</code>.' },
  { kind: 'otro', cls: 'ek-parse', desc: 'Error al <strong>preparar</strong> la petición (configuración inválida) o fallo de tu propio código.' },
]

const errorCodes = [
  { code: 'ERR_BAD_REQUEST', desc: 'Respuesta 4xx.' },
  { code: 'ERR_BAD_RESPONSE', desc: 'Respuesta 5xx.' },
  { code: 'ERR_NETWORK', desc: 'Fallo de red, DNS o CORS.' },
  { code: 'ECONNABORTED', desc: 'Se superó el timeout.' },
  { code: 'ERR_CANCELED', desc: 'Cancelada con AbortController.' },
]

const alternatives = [
  { name: 'fetch', what: 'API nativa del navegador y de Node.js.', when: 'Peticiones simples, sin dependencias.' },
  { name: 'ky', what: 'Envoltorio ligero sobre fetch con reintentos, hooks y JSON.', when: 'Quieres ergonomía tipo Axios con peso mínimo.' },
  { name: 'ofetch', what: 'fetch mejorado (usado por Nuxt): JSON, reintentos, interceptores.', when: 'Proyectos Nuxt/Nitro o universales.' },
  { name: 'got', what: 'Cliente HTTP potente solo para Node.js.', when: 'Backends con muchas opciones de red.' },
  { name: 'TanStack Query / SWR', what: 'Capa de caché y estado para datos remotos (sobre fetch o Axios).', when: 'Cachear, revalidar, paginar y evitar duplicados.' },
]

interface MiniConfig {
  baseURL?: string
  url?: string
  method?: string
  params?: Record<string, string | number>
  data?: unknown
  headers?: Record<string, string>
  timeout?: number
  metadata?: { inicio: number }
}

interface MiniResponse<T = unknown> {
  data: T
  status: number
  statusText: string
  headers: Record<string, string>
  config: MiniConfig
}

class MiniAxiosError extends Error {
  isAxiosError = true
  code?: string
  response?: MiniResponse
  request?: boolean
  config: MiniConfig

  constructor(message: string, config: MiniConfig, code?: string, response?: MiniResponse, request = false) {
    super(message)
    this.config = config
    this.code = code
    this.response = response
    this.request = request
  }
}

interface ResHandler {
  ok?: (r: MiniResponse) => unknown
  err?: (e: unknown) => unknown
}

function createMini(defaults: MiniConfig = {}) {
  const reqInterceptors: ((c: MiniConfig) => MiniConfig)[] = []
  const resInterceptors: ResHandler[] = []

  async function dispatch(cfg: MiniConfig): Promise<MiniResponse> {
    const qs = cfg.params
      ? '?' + new URLSearchParams(Object.entries(cfg.params).map(([k, v]) => [k, String(v)])).toString()
      : ''
    const url = (cfg.baseURL ?? '') + '/' + (cfg.url ?? '').replace(/^\//, '') + qs

    const controller = new AbortController()
    let timedOut = false
    const timer = cfg.timeout
      ? window.setTimeout(() => {
          timedOut = true
          controller.abort()
        }, cfg.timeout)
      : undefined

    const headers: Record<string, string> = { ...(cfg.headers ?? {}) }
    let body: string | undefined
    if (cfg.data !== undefined) {
      body = JSON.stringify(cfg.data)
      headers['Content-Type'] = 'application/json'
    }

    let res: Response
    try {
      res = await fetch(url, { method: cfg.method ?? 'GET', headers, body, signal: controller.signal })
    } catch {
      throw timedOut
        ? new MiniAxiosError(`timeout of ${cfg.timeout}ms exceeded`, cfg, 'ECONNABORTED', undefined, true)
        : new MiniAxiosError('Network Error', cfg, 'ERR_NETWORK', undefined, true)
    } finally {
      if (timer) window.clearTimeout(timer)
    }

    const resHeaders: Record<string, string> = {}
    res.headers.forEach((v, k) => (resHeaders[k] = v))
    const isJson = (resHeaders['content-type'] ?? '').includes('json')
    const data = isJson ? await res.json() : await res.text()
    const response: MiniResponse = { data, status: res.status, statusText: res.statusText, headers: resHeaders, config: cfg }

    if (!res.ok) {
      throw new MiniAxiosError(
        `Request failed with status code ${res.status}`,
        cfg,
        res.status >= 500 ? 'ERR_BAD_RESPONSE' : 'ERR_BAD_REQUEST',
        response,
      )
    }
    return response
  }

  async function request(config: MiniConfig): Promise<unknown> {
    let cfg: MiniConfig = { ...defaults, ...config, headers: { ...defaults.headers, ...config.headers } }
    for (const i of reqInterceptors) cfg = i(cfg)
    let promise: Promise<unknown> = dispatch(cfg)
    for (const h of resInterceptors) {
      promise = promise.then(
        h.ok ? (r) => h.ok!(r as MiniResponse) : undefined,
        h.err ? (e) => h.err!(e) : undefined,
      )
    }
    return promise
  }

  return {
    interceptors: {
      request: { use: (fn: (c: MiniConfig) => MiniConfig) => reqInterceptors.push(fn) },
      response: { use: (ok?: ResHandler['ok'], err?: ResHandler['err']) => resInterceptors.push({ ok, err }) },
    },
    request,
    get: (url: string, config: MiniConfig = {}) => request({ ...config, url, method: 'GET' }),
    post: (url: string, data?: unknown, config: MiniConfig = {}) => request({ ...config, url, data, method: 'POST' }),
  }
}

function asMini(e: unknown): MiniAxiosError {
  return e as MiniAxiosError
}

interface User { id: number; name: string; email: string }

const getLoading = ref(false)
const getUsers = ref<User[]>([])
const getInfo = ref<Record<string, string> | null>(null)
const getError = ref('')

async function demoGet() {
  getLoading.value = true
  getUsers.value = []
  getInfo.value = null
  getError.value = ''
  const mini = createMini({ baseURL: API })
  try {
    const response = (await mini.get('users', { params: { _limit: 3 } })) as MiniResponse<User[]>
    getUsers.value = response.data
    getInfo.value = {
      status: String(response.status),
      statusText: response.statusText || 'OK',
      'headers["content-type"]': response.headers['content-type'] ?? '—',
      'data.length': `${response.data.length} usuarios`,
      'config.url': response.config.url ?? '',
      'config.params': JSON.stringify(response.config.params),
    }
  } catch (e) {
    getError.value = 'Error: ' + (e as Error).message
  } finally {
    getLoading.value = false
  }
}

const postTitle = ref('Mi primer post con Axios')
const postBody = ref('Contenido enviado desde la demo de Axios.')
const postLoading = ref(false)
const postStatus = ref<number | null>(null)
const postStatusText = ref('')
const postResponse = ref('')

const postCode = computed(
  () =>
    `const { data, status } = await axios.post('${API}/posts', {\n  title: '${postTitle.value}',\n  body: '${postBody.value}',\n  userId: 1\n});\n\nconsole.log(status);   // ${postStatus.value ?? 201}\nconsole.log(data.id);  // id asignado por el servidor`,
)

async function demoPost() {
  postLoading.value = true
  postStatus.value = null
  postResponse.value = ''
  const mini = createMini({ baseURL: API })
  try {
    const r = (await mini.post('posts', { title: postTitle.value, body: postBody.value, userId: 1 })) as MiniResponse
    postStatus.value = r.status
    postStatusText.value = r.statusText || 'Created'
    postResponse.value = JSON.stringify(r.data, null, 2)
  } catch (e) {
    const err = asMini(e)
    postStatus.value = err.response?.status ?? 0
    postStatusText.value = err.message
    postResponse.value = JSON.stringify({ code: err.code, message: err.message }, null, 2)
  } finally {
    postLoading.value = false
  }
}

interface IcpLog { tag: string; text: string; kind: 'req' | 'res' | 'err' | 'info' }

const icp = reactive({ req: true, res: true, err: false })
const icpLoading = ref(false)
const icpLog = ref<IcpLog[]>([])
const icpResult = ref('')

async function demoInterceptors(ruta: string) {
  icpLoading.value = true
  icpLog.value = []
  icpResult.value = ''
  const push = (tag: string, text: string, kind: IcpLog['kind']) => icpLog.value.push({ tag, text, kind })

  const api = createMini({ baseURL: API })

  if (icp.req) {
    api.interceptors.request.use((config) => {
      config.headers = { ...config.headers, Authorization: 'Bearer abc123', 'X-Request-Id': Math.random().toString(36).slice(2, 8) }
      config.metadata = { inicio: performance.now() }
      push('request', `Cabeceras añadidas: Authorization, X-Request-Id=${config.headers['X-Request-Id']}`, 'req')
      return config
    })
  }

  if (icp.res) {
    api.interceptors.response.use((r) => {
      const response = r as MiniResponse
      const ms = response.config.metadata ? Math.round(performance.now() - response.config.metadata.inicio) : '?'
      push('response', `${response.config.url} → ${response.status} en ${ms} ms`, 'res')
      return response.data
    })
  }

  if (icp.err) {
    api.interceptors.response.use(undefined, (e) => {
      const err = asMini(e)
      const msg = err.response ? `El servidor respondió ${err.response.status}` : 'No se pudo contactar con el servidor'
      push('error', `Convertido a: «${msg}»`, 'err')
      return Promise.reject(new Error(msg))
    })
  }

  push('info', `GET /${ruta} (interceptores activos: ${[icp.req && 'request', icp.res && 'response', icp.err && 'error'].filter(Boolean).join(', ') || 'ninguno'})`, 'info')

  try {
    const result = await api.get(ruta)
    icpResult.value = JSON.stringify(result, null, 2).slice(0, 700)
    push('then', icp.res ? 'Recibido: solo los datos (response.data)' : 'Recibido: el objeto response completo', 'info')
    if (!icp.res) {
      const r = result as MiniResponse
      icpResult.value = JSON.stringify({ status: r.status, statusText: r.statusText, data: r.data }, null, 2).slice(0, 700)
    }
  } catch (e) {
    push('catch', (e as Error).message, 'err')
  } finally {
    icpLoading.value = false
  }
}

interface ErrResult { ok: boolean; branch: string; title: string; code: string; message: string; status: string }

const errScenarios = [
  { key: 'ok', label: '200 OK' },
  { key: '404', label: '404 Not Found' },
  { key: 'timeout', label: 'Timeout (1 ms)' },
  { key: 'network', label: 'Sin red / DNS' },
]
const errLoading = ref(false)
const errResult = ref<ErrResult | null>(null)

async function demoError(key: string) {
  errLoading.value = true
  errResult.value = null
  const api = createMini({ baseURL: API })
  try {
    if (key === 'ok') await api.get('users/1')
    else if (key === '404') await api.get('users/9999')
    else if (key === 'timeout') await api.get('users', { timeout: 1 })
    else await createMini({ baseURL: 'https://dominio-inexistente.invalid' }).get('users')

    errResult.value = { ok: true, branch: 'sin error', title: 'La promesa se cumplió', code: '—', message: 'OK', status: '200' }
  } catch (e) {
    const err = asMini(e)
    if (err.response) {
      errResult.value = {
        ok: false,
        branch: 'error.response',
        title: 'El servidor respondió con un error',
        code: err.code ?? '—',
        message: err.message,
        status: String(err.response.status),
      }
    } else if (err.request) {
      errResult.value = {
        ok: false,
        branch: 'error.request',
        title: 'Se envió, pero no hubo respuesta',
        code: err.code ?? '—',
        message: err.message,
        status: '—',
      }
    } else {
      errResult.value = {
        ok: false,
        branch: 'otro',
        title: 'Error al preparar la petición',
        code: '—',
        message: err.message,
        status: '—',
      }
    }
  } finally {
    errLoading.value = false
  }
}
</script>
<style scoped>
.subsection-title {
  margin: 1.8rem 0 0.9rem;
  font-size: 1.05rem;
  color: var(--text-primary);
}

.inner-grid { margin-top: 0.5rem; }

.flow { display: flex; flex-direction: column; gap: 0.3rem; }

.flow-step {
  padding: 0.55rem 0.8rem;
  border-radius: 8px;
  border: 1px solid;
  font-size: 0.83rem;
  color: var(--text-primary);
  text-align: center;
}

.fs-1 { background: rgba(99,102,241,0.07); border-color: rgba(99,102,241,0.3); }
.fs-2 { background: rgba(251,191,36,0.07); border-color: rgba(251,191,36,0.3); }
.fs-3 { background: rgba(249,115,22,0.07); border-color: rgba(249,115,22,0.3); }
.fs-4 { background: rgba(52,211,153,0.07); border-color: rgba(52,211,153,0.3); }

.flow-arrow { text-align: center; color: var(--text-secondary); line-height: 1; }

.compare-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

.compare-label {
  display: inline-block;
  margin-bottom: 0.5rem;
  padding: 0.2rem 0.7rem;
  border-radius: 6px;
  font-family: monospace;
  font-size: 0.8rem;
  font-weight: 700;
}

.cl-old { background: rgba(248,113,113,0.15); color: #f87171; }
.cl-new { background: rgba(52,211,153,0.15); color: #34d399; }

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

.resp-box {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.7rem 0.9rem;
  border-radius: 8px;
  background: rgba(0,0,0,0.3);
  border: 1px solid rgba(255,255,255,0.08);
  font-size: 0.8rem;
}

.resp-row { display: flex; gap: 0.8rem; align-items: baseline; }
.resp-key { min-width: 9.5rem; color: var(--text-secondary); font-family: monospace; font-size: 0.78rem; }
.resp-val { color: #fbbf24; word-break: break-all; }

.user-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; }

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

.check-row {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.83rem;
  color: var(--text-secondary);
  line-height: 1.5;
  cursor: pointer;
}

.check-row input { margin-top: 0.25rem; accent-color: #fbbf24; }

.log-box {
  background: rgba(0,0,0,0.3);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  padding: 0.7rem 0.9rem;
  font-family: monospace;
  font-size: 0.78rem;
  min-height: 6rem;
}

.log-empty { color: var(--text-secondary); opacity: 0.7; font-size: 0.85rem; }
.log-line { line-height: 1.8; color: var(--text-secondary); word-break: break-word; }
.log-tag { display: inline-block; min-width: 4.8rem; font-weight: 700; }

.lg-req .log-tag { color: #fbbf24; }
.lg-res .log-tag { color: #34d399; }
.lg-err .log-tag { color: #f87171; }
.lg-info .log-tag { color: #93c5fd; }

.error-table { display: flex; flex-direction: column; gap: 0.7rem; }
.error-row { display: flex; gap: 0.7rem; align-items: flex-start; font-size: 0.82rem; color: var(--text-secondary); line-height: 1.5; }

.error-kind {
  flex-shrink: 0;
  min-width: 4.8rem;
  text-align: center;
  padding: 0.15rem 0.5rem;
  border-radius: 5px;
  font-family: monospace;
  font-size: 0.75rem;
  font-weight: 700;
}

.ek-http { background: rgba(251,191,36,0.18); color: #fbbf24; }
.ek-net { background: rgba(248,113,113,0.18); color: #f87171; }
.ek-parse { background: rgba(168,85,247,0.18); color: #c084fc; }

.format-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 0.8rem;
}

.format-card {
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-left: 3px solid #fbbf24;
}

.format-name { font-family: monospace; font-weight: 700; color: #fbbf24; font-size: 0.82rem; margin-bottom: 0.25rem; }
.format-desc { font-size: 0.8rem; color: var(--text-secondary); }

.err-result {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  border: 1px solid;
}

.er-ok { background: rgba(52,211,153,0.07); border-color: rgba(52,211,153,0.3); }
.er-bad { background: rgba(248,113,113,0.07); border-color: rgba(248,113,113,0.3); }

.err-head { display: flex; align-items: center; gap: 0.7rem; margin-bottom: 0.3rem; color: var(--text-primary); font-size: 0.9rem; }

.err-badge {
  padding: 0.15rem 0.6rem;
  border-radius: 5px;
  background: rgba(251,191,36,0.18);
  color: #fbbf24;
  font-family: monospace;
  font-size: 0.75rem;
  font-weight: 700;
}
</style>
