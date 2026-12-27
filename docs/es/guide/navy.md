---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-navy"
chapterGroup: "Sistemas opcionales"
chapterCode: "08"
chapterLead: "Planificación de presencia marítima, patrullas delegadas, almirantes, mejoras y construcción naval."
glanceKey: "navy"
---

# Presencia marítima

::: warning Aviso de automatización de paneles
Crear patrullas y pedir barcos abre y cierra brevemente el panel «Objetivos» o el de reclutamiento durante unos segundos. Deja las patrullas y la construcción naval en **Desactivado** si te interrumpe.
:::

<FlowChartOps kind="navy" />

### De un vistazo: valores y límites de presencia marítima

| Ajuste / regla | Inicio | Notas |
| --- | --- | --- |
| **Objetivo / horizonte** | `90` / `60 m` | Horizonte fijo; ordena base fiscal → comercio |
| **Desacoplar barcos dañados** | Barco `< 50%` / Media `< 90%` | `0%` desactiva; calma = total, brava = mitad de mes |
| **Relevar almirantes (diferencia)** | `0` (nunca) | Rango `10–50` (sugerido `20`); sin rey ni heredero |
| **Pesos de barco** | Ligero `100` / Galera `0` / Pesado `0` | Galeras opcionales; nunca transportes |
| **Límites de marineros** | `50%` reposición / `50%` reserva | Solo para flotas delegadas |
| **Manten. mín. armada (patrulla)** | `100%` | En paz con patrulla delegada y manten. del mod |
| **Guerra / preparación** | Suspender todo | Retira flotas de patrullas; pausa obras, mejoras y almirantes |

<ZoomShot src="/screenshots/navy_spanish.jpg" alt="Página de presencia marítima" caption="Página de presencia marítima" />

::: tip Referencia técnica
Condiciones exactas, fórmulas, umbrales y casos límite: [Objetivos de presencia marítima, desgaste y límites](/es/reference/conditions-and-formulas#optional-systems) · [Diagnóstico y solución](/es/reference/troubleshooting) · [Compatibilidad y API (v5)](/es/reference/api-and-compatibility)
:::

## 16. Presencia marítima (desactivada por defecto)

La página «Presencia marítima»; «Revisión mensual» la activa. Una propuesta por sí sola no da órdenes ni cuesta nada.

- <strong>Dónde</strong>: cada mes, las provincias marítimas accesibles desde tus puertos se ordenan por la base fiscal que aportaría un mejor control y después por el comercio de tus propios mercados (los de otros países, solo si lo eliges). Cada fila muestra el valor más bajo, los barcos necesarios para subir y para mantener el objetivo (90) y una propuesta. En mar abierto los barcos se desgastan, y hay que sustituir a los que se reparan en puerto, así que hacen falta más barcos. Solo se construyen barcos nuevos para los mares cuyos ingresos previstos superan su coste y mantenimiento, y para los marcados con «Prioridad»; «Flota actual» indica los mares que usan solo los barcos que ya tienes. «Prioridad» y «Excluido» los decides tú. Para una provincia donde los barcos se desgastan más rápido de lo que los puertos los reparan («Mar muy brava») no se construyen barcos salvo que la marques con «Prioridad»; donde quedan zonas en calma, solo se mantienen esas («Solo en calma»). Cuando hay un puerto mejor, vuelve a entrar en el plan. Si otro mod cambia las reglas de la presencia marítima o del desgaste de los barcos, el mod calcula con los valores cambiados.
- <strong>Qué flotas</strong>: solo las que pones en «Delegar». Las flotas que formas siguen siendo tuyas hasta que las delegues; las que llevan transportes no se pueden delegar de nuevas. Si mueves una flota delegada, la sacas de su patrulla, le das otra misión, la divides o la fusionas, el mod la devuelve al trabajo según sus reglas, como muy tarde al mes siguiente. Las flotas separadas y aquella con la que se fusionó también las lleva el mod. Para usar una flota tú, desactiva «Delegar». «Separar ligeros» pasa los barcos ligeros de una flota delegada en un puerto propio a una flota nueva que lleva el mod. La delegación vale solo en esta partida y termina al desactivar «Revisión mensual» (se conserva al desactivar el mod). El mod nunca pone ni quita flotas de la reserva.
- <strong>Patrullas</strong>: con «Patrullas» (desactivado) activado, las flotas delegadas sin órdenes patrullan en paz los mares propuestos. Si un mar no tiene patrulla, el mod la crea. Cuando un mar alcanza su objetivo, los barcos sobrantes pasan al siguiente; si solo hay una flota, se divide por la mitad. Una flota en un mar que solo rinde por el comercio, o no lo suficiente para sus barcos, se va antes del objetivo si un mar más alto del plan necesita barcos. Una flota dañada que se queda en el mar sin patrulla va a puerto a repararse. Una flota reparada en puerto sale hacia mares en calma cuando está del todo lista; hacia mares bravos sale a mitad de mes, cuando está lo bastante reparada para estar en el mar al empezar el siguiente (la presencia marítima la deciden las flotas que están en el mar en ese momento). Al desactivarlo, solo se retiran las flotas enviadas por el mod.
- <strong>Barcos dañados</strong>: cuando una flota delegada tiene un barco por debajo de «Desacoplar barcos en estado inferior al» (50%), o su media baja del 90%, solo los barcos dañados pasan a una flota aparte. Esa flota se repara en puerto y luego vuelve a la patrulla del mismo mar; los barcos sanos siguen en el mar. Con 0% nunca se separan.
- <strong>Paneles que se abren solos</strong>: para crear patrullas y preparar los pedidos de barcos, el mod abre «Objetivos» o el panel de reclutamiento durante unos segundos, cambia un momento el modo de mapa y vuelve a cerrar el panel. No mueve el ratón ni usa el teclado. Solo ocurre cuando hace falta: al reanudar la partida tras cargar, tras activarlo y cerrar todas las ventanas, y en la actualización periódica (cada año, o cada mes). Mientras la partida avanza, un panel abierto puede cerrarse y las unidades seleccionadas se deseleccionan. En pausa, el mod espera. Si abres tú el panel de reclutamiento, los pedidos del mod se detienen hasta que vuelva a abrir el panel por sí mismo. Si te molesta, no actives las patrullas ni la construcción de barcos. Si otro mod cambia la pantalla «Objetivos», solo uno de los dos surte efecto; crea entonces las patrullas a mano y las flotas delegadas se unirán a ellas. Si el panel se cerró antes de terminar o una flota necesita un nuevo destino, puede volver a abrirse el mes siguiente, sea cual sea el intervalo.
- <strong>Almirantes</strong>: «Almirantes» (desactivado) cubre en paz los mandos vacíos: primero por habilidad diplomática y luego por habilidades y rasgos que ayudan a la velocidad, el mantenimiento y las reparaciones en el mar. El gobernante y el heredero quedan excluidos salvo que los pongas en «Permitir» o «Priorizar». Una flota en reparación no recibe almirante hasta que esté lista. Con un valor en «Relevar almirantes con diferencia de» (Nunca), una vez al año se releva a un almirante si el mejor candidato lo supera al menos en esa diferencia (sin importar quién lo eligió); 20 es un buen comienzo.
- <strong>Mejoras y puertos</strong>: «Mejora de barcos» (desactivado) mejora en paz un barco cada vez en un puerto propio. Si ninguna flota sin órdenes tiene un barco que mejorar, se llama a puerto a las flotas que patrullan, de una en una, y después vuelven a patrullar. «Priorizar puertos y marineros» (desactivado) inicia como mucho un edificio portuario al mes; si a las patrullas les faltan marineros, van primero los que los aumentan.
- <strong>Barcos nuevos</strong>: con «Construcción naval» (desactivado) activado, en paz se piden los barcos que faltan a las patrullas en los espacios de astillero libres, dentro de la reserva y de los límites de marineros. Se unen a la flota delegada en patrulla que más los necesita. Mientras está activado, la «Construcción de armadas» del juego queda desactivada y vuelve al desactivarlo; la página muestra su estado. Recluta tú los barcos de guerra y de transporte. «Barcos sugeridos para patrullas» pondera las clases: Barco ligero 100, Galera 0, Barco pesado 0; «Permitir galeras si no se pueden construir barcos ligeros» (desactivado). Nunca se piden transportes.
- <strong>Límites</strong>: «Límite mensual de marineros» (50% de la reposición mensual, contando solo las flotas delegadas), «Proporción de marineros en reserva» (50% tras construir o mejorar), «Mantenimiento mínimo de la armada en patrulla» (100%; solo en paz, mientras patrulla una flota delegada y el mod fija el mantenimiento militar).
- <strong>Guerra</strong>: en guerra, o mientras «Preparación para la guerra» está activada, las flotas que añadió el mod dejan esas patrullas, y no se piden ni mejoran barcos ni se nombran almirantes.
