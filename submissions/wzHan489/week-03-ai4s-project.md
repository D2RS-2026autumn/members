---
assignment: week-03-ai4s-project
github: "wzHan489"
studentId: "2026303120510"
studentName: "wzhan"
title: "AI4S 项目：soil-microbiome-ai4s"
submittedAt: "2026-12-19T14:49:44.000Z"
repositoryName: "soil-microbiome-ai4s"
repositoryUrl: "https://github.com/wzHan489/soil-microbiome-ai4s"
pagesUrl: "https://wzhan489.github.io/soil-microbiome-ai4s/"
---

## 项目仓库

[wzHan489/soil-microbiome-ai4s](https://github.com/wzHan489/soil-microbiome-ai4s)

## 公开访问

[https://wzhan489.github.io/soil-microbiome-ai4s/](https://wzhan489.github.io/soil-microbiome-ai4s/)

## SKILL 与项目说明

科研需求：面向土壤修复监测，研究盐渍化/生境差异下土壤微生物多样性、群落组成及环境驱动因素，筛选潜在微生物监测指标。
文献与数据来源：An et al. 2019, Geoderma 337: 290–299（DOI: 10.1016/j.geoderma.2018.09.035）。使用 microeco 官方教程公开的中国湿地土壤 16S 数据：90 个样本、13,628 个 OTU。
自建 SKILL：项目内定义 soil-remediation-microbiome-diagnostics，规范输入检查、污染类群过滤、丰度/出现率过滤、无替换稀疏化、Alpha/Beta 多样性、差异类群、Mantel、db-RDA、FDR 校正及证据分级。文件：SKILL.md。
工作流调用：运行项目内 run_diagnostics.py，过滤后保留 2,046 个 OTU，以 5,900 reads/样本稀疏化；完成 999 次置换 PERMANOVA、PERMDISP、Kruskal-Wallis、Mantel 和 db-RDA，并生成 6 组科研图及交互网页。在线报告
主要结论：
  1. Observed richness 存在生境差异（FDR = 0.007），但 Shannon、Simpson、Pielou 无显著差异。
  2. 群落结构显著分离（PERMANOVA R² = 0.231，p = 0.001），但 PERMDISP 也显著（p = 0.007）。
  3. 13 个门、73 个属差异显著；Pedobacter 富集于 TW，Sulfurovum 和 Marinicella 富集于 CW，Bryobacter 富集于 IW。
  4. Temperature、pH、Conductivity 与群落周转显著相关；db-RDA 解释 41.4% 的群落变异。
