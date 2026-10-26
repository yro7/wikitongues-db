# Database review — 25 October 2026

**Historical snapshot:** This report describes the dataset before correction. The confirmed corrections have since been applied; see the [curation record](dataset-corrections-2026-10-25.md) for current results and unresolved cases. Source line numbers below refer to the earlier snapshot.

The database is structurally consistent, but its semantic metadata needs correction before it can be treated as a reliable linguistic research dataset. All 52 existing tests pass. They do not detect the wrong-language assignments, filming-location errors, licensing conflicts, or transcript-language mistakes documented below.

This review covers the complete dataset at commit `d03f1b2`: **913 normalized recordings, 915 raw records, 1,094 language blocks, and 959 speaker entries**. It includes independent automated scans of every record, comparison against the cached descriptions and local reference tables, manual examination of flagged evidence, and live YouTube metadata requests for all 915 IDs. The two documented exclusions are accounted for. No dataset or implementation files were changed.

**Independent re-verification:** The findings were subsequently re-examined by three new reviewers without the original conversation history. Their case-by-case verdicts and corrections are recorded in [the independent verification report](database-review-independent-verification-2026-10-25.md). The clarifications below incorporate that second examination.

The companion [record-level evidence file](database-review-2026-10-25.json) contains the affected IDs, source evidence, source locations, statistics, review queues, and input hashes. Counts below overlap and must not be added together to estimate the number of erroneous videos. “P1” means a material error affecting language, geographic, speaker, or reuse filtering; “P2” means a correction, completeness issue, or unresolved policy decision with lower immediate impact.

**1. P1 — At least six recordings have the wrong individual language assigned.**

Every assigned code exists in the bundled references. The problem is that these valid codes identify a different language from the one explicitly described by Wikitongues.

| Video ID | Source evidence | Current assignment | Supported assignment |
| --- | --- | --- | --- |
| `uPa84Ro8SrU` | “Nur, also written as Nuer”; Ethiopia and South Sudan | `tgs` / `nume1241` / `tgs` — Nume, Vanuatu | `nus` / `nuer1246` / `nus` — Nuer |
| `-UCw1Q9ni2E` | “Booráá, more commonly spelled Bora and also known as Meamuyna”; Boran language | `kdk` / `nume1242` / `kdk` — Numèè, New Caledonia | `boa` / `bora1263` / `boa` — Bora |
| `TVMfOk6x8VI` | “Mandingo, also known as Manya” | `emk` / `east2426` / `emk` — Eastern Maninkakan | `mzj` / `many1261` / `mzj` — Manya |
| `6OTT7m8MgAI` | Description specifically identifies Manya and its Liberian communities | `emk` / `east2426` / `emk` | `mzj` / `many1261` / `mzj` |
| `cAyhRppr5QM` | “His variety of Totonac, Ozumatlán Totonac” | `tos` / `high1243` / `tos` — Highland Totonac | `tqt` / `west1511` / `tqt` — Ozumatlán Totonac |
| `vHWpv_3NmBs` | Separate Greek and Pontic sections, timestamped in the description | Additional “Pontic” is `ell` / `mode1248` / `el`, duplicating Greek | Additional `pnt` / `pont1253` / `pnt` — Pontic |

Examples: [Nuer record](../data/processed/wikitongues_normalized.json#L26824), [Bora record](../data/processed/wikitongues_normalized.json#L25916), [Pontic record](../data/processed/wikitongues_normalized.json#L32555). Correct the anchor triples and associated autonyms together. Reassess the fabricated Vanuatu/New Caledonia speaker and geographic fields in the first two records.

The proposed triples are supported by the bundled authority rows and official Glottolog entries, including [Nuer](https://glottolog.org/resource/languoid/id/nuer1246), [Bora](https://glottolog.org/resource/languoid/id/bora1263), and [Manya](https://glottolog.org/resource/languoid/id/many1261).

Two other recordings omit an explicitly featured language: Tamazight in `7EJud2CMRyo` (title and timestamped section) and English in `IM-g4Kh0G8w`. These are P1 language-coverage omissions. The third initially flagged case, Australian English in `3ghwdhXaLoo`, remains plausible but needs listening: “Ingrid speaks Australian English and Nyungar” can describe her repertoire rather than the contents of this particular recording. Resolve the specific Tamazight individual language before constructing its mandatory anchor triple.

The Griko section of `dHCf9k3u2IQ` also requires classification review because Glottolog distinguishes Apulian-Calabrian Greek nodes from Modern Greek. Its ISO code `ell` is not demonstrated wrong; the Glottolog correspondence requires an explicit curation decision. This is separate from the six fully specified corrections above.

**2. P1 — 100 originally reported recording-country errors are confirmed; two more were found.**

This affects **11.0% of normalized recordings**. The recurring pattern is that the speaker’s or language’s homeland is stored in `provenance`, although the description identifies filming elsewhere. Ninety-nine cases explicitly name the different recording country; one uses an unambiguous US address (Atlanta, Georgia). Independent re-verification examined all 100 cases against the complete raw descriptions; all 100 contradictions were corroborated.

Two additional cases were discovered and cross-checked by a second reviewer: `A9BO3Sv1MEE` stores Brazil although Stela self-recorded in Budapest, Hungary; `n43kwuSOj2E` stores Morocco although the recording was made in Stockholm, Sweden. This raises the documented lower bound to **102 recordings (11.17%)**. The original 100-case evidence list is preserved, and the three new field-level checks are in the independent verification annex.

| Video ID | Stored recording location | Explicit source recording location |
| --- | --- | --- |
| `QAK3clpBLNg` | Uzbekistan | Pittsburgh, United States |
| `ZvdvKBvPH9M` | India / Gujarat, with city Nairobi | Nairobi, Kenya |
| `-UCw1Q9ni2E` | New Caledonia / Isle of Pines | Cusco, Peru |
| `uPa84Ro8SrU` | Vanuatu / Gaua Island | Minneapolis, United States |

See [Olga](../data/processed/wikitongues_normalized.json#L3592) and [Nairobi](../data/processed/wikitongues_normalized.json#L6479). Re-extract recording location from the filming sentence, then review region and city alongside country. Preserve a separately attested speaker origin. These mistakes directly corrupt country filters and geographic summaries.

**3. P1 — License metadata contains 221 conflicts with current YouTube declarations.**

For **221 normalized records**, `license` is `ALL_RIGHTS_RESERVED` while the live API returns `status.license = creativeCommon`. This count was independently reproduced. The sources require different treatment:

- **157** also contain an explicit notice that the featured speakers have not agreed to reuse, in both cached and current descriptions. These are conflicting source declarations requiring resolution; a blanket license replacement would discard relevant evidence.
- **64** have no such notice, and the normalized field does not reflect the API’s Creative Commons declaration. Capture and reconcile the declaration with a source and verification date.

Separately, `csUZolJETdI` explicitly declares CC-BY-NC-4.0 in its cached description while the normalized record says all rights reserved ([license field](../data/processed/wikitongues_normalized.json#L11401)). Three other CC-BY-NC-4.0 assignments lack license evidence in the stored descriptions and need their original evidence recovered; absence of evidence does not establish that those assignments are wrong.

The extractor requests `status` but discards its license information ([client](../pipeline/lib/youtube_api.ts#L149)). Store each source declaration and its date rather than silently selecting one. YouTube documents `status.license` in its [video resource reference](https://developers.google.com/youtube/data/reference/rest/v3/videos#status.license). This audit reports metadata conflicts and does not determine legal permission for reuse.

**4. P1 — Some native-language transcripts are translations in another language.**

- `hd5MB1W5Rg8`: `native_text` is the description’s explicitly labeled **Norwegian translation**, although the declared recording language is Northern Sami ([field](../data/processed/wikitongues_normalized.json#L15456)).
- `yBSatcQrbVw`: `native_text` contains the **Portuguese translation** of Brazilian Sign Language ([field](../data/processed/wikitongues_normalized.json#L8476)).

These fields can contaminate language-specific corpora. Represent translations with their actual language tags and keep sign-language translations distinct from a transcription convention.

Four additional records have clear translation-boundary errors, production instructions, or transcription requests in transcript fields. Examples include `LVCtvZ19tv8`, where English is appended to native text while `english_translation` is null, and `mCghaYzVDxw`, where a full French translation follows the English translation. Two other initially flagged cases (`WQ4W-UqaaMo` and the native text of `z8eTwjQCCuA`) contain annotations; their presence alone does not establish an error. Separately, `z8eTwjQCCuA` exposes a self-described transcript summary as an English translation. The five cited timing-marker cases were corroborated, and the list is not exhaustive; timing syntax is a representation/cleanup issue rather than an established violation for every description-derived transcript. Exact IDs, field boundaries, and qualified verdicts are in the evidence file; these groups overlap.

**5. P1 — Three speakers labeled native explicitly describe acquired language learning.**

- Abel, `yBSatcQrbVw`: Portuguese is his first language; he learned Libras later.
- Candela, `lhufdY1uT3k`: the source describes acquired language learning.
- Manjusha, `E-hVDqrQq6M`: the source explicitly distinguishes the recorded language from her mother tongue.

See [Abel](../data/processed/wikitongues_normalized.json#L8440), [Candela](../data/processed/wikitongues_normalized.json#L44007), and [Manjusha](../data/processed/wikitongues_normalized.json#L47132). Correct roles using the source evidence. Two other cases involve childhood acquisition and remain ambiguous. A single role attached to a speaker also cannot describe different acquisition histories for multiple recorded languages; Max’s Finnish/Swedish recording illustrates this model limitation.

**6. P2 — Cultural labels and autonyms require a separate semantic correction pass.**

`ZjPiQYvtnLA` splits the click-consonant notation in the name **Ju|’hoan**: `wikitongues_classification` becomes `Ju`, and the remaining `’hoan` is incorrectly stored as genealogical lineage ([record](../data/processed/wikitongues_normalized.json#L17721)). The pipe inside a language name must survive title parsing. The correction must also update [the validator](../pipeline/__tests__/validation.test.ts#L308), which currently forbids every pipe and would reject the restored authored label.

The additional-language audit identified **66 English exonyms or non-native-script placeholders across 51 recordings**, including `Russian` for `rus` and `Modern Greek` for the misclassified Pontic entry. This is a conservative list of explicit mismatches, rather than every name matching an English spelling. English’s own autonym is valid. Separately, `32tIfTcXopo` stores `Dorig / West Ambae` as the West Ambae autonym even though Dorig is a different language. Restore the endonyms with evidence.

At least **40 lineage fields** contain prose, geography, events, or ethnic-group descriptions. Examples are `Yiddish songs with Russian explanations`, `Native Esperanto speaker`, `Haitian Flag Day`, and `Aboriginal Australians and Torres Strait Islanders`. Nine cases also contain legitimate genealogical qualifiers that must survive selective cleanup. Two additional-language labels also replace Wikitongues’ authored spelling: `Dioula` becomes `Dyula`, and `Hassaniya Arabic` becomes `Hassaniyya`.

Six recordings name a dialect but retain a broader Glottolog node: Shetlandic, Alsatian, Rohruri, Bantenese, Nissart, and Fering. Preserve the most specific explicitly attested node under §4.2, and ensure the validator recognizes the source aliases and descriptions.

The five originally flagged regional tags are **qualified policy/precision cases, not established language errors**. All five are RFC-valid. Gullah’s Glottolog name includes the regional designation “Sea Island”, and one source title explicitly says “U.S. South”; removing `-US` is therefore a convention/redundancy question. For Rioplatense Spanish, `es-419` is broad and the repository gives `es-AR` as an example, but the variety spans national borders and the source mentions Uruguay, Argentina, and Brazil. Do not infer an Argentine recording variety solely from that example. The independent evidence file preserves the proposed conventions without treating them as automatic corrections.

**7. P2 — Recorder attribution and explicit speaker origins have recoverable errors.**

`QAK3clpBLNg` credits Nicholas Biniaz-Harris, but the description names **Dmitriy Babichenko**. `wu03ULM9id4` stores **RightsCon 2025**, the event at which filming occurred, as the recorder. Eighteen records leave speaker origin empty despite explicit statements in the source. The evidence file distinguishes those recoverable omissions from allowed nulls.

The independent reviewers also confirmed a third recorder error in `A9BO3Sv1MEE`: the source distinguishes Stela Besenyei-Merger’s self-recording from Gian Pablo Antonetti’s contribution. `recorded_by` currently names the contributor; retain that contribution credit separately when correcting the recorder.

Eleven records use `XK` for Kosovo. It is not an officially assigned ISO 3166-1 country code, but it falls inside IANA’s `XA..XZ` private-use region range. The initial claim that it was outside the IANA registry was incorrect. This is a schema/documentation policy issue: explicitly support the user-assigned code rather than treating it as an invalid BCP-47 region or silently remapping the political entity. See [RFC 5646 §2.2.4](https://www.rfc-editor.org/rfc/rfc5646.html#section-2.2.4) and the [ISO 3166 glossary](https://www.iso.org/glossary-for-iso-3166.html).

**8. P2 — Subtitle availability and extracted-text coverage are incomplete.**

| Metric | Count |
| --- | ---: |
| Records marked as having subtitles | 283 |
| Those records with neither embedded text field | 265 |
| Advertised English tracks without an embedded English translation | 216 |
| Records containing any embedded transcript or translation | 58 |
| Populated native-text fields | 36 |
| Populated English-translation fields | 44 |

The live API reports captions for `TotFWZLrQAY`, but both the cached availability list and normalized flag say none ([record](../data/processed/wikitongues_normalized.json#L55025)). The API indicates caption presence, not a list of track languages; that list still needs discovery. The ingestion client currently hardcodes both caption arrays to empty ([assignment](../pipeline/lib/youtube_api.ts#L192)), so an empty list does not establish a verified absence. See the official [caption-presence documentation](https://developers.google.com/youtube/data/reference/rest/v3/videos#contentDetails.caption).

The scan found 56 populated text fields on records without subtitle tracks. Many came from transcripts in descriptions; they are not errors merely because there is no caption track. `fZmLy_Acth8` needs source review because its embedded transcript runs to 6:27 while the stored clip lasts 4:05.

Five oral-history labels merit review against descriptions that identify poems, recitations, or songs. They remain a viewing queue because mixed narrative/performance content can affect the correct dominant label.

**9. P2 — Validation and documentation overstate what is verified.**

The existing tests establish anchor existence and substantial file consistency. They do not prove that valid anchors describe the actual recording. The Wikitongues label check verifies that the label does not look like a code; it does not compare the label to its source. Transcript checks catch selected boilerplate but do not verify transcript language or translation boundaries. Add source-backed regression checks for the concrete failures above when implementing corrections.

The live coverage test only warns about missing videos and then asserts that the cache has at least 862 entries ([assertion](../pipeline/__tests__/e2e_youtube.test.ts#L164)). It can pass with newly missing uploads. The independent live check in this review found all 915 stored IDs available; tighten the test if complete live coverage is intended to be a release gate.

The README’s overview still describes 862 recordings, 53h 52m 42s, and older distributions ([overview](../README.md#L85)). The current dataset has 913 recordings, 470 primary ISO languages, 488 ISO languages including additional entries, and 63.06 hours. The skill’s five content categories also omit the existing `conversation` and `sign_language` categories, and its role vocabulary differs from stored `learner`/`fellow_activist` values. These are documentation/policy mismatches; the stored TypeScript types accept strings.

**Other live metadata reconciliation.** All 915 stored IDs were returned by YouTube in two independent collections. One title has changed (`nXBPa_wb3dM`); cached descriptions and tags otherwise match live metadata. Current API duration is exactly one second greater for 379 raw records, including 378 normalized recordings. The cause was not established; rounding or transcoding differences are possible explanations. One video, `wwwrEdwQ2fQ`, currently disallows embedding, which may affect downstream players.

**Checks that passed.**

- All 52 tests in all three suites passed, including live channel coverage.
- JSON and JSONL contain identical records, with unique IDs and no normalized orphans or pending raw entries after the two documented exclusions.
- Every normalized URL, title, tag array, upload date, and duration matches its cached raw counterpart.
- All 1,094 language blocks have nonempty mandatory standards, individual-scope ISO codes, valid language/dialect Glottolog nodes, and registered BCP-47 subtags. Generated references agree with the bundled tables.
- The only three ISO/Glottolog hierarchy divergences are the already documented Judeo-Persian, Twents, and Gronings exceptions. These are retained ontology-policy exceptions, not newly discovered corruptions.
- There are no duplicate video IDs, zero-duration normalized recordings, or exact duplicate populated text values.

**Recommended correction order.** Correct the six identified language assignments and the 102 documented filming locations first, alongside the two wrong-language transcripts and three speaker roles. Preserve and resolve licensing-source conflicts before changing reuse labels. Then repair the four confirmed transcript-boundary/instruction cases, autonyms, title parsing, three recorder attributions, and two confirmed missing-language entries. Keep qualified cases in review rather than applying automatic replacements. Add meaningful source-backed checks, recover advertised subtitle text, and refresh generated statistics and documentation.

**Limits of this review.** This is a complete scan of the stored database and current metadata, with manual investigation of triggered issues. It is not a full audiovisual re-transcription of 63 hours of recordings, a native-speaker assessment of every autonym, or a legal determination of reuse rights. All 1,094 `speaker_claim` fields remain null, consistent with the documented migration policy; filling them requires listening to the recordings. IANA’s current published registry has the same `2026-09-17` file date as the bundled copy ([registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry)); ISO and Glottolog classifications were primarily validated against the bundled tables, and their complete release histories were not independently reconstructed. Confirmed corrections, unresolved classifications, and completeness backlogs are separated in the companion evidence file.
