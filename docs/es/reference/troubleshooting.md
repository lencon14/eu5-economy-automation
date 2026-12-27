---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-diag"
chapterGroup: "Referencia técnica"
chapterCode: "R2"
chapterLead: "Umbrales exactos, valores por defecto y diagnóstico"
---

# Condición → comportamiento y diagnóstico

<div class="ea-glance">
  <span class="ea-badge is-cadence">Guía de diagnóstico</span>
  <span class="ea-badge is-on">Consulta rápida</span>
</div>

Usa estas tablas para saber **por qué** el mod construyó, omitió, cerró o pausó algo.

## 1. Glosario de estados de «Últimos candidatos»

Se muestra en la página **Edificios**, dentro de **Últimos candidatos** (corresponde al último ciclo de revisión):

| Estado | Condición exacta que lo activó | Cómo cambiarlo |
| --- | --- | --- |
| **No se puede construir** | La comprobación del motor rechazó el nivel (nivel máx., tecnología/ley faltante, ranura bloqueada o Tesorería) | Revisa la descripción del botón de construir del juego en esa ubicación |
| **Esperando registros** | Existen menos de **3 meses** de registros de beneficios | Espera a que se acumulen 3 meses |
| **Sin valor esperado** | El valor mensual esperado (beneficio menos caída de los últimos 3 meses) es `≤ 0` | Cambia métodos de producción o corrige falta de insumos/demanda |
| **Amortización demasiado larga** | La suma del valor en `meses_base_amortización + meses_extensión` es `< precio` | Sube `Amortización máxima (meses)`, baja el coste o espera a la extensión a largo plazo |
| **Faltan bienes** | Un material de construcción necesario escasea en el mercado **y** no se pudieron leer sus existencias | Importa el material mediante comercio u órdenes comerciales |
| **Faltan trabajadores** | `desempleados + ascensos_en(ventana_ascenso) < plantilla_nuevo_nivel` | Aumenta `Meses previstos para el ascenso` (por defecto `24`) o espera crecimiento poblacional |
| **Aplazado este mes** | Pasó todas las comprobaciones, pero se agotó el presupuesto mensual, el tope por mercado o el total (`50/mes`) | Sube los inicios por mercado (por defecto `6`), baja la reserva o espera al mes siguiente |
| **Iniciado** | La obra se añadió a la cola en la última revisión | — |
| **En construcción** | Ya hay un nivel en construcción en esa ubicación | — |
| **Límite de edificios** | Supera los niveles permitidos (`Respetar el límite de edificios` activado) **o** la ubicación está en el frente de guerra | Desactiva `Respetar el límite de edificios` o espera a que pase el frente o la guerra |

## 2. «¿Por qué no construye nada el mod ahora mismo?»

Comprueba estas condiciones de arriba abajo (la primera que se cumpla detiene las nuevas obras):

| # | Condición | Efecto | Solución / comprobación |
| --- | --- | --- | --- |
| 1 | El engranaje principal `Construir y mejorar automáticamente` está **desactivado** | No inicia nada; solo termina de devolver lo que tomó | Abre Ajustes → activa el engranaje superior izquierdo |
| 2 | `deuda > 12 × superávit_mensual` O `(deuda > 0 y balance ≤ 0)` | Pausa todas las nuevas obras (los MP siguen cambiando) | Paga la deuda, equilibra el balance o activa `Construir también con deudas` |
| 3 | `tesorería ≤ reserva` | Cero dinero disponible sobre la reserva (`≥ 50d` o `50d + déficit`) | Baja `Ducados que conservar` / mínimo de reserva o mejora el superávit |
| 4 | En guerra Y aún no se puede leer el mantenimiento militar | Pausa las obras hasta poder leerlo | Espera al siguiente ciclo mensual |
| 5 | Todos los candidatos están en el **frente** (dist. `≤ 50` de frontera enemiga, asedio, ocupación o vecina) | Sin obras en ubicaciones del frente | Espera a que avance el frente o termine la guerra |
| 6 | `Qué se construye` está en **`Marcado`** | Ignora todo lo no marcado; espera si no hay marcas de ampliación automática | Marca edificios en la interfaz del juego o vuelve a `Todo` |
| 7 | `Respetar el límite de edificios` está **activado** | Bloquea niveles por encima del límite permitido | Desactiva la opción o espera a ampliar el límite |
| 8 | `Meses previstos para el ascenso` es `0` | Exige todos los trabajadores desempleados **hoy** | Restaura el valor por defecto (`24` meses) |

## 3. «¿Por qué no cambió un método de producción?»

| Causa | Comprobación exacta |
| --- | --- |
| Mejora por debajo del umbral | La ganancia debe superar **`max(0.02, 10% × max(|mejor|, |actual|))`** |
| El insumo escasea | Escasez **`> 5%`** Y existencias **`< 12 meses`** (solo los edificios parados pueden saltarlo) |
| Falta la tabla de escaseces | Justo tras cargar una partida, espera a la tabla mensual |
| Freno progresivo activo | El insumo escaseó en alguna de las **últimas 6 tablas mensuales** (1 cambio al principio, luego según sobrante) |
| Excluido | Tipo desactivado en **Por tipo → Métodos**, o ubicación en **Ubicaciones excluidas** |
| Interruptor desactivado | `Métodos de producción` está apagado |

## 4. Referencia rápida de diagnóstico por sistema

| Sistema | Razón habitual por la que no se activó |
| --- | --- |
| **Carretera** | Hay otra carretera del mod en construcción; `acceso_mercantil ≥ 75%`; beneficio propio `< 0.5`; ganancia de proximidad `< 1`; no amortiza en `años_control`; faltan madera, mampostería o arena; cruce de estrecho |
| **Urbanización** | Algún Pueblo propio tiene `< 30k` hab. (bloquea nuevos Pueblos); proporción de Pueblos/Ciudades de la provincia llena; materia prima excluida (oro/plata/hierro/madera/lana/especias/mercurio), montaña, poco control u ORR fluvial de comida; la comida del mercado entraría en déficit; falta el tope de oro (`1,200` / `4,400` / `16,000` o `2×` / `1.5×` último coste) |
| **Mercado nuevo** | Está en `Desactivado` o `Ver recomendaciones`; la zona ya tiene `AM ≥ 50%`; entran menos de `6` ubicaciones; no supera el error estimado; no amortiza en `0.5 × años_control` (al ahorrar); espera global de 1 año o de sitio de 5 años; rebelión `> 50%` y `≥ 10%` pob. |
| **Traslado de mercado** | Está en `Desactivado` o `Ver recomendaciones`; es el mercado de la capital; excluido en `Por mercado → Trasladar`; bloqueo de 5 años o espera global de 1 año; un mercado nuevo alcanzable en 36 meses tiene prioridad |
| **Gabinete** | La tarea entró en descanso de 1 año (no urgente, rebeldes `< 75%`); puesto en `Excluido` o `Solo esta tarea`; `Estamento apaciguado` omitido porque el estamento alcanza el `25%` a tasa mínima |
| **Patrulla / barcos** | En guerra o con `Preparación para la guerra` activa; flota no delegada (`Delegar`); mar marcada como `Mar muy brava` sin `Prioridad`; límite de marineros (`50%` reposición / `50%` reserva); el jugador abrió el panel de reclutamiento |

## 5. Matriz de reversibilidad y desinstalación

| Acción | Efecto inmediato | Siguiente revisión mensual |
| --- | --- | --- |
| Desactivar **Aranceles de exportación** | Restaura los aranceles previos (`0` si no era ni `0` ni el máximo); reactiva `Aranceles` si lo apagó el mod | — |
| Desactivar **Cierre y reapertura** | Retira al instante las subvenciones del mod; empieza a reabrir edificios cerrados por el mod | Reintenta reabrir los edificios bloqueados |
| Desactivar solo **Subvenciones** | Mantiene las subvenciones actuales hasta la próxima revisión | Retira las subvenciones del mod |
| Desactivar **Comercio de mercados** | Devuelve los mercados del mod a la automatización del juego (mantiene intercambios activos y apagados manuales) | — |
| Desactivar **Órdenes comerciales** | Cancela las órdenes del mod; devuelve tal cual las adoptadas del jugador (las sustituidas de varios bienes no se reconstruyen) | — |
| Desactivar **Interruptor principal** | No inicia nada; ejecuta la devolución de lo tomado | Termina cualquier reapertura o devolución pendiente |
| **Quitar el mod de la partida** | Desactiva **primero el interruptor principal**; si no, las automatizaciones del juego que desactivó seguirán apagadas hasta reactivarlas en el Panel de automatización | — |
