# Contre-vérification indépendante — 25 octobre 2026

**Document historique.** Cette contre-expertise porte sur le dataset avant correction. Les corrections confirmées ont depuis été appliquées; le [journal de curation](dataset-corrections-2026-10-25.md) décrit l’état actuel et les cas encore en attente. Les numéros de ligne ci-dessous correspondent au snapshot antérieur.

**Les principaux constats sont corroborés, avec plusieurs conclusions à nuancer.** Trois nouveaux sous-agents, sans l’historique de la première analyse, ont réexaminé les fichiers sources, les descriptions complètes et les références. Ils ont traité chaque cas des listes initiales et fourni un verdict individuel. Les fichiers de la base et le code n’ont pas été modifiés.

La [preuve structurée complète](database-review-independent-verification-2026-10-25.json) contient les trois contre-expertises, les empreintes des fichiers examinés, les verdicts par ID et les résultats d’une seconde collecte YouTube. Le [rapport principal](database-review-2026-10-25.md) a été corrigé pour refléter les nuances ci-dessous.

**Périmètre et indépendance.** Le vérificateur linguistique a examiné 130 entrées initialement signalées et 10 suspects. Le vérificateur provenance a examiné 134 entrées signalées, 5 cas d’ambiguïté ou de modèle et 29 contrôles structurels. Le vérificateur contenu a réexaminé 15 entrées signalées, 9 entrées des files de revue, les métriques de transcription et 11 constats concernant le code, les tests ou la documentation. Ces 303 entrées comprennent des recoupements entre vidéos; ce ne sont pas 303 vidéos distinctes. Une nouvelle collecte API a contrôlé séparément les 915 IDs. Les nouveaux constats de provenance ont été recoupés par un second vérificateur.

**Verdicts sur les 19 catégories initialement présentées comme des findings.** « Confirmé » signifie que la preuve et le problème décrits sont corroborés. « Nuancé » signifie que l’observation est vraie, mais que la conclusion doit être limitée ou relève d’une convention. Les files de revue ne deviennent pas des corrections automatiques.

| Référence | Finding initial | Verdict indépendant |
| --- | --- | --- |
| LANG-001 | Six mauvaises langues individuelles | **Confirmé : 6/6.** Nuer, Bora, deux Manya, Ozumatlán Totonac et Pontic. Les triples proposés concordent avec les références. |
| LANG-002 | Trois langues omises | **2 confirmées, 1 nuancée.** Tamazight et l’anglais d’Anne sont explicitement présents dans les vidéos. La description d’Ingrid peut décrire son répertoire; écouter avant d’ajouter l’anglais australien. |
| LANG-003 | Autonymes en anglais ou hors écriture native | **Confirmé : 66 champs / 51 vidéos.** Hindi et Hassaniyya peuvent être des translittérations plutôt que des exonymes; ils ne respectent néanmoins pas la graphie native demandée. |
| LANG-004 | Ju\|’hoan découpé en nom et lignée | **Confirmé : 1/1.** Corriger aussi le validateur qui interdit actuellement toute barre verticale. |
| LANG-005 | Libellés éditoriaux remplacés par des noms normalisés | **Confirmé : 2/2.** Dioula/Dyula et Hassaniya Arabic/Hassaniyya. |
| LANG-006 | Lignées contenant prose ou géographie | **Confirmé : 40/40.** Préserver les vrais qualificatifs généalogiques présents dans neuf de ces champs. |
| LANG-007 | Dialectes nommés mais nœuds trop généraux | **Confirmé : 6/6.** Prévoir les alias et les descriptions dans les contrôles d’attestation. |
| LANG-008 | Cinq tags régionaux supposés fautifs | **Nuancé : 5/5.** Tous sont valides selon RFC 5646. Ce sont des questions de précision ou de convention; aucun remplacement automatique n’est confirmé. |
| LANG-009 | Autonyme West Ambae contenant Dorig | **Confirmé : 1/1.** L’amalgame est établi; le bon endonyme de remplacement reste à documenter. |
| PROV-pays | Cent pays de tournage contradictoires | **Confirmé : 100/100**, puis deux nouveaux cas recoupés. Total documenté : **102**. |
| PROV-rôles | Trois acquisitions tardives étiquetées natives | **Confirmé : 3/3.** Abel, Candela et Manjusha. |
| PROV-crédits | Deux attributions de tournage erronées | **Confirmé : 2/2**, puis une nouvelle attribution recoupée. Total documenté : **3**. |
| PROV-origines | Dix-huit origines explicitement indiquées mais absentes | **Confirmé : 18/18.** Il s’agit de complétude; un champ nullable vide n’est pas une violation structurelle. |
| PROV-XK | Onze codes XK à encadrer | **Nuancé : 11/11.** XK n’est pas officiellement attribué par ISO à Kosovo, mais appartient à la plage IANA privée XA..XZ. L’affirmation « hors registre IANA » est retirée. |
| C01 | Traductions stockées comme transcription native | **Confirmé : 2/2.** Norvégien pour le same du Nord, portugais pour la Libras. |
| C02 | Six champs contenant mélanges ou matériel éditorial | **4 problèmes confirmés, 2 cas nuancés.** Les annotations de WQ4W-UqaaMo et du texte natif de z8eTwjQCCuA ne suffisent pas à établir une erreur. |
| C03 | Résumé exposé comme traduction anglaise | **Confirmé : 1/1.** Le résumé est bien anglais; l’erreur concerne le genre de texte, pas sa langue. |
| C04 | Licence normalisée contredisant une déclaration explicite | **Confirmé : 1/1**, csUZolJETdI. |
| C05 | Repères temporels conservés dans cinq textes | **Observations confirmées, conclusion nuancée.** Les cinq exemples existent; la liste n’est pas exhaustive. Les repères peuvent être utiles et ne constituent pas automatiquement une corruption. |

**Points nécessitant une correction de formulation.**

- Pour Gullah, « Sea Island Creole English » comporte bien une désignation régionale; un titre dit aussi « U.S. South ». La suppression de `-US` ne découle donc pas automatiquement des preuves disponibles. Pour le rioplatense, `es-419` est large, mais l’exemple `es-AR` du dépôt ne démontre pas à lui seul une variété argentine dans une vidéo dont la description mentionne plusieurs pays. Les cinq cas sont reclassés en revue de convention/précision.
- Pour Ingrid, une langue du répertoire personnel ne doit pas être ajoutée à la vidéo sans preuve de sa présence. Le total des omissions établies passe de trois à **deux**, avec un cas supplémentaire en attente d’écoute.
- Les timestamps et certaines annotations ont été signalés trop catégoriquement. Les quatre erreurs nettes de limites/instructions sont distinguées des deux cas annotés. Les cinq cas de timestamps restent des observations et des choix de représentation.
- Les 100 cas initiaux de pays se répartissent en **99 pays explicitement nommés et une adresse américaine**, et non 98 + 2. Le total reste inchangé.
- La cause des écarts de durée n’a pas été établie. L’arrondi reste une hypothèse; la documentation YouTube mentionne aussi le transcodage et l’encodage.

La nuance XK est fondée sur la [plage privée décrite dans RFC 5646](https://www.rfc-editor.org/rfc/rfc5646.html#section-2.2.4) et la [terminologie officielle ISO 3166](https://www.iso.org/glossary-for-iso-3166.html). La distinction rioplatense/convention évite de transformer une règle locale en exigence universelle de BCP 47.

**Seconde collecte YouTube indépendante.** À 16:49 UTC, les **915/915 IDs** ont été retournés. Les **221 divergences de licence** sont reproduites exactement : **157** avec une notice explicite de non-accord à la réutilisation dans les descriptions cache et live, **64** sans cette notice. Ces résultats confirment des divergences de déclarations, sans trancher les droits de réutilisation.

Les autres observations live sont reproduites : changement de titre de `nXBPa_wb3dM`, présence de captions pour `TotFWZLrQAY`, embedding désactivé pour `wwwrEdwQ2fQ`, et **379 écarts de +1 seconde**, dont 378 vidéos normalisées. L’explication par arrondi a été remplacée par une cause non établie. Voir les [champs officiels de l’API vidéo](https://developers.google.com/youtube/data/reference/rest/v3/videos).

**Nouveaux cas, eux-mêmes recoupés par deux vérificateurs.**

| ID | Erreur établie | Preuve source |
| --- | --- | --- |
| A9BO3Sv1MEE | Pays Brazil au lieu de Hungary | Stela s’auto-enregistre à Budapest; Scranton est le lieu du contributeur distant. |
| n43kwuSOj2E | Pays Morocco au lieu de Sweden | La description situe explicitement l’enregistrement à Stockholm. |
| A9BO3Sv1MEE | Gian Pablo Antonetti crédité comme recorder | La description distingue l’auto-enregistrement par Stela Besenyei-Merger et la contribution par Gian Pablo Antonetti. Conserver séparément ce crédit de contribution. |

**Files de revue et contrôles transversaux.** Les dix suspects linguistiques restent séparés : quatre sont nuancés et six non vérifiés; aucun n’est promu en remplacement automatique. Pour Griko, `ell` n’est pas démontré faux en ISO; l’articulation avec Glottolog demande une décision entre ontologies. Les cinq cas d’ambiguïté de rôles ou de limites du modèle ont été relus, avec une formulation corrigée pour Mario.

C06 est confirmé comme besoin de vérification : le transcript atteint 6:27, le clip dure 4:05 dans le cache et 4:06 dans la nouvelle API; la cause n’est pas déterminée. C07 conserve ses cinq candidats de contenu en attente de visionnage. C08 confirme trois lacunes de preuve de licence dans les descriptions stockées, sans démontrer que les licences attribuées sont fausses.

Les comptes de couverture sont tous reproduits : **283** vidéos déclarant des sous-titres, **265** d’entre elles sans texte embarqué, **216** pistes anglaises annoncées sans traduction embarquée, **58** vidéos avec au moins un texte, **36** textes natifs et **44** traductions anglaises. Les **56 champs** renseignés sans piste de sous-titres correspondent à **40 vidéos**, souvent grâce aux descriptions; ce ne sont pas 56 erreurs.

Les **29 contrôles structurels** et les **11 constats sur le code/tests/documentation** sont corroborés. Le vérificateur a relancé `npm run test:all` : **3 suites, 52 tests réussis**. Les données examinées sont restées identiques, avec **913 vidéos normalisées, 915 brutes, 1 094 blocs de langue, 959 locuteurs, 470 ISO primaires / 488 au total**, et **227 033 secondes** d’archives. Les limites de validation et le seuil permissif de couverture live restent confirmés.

Cette contre-expertise valide ou nuance les preuves de métadonnées. Elle ne remplace pas l’écoute intégrale des 63 heures, l’expertise de locuteurs de chaque langue ou une décision juridique sur les déclarations de licence contradictoires.
