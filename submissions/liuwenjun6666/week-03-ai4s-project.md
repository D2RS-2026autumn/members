---
assignment: week-03-ai4s-project
github: "liuwenjun6666"
studentId: "2026303120525"
studentName: "刘文俊"
title: "AI4S 项目：soil-carbon-ai4s"
submittedAt: "2026-12-18T14:29:28.000Z"
repositoryName: "soil-carbon-ai4s"
repositoryUrl: "https://github.com/liuwenjun6666/soil-carbon-ai4s"
pagesUrl: "https://liuwenjun6666.github.io/soil-carbon-ai4s/"
---

## 项目仓库

[liuwenjun6666/soil-carbon-ai4s](https://github.com/liuwenjun6666/soil-carbon-ai4s)

## 公开访问

[https://liuwenjun6666.github.io/soil-carbon-ai4s/](https://liuwenjun6666.github.io/soil-carbon-ai4s/)

## SKILL 与项目说明

以下内容可直接复制到“SKILL 与项目说明”输入框中：

本项目面向土壤孔隙、微生物碳利用效率（CUE）、微生物 CO₂ 固定和土壤有机碳稳定化研究的英文文献翻译需求。选题依据是科研翻译中容易混淆 CUE、CO₂ 固定、碳固存、稳定性、持久性和化学抗分解性，并可能遗漏数值、单位、同位素、统计显著性及原文证据强度。项目选取22篇代表性文献，建立带 DOI 的核验文献库，通过 OpenAlex 和 Crossref 核对书目信息；文献覆盖孔隙尺度、微生物生理、微生物源碳与残体、矿物结合及有机碳稳定化等主题。

自建的 `soil-carbon-academic-translator` Skill 采用“原文结构识别—受保护信息提取—按论文定义判定术语—证据强度校准—逐项复核”的工作流。术语主表规定 CUE、CO₂ 固定、碳固存和稳定化等概念不能互换；证据规则要求相关不改因果、一致不改证明、模型不改实测、趋势不改显著。Skill 支持完整译文、中英对照、术语审校表和译文修订意见四种输出，并提供确定性审计脚本，检查数字、单位、引文、同位素和统计记号的差异。

实际调用中，Skill 对孔隙连通性、CUE、CO₂ 固定和微生物残体四类教学语句生成术语一致、证据强度不变的中文，并标出关键译法与风险点。随后将22篇文献整理为固定数据表，运行分析脚本生成主题覆盖、主题交叉和证据时间分布，并制作可交互 GitHub Pages。结果显示：孔隙与微生境4篇、CUE 7篇、CO₂ 固定与微生物源碳7篇、稳定化13篇，9篇同时涉及多个主题；综述/理论、实验/观测、模型/定量综合分别为11、8、3篇。主题交叉表明，微生物源碳同时连接 CO₂ 固定、合成代谢与长期稳定化，说明该领域不能依靠逐词翻译，必须结合论文定义和证据语境进行学术中文转换。
