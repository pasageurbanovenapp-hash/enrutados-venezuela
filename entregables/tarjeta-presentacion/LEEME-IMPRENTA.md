# Tarjeta de presentación — Enrutados Venezuela (versión 2 · horizontal)

Arte final para impresión de tarjeta a doble cara, reconstruido desde la propuesta
`Presentación1-actualizada.pptx` con formato exacto de imprenta.

## Archivos de entrega

| Archivo | Contenido | Cuándo usarlo |
|---|---|---|
| `tarjeta-enrutados-imprenta.pdf` | 2 páginas de **96 × 60 mm** (corte **90 × 54 mm** + **3 mm de sangrado** por lado). Página 1 = frente, página 2 = reverso. | Entrega principal si la imprenta añade sus propias marcas de corte. |
| `tarjeta-enrutados-marcas-corte.pdf` | 2 páginas de **110 × 70 mm** con la tarjeta centrada y **marcas de corte** fuera de la sangría. | Si la imprenta pide marcas de corte incluidas. |
| `vista-previa-tarjeta.png` | Frente y reverso lado a lado para aprobación visual. | Revisión visual, no para producción. |
| `frente-300dpi.png` / `reverso-300dpi.png` | Raster a 300 DPI para prueba casera a tamaño real. | Prueba de lectura y escaneo a mano. |
| `qr-landing.svg` | QR vectorial (corrección H 30%) hacia la landing. | Reutilizable a mayor tamaño. |
| `enrutados-icono-recoloreado.svg` | Símbolo de marca con fondo `#0E1648`, igual al azul de la tarjeta. | Reutilizable en otros soportes oscuros. |
| `generar-tarjeta-v2.mjs` + `tarjeta-imprenta.html` | Fuente editable; regenerar con `node generar-tarjeta-v2.mjs`. | Si cambian textos o datos de contacto. |

## Medidas y especificaciones verificadas

- **Corte final:** 90 × 54 mm (horizontal, tamaño estándar de tarjeta).
- **Sangrado:** 3 mm por lado → documento `tarjeta-enrutados-imprenta.pdf`: **96 × 60 mm** (271,92 × 169,92 pt).
- **Zona segura:** 4 mm dentro del corte (contenido entre 7–89 mm en X y 7–53 mm en Y del archivo con sangrado).
  **Los 19 elementos de ambas caras fueron medidos automáticamente y están dentro de la caja segura.**
- **Fondo de tarjeta:** azul marino `#0E1648` (el mismo tono del icono, sin parches visibles).
- **Acentos:** celeste `#70C4DF` (preguntas y lema), naranja `#FF9D00` (teléfono), blanco para titulares.
- **QR:**
  - Contenido: `https://pasageurbanovenapp-hash.github.io/enrutados-venezuela/`
  - Vectorial, corrección de errores **H (30%)**, zona de silencio de 4 módulos sobre tarjeta blanca.
  - Matriz oscura ≈ 17,8 mm dentro de tarjeta blanca de 22 × 22 mm.
  - Verificado decodificando la página 1 del propio PDF renderizado a 300 DPI (`zxing-cpp`): abre exactamente la URL.
- **Tipografías:** Montserrat (Medium/SemiBold/Bold) incrustada en TrueType estándar (`CID TrueType`).
- **Iconos de contacto:** reconstruidos en vector puro (WhatsApp, Gmail con degradado, teléfono); el original traía marca de agua de Freepik.

## Ajustes respecto a la propuesta del PPTX

1. **Formato exacto de imprenta:** el PPTX tenía rectángulos de fondo desbordados y sin sangrado; se reconstruyó en 90 × 54 mm con sangrado y zona segura medidas.
2. **Icono recoloreado:** el fondo del símbolo pasó de `#0A1138` a `#0E1648`, el azul exacto de la tarjeta — la caja ya no se percibe.
3. **QR en vector puro** con corrección H; el del PPTX era raster de resolución no garantizada.
4. **Wordmark en texto real (Montserrat)** en vez del PNG de baja resolución del PPTX.
5. **Tipografía y sangrías revisadas** para impresión digital (textos mínimos ≥5,6 pt, nada fuera de la zona segura).

## Antes de imprimir el tiraje

1. Imprimir una **prueba a escala 100%** y escanear el QR con al menos dos teléfonos (Android e iOS) en luz ambiente.
2. Confirmar con la imprenta:
   - PDF sin marcas o con marcas (los dos archivos están listos).
   - Si aceptan **RGB** para impresión digital (habitual) o exigen CMYK/PDF-X-1a (si lo piden, probar la conversión porque el azul `#0E1648` puede oscurecerse en tintas).
   - Papel: **cartulina 300–350 g con laminado mate** (aguanta bolsillo y no produce reflejo sobre el QR).
