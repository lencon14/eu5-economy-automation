---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-navy"
chapterGroup: "Systèmes optionnels"
chapterCode: "08"
chapterLead: "Planification de présence maritime, patrouilles confiées, amiraux, améliorations et construction navale."
glanceKey: "navy"
---

# Présence maritime

::: warning Avis sur l'automatisation des panneaux
La création de patrouilles et la construction navale ouvrent et referment brièvement les panneaux « Objectifs » ou de recrutement pendant quelques secondes. Laissez les patrouilles et la construction navale **désactivées** si cela vous gêne.
:::

<FlowChartOps kind="navy" />

### En bref : valeurs par défaut et plafonds maritimes

| Réglage / Règle | Défaut | Notes |
| --- | --- | --- |
| **Cible / horizon** | `90` / `60 mois` | Horizon fixe ; classe assiette → commerce |
| **Seuil de dégâts** | Navire `< 50%` / Moy. `< 90%` | `0%` coupe division ; calme = totale, rude = mi-mois |
| **Écart d'amiral** | `0` (ne remplace pas) | Plage `10–50` (sugg. `20`) ; dirigeant/héritier exclus |
| **Poids des navires** | Léger `100` / Galère `0` / Lourd `0` | Galères en secours optionnel ; jamais de transports |
| **Plafonds de marins** | `50%` renouv. mens. / `50%` rés. | Flottes confiées uniquement |
| **Maintenance min. (patrouilles)** | `100%` | En paix si flottes patrouillent et mod gère militaire |
| **Guerre / Préparation** | Tout suspendre | Retire les flottes des patrouilles ; stoppe navires et amiraux |

<ZoomShot src="/screenshots/navy_french.jpg" alt="Page Présence maritime" caption="Page Présence maritime" />

::: tip Référence technique
Conditions exactes, formules, seuils et cas particuliers : [Cibles de présence maritime, usure et plafonds](/fr/reference/conditions-and-formulas#optional-systems) · [Diagnostics et dépannage](/fr/reference/troubleshooting) · [Compatibilité et API (v5)](/fr/reference/api-and-compatibility)
:::

## 16. Présence maritime (désactivée par défaut)

La page « Présence maritime » ; « Révision mensuelle » l'active. Une proposition seule ne donne aucun ordre et ne coûte rien.

- <strong>Où</strong> : chaque mois, les provinces maritimes accessibles depuis vos ports sont classées selon l'assiette fiscale qu'apporterait un meilleur contrôle, puis selon le commerce de vos propres marchés (ceux d'autres pays seulement si vous le choisissez). Chaque ligne montre la valeur la plus basse, les navires nécessaires pour atteindre puis garder la cible (90) et une proposition. En haute mer, les navires s'usent, et il faut remplacer ceux qui sont en réparation au port : il en faut donc davantage. De nouveaux navires ne sont construits que pour les mers dont le revenu attendu dépasse leur coût et leur maintenance, et pour celles marquées « Priorité » ; « Flotte actuelle » signale les mers qui n'utilisent que vos navires existants. « Priorité » et « Exclu » dépendent de vous. Pour une province où les navires s'usent plus vite que les ports ne les réparent (« Mer trop rude »), aucun navire n'est construit sauf si vous la marquez « Priorité » ; s'il y reste des zones calmes, seules celles-ci sont tenues (« Zones calmes »). Quand un meilleur port existe, elle est de nouveau prévue. Si un autre mod change les règles de la présence maritime ou l'usure des navires, le mod calcule avec les valeurs changées.
- <strong>Quelles flottes</strong> : seulement celles que vous mettez sur « Confier ». Les flottes que vous formez restent à vous tant que vous ne les confiez pas ; celles qui ont des transports ne peuvent pas être nouvellement confiées. Si vous déplacez une flotte confiée, la retirez de sa patrouille, lui donnez une autre mission, la divisez ou la fusionnez, le mod la remet au travail selon ses règles, au plus tard le mois suivant. Les flottes détachées et celle dans laquelle elle a fusionné sont aussi gérées par le mod. Pour utiliser une flotte vous-même, désactivez « Confier ». « Détacher les légers » place les vaisseaux légers d'une flotte confiée, dans un port à vous, dans une nouvelle flotte gérée par le mod. Ce choix ne vaut que pour cette sauvegarde et prend fin quand vous désactivez « Révision mensuelle » (il reste si vous désactivez le mod). Le mod ne désarme ni ne réarme jamais une flotte.
- <strong>Patrouilles</strong> : une fois « Patrouilles » (désactivé) activé, les flottes confiées sans ordre patrouillent en temps de paix dans les mers proposées. Si une mer n'a pas de patrouille, le mod en crée une. Une fois l'objectif d'une mer atteint, les navires en trop passent à la suivante ; une flotte seule est divisée en deux. Une flotte dans une mer qui ne rapporte que par le commerce, ou pas assez pour ses navires, part avant l'objectif si une mer mieux placée dans le plan a besoin de navires. Une flotte endommagée restée en mer sans patrouille est envoyée au port pour réparation. Une flotte réparée au port part vers les mers calmes une fois tout à fait remise ; vers les mers rudes, elle part au milieu du mois, dès que son état lui permet d'être en mer au début du suivant (la présence maritime dépend des flottes en mer à ce moment-là). La désactivation ne retire que les flottes envoyées par le mod.
- <strong>Navires endommagés</strong> : quand une flotte confiée a un navire sous « Détacher les navires en état inférieur à » (50%), ou que sa moyenne est sous 90%, seuls les navires endommagés sont placés dans une flotte à part. Elle est réparée au port puis revient à la patrouille de la même mer ; les navires intacts restent en mer. À 0%, rien n'est détaché.
- <strong>Panneaux qui s'ouvrent seuls</strong> : pour créer les patrouilles et préparer les commandes de navires, le mod ouvre « Objectifs » ou le panneau de recrutement pendant quelques secondes, change brièvement le mode de carte, puis referme le panneau. Il ne déplace pas la souris et n'utilise pas le clavier. Cela n'arrive que si nécessaire : à la reprise de la partie après un chargement, après l'activation et la fermeture de toutes les fenêtres, et à la mise à jour régulière (chaque année, ou chaque mois). Pendant que la partie tourne, un panneau ouvert peut se fermer et les unités sélectionnées sont désélectionnées. En pause, le mod attend. Si vous ouvrez vous-même le panneau de recrutement, les commandes du mod s'arrêtent jusqu'à ce qu'il rouvre le panneau de lui-même. Si cela vous gêne, n'activez ni les patrouilles ni la construction navale. Si un autre mod modifie l'écran « Objectifs », un seul des deux prend effet ; créez alors les patrouilles vous-même, les flottes confiées les rejoindront. Si le panneau a été fermé avant la fin ou si une flotte a besoin d'une nouvelle destination, il peut s'ouvrir de nouveau le mois suivant, quel que soit l'intervalle.
- <strong>Amiraux</strong> : « Amiraux » (désactivé) pourvoit en paix les commandements vacants : d'abord l'aptitude diplomatique, puis les aptitudes et traits utiles à la vitesse, à la maintenance et aux réparations en mer. Le dirigeant et l'héritier sont exclus sauf si vous les mettez sur « Autoriser » ou « Privilégier ». Une flotte en réparation ne reçoit pas d'amiral avant d'être remise en état. Avec une valeur dans « Remplacer un amiral si l'écart atteint » (Jamais), une fois par an, un amiral est remplacé si le meilleur candidat le dépasse d'au moins cet écart (quelle que soit la personne qui l'a choisi) ; 20 est un bon début.
- <strong>Améliorations et ports</strong> : « Amélioration des navires » (désactivé) améliore en paix un navire à la fois dans un port à vous. Si aucune flotte sans ordre n'a de navire à améliorer, les flottes en patrouille sont appelées au port une par une, puis repartent en patrouille. « Privilégier les ports et les marins » (désactivé) lance au plus un bâtiment portuaire par mois ; si les patrouilles manquent de marins, ceux qui en ajoutent passent d'abord.
- <strong>Nouveaux navires</strong> : une fois « Construction navale » (désactivé) activé, les navires qui manquent aux patrouilles sont commandés en temps de paix dans les emplacements de chantier libres, dans la limite de la réserve et des marins. Ils rejoignent la flotte confiée en patrouille qui en manque le plus. Tant que l'option est activée, la « Construction navale » du jeu est coupée, puis rétablie quand vous la désactivez ; la page montre son état. Recrutez vous-même les navires de guerre et de transport. « Navires proposés pour les patrouilles » pondère les classes : Vaisseau léger 100, Galère 0, Vaisseau lourd 0 ; « Autoriser les galères si aucun vaisseau léger ne peut être construit » (désactivé). Les transports ne sont jamais commandés.
- <strong>Limites</strong> : « Plafond mensuel de marins » (50% du renouvellement mensuel, en ne comptant que les flottes confiées), « Part de marins en réserve » (50% après construction ou amélioration), « Maintenance minimale des flottes en patrouille » (100% ; seulement en paix, quand une flotte confiée patrouille et que le mod règle la maintenance militaire).
- <strong>Guerre</strong> : en guerre, ou tant que « Préparation à la guerre » est activé, les flottes ajoutées par le mod quittent ces patrouilles, et aucun navire n'est commandé ou amélioré ni aucun amiral nommé.
