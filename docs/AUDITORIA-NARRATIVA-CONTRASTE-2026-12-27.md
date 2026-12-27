# Auditoría narrativa: lectura independiente y contraste

**Fecha:** 27-dic-2026  
**Objeto:** landing vigente en `main` (hero en commit 439c16c).  
**Fuentes:** [Brújula comunicacional](BRUJULA-COMUNICACIONAL.md), [Estructura landing](<estructura landing.md>), [Propuesta para Audiences/Ecosystem](<Propuestapara audiences-ecosystem.md>) y [Auditoría de referencia](AUDITORIA-NARRATIVA.md).  
**Límite:** esta lectura audita coherencia narrativa. No verifiqué las capacidades técnicas reales del producto ni abrí documentos fuera de los cuatro autorizados.

---

## 0. Resumen ejecutivo

La auditoría de referencia tiene razón en lo más importante: la landing ya cuenta una historia coherente y su mayor patrimonio es la honestidad sistémica. Mi primera lectura acertó en señalar desajustes documentales y de copy, pero sobrevaloró la vigencia del documento de estructura y convirtió una evolución legítima de la landing en un supuesto error de arquitectura.

La síntesis que recomiendo es:

1. **La arquitectura viva de la landing se queda.** El ChapterBreak en píxeles, la fusión de experiencia y evidencia dentro de BusCityStory, las tarjetas concretas de Audiences y la cabina futura de Operations son decisiones defendibles. No hay que restaurar la secuencia antigua.
2. **El documento de estructura se actualiza.** Debe describir la landing que existe, no obligar a la landing a volver al mapa anterior.
3. **La Brújula sigue siendo la autoridad narrativa.** Ahí sí hay deuda: el nivel 3 del hero no es el congelado y los metadatos todavía venden una idea anterior. Eso se corrige.
4. **La auditoría de referencia gana como lectura de valor; pierde como certificado de alineación exacta.** No revisó los metadatos, no contrastó el hero con la Brújula y fue demasiado generosa con algunas afirmaciones de estado.

No propongo una reescritura general. Propongo conservar lo que funciona, actualizar el mapa y pulir un grupo corto de frases.

---

## 1. Auditoría independiente (lectura base)

### 1.1. La arquitectura visible ya no coincide con el documento

El documento de estructura asigna:

- a **ChapterBreak**, la transformación bus → ciudad;
- a **Journey**, la experiencia del pasajero;
- a **HowItWorks**, el mecanismo del producto;
- a **Operations**, la trazabilidad actual.

La landing vigente asigna:

- a **ChapterBreak**, una pausa visual de ciudad con revelado en píxeles;
- a **HowItWorks**, la experiencia de pago del pasajero;
- a **Journey**, la evidencia que queda después del viaje;
- a **Operations**, la cabina futura que se llenará en el piloto.

Journey y HowItWorks viven dentro de `BusCityStory`, en el orden HowItWorks → Journey.

**Mi primera conclusión fue que esto era un fallo.** Tras leer la auditoría de referencia, la conclusión correcta es más matizada: es una **evolución documental no registrada**. La landing sigue teniendo doce piezas narrativas; la experiencia visible funciona como un recorrido de cuatro actos. Lo que no funciona es tener un documento oficial que describa otra cosa.

### 1.2. El hero cumple dos niveles de la Brújula, no tres

El hero vigente:

> Que moverse sea más claro.
>
> Cada viaje deja un registro. Cada registro aporta claridad.
>
> Enrutados aporta estructura y trazabilidad a la operación del transporte público en Venezuela.

El título y el mecanismo coinciden con la Brújula. El tercer nivel no:

- Brújula: “Enrutados digitaliza y organiza la información del transporte público para facilitar el seguimiento de los viajes y aportar mayor claridad a la operación.”
- Estructura landing: “Una capa digital que organiza y da trazabilidad al transporte público sin cambiar la realidad de la calle.”
- Landing: “Enrutados aporta estructura y trazabilidad a la operación del transporte público en Venezuela.”

Hay tres explicaciones distintas. La vigente es más corta, pero termina en una capacidad y no en el para qué; no conecta el registro con la claridad. La Brújula dice que el nivel 3 nunca aspira: explica utilidad concreta.

### 1.3. “Cada viaje” abre una tensión de alcance

La Propuesta fija este límite:

> “No se promete trazabilidad integral del efectivo ni registro de todos los viajes.”

El hero dice:

> “Cada viaje deja un registro.”

Puede leerse como “cada viaje que pasa por Enrutados”, pero el texto no lo precisa. La Brújula sí usa la misma frase en el nivel 2, así que la tensión está también dentro de los documentos rectores. Hay que resolverla por escrito, no dejarla al criterio del lector.

### 1.4. Algunas promesas de Audiences suenan más actuales que Operations

La Propuesta pide hablar de posibilidad y contexto (“pueden ayudar”, “procura”, “puede aportar”). La landing vigente tiene tarjetas más concretas:

- “Pagar sin buscar cambio.”
- “Cobrar y seguir ruta.”
- “Saber qué pasó en la ruta.”

Las dos primeras son específicas y locales, y me parecen mejores que los títulos genéricos de la propuesta. La tercera incluye:

> “La operación del día sin reconstruirla de planillas: unidades, efectivo declarado y saldos por confirmar.”

“Saldos por confirmar” respeta el límite de no presentar lo no verificado como cerrado. Pero el tiempo presente puede leerse como capacidad ya operativa, mientras Operations dice “En preparación” y el FAQ dice “Todavía no”. No es necesariamente una contradicción; es una **falta de gramática de estado**.

### 1.5. Los metadatos quedaron atrás

El `<title>`, el `og:title` y el `useDocumentTitle` siguen en:

> “Enrutados Venezuela | Un transporte más claro para todos”

Las descripciones sociales hablan de “conectar pasajeros, conductores y asociaciones” y de “registrar viajes, validar pasajes”. El hero ya eligió “Que moverse sea más claro”; el primer contacto en búsquedas y redes sigue vendiendo la idea anterior, con otro verbo y otro vocabulario.

### 1.6. Otros puntos que conviene vigilar

- El proof del hero dice “ASOCIACIÓN entiende la operación”. La Brújula distingue claridad de comprensión garantizada; la auditoría de referencia ya lo señaló.
- “+1.100 pruebas automáticas con base de datos real” es evidencia de ingeniería. La estructura pide evidencia comprensible para una asociación.
- La frontera “no es conciliación automática / no es verificación” aparece en Journey, Operations, Honesty y FAQ. Cada formulación aporta un matiz, pero el conjunto puede sentirse repetitivo.
- “La ruta mejora cuando todos tienen claridad” es el titular de la Propuesta y de la landing. La Brújula descarta “todos ven lo mismo”; el párrafo introductorio ya aclara que cada uno necesita algo distinto. Es una tensión de lectura, no una violación automática.
- “Chofer” es consistente en la landing; “conductor” aparece en metadatos y documentos. Hay que elegir el término canónico.

---

## 2. Contraste con la auditoría de referencia

### 2.1. Coincidencias

Las dos lecturas coinciden en:

- La landing tiene una voz clara y una columna vertebral reconocible.
- La **honestidad sistémica** es su activo narrativo más valioso.
- “Declarado no es verificado” y “No mostramos cifras que no existen” son principios hechos copy, no adornos.
- La Brújula se respeta en la intención general: propósito antes que herramienta, actores como participantes, límites declarados.
- El hilo “cada viaje deja un registro” existe y estructura la pieza.
- “Sin vueltas” opera como fusión de experiencia y mecanismo.
- La FAQ roza temas de Honesty y conviene vigilar que no los re-desarrolle.
- La frontera Audiences/Ecosystem es sana en su función general: valor por actor frente a relaciones del sistema.

### 2.2. Divergencias

| Tema | Auditoría de referencia | Mi lectura | Síntesis |
|---|---|---|---|
| Valoración global | “Cumple la Brújula en nivel sobresaliente” | “Coherente, con desajustes documentales y de copy” | La landing viva es sólida; los metadatos, el N3 y algunas frases impiden hablar de cumplimiento total. |
| Arquitectura | “Las doce secciones se recorren en orden real” | “Las funciones y el orden difieren del documento de estructura” | La arquitectura viva es válida; el documento de estructura está desactualizado. |
| ChapterBreak | No lo cuestiona | “La transformación se movió a BusCityStory” | Se queda el ChapterBreak en píxeles; se actualiza el mapa. |
| Journey / HowItWorks | “Fusión defendible en Sin vueltas” | “Los papeles quedaron intercambiados y falta una sección de mecanismo” | Se queda la fusión; el párrafo de mecanismo debe preservarse; se actualiza el documento. |
| Operations | “Capacidad operativa, frontera sana” | “Es una cabina futura; la trazabilidad actual vive en Lo que queda” | Se queda la cabina futura. La evidencia actual ya tiene dueña: Lo que queda. |
| Límites de Audiences | “Se respetan al pie de la letra” | “Hay tensiones de tiempo presente y alcance” | La dirección se respeta. Ajustar la tarjeta de la asociación y acotar “cada pago” a lo digital. |
| “Cada viaje deja registro” | Hilo válido; vigilar el eco | Eco literal y riesgo de alcance | Se queda como hilo conductor; si se quiere rigor, precisar el alcance y evitar la repetición exacta como explicación. |
| Hero / N3 | Lo da por alineado | El N3 vigente no es el congelado | Llevar el N3 a la Brújula o actualizar formalmente la Brújula. |
| Metadatos | No los menciona | Siguen en la promesa anterior | Actualizar. |
| “ASOCIACIÓN entiende” | Lo marca como hallazgo | No lo había marcado | Adoptar la observación: “consulta” o “gestiona con información”. |
| ProofBand / Operations | Frontera sana | El proof con pruebas técnicas es poco narrativo | Mantener ProofBand; sacar el dato técnico del lugar protagónico. |

### 2.3. Lo que reviso de mi propia auditoría

Retiro estas conclusiones de mi primera lectura:

- **No sostengo** que la fusión Journey/HowItWorks sea un error. La auditoría de referencia tiene razón: en la landing viva puede funcionar como una unidad defendible, y el párrafo de mecanismo está presente.
- **No sostengo** que haya que restaurar el ChapterBreak bus → ciudad. El ChapterBreak en píxeles tiene una función propia como pausa visual; la transformación encaja mejor en BusCityStory.
- **No sostengo** que Operations deba volver a mostrar la trazabilidad actual. La sección puede ser honestamente prospectiva; la evidencia actual está en “Lo que queda”.
- **No sostengo** que las tarjetas actuales de Audiences contradigan gravemente la Propuesta. “Saldos por confirmar” y el tono concreto sostienen mejor la lectura de límites. Mi objeción se reduce a matices de tiempo y alcance.

Mantengo:

- La falta de sincronización entre hero vigente, Brújula y metadatos.
- La tensión de alcance de “cada viaje” frente al límite de la Propuesta.
- La conveniencia de una gramática clara de estado (prototipo / en preparación / piloto).
- El exceso de tecnicismo en el proof y la conveniencia de consolidar la frontera de verificación.

### 2.4. Lo que la auditoría de referencia no cubre

- El `<title>`, `og:title`, `og:description`, `twitter:description` y `useDocumentTitle`.
- La diferencia textual exacta entre el N3 del hero y el N3 congelado de la Brújula.
- La tensión concreta entre “Cada viaje deja un registro” y el límite de la Propuesta.
- La relación entre el tiempo presente de Audiences y el futuro de Operations.
- El uso de “conductor” en metadatos y “chofer” en la interfaz.

Ninguna de estas omisiones invalida su lectura positiva. Pero sí impide usarla como certificado de alineación completa.

---

## 3. Recomendación de canon

**Recomendación: la landing viva se queda como referencia de arquitectura; la Brújula se queda como referencia de promesa.**

- **Arquitectura:** actualizar `Estructura landing.md` para que describa la landing vigente: el ChapterBreak en píxeles, la fusión dentro de BusCityStory, la cabina futura y las tarjetas actuales. El documento debe dejar de pedir una restauración que la landing ya superó.
- **Promesa:** usar la Brújula para resolver el hero, el alcance y los verbos. Si se elige el N3 actual del hero, hay que actualizar la Brújula; no pueden convivir dos versiones.
- **Auditoría de referencia:** conservarla como línea base de tono, honestidad y vigilancia. Añadirle una nota de que la estructura viva es el mapa acordado y que quedan los puntos de este documento.
- **ChapterBreak y BusCityStory:** no revertir. El mapa se ajusta, no la escena.
- **Operations:** mantener la cabina futura, con su etiqueta de “En preparación”. La trazabilidad actual se lee en “Lo que queda”.
- **Audiences:** mantener las tarjetas concretas. Ajustar solo lo que dé una lectura de estado equivocada. No reinstalar los bullets genéricos de la propuesta.

---

## 4. Sección por sección: qué se queda, qué se ajusta, qué se descarta

| Sección | Se queda | Ajuste propuesto | Se descarta / se actualiza |
|---|---|---|---|
| **Hero** | H1, mecanismo, CTAs, prueba de actores y ausencia de la retórica del dinero. | Llevar el N3 a la versión congelada de la Brújula, o actualizar la Brújula si se conserva el actual. Revisar “ASOCIACIÓN entiende”. Precisar el alcance de “cada viaje” si se mantiene literal. | El N3 que no coincide con la Brújula deja de ser una variante “equivalente”; se elige una versión. |
| **Metadatos** | El título visible del sitio puede mantenerse si se actualiza a la Brújula. | `<title>`, `og:title`, `og:description`, Twitter y `useDocumentTitle` alineados a “Que moverse sea más claro” y al vocabulario elegido. | “Un transporte más claro para todos” y las descripciones actor-céntricas. |
| **ProofBand** | “Prototipo funcional”, “3 apps”, “QR”. | El dato de las pruebas automáticas puede quedar como evidencia secundaria; el protagonismo debe ser para una prueba comprensible por una asociación. | El inventario técnico como principal argumento de madurez. |
| **Problem** | La sección completa: diagnóstico, preguntas, datos ilustrativos y ausencia de solución adelantada. | Ninguno de fondo. | Nada. |
| **ChapterBreak** | El revelado en píxeles y la ciudad como pausa. | Nada visual. Actualizar la descripción en la estructura. | La exigencia de que esta sección sea la transformación bus → ciudad. |
| **Audiences** | Antetítulo, titular, introducción y tarjetas concretas con sus imágenes. | Ajustar la tarjeta de la asociación al estado de la cabina; acotar “cada pago” a los pagos digitales; decidir si “todos tienen claridad” se queda o se matiza. | Los bullets genéricos de la propuesta como obligación; no hace falta reinstalarlos. |
| **Ecosystem** | El sistema de tres perspectivas, el flujo de relación y las pantallas ilustrativas con su rótulo. | Aclarar en el mockup qué es función actual y qué es ilustración/futuro; reducir si hace falta la repetición de acciones individuales. | La idea de que Ecosystem debe “mostrar beneficios”; su dueña es Audiences. |
| **Sin vueltas / Lo que queda** | La fusión dentro de BusCityStory y el orden experiencia → evidencia. | Conservar el párrafo de mecanismo (“Detrás del gesto, el servidor registra…”). Si se quiere más precisión, revisar el rótulo “Cómo funciona” sin convertirlo en una nueva sección. | La restauración obligatoria de Journey y HowItWorks como secciones separadas y el orden antiguo. |
| **Operations** | La cabina vacía, “En preparación” y “No mostramos cifras que no existen”. | Reforzar la lectura de “lo que se medirá”, no de capacidad ya operativa. | La exigencia de que esta sección demuestre la trazabilidad actual. |
| **Honesty** | La sección completa y su función de límites. | Ninguno de fondo. | Nada. |
| **FAQ** | Las preguntas y respuestas actuales, con su tono directo. | Añadir una pregunta directa sobre quién recibe el dinero si sigue siendo una fricción; evitar que las respuestas re-desarrollen Honesty. | La idea de que la FAQ debe repetir lo que ya explica otra sección. |
| **Contact** | El formulario transparente, el aviso de que no guarda datos y el canal de WhatsApp. | Alinear el encabezado y el botón con “iniciar un piloto” si se quiere una llamada más concreta. | “Algo distinto” como única propuesta de valor del cierre. |
| **Documentos** | La auditoría de referencia y la Brújula como línea base. | Actualizar la estructura a la arquitectura viva; actualizar el N3 de la Brújula o del hero; actualizar la Propuesta si las tarjetas actuales son la nueva versión aprobada. | La ficción de que los tres documentos y la landing dicen exactamente lo mismo. |

---

## 5. Decisiones que conviene cerrar

1. **¿Quién manda en arquitectura?** Recomendación: la landing viva. Se actualiza la estructura.
2. **¿Qué N3 se queda?** Recomendación: el de la Brújula, salvo que se decida una actualización formal de la Brújula.
3. **¿“Cada viaje” queda literal?** Recomendación: mantenerlo como hilo conductor y precisar en el discurso que se refiere a los viajes que pasan por Enrutados.
4. **¿“Todos tienen claridad” se queda?** Recomendación: se queda con la introducción que ya distingue necesidades; si se quiere rigor máximo, “cada uno con la claridad que necesita”.
5. **¿Operations sigue siendo futura?** Recomendación: sí. Es honesta y la evidencia actual está en Lo que queda.
6. **¿Se reinstalan los bullets de la Propuesta?** Recomendación: no. Las tarjetas actuales son más específicas y ya tienen el matiz de “saldos por confirmar”.
7. **¿Se reescribe el proof?** Recomendación: no como bloque; se baja el protagonismo del dato técnico.

---

## 6. Próximo paso

Con estas decisiones cerradas, el trabajo se divide en tres commits acotados:

1. **Documentación:** actualizar la estructura a la landing viva y reconciliar el N3 de la Brújula con el hero.
2. **Copy:** hero, metadatos, “ASOCIACIÓN entiende”, tarjeta de la asociación, proof y cierres.
3. **Vigilancia:** dejar la auditoría de referencia y este contraste como línea base para futuras revisiones.

No hay que rehacer la landing. Hay que dejar de tener dos mapas y tres versiones de una misma promesa.
