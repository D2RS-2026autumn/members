---
assignment: week-03-ai4s-project
github: "zhouqihuan0610"
studentId: "2026303120528"
studentName: "周琦桓"
title: "AI4S 项目：data-insights"
submittedAt: "2026-12-15T09:42:13.000Z"
repositoryName: "data-insights"
repositoryUrl: "https://github.com/zhouqihuan0610/data-insights"
pagesUrl: "https://zhouqihuan0610.github.io/data-insights/"
---

## 项目仓库

[zhouqihuan0610/data-insights](https://github.com/zhouqihuan0610/data-insights)

## 公开访问

[https://zhouqihuan0610.github.io/data-insights/](https://zhouqihuan0610.github.io/data-insights/)

## SKILL 与项目说明

新型肥料创制需要同时回答增产、增效、减肥、环境友好和经济可行五类问题。传统文献数据分散、指标定义不一，手工整理和制图难以及时比较不同作物、年份和处理，也难以形成可追溯、可复现的证据链。

该 Skill 采用“输入标准化—分析—可视化—交付—发布”的工作流：先读取 CSV、Excel、JSON 等数据，识别数值、时间、分组和标识字段；再完成缺失、重复、异常值、数值摘要、相关性及分组分析，自动生成关键发现、限制和建议；最后从同一份数据生成交互仪表盘、结构化 JSON、Markdown 报告和可编辑 PPT。网页端完全在浏览器本地运行，上传的数据不会发送到服务器。

调用时，先从 5 篇涉及缓控释肥、同步复配肥、生物有机微生物肥和纳米水溶肥的研究中提取产量、养分利用率、肥料投入及氨挥发数据，统一成研究比较表和处理级明细，保留缺失值并注明来源口径；再运行流水线一次生成分析包、6 页 PPT 和独立仪表盘，并部署至 GitHub Pages。网页中可切换排名条形图、散点拟合图、直方图和相关性热力图，检查数据质量并导出结果。

主要结论是：5 项研究的产量均提高，平均增幅 9.05%、中位数 5.50%；4 项利用率平均提高 70.55%；3 项投入平均减少 23.95%。产量与利用率的相关系数为 0.945，但仅有 4 组完整数据，并且存在减量过度导致减产的情况，因此新型肥料需要按作物和区域确定适宜阈值，相关性也不能当作因果结论。
