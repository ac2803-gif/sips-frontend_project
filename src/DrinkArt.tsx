import type { Cocktail } from './data';
import { useI18n } from './i18n';
import { sprite } from './pixel-art';

export function DrinkArt({ drink }: { drink: Cocktail }) {
  const { language } = useI18n();
  return (
    <img
      className="drink-art"
      src={sprite(drink)}
      draggable={false}
      alt={language === 'zh' ? `${drink.zh}像素插画` : `${drink.name} pixel art`}
    />
  );
}
