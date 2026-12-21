---
assignment: week-03-ai4s-project
github: "zlf5735"
studentId: "2026303120507"
studentName: "张路凡"
title: "AI4S 项目：wastewater-analysis"
submittedAt: "2026-12-15T08:19:13.000Z"
repositoryName: "wastewater-analysis"
repositoryUrl: "https://github.com/zlf5735/wastewater-analysis"
pagesUrl: "https://zlf5735.github.io/wastewater-analysis/"
---

## 项目仓库

[zlf5735/wastewater-analysis](https://github.com/zlf5735/wastewater-analysis)

## 公开访问

[https://zlf5735.github.io/wastewater-analysis/](https://zlf5735.github.io/wastewater-analysis/)

## SKILL 与项目说明

本项目使用 Poch（1993）公开的 UCI Water Treatment Plant 数据集（DOI 10.24432/C5FS4C），研究城市污水厂对 COD、BOD 和悬浮物的去除效果，并检验仅凭进水信息能否识别出水 COD 高值。

我把已有分析流程整理为自建 SKILL（skills/wastewater-audit/SKILL.md），调用其脚本重新分析 527 个监测日的 38 项指标。流程按日期排序，保留缺测和负去除率记录，逐日配对计算去除率，再通过 Spearman 相关分析、主成分分析和随机森林回归绘制六张图。脚本核对了网页数据和六张图，复现记录见仓库 RUN.md。

COD、BOD 和悬浮物的去除率中位数分别为 79.12%、90.22% 和 90.72%。在最后 102 个有效日中，随机森林将平均绝对误差从均值基线的 29.88 降至 27.21，但最高实测值为 292 时，模型仅估计为 123。后续可按日历日期引入滞后变量，检验进出水时差能否解释峰值低估。网页支持逐日查看进出水数据和查询指标含义。
