---
assignment: week-03-ai4s-project
github: "283030058"
studentId: "2026303120543"
studentName: "杨云飞"
title: "AI4S 项目：ai4s-workflow"
submittedAt: "2026-12-17T15:32:05.000Z"
repositoryName: "ai4s-workflow"
repositoryUrl: "https://github.com/283030058/ai4s-workflow"
pagesUrl: "https://283030058.github.io/ai4s-workflow/"
---

## 项目仓库

[283030058/ai4s-workflow](https://github.com/283030058/ai4s-workflow)

## 公开访问

[https://283030058.github.io/ai4s-workflow/](https://283030058.github.io/ai4s-workflow/)

## SKILL 与项目说明

针对矿尾泥有机质贫乏、纤维素降解缓慢制约植被恢复的问题，本项目将“纤维素降解菌群强化矿尾泥有机物料转化及植被恢复”研究流程沉淀为可复用的自定义 SKILL（skills/cellulose-tailings-ai4s/SKILL.md），明确了两类试验的数据规范、S0–S8 分析流程（验收、质控、统计检验、动力学拟合、相关分析、制图与交互报告）、QC-01~07 质控规则及 G1–G6 质量门。调用 run_pipeline.py 驱动 AI 执行：以固定种子生成模拟示例数据（非实测，已显著标注），质控检出并处理 1 个缺失值与 1 个离群值；完成 Welch t（Holm 校正）、ANOVA+Tukey HSD、一级动力学拟合与相关分析，产出 8 张 300 dpi 静态图及零依赖交互网页，质量门全部通过。主要结论：菌群处理 42 d 纤维素降解率 51.1% vs 对照 23.9%（p<0.001），半衰期由 107.2 d 缩短至 41.0 d；CMCase 与还原糖 14 d 同步达峰，较对照高 72.7% 与 82.9%；GI 约 22.1 d 越过 80% 腐熟阈值，42 d 达 95.5%（CK 61.9%）；盆栽地上部干重 1.45、0.70、0.21 g/盆，菌群强化组为对照的 7.02 倍（p<0.001）。
