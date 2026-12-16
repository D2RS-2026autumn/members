---
assignment: week-03-ai4s-project
github: "wwwwhaoe777"
studentId: "2026303120516"
studentName: "陈佳"
title: "AI4S 项目：piggery-slurry-research-skill"
submittedAt: "2026-12-16T12:50:28.000Z"
repositoryName: "piggery-slurry-research-skill"
repositoryUrl: "https://github.com/wwwwhaoe777/piggery-slurry-research-skill"
pagesUrl: "https://wwwwhaoe777.github.io/piggery-slurry-research-skill/"
---

## 项目仓库

[wwwwhaoe777/piggery-slurry-research-skill](https://github.com/wwwwhaoe777/piggery-slurry-research-skill)

## 公开访问

[https://wwwwhaoe777.github.io/piggery-slurry-research-skill/](https://wwwwhaoe777.github.io/piggery-slurry-research-skill/)

## SKILL 与项目说明

1.研究需求与资料来源：本研究面向养猪废水、厌氧沼液及还田利用，需求是查询不同工艺段的污染物范围、诊断异常原因，并完成数据预处理、探索分析、可视化和证据化结论。文献和规范主要整合 GB 18596-2001、GB/T 40750-2021、GB/T 25246-2025、生态环境部还田标准答复，以及 Dosta 等（2021）、嘉兴猪场沼液调查（2014）、MBR/BF-MBR 试验（2015）、猪粪浆长期储存试验（2024）和磷回收联合 A/O 案例（2024）。本研究不是复现单篇论文，而是依据官方技能格式整合可追溯的参考区间、法定限值和工程诊断方法。

2.自建 SKILL：按照 OpenAI Agent Skills 结构创建并安装了 piggery-slurry-research，发布至 https://github.com/wwwwhaoe777/piggery-slurry-research-skill 。SKILL 定义了完整工作流：明确工艺段与分析单元→数据清洗和单位换算→匹配阶段参考窗口或法定限值→识别偏低/偏高与可能原因→开展 EDA、统计检验和敏感性分析→生成可视化与证据账本→形成研究结论。配套 benchmarks.csv、diagnosis_index.csv 和 query_knowledge.ps1 用于范围和原因查询；run_analysis.ps1 用于生成清洗数据、质量审计、分组统计、异常清单、阶段变化及自包含 HTML 报告。规范强调：非检出、缺失和零不得混用；参考范围不是法定限值；相关性不能写成因果；缺少原始样本时不得伪造显著性、中位数或箱线图。

3.调用与结果：调用skill对两组实测汇总数据进行了阶段匹配、限值筛查、CV、氮磷比例、范围位置和风险排序分析，并以限值对比表、阶段判定表和风险优先级方式可视化呈现。对河北昌黎10万头猪场稳定运行出水，COD、BOD₅、SS、氨氮和粪大肠菌群报告范围均低于 GB 18596-2001 表5限值；最紧约束为粪大肠菌群，最大值达到限值的95.63%，其次为 BOD₅（89.80%），建议优先核查消毒、接触时间和SS带出。对辣椒还田前储存池沼液，TN、NH₄⁺-N、COD和pH均值处于相关阶段参考窗口内，但TP均值339.72 mg/L高于厌氧沼液参考上限306 mg/L约11.02%，且CV达28.30%；NH₄⁺-N占TN约82.74%，TN/TP仅1.85，pH为8.14，表明磷是主要还田约束并存在较高氨挥发风险。两组数据均因缺少样本量、逐次原始值及部分标准指标，只能形成条件性结论，不能据此宣布长期稳定达标或完整法定合规。
