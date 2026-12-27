---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-api"
chapterGroup: "Référence technique"
chapterCode: "R3"
chapterLead: "Compatibilité et API (v5)"
---

# Compatibilité et API externe (v5)

<div class="ea-glance">
  <span class="ea-badge is-cadence">bp_api_version = 5</span>
  <span class="ea-badge is-on">Lecture dynamique des defines</span>
  <span class="ea-badge is-on">Compatible Automatisation de la cour</span>
</div>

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

## 3. Référence de l'API externe (`bp_api_version = 5`)

Les noms `bp_api_*` publiés sont garantis stables d'une version à l'autre (jamais renommés ni supprimés sans préavis). Les symboles `bp_` non listés sont internes et peuvent changer librement.

### Déclencheur (`trigger`)

| Nom | Portée | Signification |
| --- | --- | --- |
| `bp_api_is_active` | `country` | Vrai lorsque Automatisation de l'économie est actif pour un pays humain (`bp_api_enabled` défini) |

### Variables de sortie en lecture seule (`country`)

| Variable | Signification |
| --- | --- |
| `bp_api_version` *(script value)* | Version actuelle de l'API (`5`) |
| `bp_api_last_built` | Constructions lancées lors du dernier examen |
| `bp_api_last_spent` | Ducats dépensés lors du dernier examen (comptes Fondations et publics inclus) |
| `bp_api_court_on` | `1` lorsque le compte Cour est actif |
| `bp_api_court_bank` | Solde actuel épargné sur le compte Cour |
| `bp_api_court_budget` | Montant que Automatisation de la cour peut dépenser maintenant (`0` en dette/pénurie) |

### Principales variables de configuration (`country`)

| Variable | Défaut | Signification |
| --- | --- | --- |
| `bp_api_enabled` | Non défini (OFF) | Interrupteur principal (sa présence active le mod) |
| `bp_api_marked_only` | Non défini (OFF) | Mode expansion automatique `Marqués` |
| `bp_api_cadence_mode` | `1` (Quotidienne) | `0` mensuelle, `1` quotidienne jours 1–20, `2` à la fin des travaux |
| `bp_api_max_payback_months` | `60` | Amortissement de base en mois (`12–240`) |
| `bp_api_reserve_months` | `1` | Mois de revenu gardés en Trésorerie (`0–24`) |
| `bp_api_reserve_min` | `50` | Plancher minimal d'or en ducats |
| `bp_api_non_treasury_weight` | `1` | Poids du bénéfice hors Trésorerie (`0–1`, classement seul) |
| `bp_api_base_share` | `0.2` | Part du budget mensuel versée aux comptes Fondations |
| `bp_api_edu_share` / `_food_` / `_health_` / `_faith_` | `0.05` | Parts des comptes publics (`0–0.3`) |
| `bp_api_frame_cap` | `0.6` | Plafond cumulé des comptes hors bénéfice (`0.3–0.9`) |
| `bp_api_stock_months` | `12` | Mois de stock exemptant une pénurie |
| `bp_api_debt_build` | Non défini (OFF) | Construire normalement même endetté |
| `bp_api_war_prep` | Non défini (OFF) | Priorité biens de guerre + maintenance de guerre + amélioration forts |
| `bp_api_respect_building_limit` | Non défini (OFF) | Respecter la limite de bâtiments autorisés |
| `bp_api_market_enabled` / `bp_api_market_move_enabled` | Non défini (OFF) | `2` = conseils seuls, autre valeur = automatique |
| `bp_api_cab_enabled` | Non défini (OFF) | Activer l'automatisation du Conseil |
| `bp_api_navy_enabled` | Non défini (OFF) | Activer le module Présence maritime |

### Listes de classification dynamique des effets (`bp_fx_*`)

Remplies dès `bp_fx_have = 1` : `bp_fx_read`, `bp_fx_differs`, `bp_fx_unknown`, `bp_fx_edu`, `bp_fx_food`, `bp_fx_store`, `bp_fx_health`, `bp_fx_life`, `bp_fx_pest`, `bp_fx_faith`, `bp_fx_fort`, `bp_fx_shore`, `bp_fx_lifts`, `bp_fx_control`, `bp_fx_boost`, `bp_fx_hand`, et `bp_fx_idle`.
