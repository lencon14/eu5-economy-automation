---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-research"
chapterGroup: "Systèmes optionnels"
chapterCode: "09"
chapterLead: "Ouvrez la liste des avancées pour obtenir une suggestion ou confier la file au MOD."
---

# Recherche

[Fenêtre des paramètres & Listes](./settings) → **Recherche**

Cette fonction est désactivée au départ. Activez le commutateur général et choisissez un mode. La recherche n’ouvre aucune fenêtre de sa propre initiative.

| Mode de recherche | File d'attente de recherche |
| --- | --- |
| **Désactivé** | Aucune suggestion. La file reste intacte. |
| **Suggestions** | <span class="ea-control-label">Ouvrir les avancées</span><br>Ouvrez « Avancées » pour voir les suggestions. Vous gérez la file. |
| **Ajout sur demande** | <span class="ea-control-label">Ouvrir la liste et ajouter</span><br>Ce bouton des paramètres ouvre la liste et ajoute plusieurs avancées selon les possibilités du moment. |
| **Ajout à l’ouverture** | <span class="ea-control-label">Ouvrir et actualiser la file</span><br>À chaque ouverture de « Avancées », la recherche en cours et les ajouts protégés gardent leur ordre. Les autres choix du MOD sont réévalués. |

Les deux modes d’ajout suspendent la recherche automatique du jeu. À la fin de la délégation, le MOD ne la réactive que s’il l’a lui-même suspendue. Si vous réactivez la recherche automatique pendant la délégation, le MOD la suspend de nouveau au prochain contrôle.

## Taille visée de la file {#batch}

La cible initiale est de 3 avancées au total. Avec une recherche en cours et une avancée ajoutée à la main, il reste une place. Quatre entrées existantes sont toutes conservées.

::: tip Suggestion après la file actuelle
Même si la file est pleine, le mode de suggestion propose une avancée pour la suite. La file reste intacte.
:::

Inclut les recherches en cours et manuelles. Réduire ce nombre conserve les ajouts protégés.

## File d'attente de recherche {#queue}

Les ajouts hérités, la recherche en cours et les prérequis des choix manuels restent protégés.

<span class="ea-control-label">Retirer</span> → <span class="ea-control-label">Ouvrir la liste et retirer</span>

Retirer un prérequis retire aussi les éléments qui en dépendent. Ils pourront être choisis à nouveau au prochain calcul.

## Objectifs prioritaires {#priority}

Choisissez une ère dans l’arbre, fermez-le et revenez aux paramètres. Sélectionnez un nom pour voir les prérequis et la durée estimée. Ce bouton confirme le choix.

<span class="ea-control-label">Ouvrir l’arbre</span> → <span class="ea-control-label">Recherche</span> → <span class="ea-control-label">Chercher</span> → <span class="ea-control-label">Ajouter aux priorités</span>

::: warning Ouvrir l’arbre
Un clic dans l’arbre du jeu ajoute l’avancée à la file. Fixez vos priorités ici.
:::

Priorité aux objectifs et à leurs prérequis, dans cet ordre. Les objectifs bloqués restent sur la liste pendant l’examen du suivant.

<span class="ea-control-label">Retirer</span> · Retire la priorité et conserve la file actuelle.

## Limite d’ère {#age-range}

Terminer l’ère d’abord · Jusqu’à 1 ère d’avance · Jusqu’à 2 ères d’avance · Jusqu’à l’ère actuelle

Départ à l’ère la plus ancienne avec des avancées disponibles ou en file. Les avancées bloquées, notamment par une institution, attendent le déblocage.

**Seuls les objectifs choisis et leurs prérequis peuvent dépasser la limite d’ère.** Après l’adoption d’une institution, les conditions sont réévaluées à la prochaine ouverture de la liste ou au prochain ajout groupé.

## Priorités de recherche {#fields}

Économie · Armée · Maritime · Affaires intérieures · Diplomatie · Savoir

L’économie occupe initialement le premier rang. Réglez les coefficients par domaine et choisissez les critères nationaux à prendre en compte. Choisissez un rang puis un domaine. Poids de ×4, ×2 et ×1, ou ×0,5 hors classement. Videz les rangs pour les égaliser.

## Avancées antérieures {#earlier}

Par valeur · Ancienne 1 fois sur 3 · Favoriser les anciennes · Les plus anciennes

Par défaut, toutes les ères jusqu’à l’ère actuelle sont admises. Chaque ère de retard multiplie la valeur par 1,5. Un choix ordinaire sur trois favorise la plus ancienne ère disponible ayant au moins deux ères de retard.

L’écart se mesure depuis l’ère actuelle. Seuls les choix ordinaires du MOD déjà acquis comptent pour la fréquence.

::: info Ouvrir les avancées
Liste non vérifiée. Effacez la recherche et les filtres, puis rouvrez-la.
:::
