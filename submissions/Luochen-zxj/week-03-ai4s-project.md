---
assignment: week-03-ai4s-project
github: "Luochen-zxj"
studentId: "2026303120506"
studentName: "张秀璟"
title: "AI4S 项目：ai4s-mwf-selection"
submittedAt: "2026-12-19T06:07:31.000Z"
repositoryName: "ai4s-mwf-selection"
repositoryUrl: "https://github.com/Luochen-zxj/ai4s-mwf-selection"
pagesUrl: "https://luochen-zxj.github.io/ai4s-mwf-selection/"
---

## 项目仓库

[Luochen-zxj/ai4s-mwf-selection](https://github.com/Luochen-zxj/ai4s-mwf-selection)

## 公开访问

[https://luochen-zxj.github.io/ai4s-mwf-selection/](https://luochen-zxj.github.io/ai4s-mwf-selection/)

## SKILL 与项目说明

研究需求与复现来源：复现 Arias-Sánchez 等（2024，Nature Communications 15:7836，DOI 10.1038/s41467-024-52190-z）关于“人工选择提升细菌群落降解工业污染物”的核心定量结果。实验以 11 株金属加工液（MWF）分离菌组成 4 物种群落，进行 19 轮选择 / 随机传代，以第 4 天 COD 降解率评价。数据取 Zenodo 10.5281/zenodo.12784769（4 个 Excel，CC BY 4.0），作者代码 Zenodo 10.5281/zenodo.12785807（仅实验自动化脚本、无作图脚本）。

自建 SKILL：仓库 skills/sci-repro-viz/（SKILL.md + scripts/sci_repro.py + references，v1.1.0）。工作流规定原始数据只读并记录 SHA-256，每个统计量带 n、均值 ± SD、bootstrap 95% CI 与精确公式；定义了通用两组对比 groups（Welch / Student t、Mann-Whitney 渐近与精确 p、KS、优超概率、Hedges g）、趋势 trend（OLS、Spearman、Pearson、Theil-Sen 及 bootstrap 斜率 CI）、发表值对照 compare（按百分 / 计数 / p 值分别设 close / partial / discordant 容差带），以及生成单页可发布报告的 site 命令与质量检查规则（不改原始值、不改发表值凑近、偏差必须公开可追溯）。

调用与结果：scripts/prepare_data.py → run_stats.py → make_figures.py → build_site.py 全部调用该 CLI，共 29 组 groups、2 组 trend、3 组 compare，bootstrap 种子 20261219。主要结果：第 18 轮选择 Top-5 菌群降解率 73.42 ± 7.38 %，第 0 轮 61.74 ± 5.44 %，均值差 +11.68 个百分点（95% CI 3.92–18.20，Welch p = 0.024，MWU p = 0.036，Hedges g = 1.63）；随机对照 65.57 ± 5.09 %（+3.83，p = 0.28）；每轮灭绝事件 1.16 vs 2.95（KS p = 0.009）；去 Ac 搭便车者 +17.16 pp（p = 0.0012）；最佳群落 75.14 % vs 前人 44.44 %（MWU p = 0.0077）。与原文 33 个发表值逐项比对为 24 close / 5 partial / 4 discordant，偏差全部记录：归档 v1 数据本身与原文数字存在版本差（如第 18 轮随机对照原文 63.47 %、复算 65.57 %；污染总数作者表 59 / 40、复算 58 / 42），原文 Wilcoxon 口径无法由 5 对 5 复现，故改报渐近 MWU、Welch 与 KS。报告站点含 7 张图、10 条偏差记录、12 条 provenance 与 18 项数据下载。
