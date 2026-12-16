---
assignment: week-03-ai4s-project
github: "eeaecae"
studentId: "2026303120502"
studentName: "叶楚琦"
title: "AI4S 项目：skill"
submittedAt: "2026-12-16T09:09:23.000Z"
repositoryName: "skill"
repositoryUrl: "https://github.com/eeaecae/skill"
pagesUrl: "https://eeaecae.github.io/skill"
---

## 项目仓库

[eeaecae/skill](https://github.com/eeaecae/skill)

## 公开访问

[https://eeaecae.github.io/skill](https://eeaecae.github.io/skill)

## SKILL 与项目说明

科研需求：本项目面向材料表征中的粉末 X 射线衍射（XRD）分析需求，旨在将原始衍射数据的读取、预处理、峰参数计算和图谱绘制整合为可重复的工作流程，减少手工处理步骤，便于比较不同样品的衍射特征并生成报告或论文使用的图谱。

SKILL 工作流设计：以 XRD Analysis 为核心，设计“数据导入—平滑降噪—背景扣除—衍射峰识别—峰参数计算—多曲线可视化—结果导出”的分析流程。支持 CSV、TXT、XY、DAT 和 XRDML 格式，自动识别 2θ 与强度数据列，也可手动指定列名或列索引。脚本仅依赖 Python 标准库，无需安装 NumPy、SciPy 或 Matplotlib。

分析与可视化过程：调用时，先导入样品数据，采用 Savitzky–Golay 方法进行平滑，并选择 SNIP 或线性背景扣除；随后识别衍射峰，计算峰位、相对强度、半峰全宽（FWHM）及晶面间距 d，并基于 Scherrer 方程估算表观晶粒尺寸。针对多样品对比，通过归一化与垂直偏移生成 SVG 叠图，添加参考峰标注，辅助与标准卡片或已知物相进行对照，同时导出处理后数据、完整峰表和 JSON 摘要。

主要结论：该技能覆盖了常见 XRD 数据处理与可视化环节，可为样品间衍射特征比较和后续物相判断提供依据。具体分析结论仍需结合实测数据、辐射波长、参考卡片及仪器展宽等信息确认；Scherrer 计算结果应作为近似估算，不能直接等同于颗粒尺寸。
