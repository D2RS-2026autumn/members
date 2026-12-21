---
assignment: week-03-ai4s-project
github: "ZOUXINYA"
studentId: "2026303120515"
studentName: "邹鑫雅"
title: "AI4S 项目：ai4s-saline-carbon"
submittedAt: "2026-12-15T14:51:48.000Z"
repositoryName: "ai4s-saline-carbon"
repositoryUrl: "https://github.com/ZOUXINYA/ai4s-saline-carbon"
pagesUrl: "https://zouxinya.github.io/ai4s-saline-carbon/"
---

## 项目仓库

[ZOUXINYA/ai4s-saline-carbon](https://github.com/ZOUXINYA/ai4s-saline-carbon)

## 公开访问

[https://zouxinya.github.io/ai4s-saline-carbon/](https://zouxinya.github.io/ai4s-saline-carbon/)

## SKILL 与项目说明

本项目围绕盐碱化农田固碳机制的真实科研需求，复现 Yang 等（2027）发表于 Soil & Tillage Research 的论文“Calcium and magnesium favor mineral-associated organic matter accrual in calcareous saline arable soils”（DOI: 10.1016/j.still.2026.107589），重点检验公开数据能否重现 Ca²⁺/Mg²⁺、Na⁺与矿物结合态有机质（MAOM）之间的证据链。
论文数据可用性声明为“Data will be made available on request”。本项目使用正文 Table 1 的 27 个样本盐分与离子均值、官方补充材料 Table S1 的 9 项土壤性质、Table S2 的共线性结果、Table S3 的 19×19 R² 矩阵和正文报告的关键统计量，并严格区分“公开均值重算”“已发表统计量重绘”和“因原始数据未公开而无法重估”三类结果。
自建 SKILL 位于 skills/saline-maom-repro/SKILL.md，命名为 saline-maom-repro。该 SKILL 明确了输入数据规范、单位换算、27 个样本合并规则、派生变量公式、Pearson 相关与 BH-FDR 校正、六离子 VIF 重算、七指标标准化 PCA、Table S3 R² 矩阵重建、VPA 转录、图表规范、质量门槛、证据标签及输出清单，并禁止把均值当作原始重复观测或把相关关系表述为因果。
项目实际调用该 SKILL，通过 scripts/run-analysis.ps1 驱动浏览器端无第三方依赖的分析引擎，完成数据清洗、描述统计、关联分析、共线性审计、PCA、证据排序、机制整理和 5 张 SVG 图表生成，共输出 18 个规范文件，全部 7 项数据质量门槛通过。
主要结果包括：27 组 Pearson 检验中，原始 p<0.05 为 8 组，BH-FDR q<0.05 为 6 组；与原文明确方向的 14 组关系方向全部一致。PCA 的 PC1 和 PC2 分别解释 66.91% 与 14.77%，累计 81.68%。均值重算 VIF 与原文高度一致：Ca²⁺+Mg²⁺ 为 12.54（原文 12.09），SO₄²⁻ 为 11.08（原文 11.00），均识别为高共线性；Na⁺、K⁺和 Cl⁻保持较低 VIF。补充 Table S3 中与 MAOM 关联最强的变量依次为 SOM、CEC、粉粒+黏粒、TN 和 SUVA₂₈₀。项目同时重绘了环境因子 43.0%、DOM 特征 23.9%、微生物性状 23.1%、盐离子 10.0% 的 VPA 结果，并整理 DOM 质量、微生物 CUE 与阳离子桥接三条潜在机制路径。
项目也明确说明局限：公开表为样本均值，缺少 POM、MAOM、DOM 光谱、外酶、微生物生物量和 CUE/kOM 的逐样本原始数据，因此不能独立重估 PLS-PM、随机森林、VPA 或微生物代谢模型。最终报告网站提供交互式盐分画像、相关热图、VIF 对照、MAOM 排序筛选、机制路径、5 张矢量图和数据下载，完整保留 SKILL、分析代码、数据、调用记录和验证记录，实现可追溯、可重跑的 AI4S 工作流。
