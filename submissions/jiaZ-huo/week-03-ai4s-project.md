---
assignment: week-03-ai4s-project
github: "jiaZ-huo"
studentId: "2026303120501"
studentName: "卓佳"
title: "AI4S 项目：AI4S"
submittedAt: "2026-12-15T08:16:45.000Z"
repositoryName: "AI4S"
repositoryUrl: "https://github.com/jiaZ-huo/AI4S"
pagesUrl: "https://jiaz-huo.github.io/AI4S/"
---

## 项目仓库

[jiaZ-huo/AI4S](https://github.com/jiaZ-huo/AI4S)

## 公开访问

[https://jiaz-huo.github.io/AI4S/](https://jiaz-huo.github.io/AI4S/)

## SKILL 与项目说明

1. 复现文献来源
复现对象为 Hu 等（2023）发表于 BMC Plant Biology 的研究：Selenium uptake, translocation, subcellular distribution and speciation in winter wheat in response to phosphorus application combined with three types of selenium fertilizer（DOI：10.1186/s12870-023-04227-6，CC BY 4.0）。该研究以冬小麦 Bainong 207 为材料，采用温室水培 21 d 试验，设置 3 种硒形态（亚硒酸盐、硒酸盐、SeMet，2 μmol L⁻¹）× 3 个供磷水平（0.01、0.1、1 mmol L⁻¹），每处理 3 次重复。复现数据来自原文 Table 1–5、补充表 S1–S8 及 Figure 1–3。原文未公开逐重复原始数据，Table 1/2 未报告单位，且无 0-Se 对照。
2. 自建 skill 的工作流设计
自建 skill 名为“磷硒智析”（pse-crop-screening），以权威文献、测定标准和软件文档为依据，形成“文献核验—数据质控—定量分析—图表生成—结果解读—审计输出”的标准化流程。核心模块包括：
- literature_check.py：通过 Crossref、OpenAlex、PubMed 进行文献检索与多源核验；
- pse_pipeline.py：完成输入校验、磷/硒吸收量计算、相对磷获取能力、PUtE、P×Se 交互、基因型特异检验、绘图和报告生成；
- references/：规定数据规范、术语公式、质量门控和输出格式。
工作流强调原始数据只读、缺失值不随意填补、结论必须给出单位与样本量，并明确区分“未检出显著差异”和“不存在效应”。
3. 调用 skill 完成分析与可视化的过程
首先调用文献核验模块确认 Hu 等（2023）的 DOI、题名、作者和撤稿状态。随后提取原文 Table 1–5 的 252 个均值±SD 单元、补充表 S1–S8 的 114 个 ANOVA 效应，并对 Figure 1–3 的 90 个柱形进行数字化提取。
基于平衡 3×3 设计，利用已发表均值±SD 重建 Se、P 和 Se×P 的 F 值，并与原文补充表逐项对照；同时计算响应倍数、重建 LSD，并将原文 12 条主要结论转化为判据逐条核验。最后生成 8 组 300 dpi PNG/PDF 图件，整理为带交互表格、图表画廊和下载入口的网页报告。由于原文无逐重复数据、无 0-Se 对照且仅有一个品种，未直接运行 PSCI 种质排名，符合 skill 的输入契约与结论边界。
4. 主要结论
- 69/84 个已发表效应可由均值±SD 重建；显著性与原文一致 67/69，达 97.1%；log10(F+1) 的 Spearman 相关为 0.948；12 条原文结论 12/12 复现。15 个 Table 2 单元因 ND 无法重建，2 个边界效应受表格舍入影响不一致。
- 增磷均提高地上部和根部磷浓度；但磷—硒关系取决于硒形态。
- 亚硒酸盐下，P1 相对 P0.01 使地上部/根部 Se 浓度降至 0.103×/0.131×；但 P0.1 改善生长，地上部干重由 0.39 g 升至 0.88 g，总根长由 782 mm 升至 993 mm。
- 硒酸盐下，增磷使地上部/根部 Se 浓度升至 1.80×/1.36×，Se 迁移系数升至 1.30×。
- SeMet 下，Se 浓度下降，但地上部 Se 累积量升至 1.425×，根部 SeCys2 升至 5.53×。
- 因此，磷—硒互作不能概括为单一拮抗关系；后续种质评价应分别记录硒形态、供磷水平、生物量、磷吸收和硒累积，并补充原始重复数据及 0-Se 对照。
