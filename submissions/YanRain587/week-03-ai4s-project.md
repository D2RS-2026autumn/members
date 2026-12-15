---
assignment: week-03-ai4s-project
github: "YanRain587"
studentId: "2026303120520"
studentName: "严蕊"
title: "AI4S 项目：agri-fertilizer-analysis"
submittedAt: "2026-12-15T03:02:39.000Z"
repositoryName: "agri-fertilizer-analysis"
repositoryUrl: "https://github.com/YanRain587/agri-fertilizer-analysis"
pagesUrl: "https://yanrain587.github.io/agri-fertilizer-analysis/"
---

## 项目仓库

[YanRain587/agri-fertilizer-analysis](https://github.com/YanRain587/agri-fertilizer-analysis)

## 公开访问

[https://yanrain587.github.io/agri-fertilizer-analysis/](https://yanrain587.github.io/agri-fertilizer-analysis/)

## SKILL 与项目说明

本项目面向水稻/油菜新型肥料试验，目标是建设一个能够完成数据审计、预处理、探索性可视化、设计驱动统计建模、肥料用量响应和证据分级结论的 Codex Skill。文献与官方资料主要复现和核验 cran/agriTutorial、lme4、emmeans、DHARMa、nlraa、soiltestcorr 等仓库的 README、vignette 与示例，并保留官方来源索引；没有来源的模型不写入。自建 Skill（agri-fertilizer-analysis）包含入口 SKILL.md、7 份 references（工作流、数据规范、分析模型、可视化、结论规则、项目背景、官方资料索引）、8 个 R 脚本和 1 个官方文档抓取脚本。工作流为：环境检查→原始数据只读审计→显式字段映射与清洗→缺失/分布/区组探索与图表→按实际随机化结构指定混合模型与计划对比→拟合肥料用量响应或土壤测试校准→按 A/B/C 分级输出带适用范围和限制的结论。已用 Codex 调用 $agri-fertilizer-analysis 对公开真实的 Rice-AWD 水稻裂区试验数据进行验证：数据共 112 个小区、61 个字段、8 个年份×季别环境，关键设计字段和校正产量无缺失；页面展示 CP/AWD 与氮肥梯度的产量均值图。描述性结果显示总体均产 4701.2 kg/ha，CP 4688.4、AWD 4713.9 kg/ha；2019–2020 年 CP 在 80→200 kg N/ha 下由 4586.6 升至 5169.1 kg/ha，AWD 在 120 kg N/ha 最高（5321.4）后下降；2021–2022 年响应波动更大，提示需按裂区设计检验水分×氮肥交互。由于本机按要求未安装 R，正式混合模型、残差诊断和置信区间尚未运行，因此上述仅为探索性证据，不能写成等效或因果结论；数据最低氮 80 kg/ha、无零氮对照，不能计算 AE-N/RE-N/PE-N，也不能外推到宜施壮/宜品贡本地试验。
