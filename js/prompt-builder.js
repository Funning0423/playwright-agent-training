import { copyText } from "./clipboard.js";
import { buildPrompt, validatePromptFields } from "./prompt-core.js";

const defaultDraft = {
  workflowName: "相册图片检索",
  goal: "根据图片名称查找并选择唯一匹配的照片",
  inputs: ["图片名称"],
  output: "选中结果或停止原因",
  runMode: "仅在演示相册运行",
  manualPolicy: "出现异常时停止并报告",
  rules: "仅匹配一项时选择，零项或重名时停止",
  successCriteria: "显示“已选中：”和目标图片名称",
  recordedCode: `await page.goto('https://funning0423.github.io/playwright-agent-training/#photo-demo');
await page.getByRole('searchbox', { name: '图片名称' }).fill('海岸日落');
await page.getByRole('button', { name: '查询相册' }).click();
await page.getByRole('button', { name: '选择 海岸日落', exact: true }).click();`,
  extraLimits: "只使用虚构样本，不得默认选择第一条"
};

export function initPromptBuilder() {
  const form = document.getElementById("prompt-form");
  const preview = document.getElementById("generated-prompt");
  const feedback = document.getElementById("prompt-feedback");
  const copyButton = document.getElementById("copy-generated-prompt");
  const floatingCopy = document.getElementById("floating-copy-prompt");
  const addTagButton = document.getElementById("add-input-tag");
  const tagEntry = document.getElementById("input-tag-entry");
  const tagList = document.getElementById("input-tags");

  const draft = JSON.parse(JSON.stringify(defaultDraft));

  const renderTags = () => {
    tagList.innerHTML = "";
    draft.inputs.forEach((value, index) => {
      const chip = document.createElement("div");
      chip.className = "tag-chip";
      chip.innerHTML = `<span></span><button type="button" aria-label="删除参数">×</button>`;
      chip.querySelector("span").textContent = value;
      chip.querySelector("button").addEventListener("click", () => {
        draft.inputs.splice(index, 1);
        persist();
      });
      tagList.append(chip);
    });
  };

  const syncForm = () => {
    for (const [key, value] of Object.entries(draft)) {
      const field = form.elements.namedItem(key);
      if (!field || Array.isArray(value)) {
        continue;
      }
      field.value = value;
    }
    renderTags();
    preview.textContent = buildPrompt(draft);
  };

  const persist = () => {
    renderTags();
    preview.textContent = buildPrompt(draft);
  };

  form.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) || !target.name) {
      return;
    }
    draft[target.name] = target.value;
    preview.textContent = buildPrompt(draft);
  });

  const addTag = () => {
    const value = tagEntry.value.trim();
    if (!value) {
      return;
    }
    draft.inputs.push(value);
    tagEntry.value = "";
    persist();
  };

  addTagButton.addEventListener("click", addTag);
  tagEntry.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addTag();
    }
  });

  document.getElementById("generate-prompt").addEventListener("click", () => {
    const errors = validatePromptFields(draft);
    if (errors.length > 0) {
      feedback.textContent = `请先补全必填项：${errors.join("、")}`;
      return;
    }
    feedback.textContent = "Prompt 已更新，可以直接复制给 Agent。";
    preview.textContent = buildPrompt(draft);
  });

  document.getElementById("reset-prompt").addEventListener("click", () => {
    Object.assign(draft, structuredClone(defaultDraft));
    persist();
    syncForm();
    feedback.textContent = "已恢复默认示例。";
  });

  const copyPrompt = async () => {
    const errors = validatePromptFields(draft);
      if (errors.length) {
        feedback.textContent = "请先补全必填项：" + errors.join("、");
        feedback.scrollIntoView({ block: "center" });
        return;
      }
      const copied = await copyText(buildPrompt(draft));
    copyButton.textContent = copied ? "已复制" : "手动复制";
    floatingCopy.textContent = copied ? "Prompt 已复制" : "请手动复制 Prompt";
    setTimeout(() => {
      copyButton.textContent = "复制 Prompt";
      floatingCopy.textContent = "复制当前 Prompt";
    }, 1400);
  };

  copyButton.addEventListener("click", copyPrompt);
  floatingCopy.addEventListener("click", copyPrompt);

  syncForm();
}
