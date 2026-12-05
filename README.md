# Herencia Legacy V11 — Solar Engineering
Etapa 1: nueva estructura y consumo eléctrico. Proyecto académico TE1020.

## Uso
Descomprime el ZIP y abre `index.html`. En GitHub Pages, sube el contenido de esta carpeta a la raíz del repositorio (incluidas `assets/` y `atlas/`), y configura Pages desde la rama correspondiente. No requiere instalación, servidor de aplicaciones ni base de datos. El inventario se guarda localmente en el navegador cuando el almacenamiento está disponible. El Atlas V10 se incluye como recurso independiente y sin cambios.

## Implementado
- Identidad original (logotipo, eslogan y colores); diseño adaptable.
- Inicio y navegación a siete módulos; seis secciones identificadas explícitamente como pendientes.
- Inventario de cargas editable, altas y bajas, restauración del ejemplo, validación de unidades y límites, gráfica de consumo, CSV y persistencia local.
- Modelo físico separado de la interfaz, con cálculos de demanda máxima y energía diaria, mensual y anual.

## Caso de prueba
Ejemplo ilustrativo (no mediciones reales): 12 lámparas de 18 W/8 h; 2 aires de 1500 W/6 h; 1 proyector de 300 W/4 h; 1 computadora de 100 W/6 h; 2 ventiladores de 75 W/5 h. Con 20 días al mes y 200 al año, demanda simultánea máxima 3.766 kW, energía diaria 22.278 kWh, mensual 445.56 kWh y anual 4455.60 kWh. El uso de horas por equipo supone potencia constante. No modela picos de arranque, factor de potencia ni coincidencia de horarios.

## Checklist de la entrega final
| Checklist | Estado en esta etapa |
|---|---|
| 01 Identidad visual | Marca, logotipo, colores y estilos implementados; inspección visual y PDF pendientes. |
| 02 Publicación y funcionamiento | Arquitectura estática y caso demostrativo incorporados; publicación pública, pruebas de navegador y módulos restantes pendientes. |
| 03 Ingeniería | Inventario, cantidades, potencias, horas, demanda y energía programados; catálogo, paneles, inversor, baterías y evaluación económica pendientes. |
| 04 PDF | Sección y estructura del documento previstas; generación e impresión todavía no implementadas. |
| 05 Validación final | Modelo de consumo probado con Node.js; pruebas en navegador, acceso público, compatibilidad y PDF pendientes. |

## Verificación
`node --check assets/app.js` y `node --check assets/model.js` verifican sintaxis. `node tests/model.test.js` comprueba resultados numéricos, límites y casos básicos. El entorno de trabajo bloqueó la navegación HTTP local en Chromium; no se certifica el funcionamiento visual ni la interacción de navegador. Verifica en tu equipo antes de publicar. Esta versión no es todavía el entregable final.

## Etapa 2 — Catálogo SYSCOM y dimensionamiento fotovoltaico (4/12/2026)
Esta sección actualiza los estados de la etapa 1. El archivo `assets/catalog.js` conserva siete registros con enlaces directos a las fichas del proveedor, MSRP unitario en USD antes de IVA y especificaciones técnicas. El LEAPTON de 700 W se conserva como referencia histórica (descontinuado); la alternativa de 620 W tiene discrepancias de modelo y Voc en la página comercial, señaladas en el catálogo. Se usa el Voc mayor (49.75 V) provisionalmente y no se inventa el coeficiente térmico. La existencia comercial debe confirmarse antes de comprar. Tipo de cambio ilustrativo de 20 MXN/USD, IVA seleccionable y precios editables, con MSRP original visible.

El dimensionamiento se enlaza al inventario existente: HSP, PR, temperatura mínima, selección de panel e inversor, arreglo automático o manual, área, energía diaria, tensión y corriente por cadena/MPPT, diagramas y comprobación preliminar de límites DC. El algoritmo automático minimiza el número de paneles suficiente para la demanda energética dentro de los límites DC conocidos, favoreciendo dos cadenas. Un límite desconocido se marca pendiente; no equivale a una validación de compatibilidad. La cotización es parcial (paneles e inversor). No modela perfil horario, irradiación posterior, Vmp corregido por temperatura, márgenes normativos, transitorios, fases AC ni BMS. No es una guía de instalación.

Caso base: 22.278 kWh/día, 5.5 HSP, PR 80%, temperatura mínima supuesta 0°C, LONGi 645 W, SOLIS 8 kW. Resultado: 8 módulos, 4S × 2 cadenas (una por MPPT), 5.16 kWp, 22.704 kWh/día, 21.609504 m², Vmp de cadena 178.24 V, Voc STC 214.8 V y Voc frío 225.54 V, Imp por MPPT 14.48 A, Isc por MPPT 15.17 A.

| Checklist | Estado actualizado |
|---|---|
| 01 | Identidad conservada; PDF aún pendiente. |
| 02 | Inventario y nuevos módulos con cálculos en navegador; publicación pública y prueba del sitio completo en dispositivos pendientes. |
| 03 | Consumo, catálogo, dimensionamiento de paneles y comprobaciones DC preliminares implementadas. Falta completar módulos de inversor (AC/temperatura y BMS), baterías, economía y presupuesto integral. |
| 04 | Generación PDF pendiente. |
| 05 | Pruebas de modelo y de interacción DOM realizadas; validación completa pendiente. |

Pruebas: `node tests/model.test.js` y `node tests/catalog.test.js` pasan. Prueba en Chromium con HTML/CSS/JS insertados en el documento: navegación consumo/paneles/catálogo, siete fichas, cambio HSP, precio por tipo de cambio y actualización por edición del inventario, sin excepciones JS. La navegación directa `file://` está bloqueada por el entorno; no se ha certificado ejecución desde el ZIP descomprimido o desde GitHub Pages. 

## Etapa 3 — Inversor y almacenamiento
- Módulo 03: selección sincronizada con paneles; potencia activa/aparente, salida AC, reparto aproximado de corriente por línea, margen FV, comprobaciones MPPT, Voc en frío y alerta de arranque. Los datos sin confirmar se indican explícitamente. No certifica compatibilidad completa.
- Módulo 04: selección de PYTES V5, cálculo de baterías por energía y corriente estándar a voltaje mínimo, DoD, eficiencia, respaldo parcial o total y autonomía. Configuración en paralelo y presupuesto parcial. La E-BOX queda como referencia descontinuada. Bancos de más de tres unidades requieren validar accesorios y barras colectoras.
- Caso demostrativo: 3.766 kW, 22.278 kWh/día, 8 paneles LONGi, inversor SOLIS, dos baterías de 5.12 kWh, 2 h deseadas, 90% DoD, 93.7% eficiencia. Resultado: 10.24 kWh nominales, 8.635392 kWh útiles AC, 2.29299 h y 89.7145 A DC estimados a 44.8 V.
- Referencias: [SOLIS](https://betaweb.syscom.mx/products/263546), [SOL-ARK](https://betaweb.syscom.mx/products/232268), [PYTES V5](https://betaweb.syscom.mx/products/230485), [E-BOX](https://betaweb.syscom.mx/products/230476), [LONGi](https://www.syscom.mx/products/243958), consulta 04/12/2026. Precios conservados de etapa 2, editables.
- Pruebas: `node tests/model.test.js`, `node tests/catalog.test.js`, `node tests/engineering.test.js`. Pruebas de interacción Chromium con HTML/CSS/JS insertados (acceso HTTP local bloqueado por políticas del entorno). Se verificó la navegación interna, sincronización de inversor, cambios de autonomía, banco insuficiente, red incompatible y actualización al editar consumo. Pendiente probar sitio publicado, almacenamiento persistente, recursos originales y PDF final.
- Pendientes: evaluación económica, reporte PDF automático, revisión de datos reales y validación final en GitHub Pages. No usar para construcción.

## Etapa 4 — Evaluación económica
- Módulo 06 operativo: presupuesto automático de paneles, inversor y banco de baterías, conectado al catálogo (precios editables en USD, tipo de cambio e IVA). Se añaden cinco gastos finales en MXN editables: estructuras, protecciones, cableado, instalación y otros. Son estimaciones ilustrativas, no precios verificados de proveedor. Se incorpora mantenimiento anual editable.
- Tarifa evitada (MXN/kWh) y porcentaje de aprovechamiento del mínimo diario entre producción FV y consumo, editables. El ahorro se aplica exclusivamente a días de uso del aula; no se paga por excedentes ni se contabiliza generación duplicada por baterías. Generación anual teórica = generación diaria × 365, con HSP/PR constantes. El cálculo de ahorro mensual usa los días mensuales declarados, no necesariamente 1/12 del anual.
- Ahorro bruto y neto, consumo y gasto anual antes/después, recuperación simple, gráfica de saldo acumulado a 30 años, tabla de presupuesto, persistencia local cuando disponible. Si no hay ahorro neto positivo, la recuperación se muestra como no calculable. Si una comprobación eléctrica falla, se advierte que el presupuesto no es recomendación. Si los datos son inválidos, se ocultan los resultados.
- Caso base: 8 LONGi + SOLIS + 2 PYTES V5, subtotal equipos $231,884.93 MXN (20 MXN/USD, IVA 16%), adicionales $68,000 MXN, inversión $299,884.93 MXN. Tarifa ilustrativa 3.50 MXN/kWh, aprovechamiento 80%, mantenimiento $2,000/año: ahorro 3,564.48 kWh/año, ahorro bruto $12,475.68/año, neto $10,475.68/año, recuperación simple 28.63 años. No es una predicción garantizada: no incluye degradación, reposiciones, financiamiento ni inflación. Verificar tarifa de recibo, aprovechamiento real, cantidades, costos y vida útil antes de proponer instalación.
- Pruebas: `node tests/economics.test.js`, además de las tres suites anteriores. Pruebas en Chromium con HTML/CSS/JS insertados: navegación, resultados base, cambio tarifa cero, validación de porcentaje inválido, restauración, eliminación de respaldo, advertencia de red incompatible, cambio de tipo de cambio y ancho de pantalla 390 px sin desbordamiento del documento. Captura de escritorio revisada. Pendiente comprobar navegación directa del ZIP y sitio publicado; no se probaron otros dispositivos físicos.
- Checklist 01: identidad conservada; falta identidad PDF. Checklist 02: módulos anteriores y evaluación económica implementados; publicación pública y pruebas finales pendientes. Checklist 03: todos los grupos funcionales de ingeniería implementados de forma preliminar; datos de campo, precios finales y criterios eléctricos pendientes de confirmación. Checklist 04: reporte automático pendiente. Checklist 05: pruebas numéricas e interacción parciales; falta validación final integral.

## Etapa 5 — Rediseño integral y reporte automático

- Nuevo sistema visual editorial: navegación clara, portada, tarjetas de métricas, formularios, tablas y estilos coherentes; conserva el logotipo y colores de Herencia Legacy. Atlas original con ajustes visuales y enlace de regreso.
- Módulo 07: vista previa dinámica de la propuesta, datos del responsable editables, advertencias de compatibilidad, presupuesto, gráficas, referencias comerciales y limitaciones. El botón abre la impresión nativa; seleccionar Guardar como PDF (A4, escala 100 %, sin encabezados/pies del navegador). No se necesita servidor ni biblioteca externa para el reporte.
- El nombre y grupo se precargan; confirmar ambos e introducir matrícula real. Los datos demostrativos del aula y supuestos económicos no son mediciones ni cotizaciones definitivas.
- Pruebas: cuatro suites Node superadas. Chromium con HTML/CSS/JS insertados: navegación, coherencia de resultados en reporte, cambios de tarifa, rechazo de entradas inválidas, advertencias ante red trifásica, validación de matrícula y ancho móvil 390 px en los siete módulos. PDF de demostración A4 de siete páginas revisado visualmente. Se bloqueó el acceso directo a archivos locales en el entorno de prueba: falta verificar la versión publicada, el diálogo de impresión en navegador del usuario, el Atlas completo y otro dispositivo real.
- Publicación: descomprimir, subir el contenido de esta carpeta al repositorio GitHub y habilitar Pages desde la rama/carpeta correspondiente. Verificar acceso en incógnito y generar un PDF con los datos reales.

## Etapa 5d — Galería y búsqueda
- Búsqueda instantánea por marca, modelo, categoría y capacidad, compatible con el filtro existente.
- Galería con flechas, miniaturas, teclado y cierre por Escape; mantiene enlace a SYSCOM.
- 13 enlaces de fotografías de las fichas: 4 por batería PYTES y 1 por cada uno de los otros 5 equipos. Son URLs externas; su carga depende del proveedor y la conexión. Si falla una imagen, el catálogo sigue funcionando y muestra un aviso.
- No se alteran las fórmulas ni los datos económicos.


### V12 Aurora · actualización visual
Nueva hoja `assets/aurora.css` exclusiva para pantalla, botones con gradientes y estados de interacción, portada con ilustración vectorial renovada y armonización del Atlas. Conserva los modelos, catálogo, galería y estilos de impresión de 5d. Las fotos externas siguen dependiendo del servidor de SYSCOM.

## Enlace al Atlas publicado
Los tres accesos al Atlas de la página principal apuntan a https://a01742778-rgb.github.io/atlas-electrico-mexico/ y se abren en otra pestaña. La carpeta `atlas/` se conserva como respaldo local; no se utiliza para esos accesos. La disponibilidad de la URL externa debe comprobarse en un navegador con conexión.

### V12.1 — Aurora Smooth
- Transiciones de botones y tarjetas más graduales, movimiento discreto y soporte de movimiento reducido.
- Los cuatro campos de datos del reporte muestran ejemplos mediante `placeholder` y empiezan vacíos en una sesión nueva. Los datos previamente guardados se conservan. Los ejemplos no se imprimen como valores reales.
- Se conservan los enlaces externos del Atlas y los módulos de cálculo.
