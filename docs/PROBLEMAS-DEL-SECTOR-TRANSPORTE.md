# Los problemas del transporte público — catálogo del sector

> **Copia de trabajo en la landing (27-dic-2026).** Origen:
> `Enrutados-Ven-2026/docs/PROBLEMAS-DEL-SECTOR-TRANSPORTE.md`. Esta copia incorpora el caso del
> Pago Móvil directo más caro (A7), la precisión de A6, las incógnitas y el marco legal que falta
> citar. La fuente del repositorio del producto se actualiza aparte.
>
> La sección 6 fija un límite de uso para quien lea este catálogo; no describe una plataforma ni
> evalúa una solución.

**Fecha**: 2026-11-18 · **Naturaleza**: documento de **contexto**. No es de producto, no evalúa
soluciones y **no describe ninguna plataforma**.

**Alcance**: los problemas **del sector tal como existen hoy en la calle**, sin sistema alguno. La
plataforma del proyecto **todavía no ha salido a la calle**: no hay piloto, no hay usuarios, no hay
operación. Por eso este documento **no dice «el sistema cubre» o «no cubre» nada** — sería describir una
respuesta a un problema que aún no se ha desplegado.

**Método**: cada problema dice **qué pasa** y **quién paga el costo**. Lo que viene de un testimonio se
marca como tal: **no es una medición**.

---

## 1 · El caso: diez pagos que se dijeron y no llegaron

**Testimonio de un conductor** (2026-11-18, referido por el propietario del proyecto):

> Un día, alrededor de **10 pasajeros** le dijeron que le habían pagado por **pago móvil directo a su
> cuenta personal**, a través de sus aplicaciones bancarias, al abordar. **El dinero nunca llegó.** El
> conductor **confió en su palabra** y los dejó subir. Desde entonces decidió **no aceptar pago móvil
> directo a su cuenta por parte de ningún usuario**.

### Qué pasó, en concreto

No es un caso de «un banco que falló». Es un caso de **una afirmación que no se puede verificar**:

| Lo que el pasajero dijo | Lo que el conductor podía comprobar |
|---|---|
| «Ya te lo mandé» | **Nada**, sin detener el autobús y entrar a su banca |
| Una **captura de pantalla** | Que la imagen existía. **Que el dinero hubiera llegado, no** |
| «Se me va a reflejar» | **Nada** |

El conductor **no tiene forma de saber, en el momento**, si el dinero existe. Y en el momento es cuando
el pasajero sube o se queda en la acera.

### El mecanismo del daño

```
el pasajero afirma que pagó → el conductor confía → el dinero no llega
                            → el viaje ya ocurrió, y nadie puede probar nada
```

Y el daño **no se reparte**: lo paga entero el conductor, que trabajó y no cobró. El pasajero que mintió
**no enfrenta ninguna consecuencia** — no hay registro del viaje, ni del pago, ni del incumplimiento.

### Por qué es un problema del sector y no «un caso aislado»

Porque la condición que lo hace posible es **estructural**: en el transporte público, **la palabra es el
único comprobante** que existe entre un pasajero y un conductor que no se conocen. Mientras no haya un
registro verificable, el que cobra **siempre** asume el riesgo, y el que miente **nunca** paga el costo.

### La respuesta racional del conductor, y su consecuencia

Rechazar el pago móvil es **la decisión correcta para él**: con la información que tiene, aceptar es
confiar diez veces al día en diez desconocidos. Pero la consecuencia no es neutral:

```
rechaza el pago móvil → solo efectivo → necesita vuelto
                      → el pasajero sin efectivo se queda en la acera
```

**El problema de uno se convierte en la exclusión del otro.** El conductor protege su ingreso; el pasajero
que solo tiene pago móvil **no puede subir**.

---

## 1 bis · El caso del Pago Móvil directo más caro

**Testimonio del propietario** (2026-12-27):

> En un día normal no feriado, algunas unidades cobran la tarifa legal si el pago es en efectivo,
> pero cobran **300 Bs** si el pago es por **Pago Móvil directo**. El propietario lo vivió.

### Qué pasa, en concreto

El mismo viaje tiene dos precios según el medio de pago. El pasajero que solo tiene Pago Móvil
directo no puede elegir la tarifa de efectivo: o paga el monto mayor o se queda en la acera. El monto
mayor no tiene una referencia a la vista ni un criterio público que lo explique.

### Marco legal que invoca el propietario

> «La ley es clara: 0,25 USD (25 centavos) al tipo de cambio del Banco Central de Venezuela. Es
> delito especular.»

Falta incorporar la **cita de la norma**, su alcance y la fuente oficial de la tarifa. Hasta que
exista esa cita, el marco legal se registra como una **afirmación del propietario a verificar**, no
como un hecho probado en este documento.

### Lo que falta para llamarlo sobreprecio

- La tarifa de referencia de ese día y su fuente.
- La fecha exacta, la ruta/unidad y si el pasajero pagó o se bajó.
- Si el monto de 300 Bs se cobra por Pago Móvil directo en otros casos; no es una tasa.

> **El caso prueba que el problema existe; no mide su frecuencia.** Como el testimonio de los diez
> pagos, una jornada de una persona no es una estadística.

---

## 2 · El catálogo

### A · El dinero

| # | Problema | Qué pasa | Quién paga el costo |
|---|---|---|---|
| **A1** | **Pago móvil directo a la cuenta del conductor** | El pasajero afirma que pagó, o muestra una captura; el conductor no puede verificarlo sin detener la unidad. Puede no haber pagado, o el pago puede fallar sin que ninguno lo sepa | **El conductor** (trabaja gratis) y **el pasajero** (queda excluido si el conductor lo rechaza) |
| **A2** | **Efectivo y vuelto** | El conductor debe llevar cambio; el pasajero debe llevarlo exacto. Si no hay cambio, se pierde el viaje o se redondea | **Ambos** |
| **A3** | **Cobro sin comprobante** | No hay prueba de que el viaje se pagó: ni para el conductor ante un reclamo, ni para el pasajero ante un cobro indebido | **El conductor, ante un reclamo** |
| **A4** | **Lo que se debe y no se paga** | Donde existe una obligación de rendir cuentas entre el conductor y la asociación (o un intermediario), el cálculo se hace —o no se hace— y el pago no deja rastro | **El conductor** |
| **A5** | **Opacidad de la tarifa** | El pasajero no sabe si el precio es el correcto; el conductor puede cobrar de más o de menos, según el día, la hora, el criterio o el medio de pago (ver A7) | **Ambos** |
| **A6** | **Cobros sin sistema** | Cada unidad cobra a su manera: efectivo, pago móvil, transferencia, «como se pueda». El pasajero no sabe qué métodos acepta la unidad hasta que aborda; no hay un criterio común ni un registro | **El pasajero**, que nunca sabe qué esperar |
| **A7** | **Tarifa distinta según el medio de pago** | Algunas unidades cobran distinto según el medio: efectivo a la tarifa legal o de referencia y Pago Móvil directo a un monto mayor. El pasajero no tiene una referencia a la vista ni un criterio que lo justifique | **El pasajero**, que paga de más o queda excluido |

### B · La confianza

| # | Problema | Qué pasa | Quién paga el costo |
|---|---|---|---|
| **B1** | **El conductor no puede verificar que le paguen** | En el momento del abordaje no tiene forma de comprobar una transferencia sin detener la unidad | El conductor |
| **B2** | **El pasajero no puede probar que pagó** | Si el conductor dice que no le pagaron, el pasajero no tiene comprobante del viaje | El pasajero |
| **B3** | **La palabra es el único comprobante** | Sin registro, la relación se sostiene en la confianza entre desconocidos: y la confianza **no es verificable ni reclamable** | Ambos |
| **B4** | **El que miente no paga el costo** | Sin registro del viaje ni del pago, el incumplimiento no deja consecuencia | La sociedad: el que cumple subsidia al que no |

### C · La información

| # | Problema | Qué pasa | Quién paga el costo |
|---|---|---|---|
| **C1** | **No se sabe dónde están las unidades** | El pasajero espera a ciegas; la asociación no ve su flota; no hay tiempo estimado | El pasajero (tiempo) y la asociación (control) |
| **C2** | **No hay datos del sector** | Cuántos viajes, a qué hora, en qué línea: nadie lo mide. Sin medir, no se planifica ni se defiende el precio | Todos |
| **C3** | **Sin historial no hay crédito ni seguro** | Un conductor sin registro no puede demostrar ingresos: no accede a financiamiento ni a cobertura | El conductor |

### D · La formalidad

| # | Problema | Qué pasa | Quién paga el costo |
|---|---|---|---|
| **D1** | **Informalidad fiscal** | Sin comprobante ni RIF visible, la actividad no se declara: competencia desigual contra quien sí formaliza | El que formaliza, y el fisco |
| **D2** | **El dinero pasa por manos de una persona** | Una transferencia a una cuenta personal no deja rastro contable: no se puede auditar, ni reclamar, ni devolver | El que paga |

### E · La operación

| # | Problema | Qué pasa | Quién paga el costo |
|---|---|---|---|
| **E1** | **Verificar el pago detiene la unidad** | Cada comprobación es una fila esperando: el conductor elige entre cobrar con certeza o no perder tiempo | El pasajero (tiempo) y el conductor (ingreso) |
| **E2** | **Competencia informal sin costos** | Quien no formaliza compite con ventaja contra quien sí | El que cumple |

---

## 3 · La causa común

Todos los problemas de la lista comparten un mismo suelo:

> **No hay registro de lo que pasa en el viaje.** Ni del pasajero que subió, ni del dinero que se movió, ni
> del pago que se hizo o se dejó de hacer.

Eso convierte cada transacción en un **acto de fe** entre desconocidos, y tiene tres consecuencias:

1. **El que cobra asume todo el riesgo** (A1, A3, B1).
2. **El que miente no enfrenta nada** (B4).
3. **Nadie puede aprender nada del conjunto** (C2): sin datos, no hay mejora posible.

**Matiz (27-dic-2026):** A7 no nace solo de la falta de registro: es una práctica de precio. La falta
de registro la hace difícil de probar y de reclamar; el registro la hace visible, pero no la
elimina. La dimensión legal de esa práctica se documenta aparte (§5).

---

## 4 · Lo que no sabemos

| Incógnita | Cómo se mediría |
|---|---|
| **Cuántas unidades aceptan pago móvil directo hoy** | Encuesta a la asociación; **no está medida** |
| **Cuánto se usa el pago móvil directo** | El propietario del proyecto **observa que es frecuente** —«yo mismo lo aplico para no buscar efectivo»—, pero es una **observación, no una medición**. Se mediría con una encuesta y con los registros del propio caso |
| **Qué proporción de esos pagos falla o se miente** | El testimonio dice 10 en un día; **una jornada de una persona no es una tasa** |
| **Cuántos pasajeros no tienen efectivo** | No hay dato; se mediría con abordajes rechazados |
| **Si el fallo es del banco, del que paga o del que recibe** | Requeriría los comprobantes del caso; **no se tienen** |
| **Cuántas unidades cobran más por Pago Móvil directo y con qué frecuencia** | Encuesta a asociaciones y registro de casos con fecha, ruta, monto y tarifa de referencia; **no está medido** |
| **Cuál es la tarifa legal de referencia y cómo se publica** | Norma, fuente oficial, tipo de cambio del BCV y fecha; **no está citado en este documento** |
| **Si la tarifa configurada en el sistema coincide con la tarifa legal de referencia** | Comparar la tarifa configurada con la fuente oficial; **no está verificado** |

> **El caso de los 10 pagos es un testimonio, no una estadística.** Vale como prueba de que el problema
> **existe** —no de su tamaño. Confundir las dos cosas es cómo se construyen soluciones para un problema
> que nunca se midió.

---

## 5 · Marco legal a citar

**Afirmación del propietario (27-dic-2026):** «La ley es clara: 0,25 USD (25 centavos) al tipo de
cambio del Banco Central de Venezuela. Es delito especular.»

**Estado:** falta la cita de la norma, su alcance y la fuente oficial de la tarifa. El catálogo no
afirma la tipificación como hecho probado hasta incorporar esa fuente. La afirmación es parte del
contexto y debe verificarse antes de usarla en copy público o en una reclamación.

---

## 6 · Límite de uso para el proyecto

Este catálogo documenta el problema; no autoriza a presentar el sobreprecio como una opción válida.
Si el sistema registra un Pago Móvil directo por encima de la tarifa de referencia, debe distinguir
**monto pagado/declarado** de **tarifa de referencia** y no mostrar el primero como la tarifa
oficial. Cobrar de más no se normaliza por quedar registrado. La asociación decide cómo corrige la
diferencia.
