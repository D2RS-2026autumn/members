---
assignment: week-03-ai4s-project
github: "GPT-design-123"
studentId: "2026303120567"
studentName: "郭鹏涛"
title: "AI4S 项目：microeco-amplicon-ai4s"
submittedAt: "2026-12-18T22:10:00+08:00"
repositoryName: "microeco-amplicon-ai4s"
repositoryUrl: "https://github.com/GPT-design-123/microeco-amplicon-ai4s"
pagesUrl: "https://gpt-design-123.github.io/microeco-amplicon-ai4s/"
---

## 项目仓库

[GPT-design-123/microeco-amplicon-ai4s](https://github.com/GPT-design-123/microeco-amplicon-ai4s)

## 公开访问

[https://gpt-design-123.github.io/microeco-amplicon-ai4s/](https://gpt-design-123.github.io/microeco-amplicon-ai4s/)

## SKILL 与项目说明

1. 科研需求与复现目标：针对 16S rRNA 基因扩增子测序数据“流程长、参数多、易出错”的问题，本项目没有停留在一次性的分析脚本，而是先把下游分析工作流沉淀为可复用的自定义 SKILL，再实际调用该 SKILL 复现 microeco 官方 16S 示例数据集（湿地土壤，90 个样本，CW/IW/TW 三组各 30，13 628 个特征），完成从特征表到组成、α/β 多样性、差异丰度、环境关联、功能预测与共现网络的端到端分析。

2. 自建 SKILL：位于 skills/amplicon-16s-microeco/，包含 SKILL.md（定位边界、触发第一步、阶段 0–9 工作流、路径分叉、最小代码骨架、关键决策速查、交付规范、Top 12 坑）、4 篇 references（文献与 DOI 清单、microeco API 速查、统计护栏、官方教程 15 章映射）与 2 个 R 脚本（全流程模板、环境自检），并附分发包 zip。流程明确要求：先审计再分析；每一步图（PDF+PNG）、表（CSV）、对象（RDS）与 sessionInfo 落盘；PERMANOVA 必配 PERMDISP、共现不等于互作、功能预测注明数据库版本等统计护栏。

3. 调用 SKILL 完成分析与可视化：以 SKILL 模板为原型实例化为 analysis/microeco_official_run.R，在 R 4.6.2 + microeco 2.5.0 下真实运行，得到 5 张图与 11 张统计表。关键结果：过滤后保留 2 046 个特征；按最小深度 5 942 抽平，保留 90/90 样本；α 多样性中 Chao1（p.adj = 5.6×10⁻⁶）、ACE、Observed、Fisher、Coverage 显著，Shannon（0.36）、Simpson、Pielou 不显著，说明差异主要来自丰富度而非均匀度；β 多样性中 Bray-Curtis PERMANOVA R² = 0.232、F = 13.11、p = 0.001，同时 PERMDISP p = 0.015（IW–TW p = 0.003），故两者并列报告；LEfSe（LDA ≥ 4 且 q < 0.05）给出 60 个标志物（CW 19 / IW 23 / TW 18），代表如 CW—Proteobacteria、IW—Acidobacteria、TW—Bacteroidetes；db-RDA 中 Temperature（F = 15.5）、pH、Precipitation、TOC、Conductivity、NH₄ 显著，NO₃ 与 TN 不显著；FAPROTAX 预测 53 个功能，chemoheterotrophy 均值最高（0.294）；共现网络 118 节点 / 601 边、平均度 10.19、模块度 0.454。实跑中还发现并修正了模板缺陷：固定抽平深度 10 000 会丢掉 28 个样本，改为按样本最小深度抽平后保留 90/90。

4. 产物与解释边界：仓库同时包含 SKILL 定义、分析脚本、运行日志、图表与 sessionInfo，报告已发布到 GitHub Pages（含 5 张可点击放大的图与 9 项指标 / 8 个环境变量的统计表）。结论严格区分描述、统计关联与预测：db-RDA 为关联模型；FAPROTAX 为基于分类的推断；网络边为统计相关；LEfSe 为单一方法未做敏感性分析；抽平存在方法学争议并已注明。
