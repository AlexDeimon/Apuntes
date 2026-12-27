import { createRouter, createWebHashHistory } from 'vue-router'
import { useEditorStore } from '@/stores/editor'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/MainView.vue'),
    },
    {
      path: '/html/inicio',
      name: 'html-inicio',
      component: () => import('@/views/HTML/InicioHTML.vue'),
    },
    {
      path: '/html/titulosParrafos',
      name: 'html-titulosParrafos',
      component: () => import('@/views/HTML/TitulosParrafos.vue'),
    },
    {
      path: '/html/bloqueLinea',
      name: 'html-bloqueLinea',
      component: () => import('@/views/HTML/BloqueLinea.vue'),
    },
    {
      path: '/html/secciones',
      name: 'html-secciones',
      component: () => import('@/views/HTML/SeccionContenido.vue'),
    },
    {
      path: '/html/enlaces',
      name: 'html-enlaces',
      component: () => import('@/views/HTML/EnlacesHTML.vue'),
    },
    {
      path: '/html/listas',
      name: 'html-listas',
      component: () => import('@/views/HTML/ListasHTML.vue'),
    },
    {
      path: '/html/tablas',
      name: 'html-tablas',
      component: () => import('@/views/HTML/TablasHTML.vue'),
    },
    {
      path: '/html/formularios',
      name: 'html-formularios',
      component: () => import('@/views/HTML/FormulariosHTML.vue'),
    },
    {
      path: '/html/embebido',
      name: 'html-embebido',
      component: () => import('@/views/HTML/EmbebidoHTML.vue'),
    },
    {
      path: '/html/meta',
      name: 'html-meta',
      component: () => import('@/views/HTML/MetaHTML.vue'),
    },
    {
      path: '/html/interactivos',
      name: 'html-interactivos',
      component: () => import('@/views/HTML/ElementosInteractivosHTML.vue'),
    },
    {
      path: '/css/fundamentos',
      name: 'css-fundamentos',
      component: () => import('@/views/CSS/FundamentosCSS.vue'),
    },
    {
      path: '/css/medidas',
      name: 'css-medidas',
      component: () => import('@/views/CSS/MedidasCSS.vue'),
    },
    {
      path: '/css/boxmodel',
      name: 'css-boxmodel',
      component: () => import('@/views/CSS/BoxModelCSS.vue'),
    },
    {
      path: '/css/boxalignment',
      name: 'css-boxalignment',
      component: () => import('@/views/CSS/BoxAlignmentCSS.vue'),
    },
    {
      path: '/css/position',
      name: 'css-position',
      component: () => import('@/views/CSS/PositionCSS.vue'),
    },
    {
      path: '/css/texto',
      name: 'css-texto',
      component: () => import('@/views/CSS/TextoCSS.vue'),
    },
    {
      path: '/css/visual',
      name: 'css-visual',
      component: () => import('@/views/CSS/VisualCSS.vue'),
    },
    {
      path: '/css/background',
      name: 'css-background',
      component: () => import('@/views/CSS/BackgroundCSS.vue'),
    },
    {
      path: '/css/pseudo',
      name: 'css-pseudo',
      component: () => import('@/views/CSS/PseudoCSS.vue'),
    },
    {
      path: '/css/enlaces',
      name: 'css-enlaces',
      component: () => import('@/views/CSS/EnlacesCSS.vue'),
    },
    {
      path: '/css/listas',
      name: 'css-listas',
      component: () => import('@/views/CSS/ListasCSS.vue'),
    },
    {
      path: '/css/formularios',
      name: 'css-formularios',
      component: () => import('@/views/CSS/FormulariosCSS.vue'),
    },
    {
      path: '/css/tablas',
      name: 'css-tablas',
      component: () => import('@/views/CSS/TablasCSS.vue'),
    },
    {
      path: '/css/filtros',
      name: 'css-filtros',
      component: () => import('@/views/CSS/FiltrosCSS.vue'),
    },
    {
      path: '/css/clippath',
      name: 'css-clippath',
      component: () => import('@/views/CSS/ClipPathCSS.vue'),
    },
    {
      path: '/css/transform',
      name: 'css-transform',
      component: () => import('@/views/CSS/TransformCSS.vue'),
    },
    {
      path: '/css/transition',
      name: 'css-transition',
      component: () => import('@/views/CSS/TransitionCSS.vue'),
    },
    {
      path: '/js/fundamentos',
      name: 'js-fundamentos',
      component: () => import('@/views/JavaScript/FundamentosJS.vue'),
    },
    {
      path: '/js/strings',
      name: 'js-strings',
      component: () => import('@/views/JavaScript/StringsJS.vue'),
    },
    {
      path: '/js/math',
      name: 'js-math',
      component: () => import('@/views/JavaScript/MathJS.vue'),
    },
    {
      path: '/js/condicionales',
      name: 'js-condicionales',
      component: () => import('@/views/JavaScript/CondicionalesJS.vue'),
    },
    {
      path: '/js/bucles',
      name: 'js-bucles',
      component: () => import('@/views/JavaScript/BuclesJS.vue'),
    },
    {
      path: '/js/arrays',
      name: 'js-arrays',
      component: () => import('@/views/JavaScript/ArraysJS.vue'),
    },
    {
      path: '/js/spreadrest',
      name: 'js-spreadrest',
      component: () => import('@/views/JavaScript/SpreadRestJS.vue'),
    },
    {
      path: '/js/regex',
      name: 'js-regex',
      component: () => import('@/views/JavaScript/RegexJS.vue'),
    },
    {
      path: '/js/poo',
      name: 'js-poo',
      component: () => import('@/views/JavaScript/POOJS.vue'),
    },
    {
      path: '/js/dom',
      name: 'js-dom',
      component: () => import('@/views/JavaScript/DOMJS.vue'),
    },
    {
      path: '/js/eventos',
      name: 'js-eventos',
      component: () => import('@/views/JavaScript/EventosJS.vue'),
    },
    {
      path: '/js/objetosNativos',
      name: 'js-objetosNativos',
      component: () => import('@/views/JavaScript/ObjetosNativosJS.vue'),
    },
    {
      path: '/js/callbacks',
      name: 'js-callbacks',
      component: () => import('@/views/JavaScript/CallbacksJS.vue'),
    },
    {
      path: '/js/promesas',
      name: 'js-promesas',
      component: () => import('@/views/JavaScript/PromesasJS.vue'),
    },
    {
      path: '/js/asyncawait',
      name: 'js-asyncawait',
      component: () => import('@/views/JavaScript/AsyncAwaitJS.vue'),
    },
    {
      path: '/js/ajax',
      name: 'js-ajax',
      component: () => import('@/views/JavaScript/AjaxJS.vue'),
    },
    {
      path: '/js/axios',
      name: 'js-axios',
      component: () => import('@/views/JavaScript/AxiosJS.vue'),
    },
    {
      path: '/bootstrap/inicio',
      name: 'bootstrap-inicio',
      component: () => import('@/views/Bootstrap/InicioBootstrap.vue'),
    },
    {
      path: '/bootstrap/grid',
      name: 'bootstrap-grid',
      component: () => import('@/views/Bootstrap/GridBootstrap.vue'),
    },
    {
      path: '/bootstrap/imagenes',
      name: 'bootstrap-imagenes',
      component: () => import('@/views/Bootstrap/ImagenesBootstrap.vue'),
    },
    {
      path: '/bootstrap/tablas',
      name: 'bootstrap-tablas',
      component: () => import('@/views/Bootstrap/TablasBootstrap.vue'),
    },
    {
      path: '/bootstrap/botones',
      name: 'bootstrap-botones',
      component: () => import('@/views/Bootstrap/BotonesBootstrap.vue'),
    },
    {
      path: '/bootstrap/listgroup',
      name: 'bootstrap-listgroup',
      component: () => import('@/views/Bootstrap/ListGroupBootstrap.vue'),
    },
    {
      path: '/bootstrap/cards',
      name: 'bootstrap-cards',
      component: () => import('@/views/Bootstrap/CardsBootstrap.vue'),
    },
    {
      path: '/bootstrap/carrusel',
      name: 'bootstrap-carrusel',
      component: () => import('@/views/Bootstrap/CarruselBootstrap.vue'),
    },
    {
      path: '/bootstrap/collapse',
      name: 'bootstrap-collapse',
      component: () => import('@/views/Bootstrap/CollapseBootstrap.vue'),
    },
    {
      path: '/bootstrap/dropdown',
      name: 'bootstrap-dropdown',
      component: () => import('@/views/Bootstrap/DropdownBootstrap.vue'),
    },
    {
      path: '/bootstrap/formularios',
      name: 'bootstrap-formularios',
      component: () => import('@/views/Bootstrap/FormulariosBootstrap.vue'),
    },
    {
      path: '/bootstrap/modal',
      name: 'bootstrap-modal',
      component: () => import('@/views/Bootstrap/ModalBootstrap.vue'),
    },
    {
      path: '/bootstrap/navbar',
      name: 'bootstrap-navbar',
      component: () => import('@/views/Bootstrap/NavbarBootstrap.vue'),
    },
    {
      path: '/bootstrap/progress',
      name: 'bootstrap-progress',
      component: () => import('@/views/Bootstrap/ProgressBootstrap.vue'),
    },
    {
      path: '/typescript/inicio',
      name: 'typescript-inicio',
      component: () => import('@/views/TypeScript/InicioTS.vue'),
    },
    {
      path: '/typescript/inferencia',
      name: 'typescript-inferencia',
      component: () => import('@/views/TypeScript/InferenciaTS.vue'),
    },
    {
      path: '/typescript/tipos',
      name: 'typescript-tipos',
      component: () => import('@/views/TypeScript/TiposDatosTS.vue'),
    },
    {
      path: '/typescript/funciones',
      name: 'typescript-funciones',
      component: () => import('@/views/TypeScript/FuncionesTS.vue'),
    },
    {
      path: '/typescript/arrays',
      name: 'typescript-arrays',
      component: () => import('@/views/TypeScript/ArraysTS.vue'),
    },
    {
      path: '/typescript/enums',
      name: 'typescript-enums',
      component: () => import('@/views/TypeScript/EnumsTS.vue'),
    },
    {
      path: '/typescript/poo',
      name: 'typescript-poo',
      component: () => import('@/views/TypeScript/POOTS.vue'),
    },
    {
      path: '/typescript/genericos',
      name: 'typescript-genericos',
      component: () => import('@/views/TypeScript/GenericosTS.vue'),
    },
    {
      path: '/typescript/utilidad',
      name: 'typescript-utilidad',
      component: () => import('@/views/TypeScript/TiposUtilidadTS.vue'),
    },
    {
      path: '/typescript/narrowing',
      name: 'typescript-narrowing',
      component: () => import('@/views/TypeScript/NarrowingTS.vue'),
    },
    {
      path: '/typescript/tiposavanzados',
      name: 'typescript-tiposavanzados',
      component: () => import('@/views/TypeScript/TiposAvanzadosTS.vue'),
    },
    {
      path: '/nodejs/inicio',
      name: 'nodejs-inicio',
      component: () => import('@/views/Node/InicioNode.vue'),
    },
    {
      path: '/nodejs/filesystem',
      name: 'nodejs-filesystem',
      component: () => import('@/views/Node/FileSystemNode.vue'),
    },
    {
      path: '/nodejs/path',
      name: 'nodejs-path',
      component: () => import('@/views/Node/PathNode.vue'),
    },
    {
      path: '/nodejs/process',
      name: 'nodejs-process',
      component: () => import('@/views/Node/ProcessNode.vue'),
    },
    {
      path: '/nodejs/npm',
      name: 'nodejs-npm',
      component: () => import('@/views/Node/NPMNode.vue'),
    },
    {
      path: '/nodejs/envvars',
      name: 'nodejs-envvars',
      component: () => import('@/views/Node/EnvVarsNode.vue'),
    },
    {
      path: '/nodejs/http',
      name: 'nodejs-http',
      component: () => import('@/views/Node/HTTPNode.vue'),
    },
    {
      path: '/nodejs/express',
      name: 'nodejs-express',
      component: () => import('@/views/Node/ExpressNode.vue'),
    },
    {
      path: '/nodejs/apirest',
      name: 'nodejs-apirest',
      component: () => import('@/views/Node/ApiRestNode.vue'),
    },
    {
      path: '/nodejs/zod',
      name: 'nodejs-zod',
      component: () => import('@/views/Node/ZodNode.vue'),
    },
    {
      path: '/nodejs/cors',
      name: 'nodejs-cors',
      component: () => import('@/views/Node/CORSNode.vue'),
    },
    {
      path: '/nodejs/websocket',
      name: 'nodejs-websocket',
      component: () => import('@/views/Node/WebSocketNode.vue'),
    },
  ],
})

router.beforeEach((to, from, next) => {
  const store = useEditorStore()

  if (to.path === '/') {
    store.syncTabFromRoute(to.path)
    next()
  } else {
    // Check if the route corresponds to an open tab
    if (store.syncTabFromRoute(to.path)) {
      next()
    } else {
      // If not open, redirect to home structure
      next('/')
    }
  }
})

export default router
