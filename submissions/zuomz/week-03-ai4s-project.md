---
assignment: week-03-ai4s-project
github: "zuomz"
studentId: "2026303120533"
studentName: "左梦真"
title: "AI4S 项目：AI-Notes"
submittedAt: "2026-12-23T14:37:55.000Z"
repositoryName: "AI-Notes"
repositoryUrl: "https://github.com/zuomz/AI-Notes"
pagesUrl: "https://zuomz.github.io/AI-Notes/"
---

## 项目仓库

[zuomz/AI-Notes](https://github.com/zuomz/AI-Notes)

## 公开访问

[https://zuomz.github.io/AI-Notes/](https://zuomz.github.io/AI-Notes/)

## SKILL 与项目说明

本项目以氮循环中的管理输入与作物产出为切入点，重新分析 R MASS 包收录的 Yates（1935）燕麦施氮裂区试验数据，共6区组、3品种、4施氮水平、72条观测。基于已有 soil-nitrogen-cycle Skill 的边界与单位原则，自建 oats-nitrogen-response Skill（根目录 SKILL.md），规定输入格式、完整性检查、区组配对比较、绘图和网页输出。Codex 实际读取该 Skill 后执行 analyze.py，生成品种响应图、区组差异图、CSV、JSON 和结果网页，并在 invocation.md 保留调用记录。最高施氮处理与零施氮的平均产量差为44.00 quarter-lb/subplot，六区组配对差的95% t区间为32.75–55.25，平均产量相对增加约55.4%。原始数据为 oats.csv。报告保留原始单位，不把产量响应解释为氮回收效率、氮转化速率或环境氮损失，也不将历史试验结果作为当地施肥处方。
