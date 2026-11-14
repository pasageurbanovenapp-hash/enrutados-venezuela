# Señales de ciudad

## Propósito

Tres iconos sobre tres líneas verticales, como remate de la ciudad:

1. **Pin** — territorio/ruta. No es GPS en tiempo real.
2. **Bus lateral** — unidad que recorre la ciudad.
3. **QR** — validación/registro.

No son botones, notificaciones ni un catálogo de funciones.

## Reglas

- Exactamente **tres** señales.
- Sin texto visible.
- Sin HTML superpuesto.
- Deterministas: mismas torres en cada carga.
- En torres periféricas, no en la torre dominante.
- La línea crece desde la base; el icono aparece cuando la línea llega.
- Aparecen al final del ensamble, no durante la lluvia de partículas.
- Tamaño estable en pantalla; no se encogen con la ciudad.
- En móvil se simplifican o se reducen, pero no se convierten en ruido.

## Implementación en V15

### Selección

- Se registran metadatos de cada línea (`cityLineMeta`).
- Se prefieren líneas de la cara frontal.
- Se ordenan por X y se eligen tres cuantiles (0.18, 0.50, 0.82).
- Se evita duplicar la misma línea.

### Línea que crece

Atributos:

- `position`: base y tope;
- `aBase`, `aTop`: alturas;
- `aDelay`: retraso.

Shader:

```glsl
float k = smoothstep(aDelay, aDelay + 0.13, uPhase);
vec3 p = position;
p.y = mix(aBase, aTop, k);
vA = smoothstep(aDelay + 0.02, aDelay + 0.15, uPhase) * 0.58;
```

`uPhase` es el reloj de reforma de la ciudad (`reform`).

### Iconos

- Canvas 128×128, fondo oscuro, borde cian, icono claro.
- `CanvasTexture` + `SpriteMaterial`.
- `depthTest: true`, `depthWrite: false`.
- `renderOrder` alto.
- `a` de opacidad: `smooth((ur - start) / 0.035)`.
- `start`: 0.90, 0.93, 0.96.
- Tamaño en píxeles de pantalla:

```js
const alto = Math.max(1, renderer.domElement.clientHeight);
const mundoPorPx = 2 * Math.tan(degToRad(camera.fov / 2)) *
  camera.position.distanceTo(sprite.position) / alto;
sprite.scale.setScalar(sizePx * mundoPorPx * (0.94 + 0.06 * a));
```

- Desktop: 34 px.
- Móvil: 24 px.
- No usar escala en unidades del mundo: en móvil quedan ilegibles.

### Iconos

- **Pin:** contorno de gota con agujero.
- **Bus:** silueta lateral con ventanas y ruedas; no frontal.
- **QR:** cuadrícula simplificada, no un QR real.

## Errores

| Error | Resultado |
|---|---|
| Poner diez iconos | Catálogo, no ciudad |
| Escala en mundo | Ilegibles en móvil |
| Todos al mismo tiempo | Pierde la secuencia |
| Antes de la ciudad | Tapa la construcción |
| Texto o tooltip | Deja de ser guiño |
| Pin como GPS | Promete algo que no se dijo |
| Iconos en el centro | Tapan la torre dominante |

## Verificación

- `r=0.80`: sin iconos.
- `r=0.92`: solo el primero.
- `r=1`: los tres.
- Reverso: desaparecen en orden inverso.
- 300/390 px: se leen.
- Sin excepciones.
