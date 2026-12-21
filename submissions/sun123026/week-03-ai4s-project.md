---
assignment: week-03-ai4s-project
github: "sun123026"
studentId: "2026303120503"
studentName: "孙仕博"
title: "AI4S 项目：agriwaste-substrate-research"
submittedAt: "2026-12-17T16:15:24.000Z"
repositoryName: "agriwaste-substrate-research"
repositoryUrl: "https://github.com/sun123026/agriwaste-substrate-research"
pagesUrl: "https://sun123026.github.io/agriwaste-substrate-research/"
---

## 项目仓库

[sun123026/agriwaste-substrate-research](https://github.com/sun123026/agriwaste-substrate-research)

## 公开访问

[https://sun123026.github.io/agriwaste-substrate-research/](https://sun123026.github.io/agriwaste-substrate-research/)

## SKILL 与项目说明

科研需求与文献来源：农林废弃物基质化替代泥炭的瓶颈不在资源量，而在腐熟度与盐分（EC）阈值。NY/T 2118-2012 要求育苗基质 1:10 浸提 EC 为 0.1–0.2 mS/cm，NY/T 525-2021 要求 GI≥70%，而文献多以 GI 80%–85% 判为完全腐熟，存在明显标准落差。以 Crossref 1995–2026 年 16 组检索式获取的 2,536 条题录（937 种期刊）和 20 条 CNKI 题录为文献来源，并参考 FAO 泥炭地碳储量报告、PLOS ONE 2022 年废弃物堆肥替代泥炭育苗试验等。

自建 skill 工作流的设计
工作流文件组织为“主技能文件 + 按需参考手册”的渐进式结构：
SKILL.md：触发范围、六阶段工作流、证据纪律与输出规范；
references/research-design-and-analysis.md：试验设计、对照选择、取样指标、统计模型与常见陷阱；
references/evidence-literature-and-writing.md：检索式、证据矩阵、综述骨架与中英学术写作；
同时提供 Codex 版与 DeepSeek Harness（DSH）目录包，DSH 版增加了 whenToUse、user-invocable 等字段与按需读取参考资源的规则。
六阶段流程为：

锚定核心科学问题；
课题构思与试验架构；
文献溯源与综述搭建；
学术文本打磨；
数据、猜想与创新挖掘；
输出规范与质量检查。
其设计上有三个重点：

阶段路由：先判断用户材料处于哪个阶段，只补充缺失前提，不为了形式完整而重做已完成阶段；
证据纪律：区分“已证实事实 / 领域共识 / 合理推断 / 待验证假设”，禁止编造文献、DOI、数据或统计结果；
边界意识：明确区分“一次性腐熟产物作为基质”和“基质内原位持续腐殖化”，并区分相关性与因果、含量与生物有效性、腐熟与基质适用性、短期响应与长期效应。
调用方式：DSH 中输入 /agriwaste-substrate-research，Codex 中使用 $agriwaste-substrate-research。调用时提交原料、预处理或堆肥条件、拟用作物与配比、已有数据或图表、当前目标和输出方式即可。skill 本身负责科研问题路由、证据约束、输出结构和结论边界；具体检索、计算和绘图由模型调用的检索与 Python 脚本工具完成，而不是由 skill 预先编造结果。

调用 skill 完成分析与可视化的过程
结合项目已有的文献图谱分析工作，整个过程可还原为：

数据获取与清洗：以 Crossref 1995–2026 年题录为语料，用 16 组题名检索式采集、去重，得到 2,536 条记录，涉及 937 种期刊；另取 20 条 CNKI 题录作对照样本。
概念抽取：针对关键词字段缺失问题，构建 43 个中英文概念词典，对题名和摘要做正则匹配。
共现建模：同一文献命中两个概念即记一次共现，形成概念共现网络。
网络与聚类可视化：采用力导向布局、谱聚类划分社区，并以模块度择优；保留 41 个高频概念、254 条共现边，模块度为 0.125。
时间维度与突现分析：统计年度分布、期刊分布和高频概念，识别近十年的相对上升主题。
证据解释与输出：把图谱发现与原有四个研究问题对应，形成图谱报告、可交互网络页面、Excel 数据表与高清图件。
相应产物包括 堆肥腐熟度_文献图谱报告.docx、文献概念网络_交互版.html 以及 data/literature_map.xlsx、figures/network.png、trend.png 等。

主要结论：图谱形成堆肥腐殖化与气体排放、基质理化与植物响应、育苗/抑病/蚯蚓粪、材料替代与氮素固持四个社区。“彻底腐熟”是多风险联合代理而非唯一路径，风险呈剂量—响应关系；未完全腐熟物料在特定条件下也可促生抑病。据此提出部分腐熟窗口、原位腐殖化效应和至少 3 个时间节点三条可检验命题，下一步由“最高替代比例”转向“腐熟度—EC 双阈值”，以 1:10 EC、GI 和幼苗生物量为判定指标，并对标 NY/T 2118-2012 与 NY/T 525-2021。局限：CNKI 仅 20 条样本，图谱为探索性证据。
