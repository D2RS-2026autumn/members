---
assignment: week-03-ai4s-project
github: "xt-xt135"
studentId: "2026303120538"
studentName: "徐孝天"
title: "AI4S 项目：research-data-viz"
submittedAt: "2026-12-15T06:06:19.000Z"
repositoryName: "research-data-viz"
repositoryUrl: "https://github.com/xt-xt135/research-data-viz"
pagesUrl: "https://xt-xt135.github.io/research-data-viz/"
---

## 项目仓库

[xt-xt135/research-data-viz](https://github.com/xt-xt135/research-data-viz)

## 公开访问

[https://xt-xt135.github.io/research-data-viz/](https://xt-xt135.github.io/research-data-viz/)

## SKILL 与项目说明

科研需求与水复现来源：水稻氮素利用效率（NUE）领域，复现文献为 Qin et al., Science Advances 2026, "Enhancing rice nitrogen-use efficiency through OsMADS2-mediated hormonal cross-talk"（DOI: 10.1126/sciadv.aeh1492）。
自建 SKILL：① research-data-viz 通用科研数据分析与可视化 Skill，工作流为"需求六要素分析（含 L1–L4 复现深度预评估）→ 数据体检 → 方法决策 → 出版级可视化 → 可复现清单"，配 data_audit.py 与 plot_publication.py 两个可执行脚本；② rice-nue-analysis 领域 Skill，按表型指标→基因型 QC→遗传定位→多组学网络→功能验证五环节组织 NUE 专业知识。
调用 SKILL 的过程：用 research-data-viz 完成真实需求分析（判定为 L2 分层复现），对论文正文真实数字（单倍型占比、定位群体规模、氮浓度梯度）做数据体检（0 缺失）并生成 4 张出版级图（Okabe-Ito 色盲友好配色、300 dpi PNG+SVG、固定 seed=42 并打印库版本），run_all.sh 一键端到端重跑通过；用 rice-nue-analysis 五环节框架解析论文机制，15N 吸收速率脚本复算趋势为 OE>WT>osmads2。
主要结论：论文未提供原始代码，故采用"分层复现 + 正交验证"策略，可复现性评分为 6/10；OsMADS2 与 OsMADS16 形成异源二聚体激活硝酸盐转运/同化与生长素合成基因，DELLA 蛋白 SLR1 阻断该二聚体、GA 负责解除；籼稻启动子 3896-bp 结构变异使 OsMADS2 高表达，导入粳稻可提产。所有演示数据均已明确标注，未虚构数值
