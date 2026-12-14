import { expect, it } from 'vitest';
import { cocktails } from './data';
import { matchesFor, spirits, tastes, times } from './quiz';
import { spiritGroup } from './catalog-filters';

it('always recommends current recipes in the chosen flavor and prioritizes exact matches', () => {
  for (const taste of tastes)
    for (const spirit of spirits)
      for (const time of times) {
        const results = matchesFor([taste, spirit, time]);
        expect(results.length).toBeGreaterThan(0);
        expect(results.every((d) => d.flavor === taste)).toBe(true);
        const exact = cocktails.filter(
          (c) =>
            c.flavor === taste && spiritGroup(c) === spirit && c.minutes === [3, 5, 7][times.indexOf(time)],
        );
        if (exact.length) expect(exact).toContain(results[0]);
      }
});
