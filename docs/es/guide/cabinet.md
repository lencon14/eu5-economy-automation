---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-cabinet"
chapterGroup: "Sistemas opcionales"
chapterCode: "07"
chapterLead: "Hasta 20 acciones ordenadas para asientos delegados y cobertura de puestos vacantes."
glanceKey: "cabinet"
---

# Gabinete

<FlowChartOps kind="cabinet" />

### De un vistazo: orden recomendado de 17 tareas

| # | Acción | Inicio | Fin | Urgente / tope |
| --- | --- | --- | --- | --- |
| 1 | Reforzar Gobierno | `< 52` *(tribus `< 36`)* | `56` *(tribus `44`)* | Urgente `30` *(tribus `20`)* |
| 2 | Estabilizar país | `< 0` | `2` | Urgente `-25` |
| 3 | Esfuerzo de recuperación | Prosperidad `≤ -10%` | `0%` | Tope `2` puestos |
| 4 | Confrontación con los rebeldes | Progreso `≥ 50%` | `40%` | Sin descanso `≥ 75%` |
| 5 | Estamento apaciguado | Satisfacción `< 45%` | `50%` | `< 25%` a tasa mín. si mod |
| 6 | Integrar provincia | Conquistada | Integrada | Tope `10` puestos |
| 7 | Aumentar el control provincial | `máx − ctrl ≥ 10%` | Máximo | Tope `1` *(país)* |
| 8 | Colonizar Tribus | `≥ 1,000` | `< 500` | Omitido en nómadas |
| 9 | Asimilar comunidades en nuestra cultura | No núcleo | Núcleo / `95%` | Tope `1` puesto |
| 10 | Convertir provincia | Bajo objetivo | `95%` | Tope `2` puestos |
| 11 | Reducir Agotamiento bélico | `3` guerra / `6` paz | `< 2` | Urgente `8` |
| 12 | Reducir inflación | `≥ 2%` | `1%` | Descanso `1 a.` |
| 13–17 | Preocup. / Inst. / Urban. / Dipl. / Desarr. | Disponible | — | Desarr. tope `10` |

<ZoomShot src="/screenshots/cabinet_spanish.jpg" alt="Gabinete" caption="Gabinete" />

::: tip Referencia técnica
Condiciones exactas, fórmulas, umbrales y casos límite: [Tabla de las 17 tareas del gabinete y esperas](/es/reference/conditions-and-formulas#optional-systems) · [Diagnóstico y solución](/es/reference/troubleshooting) · [Compatibilidad y API (v6)](/es/reference/api-and-compatibility)
:::

## 15. Gabinete (desactivado por defecto)

Con «Trabajo del gabinete» (desactivado) activado en la página «Gabinete», el mod da trabajo al gabinete. Mientras está desactivado, «Quién decide cuando no lo hace el mod» ofrece «Juego» (su automatización «Gabinete») o «A mano».

- Con el mod, en esta página se fijan los puestos y las prioridades. Para cada puesto eliges «Mod» (sigue las prioridades), «Solo esta tarea» (una tarea a tu elección) o «Excluido» (no se toca). Si cambias la tarea de un puesto en «Mod», el mod la decide de nuevo según las prioridades al empezar el mes siguiente. Una tarea que no está entre las prioridades se detiene, aunque tenga una duración fija; para mantenerla, pon el puesto en «Excluido». Nunca se sustituye a ningún miembro. Solo se delegan los 12 primeros puestos. Los demás son manuales.
- Prioridades: hasta 20 de las 81 acciones del gabinete del juego, en tu orden. Una vez al mes las tareas se cubren de arriba abajo; la que no hace falta ahora deja su puesto a la siguiente. Las acciones que tu país aún no puede usar se pueden elegir de antemano. En muchas puedes cambiar cuándo empiezan y terminan, el número de puestos y «Lugares» (cuáles van primero), y puedes elegir la cultura de asimilación y la religión que difundir. Fomentar migración lleva gente al Pueblo más cercano a los 30 mil habitantes que requiere una Ciudad, un Pueblo tras otro («Pueblos cerca de ser Ciudad»; un Pueblo que ya llegó, que apenas creció en un año o que ya no puede ser Ciudad descansa 5 años), o adonde más margen hay de capacidad poblacional y de control («Primero donde haya más espacio»).
- Orden recomendado, con inicio y fin. Tareas cortas, pero que no se arreglan sin un puesto: Reforzar Gobierno (poder gubernamental por debajo de 52, hasta 56; tribus 36 y 44); Estabilizar país (estabilidad por debajo de 0, hasta 2); Esfuerzo de recuperación (una ubicación con −10% de prosperidad o menos, hasta 0); Confrontación con los rebeldes (rebeldes al 50%, hasta el 40%); Estamento apaciguado (satisfacción por debajo del 45%, hasta el 50%). Tareas largas que no avanzan sin un puesto: Integrar provincia (provincias conquistadas); Aumentar el control provincial; Colonizar Tribus (desde 1000 miembros de tribus en una provincia, hasta menos de 500); Asimilar comunidades en nuestra cultura; Convertir provincia. Lo que llega solo con el tiempo: Reducir Agotamiento bélico (desde 3 en guerra o 6 en paz, hasta bajar de 2); Reducir inflación (desde el 2%, hasta el 1%); Aliviar preocupaciones; Promover instituciones. Al final: Fomentar la urbanización; Esfuerzos diplomáticos; Desarrollar provincia (primero tus ubicaciones a desarrollar, luego las mejores provincias).
- Reparto de los puestos: cada tarea con algo que hacer recibe un puesto, por orden, antes de que otra reciba el segundo («Primero un puesto por tarea», activado). El primer día de cada mes se revisan todas las tareas. Cuando una más alta tiene algo que hacer, toma primero a un miembro libre, luego un segundo puesto y luego el puesto de la tarea más baja. Lo logrado se conserva, pero una conversión no puede volver a empezar por encima del 95%. Al llegar a su valor «Urgente en» (poder gubernamental 30, tribus 20; agotamiento bélico 8; estabilidad −25), una tarea toma un puesto antes del orden.
- Reforzar Gobierno, Estabilizar país, Confrontación con los rebeldes, Reducir Agotamiento bélico y Reducir inflación descansan un año cuando un año con puesto no ha mejorado nada. No descansan al llegar al valor urgente ni mientras los rebeldes estén al 75% o más.
- Aumentar el control provincial: el puesto va a una provincia cuyo control está al menos 10 puntos («Margen de subida») por debajo de su propio máximo y que no llegaría sola en un año. En el máximo se devuelve el puesto; «Mantener el puesto» lo deja allí.
- Estamento apaciguado: mientras el mod fija las tasas fiscales, solo recibe un puesto el estamento al que ni el impuesto mínimo lleva al 25% de satisfacción. «Solo esta tarea» no sigue esta regla.
- «Hasta dónde»: la asimilación sigue hasta que el lugar sea núcleo o hasta un porcentaje a tu elección, la conversión hasta un porcentaje (95%). Ambos se ajustan del 50% al 100%.
- Cada tarea va al miembro con mejor nivel en la habilidad que usa; también cuenta su eficiencia del gabinete personal.
- La asimilación y la conversión omiten las provincias con una ubicación excluida, y se detienen si excluyes una después. Otros trabajos se detienen cuando las ubicaciones que dejas al mod en esa provincia o zona ya no los necesitan (un trabajo de duración fija sigue hasta el final). Una provincia cuyo porcentaje apenas cambia en un año descansa 5 años. No se envía a nadie fuera de una provincia con una ubicación a desarrollar o excluida.
- «Cubrir puestos vacíos» (activado): un puesto sin miembro recibe al mejor personaje disponible (cuentan también los rasgos; generales y almirantes conservan su cargo). Si nadie puede servir, se contrata a un miembro de la corte, como mucho uno al mes, mientras tengas 30 o más de influencia política. «Priorizar personajes de la Corona» (desactivado) compara primero a los personajes aptos de la Corona.
- Partidas anteriores: un orden del gabinete que nunca cambiaste pasa a ser el nuevo recomendado; uno que cambiaste se conserva, con 10 lugares más.
