---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Référence technique"
chapterCode: "R3"
chapterLead: "Compatibilité et API (v6)"
refBadges: [{"cls": "is-cadence", "text": "bp_api_version = 6"}, {"cls": "is-on", "text": "Lecture dynamique des defines"}, {"cls": "is-on", "text": "Compatible Automatisation de la cour"}]
---

# Compatibilité et API externe (v6)


## 1. Lecture dynamique des règles et compatibilité

Automatisation de l'économie évite de figer les valeurs d'équilibrage dès que le moteur les expose :

- **Définitions en direct (`define:`)** : entretien de capacité commerciale, seuil de satisfaction des levées, résistance maximale aux maladies, facteur d'inflation de frappe, modificateur de compétence du conseil, règles de distance et d'attractivité des marchés, coût des O.C.R., seuils d'usure/réparation navale et réserve maximale de marins sont lus dynamiquement.
- **Effets dynamiques des bâtiments** : les bâtiments ajoutés par d'autres mods ou modifiés sont inspectés à l'exécution (`bp_fx_*`, `bp_wt_*`) afin de classer automatiquement les bâtiments d'éducation, alimentation, stockage, santé, foi, fortification, présence maritime et contrôle.
- **Seuils de rang** : si un autre mod abaisse la population requise pour passer de Ville à Cité sous `30 000`, le mod s'adapte dynamiquement dès qu'il l'observe.
- **Limitation connue** : évitez d'utiliser un autre mod de **construction automatique** qui se dispute la même Trésorerie et les mêmes emplacements de chantier. Les mods modifiant le panneau **Objectifs** peuvent entrer en conflit avec la création automatique de patrouilles (vous pouvez créer les patrouilles manuellement ; les flottes confiées les rejoindront).

## 2. Intégration d'Automatisation de la cour

Lorsque le mod compagnon **Automatisation de la cour** est actif :

- La décision ouvre une fenêtre combinée (**Automatisation de l'économie et de la cour : réglages**) dotée d'une page **Cour** supplémentaire.
- Un compte dédié **Cour** (défaut **`15%`**, plage `0–30%`) s'ajoute à Fondations, Éducation, Alimentation, Santé et Foi, soumis au même `Plafond des comptes` (`60%`).
- Le compte Cour n'épargne que tant qu'Automatisation de la cour demande des fonds (`cau_api_court_want`) et ne paie que pour ce mod via `bp_api_court_budget`.

## 3. Référence de l'API externe (`bp_api_version = 6`)

Les noms `bp_api_*` publiés sont garantis stables d'une version à l'autre (jamais renommés ni supprimés sans préavis). Les symboles `bp_` non listés sont internes et peuvent changer librement.

### Déclencheur (`trigger`)

| Nom | Portée | Signification |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Vrai lorsque Automatisation de l'économie est actif pour un pays humain (`bp_api_enabled` défini) |

### Variables de sortie en lecture seule (`country`)

| Variable | Signification |
| --- | --- |
| `bp_api_version` *(script value)* | Version actuelle de l'API (`6`) |
| `bp_api_base_sum` *(script value)* | Somme des parts `routes`, `marchés`, `urbanisation` et `contrôle` |
| `bp_api_last_built` | Constructions lancées lors du dernier examen |
| `bp_api_last_spent` | Ducats dépensés lors du dernier examen (comptes par objet et publics inclus) |
| `bp_api_court_on` | `1` lorsque le compte Cour est actif |
| `bp_api_court_bank` | Solde actuel épargné sur le compte Cour |
| `bp_api_court_budget` | Montant que Automatisation de la cour peut dépenser maintenant (`0` en dette/pénurie) |

### Principales variables de configuration (`country`)

| Variable | Défaut | Signification |
| --- | --- | --- |
| `bp_api_enabled` | Non défini (OFF) | Interrupteur principal (sa présence active le mod) |
| `bp_api_marked_only` | Non défini (OFF) | Mode expansion automatique `Marqués` |
| `bp_api_cadence_mode` | `1` (Quotidien) | `0` mensuel, `1` quotidien jours 1–20, `2` à la fin des travaux |
| `bp_api_max_payback_months` | `60` | Amortissement de base en mois (`12–240`) |
| `bp_api_reserve_months` | `1` | Mois de revenu gardés en Trésorerie (`0–24`) |
| `bp_api_reserve_min` | `50` | Plancher minimal d'or en ducats |
| `bp_api_non_treasury_weight` | `1` | Poids du bénéfice hors Trésorerie (`0–1`, classement seul) |
| `bp_api_road_share` | `0.06` | Part du compte Routes (`0–0.5`, défaut Croissance) |
| `bp_api_market_share` | `0.1` | Part du compte Marchés (`0–0.5`, défaut Croissance) |
| `bp_api_urban_share` | `0.1` | Part du compte Urbanisation (`0–0.5`, défaut Croissance) |
| `bp_api_control_share` | `0.04` | Part du compte Contrôle (`0–0.5`, défaut Croissance) |
| `bp_api_base_share` | `0.2` | Ancienne part combinée, maintenue synchronisée |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Parts des comptes publics (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Plafond cumulé des comptes hors bénéfice (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Mois de stock exemptant une pénurie |
| `bp_api_debt_build` | Non défini (OFF) | Construire normalement même endetté |
| `bp_api_war_prep` | Non défini (OFF) | Priorité biens de guerre + maintenance de guerre + amélioration forts. Le mod ajuste l’entretien militaire uniquement si « Ensemble des finances » et « Maintenance militaire » sont activés. |
| `bp_api_respect_building_limit` | Non défini (OFF) | Respecter la limite de bâtiments autorisés |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Non défini (OFF) | `2` = conseils seuls, autre valeur = automatique |
| `bp_api_cab_enabled` | Non défini (OFF) | Activer l'automatisation du Conseil |
| `bp_api_navy_enabled` | Non défini (OFF) | Activer le module Présence maritime |
| `bp_api_road_mode` | `1` (Standard) | `1` Standard, `2` Meilleurs itinéraires, `3` Maillage complet |
| `bp_api_road_max` | `5` | Limite mensuelle pour Meilleurs itinéraires / Maillage (`1–50`) |
| `bp_api_road_upgrade` | `1` | Remplacer les anciennes routes (`0` = nouveaux tronçons seuls) |
| `bp_api_tr_turns` | `1` | Limite annuelle partagée des droits urbains auto (`1–4`) |
| `bp_api_tr_ind_off` / `_mkt_off` / `_port_off` | Non défini | Désactiver / changer mode Industrie, Marchés ou Ports |
| `bp_api_tr_rgo_enabled` / `_off`, `_food_enabled` / `_off`, `_edu_enabled` / `_off` | Non défini (Conseil) | Activer auto ou désactiver O.C.R., Nourriture ou Éducation |
| `bp_nv_direct` | Non défini (Patrouilles) | Utiliser la Présence directe depuis les ports propres |
| `bp_nv_all_seas` | Non défini (Rentables) | Porter toutes les mers accessibles jusqu'à l'objectif |
| `bp_rf_army` | Non défini (OFF) | Construire pour la réserve de soldats de l'armée régulière |
| `bp_rf_target` | `0` (Auto) | Effectif cible explicite (`0–5,000,000`) |
| `bp_rf_factor` | `1` | Multiplicateur automatique d'investissement (`0–3×`) |
| `bp_rf_sea_share` | `1` | Part de flotte manquante planifiée en ports/marins (`0–1`) |

### Listes de classification dynamique des effets (`bp_fx_*`)

Remplies dès `bp_fx_have = 1` : `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand`, et `bp_fx_idle`.
