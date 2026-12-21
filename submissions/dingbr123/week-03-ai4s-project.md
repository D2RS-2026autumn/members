---
assignment: week-03-ai4s-project
github: "dingbr123"
studentId: "2026303120519"
studentName: "丁宝瑞"
title: "AI4S 项目：microeco-amplicon-ai4s"
submittedAt: "2026-12-16T13:53:48.000Z"
repositoryName: "microeco-amplicon-ai4s"
repositoryUrl: "https://github.com/dingbr123/microeco-amplicon-ai4s"
pagesUrl: "https://dingbr123.github.io/microeco-amplicon-ai4s/"
---

## 项目仓库

[dingbr123/microeco-amplicon-ai4s](https://github.com/dingbr123/microeco-amplicon-ai4s)

## 公开访问

[https://dingbr123.github.io/microeco-amplicon-ai4s/](https://dingbr123.github.io/microeco-amplicon-ai4s/)

## SKILL 与项目说明

本项目的科研需求是复现 microeco 官方湿地土壤 16S rRNA 示例，并把分析过程沉淀为可复用 SKILL。自建 microeco-amplicon SKILL 规定从 ASV/OTU 特征表开始：FASTQ 去噪由 QIIME 2/DADA2 完成；microtable 创建后保留原始 clone，执行分类清理、污染和低丰度过滤、稀化、组成与 Alpha/Beta 多样性、PERMANOVA/PERMDISP、差异属、db-RDA 及可追溯结论生成；同时明确环境关联不等于因果、功能预测不等于实测功能。项目实际调用该 SKILL，在 R 4.6.2 与 microeco 2.5.0 环境中跑通官方 smoke test：90 个样本，13,628 个输入特征过滤后为 13,296 个，全部稀化至 10,000 reads。结果发现 IW/CW/TW 群落结构显著相关（PERMANOVA R²=0.207，p=0.001），但 PERMDISP 也显著（p=0.018）；Chao1/ACE 有差异而 Shannon 与均匀度无差异；81 个属中 75 个至少在一种比较中显著。调用过程保留了失败修复记录、结果表、5 张图、R6 对象和完整报告。
