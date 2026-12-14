---
assignment: week-03-ai4s-project
github: "FseanF123"
studentId: "2026303120540"
studentName: "方申"
title: "AI4S 项目：ai4s-workflow"
submittedAt: "2026-12-14T15:22:37.000Z"
repositoryName: "ai4s-workflow"
repositoryUrl: "https://github.com/FseanF123/ai4s-workflow"
pagesUrl: "https://FseanF123.github.io/ai4s-workflow/"
---

## 项目仓库

[FseanF123/ai4s-workflow](https://github.com/FseanF123/ai4s-workflow)

## 公开访问

[https://FseanF123.github.io/ai4s-workflow/](https://FseanF123.github.io/ai4s-workflow/)

## SKILL 与项目说明

SKILL 与项目说明
研究需求与复现来源：复现杨江波等《三峡重庆库区施氮水平对塔罗科血橙树体养分、产量品质及土壤理化性质的影响》（中国农业科学, 2019, 52(5): 893–908）的 8 张数据表与 12 个二次响应方程，并核对原文推荐施氮区间 0.63–0.86 kg/株 是否自洽。

自建 SKILL：skills/citrus-n-trial-repro/SKILL.md 定义七步工作流——元数据与边界→表转录→单位口径核对（硬关卡：尿素×0.46=纯N，图9/10 横轴为 0–1.38 kg 纯N/株）→二次方程顶点与推荐区间合成→原文结论与相关系数星号一致性核对→原生 SVG 可视化与 GitHub Pages 发布→施肥建议换算;并规定 Q1–Q5 质检关卡与 6 条常见陷阱。

调用与结果：按 SKILL.md 实际执行 data/tables_parsed.json → data/paper.json → analysis/run_analysis.py → analysis/results.json + docs/data.js，报告发布到 GitHub Pages。12 个方程中 9 个原文报告最适值全部与复算顶点一致（|Δ|≤0.011）;推荐区间由 7 个果实相关方程顶点 min–max 复现为 0.6336–0.8623 kg 纯N/株;5 条原文百分比结论与 8 个相关系数星号复算一致;株产方程在 N2 处预测偏低 8.2%，提示最适值属趋势外推;换算为尿素 1.37–1.87 kg/株（3 月、7 月各 50%），相对 N5 减少尿素 37.8%–54.4%。同时记录了未能复算项（无原始重复数据不重跑方差分析、图件未数字化）。全过程见 process/run-log.md。
