import { describe, expect, it } from 'bun:test';
import { resolveBenchCorpusSelection, sampleBenchCorpusAssets } from '../../src/core/corpus.js';

describe('benchmark corpus selection', () => {
  it('rejects a selection that matches no assets', () => {
    const selection = resolveBenchCorpusSelection({ assetIds: ['missing'] });
    expect(() => sampleBenchCorpusAssets([], selection)).toThrow(
      'Benchmark selection matched no corpus assets',
    );
  });
});
