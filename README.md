# Playwright Agent Training

一个用于部门培训的单页静态网页，主题是“从录制到 Skill：用 Playwright 和 Agent 实现业务流程自动化并封装复用”。

## 打开方式

1. 直接双击 [index.html](./index.html)
2. 或在当前目录启动本地静态服务器，例如：

```bash
python3 -m http.server 4173
```

然后访问 `http://localhost:4173/`

## 已实现

- 发布会式单页培训布局，适合现场讲解
- 7 段式主线：背景、准备、安装、录制、Agent 脚本化、Skill 封装、流程跑通
- 原始录制 / 优化写法 / 讲解重点三栏代码切换
- 代码复制按钮
- Agent Prompt 生成器与本地保存
- 审核清单与风险摘要
- 流程跑通状态面板
- 章节完成状态、本地存储、清空本地数据

## 视频替换

- 默认视频区域使用占位海报图
- 把你的录制视频放到：

```text
assets/playwright-recording-demo.mp4
```

页面中的视频区域就会直接播放这段 MP4

## 本地测试

```bash
npm test
```

---

## ⚖️ 许可、不可商用与免责声明 · License, Non-Commercial Use & Disclaimer

- **非商用许可 · Non-Commercial License**：本仓库中由作者（`Funning0423`）整理的培训网页、示例脚本与文档采用 [Non-Commercial License](./LICENSE)，**仅限个人学习、内部交流与非商业使用**。未经作者书面授权，禁止用于商业培训售卖、收费分发或商业课程直接搬运。
- **第三方声明 · Third-Party Notices**：教程中提及的 Playwright 及各类 AI Agent 工具名称、商标与官方文档均归各自权利人所有。
- **免责声明 · Disclaimer**：本培训材料按 **“现状（AS IS）”** 提供，仅供自动化流程学习与演示参考。使用者在真实业务系统中运行自动化脚本时，应自行遵守目标网站/系统的使用条款与合规要求，因不当使用引发的任何后果由使用者自行承担。
