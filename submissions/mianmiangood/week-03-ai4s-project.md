---
assignment: week-03-ai4s-project
github: "mianmiangood"
studentId: "2026303120553"
studentName: "王星越"
title: "AI4S 项目：microeco-amplicon-analysis-homework"
submittedAt: "2026-12-15T15:57:22.000Z"
repositoryName: "microeco-amplicon-analysis-homework"
repositoryUrl: "https://github.com/mianmiangood/microeco-amplicon-analysis-homework"
pagesUrl: "https://mianmiangood.github.io/microeco-amplicon-analysis-homework/"
---

## 项目仓库

[mianmiangood/microeco-amplicon-analysis-homework](https://github.com/mianmiangood/microeco-amplicon-analysis-homework)

## 公开访问

[https://mianmiangood.github.io/microeco-amplicon-analysis-homework/](https://mianmiangood.github.io/microeco-amplicon-analysis-homework/)

## SKILL 与项目说明

本项目自建了 Codex SKILL——microeco-amplicon-analysis。其设计采用“版本冻结—阶段路由—统计护栏—证据核验—报告交付”五部分：SKILL.md 规定适用边界、Audit 与新数据运行模式及统计规范；references/workflow.md 映射官方步骤、脚本、输出和已知限制；verify_project.调用 SKILL 的阶段路由，完成数据导入、污染过滤、稀释及多种归一化，核心 ASV、α/β 多样性、PCoA、PERMANOVA、ANOSIM、dbRDA、Mantel 等分析，以及 LEfSe、Beta 回归、多方法差异丰度和随机森林、Boruta、SVM、pH 回归，并生成统计表、图件和自包含 HTML 报告。收尾时实际调用 SKILL 的 Audit 模式完成核验：16 类关键路径通过，236 个输出文件存在，137/137 静态预期文件匹配，4 张图片、11 个表格和 12 个目录链接均通过检查。
主要结论：90 个样本中，土体、根际、内生菌 Shannon 均值分别为 7.048、6.292、2.977；根际 PERMANOVA 中施肥解释 30.97% 的群落变异，轮作解释 4.54%，交互解释 7.68%。施肥对 α 多样性的影响主要集中在内生菌；CK、NPK、NPKS 分别富集不同分类群，10 种 ASV 方法共同显著的交集为 51 个。PN、有效磷、硝态氮和含水量与群落结构较相关。属水平随机森林区分施肥处理的测试准确率为 91.67%，区分轮作为 58.33%，预测 pH 的测试 R² 为 0.5052。py 自动检查关键路径、输出数量、复现状态和 HTML；agents/openai.yaml 提供调用元数据。
