---
assignment: week-03-ai4s-project
github: "wwy0941"
studentId: "2026303120511"
studentName: "王文玉"
title: "AI4S 项目：create-and-examine-an-ai4s-skill"
submittedAt: "2026-12-16T13:54:37.000Z"
repositoryName: "create-and-examine-an-ai4s-skill"
repositoryUrl: "https://github.com/wwy0941/create-and-examine-an-ai4s-skill"
pagesUrl: "https://wwy0941.github.io/create-and-examine-an-ai4s-skill/"
---

## 项目仓库

[wwy0941/create-and-examine-an-ai4s-skill](https://github.com/wwy0941/create-and-examine-an-ai4s-skill)

## 公开访问

[https://wwy0941.github.io/create-and-examine-an-ai4s-skill/](https://wwy0941.github.io/create-and-examine-an-ai4s-skill/)

## SKILL 与项目说明

#复现文献来源

文献名：Phosphogypsum-based artificial substrate: A possible effective sustainable approach for waste valorization and vegetation restoration through physicochemical optimization

期刊：Environmental Technology & Innovation 41 (2026) 104774

DOI：10.1016/j.eti.2026.104774

网址：https://linkinghub.elsevier.com/retrieve/pii/S2352186426000313


#自建skill的工作流设计

设计思路与聊天记录：创建一个可以跟据提供的数据或信息画图的技能，要能画各种顶刊里的模型图那种的图，数据和信息必须严格遵守提供的， 或自行检索各大官方期刊文献和官方信息，不要乱编的或私人媒体的信息，同时，能复现前人的研究， 可以画各种科研图（等值区域图 / 分级统计图、填色等值线图 / 梯度热图、UpSet 图、堆叠柱状图、雷达图、等复杂的图像） 且对数据进行深度分析切可视化处理

设计需求：数据必须严格遵守、不能乱编或依赖私人媒体、能画各种复杂科研图、能复现前人研究、要深度分析


#调用skill完成分析与可视化的过程以及主要结论

过程：上传一篇文献，并让Codex使用创建好的skill复现文献中的核心图表与统计结论

AI工作流程：
1、完整检查论文正文、图注、表格和嵌入图像，确认 DOI、研究设计、统计方法与原始数据可获得性。
2、找到并验证 DOI 对应的 Elsevier 官方补充材料；记录下载地址、访问日期和 SHA-256。
3、初始化证据包，将补充表 S2–S8 转成 CSV；保留空字母、缺失值和不可计算字段。
4、重算 BAF、TF、处理前后变化率和相对 HQ 贡献，并与论文正文、Fig. 3 和 Table 3 交叉核对。
5、从嵌入位图固定刻度、色块和误差条，数字化 Fig. 4 生长数据，并明确标记为估计值。
6、生成六组图版，逐张目视检查；运行证据清单和最终文件验证。

交付结论：
1、T1–T7 是土壤梯度，PG/RM 同步下降；设计不能分离每个改良组分的独立因果作用。
2、T7 的六种底泥重金属均值均下降，T8 全部上升；Table 3 的 Cd 变化与表 S6 均值冲突。
3、按表 S6/S7 重算，Cd BAF >1 为 T3、T4、T6、T7，T5 为 0.60；正文将 1.11 归于 T5。
4、发芽率约从 51% 升至 88%；平均株高最高字母组是 T6–T7。
5、相对 HQ 贡献约 Cr 50.5%、As 37.1%，接近论文报告的 51% 和 38%。
6、数据支持生长与金属转移的取舍，不支持确定安全食用配方；PCA 缺少原始矩阵，不能重算。

最终产物：六组 PDF/SVG/360 dpi PNG、官方表提取 CSV、分析脚本、数字化数据、证据台账、完整中文报告和数值审计图。
