---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-cond"
chapterGroup: "Référence technique"
chapterCode: "R1"
chapterLead: "Conditions exactes, formules, seuils et cas particuliers"
refBadges: [{"cls": "is-cadence", "text": "Spécification vérifiée par le code"}, {"cls": "is-on", "text": "Europa Universalis V 1.4"}, {"cls": "is-cadence", "text": "Couvre les sections 1 à 16"}]
---

# Conditions exactes, seuils et formules


Cette référence récapitule les conditions exactes, formules, valeurs par défaut, temps de repos et exceptions utilisés par **Automatisation de l'économie** afin de prévoir — ou vérifier — chaque décision du mod.

::: tip Note sur les règles du jeu
Les valeurs telles que l'entretien du commerce, l'inflation de frappe, les facteurs de distance d'accès au marché et le coût des O.C.R. sont lues dynamiquement dans les définitions actives du jeu à l'exécution. Les chiffres ci-dessous correspondent à EU5 1.4 non modifié ; si un autre mod change ces définitions, Automatisation de l'économie s'adapte automatiquement.
:::

## 1. Fréquence, déclencheurs et relais d'automatisation {#cadence}

<FlowChart kind="loop" />

### Calendrier des examens

| Boucle | Fréquence | Ce qu'elle évalue | Condition clé |
| --- | --- | --- | --- |
| **Examen mensuel complet** | 1er de chaque mois | Toutes les étapes actives (techniques, bâtiments, O.C.R., contrôle, marchés, routes, améliorations, urbanisation, canaux/manufactures navales, bâtiments publics, douanes, ordres commerciaux, commerce des marchés, fermeture/subventions/destruction, finances, crédit, droits urbains, conseil, marine) | L'interrupteur principal `Construire et améliorer automatiquement` est **activé** |
| **Évaluation des chantiers (supplémentaire)** | Quotidienne (`bp_api_cadence_mode = 1`, défaut) / À la fin des travaux (`2`) / Mensuelle (`0`) | Bâtiments rentables ordinaires uniquement (jamais les O.C.R. ni les projets à long terme) | **Jours 1 à 20 uniquement** ; `Trésorerie > seuil_à_garder + coût_typique` ET `reste_budget_mensuel ≥ coût_typique`. Effectif dès le mois suivant |
| **Techniques de production** | Hebdomadaire (tous les 7 jours) + aussitôt à l'activation | Bâtiments possédés actifs, emplacement par emplacement | Fonctionne même avec une dette ou en guerre |
| **Maintenance au début d'une guerre** | Immédiat (le jour où la guerre éclate / est rejointe) | La maintenance militaire passe à la part de **Guerre** configurée | Impôts, frappe et coût de la Cour restent mensuels |

### Automatisations du jeu reprises

À chaque examen mensuel (et aussitôt lors d'un changement de réglage), le mod coupe l'automatisation correspondante du jeu tant qu'il gère l'étape :

| Réglage du mod (activé) | Automatisation du jeu désactivée |
| --- | --- |
| Interrupteur principal (`Construire et améliorer automatiquement`) | `Bâtiments`, `Développer automatiquement les bâtiments` |
| `Développement des O.C.R.` OU `Ce qui est construit = Marqués` | `O.C.R.`, `Développement automatique des O.C.R.` |
| `Techniques de production` | `Techniques de production` |
| `Fermeture et réouverture` | `Fermer et ouvrir les Bâtiments`, `Subventionner les Bâtiments` |
| `Ensemble des finances` | `Solde`, frappe de monnaie automatique, taux d'imposition auto. par ordre |
| `Gestion du crédit` | `Gestion des crédits` |
| `Droits à l'exportation` | `Droits de douane` |
| `Conseil` (`Travail du conseil` / `Sièges vacants à pourvoir`) | `Conseil` (et `Membres du conseil` tant que les sièges vacants sont pourvus) |
| `Construction navale` (sous Présence maritime) | `Construction navale` |

### Mode `Ce qui est construit = Marqués`

Régler **Conditions de construction → Ce qui est construit** sur `Marqués` (`bp_api_marked_only`) fait passer le mod en mode strictement piloté par le joueur :

| Aspect | Comportement en mode `Marqués` |
| --- | --- |
| **Ce qui EST construit** | Uniquement les bâtiments et O.C.R. réglés sur l'**expansion automatique** dans l'interface du jeu. Les marques sont lues pendant l'examen ; la construction démarre à l'examen suivant |
| **Contrôles ignorés** | Rentabilité, délai d'amortissement, contrôle des pénuries d'intrants et plafonds de débuts par marché sont **ignorés** |
| **Toujours respectés** | `Seuil à garder`, travailleurs (+ délai de promotion), budget du mois et admissibilité du moteur |
| **Ce qui est ARRÊTÉ** | Agrandissements/bâtiments neufs non marqués, premier bâtiment sur un marché, contrôle (Baillis), marchés, routes, urbanisation, améliorations, canaux/manufactures navales, bâtiments publics, destruction |
| **Comptes par objet** | Cessent d'épargner ; les soldes déjà réservés retournent dans la Trésorerie ordinaire |
| **Interaction O.C.R.** | Les O.C.R. marquées sont construites par le mod même si `Développement des O.C.R.` est désactivé ; `O.C.R.` et `Développement automatique des O.C.R.` restent coupés |
| **À développer en premier** | Un lieu prioritaire rural n'attend **pas** de devenir une Ville |
| **Systèmes inchangés** | Techniques de production, commerce, droits de douane, ordres commerciaux, fermeture/réouverture, finances et octroi automatique des droits urbains continuent selon leurs réglages |

### Règles de réversibilité

- Désactiver une option ou l'interrupteur principal ne rétablit **que** les automatisations du jeu que le mod avait lui-même coupées.
- **Droits à l'exportation désactivés** : rétablit les valeurs d'avant le mod (toute valeur qui n'était ni `0` ni le plafond est remise à `0`).
- **Fermeture et réouverture désactivée** : retire aussitôt les subventions du mod et rouvre les bâtiments fermés par le mod (retente chaque mois si le jeu bloque la réouverture).
- **Commerce des marchés désactivé** : rend les marchés gérés par le mod à l'automatisation du jeu en gardant les échanges actifs ; les marchés désactivés manuellement le restent.
- **Trésorerie et dette** : lorsque l'interrupteur principal est désactivé, le mod ne lance rien et finit seulement de rendre ce qu'il avait pris.

---

## 2. Techniques de production {#production-methods}

<FlowChart kind="pm" />

Évaluées chaque semaine sur chacun de vos bâtiments actifs (y compris sur le territoire d'un autre pays, excluables par type uniquement). Les techniques verrouillées dans le jeu ne sont **pas** ignorées ; excluez un type via **Par type → Techn.** ou un lieu via **Lieux exclus**.

### Formule du seuil de changement

Un bâtiment à plusieurs emplacements de technique est évalué indépendamment emplacement par emplacement. Un emplacement passe à `best_method` si et seulement si :

```text
best_profit > current_profit + max(0.02, 0.10 × max(|best_profit|, |current_profit|))
```

Les bâtiments affichant un bénéfice de `0` sont également examinés et basculent dès qu'une technique rentable existe.

### Attente des intrants

Un intrant est considéré en **pénurie** lorsque les DEUX conditions sont réunies dans ce marché :

- Pénurie du marché **`> 5%`**
- Stock du marché **`< 12 mois`** de demande (`bp_api_stock_months = 12`)

| Cas | Règle |
| --- | --- |
| **Bâtiment normal** | Les techniques utilisant un intrant en pénurie que l'actuelle n'utilise **pas** déjà sont exclues |
| **Exception : bâtiment à l'arrêt** | Un bâtiment à l'arrêt faute d'intrants, sans meilleure technique hors pénurie, peut passer à une technique dont l'intrant est en pénurie mais **non complètement épuisé** |
| **Pas encore de table des pénuries** | Juste après le chargement d'une sauvegarde, les changements attendent l'établissement de la table mensuelle |

### Frein de montée en charge (mémoire sur 6 tables)

Pour éviter que des dizaines de bâtiments ne basculent simultanément vers un même intrant rare :

- Tout intrant en pénurie dans **l'une des 6 dernières tables mensuelles** est limité par couple `(marché, bien)`.
- Entre les deux premières tables, au plus **1 bâtiment** peut basculer vers cet intrant.
- Lors des tables suivantes, les changements sont plafonnés au nombre que **l'offre excédentaire** peut couvrir.

---

## 3. Agrandissement des bâtiments, nouveaux bâtiments et classement {#buildings}

<FlowChart kind="buildings" />

### Admissibilité et contrôles de sécurité

**Candidat de base** : bâtiment producteur possédé, rentable, au complet, sous son niveau maximal, sans chantier en cours, avec **au moins 3 mois** de relevés de bénéfice.

**Valeur mensuelle attendue** : bénéfice actuel par niveau moins toute baisse observée sur les 3 derniers mois. (Tant que la prolongation long terme est active, la tendance baissière est coupée après **8 trimestres**.)

Chaque contrôle ci-dessous doit réussir pour lancer 1 niveau :

| Contrôle | Condition exacte |
| --- | --- |
| **Autorisation du moteur** | Le jeu autorise la construction ; le lieu dispose de niveaux libres, chantiers en cours compris |
| **Limite de bâtiments** *(optionnel, défaut OFF)* | Total des niveaux de bâtiments chantiers compris `≤ étages autorisés`. Aucun excès existant n'est démoli ; les améliorations de remplacement, marchés, routes et O.C.R. ne sont pas touchés |
| **Amortissement** | Somme des valeurs sur `base_payback_months + extension_months` **`≥ prix`**. Utilise toujours le **bénéfice entier** (jamais réduit par `Valeur du Bénéfice hors Trésorerie`) |
| **Intrants** *(ignoré en mode `Marqués`)* | Au moins une technique dispose d'intrants suffisants au marché, ET aucun de vos bâtiments actifs du même type sur ce marché n'est sans bénéfice faute d'intrants |
| **Matériaux de construction** | N'attend **que** si un matériau est en pénurie au marché **et** que son stock est illisible. Si le stock est lisible, la construction part (en puisant dans le stock) |
| **Travailleurs** | `sans-emploi + promus_sous(mois_prévus_pour_promotion)` **`≥ effectif_nouveau_niveau`** (défaut : `24` mois ; `0` ne vérifie que les sans-emploi actuels) |
| **Budget** | `prix ≤ Trésorerie - seuil_à_garder` ET `prix ≤ reste_budget_mensuel` |
| **Plafonds de débuts** | `≤ débuts_par_marché` (défaut `6`, plage `1–20`), **1 par lieu**, **50 au total / mois** |
| **Sécurité du lieu** | Toujours possédé et **hors du front en guerre** (section 5) |

### Formule des multiplicateurs de classement

Les candidats retenus sont lancés par ordre décroissant de :

```text
Rank = (Value / Price)
     × TreasuryFactor
     × ControlFactor
     × (1 + ShortageBonus + EmploymentBonus)
     × GrowFirst
     × WarGoods
     × PipelineSaturation
     × ScarceLabor
     × MaterialStockBalance
```

| Facteur | Définition exacte et défaut |
| --- | --- |
| **TreasuryFactor** | `treasury_share + (1 - treasury_share) × non_treasury_weight`, avec `treasury_share = (profit × control × location_rate) / profit`. Défaut `non_treasury_weight = 100%` (Croissance), `70%` (Équilibré), `30%` (Prudent) |
| **ControlFactor** | Pondéré par `Valeur du contrôle` (défaut `70%`) : à `100%`, multiplie par `control` ; à `0%`, ignore le contrôle |
| **ShortageBonus + EmploymentBonus** | `1 + shortage_weight × output_shortage_share + employment_weight × (eligible_unemployed / max_eligible_this_month)` (défaut `0%` chacun ; additifs) |
| **GrowFirst / Lieux à développer** | `× 1,5` |
| **WarGoods** | `× 1,5` en guerre **ou** si `Préparation à la guerre` est activée, pour les bâtiments produisant un bien utilisé par vos unités et en pénurie au marché |
| **PipelineSaturation** | Courbe douce sur le même marché (`bp_diversity_effects.txt`, classement seul) : `scale = max(3, floor(market_location_count × 0.02) + 1)` ; `factor = max(0.4, scale / (scale + queued_levels))`. Le premier projet sans file garde `1,0` |
| **ScarceLabor** | Abaisse le rang lorsque des travailleurs rares sont pris (classement seul ; contrôles inchangés) |
| **MaterialStockBalance** *(défaut OFF)* | Favorise les projets rentables fournissant des matériaux de construction sous tension ; pénalise les biens en surstock ou les intrants rares et chers (classement seul) |
| **Priorités explicites** | Les types sur **D'abord** passent toujours avant les candidats ordinaires. Les types, bâtiments et lieux sur **Exclu** sont retirés avant le classement |

### Nouveaux bâtiments et premier bâtiment sur un marché

| Type | Défaut | Règle d'admissibilité | Formule de valeur | Limite / Repos |
| --- | --- | --- | --- | --- |
| **Types éprouvés (Nouveaux bâtiments)** | ON | Tout bâtiment rentable, au complet, avec 3 mois de relevés sur un marché (même au niveau max ou agrandissement coupé) débloque d'autres lieux possédés du **même marché** (meilleur contrôle examiné d'abord si le poids du contrôle `> 0`) | `min(proven_profit_per_level, engine_expected_profit)` | Jusqu'à **3 autres lieux** par type et marché |
| **Premier bâtiment sur un marché** | ON | Un type éprouvé devient candidat sur un **autre marché** où vous possédez **0** bâtiment de ce type (bâtiments étrangers permis), seulement si sa production est en pénurie et ses intrants suffisent avec la technique éprouvée | `0.5 × min(proven_profit_per_level, engine_expected_profit)` | **1 lieu/type**, **3/mois** total ; **repos 3 mois** après achèvement par `(marché, type)` |

---

## 4. O.C.R., routes, améliorations, urbanisation, canaux et comptes publics {#extra-construction}

<FlowChart kind="urban" />

### Développement des O.C.R. et bâtiments améliorant les O.C.R.

- **Développement des O.C.R.** (défaut ON, mode `Amont uniquement` ; optionnel `Croissance et nourriture`) :
  - `Amont uniquement` : développe les O.C.R. possédées produisant un intrant manquant à vos bâtiments au marché, lorsqu'elles sont au complet avec des paysans sans emploi.
  - `Croissance et nourriture` : considère aussi les O.C.R. rentables et les pénuries de nourriture.
  - Partage le **même budget mensuel, la même main-d'œuvre et les mêmes plafonds** que les bâtiments. Le coût réel est estimé d'après les définitions actives (`GOODS_RGO_BASE_COST`, `GOODS_RGO_PRICE_SCALE`) avec marge de sécurité.
- **Bâtiments améliorant les O.C.R.** (défaut OFF) : investissements dédiés (ex. scieries) évalués indépendamment de `Développement des O.C.R.` d'après la production réelle de l'O.C.R., l'effectif complet, la maintenance, l'offre et le retard de chantier.

### Routes (défaut ON, max 1/mois)

Aucune route ne démarre tant qu'une route lancée par le mod est en construction.

- **Admissibilité** : `accès_au_marché < 75%`, profit propre des bâtiments `≥ 0,5`, et voisin terrestre (jamais par-dessus un détroit) à meilleur accès au marché.
- **Coût de proximité d'une arête (`bp_road_edge_cost`)** :

| Topographie de l'arête | Facteur de vitesse | Coût de proximité (`16 / vitesse`) |
| --- | --- | --- |
| Plaine (ou Plateau → Plateau) | `1,000` | `16,00` |
| Plateau → hors Plateau | `0,875` | `≈ 18,29` |
| Collines / Zones humides | `0,750` | `≈ 21,33` |
| Montagnes | `0,500` | `32,00` |

- **Gain et classement** : `gain = higher_proximity - edge_cost - lower_proximity` (doit être **`≥ 1`**). Classé par `gain × lower_tax_base / distance`.
- **Amortissement et matériaux** : le coût attendu doit revenir dans `Investissements en Contrôle : amortissement (années)` (prolongation long terme incluse). Attend si le stock de bois, maçonnerie ou sable est vide (`bp_api_road_goods_months = 0`). Rétrograde le chemin de fer au type inférieur si l'acier manque ou est en pénurie.
- **Financement** : payé par le compte Fondations dédié aux routes (si Fondations = `0`, exige `≥ 100 ducats` au-dessus du `seuil_à_garder`).

### Améliorations (défaut ON, max 1/mois)

Plus haut niveau d'abord ; **non évaluées au bénéfice**. Ne partent que si le prix tient au-dessus du `seuil_à_garder`, dans la part du budget de construction et dans le reste du budget du mois, sans pénurie des matériaux du type suivant. Les **Bâtiments défensifs** (Palissade → Château et au-delà) ne sont améliorés **que tant que `Préparation à la guerre` est activée**.

### Urbanisation — Ville / Cité / Mégalopole (défaut ON, 1 à la fois)

| Étape | Seuil de population | Notes |
| --- | --- | --- |
| Colonie rurale → **Ville** | **`10 000`** *(`5 000–50 000` ; exempté pour `Développer en premier`)* | Bloqué si **une** de vos villes a moins de `30 000` habitants, OU si les Villes+Cités de la province atteignent `ceil(province_locations / 5)` (doublé si moy. province `≥ 40k` ; `0` si moy. `< 10k`) |
| Ville → **Cité** | **`30 000`** *(lu dynamiquement si un autre mod l'abaisse)* | — |
| Cité → **Mégalopole** | **`400 000`** | Capitale agissant comme Cité au carrefour commercial uniquement |

- **Exclusions strictes** : or, argent, fer, bois, laine, épices, mercure ; montagnes ; contrôle sous le seuil (défaut `40%`) ; O.C.R. alimentaires au bord d'une rivière ; (sauf lieu prioritaire) colonies rurales avec un Bailli ou un bâtiment rentable réservé au rural. N'urbanise jamais si la nourriture du marché passerait en déficit.
- **Seuil de trésorerie** (`free_treasury + urbanization_account`) :

| Rang visé | Non payé depuis 10 ans | Payé dans les 10 dernières années |
| --- | --- | --- |
| Ville | `max(1 200, 2 × dernier_coût)` | `1,5 × dernier_coût` |
| Cité | `max(4 400, 2 × dernier_coût)` | `1,5 × dernier_coût` |
| Mégalopole | `max(16 000, 2 × dernier_coût)` | `1,5 × dernier_coût` |

### Canaux, manufactures navales et ponts (Canaux/Manuf. ON, Ponts OFF ; 1/mois)

- **Canal à écluses** : Cité de `développement ≥ 20` au bord d'une rivière, d'un lac ou de la côte.
- **Manufacture navale** : Ville côtière (classée selon distance à la capitale, accès au marché et qualité du port).
- **Exigences** : `contrôle_local ≥ 30%` et prix `≤` part du budget de construction.
- **Ponts** (défaut OFF) : construits dans les lieux au bord d'une rivière dotés d'une route lorsqu'ils sont activés.

### Comptes des bâtiments publics et bâtiments publics manuels

Formules exactes de score par lieu (`bp_np_stage_order`) :

| Compte (part par défaut) | Formule cible |
| --- | --- |
| **Éducation** (`5%` ; Équilibré `10%`) | `population × clamp((100 - literacy) / 100, 0.1, 1.0) × effect_size` |
| **Production alimentaire** (`5%`) | `population × (1 + clamp((|consumption| - production) / max(|consumption|, 0.001), 0, 1)) × effect_size` |
| **Stockage alimentaire** (`5%`) | `population × (1.5 if province_food_percentage ≥ 80% else 1.0)` |
| **Santé** (`5%`) | `population × effect_size × (2.0 if disease_present else 1.0)` |
| **Foi** (`5%`) | `population × non_state_share_weight × effect_size` avec poids `0,875` (`<25%` état), `0,625` (`<50%`), `0,375` (`<75%`), `0,17` (`<90%`), `0,05` (`<99%`), `0,01` (`≥99%`). Exige `has_any_convertable_pops` |

- Les constructions financées par ces comptes ne comptent **pas** dans `Bâtiments publics : Par mois` (défaut `1`, plage `0–10`) et continuent même à `Par mois = 0`.
- Mettre un type sur `Exclu` bloque à la fois les constructions manuelles et celles des comptes.
- **Monastères** (orthodoxes / monophysites) : payés en Influence religieuse en conservant `≥ keep_influence`, 1 à la fois, comptés dans `Par mois`.

---

## 5. Trésorerie, budget mensuel, comptes par objet, dette et guerre {#finances}

<FlowChart kind="budget" />

<FlowChartOps kind="debt-war" />

### Seuil à garder et budget mensuel

```text
gold_to_keep = max(
  reserve_min [défaut 50],
  monthly_income × reserve_months [défaut 1],
  50 + last_month_deficit (si le mois dernier était négatif)
)

monthly_budget = new_treasury_inflow (hors recettes > 2× la normale)
               + 0.10 × old_free_cash (au-dessus de réserve et comptes)
               - base_account_deposits
```

Le reliquat non dépensé est reporté au mois suivant, jusqu'à **1 coût typique de construction**.

### Comptes par objet

| Compte | Part par défaut | Plafond cible | Condition de pause |
| --- | --- | --- | --- |
| **Fondations** (Routes, Marchés, Urbanisation, Contrôle) | `20%` (`0–50%`) | `1,05 ×` prochaine cible | Divisé par 2 si excédent `< 5%` du revenu ; `0` (gelé) en déficit, banqueroute, dette lourde ou guerre sous la réserve |
| **Éducation / Alimentation / Santé / Foi** | `5%` chacun (`0–30%`) | `1,05 ×` prochaine cible | Réduit si serré ; `0` en crise |
| **Cour** *(uniquement avec Automatisation de la cour)* | `15%` (`0–30%`) | `1,05 × cau_api_court_want + 1` | N'épargne que tant que ce mod demande des fonds |

- **Plafond cumulé (`bp_api_frame_cap`)** : défaut **`60%`** (plage `30–90%`). Si les parts actives dépassent ce plafond, chaque compte est réduit proportionnellement de `cap / sum`.
- **Priorité d'allocation des Fondations** : les comptes dont la cible est atteignable sous **12 mois** passent d'abord (cible la plus proche en premier, écart réduit de **15% par mois d'attente**), puis ceux sous **36 mois**. Le reste retourne aux bâtiments rentables ordinaires.

### Prolongation long terme

Allonge l'amortissement des bâtiments de `+ext` mois (et celui du contrôle/marchés de `+ext / 12` ans), jusqu'à **`+180 mois`** (`+15 ans`) :

| Condition | Effet sur la prolongation |
| --- | --- |
| `an < 1800` ET `sans emprunt` ET `solde ≥ 0` ET `moy_3m ≥ 0` ET `coût_typique ≤ 1 mois revenu` ET `Trésorerie > réserve + coût_typique` | **`+12 mois / mois`** (plafond `180`) |
| Un emprunt existe | **Remise à `0`** |
| Un seul des deux soldes (actuel / moyenne 3 mois) est négatif | **Maintien** |
| Les deux soldes sont négatifs | **Baisse de `-12` à `-36 mois`** |
| `an ≥ 1800` OU Trésorerie insuffisante | **Division par deux** |

### Dépenser tôt en déficit *(défaut `0` = désactivé)*

Si supérieur à `0`, avec `solde < 0` et une Trésorerie qui atteindra `0` dans ce nombre de mois : le `seuil_à_garder` descend à **1 mois de dépenses** et l'amortissement monte à **au moins `120 mois`**.

### Niveaux de dette *(tant que `Construire même endetté` est désactivé)*

| État | Comportement |
| --- | --- |
| `solde > 0` ET `dette ≤ 12 × excédent_mensuel` | La dette s'ajoute au `seuil_à_garder` (l'argent emprunté n'est pas dépensé). Amortissement plafonné à **`36 mois`**. Seuls les bâtiments ordinaires et O.C.R. démarrent |
| `dette > 12 × excédent_mensuel` OU `(dette > 0 ET solde ≤ 0)` | **Tous les nouveaux chantiers s'arrêtent**. Les techniques de production continuent |
| **Gestion du crédit activée** | Les Obligations d'État ne comptent **pas** dans l'arrêt pour dette ; leur montant s'ajoute au `seuil_à_garder` |

### Règles de guerre

- **Réserve minimale de guerre** : `1,5 × (maintenance armées + flottes + forts + mercenaires) + 6 × déficit_mensuel`. Si la maintenance est encore illisible, aucun chantier ne démarre.
- **Front** : lieux possédés à une **distance ≤ 50** d'une frontière ennemie, OU lieux assiégés/occupés et leurs voisins directs. Aucun bâtiment, O.C.R., amélioration, urbanisation, marché, bâtiment de contrôle ni route ne démarre sur le front.

---

## 6. Commerce, droits à l'exportation, exploitation, finances et crédit {#trade-and-balance}

<FlowChartOps kind="trade-ops" />

<FlowChartOps kind="balance" />

### Droits à l'exportation (ON, mensuel)

Fixe le droit d'exportation de chaque bien à `0` ou au plafond douanier du pays (`max_tariff`) :

| But du droit | Plafond appliqué quand | Réglage par défaut |
| --- | --- | --- |
| `Construction` | Pénurie sur un marché possédé, OU utilisé en construction avec stock `< 3` mois de demande | Matériaux de construction |
| `Éviter les pénuries` | Pénurie sur un marché possédé | Nourriture |
| `Revenus douaniers` | Exporté depuis un marché possédé | Tous les autres biens |
| `Exclu` | Jamais modifié par le mod | Sélection manuelle |

### Ordres commerciaux (ON, mensuel)

- **Ordres d'importation** : matériau de construction insuffisant hors importations et stock `< 1` mois de demande. Max **2 nouveaux ordres/passe**. Capacité ajustée de **±1/mois**. Annulé après **2 passes consécutives** sans pénurie ou sans échange (**repos 180 jours** après annulation faute d'échange).
- **Pré-commande anticipée** (ON par défaut) : les chantiers lancés marquent leurs matériaux pendant **60 jours** ; traités en pénurie si `stock < max(5, 3 × demande)` et `offre_locale < 1,1 × demande + 1`.
- **Profit minimum par défaut** : `bp_defines.txt` fixe à **`0`** le bénéfice minimum par défaut des nouveaux ordres commerciaux (jeu : `0,25`), quel que soit l'interrupteur.
- **Ordres d'exportation** (défaut OFF) : excédent `> max(1, 0,1 × demande)`, stock `≥ 3` mois, capacité marchande libre `≥ 1`, max **2/mois**. Plancher de bénéfice `0,25` (2 échecs consécutifs → baisse de `1` ou annulation + **repos 180 jours**). Seuil nourriture : stock `≥ 50%` et solde positif/nul (annule `< 25%`). Seuil guerre (biens militaires) : stock `≥ 6` mois.

### Commerce des marchés (ON, mensuel)

Couvre vos propres marchés, le marché de la capitale et tout marché où vous détenez **`≥ 0,1` de capacité commerciale** (marchés étrangers compris) :

- Jusqu'à **3 importations de pénurie/mois/marché** (construction, bâtiments, population).
- La capacité restante va à l'arbitrage rentable ; les échanges déficitaires sont annulés.
- Vos propres ordres commerciaux ne sont pas touchés.
- Aucun nouvel échange ni hausse sur les marchés centrés dans un pays en guerre contre vous, vous imposant un embargo ou isolé (sauf le marché de votre capitale).

### Fermeture/réouverture, subventions et destruction (ON, mensuel)

| Étape | Condition exacte | Limite |
| --- | --- | --- |
| **Fermeture** | 3 mois de perte consécutifs, produit non en pénurie, pas intrant direct d'une pénurie, non subventionné, aucun effet local essentiel hors bien | Jusqu'à **3 bâtiments / mois** |
| **Réouverture** | Fermé `≥ 3` mois ET (produit ou étape suivante en pénurie, OU ne produit aucun bien) | S'applique aussi aux fermetures du joueur |
| **Subventions** *(exige Fermeture/réouverture ON)* | Déficit continu, produit (ou aval immédiat) en pénurie, intrants suffisants. Nouvelles subventions uniquement tant que le total `≤ 25%` de l'excédent mensuel (aucune en mois déficitaire). Arrêt dès fin de pénurie, profit au complet ou mois déficitaire | Revues globalement (subventions du joueur incluses) |
| **Destruction** | Au-dessus de la limite actuelle du lieu ET (3 mois de perte OU `≥ 3` mois fermé). **Jamais en guerre** | **1 niveau / mois** |

### Ensemble des finances et gestion du crédit (ON)

| Levier | Règle exacte |
| --- | --- |
| **Taux d'imposition des ordres** | Pas de **`5%`** du max (`1%` près de la cible ; saute au max si satisfaction `≥ cible + 0,02`). Cible : **`50%`** normal, **`40%`** serré/endetté, **`0%`** si `dette ≥ 10 × assiette_fiscale` |
| **Frappe de la monnaie** | `+1%` tant que l'inflation de frappe `≤ plafond_autorisé` (défaut **`0%` / mois**, plage `0–0,5%`). En dépassement : baisse immédiate de l'excès (`≥ 1%`) et maintien **1 an** |
| **Coût de la Cour** | Hystérésis (défaut) : paie `100%` sous `55` de Pouvoir gouvernemental jusqu'à `≥ 65` (ou `≥ 55` en dette), sinon `0%`. Mode lissé (OFF) : comble `50%` de l'écart vers `60` chaque mois |
| **Maintenance militaire** | Paix **`50%`**, Alerte **`75%`** (voisin rival / vous a pour rival, ou hostile limitrophe / à 1 zone maritime), Guerre **`100%`** (immédiat le jour de la guerre, ou en paix si `Préparation à la guerre` ON) |
| **Gestion du crédit** | Mode automatique : emprunte si **les DEUX** (mois dernier ET moyenne 12 mois) sont négatifs ET `Trésorerie < 2 × min(|dern.|, |moy.|)` (exception : déficit unique si une répétition dépassait le plafond des ordres). Prêt des ordres si 1 suffit, sinon obligations (max **`3 / mois`**). Rachète **1 obligation la plus chère abordable/mois** hors mois déficitaire |

---

## 7. Contrôle, nouveaux marchés, déplacement, lieux prioritaires et droits urbains {#territory}

<FlowChartOps kind="markets" />

### Contrôle — Baillis (ON, max 1/mois)

```text
added_tax_base = min(1 - max_control, max(0, prox_source - prox) × 0.0075 + control_bonus) × potential_tax_base
value          = added_tax_base - upkeep
```

- La maintenance doit être **`≤ 50%`** de l'excédent mensuel.
- L'amortissement doit tenir dans `Investissements en Contrôle : amortissement (années)` (défaut **`20`**, plage `5–100`, plus `extension / 12`).
- Les **Gouverneurs locaux et navals** sont **toujours manuels** (jamais prévus ni construits par le mod ; ceux existants comptent dans les calculs de contrôle, routes et marchés).

### Nouveaux marchés et déplacement de marchés (désactivés par défaut)

Les deux utilisent un sélecteur à 3 positions : `Désactivé` / `Voir les conseils` / `Automatique`.

| Fonction | Candidat et admissibilité | Coût et amortissement | Repos et sécurité |
| --- | --- | --- | --- |
| **Nouveau marché** | Dessert les zones avec `accès_au_marché < 50%`. Évalue jusqu'à **8 sites** (Ville/Cité ou `AM < 25%`, sans traité d'Attractivité commerciale). Gagne **`≥ 6` lieux** et dépasse l'erreur d'estimation | Est. `(250 + 5 × revenu_mensuel) × (1 + inflation) × max(0.10, AM)`. En épargne : amort. sous **`0,5 × amort_contrôle_ans`** (ou délai entier si l'or est déjà disponible) | Max **1/an**. Repos **5 ans** par site (levé si AM passe de `≥25%` à `<25%`). Bloqué si rébellion `> 50%` et `≥ 10%` pop., ou front |
| **Déplacement de marché** | Examine vos marchés 1 par 1 (2–4 mois chacun). Déplace le centre vers la meilleure Ville/Cité possédée maximisant assiette × contrôle × AM en laissant **`≥ 6` lieux** | `800 × (1 + inflation)` épargné sur le compte Marchés (`2×` coût au-dessus de la réserve si Fondations = `0`). Doit amortir le prix + bâtiments perdus sous `amort_contrôle_ans` | Le marché de la capitale n'est **jamais** déplacé. Verrou **5 ans** après création/déplacement. Repos global **1 an** entre deux |

Si les deux sont sur `Automatique`, le prochain nouveau marché épargne d'abord **uniquement s'il est atteignable sous 36 mois** (`bp_bs_far_reach`) ; sinon le déplacement avance.

### À développer en premier et Lieux à développer

- Réserve **1 place/mois chacun** pour les nouveaux bâtiments, les Baillis et les bâtiments publics, plus un **multiplicateur `× 1,5` au classement** (amortissement inchangé).
- Un lieu rural **À développer en premier** ne construit rien d'autre avant de devenir Ville (sauf mode `Marqués` ou dette).
- Suspendu (marques conservées) lorsqu'une rébellion passée **`50%` de progression** regroupe **`≥ 10%`** de la population locale.

### Droits urbains (ON ; Droits de marché OFF)

Octroie des droits industriels jusqu'à **1/an** selon l'Influence politique (`≥ 95`), les droits existants, les emplacements, les lois et la réserve de la capitale. Ne révoque jamais un droit existant. Inclut des conseils en lecture seule sur les 6 catégories (industrie, marché, O.C.R., nourriture, éducation, port).

---

## 8. Conseil et présence maritime {#optional-systems}

<FlowChartOps kind="cabinet" />

### Conseil *(désactivé par défaut, jusqu'à 20 sur 81 actions)*

Ordre recommandé par défaut de 17 actions (`bp_cab_s1`–`bp_cab_s17`, les pays nomades omettent l'action 67) :

| # | Action | Début | Fin | Urgent | Sièges par défaut |
| --- | --- | --- | --- | --- | --- |
| 1 | Renforcer le Gouvernement | `< 52` *(tribus `< 36`)* | `56` *(tribus `44`)* | `30` *(tribus `20`)* | — |
| 2 | Stabiliser le Pays | `< 0` | `2` | `-25` | — |
| 3 | Effort de récupération | Prospérité `≤ -10%` | `0%` | — | `2` |
| 4 | Répression des rebelles | Progrès `≥ 50%` | `40%` | `≥ 75%` *(sans repos)* | — |
| 5 | Apaiser l'Ordre | Satisfaction `< 45%` | `50%` | — | — |
| 6 | Intégrer une Province | Province conquise | Intégrée | — | `10` |
| 7 | Renforcer le Contrôle des provinces | `max - contrôle ≥ 10%` | Max atteint | — | `1` *(pays)* |
| 8 | Coloniser les Tribaux | `≥ 1 000` tribaux | `< 500` | — | — |
| 9 | Assimiler des Groupes sociaux dans notre Culture | Non légitime | Légitime *(ou `95%`)* | — | `1` |
| 10 | Convertir une Province | Sous la part cible | `95%` | — | `2` |
| 11 | Réduire la Lassitude de guerre | `3` guerre / `6` paix | `< 2` | `8` | — |
| 12 | Réduire l'Inflation | `≥ 2%` | `1%` | — | — |
| 13 | Apaiser les inquiétudes | Disponible | — | — | — |
| 14 | Promouvoir les Institutions | Province sans institution | — | — | — |
| 15 | Encourager l'urbanisation | Ville/province éligible | — | — | — |
| 16 | Efforts diplomatiques | Disponible | — | — | — |
| 17 | Développer une Province | Prioritaire / forte valeur | — | — | `10` |

- **Répartition** : attribue 1 siège par tâche active de haut en bas avant d'en donner un 2e. Les seuils urgents passent avant l'ordre.
- **Repos si bloqué** : `Renforcer le Gouvernement`, `Stabiliser le Pays`, `Répression des rebelles`, `Réduire la Lassitude de guerre` et `Réduire l'Inflation` se reposent **1 an** après un an sans amélioration (levé si Urgent ou rébellion `≥ 75%`).
- **Règle fiscale d'Apaiser l'Ordre** : tant que le mod gère les impôts, seuls les ordres restant `< 25%` de satisfaction même à l'impôt minimal reçoivent un siège.
- **Encourager la Migration (`by_32`)** : par défaut attire vers la Ville la plus proche de `30 000` habitants (repos 5 ans si bloquée ou inéligible) ; mode optionnel vers la plus grande place libre.
- **Sièges vacants à pourvoir (ON)** : choisit le meilleur personnage selon l'aptitude utile + efficacité du conseil + traits. Engage un courtisan dès `PI ≥ 30` (max 1/mois). Option **Privilégier les personnages de la Couronne** (OFF).

### Présence maritime *(désactivée par défaut, flottes confiées seulement)*

<FlowChartOps kind="navy" />

- **Cible** : `90` de présence sur un horizon de **60 mois** ; priorise les provinces maritimes par gain fiscal de contrôle → commerce des propres marchés → commerce étranger (si activé).
- **Mers rudes** : ignore les mers où l'usure dépasse la réparation portuaire sauf si marquées **Priorité** (`Zones calmes` tient les secteurs calmes).
- **Division des navires endommagés** : détache les navires dans une flotte séparée si un navire est **`< 50%`** d'état OU si la moyenne est **`< 90%`** (`0%` désactive la division). Pour les mers rudes, la flotte réparée repart **mi-mois** pour arriver le 1er.
- **Amiraux** : Diplomatie en principal + traits de vitesse, maintenance et réparation en mer. Dirigeant et héritier **exclus** par défaut (`Autoriser` / `Privilégier` en option). Remplacement annuel optionnel dès un écart `≥` seuil (suggéré `20`, plage `10–50`).
- **Construction navale et plafonds** : poids par défaut **`Vaisseau léger 100 / Galère 0 / Vaisseau lourd 0`** (secours galères optionnel ; jamais de transports). Max **`50%`** du renouvellement mensuel de marins pour les flottes confiées, **`50%`** de réserve de marins après construction/amélioration, **`100%`** de maintenance navale minimale en patrouille de paix. Patrouilles, commandes, améliorations et amiraux s'arrêtent en guerre ou avec `Préparation à la guerre`.

---

## Constantes et pondérations actives du code {#live-constants}

Extrait directement du code actif du MOD.

| Paramètre | Valeur | Source |
| --- | --- | --- |
| `bp_urb_w_ma` — Accès au marché | **`3`** | `bp_cycle_effects.txt:530` |
| `bp_urb_w_prox` — Proximité | **`2`** | `bp_cycle_effects.txt:531` |
| `bp_urb_w_river` — Urbanisation (fleuve) | **`1`** | `bp_cycle_effects.txt:532` |
| `bp_urb_w_harbor` — Urbanisation (port) | **`2`** | `bp_cycle_effects.txt:533` |
| `bp_urb_w_flat` — Urbanisation (plaine / terrain) | **`0.5`** | `bp_cycle_effects.txt:534` |
| `bp_urb_w_rgo` — O.C.R. | **`1`** | `bp_cycle_effects.txt:535` |
| `bp_urb_w_city` — Urbanisation (Ville → Cité) | **`2`** | `bp_cycle_effects.txt:536` |
| `bp_urb_w_prov_food` — Urbanisation (nourriture de province) | **`1.5`** | `bp_cycle_effects.txt:537` |
| `bp_urb_min_control` — Contrôle (min) | **`40%`** | `bp_cycle_effects.txt:538` |
| `bp_urb_min_score` — Urbanisation (score min) | **`2`** | `bp_cycle_effects.txt:539` |
| `road_cost_flat` — Proximité (route plane) | **`16.0`** | `bp_cycle_effects.txt:516` |
| `road_cost_plateau` — Proximité (route plateau) | **`18.3`** | `bp_cycle_effects.txt:516` |
| `road_cost_hills` — Proximité (collines / marais) | **`21.3`** | `bp_cycle_effects.txt:516` |
| `road_cost_mountains` — Proximité (montagnes) | **`32.0`** | `bp_cycle_effects.txt:516` |
| `bp_road_access_max` — Accès au marché (max route) | **`75%`** | `bp_cycle_effects.txt:509` |
| `bp_road_gain_min` — Proximité (gain min route) | **`1`** | `bp_cycle_effects.txt:517` |
| `bp_road_budget_min` — Trésorerie (min route sans compte) | **`100`** | `bp_cycle_effects.txt:520` |
| `div_scale_coeff` — Bâtiments (coeff. saturation) | **`0.02`** | `bp_diversity_effects.txt:82` |
| `div_scale_min` — Bâtiments (échelle min saturation) | **`3`** | `bp_diversity_effects.txt:83` |
| `div_factor_min` — Bâtiments (plancher saturation) | **`0.4`** | `bp_diversity_effects.txt:101` |
| `ctl_prox_coeff` — Contrôle / Proximité | **`0.0075`** | `bp_control_values.txt:14` |
| `bp_bs_margin` — Trésorerie (marge cible compte) | **`5%`** | `bp_cycle_effects.txt:341` |
| `bp_bs_bank_months` — Trésorerie (horizon prioritaire, mois) | **`12`** | `bp_cycle_effects.txt:304` |
| `bp_bs_far_months` — Trésorerie (horizon lointain, mois) | **`36`** | `bp_cycle_effects.txt:338` |
| `bp_phase_thin` — Trésorerie (excédent faible) | **`5%`** | `bp_cycle_effects.txt:368` |
| `bp_phase_long_startup` — Trésorerie (facteur compte faible) | **`50%`** | `bp_cycle_effects.txt:371` |
| `bp_fn_reads` — Bâtiments (lectures non enreg./mois) | **`24`** | `bp_cycle_effects.txt:499` |
| `bp_fn_work` — Bâtiments (paires non enreg./mois) | **`600`** | `bp_cycle_effects.txt:500` |
| `bp_fn_max` — Bâtiments (départs non enreg./mois) | **`1`** | `bp_cycle_effects.txt:501` |
| `bp_fn_every` — Bâtiments (cadence non enreg., mois) | **`6`** | `bp_cycle_effects.txt:502` |
| `order_min_profit` — Commerce (profit min ordre) | **`0`** | `bp_defines.txt:8` |
| `bp_api_order_xfloor` — Commerce (plancher profit export) | **`0.25`** | `bp_cycle_effects.txt:330` |
| `bp_api_order_xfood` — Commerce (stock export nourriture) | **`50%`** | `bp_cycle_effects.txt:332` |
| `bp_api_order_xwar` — Commerce (stock export guerre, mois) | **`6`** | `bp_cycle_effects.txt:333` |
| `bp_pm_short_min` — Technique de production (pénurie min) | **`5%`** | `bp_cycle_effects.txt:84` |
| `bp_api_stock_months` — Marché (stock exempté, mois) | **`12`** | `bp_cycle_effects.txt:76` |
