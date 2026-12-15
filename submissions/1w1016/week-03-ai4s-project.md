---
assignment: week-03-ai4s-project
github: "1w1016"
studentId: "2026303120556"
studentName: "王玉方"
title: "AI4S 项目：ai4s-penguin-morphometrics"
submittedAt: "2026-12-15T07:53:10.000Z"
repositoryName: "ai4s-penguin-morphometrics"
repositoryUrl: "https://github.com/1w1016/ai4s-penguin-morphometrics"
pagesUrl: "https://1w1016.github.io/ai4s-penguin-morphometrics/"
---

## 项目仓库

[1w1016/ai4s-penguin-morphometrics](https://github.com/1w1016/ai4s-penguin-morphometrics)

## 公开访问

[https://1w1016.github.io/ai4s-penguin-morphometrics/](https://1w1016.github.io/ai4s-penguin-morphometrics/)

## SKILL 与项目说明

项目摘要
本项目把真实科研问题、统计规则、质量门禁与发布步骤沉淀为可复用的自定义 SKILL，再沿该协议复现南极企鹅形态研究的核心证据。最终网页与报告共同证明：四项外部形态测量即可清晰分离三个物种；雌雄二态性方向一致但幅度因物种而异；控制性别和岛屿后，物种信号依然稳定。

1. 科研需求与复现文献来源

科研需求。本项目面向生态学形态测量数据的可复现分析需求，在不依赖黑箱变量的情况下，仅使用喙长、喙深、鳍肢长和体重四项可解释测量，回答三个问题：三种南极企鹅在形态空间中是否清晰可分；雌雄二态性的方向和幅度是否在不同物种间一致；同时控制性别与岛屿后，物种信号是否仍然稳定。

文献与数据。研究案例来自 Gorman、Williams 与 Fraser（2014）发表于 PLoS ONE 的论文 Ecological Sexual Dimorphism and Environmental Variability within a Community of Antarctic Penguins (Genus Pygoscelis)，DOI 为 10.1371/journal.pone.0090081。数据采用 Horst、Hill 与 Gorman 整理的 CC0 palmerpenguins 数据包，通过 GitHub Contents API 获取原始 CSV，并以 SHA-256 f204db2c753b0937caac3cb35258562c14f073e4bbc76be24b4c51ce22767a93 固定数据版本。

复现定位。本项目并非逐像素重绘原论文图件，而是基于原始论文配套测度数据，复算其核心问题与统计证据，并将流程改造成可再次调用的科研工作流。原始数据包含 344 行、3 个物种、3 座岛屿和 3 个繁殖季；主分析不插补缺失值，使用四项测量与性别均完整的 333 行作为统一队列，并明确报告排除的 11 行。
