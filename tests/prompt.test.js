import test from "node:test";
import assert from "node:assert/strict";

import { buildPrompt, validatePromptFields } from "../js/prompt-core.js";

const validDraft = {
  workflowName: "相册图片检索",
  goal: "根据图片名称查找并选择唯一匹配的照片",
  inputs: ["图片名称"],
  output: "选中结果或停止原因",
  runMode: "仅在演示相册运行",
  manualPolicy: "出现异常时停止并报告",
  rules: "仅匹配一项时选择，零项或重名时停止",
  successCriteria: "显示“已选中：”和目标图片名称",
  recordedCode: "await page.goto('https://funning0423.github.io/playwright-agent-training/#photo-demo');",
  extraLimits: "只使用虚构样本，不得默认选择第一条"
};

test("validatePromptFields returns required field errors", () => {
  const errors = validatePromptFields({ ...validDraft, workflowName: "", recordedCode: "" });

  assert.deepEqual(errors, ["工作流名称", "录制代码"]);
});

test("buildPrompt preserves recorded code and includes non-negotiable rules", () => {
  const markdown = buildPrompt(validDraft);

  assert.match(markdown, /# 工作流名称/);
  assert.match(markdown, /```ts\nawait page\.goto/);
  assert.match(markdown, /不得绕过授权或输入真实凭据/);
  assert.match(markdown, /先输出设计方案，不要直接开始编码/);
});
