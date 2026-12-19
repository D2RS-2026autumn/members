---
assignment: week-03-ai4s-project
github: "zzzzzzl77"
studentId: "2026303120572"
studentName: "高照"
title: "AI4S 项目：ai4s-liquid-organic-fertilizer"
submittedAt: "2026-12-19T10:56:20.000Z"
repositoryName: "ai4s-liquid-organic-fertilizer"
repositoryUrl: "https://github.com/zzzzzzl77/ai4s-liquid-organic-fertilizer"
pagesUrl: "https://zzzzzzl77.github.io/ai4s-liquid-organic-fertilizer/"
---

## 项目仓库

[zzzzzzl77/ai4s-liquid-organic-fertilizer](https://github.com/zzzzzzl77/ai4s-liquid-organic-fertilizer)

## 公开访问

[https://zzzzzzl77.github.io/ai4s-liquid-organic-fertilizer/](https://zzzzzzl77.github.io/ai4s-liquid-organic-fertilizer/)

## SKILL 与项目说明

1. 科研需求与文献来源：基于 Efosa 等（2023，Agriculture, Ecosystems & Environment 356:108642；开放数据 Zenodo 10.5281/zenodo.7633755），复现 33 个月多作物田间试验中牛粪浆、农业沼液、沼液加生物炭、非农业沼液、矿质肥与未施肥对照的 N₂O、CH₄ 排放及土壤驱动关系。

2. 自建 SKILL：skills/agricultural-ghg-workflow/SKILL.md 规定了 6 张输入表的行数、主键、取值范围与清洗规则，96 条地块时序的插值梯形积分，Friedman、Kruskal–Wallis、配对 t、Spearman、Holm 校正和固定效应 OLS，以及配色、可访问性、质量门槛与解释边界。

3. 真实调用与可追溯：scripts/run_workflow.mjs 先读取并校验 SKILL，再从原始 CSV 重建 3 份预处理表、10 份统计表、4 张 SVG、完整 JSON 和交互网页；analysis/workflow_run.json 记录 12 个输入文件、SKILL 与全部产物的 SHA-256、阶段耗时和状态。

4. 核心结果：玉米阶段贡献 67.8% 的 N₂O 相对负荷，牧草 23.4%，小麦 6.7%，大麦 2.2%（Friedman Q=72.00, p<0.0001）。以未施肥 33 个月总量为 100，MIN=119、SLU=121、SLA=130、SLA+=137、LID=102，与论文 Table 3 的相对格局接近；SLA+ 相对 SLA 的总量变化为 +6.0%（Holm p=1.000），未见生物炭降低 N₂O 的证据。但 SLA+ 在玉米早期出现明显 CH₄ 脉冲（均值 0.0177、最大 0.540；处理检验 p=0.0043）。总体固定效应模型 R²=0.469，WFPS、温度、NO₃⁻、NH₄⁺ 与 N₂O 呈显著正向条件关联。

5. 数据审计：公开表含 8 条土壤水 1000 哨兵值和 5 条 WFPS>100% 记录，已转为缺失；README 通量单位与论文报告尺度存在疑点，因此累计主比较采用尺度无关的作物份额、相对负荷指数与配对变化，并在网页公开说明，不擅自乘经验系数。
