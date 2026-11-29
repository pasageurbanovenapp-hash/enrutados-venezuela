Read skill `redesign-existing-projects`

Voy a localizar la landing y leer únicamente su orden y copy actual; no haré cambios. Luego organizaré el mapa sección por sección y señalaré las decisiones narrativas pendientes.

Find files matching `**/*.{tsx,ts,jsx,js,vue,astro,html,mdx}`

Search for `ProofBand|ChapterBreak|HowItWorks|Audiences|Ecosystem|Operations|Honesty|Jour...`

Ran terminal command: git status --short

Encontré que la landing vive bajo `artifacts/enrutados-venezuela`; además, hay cambios ya presentes en Audiences y sus datos. Los dejaré intactos y basaré el análisis en el estado actual de esos archivos, leyendo también el orden real de renderizado y los textos que alimentan cada sección.

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\hero.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\features\\landing\\landing-page.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\problem.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\chapter-break.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\journey.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\proof-band.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\audiences.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\how-it-works.tsx"
}

Read , lines 1 to 220
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\ecosystem.tsx",
  "view_range": [
    1,
    220
  ]
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\faq-section.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\operations.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\contact.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\honesty.tsx"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\data\\audience-cards.ts"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\data\\faqs.ts"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\data\\ecosystem-actors.ts"
}

Read , lines 210 to 430
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\ecosystem.tsx",
  "view_range": [
    210,
    430
  ]
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\data\\contact.ts"
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\problem.tsx"
}

Read , lines 1 to 80
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\proof-band.tsx",
  "view_range": [
    1,
    80
  ]
}

Read 
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\layout\\footer.tsx"
}

Read , lines 1 to 130
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\problem.tsx",
  "view_range": [
    1,
    130
  ]
}

Read , lines 380 to 430
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\ecosystem.tsx",
  "view_range": [
    380,
    430
  ]
}

Search for `No hay|No existe|miles|millones|registro|pasaje|recaudación|piloto|prototipo|...`

Read , lines 120 to 230
Completed with input: {
  "path": "C:\\Users\\elvis\\Documents\\enrutados-venezuela-fix-refactor-paso-3\\artifacts\\enrutados-venezuela\\src\\components\\sections\\problem.tsx",
  "view_range": [
    120,
    230
  ]
}

Search for `Saldo disponible|Viajes hoy|Recaudación|offline activo|85/10/5|Tres momentos|...`

# Mapa narrativo de la landing actual

La lectura parte del orden de renderizado en `landing-page.tsx` y del copy que contienen las secciones y sus datos. **No hice cambios.**

El recorrido actual es: **Hero → ProofBand → Problem → ChapterBreak → Audiences → Ecosystem → Journey → HowItWorks → Operations → Honesty → FAQ → Contact.**

En el mapa indico qué sección debería preceder y seguir a cada una para que la historia avance. Es una recomendación narrativa, no una propuesta de cambio técnico.

## 1. Mapa por sección

| Sección | Pregunta y responsabilidad | Aporte propio y qué prepara | Redundancia actual | Precedente → siguiente recomendado |
|---|---|---|---|---|
| `Hero` | **¿Qué es Enrutados?** Presentar la propuesta: una capa digital para registrar, validar y dar trazabilidad al viaje sin cambiar la realidad de la calle. | Es la definición inicial del producto y abre la promesa de mayor claridad. Prepara el diagnóstico de por qué esa capa haría falta. | El bloque inferior resume qué hace cada actor —pasajero consulta y viaja, conductor valida, asociación entiende la operación—, casi el mismo resumen que la `ProofBand`. | Inicio → Problem |
| `ProofBand` | En su forma actual, responde: **¿qué hace cada actor, en pocas palabras?** Funciona como recapitulación breve, no como prueba. | “Una herramienta para el viaje completo” aporta una síntesis general, pero no una evidencia nueva. Si se conserva entre Hero y Problem, debería tener un cometido claro de orientación o transición. | Repite el trío de actores y beneficios que ya aparece en el Hero y que luego se desarrolla en Audiences y Ecosystem. No contiene cifras, resultados, testimonios ni otra evidencia que justifique “Proof”. | Hero → Problem, **solo si** su papel de recapitulación aporta algo distinto; de lo contrario, queda sin una función narrativa propia clara. |
| `Problem` | **¿Qué está fallando?** Diagnosticar la falta de información consistente, transparencia y conexión entre lo que viven los actores. | Es la formulación más concreta del problema: el pasajero pregunta por la unidad; la asociación pregunta cuántas unidades y viajes hubo; los datos existen, pero no se conectan. Prepara el cambio de capítulo. | “Sin trazabilidad” y “sin registros” reaparecen en Hero, ChapterBreak y Journey. La diferencia es que aquí sí se explican las consecuencias y los síntomas; esa explicación no debería repetirse después. | Hero → ChapterBreak |
| `ChapterBreak` | Según la intención planteada, **¿qué siento antes del siguiente capítulo?** Debe ser una pausa visual/emocional, no otro diagnóstico. | Puede marcar el paso del problema a lo que ocurre en un viaje, sin tener que introducir información nueva. | “Millones de viajes. Ninguno con registro” vuelve a afirmar la falta de registro ya diagnosticada en Problem. Además de repetirla, “millones” introduce una afirmación de escala que el resto del contenido no respalda. Así, el texto la hace argumentativa, aunque su función buscada sea cinematográfica. | Problem → Journey |
| `Journey` | **¿Qué ocurre durante un viaje?** Narrar sus momentos y dejar que se entienda como una secuencia vivida. | Aporta marcas de tiempo y una progresión: salida de la unidad, abordaje validado y registro visible para la asociación. Prepara la explicación de cómo el sistema registra esos sucesos. | Actualmente narra sobre todo el registro: escaneo del QR, descuento del pasaje y aparición en el tablero. Eso se acerca mucho a la explicación de mecanismo de HowItWorks y a las pantallas de Ecosystem. | ChapterBreak → HowItWorks |
| `HowItWorks` | **¿Cómo interviene Enrutados?** Explicar el mecanismo que registra y ordena lo ocurrido. | Debería aportar la transformación que hace el sistema: cómo una acción se captura, se relaciona con una ruta/unidad/turno y se convierte en información útil. La nota del piloto aporta además que la configuración se adaptará a cada asociación. | Sus pasos actuales —consulta de unidades, validación del abordaje y lectura de registros por la asociación— vuelven a contar acciones que también aparecen en Journey y Audiences. “Tres momentos” y “registro” refuerzan el solapamiento. | Journey → Audiences |
| `Audiences` y `audience-cards.ts` | **¿Por qué importan los actores y qué significa que tengan claridad?** La intención es argumentativa: explicar el valor de que cada actor entienda su parte del recorrido. | Introduce perspectivas específicas: el pasajero, el conductor/colector y la asociación no necesitan la misma información ni toman las mismas decisiones. Prepara una demostración de esas perspectivas. | El encabezado sí formula una tesis (“La ruta mejora cuando todos tienen claridad”), pero el párrafo y las tarjetas pasan pronto a funcionalidades y listas de beneficios: consultar saldo, mostrar código, escanear, cerrar caja, calcular el split. Eso se parece a una descripción de producto y se repite en Ecosystem. | HowItWorks → Ecosystem |
| `Ecosystem` y `ecosystem-actors.ts` | **¿Cómo se materializa el argumento?** Mostrar cómo se verían las perspectivas/aplicaciones para cada actor. | Los mockups de pasajero, conductor y asociación son su aporte distintivo: hacen visible el producto por rol. Prepara la conversación sobre qué información podrá observarse en operación. | El párrafo introductorio vuelve a argumentar que hay “tres perspectivas del mismo viaje” y “registros y métricas”; esa tesis ya pertenece a Audiences. Los contextos de las pestañas también repiten beneficios descritos allí. Además, los mockups muestran saldos, viajes, recaudación, conductores y liquidaciones concretas sin que el texto los identifique como datos ilustrativos. | Audiences → Operations |
| `Operations` | **¿Qué podremos observar?** Describir métricas y señales operativas, sin presentarlas como resultados obtenidos. | Los campos vacíos para unidades activas, viajes registrados y último registro expresan con claridad que aún no hay datos del piloto. La sección prepara la declaración de estado real del proyecto. | Parte de las capacidades vuelve a lo mostrado en Ecosystem y en las tarjetas de Audiences: viajes, recaudación, split y sincronización. “No mostramos cifras que no existen” contrasta con los números visibles en las pantallas de Ecosystem. Además, “cierre de caja automático a las 7:00 PM” y “split 85/10/5 ejecutado” son afirmaciones de funcionamiento, no solo métricas futuras. | Ecosystem → Honesty |
| `Honesty` | **¿Dónde estamos realmente?** Declarar la etapa y el modo de validación. | Su contribución propia debería ser el estado del proyecto, los límites actuales y cómo se comprobará la propuesta en campo. Prepara las respuestas a objeciones prácticas. | Repite acompañamiento y evolución gradual ya descritos en HowItWorks. También se solapa con Operations y con la FAQ sobre disponibilidad. Hay una posible discrepancia de etapa: aquí dice “etapa piloto” y “validamos […] con asociaciones reales”; Operations habla del “primer piloto” como futuro, y la FAQ dice “prototipo y validación”. | Operations → FAQ |
| `FAQ` y `faqs.ts` | **¿Qué necesito saber antes de acercarme?** Resolver objeciones: disponibilidad, efectivo, teléfono/conectividad, requisitos y cómo conversar. | Aporta respuestas específicas que no caben en el hilo principal y aclara que la experiencia final se definiría durante el piloto. Prepara la acción. | La disponibilidad y la etapa repiten Honesty. La respuesta sobre conectividad debe leerse junto a las afirmaciones de modo offline en Ecosystem y Operations: hoy la FAQ las presenta como algo que se revisaría con cada equipo y que aún se definiría. La última respuesta sobre cómo conversar anticipa Contact casi literalmente. | Honesty → Contact |
| `Contact` y `contact.ts` | **¿Qué hago ahora?** Dar un paso claro para iniciar una conversación sobre un piloto. | Aporta el canal y la acción: dejar un correo para abrir un mensaje, escribir directamente o usar WhatsApp. Es el cierre accionable de la historia. | La invitación al piloto ya aparece en el Hero y en la última respuesta de FAQ. Aquí la repetición es funcional si la sección se concentra en la acción concreta, sin volver a explicar beneficios o el problema. | FAQ → cierre/footer |

## 2. Diagnóstico de las tres relaciones solicitadas

### Journey vs HowItWorks: la distinción aún no se percibe con claridad

La intención sí está declarada, pero el copy actual mezcla ambos niveles:

- **Journey** se titula “Cada viaje deja registro” y presenta “Tres momentos”. En sus momentos 2 y 3 explica que el colector escanea el QR, el pasaje se descuenta y la asociación ve el registro.
- **HowItWorks** también propone “Tres momentos”; su segundo paso es la validación que deja constancia y el tercero convierte los registros en lectura operativa para la asociación.
- Por eso, ambas secciones cuentan casi la misma cadena: **abordaje/validación → registro → lectura de la asociación**. Comparten el evento, no solo el lenguaje visual.

**Dirección de copy para diferenciarlas:** Journey tendría que contar qué pasa en la experiencia del recorrido —los sucesos y su progresión—; HowItWorks, qué hace Enrutados con esos sucesos —capturarlos, ordenarlos y convertirlos en información consultable—. El paso 1 de HowItWorks (“El pasajero consulta ubicación de unidades”) actualmente parece una función de la aplicación, no explica el mecanismo de registro/ordenamiento. La duplicación más directa está entre el escaneo/registro recibido de Journey y la validación/lectura de registros de HowItWorks.

### Audiences vs Ecosystem: la pareja está en el orden correcto, pero el argumento queda débil

La adyacencia actual **Audiences → Ecosystem** sí permite leer una intención de argumento seguido de demostración: primero aparecen los actores y luego las aplicaciones/pantallas. Ecosystem sí materializa visualmente tres perspectivas.

El problema está en el copy de Audiences: aunque su título afirma que la claridad compartida mejora la ruta, las tarjetas se centran en acciones y funciones (“consulta”, “paga”, “valida”, “cierra caja”). Eso se acerca a la demostración de producto y deja poco espacio para explicar **por qué importa** que pasajero, conductor/colector y asociación tengan claridad. Ecosystem, a su vez, repite la idea de “tres perspectivas” en su introducción antes de mostrar las pantallas.

**Diagnóstico:** relación argumentativa y demostrativa plausible por orden y recursos, pero incompleta en el texto: Audiences enumera sobre todo funciones; Ecosystem es la parte que realmente demuestra.

### Problem vs ChapterBreak: pausa visual lograda, copy todavía argumentativo

Problem ya diagnostica la falta de registros conectados y las preguntas que quedan sin respuesta. ChapterBreak puede funcionar como respiración sin información nueva, pero su frase vuelve a afirmar que no hay registro. No es otro desarrollo del problema, aunque sí es una **repetición enfática** de su tesis; “Millones” añade además una escala no fundamentada en el resto de la landing.

Su encadenamiento narrativo más claro sería **Problem → pausa → Journey**: primero se entiende qué falla, luego hay una respiración y después comienza el capítulo de la experiencia.

## 3. ProofBand: diagnóstico y puntos de decisión

La `ProofBand` **no funciona actualmente como prueba**: no presenta evidencia verificable ni un resultado. Funciona como un resumen del papel de pasajeros, conductores y asociaciones.

Su contenido repite el resumen del Hero casi actor por actor: pasajeros que consultan/pagan, conductores que validan y asociaciones que entienden su operación. También anticipa lo que Audiences y Ecosystem explican con mayor detalle. En consecuencia, **hoy no introduce un dato narrativo indispensable ni prepara un capítulo distinto**; su justificación depende de decidir si la síntesis breve tiene valor propio.

Alternativas para decidir más adelante, sin eliminarla ni reducirla ahora:

1. **Resumen deliberado:** conservar la función de recapitulación, pero evaluar si su contenido aporta una síntesis distinta a la del Hero y a las secciones posteriores.
2. **Puente narrativo:** usar su lugar entre propuesta y diagnóstico para orientar el paso, en vez de volver a listar los mismos beneficios.
3. **Prueba únicamente si hay evidencia verificable:** no tratarla como prueba mientras solo contenga descripciones de funciones; cualquier afirmación de resultados tendría que estar respaldada, no inferida.

## 4. Tensiones de credibilidad que atraviesan la historia

- **Números visibles frente a “no mostramos cifras que no existen”.** Operations aclara que los datos reales llegarán con el primer piloto, pero los mockups de Ecosystem enseñan cantidades concretas, como saldo, viajes, recaudación y número de conductores, sin distinguirlas textualmente de datos reales.
- **Etapa del proyecto poco uniforme.** Honesty habla de etapa piloto y validación con asociaciones reales; Operations habla del primer piloto como próximo paso; FAQ lo sitúa en prototipo y validación. No queda claro si el primer piloto ya ocurre, está en preparación o aún no empieza.
- **Capacidad confirmada frente a capacidad por definir.** Ecosystem muestra modo offline y liquidación automática; Operations describe sincronización offline, cierre de caja y split como capacidades; FAQ dice que la conectividad y la experiencia final se revisarían durante el piloto. La landing no marca con claridad qué está disponible, qué está previsto y qué se validará.

**En síntesis:** el arco tiene piezas para contar propuesta → diagnóstico → experiencia → mecanismo → actores → demostración → observación → estado real → objeciones → acción. Las decisiones principales son aclarar la frontera entre Journey y HowItWorks, fortalecer el argumento de Audiences antes de la demostración de Ecosystem, definir si ChapterBreak repite deliberadamente el diagnóstico y resolver qué papel narrativo propio debe tener ProofBand.

# Matriz de cirugía de copy — diagnóstico, sin reescrituras

No cambié código ni copy. Las etiquetas de credibilidad de **E** describen cómo se presenta cada afirmación en la landing; **no verifican por sí solas que la capacidad exista o esté en producción**.

## A — ProofBand: posible función de puente

| Texto actual en `ProofBand` | Lo que hace hoy | Lectura como puente | Diagnóstico |
|---|---|---|---|
| “Una herramienta para el viaje completo” | Resume la propuesta del producto. | Puede servir de síntesis entre qué es Enrutados y el problema que aborda. | No establece por sí solo el puente: no presenta una tensión o una pregunta que conduzca al diagnóstico. Además, “viaje completo” anticipa alcance sin explicarlo. |
| “Pasajeros / pagan y consultan” | Nombra un actor y dos acciones. | Podría orientar hacia quiénes viven las consecuencias del problema. | Repite el resumen de actores y funciones del Hero; no conduce específicamente a Problem. |
| “Conductores / validan al abordar” | Nombra otra acción. | Podría anticipar una parte del recorrido afectada por el problema. | Se solapa con Journey, HowItWorks y las tarjetas de Audiences. |
| “Asociaciones / entienden su operación” | Atribuye un beneficio a las asociaciones. | Podría conectar falta de información con necesidad de claridad operativa. | Es una conclusión de solución, no una transición hacia el diagnóstico; la misma promesa aparece en Audiences y Ecosystem. |

**Punto de decisión:** decidir si la banda resume la promesa antes de nombrar el problema, o si prepara el paso desde la promesa hacia la brecha que Problem diagnosticará. En el estado actual hace lo primero; el segundo papel todavía no se lee con claridad.

## B — ChapterBreak: conservar la respiración cinematográfica

| Texto actual en `ChapterBreak` | Efecto narrativo actual | Diagnóstico |
|---|---|---|
| “Millones de viajes.” | Evoca escala y ritmo, y puede funcionar como apertura emocional. | También afirma una magnitud concreta que el resto de la landing no sustenta. La frase puede leerse como dato, no solo como atmósfera. |
| “Ninguno con registro.” | Cierra la frase con una ausencia tajante. | Repite el núcleo del diagnóstico de Problem —operación sin trazabilidad y viajes sin registro—, por lo que convierte la pausa en una segunda formulación argumentativa del problema. |

**Criterio para mantener la función cinematográfica:** la pausa puede conservar intensidad, ritmo e imagen mental, pero no necesita volver a probar el diagnóstico ni introducir una cifra. El punto de decisión es si debe **dejar resonar emocionalmente lo ya dicho** o **nombrar otra vez la falta de registro**. La segunda opción es la que produce la repetición actual.

## C — Journey / HowItWorks: clasificación frase por frase

| Sección y frase actual | Pertenece principalmente a… | Diagnóstico |
|---|---|---|
| **Journey:** “La huella del viaje” | Experiencia | Enmarca lo que el recorrido deja; es compatible con la intención de Journey. |
| **Journey:** “Cada viaje deja registro.” | Mecanismo / resultado del sistema | Presenta el registro como tesis central, no solo el recorrido vivido. Se acerca al propósito de HowItWorks. |
| **Journey:** “Tres momentos. Sin interrumpir la ruta. Un rastro que se puede leer.” | Mixto | “Tres momentos” organiza la experiencia; “sin interrumpir la ruta” describe una cualidad operativa; “rastro que se puede leer” describe el resultado del mecanismo. La frase mezcla las dos responsabilidades. |
| **Journey, momento 1:** “Inicia recorrido. La unidad sale de la parada inicial.” | Experiencia | Es un acontecimiento del viaje, aunque la formulación de registro cronológico le da un tono de bitácora. |
| **Journey, momento 2:** “El colector escanea el QR. El pasaje se descuenta del saldo.” | Mecanismo | Describe interacción con el sistema y efecto sobre el saldo; no es solo qué ocurre durante el viaje. |
| **Journey, momento 3:** “La asociación ve el viaje en su tablero. Listo para cierre de caja.” | Mecanismo / operación | Describe cómo el registro llega a la asociación y para qué sirve. Duplica la lectura operativa de HowItWorks. |
| **Journey:** “Eso es trazabilidad.” | Conclusión del mecanismo | Nombra la propiedad del sistema después de narrar la secuencia; cierra como explicación, no como experiencia. |
| **HowItWorks:** “Sin vueltas” | Enfoque del mecanismo | Promete sencillez, pero aún no explica la intervención. |
| **HowItWorks:** “Tres momentos. Una experiencia más ordenada.” | Mixto, con énfasis en experiencia | “Experiencia” vuelve a usar el marco de Journey; “más ordenada” promete el efecto del mecanismo. |
| **HowItWorks:** “La idea es sencilla: registrar lo que pasa en el viaje para que el siguiente paso sea más fácil, no más complicado.” | Mecanismo | Es la explicación más explícita de cómo interviene Enrutados: registrar lo ocurrido para facilitar lo que sigue. |
| **HowItWorks, paso 1:** “El pasajero consulta ubicación de unidades” | Función de producto | Describe una función visible, pero no explica cómo se registra u ordena el viaje. |
| **HowItWorks, paso 1:** “Desde su celular puede visualizar unidades en el mapa, abordar y pagar de forma rápida y segura.” | Experiencia + funciones | Mezcla acciones del pasajero con promesas de rapidez y seguridad. No explica el mecanismo central de registro. |
| **HowItWorks, paso 2:** “El conductor confirma” | Mecanismo | Describe la intervención de validación, aunque “confirma” no especifica por sí solo qué queda registrado. |
| **HowItWorks, paso 2:** “Una validación breve al abordar deja constancia del viaje sin detener el ritmo de la unidad.” | Mecanismo | Expone la acción de registro y su efecto operativo. Se solapa directamente con el momento 2 de Journey. |
| **HowItWorks, paso 3:** “La asociación ve el movimiento” | Mecanismo / resultado | Describe el acceso de la asociación a la información. |
| **HowItWorks, paso 3:** “Los registros se convierten en una lectura práctica de rutas, turnos y operación para decidir con más contexto.” | Mecanismo / uso de información | Explica la transformación de registros en información para decidir; es el contenido más distintivo de HowItWorks. |
| **HowItWorks:** “El piloto se adapta a la ruta y a la forma de trabajo de cada asociación. Primero escuchamos; después configuramos.” | Implementación del piloto | No narra el mecanismo: explica cómo se plantea el trabajo con una asociación. Es información relevante, pero interrumpe la secuencia de explicación del sistema. |

**Frontera que falta hacer perceptible:** Journey tiene hoy dos sucesos de producto —escaneo y registro visible— que pertenecen al mecanismo; HowItWorks, por su lado, vuelve a contar el abordaje y la validación. La diferencia no se pierde por el lenguaje visual, sino porque ambos copy describen **la misma cadena de acciones**.

## D — Audiences / Ecosystem: argumento → demostración

| Capa narrativa | Copy actual | Qué cumple / qué queda pendiente |
|---|---|---|
| **Argumento — encabezado de Audiences** | “La ruta mejora cuando todos tienen claridad.” | Es la tesis más clara de la sección. Afirma por qué importaría la claridad compartida, pero no desarrolla todavía qué significa para cada actor. |
| **Argumento — introducción de Audiences** | “Enrutados ofrece acompañamiento para registrar los detalles: la parada, el turno, el pasaje y la cuenta al final del día, manteniendo la misma perspectiva operativa para cada usuario.” | Empieza a explicar la propuesta y enumera elementos registrados. Se desplaza del argumento hacia el mecanismo y el producto. “La misma perspectiva operativa para cada usuario” tampoco encaja del todo con la idea de perspectivas distintas por actor. |
| **Argumento — pasajero, en `audience-cards.ts`** | “Consulta. Paga. Viaja.” / “Todo lo que necesitas antes de subir: cuánto te queda, dónde viene la unidad y si ya la tienes cerca.” / lista de saldo, código e historial | Describe tareas y funciones disponibles para el pasajero. Explica qué puede hacer, más que por qué su claridad importa. |
| **Argumento — conductor/colector** | “Valida. Cuenta. Continúa.” / “El sistema registra mientras tú mantienes el ritmo de la ruta. Nada más, nada menos.” / lista de conteo, escaneo y respaldo de jornada | Se acerca a una razón de valor —no frenar el ritmo y contar menos al final—, pero la estructura sigue siendo principalmente funcional. |
| **Argumento — asociación** | “Ruta. Turno. Decide.” / “Una vista compartida del día, sin planillas y sin conciliaciones. Lo que entró, lo que salió y lo que quedó registrado.” / lista sobre ingresos, caja, split e historial de métricas | Incluye el argumento más operativo: claridad para entender el día y decidir. También acumula afirmaciones de capacidades que la demostración y Operations vuelven a presentar. |
| **Demostración — encabezado de Ecosystem** | “Un solo sistema. Tres perspectivas.” | Introduce la materialización de las tres perspectivas, pero vuelve a formular el argumento en vez de pasar directamente a mostrarlo. |
| **Demostración — introducción de Ecosystem** | “Un sistema con tres perspectivas del mismo viaje con registros y métricas de cada detalle de extremo a extremo.” | Repite la tesis de Audiences y suma una afirmación amplia (“cada detalle de extremo a extremo”). No aporta un ejemplo concreto hasta llegar a los mockups. |
| **Demostración — pestañas y contextos, en `ecosystem-actors.ts`** | Pasajero: saldo, QR e historial. Conductor/colector: escaneo y registro. Asociación: flota, recargas y cierre de caja. | Aquí empieza la demostración por rol: el copy acompaña a cada pantalla y aterriza lo que se afirma. Parte de estas descripciones repite las tarjetas de Audiences. |
| **Demostración — mockups en `ecosystem.tsx`** | Ejemplos de saldo, viajes, recaudación, modo offline, conductores activos, recargas y liquidación. | Son la prueba visual más concreta de la propuesta, pero sus cifras y estados no están identificados ahí como ilustrativos. Eso hace que la demostración pueda confundirse con evidencia real. |

**Diagnóstico:** el orden sí apunta a **argumento → demostración**, pero Audiences se adelanta a describir funciones y Ecosystem vuelve a argumentar antes de demostrar. La relación existe en la intención y en la secuencia; el copy todavía no la sostiene de forma limpia.

## E — Credibilidad: clasificación de afirmaciones sensibles

La clasificación siguiente recoge las afirmaciones que pueden leerse como estado actual, capacidad o resultado. Cuando la landing no permite saber si algo está implementado, lo señalo como **por validar** en lugar de darlo por hecho.

| Ubicación y frase/afirmación actual | Clasificación | Motivo / tensión |
|---|---|---|
| `Hero`: “propone una capa digital […] registro, validación y trazabilidad del viaje” | **Futuro / por validar** | Formula la propuesta; no declara qué partes están ya implementadas o probadas. |
| `ProofBand`: pasajeros “pagan y consultan”; conductores “validan”; asociaciones “entienden su operación” | **Por validar** | Son capacidades/beneficios enunciados sin estado de disponibilidad ni evidencia en esa sección. |
| `Problem`: tarjeta de unidad con “sin registro”, “sin respaldo”, “sin evidencia” y nota “Datos ilustrativos” | **Ilustrativo** | La propia sección declara que esos datos son ilustrativos; las frases representan la situación que el diagnóstico plantea, no una medición presentada. |
| Problem: “Hay movimiento todos los días, pero poca información para entenderlo” | **Real, como diagnóstico declarado / por validar en alcance** | Se presenta como condición actual del transporte, pero la landing no delimita rutas, asociaciones ni fuente de esa afirmación. |
| `ChapterBreak`: “Millones de viajes” | **Por validar** | Es una afirmación cuantitativa sin fuente ni alcance indicado; aunque se busque un efecto cinematográfico, puede leerse como dato. |
| ChapterBreak: “Ninguno con registro” | **Por validar** | Es una afirmación absoluta sobre todos esos viajes; el texto no la acota ni la respalda. |
| `Journey`: horas, “UNIDAD 018 · RUTA 05”, escaneo QR, descuento del pasaje y registro recibido | **Ilustrativo, pero no etiquetado como tal** | El formato de bitácora y sus detalles concretos se leen como un evento real. La sección no declara que la secuencia, hora y unidad sean ejemplos. |
| `HowItWorks`: consulta de unidades en mapa y pago rápido/seguro | **Por validar** | La frase afirma funciones y cualidades de producto sin precisar disponibilidad o validación. |
| HowItWorks: validación que “deja constancia” y registros convertidos en lectura de rutas/turnos | **Por validar** | Describe el mecanismo previsto, pero no establece si está implementado o probado. |
| HowItWorks: “El piloto se adapta […] Primero escuchamos; después configuramos.” | **Futuro / por validar** | Expresa el proceso que se seguirá con asociaciones; no se presenta evidencia de pilotos concluidos. |
| `Audiences` y `audience-cards.ts`: QR, consulta de unidades, historial, cierre de caja, split 85/10/5 e historial de métricas | **Por validar** | Se presentan como capacidades/beneficios directos, sin distinción entre lo existente, lo implementado y lo proyectado. |
| `Ecosystem`: “registros y métricas de cada detalle de extremo a extremo” | **Por validar** | Afirmación de cobertura amplia; el texto no define qué datos comprende ni el estado de esa cobertura. |
| Ecosystem: mockup del pasajero con saldo “Bs. 84,00”, “5 viajes” e historial | **Ilustrativo** | Forma parte de una pantalla de demostración, pero no aparece una indicación visible en el copy que lo separe de datos reales. |
| Ecosystem: mockup del conductor con “34” viajes, “Bs. 5.040” y “12 validaciones locales” | **Ilustrativo** | Son valores concretos dentro de la interfaz demostrativa; podrían interpretarse como operación observada si no se identifican como ejemplo. |
| Ecosystem: mockup de asociación con “18 conductores activos”, “9 recargas”, “224 viajes”, recaudación y hora de cierre | **Ilustrativo** | Los valores parecen datos operativos, pero están presentados en una pantalla de muestra, no como resultados documentados. |
| Ecosystem: “Validación en segundos”, “Offline-first” y “Modo offline activo” | **Por validar** | Son afirmaciones de rendimiento/funcionamiento. La visualización en el mockup no demuestra que estén implementadas. |
| Ecosystem: “85/10/5 · liquidación automática” | **Por validar** | Afirma una regla de distribución y automatización; no explica su alcance ni estado. |
| `Operations`: “No mostramos cifras que no existen”; métricas con guiones; “primer piloto real” como próximo paso | **Futuro**, con estado explícito de datos reales pendientes | La sección señala que los datos operativos llegarán con el primer piloto. |
| Operations: “Viajes por ruta y turno” asociados a unidad/recorrido | **Futuro / por validar** | Está en la lista de capacidades de lo que medirá la cabina, no como resultado ya observado. |
| Operations: “Cierre de caja automático a las 7:00 PM, sin planillas” | **Por validar** | Está redactado como función afirmativa, no como métrica futura; queda en tensión con la advertencia de que el piloto aún es próximo. |
| Operations: “Split 85/10/5 ejecutado”; “La liquidación se calcula sola” | **Por validar** | Se presenta como capacidad ejecutada/automática, pero no se aclara si existe hoy o se proyecta para el piloto. |
| Operations: “Sincronización offline” | **Por validar** | Se describe el comportamiento esperado con pérdida de señal; no se especifica si está implementado. |
| `Honesty`: “Enrutados está en etapa piloto” y “Validamos el modelo con asociaciones reales” | **Real, según la declaración de la landing** | Es una afirmación directa de estado actual. Entra en tensión con Operations, que habla del primer piloto como futuro, y la FAQ, que dice prototipo y validación. |
| Honesty: “Probamos con operadores y rutas del mundo real” | **Real, según la declaración; alcance por validar** | Afirma pruebas realizadas, pero no identifica si fueron prototipo, piloto operativo, qué rutas ni qué se validó. |
| Honesty: “Solución útil”, “Aprendemos en campo y ampliamos” | **Futuro / por validar** | Son propósitos o procesos esperados, no resultados demostrados en la landing. |
| `FAQ`: “Todavía no. Estamos en etapa de prototipo y validación con asociaciones de transporte.” | **Real, según la declaración de la landing** | Declara disponibilidad y etapa; contradice la formulación de “etapa piloto” y “asociaciones reales” de Honesty. |
| FAQ: “El piloto puede convivir con las formas de pago que ya usa cada asociación” | **Futuro / por validar** | Plantea una posibilidad de diseño del piloto, no una prueba de operación existente. |
| FAQ: Android habituales y conectividad revisada durante el piloto; experiencia final por definir | **Por validar** | La respuesta explicita que conectividad y experiencia final no están cerradas. |
| FAQ: “Un equipo responsable, una ruta o grupo de unidades para probar” | **Futuro** | Define condiciones propuestas para comenzar una prueba. |

### Decisiones que deja este diagnóstico

1. **ProofBand:** síntesis de la propuesta o puente hacia el diagnóstico.
2. **ChapterBreak:** resonancia emocional sin dato/diagnóstico nuevo, o repetición enfática del problema.
3. **Journey / HowItWorks:** separar sucesos del viaje de operaciones del sistema sobre esos sucesos.
4. **Audiences / Ecosystem:** hacer que Audiences argumente el valor de la claridad y que Ecosystem se limite a materializarlo.
5. **Credibilidad:** confirmar el estado real del piloto y distinguir qué capacidades son implementadas, cuáles son solo ilustrativas y cuáles quedan para validar.

# Matriz de cirugía de copy: responsabilidad y ubicación

**No cambié código ni copy.** Esta lectura evalúa si cada frase está en el lugar que le corresponde según la responsabilidad asignada, no si está bien o mal escrita.

En las acciones, **eliminar** se refiere a una frase redundante o fuera de lugar, no a eliminar una sección. **Convertir** significa reservarla para una función distinta en una futura revisión, sin redactarla todavía. **Validar** significa confirmar la afirmación antes de decidir dónde mantenerla.

## 1. Responsabilidad única por sección

| Sección | Responsabilidad asignada | Lectura de su contenido actual |
|---|---|---|
| `Hero` | Presentar la propuesta | La presenta, pero también anticipa funciones por actor, que competen a ProofBand o Audiences. |
| `ProofBand` | Conectar propuesta con realidad humana | Hoy resume funciones por actor. Puede conectar la propuesta con quienes viven el recorrido, pero se solapa con el resumen del Hero. |
| `Problem` | Demostrar la brecha | Presenta síntomas y preguntas sin respuesta. También enuncia la conclusión sobre falta de registros. |
| `ChapterBreak` | Transición emocional | Su copy vuelve a afirmar la falta de registro ya presentada en Problem. |
| `Journey` | Contar el viaje | Parte de la secuencia narra la experiencia; otra parte explica validación, registro y lectura operativa. |
| `HowItWorks` | Explicar la intervención | Explica registro y transformación de información, pero también vuelve a narrar momentos del viaje y describe funciones de usuario. |
| `Audiences` | Explicar el valor por actor | El encabezado argumenta sobre la claridad; las tarjetas se inclinan hacia enumerar funciones y beneficios concretos. |
| `Ecosystem` | Demostrar visualmente | Los mockups hacen la demostración; la introducción vuelve a formular el argumento y las pantallas presentan datos concretos sin marcar claramente su carácter ilustrativo. |
| `Operations` | Explicar cómo se medirá | Los indicadores vacíos cumplen esa función; la lista lateral también promete capacidades que podrían interpretarse como ya disponibles. |
| `Honesty` | Declarar estado real | Declara etapa y enfoque, pero algunas frases se solapan con el proceso de piloto; la etapa no coincide claramente con FAQ y Operations. |
| `FAQ` | Resolver objeciones | Las preguntas son pertinentes; la disponibilidad y el contacto repiten información que ya aparece en Honesty y Contact. |
| `Contact` | Invitar a iniciar una conversación | Su copy conduce a una acción concreta. La invitación al piloto ya está anticipada en Hero y FAQ, pero aquí sí tiene destino práctico. |

## 2. Matriz frase → responsabilidad → acción

### Hero y ProofBand

| Frase actual | Responsabilidad a la que sirve | Acción | Diagnóstico de ubicación |
|---|---|---|---|
| Hero: “Movilidad hecha aquí” | Presentar identidad/propuesta | **Mantener** | Funciona como marco breve de la propuesta. |
| Hero: “Que moverse sea más claro.” | Presentar la propuesta | **Mantener** | Es la promesa central del Hero. |
| Hero: “Enrutados Venezuela propone una capa digital para el transporte público…” | Presentar la propuesta | **Mantener** | Define qué propone Enrutados. |
| Hero: “…registro, validación y trazabilidad del viaje, sin cambiar la realidad de la calle.” | Explicar mecanismo y límite de la propuesta | **Convertir** | Sigue perteneciendo al Hero en términos de promesa, pero el detalle de registro y validación puede competir con HowItWorks; conviene decidir cuánto mecanismo debe anticipar la apertura. |
| Hero: “Quiero iniciar un piloto” | Acción | **Mover** | Es una llamada a la acción válida, pero su destino y desarrollo narrativo corresponden a Contact. Como enlace puede seguir anticipando esa acción; no necesita explicar el piloto aquí. |
| Hero: “Conoce cómo funciona” | Orientar hacia explicación | **Mantener** | Apunta al capítulo que debe explicar la intervención. |
| Hero: “PASAJERO / consulta y viaja” | Valor por actor | **Mover** | Pertenece a ProofBand o Audiences, no a la definición de la propuesta. |
| Hero: “CONDUCTOR / valida el viaje” | Valor por actor / mecanismo | **Mover** | Anticipa Audiences y HowItWorks. |
| Hero: “ASOCIACIÓN / entiende la operación” | Valor por actor | **Mover** | Pertenece a Audiences; también anticipa Operations. |
| ProofBand: “Una herramienta para el viaje completo” | Conectar propuesta con realidad humana | **Convertir** | Puede cumplir una función puente, pero hoy repite la categoría de producto del Hero sin conectar explícitamente con las personas afectadas. |
| ProofBand: “Pasajeros / pagan y consultan” | Conectar con experiencia del pasajero | **Mantener** | Encaja con el foco humano de la banda, aunque duplica el resumen del Hero. |
| ProofBand: “Conductores / validan al abordar” | Conectar con experiencia del conductor | **Mantener** | Encaja como referencia a un actor; el detalle de validación debe desarrollarse en HowItWorks, no aquí. |
| ProofBand: “Asociaciones / entienden su operación” | Conectar con experiencia de la asociación | **Mantener** | Encaja como actor, pero se acerca a la promesa que Audiences debe argumentar. |

### Problem y ChapterBreak

| Frase actual | Responsabilidad a la que sirve | Acción | Diagnóstico de ubicación |
|---|---|---|---|
| Problem: “El desafío” | Enmarcar el diagnóstico | **Mantener** | Etiqueta directamente la sección. |
| Problem: “Hoy, el transporte público urbano opera sin trazabilidad.” | Demostrar la brecha | **Validar** | Es una afirmación amplia sobre el transporte urbano; confirmar alcance antes de tratarla como hecho general. |
| Problem: “Hay movimiento todos los días, pero poca información para entenderlo.” | Demostrar la brecha | **Mantener** | Presenta el contraste central del diagnóstico. |
| Problem: “Sin registros consistentes, la operación pierde transparencia, trazabilidad y capacidad de mejora.” | Demostrar la brecha | **Mantener** | Expone las consecuencias de la brecha; evitar reiterarlas en secciones posteriores. |
| Problem: preguntas del pasajero (“¿Cuánto falta?”, “¿Ya pasó?”, “¿Viene o no viene?”) | Demostrar la brecha desde la experiencia humana | **Mantener** | Aterrizan el diagnóstico en una necesidad concreta. |
| Problem: “— sin registro / — sin respaldo / — sin evidencia” | Demostrar la brecha | **Mantener** | Visualiza la ausencia que la sección argumenta; la nota “Datos ilustrativos” limita su lectura como dato real. |
| Problem: preguntas de la asociación sobre unidades, viajes y datos | Demostrar la brecha desde la operación | **Mantener** | Aporta síntomas concretos, sin necesidad de repetirlos en ChapterBreak. |
| Problem: “conexión incompleta” | Nombrar la brecha | **Mantener** | Resume el diagnóstico dentro de Problem. |
| Problem: “Los datos existen. Pero no se conectan.” | Demostrar la brecha | **Mantener** | Es el cierre conceptual de Problem. |
| ChapterBreak: “Millones de viajes.” | Transición emocional | **Validar** | Puede evocar escala, pero se lee como afirmación cuantitativa y no como una pausa puramente cinematográfica. |
| ChapterBreak: “Ninguno con registro.” | Diagnóstico de la brecha | **Mover** | Vuelve a decir lo que Problem ya concluyó; por responsabilidad, pertenece al diagnóstico, no a la transición emocional. Si se decide que no añade nada a Problem, podría eliminarse del copy durante la futura cirugía, no de la sección. |

### Journey y HowItWorks

| Frase actual | Responsabilidad a la que sirve | Acción | Diagnóstico de ubicación |
|---|---|---|---|
| Journey: “La huella del viaje” | Contar el viaje | **Mantener** | Enmarca la secuencia desde el recorrido. |
| Journey: “Cada viaje deja registro.” | Explicar la intervención / resultado | **Mover** | Afirma el resultado de registro; se acerca más a HowItWorks que a narrar qué ocurre en el viaje. |
| Journey: “Tres momentos.” | Contar el viaje | **Mantener** | Ordena la secuencia temporal. |
| Journey: “Sin interrumpir la ruta.” | Describir la experiencia | **Mantener** | Expresa cómo transcurre el viaje desde el punto de vista operativo; no explica por sí sola el mecanismo. |
| Journey: “Un rastro que se puede leer.” | Explicar la intervención / resultado | **Mover** | Describe la legibilidad del registro, no el acontecimiento vivido. |
| Journey, momento 1: “Inicia recorrido. La unidad sale de la parada inicial.” | Contar el viaje | **Mantener** | Es una acción que ocurre durante el recorrido. |
| Journey, momento 2: “El colector escanea el QR.” | Explicar la intervención | **Mover** | Describe la acción del sistema/proceso de validación. |
| Journey, momento 2: “El pasaje se descuenta del saldo.” | Explicar la intervención | **Mover** | Describe una consecuencia funcional del sistema. |
| Journey, momento 3: “La asociación ve el viaje en su tablero.” | Explicar la intervención | **Mover** | Explica qué información llega a la asociación. |
| Journey, momento 3: “Listo para cierre de caja.” | Medición/operación | **Mover** | Presenta un uso operativo posterior al viaje; encaja mejor en Operations o en una explicación del mecanismo si se fundamenta. |
| Journey: “Registrado” | Explicar la intervención / estado | **Mover** | Es estado del registro, no momento de la experiencia. |
| Journey: “Eso es trazabilidad.” | Explicar la intervención | **Mover** | Define el resultado del mecanismo; cierra mejor una explicación sobre registro que una narración del viaje. |
| HowItWorks: “Sin vueltas” | Enmarcar la intervención | **Mantener** | Funciona como tono/entrada a la explicación. |
| HowItWorks: “Tres momentos. Una experiencia más ordenada.” | Contar la experiencia / resultado | **Convertir** | “Tres momentos” repite la estructura de Journey; “experiencia más ordenada” describe un beneficio, no el mecanismo. Hay que decidir si la frase debe presentar la intervención o el efecto de esta. |
| HowItWorks: “La idea es sencilla: registrar lo que pasa en el viaje para que el siguiente paso sea más fácil, no más complicado.” | Explicar la intervención | **Mantener** | Explica directamente el propósito del mecanismo. |
| HowItWorks, paso 1: “El pasajero consulta ubicación de unidades” | Función de producto | **Mover** | Es una función de la aplicación del pasajero; no explica cómo Enrutados registra u ordena lo ocurrido. Corresponde mejor a Ecosystem como demostración. |
| HowItWorks, paso 1: “Desde su celular puede visualizar unidades en el mapa, abordar y pagar de forma rápida y segura.” | Experiencia / demostración de interfaz | **Mover** | Describe acciones del pasajero y funciones; encaja mejor en Ecosystem. “Rápida y segura” además requiere validación. |
| HowItWorks, paso 2: “El conductor confirma” | Explicar la intervención | **Mantener** | Nombra un paso de validación. |
| HowItWorks, paso 2: “Una validación breve al abordar deja constancia del viaje sin detener el ritmo de la unidad.” | Explicar la intervención | **Mantener** | Explica acción y efecto; evitar que Journey vuelva a narrar esa misma validación como mecanismo. |
| HowItWorks, paso 3: “La asociación ve el movimiento” | Explicar la intervención | **Mantener** | Introduce el resultado informativo del proceso. |
| HowItWorks, paso 3: “Los registros se convierten en una lectura práctica de rutas, turnos y operación para decidir con más contexto.” | Explicar la intervención | **Mantener** | Es la explicación más completa de la transformación de registros en información útil. |
| HowItWorks: “El piloto se adapta a la ruta y a la forma de trabajo de cada asociación. Primero escuchamos; después configuramos.” | Declarar enfoque/estado del piloto | **Mover** | Habla del proceso de implementación y adaptación, no del mecanismo del sistema. Su destino más natural es Honesty o FAQ, según si se plantea como estado o como respuesta práctica. |

### Audiences y Ecosystem

| Frase actual | Responsabilidad a la que sirve | Acción | Diagnóstico de ubicación |
|---|---|---|---|
| Audiences: “Un mismo recorrido” | Introducir actores | **Mantener** | Sirve como marco compartido de la sección. |
| Audiences: “La ruta mejora cuando todos tienen claridad.” | Explicar el valor por actor | **Mantener** | Formula el argumento que las tarjetas deberían desarrollar. |
| Audiences: “Enrutados ofrece acompañamiento para registrar los detalles: la parada, el turno, el pasaje y la cuenta al final del día…” | Explicar la intervención | **Mover** | Enumera qué registra Enrutados; corresponde a HowItWorks. |
| Audiences: “…manteniendo la misma perspectiva operativa para cada usuario.” | Explicar el valor por actor, pero con ambigüedad | **Convertir** | La intención se relaciona con las perspectivas por actor, pero “la misma perspectiva” parece contradecir que cada actor necesita claridad distinta. Reservar para revisión de responsabilidad, sin reescribir todavía. |
| Audiences, pasajero: “Consulta. Paga. Viaja.” | Explicar el valor por actor / función | **Convertir** | Es una lista de acciones; por sí sola no explica por qué la claridad importa al pasajero. |
| Audiences, pasajero: “Todo lo que necesitas antes de subir: cuánto te queda, dónde viene la unidad y si ya la tienes cerca.” | Explicar el valor por actor | **Mantener** | Expone qué tipo de claridad tendría el pasajero, aunque se acerca a contenido de interfaz. |
| Audiences, pasajero: ítems sobre efectivo, código e historial | Demostración de funciones | **Mover** | Enumeran capacidades visibles; corresponden mejor a Ecosystem. |
| Audiences, conductor: “Valida. Cuenta. Continúa.” | Explicar el valor por actor / función | **Convertir** | Resume tareas, pero todavía no desarrolla su valor para el conductor. |
| Audiences, conductor: “El sistema registra mientras tú mantienes el ritmo de la ruta. Nada más, nada menos.” | Explicar intervención / valor por actor | **Convertir** | Mezcla mecanismo (“el sistema registra”) y beneficio (“mantienes el ritmo”). Separar responsabilidades en la fase de redacción. |
| Audiences, conductor: ítems sobre contar billetes, escanear y respaldo de jornada | Demostración de funciones / mecanismo | **Mover** | Son acciones o capacidades concretas; encajan más en Ecosystem o HowItWorks. |
| Audiences, asociación: “Ruta. Turno. Decide.” | Explicar el valor por actor | **Mantener** | Conecta contexto operativo con decisión. |
| Audiences, asociación: “Una vista compartida del día, sin planillas y sin conciliaciones…” | Valor por actor / demostración | **Convertir** | Empieza como valor, luego describe una solución concreta y suprime trabajo manual; mezcla argumento y función. |
| Audiences, asociación: ítems sobre ingresos, caja, split e historial de métricas | Demostración de funciones / medición | **Mover** | Encajan mejor como prueba visual en Ecosystem o como métricas/capacidades en Operations. Las promesas sobre split requieren validación. |
| Ecosystem: “El ecosistema” | Introducir demostración | **Mantener** | Identifica el capítulo de materialización. |
| Ecosystem: “Un solo sistema. Tres perspectivas.” | Explicar valor por actor | **Mover** | Repite el argumento que corresponde a Audiences; la sección demostrativa puede dejar que las pantallas hagan ese trabajo. |
| Ecosystem: “Un sistema con tres perspectivas del mismo viaje con registros y métricas de cada detalle de extremo a extremo.” | Explicar intervención/argumento | **Mover** | Repite Audiences y HowItWorks, y añade una afirmación amplia sobre cobertura. La responsabilidad de Ecosystem es demostrar. |
| Ecosystem, pasajero: “El pasajero ve su saldo, su QR y su historial — todo en una sola pantalla.” | Demostración visual | **Mantener** | Acompaña la pantalla con una descripción concreta. Validar disponibilidad si se presenta como producto operativo. |
| Ecosystem, conductor: “El colector escanea el QR y registra el viaje. El conductor sigue su ruta.” | Explicar mecanismo | **Mover** | Describe la intervención y replica HowItWorks; la pantalla puede demostrar visualmente la interfaz sin que el párrafo vuelva a explicar el proceso. |
| Ecosystem, asociación: “La asociación ve su flota, sus recargas y su cierre de caja en una sola vista.” | Demostración visual / operación | **Mantener** | Describe lo mostrado, pero confirmar si esas vistas/capacidades están implementadas o son conceptuales. |
| Ecosystem, mockup pasajero: “Saldo disponible”, “Bs. 84,00”, “5 viajes”, historial | Demostración visual | **Validar** | Son valores de interfaz concretos; confirmar si son datos de prueba y si deben estar identificados como ilustrativos. |
| Ecosystem, mockup conductor: “34” viajes, “Bs. 5.040”, “12 validaciones locales” | Demostración visual | **Validar** | Datos numéricos que pueden interpretarse como reales; confirmar su estatus. |
| Ecosystem, mockup asociación: “18 conductores activos”, “9 recargas”, “224 viajes”, recaudación y gráfico | Demostración visual | **Validar** | Mismos riesgos de lectura: parecen resultados de una operación, pero no se etiquetan como ilustrativos. |
| Ecosystem: “Validación en segundos” y “Offline-first” | Afirmación de capacidad | **Validar** | Prometen velocidad y funcionamiento offline; confirmar implementación y evidencia antes de asignarles lugar definitivo. |
| Ecosystem: “85/10/5 · liquidación automática” | Afirmación de capacidad | **Validar** | Confirmar si la regla y la automatización están implementadas o son parte del piloto futuro. |

### Operations, Honesty, FAQ y Contact

| Frase actual | Responsabilidad a la que sirve | Acción | Diagnóstico de ubicación |
|---|---|---|---|
| Operations: “La cabina” | Explicar observación operativa | **Mantener** | Enmarca el espacio de medición. |
| Operations: “Lo que verás cuando la ruta esté en marcha.” | Explicar cómo se medirá | **Mantener** | Sitúa las métricas en un estado futuro, no como resultados actuales. |
| Operations: “No mostramos cifras que no existen.” | Credibilidad | **Mover** | Es una declaración de honestidad/estado, más que una métrica. Su ubicación actual también contrasta con números del mockup de Ecosystem. |
| Operations: “Cuando el primer piloto arranque, esta cabina se llenará de datos reales.” | Declarar estado real / futuro | **Mover** | La primera parte aclara estado y futuro; corresponde a Honesty. La cabina ya muestra la forma de medición. |
| Operations: “Esto es lo que medirá.” | Explicar cómo se medirá | **Mantener** | Define explícitamente la responsabilidad de la sección. |
| Operations: “Unidades activas”, “Viajes registrados”, “Último registro” con valores vacíos | Explicar cómo se medirá | **Mantener** | Son indicadores previstos sin fingir resultados. |
| Operations: “Primer piloto real con asociación aliada.” | Declarar estado / próximo paso | **Mover** | Expresa etapa y próximo hito; corresponde a Honesty. Confirmar el estado frente a las afirmaciones de piloto ya realizado. |
| Operations: “Viajes por ruta y turno / Cada abordaje queda asociado a la unidad y a su recorrido.” | Explicar cómo se medirá / mecanismo | **Convertir** | El título parece métrica; la descripción explica registro. Separar qué se observará de cómo se relaciona cada dato. |
| Operations: “Recaudación diaria por unidad / Cierre de caja automático a las 7:00 PM, sin planillas.” | Explicar cómo se medirá / capacidad | **Validar** | La recaudación puede ser una métrica; automatización, hora y ausencia de planillas son promesas de funcionamiento. Confirmar estado. |
| Operations: “Split 85/10/5 ejecutado / La liquidación se calcula sola. Sin conciliaciones manuales.” | Capacidad del sistema | **Validar** | “Ejecutado” suena implementado; confirmar si la capacidad está en producción, en prototipo o prevista. |
| Operations: “Sincronización offline / Los viajes se registran localmente y se sincronizan al recuperar señal.” | Capacidad del sistema | **Validar** | Confirmar implementación; la frase describe comportamiento técnico concreto. |
| Honesty: “Hablemos claro” | Declarar transparencia | **Mantener** | Enmarca el propósito de credibilidad. |
| Honesty: “Validamos en la práctica, no en teoría.” | Declarar método/estado | **Validar** | Afirma validación práctica realizada; aclarar alcance y qué se probó. |
| Honesty: “Enrutados está en etapa piloto.” | Declarar estado real | **Validar** | Debe conciliarse con la FAQ (“prototipo y validación”) y Operations (“primer piloto” futuro). |
| Honesty: “Validamos el modelo con asociaciones reales y ajustamos la solución a la realidad del transporte.” | Declarar estado real / proceso | **Validar** | Su primera parte implica actividad ya realizada; la segunda puede ser proceso en curso. Aclarar qué está completado y qué no. |
| Honesty: “No buscamos cambiar la operación de un día para otro…” | Declarar enfoque de implementación | **Mantener** | Expresa el límite y enfoque, sin prometer un resultado cuantificado. |
| Honesty: “…acompañar una evolución gradual, útil y sostenible…” | Argumentar beneficio / aspiración | **Convertir** | Es intención de producto, no estado actual. Decidir si se mantiene como principio o se reserva para Audiences. |
| Honesty, puntos: “Validación real”; “Probamos con operadores y rutas del mundo real.” | Declarar actividad realizada | **Validar** | Requiere precisar evidencia y alcance para evitar que el encabezado implique más que el texto. |
| Honesty, puntos: “Procesos respetados”; “La operación no se rompe para adaptarse a la tecnología.” | Declarar enfoque | **Validar** | Afirmación fuerte sobre el efecto del producto; confirmar si está comprobada o es principio de diseño. |
| Honesty, puntos: “Evolución gradual”; “Aprendemos en campo y ampliamos con criterio.” | Declarar proceso | **Mantener** | Encaja como enfoque gradual; validar la parte que implique aprendizaje ya realizado. |
| Honesty, puntos: “Solución útil”; “Diseñamos para resolver fricciones de verdad.” | Argumentar valor / método | **Convertir** | “Útil” y “resolver” son conclusiones de valor que requieren evidencia; puede quedar como principio de diseño, pero no como resultado probado sin sustento. |
| FAQ: “¿Enrutados ya está disponible para todo el público?” / “Todavía no.” | Resolver objeción de disponibilidad | **Mantener** | Responde de forma directa a una objeción. |
| FAQ: “Estamos en etapa de prototipo y validación con asociaciones de transporte.” | Declarar estado real | **Validar** | Contradice o matiza la etapa descrita en Honesty. Determinar el estado único y luego mantenerlo aquí como respuesta práctica. |
| FAQ: “Por eso buscamos aliados para iniciar pilotos reales, aprender en campo y ajustar la herramienta…” | Resolver objeción / próximo paso | **Mantener** | Explica por qué se buscan aliados y qué ocurriría en el piloto. Validar que este sea el estado y proceso vigentes. |
| FAQ: “Enrutados no parte de esa promesa.” | Resolver objeción sobre efectivo | **Mantener** | Responde directamente a la expectativa de eliminar efectivo. |
| FAQ: “El piloto puede convivir con las formas de pago que ya usa cada asociación…” | Resolver objeción / futuro | **Validar** | Aclara intención, pero “puede convivir” es una capacidad prevista que deberá comprobarse en piloto. |
| FAQ: “La prioridad es registrar y validar mejor el viaje.” | Explicar intervención | **Mover** | Resume la promesa/mecanismo ya introducido en Hero y HowItWorks; la respuesta sobre efectivo puede concentrarse en la objeción. |
| FAQ: “No buscamos poner una barrera nueva.” | Resolver objeción | **Mantener** | Responde al temor de requisitos técnicos excluyentes. |
| FAQ: “Trabajamos con teléfonos Android habituales y revisamos junto a cada equipo qué conectividad tienen…” | Resolver objeción / por validar | **Validar** | Distinguir compatibilidad ya implementada de revisión que ocurrirá durante el piloto. |
| FAQ: “La experiencia final se define durante el piloto.” | Declarar estado del producto / resolver objeción | **Mantener** | Aclara qué todavía no está definido. También ayuda a interpretar las pantallas de Ecosystem como demostrativas. |
| FAQ: “Un equipo responsable, una ruta o grupo de unidades para probar…” | Resolver objeción de inicio | **Mantener** | Especifica condiciones propuestas para comenzar. |
| FAQ: “El primer paso es una llamada corta para entender la operación.” | Acción | **Mover** | Es parte del proceso de contacto; puede quedar en Contact. |
| FAQ: “¿Cómo conversamos sobre un piloto?” y la respuesta con formulario/correo | Acción | **Mover** | Duplica el propósito de Contact; la FAQ puede resolver requisitos y dejar el acto de contacto al cierre. |
| Contact: “Hagamos una primera ruta” | Invitar a iniciar conversación | **Mantener** | Abre la acción final. |
| Contact: “¿Tu asociación quiere probar algo distinto?” | Invitar a iniciar conversación | **Mantener** | Orienta la acción al actor que puede iniciar un piloto. |
| Contact: “Déjanos tu correo y abriremos un mensaje para coordinar una conversación. Cuéntanos tu ciudad, tu ruta y cómo trabajan hoy.” | Convertir interés en acción | **Mantener** | Explica con precisión qué hacer y qué información compartir. |
| Contact: “También puedes escribir directamente a…” | Facilitar la acción | **Mantener** | Ofrece una alternativa al formulario. |
| Contact: “Este formulario no guarda datos todavía…” | Aclarar funcionamiento actual | **Mantener** | Evita una expectativa falsa sobre el formulario. |
| Contact: “Si no se abrió tu correo, escribe directamente…” | Resolver obstáculo de acción | **Mantener** | Es un respaldo práctico y contextual. |
| Contact: “¿Prefieres WhatsApp? / Conversar por WhatsApp” | Facilitar la acción | **Mantener** | Ofrece un canal alternativo, sin añadir argumento nuevo. |

## 3. Decisiones necesarias antes de redactar

1. **ProofBand:** definir si conecta con las personas afectadas o si solo resume actores; las frases actuales hacen principalmente lo segundo.
2. **ChapterBreak:** decidir si la línea de “millones” se puede respaldar y si la ausencia de registro debe seguir expresándose ahí, pese a que Problem ya la demuestra.
3. **Journey / HowItWorks:** separar la secuencia vivida de las acciones de registro y procesamiento. En este momento Journey contiene varias frases de mecanismo.
4. **Audiences / Ecosystem:** decidir qué contenido explica el valor de cada actor y cuál solo enumera funciones que deberían quedar para la demostración.
5. **Credibilidad:** unificar el estado del producto entre “etapa piloto”, “prototipo y validación” y “primer piloto” futuro; después clasificar cada capacidad como implementada, ilustrativa o por validar.
6. **Números y capacidades de Ecosystem/Operations:** confirmar qué valores de interfaz son ilustrativos y qué funciones —offline, cierre automático, split— existen ya o siguen pendientes.

Esta matriz señala **dónde reside hoy cada frase respecto a la responsabilidad definida**. No decide todavía el wording final ni supone que una frase fuera de sitio deba desaparecer: primero deja abierta la opción adecuada entre mantener, mover, eliminar, convertir o validar.

# Matriz de cirugía — Fase 3

**Diagnóstico únicamente; no reescribí ni modifiqué nada.** Tomo las frases de la landing actual. Las acciones son decisiones recomendadas para la fase de cirugía, no cambios ejecutados.

**Cómo leer “Estado”:** *real* significa que la landing lo declara como situación actual; no es verificación independiente. *Ilustrativo* indica ejemplo o interfaz de muestra. *Futuro* es una capacidad o paso planteado para el piloto. *Por validar* significa que el copy no permite determinar el estado con seguridad. Donde hay contradicción interna, la marco explícitamente.

## A — Hero y ProofBand

Basado en `Hero` y `ProofBand`.

| Frase | Responsabilidad | Estado | Dependencia | Acción final | Si la retiro, ¿qué queda roto? |
|---|---|---|---|---|---|
| “Movilidad hecha aquí” | Situar la propuesta en su contexto local | Declaración de identidad; no verificable como capacidad | Hero | **Mantener** | Se pierde una señal breve de origen y personalidad; no se pierde información funcional. |
| “Que moverse sea más claro.” | Presentar la propuesta | Aspiración / futuro | Hero | **Mantener** | Se pierde la promesa central que da sentido al resto del recorrido. |
| “Enrutados Venezuela propone una capa digital para el transporte público” | Definir qué es Enrutados | Propuesta; futuro | Hero | **Mantener** | El visitante pierde la definición principal del producto. |
| “registro, validación y trazabilidad del viaje, sin cambiar la realidad de la calle” | Delimitar la propuesta | Capacidades por validar; el límite es una intención | HowItWorks necesita la parte de mecanismo; Hero necesita una descripción breve | **Convertir** | Si se retira sin reemplazo, queda menos claro qué hace la capa digital; si se mantiene íntegra, Hero adelanta explicación del mecanismo. |
| “Quiero iniciar un piloto” | Invitar a una acción | Futuro | Contact | **Mantener** | Se pierde el acceso directo desde el Hero a la acción final. |
| “Conoce cómo funciona” | Orientar al capítulo explicativo | No aplica: enlace de navegación | HowItWorks | **Mantener** | Se pierde un camino directo a la explicación; no se rompe el relato principal. |
| “PASAJERO / consulta y viaja” | Conectar la propuesta con la experiencia del pasajero | Capacidad por validar | ProofBand / Audiences | **Mover** | Si desaparece de todo el recorrido, el papel del pasajero queda menos visible; si sale del Hero pero queda en otra sección, no se rompe la continuidad. |
| “CONDUCTOR / valida el viaje” | Anticipar un rol en el mecanismo | Por validar | HowItWorks / Ecosystem | **Mover** | El Hero queda más enfocado; sin esta información en otra parte, no se entiende el rol del conductor. |
| “ASOCIACIÓN / entiende la operación” | Anticipar valor para la asociación | Por validar | Audiences / Operations | **Mover** | Si se retira solo del Hero, no se pierde el valor si se explica luego; si se retira de la landing, se pierde una de las perspectivas clave. |
| “Una herramienta para el viaje completo” | Conectar propuesta con realidad humana | Propuesta amplia; alcance por validar | Hero introduce el producto; Problem aporta la brecha | **Convertir** | Retirarla deja a ProofBand sin una frase que conecte sus actores con el producto; conservarla sin función puente mantiene la repetición del Hero. |
| “Pasajeros / pagan y consultan” | Mostrar quién vive la propuesta | Capacidad por validar | Audiences | **Mantener** | Se reduce la conexión humana entre propuesta y diagnóstico; la función sigue apareciendo en Hero/Audiences. |
| “Conductores / validan al abordar” | Mostrar quién interviene en el viaje | Capacidad por validar | HowItWorks | **Mantener** | Se debilita la transición hacia el mecanismo; la acción se explica después. |
| “Asociaciones / entienden su operación” | Mostrar quién obtiene claridad operativa | Beneficio por validar | Audiences / Operations | **Mantener** | La transición hacia la realidad organizativa queda menos explícita; el valor aparece después. |

## B — Problem y ChapterBreak

Basado en `Problem` y `ChapterBreak`.

| Frase | Responsabilidad | Estado | Dependencia | Acción final | Si la retiro, ¿qué queda roto? |
|---|---|---|---|---|---|
| “El desafío” | Señalar el capítulo del diagnóstico | No aplica | Problem | **Mantener** | Se pierde la señal de entrada al diagnóstico, no su contenido. |
| “Hoy, el transporte público urbano opera sin trazabilidad.” | Afirmar la brecha | Se presenta como real; alcance **por validar** | Problem necesita una afirmación central que organice los síntomas | **Validar** | Sin ella, los síntomas quedan, pero el diagnóstico general pierde su formulación explícita. |
| “Hay movimiento todos los días, pero poca información para entenderlo.” | Explicar la brecha | Se presenta como real; alcance **por validar** | Apoya la afirmación principal de Problem | **Mantener** | Se pierde el contraste entre actividad cotidiana y falta de información, que conecta con las preguntas de los actores. |
| “Sin registros consistentes, la operación pierde transparencia, trazabilidad y capacidad de mejora.” | Exponer consecuencias de la brecha | Diagnóstico; sustento/alcance **por validar** | Problem | **Mantener** | Las preguntas de los actores quedan sin explicar por qué la falta de registros importa. |
| Preguntas del pasajero: “¿Cuánto falta?”, “¿Ya pasó?”, “¿Viene o no viene?” | Hacer visible la brecha desde la experiencia humana | Ilustrativas; no se presentan como datos | ProofBand conecta actores; Journey después relata el recorrido | **Mantener** | Se pierde la expresión más concreta de la incertidumbre del pasajero. |
| Unidad: “— sin registro”, “— sin respaldo”, “— sin evidencia” | Representar la brecha operativa | **Ilustrativo**; así se declara | Problem | **Mantener** | Se pierde el nodo visual de ausencia que representa la brecha. |
| Asociación: “¿Cuántas unidades salieron?”, “¿Cuántos viajes hicieron?”, “¿Dónde están los datos?” | Hacer visible la brecha de información de la asociación | Ilustrativas; no se presentan como medición | Operations | **Mantener** | Se pierde la transición entre la falta de datos y la necesidad posterior de observar la operación. |
| “conexión incompleta” | Nombrar sintéticamente el diagnóstico | Interpretación del problema | Problem | **Mantener** | El cierre conceptual pierde una etiqueta breve; la frase siguiente mantiene la conclusión. |
| “Los datos existen. Pero no se conectan.” | Cerrar la demostración de la brecha | Diagnóstico; afirmación de existencia/fragmentación **por validar** | ChapterBreak / Journey | **Mantener** | Se pierde el cierre del diagnóstico que prepara la transición a lo que ocurre después. |
| “Millones de viajes.” | Crear una imagen de escala y ritmo | Afirmación cuantitativa **por validar** | ChapterBreak | **Validar** | Si se retira sin sustitución, se pierde parte de la escala evocada; no se rompe la lógica del diagnóstico, ya expuesta en Problem. |
| “Ninguno con registro.” | Reafirmar la falta de registro | Afirmación absoluta **por validar** | Problem ya establece la brecha | **Mover** | Si se retira de ChapterBreak, no queda roto el diagnóstico: Problem ya lo aporta. Sí se pierde la repetición enfática; la transición cinematográfica puede continuar sin ella. |

## C — Journey y HowItWorks

Basado en `Journey` y `HowItWorks`.

| Frase | Responsabilidad | Estado | Dependencia | Acción final | Si la retiro, ¿qué queda roto? |
|---|---|---|---|---|---|
| Journey: “La huella del viaje” | Enmarcar la experiencia | No aplica | Journey | **Mantener** | Se pierde el encuadre de la secuencia, aunque los momentos siguen siendo legibles. |
| “Cada viaje deja registro.” | Explicar qué hace el sistema | Capacidad por validar | HowItWorks | **Mover** | Journey puede seguir contando momentos; HowItWorks perdería una formulación breve del resultado si tampoco aparece allí. |
| “Tres momentos.” | Organizar temporalmente el viaje | No aplica | Secuencia de Journey | **Mantener** | Se debilita la estructura que prepara la lectura de los momentos. |
| “Sin interrumpir la ruta.” | Describir la experiencia durante el viaje | Capacidad/beneficio por validar | Journey | **Mantener** | Se pierde la promesa de continuidad del recorrido; no se pierde el orden de los momentos. |
| “Un rastro que se puede leer.” | Describir el resultado del registro | Capacidad por validar | HowItWorks | **Mover** | La secuencia de Journey se mantiene; HowItWorks perdería una idea de legibilidad si no la conserva. |
| “Inicia recorrido. La unidad sale de la parada inicial.” | Contar un acontecimiento del viaje | **Ilustrativo** por formato de ejemplo; no etiquetado en copy | Journey | **Mantener** | Se pierde el inicio temporal que ancla la secuencia del viaje. |
| “El colector escanea el QR.” | Explicar el mecanismo de validación | Capacidad por validar; episodio ilustrativo | HowItWorks / Ecosystem | **Mover** | Journey sigue contando el recorrido, pero pierde el mecanismo; HowItWorks necesita ese paso si la intervención se explica allí. |
| “El pasaje se descuenta del saldo.” | Explicar una consecuencia funcional del mecanismo | Capacidad por validar; episodio ilustrativo | HowItWorks / Ecosystem | **Mover** | Se pierde una consecuencia concreta de la validación; debe aparecer donde se explica o demuestra el sistema. |
| “La asociación ve el viaje en su tablero.” | Explicar cómo llega el registro a la asociación | Capacidad por validar; episodio ilustrativo | HowItWorks / Ecosystem | **Mover** | Journey mantiene el cierre del recorrido, pero HowItWorks/Ecosystem necesitarían explicar o demostrar el acceso de la asociación. |
| “Listo para cierre de caja.” | Conectar registro con operación | Capacidad por validar; episodio ilustrativo | Operations | **Mover** | La secuencia del viaje sigue completa; Operations perdería el vínculo entre registro y cierre si no lo conserva. |
| “Registrado” | Señalar un estado del mecanismo | Capacidad por validar; episodio ilustrativo | HowItWorks | **Mover** | Se pierde una etiqueta de estado, pero no la secuencia temporal del viaje. |
| “Eso es trazabilidad.” | Nombrar el resultado del mecanismo | Capacidad por validar | HowItWorks | **Mover** | La experiencia queda narrada; HowItWorks perdería una síntesis del resultado si no hay otra formulación allí. |
| HowItWorks: “Sin vueltas” | Enmarcar la explicación de la intervención | No aplica | HowItWorks | **Mantener** | Se pierde un tono de entrada, pero no la explicación. |
| “Tres momentos. Una experiencia más ordenada.” | Enmarcar resultado/experiencia | Beneficio por validar | Journey | **Convertir** | Si se retira, la explicación aún cuenta con el párrafo y los pasos; se pierde el resumen del beneficio. |
| “La idea es sencilla: registrar lo que pasa en el viaje para que el siguiente paso sea más fácil, no más complicado.” | Explicar la intervención | Propuesta; capacidad por validar | HowItWorks | **Mantener** | Se pierde la explicación más directa de qué hace Enrutados con lo que ocurre. |
| “El pasajero consulta ubicación de unidades” | Describir una función del producto | Por validar | Ecosystem | **Mover** | HowItWorks gana foco en registro/ordenamiento; Ecosystem necesita mostrar o describir la consulta como función. |
| “Desde su celular puede visualizar unidades en el mapa, abordar y pagar de forma rápida y segura.” | Describir experiencia y capacidades del pasajero | Por validar; rapidez y seguridad requieren validación | Ecosystem / Audiences | **Mover** | Se pierde una descripción concreta de consulta/abordaje/pago; debe quedar en la demostración si esas funciones se sostienen. |
| “El conductor confirma” | Explicar el paso de validación | Por validar | HowItWorks | **Mantener** | Se pierde el paso que conecta la experiencia del pasajero con el registro del viaje. |
| “Una validación breve al abordar deja constancia del viaje sin detener el ritmo de la unidad.” | Explicar la intervención y su efecto operativo | Por validar | HowItWorks; Journey debería evitar repetir este mecanismo | **Mantener** | Se pierde la descripción más clara de la validación y su consecuencia. |
| “La asociación ve el movimiento” | Explicar el resultado informativo | Por validar | HowItWorks / Ecosystem | **Mantener** | Se pierde el último tramo del mecanismo: quién accede a lo registrado. |
| “Los registros se convierten en una lectura práctica de rutas, turnos y operación para decidir con más contexto.” | Explicar transformación de registros en información | Capacidad por validar | Operations | **Mantener** | Se pierde el paso de dato registrado a información útil para decidir, diferenciador narrativo de HowItWorks. |
| “El piloto se adapta a la ruta y a la forma de trabajo de cada asociación. Primero escuchamos; después configuramos.” | Declarar proceso de incorporación al piloto | Futuro / por validar | Honesty / FAQ | **Mover** | HowItWorks queda más concentrado en el mecanismo; Honesty/FAQ perderían el detalle de adaptación si no lo reciben. |

## D — Audiences y Ecosystem

Basado en `Audiences`, `audience-cards.ts`, `Ecosystem` y `ecosystem-actors.ts`.

| Frase | Responsabilidad | Estado | Dependencia | Acción final | Si la retiro, ¿qué queda roto? |
|---|---|---|---|---|---|
| Audiences: “Un mismo recorrido” | Presentar el terreno común de los actores | No aplica | Audiences | **Mantener** | Se debilita el marco de que los actores participan en un recorrido compartido. |
| “La ruta mejora cuando todos tienen claridad.” | Argumentar el valor por actor | Beneficio por validar | Audiences | **Mantener** | Audiences pierde su tesis central; las tarjetas quedan como listas de funciones sin argumento. |
| “Enrutados ofrece acompañamiento para registrar los detalles: la parada, el turno, el pasaje y la cuenta al final del día” | Explicar qué registra el sistema | Capacidad por validar | HowItWorks | **Mover** | Audiences conserva su tesis, pero HowItWorks necesita explicar qué elementos organiza el registro. |
| “manteniendo la misma perspectiva operativa para cada usuario” | Explicar la relación entre perspectivas | Por validar; posible contradicción con perspectivas distintas | Audiences / Ecosystem | **Validar** | No se rompe información funcional; se evita dejar una afirmación confusa sobre si todos reciben la misma o distintas perspectivas. |
| Pasajero: “Consulta. Paga. Viaja.” | Enumerar acciones del pasajero | Capacidad por validar | Ecosystem | **Convertir** | La tarjeta pierde su rótulo funcional, pero el valor por actor puede mantenerse con el texto de claridad; la demostración puede recuperar las acciones. |
| “Todo lo que necesitas antes de subir: cuánto te queda, dónde viene la unidad y si ya la tienes cerca.” | Explicar qué significa claridad para el pasajero | Capacidad por validar | Ecosystem demuestra interfaz | **Mantener** | Se pierde el significado concreto de claridad para el pasajero. |
| Pasajero: “No dependes exclusivamente del efectivo” | Explicar beneficio para el pasajero | Capacidad por validar | FAQ responde sobre convivencia con efectivo | **Validar** | Se pierde una promesa relevante sobre pagos; la respuesta de FAQ ya limita la interpretación de que el efectivo desaparece. |
| Pasajero: “Muestras un código y ya estás dentro” | Describir función | Por validar | Ecosystem | **Mover** | Se pierde la explicación textual de la validación por código; el mockup o HowItWorks deben sostenerla. |
| Pasajero: “Cada viaje queda en tu historial” | Describir función y registro | Por validar | Ecosystem / HowItWorks | **Mover** | Se pierde una función concreta de historial; se conserva si queda demostrada en Ecosystem. |
| Conductor: “Valida. Cuenta. Continúa.” | Enumerar tareas del conductor | Capacidad por validar | HowItWorks / Ecosystem | **Convertir** | La tarjeta pierde el resumen de tareas; no se pierde el argumento sobre continuidad si la frase descriptiva permanece. |
| “El sistema registra mientras tú mantienes el ritmo de la ruta. Nada más, nada menos.” | Conectar mecanismo con valor para el conductor | Por validar | HowItWorks explica registro; Audiences explica valor | **Convertir** | Si se elimina sin separar sus partes, se pierde tanto el mecanismo como el beneficio de no alterar el ritmo. |
| Conductor: “Dejas de contar billetes al final del turno” | Prometer alivio operativo | Por validar | Operations / Audiences | **Validar** | Se pierde la promesa de reducir conteo manual; no se rompe la explicación del mecanismo, pero sí una expectativa que requiere sustento. |
| Conductor: “Escaneas y sigues, sin frenar la unidad” | Describir mecanismo y beneficio | Por validar | HowItWorks / Ecosystem | **Mover** | Se pierde una conexión entre acción y continuidad; HowItWorks puede explicar el paso, Audiences el valor. |
| Conductor: “Tu jornada queda respaldada, viaje por viaje.” | Explicar valor de registro para el conductor | Por validar | Audiences / HowItWorks | **Mantener** | Se pierde el argumento del respaldo de jornada para este actor. |
| Asociación: “Ruta. Turno. Decide.” | Argumentar valor operativo | Beneficio por validar | Audiences | **Mantener** | La tarjeta pierde su vínculo entre información operativa y decisión. |
| “Una vista compartida del día, sin planillas y sin conciliaciones.” | Explicar valor y prometer una solución concreta | Por validar | Ecosystem / Operations | **Convertir** | Se pierde la promesa de simplificación operativa; también se evita anticipar como hecho una capacidad no confirmada. |
| “Lo que entró, lo que salió y lo que quedó registrado.” | Explicar claridad para la asociación | Por validar | Operations | **Mantener** | Se pierde la descripción de qué necesita entender la asociación al cierre del día. |
| Asociación: “Sabes cuánto entró, unidad por unidad” | Describir capacidad de lectura | Por validar | Operations / Ecosystem | **Mover** | Se pierde una capacidad concreta en Audiences; puede reaparecer en la medición o demostración si se confirma. |
| Asociación: “Cierras caja sin planillas ni conciliaciones” | Prometer automatización/simplificación | Por validar | Operations | **Validar** | Se pierde una promesa de cierre automatizado; no se rompe el argumento general, pero debe confirmarse antes de afirmarla. |
| Asociación: “El split 85/10/5 se calcula solo” | Describir una capacidad de liquidación | Por validar | Operations / Ecosystem | **Validar** | Se pierde esa capacidad específica; se evita presentarla como implementada sin confirmar estado. |
| Asociación: “Historial de métricas para decidir con datos reales.” | Explicar valor de información para decidir | Futuro / por validar | Operations | **Mantener** | Se pierde el vínculo entre medición y decisión, aunque hay que aclarar que los datos llegarán con la operación piloto. |
| Ecosystem: “El ecosistema” | Identificar el capítulo de demostración | No aplica | Ecosystem | **Mantener** | La sección pierde su señal de entrada, no la demostración. |
| “Un solo sistema. Tres perspectivas.” | Argumentar unidad y perspectivas | Propuesta por validar | Audiences | **Mover** | Ecosystem pierde el resumen verbal de las tres perspectivas, pero las pestañas y mockups pueden demostrarlo; Audiences necesita ser el lugar del argumento. |
| “Un sistema con tres perspectivas del mismo viaje con registros y métricas de cada detalle de extremo a extremo.” | Argumentar y prometer alcance | Por validar | Audiences / HowItWorks | **Mover** | Se pierde una afirmación amplia que no añade demostración concreta; el argumento puede quedar en Audiences y la materialización en pantallas. |
| Pasajero: “El pasajero ve su saldo, su QR y su historial — todo en una sola pantalla.” | Describir lo que muestra la interfaz | **Ilustrativo** como mockup; implementación por validar | Ecosystem | **Mantener** | La pantalla queda menos legible sin su explicación; si se retira, se pierde la descripción de los elementos demostrados. |
| Conductor: “El colector escanea el QR y registra el viaje. El conductor sigue su ruta.” | Explicar mecanismo | Por validar | HowItWorks | **Mover** | Ecosystem sigue mostrando la pantalla; HowItWorks necesita esa explicación si aún no contiene el mecanismo claramente. |
| Asociación: “La asociación ve su flota, sus recargas y su cierre de caja en una sola vista.” | Describir lo que muestra la interfaz | Por validar | Ecosystem / Operations | **Mantener** | Se pierde una descripción concreta de la vista de asociación. |
| Ecosystem: “Validación en segundos” | Prometer tiempo de operación | Por validar | HowItWorks / Ecosystem | **Validar** | Se pierde una promesa de velocidad; no se rompe la demostración visual, pero el visitante ya no inferirá un rendimiento confirmado. |
| Ecosystem: “Offline-first” / “Modo offline activo” | Comunicar comportamiento sin conexión | Por validar | Operations / FAQ | **Validar** | Se pierde una señal importante de conectividad; la FAQ no confirma que esté implementado, por lo que debe aclararse antes de sostenerla. |
| Mockup pasajero: “Saldo disponible”, “Bs. 84,00”, “5 viajes”, “Últimos viajes”, rutas y horas | Demostrar una interfaz de pasajero | **Ilustrativo** por contexto de mockup; no etiquetado explícitamente en pantalla | Ecosystem; credibilidad de toda la landing | **Validar** | Se pierde realismo visual y ejemplos de interfaz; si se dejan sin aclarar, pueden confundirse con actividad real. |
| Mockup conductor: “Viajes hoy 34”, “Recaudación Bs. 5.040”, “12 validaciones locales” | Demostrar una interfaz de conductor | **Ilustrativo** por contexto de mockup; no etiquetado explícitamente en pantalla | Ecosystem / Operations | **Validar** | Se pierden ejemplos concretos de información; dejarlos sin aclaración puede contradecir el mensaje de que aún no hay cifras reales. |
| Mockup asociación: “Cierre de caja 7:00 PM”, “Bs. 5.040,00”, “18 conductores activos”, “9 recargas”, “224 viajes” | Demostrar una interfaz de asociación | **Ilustrativo** por contexto de mockup; no etiquetado explícitamente en pantalla | Ecosystem / Operations | **Validar** | Se pierde riqueza demostrativa; sin aclaración, los valores parecen resultados operativos actuales. |
| Mockup asociación: “85/10/5 · liquidación automática” | Demostrar una capacidad financiera | Por validar | Operations / FAQ si aplica | **Validar** | Se pierde la afirmación específica sobre liquidación; conservarla exige confirmar la regla y su estado. |

## E — Operations, Honesty, FAQ y Contact

Basado en `Operations`, `Honesty`, `FAQ` y `Contact`.

| Frase | Responsabilidad | Estado | Dependencia | Acción final | Si la retiro, ¿qué queda roto? |
|---|---|---|---|---|---|
| Operations: “La cabina” | Presentar la sección de operación | No aplica | Operations | **Mantener** | Se pierde una etiqueta temática, no la explicación. |
| “Lo que verás cuando la ruta esté en marcha.” | Introducir métricas futuras | Futuro | Operations | **Mantener** | Los indicadores pueden leerse como actuales; se pierde el marco temporal que evita esa lectura. |
| “No mostramos cifras que no existen.” | Declarar criterio de honestidad | Declaración actual | Honesty | **Mover** | Operations conserva sus indicadores vacíos; Honesty pierde una declaración explícita de transparencia si no la recibe. |
| “Cuando el primer piloto arranque, esta cabina se llenará de datos reales.” | Declarar estado actual y paso futuro | Futuro; contradice la afirmación de pilotos reales en Honesty | Honesty / Operations | **Validar** | Se pierde el contexto de por qué no hay cifras; antes de retirarla hay que resolver la discrepancia de etapa. |
| “Esto es lo que medirá.” | Explicar cómo se medirá | Futuro | Operations | **Mantener** | Los elementos de la cabina quedan sin explicar como métricas previstas. |
| “RESUMEN DE OPERACIÓN” | Identificar el panel de medición | No aplica | Operations | **Mantener** | Se pierde la identificación del panel, no su función. |
| “En preparación” | Indicar estado del panel | Futuro / en preparación | Honesty / Operations | **Mantener** | El visitante no sabría si el panel representa datos actuales o una vista aún pendiente. |
| “Unidades activas”, “Viajes registrados”, “Último registro” con valores vacíos | Mostrar qué se observará | Futuro | Operations | **Mantener** | Se pierde la evidencia concreta de qué indicadores medirá la cabina. |
| “PRÓXIMO PASO / Primer piloto real con asociación aliada.” | Declarar próximo hito | Futuro; en tensión con “validamos con asociaciones reales” | Honesty | **Validar** | Se pierde el siguiente paso y la señal de estado; primero hay que aclarar si el piloto ya empezó. |
| “Viajes por ruta y turno” | Nombrar una dimensión de medición | Futuro / por validar | Operations | **Mantener** | Se pierde una categoría de observación operativa. |
| “Cada abordaje queda asociado a la unidad y a su recorrido.” | Explicar relación entre evento y datos | Por validar | HowItWorks / Operations | **Convertir** | Se pierde la explicación de cómo se organiza el registro; conviene distinguirla de la métrica observada. |
| “Recaudación diaria por unidad” | Nombrar una dimensión de medición | Futuro / por validar | Operations | **Mantener** | Se pierde una métrica que la asociación espera consultar. |
| “Cierre de caja automático a las 7:00 PM, sin planillas.” | Afirmar automatización | Por validar | Operations / Ecosystem | **Validar** | Se pierde una promesa funcional concreta; no se rompe el inventario de métricas, pero sí esa capacidad anunciada. |
| “Split 85/10/5 ejecutado” / “La liquidación se calcula sola. Sin conciliaciones manuales.” | Afirmar proceso de liquidación automática | Por validar | Operations / Audiences / Ecosystem | **Validar** | Se pierde una capacidad financiera central; debe confirmarse antes de tratarla como disponible. |
| “Sincronización offline” / “Los viajes se registran localmente y se sincronizan al recuperar señal.” | Afirmar funcionamiento sin conexión | Por validar | Operations / Ecosystem / FAQ | **Validar** | Se pierde la explicación de tolerancia a falta de señal; conservarla como promesa sin validación arriesga credibilidad. |
| Honesty: “Hablemos claro” | Enmarcar la declaración de estado | No aplica | Honesty | **Mantener** | Se pierde el tono de transparencia, no la información factual. |
| “Validamos en la práctica, no en teoría.” | Declarar estado de validación | Se declara actual; alcance por validar | Honesty | **Validar** | Se pierde una afirmación de práctica real; sin evidencia de qué se probó, podría sobrestimar el estado. |
| “Enrutados está en etapa piloto.” | Declarar estado real | Se declara actual, pero contradice FAQ y Operations | Honesty | **Validar** | Se pierde la declaración directa de etapa; no puede eliminarse sin una declaración consistente en otra parte. |
| “Validamos el modelo con asociaciones reales y ajustamos la solución a la realidad del transporte.” | Declarar actividad y proceso | Se declara actual; alcance por validar | Honesty / FAQ | **Validar** | Se pierde evidencia de trabajo con asociaciones; hay que confirmar si son pruebas, prototipo o pilotos. |
| “No buscamos cambiar la operación de un día para otro” | Declarar enfoque y límite | Principio declarado | Honesty | **Mantener** | Se pierde un límite importante que reduce la impresión de reemplazo inmediato de prácticas. |
| “acompañar una evolución gradual, útil y sostenible para pasajeros, conductores y organizaciones” | Expresar aspiración de valor | Futuro / por validar | Audiences / Honesty | **Convertir** | Se pierde el propósito de largo plazo; si se retira, la declaración de estado sigue siendo comprensible. |
| “Probamos con operadores y rutas del mundo real.” | Declarar pruebas realizadas | Se declara real; evidencia y alcance por validar | Honesty | **Validar** | Se pierde una afirmación de validación en campo; conservarla exige precisar qué se probó. |
| “La operación no se rompe para adaptarse a la tecnología.” | Afirmar compatibilidad con procesos existentes | Por validar | Honesty / FAQ | **Validar** | Se pierde una promesa importante para asociaciones; sin validación puede crear una expectativa demasiado amplia. |
| “Aprendemos en campo y ampliamos con criterio.” | Declarar método de evolución | Proceso declarado; actividad actual por validar | Honesty | **Validar** | Se pierde el compromiso de iterar con cautela; confirmar si describe una práctica iniciada o una intención futura. |
| “Diseñamos para resolver fricciones de verdad.” | Declarar propósito de diseño | Intención; resultados por validar | Audiences / Honesty | **Mantener** | Se pierde el propósito que explica por qué se desarrolla el producto, aunque no demuestra que ya haya resuelto esas fricciones. |
| FAQ: “¿Enrutados ya está disponible para todo el público?” / “Todavía no.” | Resolver objeción de disponibilidad | Declaración actual | FAQ / Honesty | **Mantener** | El visitante pierde una respuesta directa sobre disponibilidad. |
| FAQ: “Estamos en etapa de prototipo y validación con asociaciones de transporte.” | Declarar etapa y resolver disponibilidad | Se declara actual; contradice “etapa piloto” | Honesty | **Validar** | Se pierde una de las dos declaraciones de etapa; primero debe establecerse cuál es precisa. |
| “buscamos aliados para iniciar pilotos reales, aprender en campo y ajustar la herramienta” | Explicar próximo paso del proyecto | Futuro | Contact / Honesty | **Mantener** | Se pierde por qué se invita a asociaciones a conversar ahora. |
| FAQ: “¿Esto elimina el pago en efectivo?” / “No. Enrutados no parte de esa promesa.” | Resolver objeción sobre efectivo | Declaración de alcance | FAQ | **Mantener** | Queda sin respuesta una objeción importante sobre medios de pago. |
| “El piloto puede convivir con las formas de pago que ya usa cada asociación” | Aclarar compatibilidad de pagos | Futuro / por validar | FAQ / HowItWorks | **Validar** | Se pierde la respuesta sobre convivencia con métodos existentes; confirmar que el piloto podrá sostenerla. |
| “la prioridad es registrar y validar mejor el viaje” | Repetir la propuesta/mecanismo | Propuesta por validar | Hero / HowItWorks | **Eliminar** | No queda rota la respuesta sobre efectivo; Hero y HowItWorks ya explican registro y validación. |
| FAQ: “¿Necesito un teléfono especial o internet perfecto?” / “No buscamos poner una barrera nueva.” | Resolver objeción de acceso | Intención | FAQ | **Mantener** | Se pierde la respuesta humana a la preocupación por requisitos técnicos. |
| “Trabajamos con teléfonos Android habituales” | Declarar compatibilidad | Por validar | Ecosystem / FAQ | **Validar** | Se pierde una expectativa de compatibilidad; confirmar dispositivos soportados antes de afirmarla. |
| “revisamos junto a cada equipo qué conectividad tienen en sus rutas” | Describir proceso del piloto | Futuro | FAQ / Honesty | **Mantener** | Se pierde cómo se abordará la conectividad en el piloto. |
| “La experiencia final se define durante el piloto.” | Declarar límites actuales | Futuro / por validar | Honesty / Ecosystem | **Mantener** | Se pierde una aclaración importante para no confundir los mockups con producto final. |
| FAQ: “¿Qué necesita una asociación para comenzar?” / “Un equipo responsable, una ruta o grupo de unidades para probar…” | Resolver objeción de requisitos | Futuro | FAQ / Contact | **Mantener** | La asociación pierde información práctica para decidir si puede iniciar una conversación. |
| “El primer paso es una llamada corta para entender la operación.” | Explicar la acción de contacto | Futuro/proceso propuesto | Contact | **Mover** | Se pierde el detalle del primer paso si Contact no lo recibe; la FAQ mantiene sus requisitos de participación. |
| FAQ: “¿Cómo conversamos sobre un piloto?” y la respuesta que invita al formulario o correo | Orientar a contacto | No aplica; instrucción de acción | Contact | **Eliminar** | La acción no queda rota porque Contact ofrece formulario, correo y WhatsApp; se pierde una repetición de la llamada a la acción. |
| Contact: “Hagamos una primera ruta” | Invitar a iniciar conversación | Futuro | Contact | **Mantener** | Se pierde el cierre que invita a una primera acción concreta. |
| “¿Tu asociación quiere probar algo distinto?” | Dirigir la acción a asociaciones | Futuro | Contact | **Mantener** | La invitación pierde su destinatario y contexto. |
| “Déjanos tu correo y abriremos un mensaje para coordinar una conversación. Cuéntanos tu ciudad, tu ruta y cómo trabajan hoy.” | Convertir interés en acción | Funcionamiento actual del formulario; coordinación futura | Contact | **Mantener** | Se pierde la instrucción principal sobre qué hacer y qué aportar en el primer contacto. |
| “También puedes escribir directamente a…” | Ofrecer canal alternativo | Real como enlace disponible | Contact | **Mantener** | Se pierde la alternativa al formulario. |
| “Este formulario no guarda datos todavía: abre tu aplicación de correo…” | Aclarar funcionamiento real del formulario | **Real**, según la implementación descrita | Contact | **Mantener** | El visitante podría creer que el formulario guarda su dirección o envía datos directamente. |
| “Si no se abrió tu correo, escribe directamente a…” | Resolver un fallo de la acción | Real como instrucción de respaldo | Contact | **Mantener** | Se pierde la ruta de recuperación si no se abre la aplicación de correo. |
| “¿Prefieres WhatsApp? / Conversar por WhatsApp” | Ofrecer canal alternativo | Real como enlace disponible | Contact | **Mantener** | Se pierde el canal alternativo de contacto. |

## Lectura de continuidad: qué repite y qué sostiene

La columna **“Si la retiro, ¿qué queda roto?”** ayuda a separar dos tipos de repetición:

- **Repetición redundante:** si se retira una frase, su información sigue cubierta por otra sección con la responsabilidad apropiada. Ejemplos: el resumen por actor en Hero si ProofBand/Audiences lo conserva; la falta de registro en ChapterBreak si Problem ya la establece; y la pregunta de contacto en FAQ si Contact mantiene la acción.
- **Repetición de continuidad:** si una frase se retira, se pierde un puente entre etapas aunque la información aparezca en otro lugar. Ejemplos: el contraste de Problem entre movimiento cotidiano y poca información; la secuencia temporal de Journey; y la declaración temporal de Operations que evita leer sus indicadores como resultados actuales.

### Decisiones que conviene resolver antes de Fase 4

1. **Estado del piloto:** Honesty dice “etapa piloto” y validación con asociaciones reales; FAQ habla de prototipo y validación; Operations dice que el primer piloto todavía arrancará. No se puede asignar acción final segura a esas frases hasta resolver cuál describe el estado real.
2. **Estatus de mockups y capacidades:** los números de Ecosystem parecen datos operativos, aunque la sección de Operations dice que los datos reales todavía no existen. También falta confirmar el estado de offline, cierre automático y split.
3. **Límite entre experiencia y mecanismo:** Journey necesita la secuencia; HowItWorks necesita la validación y la conversión del registro en información. La matriz marca las frases que hacen que ambas responsabilidades se crucen.
4. **ProofBand como puente:** sus actores ayudan a conectar con las personas; sus verbos, en cambio, repiten funciones ya presentes. Su valor depende de si aporta continuidad humana sin convertirse en otro resumen de producto.
5. **ChapterBreak:** el diagnóstico no depende de repetir “ninguno con registro”; retirar esa afirmación no deja rota la comprensión del problema, siempre que Problem conserve su cierre.
6. **Identidad de la landing:** varias frases de tono —“sin vueltas”, “Nada más, nada menos”, “Hablemos claro”, “Hagamos una primera ruta”— sostienen personalidad o continuidad, aunque no añadan información nueva. La matriz las conserva por defecto; no son redundancia funcional por el solo hecho de ser breves.

La fase queda preparada para una futura **cirugía de wording**, pero esa redacción debería empezar después de confirmar los estados marcados **por validar** y decidir los movimientos con impacto en continuidad.