---
assignment: week-03-ai4s-project
github: "smq-lyh"
studentId: "2026303120530"
studentName: "孙梦琪"
title: "AI4S 项目：ai-learning-notes"
submittedAt: "2026-12-16T12:45:17.000Z"
repositoryName: "ai-learning-notes"
repositoryUrl: "https://github.com/smq-lyh/ai-learning-notes"
pagesUrl: "https://smq-lyh.github.io/ai-learning-notes/"
---

## 项目仓库

[smq-lyh/ai-learning-notes](https://github.com/smq-lyh/ai-learning-notes)

## 公开访问

[https://smq-lyh.github.io/ai-learning-notes/](https://smq-lyh.github.io/ai-learning-notes/)

## SKILL 与项目说明

科研需求：面向污水处理过程中微生物群落（16S/ASV/OTU）与工艺运行数据的可复现分析，围绕 SVI、沉降性、出水水质和颗粒污泥稳定性等运行问题，建立遵循 EMBRACE 规范的统一工作流，覆盖数据审计、预处理、特征构建、探索性分析、可视化、分组或时间切分、模型比较、泄漏检查、结果解释和报告质控。
自建 SKILL：仓库中的 SKILL.md 定义了 wastewater-microbial-data-analysis，给出任务目标、输入数据要求、七步分析流程、质量检查标准和输出格式，并明确禁止捏造指标、对时间序列进行简单随机切分、在全数据上拟合预处理、把特征重要性当作因果结论等规则。references/workflow.md 和 references/data-schema.md 进一步规定操作步骤、数据契约、分组验证与泄漏控制，并附 EMBRACE 官方检查表和参考文献。
调用与成果：项目把 SKILL 转化为可执行工具：scripts/profile_dataset.py 生成数据审计与概览，scripts/eda_visualize.py 生成缺失情况、分布、相关性、时间序列、分组比较和微生物组成等图表，scripts/embrace_checklist.py 生成逐节 EMBRACE 检查清单与证据目录。使用者向脚本传入符合数据契约的 CSV 后，即可按统一命令完成“数据审计→EDA 与可视化→评估与质检→检查清单与报告”的流程。当前仓库已完成可复用的 SKILL、脚本、数据规范与参考资料，尚未加入特定论文数据集的复现结果与最终分析图表。
