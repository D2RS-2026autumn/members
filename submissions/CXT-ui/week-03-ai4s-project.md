---
assignment: week-03-ai4s-project
github: "CXT-ui"
studentId: "2026303120569"
studentName: "陈小婷"
title: "AI4S 项目：d2rs-termite-fungus-straw-reproduction"
submittedAt: "2026-12-15T09:47:26.000Z"
repositoryName: "d2rs-termite-fungus-straw-reproduction"
repositoryUrl: "https://github.com/CXT-ui/d2rs-termite-fungus-straw-reproduction"
pagesUrl: "https://cxt-ui.github.io/d2rs-termite-fungus-straw-reproduction/"
---

## 项目仓库

[CXT-ui/d2rs-termite-fungus-straw-reproduction](https://github.com/CXT-ui/d2rs-termite-fungus-straw-reproduction)

## 公开访问

[https://cxt-ui.github.io/d2rs-termite-fungus-straw-reproduction/](https://cxt-ui.github.io/d2rs-termite-fungus-straw-reproduction/)

## SKILL 与项目说明

本项目为 D2RS + AI4S 文献结果复现，参考文献为沈毅等《黑翅土白蚁共生真菌对水稻秸秆生物降解研究》（浙江农林大学学报，2023，40(6)：1224-1231，DOI：10.11833/j.issn.2095-0756.20230140）。针对原文未公开原始重复观测值的问题，按 D2RS 规范整理 9 张数据表与中文数据字典，统一 7 个处理代码，缺失值填 NA，is_synthetic 仅使用小写 true/false，并将原文提取汇总表与模拟重复表分开。依据原文表 2 与图 2 的均值、标准差，固定 n_sim=3、随机种子 20230140、z=[-1,0,1]，按 value = mean + z×sd 重建模拟数据，用于统计分析与可视化流程复现。
自建 Skill 位于 skills/paper-reproduce/SKILL.md，固化了任务目标、参考文献来源、输入数据规范、完整分析流程、D2RS 数据与统计约束、结果校验标准及输出文件清单。调用 Skill 后可自动运行数据生成和统计分析脚本，依次完成 Levene 方差齐性检验、单因素 ANOVA、Tukey HSD 主分析以及 LSD、Duncan 敏感性分析，并生成描述统计、事后比较、紧凑字母分组、原文逐项对照表、两张复现图和复现报告。
复现结果显示：40/40 条汇总记录的模拟均值与 SD 均匹配原文值，Tukey HSD 与 statsmodels 交叉校验最大 p 值差异为 0.000e+00；7 项 Levene 检验均 p>0.05，7 项单因素 ANOVA 均 p<0.001；Tukey HSD、LSD、Duncan 的字母分组结构分别有 4/7、3/7、3/7 项与原文匹配。主要结论为：黑曲霉内切葡聚糖酶和外切葡聚糖酶活性最高，安拉阿巴德篮状菌 β-葡萄糖苷酶活性最高；Ani+Pte 的干物质与纤维素降解率最高，Pte 的半纤维素与木质素降解率最高；XRD 结晶度由 22.44% 升至 32.53%。
项目同时明确：模拟数据并非作者原始观测值，仅用于复现流程和统计方法演示；图 4、图 5 仅保留结晶度数值与定性描述，不做曲线数字化。
