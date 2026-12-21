---
assignment: week-03-ai4s-project
github: "YX-0511"
studentId: "2026303120546"
studentName: "杨鑫"
title: "AI4S 项目：soil-ct-fertilization-ai4s"
submittedAt: "2026-12-19T13:20:46.000Z"
repositoryName: "soil-ct-fertilization-ai4s"
repositoryUrl: "https://github.com/YX-0511/soil-ct-fertilization-ai4s"
pagesUrl: "https://yx-0511.github.io/soil-ct-fertilization-ai4s/"
---

## 项目仓库

[YX-0511/soil-ct-fertilization-ai4s](https://github.com/YX-0511/soil-ct-fertilization-ai4s)

## 公开访问

[https://yx-0511.github.io/soil-ct-fertilization-ai4s/](https://yx-0511.github.io/soil-ct-fertilization-ai4s/)

## SKILL 与项目说明

本项目面向“不同施肥方式对土壤孔隙结构的影响”这一真实科研课题，以 Ding 等（2025，Communications Earth & Environment，DOI: 10.1038/s43247-025-02648-9）开放获取论文为主复现基准，复现其五个长期施肥试验点、Control/NPK/NPKM 三种处理的 Figure 1a–c 与 Table 1；并以 Yu 等（2018，European Journal of Soil Science，DOI: 10.1111/ejss.12513）的同步辐射 CT 与孔隙网络模型研究作为方法学锚点。

自建 SKILL 位于 skills/soil-ct-fertilization-pore-network/SKILL.md，并同步至官方仓库发现路径 .agents/skills/soil-ct-fertilization-pore-network/。SKILL 明确定义了三维 CT 二值掩膜清单规范、各向同性间距与预处理留痕、表面连通/孤立孔隙、C/I、连接概率、距离变换孔径、表层面积密度、骨架孔喉图、统计单元与显著性护栏、绘图证据分级、质量门禁和输出格式，并通过官方 quick_validate 校验。

实际调用该 SKILL 的 scripts/run_workflow.py --demo 驱动了数据核查、论文图表复现、合成孔网计算、网页数据生成和 33 项质量检查，调用记录保存在 logs/workflow_invocation.json。Figure 1 数值由出版社 PDF 矢量几何提取，Table 1 逐项精确转录；另构建 CK/NPK/NPKM 三个 96³ 确定性合成 CT 体验证连通域和孔网算法，所有合成输出均明确标记 synthetic。

主要结果：NPKM 相对 Control 的表面积密度在五站均显著提高，平均描述性增幅 +121.5%；LC、JX 距孔隙距离分别缩短 30.5% 和 28.1%；NPKM 在五站均显著提高 <30 µm 孔隙度。报告同时指出 JX 连接概率 NPKM 0.24 ab 与 Control 0.07 b 共享字母，不将其误写为显著提升。合成孔网中 NPK 的 C/I 最低（0.06）、连接概率最低（0.03）、交汇节点和环路为 0；NPKM 连接概率 0.69、19 个交汇节点、10 个独立环路。由于论文 Figshare 原始工作簿返回 HTTP 403，本项目未重建原始重复或伪造 ANOVA，结论严格区分精确表格、矢量数字化值和合成工作流验证。
