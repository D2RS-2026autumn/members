---
assignment: week-03-ai4s-project
github: "5114myx"
studentId: "2026303120549"
studentName: "满月薪"
title: "AI4S 项目：crystal-pomelo-ai4s"
submittedAt: "2026-12-19T13:26:24.000Z"
repositoryName: "crystal-pomelo-ai4s"
repositoryUrl: "https://github.com/5114myx/crystal-pomelo-ai4s"
pagesUrl: "https://5114myx.github.io/crystal-pomelo-ai4s/"
---

## 项目仓库

[5114myx/crystal-pomelo-ai4s](https://github.com/5114myx/crystal-pomelo-ai4s)

## 公开访问

[https://5114myx.github.io/crystal-pomelo-ai4s/](https://5114myx.github.io/crystal-pomelo-ai4s/)

## SKILL 与项目说明

1. 科研需求与文献来源：围绕水晶蜜柚（Citrus maxima）“采后汁胞粒化与果实品质”问题，复现 Yang 等（2025，Postharvest Biology and Technology 230:113831，DOI: 10.1016/j.postharvbio.2025.113831）关于关溪蜜柚花粉异花授粉缓解水晶蜜柚采后粒化的核心统计与图表。公开补充材料 S1 提供 0、50、80 d 的 235 个差异代谢物组均 LC-MS 峰面积、p 值、VIP 和方向。

2. 自建 SKILL：在 skills/crystal-pomelo-metabolomics/SKILL.md 中按官方 skill-creator 结构定义了任务目标、输入字段规范、峰面积/差异代谢物提取、log2FC 与方向核验、探索性代谢模块注释、Kruskal–Wallis、Holm 校正 Mann–Whitney、图表规范、QA 门禁、证据边界及输出合同；references 中单独记录论文复现协议和数据字典。该 SKILL 已通过官方 quick_validate.py 校验。

3. 调用 SKILL 与可追溯性：实际调用 $crystal-pomelo-metabolomics，由 extract_supplement.mjs 解析补充材料 DOCX，由 analyze.mjs 生成 235 行清洗数据、时间/模块/标志物汇总、统计检验和 QA 报告；workflow/invocation_record.json 与 analysis/results/analysis_run_log.md 记录调用命令、Node 版本、输入哈希、输出清单和结果。npm run analyze → build → test → verify 全部通过，8 项单元测试通过，42 个必需文件通过完整性检查。

4. 核心结果：补充表共 17（0 d）+42（50 d）+176（80 d）=235 行；T 对 CK 在 0/50/80 d 分别为 15↑/2↓、36↑/6↓、70↑/106↓，三时点 log2FC 分布差异显著（Kruskal–Wallis H=38.006，df=2，p=5.585×10⁻⁹）。80 d 苯丙烷/木质素模块 18/23 下调，中位 log2FC=−1.89；类黄酮模块 6/9 上调，中位 +1.72；糖类模块 9/14 上调，中位 +0.75。Ferulic Acid 为 −4.47，3-O-p-Coumaroylquinic acid 为 −4.29；Kaempferol 3-O-robinobioside 为 +2.27，Lonicerin 为 +2.29，D-Glucose 为 +1.40，Fructose 为 +1.74。结合论文报告的 54 个木质素相关 DEG 中 49 个（90.7%）在 T 果实中下调，以及 CK 在 80 d 明显粒化而 T 粒化延迟，复算与文献结论方向一致。

5. 可视化与证据边界：项目产出 6 张带证据标签的图，并在 GitHub Pages 提供 235 点交互火山图、时间/方向/模块/关键词筛选、表格联动、当前结果 CSV 下载、PCA 分组切换和关键标志物跳转；桌面端与 390 px 手机端均已在线验收。由于补充表只有组均值，没有重复样本、完整约 2 万特征矩阵、SSC/TA/硬度等果实表型或 RNA-seq counts，Fig. 2 采用公开图栅格近似数字化，Fig. 3 转绘公开截距，Fig. 4 为 235 行补充表复算，Fig. 5 用模块证据图替代未公开的 KEGG GeneRatio，Fig. 6 为文献结论与复算代谢物的机制摘要；峰面积只作为相对 MS 响应，不写成绝对浓度或实际甜度。
