---
assignment: week-03-ai4s-project
github: "CJY777743"
studentId: "2026303120559"
studentName: "程君阳"
title: "AI4S 项目：fe-biochar-cotton-saline-alkali"
submittedAt: "2026-12-17T04:13:38.000Z"
repositoryName: "fe-biochar-cotton-saline-alkali"
repositoryUrl: "https://github.com/CJY777743/fe-biochar-cotton-saline-alkali"
pagesUrl: "https://CJY777743.github.io/fe-biochar-cotton-saline-alkali"
---

## 项目仓库

[CJY777743/fe-biochar-cotton-saline-alkali](https://github.com/CJY777743/fe-biochar-cotton-saline-alkali)

## 公开访问

[https://CJY777743.github.io/fe-biochar-cotton-saline-alkali](https://CJY777743.github.io/fe-biochar-cotton-saline-alkali)

## SKILL 与项目说明

一、科研需求与复现文献来源
选择复现已发表论文 Wang J 等（2025）Plant and Soil 516:2101–2120（doi:10.1007/s11104-025-07854-0）的核心图表与统计结论，研究问题是：铁改性生物炭（BC@Fe）是否比普通生物炭（BC）更有效地缓解棉花盐碱胁迫。原文声明原始数据需申请，故按作者汇总数据复现，并对每个数值标注来源与类型。

二、自建 SKILL 的工作流设计
在仓库 skills/fe-biochar-cotton-saline-alkali/SKILL.md 定义可复用工作流，配套 references/data-schema.md 规定输入规范。流程为：数据校验 → 按处理汇总 → 计算相对 CK 的效应量（Hedges' g、95% CI）→ 统计检验 → 绘图 → 报告。设置质量闸门：区分 raw/author_summary/digitized/simulated 四类溯源，不凭误差棒编造 p 值，鲜重记为 biomass 而非 yield，无 Fe-only 对照不宣称协同因果，相关性不作机理解释。

三、调用 SKILL 完成分析与可视化的过程
用自建 SKILL 驱动本次分析。示例数据落盘于 data/raw/ 三个 CSV（共 114 行），scripts/analyze.py 从 CSV 读入数据，产出 4 张结果表与 6 张图（fig01–fig06，可编辑 SVG + 300 dpi PNG）；scripts/build_site.py 将报告改编为含指标/处理交互筛选器的网页，并部署到 GitHub Pages。调用的输入、步骤、关键判断与产出逐步记录在 WORKFLOW_LOG.md。数据改为文件驱动后已重跑，结果表与改版前逐单元格一致。

四、主要结论
2% BC@Fe 相对 CK 使棉花鲜重 +288.8%、净光合速率 +130.3%（Hedges' g = 3.35）、叶片 Na⁺ −36.8%、土壤总盐 −36.6%、土壤 EC −39.0%，表明铁改性生物炭通过改善离子稳态与光合能力缓解盐碱胁迫。局限：论文无 Fe-only 对照，铁改性的贡献为关联性证据；盆栽鲜重不等于产量。

在线结果：https://cjy777743.github.io/fe-biochar-cotton-saline-alkali/
