# Protocolo de uso — Modern Web Guidance

> Copia local e íntegra del corpus de guías de **Modern Web Guidance** (Google Chrome + Microsoft Edge + Mozilla Firefox + MDN).
> Descargado del paquete `modern-web-guidance@latest` (skill-version `2026_11_10-47b4c80e`) el 22/11/2026.
> Corpus: **210 guías**, 17 disciplinas, ~2 MB de Markdown. Sin dependencias de red: se consulta en local.

---

## 1. Qué es y por qué lo usamos

Modern Web Guidance es una colección de guías **accionables** para que un agente de código no genere
patrones web obsoletos. El problema que resuelve es concreto: los modelos tienden a escribir
JavaScript para cosas que la plataforma ya hace de forma nativa (diálogos, popovers, acordeones,
tablas ordenables), a usar `px` en tipografía, y a ignorar el soporte real de navegadores.

En este workspace lo usamos como **estándar técnico obligatorio** para todo HTML, CSS y JS de
cliente que produzcamos (presentaciones HTML, material interactivo, dashboards de seguridad,
documentos imprimibles a PDF desde el navegador).

## 2. Flujo obligatorio (4 pasos)

| Paso | Acción |
|---|---|
| **1. Buscar** | Localizar la guía por su *id* o por tema, con `grep` sobre `guides/`. Consultar la guía de disciplina correspondiente (`css.md`, `html.md`, `accessibility.md`…). |
| **2. Leer** | Leer la guía completa si se va a aplicar. No citar de memoria ni inventar ids. |
| **3. Aplicar** | Implementar el patrón moderno **y** el fallback que la guía indique. Verificar contra el checklist del paso 3 de la guía. |
| **4. Declarar** | Cerrar la entrega indicando qué guías se aplicaron y qué decisión no obvia impuso cada una. |

Comandos útiles (PowerShell, desde `guias/modern-web-guidance/`):

```powershell
# Buscar por tema en todos los ids y descripciones
Select-String -Path guides\*\*.md -Pattern 'scroll-driven' -List | Select-Object Path

# Listar guías de una disciplina
Get-ChildItem guides\ui-components -Filter *.md | Select-Object -ExpandProperty BaseName
```

## 3. Política de Baseline del workspace

Fijamos el objetivo **Baseline 2024** (declarado también en `AGENTS.md`):

- Lo que sea **Widely available** (o `<= 2024`) se usa sin fallback.
- Lo **Newly available** se puede usar con degradación elegante (`@supports` o detección por propiedad).
- Lo **Limited availability / origin trial / volátil** **no** se usa en entregas académicas.
- **Sin polyfills de terceros.** Si hace falta compatibilidad, fallback propio ≤ 20 líneas.
- Contexto real: la entrega se abre en Chrome/Edge actualizado o se imprime a PDF → la barra es alta,
  pero el material debe seguir leyéndose en cualquier navegador de laboratorio o teléfono.

## 4. Mapa curado por tipo de entrega

| Entrega | Guías que se consultan siempre |
|---|---|
| **Presentación HTML** | `typography`, `color`, `fluid-scaling`, `size-aware-styling`, `motion`, `responsive-design`, `improve-text-layout-and-legibility`, `accessibility` |
| **Diapositivas con tarjetas/datos** | `card`, `responsive-table`, `tabs`, `progress`, `dark-mode-toggle` |
| **Transiciones entre láminas** | `same-document-transitions`, `animate-element-entry-exit`, `motion` |
| **Documento/PDF imprimible** | `typography`, `color`, `precise-text-alignment`, `component-specific-light-dark-theme` + reglas propias de `@media print` |
| **Formularios (checklists, actas)** | `forms`, `required-field-feedback`, `validate-input-after-interaction`, `switch`, `slider` |
| **Matriz de riesgos / tablas** | `responsive-table`, `sortable-table`, `sticky-headers`, `accessibility` |

## 5. Reglas que aplico por defecto (destiladas)

1. **Tipografía**: `rem` para tamaños, `line-height` sin unidad, `clamp()` con máximo ≤ 2.5 × mínimo.
2. **Medida de línea**: párrafos con `max-width: 60ch`; nunca `text-align: justify` sin `hyphens: auto`.
3. **Ajuste de texto**: `text-wrap: balance` en títulos, `pretty` en párrafos — nunca en `*`.
4. **Color**: `oklch()` para paletas; tintes con `color-mix(in oklab, …)`; contraste ≥ 4.5:1 texto y ≥ 3:1 UI.
5. **Color nunca solo**: todo estado (error, alerta, riesgo) lleva icono o texto además del color — importa especialmente en señalética de seguridad.
6. **Tema claro/oscuro**: `color-scheme` + `prefers-color-scheme`, sin duplicar hojas de estilo.
7. **Movimiento**: animar solo `opacity`/`transform`; `@media (prefers-reduced-motion: no-preference)` para optar por animar, no `animation: none` global.
8. **Alturas**: nunca `height` fija en elementos con texto; `min-block-size`.
9. **Interacción nativa**: `<dialog>`, `popover`, `<details>` antes que JS propio; foco y teclado incluidos.
10. **Impresión**: `@media print` con `break-after: page` por lámina, fondo blanco, sin sombras ni animaciones.

## 6. Índice del corpus

| Disciplina | Guías | Qué cubre |
|---|---:|---|
| `css` | 18 | Layout moderno, container queries, fluid scaling, nesting, `:has()` |
| `html` | 8 | Semántica, web components, shadow DOM, prerendering |
| `accessibility` | 4 | Semántica, foco, errores anunciados, escala de texto |
| `visual-design` | 22 | Tipografía, color, dark mode, texturas, formas, efectos |
| `ui-components` | 22 | Dialog, tabs, card, carousel, menu, navbar, spinner… |
| `ui-behaviors` | 40 | View transitions, scroll-driven, drag, swipe, motion |
| `ui-atoms` | 13 | Tooltips, tablas, iconos, indicadores de scroll |
| `forms` | 19 | Autofill, validación, select personalizado, OTP, formularios de marca |
| `performance` | 26 | INP, LCP, prioridad de carga, tareas largas, streaming |
| `security` | 17 | Passkeys, sanitización, Trusted Types, cifrado cliente |
| `privacy` | 1 | Privacidad por diseño |
| `js` | 6 | Fechas, zonas horarias, event differentials |
| `built-in-ai` | 5 | APIs locales de IA del navegador |
| `pwa` | 2 | Instalación, migración de origen |
| `wasm` | 1 | C++ en la web |
| `webmcp` | 3 | Exponer funciones al agente vía WebMCP |
| `user-experience` | 3 | Reducción de ruido, adaptación a formato, interacciones naturales |

## 7. Nota operativa

El CLI oficial (`npx modern-web-guidance`) descarga bien, pero en este entorno su proceso de
telemetría (`watchdog`) no puede abrir pipes y termina con `EPERM`; por eso el corpus se consulta
directamente desde disco. Si en el futuro se necesita `search` semántico, se puede reintentar el CLI
con el sandbox ampliado.
