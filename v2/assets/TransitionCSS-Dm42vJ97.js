import{d as Y,m as G,h as T,r as m,c as r,b as a,e as o,a as f,F as u,l as p,f as e,i as P,k as V,t,n as x,j as c,g as Q,w as K,o as d,_ as W}from"./index-DEWsVduY.js";import{C as l}from"./CodeBlock-D9hAd26e.js";import{R as Z}from"./ReferenceSection-BSFPRDcs.js";const aa={class:"module-content"},sa={class:"topic-section"},na={class:"cards-grid"},ea={class:"topic-section"},ta={class:"card info"},ia={class:"table-responsive"},oa={class:"custom-table"},la={class:"topic-section"},ra={class:"cards-grid"},da={class:"preview-container"},ca={class:"preview-content"},ua={class:"control-block"},pa={class:"btn-toggle-group"},va=["onClick"],ma={class:"control-block"},ba={class:"btn-toggle-group"},ga=["onClick"],fa={class:"slider-list"},ya={class:"slider-row"},wa={class:"slider-value"},xa={class:"slider-row"},ka={class:"slider-value"},ha={class:"playground-output"},Ca={class:"preview-container"},za={class:"preview-content pg-stage"},ja={class:"pg-actions"},Sa={class:"topic-section"},Ea={class:"cards-grid"},$a={class:"preview-container"},Ta={class:"preview-content"},qa={class:"three-grid"},Pa={class:"three-stage"},Va={class:"center-row"},Aa={class:"topic-section"},La={class:"cards-grid"},Na={class:"preview-container"},Ia={class:"preview-content"},Oa={class:"lane-list"},Da={class:"lane-name"},Ma={class:"lane-track"},Ra={class:"center-row"},_a={class:"topic-section"},Fa={class:"preview-container"},Ba={class:"preview-content"},Ua={class:"race-list"},Ha={class:"race-info"},Ja={class:"curve",viewBox:"-8 -8 116 116","aria-hidden":"true"},Xa=["d"],Ya={class:"race-name"},Ga={class:"lane-track"},Qa={class:"center-row"},Ka={class:"cards-grid"},Wa={class:"card info"},Za={class:"table-responsive"},as={class:"custom-table"},ss={class:"topic-section"},ns={class:"cards-grid"},es={class:"preview-container"},ts={class:"preview-content"},is={class:"stagger"},os={class:"center-row"},ls={class:"topic-section"},rs={class:"cards-grid"},ds={class:"preview-container"},cs={class:"preview-content stage-center"},us={class:"center-row"},ps={class:"topic-section"},vs={class:"cards-grid"},ms={class:"card demo-card"},bs={class:"ev-stage"},gs={class:"demo-row"},fs={class:"log-box"},ys={key:0,class:"log-empty"},ws={class:"log-type"},xs={class:"topic-section"},ks={class:"cards-grid"},hs={class:"cards-grid"},Cs={class:"preview-container"},zs={class:"preview-content stage-center"},js={class:"cards-grid"},Ss={class:"preview-container"},Es={class:"preview-content stage-center"},$s=["aria-checked"],Ts={class:"demo-note"},qs={class:"cards-grid"},Ps={class:"preview-container"},Vs={class:"preview-content"},As={class:"acc"},Ls=["aria-expanded"],Ns={class:"topic-section"},Is={class:"cards-grid"},Os={class:"preview-container"},Ds={class:"preview-content stage-center"},Ms={class:"pop-slot"},Rs={class:"cards-grid"},_s={class:"topic-section"},Fs={class:"card info"},Bs={class:"table-responsive"},Us={class:"custom-table"},Hs={class:"topic-section"},Js={class:"cards-grid"},Xs={class:"cards-grid"},Ys={class:"card recommended"},Gs={class:"topic-section"},Qs={class:"card info"},Ks={class:"table-responsive"},Ws={class:"custom-table"},Zs=Y({__name:"TransitionCSS",setup(an){const A=[{name:"transition-property",values:"all | none | lista de propiedades",initial:"all",desc:"Qué propiedades se animan."},{name:"transition-duration",values:"tiempo (s, ms)",initial:"0s",desc:"Cuánto dura. Con 0s no hay transición."},{name:"transition-timing-function",values:"ease, linear, cubic-bezier(), steps(), linear()",initial:"ease",desc:"Curva de aceleración."},{name:"transition-delay",values:"tiempo (s, ms), admite negativos",initial:"0s",desc:"Espera antes de empezar."},{name:"transition-behavior",values:"normal | allow-discrete",initial:"normal",desc:"Permite animar propiedades discretas como display."}],L=[{name:"linear",desc:"Velocidad constante, sin aceleración."},{name:"ease",desc:"Empieza lento, acelera y termina lento (por defecto)."},{name:"ease-in",desc:"Empieza lento y termina rápido: ideal para salidas."},{name:"ease-out",desc:"Empieza rápido y termina lento: ideal para entradas."},{name:"ease-in-out",desc:"Lento al principio y al final, rápido en medio."},{name:"cubic-bezier(x1, y1, x2, y2)",desc:"Curva personalizada. Valores de y fuera de 0–1 producen rebote."},{name:"steps(n, jump)",desc:"Avanza en n saltos discretos (sprites, efecto máquina de escribir)."},{name:"linear(...)",desc:"Curva por tramos lineales: permite simular muelles y rebotes."}],N=[{type:"Colores",examples:"color, background-color, border-color",state:"Sí",cls:"text-success"},{type:"Longitudes y porcentajes",examples:"width, margin, padding, font-size",state:"Sí",cls:"text-success"},{type:"Transformaciones",examples:"transform, translate, rotate, scale",state:"Sí (recomendado)",cls:"text-success"},{type:"Opacidad, sombras, filtros",examples:"opacity, box-shadow, filter",state:"Sí",cls:"text-success"},{type:"Recortes y rejillas",examples:"clip-path, grid-template-rows (0fr → 1fr)",state:"Sí",cls:"text-success"},{type:"Variables registradas",examples:'@property --x { syntax: "<angle>" }',state:"Sí",cls:"text-success"},{type:"Valores discretos",examples:"display, content-visibility",state:"Con allow-discrete",cls:""},{type:"Palabras clave auto",examples:"height: auto, width: auto",state:"No (salvo interpolate-size)",cls:"text-danger"},{type:"Imágenes y gradientes",examples:"background-image: linear-gradient()",state:"No (usa @property)",cls:"text-danger"},{type:"Cadenas y tipografías",examples:"font-family, content",state:"No",cls:"text-danger"}],I=[{feature:"Disparo",transition:"Cuando cambia el valor de una propiedad",animation:"Automático al aplicarse, o con JS"},{feature:"Estados",transition:"Solo inicio y fin",animation:"Los que quieras (@keyframes con %)"},{feature:"Repetición",transition:"No",animation:"animation-iteration-count, infinite"},{feature:"Control",transition:"Revierte sola si el estado cambia",animation:"Pausar, invertir, fill-mode, direction"},{feature:"Ideal para",transition:"Hover, foco, toggles, mostrar/ocultar",animation:"Loaders, secuencias, efectos continuos"}],O=["all","transform","background-color","border-radius","opacity"],D=[{label:"ease",value:"ease"},{label:"linear",value:"linear"},{label:"ease-in",value:"ease-in"},{label:"ease-out",value:"ease-out"},{label:"ease-in-out",value:"ease-in-out"},{label:"rebote",value:"cubic-bezier(0.68, -0.55, 0.27, 1.55)"},{label:"steps(5)",value:"steps(5, end)"}],i=G({prop:"all",duration:.8,delay:0,timing:"ease",active:!1}),q=T(()=>{const b=i.delay?` ${i.delay}s`:"";return`${i.prop} ${i.duration}s ${i.timing}${b}`}),M=T(()=>({transition:q.value,width:i.active?"180px":"90px",background:i.active?"#f97316":"#6366f1",borderRadius:i.active?"50%":"10px",transform:i.active?"rotate(180deg)":"rotate(0deg)",opacity:i.active?.6:1})),R=T(()=>`.caja {
  width: 90px;
  background: #6366f1;
  border-radius: 10px;
  transition: ${q.value};
}

.caja.activa {
  width: 180px;
  background: #f97316;
  border-radius: 50%;
  transform: rotate(180deg);
  opacity: 0.6;
}`),C=m(!1),_=[{label:"all 0.8s",transition:"all 0.8s"},{label:"background-color 0.8s",transition:"background-color 0.8s"},{label:"background-color, border-radius",transition:"background-color 0.8s, border-radius 0.8s"}],F=[.1,.3,.6,1,2],z=m(!1),B=[{name:"linear",css:"linear",bez:[0,0,1,1]},{name:"ease",css:"ease",bez:[.25,.1,.25,1]},{name:"ease-in",css:"ease-in",bez:[.42,0,1,1]},{name:"ease-out",css:"ease-out",bez:[0,0,.58,1]},{name:"ease-in-out",css:"ease-in-out",bez:[.42,0,.58,1]},{name:"cubic-bezier (rebote)",css:"cubic-bezier(0.68, -0.55, 0.27, 1.55)",bez:[.68,-.55,.27,1.55]},{name:"steps(5)",css:"steps(5, end)",steps:5}],j=m(!1);function U(b){if(b.bez){const[v,H,J,X]=b.bez;return`M0,100 C${v*100},${100-H*100} ${J*100},${100-X*100} 100,0`}const s=b.steps??1;let n="M0,100";for(let v=0;v<s;v++)n+=` H${(v+1)/s*100} V${100-(v+1)/s*100}`;return n}const S=m(!1),E=m(!1),$=m(!1),g=m([]);function k(b,s){g.value.unshift({type:b,text:` ${s.propertyName} · ${s.elapsedTime.toFixed(2)}s`}),g.value.length>10&&g.value.pop()}const y=m(!1),w=m(!1),h=m(!1);return(b,s)=>(d(),r("div",aa,[s[93]||(s[93]=a("div",{class:"header-section"},[a("h1",{class:"main-title css"},"Transition"),a("p",{class:"subtitle"},"Suaviza los cambios de estilo: en lugar de saltar de un valor a otro, las propiedades se animan durante un tiempo.")],-1)),a("section",sa,[s[19]||(s[19]=f('<h2 class="section-title css" data-v-469a660c>La propiedad transition</h2><p class="section-desc" data-v-469a660c><code data-v-469a660c>transition</code> es una propiedad abreviada de <code data-v-469a660c>transition-property</code>, <code data-v-469a660c>transition-duration</code>, <code data-v-469a660c>transition-timing-function</code> y <code data-v-469a660c>transition-delay</code>. Permite definir la transición entre <strong data-v-469a660c>dos estados</strong> de un elemento: estados que se activan con pseudo-clases como <code data-v-469a660c>:hover</code>, <code data-v-469a660c>:focus</code> o <code data-v-469a660c>:active</code>, o dinámicamente con JavaScript (cambiando una clase o un estilo).</p>',2)),a("div",na,[s[18]||(s[18]=f('<div class="card info" data-v-469a660c><div class="card-header" data-v-469a660c><h3 data-v-469a660c>Anatomía del shorthand</h3></div><div class="anatomy" data-v-469a660c><span class="chip c-prop" data-v-469a660c>propiedad<small data-v-469a660c>qué animar</small></span><span class="chip c-dur" data-v-469a660c>duración<small data-v-469a660c>cuánto dura</small></span><span class="chip c-time" data-v-469a660c>timing<small data-v-469a660c>cómo acelera</small></span><span class="chip c-delay" data-v-469a660c>retraso<small data-v-469a660c>cuándo empieza</small></span></div><ul class="def-list" data-v-469a660c><li data-v-469a660c><span class="def-term" data-v-469a660c>Dos tiempos:</span> el primer valor de tiempo es duration; el segundo, delay.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Requisito:</span> la propiedad debe tener un valor inicial y un valor final <strong data-v-469a660c>distintos y animables</strong>.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Sin duración no hay transición:</span> el valor por defecto es 0s.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Disparo:</span> se ejecuta cada vez que cambia el valor calculado de la propiedad.</li></ul></div>',1)),a("div",null,[o(l,{language:"css",code:`/* transition: property duration timing-function delay */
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
}`})])])]),s[94]||(s[94]=a("hr",{class:"divider"},null,-1)),a("section",ea,[s[21]||(s[21]=a("h2",{class:"section-title css"},"Sub-propiedades",-1)),a("div",ta,[a("div",ia,[a("table",oa,[s[20]||(s[20]=a("thead",null,[a("tr",null,[a("th",null,"Propiedad"),a("th",null,"Valores"),a("th",null,"Por defecto"),a("th",null,"Descripción")])],-1)),a("tbody",null,[(d(),r(u,null,p(A,n=>a("tr",{key:n.name},[a("td",null,[a("code",null,t(n.name),1)]),a("td",null,t(n.values),1),a("td",null,[a("code",null,t(n.initial),1)]),a("td",null,t(n.desc),1)])),64))])])])])]),s[95]||(s[95]=a("hr",{class:"divider"},null,-1)),a("section",la,[s[28]||(s[28]=a("h2",{class:"section-title css"},"Playground de Transition",-1)),s[29]||(s[29]=a("p",{class:"section-desc"},[e("Ajusta cada sub-propiedad y pulsa "),a("strong",null,"Alternar estado"),e(". Al cambiar de estado cambian a la vez el ancho, el color, el radio, la rotación y la opacidad: solo se animarán las propiedades incluidas en "),a("code",null,"transition-property"),e(".")],-1)),a("div",ra,[a("div",da,[s[26]||(s[26]=a("div",{class:"preview-header"},"Controles",-1)),a("div",ca,[a("div",ua,[s[22]||(s[22]=a("span",{class:"slider-name"},"transition-property",-1)),a("div",pa,[(d(),r(u,null,p(O,n=>a("button",{key:n,class:c(["demo-btn",{active:i.prop===n}]),onClick:v=>i.prop=n},t(n),11,va)),64))])]),a("div",ma,[s[23]||(s[23]=a("span",{class:"slider-name"},"transition-timing-function",-1)),a("div",ba,[(d(),r(u,null,p(D,n=>a("button",{key:n.value,class:c(["demo-btn",{active:i.timing===n.value}]),onClick:v=>i.timing=n.value},t(n.label),11,ga)),64))])]),a("div",fa,[a("label",ya,[s[24]||(s[24]=a("span",{class:"slider-name"},"duration",-1)),P(a("input",{"onUpdate:modelValue":s[0]||(s[0]=n=>i.duration=n),class:"slider-input",type:"range",min:"0",max:"3",step:"0.1"},null,512),[[V,i.duration,void 0,{number:!0}]]),a("span",wa,t(i.duration)+"s",1)]),a("label",xa,[s[25]||(s[25]=a("span",{class:"slider-name"},"delay",-1)),P(a("input",{"onUpdate:modelValue":s[1]||(s[1]=n=>i.delay=n),class:"slider-input",type:"range",min:"0",max:"2",step:"0.1"},null,512),[[V,i.delay,void 0,{number:!0}]]),a("span",ka,t(i.delay)+"s",1)])])])]),a("div",ha,[a("div",Ca,[s[27]||(s[27]=a("div",{class:"preview-header"},"Resultado",-1)),a("div",za,[a("div",{class:"pg-box",style:x(M.value)},"Caja",4)]),a("div",ja,[a("button",{class:"run-btn",onClick:s[2]||(s[2]=n=>i.active=!i.active)},"⇄ Alternar estado")])]),o(l,{language:"css",code:R.value},null,8,["code"])])])]),s[96]||(s[96]=a("hr",{class:"divider"},null,-1)),a("section",Sa,[s[34]||(s[34]=a("h2",{class:"section-title css"},"transition-property",-1)),s[35]||(s[35]=a("p",{class:"section-desc"},[e("Indica a qué propiedades se aplica la transición. Solo las listadas se animan; las demás cambian de forma instantánea. Valores: "),a("code",null,"all"),e(" (por defecto), "),a("code",null,"none"),e(", o una lista separada por comas.")],-1)),a("div",Ea,[a("div",$a,[s[30]||(s[30]=a("div",{class:"preview-header"},"Mismo cambio, distinta lista de propiedades",-1)),a("div",Ta,[a("div",qa,[(d(),r(u,null,p(_,n=>a("figure",{key:n.label,class:"three-item"},[a("div",Pa,[a("div",{class:c(["prop-box",{on:C.value}]),style:x({transition:n.transition})},null,6)]),a("figcaption",null,[a("code",null,t(n.label),1)])])),64))]),a("div",Va,[a("button",{class:"run-btn",onClick:s[3]||(s[3]=n=>C.value=!C.value)},"⇄ Cambiar estado")])])]),a("div",null,[o(l,{language:"css",code:`/* Todas las propiedades que cambien (por defecto) */
.a { transition: all 0.6s; }

/* Solo el color de fondo; el resto cambia al instante */
.b { transition: background-color 0.6s; }

/* Varias propiedades concretas */
.c { transition: background-color 0.6s, border-radius 0.6s; }

/* Sin transición */
.d { transition: none; }`}),s[31]||(s[31]=a("br",null,null,-1)),s[32]||(s[32]=a("br",null,null,-1)),s[33]||(s[33]=a("div",{class:"card warning"},[a("p",null,[a("code",null,"all"),e(" es cómodo pero impreciso: puede animar propiedades inesperadas (y costosas como "),a("code",null,"width"),e(" o "),a("code",null,"box-shadow"),e("). En producción es preferible "),a("strong",null,"listar explícitamente"),e(" lo que quieres animar.")])],-1))])])]),s[97]||(s[97]=a("hr",{class:"divider"},null,-1)),a("section",Aa,[s[37]||(s[37]=a("h2",{class:"section-title css"},"transition-duration",-1)),s[38]||(s[38]=a("p",{class:"section-desc"},[e("Cuánto tarda la transición, en segundos ("),a("code",null,"s"),e(") o milisegundos ("),a("code",null,"ms"),e("). Puedes dar una sola duración o "),a("strong",null,"una por propiedad"),e(" separadas por comas.")],-1)),a("div",La,[a("div",Na,[s[36]||(s[36]=a("div",{class:"preview-header"},"Misma distancia, distinta duración",-1)),a("div",Ia,[a("div",Oa,[(d(),r(u,null,p(F,n=>a("div",{key:n,class:"lane"},[a("span",Da,t(n)+"s",1),a("div",Ma,[a("div",{class:c(["runner",{go:z.value}]),style:x({transitionDuration:n+"s",transitionTimingFunction:"ease-in-out"})},null,6)])])),64))]),a("div",Ra,[a("button",{class:"run-btn",onClick:s[4]||(s[4]=n=>z.value=!z.value)},"▶ Mover")])])]),a("div",null,[o(l,{language:"css",code:`/* Una duración para todo */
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
   400–700ms  modales, cambios de layout */`})])])]),s[98]||(s[98]=a("hr",{class:"divider"},null,-1)),a("section",_a,[s[43]||(s[43]=a("h2",{class:"section-title css"},"transition-timing-function",-1)),s[44]||(s[44]=a("p",{class:"section-desc"},[e("Define la "),a("strong",null,"curva de aceleración"),e(": cómo se reparte el avance a lo largo de la duración. Las palabras clave son atajos de curvas "),a("code",null,"cubic-bezier()"),e("; también existen los saltos discretos "),a("code",null,"steps()"),e(" y la función "),a("code",null,"linear()"),e(".")],-1)),a("div",Fa,[s[40]||(s[40]=a("div",{class:"preview-header"},"Carrera de curvas (1.6 s)",-1)),a("div",Ba,[a("div",Ua,[(d(),r(u,null,p(B,n=>a("div",{key:n.name,class:"race-row"},[a("div",Ha,[(d(),r("svg",Ja,[s[39]||(s[39]=a("rect",{x:"0",y:"0",width:"100",height:"100",class:"curve-box"},null,-1)),a("path",{d:U(n),class:"curve-path"},null,8,Xa)])),a("code",Ya,t(n.name),1)]),a("div",Ga,[a("div",{class:c(["runner",{go:j.value}]),style:x({transitionDuration:"1.6s",transitionTimingFunction:n.css})},null,6)])])),64))]),a("div",Qa,[a("button",{class:"run-btn",onClick:s[5]||(s[5]=n=>j.value=!j.value)},"▶ Correr")])])]),s[45]||(s[45]=a("br",null,null,-1)),s[46]||(s[46]=a("br",null,null,-1)),a("div",Ka,[a("div",Wa,[s[42]||(s[42]=a("div",{class:"card-header"},[a("h3",null,"Valores")],-1)),a("div",Za,[a("table",as,[s[41]||(s[41]=a("thead",null,[a("tr",null,[a("th",null,"Valor"),a("th",null,"Comportamiento")])],-1)),a("tbody",null,[(d(),r(u,null,p(L,n=>a("tr",{key:n.name},[a("td",null,[a("code",null,t(n.name),1)]),a("td",null,t(n.desc),1)])),64))])])])]),a("div",null,[o(l,{language:"css",code:`/* Palabras clave */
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
}`})])])]),s[99]||(s[99]=a("hr",{class:"divider"},null,-1)),a("section",ss,[s[48]||(s[48]=a("h2",{class:"section-title css"},"transition-delay",-1)),s[49]||(s[49]=a("p",{class:"section-desc"},[e("Tiempo de espera entre el momento en que cambia la propiedad y el inicio real de la transición. Un valor "),a("strong",null,"negativo"),e(" hace que la transición empiece ya avanzada. Es la base de los efectos "),a("em",null,"escalonados"),e(" ("),a("em",null,"stagger"),e(").")],-1)),a("div",ns,[a("div",es,[s[47]||(s[47]=a("div",{class:"preview-header"},"Efecto escalonado con delay",-1)),a("div",ts,[a("div",is,[(d(),r(u,null,p(7,n=>a("div",{key:n,class:c(["stagger-bar",{up:S.value}]),style:x({transitionDelay:(n-1)*.1+"s"})},[a("span",null,t(((n-1)*.1).toFixed(1))+"s",1)],6)),64))]),a("div",os,[a("button",{class:"run-btn",onClick:s[6]||(s[6]=n=>S.value=!S.value)},"▶ Activar")])])]),a("div",null,[o(l,{language:"css",code:`.barra {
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
}`})])])]),s[100]||(s[100]=a("hr",{class:"divider"},null,-1)),a("section",ls,[s[52]||(s[52]=a("h2",{class:"section-title css"},"Varias transiciones a la vez",-1)),s[53]||(s[53]=a("p",{class:"section-desc"},"Separa cada transición con una coma para que cada propiedad tenga su propia duración, curva y retraso.",-1)),a("div",rs,[a("div",ds,[s[51]||(s[51]=a("div",{class:"preview-header"},"Cada propiedad con su tiempo",-1)),a("div",cs,[a("div",{class:c(["multi-box",{on:E.value}])},s[50]||(s[50]=[a("span",null,"color 0.3s · rotación 0.8s · radio 1.4s",-1)]),2),a("div",us,[a("button",{class:"run-btn",onClick:s[7]||(s[7]=n=>E.value=!E.value)},"⇄ Alternar")])])]),a("div",null,[o(l,{language:"css",code:`.caja {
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
}`})])])]),s[101]||(s[101]=a("hr",{class:"divider"},null,-1)),a("section",ps,[s[56]||(s[56]=a("h2",{class:"section-title css"},"Eventos de transición en JavaScript",-1)),s[57]||(s[57]=a("p",{class:"section-desc"},[e("Cada transición dispara eventos que permiten sincronizar lógica (por ejemplo, quitar un elemento del DOM cuando termina su animación de salida). Se emite "),a("strong",null,"uno por propiedad"),e(" animada.")],-1)),a("div",vs,[a("div",ms,[a("div",bs,[a("div",{class:c(["ev-box",{on:$.value}]),onTransitionrun:s[8]||(s[8]=n=>k("transitionrun",n)),onTransitionstart:s[9]||(s[9]=n=>k("transitionstart",n)),onTransitionend:s[10]||(s[10]=n=>k("transitionend",n)),onTransitioncancel:s[11]||(s[11]=n=>k("transitioncancel",n))},null,34)]),a("div",gs,[a("button",{class:"run-btn",onClick:s[12]||(s[12]=n=>$.value=!$.value)},"⇄ Alternar"),a("button",{class:"seg-btn",onClick:s[13]||(s[13]=n=>g.value=[])},"Limpiar log")]),s[54]||(s[54]=a("p",null,[e("Pulsa dos veces seguidas muy rápido para provocar un "),a("code",null,"transitioncancel"),e(".")],-1)),a("div",fs,[g.value.length?Q("",!0):(d(),r("div",ys,"Alterna el estado para ver los eventos…")),(d(!0),r(u,null,p(g.value,(n,v)=>(d(),r("div",{key:v,class:c(["log-line","ev-"+n.type])},[a("span",ws,t(n.type),1),e(t(n.text),1)],2))),128))])]),a("div",null,[o(l,{language:"javascript",code:`const caja = document.querySelector('.caja');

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
console.log('Todas las transiciones terminaron');`}),s[55]||(s[55]=f('<br data-v-469a660c><br data-v-469a660c><div class="card info" data-v-469a660c><ul class="def-list" data-v-469a660c><li data-v-469a660c><span class="def-term" data-v-469a660c>transitionrun:</span> la transición fue creada (aún puede estar en <em data-v-469a660c>delay</em>).</li><li data-v-469a660c><span class="def-term" data-v-469a660c>transitionstart:</span> terminó el delay y comienza la animación.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>transitionend:</span> terminó completamente.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>transitioncancel:</span> se interrumpió antes de acabar.</li></ul></div>',3))])])]),s[102]||(s[102]=a("hr",{class:"divider"},null,-1)),a("section",xs,[s[66]||(s[66]=a("h2",{class:"section-title css"},"Efectos reales con transition",-1)),s[67]||(s[67]=a("p",{class:"section-desc"},"Patrones de interfaz habituales. Interactúa con cada uno.",-1)),a("div",ks,[s[58]||(s[58]=a("div",{class:"preview-container"},[a("div",{class:"preview-header"},"Botón con relleno (hover)"),a("div",{class:"preview-content stage-center"},[a("button",{type:"button",class:"fill-btn"},[a("span",null,"Pasa el mouse")])])],-1)),a("div",null,[o(l,{language:"css",code:`.btn {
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
.btn:hover::before { transform: scaleX(1); }`})])]),s[68]||(s[68]=a("br",null,null,-1)),s[69]||(s[69]=a("br",null,null,-1)),a("div",hs,[a("div",Cs,[s[59]||(s[59]=a("div",{class:"preview-header"},"Subrayado animado",-1)),a("div",zs,[a("a",{href:"#/css/transition",class:"ul-link",onClick:s[14]||(s[14]=K(()=>{},["prevent"]))},"Enlace con subrayado")])]),a("div",null,[o(l,{language:"css",code:`.enlace {
  text-decoration: none;
  background: linear-gradient(currentColor, currentColor) left bottom / 0% 2px no-repeat;
  transition: background-size 0.35s ease;
}

.enlace:hover,
.enlace:focus-visible {
  background-size: 100% 2px;
}`})])]),s[70]||(s[70]=a("br",null,null,-1)),s[71]||(s[71]=a("br",null,null,-1)),a("div",js,[a("div",Ss,[s[62]||(s[62]=a("div",{class:"preview-header"},"Interruptor (toggle switch)",-1)),a("div",Es,[a("button",{type:"button",class:c(["switch",{on:y.value}]),role:"switch","aria-checked":y.value,onClick:s[15]||(s[15]=n=>y.value=!y.value)},s[60]||(s[60]=[a("span",{class:"knob"},null,-1)]),10,$s),a("p",Ts,[s[61]||(s[61]=e("Estado: ")),a("strong",null,t(y.value?"activado":"desactivado"),1)])])]),a("div",null,[o(l,{language:"css",code:`.switch {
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
.switch.on .knob { transform: translateX(26px); }`})])]),s[72]||(s[72]=a("br",null,null,-1)),s[73]||(s[73]=a("br",null,null,-1)),a("div",qs,[a("div",Ps,[s[65]||(s[65]=a("div",{class:"preview-header"},"Acordeón con altura automática",-1)),a("div",Vs,[a("div",As,[a("button",{type:"button",class:"acc-head","aria-expanded":w.value,onClick:s[16]||(s[16]=n=>w.value=!w.value)},[s[63]||(s[63]=a("span",null,"¿Se puede animar height: auto?",-1)),a("span",{class:c(["acc-icon",{open:w.value}])},"▾",2)],8,Ls),a("div",{class:c(["acc-body",{open:w.value}])},s[64]||(s[64]=[a("div",{class:"acc-inner"},[a("p",null,[e("Sí. El truco clásico es animar "),a("code",null,"grid-template-rows"),e(" de "),a("code",null,"0fr"),e(" a "),a("code",null,"1fr"),e(": la fila crece hasta el alto real del contenido sin conocerlo de antemano.")])],-1)]),2)])])]),a("div",null,[o(l,{language:"css",code:`.panel {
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
.caja.abierta { height: auto; }`})])])]),s[103]||(s[103]=a("hr",{class:"divider"},null,-1)),a("section",Ns,[s[77]||(s[77]=a("h2",{class:"section-title css"},"Novedades: @starting-style y display",-1)),s[78]||(s[78]=a("p",{class:"section-desc"},[e("Antes era imposible animar la "),a("strong",null,"entrada"),e(" de un elemento recién mostrado, o la salida hacia "),a("code",null,"display: none"),e(". Hoy se resuelve con "),a("code",null,"@starting-style"),e(" (valores de partida) y "),a("code",null,"transition-behavior: allow-discrete"),e(" (permitir propiedades discretas como "),a("code",null,"display"),e(").")],-1)),a("div",Is,[a("div",Os,[s[75]||(s[75]=a("div",{class:"preview-header"},"Mostrar / ocultar con display",-1)),a("div",Ds,[a("button",{class:"run-btn",onClick:s[17]||(s[17]=n=>h.value=!h.value)},t(h.value?"Ocultar":"Mostrar")+" tarjeta",1),a("div",Ms,[a("div",{class:c(["pop",{show:h.value}])},s[74]||(s[74]=[a("strong",null,"¡Hola!",-1),a("span",null,"Entré con @starting-style y salgo animada hacia display: none.",-1)]),2)])])]),a("div",null,[o(l,{language:"css",code:`.tarjeta {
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
}`})])]),s[79]||(s[79]=a("br",null,null,-1)),s[80]||(s[80]=a("br",null,null,-1)),a("div",Rs,[s[76]||(s[76]=a("div",{class:"preview-container"},[a("div",{class:"preview-header"},"Animar un gradiente con @property"),a("div",{class:"preview-content stage-center"},[a("div",{class:"grad-box",tabindex:"0"},"Pasa el mouse")])],-1)),a("div",null,[o(l,{language:"css",code:`/* Los gradientes no se interpolan, pero sus variables sí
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

.caja:hover { --angulo: 180deg; }`})])])]),s[104]||(s[104]=a("hr",{class:"divider"},null,-1)),a("section",_s,[s[82]||(s[82]=a("h2",{class:"section-title css"},"¿Qué propiedades se pueden animar?",-1)),s[83]||(s[83]=a("p",{class:"section-desc"},[e("Se pueden animar las propiedades cuyo valor se puede "),a("strong",null,"interpolar"),e(" entre dos estados.")],-1)),a("div",Fs,[a("div",Bs,[a("table",Us,[s[81]||(s[81]=a("thead",null,[a("tr",null,[a("th",null,"Tipo de valor"),a("th",null,"Ejemplos"),a("th",null,"¿Animable?")])],-1)),a("tbody",null,[(d(),r(u,null,p(N,n=>a("tr",{key:n.type},[a("td",null,t(n.type),1),a("td",null,[a("code",null,t(n.examples),1)]),a("td",{class:c(n.cls)},t(n.state),3)])),64))])])])])]),s[105]||(s[105]=a("hr",{class:"divider"},null,-1)),a("section",Hs,[s[87]||(s[87]=a("h2",{class:"section-title css"},"Dónde declarar la transición",-1)),s[88]||(s[88]=a("p",{class:"section-desc"},[e("La transición que se usa es la del "),a("strong",null,"estado de destino"),e(". Si la declaras solo en "),a("code",null,":hover"),e(", la entrada se anima pero la salida es instantánea porque, al salir, el estado destino (sin hover) no tiene "),a("code",null,"transition"),e(".")],-1)),a("div",Js,[s[84]||(s[84]=f('<div class="preview-container" data-v-469a660c><div class="preview-header" data-v-469a660c>Pasa el mouse y sal rápido</div><div class="preview-content" data-v-469a660c><div class="where-grid" data-v-469a660c><figure class="where-item" data-v-469a660c><div class="where-box w-bad" tabindex="0" data-v-469a660c></div><figcaption data-v-469a660c><code data-v-469a660c>transition</code> solo en <code data-v-469a660c>:hover</code><br data-v-469a660c><span class="text-danger" data-v-469a660c>sale de golpe</span></figcaption></figure><figure class="where-item" data-v-469a660c><div class="where-box w-good" tabindex="0" data-v-469a660c></div><figcaption data-v-469a660c><code data-v-469a660c>transition</code> en el estado base<br data-v-469a660c><span class="text-success" data-v-469a660c>entra y sale suave</span></figcaption></figure></div></div></div>',1)),a("div",null,[o(l,{language:"css",code:`/* Solo se anima al entrar */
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
.menu:hover { transition: opacity 0.15s; }  /* entrada rápida */`})])]),s[89]||(s[89]=a("br",null,null,-1)),s[90]||(s[90]=a("br",null,null,-1)),a("div",Xs,[s[86]||(s[86]=f('<div class="card warning" data-v-469a660c><div class="card-header" data-v-469a660c><h3 data-v-469a660c>Problemas frecuentes</h3></div><ul class="def-list" data-v-469a660c><li data-v-469a660c><span class="def-term" data-v-469a660c>No se anima y salta:</span> el valor inicial o el final no es animable (auto, display sin allow-discrete, gradientes).</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Recién insertado en el DOM:</span> no hay estado previo, así que no hay transición. Usa @starting-style o fuerza un reflow.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Cambio de unidades:</span> 0 a 100px funciona; auto a 100px, no.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Transform con orden distinto:</span> si cambian las funciones o su orden, se interpolan como matrices y el resultado puede sorprender.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Interrupciones:</span> si el estado cambia a mitad, la transición se revierte desde el punto actual (no desde cero).</li></ul></div>',1)),a("div",Ys,[s[85]||(s[85]=f('<div class="card-header" data-v-469a660c><h3 data-v-469a660c>Rendimiento y accesibilidad</h3></div><ul class="def-list" data-v-469a660c><li data-v-469a660c><span class="def-term" data-v-469a660c>Prefiere transform y opacity:</span> se animan en la GPU sin recalcular el layout.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Evita animar:</span> width, height, top, left o margin en elementos grandes.</li><li data-v-469a660c><span class="def-term" data-v-469a660c>Sé específico:</span> evita transition: all en producción.</li></ul>',2)),o(l,{language:"css",code:`/* Respeta a quien prefiere menos movimiento */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    transition-delay: 0s !important;
  }
}`})])])]),s[106]||(s[106]=a("hr",{class:"divider"},null,-1)),a("section",Gs,[s[92]||(s[92]=a("h2",{class:"section-title css"},"transition vs animation",-1)),a("div",Qs,[a("div",Ks,[a("table",Ws,[s[91]||(s[91]=a("thead",null,[a("tr",null,[a("th",null,"Característica"),a("th",null,"transition"),a("th",null,"animation (@keyframes)")])],-1)),a("tbody",null,[(d(),r(u,null,p(I,n=>a("tr",{key:n.feature},[a("td",null,t(n.feature),1),a("td",null,t(n.transition),1),a("td",null,t(n.animation),1)])),64))])])])])]),s[107]||(s[107]=a("hr",{class:"divider"},null,-1)),o(Z,{references:[{techId:"css",moduleId:"transform",text:"Transform"},{techId:"css",moduleId:"pseudo",text:"Pseudo Clases y Elementos"},{techId:"css",moduleId:"visual",text:"Efectos Visuales"},{techId:"css",moduleId:"filtros",text:"Filtros"}]})]))}}),tn=W(Zs,[["__scopeId","data-v-469a660c"]]);export{tn as default};
