---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-settings"
chapterGroup: "Guía"
chapterCode: "06"
chapterLead: "Página de resumen"
---

# Ventana de ajustes y Listas

<ShotShowcase spec-lang="spanish" :tabs='[{"id": "overview", "label": "Resumen", "caption": "Resumen", "file": "overview_spanish.jpg"}, {"id": "buildings", "label": "Edificios", "caption": "Edificios", "file": "buildings_spanish.jpg"}, {"id": "rgo", "label": "ORR", "caption": "ORR", "file": "rgo_spanish.jpg"}, {"id": "urban", "label": "Urbanización", "caption": "Urbanización", "file": "urban_spanish.jpg"}, {"id": "balance", "label": "Finanzas", "caption": "Finanzas", "file": "balance_spanish.jpg"}, {"id": "trade", "label": "Comercio", "caption": "Comercio", "file": "trade_spanish.jpg"}, {"id": "cabinet", "label": "Gabinete", "caption": "Gabinete", "file": "cabinet_spanish.jpg"}, {"id": "navy", "label": "Presencia marítima", "caption": "Presencia marítima", "file": "navy_spanish.jpg"}, {"id": "places", "label": "Ubicaciones", "caption": "Ubicaciones", "file": "places_spanish.jpg"}]' />

<TemplateCards />

### De un vistazo: valores recomendados y rangos ajustables

| Ajuste | Inicio (Crecimiento) | Rango | Equilibrado / Prudente |
| --- | --- | --- | --- |
| **Amortización máxima (meses)** | `60` | `12–240` (paso `12`) | `48` / `36` |
| **Ducados que conservar (meses)** | `1` | `0–24` | `2` / `3` |
| **Mínimo de Ducados que conservar** | `50` | `50–10,000` | `50` / `50` |
| **Proporción de construcción** | `10%` | `5–50%` (paso `5%`) | `10%` / `5%` |
| **Infraestructura básica** | `6% / 10% / 10% / 4%` | `0–50%` (paso `5%`) | `5/7/7/3%` / `3/5/5/2%` |
| **Beneficios fuera de la Tesorería** | `100%` | `0–100%` (paso `10%`) | `70%` / `30%` |
| **Educación / Comida / Salud / Fe** | `5%` c/u | `0–30%` (paso `5%`) | Edu `10%` / `5%` (resto `5%`) |
| **Tope de las cuentas** | `60%` | `30–90%` (paso `5%`) | `60%` / `60%` |
| **Inicios por mercado y mes** | `6` | `1–20` | `6` / `6` |
| **Meses previstos para el ascenso** | `24` | `0–120` (paso `6`) | `24` / `24` |
| **Control: amortización (años)** | `20` | `5–100` (paso `5`) | `20` / `20` |
| **Edificios públicos / mes** | `1` | `0–10` | `1` / `1` |

::: tip Referencia técnica
Condiciones exactas, fórmulas, umbrales y casos límite: [Umbrales exactos, valores por defecto y diagnóstico](/es/reference/conditions-and-formulas#cadence) · [Diagnóstico y solución](/es/reference/troubleshooting) · [Compatibilidad y API (v6)](/es/reference/api-and-compatibility)
:::

## 12. La ventana de ajustes

Se abre desde el panel del país: pestaña de contenido (icono del libro) → «Decisiones» → «Automatización de la economía: ajustes». Con el mod aparte Automatización de la corte en el juego, se abre con «Automatización de la economía y la corte: ajustes», y la misma ventana tiene también la página «Corte». Se oculta mientras el menú del juego está abierto y vuelve al cerrarlo.

- El engranaje de arriba a la izquierda, «Construir y mejorar automáticamente» (desactivado), activa o desactiva todo el mod. Una línea dice si está funcionando y si la deuda frena la construcción; mientras solo se construye lo marcado, dice también cuántas marcas leyó la última vez.
- Cada página tiene sus elementos a la izquierda y la «Explicación» a la derecha. Un engranaje dorado significa que ese elemento lo lleva el mod; púlsalo para activarlo o desactivarlo. La etiqueta de al lado dice quién hace ahora ese trabajo (el mod o el juego). Pulsa un elemento para ver a la derecha su explicación, sus ajustes y lo que queda excluido de él. El engranaje junto al nombre de una página es dorado cuando el mod hace algún trabajo de esa página.
- «Usar los ajustes recomendados» devuelve los interruptores y los números a los valores recomendados y termina la delegación de todas las flotas. Se conservan los ajustes por tipo, por edificio y por bien, quién decide cada puesto del gabinete, y los lugares (ubicaciones a desarrollar y sus condiciones, ubicaciones y mercados excluidos, las provincias marítimas marcadas «Prioridad» o «Excluido»). La automatización del juego se desactiva para las tareas que asume el mod y se devuelve para las que deja de hacer. «Restaurar la automatización del juego» solo aparece mientras siga desactivada alguna automatización del juego que desactivó una versión anterior.
- Al desactivar el mod, devuelve lo que tomó: la automatización del juego que desactivó, los mercados, los aranceles de exportación, los edificios cerrados y sus subvenciones. «Delegar» se conserva en cada flota, y el mod sigue con ellas cuando lo vuelves a activar.
- Los ajustes de las partidas que ya usaban una versión anterior no cambian, salvo estos: «Pedir prestado con la Tesorería por debajo de» pasa de 50 a «Automático», tus propias órdenes comerciales también se dejan al mod donde «Órdenes comerciales» está activado, y ya no se construyen Gobernadores. «Traslado de mercados» empieza con el valor que tenía «Mercados nuevos». La proporción «Infraestructura básica» pasa a ser «Carreteras», «Mercados», «Urbanización» y «Control»; si la habías cambiado, la página «Finanzas» indica una vez cómo se ha repartido.

Entre paréntesis, más abajo: el valor recomendado y el rango que se puede fijar con −/+.

### Resumen

- «Estado actual»: una línea por elemento con quién lo hace ahora y lo que se ha iniciado este mes; pulsa una línea para abrir su página. «Construcción ahora»: mientras la deuda detiene o limita la construcción, el motivo y cuándo vuelve a la normalidad.
- «Plantilla»: Crecimiento (amortización 60 meses, conservar 1 mes, proporción del presupuesto de construcción 10%, carreteras 6%, mercados 10%, urbanización 10%, control 4%, Valor de los Beneficios fuera de la Tesorería 100%), Equilibrado (48, 2, 10%, 5%, 7%, 7%, 3%, 70%), Prudente (36, 3, 5%, 3%, 5%, 5%, 2%, 30%). Pulsar una rellena estos 8 números y las proporciones de educación (5%, 10%, 5%), comida, salud y fe (5% cada una), 12 números en total, y la tarjeta en la que coinciden todos queda marcada con «En uso». Si no coincide con ninguna, se muestra «Personalizado». Los valores recomendados son los de Crecimiento.
- «Personalizada 1» a «Personalizada 3»: «Guardar» registra los ajustes actuales en la ranura y «Cargar» los recupera (se guardan en la partida). Se registran los interruptores y números, la ubicación prioritaria, las ubicaciones a desarrollar y sus condiciones, las ubicaciones y los mercados excluidos, las provincias marítimas marcadas «Prioridad» o «Excluido», y las listas de tipos y de bienes (las ranuras anteriores se siguen cargando y no cambian los ajustes que no contienen). No se registran los edificios excluidos uno a uno, quién decide cada puesto del gabinete, la cultura y la religión elegidas para el gabinete ni qué flotas están delegadas.
- «Exportar» escribe la ranura fuera de la partida (en el pin_collections.txt del juego) e «Importar» la carga en la ranura, incluso desde otra partida. Se exportan los números, los interruptores y las listas de tipos y de bienes. No se exportan los lugares (la ubicación prioritaria, las ubicaciones a desarrollar, la ubicación y el tipo de una condición de alcance, las ubicaciones y los mercados excluidos, las provincias marítimas marcadas «Prioridad» o «Excluido») ni el nombre de la ranura; al cargar se conservan tus lugares actuales. Una ranura marcada «(sin listas)» (de una versión anterior) conserva tus listas actuales; «(sin listas de tipos)» (escrita con otros tipos de edificio) solo carga las listas de bienes. Lo exportado permanece allí incluso después de quitar el mod; no causa problemas.
- «Resultados»: obras iniciadas y ducados gastados en lo que va de mes (de ellas, ampliaciones de ORR y carreteras). Debajo, los inicios por tarea (proyectos públicos, control, mejoras, urbanizaciones, mercados, canales, embarcaderos y puentes). Después, los ducados gastados en construcción en los últimos 12 meses, separados en edificios rentables y el resto, y cuánto se esperaba, al iniciarlos, que esos edificios rentables sumaran al mes a su beneficio y a la Base fiscal (estimaciones, no lo que han ganado; al desactivar el mod, la cuenta empieza de nuevo).

### Edificios

*(desactivar detiene solo ese elemento; las listas de la derecha se explican en la sección 13)*

- «Ampliación» siempre funciona (sección 3). «Edificios nuevos» y «Primer edificio en un mercado» (activados): sección 4. «Mejoras» (activado): sección 8.
- «Inversión en control» (activado) con sus «Inversiones en Control: amortización (años)» (20; 5–100, pasos de 5): sección 5. Este plazo de recuperación se aplica al control, las carreteras normales y el traslado de mercados. Para nuevos mercados se usa el plazo entero si ya hay fondos y la mitad si hay que ahorrar. Los demás modos de carreteras lo ignoran.
- «Canales y embarcaderos» (activado) con «Puentes» (desactivado), «Monasterios» (activado) con «Influencia religiosa a conservar» (0; 0–1000, pasos de 10) y «Por mes» de «Edificios públicos» (1; 0–10): sección 8.
- «Métodos de producción» (activado): sección 2. «Cierre y reapertura», «Subvenciones» y «Destrucción de niveles sobrantes» (activados): sección 9.
- «Condiciones de obra»: «Qué se construye» (Todo; Marcado): sección 3. «Evaluación de obras» (Diaria; Mensual, Al finalizar): sección 1. También evalúa al terminar o cancelar la obra de un edificio.
- «Amortización máxima (meses)» (60; 12–240, pasos de 12): más largo admite también edificios que tardan más en amortizarse. La extensión automática, en la sección 7.
- «Inicios por mercado y mes» (6; 1–20): cuentan ampliaciones, edificios nuevos, edificios públicos, ORR y mejoras.
- «Meses previstos para el ascenso» (24; 0–120, pasos de 6): más largo construye también donde aún faltan desempleados. Con 0, solo cuenta los desempleados de hoy.
- «Respetar el límite de edificios» (desactivado): sección 3.
- «Orden de los candidatos»: los pesos de debajo deciden cuál de los candidatos que pasan va primero; en los edificios ordinarios, la amortización y las comprobaciones de seguridad no cambian.
- «Valor de los Beneficios fuera de la Tesorería» (100%; 0–100%): con 100% ordena por los beneficios totales del edificio, con 0% solo por el ingreso que llega a la Tesorería. En los edificios ordinarios, las ORR y la inversión en control solo afecta al orden; la amortización se juzga con el valor completo (sección 3). En los edificios de mejora de ORR se aplica al propio valor.
- «Valor del control» (70%; 0–100%): con 100% ordena por valor × control, con 0% ignora el control.
- «Valor de aliviar escaseces» (0%; 0–100%), «Valor del empleo» (0%; 0–100%), «Equilibrio de materiales y existencias» (desactivado): sección 3.

### ORR

- «Qué se amplía» de «Ampliación de ORR» (activada) (Solo insumos; Crecimiento y comida) y «Edificios de mejora de ORR» (desactivado): sección 8.
- «Por materia prima»: con el engranaje de una materia prima desactivado, el mod no amplía sus ORR.

### Urbanización

- Ascensos y tres modos de carreteras en la sección 8. Seis grupos de derechos urbanos en la 11.
- Ajustes de «Ascenso a pueblo y ciudad»: «Urbanizar desde población» (5; 5–50, en miles), «Urbanizar desde control» (0%; 0–100%; con 0% no se mira), «Valor de un río» (0,5; 0–3), «Valor de un puerto» (1; 0–4), «Conservar valor de ORR» (1; 0–3), «Cerca de la capacidad poblacional» («Como los demás»; también «Después» y «Primero»), «Conservar materias que faltan» (activado), «Volver a los valores recomendados» (restablece solo estos valores).

### Finanzas

- Finanzas en conjunto (NO) · Gestión del crédito (SÍ) · Gasto diplomático / Otro mantenimiento / Mantenimiento militar  ·  «Preparación para la guerra» (desactivada): activada, los edificios que producen bienes que usan tus unidades y que faltan en el mercado suben de puesto (× 1,5), igual que en guerra, y el mantenimiento militar se mantiene en los porcentajes de guerra, también en paz.
- «Ducados que conservar (meses de ingresos)» (1; 0–24): sección 7. Más alto conserva más dinero y deja menos para gastar. «Mínimo de Ducados que conservar» (50; 50–10000): el dinero que conservar nunca baja de esto.
- «Proporción del presupuesto de construcción» (10%; 5–50%, pasos de 5%): el precio máximo de mejoras, canales y embarcaderos, y el margen para edificios públicos y urbanización (sección 7).
- «Gastar pronto con déficit (meses)» (0 = nunca; 0–240, pasos de 12): sección 7. Más edificios, pero la deuda llega antes y crece más.
- «Construir también con deudas» (desactivado): activado, no aplica las reglas de préstamos de la sección 7 y construye como siempre aunque haya préstamos.
- «Proporciones aparte del beneficio»: «Carreteras» (6%), «Mercados» (10%), «Urbanización» (10%), «Control» (4%; cada una 0–50%, en pasos de 1% hasta el 10% y después de 5%), «Educación», «Comida», «Salud», «Fe» (5% cada una; 0–30%) y «Tope de las cuentas» (60%; 30–90%), el resto en pasos de 5%: las cuentas de la sección 7. Con 0 no se aparta nada. Con Automatización de la corte en el juego, también está «Corte» (15%; 0–30%). Debajo de las cuatro primeras se ven lo ahorrado y el objetivo, para qué es (el botón de al lado muestra la ubicación en el mapa), cuánto falta todavía y por qué no se ahorra o no se empieza; pueblos y ciudades tienen una línea cada uno. Debajo del tope, la suma de las proporciones apartadas este mes.

### Comercio

- «Mercados nuevos» y «Traslado de mercados» (Desactivado; Ver recomendaciones, Automático): sección 6. «Comercio de los mercados», «Órdenes comerciales» y «Aranceles de exportación» (activados): sección 9.
- Ajustes de «Órdenes comerciales»: «Dejar también mis propias órdenes comerciales a este mod» (activado): sección 9. «Importar antes de las construcciones del mod» (activado): pide los materiales de un edificio recién iniciado antes de que su demanda llegue al mercado. «Bloquear las importaciones que faltan a las obras» (desactivado): mientras escasean, otros intercambios no desplazan estas importaciones.
- «Crear también órdenes comerciales de exportación» (desactivado): crea también órdenes de exportación de los bienes con un excedente que no procede de importaciones y con existencias para al menos 3 meses de demanda local. Usan «Beneficio mínimo de exportación» (0,25; de −0,5 a 1), «Proporción de comida para exportar» (50%; 0–100%) y «Meses de reservas de guerra» (6; 0–24).
- «Por bien»: elige para cada bien su «Fin del arancel» (cambia con cada pulsación) y si se permite la «Orden» (solo materiales de construcción). Una columna solo se puede cambiar mientras está activado un elemento que la usa. Los bienes con «Exportación» desactivada no salen de tus propios mercados por el comercio del mod (entre tus mercados siguen moviéndose), y el mod no crea órdenes de exportación para ellos. «Importación» hace lo mismo con los bienes que entran en tus propios mercados desde otros mercados y con las órdenes de importación.
- «Por mercado»: para cada mercado, «A cargo» (quién lleva su comercio) y los engranajes «Comercio» y «Trasladar». Un mercado con un engranaje desactivado queda fuera de ese elemento.

### Gabinete

[sección 15.](./cabinet)

### Presencia marítima

[sección 16.](./navy)

### Ubicaciones

- «Desarrollar primero», «Ubicaciones a desarrollar» y «Desarrollo según condiciones»: sección 10.
- «Ubicaciones excluidas»: el mod no actúa en las ubicaciones que elijas en el mapa (construcción, ORR, carreteras, mercados, urbanización, derechos urbanos, métodos de producción, cierre, tareas del gabinete). En la siguiente revisión mensual reabre allí los edificios que cerró y retira sus propias subvenciones.

## 13. Ajustes por tipo y por edificio, y los últimos candidatos

Las tres listas de la derecha de la página «Edificios».

- «Por tipo»: los tipos de edificios que posees. Se filtran por nombre, por botón de categoría (solo esa categoría) y con «Cambiados». Los engranajes «Ampliar», «Nuevo», «Mejorar», «Métodos» y «Cerrar» excluyen un tipo de un solo elemento cada uno (una columna se muestra mientras su elemento está activado).
- «Construcción», tipos productores: «Automático» → «Primero» → «Excluido». «Primero» amplía este tipo antes que los demás candidatos que pasan; «Excluido» lo deja fuera de toda la construcción automática (ampliación, mejoras, edificios nuevos). «Grupo» da a todos los tipos de la misma categoría los ajustes de este tipo.
- Tipos de control e infraestructura (Alguaciles y similares): «Automático» ⇔ «Excluido». Los Gobernadores locales y navales aparecen con «Manual» en lugar de un botón: el mod nunca los construye.
- Tipos públicos (no productores): «No permitido» → «Permitido» → «Prioridad» → «Excluido» (todos en No permitido por defecto). Con «No permitido», las cuentas de educación, comida, salud y fe (sección 7) siguen construyendo sus tipos; con «Excluido», tampoco ellas. Sección 8. Los ajustes de refuerzos o puertos también permiten edificios aptos. Se mantienen las exclusiones.
- «Cierre, subvenciones y destrucción» en «Por edificio» (con «Cierre y reapertura» o «Destrucción de niveles sobrantes» activado): tus edificios en estado «Cerrado», «Subvencionado» o «No rentable». Con el botón en «Excluido», este tipo de edificio en esta ubicación no se cierra, reabre, subvenciona ni destruye. El mod reabre el que cerró y retira su propia subvención.
- «Edificios excluidos»: los edificios que dejaste fuera de la construcción automática uno a uno. «Quitar» saca uno de la lista y el mod vuelve a contar con él. «Tipos excluidos donde ya no hay edificio»: tipos que excluiste en una ubicación donde ese edificio ya no está (allí no se construye nada de ese tipo); pulsa uno para volver a incluirlo.
- «Últimos candidatos»: los edificios de la última decisión y su resultado. También aparecen los que están en construcción. No aparecen los tipos nuevos en una ubicación, las ORR, las carreteras, los canales ni otras obras. El botón de una fila, «Automático» ⇔ «Excluido», vale solo para este tipo de edificio en esta ubicación.
- Resultados: No se puede construir (comprobación del juego) / Esperando registros / Sin valor esperado (valor 0 o menos) / Amortización demasiado larga / Faltan bienes / Faltan trabajadores / Aplazado este mes (pasó, pero el presupuesto, la cantidad por mercado o las obras simultáneas no dejaron sitio) / Iniciado / En construcción / Límite de edificios (con «Respetar el límite de edificios» activado, o la ubicación está en el frente).

## [Investigación](./research)

Abre la lista de avances para ver una sugerencia o dejar que el MOD actualice la cola.
