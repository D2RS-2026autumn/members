---
assignment: week-03-ai4s-project
github: "Jyy266"
studentId: "2026303120564"
studentName: "蒋瑶瑶"
title: "AI4S 项目：som-organic-fertilization-reproduction"
submittedAt: "2026-12-15T12:08:01.000Z"
repositoryName: "som-organic-fertilization-reproduction"
repositoryUrl: "https://github.com/Jyy266/som-organic-fertilization-reproduction"
pagesUrl: "https://jyy266.github.io/som-organic-fertilization-reproduction/"
---

## 项目仓库

[Jyy266/som-organic-fertilization-reproduction](https://github.com/Jyy266/som-organic-fertilization-reproduction)

## 公开访问

[https://jyy266.github.io/som-organic-fertilization-reproduction/](https://jyy266.github.io/som-organic-fertilization-reproduction/)

## SKILL 与项目说明

本项目为 D2RS + AI4S 课程文献结果复现，研究对象为长期超高量有机施肥对土壤有机质组成的影响。参考文献为 Magid 等发表于 Soil & Tillage Research（2025，253，106661）的论文“The effect of long-term, extremely high organic fertilization on the composition of soil organic matter”，DOI：10.1016/j.still.2025.106661。项目使用论文开放获取版本，围绕 NPK、SA、CMA、CHA 四个处理和 9 类 Py-FIMS 化合物，复现原文 Table 2 的化合物类别占比，并重建 Figure 2 的 NPK 与 CHA 质谱。
项目将完整流程封装为 paper-reproduce Skill。Skill 明确了数据输入规范、原始表与模拟表隔离规则、缺失值统一为 NA、is_synthetic 仅使用 true/false、处理代码统一、固定随机种子 106661、n_sim=3、z=[-1,0,1] 和 value=mean+z×sd 等 D2RS 硬约束。调用 Skill 后，可自动完成文献数据提取、PDF 矢量谱线提取、模拟重复构造、Levene 检验、单因素 ANOVA、Tukey HSD、LSD 与 Duncan 敏感性分析、结果绘图、对比报告生成、网页生成和自动验收。
研究流程表明，Table 2 的 36 组均值、标准差和显著性字母均与原文匹配；36 组模拟数据的均值和样本标准差也全部恢复原文值。9 类化合物的单因素 ANOVA 均显著，Levene 检验均未拒绝方差齐性。原文字母对比中，Tukey HSD 有 15 组一致、12 组不一致，27 组因原文 CHA 未印出字母而不可验证。Figure 2 共提取 1772 条 m/z=15–900 的谱线记录。项目附有复现报告、数据字典、统计结果、对比图、论文 PDF 和可调用 Skill，并通过 GitHub Pages 在线展示。
