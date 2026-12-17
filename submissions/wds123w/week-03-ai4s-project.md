---
assignment: week-03-ai4s-project
github: "wds123w"
studentId: "2026303120509"
studentName: "王东升"
title: "AI4S 项目：ai4s-microbiome-pipeline"
submittedAt: "2026-12-17T13:54:44.000Z"
repositoryName: "ai4s-microbiome-pipeline"
repositoryUrl: "https://github.com/wds123w/ai4s-microbiome-pipeline"
pagesUrl: "https://wds123w.github.io/ai4s-microbiome-pipeline/"
---

## 项目仓库

[wds123w/ai4s-microbiome-pipeline](https://github.com/wds123w/ai4s-microbiome-pipeline)

## 公开访问

[https://wds123w.github.io/ai4s-microbiome-pipeline/](https://wds123w.github.io/ai4s-microbiome-pipeline/)

## SKILL 与项目说明

【科研需求与文献来源】复现已发表研究 Caporaso et al. (2011) Genome Biology「Moving Pictures of the Human Microbiome」的核心结论：身体部位是否显著塑造人体菌群群落结构；立题同时参考《微生物宏蛋白质组——从样品处理、数据采集到数据分析》（色谱, 2024）综述。数据采用 QIIME 2 官方 moving pictures 数据集（从 microbiomeMarker 仓库获取原始 .qza），共 34 个样本 × 770 个 ASV，涵盖肠道、左掌、右掌、舌 4 个身体部位。
【自建 SKILL 工作流设计】在项目仓库创建 skills/microbiome-ai4s/SKILL.md，定义六步流程：① 数据准备（QZA/BIOM → TSV/CSV）→ ② 输入校验与方向确认 → ③ 质控与低丰度过滤 → ④ Alpha/Beta 多样性与统计检验（Kruskal-Wallis、PERMANOVA、ANOSIM、置换检验）→ ⑤ 差异丰度分析（多组筛选 + 两组比较 + BH 校正）→ ⑥ 可视化与网页报告导出。配套 8 个可复用脚本、统计方法参考文档、8 项质量检查门，并规定 TSV/JSON/PNG/PDF/HTML 输出格式。
【调用 SKILL 执行】依次运行 prepare_data.py（转换 34×770 原始矩阵）、run_pipeline.py（标准化、稀疏化、多样性分析，9,999 次置换）、pairwise_analysis.py（gut vs tongue 两组差异）、export_web_data.py（导出交互网页数据）；全部命令、参数与结果核对记录在 WORKFLOW_LOG.md。
【主要结论】PERMANOVA pseudo-F=7.43、R²=0.426、p=0.0001，ANOSIM R=0.685、p=0.0001，表明身体部位显著解释群落结构差异；Alpha 多样性 Shannon 指数组间差异显著（p=0.0108，ε²=0.273）；gut vs tongue 比较有 55/257 个 ASV 显著差异，肠道富集 Roseburia、Bacteroides，舌富集 Rothia、Veillonella，与原文结论一致。交付物含自建 SKILL 定义、分析代码与示例数据、调用日志、27 项统计结果与 6 个 Plotly 交互图表的网页报告，已发布至 GitHub Pages。
