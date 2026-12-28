---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-ref-diag"
chapterGroup: "Référence technique"
chapterCode: "R2"
chapterLead: "Seuils exacts, valeurs par défaut et diagnostics"
refBadges: [{"cls": "is-cadence", "text": "Guide de dépannage"}, {"cls": "is-on", "text": "Diagnostic rapide"}]
---

# Conditions → Comportement et diagnostics


Utilisez ces tableaux pour savoir **pourquoi** le mod a construit, ignoré, fermé ou suspendu un élément.

## 1. Glossaire des statuts de « Derniers candidats »

Affiché sur la page **Bâtiments** sous **Derniers candidats** (couvre le dernier cycle d'examen) :

| Statut | Condition exacte qui l'a déclenché | Comment y remédier |
| --- | --- | --- |
| **Construction impossible** | Le contrôle de construction du jeu a refusé ce niveau (niveau max, tech/loi manquante, emplacement verrouillé ou Trésorerie) | Vérifier l'infobulle du bouton de construction du jeu dans ce lieu |
| **En attente de relevés** | Moins de **3 mois** de relevés de bénéfice enregistrés | Attendre l'accumulation de 3 relevés mensuels |
| **Aucune valeur attendue** | La valeur mensuelle attendue (bénéfice moins baisse sur 3 mois) est `≤ 0` | Changer de technique ou corriger les pénuries d'intrants / de demande |
| **Amortissement trop long** | Somme des valeurs sur `base_payback_months + extension_months` `< prix` | Augmenter `Amortissement maximal (mois)`, réduire le coût ou attendre la prolongation long terme |
| **Biens insuffisants** | Un matériau de construction requis est en pénurie au marché **et** son stock est illisible | Importer ce matériau via Commerce / Ordres commerciaux |
| **Main-d'œuvre insuffisante** | `sans-emploi + promus_sous(fenêtre_promotion) < effectif_nouveau_niveau` | Augmenter `Mois prévus pour la promotion` (défaut `24`) ou attendre la population |
| **Reporté ce mois-ci** | A passé tous les contrôles, mais budget mensuel, limite par marché ou limite globale (`50/mois`) épuisés | Augmenter les débuts par marché (défaut `6`), réduire la réserve ou attendre le mois suivant |
| **Lancé** | Le chantier a été mis en file lors du dernier examen | — |
| **En construction** | Un niveau est déjà en cours de construction dans ce lieu | — |
| **Limite de bâtiments** | Dépasse la limite autorisée (`Respecter la limite de bâtiments` activé) **ou** lieu sur le front en guerre | Désactiver `Respecter la limite de bâtiments`, ou attendre la paix / un recul du front |

## 2. « Pourquoi le mod ne construit-il rien en ce moment ? »

Vérifiez ces conditions de haut en bas (la première correspondance arrête tous les lancements) :

| # | Condition | Effet | Solution / Vérification |
| --- | --- | --- | --- |
| 1 | L'interrupteur principal `Construire et améliorer automatiquement` est **désactivé** | Ne lance rien ; finit seulement de rendre les éléments repris | Ouvrir les réglages → activer l'engrenage en haut à gauche |
| 2 | `dette > 12 × excédent_mensuel` OU `(dette > 0 ET solde ≤ 0)` | Tous les nouveaux chantiers en pause (techniques actives) | Rembourser la dette, stabiliser le solde ou activer `Construire même endetté` |
| 3 | `Trésorerie ≤ seuil_à_garder` | Aucun fonds disponible au-dessus de la réserve (`≥ 50d` ou `50d + déficit`) | Réduire `Ducats à garder` / `reserve_min` ou accroître l'excédent |
| 4 | En guerre ET maintenance militaire encore illisible | Tous les chantiers en pause jusqu'à lecture | Attendre le mois suivant |
| 5 | Chaque candidat est sur le **front** (distance `≤ 50` d'une frontière ennemie, assiégé/occupé ou voisin) | Aucun lancement sur les lieux du front | Attendre un déplacement du front ou la fin de la guerre |
| 6 | `Ce qui est construit` est réglé sur **`Marqués`** | Ignore tout bâtiment non marqué ; attend s'il n'y a aucune marque d'expansion auto. | Marquer des bâtiments dans le jeu ou repasser sur `Tout` |
| 7 | `Respecter la limite de bâtiments` est **activé** | Bloque les niveaux dépassant la limite autorisée | Désactiver l'option ou attendre une limite supérieure |
| 8 | `Mois prévus pour la promotion` est à `0` | Exige tous les travailleurs déjà sans emploi **aujourd'hui** | Rétablir la valeur par défaut (`24` mois) |

## 3. « Pourquoi une technique de production n'a-t-elle pas changé ? »

| Cause | Vérification exacte |
| --- | --- |
| Gain sous le seuil | Le gain doit dépasser **`max(0,02 ; 10% × max(|meilleure|, |actuelle|))`** |
| Intrant en pénurie | Pénurie **`> 5%`** ET stock **`< 12 mois`** (seuls les bâtiments à l'arrêt contournent ce point) |
| Table des pénuries absente | Juste après un chargement, attend la table mensuelle des pénuries |
| Frein de montée en charge actif | Intrant en pénurie dans l'une des **6 dernières tables mensuelles** (1 changement au 1er intervalle, puis selon l'offre libre) |
| Exclu | Type désactivé sous **Par type → Techn.**, ou lieu dans **Lieux exclus** |
| Option coupée | L'interrupteur `Techniques de production` est désactivé |

## 4. Référence rapide de diagnostic par système

| Système | Raison fréquente d'absence d'action |
| --- | --- |
| **Route** | Standard : autre route du mod en cours, `MA ≥ 75%`, profit `< 0.5`, gain `< 1`, délai dépassé ou bois/pierre/sable vides. Meilleurs itinéraires / Maillage : limite mensuelle (`1–50`, défaut `5`) atteinte ou remplacement coupé |
| **Urbanisation** | Plafond simultané (`1–4`, `1`/province) plein ; ressource exclue (`or/argent/fer/chevaux`), bailli, `< 1` niveau dispo, perte nette ou matière première en pénurie (`< 12m`) ; nourriture moyenne 12m déficitaire ou stock `< 24m` ; compte Ville/Cité `< 700 / 2,500 / 8,800` ou trésorerie `< 1,200 / 4,400 / 16,000` (ou `1.1×`) |
| **Nouveau marché** | Bouton sur `Désactivé` ou `Voir les conseils` ; `MA ≥ 50%` ; `< 6` lieux ; gain sous la marge d'erreur ; délai `> 0.5×` en épargne ; attente 1 an / 5 ans ; rébellion `> 50%` et `≥ 10%` pop. ; déplacement plus rentable |
| **Déplacement de marché** | Bouton sur `Désactivé` ou `Voir les conseils` ; marché de la capitale ; exclu dans `Par marché → Déplacer` ; blocage 5 ans ou délai global 1 an ; nouveau marché plus rentable |
| **Conseil** | Tâche en pause 1 an (non urgente, rébellion `< 75%`) ; siège en `Exclu`, `Cette tâche seule` ou siège **13+** (12 sièges déléguables max) ; `Apaiser` ignoré si l'ordre atteint `25%` à l'impôt minimal |
| **Patrouille / Construction navale** | Guerre ou `Préparation à la guerre` ; flotte non confiée ; Présence directe exige des flottes réparées dans vos ports ; mer `Agitée` sans `Priorité` ; plafond marins (`50%` / `50%`) ; recrutement ouvert manuellement (attend le prochain réglage auto) |

## 5. Matrice de réversibilité et désinstallation

| Action | Effet immédiat | Examen mensuel suivant |
| --- | --- | --- |
| Désactiver **Droits à l'exportation** | Rétablit les valeurs d'avant le mod (`0` si ni `0` ni plafond) ; rétablit `Droits de douane` si le mod l'avait coupé | — |
| Désactiver **Fermeture et réouverture** | Retire aussitôt les subventions du mod ; commence à rouvrir les bâtiments fermés par le mod | Retente la réouverture des bâtiments bloqués |
| Désactiver **Subventions** seules | Conserve les subventions en place jusqu'à la revue suivante | Retire les subventions du mod |
| Désactiver **Commerce des marchés** | Rend les marchés gérés par le mod à l'automatisation du jeu (conserve échanges actifs et arrêts manuels) | — |
| Désactiver **Ordres commerciaux** | Annule les ordres du mod ; rend vos ordres tels quels (les ordres multi-biens remplacés ne sont pas reconstruits) | — |
| Désactiver l'**interrupteur principal** | Ne lance rien ; lance la restitution de contrôle | Termine les réouvertures / restitutions en attente |
| **Retirer le mod de la sauvegarde** | Désactivez **toujours** l'interrupteur principal avant — sinon les automatisations du jeu coupées restent désactivées jusqu'à réactivation dans le Panneau Automatisation | — |
