---
assignment: week-03-ai4s-project
github: "Zhao-vi"
studentId: "2026303120514"
studentName: "赵伟芬"
title: "AI4S 项目：phosphogypsum-ai4s"
submittedAt: "2026-12-18T13:52:33.000Z"
repositoryName: "phosphogypsum-ai4s"
repositoryUrl: "https://github.com/Zhao-vi/phosphogypsum-ai4s"
pagesUrl: "https://zhao-vi.github.io/phosphogypsum-ai4s/"
---

## 项目仓库

[Zhao-vi/phosphogypsum-ai4s](https://github.com/Zhao-vi/phosphogypsum-ai4s)

## 公开访问

[https://zhao-vi.github.io/phosphogypsum-ai4s/](https://zhao-vi.github.io/phosphogypsum-ai4s/)

## SKILL 与项目说明

1. 科研需求与数据来源：面向磷石膏资源化研究，基于 NCBI PubMed E-utilities 官方 API 检索 2015–2026 年文献，获取 582 条匹配记录中的前 100 条真实题录和摘要 XML，人工筛选得到 65 篇直接资源化相关文献。

2. 自建 SKILL：在 `skills/solid-waste-literature-database/SKILL.md` 中定义文献筛选台账、结构化观测数据库、证据原句、来源定位、缺失值、质量等级、校验规则与研究结论边界，并提供初始化、校验和概览脚本。

3. 调用与分析：实际调用该 SKILL 初始化数据库并运行校验与概览，结果包含 100 条筛选记录、65 条观测、0 错误、0 警告；随后使用 Python 标准库构建数据库并完成路线分布、年度趋势、研究类型、证据覆盖率和研究空白分析，生成 JSON、CSV、SVG 图表、Markdown 报告和交互式 GitHub Pages 页面。

4. 核心结果：非综述研究主要集中在道路与岩土工程 11 篇、水泥与胶凝材料 10 篇、建筑建材 8 篇和矿山充填 8 篇；摘要中性能/技术、环境相关、经济性、标准/测试方法覆盖率分别为 89.2%、78.5%、30.8%、6.2%；48 条非综述记录中仅 1 条在摘要中明确给出中试或工业规模。结论明确限制为摘要级证据图谱，不进行跨条件实验数值合并或技术路线优劣排序。
