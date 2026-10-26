import { describe, expect, it } from 'vitest';
import { extractNamesFromTitle, findCandidates } from '../lib/candidate_finder';

describe('Wikitongues authored language labels', () => {
  it.each([
    ['WIKITONGUES: Classen speaking Ju|’hoan', 'Classen', 'Ju|’hoan'],
    ['Classen speaking Ju|’hoan | Kxʼa | Wikitongues', 'Classen', 'Ju|’hoan'],
    ['Casey speaking (Southwestern) Ojibwe | Algic | Wikitongues', 'Casey', '(Southwestern) Ojibwe'],
    ['Yiddish songs with Russian explanations | Olga speaking Russian and Yiddish | Wikitongues', 'Olga', 'Russian and Yiddish'],
    ['Speaking Irish Gaelic in New York City | Frances speaking the Irish language | Wikitongues', 'Frances', 'Irish'],
  ])('preserves the authored language in %s', (title, speaker, language) => {
    expect(extractNamesFromTitle(title)).toEqual({ speaker, language });
  });

  it.each([
    ['Phillip speaking Soga (Lusoga) | Wikitongues', 'Soga (Lusoga)', 'xog', 'soga1242'],
    ['Albert speaking Sakha (Yakut) | Wikitongues', 'Sakha (Yakut)', 'sah', 'yaku1245'],
  ])('resolves parenthesized aliases without changing the authored label in %s', (title, matchedLabel, iso639_3, glottocode) => {
    expect(findCandidates(title)).toEqual(expect.arrayContaining([expect.objectContaining({ matchedLabel, iso639_3, glottocode })]));
  });

  it('does not interpret a directional qualifier as an unrelated language', () => {
    const candidates = findCandidates('Casey speaking (Southwestern) Ojibwe | Algic | Wikitongues');
    expect(candidates).not.toEqual(expect.arrayContaining([expect.objectContaining({ iso639_3: 'tdg' })]));
  });
});
