---
assignment: week-03-ai4s-project
github: "RUI2004RGB"
studentId: "2026303120575"
studentName: "丁锐"
title: "AI4S 项目：citrus-ai4s-workflow"
submittedAt: "2026-12-17T12:07:59.000Z"
repositoryName: "citrus-ai4s-workflow"
repositoryUrl: "https://github.com/RUI2004RGB/citrus-ai4s-workflow"
pagesUrl: "https://rui2004rgb.github.io/citrus-ai4s-workflow/"
---

## 项目仓库

[RUI2004RGB/citrus-ai4s-workflow](https://github.com/RUI2004RGB/citrus-ai4s-workflow)

## 公开访问

[https://rui2004rgb.github.io/citrus-ai4s-workflow/](https://rui2004rgb.github.io/citrus-ai4s-workflow/)

## SKILL 与项目说明

本项目围绕柑橘叶片养分缺失识别中的颜色与纹理特征分析问题，使用 CitrusUAT v1.0 公开数据集中的480个真实叶片样本，开展 AI4S 数据分析与交互式可视化。

首先，在 GitHub 仓库中自建 `plant-nutrient-analysis` SKILL，规定数据输入规范、质量检查、描述性统计、Pearson相关分析、PCA降维、SVM分类消融、科研绘图及结果验收流程。随后实际读取并调用该 SKILL，复用已有科研实验数据，对336个训练样本进行特征统计和PCA拟合，并在72个固定验证样本上复跑三组RBF-SVM模型。

结果显示，仅颜色、仅纹理及颜色与纹理融合特征的验证集准确率分别为90.28%、70.83%和98.61%，融合模型宏平均F1为0.9708。三组验证预测均与历史实验结果一致，PCA前两个主成分合计解释56.84%的方差。实验表明，在当前数据划分和模型配置下，融合特征具有更好的分类表现，但缺锰样本较少，仍需独立数据验证。

项目公开了自定义SKILL、分析代码、数值特征、执行记录及科研结果，并通过GitHub Pages部署交互式网站，支持特征箱线图筛选、相关性热力图、PCA散点图、模型性能比较及混淆矩阵切换，实现了从科研需求、工作流构建与调用到可视化发布的完整过程。
