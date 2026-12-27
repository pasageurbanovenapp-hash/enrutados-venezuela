# Pasada de veracidad — landing contra `QUE-HACE-EL-SISTEMA-HOY`

**Fecha:** 2026-12-17 · **Revisión de vigencia:** 2026-12-27 · **Naturaleza:** acta de auditoría +
propuesta; en su fecha, nada estaba aplicado. Las propuestas de §2 y §3 se aprobaron y aplicaron el
18-dic. Se conserva como acta: la línea narrativa vigente es la Brújula (26-dic).
**Fuentes:** `docs/QUE-HACE-EL-SISTEMA-HOY.md` (revisión 2026-12-27, verdad narrativa) ·
`docs/DESIGN-CONSTITUTION.md` · fila 6.41/6.40 del `PENDIENTES` del repo principal.

> **Nota de vigencia (27-dic-2026).** El riel de pago directo y el pie legal se aplicaron el 18-dic.
> El RIF quedó en **V-16502533-0** y los documentos legales se sirven desde la landing como borrador.
> La línea narrativa cambió el 26-dic con la [Brújula](BRUJULA-COMUNICACIONAL.md); el hero citado en
> §1 y el mock de §4 son históricos. Para el estado actual del sistema, ver
> [QUE-HACE](QUE-HACE-EL-SISTEMA-HOY.md) (revisión 27-dic-2026).

---

## 1 · Veredicto del copy al 17-dic: **limpio, medido**

| Afirmación con riesgo | Estado medido | Veredicto |
|---|---|---|
| «85/10/5» / split de liquidación | 0 coincidencias en `src/` | ✅ **eliminado** (era la corrección #1) |
| «más de 1.100 pruebas» (honesty) · «+1.100 pruebas» (proof-band) | La cifra real hoy es ~1.400 | ✅ **verdadero y prudente** (sub-afirma; la hoja lo respalda) |
| «No es conciliación automática ni certificación física del dinero» (journey) | Presente | ✅ doctrina intacta |
| «El sistema lo declara «no verificado» y muestra el hueco» (faq) | Presente | ✅ doctrina intacta |
| Etapa del proyecto | «prototipo funcional… todavía no opera una ruta real» | ✅ **consistente en todas las secciones** (el defecto de etapa múltiple de la matriz vieja está curado) |
| Promesas de verificación automática del pago directo | 0 coincidencias | ✅ **no existe** — el retiro del lector (7-D) no dejó promesa huérfana |
| Hero | «deja por escrito lo que hoy pasa de palabra… El dinero nunca pasa por nosotros» | ✅ **es el dictamen en prosa**; mejor que el del mock |

## 2 · El hallazgo (17-dic): **el riel de pago directo no existía en la landing**

El producto tomó en diciembre su decisión más grande — «todos los rieles, un solo libro»:
el pasajero declara su pago móvil directo, el chofer audita contra su banco al cierre,
la cámara lee el comprobante. La fuente de verdad vigente entonces (12-08) lo cuenta.
**La landing no lo mencionaba en ninguna sección.** No es una mentira — es un agujero: el libro que la landing
presenta tiene un riel menos que el libro real. Y es el riel que más le habla al chofer
de la calle.

**Estado:** aplicado el 18-dic (ver «Aplicación»).

**Propuesta de copy** (una sección o un bloque dentro de «Lo que queda», con el
vocabulario del dictamen — aprobación del responsable requerida):

> **El pago directo también queda escrito.** Cuando el pasajero paga por pago móvil
> directo al chofer, puede declararlo con la referencia de su comprobante. El chofer lo
> revisa al cerrar su día y confirma lo que reconoce en su banco — o lo rechaza con
> motivo. **El sistema no valida el pago: da constancia de lo que cada parte declaró.**
> La verdad la tiene el banco del chofer.

Cero palabras prohibidas (I-11): ni «verificado», ni «confirmado por el sistema», ni
«protegido». Tres estados nombrados: declarado · lo vi en mi banco · no lo encuentro.

## 3 · Lo legal: el footer no cumplía lo que el propio proyecto exige

El footer de esa fecha: marca, eslogan, Inicio/FAQ/Contacto (mailto a Gmail). Le faltaban, que la
providencia SNAT/2026/00080 (6.41) y las tiendas (6.40) van a pedir:

- **RIF visible** — `[RIF del responsable — en poder del propietario; ver fila 6.41]`.
- **Política de privacidad y Términos**, enlazados (los documentos existen; decidir
  dónde se publican: la ruta vieja de GitHub Pages o esta misma landing).
- El correo puede seguir siendo Gmail por ahora (6.40 lo registra como pendiente de
  dominio propio), pero el RIF no tiene excusa: es una línea.

## 4 · La propuesta del mock (hero de partículas + MANIFIESTO/TEAM/BLOG)

El texto del mock («Un sistema que se mueve contigo») **no vive en este repo** — es
externo, y se evalúa como propuesta:

- **La visual: sí.** La buseta de partículas cuenta la metáfora del sistema (cada
  partícula, un registro). Reemplazar la imagen estática del hero **no toca el copy**
  — la Constitución permite cambios de presentación. Además la animación debe respetar
  `prefers-reduced-motion` (§1: gama media, datos caros — el peso de página manda).
- **El copy del hero actual es mejor que el del mock** — más específico y más honesto.
  Si el mock entra, que traiga la visual y se quede con el texto vigente.
- **«Solicitar acceso»** es honesto y correcto para la etapa (embudo de conversación).
- **MANIFIESTO/TEAM/BLOG prometen contenido**: si la sección no existe, no se enlaza.
  El manifiesto, abajo, ya está escrito en borrador.

## 5 · Manifiesto (borrador para aprobación — la voz es la del proyecto)

> Creemos que la confianza no se promete: se registra.
>
> En el transporte público de Venezuela, cada día se mueven millones de bolívares de
> palabra — sin constancia, sin respaldo, sin forma de reclamar. No venimos a cambiar
> la calle: venimos a escribirla. Cada viaje, cada pago, cada entrega de efectivo puede
> quedar registrado por las mismas personas que lo viven, y cualquiera de ellas puede
> consultarlo y reclamarlo.
>
> No movemos el dinero de nadie. No validamos pagos: damos constancia de lo que cada
> parte declaró, y la verdad la tiene siempre el banco de quien cobró. Un vacío
> honesto vale más que una cifra bonita.
>
> Hoy somos un prototipo funcional, probado línea por línea, buscando la primera
> asociación que quiera intentarlo en una ruta real. Si eso te parece poco, es porque
> todavía no has visto lo que cuesta un día sin registro.

(139 palabras. Afirmaciones verificables: prototipo funcional ✓ · no movemos dinero ✓ ·
no validamos ✓ · buscando primera asociación ✓. Metáfora de «millones de bolívares de
palabra» — decidir si se cuantifica o se deja literaria; la Constitución pide cuidar la
palabra «trazabilidad», y aquí no se usa: la promesa es de registro, no de rastro.)

---

## Aplicación (2026-12-18)

Ejecutado contra este documento, con las compuertas de la landing en verde (eslint 0 ·
tsc 0 · build OK, 88,49 kB gzip):

- **`honesty`** — punto nuevo «El pago directo también queda escrito» (copy de §2) y precisión
  en «Sin custodia de dinero»: el pago móvil **directo** va a la cuenta del chofer, no de la
  asociación (el riel nuevo retroactivamente exigía la precisión).
- **`faqs`** — entrada nueva «¿Y si el pasajero paga por pago móvil directo al chofer?» y la
  misma precisión en «¿El dinero pasa por Enrutados?».
- **`footer`** — RIF + enlaces a Privacidad y Términos, servidos desde la landing y marcados como
  borrador. **RIF publicado: V-16502533-0.** [Corregido 27-dic: la versión del 18-dic había dejado un
  candidato V-16502533-4.]
- **No se tocó** el copy del hero ni la voz; `data-testid` existentes intactos (Constitución).
- **Pendiente**: el destino definitivo de los documentos legales con la migración (6.40/6.41); el RIF
  quedó resuelto. El guión del clip queda en `docs/GUION-HERO-VIDEO.md`.

---

## Decisiones del responsable (2026-12-17)

1. **Riel de pago directo: APRUEBA** — entra (ubicación propuesta en la sesión de aplicación:
   bloque en `honesty` + entrada en FAQ, con el copy de §2).
2. **RIF + enlaces legales: APRUEBA** — entra al footer (§3).
3. **Hero: la visión real es un CLIP DE VIDEO** — la buseta avanza y frena (frenos de aire),
   se detiene suave y enciende los faros que iluminan el texto. No se consiguió video bueno;
   la vía propuesta es **renderizarlo de los activos 3D propios** (§4 ampliado abajo) con el
   copy de esa fecha. El mock de partículas queda como plan B visual.
4. **Manifiesto: DECIDIDO — opción B (2026-12-17)** — *Honesty ES el manifiesto por
   ahora*: la sección existente ya carga los valores ("no custodiamos, no validamos, vacío
   honesto") y no se agrega superficie nueva. La página de manifiesto **espera la primera
   historia del piloto** — *los hechos son el mejor manifiesto* — y ese día se escribe de
   negaciones y hechos, jamás de promesas datadas. TEAM/BLOG esperan a existir, igual.
