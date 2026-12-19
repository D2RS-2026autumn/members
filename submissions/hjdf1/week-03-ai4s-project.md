---
assignment: week-03-ai4s-project
github: "hjdf1"
studentId: "2026303120504"
studentName: "张李锌"
title: "AI4S 项目：soybean-biocro-analysis"
submittedAt: "2026-12-19T14:53:03.000Z"
repositoryName: "soybean-biocro-analysis"
repositoryUrl: "https://github.com/hjdf1/soybean-biocro-analysis"
pagesUrl: "https://hjdf1.github.io/soybean-biocro-analysis/"
---

## 项目仓库

[hjdf1/soybean-biocro-analysis](https://github.com/hjdf1/soybean-biocro-analysis)

## 公开访问

[https://hjdf1.github.io/soybean-biocro-analysis/](https://hjdf1.github.io/soybean-biocro-analysis/)

## SKILL 与项目说明

利用仓库的示例数据，完成大豆光合作用、干物质分配、LAI 与产量相关数据的预处理、探索分析、统计评估、可视化和可复现研究结论，并验证官方脚本与结果的一致性。

复现来源为三篇论文及对应 GitHub 仓库：
- Matthews et al. (2022), in silico Plants：Soybean-BioCro 模型，cropsinsilico/Soybean-BioCro
- He & Matthews (2023), Field Crops Research：光合作用敏感性分析，cropsinsilico/Soybean-Sensitivity
- He et al. (2024), in silico Plants：BioCro-ePhotosynthesis 耦合模型，Matthews-Research-Group/BioCro-ePhotosynthesis
2. Skill 的工作流设计

Skill 定义在 hjdf1/soybean-biocro-analysis，核心流程为：
1. 资源校验：检查本地官方仓库、脚本、数据文件、子模块与 R 环境；缺失文件不得臆造，必要时查询网页版 GitHub。
2. 数据预处理：统一生物量、LAI、天气和 RDS 输出的时间与器官命名，处理生长季切片、缺失值、单位及模型—观测器官对应关系。
3. EDA 与质量检查：检查缺失、重复、负值和覆盖范围，输出分组统计、轨迹、相关性与观测—模拟对比。
4. 统计与复现：复用官方归一化加权 MSE/RMSE、calc_difference、Vcmax/Jmax 敏感性网格、ePhotosynthesis 情景对比和 1000 次 Bootstrap。
5. 可视化与结论：生成出版级图表，并依据计算表格、误差指标、效应量和不确定性区间形成结论。
6. 工作流留痕：保存分析脚本、参考数据、官方调用记录、图表、CSV 和网页报告。
3. 调用 Skill 完成分析与可视化的过程
- 下载并校验三个官方仓库的示例数据，安装 R 4.6.2 及所需 CRAN 包。
- 在独立副本中运行官方 run_fig1.R、run_fig2.R、run_fig4.R、plot_FigS1.R 和 plotting_barplot.R，避免覆盖原始仓库文件。
- 运行主分析脚本 run_analysis.R，完成 SoyFACE 观测、天气、BioCro standalone、ePhotosynthesis 日输出、敏感性 RDS 和 Bootstrap 数据的处理。
- 生成 14 张图、29 张统计表，整理成中文报告并部署到 GitHub Pages；工作流记录见 WORKFLOW_LOG.md。
4. 核心结果
- 观测 CO₂ 效应：elevated CO₂ 下 2002、2004、2005、2006 年最终总地上部生物量提高 5.98%、17.88%、13.78%、25.03%；2004–2006 年最终 LAI 提高 5.78%–39.27%，Pod 响应存在年际差异。
- 模型拟合：BioCro standalone（372 ppm）对 Seed 拟合最好（R²=0.923，RMSE=0.519 Mg/ha），Stem R²=0.908、TotalAbove R²=0.883；Leaf（0.660）和 LAI（0.640，RMSE=1.423）存在低估。
- ePhotosynthesis 增益：PGK-PRK 相对 Wildtype 在四个年份使种子产量提高 6.24%–7.33%，累计冠层同化提高 5.30%–6.25%；2006 年种子产量由 5.417 提高到 5.793 t/ha。
- Vcmax/Jmax 敏感性：Vcmax/Jmax 各 +20% 时，Pod 在 CO₂=400/800/1000 ppm 下分别提高 3.03%、1.84%、1.60%；高 CO₂ 下增益递减，Jmax=1.5 倍通常是网格最优边界。
- Bootstrap 稳健性：CO₂=400 ppm 下最终 Pod 质量提高 3.35%（95% CI 1.46%–4.94%），最大 LAI 提高 6.40%（5.53%–7.25%）；阳叶 An +5.55%，阴叶 An −3.76%，体现冠层自遮阴权衡。
