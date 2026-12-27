# Control, Mercados, Lugares y Derechos

<div class="ea-glance"><span class="ea-badge is-on">Alguaciles: SÍ</span><span class="ea-badge is-manual">Gobernadores: solo manual</span><span class="ea-badge is-off">Mercados: NO</span><span class="ea-badge is-on">Derechos urbanos: SÍ</span><span class="ea-badge is-off">Derechos de mercado: NO</span></div>

<FlowChartOps kind="markets" />

### De un vistazo: control, mercados, ubicaciones prioritarias y derechos urbanos

| Elemento | Inicio | Condiciones clave | Límite / espera |
| --- | --- | --- | --- |
| **Alguaciles (control)** | SÍ | `ΔBaseFiscal − Manten.`, manten. `≤ 50%` superávit, amortiz. `≤ 20 a.` | Máx. `1/mes` |
| **Gobernadores locales / navales** | **Manual** | Nunca los construye el mod; los existentes cuentan | Decide el jugador |
| **Mercados nuevos** | NO (3 opc.) | `AM < 50%`, 8 sitios, `≥ 6` ub., amortiz. `0.5×` al ahorrar | `1/año`, `5 a.` sitio, reb. |
| **Traslado de mercados** | NO (3 opc.) | `800 × (1 + infl.)`, nunca capital, quedan `≥ 6` ub. | `5 a.` bloq., `1 a.` global |
| **Desarrollar primero / a desarrollar** | Ninguna | Orden `× 1.5`; rural prioritaria espera a ser Pueblo | `1` puesto/mes c/u |
| **Derechos urbanos** | SÍ (Mkt NO) | Derechos industriales, `IP ≥ 95`, respeta reserva capital | Máx. `1/año` |

::: tip Referencia técnica
Condiciones exactas, fórmulas, umbrales y casos límite: [Control, mercados, traslado y derechos urbanos](/es/reference/conditions-and-formulas#territory) · [Diagnóstico y solución](/es/reference/troubleshooting) · [Compatibilidad y API (v5)](/es/reference/api-and-compatibility)
:::

## 5. Invertir en control

- Construye Alguaciles (suben el control máximo de un asentamiento rural), salvo si están en «Excluido» en «Por tipo». El mod nunca construye Gobernadores locales ni navales, tampoco en una partida donde una versión anterior tenía activado construirlos: dónde van es una decisión sobre todo el país, así que tú decides y los construyes. Los que hayas construido cuentan en los cálculos de control, carreteras y mercados.
- Valor = base fiscal añadida por más control − mantenimiento. La parte que no llega al país cuenta según «Valor de los Beneficios fuera de la Tesorería» en el orden; la amortización se juzga con el valor completo. El mantenimiento también debe caber en la mitad del superávit mensual. Como mucho uno al mes.
- El dinero se mira al final: entre los edificios a los que solo les falta dinero, el de mayor valor por precio pasa a ser el objetivo de la cuenta de control (sección 7) y se ahorra para él. Con cuenta, solo se usa el dinero de esa cuenta; sin cuenta («Infraestructura básica» de «Proporciones aparte del beneficio» en 0), como mucho la mitad de la Tesorería por encima de la reserva.
- Solo donde el precio se recupera dentro de «Inversiones en Control: amortización (años)». El plazo configurado es el plazo base; la extensión automática se explica en la sección 7.

## 6. Nuevos mercados y traslado (desactivados por defecto)

- Candidatos: tus pueblos y ciudades, y ubicaciones con acceso mercantil bajo el 25%. Se excluyen las que tienen un tratado de atractivo mercantil con el dueño del mercado actual (igual que la acción del juego).
- Un mercado nuevo es para tus ubicaciones que ningún mercado atiende bien (acceso mercantil bajo el 50%). Estas zonas se examinan una tras otra, unos meses cada una: hasta ocho lugares posibles, y el acceso mercantil desde cada uno se calcula paso a paso, como en un traslado. Valor de un lugar = lo que esas ubicaciones ganan en base fiscal × control × acceso mercantil, menos todo lo que pierdan tus ubicaciones; lo que ganan las ya bien atendidas no cuenta, y lo elegido en «Desarrollar primero» no interviene. La ganancia debe superar el posible error del cálculo, y al menos seis ubicaciones deben entrar en el mercado.
- Coste estimado = (250 + 5 × ingresos nacionales mensuales) × (1 + inflación) × acceso mercantil (mínimo 10%). Se paga el precio real del juego.
- Se construye en el mejor lugar de la zona, si los ingresos añadidos recuperan el precio en la mitad de «Inversiones en Control: amortización (años)» (en el plazo entero si el oro ya está). Como mucho uno al año, uno a la vez. Se paga con la cuenta de mercados (sección 7). Mientras se ahorra para uno, las demás zonas esperan. Debajo de la explicación de «Mercados nuevos» se ve para cada zona dónde habrá un mercado, o por qué aún no.
- Tras pagar el comienzo de un mercado, el mismo país normalmente espera 5 años antes de volver a construir en esa ubicación. Si el acceso baja del 25% o más a menos del 25%, se puede reconsiderar; otro país no queda afectado.
- No donde partidarios de una rebelión de más del 50% de progreso son el 10% o más de la población, ni en el frente de guerra: con poco control, un mercado sube el impuesto que el país no puede recaudar, y eso acelera la rebelión.
- <strong>Traslado de mercados</strong> (desactivado; interruptor propio): traslada el centro de un mercado al pueblo (o mayor) de ese mercado desde el que el acceso mercantil más aporta a tu país: la suma de base fiscal × control × acceso mercantil de todas tus ubicaciones, con las que el mercado ganaría a sus vecinos o perdería ante ellos. El mod examina tus mercados uno tras otro, de dos a cuatro meses cada uno, y calcula el acceso mercantil paso a paso (terreno, carreteras, ríos, costas, puertos). Lo traslada cuando la ganancia supera lo que puede fallar la estimación, los ingresos añadidos recuperan el precio y los edificios de mercado perdidos en el plazo de «Inversiones en Control: amortización (años)», quedan al menos seis ubicaciones en el mercado y la cuenta de mercados tiene el precio del juego (con «Infraestructura básica» en 0 no hay cuenta: el oro por encima de la reserva debe ser al menos el doble del precio). El mercado de la capital nunca se traslada; uno recién creado o trasladado se queda cinco años, y el lugar que un mercado dejó no recibe otro nuevo durante cinco años. Ninguno de los dos extremos puede estar en el frente ni en una ubicación excluida; durante un año tras crear o trasladar un mercado, no se hace ninguna de las dos cosas. «Por mercado» dice de cada mercado por qué se queda o adónde va; uno excluido allí con «Trasladar» no se traslada (esto se guarda en las ranuras personalizadas, pero no se escribe fuera de la partida guardada). El precio cuenta como gasto de este mes. La cuenta de mercados ahorra mientras esté activado uno de los dos interruptores. Con los dos activados, el próximo mercado nuevo va primero: el precio de un traslado se ahorra en los meses en que no se ahorra para un mercado nuevo. Un mercado nuevo cuyo precio la cuenta no alcanzaría en 36 meses, o que espera oro sin cuenta, no detiene el traslado. Tras un mercado nuevo, le toca a un traslado ya encontrado; y donde un traslado vaya a atender una zona, va antes que un mercado nuevo.
- Cada una de las dos está en «Desactivado» (al principio), «Ver recomendaciones» o «Automático» (lo que esta sección llama activado). Con «Ver recomendaciones», el mod hace el mismo cálculo y muestra el lugar, los ingresos añadidos, el precio y los años hasta recuperarlo; no ahorra ni paga nada, y una simple recomendación no hace esperar a nada más. Cuando lo hayas hecho tú, vuelve a calcular con el nuevo mapa.

## 10. Ubicación prioritaria y ubicaciones a desarrollar

### Ubicación prioritaria

*(«Desarrollar primero» en la página «Ubicaciones»)*

«Elegir en el mapa» escoge una de tus ubicaciones. Esa ubicación va primero al ascender a pueblo y ciudad y en edificios nuevos, y asciende y recibe embarcaderos y canales aunque «Ascenso a pueblo y ciudad» o «Canales y embarcaderos» esté desactivado (puentes, solo si están activados; sección 8). Un asentamiento rural no construye nada más hasta ser pueblo (mientras el juego permita el ascenso y la cuenta de urbanización pueda pagarlo, y no con deudas), y ascender a pueblo va antes que los Alguaciles. «Quitar» elimina la elección. La capital nunca se traslada.

### Ubicaciones a desarrollar

*(«Ubicaciones a desarrollar»)*

«Elegir en el mapa» escoge tantas ubicaciones tuyas como quieras; elegir una de nuevo la quita, y «Quitar todas» vacía la lista. Con «Desarrollo según condiciones», tus ubicaciones que cumplen todas las condiciones fijadas se añaden al inicio de cada mes: Integración, Asentamiento rural o Pueblo / Ciudad, Control por debajo de, Acceso mercantil por debajo de, población por debajo de o al menos, y la misma Provincia, Zona, Región o Mercado que una ubicación elegida (todo desactivado al principio; las tierras tomadas que las cumplen entran solas). El mod nunca las elige por sí mismo. Desde el mes siguiente, los edificios nuevos, los Alguaciles y los edificios públicos guardan cada uno un puesto al mes para estas ubicaciones, que cuentan 1,5 veces más en el orden; un edificio debe seguir amortizándose en el mismo plazo. Las ubicaciones en el frente y las excluidas no inician nada por ahora. Donde rebeldes con más de la mitad de su progreso reúnen una décima parte de la población, se suspenden esta preferencia y las tareas de crecimiento del gabinete, pero la construcción normal puede seguir (la marca se queda). La lista muestra de cada ubicación el Control y el Acceso mercantil, su estado («En obras», «En espera», «Frente», «Rebeldes», «No es tuya»), lo que el mod inició allí este mes y lo que pagó, y hasta dónde llegaron sus candidatos de edificios; debajo, el total del mes. «Ver en el mapa» cambia al modo de mapa «Ubicaciones a desarrollar».

## 11. Derechos urbanos

- <strong>Derechos urbanos</strong> (activado): concede derechos industriales, como mucho uno al año, usando influencia política, dentro de los derechos existentes, las casillas, las leyes y la reserva de la capital. Nunca se revocan derechos existentes. Al desactivarlo se cancelan las concesiones aún no hechas.
- <strong>Derechos de mercado</strong> (desactivado; solo con lo anterior activado): añade derechos de mercado donde el acceso mercantil medido es insuficiente, ordenados aparte de la industria.
- <strong>Derechos urbanos recomendados</strong>: «Recomendar derechos urbanos» da una consulta de solo lectura de los mejores lugares para derechos de industria, mercado, ORR, comida, educación y puerto, y de las mejoras de un derecho existente. No concede nada ni gasta nada; «Abrir derechos urbanos» abre el panel normal del juego, donde rigen la confirmación y el precio del juego.
