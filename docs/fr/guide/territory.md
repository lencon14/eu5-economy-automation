# Contrôle, Marchés, Lieux & Droits urbains

<div class="ea-glance"><span class="ea-badge is-on">Baillis : ON</span><span class="ea-badge is-manual">Gouverneurs : Manuel</span><span class="ea-badge is-off">Marchés : OFF</span><span class="ea-badge is-on">Droits urbains : ON</span><span class="ea-badge is-off">Droits de marché : OFF</span></div>

<FlowChartOps kind="markets" />

### En bref : contrôle, marchés, lieux prioritaires et droits urbains

| Fonction | Défaut | Conditions clés | Limite / Repos |
| --- | --- | --- | --- |
| **Baillis (contrôle)** | ON | `ΔAssiette − Maint.`, maint. `≤ 50%` exc., amort. `≤ 20 ans` | Max `1/mois` |
| **Gouverneurs loc./nav.** | **Manuel** | Jamais construits par le mod ; comptent dans les calculs | Choix du joueur |
| **Nouveaux marchés** | OFF (3 pos.) | `AM < 50%`, 8 sites, `≥ 6` lieux, amort. `0,5×` en épargne | `1/an`, `5 ans`, bloc. réb. |
| **Déplacement marché** | OFF (3 pos.) | `800 × (1 + infl.)`, jamais cap., `≥ 6` lieux restent | `5 ans`, `1 an` global |
| **Prioritaire / À dével.** | Aucun | Rang `× 1,5` ; rural prioritaire attend la Ville | `1` place/m (neuf/contr./pub.) |
| **Droits urbains** | ON (Mar. OFF) | Droits industriels, `PI ≥ 95`, garde réserve capitale | Max `1/an` |

::: tip Référence technique
Conditions exactes, formules, seuils et cas particuliers : [Contrôle, marchés, déplacement et droits urbains](/fr/reference/conditions-and-formulas#territory) · [Diagnostics et dépannage](/fr/reference/troubleshooting) · [Compatibilité et API (v5)](/fr/reference/api-and-compatibility)
:::

## 5. Investir dans le contrôle

- Construit des Baillis (relèvent le contrôle maximum d'une colonie rurale), sauf si leur type est sur « Exclu » dans « Par type ». Le mod ne construit jamais de Gouverneurs locaux ni navals, même dans une sauvegarde où une version précédente devait en construire : leur emplacement engage tout le pays, c'est donc vous qui décidez et qui les construisez. Ceux que vous avez construits comptent dans les calculs du contrôle, des routes et des marchés.
- Valeur = assiette fiscale ajoutée par le contrôle accru − maintenance. La part n'atteignant pas le pays compte selon « Valeur du Bénéfice hors Trésorerie » dans l'ordre ; l'amortissement est jugé sur la valeur entière. La maintenance doit aussi tenir dans la moitié de l'excédent mensuel. Au plus un par mois.
- L'argent est vu en dernier : parmi les bâtiments auxquels seul l'argent manque, celui de plus haute valeur par ducat devient la cible du compte du contrôle (section 7), pour laquelle on épargne. Avec un compte, seul l'argent de ce compte sert ; sans compte (« Fondations » de « Parts hors bénéfice » à 0), au plus la moitié de l'or au-dessus de la réserve.
- Seulement si le prix revient dans « Investissements en Contrôle : amortissement (années) ». Le délai configuré est le délai de base ; la prolongation automatique est décrite en section 7.

## 6. Nouveaux marchés et déplacement (désactivés par défaut)

- Candidats : vos villes et cités et les lieux à accès au marché sous 25%. Sauf les lieux liés au propriétaire de leur marché actuel par un traité sur l'Attractivité commerciale (comme le fait le jeu).
- Un nouveau marché sert vos lieux qu'aucun marché ne dessert bien (accès au marché sous 50%). Ces zones sont examinées l'une après l'autre, quelques mois chacune : jusqu'à huit emplacements possibles, l'accès au marché depuis chacun étant calculé pas à pas comme pour un déplacement. Valeur d'un emplacement = ce que ces lieux gagnent en assiette fiscale × contrôle × accès au marché, moins tout ce que perdent vos lieux ; le gain des lieux déjà bien desservis ne compte pas, et le choix de « À développer en premier » n'intervient pas. Le gain doit dépasser l'erreur possible de l'estimation, et au moins six lieux doivent rejoindre le marché.
- Coût estimé : (250 + 5 × revenu national mensuel) × (1 + inflation) × accès au marché (minimum 10%). Le prix réel du jeu est payé.
- Le meilleur emplacement de la zone est construit si le revenu ajouté rembourse le prix dans la moitié de « Investissements en Contrôle : amortissement (années) » (dans le délai entier si l'or est déjà là). Au plus un par an, un à la fois. L'argent vient du compte des marchés (section 7). Pendant qu'on épargne pour l'un, les autres zones attendent. Sous l'explication de « Nouveaux marchés », vous voyez pour chaque zone où un marché viendra, ou pourquoi pas encore.
- Après le début payé d'un marché, le même pays attend normalement 5 ans avant de réessayer au même endroit. Un accès au marché qui passe d'au moins 25% à moins de 25% peut rouvrir le candidat ; un autre pays n'est pas concerné.
- Pas là où les partisans d'une rébellion avancée à plus de 50% font 10% ou plus de la population, ni sur le front en temps de guerre : à faible contrôle, un marché accroît l'impôt impossible à percevoir et accélère la rébellion.
- <strong>Déplacement de marchés</strong> (désactivé ; interrupteur à part) : déplace le centre d'un marché vers la ville (ou plus grand) de ce marché d'où l'accès au marché rapporte le plus à votre pays : la somme assiette fiscale × contrôle × accès au marché de tous vos lieux, avec ceux que le marché gagnerait sur ses voisins ou leur céderait. Le mod examine vos marchés l'un après l'autre, deux à quatre mois chacun, et calcule l'accès au marché pas à pas (terrain, routes, cours d'eau, côtes, ports). Il déplace le centre quand le gain dépasse l'erreur possible de l'estimation, que le revenu ajouté rembourse le prix et les bâtiments de marché perdus dans la durée de « Investissements en Contrôle : amortissement (années) », qu'au moins six lieux restent dans le marché et que le compte des marchés contient le prix du jeu (avec « Fondations » à 0, il n'y a pas de compte : l'or au-dessus de la réserve doit valoir au moins deux fois le prix). Le marché de la capitale n'est jamais déplacé ; un marché créé ou déplacé reste cinq ans, et le lieu qu'un marché a quitté n'en reçoit pas de nouveau pendant cinq ans. Aucune des deux extrémités ne peut être sur le front ni dans un lieu exclu ; pendant un an après une création ou un déplacement, ni l'un ni l'autre n'a lieu. « Par marché » dit pour chaque marché pourquoi il reste ou bien où il va ; un marché exclu là avec « Déplacer » n'est pas déplacé (cela reste dans les emplacements personnalisés, mais n'est pas écrit hors de la sauvegarde). Le coût compte dans les dépenses du mois. Le compte des marchés épargne tant que l'un des deux interrupteurs est activé. Si les deux le sont, le prochain nouveau marché passe d'abord : le prix d'un déplacement est épargné les mois où l'on n'épargne pas pour un nouveau marché. Un nouveau marché dont le compte n'atteindrait pas le prix en 36 mois, ou qui attend de l'or sans compte, ne retient pas le déplacement. Après un nouveau marché, c'est le tour d'un déplacement déjà trouvé ; et là où un déplacement desservira une zone, il passe avant un nouveau marché.
- Chacun des deux est sur « Désactivé » (au départ), « Voir les conseils » ou « Automatique » (ce que cette section appelle activé). Avec « Voir les conseils », le mod fait le même calcul et affiche le lieu, le revenu ajouté, le prix et le nombre d'années pour l'amortir ; il n'épargne rien, ne paie rien, et un simple conseil ne fait rien attendre d'autre. Une fois la chose faite par vous, il recalcule sur la nouvelle carte.

## 10. Lieu prioritaire et lieux à développer

### Lieu prioritaire

*(« À développer en premier » sur la page « Lieux »)*

« Choisir sur la carte » désigne un de vos lieux. Il est alors prioritaire pour devenir ville et cité et pour les nouveaux bâtiments, et il change de rang et reçoit manufactures navales et canaux même si « Passage en ville et en cité » ou « Canaux et manufactures navales » est désactivé (des ponts seulement s'ils sont activés ; section 8). Une colonie rurale ne construit rien d'autre avant d'être ville (tant que le jeu permet ce rang et que le compte de l'urbanisation peut le payer, et pas en cas de dette) ; devenir ville passe avant les Baillis. « Retirer » enlève le choix. La capitale n'est jamais déplacée.

### Lieux à développer

*(« Lieux à développer »)*

« Choisir sur la carte » désigne autant de vos lieux que vous voulez ; le choisir à nouveau le retire, et « Tout effacer » vide la liste. Avec « Développement selon conditions », vos lieux qui remplissent toutes les conditions fixées s'ajoutent au début de chaque mois : Intégration, Colonie rurale ou Ville / Cité, Contrôle inférieur à, Accès au marché inférieur à, population inférieure à ou d'au moins, et même Province, Contrée, Région ou Marché qu'un lieu choisi (tout est désactivé au départ ; les terres prises qui les remplissent entrent d'elles-mêmes). Le mod ne les choisit jamais lui-même. Dès le mois suivant, les nouveaux bâtiments, les Baillis et les bâtiments publics gardent chacun une place par mois pour ces lieux, qui comptent 1,5 fois plus dans l'ordre ; un bâtiment doit toujours s'amortir dans le même délai. Les lieux au front et les lieux exclus ne lancent rien pour l'instant. Là où des rebelles ayant passé la moitié de leur progression regroupent un dixième de la population, cette préférence et les tâches de croissance du conseil sont suspendues, mais la construction ordinaire peut continuer (la marque reste). La liste montre pour chaque lieu le Contrôle et l'Accès au marché, son état (« En chantier », « En attente », « Front », « Rebelles », « Pas à vous »), ce que le mod y a lancé ce mois-ci et payé, et jusqu'où ses candidats de bâtiments sont allés ; en dessous, le total du mois. « Voir sur la carte » passe au mode de carte « Lieux à développer ».

## 11. Droits urbains

- <strong>Droits urbains</strong> (activé) : octroie des droits industriels, au plus un par an, grâce à l'influence politique, dans la limite des droits existants, des emplacements, des lois et de la réservation de la capitale. Les droits existants ne sont jamais révoqués. Désactiver annule les octrois pas encore faits.
- <strong>Droits de marché</strong> (désactivé ; seulement si ce qui précède est activé) : ajoute des droits de marché là où l'accès au marché mesuré est insuffisant, classés séparément de l'industrie.
- <strong>Droits urbains recommandés</strong> : « Recommander des droits urbains » donne une lecture seule des meilleurs lieux pour les droits d'industrie, de marché, d'O.C.R., de nourriture, d'éducation et de port, et des améliorations d'un droit existant. Elle n'octroie ni ne dépense rien ; « Ouvrir les droits urbains » ouvre le panneau normal du jeu, où la confirmation et le prix du jeu s'appliquent.
