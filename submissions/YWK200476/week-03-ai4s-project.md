---
assignment: week-03-ai4s-project
github: "YWK200476"
studentId: "2026303120522"
studentName: "于旺可"
title: "AI4S 项目：ai4s-co2-growth-workflow"
submittedAt: "2026-12-18T14:59:07.000Z"
repositoryName: "ai4s-co2-growth-workflow"
repositoryUrl: "https://github.com/YWK200476/ai4s-co2-growth-workflow"
pagesUrl: "https://ywk200476.github.io/ai4s-co2-growth-workflow/"
---

## 项目仓库

[YWK200476/ai4s-co2-growth-workflow](https://github.com/YWK200476/ai4s-co2-growth-workflow)

## 公开访问

[https://ywk200476.github.io/ai4s-co2-growth-workflow/](https://ywk200476.github.io/ai4s-co2-growth-workflow/)

## SKILL 与项目说明

本项目面向大气二氧化碳长期变化这一真实科研需求，复现基林曲线的核心特征，并基于Scripps CO₂ Program发布的Mauna Loa月度观测数据，对1958年3月至2020年4月的741个有效月值进行再分析。数据来自vega-datasets固定版本，采用CC BY 4.0许可；文献背景参考Keeling等1976年发表于Tellus的研究。

项目在skills/co2-growth-dynamics/SKILL.md中建立可复用工作流，规定输入数据契约、缺失月份审计、分窗口最小二乘趋势、Newey–West HAC不确定性、季节残差与峰谷振幅、12个月增量、完整年份规则、解释边界和质量门禁。分析脚本不插值缺失月份，并用自动校验核对行数、置信区间、输出哈希和网页引用。

实际调用该SKILL后，脚本生成机器可读JSON、三张SVG图、含SHA-256的调用清单和交互式报告。网页支持原始与季节调整序列切换、时间窗口探索、逐月悬停读数、分窗置信区间及按年代切换季节循环，并通过GitHub Actions发布至GitHub Pages。

结果显示：季节调整CO₂浓度累计上升98.91 ppm；1958—2020年趋势为1.577 ppm/年，HAC 95%区间为1.524—1.629 ppm/年；2000—2019年趋势为2.194 ppm/年，比1960—1979年高1.141 ppm/年；季节残差5月最高、10月最低，平均峰谷振幅为6.426 ppm。项目同时披露5个缺失月份、2020年端点不完整和单站点观测的解释边界。
