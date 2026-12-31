# Auditoría narrativa de la landing

**Fecha:** 27-dic-2026
**Método:** Brújula comunicacional (`docs/BRUJULA-COMUNICACIONAL.md`), paso 7
(coherencia transversal) aplicado a las doce secciones.
**Referencias:** `docs/estructura-landing.md` (línea narrativa y matriz de
riesgos) y `docs/Propuestapara audiences-ecosystem.md` (límites de las
afirmaciones).
**Objeto:** narrativa completa de la landing en su estado actual, con el
hero ya bajo la arquitectura de la promesa (commit 439c16c).

---

## 1. Dictamen general

La landing cumple la brújula en nivel sobresaliente. La columna vertebral
definida en `estructura-landing.md` (cuatro actos: Descubrimiento →
Conexión → Comprensión → Confianza y acción) se recorre en orden real y
las doce secciones respetan la regla de las tres condiciones: idea nueva,
pregunta distinta, prepara la siguiente.

La columna más valiosa del proyecto — y la menos común en el sector — es
la **honestidad sistémica** del copy: la tabla de palabras protegidas no
solo se respeta, sino que se convierte en titulares.

---

## 2. Validaciones con evidencia

**La arquitectura de los cuatro actos está viva.**

| Acto | Secciones | Pregunta que responde |
|---|---|---|
| Descubrimiento | Hero → ProofBand → Problem | ¿Qué es, existe, y por qué hace falta? |
| Conexión | ChapterBreak → Audiences → Ecosystem | ¿Quiénes participan y cómo se relacionan? |
| Comprensión | Sin vueltas → Lo que queda → La cabina | ¿Cómo se vive, qué queda registrado, qué se medirá? |
| Confianza y acción | Hablemos claro → Preguntas → Primera ruta | ¿Hasta dónde llega, qué dudas quedan, qué hago ahora? |

**La tabla de palabras protegidas hecha titular:**

- «Declarado no es verificado» — registro ≠ verificación.
- «El registro no es para ganar: es para entenderse» — propósito del
  registro sin soberbia.
- «No mostramos cifras que no existen» — la cabina vacía (guiones y
  «EN PREPARACIÓN») es prudencia hecha diseño.
- «El sistema no mueve el efectivo. Deja constancia de los viajes
  digitales y de lo que cada persona declara y confirma» — honestidad
  del verbo en estado puro.

**Los límites heredados del documento de Audiences se respetan al pie de
la letra:** efectivo declarado y saldos *por confirmar*; el colector
ausente como rol técnico; ninguna trazabilidad integral prometida; la
asociación conserva sus procesos de revisión.

**Fronteras de redundancia sanas:**

- Audiences/Ecosystem: la primera da identidad y valor por actor; la
  segunda da relaciones («conviven en un solo sistema»). Sin solapamiento.
- ProofBand/Operations: la primera da evidencia de producto; la segunda
  da capacidad operativa. Sin solapamiento.

---

## 3. Hallazgos a vigilar

Ninguno es urgencia. Son los puntos frontera donde la redundancia podría
crecer en futuras iteraciones.

| # | Hallazgo | Qué dice la brújula | Estado |
|---|---|---|---|
| 1 | El proof del hero: «ASOCIACIÓN **entiende** la operación» | Claridad ≠ comprensión garantizada: el sistema informa, el humano entiende | Aterrizar a «consulta» o «gestiona con información» en la próxima puleada |
| 2 | «Sin vueltas» fusiona Journey + HowItWorks (el párrafo «Detrás del gesto, el servidor registra…» es mecanismo) | El riesgo «Alto» de la matriz se materializó como fusión, no como frontera | Defendible hoy: un párrafo, prudente, sin repetir. Vigilar que no crezca |
| 3 | «Cada viaje deja registro» titula «Lo que queda», repitiendo el mecanismo del hero | Paso 7: hilo conductor sí, explicación duplicada no | Hilo válido: el hero lo afirma, la sección lo desarrolla con sus cuatro rieles. Vigilar que el eco no se vuelva muletilla |

**Cuarto punto (roce menor):** dos preguntas de la FAQ rozan temas ya
cubiertos en «Hablemos claro» (efectivo y discrepancia bancaria). Al
abrirse los acordeones, verificar que las respuestas sean puntuales y no
re-desarrollen lo dicho en Honesty. Regla aplicada: la FAQ complementa,
no sustituye.

### Actualización 29-dic-2026 — Audiences pasa a vocabulario de necesidad

El cuerpo de las tres tarjetas describía acciones con el sistema
(presente indicativo: «ubica», «ve su día… con recibos», «queda
registrada»), pisando a Sin vueltas (el cómo pagar) y a Lo que queda
(recibos, declaraciones, registro). Se reescriben en forma de necesidad
(Audiences nombra; las dueñas desarrollan):

- Pasajero: «El pasajero necesita ubicar las unidades, elegir cómo pagar
  y consultar su actividad.»
- Chofer: «El chofer necesita cobrar sin perder el ritmo y tener respaldo
  de su día.»
- Asociación: «La asociación necesita entender la operación del día sin
  reconstruirla de memoria.»

Regla derivada: **Audiences usa vocabulario de necesidad (ubicar, elegir,
respaldo, entender); las secciones dueñas conservan el vocabulario de
sistema (registro, recibo, declaración).**

«Ubicar las unidades» se mantiene como necesidad declarada: la API de
mapas ya es capacidad real del sistema (código y pruebas la respaldan) y
queda el compromiso documentado de desarrollarla como se debe en las
secciones posteriores. Nombrar una necesidad con cobertura real no es
sobreprometer.

Nueva frontera a vigilar: **Problem/Audiences** — El desafío personifica
el dolor con preguntas; Audiences enuncia la necesidad en positivo.
Formas distintas, misma sustancia: vigilar que no converjan.

### Actualización 30-dic-2026 — Ecosystem adopta la tercera vía

La sección hablaba de «tres perspectivas» (vocabulario de Audiences:
identidad) y enumeraba qué hace cada app. Según su función narrativa
(comprensión del modelo: las relaciones), se reescribe sin coquetear con
qué hace cada app:

- Titular: «Un solo sistema. **Un mismo viaje**.» (la relación, no las
  personas).
- Intro: «Pasajero, chofer y asociación no necesitan confiar ciegamente:
  cada acción queda en su constancia, y la constancia es el lenguaje que
  todos comparten.»
- App 03: «Cuadra y liquida el día» (capacidad concreta; fuera el verbo
  cognitivo).

Decisión de brújula registrada: la tensión histórica entre actores puede
**reconocerse sin adjudicarse ni prometerse mediación** — el registro es
el lenguaje común que reduce la necesidad de confianza ciega, no un
árbitro. El valor social humanista se aspira (propósito), no se promete
(capacidad): es la tercera vía entre callar el contexto y prometer la
reconciliación.

### Actualización 30-dic-2026 (tarde) — La sección estrella

Diagnóstico tomográfico y automatización de la escena bus→ciudad:

**Animación (verificado medido):** erosión y reintegración pasan de
relojes binarios propios (3,2 s al cruzar un trigger, sin relación con la
lectura) a rampas conducidas por la fase del documento. El usuario
conduce el gesto con la rueda, al ritmo de su lectura: a fase 0,40 la
erosión va 0,49; a fase 0,63 la ciudad va 0,19. La escena reacciona
integralmente.

**Entrada de textos:** nuevo hook compartido `use-typewriter` (14 ms por
letra; prefers-reduced-motion enciende todo). Cada riel teclea al
activarse — la entrada rígida de máscara queda atrás.

**Narrativa (validada):**
- Intro de HowItWorks enlaza el gesto con el hilo: «Tres formas de pagar,
  un mismo viaje que queda registrado.» El bus deja de ser «el QR» y pasa
  a ser el viaje completo (las tres formas producen constancia).
- Riel PAGO MÓVIL DIRECTO de Journey: pasa de gesto duplicado con
  HowItWorks a consecuencia del registro: «La referencia del pasajero y
  la confirmación del chofer quedan unidas en el registro del día.» El
  nombre del riel se mantiene.
- Nota mecanismo de HowItWorks acortada: se retira la oración del
  servidor (la animación ya la cuenta visualmente); quedan la condición
  offline y el piloto adaptable.

El hallazgo 2 (fusión Journey/HowItWorks) se resuelve por frontera de
forma: HowItWorks cuenta el gesto, Journey cuenta la consecuencia. El
hallazgo 3 (hilo «cada viaje deja registro») se extiende al intro de
HowItWorks como hilo válido — sin explicación duplicada.

### Actualización 31-dic-2026 (mañana) — Relojes con disparo narrativo

La sección estrella vuelve a la automatización temporal (relojes A y B
de la v15), pero con la corrección central que pedía la auditoría de
sincronización: los disparadores dejan de ser umbrales de fase de scroll
y pasan a ser **la entrada real de cada sección** (Sin vueltas establecida
arma la erosión; Lo que queda entra y arma el ensamble). La fase de
scroll sigue gobernando solo la llegada del bus.

Detalles de oficio:
- Disparo por posición (top del panel < 50 % del viewport): funciona con
  scroll suave y con saltos directos (teclado, atajos, rueda fuerte).
- One-shot narrativo: el viaje quedó registrado, no se desregistra —
  subir no revierte la ciudad formada.
- Compuerta intacta: el ensamble no arranca hasta que la erosión supere
  el 72 %.
- prefers-reduced-motion: estados discretos por evento, sin relojes.

Matriz de sincronización verificada en vivo (lenta/normal/rápida/
reversa/reduce): la erosión corre durante la lectura de Sin vueltas, el
ensamble durante la entrada de Lo que queda, y ningún acto invade el
tiempo narrativo de la sección vecina.

### Actualización 31-dic-2026 — El paquete de viajes, mencionado sin pompa

La innovación del paquete prepagado (hasta 10 viajes, Pago Móvil a la
cuenta de la asociación, QR al abordar, liquidación al final del día) es
la forma explícita del riel 01 (Con saldo). Se evaluó con la brújula si
merecía contexto detallado: el dictamen fue **mención prudente, no
pompa**, por tres razones:

1. El piloto aún no corre en campo (Honesty lo dice en voz alta);
   celebrar la modalidad antes de la validación contradice la prudencia.
2. Sin vueltas es hilo y gesto, no catálogo de producto: el detalle de
   una modalidad vive en la FAQ, no en la narrativa principal.
3. La pieza sensible (liquidez diferida al chofer) ya tiene su hogar
   honesto en el riel 04 de Journey y en Honesty.

Decisión: una línea en el riel 01 de HowItWorks («también puede comprar
un paquete de viajes por adelantado») y una pregunta de FAQ con la cadena
honesta completa (pago a la asociación, QR al abordar, liquidación al
final del día — sin esconder la diferencia de liquidez). La resistencia
de los choferes se validará con el piloto, no con copy.

### Actualización 31-dic-2026 — Ecosystem nombra la cadena

Las pestañas dejan de describir funciones aisladas y nombran la
participación de cada actor en la constancia común. Se mantienen el
titular, la introducción y el flujo; cambian los `context` de las tres
apps:

- Pasajero: «Se hace presente en el sistema a través de su app: paga o
  declara su pago.»
- Chofer: «Valida con su app lo que el pasajero declara y registra lo que
  cobra.»
- Asociación: «Gestiona en la palma de la mano: aprueba recargas, recibe
  lo que declara su flota y cierra el día.»

La integración se demuestra por la cadena que el lector puede seguir:
declara → valida → cierra. Se retiran del copy «asistente personal» y
«panel» para que el actor sea el sujeto y el validador sea el chofer; se
evita «recibir reportes» por vago. La palabra «presencia» se conserva
como verbo y la imagen de la «palma de la mano» se mantiene.

### Actualización 31-dic-2026 (mediodía) — Ecosystem retira las taglines

La línea de flujo ya enuncia la función de cada app; las taglines la
repetían («Cuadra y liquida el día» frente a «Cuadra el día y liquida con
recibo»). Se retiran de las tres pestañas y del modelo de datos; se
conservan el flujo, los nombres, las insignias de app y el panel de
contexto. Con ello quedan tres capas: flujo (relación), selector de app
(icono + nombre) y detalle (participación en la constancia).

---

## 4. Matriz de riesgos de redundancia — estado al 27-dic-2026

Matriz heredada de `estructura-landing.md` §13, auditada contra la
narrativa actual:

| Pares | Riesgo | Estado hoy |
|---|---|---|
| Hero / Problem | Medio | Sano: promesa frente a problema |
| ProofBand / Operations | Alto | Sano: evidencia frente a capacidad |
| Problem / ChapterBreak | Bajo | Sano: argumento frente a pausa visual |
| Audiences / Ecosystem | Alto | Sano: identidad frente a relaciones |
| Journey / HowItWorks | Alto | Fusionado en «Sin vueltas» — vigilar (hallazgo 2) |
| HowItWorks / Operations | Alto | Sano por absorción: el mecanismo quedó reducido a un párrafo prudente |
| Operations / Honesty | Medio | Sano: capacidad frente a límites |
| FAQ / resto | Alto | Riesgo residual en 2 preguntas — revisar al abrir acordeones |

---

## 5. Plantilla heredada para futuros textos

Del documento de Audiences (2024), adoptada como formato obligatorio para
todo copy nuevo. Cada pieza debe declarar:

1. **Qué afirmo** — la capacidad o valor, en palabras de la tabla
   protegida.
2. **Qué no estoy afirmando** — el límite explícito de la palabra usada.
3. **Dónde se desarrolla** — qué sección es dueña de esa idea (regla del
   paso 7: una idea, una dueña).

---

## 6. Criterio de vigilancia

Esta auditoría es la **línea base**. Toda modificación narrativa futura se
compara contra este documento, no contra el gusto del momento:

- Un texto nuevo debe pasar la criba de líneas rojas de la brújula y la
  plantilla de la sección 5.
- Un texto modificado debe demostrar que no empeora ningún hallazgo de la
  sección 3.
- Si una sección cambia de dueña una idea (por ejemplo, si «Sin vueltas»
  suelta el mecanismo), la matriz de la sección 4 se actualiza en el
  mismo commit.

> Sabiendo de dónde venimos, en dónde estamos y a dónde vamos: esta
> auditoría es la fotografía del «en dónde estamos».
