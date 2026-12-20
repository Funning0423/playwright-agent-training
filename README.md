# Playwright Agent Training

[打开交互教程](https://funning0423.github.io/playwright-agent-training/) · [直接试用相册](https://funning0423.github.io/playwright-agent-training/#photo-demo)

如何让浏览器自动化准确选中一张照片，遇到重名又能停下来？这份中文教程用一个虚构相册，演示如何从 Playwright 录制片段提炼判断规则，生成给 Agent 的提示词，最后整理成可复用的 Skill。

## 先试三次查询

| 输入 | 预期结果 |
| --- | --- |
| 海岸日落 | 唯一命中，点击选择后显示“已选中：海岸日落” |
| 星空 | 找到 0 项，不提供选择按钮 |
| 林间小径 | 找到 2 项，停止选择 |

然后对比[录制示例](examples/recorded-workflow.ts)和[增加断言后的示例](examples/optimized-workflow.ts)。页面提供[提示词示例](examples/agent-prompt.md)和手动检查清单，不会代你调用 Agent 或执行脚本。若对你有帮助，欢迎在 [GitHub](https://github.com/Funning0423/playwright-agent-training) 点 Star，或通过 Issues 提交不含隐私的复现步骤。

## 本地运行

用浏览器打开 `index.html`，或在仓库目录运行 `python3 -m http.server 4173 --bind 127.0.0.1`，访问 `http://127.0.0.1:4173/#photo-demo`。网页无需安装依赖。已安装 Node.js 时可运行 `npm test` 检查提示词和清单逻辑。

录制时，在已安装 Playwright 的项目中运行 `npx playwright codegen http://127.0.0.1:4173/#photo-demo`。如需回放，将增强示例复制到 Playwright Test 项目下的 `tests/album.spec.ts`，运行 `npx playwright test tests/album.spec.ts`。示例默认访问公开教程，离线使用请先将 `page.goto` 地址改为本地地址。

## 数据说明

练习只使用虚构数据。提示词草稿不写入本地存储，刷新页面会重置。检查清单和测试状态可在浏览器中保留，页脚可清除这些状态和旧版草稿。不要在录制内容或提示词中放入凭据、个人信息或内部链接。

---

## ⚖️ 许可、不可商用与免责声明 · License, Non-Commercial Use & Disclaimer

- **非商用许可 · Non-Commercial License**：本仓库中由作者（`Funning0423`）整理的培训网页、示例脚本与文档采用 [Non-Commercial License](./LICENSE)，**仅限个人学习、内部交流与非商业使用**。未经作者书面授权，禁止用于商业培训售卖、收费分发或商业课程直接搬运。
- **第三方声明 · Third-Party Notices**：教程中提及的 Playwright 及各类 AI Agent 工具名称、商标与官方文档均归各自权利人所有。
- **免责声明 · Disclaimer**：本培训材料按 **“现状（AS IS）”** 提供，仅供自动化流程学习与演示参考。使用者在真实业务系统中运行自动化脚本时，应自行遵守目标网站/系统的使用条款与合规要求，因不当使用引发的任何后果由使用者自行承担。
