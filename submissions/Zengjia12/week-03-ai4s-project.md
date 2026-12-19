---
assignment: week-03-ai4s-project
github: "Zengjia12"
studentId: "2026303120541"
studentName: "曾佳"
title: "AI4S 项目：ai4s-straw-return"
submittedAt: "2026-12-19T13:17:18.000Z"
repositoryName: "ai4s-straw-return"
repositoryUrl: "https://github.com/Zengjia12/ai4s-straw-return"
pagesUrl: "https://zengjia12.github.io/ai4s-straw-return/"
---

## 项目仓库

[Zengjia12/ai4s-straw-return](https://github.com/Zengjia12/ai4s-straw-return)

## 公开访问

[https://zengjia12.github.io/ai4s-straw-return/](https://zengjia12.github.io/ai4s-straw-return/)

## SKILL 与项目说明

一、科研需求与复现文献来源
农学试验样本有限，秸秆还田效应又受土壤与还田方式影响，Meta 分析因此成为综合证据的主要手段，其结论由 k、效应量、置信区间、τ²、I²、Q 等大量数字支撑，难点在于让每个数字可追溯、可复核。为此我自建可复用的 AI4S 工作流技能 ai4s-research-repro，用真实论文完成 R→Python 跨语言复现、数字级校验、图表生成与在线发布。
复现对象为 Lin & Dong (2026)《Straw return raises soil organic carbon and modestly increases maize yield on purple-soil sloping croplands of the Sichuan Basin: a meta-analysis》（投稿 Soil Use and Management），聚焦四川盆地紫色土坡耕地，与本人秸秆还田研究方向一致。数据与作者参考输出来自 Zenodo（DOI 10.5281/zenodo.25125597，v1.1，CC-BY-4.0），含产量数据（9 项试验）、总碳数据（5 项试验）、R 代码（metafor 5.2.1）与结果表。其同时具备原始数据、参考输出与开放许可，可逐值核对。
二、自建 SKILL 的工作流设计
技能装于项目级 .workbuddy/skills/，通过 quick_validate 校验。设计思路是“先写验收单锁定指标与容差，再让每步产出可检查证据”，分六阶段：①定义目标：列 32 个分析行，预设容差（效应与 CI ≤0.005 百分点，τ²/I²/Q ≤1%）与口径边界，后续不改；②溯源审计：登记解压文件 SHA-256、字节数与行数，并检查数据缺失与量纲；③统计引擎（meta_models.py）：DL/REML/FE、留一法、REML 元回归与 QM、预测区间、CR2 方差，统一以 (exp(b)−1)×100 换算百分比；④校验闸门（verify.py）：逐行比对参考输出，判 PASS/WARN/FAIL/REF_ONLY；不能精确复现的项标为 reference-only，不能当作通过处理；⑤可视化（viz_style.py）：统一配色、字体回退与 PNG 300 dpi + SVG 导出；⑥封装发布：采用固定目录约定，生成单页无外链报告，由 Actions 自动部署并在云端重跑。技能另附统计与可视化规范及反面清单（如 log 尺度误换算、Q 值混用、把拟合均值区间当预测区间），换论文只需替换输入与验收单
三、调用 SKILL 完成分析与可视化的过程
阶段 1–2：锁定 32 行验收单与口径边界，对解压的 22 个数据与代码文件登记哈希并做数据检查。
阶段 3–4：pipeline.py 重算全部模型并逐值比对，31 行 202 个数值 PASS、0 FAIL、0 WARN；效应与 CI 最大绝对偏差 0.0049 个百分点，τ²/I²/Q 最大相对偏差 0.08%。CR2 行 β=8.9262%、标准误 0.0362 亦独立复算一致；Satterthwaite 自由度未重新实现，按参考值登记 REF_ONLY 并说明。初版 REML 的 I² 计算方式与亚组设计矩阵有误，正是被逐值比对发现并修正。
阶段 5：figures.py 生成六张图（PNG+SVG）：产量森林图、SOC 森林图、留一法图、亚组拟合均值图、复现校验图、方差×3 敏感性图，图注标注 k、τ²、I²、QM、p。
阶段 6：build_site.py 生成单页报告（含方法、关键结果卡片、校验表、局限与复现命令）并部署至 GitHub Pages（zengjia12.github.io/ai4s-straw-return/）；Actions 的 Pages 发布与 Verify 重跑（断言 FAIL=0 且 PASS≥200）均成功，证明复现不依赖本机环境。
四、主要结论
① 还田显著增产：DL 合并效应 +8.63%（95% CI +2.13%~+15.53%，p=0.0085，k=9，I²=68.7%）；REML 与固定效应方向一致（+8.93%、+4.92%）。
② 增碳更强：SOC +28.74%（+16.34%~+42.45%，p<0.0001，k=5，I²=86.7%），约为增产幅度的 3.3 倍。
③ 稳健但有边界：留一法、方差×3 下均显著，但产量 95% 预测区间 −9.2%~+30.0% 跨 0，新点位增产方向仍不确定；异质性集中于 Renshou（占 Q 的 76%）；覆盖高于非覆盖（p=0.030）但仅 2 项试验，三类间不显著（p=0.129），只作假设。
方法学上，202 个数字对齐证明跨语言复现可行，残余偏差源于 I² 定义、设计矩阵等细节，说明数字级校验必不可少。对本试验：现有证据多基于 9 项与 5 项试验，且缺乏还田深度的定量比较，故设浅耕 15 cm 与深耕 30 cm，除油菜产量外同步测定有机碳、容重与团聚体，完整记录还田量、方式与时间，为后续合并分析储备数据，外推到其他土壤时需谨慎。
