import { cocktails } from './data';
import { spiritGroup, spiritFilters } from './catalog-filters';

export const tastes = [...new Set(cocktails.map((c) => c.flavor))];
export const spirits = spiritFilters.slice(1);
export const times = ['3 分钟快调', '5 分钟左右', '慢慢调也行'];

// Flavor is the only hard constraint. Prefer a matching spirit, then preparation time.
export function matchesFor([taste, spirit, time]: string[]) {
  const target = [3, 5, 7][times.indexOf(time)];
  return cocktails
    .filter((c) => c.flavor === taste)
    .map((drink) => ({
      drink,
      score: (spiritGroup(drink) === spirit ? 5 : 0) - Math.abs(drink.minutes - target),
    }))
    .sort((a, b) => b.score - a.score)
    .map((m) => m.drink);
}
