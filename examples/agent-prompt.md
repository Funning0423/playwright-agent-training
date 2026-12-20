# 相册图片检索

请先给出 Playwright + TypeScript 测试方案，确认后再编写脚本。仅操作演示相册，不接入外部数据。

以“图片名称”为输入，精确查找同名记录。只有结果唯一时才选择并核对“已选中：图片名称”。零项或多项时停止并报告原因，不默认选择第一项。

- 海岸日落应成功选中。
- 星空应返回零项。
- 林间小径应返回两项。

## 录制片段

```ts
await page.goto('https://funning0423.github.io/playwright-agent-training/#photo-demo');
await page.getByRole('searchbox', { name: '图片名称' }).fill('海岸日落');
await page.getByRole('button', { name: '查询相册' }).click();
await page.getByRole('button', { name: '选择 海岸日落', exact: true }).click();
```
