---
assignment: week-03-ai4s-project
github: "niuyunbo"
studentId: "2026303120550"
studentName: "牛韵博"
title: "AI4S 项目：ha-fertosphere-p-repro"
submittedAt: "2026-12-19T06:17:21.000Z"
repositoryName: "ha-fertosphere-p-repro"
repositoryUrl: "https://github.com/niuyunbo/ha-fertosphere-p-repro"
pagesUrl: "https://niuyunbo.github.io/ha-fertosphere-p-repro/"
---

## 项目仓库

[niuyunbo/ha-fertosphere-p-repro](https://github.com/niuyunbo/ha-fertosphere-p-repro)

## 公开访问

[https://niuyunbo.github.io/ha-fertosphere-p-repro/](https://niuyunbo.github.io/ha-fertosphere-p-repro/)

## SKILL 与项目说明

【科研需求与复现来源】本项目复现安徽农业大学 2026 届本科毕业论文《腐殖酸对磷肥肥际中心 / 边缘磷素有效性的影响》（牛韵博，指导教师景建元）的图 3–图 7 与核心统计结论，回答腐殖酸（HA）能否减少磷肥肥际磷的迁移流失、提高 Olsen-P 与磷活化系数 PAC、促进稳定磷向活性磷转化并扩大有效磷富集半径。论文未公开原始数据，我们将其 10 张矢量 Origin 图以 400 dpi 渲染后像素数字化（刻度标定 + 配色分割），重建 426 条观测记录，全部统计量均标注为 “基于图形数字化的重建”。

【自建 SKILL 工作流】在 skills/ha-fertosphere-repro/SKILL.md（并镜像至.claude/skills 与.agent/skills）中定义可复用工作流：任务目标 Q1–Q5、输入数据规范（10 张原图清单与 426 行字段表）、Step0–6 分析绘图步骤（数字化→预处理→统计重建→结论核验→复现绘图→QC→导出网页数据）、QC01–QC12 质量门（数字化完整性、刻度标定、PAC 交叉校验、迁移均值偏差、ANOVA 方向一致率、富集半径一致率、结论核验无 “不一致”、图片可读、网页自包含无外部 CDN）及输出格式与诚实性边界。analysis/run_all.py 为唯一入口，按 SKILL 顺序执行 7 个脚本并自动写出 outputs/workflow_log.md 与 skill_invocation.json 调用记录，全程约 18 秒，QC 12/12 通过。

【分析与可视化结果】①累积迁移三时期均值复现为 1.58/2.36/5.15/6.40%，与原文 1.6/2.4/5.1/6.4% 最大偏差 0.05 个百分点；②PAC 由 Olsen-P/(TP×1000)×100 计算值与图 4 数字化值交叉验证，施肥处理 MAE 0.21、最大 0.82 个百分点；③稳定磷降低、活性磷升高等方向全部一致；④双因素方差分析 30 项中 26 项与原文 P<0.01 一致，4 项偏差均为 Time×Treatment 交互项，主效应 20/20 一致；⑤Olsen-P 显著富集半径 12 组中 11 组一致（PFFC+HA 第 15 天为边界情形，4 vs 5 mm）；⑥21 条原文论断核验：一致 14、基本一致 3、部分一致 2、未复现 2、不一致 0—— 未复现项为摘要中 “+10.7%、+0.40 mm、+0.84 mm”，超出图表可核验范围；部分一致项已如实标注（如 PAC 的 HA 效应原文 “1%/1.3%” 与复现值 1.56/2.02 个百分点量值口径不符；MBC/MBP “均低于 CK” 存在 PFFE+HA 第 90 天高于 CK 的唯一例外）。

【交付物】仓库含 SKILL 定义、00–06 分析脚本、数字化数据与处理中间表、7 张复现图与 10 张原图、QC 与调用记录；网页报告以本地 ECharts 实现 6 组交互可视化（总磷 / 迁移四视图、Olsen-P/PAC 四视图、磷组分堆叠柱、MBC/MBP 分组柱、肥际 1–8 mm 空间分布浏览器、PAC 校验散点）、原文 vs 复现图库、ANOVA 表、21 条结论核验表与质量门面板，部署于 GitHub Pages 可在线交互浏览。
