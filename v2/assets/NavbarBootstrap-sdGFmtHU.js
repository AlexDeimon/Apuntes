import{C as l}from"./CodeBlock-BoKa0IVF.js";import{R as y}from"./ReferenceSection-C7tkOOjN.js";import{d as S,r as b,h as g,c as o,b as n,e as t,f as r,a as s,F as I,l as B,j as v,t as k,g as f,o as i,_ as E}from"./index-C5z_0Dfb.js";const L={class:"module-content"},M={class:"topic-section"},N={class:"cards-grid"},j={class:"card recommended"},q={class:"topic-section"},T={class:"cards-grid"},A={class:"card info"},D={class:"preview-container"},z={class:"preview-content"},P={class:"btn-toggle-group"},$=["onClick"],R={class:"nb-brand"},V={class:"topic-section"},F={class:"cards-grid"},H={class:"card info"},O={class:"preview-container"},J={class:"preview-content"},W={class:"btn-toggle-group"},G={key:0,class:"navbar-preview nb-dark"},K={class:"nb-links"},Q={class:"nb-dropdown-wrap"},U={key:0,class:"nb-dropdown-menu"},X={key:1,class:"navbar-preview nb-dark"},Y={key:2,class:"navbar-preview nb-dark"},Z={class:"cards-grid"},_={class:"card info"},aa={class:"card info"},na={class:"topic-section"},ea={class:"cards-grid"},sa={class:"card info"},da={class:"card info"},ta={class:"topic-section"},la={class:"cards-grid"},oa={class:"card info"},ia={class:"preview-container"},ra={class:"preview-content"},va={class:"btn-toggle-group"},ca={key:0,class:"container-demo-wrap"},fa={key:1,class:"container-demo-wrap"},ba={key:2,class:"navbar-preview nb-dark"},pa={key:3,class:"navbar-preview nb-dark"},ua={key:4,class:"navbar-preview nb-dark"},ma={class:"topic-section"},ga={class:"cards-grid"},ka={class:"card info"},xa=S({__name:"NavbarBootstrap",setup(ha){const p=b("dark"),c=b("dropdown"),u=b(!1),e=b("fluid"),x=g(()=>({fluid:`<nav class="navbar navbar-expand-lg bg-dark">
  <div class="container-fluid">...</div>
</nav>`,fixed:`<nav class="navbar navbar-expand-lg bg-dark">
  <div class="container">...</div>
</nav>`,left:`<div class="collapse navbar-collapse">
  <ul class="navbar-nav me-auto">...links...</ul>
  <ul class="navbar-nav">
    <li class="nav-item"><a class="nav-link" href="#">Login</a></li>
  </ul>
</div>`,right:`<div class="collapse navbar-collapse">
  <ul class="navbar-nav ms-auto">
    <li class="nav-item"><a class="nav-link" href="#">Inicio</a></li>
    <li class="nav-item"><a class="nav-link" href="#">Login</a></li>
  </ul>
</div>`,center:`<div class="collapse navbar-collapse">
  <ul class="navbar-nav mx-auto">...links...</ul>
  <button class="btn btn-outline-light">Login</button>
</div>`})[e.value]??""),h=[{key:"dark",label:"bg-dark"},{key:"primary",label:"bg-primary"},{key:"success",label:"bg-success"},{key:"light",label:"bg-light"},{key:"danger",label:"bg-danger"}],C={dark:{containerClass:"nb-dark",brandText:"MiSitio",code:'<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">'},primary:{containerClass:"nb-primary",brandText:"MiSitio",code:'<nav class="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">'},success:{containerClass:"nb-success",brandText:"MiSitio",code:'<nav class="navbar navbar-expand-lg bg-success" data-bs-theme="dark">'},light:{containerClass:"nb-light",brandText:"MiSitio",code:'<nav class="navbar navbar-expand-lg bg-light" data-bs-theme="light">'},danger:{containerClass:"nb-danger",brandText:"MiSitio",code:'<nav class="navbar navbar-expand-lg bg-danger" data-bs-theme="dark">'}},m=g(()=>C[p.value]);return(w,a)=>(i(),o("div",L,[a[49]||(a[49]=n("div",{class:"header-section"},[n("h1",{class:"main-title bootstrap"},"Navbar"),n("p",{class:"subtitle"},"Barra de navegación responsiva con soporte para branding, links, formularios, dropdowns y colapso en dispositivos móviles.")],-1)),n("section",M,[a[11]||(a[11]=n("h2",{class:"section-title bootstrap"},"Estructura Básica",-1)),a[12]||(a[12]=n("p",{class:"section-desc"},[r("La navbar de Bootstrap se construye con el elemento "),n("code",null,"nav"),r(" y una serie de clases. Requiere "),n("code",null,".navbar-expand{-sm|-md|-lg|-xl|-xxl}"),r(" para indicar el breakpoint en el que el menú debe expandirse.")],-1)),n("div",N,[a[10]||(a[10]=s('<div class="card info" data-v-6d326fff><div class="card-header" data-v-6d326fff><h3 data-v-6d326fff>Componentes de una Navbar</h3></div><ul class="def-list" data-v-6d326fff><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar:</span> Contenedor principal. Siempre requerido.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-expand-{bp}:</span> Define el breakpoint de expansión. <code data-v-6d326fff>lg</code> significa que el menú es horizontal en pantallas large y colapsa debajo de eso.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-brand:</span> Logotipo o nombre del sitio. Puede ser texto o imagen.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-toggler:</span> El botón hamburguesa visible en móvil.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.collapse.navbar-collapse:</span> Contenedor del menú que se oculta/muestra. Se enlaza con el toggler vía <code data-v-6d326fff>data-bs-target</code>.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-nav:</span> Lista de enlaces de navegación.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.nav-item / .nav-link:</span> Elemento e hipervínculo de cada item del menú.</li></ul></div>',1)),n("div",j,[a[9]||(a[9]=n("div",{class:"card-header"},[n("h3",null,"Navbar Mínima Funcional")],-1)),t(l,{language:"html",code:`<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
  <div class="container-fluid">
    <!-- Logotipo / Nombre del sitio -->
    <a class="navbar-brand" href="#">MiSitio</a>
    <!-- Botón hamburguesa (solo visible en móvil) -->
    <button class="navbar-toggler" type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
            aria-controls="navMenu"
            aria-expanded="false"
            aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <!-- Contenido colapsable -->
    <div class="collapse navbar-collapse" id="navMenu">
      <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="#">Inicio</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="#">Servicios</a>
        </li>
        <li class="nav-item">
          <a class="nav-link disabled" href="#" aria-disabled="true">Inactivo</a>
        </li>
      </ul>
    </div>
  </div>
</nav>`})])])]),a[50]||(a[50]=n("hr",{class:"divider"},null,-1)),n("section",q,[a[17]||(a[17]=n("h2",{class:"section-title bootstrap"},"Temas de Color",-1)),a[18]||(a[18]=n("p",{class:"section-desc"},[r("Bootstrap 5.3 introduce el atributo "),n("code",null,"data-bs-theme"),r(" como la forma moderna de controlar el color de la navbar. Las clases "),n("code",null,".navbar-light"),r(" y "),n("code",null,".navbar-dark"),r(" están "),n("strong",null,"deprecadas desde la 5.3"),r(": todavía funcionan, pero se recomienda migrar al nuevo sistema, que es más flexible.")],-1)),n("div",T,[n("div",A,[a[13]||(a[13]=n("div",{class:"card-header"},[n("h3",null,"Con data-bs-theme (BS 5.3+)")],-1)),a[14]||(a[14]=n("p",null,"Nuevo en Bootstrap 5.3: usar el atributo HTML en lugar de clases para definir el tema de color de componentes.",-1)),t(l,{language:"html",code:`<!-- Tema oscuro (nuevo método BS 5.3) -->
<nav class="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
  ...
</nav>

<!-- Tema claro (nuevo método BS 5.3) -->
<nav class="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="light">
  ...
</nav>

<!-- Con color de utilidad: el texto se ajusta con data-bs-theme -->
<nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">...</nav>
<nav class="navbar navbar-expand-lg bg-light" data-bs-theme="light">...</nav>
<nav class="navbar navbar-expand-lg bg-primary" data-bs-theme="dark">...</nav>
<nav class="navbar navbar-expand-lg bg-success" data-bs-theme="dark">...</nav>
<nav class="navbar navbar-expand-lg bg-danger" data-bs-theme="dark">...</nav>

<!-- Método antiguo (DEPRECADO en 5.3, evitar en proyectos nuevos) -->
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">...</nav>
<nav class="navbar navbar-expand-lg navbar-light bg-light">...</nav>`})]),n("div",D,[a[16]||(a[16]=n("div",{class:"preview-header"},"Demo: Variantes de Color",-1)),n("div",z,[n("div",P,[(i(),o(I,null,B(h,d=>n("button",{key:d.key,class:v(["demo-btn",{active:p.value===d.key}]),onClick:Ca=>p.value=d.key},k(d.label),11,$)),64))]),n("div",{class:v(["navbar-preview",m.value.containerClass])},[n("div",R,k(m.value.brandText),1),a[15]||(a[15]=s('<div class="nb-links" data-v-6d326fff><a class="nb-link nb-active" href="#" data-v-6d326fff>Inicio</a><a class="nb-link" href="#" data-v-6d326fff>Servicios</a><a class="nb-link" href="#" data-v-6d326fff>Contacto</a></div><div class="nb-toggler" data-v-6d326fff>☰</div>',2))],2),t(l,{language:"html",code:m.value.code},null,8,["code"])])])])]),a[51]||(a[51]=n("hr",{class:"divider"},null,-1)),n("section",V,[a[29]||(a[29]=n("h2",{class:"section-title bootstrap"},"Contenido en la Navbar",-1)),a[30]||(a[30]=n("p",{class:"section-desc"},"La navbar puede incluir mucho más que simples links: formularios de búsqueda, dropdowns, texto, botones e incluso imágenes como logotipo.",-1)),n("div",F,[n("div",H,[a[19]||(a[19]=n("div",{class:"card-header"},[n("h3",null,"Dropdown en la Navbar")],-1)),t(l,{language:"html",code:`<ul class="navbar-nav ms-auto">
  <!-- Link simple -->
  <li class="nav-item">
    <a class="nav-link" href="#">Inicio</a>
  </li>

  <!-- Dropdown -->
  <li class="nav-item dropdown">
    <a class="nav-link dropdown-toggle" href="#" role="button"
       data-bs-toggle="dropdown" aria-expanded="false">
      Productos
    </a>
    <ul class="dropdown-menu dropdown-menu-end">
      <li><a class="dropdown-item" href="#">Electrónica</a></li>
      <li><a class="dropdown-item" href="#">Ropa</a></li>
      <li><hr class="dropdown-divider"></li>
      <li><a class="dropdown-item" href="#">Ver todo</a></li>
    </ul>
  </li>
</ul>`})]),n("div",O,[a[25]||(a[25]=n("div",{class:"preview-header"},"Demo: Contenido de Navbar",-1)),n("div",J,[n("div",W,[n("button",{class:v(["demo-btn",{active:c.value==="dropdown"}]),onClick:a[0]||(a[0]=d=>c.value="dropdown")},"Dropdown",2),n("button",{class:v(["demo-btn",{active:c.value==="search"}]),onClick:a[1]||(a[1]=d=>c.value="search")},"Búsqueda",2),n("button",{class:v(["demo-btn",{active:c.value==="text"}]),onClick:a[2]||(a[2]=d=>c.value="text")},"Texto + Botón",2)]),c.value==="dropdown"?(i(),o("div",G,[a[22]||(a[22]=n("div",{class:"nb-brand"},"MiApp",-1)),n("div",K,[a[21]||(a[21]=n("a",{class:"nb-link nb-active"},"Inicio",-1)),n("div",Q,[n("button",{class:"nb-link nb-dropdown-btn",onClick:a[3]||(a[3]=d=>u.value=!u.value)},"Productos ▾"),u.value?(i(),o("div",U,a[20]||(a[20]=[n("a",{class:"nb-dd-item"},"Electrónica",-1),n("a",{class:"nb-dd-item"},"Ropa",-1),n("hr",{class:"nb-dd-divider"},null,-1),n("a",{class:"nb-dd-item"},"Ver todo",-1)]))):f("",!0)])])])):f("",!0),c.value==="search"?(i(),o("div",X,a[23]||(a[23]=[s('<div class="nb-brand" data-v-6d326fff>MiApp</div><div class="nb-links" data-v-6d326fff><a class="nb-link nb-active" data-v-6d326fff>Inicio</a></div><div class="nb-search-form" data-v-6d326fff><input type="text" class="nb-search-input" placeholder="Buscar..." data-v-6d326fff><button class="nb-search-btn" data-v-6d326fff>Buscar</button></div>',3)]))):f("",!0),c.value==="text"?(i(),o("div",Y,a[24]||(a[24]=[s('<div class="nb-brand" data-v-6d326fff>MiApp</div><div class="nb-links" data-v-6d326fff><a class="nb-link nb-active" data-v-6d326fff>Inicio</a></div><span class="nb-text" data-v-6d326fff>Bienvenido, Alex</span><button class="nb-btn-outline" data-v-6d326fff>Cerrar sesión</button>',4)]))):f("",!0)])])]),a[31]||(a[31]=n("br",null,null,-1)),a[32]||(a[32]=n("br",null,null,-1)),n("div",Z,[n("div",_,[a[26]||(a[26]=n("div",{class:"card-header"},[n("h3",null,"Logotipo con Imagen")],-1)),t(l,{language:"html",code:`<!-- Solo imagen como brand -->
<a class="navbar-brand" href="#">
  <img src="/logo.svg" alt="Logo" width="30" height="30">
</a>

<!-- Imagen + texto -->
<a class="navbar-brand" href="#">
  <img src="/logo.svg" alt="Logo"
       width="30" height="30"
       class="d-inline-block align-text-top">
  MiEmpresa
</a>`})]),n("div",aa,[a[27]||(a[27]=n("div",{class:"card-header"},[n("h3",null,"Texto y Botones")],-1)),t(l,{language:"html",code:`<div class="collapse navbar-collapse">
  <ul class="navbar-nav me-auto">
    <li class="nav-item"><a class="nav-link" href="#">Inicio</a></li>
  </ul>

  <!-- Texto en la navbar -->
  <span class="navbar-text me-3">
    Bienvenido, Alex
  </span>

  <!-- Botón (NO nav-link) -->
  <button class="btn btn-outline-light" type="button">
    Cerrar sesión
  </button>
</div>`}),a[28]||(a[28]=s('<div class="mini-navbar-preview" data-v-6d326fff><div class="nb-brand nb-brand-sm" data-v-6d326fff>MiApp</div><a class="nb-link nb-active nb-link-sm" href="#" data-v-6d326fff>Inicio</a><span class="nb-text-sm" data-v-6d326fff>Bienvenido, Alex</span><button class="nb-btn-outline nb-btn-sm" data-v-6d326fff>Cerrar sesión</button></div>',1))])])]),a[52]||(a[52]=n("hr",{class:"divider"},null,-1)),n("section",na,[a[35]||(a[35]=n("h2",{class:"section-title bootstrap"},"Posicionamiento",-1)),a[36]||(a[36]=n("p",{class:"section-desc"},"Bootstrap ofrece clases utilitarias para fijar la navbar en la parte superior o inferior de la pantalla, o para que se quede fija al hacer scroll.",-1)),n("div",ea,[n("div",sa,[a[33]||(a[33]=s('<div class="card-header" data-v-6d326fff><h3 data-v-6d326fff>Clases de Posición</h3></div><ul class="def-list" data-v-6d326fff><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.sticky-top:</span> La navbar se fija en la parte superior al hacer scroll, pero empieza en su posición natural en el documento. El contenido fluye normalmente. <strong data-v-6d326fff>Recomendado</strong>.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.fixed-top:</span> La navbar está siempre fija en la parte superior de la ventana (<code data-v-6d326fff>position: fixed</code>). Requiere agregar <code data-v-6d326fff>padding-top</code> al body para que no tape el contenido.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.fixed-bottom:</span> Igual que <code data-v-6d326fff>fixed-top</code> pero en la parte inferior.</li></ul>',2)),t(l,{language:"html",code:`<!-- Fija al hacer scroll (recomendado) -->
<nav class="navbar navbar-expand-lg bg-dark sticky-top">
  ...
</nav>

<!-- Siempre fija arriba (requiere padding en body) -->
<nav class="navbar navbar-expand-lg bg-dark fixed-top">
  ...
</nav>
<!-- En CSS: body { padding-top: 56px; } -->

<!-- Fija abajo -->
<nav class="navbar navbar-expand-lg bg-dark fixed-bottom">
  ...
</nav>`})]),n("div",da,[a[34]||(a[34]=s('<div class="card-header" data-v-6d326fff><h3 data-v-6d326fff>Breakpoints de Expansión</h3></div><p data-v-6d326fff>El sufijo en <code data-v-6d326fff>.navbar-expand-{bp}</code> controla en qué anchura el menú se muestra horizontal. Debajo de ese breakpoint, se muestra el botón hamburguesa.</p><ul class="def-list" data-v-6d326fff><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-expand (sin sufijo):</span> Siempre horizontal, nunca colapsa.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-expand-sm:</span> Horizontal desde 576px.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-expand-md:</span> Horizontal desde 768px.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-expand-lg:</span> Horizontal desde 992px. <strong data-v-6d326fff>El más común.</strong></li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-expand-xl:</span> Horizontal desde 1200px.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.navbar-expand-xxl:</span> Horizontal desde 1400px.</li></ul>',3)),t(l,{language:"html",code:`<!-- Colapsa debajo de 992px -->
<nav class="navbar navbar-expand-lg ...">

<!-- Colapsa debajo de 768px -->
<nav class="navbar navbar-expand-md ...">

<!-- Nunca colapsa -->
<nav class="navbar navbar-expand ...">`})])])]),a[53]||(a[53]=n("hr",{class:"divider"},null,-1)),n("section",ta,[a[44]||(a[44]=n("h2",{class:"section-title bootstrap"},"Contenedores en la Navbar",-1)),a[45]||(a[45]=n("p",{class:"section-desc"},"El contenedor interno de la navbar controla el ancho máximo del contenido y su centrado horizontal. Es un detalle clave para el layout de la navbar.",-1)),n("div",la,[n("div",oa,[a[37]||(a[37]=s('<div class="card-header" data-v-6d326fff><h3 data-v-6d326fff>.container vs .container-fluid</h3></div><ul class="def-list" data-v-6d326fff><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.container-fluid:</span> El contenido de la navbar ocupa el 100% del ancho.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.container:</span> El contenido de la navbar se limita al ancho máximo del breakpoint actual y se centra. Recomendado para sitios con layout centrado.</li><li data-v-6d326fff><span class="def-term" data-v-6d326fff>.container-{bp}:</span> Fluido hasta el breakpoint indicado, luego se comporta como <code data-v-6d326fff>.container</code>.</li></ul>',2)),t(l,{language:"html",code:`<!-- Navbar full width (todo el viewport) -->
<nav class="navbar navbar-expand-lg bg-dark">
  <div class="container-fluid">
    <a class="navbar-brand" href="#">Full Width</a>
  </div>
</nav>

<!-- Navbar con contenido centrado y ancho máximo -->
<nav class="navbar navbar-expand-lg bg-dark">
  <div class="container">
    <a class="navbar-brand" href="#">Centrada</a>
  </div>
</nav>`})]),n("div",ia,[a[43]||(a[43]=n("div",{class:"preview-header"},"Demo: Contenedores y Alineación",-1)),n("div",ra,[n("div",va,[n("button",{class:v(["demo-btn",{active:e.value==="fluid"}]),onClick:a[4]||(a[4]=d=>e.value="fluid")},"container-fluid",2),n("button",{class:v(["demo-btn",{active:e.value==="fixed"}]),onClick:a[5]||(a[5]=d=>e.value="fixed")},"container",2),n("button",{class:v(["demo-btn",{active:e.value==="left"}]),onClick:a[6]||(a[6]=d=>e.value="left")},"me-auto (izquierda)",2),n("button",{class:v(["demo-btn",{active:e.value==="right"}]),onClick:a[7]||(a[7]=d=>e.value="right")},"ms-auto (derecha)",2),n("button",{class:v(["demo-btn",{active:e.value==="center"}]),onClick:a[8]||(a[8]=d=>e.value="center")},"mx-auto (centro)",2)]),e.value==="fluid"?(i(),o("div",ca,a[38]||(a[38]=[s('<div class="navbar-preview nb-dark nb-preview-top" data-v-6d326fff><div class="nb-brand" data-v-6d326fff>MiSitio</div><div class="nb-links" data-v-6d326fff><a class="nb-link nb-active" data-v-6d326fff>Inicio</a><a class="nb-link" data-v-6d326fff>Sobre</a></div></div><div class="container-label" data-v-6d326fff>← contenido ocupa el 100% del ancho →</div>',2)]))):f("",!0),e.value==="fixed"?(i(),o("div",fa,a[39]||(a[39]=[s('<div class="navbar-preview nb-dark nb-preview-top" data-v-6d326fff><div class="nb-fixed-inner" data-v-6d326fff><div class="nb-brand" data-v-6d326fff>MiSitio</div><div class="nb-links" data-v-6d326fff><a class="nb-link nb-active" data-v-6d326fff>Inicio</a><a class="nb-link" data-v-6d326fff>Sobre</a></div></div></div><div class="container-label" data-v-6d326fff>← contenido centrado con max-width →</div>',2)]))):f("",!0),e.value==="left"?(i(),o("div",ba,a[40]||(a[40]=[s('<div class="nb-brand" data-v-6d326fff>MiSitio</div><div class="nb-links" data-v-6d326fff><a class="nb-link nb-active" data-v-6d326fff>Inicio</a><a class="nb-link" data-v-6d326fff>Productos</a></div><span class="align-badge" data-v-6d326fff>Login ← ms-auto</span>',3)]))):f("",!0),e.value==="right"?(i(),o("div",pa,a[41]||(a[41]=[s('<div class="nb-brand" data-v-6d326fff>MiSitio</div><span class="align-badge" data-v-6d326fff>ms-auto →</span><div class="nb-links" data-v-6d326fff><a class="nb-link nb-active" data-v-6d326fff>Inicio</a><a class="nb-link" data-v-6d326fff>Login</a></div>',3)]))):f("",!0),e.value==="center"?(i(),o("div",ua,a[42]||(a[42]=[s('<div class="nb-brand" data-v-6d326fff>MiSitio</div><div class="nb-links nb-links-center" data-v-6d326fff><a class="nb-link nb-active" data-v-6d326fff>Inicio</a><a class="nb-link" data-v-6d326fff>Nosotros</a></div><button class="nb-btn-outline nb-btn-sm" data-v-6d326fff>Login</button>',3)]))):f("",!0),t(l,{language:"html",code:x.value},null,8,["code"])])])])]),a[54]||(a[54]=n("hr",{class:"divider"},null,-1)),n("section",ma,[a[47]||(a[47]=n("h2",{class:"section-title bootstrap"},"Control vía JavaScript",-1)),a[48]||(a[48]=n("p",{class:"section-desc"},[r("Además de los atributos "),n("code",null,"data-bs-*"),r(", puedes controlar el comportamiento de la navbar programáticamente con la API de Bootstrap o con JavaScript puro para detectar scroll.")],-1)),n("div",ga,[n("div",ka,[a[46]||(a[46]=s('<div class="card-header" data-v-6d326fff><h3 data-v-6d326fff>API de Collapse</h3></div><p data-v-6d326fff>La navbar usa el componente Collapse de Bootstrap internamente. Puedes manipularlo vía JS. <strong data-v-6d326fff>Importante:</strong> por defecto, crear una instancia de Collapse (<code data-v-6d326fff>new Collapse()</code> o <code data-v-6d326fff>getOrCreateInstance()</code>) alterna el elemento de inmediato (opción <code data-v-6d326fff>toggle: true</code>). Para obtener la instancia sin abrir ni cerrar el menú, pasa <code data-v-6d326fff>{ toggle: false }</code>.</p>',2)),t(l,{language:"javascript",code:`// Obtener la instancia del collapse SIN alternarlo
const navCollapse = document.getElementById("navMenu");
const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse, {
  toggle: false,
});

// Métodos
bsCollapse.show();    // Abrir el menú
bsCollapse.hide();    // Cerrar el menú
bsCollapse.toggle();  // Alternar

// Cerrar el menú al hacer click en un link (útil en SPAs).
// Se usan solo los enlaces reales, no los toggles de dropdown.
document
  .querySelectorAll(".navbar-nav .nav-link:not(.dropdown-toggle)")
  .forEach((link) => {
    link.addEventListener("click", () => {
      // Solo si el menú está desplegado (vista móvil)
      if (navCollapse.classList.contains("show")) {
        bsCollapse.hide();
      }
    });
  });

// Eventos del collapse
navCollapse.addEventListener("show.bs.collapse", () => {
  console.log("El menú se está abriendo");
});
navCollapse.addEventListener("hidden.bs.collapse", () => {
  console.log("El menú está completamente cerrado");
});`})])])]),a[55]||(a[55]=n("hr",{class:"divider"},null,-1)),t(y,{references:[{techId:"bootstrap",moduleId:"dropdown",text:"Dropdown de Bootstrap"},{techId:"bootstrap",moduleId:"collapse",text:"Collapse de Bootstrap"},{techId:"js",moduleId:"eventos",text:"Eventos de JavaScript"}]})]))}}),Ia=E(xa,[["__scopeId","data-v-6d326fff"]]);export{Ia as default};
