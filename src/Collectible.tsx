import { useMemo, useRef, useState } from 'react';
import { Album, Download, LockKeyholeOpen, Share2, X } from 'lucide-react';
import type { Cocktail } from './data';
import { useI18n, translate, type Language } from './i18n';
import { cardNumber, paintDrink } from './pixel-art';

function printCard(drink: Cocktail, language: Language) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d')!;
  const green = '#204d3b',
    cream = '#fcf8e9';
  const box = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  box(0, 0, 1080, 1350, green);
  box(28, 28, 1024, 1294, cream);
  box(48, 48, 984, 1254, green);
  box(52, 52, 976, 1246, cream);
  box(80, 202, 920, 700, '#e8ecd6');
  for (let x = 100; x < 1000; x += 40) for (let y = 220; y < 900; y += 40) box(x, y, 4, 4, '#cbd6bb');
  for (const [x, y, r] of [
    [243, 356, 11],
    [845, 698, 10],
    [803, 300, 6],
    [171, 652, 5],
  ]) {
    for (let i = -3; i <= 3; i++) {
      const w = Math.max(0, 3 - 2 * Math.abs(i));
      box(x - r * w, y + i * r, r * (2 * w + 1), r, '#d4773c');
    }
  }
  ctx.save();
  ctx.translate(188, 188);
  ctx.scale(11, 11);
  paintDrink(ctx, drink);
  ctx.restore();
  ctx.fillStyle = green;
  ctx.font = 'bold italic 96px Georgia,serif';
  ctx.fillText('sips', 90, 150);
  ctx.textAlign = 'right';
  ctx.font = 'bold 34px monospace';
  ctx.fillText('COCKTAIL CARD   /   NO. ' + cardNumber(drink), 982, 135);
  ctx.textAlign = 'center';
  ctx.font = 'bold 86px Georgia,serif';
  ctx.fillText(drink.name, 540, 1020, 900);
  ctx.font = '42px sans-serif';
  const labels = [translate(drink.base, language), translate(drink.flavor, language)];
  if (language === 'zh') labels.unshift(drink.zh);
  ctx.fillText(labels.join('   ·   '), 540, 1112, 890);
  box(106, 1170, 868, 2, green);
  ctx.font = 'bold 28px monospace';
  ctx.fillText('SIPS   ✦   THE COCKTAIL HANDBOOK', 540, 1250);
  return canvas.toDataURL('image/png');
}

export function Collectible({
  drink,
  unlocked,
  onUnlock,
  onAlbum,
}: {
  drink: Cocktail;
  unlocked: boolean;
  onUnlock: () => void;
  onAlbum: () => void;
}) {
  const { language, t } = useI18n();
  const popup = useRef<HTMLDialogElement>(null);
  const [show, setShow] = useState(false);
  const [fresh, setFresh] = useState(false);
  const [error, setError] = useState(false);
  const url = useMemo(() => (show ? printCard(drink, language) : ''), [drink, language, show]);
  const filename = 'sips-' + drink.id + '.png';
  const download = useRef<HTMLAnchorElement>(null);
  async function share() {
    try {
      const bytes = Uint8Array.from(atob(url.split(',')[1]), (ch) => ch.charCodeAt(0));
      const file = new File([bytes], filename, { type: 'image/png' });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: drink.name });
      } else download.current?.click();
    } catch (err) {
      if (!(err instanceof DOMException && err.name === 'AbortError')) setError(true);
    }
  }
  function display() {
    setFresh(!unlocked);
    if (!unlocked) onUnlock();
    setError(false);
    setShow(true);
    popup.current?.showModal();
  }
  return (
    <>
      <div className="collect-actions">
        <button onClick={display}>
          {unlocked ? <Share2 size={16} /> : <LockKeyholeOpen size={16} />}
          {t(unlocked ? '分享图片' : '解锁卡面')}
        </button>
        <button onClick={onAlbum}>
          <Album size={16} />
          {t('收藏图鉴')}
        </button>
      </div>
      <dialog
        className="card-popup"
        ref={popup}
        onClose={() => setShow(false)}
        aria-label={t('分享图片')}
        onClick={(e) => {
          if (e.target === popup.current) popup.current?.close();
        }}
      >
        <div>
          <button
            className="close-dialog icon-button"
            aria-label={t('关闭卡面')}
            onClick={() => popup.current?.close()}
          >
            <X />
          </button>
          <h3>{t(fresh ? '新卡已收入图鉴' : '我的酒卡')}</h3>
          {show && <img src={url} alt={drink.name} />}
          <div className="collect-actions">
            <button onClick={share}>
              <Share2 size={16} />
              {t('分享图片')}
            </button>
            <a ref={download} href={url} download={filename}>
              <Download size={16} />
              {t('保存图片')}
            </a>
          </div>
          {error && <p role="alert">{t('分享失败，请保存图片后分享。')}</p>}
        </div>
      </dialog>
    </>
  );
}
