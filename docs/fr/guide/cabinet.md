---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-cabinet"
chapterGroup: "Systèmes optionnels"
chapterCode: "07"
chapterLead: "Jusqu'à 20 actions ordonnées pour les sièges confiés et remplacement des postes vacants."
glanceKey: "cabinet"
---

# Conseil

<FlowChartOps kind="cabinet" />

### En bref : ordre recommandé des 17 actions du conseil

| # | Action | Début | Fin | Urgent / Sièges |
| --- | --- | --- | --- | --- |
| 1 | Renforcer le Gouvernement | `< 52` *(tribus `< 36`)* | `56` *(tribus `44`)* | Urgent `30` *(tribus `20`)* |
| 2 | Stabiliser le Pays | `< 0` | `2` | Urgent `-25` |
| 3 | Effort de récupération | Prospérité `≤ -10%` | `0%` | Plaf. `2` sièges |
| 4 | Répression des rebelles | Progrès `≥ 50%` | `40%` | Sans repos `≥ 75%` |
| 5 | Apaiser l'Ordre | Satisfaction `< 45%` | `50%` | `< 25%` impôt min. si mod |
| 6 | Intégrer une Province | Conquise | Intégrée | Plaf. `10` sièges |
| 7 | Renforcer le Contrôle | `max − contr. ≥ 10%` | Max atteint | Plaf. `1` *(pays)* |
| 8 | Coloniser les Tribaux | `≥ 1 000` | `< 500` | Omis si nomade |
| 9 | Assimiler dans notre Culture | Non légitime | Légitime / `95%` | Plaf. `1` siège |
| 10 | Convertir une Province | Sous la cible | `95%` | Plaf. `2` sièges |
| 11 | Réduire la Lassitude | `3` guerre / `6` paix | `< 2` | Urgent `8` |
| 12 | Réduire l'Inflation | `≥ 2%` | `1%` | Repos 1 an si bloqué |
| 13–17 | Inquiétudes / Inst. / Urban. / Dip. / Dével. | Disponible | — | Dével. plaf. `10` |

<ZoomShot src="/screenshots/cabinet_french.jpg" alt="Conseil" caption="Conseil" />

::: tip Référence technique
Conditions exactes, formules, seuils et cas particuliers : [Tableau des 17 actions du conseil et temps de repos](/fr/reference/conditions-and-formulas#optional-systems) · [Diagnostics et dépannage](/fr/reference/troubleshooting) · [Compatibilité et API (v6)](/fr/reference/api-and-compatibility)
:::

## 15. Conseil (désactivé par défaut)

Avec « Travail du conseil » (désactivé) activé sur la page « Conseil », le mod donne ses tâches au conseil. Tant qu'il est désactivé, « Qui décide quand le mod ne le fait pas » propose « Jeu » (son automatisation « Conseil ») ou « À la main ».

- Avec le mod, cette page règle les sièges et les priorités. Pour chaque siège, vous choisissez « Mod » (il suit les priorités), « Cette tâche seule » (une tâche de votre choix) ou « Exclu » (laissé tel quel). Si vous changez la tâche d'un siège sur « Mod », le mod en décide à nouveau selon les priorités au début du mois suivant. Une tâche absente des priorités est arrêtée, même si elle a une durée fixe ; pour la garder, mettez le siège sur « Exclu ». Aucun membre n'est jamais remplacé. Seuls les 12 premiers sièges sont délégables. Les suivants restent manuels.
- Priorités : jusqu'à 20 des 81 actions de conseiller du jeu, dans votre ordre. Une fois par mois, les tâches sont pourvues en partant du haut ; celle qui est inutile pour l'instant laisse son siège à la suivante. Les actions encore indisponibles peuvent être choisies d'avance. Pour beaucoup, vous réglez le début et la fin, le nombre de sièges et les « Lieux » (lesquels passent d'abord) ; la culture d'assimilation et la religion à répandre se choisissent aussi. Encourager la Migration envoie des gens soit vers la ville la plus proche des 30 000 habitants qu'exige une cité, une ville après l'autre (« Villes proches du rang de Cité » ; une ville qui y est arrivée, qui n'a guère grandi en un an ou qui ne peut plus devenir cité se repose 5 ans), soit là où la place en capacité démographique et en Contrôle est la plus grande (« Le plus de place d'abord »).
- Ordre recommandé, avec début et fin. Vite terminées, mais rien ne s'arrange sans siège : Renforcer le Gouvernement (Pouvoir gouvernemental sous 52, jusqu'à 56 ; tribus 36 et 44) ; Stabiliser le Pays (Stabilité sous 0, jusqu'à 2) ; Effort de récupération (un lieu à −10% de Prospérité ou moins, jusqu'à 0) ; Répression des rebelles (rebelles à 50%, jusqu'à 40%) ; Apaiser l'Ordre (satisfaction sous 45%, jusqu'à 50%). Longues tâches qui n'avancent pas sans siège : Intégrer une Province (provinces conquises) ; Renforcer le Contrôle des provinces ; Coloniser les Tribaux (dès 1 000 tribaux dans une province, jusqu'à moins de 500) ; Assimiler des Groupes sociaux dans notre Culture ; Convertir une Province. Ce qui vient seul avec le temps : Réduire la Lassitude de guerre (dès 3 en guerre ou 6 en paix, jusqu'à moins de 2) ; Réduire l'Inflation (dès 2%, jusqu'à 1%) ; Apaiser les inquiétudes ; Promouvoir les Institutions. En dernier : Encourager l'urbanisation ; Efforts diplomatiques ; Développer une Province (d'abord vos lieux à développer, puis les meilleures provinces).
- Partage des sièges : chaque tâche qui a quelque chose à faire reçoit un siège, dans l'ordre, avant qu'une autre en reçoive un deuxième (« D'abord un siège par tâche », activé). Le premier de chaque mois, toutes les tâches sont réexaminées. Quand une tâche plus haute a quelque chose à faire, elle prend d'abord un membre inoccupé, puis un deuxième siège, puis le siège de la tâche la plus basse. Ce qui est acquis reste, mais une conversion ne peut pas reprendre au-delà de 95%. À sa valeur « Urgent à » (Pouvoir gouvernemental 30, tribus 20 ; Lassitude de guerre 8 ; Stabilité −25), une tâche prend un siège avant l'ordre.
- Renforcer le Gouvernement, Stabiliser le Pays, Répression des rebelles, Réduire la Lassitude de guerre et Réduire l'Inflation se reposent un an quand un an de siège n'a rien amélioré. Elles ne se reposent pas à la valeur urgente, ni tant que les rebelles sont à 75% ou plus.
- Renforcer le Contrôle des provinces : le siège va à une province dont le Contrôle est au moins 10 points (« Marge de hausse ») sous son propre maximum et qui n'y arriverait pas seule en un an. Au maximum, le siège est rendu ; « Garder le siège » l'y laisse.
- Apaiser l'Ordre : tant que le mod fixe les taux d'imposition, seul un ordre que même l'impôt le plus bas n'amène pas à 25% de satisfaction reçoit un siège. « Cette tâche seule » ne suit pas cette règle.
- « Jusqu'où » : l'assimilation continue jusqu'à ce que le lieu devienne légitime ou jusqu'à une part de votre choix, la conversion jusqu'à une part (95%). Les deux se règlent de 50% à 100%.
- Une tâche revient au membre le plus doué dans l'aptitude qu'elle utilise ; son efficacité du conseil personnelle compte aussi.
- L'assimilation et la conversion écartent les provinces ayant un lieu exclu, et s'arrêtent si vous en excluez un plus tard. Les autres tâches s'arrêtent quand les lieux que vous laissez au mod dans cette province ou contrée n'en ont plus besoin (une tâche à durée fixe va jusqu'à son terme). Une province dont la part bouge à peine en un an se repose 5 ans. Personne n'est envoyé hors d'une province ayant un lieu à développer ou un lieu exclu.
- « Sièges vacants à pourvoir » (activé) : un siège sans membre reçoit le meilleur personnage disponible (les traits comptent aussi ; généraux et amiraux gardent leur poste). Si personne ne convient, un courtisan est engagé, au plus un par mois, tant que vous avez 30 d'influence politique ou plus. « Privilégier les personnages de la Couronne » (désactivé) compare d'abord les personnages éligibles de la Couronne.
- Anciennes sauvegardes : un ordre du conseil jamais modifié devient le nouvel ordre recommandé ; un ordre modifié est conservé, avec 10 places de plus.
