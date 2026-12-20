const CRITICAL_REVIEW_ITEMS = {
  useSampleData: "只使用虚构样本，不输入个人信息或凭据",
  noFirstResultAssumption: "禁止默认选择第一条搜索结果",
  handleDuplicateNames: "必须处理重名情况，无法唯一匹配时停止",
  verifySuccessSignal: "必须核对最终选中的图片名称"
};

export function getReviewSummary(checks) {
  const missingCriticalItems = Object.entries(CRITICAL_REVIEW_ITEMS)
    .filter(([key]) => !checks[key])
    .map(([, label]) => label);

  return {
    canProceed: missingCriticalItems.length === 0,
    missingCriticalItems,
    riskText:
      missingCriticalItems.length === 0
        ? "关键审核项已完成，可以进入实施阶段。"
        : `当前仍有高风险遗漏：${missingCriticalItems.join("；")}。`
  };
}

export function getTrainingProgress(progressMap) {
  const values = Object.values(progressMap);
  const total = values.length;
  const completed = values.filter(Boolean).length;

  return {
    total,
    completed,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100)
  };
}
