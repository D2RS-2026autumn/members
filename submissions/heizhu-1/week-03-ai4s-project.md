---
assignment: week-03-ai4s-project
github: "heizhu-1"
studentId: "2026303120527"
studentName: "周伶"
title: "AI4S 项目：skill"
submittedAt: "2026-12-15T14:23:32.000Z"
repositoryName: "skill"
repositoryUrl: "https://github.com/heizhu-1/skill"
pagesUrl: "https://heizhu-1.github.io/skill/"
---

## 项目仓库

[heizhu-1/skill](https://github.com/heizhu-1/skill)

## 公开访问

[https://heizhu-1.github.io/skill/](https://heizhu-1.github.io/skill/)

## SKILL 与项目说明

1. 研究需求/复现来源：面向限根栽培条件下柑橘水肥梯度试验数据，解决缺失值、重复样本、异常值处理不统一，以及分组方差分析、多重比较、指标相关性和裂果率回归难以标准化复现的问题；同时适用于阳光1号橘柚水肥精准调控试验的后续分析。当前公开示例使用内置模拟数据（20 个观测、4 个水肥处理、5 个生物学重复），仅用于验证工作流和图表功能，不代表真实田间试验结论。

2. 自建 SKILL：位于仓库 skills/citrus-water-fertilizer-analysis/SKILL.md，配套 analyze_trial.py、输入模板、统计方法、六条硬规则、结论证据表和网页报告模板。五阶段流程为：输入与规则校验 → 数据清洗与留痕 → 统计分析与多重比较 → 论文级绘图 → 结果导出与证据约束结论。

3. 调用与结果：上传规范 CSV/TSV/XLSX 后一键运行。示例数据包含 20 条记录，未发现完全重复、ID 冲突或异常记录；裂果率、果皮厚度、可溶性固形物、果皮钙和单果重在处理间 ANOVA 均显著（P < 0.001）。裂果率在 W60F60 均值最高（33.32%），W100F100 最低（15.08%），Tukey HSD 显示四个处理两两差异均显著。裂果率与果皮厚度、果皮钙等指标呈强相关，线性回归模型 R² = 0.9812、调整 R² = 0.9790。流程自动输出统计表、600 dpi PNG/SVG/PDF 图、Markdown 报告和可复现代码。

4. 在线报告：https://heizhu-1.github.io/skill/analysis/

5. 仓库完整性补充：仓库已包含自建 SKILL 定义、分析脚本、示例数据、分析报告与 GitHub Pages 源码。
