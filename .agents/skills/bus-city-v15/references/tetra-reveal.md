# Revelado tetraédrico del bus

## Idea

Antes de erosionarse, el bus deja de ser una superficie texturizada y se
revela como los tetraedros que ya forman la ciudad. Después sigue la erosión
normal, con la misma nube.

No se crea una segunda malla ni se duplica el sistema de partículas.

## Implementación

- Se reutilizan los 10.000 tetraedros existentes.
- El bus texturizado se abre con un **dither** (`uReveal`).
- Los tetraedros se muestran en su posición de superficie (`uSurface`).
- A `erode ≈ 0.11` el bus texturizado ya está oculto.
- A `erode = 0.15` empieza la erosión normal.
- La misma nube continúa hacia la ciudad.

### Shader del bus

```glsl
float dither = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
if (dither < uReveal) discard;
```

### Shader de partículas

```glsl
vAlpha = max(aparece, uSurface) * vis * fin * ...;
```

### Reloj

```js
const tetraReveal = TETRA_REVEAL ? smooth((erode - 0.01) / 0.10) : 0;
busUniforms.uReveal.value = tetraReveal;
particleUniforms.uSurface.value = TETRA_REVEAL
  ? smooth((erode - 0.01) / 0.035)
  : 0;
```

## Comparación

- Por defecto el revelado está apagado.
- `?tetra=1` activa el experimento para comparar.
- Sin parámetro, se ve la erosión normal con el bus texturizado.

## Riesgos

- 10.000 tetraedros pueden ser pocos para leer el bus; si se ve como confetti,
  subir densidad o acortar el estado.
- El dither puede parecer ruido; probar a 300 y 900 px.
- El bus texturizado y los tetraedros deben coincidir en posición; no debe haber
  salto.
- El color de los tetraedros viene del horneado de la textura; puede verse más
  oscuro.
- No se validó en navegador en esta sesión porque el usuario pidió no levantar
  servidor durante los builds.

## Criterios

- `erode=0`: bus texturizado.
- `erode≈0.08`: mezcla.
- `erode≈0.12`: bus de tetraedros, silueta reconocible.
- `erode=0.30`: erosión.
- `?tetra=1`: activa el experimento; sin parámetro, comportamiento normal.
