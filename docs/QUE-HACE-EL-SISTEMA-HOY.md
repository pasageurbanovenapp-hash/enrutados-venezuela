# Lo que Enrutados hace hoy

> **Fuente de verdad narrativa — 2026-12-08, revisada contra el CHANGELOG.** *(La versión original es del
> 2026-11-29; la del 30-N corrigió afirmaciones que el repo no respaldaba. Esta suma lo que cambió
> después: el pago móvil directo **verificado en producción el 2-D**, la cámara que lee el comprobante y
> la pantalla del día con su cuadre — y marca lo que **se retiró** el 7-D: la lectura de notificaciones
> bancarias y toda la superficie de evidencia automática.)*
>
> Cada afirmación de este documento es algo que el sistema hace **hoy**, con su nivel de prueba entre
> corchetes. **Es la fuente que cualquier redacción futura (landing, pitch, documento para la
> asociación) debe citar sin inventar.** Lo que no existe está en su propia sección, dicho sin
> vergüenza: esa sección es la que más credibilidad da.
>
> Regla de uso: lo marcado `[en producción]` / `[probado…]` puede afirmarse como hecho; lo de «en
> camino» se etiqueta como tal o no se menciona; lo de «NO hace» se conserva casi intacto — es el
> activo de credibilidad más fuerte del proyecto.
>
> **Dónde vive cada cosa** (2026-11-30): la **landing vigente** está publicada en
> <https://pasageurbanovenapp-hash.github.io/enrutados-venezuela/> y su fuente en
> `~/Música/Enrutados-Venezuela/artifacts`. La copia de `docs/public-web/` es **histórica** y **no**
> se edita.

## Qué es, en una frase

Enrutados es una capa de registro para el transporte público urbano: cada viaje que pasa por el
sistema —pagado con QR, en efectivo declarado o por pago móvil directo— deja evidencia que las tres
partes pueden consultar y reclamar. No mueve el dinero de nadie: lo registra.

## Lo que hace hoy, por actor

### El pasajero

- **Paga con un QR desde su teléfono.** Presenta su código al abordar; el chofer lo escanea y el viaje
  se procesa de forma atómica en el servidor — no hay cobro a medias: o queda registrado completo, o
  no ocurrió. [en producción, probado en dispositivo]
- **Cobra sin señal.** El pasajero precarga tokens firmados digitalmente (RSA) cuando tiene conexión;
  el chofer puede escanearlos sin internet y el cobro se sincroniza después. El teléfono nunca afirma
  un cobro que el servidor no confirmó. [probado en campo y en banco de integración]
- **Recarga saldo por Pago Móvil a la cuenta de la asociación**, con aprobación del administrador. El
  dinero nunca pasa por la plataforma: va directo a la cuenta de la asociación. [en producción]
- **Declara el pago móvil directo al chofer** desde su app —banco, monto y referencia— y queda
  etiquetado **«declarado · pendiente de confirmar»** hasta que el chofer lo confirme al cerrar la
  jornada. Si los montos no coinciden, la app muestra los **dos** y no enlaza. [en producción,
  verificado el 2026-12-02 con dos declaraciones reales]
- **Ve su historial de viajes** y su saldo. [en producción]

### El chofer

- **Cobra con su teléfono, con o sin señal.** Los cobros sin conexión se guardan en una cola local
  cifrada y se envían solos al recuperar señal, con tope de reintentos y sin duplicar ni perder un
  cobro. [probado en campo]
- **Declara el efectivo.** Los pasajeros sin app pagan en efectivo; el chofer lo declara, y la entrega
  a la asociación queda con **doble firma**: quien entrega y quien recibe confirman, y las diferencias
  quedan visibles. [en producción, probado en banco]
- **Recibe su recibo del día y puede reclamarlo.** El sistema calcula lo que corresponde a cada viaje;
  la asociación declara el pago con su referencia — **obligatoria en los dos caminos**: en el pago
  directo desde el 6.45, y en la transferencia de la **liquidación** desde **F3** (2026-11-29, en
  producción: sin referencia la base rechaza la transferencia) —; el chofer confirma o **reclama con
  motivo**, y el reclamo con motivo **reabre el
  recibo** [en producción: F1 en el motor y **F4 en la app** — el historial tiene «No estoy de
  acuerdo — insistir», con causa obligatoria].
- **Confirma los pagos móviles que los pasajeros declararon**, al cerrar la jornada, en su bandeja de
  «Mis Finanzas». Si el monto no coincide con el que él registró, la app muestra **los dos** y **no
  enlaza**. [verificado en producción el 2026-12-02]
- **Lee el comprobante de su banco con la cámara.** El OCR corre **en el teléfono** (ML Kit): propone
  monto y referencia, el chofer confirma o corrige, y **la foto se borra en el mismo paso** —el
  comprobante lleva el nombre y la cédula del beneficiario—. [construido y verificado en dispositivo
  el 2026-12-07; el número del spike —% de acierto y latencia— sigue pendiente]
- **Ve su día en una pantalla y guarda el cuadre.** Efectivo, pago móvil y la **X** (lo que su banco
  dice) en un solo lugar. La X es una métrica del piloto, **no un cierre**: se corrige. [en producción,
  verificado el 2026-12-07]
- **Escanea credenciales preferenciales** (estudiantes, exonerados), también sin señal, con
  sincronización automática. [probado en campo]
- **Comparte su ubicación** con la asociación de forma medida (GPS solidario): el ritmo de envío se
  ajusta solo para cuidar la batería. [en producción]

### La asociación

- **Cierra el día con una foto inmutable.** El cierre registra viajes, recargas y distribución con dos
  vistas —lo que ocurrió ese día y lo que se acreditó ese día— y una verificación de coherencia entre
  ambas. Si algo se movió **después** del cierre (un cobro offline que llegó tarde), el sistema lo
  detecta y muestra las dos cifras. Reabrir un día cerrado exige un motivo, que queda escrito. [en
  producción, probado en banco]
- **Ve su flota en el mapa en vivo** y la operación del día en un panel. [en producción]
- **Liquida a los choferes con constancia.** El sistema calcula; la asociación paga fuera del sistema y
  lo declara; el chofer confirma o reclama. Hoy la totalidad del viaje digital corresponde al chofer
  (configuración 100%), y la plataforma no cobra nada por viaje. [en producción]
- **Administra con doble factor (MFA)**, exigido a nivel de base de datos: sin el segundo factor, la
  sesión de administrador no lee datos ajenos. [en producción, verificado]

### Lo que el sistema hace por todos, sin que se note

- **Los datos personales van cifrados en reposo** (cédula y teléfono), con una sola puerta de lectura
  que decide quién puede ver qué: el pasajero lo suyo, la asociación lo de su gente, el chofer nada.
  Las columnas en claro fueron eliminadas de la base. [verificado en producción]
- **Cada asociación ve solo lo suyo.** El aislamiento entre asociaciones se exige en la base de datos,
  no en la pantalla. [probado en banco]
- **«No verificado» nunca se muestra como cero ni como verde.** Cuando una lectura falla, el sistema
  declara el hueco en vez de inventar la cifra. Es una regla de diseño, no un eslogan. [en el código,
  con pruebas]

## Lo que el sistema NO hace hoy

- **No custodia dinero.** Ni recargas, ni pasajes, ni efectivo, ni pago móvil directo pasan por cuentas
  de la plataforma.
- **No reparte.** Calcula cuánto corresponde a cada viaje; la liquidación al chofer la hace la
  asociación, fuera del sistema, y el sistema registra esa declaración.
- **No verifica pagos bancarios.** Una referencia declarada es una declaración, no una prueba — y el
  sistema la etiqueta así: «declarado · pendiente de confirmar».
- **No lee las notificaciones de tu teléfono.** Esa capacidad se **retiró** del APK y de la base el
  **2026-12-07**: se registran declaraciones, no se maneja dinero ajeno.
- **No elimina el efectivo.** Lo saca del vehículo, no de la economía: se declara y se firma.
- **Todavía no opera una ruta real.** Está probado en banco de pruebas y en dispositivos reales; falta
  la primera asociación.

## Lo que está decidido y en camino (etiquetado, no vendido)

- **El número del spike de la cámara es la deuda que manda.** El módulo OCR está construido, compilado
  y probado en dispositivo, pero **falta medirlo**: el % de referencia exacta y la latencia sobre el
  corpus real. La plantilla (5 comprobantes × 3 condiciones) y el script de GO/NO-GO viven en
  `scripts/Maintenance/`. Sin ese número no hay aprobación: hay un módulo que funciona y no se sabe
  cuánto acierta.
- **Los parsers por banco.** Hoy hay uno **genérico y provisional** (monto y referencia por etiqueta,
  más barrido numérico). Leer por banco exige **5+ capturas por banco**. Queda abierta la decisión de
  migrarlo a `@enrutados/core` por banco, o dejar el genérico como puente.
- **La Fase D del plan de cámara**: el formulario de captura **arranca en BDV** y no detecta el banco;
  tiene que proponerlo o preguntarlo.
- **El pago móvil directo: cerrado.** El riel está en producción (6.45), las pantallas de los dos lados
  (S-2) y la **verificación en la calle el 2026-12-02** con dos declaraciones reales confirmadas por el
  chofer. Lo que sigue es operativo: repartir el APK nuevo.
- **La verificación automática de ese pago quedó RETIRADA** (2026-12-07): el lector de notificaciones
  salió del APK y la superficie de evidencia se retiró de la base (I-11 — se registran declaraciones, no
  se maneja dinero). **No está «en camino»: está decidido que no se hace.**
- ~~**F3 · la referencia obligatoria en la transferencia de la LIQUIDACIÓN**~~ ✅ **hecho el
  2026-11-29 y aplicado**: `payment_bank` existe, el `check (transfer ⇒ referencia)` está `NOT VALID`
  a propósito —las dos transferencias históricas no tienen referencia y no se inventa— y el servicio
  devuelve `REFERENCE_REQUIRED` antes de tocar la base. `cash` sigue sin exigirla.

## El estado real, en un párrafo (para usar igual en todas partes)

*Enrutados es un prototipo funcional: el flujo completo —cobro QR, offline, efectivo declarado, cierre
diario, liquidación con reclamo y pago móvil directo— está implementado y probado con **más de 1.300
pruebas automáticas** y en dispositivos reales. Buscamos la primera asociación para el primer piloto: una
ruta, unidades reales, datos reales. Lo que la landing muestra como pantallas es ilustrativo hasta que
ese piloto exista.*

## Los números que sí se pueden decir

- **1.396 pruebas automáticas**, medidas el **2026-12-08**: **1.278 unitarias en 132 suites** (backend
  582/46 · Conductor 278/39 · Pasajero 225/22 · Admin 132/18 · core 61/7) **+ 118 de integración** en 14
  suites, contra PostgreSQL real (estas últimas medidas el 2026-12-07). Los cinco módulos corrieron con
  `scripts/quality/check.sh` (**20/20**); `core` aparte, porque la puerta todavía no incluye sus pruebas.
- **El banco de integración, verde: 118/118** en 14 suites — 2026-12-07.
- **3 aplicaciones** (pasajero, chofer, asociación) + 1 backend + 1 base de datos con aislamiento por
  asociación.
- **0 bolívares** custodiados por la plataforma — por diseño, no por limitación.
- **4 recibos de liquidación** con sus viajes citados y el cuadre validado **por el motor** (F1/F2).
- **0 viajes sin liquidar** desde que el flujo se usa; **13 viajes / 2.870 Bs** marcados `pre_piloto`
  (anteriores al primer recibo: **no eran deuda**, eran la historia sin registro).

## Cómo se aplicó

- **La landing vigente** (publicada, con su fuente en `~/Música/Enrutados-Venezuela/artifacts`) debe
  citar **este** documento. **Pendiente allí**: **el número es «más de 1.100» ✓** (no hay que tocarlo,
  la hoja lo respalda); y la frase de la transferencia **ya no es un pendiente**: la referencia es
  obligatoria **en los dos caminos** —pago directo (6.45) y transferencia de la liquidación (F3,
  aplicada el 2026-11-29)—.
- **El APK** se publica como **Release de GitHub** desde el 29-N (la cuota de artefactos lo estaba
  perdiendo): ya no es «se comparte a mano», aunque tampoco está en tiendas.
- **La landing histórica** (`docs/public-web/`) recibió el **cartel** y **tres correcciones**
  (tokens firmados, datos de pago, «próximamente») + la sección **«Lo que Enrutados NO hace»**. El
  detalle está en [`LANDING-NARRATIVA.md`](LANDING-NARRATIVA.md), que es su **aplicación** a ese HTML.
