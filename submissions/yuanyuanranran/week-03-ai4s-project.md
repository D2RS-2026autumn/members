---
assignment: week-03-ai4s-project
github: "yuanyuanranran"
studentId: "2026303120508"
studentName: "元元"
title: "AI4S 项目：ai4s-bacterial-genome"
submittedAt: "2026-12-17T13:01:04.000Z"
repositoryName: "ai4s-bacterial-genome"
repositoryUrl: "https://github.com/yuanyuanranran/ai4s-bacterial-genome"
pagesUrl: "https://yuanyuanranran.github.io/ai4s-bacterial-genome/"
---

## 项目仓库

[yuanyuanranran/ai4s-bacterial-genome](https://github.com/yuanyuanranran/ai4s-bacterial-genome)

## 公开访问

[https://yuanyuanranran.github.io/ai4s-bacterial-genome/](https://yuanyuanranran.github.io/ai4s-bacterial-genome/)

## SKILL 与项目说明

研究需求：细菌分离株完成拼接后，需要判断组装质量、读段支持、可解释注释与结论边界。本项目自建 bacterial-genome-assembly Skill，将平台/输入判型、环境审计、拼接与验证、全基因组分类门槛、基因与结构域注释及证据分级输出固化为可复用工作流（skills/bacterial-genome-assembly/SKILL.md），并配套审计与报告脚本。调用过程：使用该 Skill 审计并分析本人课题 C3_4 的 Illumina + Nanopore 真实结果，读取最终组装、Flye 信息、Illumina flagstat、Pyrodigal 基因摘要和 Pfam 摘要，自动导出公开数据、生成 SVG 图与 GitHub Pages 报告。核心结果：最终组装 3,775,078 bp、GC 41.587%、4 条 contig、N50 3,753,172 bp；Illumina mapped 98.78%、properly paired 98.53%；预测 3,894 个基因，2,663/3,894 个蛋白至少命中 1 个 Pfam 结构域。三个 6.7–8.4 kb 高覆盖环状 contig 仅列为质粒候选；由于 GTDB-Tk/FastANI、标准化产品注释、AMR、毒力/BGC 和质粒实验验证未由现有文件提供，项目明确标为未评估，不补写预期结论。
