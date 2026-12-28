---
sidebar: false
aside: false
pageClass: "ea-book ea-ch-construction"
chapterGroup: "Spécification"
chapterCode: "03"
chapterLead: "Agrandissements, nouveaux bâtiments, O.C.R., routes, améliorations, urbanisation, canaux et manufactures navales."
glanceKey: "construction"
---

# Bâtiments, Construction & O.C.R.

<FlowChart kind="buildings" />

### En bref : critères de construction, routes, urbanisation et canaux

| Fonction | Seuil / Formule exacte | Plafond / Limite |
| --- | --- | --- |
| **Agrandissement** | Rentable, complet, `≥ 3m` relevés, amort. plein `≥ prix` | `6/marché`, `1/lieu`, `50/mois` |
| **Main-d'œuvre et promus** | `sans-emploi + promus(24 mois) ≥ effectif` | `0` = sans-emploi actuels seuls |
| **Saturation de la file** | `max(0,4 ; éch. / (éch. + file))` (`éch. ≥ 3`) | Classement seul (courbe douce) |
| **Nouveaux bât. (éprouvés)** | Même marché, meilleur contrôle d'abord (`poids > 0`) | Jusqu'à `3` autres lieux |
| **1er bât. sur un marché** | Autre marché avec `0` possédé, pénurie, val. `0,5×` | `1/type`, `3/mois`, repos `3m` |
| **Routes** | `AM < 75%`, profit `≥ 0,5`, coût `16 / 18,3 / 21,3 / 32`, gain `≥ 1` | `1/mois`, sans détroit |
| **Ville / Cité / Mégalop.** | Pop. `30k` / `400k` ; or `1 200 / 4 400 / 16 000d` (10 ans) | Aucune ville `< 30k` pour fonder |
| **Canaux / Manuf. / Ponts** | Canal : Cité `dév. ≥ 20` ; Manuf. : Ville côtière ; `contr. ≥ 30%` | `1/mois` ; Ponts OFF par défaut |

<FlowChart kind="urban" />

<ZoomShot src="/screenshots/buildings_french.jpg" alt="Page Bâtiments" caption="Page Bâtiments" />

<ZoomShot src="/screenshots/rgo_french.jpg" alt="O.C.R." caption="O.C.R." />

::: tip Référence technique
Conditions exactes, formules, seuils et cas particuliers : [Critères de construction, classement et chantiers](/fr/reference/conditions-and-formulas#buildings) · [Diagnostics et dépannage](/fr/reference/troubleshooting) · [Compatibilité et API (v6)](/fr/reference/api-and-compatibility)
:::

## 3. Agrandissement des bâtiments

### Candidats

vos bâtiments producteurs rentables, au complet, sous leur niveau maximal, sans chantier en cours et avec trois mois de relevés de bénéfice. La marque d'expansion automatique du jeu ne change rien ici, sauf avec « Marqués », au paragraphe suivant.

### Seulement ce qui est marqué

avec « Ce qui est construit » sur « Marqués » (page « Bâtiments », « Conditions » ; « Tout » au départ), le mod ne lance que les bâtiments et O.C.R. réglés sur l'expansion automatique dans le jeu, dans les limites du seuil à garder, de la main-d'œuvre et du budget du mois. Aucun bénéfice n'est exigé ; l'amortissement et les débuts par marché ne sont pas vérifiés. Les marques ne sont lues qu'aux examens faits tant que « Marqués » est choisi, et la construction commence à l'examen suivant. Rien d'autre n'est construit : ni agrandissements ou bâtiments neufs non marqués, ni contrôle, marchés, routes, urbanisation, améliorations, canaux et manufactures navales, bâtiments publics ou destruction. Les comptes de la section 7, sauf celui de la cour, cessent d’épargner et libèrent leur solde. Les O.C.R. marquées sont alors construites par le mod même si « Développement des O.C.R. » est désactivé, et un lieu prioritaire rural n'attend pas de devenir une ville. Techniques de production, commerce, droits de douane, ordres, fermeture et réouverture, options de la Trésorerie et octroi automatique des droits urbains continuent selon leurs réglages. Le jeu peut avertir que son propre développement automatique est désactivé : laissez-le ainsi. Revenir à « Tout » rend à chaque étape son propre réglage, et les marques ne comptent plus.

### Valeur

*(gain attendu par mois)*

le bénéfice du bâtiment. Si le bénéfice a baissé sur les trois derniers mois, la valeur baisse d'autant.

<strong>1 niveau n'est lancé que si tout est vrai</strong> :

- Le jeu autorise la construction (niveau maximal, Trésorerie et autres contrôles du jeu). Le niveau maximal de ce type dans le lieu a encore de la place, chantiers en cours compris.
- « Respecter la limite de bâtiments » (désactivé par défaut) : ne pas ajouter de niveaux au-delà des étages de bâtiments autorisés, constructions en cours comprises. Aucun niveau excédentaire existant n'est supprimé ; les améliorations de remplacement et les investissements sans niveau supplémentaire restent permis.
- Amortissement : la valeur cumulée sur « Amortissement maximal (mois) » atteint le prix. La valeur est le bénéfice entier, sans réduction par « Valeur du Bénéfice hors Trésorerie ». Le délai configuré est le délai de base ; la prolongation automatique est décrite en section 7.
- Intrants : au moins une technique de production du bâtiment a tous ses intrants en quantité suffisante au marché, et aucun de vos bâtiments actifs de ce type dans le même marché n'est sans bénéfice faute d'intrants. Ce point n'est pas vérifié pour les bâtiments lancés avec « Marqués ».
- Matériaux : le bâtiment n'attend que si un matériau est en pénurie au marché et que son stock n'a pas pu être lu. Avec une lecture du stock, il est lancé (le chantier puise dans le stock).
- Main-d'œuvre : sans-emploi du lieu plus promus durant les « Mois prévus pour la promotion » remplissent le nouveau niveau.
- Budget : le prix tient au-dessus du seuil et dans le reste du budget du mois (section 7).
- Nombre : limite configurée par marché, 1 chantier pour 1 lieu et 50 lancements par mois au total.
- Lieu : le lieu vous appartient toujours et n'est pas sur le front en temps de guerre (section 7).

### Ordre

les candidats retenus sont lancés selon leur valeur pour 1 ducat de prix, multipliée par :

- Part atteignant la Trésorerie : rang × (part atteignant la Trésorerie + part restante × « Valeur du Bénéfice hors Trésorerie »). La part atteignant la Trésorerie vaut bénéfice × contrôle × taux du lieu.
- Contrôle : rang × contrôle, pondéré par « Valeur du contrôle ».
- Pénurie : rang × (1 + « Valeur de la réduction des pénuries » × part de pénurie du bien produit).
- Emploi : rang × (1 + « Valeur de l'emploi » × part des sans-emploi pouvant y travailler ; le maximum parmi les candidats du mois = plein).
- « Équilibre des matériaux et stocks » (désactivé par défaut) : favorise les projets rentables qui fournissent des matériaux de construction sous tension, et abaisse le rang des biens en surstock ou des bâtiments qui exigent des intrants rares et chers. Les contrôles d'amortissement, de main-d'œuvre et de budget ne changent pas.
- Lieu prioritaire (section 10) : rang × 1,5.
- En guerre, ou tant que « Préparation à la guerre » est activé : rang × 1,5 pour les bâtiments produisant des biens que vos unités utilisent et qui manquent au marché.
- Les projets déjà en file dans le même marché abaissent le rang des projets semblables (jamais sous 40%), et les bâtiments qui prendraient des travailleurs rares sont classés plus bas. Les contrôles ne changent pas.
- Types sur « D'abord » : avant les autres. Les types sur « Exclu » et les bâtiments exclus un par un ne sont pas candidats.

## 4. Nouveaux bâtiments

### Types éprouvés

*(« Nouveaux bâtiments », activé par défaut)*

un bâtiment rentable, au complet, avec trois mois de relevés dans un marché prouve que son type y rapporte, même quand il ne peut pas être agrandi (à son niveau maximal, ou agrandissement désactivé pour son type ou pour ce bâtiment). Ce type devient candidat dans jusqu'à trois autres de vos lieux de ce marché ayant la main-d'œuvre. Valeur : bénéfice réel de ce bâtiment pour 1 niveau, au plus ce que le jeu attend dans le nouveau lieu ; contrôles et ordre de l'agrandissement. Si « Valeur du contrôle » n'est pas à 0%, les lieux au contrôle plus élevé sont vus d'abord.

### Premier bâtiment

*(« Premier bâtiment sur un marché », activé par défaut)*

un type éprouvé sur un marché devient candidat comme 1er bâtiment dans un autre marché où vous n'avez aucun bâtiment de ce type (ceux d'autres pays sont permis). Seulement si, avec la technique de production du bâtiment éprouvé, sa production est en pénurie sur ce marché et ses intrants suffisent. 1 lieu par type, au plus 3 par mois. Valeur : moitié du bénéfice éprouvé pour 1 niveau (au plus ce que le jeu attend dans le nouveau lieu) ; contrôles de l'agrandissement. Sur ce marché, aucun autre 1er bâtiment du même type n'est lancé avant 3 mois après l'achèvement de celui-ci ; les autres types n'attendent pas.

## 8. Étapes de construction en option (activées par défaut, sauf les bâtiments améliorant les O.C.R., les ponts et l'autorisation des bâtiments publics)

- <strong>Développement des O.C.R.</strong> (activé ; « Ce qui est développé » : « Amont uniquement » ou « Croissance et nourriture ») : Amont uniquement développe vos O.C.R. qui produisent un intrant manquant à vos bâtiments au marché, quand elles sont au complet et que des paysans sont sans emploi. Croissance et nourriture considère aussi les O.C.R. rentables et les pénuries de nourriture. Les développements éligibles se disputent avec les bâtiments le même budget du mois, la même main-d'œuvre et les mêmes places de chantier. La part atteignant la Trésorerie est le revenu par niveau indiqué par le jeu ; le reste du bénéfice compte selon « Valeur du Bénéfice hors Trésorerie » dans l'ordre ; l'amortissement est jugé sur le bénéfice entier. Désactivé, le mod ne lance aucune O.C.R. et laisse les deux réglages d'automatisation des O.C.R. du jeu tels que vous les avez choisis ; le jeu développe alors les O.C.R. si elles sont activées. Avec « Ce qui est construit » sur « Marqués », voir la section 3.
- <strong>Bâtiments améliorant les O.C.R.</strong> (désactivé) : investissements dédiés, comme les scieries, évalués d'après la production réelle de l'O.C.R., les travailleurs au complet, la maintenance, l'approvisionnement et le retard de construction. Même budget et même classement que les autres bâtiments ; indépendants de « Développement des O.C.R. ».
- <strong>Routes · Standard</strong> : une route à la fois ; pendant qu'une route lancée par le mod est en construction, la suivante est choisie et on épargne pour elle. Candidats : lieux à accès au marché sous 75%, où vos bâtiments rapportent au moins 0,5, et voisins d'un de vos lieux à l'accès au marché plus élevé (jamais par-dessus un détroit). Classement : gain de proximité du plus bas des deux une fois reliés par la route (selon le terrain, le type de route et la vitesse de propagation actuels, gain minimal de 1) × assiette fiscale du plus bas ÷ distance. Une route n'est construite, et on n'épargne pour elle, que si son prix attendu revient dans « Investissements en Contrôle : amortissement (années) », compté comme pour les Baillis (section 5). Une route attend tant que son marché manque de bois, de maçonnerie ou de sable ; si l'acier est absent ou en pénurie, le type de route juste en dessous est construit à la place d'un chemin de fer. L'argent vient du compte des routes (section 7), et l'estimation est corrigée d'après les montants réellement payés. Sans compte, seulement avec 100 ducats ou plus au-dessus du seuil. <strong>Meilleurs itinéraires</strong> Construit toutes les routes des itinéraires offrant la meilleure Proximité depuis la capitale, les gouverneurs et les autres sources, et le meilleur Accès au marché depuis les carrefours commerciaux, même si elles ne valent pas leur coût. <strong>Maillage complet</strong> Construit d'abord les « Meilleurs itinéraires », puis une route entre toutes les autres paires de vos lieux voisins. Les deux derniers modes ignorent la rentabilité. Limite mensuelle de 1 à 50 tronçons, 5 par défaut. Le remplacement des anciennes routes peut être désactivé.
- <strong>Améliorations</strong> : une amélioration par mois vers le type suivant, plus haut niveau d'abord, si le prix tient au-dessus du seuil, dans la part du budget de construction et dans le reste du budget du mois, sans pénurie des matériaux du type suivant. Non évalué au bénéfice. Les types sur « Exclu » ne sont pas améliorés. Les Bâtiments défensifs (de la Palissade au Château et au-delà) ne sont améliorés que tant que « Préparation à la guerre » est activé : ils ne rapportent rien et ont un coût de maintenance.
- <strong>Bâtiments publics</strong> Les types autorisés et prioritaires partagent un plafond mensuel de 0 à 10 chantiers (1 par défaut), conseils financés par le contrôle compris. Les priorités passent avant les projets lucratifs, les autres utilisent le solde. Les comptes d’éducation, nourriture, santé et foi financent leurs types sans autorisation individuelle, même à 0. Les exclusions restent valables. Le plafond global, les travailleurs et les fonds sont communs. L’entretien des chantiers en cours est réservé. <strong>Bâtir pour les réserves</strong> (désactivé par défaut) Le mode automatique tient compte de l’assiette fiscale et de la consommation de réserves, même sans réguliers. Choisissez 1× pour le repère du jeu ou 0× pour la seule armée actuelle. Un effectif fixe remplace ce calcul. Après deux mois de déficit, le mod vérifie les travailleurs, les biens, les dépenses, les exclusions et les plafonds. Vous gardez la main sur le recrutement.
- <strong>Monastères</strong> : construit des Monastères orthodoxes et des Monastères monophysites (payés en influence religieuse, pas en or), un à la fois. Seulement s'il y a assez pour le prix plus « Influence religieuse à conserver ». Comptent dans « Par mois » de « Bâtiments publics ».
- <strong>Passage en ville et en cité</strong> : élève un lieu d'un rang (Colonie rurale → Ville → Cité ; capitale, cité au carrefour commercial → Mégalopole). Au plus un lancement par mois ; en cours : un, plus un par tranche de 100 lieux possédés (quatre au plus), et un par province. Une ville devient cité à 30 000 habitants, une cité devient mégalopole à 400 000, mais seulement quand aucune ville ne peut devenir cité ou qu'aucune n'a pu commencer depuis un an. Ordre des villes : le nombre de niveaux de bâtiments que le lieu peut accueillir (habitants, développement, accès au marché), moins l'or perdu par mois (les niveaux d'O.C.R. qui n'ont pas de place en ville et les bâtiments réservés aux lieux ruraux ; 1 ducat compte pour 1 niveau), plus une rivière et un port naturel ; les lieux dont la province manquerait alors de nourriture passent après les autres. Ordre des cités : l'accès au marché, les lieux sous 65% après les autres. Une province a au plus une ville ou cité pour cinq lieux (arrondi au supérieur ; le double si ses lieux ont en moyenne 40 000 habitants ou plus, aucune si la moyenne est inférieure à 10 000). La nourriture du marché doit couvrir la perte selon la moyenne des 12 derniers mois, et ses stocks tenir 24 mois. Les lieux dont le marché a le verre, la maçonnerie et le bois passent d'abord ; puis ceux qui en ont au moins la moitié, puis les autres. Un marché qui en manque n'en a qu'un à la fois. Un passage arrêté depuis 6 mois, ou qui dépasse deux fois sa durée, ne compte plus parmi ceux en cours. Sauf le lieu prioritaire, restent ruraux : les colonies rurales avec or, argent, chevaux ou fer ; celles avec un Bailli ; celles où une ville aurait la place de moins d'un niveau de bâtiment ; celles qui perdraient au moins autant qu'elles apportent ; et celles dont la matière première manque au marché, ou y manquerait avec une ville (seulement les biens utilisés par les chantiers, bâtiments, routes ou unités ; une réserve de 12 mois suffit). La page « Urbanisation » dit pour chaque lieu ce qu'il attend ou pourquoi il reste. Le lieu dont le tour approche ne reçoit aucun nouveau bâtiment d'ici là (24 mois au plus). Le lieu prioritaire passe avant tous les autres et peut dépasser la limite d'un. L'argent vient des comptes des villes et des cités (section 7) , jamais mélangés ; s'il ne reste qu'une place, elle va au compte qui n'a pas lancé le dernier. Il faut 700 pour une ville, 2 500 pour une cité et 8 800 pour une mégalopole, ou 1,1 fois le dernier coût de ce rang ; moins là où le jeu permet déjà ce rang à un prix plus bas. La Trésorerie hors réserve et autres comptes doit aussi atteindre 1 200, 4 400 ou 16 000 (ou 1,1 fois le dernier coût ; le compte épargne ce qui manque), pour qu'un coût supérieur au compte n'entame pas la réserve.
- <strong>Canaux et manufactures navales</strong> : un par mois : canal à écluses dans une cité de développement 20 ou plus au bord d'une rivière, d'un lac ou de la côte, manufacture navale dans une ville côtière ; d'abord près de la capitale et au meilleur accès au marché (manufactures navales aussi selon le port). Exige 30% de contrôle local et un prix dans la part du budget de construction. Les ponts sont désactivés par défaut ; avec « Ponts » (page « Bâtiments », « Canaux et manufactures navales »), ils sont aussi construits, dans les lieux au bord d'une rivière qui ont une route. Cet ordre sert de base. La priorité va aux projets dont les gains de base fiscale sur les trajets améliorés couvrent la construction et l’entretien, compte tenu du personnel prévu. À défaut de personnel, un autre site qui peut embaucher passe devant. Vos priorités restent valables.
