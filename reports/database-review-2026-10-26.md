# Full dataset review — 26 October 2026

**Historical snapshot:** This review describes the dataset before correction. Supported corrections have since been applied; see the [correction record](dataset-corrections-2026-10-26.md) and [reversible journal](dataset-corrections-2026-10-26.json) for current results and remaining cases. Source line numbers below refer to the earlier snapshot.

**The files and authority anchors are structurally consistent, but source-backed semantic errors remain.** This review checks the current dataset at commit `e1b8785c786bfa406efec914257f20c08ed24bc9`, after the corrections documented on 25 October. All **1,314 historical correction values remain intact**. The findings below are residual errors and explicitly unresolved cases; yesterday’s corrected errors are closed.

The review covers **all 913 normalized recordings, 915 raw records, 1,095 primary/additional language blocks, 959 speaker entries and all 78 populated transcript/translation fields**. Three domain reviewers scanned the corpus; the primary reviewer checked structural consistency, the previous correction journal, package output, validation behavior and fresh live metadata. A separate reviewer corroborated all seven newly identified contaminated transcript fields. Every normalized record has a coverage ledger in the [JSON evidence annex](database-review-2026-10-26.json). Counts overlap and must not be added as distinct erroneous videos.

**Dataset and implementation files were not edited.** This report and its JSON annex are the deliverables. The build regenerated ignored package output; the committed generated reference file remained identical.

## Findings at a glance

| Area | Confirmed current finding |
| --- | --- |
| Individual-language assignment | West-Veluws uses `nds` instead of supported `vel` |
| Glottolog correspondence | Twents and Gronings have matching nodes but are hidden behind invalid exceptions |
| Glottolog specificity | 17 explicitly attested varieties retain broader nodes |
| Cultural identifiers | 37 problematic autonym fields; 21 lineage fields across 20 recordings |
| Recording geography | 16 wrong countries plus 35 wrong regions/cities within the correct country |
| Speakers/credits | Three native-role contradictions and one recorder/coordinator conflation |
| Embedded text | Seven fields contain translations, encyclopedia background or publisher notices |
| Reuse declarations | 157 existing API/description conflicts remain; two further CC-labeled videos contain contradictory description declarations |
| Ingestion gate | Three forbidden BCP 47 tags pass the documented strict append dry-run |

P1 denotes a material classification, filtering, corpus-contamination or ingestion-reliability problem. P2 covers narrower correction, completeness or policy issues. An unresolved review candidate is not a confirmed wrong assignment.

## Inventory and checks

| Metric | Current value |
| --- | --- |
| Raw / normalized / documented exclusions | 915 / 913 / 2 |
| Language blocks / speakers | 1,095 / 959 |
| Distinct primary / all individual ISO codes | 470 / 490 |
| Distinct primary / all Glottolog nodes | 495 / 515 |
| Distinct BCP 47 tags | 526 |
| Duration | 63h 10m 11s (227,411 seconds) |
| Known country codes | 130, including the documented XK convention |
| Subtitle availability flags | 284 |
| Native / English / any embedded text | 34 / 44 / 57 |
| Historical correction after-values checked | 1,314; zero mismatches |

`npm run test:all` passed **61 tests in four suites**, including the live channel test. `npm run typecheck` and `npm run build` also passed. Both rebuilt CommonJS and ES-module data exports equal the persisted JSON. The 22 additional structural checks passed; the generated references agree with the source tables, and the README’s current inventory figures agree with recomputation.

JSON and JSONL are identical in content and order. All IDs are unique; every normalized record has a raw source; both exclusions are accounted for; no raw records are pending normalization. Every normalized URL, title, tag array, upload date and duration agrees with its cached raw counterpart. All 1,095 language anchors exist, use individual ISO scope and language/dialect Glottolog nodes, and satisfy the current runtime BCP 47 validation. These checks establish structural validity, not semantic correctness.

## P1 — Three incorrect linguistic correspondences

| Recording | Current anchors | Supported anchors | Evidence |
| --- | --- | --- | --- |
| `LTsoLZtf4Dw` — West-Veluws | `nds / nort2627 / nds-NL` | `vel / velu1238 / vel` | Title names West-Veluws; description identifies Veluws; ISO and Glottolog provide its individual language. |
| `pAUaSmVQ1Sg` — Twents | `twd / nort2627 / twd` | `twd / twen1241 / twd` | Matching Twents node already exists in the bundled references. |
| `9S8lDVmQSCQ` — Gronings | `gos / nort2627 / gos` | `gos / gron1242 / gos` | Matching Gronings node already exists in the bundled references. |

`nort2627` identifies Eastern Low German. Official Glottolog corroborates [Veluws](https://glottolog.org/resource/languoid/id/velu1238), [Twents](https://glottolog.org/resource/languoid/id/twen1241) and [Gronings](https://glottolog.org/resource/languoid/id/gron1242). The Twents/Gronings exception entries in the validator conceal correctable mismatches; they are not justified ontology disagreements. The separately documented Judeo-Persian/Judeo-Shirazi crosswalk requires its own policy treatment and is not automatically changed by this finding.

## P2 — Seventeen source-attested varieties need more specific Glottolog nodes

These targets are backed by the authored language or explicitly named variety, rather than filming location. Preserve the selected ISO individual language unless independently contradicted.

| Recording | Current → supported node | Source-attested variety |
| --- | --- | --- |
| [`3428HkaqA94`](../data/processed/wikitongues_normalized.json#L10041) | yuec1235 → xian1255 | The title and description explicitly name Hong Kong Cantonese, not only Yue. |
| [`JLKQVIvtfZ8`](../data/processed/wikitongues_normalized.json#L22944) | astu1245 → astu1246 | The title and description explicitly name Asturian, a named child of Asturian-Leonese-Cantabrian. |
| [`dhRoN1V1rQI`](../data/processed/wikitongues_normalized.json#L24270) | ship1254 → ship1255 | Title names Shipibo, while the description itself distinguishes Shipibo, Conibo and Kapanawa dialects. |
| [`QA_5uU6DE20`](../data/processed/wikitongues_normalized.json#L25094) | astu1245 → leon1250 | Title and description explicitly distinguish Leonese within the Astur-Leonese continuum. |
| [`ykypP-uOqq0`](../data/processed/wikitongues_normalized.json#L30553) | russ1255 → russ1271 | The authored language is Russian Sign Language, but stored node is the broader Russian-Tajik Sign Language. |
| [`k3x-2IhJwjo`](../data/processed/wikitongues_normalized.json#L34095) | kalm1243 → kalm1244 | The separate timestamped Kalmyk section is named explicitly; current node covers Oirad-Kalmyk-Darkhat. |
| [`Zk376vSlUyA`](../data/processed/wikitongues_normalized.json#L7388) | mala1464 → jewi1241 | Judeo-Malayalam/Jewish Malayalam is the named recorded variety, with its own dialect node. |
| [`CbiVj4rV3dY`](../data/processed/wikitongues_normalized.json#L29400) | mand1415 → guiy1236 | Guiyangese is named in the title; the description identifies it as a variety of Southwestern Mandarin. |
| [`rsmIHIUXAa8`](../data/processed/wikitongues_normalized.json#L12511) | port1283 → braz1246 | The description and tags explicitly identify Brazilian Portuguese; additional-language block remains at undifferentiated Portuguese. |
| [`WmoSv7Cl1-M`](../data/processed/wikitongues_normalized.json#L27797) | bava1246 → gott1234 | Gottscheerish is named in title and description, matching Gottscheerisch. |
| [`pS5Adkwaf-U`](../data/processed/wikitongues_normalized.json#L30054) | iron1242 → kuda1250 | Description explicitly states Kudarsky, also known as Kudar; corresponding dialect node is present. |
| [`S7nctC7ckbU`](../data/processed/wikitongues_normalized.json#L13192) | nucl1305 → bija1244 | Description explicitly names Bijapur dialect. Official Glottolog gives Bijapur as an alias for Northeastern Kannada. |
| [`oRWL2htbGK0`](../data/processed/wikitongues_normalized.json#L20275) | nucl1305 → kund1259 | Title names Kundagannada, the Kundapura Kannada variety; the candidate node is explicit rather than inferred from recording geography. |
| [`1sEc3I9R_7s`](../data/processed/wikitongues_normalized.json#L1866) | assy1241 → urmi1250 | Description explicitly identifies Christian Urmi/C. Urmi; title says Neo-Aramaic of Urmia. |
| [`fiOglXiVbjo`](../data/processed/wikitongues_normalized.json#L4545) | nort2627 → ostp1235 | Description explicitly identifies East Pomeranian/Ostpommersch; a same-ISO dialect node exists. |
| [`LZoRgfFdXXQ`](../data/processed/wikitongues_normalized.json#L28407) | mand1415 → huab1238 | Description explicitly says Henan dialect is a form of Central Plains Mandarin, providing source evidence for Central Plain Guanhua. |
| [`e-rY2zkCNtU`](../data/processed/wikitongues_normalized.json#L5661) | minn1241 → chao1239 | The authored Pontianak Teochew variety is explicitly described with Chaoshan; current generic Min Nan loses this distinction. Do not infer a still deeper mainland city dialect for a diaspora recording. |

For `rsmIHIUXAa8`, the Brazilian Portuguese section also supports `pt-BR` under §4.3. Two Sijunjung–Simaung/Si Junjung alias proposals were challenged and retained in the review queue, outside this count. For diaspora Teochew, the source supports Chaoshan; it does not support inferring a still narrower mainland-city dialect.

## P2 — Thirty-seven autonym fields and 21 lineage fields remain incorrect

**Thirty-six additional-language autonyms across 32 recordings still contain English authority labels or non-native-script placeholders.** Valid endonyms that happen to match an English spelling, such as Esperanto and Tok Pisin, were excluded. The affected field paths and authority evidence are in `linguistic.confirmed_findings` in the JSON annex.

| Stored autonym placeholder | Affected recordings |
| --- | --- |
| Classical Mandaic | `GehQiDuETPM` |
| Indonesian | `ZgaPLvMBeFo`, `GohjqZQHDlM` |
| Southern Dagaare | `DoQdMWN5C8A` |
| Eastern Xwla Gbe | `RObSwrdDnN8` |
| Turkish | `NmmrJbZvWmc`, `Kz6bU7RqIjc` |
| Hebrew | `u0cJXVvo5I4` |
| Western Frisian | `bY_TcgYvcLk` |
| Japanese | `dgxGqecUCwU`, `-UlCJviJ8MQ` |
| Hungarian | `mfRie6DsS44` |
| Lithuanian | `VihQkH66RoA` |
| Kalmyk | `k3x-2IhJwjo` |
| Erzya | `k3x-2IhJwjo` |
| Prussian | `k3x-2IhJwjo` |
| Mandarin Chinese | `-UlCJviJ8MQ` |
| Gheg Albanian | `G1ZIzrAxWbA` |
| Czech | `jOlXLLU2fgg`, `KBEQH7Ad7H8`, `8i4EEb5QMgU`, `kb3Xs56iCg8` |
| Swedish | `38mq_FwgCNs` |
| Standard Arabic | `eyPtlVS09RQ` |
| Eastern Maninkakan | `eyPtlVS09RQ` |
| Swiss-German Sign Language | `uizL1thcRXg` |
| Venetian | `P2PYuwhtwro` |
| Central Kanuri | `mCghaYzVDxw` |
| Swahili | `dxtFwV5Es7k`, `Ribtybmtb3k` |
| Catalan | `rTLBhwuaq_M`, `0GsYpjHWDis` |
| Marathi | `GZcV67w2o1g` |
| South Bolivian Quechua | `9p-xnXddSy8` |
| Norwegian Bokmål | `zXM5DJNZhFI` |
| Polish | `E-ohZtbkyxI` |

The 37th case is `3ghwdhXaLoo`: **“Noongar boodjar” names Noongar country/land**, rather than the language itself. The [Noongar community language centre](https://noongarboodjar.com.au/) and [UWA project background](https://boodjar.sis.uwa.edu.au/project-aims-background) support that distinction. Recover the appropriate attested language endonym before replacement; this does not resolve the separate question of whether English is actually spoken in this recording.

**Twenty-one lineage fields across 20 recordings contain non-genealogical material or a qualifier copied onto the wrong language.** Preserve genuine qualifiers when cleaning prose.

| Recording / field | Current value | Problem |
| --- | --- | --- |
| [`QAK3clpBLNg`](../data/processed/wikitongues_normalized.json#L3592) / additional_languages[0].wikitongues_lineage | Yiddish songs with Russian explanations | Yiddish songs with Russian explanations is a content description, not Russian genealogy. |
| [`DoQdMWN5C8A`](../data/processed/wikitongues_normalized.json#L9955) / additional_languages[0].wikitongues_lineage | Ghanaian | Ghanaian is geographical, not a genealogical qualifier. |
| [`zhQNFQCcMxI`](../data/processed/wikitongues_normalized.json#L10570) / additional_languages[0].wikitongues_lineage | Aboriginal Australians and Torres Strait Islanders | Aboriginal Australians and Torres Strait Islanders is a cultural grouping and does not classify English genealogy. |
| [`RHJOlCbQbbU`](../data/processed/wikitongues_normalized.json#L47352) / additional_languages[0].wikitongues_lineage | Pacific Islander | Pacific Islander is a cultural/geographical grouping, not Bislama genealogy. |
| [`4f2IQ219Xg4`](../data/processed/wikitongues_normalized.json#L10295) / primary_language.wikitongues_lineage | Papuans | Papuans names people; it does not supply a genealogical qualifier. |
| [`hgJeqdSw4aI`](../data/processed/wikitongues_normalized.json#L13601) / primary_language.wikitongues_lineage | Mayan peoples | Normalize the genuine Mayan family qualifier while removing the ethnic-group word peoples. |
| [`hgJeqdSw4aI`](../data/processed/wikitongues_normalized.json#L13601) / additional_languages[0].wikitongues_lineage | Mayan peoples | Mayan peoples is cultural and does not classify Spanish genealogy. |
| [`Q5r3K3O_9no`](../data/processed/wikitongues_normalized.json#L12745) / primary_language.wikitongues_lineage | Niger-Congo languages of Africa | Retain the genealogical Niger-Congo qualifier; remove languages of Africa. |
| [`iFUPTM1rX28`](../data/processed/wikitongues_normalized.json#L12973) / primary_language.wikitongues_lineage | Berber language (Berbers) | Retain Berber genealogical qualifier; remove language and ethnic-group parenthesis Berbers. |
| [`fbOOrqY7b_o`](../data/processed/wikitongues_normalized.json#L6853) / additional_languages[0].wikitongues_lineage | Romance languages in Italy | Retain Romance genealogy; remove languages in Italy. |
| [`7cMIidnH7xY`](../data/processed/wikitongues_normalized.json#L304) / primary_language.wikitongues_lineage | Judeo-Iranian Languages of the Jewish Diaspora | Retain Judeo-Iranian; Languages of the Jewish Diaspora is a cultural program/grouping. |
| [`csUZolJETdI`](../data/processed/wikitongues_normalized.json#L11397) / additional_languages[0].wikitongues_lineage | Egyptian | Egyptian languages is a geographic title group, not a genealogical parent for the Arabic block. |
| [`M2genaU2tj0`](../data/processed/wikitongues_normalized.json#L1803) / additional_languages[0].wikitongues_lineage | Neapolitan | English inherited the primary Andriese/Neapolitan qualifier. |
| [`1fuNjOEhNvI`](../data/processed/wikitongues_normalized.json#L10211) / additional_languages[0].wikitongues_lineage | Celtic | English inherited Celtic from Irish. |
| [`tUWWNDUV2Tg`](../data/processed/wikitongues_normalized.json#L10650) / additional_languages[0].wikitongues_lineage | Semitic | English inherited Semitic from Aleppo Arabic. |
| [`k19I3vyu0WU`](../data/processed/wikitongues_normalized.json#L10733) / additional_languages[0].wikitongues_lineage | Quechuan | Spanish inherited Quechuan from the Quichua block. |
| [`g92Og21FC6Y`](../data/processed/wikitongues_normalized.json#L11239) / additional_languages[0].wikitongues_lineage | Romance | English inherited Romance from Walloon. |
| [`OLf2L_0XvRM`](../data/processed/wikitongues_normalized.json#L12211) / additional_languages[0].wikitongues_lineage | French Creole | French inherited French Creole from Mauritian Creole. |
| [`rsmIHIUXAa8`](../data/processed/wikitongues_normalized.json#L12511) / additional_languages[1].wikitongues_lineage | Romance | English inherited Romance from Spanish/Portuguese. |
| [`Cy3FzYLmUQc`](../data/processed/wikitongues_normalized.json#L13250) / additional_languages[0].wikitongues_lineage | Fula | French inherited Fula from Pulaar. |
| [`1R5dPw4sYrE`](../data/processed/wikitongues_normalized.json#L50196) / additional_languages[0].wikitongues_lineage | Romance | English inherited Romance from Louisiana French. |

## P1 — Sixteen additional recording-country errors

The source explicitly describes filming elsewhere. Keep separately attested speaker homeland or ancestry separate from recording provenance. Review city and region together with each country correction.

| Recording | Stored country | Explicit filming location |
| --- | --- | --- |
| [`NI9lRDW_x2E`](../data/processed/wikitongues_normalized.json#L9886) | Colombia | Los Angeles, California — United States |
| [`mygnGGT679A`](../data/processed/wikitongues_normalized.json#L11774) | Spain | Stockholm — Sweden |
| [`VyuK6ggrZCc`](../data/processed/wikitongues_normalized.json#L12066) | Eritrea | Italy — Italy |
| [`pfi1mvVB0iU`](../data/processed/wikitongues_normalized.json#L12367) | Pakistan | Moscow — Russia |
| [`F9OpKOhJs-c`](../data/processed/wikitongues_normalized.json#L13688) | Cook Islands | Long Beach, California — United States |
| [`k7Earnq8sHw`](../data/processed/wikitongues_normalized.json#L13748) | Jamaica | Florida — United States |
| [`NmmrJbZvWmc`](../data/processed/wikitongues_normalized.json#L13813) | Turkmenistan | Orlando, Florida — United States |
| [`lebFgTHooNE`](../data/processed/wikitongues_normalized.json#L15693) | Laos | California — United States |
| [`BOtJvy4ybc4`](../data/processed/wikitongues_normalized.json#L15860) | Papua New Guinea | Metro Manila — Philippines |
| [`dsUH7my4fTs`](../data/processed/wikitongues_normalized.json#L16285) | Tanzania | Pennsylvania — United States |
| [`Ty3IAWxANi4`](../data/processed/wikitongues_normalized.json#L18569) | China | Indiana — United States |
| [`SdfMpBDPVis`](../data/processed/wikitongues_normalized.json#L22277) | Myanmar | Omaha, Nebraska — United States |
| [`XSXBcko8wNQ`](../data/processed/wikitongues_normalized.json#L22671) | Canada | Alaska — United States |
| [`ttp2NTXqkl8`](../data/processed/wikitongues_normalized.json#L24974) | Italy | Independence, Louisiana — United States |
| [`yOrLAkSNe5c`](../data/processed/wikitongues_normalized.json#L25667) | Canada | Massachusetts — United States |
| [`hMQxZzrmKiI`](../data/processed/wikitongues_normalized.json#L16678) | Kyrgyzstan | Taiwan — Taiwan |

## P2 — Thirty-five further regions/cities contradict filming evidence

These have the correct country but retain the speaker’s or language’s home region/city. Exact source excerpts and proposed field-level treatment are recorded in the JSON.

| Recording | Current disputed field(s) | Source evidence |
| --- | --- | --- |
| [`r8R0FbhpGuE`](../data/processed/wikitongues_normalized.json#L4068) | city=Medan | This video was recorded by Martin Schibel in Bali, Indonesia |
| [`4S5ZOg05dVY`](../data/processed/wikitongues_normalized.json#L4217) | region=Kabardino-Balkaria | This video was recorded by Elia Khubieva in Teberda, Karachay-Cherkess Republic, Russia. |
| [`_7ZdE-msDOQ`](../data/processed/wikitongues_normalized.json#L4625) | city=Rouveen; region=Overijssel | This video was recorded by Daniel Bögre Udell and Kristen Tcherneshoff in Leeuwarden, the Netherlands. |
| [`9EpGjIsie44`](../data/processed/wikitongues_normalized.json#L5023) | city=Surabaya; region=East Java | This video, however, was recorded in Bali. |
| [`N4RMhrlk60E`](../data/processed/wikitongues_normalized.json#L5264) | city=Boise; region=Idaho | self-recorded by Andrew Goiburuntza in Miami, Florida |
| [`pAUaSmVQ1Sg`](../data/processed/wikitongues_normalized.json#L5344) | city=Twente; region=Overijssel | This video was recorded by Guillem Belmar in Tresoar, Ljouwert, Friesland in the Netherlands. |
| [`e-rY2zkCNtU`](../data/processed/wikitongues_normalized.json#L5661) | city=Pontianak; region=West Kalimantan | This video was recorded by Martin Schibel in Bali, Indonesia. |
| [`WlqTafVa5pU`](../data/processed/wikitongues_normalized.json#L6939) | city=Ketama | This video was self-recorded by Mohamed ben Abdellah Aghzout in Fez, Morocco. |
| [`olM7YMyxd5I`](../data/processed/wikitongues_normalized.json#L9086) | city=Ruski Krstur | This video was recorded by Robert Keresztesy in Novi Sad, Serbia. |
| [`k19I3vyu0WU`](../data/processed/wikitongues_normalized.json#L10733) | region=Santiago del Estero | This video was recorded by José Antonio Iglesias in Tandil, Argentina. |
| [`IM-g4Kh0G8w`](../data/processed/wikitongues_normalized.json#L11477) | region=Torres Strait Islands | The video was self-recorded in Rockhampton, Australia. |
| [`itdBLyLCiU0`](../data/processed/wikitongues_normalized.json#L14501) | region=Maramureș | This video was recorded by Robert Keresztesy in Cluj-Napoca, Cluj, Romania. |
| [`kDyUnJ0p8JE`](../data/processed/wikitongues_normalized.json#L14848) | region=Assam | This video was recorded by Hardeep Singh in Bokaro, Jharkhand, India. |
| [`Ho2vOSl9v0E`](../data/processed/wikitongues_normalized.json#L16051) | city=Dinga | This video was recorded by Zakaria Kaleem in Sindh, Pakistan. |
| [`o5m5OwJ65cM`](../data/processed/wikitongues_normalized.json#L16451) | region=La Huasteca | This video was recorded by Luis Flores in Oaxaca, Mexico. |
| [`5cidz5Y3KFQ`](../data/processed/wikitongues_normalized.json#L18060) | region=Jiangxi | This video was recorded by Kristen Tcherneshoff in Changsha, Hunan province, China. |
| [`Gdr_yKrlf4I`](../data/processed/wikitongues_normalized.json#L18005) | city=Aalst | This video was recorded in Haaltert, Belgium. |
| [`quGhsKtq88A`](../data/processed/wikitongues_normalized.json#L18344) | region=Uttarakhand | This video was recorded by Hardeep Singh in Uttar-Pradesh, India. |
| [`Ex0SVHRSEe4`](../data/processed/wikitongues_normalized.json#L18636) | region=Võrumaa | This video was recorded in Räni, Tartumaa, Estonia by Oliver Loode and Kristen Tcherneshoff |
| [`4NTFvW2nUzw`](../data/processed/wikitongues_normalized.json#L19264) | region=South Kivu | This video was recorded by Hangi Bulebe in Goma, Democratic Republic of Congo (DRC). |
| [`SuNKWIMUjQo`](../data/processed/wikitongues_normalized.json#L19857) | region=Rajasthan | This video was recorded in West Bengal, India. |
| [`eA92yZCjXA8`](../data/processed/wikitongues_normalized.json#L20711) | region=Baja California | This video was recorded by Gary Quintanilla Ordoñez in Oaxaca, Mexico |
| [`KSkO2sJlMxc`](../data/processed/wikitongues_normalized.json#L22895) | city=Palembang; region=South Sumatra | This video was recorded by Nur Fahmia at Universitas Gadjah Mada in Yogyakarta, Indonesia |
| [`ou02UU2iLY4`](../data/processed/wikitongues_normalized.json#L23139) | region=North Sumatra | This video was recorded in Jakarta, Indonesia |
| [`8OBVOJxBU7E`](../data/processed/wikitongues_normalized.json#L23192) | city=Taishan | This video was recorded by Joseph Ho in the city of Sunwui, Guangdong-Province, China, where he was born and raised. |
| [`8D0rOCam_hQ`](../data/processed/wikitongues_normalized.json#L23357) | region=Malaita | This video was recorded by Sarah Meltzoff in Honiara, the capital city of the Solomon Islands |
| [`Vp8g0znA-tU`](../data/processed/wikitongues_normalized.json#L23533) | region=Jammu and Kashmir | This video was recorded by Tushar Rakheja in Delhi |
| [`QUSLdT-YkHY`](../data/processed/wikitongues_normalized.json#L23700) | region=Malaita | This video was recorded by Sarah Meltzoff in Honiara, the capital city of the Solomon Islands |
| [`1TEQACUZMp0`](../data/processed/wikitongues_normalized.json#L24553) | city=Banyuwangi; region=East Java | This video was recorded by Nur Fahmia at the Faculty of Engineering of Universitas Gadjah Mada in Yogyakarta, Indonesia |
| [`QA_5uU6DE20`](../data/processed/wikitongues_normalized.json#L25094) | city=León | This video was recorded by Ana Laguna in Salamanca, Spain |
| [`bhp5qYy8uCo`](../data/processed/wikitongues_normalized.json#L25160) | region=North Ossetia-Alania | This video was recorded by Elise Lieberman in Moscow, Russia |
| [`NMBVCEq8TLU`](../data/processed/wikitongues_normalized.json#L25397) | region=Louisiana | This video was recorded by Michael Gisclair in the U.S. state of Florida |
| [`rzkKRTvwGG8`](../data/processed/wikitongues_normalized.json#L26230) | region=Santa Cruz Islands | This video was recorded by Sarah Meltzoff in Honiara, Solomon Islands |
| [`pUfu40JELyM`](../data/processed/wikitongues_normalized.json#L26706) | region=Texas | This video was recorded by Alex Perez in the U.S. State of California |
| [`WUrJB96-BuE`](../data/processed/wikitongues_normalized.json#L28264) | city=Palembang; region=South Sumatra | This video was recorded by Fiel Sahir in Yogyakarta, Indonesia |

## P1/P2 — Speaker roles and recorder credits

- `mDycRy0tZXs`: Sandra is labeled `native`; the description explicitly says she learned her ancestral language as an adult.
- `GPjY_W_Lq0M`: Kristen is labeled `native`; the source says she learned some Haitian Creole for this conversation. Review her role independently of the other participant’s.
- `LVCtvZ19tv8`: Kouta is labeled `native`; his source account identifies English as L1, Filipino as L2, and inherited/passive Kapampangan. A single speaker-wide role cannot describe these different relationships; do not replace it with an indiscriminate label for every language.
- `5F5m6W95U_M`: the source distinguishes Ben’s self-recording in Tel Aviv from Avi Kumar’s coordination from Canada. `recorded_by` conflates these roles.

Meninet’s `origin = Eritrea` was challenged during this review and kept **outside confirmed errors**: being born and raised in Italy does not exclude Eritrean ancestry, and the schema does not define origin as birthplace. Her explicitly Italian recording location is independently established. Missing origins, unknown names and null dates are completeness gaps, not automatic factual errors.

## P1/P2 — Seven contaminated transcript fields

An independent second reviewer checked all seven against complete current fields and raw descriptions and confirmed them. Nine overlapping category entries refer to **seven recordings and seven fields**.

| Recording | Field | Confirmed boundary/contamination issue |
| --- | --- | --- |
| `zeApE-aD3fI` | `native_text` | Kazakh transcript is followed by Chinese and English translations; the English field is empty. |
| `CouHEysgsPo` | `native_text` | An explicit `ENGLISH` section repeats the English translation already stored separately. |
| `IvwbztWHe0I` | `native_text` | An explicit English translation plus publisher no-reuse notice follow the native transcript. |
| `G5WqvFD-ELo` | `native_text` | Chinese transcription is followed by English translation and a publisher notice. |
| `Flo8cPtcg6o` | `native_text` | A publisher no-reuse notice is appended to the recorded speech. |
| `GehQiDuETPM` | `english_translation` | A separate “More from Wikipedia” section is included as translated speech. |
| `1sEc3I9R_7s` | `english_translation` | The translation closes before a separate encyclopedia section, which is nevertheless retained. |

Split only source-attested boundaries, move English translations to their proper field, and preserve publisher/license evidence in source metadata. `z8eTwjQCCuA` also retains two literal HTML quote entities; decoding these is a separate cleanup. Useful annotations and timestamps should not be deleted merely because they exist.

## P1 — License-source conflicts remain unresolved

The fresh YouTube collection reproduces **157 recordings** labeled `ALL_RIGHTS_RESERVED` whose API declaration is `creativeCommon`; **all 157** also contain an explicit no-reuse-consent notice in their current descriptions. This is the known unresolved group after the previous 64 uncontradicted API declarations were corrected. The JSON annex includes all 157 IDs and dated source observations. Do not apply a blanket replacement that discards the contradictory notice.

Two further records, **`zhQNFQCcMxI` and `IM-g4Kh0G8w`**, are labeled `CC-BY-NC-4.0` and included by the SDK’s Creative Commons filter, while their descriptions simultaneously contain a First Languages Australia no-explicit-reuse-consent notice and a later Wikitongues CC-BY-NC declaration. Both conflicting passages remain live. Their API license is `youtube`; that field cannot represent the separate noncommercial declaration. Preserve each source declaration, date and conflict status so consumers can inspect the evidence. These are metadata conflicts, not a determination of reuse permission.

Three prior CC-BY-NC labels still lack supporting declarations in their stored descriptions: `rsPCCsw7UsQ`, `OjT3DSOZGCg`, and `M0KK_ogkLDw`. Recover their source evidence; missing evidence alone does not prove the labels false. YouTube’s [video-resource documentation](https://developers.google.com/youtube/data/reference/rest/v3/videos) defines its license and caption-presence fields.

## P2 — Text and subtitle completeness

| Metric | Count |
| --- | ---: |
| Advertised manual-subtitle recordings | 284 |
| Those with neither embedded text field | 266 |
| Advertised `en` tracks without embedded English text | 216 |
| Recordings with any embedded text | 57 |
| Locally recoverable source-description text backlog, lower bound | 21 |

These are overlapping completeness counts. Caption-language labels also need source validation: `M2genaU2tj0` explicitly warns that its track labeled **English actually contains Andriese**. No corresponding text is ingested yet, but the current downloader would copy `--lang en` directly into `english_translation`.

The 21 source-description backlog IDs are `pI1feWHeUq4`, `753D2NuKgKU`, `qJVY25bli80`, `PaZqV91ybbM`, `lhufdY1uT3k`, `cyhc6ddqdhc`, `72L2JsuGcH0`, `IahmVXN7xEQ`, `CG0OnKUqziA`, `_nZiBMOqcUU`, `Oz0hBgB5ixs`, `tqftb3zad1o`, `T_8snLihxWs`, `Ki4W4QVm2Hk`, `nN4fDhAcGTM`, `M6ZdYNFo6gM`, `P2jdy8NC-JU`, `--DnU743JLU`, `k3x-2IhJwjo`, `iWRrLD7H98s`, and `v2jD_SU9KZo`. Identify the recorded-language and translation boundaries before ingestion. English speech in an English section of a multilingual recording is not automatically a translation.

## P1/P2 — The workflow’s validation claims exceed its actual checks

**Reproduced ingestion gap:** three synthetic copies of a valid Portuguese record were checked with `npm run dataset:append -- --dry-run`. The append command accepted all three, while runtime hydration rejected them:

| Tag | Append dry-run | Runtime result |
| --- | --- | --- |
| `pt-XX` | Accepted | Rejected: region `XX` is unregistered |
| `pt-Latn` | Accepted | Rejected: `Latn` is Portuguese’s suppressed script |
| `pt-valencia` | Accepted | Rejected: `valencia` requires a Catalan prefix |

No synthetic record was added. `pipeline/scripts/append_normalized.ts` checks only the primary language subtag, allowing a documented “strict validation” pass to produce data rejected by the SDK. Reuse the complete runtime BCP validator before writing.

Other confirmed gaps:

- The live channel test only warns about untracked uploads and asserts a historical minimum cache size. Today’s independent exact reconciliation passes; future missing uploads could still pass this test.
- The Glottolog exception lists conceal the two correctable mappings above. Match exceptions narrowly to justified pairs/records.
- The transcript test misses no-reuse notices, encyclopedia sections and multilingual boundaries that remain in current fields.
- The extraction adapter requests caption/license metadata but discards it and writes empty subtitle-track lists. Preserve observations and distinguish undiscovered tracks from verified absence.
- The subtitle downloader trusts upstream `en` labels despite the explicit Andriese warning.
- The curation skill lists five content types, while validation/data also use `conversation` (39 records) and `sign_language` (23). Its speaker vocabulary omits `fellow_activist` (31) and `learner` (14); these mix project/acquisition roles and need a shared policy.
- The skill’s relative `../../CLASSIFICATION_RULES.md` link resolves to missing `.agents/CLASSIFICATION_RULES.md`. The actual authority is the repository-root `CLASSIFICATION_RULES.md`.
- Root rules §5 prescribe “Cusco Quechua” and “Arbëreshë Albanian” for two exact documentary IDs, while §4.4 asks for authored source labels. Those current values were retained as **specification conflicts**, not reported as confirmed data errors.

## Fresh live reconciliation

At **2026-10-26 07:52:38 UTC**, YouTube returned **915/915 requested IDs**. The uploads playlist contains the same **915 IDs**: no untracked uploads, missing records or stale channel-membership IDs. Captions-presence flags agree with normalized manual-subtitle availability for all records. All titles, descriptions, upload dates and durations agree with the current cache.

One tags-only change remains: `XdPkJUX5q6A` retains eleven cached tags, while current `snippet.tags` is absent/empty. Treat the cache as a dated snapshot or refresh both raw and normalized mirrors together. `wwwrEdwQ2fQ` is public but currently disallows embedding; generated embed URLs should not be interpreted as proof of playback availability.

## Explicitly unresolved classifications and policy questions

- **Tamazight, `7EJud2CMRyo`:** a timestamped section is explicitly present but omitted from language blocks. The individual ISO language is unidentified. Resolve it before constructing mandatory anchors.
- **Eritrean greetings, `VyuK6ggrZCc`:** the description advertises greetings in nine languages, while only Tigrinya is represented. Decide whether brief greetings belong in coverage before adding eight blocks; no guessed anchors were proposed.
- **Language identity/depth:** Griko, Cauchois, Hessian, Transylvanian Saxon, Rouveen, generic Quechua/Zapotec/Fulfulde/Senoufo/Tamang labels, tentative Central Asmat, Sijunjung aliases and other cases remain in the linguistic review queue. Some need listening or ontology adjudication.
- **Country/locality ambiguity:** `S-It8jeuq-w` stores Russia/Tbilisi and `YdgWeFznE2M` South Africa/Hwaseong. These internal inconsistencies need source recovery before assigning a replacement. Keep San Juan and partial recorder-credit cases qualified.
- **Roles/origin:** retain Ljóni’s acquisition uncertainty, Meninet’s ancestry/birthplace distinction and multilingual speaker-role limitations as review cases.
- **BCP policy:** Gullah/Rioplatense regional-tag precision and the 11 `XK` country entries require explicit convention. `XK` is user-assigned, not an officially assigned ISO country code; its use must not be confused with an unregistered BCP private-use region.
- **Transcript alignment:** `fZmLy_Acth8` ends at 4:06, while its source transcript reaches 6:27. Establish alignment before truncating.
- **Content types:** `nnBQMqgEJB0`, `0t189tY4hEM`, `XSXBcko8wNQ`, `PeqeZ9MysUI`, `WQ4W-UqaaMo`, `vwWzzl2oZTk`, `mCghaYzVDxw`, and `k3x-2IhJwjo` need viewing to identify dominant narrative, instructional or performance content.

The complete queues retain evidence, current values and reasons that prevent automatic correction. They are not included as ready-to-apply language replacements.

## Correction order and review limits

Correct the three language correspondences and 51 geography contradictions first, alongside the seven contaminated text fields and three speaker-role contradictions. Resolve the two CC-filtered source conflicts and preserve evidence for the existing 157 conflicts. Then apply source-backed dialect refinements, native autonyms, lineage cleanup and recorder attribution. Close the ingestion-validator gap with meaningful source-backed regression coverage, then ingest the local text backlog and discover/download advertised subtitles with language verification.

This is a **full scan of stored metadata**, with source investigation of triggered issues and fresh live metadata checks. It is not a re-transcription or native-speaker certification of all **63h 10m 11s** of recordings. Unflagged fields are not individually certified correct. All 1,095 `speaker_claim` fields remain null under the existing migration policy; filling them requires audiovisual work.

The [published IANA registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry) and bundled copy both have file date **2026-09-17**. The [official Glottolog downloads page](https://glottolog.org/meta/downloads) serves version 5.3; selected disputed nodes were checked live. Complete ISO/Glottolog release equivalence was not established, and the ISO download page returned 403. The JSON annex records input hashes, every coverage ledger, source line numbers, individual findings, all license-conflict IDs, backlog IDs, live results and independent text crosscheck verdicts.
