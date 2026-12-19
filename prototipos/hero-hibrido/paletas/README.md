# Paleta del hero híbrido

Fecha: 2026-12-17. **Estado (actualizado 2026-12-19): Cobalto vivo es la paleta
vigente aplicada a la landing (decisión D11).** Asfalto cálido (D9) quedó como
antecedente histórico; los tokens de Cobalto son los de la tabla de abajo, con
`--surface-light: #f4f7ff` para el formulario.

## Decisión (2026-12-17)

- **Elegida:** Asfalto cálido, con acción naranja.
- **Segunda opción:** Cobalto vivo, por si Asfalto no se sostiene al llevarlo a
  las demás secciones de la landing.
- **No adoptada en esta etapa:** Verde eléctrico. Queda documentada como
  exploración de una identidad distinta.
- La decisión quedó registrada como D9 en
  [la constitución](../../docs/DESIGN-CONSTITUTION.md), que ya describe los tokens
  nuevos.
- La paleta se aplicó en el prototipo y en la landing.

## Cómo verlo

- [Comparativa de escritorio](comparativa-escritorio.png)
- [Comparativa móvil](comparativa-movil.png)
- Capturas individuales: `anterior-*`, `asfalto-calido-*`, `cobalto-vivo-*`,
  `verde-electrico-*`.

Las capturas usan el prototipo ya corregido (entradilla, cabecera y marca) y
tienen la misma composición; solo cambian los colores. La dirección «Verde
eléctrico» incluye además una gradación de la foto del bus para que no choque
con el fondo: es parte de la propuesta, no de un ajuste de tokens.

## Direcciones

| | Anterior | Asfalto cálido | Cobalto vivo | Verde eléctrico |
|---|---|---|---|---|
| Idea | Noche azul, cyan de acción | Asfalto cálido de noche; la luz del bus es el azul | Azul más profundo y saturado, con acción naranja | Ruptura con el azul: verde oscuro, lima y coral |
| Fondo `--bg` | `#0a1628` | `#13100d` | `#0a1138` | `#061c18` |
| Fondo alterno `--bg-soft` | `#0d2438` | `#1c1712` | `#101a52` | `#0a2a24` |
| Superficie `--surface` | `#142838` | `#241c16` | `#16235f` | `#0e352d` |
| Texto `--ink` | `#ffffff` | `#fff8ef` | `#f4f7ff` | `#f4fff9` |
| Texto secundario `--ink-soft` | `#8fa3b3` | `#c9b9a7` | `#a9b6e0` | `#a7c9bd` |
| Texto sobre foto `--ink-on-image` | `#b8c9d9` | `#efe5d8` | `#dbe4ff` | `#dcf5e9` |
| Énfasis | cyan `#22d3ee` | cyan `#22d3ee` | cyan `#38e2ff` | lima `#c8f24a` |
| Acción primaria | cyan `#22d3ee → #0ea5e9` | naranja `#ff9a4f → #ff7a26` | naranja `#ffb463 → #ff8a2e` | lima `#c8f24a → #9fd226` |
| Foco | naranja `#f59e0b` | naranja `#ff8a3c` | naranja `#ffa24a` | coral `#ff6f4d` |
| Borde `--line` | `rgba(143,163,179,.2)` | `rgba(241,226,207,.16)` | `rgba(166,185,230,.2)` | `rgba(180,220,205,.2)` |
| Marca | cyan → naranja | se conserva | se conserva | se recolorea lima → coral |
| Foto del bus | original | original | original | gradada a verde/teal |
| Línea de Ruta | cyan → naranja | se conserva | se conserva | pasaría a lima → coral |

Asfalto se implementó con `--action: #ff9a4f` y `--action-strong: #ff7a26`;
`--orange: #ff8a3c` queda para la marca, el foco y las señales. En la landing se
añadió además `--surface-light: #f5ecdf` para el formulario de contacto.
Los valores de acción de Cobalto y Verde son los de la exploración. En «Verde
eléctrico» los valores de `--cyan` y `--orange` se usaron como contenedores de
lima y coral; si se retomara, conviene renombrar los tokens por rol.

## Lo que cambia y lo que cuesta

### Asfalto cálido (elegida)

- **Por qué funciona:** el problema del estado anterior no era tanto el cyan o
  el naranja como que el fondo, la foto, las superficies y el acento vivían todos
  en la misma familia azul. Al pasar el fondo a un negro cálido de asfalto, el
  azul del bus deja de ser el ambiente y se vuelve la luz. El naranja de la marca
  gana presencia como acción y la página tiene contraste frío/cálido.
- **Decisión de rol:** la acción primaria pasa de cyan a naranja. Cyan queda para
  énfasis y marca. Eso choca con la regla anterior «un solo acento de
  interacción» y con «cyan marca lo que se puede accionar»; la migración a la
  landing debe reescribir esa regla y decidir si los enlaces y el foco también
  pasan a naranja o si se quedan en cyan.
- **Costo:** bajo en activos. La marca y la foto se conservan; cambian tokens,
  sombras, fondos cálidos y el botón primario. La palabra «Venezuela» del
  logotipo mide 4.4:1 sobre la foto en esta combinación; es logotipo y está
  exenta, pero se puede oscurecer un poco el velo superior si se quiere superar
  4.5:1 también ahí.

### Cobalto vivo (segunda opción)

- **Por qué funciona:** es la evolución más segura. Mantiene la noche, el bus y
  la marca, pero cambia el petróleo apagado por un azul más profundo y
  saturado. El botón naranja da el golpe de temperatura que falta hoy.
- **Costo:** bajo. La foto y la marca encajan sin retoques. Sigue siendo una
  paleta azul; si el objetivo es salir del azul, esta no es la respuesta.
- **Contraste:** no hubo textos por debajo de 4.5 en la medición (mínimo 4.98 en
  escritorio y 8.42 en móvil), incluyendo el logotipo.
- **Cuándo retomarla:** si al llevar Asfalto a las demás secciones el fondo cálido
  pelea con alguna fotografía o si se decide conservar la familia azul.

### Verde eléctrico (no adoptada)

- **Por qué funciona:** es la dirección realmente radical. Verde oscuro de
  fondo, lima como acento de acción y coral como señal de marca; la foto del bus
  se gradúa a teal para integrarse. Se siente más tropical y energética, y se
  diferencia de casi cualquier landing de tecnología oscura.
- **Costo:** alto. Cambia la marca (logotipo, Línea de Ruta, tarjeta social,
  foco) y la dirección de arte de la fotografía. Es un rediseño de identidad, no
  solo una paleta. Todos los textos medidos pasan AA (mínimo 6.2 en escritorio).
- **Riesgo de tono:** el lima es muy expresivo; para asociaciones de transporte
  puede leerse más «startup de movilidad» que «tecnología seria y honesta».

### La cuarta ruptura, fuera de estas capturas

Salir del modo oscuro a un fondo claro tipo papel cálido sería el cambio más
radical de todos. No lo incluí porque la foto nocturna del bus, la escena
bus → ciudad y la Línea de Ruta están construidas para oscuro; hacerlo bien
exigiría un rediseño de identidad completo, no una variante de tokens. Si te
interesa esa dirección, conviene tratarla como proyecto aparte.

## Medición

Método: captura con texto visible y captura con texto transparente, máscara de
glifos y contraste WCAG píxel por píxel sobre el fondo real, en 390 x 844 y
1440 x 900, con el menú cerrado. El texto del logotipo se reporta aparte por ser
exento; los textos de interfaz se miden contra el umbral de 4.5.

| Paleta | Mínimo entradilla del hero (1440) | Textos bajo 4.5 (sin contar logotipo) | Mínimo general |
|---|---|---|---|
| Anterior | 5.81:1 | ninguno | 4.19:1 (logotipo) |
| Asfalto cálido | 8.54:1 | ninguno | 4.40:1 (logotipo) |
| Cobalto vivo | 7.95:1 | ninguno | 4.98:1 |
| Verde eléctrico | 8.88:1 | ninguno | 6.20:1 |

## Por qué se eligió Asfalto

Es el cambio que más se siente sin convertirse en otra marca: conserva el
logotipo, la foto y la Línea de Ruta, y resuelve el problema de «todo es azul»
poniendo el azul en la luz del bus y el calor en el asfalto. Cobalto vivo queda
guardado como la alternativa si Asfalto no funciona en el resto de la landing.

## Landing: antes y después (2026-12-17)

- Página completa en escritorio: [antes](landing-antes-escritorio.jpg) /
  [después](landing-despues-escritorio.jpg).
- Página completa en móvil: [antes](landing-antes-movil.jpg) /
  [después](landing-despues-movil.jpg).
- Sección de contacto: [antes](landing-contacto-antes.png) /
  [después](landing-contacto-despues.png).

La foto del bus y la escena 3D bus → ciudad conservan su iluminación nocturna
propia; el resto de superficies, acciones y tarjeta social pasaron a Asfalto.

## Implementación en la landing (2026-12-17)

- Se actualizaron los tokens de `src/styles/tokens.css` y §2, §4 y D9 de la
  constitución. Se añadieron `--action`, `--action-strong`, `--ink-on-image` y
  `--surface-light`.
- Se migraron los literales de azul petróleo, grises fríos, naranjas anteriores
  y superficies oscuras de la landing. Los botones primarios usan la acción
  naranja; el naranja queda para marca/foco y el cyan para marca/énfasis.
- Se reforzaron el velo derecho del hero y el velo superior de la cabecera para
  que la entradilla, los roles y la navegación mantengan contraste sobre la luz
  del bus.
- La sección de contacto dejó el degradado violeta y pasó a una superficie
  cálida con acento naranja. Su formulario usa `--surface-light` y texto oscuro
  cálido. La marca y la Línea de Ruta conservan sus colores.
- La tarjeta social se rediseñó en Asfalto cálido; su PNG y su SVG quedaron
  actualizados, y `theme-color` pasó a `#13100d`.
- Se corrigió el nombre accesible de la marca (se quitó el `aria-label`
  sobrante) y se mejoraron los contrastes de la maqueta del teléfono.
- Verificación: build, typecheck, lint y tests pasan. Axe-core da **0 reglas
  incumplidas** en 390, 768 y 1440. El mínimo de texto del primer pantallazo es
  **5.16:1 en 390, 5.32:1 en 768 y 7.66:1 en 1440** (sin el logotipo). El
  auditor de layout sigue reportando los desbordes y recortes conocidos de la
  maqueta del teléfono.

Queda fuera de esta migración la iluminación propia de la escena 3D bus → ciudad
y el color del favicon; se conservan como assets originales.
