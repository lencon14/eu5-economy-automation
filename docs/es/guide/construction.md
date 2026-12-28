---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-construction"
chapterGroup: "Especificación"
chapterCode: "03"
chapterLead: "Ampliaciones, nuevos edificios, ORR, carreteras, mejoras, urbanización, canales y embarcaderos."
glanceKey: "construction"
---

# Edificios, Construcción y ORR

<FlowChart kind="buildings" />

### De un vistazo: edificios, carreteras, urbanización y canales

| Elemento | Umbral / fórmula exacta | Límite |
| --- | --- | --- |
| **Ampliación de edificios** | Rentable, completo, `≥ 3 m` de registros, amortiz. plena `≥ precio` | `6/mkt`, `1/ubic.`, `50/mes` |
| **Trabajadores y ascenso** | `desempleados + ascensos_en(24 m) ≥ plantilla` | `0` = solo desempleados hoy |
| **Saturación en cola** | `max(0.4, escala / (escala + cola))` (`escala ≥ 3`) | Solo afecta al orden |
| **Edificios nuevos (probados)** | Mismo mercado, mayor control primero (`peso ctrl > 0`) | Hasta `3` otras ubicaciones |
| **Primer edificio en mercado** | Otro mercado con `0` propios, producto escaso, valor `0.5×` | `1/tipo`, `3/mes`, espera `3 m` |
| **Carreteras** | `AM < 75%`, beneficio `≥ 0.5`, coste `1–50/mo (def. 5)`, mejora `≥ 1` | `1/mes`, nunca por estrechos |
| **Pueblo / Ciudad / Megalópolis** | Pob. `30k` / `400k`; oro `700/2,500/8,800d → 1,200/4,400/16,000d` (10 a.) | No Pueblo si otro `< 30k` |
| **Canales / Embarcaderos / Puentes** | Canal: Ciudad `des. ≥ 20`; Embarcadero: Pueblo costero; `control ≥ 30%` | `1/mes`; Puentes en NO |

<FlowChart kind="urban" />

<ZoomShot src="/screenshots/buildings_spanish.jpg" alt="Página de edificios" caption="Página de edificios" />

<ZoomShot src="/screenshots/rgo_spanish.jpg" alt="ORR" caption="ORR" />

::: tip Referencia técnica
Condiciones exactas, fórmulas, umbrales y casos límite: [Comprobaciones, fórmula de orden y obras adicionales](/es/reference/conditions-and-formulas#buildings) · [Diagnóstico y solución](/es/reference/troubleshooting) · [Compatibilidad y API (v6)](/es/reference/api-and-compatibility)
:::

## 3. Ampliar edificios

### Candidatos

tus edificios productores rentables, con trabajadores al completo, por debajo de su nivel máximo, sin obras en curso y con tres meses de registros de beneficios. La marca de ampliación automática del juego no cambia nada aquí, salvo con «Marcado» del párrafo siguiente.

### Solo lo marcado

con «Qué se construye» en «Marcado» (página «Edificios», «Condiciones de obra»; «Todo» al principio), el mod solo inicia los edificios y las ORR que marcas con ampliación automática en el juego, dentro de la reserva, los trabajadores y el presupuesto del mes. No hace falta que den beneficio; no se comprueban la amortización ni los inicios por mercado. Las marcas solo se leen en las revisiones mientras está elegido «Marcado», y se construye a partir de la revisión siguiente. No se construye nada más: ni ampliaciones o edificios nuevos sin marca, ni control, mercados, carreteras, urbanización, mejoras, canales y embarcaderos, edificios públicos o destrucción. Las cuentas de la sección 7, salvo la de la corte, dejan de ahorrar y liberan el saldo. Las ORR marcadas las construye entonces el mod aunque «Ampliación de ORR» esté desactivada, y una ubicación prioritaria rural no espera a ser Pueblo. Métodos de producción, comercio, aranceles, órdenes, cierre y reapertura, los pasos de la Tesorería y los derechos urbanos automáticos siguen como estén configurados. El juego puede avisar de que su propia ampliación automática está desactivada: déjala así. Al volver a «Todo», cada paso vuelve a su propio ajuste y las marcas dejan de contar.

### Valor

*(ganancia esperada al mes)*

los beneficios del edificio. Si los beneficios cayeron en los últimos tres meses, se reduce en esa caída.

<strong>Solo se empieza un nivel si se cumple todo</strong>:

- El juego permite la construcción (nivel máximo, Tesorería y demás comprobaciones del juego). Queda hueco en el nivel máximo de ese tipo en la ubicación, contando las obras en curso.
- «Respetar el límite de edificios» (desactivado por defecto): no se construyen niveles nuevos por encima de los niveles de edificios permitidos de la ubicación, incluidas las obras en curso. No elimina los edificios excedentes existentes; las mejoras que sustituyen niveles y las inversiones que no son edificios siguen como antes.
- Amortización: el valor sumado durante «Amortización máxima (meses)» alcanza el precio. El valor es el beneficio completo, sin descontar por «Valor de los Beneficios fuera de la Tesorería». El plazo configurado es el plazo base; la extensión automática se explica en la sección 7.
- Insumos: al menos un método de producción del edificio tiene todos sus insumos en cantidad suficiente en el mercado, y ninguno de tus edificios activos de ese tipo en el mismo mercado está sin beneficios por falta de insumos. Esto no se comprueba en los edificios iniciados con «Marcado».
- Materiales de construcción: un edificio solo espera si un material escasea en el mercado y no se pudieron leer sus existencias. Si se leen, la obra empieza (la construcción tira de esas existencias).
- Trabajadores: desempleados de la ubicación más quienes asciendan en «Meses previstos para el ascenso» cubren el nuevo nivel.
- Presupuesto: el precio cabe por encima de la reserva y en lo que queda del presupuesto de este mes (sección 7).
- Cantidad: inicios por mercado hasta el valor configurado, 1 obra por ubicación y 50 al mes en total.
- Lugar: la ubicación sigue siendo tuya y no está en el frente de guerra (sección 7).

### Orden

los que pasan se empiezan según su valor por ducado de precio, multiplicado por:

- Parte que llega a la Tesorería: puesto × (proporción que llega a la Tesorería + proporción restante × «Valor de los Beneficios fuera de la Tesorería»). Lo que llega a la Tesorería = beneficios × control × tasa de la ubicación.
- Control: puesto × control, ponderado por «Valor del control».
- Escasez: puesto × (1 + «Valor de aliviar escaseces» × proporción de escasez del bien que produce).
- Empleo: puesto × (1 + «Valor del empleo» × proporción de desempleados que podrían trabajar allí; máximo del mes = completo).
- «Equilibrio de materiales y existencias» (desactivado por defecto): favorece los proyectos rentables que abastecen materiales de construcción bajo presión y baja el puesto de los bienes con exceso de existencias o de los edificios que necesitan insumos escasos y caros. No cambian las comprobaciones de amortización, trabajadores ni presupuesto.
- Ubicación prioritaria (sección 10): puesto × 1,5.
- En guerra, o con «Preparación para la guerra» activada: puesto × 1,5 para los edificios que producen bienes que usan tus unidades y que faltan en el mercado.
- Los proyectos ya en cola en el mismo mercado bajan el puesto de los similares (nunca por debajo del 40%), y los edificios que tomarían trabajadores escasos quedan más abajo. Las comprobaciones no cambian.
- Tipos en «Primero»: antes que los demás. Los tipos en «Excluido» y los edificios excluidos uno a uno no son candidatos.

## 4. Edificios nuevos

### Tipos probados

*(«Edificios nuevos», activado por defecto)*

un edificio rentable, con trabajadores al completo y tres meses de registros en un mercado prueba que su tipo rinde en ese mercado, también cuando no se puede ampliar (en su nivel máximo, o con la ampliación desactivada para su tipo o para ese edificio). El mismo tipo es candidato en hasta tres otras ubicaciones tuyas de ese mercado con trabajadores. Su valor son los beneficios reales por nivel de ese edificio, como mucho lo que el juego espera en la nueva ubicación. Comprobaciones y orden, los de la ampliación. Si «Valor del control» no es 0%, se buscan primero las ubicaciones con más control.

### Primer edificio

*(«Primer edificio en un mercado», activado por defecto)*

un tipo probado en un mercado pasa a ser candidato como primer edificio en otro mercado donde no tienes ningún edificio de ese tipo (los de otros países no importan). Solo si, con el método de producción del edificio probado, su producto escasea en ese mercado y sus insumos son suficientes. 1 ubicación por tipo y hasta 3 al mes. Su valor es la mitad de los beneficios por nivel del edificio probado (como mucho lo que el juego espera en la nueva ubicación); las comprobaciones son las de la ampliación. En ese mercado no se construye otro primer edificio del mismo tipo hasta 3 meses después de terminar este; los demás tipos no esperan.

## 8. Pasos de construcción adicionales (activados por defecto, salvo los edificios de mejora de ORR, los puentes y el permiso de edificios públicos)

- <strong>Ampliación de ORR</strong> (activada; «Qué se amplía» es «Solo insumos» o «Crecimiento y comida»): «Solo insumos» amplía tus ORR que producen un insumo que a tus edificios les falta en el mercado, si están al completo y hay campesinos desempleados. «Crecimiento y comida» considera también las ORR rentables y la escasez de comida. Las ampliaciones válidas compiten con los edificios por el mismo presupuesto del mes, trabajadores y casillas de construcción. La parte que llega a la Tesorería son los ingresos por nivel que muestra el juego; el resto del beneficio cuenta según «Valor de los Beneficios fuera de la Tesorería» en el orden; la amortización se juzga con el beneficio completo. Desactivada, el mod no empieza ninguna ORR y deja los dos ajustes de automatización de ORR del juego como tú los pusiste; el juego amplía entonces las ORR si están activados. Con «Qué se construye» en «Marcado», véase la sección 3.
- <strong>Edificios de mejora de ORR</strong> (desactivado): inversiones dedicadas, como los aserraderos, valoradas por la producción real de la ORR, los trabajadores al completo, el mantenimiento, el suministro y el retraso de la construcción. Mismo presupuesto y orden que los demás edificios; independientes de «Ampliación de ORR».
- <strong>Carreteras · Estándar</strong>: una carretera a la vez; mientras una del mod está en construcción, se elige la siguiente y se ahorra para ella. Candidatas: ubicaciones con acceso mercantil bajo el 75%, al menos 0,5 de beneficios de tus edificios y una ubicación vecina tuya con más acceso mercantil (nunca al otro lado de un estrecho). Se ordenan por cuánto mejora la proximidad de la menos próxima de las dos al unirla con esa vecina (según terreno, tipo de carretera y velocidad de propagación actuales, con aumento mínimo de 1) × base fiscal de la menos próxima ÷ distancia. Solo se construye, y solo se ahorra para, una carretera cuyo precio previsto se recupera dentro de «Inversiones en Control: amortización (años)», contado como en los Alguaciles (sección 5). Una carretera espera mientras a su mercado le falte madera, mampostería o arena; donde no hay acero o escasea, se construye el tipo de carretera inmediatamente inferior en lugar de una vía férrea. Se paga con la cuenta de carreteras (sección 7), y la estimación se corrige con lo pagado de verdad. Sin cuenta, solo con 100 ducados o más por encima de la reserva. <strong>Mejores rutas</strong> Construye todas las carreteras de las rutas que dan la mejor Proximidad desde la capital, los gobernadores y otras fuentes, y el mejor acceso mercantil desde los centros mercantiles, aunque no compensen su coste. <strong>Malla completa</strong> Construye primero las «Mejores rutas» y después una carretera entre todas las demás parejas de ubicaciones vecinas tuyas. Los dos últimos modos no exigen recuperar el coste. El límite es de 1 a 50 tramos al mes, 5 por defecto. Se puede desactivar la sustitución de carreteras antiguas.
- <strong>Mejoras</strong>: una mejora al mes al tipo siguiente, mayor nivel primero, si el precio cabe por encima de la reserva, dentro de la proporción del presupuesto de construcción y de lo que queda del presupuesto del mes, y no escasean los materiales del tipo siguiente. No se valora por beneficios. Los tipos en «Excluido» no se mejoran. Los Edificios defensivos (de Empalizada a Castillo y más allá) solo se mejoran con «Preparación para la guerra» activada: no dan beneficio y cuestan mantenimiento.
- <strong>Edificios públicos</strong> El límite mensual de tipos permitidos y prioritarios es de 0 a 10 inicios (1 por defecto), incluidos los consejos pagados por control. Los prioritarios van antes de los rentables y los demás usan el saldo. Las cuentas de educación, comida, salud y fe pueden construir sin permiso individual incluso con límite 0. Excluir un tipo también lo impide en esas cuentas. Se comparten el tope total, los trabajadores y los fondos, incluido el mantenimiento de obras pendientes. <strong>Construir para la soldadesca</strong> (desactivado por defecto) El cálculo automático usa la base fiscal y el gasto estimado de soldadesca, incluso sin regulares. Usa 1× para la referencia del juego o 0× para el ejército actual. Una cifra fija sustituye esta referencia. Tras dos meses de déficit se comprueban mano de obra, bienes, costes, exclusiones y límites. Tú controlas el reclutamiento.
- <strong>Monasterios</strong>: construye Monasterios ortodoxos y Monasterios miafisitas (cuestan influencia religiosa, no ducados), uno a la vez. Solo cuando hay tanta como el precio más «Influencia religiosa a conservar». Cuentan para «Por mes» de «Edificios públicos».
- <strong>Ascenso a pueblo y ciudad</strong>: sube una ubicación un rango (Asentamiento rural → Pueblo → Ciudad; la capital como ciudad en el centro mercantil → Megalópolis). Como mucho empieza una al mes; puede haber una en obras, otra más por cada 100 ubicaciones tuyas (cuatro como máximo) y una por provincia. Un pueblo pasa a ciudad con 30 mil habitantes, y una ciudad a megalópolis con 400 mil, pero solo cuando ningún pueblo pueda ser ciudad o ninguno haya podido empezar en un año. Orden de los pueblos: el número de niveles de edificio que caben en el lugar (habitantes, desarrollo, acceso mercantil), menos el oro que se pierde al mes (los niveles de ORR que no caben en un pueblo y los edificios solo rurales; 1 ducado cuenta como 1 nivel), más un río y un puerto natural; los lugares a cuya provincia le faltaría comida van después de los demás. Orden de las ciudades: el acceso mercantil, con los lugares por debajo del 65% después de los demás. Una provincia tiene como mucho un pueblo o ciudad por cada cinco ubicaciones (redondeando hacia arriba; el doble si sus ubicaciones tienen de media 40 mil habitantes o más, ninguno si la media es inferior a 10 mil). La comida del mercado debe cubrir la pérdida según la media de los últimos 12 meses, y sus reservas durar 24 meses. Primero van las ubicaciones cuyo mercado tiene el vidrio, la mampostería y la madera; luego los que tienen al menos la mitad y después el resto. Un mercado al que le faltan solo tiene uno a la vez. Un ascenso parado desde hace 6 meses, o que tarda más del doble de lo previsto, ya no cuenta como en obras. Salvo la ubicación prioritaria, siguen siendo rurales: los asentamientos con oro, plata, caballos o hierro; los que tienen un Alguacil; aquellos donde un pueblo tendría sitio para menos de un nivel de edificio; los que perderían al menos tanto como aportan; y aquellos cuya materia prima falta en el mercado, o faltaría con un pueblo (solo bienes que usan las obras, los edificios, los caminos o las unidades; basta una reserva para 12 meses). La página «Urbanización» dice de cada lugar qué espera o por qué se queda. La ubicación cuyo turno se acerca no recibe edificios nuevos hasta entonces (24 meses como máximo). La ubicación prioritaria va antes que todas y puede superar el límite en una. Se paga con las cuentas de pueblos y de ciudades (sección 7); si solo queda un sitio, es para la cuenta que no empezó el último. Empieza con 700 para un pueblo, 2500 para una ciudad y 8800 para una megalópolis, o con 1,1 veces el último coste de ese rango; con menos donde el juego ya permite el rango a un precio menor. Además, la Tesorería sin la reserva ni las demás cuentas debe tener 1200, 4400 o 16 000 (o 1,1 veces el último coste; la cuenta ahorra lo que falta), para que un coste superior a la cuenta no gaste la reserva.
- <strong>Canales y embarcaderos</strong>: uno al mes. Canal con esclusas en ciudad con desarrollo 20 o más junto a un río, un lago o la costa, y embarcadero en pueblo costero; primero lo más cerca de la capital y con mejor acceso mercantil (los embarcaderos también miran la calidad del puerto). Requiere un 30% de control local y un precio dentro de la proporción del presupuesto de construcción. Los puentes están desactivados por defecto; con «Puentes» elegido (página «Edificios», «Canales y embarcaderos»), también se construyen en ubicaciones junto a un río con carretera. Este es el orden básico. Se da prioridad a las obras cuyo aumento de la base fiscal por la mejora de las rutas, con la mano de obra prevista, cubra la construcción y el mantenimiento. Si no se prevén trabajadores, se prefiere otro lugar que pueda contratarlos. Se mantienen tus lugares prioritarios.
