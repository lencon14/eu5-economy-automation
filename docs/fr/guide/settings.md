---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-settings"
chapterGroup: "Guide"
chapterCode: "06"
chapterLead: "Page d'aperçu des paramètres"
---

# Fenêtre des paramètres & Listes

<ShotShowcase spec-lang="french" :tabs='[{"id": "overview", "label": "Aperçu", "caption": "Aperçu", "file": "overview_french.jpg"}, {"id": "buildings", "label": "Bâtiments", "caption": "Bâtiments", "file": "buildings_french.jpg"}, {"id": "rgo", "label": "O.C.R.", "caption": "O.C.R.", "file": "rgo_french.jpg"}, {"id": "urban", "label": "Urbanisation", "caption": "Urbanisation", "file": "urban_french.jpg"}, {"id": "balance", "label": "Finances", "caption": "Finances", "file": "balance_french.jpg"}, {"id": "trade", "label": "Commerce", "caption": "Commerce", "file": "trade_french.jpg"}, {"id": "cabinet", "label": "Conseil", "caption": "Conseil", "file": "cabinet_french.jpg"}, {"id": "navy", "label": "Présence maritime", "caption": "Présence maritime", "file": "navy_french.jpg"}, {"id": "places", "label": "Lieux", "caption": "Lieux", "file": "places_french.jpg"}]' />

<TemplateCards />

### En bref : valeurs par défaut et plages réglables

| Réglage | Défaut (Croissance) | Plage | Équilibré / Prudent |
| --- | --- | --- | --- |
| **Amortissement maximal (mois)** | `60` | `12–240` (pas `12`) | `48` / `36` |
| **Ducats à garder (mois)** | `1` | `0–24` | `2` / `3` |
| **Ducats minimum à garder** | `50` | `50–10 000` | `50` / `50` |
| **Part budget de construction** | `10%` | `5–50%` (pas `5%`) | `10%` / `5%` |
| **Part fondations** | `6% / 10% / 10% / 4%` | `0–50%` (pas `5%`) | `5/7/7/3%` / `3/5/5/2%` |
| **Bénéfice hors Trésorerie** | `100%` | `0–100%` (pas `10%`) | `70%` / `30%` |
| **Éduc. / Alim. / Santé / Foi** | `5%` ch. | `0–30%` (pas `5%`) | Éduc. `10%` / `5%` (reste `5%`) |
| **Plafond des comptes** | `60%` | `30–90%` (pas `5%`) | `60%` / `60%` |
| **Débuts par marché / mois** | `6` | `1–20` | `6` / `6` |
| **Mois prévus pour promotion** | `24` | `0–120` (pas `6`) | `24` / `24` |
| **Amort. contrôle (années)** | `20` | `5–100` (pas `5`) | `20` / `20` |
| **Bâtiments publics / mois** | `1` | `0–10` | `1` / `1` |

::: tip Référence technique
Conditions exactes, formules, seuils et cas particuliers : [Seuils exacts, valeurs par défaut et diagnostics](/fr/reference/conditions-and-formulas#cadence) · [Diagnostics et dépannage](/fr/reference/troubleshooting) · [Compatibilité et API (v6)](/fr/reference/api-and-compatibility)
:::

## 12. La fenêtre des réglages

Elle s'ouvre depuis le panneau du pays : onglet Contenu (icône du livre) → « Décisions » → « Automatisation de l'économie : réglages ». Avec le mod séparé Automatisation de la cour dans la partie, elle s'ouvre par « Automatisation de l'économie et de la cour : réglages », et la même fenêtre a aussi la page « Cour ». Elle se cache tant que le menu du jeu est ouvert et revient quand il est fermé.

- L'engrenage en haut à gauche, « Construire et améliorer automatiquement » (désactivé), active ou désactive le mod entier. Une ligne indique s'il tourne et si une dette retient la construction ; tant que seul ce qui est marqué est construit, elle dit aussi combien de marques ont été lues la dernière fois.
- Chaque page a ses éléments à gauche et l'« Explication » à droite. Un engrenage doré signifie que l'élément est confié au mod ; cliquez dessus pour l'activer ou le désactiver. La mention à côté dit qui fait le travail en ce moment (le mod ou le jeu). Cliquez sur un élément pour voir à droite son explication, ses réglages et ce qui en est exclu. L'engrenage du nom d'une page est doré quand le mod fait un travail de cette page.
- « Utiliser les réglages recommandés » remet interrupteurs et nombres aux valeurs recommandées et vous rend toutes les flottes confiées. Restent : les réglages par type, par bâtiment et par bien, qui décide pour chaque siège du conseil, et les lieux (lieux à développer et leurs conditions, lieux et marchés exclus, les provinces maritimes marquées « Priorité » ou « Exclu »). L'automatisation du jeu est coupée pour les tâches que le mod prend en charge et rétablie pour celles qu'il ne fait plus. « Rétablir l'automatisation du jeu » n'apparaît que s'il reste une automatisation du jeu coupée par une version précédente.
- Désactiver le mod rend ce qu'il avait pris : l'automatisation du jeu qu'il avait coupée, les marchés, les droits à l'exportation, les bâtiments fermés et ses subventions. « Confier » reste réglé pour chaque flotte, et le mod reprend ces flottes quand vous le réactivez.
- Les réglages des sauvegardes qui utilisaient déjà une version précédente ne changent pas, sauf : « Emprunter si la Trésorerie passe sous » passe de 50 à « Automatique », vos propres ordres commerciaux sont aussi confiés au mod là où « Ordres commerciaux » est activé, et les gouverneurs ne sont plus construits. « Déplacement de marchés » commence avec la valeur qu'avait « Nouveaux marchés ». La part « Fondations » devient « Routes », « Marchés », « Urbanisation » et « Contrôle » ; si vous l'aviez modifiée, la page « Finances » indique une fois comment elle a été répartie.

Ci-dessous, entre parenthèses : la valeur recommandée et la plage réglable avec −/+.

### Aperçu

- « État actuel » : une ligne par élément, avec qui s'en charge en ce moment et ce qui a été lancé ce mois-ci ; cliquez sur une ligne pour ouvrir sa page. « Construction en ce moment » : quand une dette arrête ou limite la construction, la raison et le moment où tout redeviendra normal.
- « Modèle » : Croissance (amortissement 60 mois, garder 1 mois, part du budget de construction 10%, routes 6%, marchés 10%, urbanisation 10%, contrôle 4%, valeur du bénéfice hors Trésorerie 100%), Équilibré (48, 2, 10%, 5%, 7%, 7%, 3%, 70%), Prudent (36, 3, 5%, 3%, 5%, 5%, 2%, 30%). Un clic remplit ces 8 nombres et les parts pour l'éducation (5%, 10%, 5%), l'alimentation, la santé et la foi (5% chacune), soit 12 nombres en tout ; la carte qui correspond en tout est marquée « Utilisé ». Quand les nombres diffèrent de tous les modèles, la page affiche « Personnalisé ». Les valeurs recommandées sont celles de Croissance.
- « Personnalisé 1 » à « Personnalisé 3 » : « Sauvegarder » enregistre les réglages actuels dans l'emplacement, « Charger » les rétablit (conservés dans la sauvegarde). Sont enregistrés : les interrupteurs et nombres, le lieu prioritaire, les lieux à développer et leurs conditions, les lieux et marchés exclus, les provinces maritimes marquées « Priorité » ou « Exclu », et les listes de types et de biens (les anciens emplacements se chargent toujours et ne changent pas les réglages qu'ils ne contiennent pas). Ne sont pas enregistrés : les bâtiments exclus un par un, qui décide pour chaque siège du conseil, la culture et la religion choisies pour le conseil et les flottes confiées.
- « Exporter » écrit l'emplacement hors de la sauvegarde (pin_collections.txt du jeu), « Importer » le charge dans un emplacement, même depuis une autre sauvegarde. Sont exportés : les nombres, les interrupteurs et les listes de types et de biens. Ne sont pas exportés : les lieux (le lieu prioritaire, les lieux à développer, le lieu et le genre d'une condition d'étendue, les lieux et marchés exclus, les provinces maritimes marquées « Priorité » ou « Exclu ») et le nom de l'emplacement ; le chargement garde vos lieux actuels. Un emplacement marqué « (sans listes) » (d'une version plus ancienne) garde vos listes actuelles ; « (sans listes de types) » (écrit avec d'autres types de bâtiments) ne charge que les listes de biens. Ce qui a été exporté y reste même après le retrait du mod ; c'est sans effet.
- « Résultats » : chantiers lancés et ducats dépensés depuis le début du mois (dont développements d'O.C.R. et routes). En dessous, les débuts par domaine (projets publics, contrôle, améliorations, urbanisations, marchés, canaux, manufactures navales et ponts). Puis les ducats dépensés en construction ces 12 derniers mois, répartis entre bâtiments rentables et le reste, et ce que ces bâtiments rentables devaient, à leur lancement, ajouter par mois à leur bénéfice et à l'Assiette fiscale (des estimations, pas ce qu'ils ont gagné ; désactiver le mod remet le compte à zéro).

### Bâtiments

*(désactiver n'arrête que cet élément ; les listes de droite sont en section 13)*

- « Développement » agit toujours (section 3). « Nouveaux bâtiments » et « Premier bâtiment sur un marché » (activés) : section 4. « Améliorations » (activé) : section 8.
- « Investissement dans le contrôle » (activé) avec son « Investissements en Contrôle : amortissement (années) » (20 ; 5–100, pas de 5) : section 5. Ce délai de rentabilité vaut pour le contrôle, les routes ordinaires et le déplacement des marchés. Pour un nouveau marché, il vaut en entier si les fonds sont disponibles et à moitié s’il faut épargner. Les autres modes routiers l’ignorent.
- « Canaux et manufactures navales » (activé) avec « Ponts » (désactivé), « Monastères » (activé) avec « Influence religieuse à conserver » (0 ; 0–1000, pas de 10), et « Par mois » de « Bâtiments publics » (1 ; 0–10) : section 8.
- « Techniques de production » (activé) : section 2. « Fermeture et réouverture », « Subventions » et « Destruction des niveaux en trop » (activés) : section 9.
- « Conditions » : « Ce qui est construit » (Tout ; Marqués) : section 3. « Évaluation des chantiers » (Quotidienne ; Mensuelle, À la fin des travaux) : section 1. Réévalue aussi à la fin ou à l’annulation d’un chantier de bâtiment.
- « Amortissement maximal (mois) » (60 ; 12–240, pas de 12) : plus long admet aussi des bâtiments plus lents à rembourser. Prolongation automatique : section 7.
- « Débuts par marché et par mois » (6 ; 1–20) : comptent les agrandissements, nouveaux bâtiments, bâtiments publics, O.C.R. et améliorations.
- « Mois prévus pour la promotion » (24 ; 0–120, pas de 6) : plus long construit aussi là où les sans-emploi ne suffisent pas encore. 0 ne compte que les sans-emploi actuels.
- « Respecter la limite de bâtiments » (désactivé) : section 3.
- « Ordre des candidats » : les poids ci-dessous décident lequel des candidats retenus passe d'abord ; pour les bâtiments ordinaires, l'amortissement et les contrôles de sécurité ne changent pas.
- « Valeur du Bénéfice hors Trésorerie » (100% ; 0–100%) : 100% classe sur tout le bénéfice du bâtiment, 0% sur le seul revenu atteignant la Trésorerie. Pour les bâtiments ordinaires, les O.C.R. et l'investissement en contrôle, n'agit que sur l'ordre ; l'amortissement est jugé sur la valeur entière (section 3). Pour les bâtiments améliorant les O.C.R., multiplie la valeur elle-même.
- « Valeur du contrôle » (70% ; 0–100%) : 100% classe par valeur × contrôle, 0% l'ignore.
- « Valeur de la réduction des pénuries » (0% ; 0–100%), « Valeur de l'emploi » (0% ; 0–100%), « Équilibre des matériaux et stocks » (désactivé) : section 3.

### O.C.R.

- « Ce qui est développé » de « Développement des O.C.R. » (activé) (Amont uniquement ; Croissance et nourriture), et « Bâtiments améliorant les O.C.R. » (désactivé) : section 8.
- « Par matière première » : si l'engrenage d'une matière première est désactivé, le mod ne développe pas ses O.C.R.

### Urbanisation

- La section 8 décrit les promotions et les trois modes routiers, la section 11 les six groupes de droits urbains.
- Réglages de « Passage en ville et en cité » : « Urbaniser dès la population » (5 ; 5–50, en milliers), « Urbaniser dès le contrôle » (0% ; 0–100% ; 0% ne le regarde pas), « Valeur d'une rivière » (0,5 ; 0–3), « Valeur d'un port » (1 ; 0–4), « Garder la valeur des O.C.R. » (1 ; 0–3), « Proche de la capacité démographique » (« Comme les autres » ; aussi « Après » et « D'abord »), « Garder les matières qui manquent » (activé), « Rétablir les valeurs recommandées » (ne rétablit que ces valeurs).

### Finances

- Ensemble des finances (OFF) · Gestion du crédit (ON) · Dépenses diplomatiques / Autre maintenance / Maintenance militaire  ·  « Préparation à la guerre » (désactivé) : activé, les bâtiments produisant des biens que vos unités utilisent et qui manquent au marché sont classés plus haut (× 1,5), comme en guerre, et la maintenance militaire suit les parts de guerre, même en paix.
- « Ducats à garder (mois de revenu) » (1 ; 0–24) : section 7. Plus haut garde plus et laisse moins à dépenser. « Ducats minimum à garder » (50 ; 50–10000) : l'argent à garder ne descend jamais en dessous.
- « Part du budget de construction » (10% ; 5–50%, pas de 5%) : plafond du prix des améliorations, canaux et manufactures navales, et marge pour les bâtiments publics et l'urbanisation (section 7).
- « Dépenser tôt en déficit (mois) » (0 = jamais ; 0–240, pas de 12) : section 7. Plus de bâtiments, mais dette plus tôt et plus grosse.
- « Construire même endetté » (désactivé) : activé, les règles de dette de la section 7 ne s'appliquent pas et le mod construit normalement même endetté.
- « Parts hors bénéfice » : « Routes » (6%), « Marchés » (10%), « Urbanisation » (10%), « Contrôle » (4% ; chacun 0–50%, par pas de 1% jusqu'à 10%, puis de 5%), « Éducation », « Alimentation », « Santé », « Foi » (5% chacune ; 0–30%) et « Plafond des comptes » (60% ; 30–90%), les autres par pas de 5% : les comptes de la section 7. À 0, rien n'est mis de côté. Avec l'Automatisation de la cour dans la partie, « Cour » (15% ; 0–30%) s'y trouve aussi. Sous les quatre premiers : la somme épargnée et la cible, à quoi elle sert (le bouton à côté montre le lieu sur la carte), le temps qu'il faut encore et pourquoi rien n'est épargné ou lancé ; villes et cités ont chacune leur ligne. Sous le plafond : le total des parts mises de côté ce mois-ci.

### Commerce

- « Nouveaux marchés » et « Déplacement de marchés » (Désactivé ; Voir les conseils, Automatique) : section 6. « Commerce des marchés », « Ordres commerciaux » et « Droits à l'exportation » (activés) : section 9.
- Réglages de « Ordres commerciaux » : « Confier aussi mes propres ordres commerciaux à ce mod » (activé) : section 9. « Importer avant les constructions du mod » (activé) : commande les matériaux d'un bâtiment tout juste lancé avant que sa demande n'arrive au marché. « Verrouiller les importations manquantes aux chantiers » (désactivé) : tant que ces matériaux manquent, les autres échanges n'évincent pas ces importations.
- « Créer aussi des ordres commerciaux d'exportation » (désactivé) : passe aussi des ordres d'exportation pour les biens dont l'excédent ne vient pas des importations et dont le stock couvre au moins 3 mois de demande locale. Ils suivent « Bénéfice minimal à l'exportation » (0,25 ; −0,5 à 1), « Part de nourriture pour l'exporter » (50% ; 0–100%) et « Mois de stock des biens de guerre » (6 ; 0–24).
- « Par bien » : choisissez pour chaque bien son « But du droit » (change à chaque clic) et l'« Ordre » autorisé ou non (matériaux de construction seulement). Une colonne ne se change que tant qu'un élément qui l'utilise est activé. Les biens dont « Exportation » est désactivé ne quittent pas vos propres marchés par le commerce du mod (entre vos marchés, ils circulent encore), et le mod ne passe pas d'ordres d'exportation pour eux. « Importation » fait de même pour les biens qui entrent dans vos propres marchés depuis d'autres marchés, et pour les ordres d'importation.
- « Par marché » : pour chaque marché, « Géré par » (qui fait son commerce) et les engrenages « Commerce » et « Déplacer ». Un marché dont un engrenage est désactivé est exclu de cet élément.

### Conseil

[section 15.](./cabinet)

### Présence maritime

[section 16.](./navy)

### Lieux

- « À développer en premier », « Lieux à développer » et « Développement selon conditions » : section 10.
- « Lieux exclus » : le mod n'intervient pas dans les lieux que vous choisissez sur la carte (construction, O.C.R., routes, marchés, urbanisation, droits urbains, techniques de production, fermeture, tâches du conseil). À l'examen mensuel suivant, il y rouvre les bâtiments qu'il avait fermés et met fin à ses propres subventions.

## 13. Réglages par type et par bâtiment, et derniers candidats

Les trois listes à droite de la page « Bâtiments ».

- « Par type » : les types de bâtiments que vous possédez. Filtre par nom, par bouton de catégorie (cette catégorie seule) et avec « Modifiés ». Les engrenages « Dével. », « Neuf », « Amél. », « Techn. » et « Fermer » excluent un type d'un seul élément à la fois (une colonne s'affiche tant que son élément est activé).
- « Construction », types producteurs : « Automatique » → « D'abord » → « Exclu ». « D'abord » développe ce type avant les autres candidats retenus ; « Exclu » l'écarte de toute construction automatique (agrandissement, amélioration, construction neuve). « Groupe » donne à tous les types de la même catégorie les réglages de ce type.
- Types de contrôle et d'infrastructure (Baillis, etc.) : « Automatique » ⇔ « Exclu ». Pour les Gouverneurs locaux et navals, « Manuel » remplace le bouton : le mod ne les construit jamais.
- Types publics (non producteurs) : « Non autorisé » → « Autorisé » → « Prioritaire » → « Exclu » (tous Non autorisé par défaut). Sur « Non autorisé », les comptes éducation, alimentation, santé et foi (section 7) construisent quand même leurs types ; sur « Exclu », eux non plus. Section 8. Les réglages de renforts ou de ports autorisent aussi les bâtiments adaptés. Les exclusions restent valables.
- « Fermeture, subventions et destruction » dans « Par bâtiment » (tant que « Fermeture et réouverture » ou « Destruction des niveaux en trop » est activé) : vos bâtiments « Fermé », « Subventionné » ou « Déficitaire ». Avec le bouton sur « Exclu », ce type de bâtiment dans ce lieu n'est ni fermé, ni rouvert, ni subventionné, ni détruit. Le mod rouvre celui qu'il a fermé et retire sa propre subvention.
- « Bâtiments exclus » : les bâtiments écartés un par un de la construction automatique. « Retirer » en remet un. « Types exclus là où il n'y a plus de bâtiment » : types que vous avez exclus dans un lieu où ce bâtiment n'existe plus (rien de ce type n'y est construit) ; cliquez sur l'un d'eux pour le remettre.
- « Derniers candidats » : les bâtiments de la dernière décision et leur résultat, chantiers en cours compris. Les nouveaux types dans un lieu, O.C.R., routes, canaux et autres travaux n'y figurent pas. Le bouton d'une ligne, « Automatique » ⇔ « Exclu », n'agit que sur ce type de bâtiment dans ce lieu.
- Résultats : Construction impossible (contrôle du jeu) / En attente de relevés / Aucune valeur attendue (valeur 0 ou moins) / Amortissement trop long / Biens insuffisants / Main-d'œuvre insuffisante / Reporté ce mois-ci (retenu, mais budget, nombre par marché ou chantiers simultanés sans place) / Lancé / En construction / Limite de bâtiments (« Respecter la limite de bâtiments » est activé, ou le lieu est sur le front).

## [Recherche](./research)

Ouvrez la liste des avancées pour obtenir une suggestion ou confier la file au MOD.
