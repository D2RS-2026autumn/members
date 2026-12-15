---
assignment: week-03-ai4s-project
github: "Guoyy-2026"
studentId: "2026303120566"
studentName: "郭亚凤"
title: "AI4S 项目：digitalskill"
submittedAt: "2026-12-15T10:47:23.000Z"
repositoryName: "digitalskill"
repositoryUrl: "https://github.com/Guoyy-2026/digitalskill"
pagesUrl: "https://guoyy-2026.github.io/digitalskill/"
---

## 项目仓库

[Guoyy-2026/digitalskill](https://github.com/Guoyy-2026/digitalskill)

## 公开访问

[https://guoyy-2026.github.io/digitalskill/](https://guoyy-2026.github.io/digitalskill/)

## SKILL 与项目说明

前期自建的 soil-tree-nutrient-analysis Skill 已具备组成数据转换、排序分析、分组检验和可视化流程，但缺少真实科研数据验证。因此选择 Coulibali 等等人发表的 Cultivar-specific nutritional status of potato crops（PLOS ONE，2020，DOI：10.1371/journal.pone.0230458）。该研究公开了 12,991 条叶片离子组数据，包含 N、P、K、Ca、Mg、品种、成熟期、试验和产量信息，并公开了 MIT 许可的 R 代码，适合复现 CLR、Aitchison 距离、PCA 和组成分析。

Skill 工作流设计

Skill 按“数据审计—缺失处理—组成转换—样本筛选—统计检验—验证报告”设计：使用 Aitchison-KNN 插补；以五种元素和填充值 Fv 构成六部分组成；执行 CLR 与 vegan::rclr 一致性检验；按品种内 65% 产量分位数划分高产与低产样本；通过 sign1 审计多变量离群点；再进行品种中心分析、DBSCAN、PCA、稳健 Aitchison PERMANOVA 和 betadisper。没有土壤或环境矩阵，因此不虚构 varpart() 和 envfit()。

分析与可视化过程

复现脚本独立重做插补、CLR、离群点筛选、DBSCAN、PCA、true-negative 参考均值和扰动示例，并记录随机种子、软件版本和运行环境。最终分析集为 3,382 条样本、47 个品种；高产样本由 1,334 条剔除 144 个离群点后剩余 1,190 条。为避免伪重复，Skill 扩展分析以 47 个品种中心为独立单元检验成熟期差异。成果包括 PCA 排序与载荷图、品种 CLR 热图、离散度图和扰动向量图；网页支持 1,190 个 PCA 点筛选查询、47 个品种搜索排序及 17 项复现核对。

主要结论

插补、CLR、品种中位数、离群点数量和高产样本均与公开基准一致；PCA 前两轴分别解释 39.34% 和 31.73%，K 与 Mg、P 与 Ca 呈反向载荷关系；DBSCAN 仅形成 1 个非噪声簇，未发现多个明确品种群。成熟期 PERMANOVA 为 R²=0.0989、`F=1.15`、`p=0.313`，离散度 p=0.867，未检出组间差异。论文正文与作者当前公开输出存在版本差异，已如实记录；结果不支持元素缺乏诊断、因果解释或施肥推荐。
