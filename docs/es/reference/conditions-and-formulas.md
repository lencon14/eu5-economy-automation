---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-cond"
chapterGroup: "Referencia técnica"
chapterCode: "R1"
chapterLead: "Condiciones exactas, fórmulas, umbrales y casos límite"
refBadges: [{"cls": "is-cadence", "text": "Especificación verificada en código"}, {"cls": "is-on", "text": "Europa Universalis V 1.4"}, {"cls": "is-cadence", "text": "Cubre las secciones 1–16"}]
---

# Condiciones exactas, umbrales y fórmulas


Esta referencia reúne las comprobaciones exactas, fórmulas, valores por defecto, tiempos de espera y excepciones de **Automatización de la economía** para que puedas prever —o comprobar— cada decisión del mod.

::: tip Nota sobre los valores de las reglas del juego
Valores como el mantenimiento de capacidad comercial, la inflación por acuñación, los factores de distancia del acceso mercantil y el escalado de costes de las ORR se leen dinámicamente de los `defines` activos del juego. Las cifras de abajo reflejan EU5 1.4 sin modificar; si otro mod cambia esas reglas, Automatización de la economía se adapta solo.
:::

## 1. Frecuencia, disparadores y relevo de automatizaciones {#cadence}

<FlowChart kind="loop" />

### Calendario de revisiones

| Ciclo | Frecuencia | Qué evalúa | Condición principal |
| --- | --- | --- | --- |
| **Revisión mensual completa** | Día 1 de cada mes | Todos los pasos activos (MP, edificios, ORR, control, mercados, carreteras, mejoras, urbanización, canales y embarcaderos, edificios públicos, aranceles, órdenes comerciales, comercio de mercados, cierre/subvenciones/destrucción, finanzas, crédito, derechos urbanos, gabinete, armada) | El engranaje `Construir y mejorar automáticamente` está **activado** |
| **Revisión de construcción (extra)** | Diaria (`bp_api_cadence_mode = 1`, def.) / Al terminar la obra (`2`) / Solo mensual (`0`) | Solo edificios rentables comunes (nunca ORR ni largo plazo) | **Días 2–20 (tras el 1)**; `tesoro ≥ reserva + coste_típico` Y `presupuesto_restante ≥ coste_típico`. También al cancelar obra. Aplica el mes siguiente |
| **Métodos de producción** | Semanal (cada 7 días) + al activarse | Edificios propios activos, ranura por ranura | Funciona incluso con deuda o en guerra |
| **Mantenimiento al iniciar guerra** | Inmediato (día en que empieza o entras) | El mod solo ajusta el mantenimiento militar si activas «Finanzas en conjunto» y «Mantenimiento militar». El mantenimiento militar pasa al porcentaje de **Guerra** | Tasas fiscales, acuñación y coste de la corte siguen siendo mensuales |

### Automatizaciones del juego que sustituye

En cada revisión mensual (y en el acto al cambiar un ajuste), el mod desactiva la automatización equivalente del juego mientras lleva ese paso:

| Ajuste del mod (activado) | Automatización del juego desactivada |
| --- | --- |
| Interruptor principal (`Construir y mejorar automáticamente`) | `Edificios`, `Ampliar edificios automáticamente` |
| `Ampliación de ORR` O `Qué se construye = Marcado` | `ORR`, `Ampliar ORR automáticamente` |
| `Métodos de producción` | `Métodos de producción` |
| `Cierre y reapertura` | `Abrir y cerrar edificios`, `Subvencionar edificios` |
| `Finanzas en conjunto` | `Balance`, acuñación automatizada, tasa fiscal automática por estamento |
| `Gestión del crédito` | `Gestión del crédito` |
| `Aranceles de exportación` | `Aranceles` |
| `Gabinete` (`Trabajo del gabinete` / `Cubrir puestos vacíos`) | `Gabinete` (y `Miembros del gabinete` al cubrir puestos) |
| `Construcción naval` (en Presencia marítima) | `Construcción de armadas` |
| `Almirantes` (Presencia marítima) | `Reemplazar almirantes` y entrenamiento automático (todas las flotas) |

### Modo `Qué se construye = Marcado`

Cambiar **Condiciones de obra → Qué se construye** a `Marcado` (`bp_api_marked_only`) pone al mod en modo estricto dirigido por el jugador:

| Aspecto | Comportamiento en modo `Marcado` |
| --- | --- |
| **Qué SÍ se construye** | Solo edificios y ORR marcados con **Ampliación automática** en la interfaz del juego. Las marcas se leen durante la revisión y se construye en la siguiente |
| **Comprobaciones omitidas** | Se **ignoran** rentabilidad, amortización, escasez de insumos y topes por mercado |
| **Comprobaciones mantenidas** | `Reserva`, trabajadores (+ ventana de ascenso), presupuesto mensual y permisos de construcción del motor |
| **Qué se DETIENE** | Ampliaciones o edificios nuevos sin marca, primeros edificios en un mercado, control (Alguaciles), mercados, carreteras, urbanización, mejoras, canales y embarcaderos, edificios públicos y destrucción |
| **Cuentas por objetivo** | Dejan de ahorrar; los saldos reservados vuelven a la Tesorería ordinaria |
| **Interacción con ORR** | El mod construye las ORR marcadas aunque `Ampliación de ORR` esté desactivada; `ORR` y `Ampliar ORR automáticamente` del juego siguen desactivadas |
| **Desarrollar primero** | Una ubicación prioritaria rural **no** espera a ascender a Pueblo |
| **Sistemas sin cambios** | Métodos de producción, comercio, aranceles, órdenes, cierre y reapertura, finanzas y derechos urbanos automáticos siguen según estén configurados |

### Reglas de reversibilidad

- Desactivar un paso o el interruptor principal restaura **solo** las automatizaciones del juego que el propio mod desactivó.
- **Aranceles de exportación desactivados**: restaura los valores previos al mod (cualquier valor que no fuera `0` ni el máximo vuelve a `0`).
- **Cierre y reapertura desactivados**: retira las subvenciones del mod al instante y reabre los edificios cerrados por el mod (reintenta cada mes si el juego lo bloquea).
- **Comercio de mercados desactivado**: devuelve los mercados gestionados a la automatización del juego conservando los intercambios activos; los mercados que desactivaste tú siguen desactivados.
- **Tesorería y deuda**: con el interruptor principal desactivado, el mod no inicia nada y solo termina de devolver lo que tomó.

---

## 2. Métodos de producción {#production-methods}

<FlowChart kind="pm" />

Se evalúan cada semana en todos tus edificios activos (incluidos los situados en territorio extranjero, que solo pueden excluirse por tipo). Los métodos bloqueados por el juego **no** se omiten; excluye tipos en **Por tipo → Métodos** o ubicaciones en **Ubicaciones excluidas**.

### Fórmula del umbral de cambio

Un edificio con varias ranuras de método se evalúa ranura por ranura de forma independiente. Una ranura cambia a `mejor_método` si y solo si:

```text
mejor_beneficio > beneficio_actual + max(0.02, 0.10 × max(|mejor_beneficio|, |beneficio_actual|))
```

Los edificios con beneficio `0` también se comprueban y cambian cuando existe un método rentable.

### Filtro de escasez de insumos

Un insumo se considera **escaso** cuando se cumplen ambas condiciones en ese mercado:

- Escasez de mercado **`> 5%`**
- Existencias del mercado **`< 12 meses`** de demanda (`bp_api_stock_months = 12`)

| Caso | Regla |
| --- | --- |
| **Edificio normal** | Se excluyen los métodos que usan un insumo escaso que el método actual **no** utiliza ya |
| **Excepción de edificio parado** | Un edificio detenido por falta de insumos y sin mejor método disponible puede cambiar a uno cuyo insumo escasee pero **no esté agotado** |
| **Sin tabla de escaseces aún** | Justo tras cargar una partida, los cambios esperan a que se cree la tabla mensual de escaseces |

### Freno progresivo (memoria de 6 tablas)

Para evitar que decenas de edificios cambien a la vez hacia el mismo insumo escaso:

- Cualquier insumo que escaseara en **cualquiera de las últimas 6 tablas mensuales** se frena por `(mercado, bien)`.
- Entre las dos primeras tablas solo cambia como máximo **1 edificio** hacia ese insumo.
- En las tablas siguientes, el número de cambios se limita a lo que cubre el **suministro sobrante**.

---

## 3. Ampliación de edificios, edificios nuevos y fórmula de orden {#buildings}

<FlowChart kind="buildings" />

### Elegibilidad y comprobaciones de seguridad

**Candidato base**: edificio productor propio, rentable, con plantilla al completo, por debajo del nivel máximo, sin obras en curso y con **al menos 3 meses** de registros de beneficios.

**Valor mensual esperado**: beneficio actual por nivel menos la caída de beneficio observada en los últimos 3 meses. (Con la extensión de amortización a largo plazo activa, la caída se corta tras **8 trimestres**.)

Deben cumplirse todas las comprobaciones siguientes para iniciar 1 nivel:

| Comprobación | Condición exacta |
| --- | --- |
| **Permiso del motor** | El juego permite construir; la ubicación tiene hueco hasta el nivel máximo contando obras en curso |
| **Límite de edificios** *(opcional, desactivado por defecto)* | Niveles totales de edificios incluidas obras en curso `≤ niveles permitidos`. Nunca se destruye el exceso ya existente; las mejoras que sustituyen niveles, mercados, carreteras y ORR no se ven afectados |
| **Amortización** | Valor acumulado durante `meses_base_amortización + meses_extensión` **`≥ precio`**. Usa siempre el **beneficio completo** (sin descontar por `Valor de los Beneficios fuera de la Tesorería`) |
| **Insumos** *(omitido en `Marcado`)* | Al menos un método tiene todos sus insumos en cantidad suficiente en el mercado, Y ninguno de tus edificios activos de ese tipo en ese mercado tiene beneficio cero o negativo por falta de insumos |
| **Materiales de construcción** | Espera **solo** cuando un material escasea en el mercado **y** no se pueden leer sus existencias. Si se leen, la obra empieza (tirando de esas existencias) |
| **Trabajadores** | `desempleados + ascensos_en(meses_previstos_para_el_ascenso)` **`≥ plantilla_nuevo_nivel`** (por defecto: `24` meses; `0` solo cuenta desempleados actuales) |
| **Presupuesto** | `precio ≤ tesorería - reserva` Y `precio ≤ presupuesto_mensual_restante` |
| **Límites de inicio** | `≤ inicios_por_mercado` (por defecto `6`, rango `1–20`), **1 por ubicación**, **50 en total / mes** |
| **Seguridad del lugar** | Sigue siendo tuyo y **no está en el frente de guerra** (sección 5) |

### Fórmula de multiplicadores de orden

Todos los candidatos que pasan las comprobaciones se inician en orden descendente de:

```text
Orden = (Valor / Precio)
      × FactorTesorería
      × FactorControl
      × (1 + BonoEscasez + BonoEmpleo)
      × DesarrollarPrimero
      × BienesGuerra
      × SaturaciónCola
      × TrabajoEscaso
      × EquilibrioMateriales
```

| Factor | Definición exacta y valor por defecto |
| --- | --- |
| **FactorTesorería** | `parte_tesorería + (1 - parte_tesorería) × peso_no_tesorería`, donde `parte_tesorería = (beneficio × control × tasa_ubicación) / beneficio`. Por defecto `peso_no_tesorería = 100%` (Crecimiento), `70%` (Equilibrado), `30%` (Prudente) |
| **FactorControl** | Ponderado por `Valor del control` (por defecto `70%`): en `100%` multiplica por `control`; en `0%` ignora el control |
| **BonoEscasez + BonoEmpleo** | `1 + peso_escasez × proporción_escasez_producto + peso_empleo × (desempleados_aptos / máximo_apto_del_mes)` (por defecto `0%` cada uno; aditivos) |
| **Desarrollar primero / a desarrollar** | `× 1.5` |
| **BienesGuerra** | `× 1.5` en guerra **o** con `Preparación para la guerra` activa, para edificios que producen bienes usados por tus unidades que escasean en el mercado |
| **SaturaciónCola** | Curva suave en el mismo mercado (`bp_diversity_effects.txt`, solo orden): `escala = max(3, floor(ubicaciones_mercado × 0.02) + 1)`; `factor = max(0.4, escala / (escala + niveles_en_cola))`. El primer proyecto sin cola mantiene `1.0` |
| **TrabajoEscaso** | Baja el puesto si consume trabajadores escasos (solo orden; no cambia las comprobaciones) |
| **EquilibrioMateriales** *(desactivado por defecto)* | Favorece proyectos rentables que abastecen materiales de construcción bajo presión; penaliza bienes con exceso de existencias o insumos escasos y caros (solo orden) |
| **Ajustes manuales** | Los tipos en **Primero** van siempre antes que los candidatos ordinarios. Los tipos, edificios y ubicaciones en **Excluido** se eliminan antes de ordenar |

### Edificios nuevos y primer edificio en un mercado

| Tipo | Inicio | Regla de candidato | Fórmula de valor | Límite / espera |
| --- | --- | --- | --- | --- |
| **Tipos probados (Edificios nuevos)** | SÍ | Cualquier edificio rentable, al completo y con 3 m de registros en un mercado (incluso al nivel máx. o con ampliación desactivada) habilita otras ubicaciones propias en el **mismo mercado** (mayor control primero si peso de control `> 0`) | `min(beneficio_probado_por_nivel, beneficio_esperado_motor)` | Hasta **3 otras ubicaciones** por tipo y mercado |
| **Primer edificio en un mercado** | SÍ | Un tipo probado pasa a ser candidato en **otro mercado** donde posees **0** de ese tipo (no importan los extranjeros), solo si su producto escasea y los insumos bastan con el MP probado | `0.5 × min(beneficio_probado_por_nivel, beneficio_esperado_motor)` | **1 lugar/tipo**, **3/mes** en total; **3 meses de espera** tras terminar por `(mercado, tipo)` |

---

## 4. ORR, carreteras, mejoras, urbanización, canales y cuentas públicas {#extra-construction}

<FlowChart kind="urban" />

### Ampliación de ORR y edificios de mejora

- **Ampliación de ORR** (activada por defecto, modo `Solo insumos`; opcional `Crecimiento y comida`):
  - `Solo insumos`: amplía ORR propias que producen un insumo que falta a tus edificios en el mercado, al completo y con campesinos desempleados.
  - `Crecimiento y comida`: añade ORR rentables y escasez de comida.
  - Compite por el **mismo presupuesto mensual, trabajadores y límites de inicio** que los edificios. El coste real se estima con los `defines` activos (`GOODS_RGO_BASE_COST`, `GOODS_RGO_PRICE_SCALE`) más un margen de seguridad.
- **Edificios de mejora de ORR** (desactivado por defecto): inversiones dedicadas (como aserraderos) evaluadas aparte de `Ampliación de ORR` según producción real de la ORR, plantilla completa, mantenimiento, suministro y retraso de obra.

### Carreteras (activadas por defecto)

Tres modos (`bp_api_road_mode`) y sustitución opcional de carreteras antiguas (`bp_api_road_upgrade`, activada):

- **Estándar (`1`, defecto)**: una carretera a la vez; mientras una del mod se construye, se elige la siguiente y se ahorra para ella.
  - Requisitos: `market_access < 75%`, beneficio propio `≥ 0.5` y vecino terrestre (sin estrecho) con mayor acceso.
  - Lee terreno, tipo y velocidades de propagación directamente de las reglas activas (`bp_road_edge_cost`).
  - Ganancia y orden: mejora **`≥ 1`**, ordenada por `gain × lower_tax_base / distance`.
  - Retorno y materiales: dentro de `Inversión en control (años)` (con extensión). Espera si faltan madera/piedra/arena (`bp_api_road_goods_months = 0`). Sin acero rebaja el ferrocarril.
  - Financiación: cuenta **Carreteras** (con `0`, exige `≥ 100` ducados sobre la reserva).
- **Mejores rutas (`2`)**: tiende todas las carreteras de las mejores rutas de Proximidad y Acceso mercantil, sin mirar retorno.
- **Malla completa (`3`)**: primero Mejores rutas, luego todo par vecino restante, sin mirar retorno.
- **Límite mensual** (`bp_api_road_max`): para Mejores rutas / Malla completa (def. **`5`**, rango **`1–50`**).

### Mejoras (activadas por defecto, máx. 1/mes)

Nivel más alto primero; **no se valoran por beneficio**. Solo se inician si el coste cabe sobre la reserva, dentro de la proporción del presupuesto de construcción y del presupuesto mensual restante, y no escasean los materiales del tipo siguiente. Los **edificios defensivos** (Empalizada → Castillo y siguientes) solo se mejoran con `Preparación para la guerra` activada.

### Urbanización — Pueblo / Ciudad / Megalópolis (activada)

Inicia máx. **1 ubicación / mes**; límite simultáneo **`1 + floor(ubicaciones / 100)`** (máx. **`4`**, **`1`/provincia**). Obras paradas (**6 meses** o **2×** duración) dejan de contar. El próximo sitio pausa edificios nuevos hasta **`24 meses`**.

| Paso | Población | Notas |
| --- | --- | --- |
| Rural → **Pueblo** | **`5,000`** *(`5,000–50,000`; `Desarrollar primero` exento)* | Pueblos+Ciudades `< ceil(ubicaciones / 5)` (doble si media `≥ 40k`; `0` si `< 10k`) |
| Pueblo → **Ciudad** | **`30,000`** *(dinámico si otro mod lo baja)* | Por acceso mercantil (`< 65%` al final) |
| Ciudad → **Megalópolis** | **`400,000`** | Solo capital como Ciudad en Centro de Mercado; espera si ningún Pueblo puede ascender o **1 año** |

- **Orden de Pueblos**: huecos de nivel (población, desarrollo, acceso) menos ducados/mes perdidos (`1` ducado = `1` nivel, peso ORR `1`) + río (`0.5`) + Puerto natural (`1`); déficit alimentario después. Defectos: `min_control = 0%`, `Cerca del límite` (`≥ 60%`) = `Como el resto`, `Proteger materias primas escasas` = ON.
- **Exclusiones** *(`Desarrollar primero` exento)*: `oro, plata, caballos, hierro`; alguacil; `< 1` nivel libre; pérdida neta; materia prima escasa (reserva `< 12m`).
- **Comida y materiales**: media de **12 meses** cubre pérdidas y reserva **`24 meses`**. Mercados con vidrio, piedra y madera primero (1 a la vez si faltan).
- **Cuentas separadas Pueblo y Ciudad** (`tesoro_libre + cuenta`):

| Rango | Ahorro en cuenta | Umbral total |
| --- | --- | --- |
| Pueblo | `max(700, 1.1 × last_cost)` *(menos si el juego deja)* | `max(1,200, 1.1 × last_cost)` |
| Ciudad | `max(2,500, 1.1 × last_cost)` | `max(4,400, 1.1 × last_cost)` |
| Megalópolis | `max(8,800, 1.1 × last_cost)` | `max(16,000, 1.1 × last_cost)` |

### Canales, embarcaderos y puentes (Canales/Embarcaderos SÍ, Puentes NO; 1/mes)

- **Canal con esclusas**: Ciudad con `desarrollo ≥ 20` junto a un río, lago o costa.
- **Embarcadero**: Pueblo costero (ordenado por distancia a la capital, acceso mercantil y calidad del puerto).
- **Puentes** (desactivados): en ríos con carretera cuando se activan.
- **Prioridad y personal**: priorizados si personal esperado y rutas cortas cubren obra y mantenimiento. Si el primero carece de trabajadores, otro con personal pasa delante.

### Cuentas de edificios públicos y edificios públicos manuales

Fórmulas exactas de puntuación por ubicación (`bp_np_stage_order`):

| Cuenta (cuota por defecto) | Fórmula objetivo |
| --- | --- |
| **Educación** (`5%`; Equilibrado `10%`) | `población × clamp((100 - alfabetización) / 100, 0.1, 1.0) × tamaño_efecto` |
| **Producción de comida** (`5%`) | `población × (1 + clamp((|consumo| - producción) / max(|consumo|, 0.001), 0, 1)) × tamaño_efecto` |
| **Almacenamiento de comida** (`5%`) | `población × (1.5 si porcentaje_comida_provincia ≥ 80% else 1.0)` |
| **Salud** (`5%`) | `población × tamaño_efecto × (2.0 si hay_enfermedad else 1.0)` |
| **Fe** (`5%`) | `población × peso_no_estatal × tamaño_efecto` con pesos `0.875` (`<25%` estatal), `0.625` (`<50%`), `0.375` (`<75%`), `0.17` (`<90%`), `0.05` (`<99%`), `0.01` (`≥99%`). Exige `has_any_convertable_pops` |

- Las obras pagadas por cuentas **no** descuentan de `Edificios públicos: Por mes` (por defecto `1`, rango `0–10`) y siguen aunque `Por mes = 0`.
- Poner un tipo en `Excluido` bloquea tanto las obras manuales como las de las cuentas.
- **Monasterios** (ortodoxos / miafisitas): se pagan con influencia religiosa manteniendo `≥ influencia_a_conservar`, 1 a la vez, y cuentan para `Por mes`.
- **Construir para soldadesca** (`bp_rf_army`, desactivado): el modo auto usa base fiscal y coste estimado incluso con `0` regulares. **Factor** (`bp_rf_factor`, `0–3×`, def. `1×`; `0×` = ejército actual). Un **objetivo de tropas** (`bp_rf_target`, `0–5,000,000`) sustituye la referencia auto. Se considera tras **2 meses** de escasez; el reclutamiento sigue manual.
---

## 5. Tesorería, presupuesto mensual, cuentas por objetivo, deuda y guerra {#finances}

<FlowChart kind="budget" />

<FlowChartOps kind="debt-war" />

### Reserva (`gold_to_keep`) y presupuesto mensual

```text
reserva = max(
  minimo_reserva [por defecto 50],
  ingresos_mensuales × meses_reserva [por defecto 1],
  50 + déficit_mes_anterior (si el mes anterior fue negativo)
)

presupuesto_mensual = entrada_nueva_tesorería (sin extras > 2× lo habitual)
                    + 0.10 × saldo_libre_anterior (sobre reserva y cuentas)
                    - aportes_infraestructura_básica
```

El presupuesto mensual no gastado pasa al mes siguiente hasta **1 coste típico de construcción**.

### Cuentas por objetivo

Cada fin ahorra en su propia cuenta sin préstamos cruzados. Las partes no usadas siguen en el presupuesto ordinario. Vuelven al tesoro al apagar la etapa o tras **`24 meses`** sin objetivo. Se pausa en déficit, caída continua, quiebra, deuda alta o guerra bajo la reserva (mitad si superávit `< 5%`).

| Cuenta | Crecimiento / Equilibrado / Prudente (`0–50%`) | Tope | Notas |
| --- | --- | --- | --- |
| **Carreteras** | `6%` / `5%` / `3%` | `1.05 ×` siguiente | Cuenta independiente |
| **Mercados** | `10%` / `7%` / `5%` | `1.05 ×` siguiente | Nuevos mercados y Traslado |
| **Urbanización** | `10%` / `7%` / `5%` | `1.05 ×` siguiente | Reparto **`3 : 1`** (Pueblo : Ciudad) |
| **Control** | `4%` / `3%` / `2%` | `1.05 ×` alguacil | Cuenta independiente |
| **Educación / Comida / Salud / Fe** | `5%` c/u (`0–30%`; Educ. Equil. `10%`) | `1.05 ×` siguiente | Menos si aprieta; `0` en crisis |
| **Corte** *(con Court Automation)* | `15%` (`0–30%`) | `1.05 × cau_api_court_want + 1` | Solo mientras el mod lo pida |

- **Tope conjunto (`bp_api_frame_cap`)**: defecto **`60%`** (`30–90%`). Solo cuentan las cuentas activas este mes; por encima se reducen con `cap / sum`.
- **Sin límite de tiempo**: cada cuenta ahorra hasta `1.05×` de su meta.

### Extensión de inversión a largo plazo

Amplía los meses de amortización en `+ext` (y los años de control y mercados en `+ext / 12`), hasta **`+180 meses`** (`+15 años`):

| Condición | Efecto sobre la extensión |
| --- | --- |
| `año < 1800` Y `sin préstamos` Y `balance ≥ 0` Y `media_3m ≥ 0` Y `coste_típico ≤ 1 mes de ingresos` Y `tesorería > reserva + coste_típico` | **`+12 meses / mes`** (tope `180`) |
| Existe algún préstamo | **Vuelve a `0`** |
| Solo uno de los balances (actual / media 3 m) es negativo | **Se mantiene** |
| Ambos balances (actual y media 3 m) son negativos | **Baja de `-12` a `-36 meses`** |
| `año ≥ 1800` O poca Tesorería | **Se reduce a la mitad** |

### Gastar pronto con déficit *(por defecto `0` = desactivado)*

Con valor mayor que `0`, `balance < 0` y la Tesorería llegando a `0` en esos meses: la reserva baja a **1 mes de gastos** y la amortización sube al menos a **`120 meses`**.

### Niveles de deuda *(con `Construir también con deudas` desactivado)*

| Estado | Comportamiento |
| --- | --- |
| `balance > 0` Y `deuda ≤ 12 × superávit_mensual` | La deuda se suma a la reserva (nunca se gasta dinero prestado). Amortización limitada a **`36 meses`**. Solo se inician edificios ordinarios y ORR |
| `deuda > 12 × superávit_mensual` O `(deuda > 0 y balance ≤ 0)` | **Se detienen todas las nuevas obras**. Los métodos de producción siguen cambiando |
| **Gestión del crédito activada** | Los bonos del Estado **no** cuentan para el freno de deuda; en su lugar su importe se suma a la reserva |

### Reglas en guerra

- **Reserva mínima de guerra**: `1.5 × (mantenimiento ejército + armada + fortalezas + mercenarios) + 6 × déficit_mensual`. Si ese mantenimiento aún no se puede leer, no se inicia ninguna obra.
- **Frente**: ubicaciones propias a **distancia 50 o menos** de una frontera enemiga, o ubicaciones asediadas/ocupadas y sus vecinas inmediatas. En el frente no se inician edificios, ORR, mejoras, urbanización, mercados, edificios de control ni carreteras.

---

## 6. Comercio, aranceles, operación, balance y crédito {#trade-and-balance}

<FlowChartOps kind="trade-ops" />

<FlowChartOps kind="balance" />

### Aranceles de exportación (activados, mensual)

Fija el arancel de exportación de cada bien en `0` o en el límite del país (`max_tariff`):

| Fin | Se aplica el máximo cuando | Asignación inicial |
| --- | --- | --- |
| `Construcción` | Escasea en un mercado propio, O se usa en obras con existencias `< 3` meses de demanda | Materiales de construcción |
| `Ingresos arancelarios` | Demanda de exportación ≥ `1` en al menos un mercado propio | Resto de bienes |
| `Ingresos arancelarios` | Se exporta desde un mercado propio | Resto de bienes |
| `Excluido` | El mod nunca lo toca | Selección manual |

### Órdenes comerciales (activadas, mensual)

- **Órdenes de importación**: bien de construcción insuficiente sin importaciones y con existencias `< 1` mes de demanda. Máx. **2 nuevas órdenes por revisión**. Ajusta capacidad **±1/mes**. Se cancela tras **2 revisiones seguidas** sin escasez o sin intercambio (**180 días** de espera tras cancelar por falta de intercambio).
- **Anticipo previo** (activado por defecto): los edificios iniciados marcan sus materiales durante **60 días**; se tratan como escasos si `existencias < max(5, 3 × demanda)` y `suministro_local < 1.1 × demanda + 1`.
- **Beneficio mín. por defecto**: solo con este mod, `bp_defines.txt` fija **`0`** (original `0.25`) en nuevas órdenes; otro mod puede cambiarlo.
- **Órdenes de exportación** (desactivadas por defecto): excedente `> max(1, 0.1 × demanda)`, existencias `≥ 3` meses, capacidad libre `≥ 1`, máx. **2/mes**. Beneficio mínimo `0.25` (2 fallos seguidos → reduce `1` o cancela + espera de `180 días`). Regla de comida: existencias `≥ 50%` y balance no negativo (cancela si `< 25%`). En guerra, bienes militares exigen `≥ 6` meses de reservas.

### Comercio de los mercados (activado, mensual)

Abarca mercados cuyo centro mercantil es tuyo, el mercado de la capital y cualquier mercado donde tengas **`≥ 0.1` de capacidad comercial** (incluidos los extranjeros):

- Hasta **3 importaciones por escasez/mes/mercado** (construcción, edificios, población).
- La capacidad restante realiza arbitraje rentable; los intercambios con pérdidas se cancelan.
- No toca las órdenes comerciales del jugador.
- No crea ni amplía intercambios con mercados cuyo centro pertenezca a un país en guerra contigo, que te embargue o esté aislado (salvo el mercado de la capital).

### Cierre y reapertura, subvenciones y destrucción (activados, mensual)

| Paso | Condición exacta | Límite |
| --- | --- | --- |
| **Cierre** | 3 meses seguidos de pérdidas, producto no escaso, no es insumo de 1 paso de un bien escaso, sin subvención activa ni efecto local esencial sin bienes | Hasta **3 edificios / mes** |
| **Reapertura** | Cerrado `≥ 3` meses Y (su bien o el del paso siguiente pasa a escasear, O no produce ningún bien) | También para los cerrados por el jugador |
| **Subvenciones** *(exige Cierre y reapertura activado)* | Pérdidas continuas, bien (o siguiente paso) escaso, insumos suficientes. Nuevas subvenciones solo si el total es `≤ 25%` del superávit mensual (ninguna en mes de déficit). Se retira cuando cesa la escasez, resulta rentable al completo o hay déficit | Revisión global (incluye las del jugador) |
| **Destrucción** | Por encima del límite actual de la ubicación Y (3 m de pérdidas O `≥ 3 m` cerrado). **Nunca en guerra** | **1 nivel / mes** |

### Finanzas en conjunto (NO) · Gestión del crédito (SÍ)

Actívalo para delegar impuestos, acuñación y mantenimiento en el mod. Las partidas guardadas mantienen sus ajustes. Los préstamos y los reembolsos se gestionan por separado. Al desactivar el engranaje se restablece la automatización del juego que desactivó el mod. Para controlar los valores personalmente, elige el modo manual. Al abrir los ajustes en una versión anterior puede haberse guardado una selección. Elige las partidas antes de activar Finanzas en conjunto. Al delegar se aplican las filas marcadas y los valores pueden cambiar de inmediato. Desmarcar una fila conserva el último valor.

| Palanca | Regla exacta |
| --- | --- |
| **Tasas fiscales** | Los objetivos iniciales son 50 % de satisfacción y 40 % al ahorrar. Puedes elegirlos por estamento. Con la protección activa, el mínimo inicial del 25 % se aplica incluso con deuda elevada. El paso es un 5 % del máximo. La meta de austeridad no supera la normal. Elige un estamento para darle objetivos propios. Los demás usan los comunes. Al ahorrar se usa el menor de los dos. Margen de recuperación 2% Durante la recuperación, deja este margen sobre el valor actual hasta el objetivo. Prevalece el mínimo. Objetivo con deuda elevada 0% Común a todos los estamentos si la deuda supera 10 veces la base fiscal. Se mantiene el mínimo protegido. Subida máxima con deuda grave 100% |
| **Acuñación** | `+1%` mientras la inflación por acuñación sea `≤ límite` (por defecto **`0%` / mes**, rango `0–0.5%`). Si lo supera, baja de golpe el exceso (`≥ 1%`) y se mantiene **1 año** |
| **Coste de la corte** | El ajuste mensual apunta a 60 de poder de gobierno. Compensa la variación sin gasto de corte y cubre el 50 % de la diferencia. Se puede volver al método de 55 a 65. Con déficit sostenido, el objetivo baja 5 puntos por defecto. El mínimo inicial es 50, salvo para la cohesión tribal. En países sin tributación, el gasto de la corte no tiene efecto. |
| **Mantenimiento militar** | Paz 50% · Alerta 75% · Guerra 100% · Cada partida marcada usa el porcentaje de paz, alerta o guerra. Al prepararse se usa el de guerra. Condiciones de alerta · Rival vecino, Vecino hostil, Hostil o rival a una zona marítima Una amenaza terrestre afecta al ejército y los fuertes. Al otro lado del mar afecta a la armada. Si se desactiva, se aplica a los tres. Si un rival o vecino hostil activa la alerta terrestre, alerta también a la armada si ambos tienen puertos, incluso en mares distintos. De lo contrario se usan los porcentajes del ejército aunque sea manual. Para conservar un porcentaje manual al entrar en guerra, desmarca el gasto en el mod. Con la automatización del presupuesto del juego desactivada, abre Economía y desactiva también el aumento automático al entrar en guerra para cada partida que quieras conservar (Mantenimiento del ejército, Mantenimiento de la armada, Mantenimiento de fortalezas). En paz, el mínimo naval cubre patrullas, sus reparaciones y fuerzas disponibles en modo directo. El mod debe gestionar la tasa naval. Prevalece la tasa superior. Durante la preparación y la guerra se aplica la tasa de guerra en lugar del mínimo de patrulla, aunque sea menor. |
| **Gasto diplomático** | El mod usa el mayor porcentaje requerido por los objetivos. Un objetivo de 0 desactiva esa protección. Apaga este engranaje para fijar el porcentaje a mano. Si bajas el porcentaje, puedes perder diplomáticos al reponerlos. Para un objetivo del 0 % se envía el 0,1 %. Se evalúa cada súbdito directo. Por debajo de 50, los pagos pueden disminuir. La meta de austeridad no supera la normal. Lealtad de súbdito 55 / 50 · Diplomáticos en reserva 1 · Diplomáticos mensuales 0.10 · Aumento mensual si faltan 0.20 · Mínimo durante la anexión 50% · Recorte máx. 20 puntos |
| **Otro mantenimiento** | Cultura 0 %, alimentos y edificios 100 %, colonias y exploración 100 % (50 % al ahorrar). |
| **Gestión del crédito** | En automático pide prestado cuando **AMBOS** (último mes y media de 12 meses) son negativos Y `tesorería < 2 × min(|último|, |media|)` (excepción: un solo déficit si repetirlo superaría el tope de los estamentos). Toma préstamo estamental si basta 1, si no bonos (máx. **`3 / mes`**). Amortiza **1 bono más caro asumible/mes** en meses sin déficit |

Para ajustar «Gasto diplomático» a mano, desactiva su engranaje antes de activar «Finanzas en conjunto». Ajusta después el control en el juego. «Otro mantenimiento» gestiona los otros cinco gastos por separado.

**Gasto diplomático** · Umbral de fondos × base fiscal 1.5 · Ahorra por debajo de este múltiplo de la base fiscal. En guerra se duplica. · Ahorra también con préstamos, desastres, estabilidad negativa, poder de gobierno inferior a 0,55 o pocos fondos. El mod sigue comprobando la reserva y el déficit. · Tope por lealtad con austeridad 50% · Subir por lealtad con déficit · Desactivado al inicio. Con deuda grave, déficit persistente o fondos por debajo de la reserva del mod, la lealtad por sí sola solo aumenta el gasto si activas esta opción. · Si el gasto máximo llega a la meta pero el tope no, paga hasta el tope. Si se desactiva, se ignora la meta si tampoco se alcanza 50. Sigue vigente la protección de pagos elegida. · Tras bajar del umbral, exige este múltiplo adicional de la base fiscal para volver a la normalidad. Por defecto, 1,50 al entrar y 1,75 al salir, el doble en guerra. Con 0 solo hay un umbral. · Meses de reserva al volver 24 · Tras un apuro se mantiene el presupuesto reducido hasta que se pueda cubrir el aumento durante estos meses sin bajar de los umbrales de reserva y déficit. Con cero se omite la comprobación.

Si el límite base es de 4 diplomáticos y el gasto máximo añade 3, mantener 5 requiere un 34 % (límite de 5,02). Otros objetivos pueden requerir más. El ajuste cambia el límite y no otorga diplomáticos al instante.

---

## 7. Control, nuevos mercados, traslado, ubicaciones prioritarias y derechos urbanos {#territory}

<FlowChartOps kind="markets" />

### Control — Alguaciles (activado, máx. 1/mes)

```text
base_fiscal_añadida = min(1 - control_máx, max(0, prox_origen - prox) × 0.0075 + bono_control) × base_fiscal_potencial
valor               = base_fiscal_añadida - mantenimiento
```

- El mantenimiento debe ser **`≤ 50%`** del superávit mensual.
- La amortización debe entrar en `Inversiones en Control: amortización (años)` (por defecto **`20`**, rango `5–100`, más `extensión / 12`).
- Los **Gobernadores locales y navales** son **siempre manuales** (el mod nunca los planea ni construye; los existentes cuentan en control, carreteras y mercados).

### Nuevos mercados y traslado de mercados (ambos desactivados por defecto)

Ambos tienen un selector de 3 opciones: `Desactivado` / `Ver recomendaciones` / `Automático`.

| Función | Candidato y elegibilidad | Coste y amortización | Esperas y seguridad |
| --- | --- | --- | --- |
| **Mercado nuevo** | Atiende zonas con `acceso_mercantil < 50%`. Evalúa hasta **8 sitios** (Pueblo/Ciudad o `AM < 25%`, sin tratado de atractivo mercantil). Gana **`≥ 6` ubicaciones** y supera el error estimado | Est. `(250 + 5 × ingresos_mensuales) × (1 + inflación) × max(0.10, AM)`. Al ahorrar: amortización en **`0.5 × años_control`** (plazo entero si ya hay oro) | Máx. **1/año**. **5 años** de espera en ese sitio (omitido si AM cae de `≥25%` a `<25%`). Bloqueado si rebelión `> 50%` y `≥ 10%` pob., o frente |
| **Traslado de mercados** | Revisa tus mercados uno a uno (2–4 meses cada uno). Mueve el centro al mejor Pueblo/Ciudad propio mejorando base fiscal × control × AM, dejando **`≥ 6` ubicaciones** | `800 × (1 + inflación)` en la cuenta de mercados (`2×` sobre reserva si cuota básica = `0`). Debe amortizar precio + edificios perdidos en `años_control` | La capital **nunca** se traslada. **5 años** fijo tras crear/trasladar. **1 año** de espera global entre ambos |

Con ambos en `Automático`, ahorra primero el que aporta más ingresos por precio (sin límite de 36 meses), incluso durante el enfriamiento anual. Mientras ahorra para un mercado nuevo, evalúa otras zonas. Un traslado que cubra la zona tiene prioridad.

### Desarrollar primero y Ubicaciones a desarrollar

- Reserva **1 puesto/mes cada uno** para edificios nuevos, Alguaciles y edificios públicos, además de **`× 1.5` en el orden** (sin alterar las comprobaciones de amortización).
- En modo rural, **Desarrollar primero** no construye nada más hasta ser Pueblo (salvo en `Marcado` o con deudas).
- Se pausa (conservando la marca) mientras una rebelión por encima del **`50%` de progreso** reúna **`≥ 10%`** de la población local.

### Derechos urbanos (6 grupos independientes)

**Industria**, **Mercados**, **ORR**, **Comida** y **Educación** ofrecen `Automático` / `Recomendaciones` / `Desactivado`; **Puertos** ofrece `Recomendaciones` / `Desactivado`. Solo **Industria** inicia en `Automático`. Respetan Influencia política (`≥ 95`), leyes, plazas y reserva capital, nunca revocan derechos y comparten un límite anual **`1–4`** (defecto **`1`**). Concederlos a mano no gasta cuota.

---

## 8. Gabinete y presencia marítima {#optional-systems}

<FlowChartOps kind="cabinet" />

### Gabinete *(desactivado, hasta 20 de 81 acciones, máx. 12 asientos delegados)*

Solo los **12 primeros asientos** son delegables (13+ siguen manuales).

Orden recomendado de 17 acciones (`bp_cab_s1`–`bp_cab_s17`, nómadas sin la 67):

| # | Acción | Inicio | Fin | Urgente | Puestos por defecto |
| --- | --- | --- | --- | --- | --- |
| 1 | Reforzar Gobierno | `< 52` *(tribus `< 36`)* | `56` *(tribus `44`)* | `30` *(tribus `20`)* | — |
| 2 | Estabilizar país | `< 0` | `2` | `-25` | — |
| 3 | Esfuerzo de recuperación | Prosperidad `≤ -10%` | `0%` | — | `2` |
| 4 | Confrontación con los rebeldes | Progreso `≥ 50%` | `40%` | `≥ 75%` *(sin descanso)* | — |
| 5 | Estamento apaciguado | Satisfacción `< 45%` | `50%` | — | — |
| 6 | Integrar provincia | Provincia conquistada | Integrada | — | `10` |
| 7 | Aumentar el control provincial | `máx - control ≥ 10%` | Llega al máximo | — | `1` *(país)* |
| 8 | Colonizar Tribus | `≥ 1,000` miembros | `< 500` | — | — |
| 9 | Asimilar comunidades en nuestra cultura | Provincia no núcleo | Núcleo *(o `95%`)* | — | `1` |
| 10 | Convertir provincia | Bajo objetivo | `95%` | — | `2` |
| 11 | Reducir Agotamiento bélico | `3` guerra / `6` paz | `< 2` | `8` | — |
| 12 | Reducir inflación | `≥ 2%` | `1%` | — | — |
| 13 | Aliviar preocupaciones | Disponible | — | — | — |
| 14 | Promover instituciones | Necesita institución | — | — | — |
| 15 | Fomentar la urbanización | Pueblo/provincia apto | — | — | — |
| 16 | Esfuerzos diplomáticos | Disponible | — | — | — |
| 17 | Desarrollar provincia | Prioritaria / alto valor | — | — | `10` |

- **Reparto**: asigna 1 puesto por tarea activa de arriba abajo antes de asignar el 2.º puesto. Los valores urgentes saltan el orden.
- **Descanso por estancamiento**: `Reforzar Gobierno`, `Estabilizar país`, `Confrontación con los rebeldes`, `Reducir Agotamiento bélico` y `Reducir inflación` descansan **1 año** si tras 1 año no hay mejora (omitido si es urgente o rebeldes `≥ 75%`).
- **Regla fiscal de Estamento apaciguado**: mientras el mod fija las tasas fiscales, solo apacigua estamentos que quedan por debajo del `25%` de satisfacción incluso a tasa mínima.
- **Fomentar migración (`by_32`)**: por defecto atrae población al Pueblo más cercano a `30k` hab. (descanso de 5 años si se estanca o deja de cumplir); el modo opcional busca el mayor margen libre.
- **Cubrir puestos vacíos (activado)**: elige el personaje apto con mejor habilidad + eficiencia del gabinete + rasgos. Contrata a un cortesano con influencia política `≥ 30` (máx. 1/mes). Opción **Priorizar personajes de la Corona** (desactivada).

### Presencia marítima *(desactivada, solo flotas delegadas)*

<FlowChartOps kind="navy" />

- **Modo de patrulla**: **Patrulla naval** (defecto) envía flotas al mar. **Presencia directa** (`bp_nv_direct`) las mantiene en puertos propios — cada mes los barcos reparados suman presencia sin mover ni dividir.
- **Mares que patrullar**: **Solo mares con ganancia** (defecto) compara ganancia y coste. **Todos los mares al alcance** (`bp_nv_all_seas`) lleva cada mar no excluido a la meta (tope de salida ~`90` en patrulla; meta elegida en directa).
- **Meta**: `90` en **60 meses**.
- **Mares agitados**: omitidos salvo `Prioridad` (`Solo zonas tranquilas`).
- **División por daños (Patrulla naval)**: separa si barco `< 50%` O media `< 90%` (`0%` desactiva). Zarpado a mitad de mes en aguas agitadas.
- **Paneles automáticos**: Patrulla naval y Construcción naval abren brevemente Objetivos o reclutamiento. Las visitas periódicas esperan en pausa (Mensual / Anual / Desactivado); tras un cambio pueden empezar en pausa al cerrar paneles laterales. Abrir reclutamiento a mano pausa los pedidos hasta la próxima configuración auto.
- **Almirantes**: Diplomacia + velocidad, coste y reparación. Soberano/heredero excluidos por defecto. Reemplazo anual opcional (`20`, `10–50`). Suspende **Reemplazar almirantes** y entrenamiento auto (se restauran al apagar).
- **Mejoras y puertos**: `Mejoras` (OFF) de a uno en paz. **`Priorizar puertos y marineros`** (OFF) máx. 1 puerto/mes; **`Barcos a planificar`** (`bp_rf_sea_share`, def. `100%`; `0%` = solo el siguiente).
- **Construcción naval y topes**: **`Ligero 100 / Galera 0 / Pesado 0`** (galera opcional; nunca transportes). **`50%`** reposición mensual, **`50%`** reserva, **`100%`** mantenimiento naval mínimo. Guerra o `Preparación` pausan todo. El mod solo ajusta el mantenimiento militar si activas «Finanzas en conjunto» y «Mantenimiento militar».

---

## Constantes activas y pesos del código {#live-constants}

Extraído directamente del código activo del MOD.

| Parámetro | Valor | Fuente |
| --- | --- | --- |
| `bp_api_version` — API | **`6`** | `bp_api_values.txt:4` |
| `bp_api_road_share` — Urbanización | **`6%`** | `bp_share_effects.txt:17` |
| `bp_api_market_share` — Mercado | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_urban_share` — Urbanización | **`10%`** | `bp_share_effects.txt:17` |
| `bp_api_control_share` — Control | **`4%`** | `bp_share_effects.txt:17` |
| `bp_urb_min_pop` — Urbanización (mín.) | **`5`** | `bp_cycle_effects.txt:540` |
| `bp_urb_w_river` — Urbanización (río) | **`0.5`** | `bp_cycle_effects.txt:543` |
| `bp_urb_w_harbor` — Urbanización (puerto) | **`1`** | `bp_cycle_effects.txt:544` |
| `bp_urb_w_rgo` — ORR | **`1`** | `bp_cycle_effects.txt:542` |
| `bp_urb_min_control` — Control (mín.) | **`0%`** | `bp_cycle_effects.txt:541` |
| `bp_urb_town_part` — Urbanización (Pueblo → Ciudad) | **`75%`** | `bp_urban_values.txt:4` |
| `bp_urb_city_access` — Acceso mercantil | **`65%`** | `bp_urban_values.txt:60` |
| `bp_urb_rest_months` — Urbanización | **`36`** | `bp_urban_values.txt:126` |
| `bp_api_road_max` — Proximidad (máx. carretera) | **`5`** | `bp_cycle_effects.txt:574` |
| `bp_road_access_max` — Acceso mercantil (máx. carretera) | **`75%`** | `bp_cycle_effects.txt:526` |
| `bp_road_gain_min` — Proximidad (ganancia mín. carretera) | **`1`** | `bp_cycle_effects.txt:534` |
| `bp_road_budget_min` — Tesorería (mín. carretera sin cuenta) | **`100`** | `bp_cycle_effects.txt:537` |
| `div_scale_coeff` — Edificios (coef. saturación) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Edificios (escala mín. saturación) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Edificios (suelo saturación) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Control / Proximidad | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Tesorería (margen objetivo cuenta) | **`5%`** | `bp_cycle_effects.txt:356` |
| `bp_bs_far_months` — Tesorería (horizonte lejano, meses) | **`36`** | `bp_cycle_effects.txt:353` |
| `bp_phase_thin` — Tesorería (superávit estrecho) | **`5%`** | `bp_cycle_effects.txt:385` |
| `bp_phase_long_startup` — Tesorería (factor cuenta estrecha) | **`50%`** | `bp_cycle_effects.txt:388` |
| `bp_fn_reads` — Edificios (lecturas no reg./mes) | **`24`** | `bp_cycle_effects.txt:516` |
| `bp_fn_work` — Edificios (pares no reg./mes) | **`600`** | `bp_cycle_effects.txt:517` |
| `bp_fn_max` — Edificios (inicios no reg./mes) | **`1`** | `bp_cycle_effects.txt:518` |
| `bp_fn_every` — Edificios (cadencia no reg., meses) | **`6`** | `bp_cycle_effects.txt:519` |
| `order_min_profit` — Intercambio comercial (beneficio mín. orden) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Intercambio comercial (suelo beneficio exportación) | **`0.25`** | `bp_cycle_effects.txt:345` |
| `bp_api_order_xfood` — Intercambio comercial (reserva export. comida) | **`50%`** | `bp_cycle_effects.txt:347` |
| `bp_api_order_xwar` — Intercambio comercial (reserva export. guerra, meses) | **`6`** | `bp_cycle_effects.txt:348` |
| `bp_pm_short_min` — Método de producción (escasez mín.) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Mercado (reserva exenta, meses) | **`12`** | `bp_cycle_effects.txt:76` |
