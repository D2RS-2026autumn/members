---
assignment: week-03-ai4s-project
github: "Yingxinxin4211"
studentId: "2026303120544"
studentName: "杨文鑫"
title: "AI4S 项目：ai4s-agri-yield"
submittedAt: "2026-12-16T15:38:41.000Z"
repositoryName: "ai4s-agri-yield"
repositoryUrl: "https://github.com/Yingxinxin4211/ai4s-agri-yield"
pagesUrl: "https://yingxinxin4211.github.io/ai4s-agri-yield/"
---

## 项目仓库

[Yingxinxin4211/ai4s-agri-yield](https://github.com/Yingxinxin4211/ai4s-agri-yield)

## 公开访问

[https://yingxinxin4211.github.io/ai4s-agri-yield/](https://yingxinxin4211.github.io/ai4s-agri-yield/)

## SKILL 与项目说明

本项目复现 Baffes 与 Etienne（2024）发表于 PLOS ONE 的论文《Yield growth patterns of food commodities: Insights and challenges》（DOI：10.1371/journal.pone.0313088）。研究利用作者公开的 FAOSTAT 作物产量、收获面积和热量换算数据，重新计算 1961—2021 年全球及主要作物组的热量单产，检验全球农业单产是否出现增长放缓。

分析前自建可复用 Skill：agri-yield-repro。其 SKILL.md 明确任务范围、输入数据、计算公式、排除规则、执行步骤、质量检查与输出格式；references/source-and-method.md 记录文献、目标值及统计契约；scripts/reproduce.py 实现数据校验、清洗、聚合、趋势模型、Box–Cox 检验和图表输出。Skill 创建并经确认后实际调用：合并生产表 9,739 行与面积表 9,562 行，按热量系数转换为热量产量，排除纤维、烟草、橡胶等非食用记录及缺失记录，得到 8,692 条作物—年份观测，并检查热量恒等式误差为 0。

复算结果显示：世界热量单产由 1961 年 4,328.12 kcal/ha 升至 2021 年 10,910.25 kcal/ha，线性增长约 108.98 kcal/ha·年；二次项 p=0.507、1993 年后斜率变化 p=0.376，均不显著。Big-4 作物单产由 4,825.54 升至 14,323.12 kcal/ha；Box–Cox 最优 λ=0.939，拒绝对数设定（p=1.41×10⁻¹⁶），不拒绝线性设定（p=0.484）。项目同时披露论文“增长 158%”与公开数据计算的 152.08% 不一致，以及论文 144 种作物与公开数据清洗后 145 个可用条目的差异。

最终成果包括自建 Skill、Python 分析代码、原始与清洗数据、趋势及 Box–Cox 结果、质量审计文件、SVG 图，以及可交互查看年度曲线、模型比较和复现轨迹的 GitHub Pages 报告。
