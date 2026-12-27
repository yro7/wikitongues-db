/**
 * Explicit, documented SIL ISO 639-3 vs Glottolog ontology divergences (§4.2).
 *
 * Normally a Glottolog node (or its parent language, if a dialect) must carry the same
 * ISO 639-3 code as `standards.iso639_3`. Each entry below documents a real institutional
 * disagreement where SIL and Glottolog independently classify the exact attested variety
 * under different parent languages (or where Glottolog still carries a retired ISO code
 * that SIL merged).
 *
 * Shared by both `pipeline/__tests__/validation.test.ts` and
 * `pipeline/scripts/append_normalized.ts`.
 */

export interface OntologyDivergence {
  iso639_3: string;
  glottocode: string;
  glottologIso: string;
  rationale: string;
}

export const DOCUMENTED_ONTOLOGY_DIVERGENCES: readonly OntologyDivergence[] = [
  {
    iso639_3: 'jpr',
    glottocode: 'jude1270',
    glottologIso: 'fay',
    rationale: 'Judeo-Shirazi: SIL groups under Judeo-Persian (jpr); Glottolog places under Fars Dialects (sout2645 / fay).',
  },
  {
    iso639_3: 'deu',
    glottocode: 'tran1294',
    glottologIso: 'ltz',
    rationale: 'Transylvanian Saxon: SIL groups under German (deu); Glottolog places under Moselle Franconian (luxe1241 / ltz).',
  },
  {
    iso639_3: 'deu',
    glottocode: 'hess1238',
    glottologIso: 'ltz',
    rationale: 'Hessian: SIL groups under German (deu); Glottolog places under Central/Moselle Franconian (luxe1241 / ltz).',
  },
  {
    iso639_3: 'pnb',
    glottocode: 'majh1252',
    glottologIso: 'pan',
    rationale: 'Majhi Punjabi (Lahore, Pakistan): SIL splits Western Punjabi (pnb) by country/script; Glottolog attaches Majhi to panj1256 (pan).',
  },
  {
    iso639_3: 'apc',
    glottocode: 'sout3123',
    glottologIso: 'ajp',
    rationale: 'Palestinian / South Levantine Arabic: SIL merged retired ajp into Levantine Arabic (apc) in 2023; local Glottolog CSV still tags sout3123 (under nort3139 / apc) with ajp.',
  },
];

export function isDocumentedOntologyDivergence(
  iso639_3: string,
  glottocode: string,
  glottologIso: string
): boolean {
  return DOCUMENTED_ONTOLOGY_DIVERGENCES.some(
    (d) =>
      d.iso639_3 === iso639_3 &&
      d.glottocode === glottocode &&
      d.glottologIso === glottologIso
  );
}
