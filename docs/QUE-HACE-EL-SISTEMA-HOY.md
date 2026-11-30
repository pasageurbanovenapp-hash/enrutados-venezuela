# Lo que Enrutados hace hoy

> **Fuente de verdad narrativa — 2026-11-29.**
> Cada afirmación de este documento es algo que el sistema hace **hoy**, con su nivel de
> prueba entre corchetes. Es la fuente que cualquier redacción futura (landing, pitch,
> documento para la asociación) debe citar **sin inventar**. Lo que no existe está en su
> propia sección, dicho sin vergüenza: esa sección es la que más credibilidad da.
>
> Regla de uso: lo marcado `[en producción]` / `[probado…]` puede afirmarse como hecho;
> lo de «en camino» se etiqueta como tal o no se menciona; lo de «NO hace» se conserva
> casi intacto — es el activo de credibilidad más fuerte del proyecto.

## Qué es, en una frase

Enrutados es una capa de registro para el transporte público urbano: cada viaje que pasa
por el sistema —pagado con QR, en efectivo declarado o por pago móvil directo— deja
evidencia que las tres partes pueden consultar y reclamar. No mueve el dinero de nadie:
lo registra.

## Lo que hace hoy, por actor

### El pasajero

- **Paga con un QR desde su teléfono.** Presenta su código al abordar; el chofer lo
  escanea y el viaje se procesa de forma atómica en el servidor — no hay cobro a medias:
  o queda registrado completo, o no ocurrió. [en producción, probado en dispositivo]
- **Cobra sin señal.** El pasajero precarga tokens firmados digitalmente (RSA) cuando
  tiene conexión; el chofer puede escanearlos sin internet y el cobro se sincroniza
  después. El teléfono nunca afirma un cobro que el servidor no confirmó. [probado en
  campo y en banco de integración]
- **Recarga saldo por Pago Móvil a la cuenta de la asociación**, con aprobación del
  administrador. El dinero nunca pasa por la plataforma: va directo a la cuenta de la
  asociación. [en producción]
- **Ve su historial de viajes** y su saldo. [en producción]

### El chofer

- **Cobra con su teléfono, con o sin señal.** Los cobros sin conexión se guardan en una
  cola local cifrada y se envían solos al recuperar señal, con tope de reintentos y sin
  duplicar ni perder un cobro. [probado en campo]
- **Declara el efectivo.** Los pasajeros sin app pagan en efectivo; el chofer lo declara,
  y la entrega a la asociación queda con **doble firma**: quien entrega y quien recibe
  confirman, y las diferencias quedan visibles. [en producción, probado en banco]
- **Recibe su recibo del día y puede reclamarlo.** El sistema calcula lo que corresponde
  a cada viaje; la asociación declara el pago con su referencia (una transferencia sin
  referencia ya no se registra); el chofer confirma o **reclama con motivo**, y el
  reclamo reabre el recibo. [en producción]
- **Escanea credenciales preferenciales** (estudiantes, exonerados), también sin señal,
  con sincronización automática. [probado en campo]
- **Comparte su ubicación** con la asociación de forma medida (GPS solidario): el ritmo
  de envío se ajusta solo para cuidar la batería. [en producción]

### La asociación

- **Cierra el día con una foto inmutable.** El cierre registra viajes, recargas y
  distribución con dos vistas —lo que ocurrió ese día y lo que se acreditó ese día— y una
  verificación de coherencia entre ambas. Si algo se movió **después** del cierre (un
  cobro offline que llegó tarde), el sistema lo detecta y muestra las dos cifras. Reabrir
  un día cerrado exige un motivo, que queda escrito. [en producción, probado en banco]
- **Ve su flota en el mapa en vivo** y la operación del día en un panel. [en producción]
- **Liquida a los choferes con constancia.** El sistema calcula; la asociación paga fuera
  del sistema y lo declara; el chofer confirma o reclama. Hoy la totalidad del viaje
  digital corresponde al chofer (configuración 100%), y la plataforma no cobra nada por
  viaje. [en producción]
- **Administra con doble factor (MFA)**, exigido a nivel de base de datos: sin el segundo
  factor, la sesión de administrador no lee datos ajenos. [en producción, verificado]

### Lo que el sistema hace por todos, sin que se note

- **Los datos personales van cifrados en reposo** (cédula y teléfono), con una sola
  puerta de lectura que decide quién puede ver qué: el pasajero lo suyo, la asociación lo
  de su gente, el chofer nada. Las columnas en claro fueron eliminadas de la base.
  [verificado en producción]
- **Cada asociación ve solo lo suyo.** El aislamiento entre asociaciones se exige en la
  base de datos, no en la pantalla. [probado en banco]
- **«No verificado» nunca se muestra como cero ni como verde.** Cuando una lectura
  falla, el sistema declara el hueco en vez de inventar la cifra. Es una regla de diseño,
  no un eslogan. [en el código, con pruebas]

## Lo que el sistema NO hace hoy

- **No custodia dinero.** Ni recargas, ni pasajes, ni efectivo, ni pago móvil directo
  pasan por cuentas de la plataforma.
- **No reparte.** Calcula cuánto corresponde a cada viaje; la liquidación al chofer la
  hace la asociación, fuera del sistema, y el sistema registra esa declaración.
- **No verifica pagos bancarios.** Una referencia declarada es una declaración, no una
  prueba — y el sistema la etiqueta así: «declarado · pendiente de confirmar».
- **No elimina el efectivo.** Lo saca del vehículo, no de la economía: se declara y se
  firma.
- **Todavía no opera una ruta real.** Está probado en banco de pruebas y en dispositivos
  reales; falta la primera asociación.

## Lo que está decidido y en camino (etiquetado, no vendido)

- **El registro del pago móvil directo al chofer**: el pasajero declara su referencia
  desde su app; el chofer confirma al cerrar la jornada. Diseño aprobado, en construcción.
- **La verificación automática de ese pago**: el teléfono del chofer leería la
  notificación de su propio banco (con su permiso, apagado por defecto) y la referencia
  declarada se cruzaría con ella. El parser ya existe y está probado; la función aún no
  está en la app.

## El estado real, en un párrafo (para usar igual en todas partes)

*Enrutados es un prototipo funcional: el flujo completo —cobro QR, offline, efectivo
declarado, cierre diario, liquidación con reclamo— está implementado y probado con más
de mil cien pruebas automáticas y en dispositivos reales. Buscamos la primera asociación
para el primer piloto: una ruta, unidades reales, datos reales. Lo que la landing muestra
como pantallas es ilustrativo hasta que ese piloto exista.*

## Los números que sí se pueden decir

- **Más de 1.100 pruebas automáticas** (unitarias y de integración contra base de datos
  real), medidas el 2026-11-29.
- **3 aplicaciones** (pasajero, chofer, asociación) + 1 backend + 1 base de datos con
  aislamiento por asociación.
- **0 bolívares** custodiados por la plataforma — por diseño, no por limitación.
