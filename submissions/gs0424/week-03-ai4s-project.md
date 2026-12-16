---
assignment: week-03-ai4s-project
github: "gs0424"
studentId: "2026303120563"
studentName: "耿爽"
title: "AI4S 项目：enso-warming-audit"
submittedAt: "2026-12-16T16:35:36.000Z"
repositoryName: "enso-warming-audit"
repositoryUrl: "https://github.com/gs0424/enso-warming-audit"
pagesUrl: "https://gs0424.github.io/enso-warming-audit/"
---

## 项目仓库

[gs0424/enso-warming-audit](https://github.com/gs0424/enso-warming-audit)

## 公开访问

[https://gs0424.github.io/enso-warming-audit/](https://gs0424.github.io/enso-warming-audit/)

## SKILL 与项目说明

本项目面向气候观测中的真实问题：厄尔尼诺—南方涛动（ENSO）会在数月尺度影响全球平均温度，但能否解释长期升温？方法复现 Foster 与 Rahmstorf（2011）的 ENSO 调整思路，使用 NASA GISTEMP v4 与 NOAA ONI 在 1980–2025 年的 552 个月观测。仓库自建 enso-warming-audit SKILL，规定原始数据规范、中心月映射、0–12 月滞后扫描、季节项与线性趋势基线、滞后 ONI 模型、Newey–West HAC 区间、9 项质量门、交叉验证和输出格式；随后按 SKILL 调用确定性脚本完成抓取、分析、测试与网页数据生成。结果显示：滞后 3 个月的 ONI 每升高 1 °C 对应 +0.0884 °C 温度异常，R² 从 0.7789 升至 0.8315；ENSO 校正后的升温趋势为 +0.2101 °C/十年（95% CI 0.1871–0.2331），并在全部 14 个敏感性模型中保持为正。网页可交互切换时段与滞后，查看曲线、贡献柱、稳健性检验，并下载数据与复现工作流。
