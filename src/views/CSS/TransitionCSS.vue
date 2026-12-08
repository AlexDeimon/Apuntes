<template>
  <div class="module-content">
    <div class="header-section">
      <h1 class="main-title css">Transition</h1>
      <p class="subtitle">Suaviza los cambios de estilo: en lugar de saltar de un valor a otro, las propiedades se animan durante un tiempo.</p>
    </div>
    <section class="topic-section">
      <h2 class="section-title css">La propiedad transition</h2>
      <p class="section-desc"><code>transition</code> es una propiedad abreviada de <code>transition-property</code>, <code>transition-duration</code>, <code>transition-timing-function</code> y <code>transition-delay</code>. Permite definir la transición entre <strong>dos estados</strong> de un elemento: estados que se activan con pseudo-clases como <code>:hover</code>, <code>:focus</code> o <code>:active</code>, o dinámicamente con JavaScript (cambiando una clase o un estilo).</p>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Anatomía del shorthand</h3>
          </div>
          <div class="anatomy">
            <span class="chip c-prop">propiedad<small>qué animar</small></span>
            <span class="chip c-dur">duración<small>cuánto dura</small></span>
            <span class="chip c-time">timing<small>cómo acelera</small></span>
            <span class="chip c-delay">retraso<small>cuándo empieza</small></span>
          </div>
          <ul class="def-list">
            <li><span class="def-term">Dos tiempos:</span> el primer valor de tiempo es duration; el segundo, delay.</li>
            <li><span class="def-term">Requisito:</span> la propiedad debe tener un valor inicial y un valor final <strong>distintos y animables</strong>.</li>
            <li><span class="def-term">Sin duración no hay transición:</span> el valor por defecto es 0s.</li>
            <li><span class="def-term">Disparo:</span> se ejecuta cada vez que cambia el valor calculado de la propiedad.</li>
          </ul>
        </div>
        <div>
          <CodeBlock language="css" code="/* transition: property duration timing-function delay */
.caja {
  background: #6366f1;
  transition: background 0.4s ease-in-out 0.1s;
}

.caja:hover {
  background: #f97316;     /* estado final */
}

/* Forma larga equivalente */
.caja {
  transition-property: background;
  transition-duration: 0.4s;
  transition-timing-function: ease-in-out;
  transition-delay: 0.1s;
}" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">Sub-propiedades</h2>
      <div class="card info">
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Propiedad</th>
                <th>Valores</th>
                <th>Por defecto</th>
                <th>Descripción</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="p in subProps" :key="p.name">
                <td><code>{{ p.name }}</code></td>
                <td>{{ p.values }}</td>
                <td><code>{{ p.initial }}</code></td>
                <td>{{ p.desc }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">Playground de Transition</h2>
      <p class="section-desc">Ajusta cada sub-propiedad y pulsa <strong>Alternar estado</strong>. Al cambiar de estado cambian a la vez el ancho, el color, el radio, la rotación y la opacidad: solo se animarán las propiedades incluidas en <code>transition-property</code>.</p>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Controles</div>
          <div class="preview-content">
            <div class="control-block">
              <span class="slider-name">transition-property</span>
              <div class="btn-toggle-group">
                <button v-for="p in propOptions" :key="p" :class="['demo-btn', { active: pg.prop === p }]" @click="pg.prop = p">{{ p }}</button>
              </div>
            </div>
            <div class="control-block">
              <span class="slider-name">transition-timing-function</span>
              <div class="btn-toggle-group">
                <button v-for="t in timingOptions" :key="t.value" :class="['demo-btn', { active: pg.timing === t.value }]" @click="pg.timing = t.value">{{ t.label }}</button>
              </div>
            </div>
            <div class="slider-list">
              <label class="slider-row">
                <span class="slider-name">duration</span>
                <input v-model.number="pg.duration" class="slider-input" type="range" min="0" max="3" step="0.1" />
                <span class="slider-value">{{ pg.duration }}s</span>
              </label>
              <label class="slider-row">
                <span class="slider-name">delay</span>
                <input v-model.number="pg.delay" class="slider-input" type="range" min="0" max="2" step="0.1" />
                <span class="slider-value">{{ pg.delay }}s</span>
              </label>
            </div>
          </div>
        </div>
        <div class="playground-output">
          <div class="preview-container">
            <div class="preview-header">Resultado</div>
            <div class="preview-content pg-stage">
              <div class="pg-box" :style="pgStyle">Caja</div>
            </div>
            <div class="pg-actions">
              <button class="run-btn" @click="pg.active = !pg.active">⇄ Alternar estado</button>
            </div>
          </div>
          <CodeBlock language="css" :code="pgCode" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">transition-property</h2>
      <p class="section-desc">Indica a qué propiedades se aplica la transición. Solo las listadas se animan; las demás cambian de forma instantánea. Valores: <code>all</code> (por defecto), <code>none</code>, o una lista separada por comas.</p>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Mismo cambio, distinta lista de propiedades</div>
          <div class="preview-content">
            <div class="three-grid">
              <figure v-for="b in propBoxes" :key="b.label" class="three-item">
                <div class="three-stage">
                  <div class="prop-box" :class="{ on: propsOn }" :style="{ transition: b.transition }"></div>
                </div>
                <figcaption><code>{{ b.label }}</code></figcaption>
              </figure>
            </div>
            <div class="center-row">
              <button class="run-btn" @click="propsOn = !propsOn">⇄ Cambiar estado</button>
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code="/* Todas las propiedades que cambien (por defecto) */
.a { transition: all 0.6s; }

/* Solo el color de fondo; el resto cambia al instante */
.b { transition: background-color 0.6s; }

/* Varias propiedades concretas */
.c { transition: background-color 0.6s, border-radius 0.6s; }

/* Sin transición */
.d { transition: none; }" /><br/><br>
          <div class="card warning">
            <p><code>all</code> es cómodo pero impreciso: puede animar propiedades inesperadas (y costosas como <code>width</code> o <code>box-shadow</code>). En producción es preferible <strong>listar explícitamente</strong> lo que quieres animar.</p>
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">transition-duration</h2>
      <p class="section-desc">Cuánto tarda la transición, en segundos (<code>s</code>) o milisegundos (<code>ms</code>). Puedes dar una sola duración o <strong>una por propiedad</strong> separadas por comas.</p>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Misma distancia, distinta duración</div>
          <div class="preview-content">
            <div class="lane-list">
              <div v-for="d in durations" :key="d" class="lane">
                <span class="lane-name">{{ d }}s</span>
                <div class="lane-track">
                  <div class="runner" :class="{ go: durOn }" :style="{ transitionDuration: d + 's', transitionTimingFunction: 'ease-in-out' }"></div>
                </div>
              </div>
            </div>
            <div class="center-row">
              <button class="run-btn" @click="durOn = !durOn">▶ Mover</button>
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code="/* Una duración para todo */
.caja { transition: all 0.3s; }

/* Milisegundos */
.caja { transition: opacity 200ms; }

/* Una duración por propiedad (en el mismo orden) */
.caja {
  transition-property: background-color, transform, border-radius;
  transition-duration: 0.3s, 0.6s, 1s;
}

/* Guía de uso (micro-interacciones) */
/* 100–200ms  hover, foco, botones
   200–400ms  menús, desplegables, tooltips
   400–700ms  modales, cambios de layout */" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">transition-timing-function</h2>
      <p class="section-desc">Define la <strong>curva de aceleración</strong>: cómo se reparte el avance a lo largo de la duración. Las palabras clave son atajos de curvas <code>cubic-bezier()</code>; también existen los saltos discretos <code>steps()</code> y la función <code>linear()</code>.</p>
      <div class="preview-container">
        <div class="preview-header">Carrera de curvas (1.6 s)</div>
        <div class="preview-content">
          <div class="race-list">
            <div v-for="l in lanes" :key="l.name" class="race-row">
              <div class="race-info">
                <svg class="curve" viewBox="-8 -8 116 116" aria-hidden="true">
                  <rect x="0" y="0" width="100" height="100" class="curve-box" />
                  <path :d="curvePath(l)" class="curve-path" />
                </svg>
                <code class="race-name">{{ l.name }}</code>
              </div>
              <div class="lane-track">
                <div class="runner" :class="{ go: raceOn }" :style="{ transitionDuration: '1.6s', transitionTimingFunction: l.css }"></div>
              </div>
            </div>
          </div>
          <div class="center-row">
            <button class="run-btn" @click="raceOn = !raceOn">▶ Correr</button>
          </div>
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card info">
          <div class="card-header">
            <h3>Valores</h3>
          </div>
          <div class="table-responsive">
            <table class="custom-table">
              <thead>
                <tr>
                  <th>Valor</th>
                  <th>Comportamiento</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="t in timingTable" :key="t.name">
                  <td><code>{{ t.name }}</code></td>
                  <td>{{ t.desc }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code="/* Palabras clave */
.a { transition: transform 1s linear; }
.b { transition: transform 1s ease; }          /* por defecto */
.c { transition: transform 1s ease-in; }
.d { transition: transform 1s ease-out; }
.e { transition: transform 1s ease-in-out; }

/* Curva propia: cubic-bezier(x1, y1, x2, y2) */
.f { transition: transform 1s cubic-bezier(0.68, -0.55, 0.27, 1.55); }

/* Saltos discretos: steps(n, posición) */
.g { transition: transform 1s steps(5, end); }

/* linear(): curva por puntos, permite rebotes y muelles */
.h {
  transition: transform 1s
    linear(0, 0.4 15%, 1 40%, 0.85 55%, 1 70%, 0.97 85%, 1);
}" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">transition-delay</h2>
      <p class="section-desc">Tiempo de espera entre el momento en que cambia la propiedad y el inicio real de la transición. Un valor <strong>negativo</strong> hace que la transición empiece ya avanzada. Es la base de los efectos <em>escalonados</em> (<em>stagger</em>).</p>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Efecto escalonado con delay</div>
          <div class="preview-content">
            <div class="stagger">
              <div v-for="i in 7" :key="i" class="stagger-bar" :class="{ up: staggerOn }" :style="{ transitionDelay: (i - 1) * 0.1 + 's' }">
                <span>{{ ((i - 1) * 0.1).toFixed(1) }}s</span>
              </div>
            </div>
            <div class="center-row">
              <button class="run-btn" @click="staggerOn = !staggerOn">▶ Activar</button>
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code=".barra {
  transition: transform 0.4s ease-out;
  /* retraso según su posición: 0, 100ms, 200ms... */
  transition-delay: calc(var(--i) * 100ms);
}

.lista.activa .barra {
  transform: translateY(-50px);
}

/* HTML: <div class='barra' style='--i: 3'></div> */

/* Delay negativo: arranca como si ya hubieran pasado 0.3s */
.rapida { transition: transform 1s -0.3s; }

/* El delay puede ser distinto al entrar y al salir */
.menu {
  transition: opacity 0.3s 0s;          /* salida: sin espera */
}
.menu:hover {
  transition: opacity 0.3s 0.2s;        /* entrada: espera 0.2s */
}" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">Varias transiciones a la vez</h2>
      <p class="section-desc">Separa cada transición con una coma para que cada propiedad tenga su propia duración, curva y retraso.</p>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Cada propiedad con su tiempo</div>
          <div class="preview-content stage-center">
            <div class="multi-box" :class="{ on: multiOn }">
              <span>color 0.3s · rotación 0.8s · radio 1.4s</span>
            </div>
            <div class="center-row">
              <button class="run-btn" @click="multiOn = !multiOn">⇄ Alternar</button>
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code=".caja {
  background: #6366f1;
  border-radius: 8px;
  transition:
    background-color 0.3s ease,
    transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1),
    border-radius 1.4s ease-in-out 0.2s;
}

.caja.activa {
  background: #f97316;
  transform: rotate(180deg) scale(1.1);
  border-radius: 50%;
}" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">Eventos de transición en JavaScript</h2>
      <p class="section-desc">Cada transición dispara eventos que permiten sincronizar lógica (por ejemplo, quitar un elemento del DOM cuando termina su animación de salida). Se emite <strong>uno por propiedad</strong> animada.</p>
      <div class="cards-grid">
        <div class="card demo-card">
          <div class="ev-stage">
            <div class="ev-box" :class="{ on: evOn }" @transitionrun="logEvent('transitionrun', $event)" @transitionstart="logEvent('transitionstart', $event)" @transitionend="logEvent('transitionend', $event)" @transitioncancel="logEvent('transitioncancel', $event)"></div>
          </div>
          <div class="demo-row">
            <button class="run-btn" @click="evOn = !evOn">⇄ Alternar</button>
            <button class="seg-btn" @click="evLog = []">Limpiar log</button>
          </div>
          <p>Pulsa dos veces seguidas muy rápido para provocar un <code>transitioncancel</code>.</p>
          <div class="log-box">
            <div v-if="!evLog.length" class="log-empty">Alterna el estado para ver los eventos…</div>
            <div v-for="(l, i) in evLog" :key="i" class="log-line" :class="'ev-' + l.type">
              <span class="log-type">{{ l.type }}</span>{{ l.text }}
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="javascript" code="const caja = document.querySelector('.caja');

caja.addEventListener('transitionrun',    e => console.log('creada',    e.propertyName));
caja.addEventListener('transitionstart',  e => console.log('empezó',    e.propertyName));
caja.addEventListener('transitionend',    e => console.log('terminó',   e.propertyName, e.elapsedTime));
caja.addEventListener('transitioncancel', e => console.log('cancelada', e.propertyName));

// Esperar a que acabe una propiedad concreta
caja.addEventListener('transitionend', (e) => {
  if (e.propertyName === 'opacity') caja.remove();
});

// API moderna: promesas sobre las transiciones en curso
caja.classList.add('activa');
await Promise.all(caja.getAnimations().map(a => a.finished));
console.log('Todas las transiciones terminaron');" /><br><br>
          <div class="card info">
            <ul class="def-list">
              <li><span class="def-term">transitionrun:</span> la transición fue creada (aún puede estar en <em>delay</em>).</li>
              <li><span class="def-term">transitionstart:</span> terminó el delay y comienza la animación.</li>
              <li><span class="def-term">transitionend:</span> terminó completamente.</li>
              <li><span class="def-term">transitioncancel:</span> se interrumpió antes de acabar.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">Efectos reales con transition</h2>
      <p class="section-desc">Patrones de interfaz habituales. Interactúa con cada uno.</p>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Botón con relleno (hover)</div>
          <div class="preview-content stage-center">
            <button type="button" class="fill-btn"><span>Pasa el mouse</span></button>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code=".btn {
  position: relative;
  overflow: hidden;
  border: 2px solid #6366f1;
  background: transparent;
  color: #6366f1;
  transition: color 0.3s;
}

.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: #6366f1;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s ease;
  z-index: -1;
}

.btn:hover { color: #fff; }
.btn:hover::before { transform: scaleX(1); }" />
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Subrayado animado</div>
          <div class="preview-content stage-center">
            <a href="#/css/transition" class="ul-link" @click.prevent>Enlace con subrayado</a>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code=".enlace {
  text-decoration: none;
  background: linear-gradient(currentColor, currentColor) left bottom / 0% 2px no-repeat;
  transition: background-size 0.35s ease;
}

.enlace:hover,
.enlace:focus-visible {
  background-size: 100% 2px;
}" />
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Interruptor (toggle switch)</div>
          <div class="preview-content stage-center">
            <button type="button" class="switch" :class="{ on: switchOn }" role="switch" :aria-checked="switchOn" @click="switchOn = !switchOn">
              <span class="knob"></span>
            </button>
            <p class="demo-note">Estado: <strong>{{ switchOn ? 'activado' : 'desactivado' }}</strong></p>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code=".switch {
  width: 56px;
  height: 30px;
  border-radius: 999px;
  background: #475569;
  transition: background-color 0.25s;
}

.knob {
  display: block;
  width: 24px;
  height: 24px;
  margin: 3px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.switch.on { background: #22c55e; }
.switch.on .knob { transform: translateX(26px); }" />
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Acordeón con altura automática</div>
          <div class="preview-content">
            <div class="acc">
              <button type="button" class="acc-head" :aria-expanded="accOpen" @click="accOpen = !accOpen">
                <span>¿Se puede animar height: auto?</span>
                <span class="acc-icon" :class="{ open: accOpen }">▾</span>
              </button>
              <div class="acc-body" :class="{ open: accOpen }">
                <div class="acc-inner">
                  <p>Sí. El truco clásico es animar <code>grid-template-rows</code> de <code>0fr</code> a <code>1fr</code>: la fila crece hasta el alto real del contenido sin conocerlo de antemano.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code=".panel {
  display: grid;
  grid-template-rows: 0fr;               /* cerrado */
  transition: grid-template-rows 0.4s ease;
}

.panel.abierto { grid-template-rows: 1fr; }  /* abierto */

.panel > .contenido {
  overflow: hidden;                      /* imprescindible */
}

/* Alternativa moderna (Chrome 129+): permitir animar hacia 'auto' */
:root { interpolate-size: allow-keywords; }

.caja { height: 0; overflow: hidden; transition: height 0.4s; }
.caja.abierta { height: auto; }" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">Novedades: @starting-style y display</h2>
      <p class="section-desc">Antes era imposible animar la <strong>entrada</strong> de un elemento recién mostrado, o la salida hacia <code>display: none</code>. Hoy se resuelve con <code>@starting-style</code> (valores de partida) y <code>transition-behavior: allow-discrete</code> (permitir propiedades discretas como <code>display</code>).</p>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Mostrar / ocultar con display</div>
          <div class="preview-content stage-center">
            <button class="run-btn" @click="popOn = !popOn">{{ popOn ? 'Ocultar' : 'Mostrar' }} tarjeta</button>
            <div class="pop-slot">
              <div class="pop" :class="{ show: popOn }">
                <strong>¡Hola!</strong>
                <span>Entré con @starting-style y salgo animada hacia display: none.</span>
              </div>
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code=".tarjeta {
  display: none;
  opacity: 0;
  transform: translateY(20px);

  transition:
    opacity 0.4s,
    transform 0.4s,
    display 0.4s allow-discrete;       /* o: transition-behavior: allow-discrete */
}

.tarjeta.visible {
  display: block;
  opacity: 1;
  transform: none;

  /* Valores desde los que arranca al aparecer en el DOM */
  @starting-style {
    opacity: 0;
    transform: translateY(20px);
  }
}" />
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Animar un gradiente con @property</div>
          <div class="preview-content stage-center">
            <div class="grad-box" tabindex="0">Pasa el mouse</div>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code="/* Los gradientes no se interpolan, pero sus variables sí
   si las registras con un tipo con @property */
@property --angulo {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.caja {
  background: linear-gradient(var(--angulo), #6366f1, #f97316);
  transition: --angulo 0.8s ease;
}

.caja:hover { --angulo: 180deg; }" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">¿Qué propiedades se pueden animar?</h2>
      <p class="section-desc">Se pueden animar las propiedades cuyo valor se puede <strong>interpolar</strong> entre dos estados.</p>
      <div class="card info">
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Tipo de valor</th>
                <th>Ejemplos</th>
                <th>¿Animable?</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="a in animatable" :key="a.type">
                <td>{{ a.type }}</td>
                <td><code>{{ a.examples }}</code></td>
                <td :class="a.cls">{{ a.state }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">Dónde declarar la transición</h2>
      <p class="section-desc">La transición que se usa es la del <strong>estado de destino</strong>. Si la declaras solo en <code>:hover</code>, la entrada se anima pero la salida es instantánea porque, al salir, el estado destino (sin hover) no tiene <code>transition</code>.</p>
      <div class="cards-grid">
        <div class="preview-container">
          <div class="preview-header">Pasa el mouse y sal rápido</div>
          <div class="preview-content">
            <div class="where-grid">
              <figure class="where-item">
                <div class="where-box w-bad" tabindex="0"></div>
                <figcaption><code>transition</code> solo en <code>:hover</code><br /><span class="text-danger">sale de golpe</span></figcaption>
              </figure>
              <figure class="where-item">
                <div class="where-box w-good" tabindex="0"></div>
                <figcaption><code>transition</code> en el estado base<br /><span class="text-success">entra y sale suave</span></figcaption>
              </figure>
            </div>
          </div>
        </div>
        <div>
          <CodeBlock language="css" code="/* Solo se anima al entrar */
.caja { background: #6366f1; }
.caja:hover {
  background: #f97316;
  transition: background 0.5s;
}

/* Entra y sale animado */
.caja {
  background: #6366f1;
  transition: background 0.5s;
}
.caja:hover { background: #f97316; }

/* Truco: distinta duración al entrar y al salir */
.menu       { transition: opacity 0.6s; }   /* salida lenta */
.menu:hover { transition: opacity 0.15s; }  /* entrada rápida */" />
        </div>
      </div><br><br>
      <div class="cards-grid">
        <div class="card warning">
          <div class="card-header">
            <h3>Problemas frecuentes</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">No se anima y salta:</span> el valor inicial o el final no es animable (auto, display sin allow-discrete, gradientes).</li>
            <li><span class="def-term">Recién insertado en el DOM:</span> no hay estado previo, así que no hay transición. Usa @starting-style o fuerza un reflow.</li>
            <li><span class="def-term">Cambio de unidades:</span> 0 a 100px funciona; auto a 100px, no.</li>
            <li><span class="def-term">Transform con orden distinto:</span> si cambian las funciones o su orden, se interpolan como matrices y el resultado puede sorprender.</li>
            <li><span class="def-term">Interrupciones:</span> si el estado cambia a mitad, la transición se revierte desde el punto actual (no desde cero).</li>
          </ul>
        </div>
        <div class="card recommended">
          <div class="card-header">
            <h3>Rendimiento y accesibilidad</h3>
          </div>
          <ul class="def-list">
            <li><span class="def-term">Prefiere transform y opacity:</span> se animan en la GPU sin recalcular el layout.</li>
            <li><span class="def-term">Evita animar:</span> width, height, top, left o margin en elementos grandes.</li>
            <li><span class="def-term">Sé específico:</span> evita transition: all en producción.</li>
          </ul>
          <CodeBlock language="css" code="/* Respeta a quien prefiere menos movimiento */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}" />
        </div>
      </div>
    </section>
    <hr class="divider" />
    <section class="topic-section">
      <h2 class="section-title css">transition vs animation</h2>
      <div class="card info">
        <div class="table-responsive">
          <table class="custom-table">
            <thead>
              <tr>
                <th>Característica</th>
                <th>transition</th>
                <th>animation (@keyframes)</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in versus" :key="c.feature">
                <td>{{ c.feature }}</td>
                <td>{{ c.transition }}</td>
                <td>{{ c.animation }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <hr class="divider" />
    <ReferenceSection :references="[
      { techId: 'css', moduleId: 'transform', text: 'Transform' },
      { techId: 'css', moduleId: 'pseudo', text: 'Pseudo Clases y Elementos' },
      { techId: 'css', moduleId: 'visual', text: 'Efectos Visuales' },
      { techId: 'css', moduleId: 'filtros', text: 'Filtros' },
    ]" />
  </div>
</template>
<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import CodeBlock from '@/components/CodeBlock.vue'
import ReferenceSection from '@/components/ReferenceSection.vue'

const subProps = [
  { name: 'transition-property', values: 'all | none | lista de propiedades', initial: 'all', desc: 'Qué propiedades se animan.' },
  { name: 'transition-duration', values: 'tiempo (s, ms)', initial: '0s', desc: 'Cuánto dura. Con 0s no hay transición.' },
  { name: 'transition-timing-function', values: 'ease, linear, cubic-bezier(), steps(), linear()', initial: 'ease', desc: 'Curva de aceleración.' },
  { name: 'transition-delay', values: 'tiempo (s, ms), admite negativos', initial: '0s', desc: 'Espera antes de empezar.' },
  { name: 'transition-behavior', values: 'normal | allow-discrete', initial: 'normal', desc: 'Permite animar propiedades discretas como display.' },
]

const timingTable = [
  { name: 'linear', desc: 'Velocidad constante, sin aceleración.' },
  { name: 'ease', desc: 'Empieza lento, acelera y termina lento (por defecto).' },
  { name: 'ease-in', desc: 'Empieza lento y termina rápido: ideal para salidas.' },
  { name: 'ease-out', desc: 'Empieza rápido y termina lento: ideal para entradas.' },
  { name: 'ease-in-out', desc: 'Lento al principio y al final, rápido en medio.' },
  { name: 'cubic-bezier(x1, y1, x2, y2)', desc: 'Curva personalizada. Valores de y fuera de 0–1 producen rebote.' },
  { name: 'steps(n, jump)', desc: 'Avanza en n saltos discretos (sprites, efecto máquina de escribir).' },
  { name: 'linear(...)', desc: 'Curva por tramos lineales: permite simular muelles y rebotes.' },
]

const animatable = [
  { type: 'Colores', examples: 'color, background-color, border-color', state: 'Sí', cls: 'text-success' },
  { type: 'Longitudes y porcentajes', examples: 'width, margin, padding, font-size', state: 'Sí', cls: 'text-success' },
  { type: 'Transformaciones', examples: 'transform, translate, rotate, scale', state: 'Sí (recomendado)', cls: 'text-success' },
  { type: 'Opacidad, sombras, filtros', examples: 'opacity, box-shadow, filter', state: 'Sí', cls: 'text-success' },
  { type: 'Recortes y rejillas', examples: 'clip-path, grid-template-rows (0fr → 1fr)', state: 'Sí', cls: 'text-success' },
  { type: 'Variables registradas', examples: '@property --x { syntax: "<angle>" }', state: 'Sí', cls: 'text-success' },
  { type: 'Valores discretos', examples: 'display, content-visibility', state: 'Con allow-discrete', cls: '' },
  { type: 'Palabras clave auto', examples: 'height: auto, width: auto', state: 'No (salvo interpolate-size)', cls: 'text-danger' },
  { type: 'Imágenes y gradientes', examples: 'background-image: linear-gradient()', state: 'No (usa @property)', cls: 'text-danger' },
  { type: 'Cadenas y tipografías', examples: 'font-family, content', state: 'No', cls: 'text-danger' },
]

const versus = [
  { feature: 'Disparo', transition: 'Cuando cambia el valor de una propiedad', animation: 'Automático al aplicarse, o con JS' },
  { feature: 'Estados', transition: 'Solo inicio y fin', animation: 'Los que quieras (@keyframes con %)' },
  { feature: 'Repetición', transition: 'No', animation: 'animation-iteration-count, infinite' },
  { feature: 'Control', transition: 'Revierte sola si el estado cambia', animation: 'Pausar, invertir, fill-mode, direction' },
  { feature: 'Ideal para', transition: 'Hover, foco, toggles, mostrar/ocultar', animation: 'Loaders, secuencias, efectos continuos' },
]

const propOptions = ['all', 'transform', 'background-color', 'border-radius', 'opacity']
const timingOptions = [
  { label: 'ease', value: 'ease' },
  { label: 'linear', value: 'linear' },
  { label: 'ease-in', value: 'ease-in' },
  { label: 'ease-out', value: 'ease-out' },
  { label: 'ease-in-out', value: 'ease-in-out' },
  { label: 'rebote', value: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)' },
  { label: 'steps(5)', value: 'steps(5, end)' },
]

const pg = reactive({ prop: 'all', duration: 0.8, delay: 0, timing: 'ease', active: false })

const pgTransition = computed(() => {
  const delay = pg.delay ? ` ${pg.delay}s` : ''
  return `${pg.prop} ${pg.duration}s ${pg.timing}${delay}`
})

const pgStyle = computed(() => ({
  transition: pgTransition.value,
  width: pg.active ? '180px' : '90px',
  background: pg.active ? '#f97316' : '#6366f1',
  borderRadius: pg.active ? '50%' : '10px',
  transform: pg.active ? 'rotate(180deg)' : 'rotate(0deg)',
  opacity: pg.active ? 0.6 : 1,
}))

const pgCode = computed(
  () =>
    `.caja {\n  width: 90px;\n  background: #6366f1;\n  border-radius: 10px;\n  transition: ${pgTransition.value};\n}\n\n.caja.activa {\n  width: 180px;\n  background: #f97316;\n  border-radius: 50%;\n  transform: rotate(180deg);\n  opacity: 0.6;\n}`,
)

const propsOn = ref(false)
const propBoxes = [
  { label: 'all 0.8s', transition: 'all 0.8s' },
  { label: 'background-color 0.8s', transition: 'background-color 0.8s' },
  { label: 'background-color, border-radius', transition: 'background-color 0.8s, border-radius 0.8s' },
]

const durations = [0.1, 0.3, 0.6, 1, 2]
const durOn = ref(false)

interface Lane { name: string; css: string; bez?: [number, number, number, number]; steps?: number }

const lanes: Lane[] = [
  { name: 'linear', css: 'linear', bez: [0, 0, 1, 1] },
  { name: 'ease', css: 'ease', bez: [0.25, 0.1, 0.25, 1] },
  { name: 'ease-in', css: 'ease-in', bez: [0.42, 0, 1, 1] },
  { name: 'ease-out', css: 'ease-out', bez: [0, 0, 0.58, 1] },
  { name: 'ease-in-out', css: 'ease-in-out', bez: [0.42, 0, 0.58, 1] },
  { name: 'cubic-bezier (rebote)', css: 'cubic-bezier(0.68, -0.55, 0.27, 1.55)', bez: [0.68, -0.55, 0.27, 1.55] },
  { name: 'steps(5)', css: 'steps(5, end)', steps: 5 },
]
const raceOn = ref(false)

function curvePath(l: Lane): string {
  if (l.bez) {
    const [x1, y1, x2, y2] = l.bez
    return `M0,100 C${x1 * 100},${100 - y1 * 100} ${x2 * 100},${100 - y2 * 100} 100,0`
  }
  const n = l.steps ?? 1
  let d = 'M0,100'
  for (let i = 0; i < n; i++) {
    d += ` H${((i + 1) / n) * 100} V${100 - ((i + 1) / n) * 100}`
  }
  return d
}

const staggerOn = ref(false)

const multiOn = ref(false)

interface EvEntry { type: string; text: string }
const evOn = ref(false)
const evLog = ref<EvEntry[]>([])

function logEvent(type: string, e: TransitionEvent) {
  evLog.value.unshift({
    type,
    text: ` ${e.propertyName} · ${e.elapsedTime.toFixed(2)}s`,
  })
  if (evLog.value.length > 10) evLog.value.pop()
}

const switchOn = ref(false)
const accOpen = ref(false)
const popOn = ref(false)
</script>
<style scoped>
.stage-center {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}

.center-row { display: flex; justify-content: center; margin-top: 1.2rem; }

.playground-output { display: flex; flex-direction: column; gap: 1rem; }

.btn-toggle-group {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.control-block { margin-bottom: 0.4rem; }

.demo-btn {
  padding: 0.4rem 0.9rem;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: monospace;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;
}

.demo-btn.active,
.demo-btn:hover {
  background-color: var(--color-css);
  border-color: var(--color-css);
  color: #fff;
}

.run-btn {
  padding: 0.55rem 1.2rem;
  border-radius: 8px;
  border: none;
  background: var(--color-css);
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: transform 0.15s, filter 0.2s;
}

.run-btn:hover { transform: translateY(-1px); filter: brightness(1.15); }

.seg-btn {
  padding: 0.5rem 0.9rem;
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.15);
  background: rgba(255,255,255,0.04);
  color: var(--text-secondary);
  font-size: 0.82rem;
  font-family: inherit;
  cursor: pointer;
}

.seg-btn:hover { color: var(--text-primary); border-color: var(--color-css); }

.demo-note {
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-align: center;
  margin: 0;
}

.slider-list { display: flex; flex-direction: column; gap: 0.7rem; margin-top: 0.6rem; }

.slider-row {
  display: grid;
  grid-template-columns: 80px 1fr 55px;
  align-items: center;
  gap: 0.8rem;
  font-size: 0.85rem;
}

.slider-name { font-family: monospace; color: var(--text-primary); font-size: 0.82rem; display: block; margin-bottom: 0.4rem; }
.slider-row .slider-name { margin-bottom: 0; }
.slider-value { font-family: monospace; color: var(--color-css); text-align: right; font-size: 0.85rem; }
.slider-input { width: 100%; accent-color: var(--color-css); cursor: pointer; }

.anatomy {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.chip {
  display: flex;
  flex-direction: column;
  padding: 0.45rem 0.8rem;
  border-radius: 8px;
  border: 1px solid;
  font-family: monospace;
  font-size: 0.82rem;
  font-weight: 700;
}

.chip small { font-weight: 400; font-size: 0.68rem; opacity: 0.8; }

.c-prop { color: #818cf8; background: rgba(99,102,241,0.1); border-color: rgba(99,102,241,0.35); }
.c-dur { color: #34d399; background: rgba(52,211,153,0.1); border-color: rgba(52,211,153,0.35); }
.c-time { color: #fbbf24; background: rgba(251,191,36,0.1); border-color: rgba(251,191,36,0.35); }
.c-delay { color: #f87171; background: rgba(248,113,113,0.1); border-color: rgba(248,113,113,0.35); }

.pg-stage {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 240px;
  overflow: hidden;
}

.pg-box {
  height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 700;
}

.pg-actions { display: flex; justify-content: center; padding: 0 1rem 1rem; }

.three-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.three-item {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
}

.three-item figcaption { font-size: 0.7rem; text-align: center; }

.three-stage { display: grid; place-items: center; height: 110px; }

.prop-box {
  width: 70px;
  height: 70px;
  background: #6366f1;
  border-radius: 8px;
}

.prop-box.on {
  background: #f97316;
  border-radius: 50%;
}

.lane-list, .race-list { display: flex; flex-direction: column; gap: 0.7rem; }

.lane, .race-row {
  display: grid;
  grid-template-columns: 52px 1fr;
  align-items: center;
  gap: 0.8rem;
}

.race-row { grid-template-columns: 190px 1fr; }

.lane-name, .race-name { font-family: monospace; font-size: 0.78rem; color: var(--text-primary); }

.race-info { display: flex; align-items: center; gap: 0.6rem; min-width: 0; }
.race-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.curve { flex-shrink: 0; width: 38px; height: 38px; }
.curve-box { fill: rgba(255,255,255,0.03); stroke: rgba(255,255,255,0.18); stroke-width: 1; }
.curve-path { fill: none; stroke: var(--color-css); stroke-width: 5; stroke-linejoin: round; }

.lane-track {
  position: relative;
  height: 26px;
  border-radius: 999px;
  background: rgba(255,255,255,0.05);
  overflow: hidden;
}

.runner {
  position: absolute;
  inset: 0;
  transform: translateX(calc(-100% + 26px));
  transition-property: transform;
}

.runner::after {
  content: '';
  position: absolute;
  right: 0;
  top: 0;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-css), #a855f7);
}

.runner.go { transform: translateX(0); }

.stagger {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 0.5rem;
  height: 140px;
}

.stagger-bar {
  width: 38px;
  height: 60px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 0.3rem;
  border-radius: 8px;
  background: linear-gradient(180deg, var(--color-css), #a855f7);
  transform: translateY(0);
  transition: transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.stagger-bar span { font-family: monospace; font-size: 0.6rem; color: #fff; }
.stagger-bar.up { transform: translateY(-50px); }

.multi-box {
  width: 150px;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  text-align: center;
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  background: #6366f1;
  border-radius: 8px;
  transition:
    background-color 0.3s ease,
    transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1),
    border-radius 1.4s ease-in-out 0.2s;
}

.multi-box.on {
  background: #f97316;
  transform: rotate(180deg) scale(1.1);
  border-radius: 50%;
}

.multi-box span { transition: transform 0.8s; }
.multi-box.on span { transform: rotate(180deg); }

.demo-card { display: flex; flex-direction: column; gap: 0.8rem; }
.demo-row { display: flex; flex-wrap: wrap; gap: 0.7rem; align-items: center; }

.ev-stage {
  display: flex;
  align-items: center;
  height: 90px;
  padding: 0 0.5rem;
  border-radius: 8px;
  background: rgba(0,0,0,0.2);
  overflow: hidden;
}

.ev-box {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  background: #6366f1;
  transition: transform 1s ease, background-color 0.5s ease 0.2s;
}

.ev-box.on { transform: translateX(220px); background: #f97316; }

.log-box {
  background: rgba(0,0,0,0.3);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 8px;
  padding: 0.6rem 0.9rem;
  font-family: monospace;
  font-size: 0.78rem;
  min-height: 7rem;
  max-height: 14rem;
  overflow-y: auto;
}

.log-empty { color: var(--text-secondary); opacity: 0.7; font-size: 0.82rem; }
.log-line { line-height: 1.8; color: var(--text-secondary); }
.log-type { display: inline-block; min-width: 8.5rem; font-weight: 700; }

.ev-transitionrun .log-type { color: #93c5fd; }
.ev-transitionstart .log-type { color: #fbbf24; }
.ev-transitionend .log-type { color: #34d399; }
.ev-transitioncancel .log-type { color: #f87171; }

.fill-btn {
  position: relative;
  z-index: 0;
  overflow: hidden;
  padding: 0.7rem 1.8rem;
  border: 2px solid #6366f1;
  border-radius: 8px;
  background: transparent;
  color: #818cf8;
  font-weight: 700;
  cursor: pointer;
  transition: color 0.3s;
}

.fill-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  background: #6366f1;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s ease;
  z-index: -1;
}

.fill-btn:hover,
.fill-btn:focus-visible { color: #fff; }

.fill-btn:hover::before,
.fill-btn:focus-visible::before { transform: scaleX(1); }

.ul-link {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--text-primary);
  text-decoration: none;
  padding-bottom: 3px;
  background: linear-gradient(currentColor, currentColor) left bottom / 0% 2px no-repeat;
  transition: background-size 0.35s ease;
}

.ul-link:hover,
.ul-link:focus-visible { background-size: 100% 2px; }

.switch {
  width: 56px;
  height: 30px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: #475569;
  cursor: pointer;
  transition: background-color 0.25s;
}

.knob {
  display: block;
  width: 24px;
  height: 24px;
  margin: 3px;
  border-radius: 50%;
  background: #fff;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.switch.on { background: #22c55e; }
.switch.on .knob { transform: translateX(26px); }

.acc {
  border: 1px solid var(--border-color);
  border-radius: 10px;
  overflow: hidden;
}

.acc-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  padding: 0.8rem 1rem;
  border: none;
  background: rgba(255,255,255,0.04);
  color: var(--text-primary);
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.acc-icon { transition: transform 0.3s; color: var(--color-css); }
.acc-icon.open { transform: rotate(180deg); }

.acc-body {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s ease;
}

.acc-body.open { grid-template-rows: 1fr; }

.acc-inner { overflow: hidden; }
.acc-inner p { margin: 0; padding: 0.9rem 1rem; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.6; }

.pop-slot { min-height: 120px; display: flex; align-items: center; justify-content: center; }

.pop {
  display: none;
  flex-direction: column;
  gap: 0.3rem;
  max-width: 260px;
  padding: 1rem 1.2rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #1e1b4b, #4338ca);
  color: #fff;
  font-size: 0.82rem;
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.4s,
    transform 0.4s,
    display 0.4s allow-discrete;
}

.pop.show {
  display: flex;
  opacity: 1;
  transform: none;

  @starting-style {
    opacity: 0;
    transform: translateY(20px);
  }
}

@property --angulo {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.grad-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 220px;
  height: 110px;
  border-radius: 12px;
  color: #fff;
  font-weight: 700;
  background: linear-gradient(var(--angulo), #6366f1, #f97316);
  transition: --angulo 0.8s ease;
  outline: none;
  cursor: pointer;
}

.grad-box:hover,
.grad-box:focus-visible { --angulo: 180deg; }

.where-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1.2rem;
}

.where-item {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.7rem;
}

.where-item figcaption { font-size: 0.75rem; text-align: center; line-height: 1.6; }

.where-box {
  width: 100%;
  max-width: 150px;
  height: 90px;
  border-radius: 10px;
  background: #6366f1;
  outline: none;
  cursor: pointer;
}

.w-bad:hover,
.w-bad:focus-visible {
  background: #f97316;
  transition: background-color 1s;
}

.w-good { transition: background-color 1s; }

.w-good:hover,
.w-good:focus-visible { background: #f97316; }

@media (prefers-reduced-motion: reduce) {
  .runner,
  .stagger-bar,
  .multi-box,
  .ev-box,
  .knob,
  .acc-body,
  .pop { transition-duration: 0.01ms !important; transition-delay: 0s !important; }
}

@media (max-width: 700px) {
  .race-row { grid-template-columns: 1fr; gap: 0.3rem; }
  .slider-row { grid-template-columns: 70px 1fr 50px; }
}
</style>
