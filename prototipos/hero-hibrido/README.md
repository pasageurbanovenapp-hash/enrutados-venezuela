# Hero híbrido · prototipo aislado

Propuesta visual para el hero de Enrutados Venezuela. **La composición no está
integrada a la landing; la paleta Asfalto sí lo está.** La fuente de verdad de
diseño sigue siendo
[`docs/DESIGN-CONSTITUTION.md`](../../docs/DESIGN-CONSTITUTION.md).

Fecha: 2026-12-17. Rama: `experimento/footer-reveal`.
Última actualización: 2026-12-17, con las correcciones de la revisión de interfaz
y la paleta Asfalto cálido aprobada.

## Lectura de diseño

Rediseño-preservación de una landing de transporte público para asociaciones,
conductores y pasajeros en Venezuela, que se abre en teléfonos de gama media o
baja y a plena luz. Se conserva el lenguaje oscuro y cinematográfico (asfalto
cálido, cyan, DM Sans + Space Mono, fotografía real del bus) y se cambia la
composición del hero y el descanso del texto.

Diales del proyecto según la constitución (D8): variación 5, movimiento 4,
densidad 3. No se usan los diales genéricos de la skill.

## Qué propone

- **Móvil (<= 680 px).** La foto del bus deja de ser fondo del texto y pasa a ser
  una banda superior. El copy vive sobre el fondo de asfalto cálido, sin panel
  translúcido: eyebrow, titular, entradilla y los dos CTA caben en el primer
  pantallazo. La banda reserva su espacio con `aspect-ratio` y un tope
  `min(340px, 36svh)`, que mantiene los CTA visibles en pantallas de 640 a
  667 px de alto.
- **Escritorio (> 680 px).** Se conserva la escena full-bleed con el bus a la
  izquierda y el copy a la derecha. Se adelanta y refuerza el velo lateral para
  que el texto no caiga sobre el faro. Entre 681 y 1200 px el velo es más
  fuerte porque el recorte de la imagen acerca la escena al copy.
- **Titular y entradilla.** El titular no cambia. Se añade
  `text-wrap: balance` para evitar líneas huérfanas. La entradilla baja de 33 a
  17 palabras y conserva la voz de la fuente de verdad: «Pasajero, chofer y
  asociación pueden consultar cada viaje registrado y reclamarlo. El dinero
  nunca pasa por Enrutados.»
- **Header.** Se añade un velo superior para que la marca y la navegación no
  compitan con la foto. En la captura de «Antes» se ve por qué: el cyan del
  logo se monta sobre la luz del bus.
- **Banda de prueba.** Se conserva tal cual, incluido **+1.100**. No se cambia
  por «Piloto» como proponía el asesor externo.
- **Fila de roles.** La fila repetida de PASAJERO / CHOFER / ASOCIACIÓN sale del
  hero para respetar el límite de cuatro elementos de texto y no duplicar la
  banda. Los tres actores siguen nombrados en la entradilla, en la banda
  («3 apps: pasajero, chofer y asociación») y desarrollados en Audiences. Si se
  quieren de vuelta los verbos de rol en el primer pantallazo, es una línea y
  se reinserta.

## Qué se conserva

- Estructura de tokens, radios, tipografías y escala `--fs-*`; la paleta se
  actualizó a Asfalto cálido.
- Imagen del hero, variantes AVIF/WebP y su prioridad de carga (`fetchpriority="high"`).
- Etiquetas de los CTA, anclas (`#inicio`, `#piloto`, `#como-funciona`),
  `data-testid`, marca y barra de navegación.
- La banda de prueba y su número.
- La voz del copy y el principio de honestidad.

## Movimiento

El prototipo es estático a propósito para comparar composición con capturas
reproducibles en `prefers-reduced-motion`. **No** se añade un segundo motor de
animación ni GSAP: la integración conservará la máquina de estados y la
coreografía actuales del hero. El hover de botones mantiene sus transiciones de
color y solo mueve en espacio cuando el usuario no pide movimiento reducido.

## Capturas

Todas tomadas con `prefers-reduced-motion` (estado final, reproducible).
Las capturas del antes y del híbrido ya usan Asfalto cálido; el recorrido de la
paleta anterior está en `paletas/anterior-*`.

La carpeta `capturas/` no se versiona: se regenera con `node tools/capturar-hero-hibrido.mjs`.

| Archivo | Qué muestra |
|---|---|
| `capturas/comparativa-movil.png` | Antes e híbrido en 390 x 844, primer pantallazo |
| `capturas/comparativa-escritorio.png` | Antes e híbrido en 1440 x 900, primer pantallazo |
| `capturas/comparativa-movil-completo.png` | Hero y banda completos en móvil |
| `capturas/comparativa-escritorio-completo.png` | Hero y banda completos en escritorio |
| `capturas/antes-*.png`, `capturas/despues-*.png` | Piezas individuales |
| `capturas/medidas.json` | Cajas, visibilidad del CTA y auditoría de anchos |

## Medidas

| Medida | Antes | Híbrido |
|---|---|---|
| Alto del hero en 390 x 844 | 850 px | 744 px |
| Banda de prueba en 390 x 844 | empieza en 850 (no se ve) | empieza en 744 (se asoma) |
| CTA inferior en 390 x 844 | 608 px, visible | 680 px, visible |
| Alto del hero en 1440 x 900 | 814 px | 760 px |
| Banda de prueba en 1440 x 900 | 814 a 917 (no cabe entera) | 760 a 856 (cabe entera) |
| Desborde horizontal | no | no en 320, 360, 375, 390, 680, 768, 1024 y 1440 |

Auditoría del prototipo: los CTA caben en el primer pantallazo en 360 x 640,
375 x 667, 390 x 844, 680 x 800, 768 x 1024, 1024 x 768 y 1440 x 900. En
320 x 568 siguen quedando por debajo del pliegue, aunque el hero baja de 967 a
672 px y los CTA suben de 673 a 608 px. No es el ancho objetivo de la
constitución (390 px), así que queda como borde conocido.

## Correcciones aplicadas tras la revisión

- **Entradilla sobre la foto.** Se añadió el token de rol `--ink-on-image` y
  `.hero-lede` lo usa. El color inicial de la corrección fue `#b8c9d9` (5.81:1
  a 1440 y 10.7:1 en 390). Con la paleta Asfalto cálido, el token quedó en
  `#efe5d8` y el peor par medido es **8.54:1 a 1440** y **15.23:1 en 390**;
  ningún píxel de letra queda por debajo de 4.5.
- **Navegación móvil hasta 780 px.** El punto de quiebre de la navegación se
  separó del de la portada (680 px): entre 681 y 780 px se usa el botón de menú
  y el panel móvil. La marca ya no se parte, los enlaces no se parten y no hay
  desborde horizontal. A 781 px vuelve la navegación de escritorio en una línea.
  Verificado en 681, 700, 748, 749, 768, 780 y 781 px, con el menú abierto a
  720 px.
- **Marca accesible.** Se quitó el `aria-label` del enlace de marca. El nombre
  accesible queda como el texto visible, «Enrutados Venezuela», y desaparece el
  choque que marcaba axe por la letra «e» del símbolo. La auditoría automática
  con axe-core queda en **0 reglas incumplidas** en 390, 768 y 1440 px.

Quedan abiertos los dos hallazgos bajos: el enlace para saltar al contenido y
los efectos de cursor en dispositivos táctiles. No se aplicaron en esta pasada.

## Paleta aprobada

El prototipo y la landing usan **Asfalto cálido** desde el 2026-12-17, con
acción naranja. **Cobalto vivo** queda como segunda opción. La decisión está
registrada como D9 en la constitución. La comparativa, los tokens y la
implementación están en [`paletas/README.md`](paletas/README.md).

## Cómo verlo

El prototipo es autocontenido (assets y fuentes copiados en `assets/`):

```bash
python3 -m http.server 4400 --directory prototipos/hero-hibrido
# abrir http://127.0.0.1:4400
```

O regenerar las capturas desde la raíz del repo:

```bash
pnpm --filter @workspace/enrutados-venezuela build
node tools/capturar-hero-hibrido.mjs
```

El script requiere Playwright en `tools/node_modules` e ImageMagick para las
comparativas. Sirve el build de la landing y el prototipo por separado.

## Decisiones pendientes

1. **Fila de roles en el hero.** Retirada para no duplicar la banda y respetar
   el hero de cuatro elementos. Se puede devolver debajo de los CTA; en móvil
   añade unos 100 px y saca la banda de prueba del primer pantallazo.
2. **Radio de los botones.** Se mantienen las píldoras actuales. El asesor
   proponía botones rectangulares; si se adoptan, hay que cambiarlos en todo el
   sitio, no solo en el hero.
3. **Espejo de la escena.** Se mantiene bus izquierda / copy derecha. La versión
   espejo del asesor (texto izquierda, bus derecha) no se probó en esta ronda.
4. **Peso y escena bus → ciudad.** Este prototipo no toca esa escena ni el
   presupuesto de peso de la página.

## Cambios aprobados fuera del prototipo

En la misma ronda se cambiaron las tres preguntas del pasajero en el Problem de
la landing y en su prototipo aislado:

- ¿Dónde consigo efectivo?
- ¿Cuánto pierdo en el cambio?
- ¿Quedó registrado mi pago?

La tarjeta de la asociación se mantuvo como estaba. El detalle de ese cambio
está en `src/components/sections/problem.tsx` y en
`prototipos/transicion-lateral-problem/index.html`.
