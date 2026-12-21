---
assignment: week-03-ai4s-project
github: "cjh129"
studentId: "2026303120568"
studentName: "陈嘉豪"
title: "AI4S 项目：trichoderma-temperature-reproduction"
submittedAt: "2026-12-20T02:29:06.000Z"
repositoryName: "trichoderma-temperature-reproduction"
repositoryUrl: "https://github.com/cjh129/trichoderma-temperature-reproduction"
pagesUrl: "https://cjh129.github.io/trichoderma-temperature-reproduction/"
---

## 项目仓库

[cjh129/trichoderma-temperature-reproduction](https://github.com/cjh129/trichoderma-temperature-reproduction)

## 公开访问

[https://cjh129.github.io/trichoderma-temperature-reproduction/](https://cjh129.github.io/trichoderma-temperature-reproduction/)

## SKILL 与项目说明

科研需求是围绕资源利用与植物保护专业，选取一篇数据可公开核验的真实论文完成透明、可重复的数据分析。本次复现文献为 Di Lelio 等发表于 Frontiers in Plant Science（2021）的“Temperature Differentially Influences the Capacity of Trichoderma Species to Induce Plant Defense Responses in Tomato Against Insect Pests”，论文 DOI：10.3389/fpls.2021.678830；原始数据来自 Zenodo，DOI：10.5281/zenodo.7875721。

项目基于自建的 data-analysis-skill，将科研数据分析设计为五步闭环工作流：首先明确科学问题、分析单位、时间范围与主要指标；其次读取 README、数据字典和原始文件，进行字段画像与质量检查；再根据比较、关系或验证问题选择统计方法；随后用替代分母、不同序列或简单基线进行稳健性验证；最后分别报告观察证据、分析推断、数据局限和超出证据的建议，并保存可重跑代码及输出。

调用 SKILL 后，首先对包含多幅图表的 Excel 工作簿进行画像，识别其非规则排版、混合表头、重复均值行和多块数据合并问题，并将菌丝生长、土壤 CFU、成虫寿命、产卵量、蚜虫繁殖及存活表转换为整洁长表。随后核查行粒度、样本量、单位、缺失值和内部一致性，使用单因素 ANOVA、Tukey 校正、Kruskal-Wallis 和 Mantel-Cox log-rank 进行统计，并补充 eta-squared、Hedges’ g、95%区间和原始重复值分布。针对存活表中“死亡数”和“存活数下降量”不一致的问题，分别采用两套序列进行敏感性分析，没有静默修改原始数据。最终生成统计表、论文值与重算值逐项对照表、3 组复现图、自动测试及公开网站，6 项自动测试全部通过。

主要结论支持论文的核心生物学判断：木霉菌生防表现存在温度逆向选择，20°C 时 Trichoderma atroviride P1 表现更强，25°C 时 T. afroharzianum T22 表现更强。72 h 时，20°C 下 P1 与 T22 的菌丝生长分别为 90 mm 和 64 mm，ANOVA F(1,6)=405.60；25°C 下 T22 与 P1 分别为 90 mm 和 74 mm，F(1,6)=76.80，9 个菌丝生长统计量全部与论文一致。土壤定殖、斜纹夜蛾寿命与繁殖力也呈相同温度反转趋势。可靠性核验中，36 项可核对统计量有 20 项在1%误差内一致，16 项不一致，主要集中在存活曲线 log-rank 检验；公开工作簿还存在死亡计数冲突、论文正文与作者统计表不一致及 qRT-PCR 标签不完整等问题。因此项目明确区分“结论得到支持”与“全部数值完全复现”，避免把无法由公开数据推出的结果标记为成功。全部材料已公开于 https://cjh129.github.io/trichoderma-temperature-reproduction/ 。
