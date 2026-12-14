import { expect, test } from '@playwright/test';

test('102 distinct sprites, independent unlocks, reload, filtered album and PNG download', async ({
  page,
}) => {
  await page.goto('/');
  const images = page.locator('.cocktail-card .drink-art');
  await expect(images).toHaveCount(102);
  expect(
    await images.evaluateAll(async (nodes) => {
      const sources = await Promise.all(
        nodes.map(async (node) => {
          const img = node as HTMLImageElement;
          await img.decode();
          if (img.naturalWidth !== 64 || img.naturalHeight !== 64) throw Error(img.alt);
          return img.src;
        }),
      );
      return new Set(sources).size;
    }),
  ).toBe(102);
  await page.locator('.header-cta').click();
  await expect(page.locator('.locked')).toHaveCount(102);
  await page.locator('.art-open').first().click();
  await page.getByRole('button', { name: '解锁卡面' }).click();
  const popup = page.locator('.card-popup');
  await expect(popup).toContainText('新卡已收入图鉴');
  expect(
    await popup.locator('img').evaluate(async (img) => {
      await img.decode();
      return [img.naturalWidth, img.naturalHeight];
    }),
  ).toEqual([1080, 1350]);
  const download = page.waitForEvent('download');
  await popup.getByRole('link', { name: '保存图片' }).click();
  expect((await download).suggestedFilename()).toBe('sips-negroni.png');
  await popup.getByRole('button', { name: '关闭卡面' }).click();
  await page.getByRole('button', { name: '收藏配方' }).click();
  await page.getByRole('button', { name: '已收藏' }).click();
  await page.reload();
  await page.locator('.header-cta').click();
  await expect(page.locator('.album-tools')).toContainText('1 / 102');
  await page.locator('.album-tools').getByRole('button', { name: '已解锁' }).click();
  await expect(page.locator('.cocktail-card h3')).toHaveText(['Negroni']);
  await page.locator('.art-open').click();
  await page.locator('.collect-actions').first().getByRole('button', { name: '分享图片' }).click();
  await expect(popup).toContainText('我的酒卡');
});

test('taste quiz supports back, retake, an exact match and opening the matching recipe', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: '今晚口味小测试' }).click();
  const quiz = page.locator('.quiz');
  const choose = (name: string) => quiz.getByRole('button', { name, exact: true }).click();
  await choose('奶油柔滑');
  await choose('上一题');
  for (const label of ['苦甜浓郁', '金酒', '3 分钟快调']) await choose(label);
  await expect(quiz.locator('h3')).toHaveText('Negroni');
  await choose('换一杯');
  await expect(quiz.locator('h3')).not.toHaveText('Negroni');
  await choose('再测一次');
  for (const label of ['清爽气泡', '朗姆酒', '5 分钟左右']) await choose(label);
  const drink = await quiz.locator('h3').innerText();
  await choose('查看配方');
  await expect(page.locator('.recipe-content h2')).toHaveText(drink);
  await expect(quiz).toHaveCount(0);
});

test('English quiz and sharing pass the PNG file to a supported share target', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('sips-language', 'en');
    Object.defineProperties(navigator, {
      canShare: { value: () => true },
      share: {
        value: async ({ files }: ShareData) => {
          document.body.dataset.shared = files?.map((f) => f.name + ' ' + f.type).join();
        },
      },
    });
  });
  await page.goto('/');
  await page.locator('.hero-actions .primary-button').click();
  const quiz = page.locator('.quiz');
  for (let i = 0; i < 3; i++) {
    await expect(quiz).not.toContainText(/[\u4e00-\u9fff]/);
    await quiz.locator('.quiz-choices button').first().click();
  }
  await quiz.getByRole('button', { name: 'View recipe' }).click();
  await page.getByRole('button', { name: 'Unlock card' }).click();
  const popup = page.locator('.card-popup');
  await expect(popup).not.toContainText(/[\u4e00-\u9fff]/);
  await popup.getByRole('button', { name: 'Share image' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-shared', /^sips-.*\.png image\/png$/);
});

test('sharing downloads a PNG when browser file sharing is unavailable', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'share', { value: undefined }));
  await page.goto('/');
  await page.locator('.art-open').first().click();
  await page.getByRole('button', { name: '解锁卡面' }).click();
  const download = page.waitForEvent('download');
  await page.locator('.card-popup').getByRole('button', { name: '分享图片' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('sips-negroni.png');
  expect(await file.failure()).toBeNull();
});
