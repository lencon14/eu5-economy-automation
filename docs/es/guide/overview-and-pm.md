# Automatización de la economía: especificación

<div class="ea-glance"><span class="ea-badge is-on">Métodos de producción: SÍ</span><span class="ea-badge is-cadence">Revisión semanal de MP</span><span class="ea-badge is-cadence">Revisión diaria (días 1–20)</span><span class="ea-badge is-cadence">Revisión mensual completa</span></div>

<FlowChart kind="loop" />

### De un vistazo: frecuencia y métodos de producción

| Sistema / regla | Frecuencia / umbral | Notas |
| --- | --- | --- |
| **Revisión mensual completa** | Día 1 de cada mes | Ejecuta los módulos activos y desactiva su automatización del juego |
| **Revisión diaria extra** | Días 1–20 (`bp_api_cadence_mode = 1`) | Solo edificios rentables ordinarios; requiere `tesorería > reserva + coste típico` |
| **Revisión de métodos (MP)** | Cada 7 días + al activar | Ranura por ranura; activa también con deuda y en guerra |
| **Umbral de cambio de MP** | `> max(0.02, 10% × max(|mejor|, |actual|))` | Incluye edificios con beneficio `0` y métodos bloqueados del juego |
| **Filtro de escasez de insumos** | Escasez `> 5%` Y existencias `< 12 m` | Edificios parados pueden usar insumos escasos no agotados |
| **Freno de 6 tablas** | Escaseó en las últimas 6 tablas mensuales | Máx. 1 cambio al inicio, luego según suministro sobrante |

<FlowChart kind="pm" />

::: tip Referencia técnica
Condiciones exactas, fórmulas, umbrales y casos límite: [Frecuencia y métodos de producción](/es/reference/conditions-and-formulas#cadence) · [Diagnóstico y solución](/es/reference/troubleshooting) · [Compatibilidad y API (v5)](/es/reference/api-and-compatibility)
:::

Qué mira el mod y cuándo, cómo decide y qué hace; qué significa cada elemento de la ventana de ajustes, y qué cambia al modificarlo.

## 1. Cuándo actúa y qué hace

- Actúa solo con «Construir y mejorar automáticamente» activado en la ventana de ajustes: una revisión completa una vez al mes y, por defecto, revisiones de edificios entre meses (siguiente punto). Si no, el mod no empieza nada; solo termina de devolver lo que tomó (sección 12).
- La «Evaluación de obras» añade decisiones entre un mes y otro. Por defecto, Diaria (Mensual: ninguna; Al finalizar: cuando termina una construcción; Diaria: cada vez que acaba la lectura anterior). Estas decisiones extra solo revisan edificios rentables ordinarios, hasta el día 20, dentro del mismo presupuesto del mes y los mismos límites. Solo cuando la Tesorería supera la reserva más un coste típico de construcción y lo que queda del presupuesto del mes es al menos un coste típico de construcción. ORR y planes a largo plazo siguen siendo mensuales; los métodos de producción se revisan cada semana (sección 2). Se aplica desde el mes siguiente.
- En cada decisión mensual desactiva las automatizaciones «Edificios» y «Ampliar edificios automáticamente» del juego. Con «Ampliación de ORR» activada desactiva también «ORR» y «Ampliar ORR automáticamente»; con los métodos de producción del propio mod activados, «Métodos de producción»; y con los pasos de las secciones 9, 15 y 16 activados, respectivamente «Abrir y cerrar edificios», «Subvencionar edificios», «Balance» (más la acuñación automatizada y la automatización de la tasa fiscal de cada estamento), «Gestión del crédito», «Aranceles», «Gabinete» (y, con «Cubrir puestos vacíos» activado, también «Miembros del gabinete») y «Construcción de armadas». Si las reactivas, las vuelve a desactivar al mes siguiente. Al cambiar un ajuste lo hace en el acto: desactiva lo que el mod pasa a llevar y, de lo que deja de llevar, reactiva solo lo que el propio mod había desactivado. Mientras «Qué se construye» está en «Marcado», desactiva «Ampliar ORR automáticamente» y «ORR» sea cual sea el ajuste de «Ampliación de ORR».
- Ejecuta los pasos activados: métodos de producción, ampliación y edificios nuevos, inversión en control, nuevos mercados, traslado de mercados y los pasos adicionales activados (primer edificio, ORR, edificios de mejora de ORR, carreteras, mejoras, edificios públicos, monasterios, urbanización, canales y embarcaderos, aranceles, órdenes comerciales, comercio de tus mercados, cierre y reapertura, subvenciones, destrucción, finanzas, crédito, gabinete, presencia marítima, derechos urbanos).
- Toda la construcción usa la construcción del propio juego; precio, tiempo y materiales de construcción siguen sus reglas.
- Con préstamos y en guerra, los inicios de obra se restringen según las reglas de la sección 7. El cambio de métodos de producción continúa.

## 2. Métodos de producción

- La función del juego lee, para cada edificio tuyo activo, los beneficios de cada método disponible.
- Cada semana, si el método más rentable gana más que el actual en más de un 10% del mayor de los dos beneficios (al menos 0,02), el edificio pasa a él. No hay límite mensual por tipo ni mercado. También se revisa un edificio cuyo método actual no gana nada, para que un método rentable pueda rescatarlo.
- Los edificios con dos o más ranuras de método se revisan ranura por ranura; un cambio solo afecta a esa ranura. Los edificios con el método bloqueado en el juego también cambian; excluye un tipo con «Métodos» en «Por tipo», y una ubicación con «Ubicaciones excluidas». También cambian tus edificios en tierras de otro país; solo se pueden excluir por tipo.
- Espera de insumos: si un método usa un insumo que escasea en el mercado (escasez de más del 5% y existencias del mercado de menos de 12 meses) y el método actual no lo usa, se descarta y se toma el mejor de los demás. Solo un edificio parado por falta de un insumo, y sin un método mejor, puede pasar también a uno cuyo insumo escasea pero no se ha agotado. Mientras aún no existe la tabla de escaseces de ese mercado (justo tras cargar), los cambios esperan. La tabla se crea una vez al mes.
- Ritmo de cambios: los edificios que pasarían a un insumo que escaseó en alguna de las últimas 6 tablas cambian, por mercado y bien, primero 1 entre una tabla y la siguiente, y después tantos como cubra el suministro sobrante. Así no se mueven muchos edificios a la vez al mismo insumo creando una nueva escasez.

## 14. Qué no hace

::: info
- Destruir edificios, salvo mientras «Destrucción de niveles sobrantes» esté activado (sección 9).
- Cambiar las zonas de las patrullas que has creado o dirigir flotas que no has delegado (sección 16).
- Intercambios comerciales en mercados donde no tienes capacidad comercial (sección 9; las órdenes comerciales solo importan materiales de construcción, y exportan si así lo eliges).
- Calmar rebeliones (satisfacción, integración, conversión), aparte de las tareas del gabinete que elijas (sección 15).
:::
