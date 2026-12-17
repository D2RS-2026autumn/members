---
assignment: week-03-ai4s-project
github: "Molly-C26"
studentId: "2026303120517"
studentName: "陈梅"
title: "AI4S 项目：ai4s-plant-stability"
submittedAt: "2026-12-17T13:02:21.000Z"
repositoryName: "ai4s-plant-stability"
repositoryUrl: "https://github.com/Molly-C26/ai4s-plant-stability"
pagesUrl: "https://molly-c26.github.io/ai4s-plant-stability/"
---

## 项目仓库

[Molly-C26/ai4s-plant-stability](https://github.com/Molly-C26/ai4s-plant-stability)

## 公开访问

[https://molly-c26.github.io/ai4s-plant-stability/](https://molly-c26.github.io/ai4s-plant-stability/)

## SKILL 与项目说明

1. 研究问题：第二周发现处理二的植物平均干重高于对照。这个差距会不会主要来自某一株特别重的植物？用 R 公开数据 PlantGrowth（Dobson，1983）的 30 条观测检验这一猜想，同时比较处理一。
2. 自建技能：在 SKILL.md 中定义 plant-stability，先检查编号、分组和干重，再按“处理组均值减对照组均值”计算差异。每次只删一条记录，重算后恢复，再检查差异是否变号。
3. 调用与可视化：Codex 读取技能后运行 node analysis.js，对两组比较各重算 20 次，并用组总和复核极值。网页用散点图和逐条删除后的差值图展示结果，可切换处理组、点选样本查看变化。
4. 发现：处理一的均值差为 −0.371，逐删范围为 −0.523 至 −0.251。处理二为 +0.494，逐删范围为 +0.398 至 +0.614。两组差异均未反向。删去对照组最轻的一株，比删去处理二最重的一株更能缩小差距。该分析只检验单条记录的影响，不能据此判断统计显著性。
