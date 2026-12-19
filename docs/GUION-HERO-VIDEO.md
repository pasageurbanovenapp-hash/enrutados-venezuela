# Guión técnico — el clip del hero (la buseta que frena y enciende los faros)

**Fecha:** 2026-12-18 · **Estado:** guión aprobado en visión por el responsable (17-D); pendiente
la producción. **Origen:** la propuesta del responsable: *«la buseta avanza como frenando; suenan
frenos de aire hasta detenerse suave y enciende los faros para iluminar el texto»*.
**Activo base:** `prototipos/buseta-entrada.glb` + `base.glb` (buseta 3D propia; el renderizador
`render_glb.py` y el intento previo `preparar_entrada-v2fun.py` documentan la tubería).

---

## La realidad del sonido (condiciona el guión)

Los navegadores **prohíben el autoplay con audio**. El chirrido de frenos **no puede sonar al
cargar**. Dos caminos honestos:

- **A · Muteado con sonido invitado**: el clip corre muteado; al primer gesto del visitante
  (toque o scroll), suena la frenada completa una sola vez. El sonido es un regalo que el
  visitante abre, no una interrupción.
- **B · Solo luz**: sin sonido nunca; la frenada se cuenta con luz (baja de luces + destello de
  freno + barrido de faros).

El guión abajo sirve para ambos; la decisión A/B es de producción.

## Guión (6–8 segundos, loop-able al poster)

| s | Imagen | Luz | Sonido (solo camino A, tras gesto) |
|---|---|---|---|
| 0,0 | La buseta entra de frente, leve avance, asfalto mojado que refleja | Escena nocturna tenue (Asfalto cálido) | Silencio urbano leve |
| 2,5 | La buseta frena: una baja de luces breve + destello rojo de frenos | El haz de los faros se enciende apuntando abajo | **Frenos de aire** (el momento pedido) |
| 4,0 | Detención suave; pausa | Los faros **suben y barren hacia el titular** | El aire se asienta; tick del motor |
| 5,5 | El cone de luz **revela el texto** del hero («Que moverse sea más claro.») | El titular queda iluminado por los faros | Nada — que la frase respire |

Cierre: el último fotograma **es el poster** (imagen estática) — el video y el poster son el
mismo mundo, sin salto.

## Restricciones duras (Constitución §1 y buenas prácticas)

- **Peso**: ≤ ~1,5 MB (H.264/AV1 a resolución moderada, 6–8 s). Gama media y datos caros mandan.
- **Poster primero**: la imagen estática pinta al instante; el video carga diferido y reemplaza
  sin parpadeo.
- **`prefers-reduced-motion`**: ese perfil **no reproduce** — se queda en el poster (regla
  existente del hero actual; el clip la hereda).
- **Sin secuestro del scroll**: la escena acompaña, jamás controla.
- **Autoplay muteado**, `playsInline`, sin controles visibles; el audio (camino A) se ofrece con
  un gesto, nunca automático.

## Producción — dos vías

1. **Render propio desde el GLB** (preferida): Blender headless o three.js con la
   `buseta-entrada.glb` — control total de cámara, luces (el cone que barre el texto) y tiempos;
   licencia propia; reusable para futuros clips (la ciudad, el capítulo).
2. **Generación con IA de video**: más rápida, pero cede el control del guión y exige revisar la
   licencia de uso comercial antes de publicar (ver `ESTANDAR-DEPENDENCIAS.md` del repo
   principal — la misma puerta de las dependencias aplica a activos generados).

## Qué NO es

- No es el mock de partículas externo: queda como plan B visual si la producción del clip se
  alarga.
- No cambia una palabra del copy del hero: la Constitución congela la voz; el clip ilumina el
  texto vigente.
