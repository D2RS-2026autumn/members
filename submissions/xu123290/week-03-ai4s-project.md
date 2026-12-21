---
assignment: week-03-ai4s-project
github: "xu123290"
studentId: "2026303120539"
studentName: "徐进菊"
title: "AI4S 项目：compost-research-viz"
submittedAt: "2026-12-19T13:08:57.000Z"
repositoryName: "compost-research-viz"
repositoryUrl: "https://github.com/xu123290/compost-research-viz"
pagesUrl: "https://xu123290.github.io/compost-research-viz/"
---

## 项目仓库

[xu123290/compost-research-viz](https://github.com/xu123290/compost-research-viz)

## 公开访问

[https://xu123290.github.io/compost-research-viz/](https://xu123290.github.io/compost-research-viz/)

## SKILL 与项目说明

面向兼性堆肥科研中的三类核心需求：腐熟度预测、腐殖化过程与三维荧光—微生物关联分析、温室气体排放预测与减排优化。项目要求建立覆盖数据预处理、数据探索、统计分析、机器学习建模、可视化与结论输出的完整工作流，并确保方法、函数和命令遵循官方文档示例，不编造数据、结果或 API。真实复现对象为 Zhang 等发表于 Nature Food（2026）的堆肥机器学习研究，重点复现论文逐气体预测模型的 R² 比较结果（对应论文图 3 的模型性能部分），并将相同的多种子、十折交叉验证协议扩展到 Final GI 腐熟度预测。复现范围包括 NH₃-N、N₂O-N、CH₄-C、CO₂-C 四个气体目标及 Final GI，同时保留复现与论文之间的差异、软件版本依赖和未复现边界。
      在 [skills/compost-research-viz/SKILL.md](D:/Documents/ChatGPT/真实科研需求的 AI4S 数据分析与可视化项目/skills/compost-research-viz/SKILL.md) 中定义了堆肥科研分析与可视化规范，并同步安装至 Codex 用户技能目录，保证后续任务可以直接发现和调用。SKILL 明确了资源路径与项目根目录的解析规则，要求运行时记录 SKILL 路径、工作区路径、输入文件、输出目录及依赖版本；同时建立了数据校验、缺失值与重复值审计、防数据泄漏预处理、分组验证、探索性分析、模型比较、SHAP/置换重要性、三维荧光与微生物分析、温室气体多目标优化、证据分级结论、图表规范和 GitHub Pages 发布规范。SKILL 还内置经核验的官方文档索引，覆盖 scikit-learn Pipeline、ColumnTransformer、GroupKFold、置换重要性，DADA2、QIIME 2、microeco、staRdom、SHAP、pymoo、BoTorch 和 GitHub Pages 等官方示例。研究结论被要求严格区分为描述性、预测性、关联性、因果性和优化假设，每个数字必须能够追溯到计算结果文件，禁止把相关性、SHAP 或特征重要性直接表述为因果关系。
      过调用该 SKILL 生成并运行了 [run_tabular_workflow.py](D:/Documents/ChatGPT/真实科研需求的 AI4S 数据分析与可视化项目/skills/compost-research-viz/scripts/run_tabular_workflow.py) 和 [build_reproduction.py](D:/Documents/ChatGPT/真实科研需求的 AI4S 数据分析与可视化项目/analysis/nature_food_2026/build_reproduction.py) 等脚本，完成了数据清洗、缺失率审计、分布与偏度分析、Spearman 关联、共线性检查、训练测试划分、模型训练、置换重要性与 SHAP 解释、留出集预测诊断、证据约束结论及交互式图表生成。四个气体目标的本地最优 R² 分别为：NH₃-N 0.677（论文 0.630）、N₂O-N 0.760（论文 0.710）、CH₄-C 0.810（论文 0.770）、CO₂-C 0.853（论文 0.840）；同一协议扩展至 Final GI 后，CatBoost 的五种子平均 R² 为 0.412。通用工作流在公开 N₂O-N 数据上自动得到 Ridge 基线留出 R² 为 −8.207，并据此给出“当前线性基线尚不能证明稳定样本外预测能力”的结论，体现了结论由计算结果驱动而非预设正向结果。项目最终生成静态复现图、5 个交互式 ECharts 图表以及可下载的 JSON/CSV 指标与结论文件，并已发布至 GitHub Pages.
