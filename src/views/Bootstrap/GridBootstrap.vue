<template>
  <div class="module-content">
    <div class="header-section">
      <h1 class="main-title bootstrap">Grid</h1>
      <p class="subtitle">El sistema de maquetación de Bootstrap: contenedores, filas y columnas responsivas basadas en flexbox.</p>
    </div>
    <section class="topic-section">
      <h2 class="section-title bootstrap">¿Cómo funciona el Grid?</h2>
      <p class="section-desc">El grid de Bootstrap usa <strong>flexbox</strong>, es <strong>mobile-first</strong> y divide cada fila en hasta <strong>12 columnas</strong>. Todo diseño se construye anidando tres piezas: un contenedor, filas y columnas.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Las tres piezas</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">.container:</span> Envuelve el contenido, lo centra y limita su ancho máximo. Es obligatorio para alinear correctamente el grid.</li>
            <li><span class="def-term">.row:</span> Agrupa columnas horizontalmente. Usa márgenes negativos que compensan el padding de las columnas.</li>
            <li><span class="def-term">.col:</span> Cada columna ocupa una parte de las 12 de su fila y lleva padding lateral (el <em>gutter</em>).</li>
          </ul>
          <ul class="list">
            <li>Solo las columnas (<code>.col*</code>) deben ser hijas directas de una <code>.row</code>.</li>
            <li>Las filas deben estar dentro de un contenedor (o dentro de una columna, si se anidan).</li>
            <li>El ancho se expresa en 12 partes: <code>.col-4</code> ocupa 4/12 (33,33 %).</li>
          </ul>
        </div>
        <CodeBlock language="html" code='<div class="container">
  <div class="row">
    <div class="col">Columna 1</div>
    <div class="col">Columna 2</div>
    <div class="col">Columna 3</div>
  </div>
</div>' />
      </div><br><br>
      <div class="preview-container">
        <div class="preview-header">Demo: tres columnas iguales</div>
        <div class="preview-content">
          <div class="gd">
            <div class="gd-pad">
              <div class="row">
                <div class="col">Columna 1</div>
                <div class="col">Columna 2</div>
                <div class="col">Columna 3</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="info-box">
        <strong>Nota:</strong> en las demos, el fondo morado marca el contenido de cada columna y el espacio entre ellas es el <em>gutter</em> (padding lateral). El contorno punteado es la fila.
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Breakpoints</h2>
      <p class="section-desc">Un <strong>breakpoint</strong> es el ancho de pantalla a partir del cual cambia el diseño. Bootstrap define seis y los identifica con un <strong>infijo</strong> en el nombre de la clase (<code>.col-<strong>md</strong>-6</code>).</p>
      <div class="table-wrap">
        <table class="bp-table">
          <thead>
            <tr>
              <th>Breakpoint</th>
              <th>Infijo</th>
              <th>Ancho mínimo</th>
              <th><code>.container</code> (ancho máx.)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Extra small</td>
              <td><em>(ninguno)</em></td>
              <td>&lt; 576px</td>
              <td>100 %</td>
            </tr>
            <tr>
              <td>Small</td>
              <td><code>sm</code></td>
              <td>≥ 576px</td>
              <td>540px</td>
            </tr>
            <tr>
              <td>Medium</td>
              <td><code>md</code></td>
              <td>≥ 768px</td>
              <td>720px</td>
            </tr>
            <tr>
              <td>Large</td>
              <td><code>lg</code></td>
              <td>≥ 992px</td>
              <td>960px</td>
            </tr>
            <tr>
              <td>Extra large</td>
              <td><code>xl</code></td>
              <td>≥ 1200px</td>
              <td>1140px</td>
            </tr>
            <tr>
              <td>Extra extra large</td>
              <td><code>xxl</code></td>
              <td>≥ 1400px</td>
              <td>1320px</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="cards-grid">
        <div class="card recommended">
          <div class="card-header">
            <h3>Mobile-first</h3>
            <span class="badge success">Importante</span>
          </div>
          <p>Las clases con infijo se aplican <strong>desde ese ancho hacia arriba</strong>. Escribe primero el diseño para móvil (sin infijo) y ve ampliándolo:</p>
          <ul class="def-list">
            <li><span class="def-term">.col-6:</span> 6/12 en <strong>todas</strong> las pantallas.</li>
            <li><span class="def-term">.col-md-6:</span> 6/12 desde 768px; por debajo la columna ocupa el 100 %.</li>
            <li><span class="def-term">.col-12 .col-md-6 .col-lg-4:</span> 1 columna, luego 2 y luego 3 por fila.</li>
          </ul>
        </div>
        <div class="card warning">
          <div class="card-header">
            <h3>No existe <code>xs</code></h3>
            <span class="badge danger">Error común</span>
          </div>
          <p>El breakpoint más pequeño no lleva infijo: se escribe <code>.col-6</code>, nunca <code>.col-xs-6</code> (eso era Bootstrap 3). Tampoco existe <code>.col-md-13</code>: el máximo son 12 columnas.</p>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Contenedores</h2>
      <p class="section-desc">El contenedor es el elemento base del layout. Bootstrap ofrece tres tipos y todos añaden un padding lateral de <code>0.75rem</code> y centran el contenido con <code>margin-inline: auto</code>.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Tipos de contenedor</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">.container:</span> Ancho <strong>fijo</strong> que cambia en cada breakpoint (540, 720, 960, 1140 y 1320px).</li>
            <li><span class="def-term">.container-{bp}:</span> Ocupa el 100 % hasta el breakpoint indicado y a partir de ahí se comporta como .container (.container-sm, -md, -lg, -xl, -xxl).</li>
            <li><span class="def-term">.container-fluid:</span> Ocupa siempre el <strong>100 %</strong> del ancho.</li>
          </ul>
        </div>
        <CodeBlock language="html" code='<!-- Ancho fijo por breakpoint -->
<div class="container">...</div>

<!-- 100% hasta lg, después ancho fijo -->
<div class="container-lg">...</div>

<!-- Siempre 100% -->
<div class="container-fluid">...</div>' />
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Columnas</h2>
      <p class="section-desc">Las columnas se pueden repartir de forma automática o indicando cuántas de las 12 partes ocupan.</p>
      <h3 class="sub-title">Auto-layout: columnas de igual ancho</h3>
      <p class="section-desc">Con <code>.col</code> sin número, todas las columnas de la fila se reparten el espacio disponible por igual. Si defines el ancho de una columna, las demás se reparten el resto.</p>
      <div class="cards-grid">
        <CodeBlock language="html" code='<div class="row">
  <div class="col">1 de 2</div>
  <div class="col">2 de 2</div>
</div>

<!-- Una columna con ancho definido: las demás se reparten el resto -->
<div class="row">
  <div class="col">1 de 3</div>
  <div class="col-6">2 de 3 (más ancha)</div>
  <div class="col">3 de 3</div>
</div>' />
        <div class="preview-container">
          <div class="preview-header">Demo: auto-layout</div>
          <div class="preview-content">
            <div class="gd">
              <div class="gd-pad">
                <div class="row">
                  <div class="col">1 de 2</div>
                  <div class="col">2 de 2</div>
                </div>
                <div class="row">
                  <div class="col">1 de 3</div>
                  <div class="col-6">2 de 3 (más ancha)</div>
                  <div class="col">3 de 3</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <h3 class="sub-title">Ancho según el contenido: <code>.col-auto</code></h3>
      <p class="section-desc">Con <code>.col-auto</code> la columna mide lo que mida su contenido y el resto del espacio se reparte entre las demás.</p>
      <div class="cards-grid">
        <CodeBlock language="html" code='<div class="row">
  <div class="col">Ocupa el espacio sobrante</div>
  <div class="col-auto">Ancho según su contenido</div>
  <div class="col">Ocupa el espacio sobrante</div>
</div>' />
        <div class="preview-container">
          <div class="preview-header">Demo: col-auto</div>
          <div class="preview-content">
            <div class="gd">
              <div class="gd-pad">
                <div class="row">
                  <div class="col">Ocupa el espacio sobrante</div>
                  <div class="col-auto">Ancho según su contenido</div>
                  <div class="col">Ocupa el espacio sobrante</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <h3 class="sub-title">La regla de las 12 columnas</h3>
      <p class="section-desc">Con <code>.col-{n}</code> (de 1 a 12) eliges cuántas partes ocupa cada columna. Si las columnas de una fila suman <strong>más de 12</strong>, las que no caben <strong>saltan a una nueva línea</strong> (se envuelven) y ocupan su ancho completo en ella.</p>
      <div class="cards-grid">
        <CodeBlock language="html" code='<!-- 4 + 8 = 12: llena la fila -->
<div class="row">
  <div class="col-4">col-4</div>
  <div class="col-8">col-8</div>
</div>

<!-- 9 + 4 + 6 = 19: la fila se envuelve -->
<div class="row">
  <div class="col-9">col-9</div>
  <div class="col-4">col-4 (salta de línea)</div>
  <div class="col-6">col-6 (sigue en la misma línea)</div>
</div>' />
        <div class="preview-container">
          <div class="preview-header">Demo: suma de columnas</div>
          <div class="preview-content">
            <div class="gd">
              <div class="gd-pad">
                <div class="row">
                  <div class="col-4">col-4</div>
                  <div class="col-8">col-8</div>
                </div>
                <div class="row">
                  <div class="col-9">col-9</div>
                  <div class="col-4">col-4 (salta de línea)</div>
                  <div class="col-6">col-6 (sigue en la misma línea)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <h3 class="sub-title">Forzar un salto de línea</h3>
      <p class="section-desc">Para romper la fila en un punto concreto sin cambiar los anchos, inserta un elemento <code>.w-100</code> entre columnas.</p>
      <div class="cards-grid">
        <CodeBlock language="html" code='<div class="row">
  <div class="col-6">col-6</div>
  <div class="col-6">col-6</div>

  <!-- Fuerza el salto de línea -->
  <div class="w-100"></div>

  <div class="col-6">col-6</div>
  <div class="col-6">col-6</div>
</div>' />
        <div class="preview-container">
          <div class="preview-header">Demo: w-100</div>
          <div class="preview-content">
            <div class="gd">
              <div class="gd-pad">
                <div class="row">
                  <div class="col-6">col-6</div>
                  <div class="col-6">col-6</div>
                  <div class="w-100"></div>
                  <div class="col-6">col-6</div>
                  <div class="col-6">col-6</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Diseño responsivo y simulador</h2>
      <p class="section-desc">Combina varias clases con distintos infijos en una misma columna para que el diseño cambie según el ancho. Cada clase se aplica desde su breakpoint y la <strong>más grande que se cumpla</strong> es la que gana.</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Ejemplo: 1, 2 y 3 columnas</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">.col-12:</span> en móvil cada columna ocupa toda la fila (1 por línea).</li>
            <li><span class="def-term">.col-md-6:</span> desde 768px, 2 por línea.</li>
            <li><span class="def-term">.col-lg-4:</span> desde 992px, 3 por línea.</li>
          </ul>
          <p>Prueba el simulador: mueve el control de ancho o pulsa un breakpoint y observa cómo se reorganizan las columnas.</p>
        </div>
        <CodeBlock language="html" code='<div class="row">
  <div class="col-12 col-md-6 col-lg-4">A</div>
  <div class="col-12 col-md-6 col-lg-4">B</div>
  <div class="col-12 col-md-6 col-lg-4">C</div>
</div>' />
      </div><br><br>
      <div class="preview-container">
        <div class="preview-header">Simulador de breakpoints</div>
        <div class="preview-content">
          <div class="opt-group">
            <button v-for="t in simTabs" :key="t.key" type="button" :class="['opt-btn', { active: simTab === t.key }]" @click="simTab = t.key">{{ t.label }}</button>
          </div>
          <div class="sim-controls">
            <label class="sim-label" for="simWidth">Ancho simulado:</label>
            <input id="simWidth" class="sim-range" type="range" min="320" max="1500" step="1" v-model.number="simTarget" />
            <span class="sim-readout">{{ measured }}px · breakpoint <strong>{{ activeBp }}</strong></span>
          </div>
          <div class="opt-group">
            <button v-for="b in bpPresets" :key="b.name" type="button" :class="['opt-btn', { active: activeBp === b.name }]" @click="simTarget = b.width">{{ b.name }} ({{ b.width }}px)</button>
          </div>
          <div ref="simEl" class="gd gd-sim" :style="{ width: simTarget + 'px' }">
            <div v-if="simTab === 'cols'" class="gd-pad">
              <div class="row">
                <div class="col-12 col-md-6 col-lg-4">A</div>
                <div class="col-12 col-md-6 col-lg-4">B</div>
                <div class="col-12 col-md-6 col-lg-4">C</div>
              </div>
              <div class="row">
                <div class="col-6 col-md-4">D</div>
                <div class="col-6 col-md-8">E</div>
              </div>
            </div>
            <div v-else-if="simTab === 'rowcols'" class="gd-pad">
              <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4">
                <div v-for="n in 8" :key="n" class="col">Col {{ n }}</div>
              </div>
            </div>
            <div v-else class="gd-pad flush">
              <div class="container">.container</div>
              <div class="container-lg">.container-lg</div>
              <div class="container-fluid">.container-fluid</div>
            </div>
          </div>
          <p v-if="simTab === 'container'" class="sim-note">Ancho máximo de <code>.container</code> en <strong>{{ activeBp }}</strong>: <strong>{{ containerMax }}</strong>. <code>.container-lg</code> solo se limita desde <code>lg</code>.</p>
          <p class="sim-note">Si tu pantalla es más estrecha que el ancho elegido, el simulador se limita al espacio disponible y el breakpoint mostrado corresponde a su ancho real.</p>
        </div>
      </div>
      <CodeBlock language="html" :code="simCode" />
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Columnas por fila: <code>.row-cols-*</code></h2>
      <p class="section-desc">En lugar de poner una clase de ancho en cada columna, indícale a la <strong>fila</strong> cuántas columnas quieres por línea. Es ideal para repetir elementos iguales, como tarjetas o productos. Admite valores de <code>1</code> a <code>6</code> y <code>auto</code>, con infijos responsivos.</p>
      <div class="cards-grid">
        <CodeBlock language="html" code='<!-- 2 columnas por fila -->
<div class="row row-cols-2">
  <div class="col">1</div>
  <div class="col">2</div>
  <div class="col">3</div>
  <div class="col">4</div>
</div>

<!-- 1 en móvil, 2 desde sm, 4 desde lg -->
<div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4">
  ...
</div>' />
        <div class="preview-container">
          <div class="preview-header">Demo: row-cols-2 y row-cols-3</div>
          <div class="preview-content">
            <div class="gd">
              <div class="gd-pad">
                <div class="row row-cols-2">
                  <div class="col">1</div>
                  <div class="col">2</div>
                  <div class="col">3</div>
                  <div class="col">4</div>
                </div>
                <div class="row row-cols-3">
                  <div class="col">1</div>
                  <div class="col">2</div>
                  <div class="col">3</div>
                  <div class="col">4</div>
                  <div class="col">5</div>
                  <div class="col">6</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div><br><br>
      <div class="info-box">
        <strong>Conexión con Cards:</strong> este es el patrón para un conjunto de tarjetas de igual altura: <code>.row .row-cols-1 .row-cols-md-3 .g-4</code> con <code>.h-100</code> en cada tarjeta.
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Gutters (espaciado entre columnas)</h2>
      <p class="section-desc">El <strong>gutter</strong> es el espacio entre columnas. Por defecto vale <code>1.5rem</code> (<code>0.75rem</code> de padding a cada lado de la columna). Se controla en la fila con utilidades de la escala <code>0</code>–<code>5</code>:</p>
      <ul class="def-list">
        <li><span class="def-term">.g-*:</span> gutter horizontal y vertical a la vez.</li>
        <li><span class="def-term">.gx-*:</span> solo horizontal.</li>
        <li><span class="def-term">.gy-*:</span> solo vertical (el espacio entre filas de columnas que se envuelven).</li>
      </ul>
      <div class="table-wrap">
        <table class="bp-table">
          <thead>
            <tr>
              <th>Clase</th>
              <th><code>g-0</code></th>
              <th><code>g-1</code></th>
              <th><code>g-2</code></th>
              <th><code>g-3</code></th>
              <th><code>g-4</code></th>
              <th><code>g-5</code></th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tamaño</td>
              <td>0</td>
              <td>0.25rem</td>
              <td>0.5rem</td>
              <td>1rem</td>
              <td>1.5rem</td>
              <td>3rem</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="cards-grid">
        <CodeBlock language="html" :code="gutterCode" />
        <div class="preview-container">
          <div class="preview-header">Demo: gutters interactivos</div>
          <div class="preview-content">
            <div class="opt-group">
              <button v-for="g in gutterOptions" :key="g" type="button" :class="['opt-btn', { active: gutter === g }]" @click="gutter = g">.{{ g }}</button>
            </div>
            <div class="gd">
              <div class="gd-pad">
                <div :class="['row', gutter]">
                  <div v-for="n in 6" :key="n" class="col-4">col-4</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div><br><br>
      <div class="info-box">
        <strong>Migración v4 → v5:</strong> <code>.no-gutters</code> ya no existe; se usa <code>.g-0</code>. Para añadir o quitar gutters solo en un eje, usa <code>.gx-*</code> o <code>.gy-*</code>.
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Alineación</h2>
      <p class="section-desc">Como el grid es flexbox, se alinea con las mismas propiedades. Estas utilidades se aplican en la <strong>fila</strong> (para todas sus columnas) o en una <strong>columna</strong> concreta.</p>
      <ul class="def-list">
        <li><span class="def-term">.align-items-start|center|end:</span> alineación vertical de todas las columnas (en la fila).</li>
        <li><span class="def-term">.align-self-start|center|end:</span> alineación vertical de una sola columna.</li>
        <li><span class="def-term">.justify-content-start|center|end|around|between|evenly:</span> alineación horizontal (en la fila).</li>
      </ul>
      <div class="cards-grid">
        <CodeBlock language="html" :code="alignCode" />
        <div class="preview-container">
          <div class="preview-header">Demo: alineación interactiva</div>
          <div class="preview-content">
            <p class="demo-label">Vertical</p>
            <div class="opt-group">
              <button v-for="o in alignOptions" :key="o" type="button" :class="['opt-btn', { active: alignItems === o }]" @click="alignItems = o">.{{ o }}</button>
            </div>
            <p class="demo-label">Horizontal</p>
            <div class="opt-group">
              <button v-for="o in justifyOptions" :key="o" type="button" :class="['opt-btn', { active: justify === o }]" @click="justify = o">.{{ o }}</button>
            </div>
            <div class="gd">
              <div class="gd-pad">
                <div :class="['row', 'demo-tall', alignItems, justify]">
                  <div class="col-3">Una línea</div>
                  <div class="col-3">Dos<br />líneas</div>
                  <div class="col-3 align-self-end">align-self-end</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Desplazamiento y orden</h2>
      <p class="section-desc">Mueve las columnas sin tocar el HTML: deja huecos con <code>offset</code> o márgenes automáticos, y cambia su posición visual con <code>order</code>.</p>
      <h3 class="sub-title">Offset y márgenes automáticos</h3>
      <ul class="def-list">
        <li><span class="def-term">.offset-{n}:</span> deja <code>n</code> columnas vacías a la izquierda (con infijo: <code>.offset-md-4</code>).</li>
        <li><span class="def-term">.ms-auto / .me-auto:</span> empuja la columna al extremo derecho / izquierdo usando el margen automático.</li>
      </ul>
      <div class="cards-grid">
        <CodeBlock language="html" code='<div class="row">
  <div class="col-4">col-4</div>
  <div class="col-4 offset-4">col-4 offset-4</div>
</div>

<div class="row">
  <div class="col-3 offset-3">col-3 offset-3</div>
  <div class="col-3 offset-3">col-3 offset-3</div>
</div>

<div class="row">
  <div class="col-auto me-auto">me-auto</div>
  <div class="col-auto">col-auto</div>
</div>' />
        <div class="preview-container">
          <div class="preview-header">Demo: offset y margen automático</div>
          <div class="preview-content">
            <div class="gd">
              <div class="gd-pad">
                <div class="row">
                  <div class="col-4">col-4</div>
                  <div class="col-4 offset-4">col-4 offset-4</div>
                </div>
                <div class="row">
                  <div class="col-3 offset-3">col-3 offset-3</div>
                  <div class="col-3 offset-3">col-3 offset-3</div>
                </div>
                <div class="row">
                  <div class="col-auto me-auto">me-auto</div>
                  <div class="col-auto">col-auto</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <h3 class="sub-title">Orden</h3>
      <p class="section-desc">Con <code>.order-1</code> a <code>.order-5</code>, <code>.order-first</code> y <code>.order-last</code> cambias el orden visual (también admiten infijos como <code>.order-md-1</code>). El orden del HTML no cambia, lo que importa para accesibilidad y lectores de pantalla.</p>
      <div class="cards-grid">
        <CodeBlock language="html" code='<div class="row">
  <div class="col order-3">Primero en el HTML (order-3)</div>
  <div class="col order-1">Segundo (order-1)</div>
  <div class="col order-2">Tercero (order-2)</div>
</div>

<div class="row">
  <div class="col order-last">Primero en el HTML (order-last)</div>
  <div class="col">Segundo</div>
  <div class="col order-first">Tercero (order-first)</div>
</div>' />
        <div class="preview-container">
          <div class="preview-header">Demo: orden</div>
          <div class="preview-content">
            <div class="gd">
              <div class="gd-pad">
                <div class="row">
                  <div class="col order-3">Primero en el HTML (order-3)</div>
                  <div class="col order-1">Segundo (order-1)</div>
                  <div class="col order-2">Tercero (order-2)</div>
                </div>
                <div class="row">
                  <div class="col order-last">Primero en el HTML (order-last)</div>
                  <div class="col">Segundo</div>
                  <div class="col order-first">Tercero (order-first)</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title bootstrap">Grids anidados</h2>
      <p class="section-desc">Dentro de una columna puedes insertar una nueva <code>.row</code> con sus propias columnas. La fila anidada vuelve a repartir <strong>12 columnas</strong> dentro del ancho de la columna que la contiene.</p>
      <div class="cards-grid">
        <CodeBlock language="html" code='<div class="row">
  <div class="col-3">col-3</div>
  <div class="col-9">
    col-9
    <!-- Fila anidada: vuelve a tener 12 columnas -->
    <div class="row">
      <div class="col-6">Anidada 6</div>
      <div class="col-6">Anidada 6</div>
    </div>
  </div>
</div>' />
        <div class="preview-container">
          <div class="preview-header">Demo: grid anidado</div>
          <div class="preview-content">
            <div class="gd">
              <div class="gd-pad">
                <div class="row">
                  <div class="col-3">col-3</div>
                  <div class="col-9">
                    col-9
                    <div class="row">
                      <div class="col-6">Anidada 6</div>
                      <div class="col-6">Anidada 6</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <ReferenceSection :references="[
      { techId: 'bootstrap', moduleId: 'cards', text: 'Cards (grids de tarjetas)' },
      { techId: 'css', moduleId: 'boxalignment', text: 'Alineación en CSS ' }
    ]" />
  </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import CodeBlock from '@/components/CodeBlock.vue'
import ReferenceSection from '@/components/ReferenceSection.vue'

type SimTab = 'cols' | 'rowcols' | 'container'

const simTabs: { key: SimTab; label: string }[] = [
  { key: 'cols', label: 'Columnas' },
  { key: 'rowcols', label: 'row-cols' },
  { key: 'container', label: 'Contenedores' },
]
const simTab = ref<SimTab>('cols')

const bpPresets = [
  { name: 'xs', width: 400 },
  { name: 'sm', width: 576 },
  { name: 'md', width: 768 },
  { name: 'lg', width: 992 },
  { name: 'xl', width: 1200 },
  { name: 'xxl', width: 1400 },
]
const bpMins = [
  { name: 'xs', min: 0 },
  { name: 'sm', min: 576 },
  { name: 'md', min: 768 },
  { name: 'lg', min: 992 },
  { name: 'xl', min: 1200 },
  { name: 'xxl', min: 1400 },
]

const simTarget = ref(900)
const simEl = ref<HTMLElement | null>(null)
const measured = ref(900)
let observer: ResizeObserver | null = null

const activeBp = computed(() => {
  const found = [...bpMins].reverse().find((b) => measured.value >= b.min)
  return found ? found.name : 'xs'
})

const containerMax = computed(() => {
  const map: Record<string, string> = {
    xs: '100 %',
    sm: '540px',
    md: '720px',
    lg: '960px',
    xl: '1140px',
    xxl: '1320px',
  }
  return map[activeBp.value]
})

onMounted(() => {
  if (!simEl.value) return
  measured.value = Math.round(simEl.value.clientWidth)
  observer = new ResizeObserver((entries) => {
    const entry = entries[0]
    if (entry) measured.value = Math.round(entry.contentRect.width)
  })
  observer.observe(simEl.value)
})

onBeforeUnmount(() => {
  if (observer) observer.disconnect()
})

const simCode = computed(() => {
  if (simTab.value === 'rowcols') {
    return `<div class="row row-cols-1 row-cols-sm-2 row-cols-lg-4">
  <div class="col">Col 1</div>
  <div class="col">Col 2</div>
  <div class="col">Col 3</div>
  <!-- ... -->
</div>`
  }
  if (simTab.value === 'container') {
    return `<div class="container">.container</div>
<div class="container-lg">.container-lg</div>
<div class="container-fluid">.container-fluid</div>`
  }
  return `<div class="row">
  <div class="col-12 col-md-6 col-lg-4">A</div>
  <div class="col-12 col-md-6 col-lg-4">B</div>
  <div class="col-12 col-md-6 col-lg-4">C</div>
</div>
<div class="row">
  <div class="col-6 col-md-4">D</div>
  <div class="col-6 col-md-8">E</div>
</div>`
})

const gutterOptions = ['g-0', 'g-1', 'g-2', 'g-3', 'g-4', 'g-5', 'gx-5', 'gy-5']
const gutter = ref('g-3')
const gutterCode = computed(
  () => `<div class="row ${gutter.value}">
  <div class="col-4">col-4</div>
  <div class="col-4">col-4</div>
  <div class="col-4">col-4</div>
  <div class="col-4">col-4</div>
  <div class="col-4">col-4</div>
  <div class="col-4">col-4</div>
</div>`,
)

const alignOptions = ['align-items-start', 'align-items-center', 'align-items-end']
const justifyOptions = [
  'justify-content-start',
  'justify-content-center',
  'justify-content-end',
  'justify-content-around',
  'justify-content-between',
  'justify-content-evenly',
]
const alignItems = ref('align-items-start')
const justify = ref('justify-content-start')
const alignCode = computed(
  () => `<div class="row ${alignItems.value} ${justify.value}">
  <div class="col-3">Una línea</div>
  <div class="col-3">Dos<br>líneas</div>
  <div class="col-3 align-self-end">align-self-end</div>
</div>`,
)
</script>
<style scoped>
.sub-title {
  margin: 2.5rem 0 0.5rem;
  font-size: 1.15rem;
  color: var(--text-primary);
}

.table-wrap {
  overflow-x: auto;
  margin-bottom: 2rem;
}

.bp-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.bp-table th,
.bp-table td {
  padding: 0.6rem 0.9rem;
  text-align: left;
  border-bottom: 1px solid var(--border-color);
}

.bp-table th {
  color: var(--text-primary);
  border-bottom: 2px solid #5a5a5a;
  white-space: nowrap;
}

.bp-table td {
  color: var(--text-secondary);
}

.opt-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.opt-btn {
  padding: 0.3rem 0.7rem;
  font-family: monospace;
  font-size: 0.8rem;
  color: var(--text-primary);
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s;
}

.opt-btn:hover {
  border-color: var(--color-bootstrap);
}

.opt-btn.active {
  background: var(--color-bootstrap);
  border-color: var(--color-bootstrap);
  color: #fff;
}

.demo-label {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.sim-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.sim-label {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.sim-range {
  flex: 1 1 200px;
  min-width: 160px;
}

.sim-readout {
  font-family: monospace;
  font-size: 0.9rem;
  color: var(--text-primary);
}

.sim-note {
  margin: 1rem 0 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.gd,
.gd *,
.gd *::before,
.gd *::after {
  box-sizing: border-box;
}

.gd {
  width: 100%;
  max-width: 100%;
  color: #e0e0e0;
  font-size: 0.9rem;
}

.gd-sim {
  container-type: inline-size;
  margin: 0 auto;
  border: 1px dashed var(--border-color);
  border-radius: 6px;
  background: #1a1a1a;
}

.gd-pad {
  padding: 1.5rem;
}

.gd-pad.flush {
  padding: 0.5rem 0;
}

.gd .row {
  --gx: 1.5rem;
  --gy: 0rem;
  display: flex;
  flex-wrap: wrap;
  margin-top: calc(var(--gy) * -1);
  margin-right: calc(var(--gx) * -0.5);
  margin-left: calc(var(--gx) * -0.5);
  outline: 1px dashed rgba(255, 255, 255, 0.25);
}

.gd .row + .row {
  margin-top: 1rem;
}

.gd .row > * {
  flex-shrink: 0;
  width: 100%;
  max-width: 100%;
  padding-right: calc(var(--gx) * 0.5);
  padding-left: calc(var(--gx) * 0.5);
  margin-top: var(--gy);
  line-height: 2.4;
  text-align: center;
  background-color: rgba(138, 43, 226, 0.4);
  background-clip: content-box;
}

.gd .row .row > * {
  background-color: rgba(66, 184, 131, 0.45);
}

.gd .row.demo-tall {
  min-height: 150px;
}

.gd .row.demo-tall > * {
  line-height: 1.8;
}

.gd .g-0 { --gx: 0; --gy: 0; }
.gd .g-1 { --gx: 0.25rem; --gy: 0.25rem; }
.gd .g-2 { --gx: 0.5rem; --gy: 0.5rem; }
.gd .g-3 { --gx: 1rem; --gy: 1rem; }
.gd .g-4 { --gx: 1.5rem; --gy: 1.5rem; }
.gd .g-5 { --gx: 3rem; --gy: 3rem; }
.gd .gx-5 { --gx: 3rem; }
.gd .gy-5 { --gy: 3rem; }

/* Columnas */
.gd .col { flex: 1 0 0%; }
.gd .col-auto { flex: 0 0 auto; width: auto; }
.gd .col-1 { flex: 0 0 auto; width: 8.33333333%; }
.gd .col-2 { flex: 0 0 auto; width: 16.66666667%; }
.gd .col-3 { flex: 0 0 auto; width: 25%; }
.gd .col-4 { flex: 0 0 auto; width: 33.33333333%; }
.gd .col-5 { flex: 0 0 auto; width: 41.66666667%; }
.gd .col-6 { flex: 0 0 auto; width: 50%; }
.gd .col-7 { flex: 0 0 auto; width: 58.33333333%; }
.gd .col-8 { flex: 0 0 auto; width: 66.66666667%; }
.gd .col-9 { flex: 0 0 auto; width: 75%; }
.gd .col-10 { flex: 0 0 auto; width: 83.33333333%; }
.gd .col-11 { flex: 0 0 auto; width: 91.66666667%; }
.gd .col-12 { flex: 0 0 auto; width: 100%; }

.gd .row-cols-1 > * { flex: 0 0 auto; width: 100%; }
.gd .row-cols-2 > * { flex: 0 0 auto; width: 50%; }
.gd .row-cols-3 > * { flex: 0 0 auto; width: 33.33333333%; }
.gd .row-cols-4 > * { flex: 0 0 auto; width: 25%; }

.gd .w-100 { width: 100%; padding: 0; }

.gd .offset-3 { margin-left: 25%; }
.gd .offset-4 { margin-left: 33.33333333%; }
.gd .ms-auto { margin-left: auto; }
.gd .me-auto { margin-right: auto; }
.gd .order-first { order: -1; }
.gd .order-1 { order: 1; }
.gd .order-2 { order: 2; }
.gd .order-3 { order: 3; }
.gd .order-last { order: 6; }

.gd .align-items-start { align-items: flex-start; }
.gd .align-items-center { align-items: center; }
.gd .align-items-end { align-items: flex-end; }
.gd .align-self-end { align-self: flex-end; }
.gd .justify-content-start { justify-content: flex-start; }
.gd .justify-content-center { justify-content: center; }
.gd .justify-content-end { justify-content: flex-end; }
.gd .justify-content-around { justify-content: space-around; }
.gd .justify-content-between { justify-content: space-between; }
.gd .justify-content-evenly { justify-content: space-evenly; }

.gd .container,
.gd .container-lg,
.gd .container-fluid {
  width: 100%;
  margin: 0.5rem auto;
  padding-right: 0.75rem;
  padding-left: 0.75rem;
  line-height: 2.4;
  text-align: center;
  background-color: rgba(138, 43, 226, 0.4);
  background-clip: content-box;
  outline: 1px dashed rgba(255, 255, 255, 0.25);
}

@container (min-width: 576px) {
  .gd .container { max-width: 540px; }
  .gd .row-cols-sm-2 > * { flex: 0 0 auto; width: 50%; }
}

@container (min-width: 768px) {
  .gd .container { max-width: 720px; }
  .gd .col-md-4 { flex: 0 0 auto; width: 33.33333333%; }
  .gd .col-md-6 { flex: 0 0 auto; width: 50%; }
  .gd .col-md-8 { flex: 0 0 auto; width: 66.66666667%; }
}

@container (min-width: 992px) {
  .gd .container,
  .gd .container-lg { max-width: 960px; }
  .gd .col-lg-4 { flex: 0 0 auto; width: 33.33333333%; }
  .gd .row-cols-lg-4 > * { flex: 0 0 auto; width: 25%; }
}

@container (min-width: 1200px) {
  .gd .container,
  .gd .container-lg { max-width: 1140px; }
}

@container (min-width: 1400px) {
  .gd .container,
  .gd .container-lg { max-width: 1320px; }
}
</style>
