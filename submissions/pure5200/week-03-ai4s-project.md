---
assignment: week-03-ai4s-project
github: "pure5200"
studentId: "2026303120535"
studentName: "张奇"
title: "AI4S 项目：agri-research-skills"
submittedAt: "2026-12-15T15:15:53.000Z"
repositoryName: "agri-research-skills"
repositoryUrl: "https://github.com/pure5200/agri-research-skills"
pagesUrl: "https://pure5200.github.io/agri-research-skills/"
---

## 项目仓库

[pure5200/agri-research-skills](https://github.com/pure5200/agri-research-skills)

## 公开访问

[https://pure5200.github.io/agri-research-skills/](https://pure5200.github.io/agri-research-skills/)

## SKILL 与项目说明

1. 研究需求/复现目标：复现文献中“氮肥用量—产量”的二次响应曲线与边际收益分析，求解经济最优施氮量；并在跨国面板数据上检验化肥投入对谷物产量的解释力。
2. 自建 SKILL：在 `skills/nutrient-efficiency/SKILL.md` 中定义了数据校验（小区面积、含水率、单位换算）、养分吸收量与收获指数、PFP、AE、RE、PE、土壤养分依存率、养分盈亏的计算口径，以及三线表与 300 dpi 出图规范；在 `skills/field-trial-stats/SKILL.md` 中定义了完全随机、随机区组、裂区三种设计的方差分析、Tukey 与 LSD 多重比较、显著性字母标注与方法段写作规则。两个技能的公式全部固定写在代码中，单位存在歧义时不会自行猜测，遇到数据不平衡则直接报错。
3. 调用与结果：调用两个 SKILL 完成数据校验、养分效率计算与方差分析，脚本输出 Excel 结果表、带显著性字母的三线图和可直接引用的方法段，再结合可解释回归与价格情景分析形成交互式报告；技能仓库的落地页已发布至 GitHub Pages：[https://pure5200.github.io/agri-research-skills/](https://pure5200.github.io/agri-research-skills/)

并且依靠这两个skills做了数据分析 分析结果保存在网页https://4mmj2m4v61uuh.doubao.link/app/app_17kyux5yht2
