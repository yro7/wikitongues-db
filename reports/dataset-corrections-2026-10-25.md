# Corrections du dataset — 25 octobre 2026

**522 fiches normalisées corrigées, 913 vidéos conservées.** Le lot applique les constats corroborés par la [contre-expertise indépendante](database-review-independent-verification-2026-10-25.md). Les cas incertains restent explicitement en attente. Le [journal JSON](dataset-corrections-2026-10-25.json) contient les 1 314 modifications, les valeurs avant/après, leurs sources, les empreintes des fichiers et la liste des points non résolus.

**Langues et identifiants culturels.**

- Six triples corrigés : Nuer (`nus`), Bora (`boa`), deux Manya (`mzj`), Ozumatlán Totonac (`tqt`) et Pontic (`pnt`). Leurs autonymes ont été documentés et corrigés.
- Les 66 autonymes non conformes ont été remplacés par des formes natives documentées. Le texte `griko` remplace son ancien exonyme, sans modifier ses ancrages encore discutés. West Ambae utilise `Havakinau`, attesté comme auto-désignation pour `nnd`; la référence erronée à Dorig est retirée.
- Quarante lignées nettoyées, avec conservation des neuf qualificatifs généalogiques pertinents. Ju|’hoan est restauré comme libellé intégral et son faux fragment de lignée est supprimé.
- Six nœuds dialectaux corrigés : Shetlandic, Alsatian, Rohruri, Bantenese, Nissart et Fering. Les deux libellés Dioula et Hassaniya Arabic retrouvent la graphie éditoriale d’origine.
- L’anglais explicitement présent dans la vidéo d’Anne est ajouté. Le dataset contient désormais **1 095 blocs de langue** et **490 codes ISO individuels distincts**, dont 470 langues primaires.

**Provenance et locuteurs.** Les 102 pays de tournage sont corrigés d’après les phrases sources. Soixante-dix villes et cinquante régions sont corrigées ou vidées lorsqu’elles désignaient un territoire incompatible. Les trois crédits de tournage sont réparés; Stela, qui s’auto-enregistre, est distinguée du contributeur distant. Trois rôles deviennent `second_language`, dix-huit origines explicites sont renseignées et les deux origines fabriquées Vanuatu/New Caledonia sont retirées.

**Contenu, licences et métadonnées.**

- Deux traductions en norvégien/portugais sont retirées des champs de transcription native. Elles sont conservées dans les descriptions brutes et les valeurs avant/après du journal.
- Les quatre problèmes confirmés de limites ou d’instructions sont corrigés. Le texte de Kouta est séparé entre transcription et traduction anglaise; la traduction française n’est plus concaténée à l’anglaise. L’annotation utile « Ying on right, Lian on left » est conservée, tandis que l’instruction de production des captions est supprimée. Le résumé anglais de Hilario est retiré du champ de traduction et reste accessible dans la source.
- La déclaration explicite de `csUZolJETdI` devient `CC-BY-NC-4.0`. Les 64 déclarations API Attribution sans notice contradictoire deviennent **`CC_BY`**, sans version inventée. Les 157 déclarations contradictoires restent inchangées.
- Les 379 durées brutes, dont 378 vidéos normalisées, sont synchronisées avec une nouvelle collecte API. Le titre de `nXBPa_wb3dM` est actualisé dans les deux couches. Dates, compteurs et descriptions sources sont conservés.
- Pour `TotFWZLrQAY`, les pistes manuelles **`en` et `eo`** ont été découvertes avec yt-dlp. Les listes de pistes et l’indicateur de sous-titres sont synchronisés, sans modifier les textes déjà présents.

Toutes les modifications de données sont listées avec leur valeur précédente. L’application inverse du journal a été simulée en mémoire : elle reconstitue exactement les deux jeux de données originaux. Les **915 descriptions brutes** sont intégralement conservées et la sérialisation des lignes brutes non modifiées est préservée.

**Adaptations nécessaires au code.** L’extraction des titres préserve les barres de clic comme dans Ju|’hoan et les qualificatifs parenthétiques. Le validateur accepte une barre présente dans le nom éditorial source tout en rejetant les séparateurs de rubriques; l’attestation des dialectes utilise désormais les descriptions et les alias attestés. Les filtres Creative Commons reconnaissent `CC_BY`. Les références générées, les données embarquées du paquet et les statistiques du README sont reconstruits. Le test de recherche utilise le titre documentaire actuel de YouTube.

**Validation.**

- Validation à blanc et hydratation des 913 fiches / 1 095 langues avant écriture.
- Revue indépendante des 1 314 modifications; la remarque sur la conservation d’une annotation a été intégrée. Les régressions de lecture de titres relevées ensuite ont été corrigées, avec des tests dédiés pour le titre irlandais, les alias Soga/Lusoga et Sakha/Yakut, et le qualificatif Southwestern conservé avec Ojibwe. La contre-relecture finale ne signale aucun problème ouvert.
- `npm run build` et `npm run typecheck` réussis.
- Vérification finale du 26 octobre : `npm run test:all` — **4 suites, 61 tests réussis**, contrôle YouTube live inclus; build et typage relancés avec succès.
- JSON et JSONL identiques, aucun ID ajouté ou supprimé, zéro entrée en attente et zéro orphelin au contrôle de synchronisation; les deux exclusions documentées sont conservées.

**Points maintenus en attente.** Tamazight est bien annoncé dans la vidéo d’Ibrahim, mais aucune source consultée n’atteste sa langue individuelle ISO; aucun code arbitraire n’a été ajouté. La présence d’anglais dans la vidéo d’Ingrid nécessite une écoute. Les cinq conventions BCP 47 discutées, XK, les dix suspects linguistiques, les rôles ambigus, les cinq types de contenu à visionner et le transcript dépassant la durée de son clip restent dans les files de revue. Les 157 conflits de déclaration de licence et les trois licences sans preuve source conservée ne sont pas résolus par une substitution automatique. Les annotations et repères temporels utiles sont préservés. La récupération générale des sous-titres annoncés reste un chantier de complétude distinct.

Les rapports d’audit précédents décrivent le snapshot avant correction; leurs numéros de ligne peuvent avoir changé. Les IDs et le journal de corrections permettent de retrouver les fiches courantes.
