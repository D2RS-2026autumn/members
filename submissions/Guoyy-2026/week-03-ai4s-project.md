---
assignment: week-03-ai4s-project
github: "Guoyy-2026"
studentId: "2026303120566"
studentName: "郭亚凤"
title: "AI4S 项目：digitalskill"
submittedAt: "2026-12-15T10:40:53.000Z"
repositoryName: "digitalskill"
repositoryUrl: "https://github.com/Guoyy-2026/digitalskill"
pagesUrl: "https://guoyy-2026.github.io/digitalskill/"
---

## 项目仓库

[Guoyy-2026/digitalskill](https://github.com/Guoyy-2026/digitalskill)

## 公开访问

[https://guoyy-2026.github.io/digitalskill/](https://guoyy-2026.github.io/digitalskill/)

## SKILL 与项目说明

一、科研需求与文献来源

自建的 soil-tree-nutrient-analysis Skill 已形成组成数据转换、排序分析、分组检验、可视化与谨慎结论生成流程，但此前主要使用 vegan 自带示例数据，缺少真实科研数据验证。因此，本案例选择公开提供样本级数据的马铃薯叶片离子组研究：

Coulibali 等，Cultivar-specific nutritional status of potato (Solanum tuberosum L.) crops，PLOS ONE，2020，DOI：10.1371/journal.pone.0230458。

该研究公开了 12,991 条观测，涵盖 N、P、K、Ca、Mg、品种、成熟期、试验编号和市场产量，并公开了 MIT 许可的 R 代码及结果表。原文使用 CLR、Aitchison 距离、PCA 和组成扰动，与自建 Skill 高度契合。数据没有独立土壤或环境协变量，因此不虚构 varpart() 和 envfit()。

二、Skill 工作流设计

Skill 将分析约束为“审计—转换—检验—验证—报告”闭环：检查缺失值、零值、单位与重复层级；使用 Aitchison-KNN 插补，参数为 k=6、种子 628125；由五种元素与填充值 Fv=100-ΣN,P,K,Ca,Mg 构成六部分组成；执行 CLR 与 vegan::rclr 一致性检验；按品种内 65% 产量分位数划分高产与低产；筛选盛花初期 10%、离子组完整并排除试验 2 的样本；对样本数不少于 20 的品种使用 sign1 审计多变量离群点；最后完成品种中位数、DBSCAN、PCA、稳健 Aitchison PERMANOVA 和 betadisper。所有结果必须附带样本数、变换、距离、统计量、p 值、随机种子、软件版本及限制说明。

三、分析与可视化过程

复现脚本独立重做了插补、CLR、产量分层、离群点筛选、DBSCAN、PCA、true-negative 参考均值和扰动向量。最终分析集包含 3,382 条样本和 47 个品种；高产样本由 1,334 条经 144 个离群点剔除后剩余 1,190 条。为避免把同品种重复观测当作独立样本，Skill 扩展分析以 47 个品种中心为单元，使用稳健 Aitchison 距离进行成熟期 PERMANOVA，并同步执行离散度检验。

产出包括 PCA 排序及载荷图、品种 CLR 热图、成熟期离散度图和扰动向量图。网页进一步提供 1,190 个 PCA 点按成熟期筛选及悬停查询、47 个品种的搜索排序表、17 项复现核对表和全部代码、数据与结果下载。报告已部署至 https://guoyy-2026.github.io/digitalskill/。

四、主要结论
1. 插补与 CLR 实现精确复现，与作者公开结果最大误差为 0 或处于浮点精度范围。
2. 品种 CLR 中位数、S3 参考均值、高产样本和离群点数量均与公开基准一致。
3. DBSCAN 仅形成 1 个非噪声簇，未发现多个明确的品种离子组群。
4. PCA 前两轴解释 39.34% 和 31.73%，累计 71.07%；PC1 主要体现 K 与 Mg 的反向关系，PC2 主要体现 P 与 Ca 的反向关系。
5. 47 个品种中心的成熟期 PERMANOVA 为 R²=0.0989、`F=1.15`、`p=0.313`，离散度检验 p=0.867，未检出成熟期组间差异。
6. 论文正文与作者当前公开输出在试验数、低产均值、true-negative 数量和扰动距离方面存在版本差异，本案例如实记录，未伪装为完全一致。
7. 结果只证明组成统计流程和相关结构，不支持元素缺乏诊断、因果解释或施肥推荐，满足 Skill 的证据边界要求。
