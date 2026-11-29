Reviso la visión de producto y lo que tengo del proyecto antes de opinar.

Voy a leer lo que tengo anotado de la landing, y de paso aplico el arreglo del POCO que quedó pendiente.

La landing tiene una voz honesta muy poco común, pero hay varios puntos donde lo que dice no coincide con tu visión de producto. Los ordené de más a menos grave. Parte del texto pequeño lo leo con dificultad en la captura, así que donde cito algo textualmente, confírmalo.

## Lo que funciona y yo no tocaría

- **"No mostramos cifras que no existen"** y **"Preferimos una conversación honesta a una letra pequeña"**. Son tu mejor diferenciador.
- **"Vista ilustrativa"** sobre el teléfono: transparencia bien puesta.
- **"Eso es trazabilidad documental."** Es la frase más fuerte de la página.
- La sección **"Lo que queda"** refleja fielmente el §5.1 y el recibo del §3.1 de tu documento.
- **"Una experiencia más ordenada"** (recargar, presentar, validar) coincide con el flujo real: el chofer escanea, el pago va a la asociación.

## Lo que hay que corregir

1. **"Conductor / Colector" en la sección del ecosistema.** Tu visión v2.0 dice que el colector no tiene rol ni app, y que esa interpretación fue justamente el error de la v1.1. El subtítulo "Valida, no administra caja" viene del mismo error. Quien valida es el chofer.
2. **Promesas por encima del estado real.** Según el §7 y el §9:
   - "Cierre de caja automático a las 7:00 PM, sin planillas": el documento dice que el cierre automático por conductor no está implementado. Verifícalo.
   - "La liquidación se calcula sola. Sin conciliaciones manuales": el reparto 85/10/5 sí se aplica en cada viaje, pero hay conciliación del admin y no hay liquidación automática al chofer. Dilo así: "El reparto se aplica en cada viaje, no al cierre".
   - "Validación real: probamos con operadores y rutas del mundo real": contradice tu §9 ("falta prueba con carga real").
3. **Tres nombres para tu etapa.** El texto dice "etapa piloto" en una sección, "etapa de prototipo" en las preguntas y "cuando el primer piloto arranque" en la cabina. Elige una sola frase, por ejemplo: *"Prototipo funcional con un primer cierre de dinero real; buscamos la primera asociación para un piloto"*.
4. **El dolor del pasajero no es el que resuelve el producto.** Las preguntas "¿Cuánto falta? ¿Ya pasó? ¿Viene o no viene?" hablan de saber cuándo llega el bus, y Enrutados no hace eso. El dolor real de tu documento (el recargo invisible del 10-20% por conseguir efectivo, la caja opaca, la caja robable) no aparece en la landing. Es el gancho más concreto y venezolano que tienes. Tu documento advierte que no es material de marca, así que úsalo como fuente de hechos, no de tono.
5. **El problema se cuenta en abstracto, y el cliente que paga es la asociación.** "Trazabilidad" es una palabra de evaluador. Tu §6 dice que el argumento de venta es control de ingresos, caja que no se roba y reparto automático.

## Estructura y evidencia

- **Los tres actores se repiten cuatro veces** (el hero, "El desafío", "La ruta mejora" y "El ecosistema"). Yo fundiría las dos últimas. Las frases "Viajar con claridad / Validar sin frenar / Leer la operación" son más fuertes que los subtítulos del selector de apps, así que úsalas allí.
- **Las cifras vacías de la cabina ("—") transmiten "producto sin terminar"**, y ya decidiste no mostrar cifras inventadas. Pero ahora existe una real: el primer cierre del 24/10 (4 viajes, Bs 800, reparto 680/80/40 exacto, 0 brechas) y la entrega de efectivo con motivo exigido. Mostrarlo con contexto honesto, como "lo que probamos y no como tracción", pesa más que una cabina vacía. Es tu decisión; con 4 viajes puede leerse pequeño.
- **La oferta de piloto está sin concretar.** Tu §8 tiene una muy buena: dos semanas, dos unidades, una sola métrica, y si no les ahorra tiempo o no les quita una discusión, se apaga sin costo. Ponla en las preguntas y en el CTA. Ojo: tu §10 menciona otro piloto distinto (1 ruta, 5 choferes, 30 días); decide cuál es antes de publicar.
- Detalles menores: unifica "chofer" y "conductor" (hoy conviven), el correo `urbanpassage.mvp2025@gmail.com` se verá informal ante asociaciones y ante Polar a futuro, y el CTA morado rompe la paleta azul/cian sin que se entienda la razón.

## Dónde encaja la animación

- **Colócala después de "El desafío"**, reemplazando la foto aérea nocturna que hoy no lleva texto. Ahí el relato pasa del problema a la solución. Con las transiciones ahora automáticas, acórtala a unos 300vh: tras ella hay ocho secciones más.
- **Dale significado.** Una idea: la desintegración es el viaje que no deja huella, y la ciudad que se forma es la ruta ya registrada. El título que alcanzo a leer, "La ciudad no toca el suelo", conecta con tu hero ("sin cambiar la realidad de la ruta"): *una capa digital que no cambia la operación, la registra*.
- **Alinea la voz.** Hoy usa "BUS DIGITAL → CIUDAD" en mayúsculas gigantes y "01 · LLEGADA", y la landing usa titulares en frase. Describe el efecto ("el bus llega por la izquierda…") en vez de contar lo que significa.

## El POCO: encontré la causa

Es un error mío. Cuando el teléfono reporta `prefers-reduced-motion` (en Android se activa con "quitar animaciones" o el ahorro de batería), mi código saltaba los dos relojes directo al final. Los dos síntomas que describes coinciden exactamente con esas dos líneas, y dejé de aplicar esa regla en `parche10`. Además el panel muestra ahora **"mov.reducido sí/no"**: confírmalo en el POCO. No lo probé en navegador, así que si el panel dice "no", hay otra causa y me pasas la captura. Más adelante conviene un botón visible de "reducir movimiento", en vez de adivinarlo desde el sistema.

Armo el documento con los textos concretos, listo para que lo guardes y se lo pases a tu asistente.

Te dejé todo en `propuesta-textos-landing.md`, listo para guardar y pasarle a tu asistente. Cubre cada sección con el texto actual, el problema, la propuesta y lo que hay que verificar, más reglas de vocabulario al inicio y una lista de verificación al final.

Lo escribí con las capturas, así que donde el texto era pequeño puede haber fallos de lectura. Cada "actual" hay que confirmarlo contra tu código antes de reemplazar.

Hay cuatro decisiones que solo tú puedes tomar, y de ellas depende que el resto quede coherente:

1. **¿Qué piloto ofreces?** Tu visión define dos distintos: dos semanas con dos unidades (§8) o una ruta con cinco choferes durante 30 días (§10). La landing debe decir uno solo.
2. **¿Publicas el primer cierre real del 24/10?** Vale como prueba de que las cuentas cuadran, pero con 4 viajes puede leerse pequeño ante una asociación. La propuesta funciona con o sin él.
3. **¿El cierre del día es automático?** El texto de la cabina lo afirma y tu visión dice que no está implementado. Decide cuál de las dos es la verdad actual.
4. **¿Fundes las secciones "La ruta mejora" y "Un solo sistema"?** Es lo que más acorta la página y elimina la mención al colector de un solo golpe.

Si te sirve, cuando elijas te armo la versión final de las secciones que cambien. Y si el asistente aplica los textos directamente en el código, dile que no toque la animación hasta que decidas dónde va.
