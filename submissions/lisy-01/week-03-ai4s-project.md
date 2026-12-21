---
assignment: week-03-ai4s-project
github: "lisy-01"
studentId: "2026303120542"
studentName: "李焱胜"
title: "AI4S 项目：ai4s-molybdenum-wheat"
submittedAt: "2026-12-18T09:49:45.000Z"
repositoryName: "ai4s-molybdenum-wheat"
repositoryUrl: "https://github.com/lisy-01/ai4s-molybdenum-wheat"
pagesUrl: "https://lisy-01.github.io/ai4s-molybdenum-wheat/"
---

## 项目仓库

[lisy-01/ai4s-molybdenum-wheat](https://github.com/lisy-01/ai4s-molybdenum-wheat)

## 公开访问

[https://lisy-01.github.io/ai4s-molybdenum-wheat/](https://lisy-01.github.io/ai4s-molybdenum-wheat/)

## SKILL 与项目说明

本项目复现孙学成等（2006）发表于《中国农业科学》的论文《低温胁迫下钼对冬小麦抗氧化酶活性的影响》。科研需求是比较钼高效品种97003与钼低效品种97014在施钼和不施钼条件下，低温处理0、2、4、6天后超氧阴离子产生速率及SOD、CAT、POD、APX活性的变化，检验钼是否通过调节活性氧代谢提高冬小麦抗寒力。
仓库中创建了自定义SKILL：skills/molybdenum-cold-wheat/SKILL.md，明确规定了输入数据规范、论文报告值整理方式、定量分析步骤、质量检查标准和输出格式。调用SKILL时运行 skills/molybdenum-cold-wheat/scripts/analyze_molybdenum.mjs，自动完成数据校验、超氧阴离子降幅计算、SOD报告值复核、证据方向与显著性汇总，并生成CSV、JSON、SVG图表和网页交互数据。
核心结果显示：施钼使O₂⁻产生速率平均降低58.44%；论文报告97014低温处理2—6天的SOD平均提升70%，97003为34%，低效品种响应约为高效品种的2.06倍；38条证据记录中36条显著，低温2、4、6天的30条比较全部显著。
