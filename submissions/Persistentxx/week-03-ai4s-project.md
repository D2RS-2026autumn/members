---
assignment: week-03-ai4s-project
github: "Persistentxx"
studentId: "2026303120580"
studentName: "覃美欣"
title: "AI4S 项目：ai4s-maize-uav-lai-yield-repro"
submittedAt: "2026-12-17T10:01:15.000Z"
repositoryName: "ai4s-maize-uav-lai-yield-repro"
repositoryUrl: "https://github.com/Persistentxx/ai4s-maize-uav-lai-yield-repro"
pagesUrl: "https://persistentxx.github.io/ai4s-maize-uav-lai-yield-repro/"
---

## 项目仓库

[Persistentxx/ai4s-maize-uav-lai-yield-repro](https://github.com/Persistentxx/ai4s-maize-uav-lai-yield-repro)

## 公开访问

[https://persistentxx.github.io/ai4s-maize-uav-lai-yield-repro/](https://persistentxx.github.io/ai4s-maize-uav-lai-yield-repro/)

## SKILL 与项目说明

1. 研究需求/复现目标：复现王来刚等2020年论文《基于无人机遥感的玉米叶面积指数与产量估算》的核心图表与统计结论，重点验证五种植被指数的LAI监测表现、不同生育期及累积多时期方案的估产效果，并比较论文报告值、像素数字化值与本次复算值。
2. 自建 SKILL：在仓库 .skills 目录下 maize-uav-lai-yield-repro 子目录的 SKILL.md 中，定义了任务边界、输入规范、论文抽取、图1空心方形模板匹配、图2灰度色标热图数字化、确定性复算、质量断言、科学审计和网页输出标准。SKILL 明确原始数据缺失时不得虚构观测或重新训练模型，并须公开数字化结果与论文报告值的差异。
3. 调用与结果：通过调用该 SKILL 生成论文抽取表、数字化CSV、复算脚本、审计报告和交互网页，得到GNDVI、EVI、NDVI各30个散点，共90个标记，以及五种植被指数乘四个时期的20个R²和20个RMSE单元。论文报告GNDVI的LAI验证最优，相对误差8.3%，RMSE为1.021；累计三时期GNDVI估产最优，R²为0.87，RMSE为405.42千克每公顷。数字化趋势支持累计多时期改善，但绝对值与论文文字报告不完全一致，项目已公开说明限制。研究结果已发布至GitHub Pages，并通过桌面端、320px移动端和交互自动化测试。
