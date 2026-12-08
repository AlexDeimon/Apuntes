import{C as t}from"./CodeBlock-D9hAd26e.js";import{R as r}from"./ReferenceSection-BSFPRDcs.js";import{d as i,c as d,a as n,b as a,e as o,f as s,o as c,_ as l}from"./index-DEWsVduY.js";const p={class:"module-content"},u={class:"topic-section"},v={class:"cards-grid"},b={class:"card info"},g={class:"card recommended"},m={class:"topic-section"},h={class:"cards-grid"},f={class:"card recommended"},C={class:"card info"},O={class:"card info"},S={class:"topic-section"},A={class:"cards-grid"},w={class:"card info"},P={class:"card info"},R={class:"card warning"},q={class:"topic-section"},T={class:"cards-grid"},y={class:"card warning"},E={class:"card warning"},x={class:"cards-grid"},N={class:"card warning"},H={class:"topic-section"},k={class:"topic-section"},I={class:"cards-grid"},j={class:"card info"},L={class:"card recommended"},M={class:"topic-section"},D={class:"card recommended"},z=i({__name:"CORSNode",setup(U){return(V,e)=>(c(),d("div",p,[e[43]||(e[43]=n('<div class="header-section" data-v-11eacb86><h1 class="main-title node" data-v-11eacb86>CORS</h1><p class="subtitle" data-v-11eacb86>Cross-Origin Resource Sharing — el mecanismo HTTP que controla qué orígenes pueden acceder a los recursos de tu servidor.</p></div><section class="topic-section" data-v-11eacb86><h2 class="section-title node" data-v-11eacb86>¿Qué es CORS?</h2><p class="section-desc" data-v-11eacb86><strong data-v-11eacb86>CORS (Cross-Origin Resource Sharing)</strong> es un mecanismo basado en cabeceras HTTP que permite a un servidor indicar qué orígenes distintos al suyo tienen permiso para acceder a sus recursos. Es implementado por los navegadores como extensión de la política de <strong data-v-11eacb86>Same-Origin Policy (SOP)</strong>.</p><div class="card info" data-v-11eacb86><div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>El Problema: Same-Origin Policy</h3></div><p data-v-11eacb86>Los navegadores aplican la <strong data-v-11eacb86>Política del Mismo Origen</strong> por seguridad: un script cargado desde <code data-v-11eacb86>https://app.com</code> no puede por defecto leer respuestas de <code data-v-11eacb86>https://api.com</code>. Dos URLs tienen el mismo origen si comparten el mismo <strong data-v-11eacb86>protocolo</strong>, <strong data-v-11eacb86>dominio</strong> y <strong data-v-11eacb86>puerto</strong>.</p><table class="origin-table" data-v-11eacb86><thead data-v-11eacb86><tr class="origin-row header-row" data-v-11eacb86><th data-v-11eacb86>URL de Origen</th><th data-v-11eacb86>URL Comparada</th><th data-v-11eacb86>¿Mismo Origen?</th></tr></thead><tbody data-v-11eacb86><tr class="origin-row" data-v-11eacb86><td data-v-11eacb86><code data-v-11eacb86>https://app.com/page</code></td><td data-v-11eacb86><code data-v-11eacb86>https://app.com/api</code></td><td class="tag-yes" data-v-11eacb86>✓ Sí</td></tr><tr class="origin-row" data-v-11eacb86><td data-v-11eacb86><code data-v-11eacb86>https://app.com</code></td><td data-v-11eacb86><code data-v-11eacb86>http://app.com</code></td><td class="tag-no" data-v-11eacb86>✗ No (protocolo)</td></tr><tr class="origin-row" data-v-11eacb86><td data-v-11eacb86><code data-v-11eacb86>https://app.com</code></td><td data-v-11eacb86><code data-v-11eacb86>https://api.com</code></td><td class="tag-no" data-v-11eacb86>✗ No (dominio)</td></tr><tr class="origin-row" data-v-11eacb86><td data-v-11eacb86><code data-v-11eacb86>https://app.com</code></td><td data-v-11eacb86><code data-v-11eacb86>https://app.com:3000</code></td><td class="tag-no" data-v-11eacb86>✗ No (puerto)</td></tr></tbody></table></div><br data-v-11eacb86><br data-v-11eacb86><div class="card recommended" data-v-11eacb86><div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>La Solución: Cabeceras CORS</h3></div><p data-v-11eacb86>Cuando se realiza una petición cross-origin, el navegador añade automáticamente la cabecera <code data-v-11eacb86>Origin</code> a la solicitud. El servidor puede entonces responder con cabeceras CORS que indican si permite ese origen. Si el servidor no responde con las cabeceras correctas, el navegador bloquea la respuesta.</p><div class="flow-diagram" data-v-11eacb86><div class="flow-row nodes-row" data-v-11eacb86><div class="flow-node client-node" data-v-11eacb86><div class="flow-icon" data-v-11eacb86>🌐</div><div class="flow-node-text" data-v-11eacb86><strong data-v-11eacb86>Navegador</strong><small data-v-11eacb86>app.com</small></div></div><div class="flow-connector" data-v-11eacb86><div class="connector-label top-label" data-v-11eacb86>1. <code data-v-11eacb86>Origin: app.com</code></div><div class="connector-line" data-v-11eacb86><div class="connector-track" data-v-11eacb86></div><div class="arrow-head right-arrow" data-v-11eacb86>▶</div></div></div><div class="flow-node server-node" data-v-11eacb86><div class="flow-icon" data-v-11eacb86>🖥️</div><div class="flow-node-text" data-v-11eacb86><strong data-v-11eacb86>Servidor</strong><small data-v-11eacb86>api.com</small></div></div><div class="flow-connector" data-v-11eacb86><div class="connector-label bottom-label" data-v-11eacb86>2. <code data-v-11eacb86>Access-Control-Allow-Origin</code></div><div class="connector-line return-line" data-v-11eacb86><div class="arrow-head left-arrow" data-v-11eacb86>◀</div><div class="connector-track" data-v-11eacb86></div></div></div><div class="flow-node check-node" data-v-11eacb86><div class="flow-icon" data-v-11eacb86>🔒</div><div class="flow-node-text" data-v-11eacb86><strong data-v-11eacb86>Navegador</strong><small data-v-11eacb86>Verifica CORS</small></div></div></div></div><p data-v-11eacb86>CORS es aplicado solo por los <strong data-v-11eacb86>navegadores</strong>. Las peticiones desde servidores (curl, Postman, fetch en Node.js) no tienen estas restricciones.</p><p data-v-11eacb86><strong data-v-11eacb86>CORS no es un mecanismo de seguridad del servidor ni autentica a nadie.</strong> Solo le indica al navegador si el JavaScript de otro origen puede <em data-v-11eacb86>leer</em> la respuesta. Cualquier cliente que no sea un navegador puede llamar a tu API igualmente, así que la autenticación, la autorización y la validación siguen siendo obligatorias.</p></div></section><hr class="divider" data-v-11eacb86>',3)),a("section",u,[e[5]||(e[5]=a("h2",{class:"section-title node"},"Peticiones Simples vs. Preflight",-1)),e[6]||(e[6]=a("p",{class:"section-desc"},[s("No todas las peticiones cross-origin se tratan igual. Dependiendo del método HTTP y las cabeceras utilizadas, el navegador puede enviar primero una petición "),a("strong",null,"preflight"),s(" para verificar que el servidor permite la operación.")],-1)),a("div",v,[a("div",b,[e[0]||(e[0]=n('<div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>Peticiones Simples (Simple Requests)</h3></div><p data-v-11eacb86>Una petición se considera &quot;simple&quot; y no requiere preflight si cumple <strong data-v-11eacb86>todas</strong> estas condiciones:</p><ul class="def-list" data-v-11eacb86><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Métodos permitidos:</span> GET, POST, HEAD.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Cabeceras permitidas:</span> Solo Accept, Accept-Language, Content-Language, Content-Type (con valor MIME simple).</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Content-Type simple:</span> application/x-www-form-urlencoded, multipart/form-data, text/plain.</li></ul>',3)),o(t,{language:"javascript",code:`// Petición simple — NO genera preflight
fetch('https://api.example.com/datos', {
  method: 'GET',
  headers: { 'Accept': 'application/json' }
});`})]),a("div",g,[e[1]||(e[1]=n('<div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>Peticiones Preflight</h3></div><p data-v-11eacb86>Cuando la petición no es &quot;simple&quot; (usa <code data-v-11eacb86>PUT</code>, <code data-v-11eacb86>DELETE</code>, <code data-v-11eacb86>PATCH</code>, la cabecera <code data-v-11eacb86>Authorization</code>, <code data-v-11eacb86>Content-Type: application/json</code>, etc.), el navegador envía primero una petición <strong data-v-11eacb86>OPTIONS</strong> al servidor para pedir permiso.</p><p data-v-11eacb86><strong data-v-11eacb86>1. El navegador envía el preflight automáticamente:</strong></p>',3)),o(t,{language:"http",code:`OPTIONS /api/usuarios HTTP/1.1
Host: api.com
Origin: https://app.com
Access-Control-Request-Method: PUT
Access-Control-Request-Headers: content-type, authorization`}),e[2]||(e[2]=a("p",null,[a("strong",null,"2. El servidor responde con los permisos (el código debe ser 2xx):")],-1)),o(t,{language:"http",code:`HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.com
Access-Control-Allow-Methods: PUT, POST, GET, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Max-Age: 7200
Vary: Origin`}),e[3]||(e[3]=a("p",null,[a("strong",null,"3."),s(" Solo si la respuesta del preflight es correcta, el navegador envía la petición real ("),a("code",null,"PUT /api/usuarios"),s(").")],-1)),e[4]||(e[4]=a("p",null,[a("code",null,"Access-Control-Max-Age"),s(" es un "),a("em",null,"máximo solicitado"),s(", no una garantía: Chromium (Chrome, Edge) limita la caché del preflight a "),a("strong",null,"2 horas (7200 s)"),s(" aunque indiques un valor mayor, y Firefox admite hasta 24 horas. Por eso los ejemplos usan 7200.")],-1))])])]),e[44]||(e[44]=n('<hr class="divider" data-v-11eacb86><section class="topic-section" data-v-11eacb86><h2 class="section-title node" data-v-11eacb86>Cabeceras CORS Principales</h2><p class="section-desc" data-v-11eacb86>CORS se configura completamente a través de cabeceras HTTP. El servidor las incluye en sus respuestas para indicar qué está permitido.</p><div class="cards-grid" data-v-11eacb86><div class="card info" data-v-11eacb86><div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>Cabeceras de Respuesta (Servidor → Navegador)</h3></div><ul class="def-list" data-v-11eacb86><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Access-Control-Allow-Origin:</span> El origen permitido. Puede ser <strong data-v-11eacb86>un único origen</strong> (https://app.com) o * para cualquier origen (no funciona con credenciales). <strong data-v-11eacb86>No se puede enviar una lista</strong> de orígenes separados por comas ni comodines de subdominio como https://*.example.com: para permitir varios, el servidor compara el Origin recibido con una lista blanca y devuelve solo el que coincide.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Access-Control-Allow-Methods:</span> Lista de métodos HTTP permitidos (GET, POST, PUT, DELETE).</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Access-Control-Allow-Headers:</span> Cabeceras que el cliente puede enviar (Content-Type, Authorization). Admite *, pero ese comodín <strong data-v-11eacb86>no cubre Authorization</strong>, que debe nombrarse explícitamente.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Access-Control-Allow-Credentials:</span> Si es true, el navegador incluirá cookies y cabeceras de autenticación. Requiere que Access-Control-Allow-Origin sea un origen específico, no *.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Access-Control-Expose-Headers:</span> Cabeceras de respuesta que JavaScript puede leer (por defecto solo se exponen unas pocas).</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Access-Control-Max-Age:</span> Segundos que el navegador puede cachear la respuesta preflight (evita peticiones OPTIONS repetidas). Chromium lo limita a 7200 s (2 h).</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Vary: Origin:</span> No es una cabecera CORS, pero es <strong data-v-11eacb86>obligatoria cuando el valor de Access-Control-Allow-Origin cambia según el origen</strong>. Sin ella, una caché o CDN puede guardar la respuesta de un origen y servirla a otro, provocando errores CORS intermitentes.</li></ul></div><div class="card recommended" data-v-11eacb86><div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>Cabeceras de Petición (Navegador → Servidor)</h3></div><ul class="def-list" data-v-11eacb86><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Origin:</span> El origen desde donde se hace la petición. El navegador lo añade automáticamente.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Access-Control-Request-Method:</span> En peticiones preflight, indica qué método HTTP se usará en la petición real.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Access-Control-Request-Headers:</span> En peticiones preflight, lista las cabeceras que se enviarán en la petición real.</li></ul></div></div></section><hr class="divider" data-v-11eacb86>',3)),a("section",m,[e[12]||(e[12]=a("h2",{class:"section-title node"},"CORS en Express.js",-1)),e[13]||(e[13]=a("p",{class:"section-desc"},[s("Hay dos formas de implementar CORS en Express: manualmente con middleware propio o usando el paquete "),a("code",null,"cors"),s(", que es la opción recomendada para la mayoría de los proyectos.")],-1)),a("div",h,[a("div",f,[e[7]||(e[7]=a("div",{class:"card-header"},[a("h3",null,[s("Con el Paquete "),a("code",null,"cors")]),a("span",{class:"badge success"},"Recomendado")],-1)),o(t,{language:"bash",code:`npm install cors
npm install @types/cors -D  # Si usas TypeScript`}),o(t,{language:"typescript",code:`import express from "express";
import cors from "cors";

const app = express();

// ─── Opción 1: Permitir TODOS los orígenes (solo para desarrollo) ───
app.use(cors());

// ─── Opción 2: Configuración específica para producción ─────────────
const corsOptions: cors.CorsOptions = {
  origin: ["https://mi-app.com", "https://admin.mi-app.com"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,       // Habilita cookies y auth headers
  maxAge: 7200,            // Cachear preflight hasta 2 h (tope de Chromium)
};

app.use(cors(corsOptions));

// ─── Opción 3: Origen dinámico desde variable de entorno ────────────
// El paquete cors añade Vary: Origin automáticamente cuando el origen es dinámico
app.use(cors({
  origin: (origin, callback) => {
    const allowed = process.env.ALLOWED_ORIGINS?.split(",") ?? [];
    if (!origin || allowed.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Origen no permitido por CORS"));
    }
  },
  credentials: true,
}));`})]),a("div",C,[e[8]||(e[8]=a("div",{class:"card-header"},[a("h3",null,"CORS Manual sin Paquete Externo"),a("span",{class:"badge info"},"Opcional")],-1)),e[9]||(e[9]=a("p",null,[s("Si prefieres no depender del paquete "),a("code",null,"cors"),s(", puedes implementarlo directamente con un middleware:")],-1)),o(t,{language:"typescript",code:`import express, { Request, Response, NextFunction } from "express";

const app = express();

// Middleware CORS personalizado
app.use((req: Request, res: Response, next: NextFunction) => {
  const allowedOrigins = ["https://mi-app.com", "http://localhost:5173"];
  const origin = req.headers.origin;

  // El origen devuelto depende de la petición: avisar a cachés y CDNs
  res.setHeader("Vary", "Origin");

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Max-Age", "7200");

  // Responder a peticiones preflight inmediatamente
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.get("/api/datos", (req, res) => {
  res.json({ mensaje: "¡Petición cross-origin exitosa!" });
});`})])]),e[14]||(e[14]=a("br",null,null,-1)),e[15]||(e[15]=a("br",null,null,-1)),a("div",O,[e[10]||(e[10]=a("div",{class:"card-header"},[a("h3",null,"CORS por Ruta Específica"),a("span",{class:"badge info"},"Opcional")],-1)),e[11]||(e[11]=a("p",null,"Puedes aplicar CORS solo a rutas específicas en lugar de globalmente:",-1)),o(t,{language:"typescript",code:`import cors from "cors";

const corsPublico = cors({ origin: "*" });
const corsRestringido = cors({ origin: "https://admin.mi-app.com", credentials: true });

// Ruta pública — cualquier origen puede acceder
app.get("/api/publico", corsPublico, (req, res) => {
  res.json({ datos: "Información pública" });
});

// Ruta de admin — solo el panel de administración
app.get("/api/admin", corsRestringido, (req, res) => {
  res.json({ datos: "Información de administración" });
});

// En rutas con preflight, también debes habilitar OPTIONS
app.options("/api/admin", corsRestringido);`})])]),e[45]||(e[45]=a("hr",{class:"divider"},null,-1)),a("section",S,[e[19]||(e[19]=a("h2",{class:"section-title node"},"Credenciales: Cookies y Autenticación",-1)),e[20]||(e[20]=a("p",{class:"section-desc"},[s("Por defecto, las peticiones cross-origin "),a("strong",null,"no incluyen cookies, cabeceras de autenticación ni certificados TLS"),s(". Para habilitar esto, se necesita configuración tanto en el servidor como en el cliente.")],-1)),a("div",A,[a("div",w,[e[16]||(e[16]=a("div",{class:"card-header"},[a("h3",null,"Configuración en el Servidor")],-1)),o(t,{language:"typescript",code:`// IMPORTANTE: Con credentials: true, NO puedes usar origin: "*"
// Debes especificar orígenes concretos

app.use(cors({
  origin: "https://mi-app.com",   // Origen exacto, no wildcard
  credentials: true,               // Habilita cookies y auth headers
}));

// También puedes exponer cabeceras de respuesta personalizadas
app.use(cors({
  origin: "https://mi-app.com",
  credentials: true,
  exposedHeaders: ["X-Custom-Header", "X-Request-Id"],
}));`})]),a("div",P,[e[17]||(e[17]=a("div",{class:"card-header"},[a("h3",null,"Configuración en el Cliente (Fetch / Axios)")],-1)),o(t,{language:"typescript",code:`// Con Fetch API
const response = await fetch("https://api.mi-app.com/perfil", {
  method: "GET",
  credentials: "include",   // "omit" | "same-origin" | "include"
  headers: {
    "Authorization": "Bearer " + token,
    "Content-Type": "application/json",
  },
});

// Con Axios
import axios from "axios";

const api = axios.create({
  baseURL: "https://api.mi-app.com",
  withCredentials: true,  // Equivalente a credentials: "include"
});

const { data } = await api.get("/perfil");

// Error común sin credentials
// Si el servidor usa Access-Control-Allow-Credentials: true
// pero el cliente no envía credentials: "include",
// las cookies NO se enviarán aunque el navegador las tenga.`})])]),e[21]||(e[21]=a("br",null,null,-1)),e[22]||(e[22]=a("br",null,null,-1)),a("div",R,[e[18]||(e[18]=n('<div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>Cookies cross-site: <code data-v-11eacb86>SameSite</code> también cuenta</h3><span class="badge danger" data-v-11eacb86>Trampa común</span></div><p data-v-11eacb86><code data-v-11eacb86>credentials: true</code> en CORS <strong data-v-11eacb86>no es suficiente</strong> para que viaje una cookie entre sitios distintos (por ejemplo <code data-v-11eacb86>app.com</code> → <code data-v-11eacb86>api.com</code>). La propia cookie debe haberse emitido con <code data-v-11eacb86>SameSite=None; Secure</code> (y por tanto sobre HTTPS). Con <code data-v-11eacb86>SameSite=Lax</code> o <code data-v-11eacb86>Strict</code> (el valor por defecto actual de los navegadores), el navegador no la enviará aunque CORS esté bien configurado.</p>',2)),o(t,{language:"typescript",code:`// Cookie de sesión que debe viajar entre dominios distintos
res.cookie("sesion", token, {
  httpOnly: true,
  secure: true,        // Obligatorio con SameSite=None (solo HTTPS)
  sameSite: "none",    // Permite envío cross-site
  maxAge: 1000 * 60 * 60,
});

// Si frontend y API comparten el mismo sitio (p. ej. app.mi-app.com y
// api.mi-app.com), SameSite=Lax suele bastar y es más seguro.`})])]),e[46]||(e[46]=a("hr",{class:"divider"},null,-1)),a("section",q,[e[30]||(e[30]=a("h2",{class:"section-title node"},"Errores Comunes y Soluciones",-1)),e[31]||(e[31]=a("p",{class:"section-desc"},"Estos son los errores CORS más frecuentes que encontrarás en el desarrollo y cómo solucionarlos.",-1)),a("div",T,[a("div",y,[e[23]||(e[23]=n('<div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>Error: Missing Allow-Origin Header</h3></div><div class="error-box" data-v-11eacb86><code data-v-11eacb86>Access to fetch at &#39;https://api.com&#39; from origin &#39;https://app.com&#39; has been blocked by CORS policy: No &#39;Access-Control-Allow-Origin&#39; header is present on the requested resource.</code></div><p data-v-11eacb86><strong data-v-11eacb86>Causa:</strong> El servidor no está enviando la cabecera <code data-v-11eacb86>Access-Control-Allow-Origin</code>.</p><p data-v-11eacb86><strong data-v-11eacb86>Solución:</strong> Configurar CORS en el servidor (ver sección anterior). Verifica que el middleware esté antes de la definición de rutas.</p><p data-v-11eacb86>Este mismo mensaje aparece cuando la causa real <strong data-v-11eacb86>no es CORS</strong>: ver la tarjeta &quot;Error CORS que en realidad es otro error&quot; más abajo.</p>',5)),o(t,{language:"typescript",code:`// Orden incorrecto — el middleware no se aplica a las rutas
app.get("/api/datos", handler);
app.use(cors());             // Demasiado tarde

// Orden correcto — middleware primero
app.use(cors());
app.get("/api/datos", handler);`})]),a("div",E,[e[24]||(e[24]=a("div",{class:"card-header"},[a("h3",null,"Error: Wildcard con Credentials")],-1)),e[25]||(e[25]=a("div",{class:"error-box"},[a("code",null,"The value of the 'Access-Control-Allow-Origin' header in the response must not be the wildcard '*' when the request's credentials mode is 'include'.")],-1)),e[26]||(e[26]=a("p",null,[a("strong",null,"Causa:"),s(" Estás usando "),a("code",null,'origin: "*"'),s(" junto con "),a("code",null,"credentials: true"),s(".")],-1)),o(t,{language:"typescript",code:`// Inválido: wildcard + credentials
app.use(cors({ origin: "*", credentials: true }));

// Correcto: origen específico + credentials
app.use(cors({
  origin: "https://mi-app.com",
  credentials: true,
}));

// O dinámicamente desde una lista blanca
app.use(cors({
  origin: (origin, callback) => {
    const lista = ["https://app.com", "http://localhost:5173"];
    if (!origin || lista.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("No permitido"));
    }
  },
  credentials: true,
}));`})])]),e[32]||(e[32]=a("br",null,null,-1)),e[33]||(e[33]=a("br",null,null,-1)),a("div",x,[a("div",N,[e[27]||(e[27]=n('<div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>Error: Preflight Response No Exitosa</h3></div><div class="error-box" data-v-11eacb86><code data-v-11eacb86>Response to preflight request doesn&#39;t pass access control check: It does not have HTTP ok status.</code></div><p data-v-11eacb86><strong data-v-11eacb86>Causa:</strong> El preflight (<code data-v-11eacb86>OPTIONS</code>) no recibió una respuesta 2xx con las cabeceras CORS. Ocurre cuando el middleware <code data-v-11eacb86>cors</code> no se ejecuta para esa petición (se registró después de las rutas, solo en rutas concretas sin su <code data-v-11eacb86>OPTIONS</code>) o cuando otro middleware (autenticación, rate limit) responde 401/403/404 al <code data-v-11eacb86>OPTIONS</code> antes de llegar a CORS.</p>',3)),o(t,{language:"typescript",code:`// Solución recomendada: middleware global ANTES de las rutas y de la autenticación.
// El paquete cors ya responde a los preflight (204) por sí mismo,
// por lo que NO hace falta registrar app.options() adicionales.
app.use(cors(corsOptions));
app.use(autenticacion);          // después de cors: el OPTIONS no exige token
app.put("/api/usuario", handler);

// Alternativa: CORS solo en rutas concretas. Entonces sí hay que
// registrar el OPTIONS de cada ruta, antes que el resto de handlers.
app.options("/api/usuario", cors(corsOptions));
app.put("/api/usuario", cors(corsOptions), handler);`}),e[28]||(e[28]=n("<p data-v-11eacb86><strong data-v-11eacb86>Cuidado con Express 5:</strong> el comodín <code data-v-11eacb86>*</code> debe llevar nombre. El patrón antiguo <code data-v-11eacb86>app.options(&quot;*&quot;, cors())</code> <strong data-v-11eacb86>lanza un error al arrancar</strong> (<code data-v-11eacb86>Missing parameter name</code>). En Express 5 se escribe <code data-v-11eacb86>app.options(&quot;/*splat&quot;, cors(corsOptions))</code>, aunque con <code data-v-11eacb86>app.use(cors())</code> global ya no es necesario.</p>",1))]),e[29]||(e[29]=n('<div class="card warning" data-v-11eacb86><div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>Error CORS que en realidad es otro error</h3><span class="badge danger" data-v-11eacb86>Diagnóstico</span></div><p data-v-11eacb86>El navegador muestra un error CORS cuando la respuesta no trae las cabeceras, <strong data-v-11eacb86>aunque el problema real sea otro</strong>. Las respuestas de error del servidor suelen no pasar por el middleware CORS, así que enmascaran la causa verdadera:</p><ul class="def-list" data-v-11eacb86><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Error 5xx en el servidor:</span> la excepción cortó la petición antes del middleware CORS. Revisa los logs del servidor.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>URL o puerto incorrectos:</span> un 404 de otro servicio, o ninguno escuchando, se reporta como CORS.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Redirecciones:</span> un 301/302 en una petición con preflight hace fallar la solicitud (los preflight no pueden seguir redirecciones).</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Mezcla http/https:</span> llamar a http:// desde una página https:// bloquea la petición como contenido mixto.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Proxy o balanceador:</span> una puerta de enlace que devuelve 502/504 con su propia página de error, sin cabeceras CORS.</li></ul><p data-v-11eacb86>Para distinguirlos, abre la pestaña <strong data-v-11eacb86>Network</strong> de las herramientas de desarrollo y revisa el <strong data-v-11eacb86>código de estado real</strong> de la petición y su respuesta, no solo el mensaje de la consola.</p></div>',1))])]),e[47]||(e[47]=a("hr",{class:"divider"},null,-1)),a("section",H,[e[34]||(e[34]=n('<h2 class="section-title node" data-v-11eacb86>Modos de fetch y Respuestas Opacas</h2><p class="section-desc" data-v-11eacb86><code data-v-11eacb86>fetch</code> acepta la opción <code data-v-11eacb86>mode</code>, que decide cómo se trata una petición cross-origin. El modo <code data-v-11eacb86>no-cors</code> es una fuente habitual de confusión: <strong data-v-11eacb86>no salta CORS</strong>, solo hace que la respuesta sea ilegible.</p><div class="table-responsive" data-v-11eacb86><table class="custom-table" data-v-11eacb86><thead data-v-11eacb86><tr data-v-11eacb86><th data-v-11eacb86>mode</th><th data-v-11eacb86>Comportamiento</th></tr></thead><tbody data-v-11eacb86><tr data-v-11eacb86><td data-v-11eacb86><code data-v-11eacb86>cors</code> (por defecto)</td><td data-v-11eacb86>Petición cross-origin con CORS completo. Si el servidor lo permite, puedes leer la respuesta.</td></tr><tr data-v-11eacb86><td data-v-11eacb86><code data-v-11eacb86>same-origin</code></td><td data-v-11eacb86>Rechaza cualquier petición a otro origen (lanza error).</td></tr><tr data-v-11eacb86><td data-v-11eacb86><code data-v-11eacb86>no-cors</code></td><td data-v-11eacb86>Solo permite métodos y cabeceras &quot;simples&quot;. La respuesta es <strong data-v-11eacb86>opaca</strong>: <code data-v-11eacb86>status 0</code>, sin cuerpo ni cabeceras legibles desde JavaScript.</td></tr></tbody></table></div>',3)),o(t,{language:"javascript",code:`// 'no-cors' NO soluciona un error CORS: la petición se envía,
// pero JavaScript no puede leer el resultado.
const res = await fetch('https://api.com/datos', { mode: 'no-cors' });
console.log(res.type);   // 'opaque'
console.log(res.status); // 0
// await res.json() falla: el cuerpo no es accesible

// La solución real es configurar CORS en el servidor.`})]),e[48]||(e[48]=a("hr",{class:"divider"},null,-1)),a("section",k,[e[38]||(e[38]=a("h2",{class:"section-title node"},"CORS en Otros Servidores y Cómo Probarlo",-1)),a("div",I,[a("div",j,[e[35]||(e[35]=a("div",{class:"card-header"},[a("h3",null,"Sin Express: Node nativo y otros frameworks")],-1)),o(t,{language:"javascript",code:`// node:http nativo
const http = require('node:http');
const PERMITIDOS = new Set(['https://mi-app.com', 'http://localhost:5173']);

http.createServer((req, res) => {
  const origin = req.headers.origin;
  res.setHeader('Vary', 'Origin');
  if (origin && PERMITIDOS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  }
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Max-Age', '7200');
    res.statusCode = 204;
    return res.end();
  }
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({ ok: true }));
}).listen(3000);

// Fastify: npm i @fastify/cors  ->  await app.register(cors, { origin: [...] })
// Hono:    import { cors } from 'hono/cors'  ->  app.use('*', cors({ origin: [...] }))`})]),a("div",L,[e[36]||(e[36]=a("div",{class:"card-header"},[a("h3",null,"Probar CORS con curl"),a("span",{class:"badge success"},"Depuración")],-1)),e[37]||(e[37]=a("p",null,[s("Simula el preflight del navegador desde la terminal para ver exactamente qué cabeceras devuelve tu servidor. En "),a("strong",null,"Windows PowerShell"),s(", "),a("code",null,"curl"),s(" es un alias de "),a("code",null,"Invoke-WebRequest"),s(": usa "),a("code",null,"curl.exe"),s(".")],-1)),o(t,{language:"bash",code:`# Simular el preflight
curl -i -X OPTIONS http://localhost:3000/api/usuarios \\
  -H 'Origin: https://mi-app.com' \\
  -H 'Access-Control-Request-Method: PUT' \\
  -H 'Access-Control-Request-Headers: content-type'

# Simular la petición real con Origin
curl -i http://localhost:3000/api/datos -H 'Origin: https://mi-app.com'

# Qué buscar en la respuesta:
#  - Código 2xx en el preflight
#  - Access-Control-Allow-Origin igual al Origin enviado
#  - Access-Control-Allow-Methods / Allow-Headers que cubran lo pedido`})])]),e[39]||(e[39]=n('<br data-v-11eacb86><br data-v-11eacb86><div class="cards-grid" data-v-11eacb86><div class="card info" data-v-11eacb86><div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>WebSocket no está sujeto a CORS</h3></div><p data-v-11eacb86>El navegador <strong data-v-11eacb86>no aplica la política CORS a las conexiones WebSocket</strong>: cualquier página puede intentar conectarse a tu servidor <code data-v-11eacb86>ws://</code> o <code data-v-11eacb86>wss://</code>, y el navegador enviará las cookies de ese dominio. Por eso el servidor debe <strong data-v-11eacb86>verificar la cabecera <code data-v-11eacb86>Origin</code></strong> durante el handshake. Consulta el módulo WebSocket.</p></div><div class="card info" data-v-11eacb86><div class="card-header" data-v-11eacb86><h3 data-v-11eacb86>No confundir con CORP, COOP, COEP y PNA</h3></div><ul class="def-list" data-v-11eacb86><li data-v-11eacb86><span class="def-term" data-v-11eacb86>CORP</span> (Cross-Origin-Resource-Policy): el recurso indica quién puede <em data-v-11eacb86>incrustarlo</em> (imágenes, scripts). Es independiente de CORS.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>COOP / COEP</span> (Cross-Origin-Opener-Policy / Cross-Origin-Embedder-Policy): aíslan la página para habilitar funciones como SharedArrayBuffer. No sustituyen a CORS.</li><li data-v-11eacb86><span class="def-term" data-v-11eacb86>Private Network Access:</span> propuesta de Chromium para restringir que sitios públicos accedan a redes privadas o localhost, con una cabecera adicional en el preflight (Access-Control-Allow-Private-Network). Su despliegue ha cambiado entre versiones: consulta el estado actual antes de depender de ello.</li></ul></div></div>',3))]),e[49]||(e[49]=a("hr",{class:"divider"},null,-1)),a("section",M,[e[41]||(e[41]=a("h2",{class:"section-title node"},"CORS en Desarrollo: Proxy con Vite",-1)),e[42]||(e[42]=a("p",{class:"section-desc"},[s("En desarrollo local, una alternativa elegante a configurar CORS en el servidor es usar el "),a("strong",null,"proxy integrado de Vite"),s(". Las peticiones del frontend pasan por el servidor de desarrollo de Vite, que las redirige al backend —mismo origen desde la perspectiva del navegador. Es una herramienta de "),a("strong",null,"frontend"),s(" (Vite) y solo funciona en desarrollo: en producción necesitas CORS en el servidor o un reverse proxy que sirva ambos bajo el mismo origen.")],-1)),a("div",D,[e[40]||(e[40]=a("div",{class:"card-header"},[a("h3",null,"Configuración de Proxy en vite.config.ts")],-1)),o(t,{language:"typescript",code:`// vite.config.ts
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      // Todas las peticiones a /api/* se redirigen al backend
      "/api": {
        target: "http://localhost:3000",  // URL de tu servidor Express
        changeOrigin: true,               // Cambia el header Host al del target
        rewrite: (path) => path.replace(/^\\/api/, ""),
        // Si usas HTTPS con certificado autofirmado:
        // secure: false,
      },
    },
  },
});

// Con esta config, desde el frontend haces:
// fetch("/api/usuarios")
// Y Vite lo redirige internamente a:
// http://localhost:3000/usuarios
// → Sin errores CORS en desarrollo`})])]),e[50]||(e[50]=a("hr",{class:"divider"},null,-1)),o(r,{references:[{techId:"nodejs",moduleId:"apirest",text:"API REST con Node.js"},{techId:"nodejs",moduleId:"express",text:"Express.js Framework"},{techId:"nodejs",moduleId:"http",text:"Módulo HTTP de Node.js"},{techId:"nodejs",moduleId:"websocket",text:"WebSocket (verificación de Origin)"}]})]))}}),B=l(z,[["__scopeId","data-v-11eacb86"]]);export{B as default};
