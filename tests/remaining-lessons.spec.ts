import { test, expect } from '@playwright/test';
for (const [slug, json] of [
  ['example-cross-loops', 'example-cross-loops'],
  ['example-expression-to-diagram', 'example-expression-parallel'],
  ['example-worked-design', 'example-worked-design'],
]) {
  test(`${slug}を静的に読み、配布JSONを既存ツールで検算できる`, async ({ browser, page, request }, info) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: info.project.use.viewport });
    const p = await context.newPage();
    try {
      for (const entry of ['guide.html', 'examples.html']) {
        await p.goto('/' + entry);
        await p.getByRole('navigation', { name: '発展と式から線図の例題', exact: true }).locator(`a[href="./${slug}.html"]`).click();
        for (const name of ['問題', '計算過程', '答え', 'ツールで試す']) await expect(p.getByRole('heading', { name, exact: true })).toBeVisible();
        await expect(p.getByRole('img').first()).toBeVisible();
        expect(await p.locator('math mfrac').count()).toBeGreaterThan(2);
        await expect(p.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://yoinoranpu.github.io/block-diagram-tool/' + slug + '.html');
        await expect(p.locator(`a[href="./${json}.json"]`)).toHaveAttribute('download', '');
        await expect(p.getByRole('link', { name: 'この例題をツールで開く' })).toHaveAttribute('href', './');
        expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      }
    } finally { await context.close(); }
    const response = await request.get('/' + json + '.json');
    expect(response.ok()).toBe(true);
    const bytes = await response.body();
    await page.goto('/');
    await page.locator('input[type=file]').setInputFiles({ name: json + '.json', mimeType: 'application/json', buffer: bytes });
    await expect(page.locator('.error')).toHaveCount(0);
    await page.getByRole('button', { name: '全体の伝達関数を求める', exact: true }).click();
    await expect(page.locator('.result-status')).toBeVisible();
    await expect(page.locator('.error')).toHaveCount(0);
    if (slug === 'example-expression-to-diagram') {
      await page.getByRole('button', { name: '02 伝達関数から線図' }).click();
      await expect(page.getByLabel('伝達関数の分子', { exact: true })).toHaveValue('2');
      await expect(page.getByLabel('伝達関数の分母', { exact: true })).toHaveValue('s^2+4*s+3');
      await page.getByRole('button', { name: '等価な線図を生成する' }).click();
      await expect(page.locator('.verified')).toContainText('厳密一致');
    }
  });
}
