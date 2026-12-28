---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-pm"
chapterGroup: "Spécification"
chapterCode: "02"
chapterLead: "Changement hebdomadaire vers les techniques plus rentables, emplacement par emplacement."
glanceKey: "overview_pm"
---

# Automatisation de l'économie : spécification

<FlowChart kind="loop" />

### En bref : fréquence et techniques de production

| Système / Règle | Fréquence / Seuil | Notes |
| --- | --- | --- |
| **Examen mensuel complet** | 1er de chaque mois | Lance tous les modules actifs ; coupe l'automatisation correspondante du jeu |
| **Examen quotidien en plus** | Jours 1–20 (`bp_api_cadence_mode = 1`) | Bâtiments rentables ordinaires seuls ; exige `Trésorerie > réserve + coût typique` |
| **Revue des techniques** | Tous les 7 jours + à l'activation | Par emplacement ; continue en dette et en guerre |
| **Seuil de changement** | `> max(0,02 ; 10% × max(|meill.|, |act.|))` | Inclut les bâtiments à profit `0` et les techniques verrouillées |
| **Attente des intrants** | Pénurie `> 5%` ET stock `< 12 mois` | Les bâtiments à l'arrêt peuvent viser un intrant rare non épuisé |
| **Frein sur 6 tables** | Pénurie dans l'une des 6 dernières tables | Max 1 changement au 1er intervalle, puis selon l'offre excédentaire |

<FlowChart kind="pm" />

::: tip Référence technique
Conditions exactes, formules, seuils et cas particuliers : [Fréquence et techniques de production](/fr/reference/conditions-and-formulas#cadence) · [Diagnostics et dépannage](/fr/reference/troubleshooting) · [Compatibilité et API (v6)](/fr/reference/api-and-compatibility)
:::

Ce que le mod examine et quand, comment il décide et agit ; le sens de chaque élément de la fenêtre des réglages, et l'effet d'un changement.

## 1. Quand il agit et ce qu'il fait

- Agit seulement si « Construire et améliorer automatiquement » est activé (fenêtre des réglages) : un examen complet une fois par mois et, par défaut, des examens des bâtiments entre les mois (point suivant). Sinon, le mod ne lance rien ; il finit seulement de rendre ce qu'il avait pris (section 12).
- L'« Évaluation des chantiers » ajoute des examens entre les mois ; Quotidienne par défaut (Mensuelle : aucun ; À la fin des travaux : après achèvement ou annulation de la construction d’un bâtiment ; Quotidienne : dès la fin de la lecture précédente). Ces examens ne revoient que les bâtiments rentables ordinaires, jusqu'au jour 20, dans le même budget du mois et les mêmes limites. Seulement si la Trésorerie dépasse la réserve plus un coût typique de construction et s'il reste au moins un coût typique de construction dans le budget du mois. O.C.R. et projets à long terme restent mensuels ; les techniques de production sont revues chaque semaine (section 2). Effectif dès le mois suivant.
- À chaque examen mensuel, il désactive les automatisations « Bâtiments » et « Développer automatiquement les bâtiments » du jeu. Il désactive aussi « O.C.R. » et « Développement automatique des O.C.R. » tant que « Développement des O.C.R. » est activé, « Techniques de production » tant que celles du mod sont activées, et, si les options des sections 9, 15 et 16 sont activées, respectivement « Fermer et ouvrir les Bâtiments », « Subventionner les Bâtiments », « Solde » (ainsi que la frappe de monnaie automatique et le réglage automatique des taux d'imposition par ordre), « Gestion des crédits », « Droits de douane », « Conseil » (ainsi que « Membres du conseil » tant que « Sièges vacants à pourvoir » est activé) et « Construction navale » (réactivées, recoupées le mois suivant). Un changement de réglage agit aussitôt : le mod désactive ce qu'il gère désormais et ne réactive que ce qu'il avait lui-même désactivé. Tant que « Ce qui est construit » est sur « Marqués », il désactive « Développement automatique des O.C.R. » et « O.C.R. » quel que soit le réglage de « Développement des O.C.R. ».
- Exécute les étapes activées : techniques de production, agrandissements et constructions neuves, investissement en contrôle, nouveaux marchés, déplacement de marchés, options activées (1er bâtiment, O.C.R., bâtiments améliorant les O.C.R., routes, améliorations, bâtiments publics, monastères, urbanisation, canaux et manufactures navales, droits de douane, ordres commerciaux, commerce de vos marchés, fermeture et réouverture, subventions, destruction, finances, crédit, conseil, présence maritime, droits urbains).
- Toute construction passe par la construction du jeu ; prix, durée et matériaux de construction suivent ses règles.
- Avec un emprunt ou en guerre, les lancements sont restreints selon les règles de la section 7. Le choix des techniques continue.

## 2. Techniques de production

- Pour chacun de vos bâtiments actifs, la fonction du jeu lit le bénéfice de chaque technique disponible.
- Chaque semaine, si la technique la plus rentable dépasse l'actuelle de plus de 10% du plus grand des deux bénéfices (au moins 0,02), le bâtiment y passe. Il n'y a pas de limite mensuelle par type ou par marché. Un bâtiment dont la technique actuelle a un bénéfice de 0 est aussi examiné, et passe à une technique rentable s'il y en a une.
- Les bâtiments à 2 emplacements de technique ou plus sont examinés emplacement par emplacement ; un changement ne touche que cet emplacement. Les bâtiments dont la technique est verrouillée dans le jeu changent aussi ; excluez un type avec « Techn. » dans « Par type », un lieu avec « Lieux exclus ». Vos bâtiments sur les terres d'un autre pays changent aussi ; on ne peut les exclure que par type.
- Attente des intrants : une technique qui utilise un intrant en pénurie au marché (pénurie de plus de 5% et stock du marché de moins de 12 mois) que l'actuelle n'utilise pas est écartée, et la meilleure des autres est retenue. Seul un bâtiment à l'arrêt faute d'un intrant, et sans meilleure technique, peut aussi passer à une technique dont l'intrant est en pénurie mais pas épuisé. Tant que la table des pénuries de ce marché n'existe pas encore (juste après le chargement), les changements attendent. La table est établie une fois par mois.
- Rythme des changements : les bâtiments qui passent à un intrant en pénurie dans l'une des 6 dernières tables sont limités, par marché et par bien, à 1 entre deux tables, puis au nombre que l'offre excédentaire peut couvrir. Cela évite que beaucoup de bâtiments passent d'un coup au même intrant et créent une nouvelle pénurie.

## 14. Ce qu'il ne fait pas

::: info
- Détruire des bâtiments, sauf tant que « Destruction des niveaux en trop » est activé (section 9).
- Changer les zones des patrouilles que vous avez créées ou diriger des flottes que vous n'avez pas confiées (section 16).
- Le commerce dans les marchés où vous n'avez pas de capacité commerciale (section 9 ; les ordres commerciaux n'importent que des matériaux de construction, et exportent si vous le choisissez).
- Apaiser les rébellions (satisfaction, intégration, conversion), hormis les tâches du conseil que vous choisissez (section 15).
:::
