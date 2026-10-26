import { execFileSync } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { describe, expect, it } from 'vitest';
import { VideoData } from '../../src/types';

const root = path.resolve(__dirname, '../..');
const datasetPath = path.join(root, 'data/processed/wikitongues_normalized.json');
const fixture = (): VideoData => {
  const records: VideoData[] = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));
  const record = records.find((item) => item.id === 'qpfxFvpLAJ8')!;
  return { ...record, id: 'auditBCP000', url: 'https://www.youtube.com/watch?v=auditBCP000' };
};
const dryRun = (record: VideoData) =>
  execFileSync(process.execPath, ['--import', 'tsx', 'pipeline/scripts/append_normalized.ts', '--dry-run'], {
    cwd: root,
    input: JSON.stringify(record),
    encoding: 'utf8',
    stdio: ['pipe', 'pipe', 'pipe'],
  });

describe('Append dry-run uses the complete linguistic validation', () => {
  it.each(['pt-XX', 'pt-Latn', 'pt-valencia'])('rejects forbidden BCP 47 tag %s before writing', (tag) => {
    const record = fixture();
    record.primary_language = {
      ...record.primary_language,
      standards: { ...record.primary_language.standards, bcp47: tag },
    };
    expect(() => dryRun(record)).toThrow();
  });

  it.each([
    ['twd', 'nort2627', 'twd'],
    ['jpr', 'port1283', 'jpr'],
  ])('rejects an unrelated Glottocode for ISO %s', (iso639_3, glottocode, bcp47) => {
    const record = fixture();
    record.primary_language = { ...record.primary_language, standards: { iso639_3, glottocode, bcp47 } };
    expect(() => dryRun(record)).toThrow();
  });

  it('validates a classified candidate without changing the dataset', () => {
    const before = fs.readFileSync(datasetPath, 'utf8');
    expect(dryRun(fixture())).toContain('No changes written.');
    expect(fs.readFileSync(datasetPath, 'utf8')).toBe(before);
  });
});
