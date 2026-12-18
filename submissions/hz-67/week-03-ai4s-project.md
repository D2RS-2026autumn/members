---
assignment: week-03-ai4s-project
github: "hz-67"
studentId: "2026303120518"
studentName: "霍子涵"
title: "AI4S 项目：amplicon-analysis-skill"
submittedAt: "2026-12-18T07:43:49.000Z"
repositoryName: "amplicon-analysis-skill"
repositoryUrl: "https://github.com/hz-67/amplicon-analysis-skill"
pagesUrl: "https://hz-67.github.io/amplicon-analysis-skill/"
---

## 项目仓库

[hz-67/amplicon-analysis-skill](https://github.com/hz-67/amplicon-analysis-skill)

## 公开访问

[https://hz-67.github.io/amplicon-analysis-skill/](https://hz-67.github.io/amplicon-analysis-skill/)

## SKILL 与项目说明

本 SKILL（amplicon-analysis）面向 16S/ITS 短读长扩增子测序数据，基于 QIIME 2 与 DADA2 构建标准化、可追溯的 Codex 分析技能，输入 FASTQ 与 metadata，输出 QZA、QZV 及证据化报告，并明确排除 MetaPhlAn 等 shotgun 工具。工作流按八阶段分析契约设计：确认实验设计与元数据、按真实布局导入与质控、依据质量图设定 DADA2 去噪参数、匹配引物与基因区的物种分类、合理选择抽样深度并保留未抽平表、探索性可视化、PERMANOVA 联合 PERMDISP 与 ANCOM-BC2 等组成感知模型进行统计推断、生成证据化报告。交付物包括 qc/、tables/、figures/ 与 report.md，相互对应。调用 $amplicon-analysis 后，技能依次完成质控摘要、ASV 表与代表序列提取、分类注释、多样性计算及组成柱状图、α 多样性曲线、PCoA 排序等可视化，再执行统计检验并输出模型诊断。报告按“描述—关联—界线”分层：探索性图表仅用于发现模式与检查假设，不能单独支持显著差异或机制推断；“差异”结论须明确指标、对比、模型校正与效应量；明确拒绝绝对丰度、活菌、功能活性、因果及超分辨率物种身份推断。每条结论均绑定命令、版本、参数理由、效应量与适用边界，形成可追溯证据链。
