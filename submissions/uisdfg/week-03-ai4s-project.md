---
assignment: week-03-ai4s-project
github: "uisdfg"
studentId: "2026303120531"
studentName: "宋梦楠"
title: "AI4S 项目：vegan-official-example-analysis"
submittedAt: "2026-12-15T16:08:33.000Z"
repositoryName: "vegan-official-example-analysis"
repositoryUrl: "https://github.com/uisdfg/vegan-official-example-analysis"
pagesUrl: "https://uisdfg.github.io/vegan-official-example-analysis/"
---

## 项目仓库

[uisdfg/vegan-official-example-analysis](https://github.com/uisdfg/vegan-official-example-analysis)

## 公开访问

[https://uisdfg.github.io/vegan-official-example-analysis/](https://uisdfg.github.io/vegan-official-example-analysis/)

## SKILL 与项目说明

本项目围绕蝶豆（*Clitoria ternatea*）作为绿肥对土壤氮磷钾及微生物群落的影响开展方法学建设。已有研究表明，蝶豆能够固氮，残体可释放 N、P、K，但同时在真实翻压条件下测定土壤 NPK、扩增子群落并整合农艺效应的研究仍然有限。因此，项目先建立可复现的 Skill，再利用官方示例数据完成 microeco 与 vegan 分析。

一、科研需求与复现来源

科研需求包括：扩增子预处理、分类、多样性和差异丰度；绿肥分解、N/P/K 释放、氮平衡和后作响应；微生物组与土壤 N/P/K 的关联整合。为保证可核查，自建 Skill 依据 [GreenManureR 0.1.0](https://github.com/cran/GreenManureR)、[QIIME 2 官方扩增子教程](https://amplicon-docs.qiime2.org/en/stable/tutorials/gut-to-soil/)和 [microeco 2.5.0 官方教程](https://chiliubio.github.io/microeco_tutorial/)；后续验证依据 [Nature Protocols 的 microeco 工作流](https://doi.org/10.1038/s41596-025-01239-4)及 [vegan 2.7-8 官方文档](https://cran.r-project.org/web/packages/vegan/refman/vegan.html)。分析固定软件版本和官方示例参数，不使用文档外的函数或参数。

二、自建 SKILL 的工作流设计

Skill 名为 `green-manure-amplicon-analysis`，安装在个人技能目录 `C:\Users\86182\.codex\skills\green-manure-amplicon-analysis`。设计遵循官方方法可追溯、工具边界明确、输入输出可验证、结论与证据匹配四项原则。QIIME 2 用于 FASTQ 导入、引物处理、DADA2、分类学、多样性和差异丰度；GreenManureR 仅用于分解、养分释放、氮平衡和后作效应；微生物相关关系不能直接解释为因果关系。工作流依次为：冻结样点、分组和元数据；检查软件与数据完整性；开展扩增子预处理和群落分析；使用 GreenManureR 分析农艺过程；按样本 ID 整合两类结果；根据效应量、显著性和不确定性撰写结论。Skill 还包含环境检查、元数据验证、项目初始化、固定版本源码及溯源规范。需要说明，初始 Skill 主要封装 QIIME 2 与 GreenManureR；microeco 和 vegan 分析是在同一复现规范下，依据各自官方示例通过本地 R 脚本完成。

三、分析与可视化过程

项目在用户目录安装 R 4.6.2，并在项目内建立隔离 R 库，安装 microeco 2.5.0、vegan 2.7-8 及统计、绘图和机器学习依赖，保存 `sessionInfo()`。microeco 使用内置 90 个湿地土壤样本、13,628 个 ASV，过滤后保留 13,296 个 ASV，抽平至每样本 10,000 reads，完成 Alpha 多样性、Bray-Curtis NMDS、PERMANOVA、PERMDISP、门属组成、Venn、LEfSe、Wilcoxon、随机森林、db-RDA、envfit、Mantel 检验和分类建模。vegan 使用内置 `varespec` 与 `varechem`：24 个样点、44 个分类单元、14 个环境变量，按官方示例将前 16 个样点设为 grazed、后 8 个设为 ungrazed，完成数据检查、Hellinger 与 Wisconsin 转换、多样性检验、NMDS、`adonis2`、ANOSIM、`betadisper`、`envfit`、CCA 和方差分解。分析输出 Markdown、内嵌图片 HTML、CSV、PNG、RDS、脚本及 ZIP；vegan 结果已上传至 [uisdfg/vegan-official-example-analysis](https://github.com/uisdfg/vegan-official-example-analysis)。

四、主要结论

microeco 演示中，ASV 适用 Alpha 指标经校正后无稳健组间差异；PERMANOVA 为 `R²=0.2066、F=11.33、p=0.001`，PERMDISP 为 `p=0.014`，说明群落结构与离散度均存在差异；三组共享 7,023 个 ASV，占保留 ASV 的 54.1%；LEfSe 首位标志物分别为 CW 的 Proteobacteria、IW 的 Acidobacteria 和 TW 的 Bacteroidetes；随机森林准确率 95.83%，但测试集仅 22 个样本。vegan 演示中，PERMANOVA 为 `R²=0.2563、F=7.582、p=0.001`，ANOSIM 为 `R=0.448、p=0.001`；grazed 组离散度更高，平均距离 0.3926 对 0.2706；`envfit` 显示 Humdepth、Mn、Al、Fe、Mg、Ca 和 pH 显著；CCA 解释 50.2% 的惯量，调整 `R²=0.3249`，Al、P、K 及交互项显著；方差分解中各唯一组分均不显著，反映变量共变和样本量限制。官方 `betadisper`、ANOVA、Tukey 及 CCA 惯量和特征值均得到精确复现。总体来看，项目验证了 Skill 和官方流程的完整性，但两套演示均为软件内置生态示例，不能替代真实蝶豆绿肥试验，也不能直接形成因果结论。
