# Instrucción para V2Fun: retopología y textura de la buseta

**Objetivo:** obtener una malla limpia, con UV y materiales controlados, de la
buseta que ya validamos. **No se pide un vehículo nuevo.**

**Entrada lista:** `prototipos/buseta-entrada.glb` — 823 kB, 17.520 vértices,
35.100 triángulos, manifold, sin textura. Se sube tal cual.

---

## Por qué este uso y no otro

V2Fun puede generar un bus desde cero con texto o una foto. **No es lo que
conviene.** El volumen de la buseta ya está validado y su silueta se lee a los
dos presets. Lo que falta es lo caro de hacer a mano: **retopología limpia y
despliegue de UV con materiales**. Eso es exactamente `remesh` + `retexture`.

| Necesidad | Endpoint |
|---|---|
| Malla limpia, sin islas ni agujeros, al conteo exacto | `POST /3d_models/remeshings` |
| UV nuevas y materiales coherentes | `POST /3d_models/textures` |
| Revisión rápida sin abrir un motor | `POST /3d_models/rendering` |

---

## Host y coste (verificado en vivo)

La documentación publica `https://api.v2fun.art/api/v1`, pero **una clave emitida
en v2fun.ai no existe en ese host**: responde `AUTH_KEY_NOT_FOUND`. El host
correcto para esta cuenta es:

```
https://api.v2fun.ai/api/v1
```

Comprobado con `GET /balance`: responde `{"balance": 100.0}`. El cliente
`v2fun_tarea.py` ya apunta ahí y admite `V2FUN_API_BASE` para cambiarlo.

Coste según la tabla oficial:

| Tarea | Créditos |
|---|---|
| Remesh | 5 |
| Retexture | 20 |
| Los dos presets completos (2 remesh + 2 retexture) | **50** |

## Paso 1 — Remesh

Dos tareas, una por preset:

| Preset | `mesh_count` | `mesh_topology` |
|---|---|---|
| Escritorio | **3600** | `triangle` |
| Móvil | **2300** | `triangle` |

- `triangle` y no `quad`: nuestro sistema de facetas trabaja con triángulos, y
  convertir después introduce triangulación arbitraria.
- El conteo queda un poco por encima del preset (3.554 y 2.271) para que la
  bajada final la hagamos nosotros con criterio, no el servicio.
- `input_model`: el GLB de entrada, en base64 o por URL pública.

## Paso 2 — Retexture

Sobre **el resultado del remesh**, no sobre el original.

```json
{
  "input_model": "<asset_path del remesh>",
  "prompt": "urban minibus body, deep navy blue matte paint, thin cyan accent line along the lower body and window sill, smoked dark glass, black rubber window seals, dark grey wheel arches, subtle panel gaps, clean industrial design, uniform diffuse lighting, neutral headlights, flat albedo, no text, no lettering, no logos, no license plate, no advertising, no reflections, no dirt",
  "keep_uv": false,
  "pbr_texture": false,
  "hd_texture": false
}
```

- `keep_uv: false` — el modelo remesheado no trae UV; queremos que las genere.
- `pbr_texture: false` — solo necesitamos el color base. El metal y la rugosidad
  los pone nuestra iluminación.
- `hd_texture: false` — 2048 es de sobra para muestrear una faceta.

**El prompt insiste en "no text, no lettering, no logos" a propósito.** Un logotipo
inventado en la carrocería viola el principio de honestidad del proyecto y hay que
rechazar la entrega si aparece.

## Paso 3 — Descargar

El resultado trae `result[]` con rutas relativas y `downloads[]` con enlaces
firmados. Descargar el GLB y dejarlo en `prototipos/entradas/`.

---

## Criterios de aceptación

Se rechaza la entrega si falla cualquiera:

1. **Silueta.** IoU contra `buseta-entrada.glb` ≥ 0,95 en lateral y ≥ 0,90 en
   frontal. Si el remesh redondea el morro o se come el retrovisor, no sirve.
2. **Caja.** Largo entre 1,80 y 1,95 unidades. Si cambia la escala, se rechaza.
3. **Topología.** Cero aristas de borde, cero islas menores de 100 vértices.
4. **Sin texto inventado.** Nada de letras, placas ni logotipos en la textura.
5. **UV.** Todas las caras con coordenadas dentro de 0..1 y sin solapamiento
   evidente en el atlas.
6. **Peso.** GLB ≤ 3 MB, textura ≤ 2048 px.
7. **Ruedas y retrovisor** distinguibles en vista de tres cuartos a 300 px.

## Cómo se valida al volver

```bash
python3 prototipos/facetas-texturizado/hornear_texturado.py <glb-recibido>
```

Y se compara contra las capturas de la buseta en `prototipos/facetas-buseta/`.
La compuerta es la misma de siempre: **¿se lee a 300 y a 900 px, en frontal y en
tres cuartos?**

## Si falla

- **Remesh deforma la silueta:** se descarta el remesh y se sigue con nuestra
  decimación por agrupación de vértices. Perdemos topología limpia, no lectura.
- **Textura con texto o manchas:** se reintenta con el prompt endurecido; si
  vuelve a fallar, se usa el atlas solo como paleta y se pinta por grupos.
- **Coste:** no hay cifra confirmada de créditos. Consultar el saldo antes de
  lanzar las cuatro tareas (dos remesh, dos retexture).

---

## Automatización

`prototipos/v2fun_tarea.py` ejecuta el flujo por API. Requiere `V2FUN_API_KEY`
en el entorno. **No se ha ejecutado**: no hay clave en este equipo, así que sus
rutas están tomadas de la documentación oficial, no verificadas en vivo.

```bash
export V2FUN_API_KEY=...
python3 prototipos/v2fun_tarea.py remesh prototipos/buseta-entrada.glb 3600
python3 prototipos/v2fun_tarea.py retexture <asset_path> "<prompt>"
```
