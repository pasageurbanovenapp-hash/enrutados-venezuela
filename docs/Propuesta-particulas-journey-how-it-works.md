# Partículas en Journey y HowItWorks — criterios y propuesta de escena

**Estado:** propuesta, sin aprobar. No modifica código, tokens ni build.
**Alcance:** secciones `journey` ("La huella del viaje") y `how-it-works` ("Sin vueltas").
**Referencia estudiada:** `prototipos/particles/` (extracción de estilo de Dala).
**Antecedente fallido:** `prototipos/ciudad-trazada/`.

---

## 1. El diagnóstico en una ley

Ciudad trazada falló porque **la silueta cambiaba**. La referencia funciona porque
**la silueta no cambia**.

En la referencia, la constelación conserva su contorno durante toda la animación:
lo que se mueve son las partículas dentro de una forma estable. En cualquier
fotograma se reconoce la misma figura. En ciudad trazada cada fase era una forma
distinta (bus, ráfaga, edificios), así que no hubo un solo instante con una
silueta legible. El ojo no tenía dónde apoyarse.

Eso no se arregla con más puntos. Se arregla cambiando el trabajo que hacen.

> **Ley del sistema: silueta estable, partículas inquietas.**
>
> La forma se define por densidad y caída de amplitud, nunca por un contorno.
> Y esa forma no cambia con el tiempo: respira, no muta.

---

## 2. Qué se toma y qué se descarta de la referencia

| Rasgo de la referencia | Decisión |
|---|---|
| Un solo glifo repetido miles de veces | **Se toma.** Es la razón por la que el conjunto se lee como una cosa |
| Forma por densidad, sin bordes | **Se toma** |
| Escala ínfima contra tipografía enorme | **Se toma**, con matiz: acá la tipografía ya manda |
| Movimiento lento, amplitud baja | **Se toma** |
| Silueta que persiste | **Se toma.** Es la ley |
| Negro puro de lienzo | **Se descarta.** Fondo petróleo `#0a1628` |
| Varios colores sin función | **Se descarta.** Tres colores, cada uno con oficio |
| Solo partículas, cero fotografía | **Se descarta.** La foto y las capturas reales se quedan |
| Densidad de 12.000 puntos | **Se descarta.** Presupuesto en §7 |

---

## 3. Constantes del sistema

### 3.1 El glifo

Un **segmento corto**: 1px de ancho por 1 a 3px de largo, alineado con su vector
de velocidad. Quieto se lee como punto; en movimiento, como raya.

**Por qué este y no un triángulo.** La forma macro del sitio es la Línea de Ruta.
La partícula es un fragmento de esa línea. La cohesión no viene de elegir un
estilo bonito: viene de que el micro-gesto sea el mismo que el macro-gesto.

### 3.2 Escala

Dos tamaños y ninguno más:

| Tamaño | Trabajo |
|---|---|
| 1px | textura, campo de fondo |
| 2px | evento, nodo, estela inmediata |

### 3.3 Opacidad

Base entre **0.12 y 0.28**. Solo las partículas de evento llegan a **0.6**.
Ninguna a 1.

La opacidad es el eje de profundidad. No hace falta desenfoque ni 3D.

### 3.4 Color como código

| Color | Significado | Dónde aparece |
|---|---|---|
| `--cyan` | flujo, lo que se mueve | la mayoría del campo |
| `--orange` | parada, evento, acción | solo los tres nodos y su estela inmediata |
| blanco | registro, lo que queda | solo la estela ya asentada |

Regla: **si un color no tiene trabajo, no aparece.** Nada de variación cromática
decorativa. Un campo de seis colores se lee como confeti, no como sistema.

### 3.5 Densidad y silueta

La densidad se modula con un campo de ruido suave para que haya corrientes.
El contorno del campo **no cambia con el tiempo**.

### 3.6 Velocidad

Proporcional al tamaño y a la profundidad. Amplitud baja, sin rebotes ni chispas.
El movimiento es de corriente, no de partícula individual.

### 3.7 Capas

```
canvas (0) < Línea de Ruta (1) < nodos (2) < texto (3)
```

La línea siempre por encima del campo: es el hilo, no una partícula más.

---

## 4. Escena A — Journey, "La huella del viaje"

**En una frase:** el viaje deja sedimento.

- **Eje vertical.** El campo vive en la mitad derecha del stage, en la columna
  que hoy queda vacía.
- **Acumula.** Cada momento, al activarse, emite un pulso que desciende por el
  borde del campo y **deposita densidad** a la altura de su nodo. Nada se borra.
- Al tercer momento, la huella está completa.
- **Estado final:** una veta vertical densa a la derecha, tres engrosamientos a
  la altura de los tres momentos, y la línea encendida de cyan a naranja.

**Por qué funciona:** la silueta es la línea con sus tres nodos, que ya existe.
Las partículas no dibujan un objeto nuevo; hacen visible el paso del tiempo
sobre algo que ya está.

---

## 5. Escena B — HowItWorks, "Sin vueltas"

**En una frase:** el ruido se abre y deja pasar.

- **Eje horizontal.** El campo cruza la sección de borde a borde, en bandas.
- **Despeja.** Al entrar, las bandas se parten alrededor de un corredor recto
  que coincide con la columna de los tres pasos. Las partículas no se destruyen:
  se desplazan a los bordes del corredor y se quedan ahí.
- El corredor queda limpio y es el único lugar con nitidez. Los tres nodos son lo
  único encendido dentro.
- **Estado final:** dos márgenes de ruido asentado, un pasillo vacío, tres nodos.

**Por qué funciona:** "sin vueltas" se dice con la forma, no con el texto. Y el
corredor es estable desde el primer fotograma.

**Por qué las dos escenas no se repiten.** Comparten glifo, escala, color y
opacidad (cohesión), pero se oponen en eje y en comportamiento: una **acumula en
vertical**, la otra **despeja en horizontal**. Es la misma familia de forma con
distinto trabajo, que es lo que pide el dial de variación 5.

---

## 6. Legibilidad

**Regla estructural, no cosmética: el campo nunca ocupa la columna del texto.**

No se resuelve con opacidades ni con máscaras de degradado. Se resuelve con
composición:

| Sección | Dónde vive el campo |
|---|---|
| Journey | a la derecha del bloque de copy |
| HowItWorks | el texto cae dentro del corredor despejado, donde no hay partículas por definición |

Reglas de respaldo:

1. Ninguna partícula se dibuja a menos de 24px de un bloque de texto.
2. El contraste del texto no depende del campo: el campo va detrás, en capa 0.
3. En móvil el campo se reduce a una cinta de 64px pegada a la línea, o
   desaparece. Nada de partículas bajo el texto a 390px.

---

## 7. Presupuesto técnico

| Restricción | Valor |
|---|---|
| Partículas en escritorio | 700 |
| Partículas en móvil | 300 |
| DPR máximo | 2 |
| Peso añadido | 20 kB gzip |
| Coste por fotograma | 4 ms en gama media |
| Bucle tras asentar | **ninguno**; `requestAnimationFrame` se detiene |
| Fuera de viewport | pausa por `IntersectionObserver` |
| Movimiento reducido | un fotograma estático, idéntico al final |
| Semilla | fija, para que las capturas sean reproducibles |

Sin dependencias nuevas. Canvas 2D.

---

## 8. Verificación

- `tools/capturar.mjs` en modo `reduce`: el fotograma final debe ser **idéntico**
  entre ejecuciones. Con semilla fija, la huella SHA-256 es prueba válida.
- `tools/medir-peso.mjs`: el añadido no pasa de 20 kB.
- `tools/auditar-layout.mjs`: nada se sale a 320px.
- `tools/auditar-accesibilidad.mjs`: sin cambios de contraste.
- Medición de FPS en el prototipo, como ya hace ciudad trazada.

---

## 9. Lo que hay que decidir

| # | Decisión | Opciones |
|---|---|---|
| D1 | ¿Se aprueba la ley de silueta estable? | sí / no |
| D2 | ¿El glifo es el segmento? | segmento / punto / otro |
| D3 | ¿Tres colores con oficio o dos? | 3 / 2 |
| D4 | ¿Journey acumula y HowItWorks despeja? | sí / otra pareja |
| D5 | ¿Estado final quieto o bucle ambiental? | quieto / ambiental |
| D6 | ¿Se retiran los `01 / 02 / 03` de HowItWorks al rehacer la escena? | sí / no |
| D7 | ¿Prototipo aislado antes de tocar la landing? | sí / no |

**Sobre D6:** la constitución prohíbe la numeración de secciones. Rehacer esta
escena es la ocasión natural para quitarla, pero es contenido y requiere visto
bueno explícito.

**Sobre D7:** el precedente de ciudad trazada dice que conviene verlo antes de
integrarlo. Un prototipo de una tarde evita una semana de retrabajo.
