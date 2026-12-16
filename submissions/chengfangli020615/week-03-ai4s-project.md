---
assignment: week-03-ai4s-project
github: "chengfangli020615"
studentId: "2026303120560"
studentName: "程方丽"
title: "AI4S 项目：learning-skill"
submittedAt: "2026-12-16T13:23:15.000Z"
repositoryName: "learning-skill"
repositoryUrl: "https://github.com/chengfangli020615/learning-skill"
pagesUrl: "https://chengfangli020615.github.io/learning-skill/"
---

## 项目仓库

[chengfangli020615/learning-skill](https://github.com/chengfangli020615/learning-skill)

## 公开访问

[https://chengfangli020615.github.io/learning-skill/](https://chengfangli020615.github.io/learning-skill/)

## SKILL 与项目说明

本项目面向襄阳山药连作障碍的真实科研需求，围绕“垂直打孔向 U 型槽/斜槽试点过渡、土壤消杀后微生态重建、长期连作监测与种质选育”建立可复用的数据分析与可视化工作流。证据部分复现两项公开研究：Liu G 等（Agronomy 2026, 16(1):59，DOI:10.3390/agronomy16010059）的连作梯度土壤与真菌群落数据，以及程欢欢等（土壤 2025, 57(5):1025–1033，DOI:10.13758/j.cnki.tr.2025.05.009）的木霉定向槽田间试验。

自建 SKILL 为 yam-continuous-cropping（skills/yam-continuous-cropping/SKILL.md），定义任务目标、文献/本地试验输入规范、数据质控、统计与绘图步骤、解读护栏、六道质量门及输出格式；配套 references 记录文献来源、试验方案和数据字典，scripts 提供文献复现、RCBD/析因分析与项目验证脚本。

实际调用流程：运行 analyze-literature.mjs 生成连作相对变化、探索性连作压力指数及留一敏感性、木霉产量与养分 Hedges’ g（按 SD 假设）及区间、345,600 次 Monte Carlo 功效模拟与固定种子随机化布局；运行 analyze-trial.mjs 校验本地模板表头 4/4；运行 8 项统计测试与 validate-project.mjs，实现确定性重跑、来源/结构/数值/统计/解读/可访问性六道质量门；网站为 docs/index.html 零依赖交互页面，并已部署 GitHub Pages。

核心结果：压力指数 C0 2.7、C1 25.4、C2 91.0、C3 75.1；去掉病原相关属负载后 C3 98.6 反超 C2 88.0，提示 C2–C3 构成高压平台。木霉试验仅 T4 商品薯产量指数 131.77（+31.77%）显著；T3 养分指数 151.6 高于 T4 148.3，但产量指数仅 101.38，说明养分提升不等于商品薯收益；处理级 r=0.39（n=5，仅探索）。功效模拟默认 CV=15%、提升 30% 时，首年 80% 功效需 7 个区组（4 区组 50.4%）；次年 D 主效应 4 区组、M 主效应 5 区组、D×M 交互 >8 区组（4 区组 9.0%）。页面明确声明不含襄阳本地实测结果，并披露 SD 假设、NY/T 4796—2025 未列湖北、‘酒精黄’/‘九斤黄’需核对等边界，本地结论待 2027 年小区数据检验。
