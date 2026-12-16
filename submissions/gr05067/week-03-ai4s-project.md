---
assignment: week-03-ai4s-project
github: "gr05067"
studentId: "2026303120573"
studentName: "高蓉"
title: "AI4S 项目：oilseed-rape-field-analysis"
submittedAt: "2026-12-16T09:56:39.000Z"
repositoryName: "oilseed-rape-field-analysis"
repositoryUrl: "https://github.com/gr05067/oilseed-rape-field-analysis"
pagesUrl: "https://gr05067.github.io/oilseed-rape-field-analysis/"
---

## 项目仓库

[gr05067/oilseed-rape-field-analysis](https://github.com/gr05067/oilseed-rape-field-analysis)

## 公开访问

[https://gr05067.github.io/oilseed-rape-field-analysis/](https://gr05067.github.io/oilseed-rape-field-analysis/)

## SKILL 与项目说明

本项目面向作物栽培与土壤改良的真实科研需求，研究问题是：膨润土作为土壤改良剂，其施用方式（对照 CK、每年连续添加 AC、一次性添加 OT）如何影响油菜籽粒干重产量？数据来自本人课题 2023 年单点随机完全区组田间试验，每处理 9 个小区、共 27 个小区观测，含三个区组。

自建 SKILL 名为 oilseed-rape-field-analysis，位于仓库 skill/oilseed-rape-field-analysis/SKILL.md（并以 install-skill.ps1 提供安装脚本）。该 SKILL 把油菜田间试验的完整分析流程固化为可复用规范：①先锁定试验设计、处理结构、区组/重复定义、实验单元、时期与单位，缺失事实显式声明而不臆断；②以小区为实验单元，样方/单株不得当作独立重复，原始数据保持只读；③数据校验（键、重复、缺失、单位、处理×区组平衡）；④派生与探索（密度、产量、养分积累等，仅对有对照与施肥量的情况计算肥料利用率）；⑤按响应拟合含区组的模型（计数用 GLMM、连续用混合/固定效应模型），做残差诊断、估计边际均值与多重比较校正；⑥生成含原始分布与不确定度的出版级图表；⑦逐条把结论分为可检出/未检出/探索性/因设计不可估计，并写明证据边界。SKILL 附 references（数据字典、方法工作流、官方来源）与可重跑脚本。

调用过程：在本次作业中严格按该 SKILL 执行。本机未安装 R（SKILL 的参考实现为 R/lme4/emmeans），故在 scripts/analyze_bentonite.py 中用 Python(statsmodels/scipy) 等价复现同一套统计流程：先把截图数据逐格转录为不可变原始文件 data/bentonite_yield_2023_raw.csv，并标准化为 data/bentonite_yield_2023_plot_level.csv；由“每 3 行对应一个区组均值”判定区组结构，显式声明单位口径含糊（亩/kg，未换算 kg/ha）、肥料利用率因无缺素对照不可估计；运行校验（无重复键、无缺失、处理×区组平衡）、描述统计、平衡随机完全区组模型（固定区组效应为主、随机截距混合模型作敏感性）、Tukey HSD 多重比较与残差诊断。全部产出保存在 results/（cleaned、qc、tables、figures、diagnostics、report），运行过程记录在 process/run-log.md，并含输入文件 SHA-256 保证可复现。

主要结论：处理效应极显著（F(2,22)=175.30，P≈3.0e-14），区组效应不显著（P=0.856），残差近似正态（Shapiro p=0.575）、方差齐性未被拒绝（Levene p=0.145）。一次性添加 OT 产量最高（862.4），每年连续添加 AC 次之（491.7），对照 CK 最低（397.2，均为原记录单位）。Tukey 校正后三项成对比较均显著：OT−CK=+465.18（95% CI 371.88～558.48，P≈1e-10）、OT−AC=+370.67（277.37～463.97，P≈3.7e-09）、AC−CK=+94.51（1.21～187.81，P=0.0467）。结论限于本单点单年试验，不构成区域施肥/改良剂推荐；单位口径待确认后再换算，不显著不等于等效。报告以无后端静态网页（原生 SVG 图表、自包含数据）发布到 GitHub Pages，教师与同学可在线交互查看各处理分布、估计边际均值与置信区间、方差分析与成对比较结果。
