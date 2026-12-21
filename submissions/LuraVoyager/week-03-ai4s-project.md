---
assignment: week-03-ai4s-project
github: "LuraVoyager"
studentId: "2026303120577"
studentName: "李欣洋"
title: "AI4S 项目：ai4s-grain-hubei"
submittedAt: "2026-12-16T13:39:36.000Z"
repositoryName: "ai4s-grain-hubei"
repositoryUrl: "https://github.com/LuraVoyager/ai4s-grain-hubei"
pagesUrl: "https://luravoyager.github.io/ai4s-grain-hubei/"
---

## 项目仓库

[LuraVoyager/ai4s-grain-hubei](https://github.com/LuraVoyager/ai4s-grain-hubei)

## 公开访问

[https://luravoyager.github.io/ai4s-grain-hubei/](https://luravoyager.github.io/ai4s-grain-hubei/)

## SKILL 与项目说明

本项目面向湖北粮食生产结构与效率的真实科研需求，基于《湖北统计年鉴2025》、2024年湖北省各市州统计公报汇总和2025年湖北省统计公报，构建并调用自定义 Skill：hubei-grain-ai4s。Skill 定义文件位于 skills/hubei-grain-ai4s/SKILL.md，明确了输入数据契约、单位换算、指标公式、增长分解、Lorenz/Gini、Pearson/Spearman 相关与20,000次置换检验、可视化规范、质控门禁和输出清单。执行流程为：src/extract_yearbook.py 抽取年鉴与公报数据，src/run_skill.py 按 Skill 完成数据质控、指标构建、2000—2024年省级时序分解、17市州空间集中度与投入—结构—单产关联分析，src/build_site.py 生成并校验交互网页。核心结果：2024年湖北粮食总产2785.34万吨、单产393.19公斤/亩；2000—2024年面积与单产对增产的对数贡献分别为56.1%和43.9%，2014—2024年单产贡献降至7.1%；17市州粮食总产Gini系数为0.439，Top5市州占62.6%；水田占比与单产Pearson r=0.916（置换p<0.0001），化肥强度与单产r=-0.022（p=0.941），相关结果仅作探索性解释。仓库保留 Skill 定义、分析代码、原始与处理后数据、图表、完整报告及 Skill 调用日志 outputs/workflow_run_log.json，并已发布为 GitHub Pages 交互网页。
