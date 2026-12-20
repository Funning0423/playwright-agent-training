import { test, expect } from '@playwright/test';

test('相册图片检索', async ({ page }) => {
  const name = '海岸日落';
  await page.goto('https://funning0423.github.io/playwright-agent-training/#photo-demo');
  await page.getByRole('searchbox', { name: '图片名称' }).fill(name);
  await page.getByRole('button', { name: '查询相册' }).click();
  const status = page.locator('#photo-status');
  await expect(status).toHaveText('找到 1 项');
  await page.getByRole('button', { name: '选择 ' + name, exact: true }).click();
  await expect(status).toHaveText('已选中：' + name);
});
