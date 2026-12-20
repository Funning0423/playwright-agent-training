import { test } from '@playwright/test';

test('相册图片检索', async ({ page }) => {
  await page.goto('https://funning0423.github.io/playwright-agent-training/#photo-demo');
  await page.getByRole('searchbox', { name: '图片名称' }).fill('海岸日落');
  await page.getByRole('button', { name: '查询相册' }).click();
  await page.getByRole('button', { name: '选择 海岸日落', exact: true }).click();
});
