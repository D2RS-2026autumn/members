---
assignment: week-03-ai4s-project
github: "zyk123456-NB"
studentId: "2026303120505"
studentName: "张永康"
title: "AI4S 项目：my-github-site"
submittedAt: "2026-12-21T10:20:00.000Z"
repositoryName: "my-github-site"
repositoryUrl: "https://github.com/zyk123456-NB/my-github-site"
pagesUrl: "https://zyk123456-NB.github.io/my-github-site/"
---

## 项目仓库

[zyk123456-NB/my-github-site](https://github.com/zyk123456-NB/my-github-site)

## 公开访问

[https://zyk123456-NB.github.io/my-github-site/](https://zyk123456-NB.github.io/my-github-site/)

## SKILL 与项目说明

本项目面向农用地土壤重金属污染“查得出、说不清来源”的实际问题，把完整分析链路沉淀为可复用的自定义 SKILL——NB-skill（v1.0.0）。技能以 GB 15618-2018 官方发布稿的表1/表3与6.1–6.4条原文为限值依据，将分析固定为五阶段：预处理（单位核查、未检出处理、稳健z异常标记）→污染与生态风险评价（Pi、内梅罗、Igeo、EF、RI及类别划分）→源解析（相关矩阵、PCA、APCS-MLR、PMF）→空间格局（Moran's I、半变异函数）→修复效果（有效态与籽粒降幅、对照比较）。

设计坚持三条原则：一是异常值只标记不删除，避免把污染热点当噪声丢掉；二是缺条件就报错不用默认值，如缺研究区背景值时Igeo/EF/RI三项直接跳过，绝不套用全国均值；三是把“结论只能写数据支撑的那一步”写成可执行规则，references/04-conclusions.md提供“结论→依据哪张表哪一列”的对照表与证据强度分层。

调用过程：按SKILL.md命令顺序执行——环境自检→生成带真值的模拟数据→五阶段全流程→源谱还原度验证，全程由技能自带run_workflow.R驱动，未额外手写分析代码。数据为技能内置模拟数据集（60样本×8元素×3已知源，含8%乘性噪声），因真值已知，才能定量检验PMF能否还原真实源谱；换实测数据只需替换3个CSV，代码一行不改。

主要结论：Cd是唯一明确超筛选值的元素（Pi=1.291，超标率66.7%），Cu刚过线（1.032，46.7%）；86.7%样点属安全利用类、13.3%属优先保护类，无严格管控类；RI均值943.0，全部样点在“较高”以上。PMF提取3个因子，对3个已知源谱的还原相关系数为0.84/0.999/0.84，一一对应，验证PASS（Q/Qexp=1.79，元素R²=0.62–0.94）；APCS-MLR因三源元素谱高度共线出现大幅负贡献，已如实记录并判定不采信。空间上Pb、Cd、As、Cr呈显著正自相关（P<0.05）。石灰修复使有效态降35.7%、籽粒降31.5%，显著优于对照（P<0.001）。

局限性已逐条声明：数据为模拟值非实测；类别划定为风险筛查而非官方划定；RI基于全量可能高估；gstat缺失未拟合半变异函数故无变程；修复试验仅4重复单季次。

报告页：https://zyk123456-NB.github.io/my-github-site/analysis/ ；调用记录：仓库 records/2026-12-14/nb-skill-run.md 。
