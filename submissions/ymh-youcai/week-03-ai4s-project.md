---
assignment: week-03-ai4s-project
github: "ymh-youcai"
studentId: "2026303120545"
studentName: "杨茗贺"
title: "AI4S 项目：rapeseed-analysis"
submittedAt: "2026-12-15T15:44:05.000Z"
repositoryName: "rapeseed-analysis"
repositoryUrl: "https://github.com/ymh-youcai/rapeseed-analysis"
pagesUrl: "https://ymh-youcai.github.io/rapeseed-analysis/"
---

## 项目仓库

[ymh-youcai/rapeseed-analysis](https://github.com/ymh-youcai/rapeseed-analysis)

## 公开访问

[https://ymh-youcai.github.io/rapeseed-analysis/](https://ymh-youcai.github.io/rapeseed-analysis/)

## SKILL 与项目说明

本项目围绕湖北省冬油菜「单产演变与土壤—单产关系」这一本人课题真实数据问题开展数据分析与可视化。数据取自《湖北统计年鉴》与《2015-2020 湖北省土壤理化性质数据》（本人课题数据库导出的县级汇总表，均为汇总统计量，不含个人或未脱敏原始数据）：1949–2024 年省级油菜播种面积、总产与单产序列，2024 年分县油菜面积、总产、单产统计，以及县级 pH、有机质、全氮、有效磷、速效钾均值；清洗后保留 71 个县级单元，占全省油菜播种面积 78.7%。

自建 SKILL 位于 skills/rapeseed-analysis/SKILL.md，并配套数据字典（references/data-dictionary.md）与方法说明（references/method-notes.md）。工作流包括：口径清洗与单产一致性校验；省域时序阶段 CAGR 与总产增长的对数分解（面积与单产贡献）；县域加权单产、变异系数、Gini、CR5 与面积—单产相关；土壤指标与单产的 Pearson/Spearman 相关及五变量 OLS（标准误、t、p、调整 R²、标准化系数、VIF）；最后生成 5 张图、Markdown 报告与 GitHub Pages 网页。

调用过程：按该 SKILL 的步骤依次运行 scripts/analyze.py（清洗、统计、回归与 5 张 SVG 图，输出 outputs/results.json 与 t1–t5 表）和 scripts/render_site.py（由 results.json 生成 outputs/report.md 与 index.html）；过程中经质检修正了极小面积单元的一致性规则、县名别名与省级完整年份数口径，调用与修正记录见 outputs/invocation_log.md。

核心结果：1978–2024 年湖北油菜单产由 43.2 提高到 154.3 公斤/亩（提高到 3.57 倍，CAGR 2.81%/年），四阶段增速逐期放缓；总产增长 27.2 倍中面积贡献 61.5%、单产贡献 38.5%，1990–2024 年单产贡献升至 62.7%。2024 年 71 县单产中位数 149.5、加权 152.3 公斤/亩，CV 17.0%，荆州区最高 213.1、随县最低 82.6；总产 Gini 0.470、CR5 25.3%，集中度远高于单产离散度。47 个土壤完全样本县中仅 pH 与单产显著正相关（r=0.50，p<0.001；OLS 系数约 +23 公斤/亩每 pH，模型 R²=0.306），其余指标不显著。报告明确这是县域生态学相关，不作因果推断。
