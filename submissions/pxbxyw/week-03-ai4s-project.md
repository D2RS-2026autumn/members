---
assignment: week-03-ai4s-project
github: "pxbxyw"
studentId: "2026303120534"
studentName: "庞贤波"
title: "AI4S 项目：欧洲长期定位试验土壤团聚体—碳组分分段结构方程再分析"
submittedAt: "2026-12-18T23:52:00+08:00"
repositoryName: "ai4s-soil-carbon-sem"
repositoryUrl: "https://github.com/pxbxyw/ai4s-soil-carbon-sem"
pagesUrl: "https://pxbxyw.github.io/ai4s-soil-carbon-sem/"
---

## 项目仓库

[pxbxyw/ai4s-soil-carbon-sem](https://github.com/pxbxyw/ai4s-soil-carbon-sem)

## 公开访问

[https://pxbxyw.github.io/ai4s-soil-carbon-sem/](https://pxbxyw.github.io/ai4s-soil-carbon-sem/)

## SKILL 与项目说明

**科研需求与文献来源。** 已发表研究多只用 ANOVA 比较管理措施对团聚体与碳组分的影响，很少检验「管理 → 团聚体稳定性 → 碳组分 → 总有机碳」这条机制链的内部结构。本项目基于 Panagea 等（2022，*SOIL* 8:621–644）公开的 Zenodo 数据集（10.5281/zenodo.7126484，CC BY 4.0，欧洲 7 个长期定位试验、91 个表土小区），用分段结构方程重新分析并发布可视化报告。

**自建 SKILL。** 在仓库 `skills/piecewise-sem-ecology/` 建立 `piecewise-sem-ecology`（v2.1）SKILL：规定何时用 / 何时不用、五个前置关卡 G0–G4（数据契约、因果图、恒等式检查、层次结构、竞争模型）、10 步工作流、标准 R 骨架、交付物清单与常见坑，并在 `references/` 附排错顺序与完整实测案例。

**调用 SKILL 的过程。** 按 G0–G2 做数据审计，发现并处理：MWD 是粒级质量分数的加权和（与 LM% 相关 r = 0.98）；粒级分数和为 100%；`gPOM_*` 与 `gC_*` 列重复；以及处理标签带尾随空格（如 `"Minimum "`）导致 `tillage` 编码静默失效——修正后 `tillage → MWD` 由 P = 0.475 变为 P < 0.001，这条已被写回 SKILL 的 G0 关卡。随后统一编码 `organic` / `tillage`（0/1/2）、以 7 个试验点为固定效应，拟合 4 个预先指定的竞争模型，用 d-分离与 Fisher's C 判定，并以按试验点分层的 bootstrap（2000 次）分解间接效应。

**核心结果。** 主模型 C：Fisher's C = 13.47（df = 8，P = 0.097，边缘通过），4 条 d-分离全部通过（SOC ~ MWD P = 0.053）。外源有机物料与减耕均提高 MWD（标准化 β = 0.277、0.300）；有机物料 → MAOM-C 0.203（P = 0.025），减耕 → MAOM-C 0.161（P = 0.080，边缘）；MAOM-C → SOC 0.851（SOC 方程 R² = 0.71）。间接效应 organic → MAOM-C → SOC = 0.238，95% 区间 [0.009, 0.499]，P = 0.043。三项稳健性检验（剔除 IT_1、随机截距、残茬还田计为有机输入）中核心路径方向不变。结论：管理措施能改善团聚体稳定性，但表土有机碳的差异几乎全部经 MAOM-C 通道承载，团聚体稳定性本身没有独立的增碳通路。
