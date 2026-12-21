---
assignment: week-03-ai4s-project
github: "huyufeng09"
studentId: "2026303120513"
studentName: "胡裕丰"
title: "AI4S 项目：ai4s-penguins-repro"
submittedAt: "2026-12-20T12:50:39.000Z"
repositoryName: "ai4s-penguins-repro"
repositoryUrl: "https://github.com/huyufeng09/ai4s-penguins-repro"
pagesUrl: "https://huyufeng09.github.io/ai4s-penguins-repro/"
---

## 项目仓库

[huyufeng09/ai4s-penguins-repro](https://github.com/huyufeng09/ai4s-penguins-repro)

## 公开访问

[https://huyufeng09.github.io/ai4s-penguins-repro/](https://huyufeng09.github.io/ai4s-penguins-repro/)

## SKILL 与项目说明

本项目聚焦 AI for Science 中的可复现科研数据分析，复现 Gorman、Williams 与 Fraser（2014，PLOS ONE 9(3): e90081，DOI: 10.1371/journal.pone.0090081）关于阿德利、帽带和巴布亚三种南极企鹅形态学性别体型二态性的结果，目标为论文 Table 2 的 18 个 Size Dimorphism Index（SDI）及摘要中的方向性结论。数据采用 CC0 公开的 palmerpenguins 官方仓库固定提交，主分析读取清洗版并与原始版核对。

自建 Skill 位于 skills/ai4s-repro-analysis/SKILL.md，明确规定任务目标、输入数据规范（科学问题、来源、结构、单位、缺失代码和公开许可）、论文复现与原始数据两条路线以及分析、绘图、质量门和输出格式，并附带隐私友好的表格审计工具和 SHA-256 运行存证工具。实际调用时，先在 analysis/analysis_log.md 冻结确认性方案与 18 个论文目标值，再按 Skill 的论文复现协议调用数据画像工具，并用无第三方依赖的 Node.js 脚本完成分析、绘图、建站和自动验证。

公开数据 344 行中有 11 行性别缺失，最终纳入 333 条完整病例（165 雌、168 雄）。结果显示：12/12 个物种×性状比较均为雄性均值更大（SDI 全为负）；排除体重后的综合二态性点估计为帽带 0.078 > 巴布亚 0.077 > 阿德利 0.064；纳入体重后阿德利与巴布亚约 0.10、帽带约 0.09，支持论文的定性结论。18 个 Table 2 值中，10 个在两位小数上完全一致、5 个绝对差不超过 0.01、3 个差异超过 0.01 且均涉及帽带，因此如实标记为“定性复现、数值部分复现”。项目还补充了分层 bootstrap 95% 区间、置换检验、原始版与清洗版交叉核对及局限性讨论，并将这些不确定性分析明确标为探索性扩展；公开数据完整样本 333 与论文报告 307 的版本差异也已披露。

成果包括 3 幅由结果直接生成的 SVG 图、交互探索器、机器可读 JSON/CSV、复现代码、分析日志与运行清单；35/35 项自动验证通过，已发布到 GitHub Pages：https://huyufeng09.github.io/ai4s-penguins-repro/ 。
