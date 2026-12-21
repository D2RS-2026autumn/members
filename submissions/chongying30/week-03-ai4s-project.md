---
assignment: week-03-ai4s-project
github: chongying30
studentId: "2026303120581"
studentName: 解家亮
title: 从叶片掩码到叶面积异速生长模型
submittedAt: "2026-12-16T20:30:00+08:00"
repositoryName: leaf-allometry-ai4s
repositoryUrl: https://github.com/chongying30/leaf-allometry-ai4s
pagesUrl: https://chongying30.github.io/leaf-allometry-ai4s/
---

## 科研需求与数据来源

叶面积是作物长势评估、氮肥诊断与产量预测的基础表型。田间常用异速生长公式 A = k·L·W，由叶长 L、最大叶宽 W 估算面积，经典玉米系数 k = 0.75（Montgomery, 1911）。本项目使用公开的 LaaGee Universal Leaf Segmentation Dataset（CC BY 4.0，YOLO-seg 多边形标注，4,343 张图像、11,286 个叶片实例），检验经典系数在混合物种叶片上是否成立，并比较只用 L、W 及其长宽比 AR 的 8 种叶面积模型。

## 自建 SKILL

仓库中新建 skills/leaf-allometry-modeling/SKILL.md，固定六步工作流：输入检查 → 几何特征提取（掩码栅格化，面积 A、最小外接矩形长 L 宽 W、AR、周长、圆形度、实度）→ 质量控制（剔除 k<0.05 或 >1、实度<0.1、AR>40 的退化实例）→ train 拟合与 bootstrap 置信区间 → test 独立评估（R²、RMSE、MAE、MAPE、MdAPE、±20% 命中率、偏差）→ 生成交互网页报告。SKILL 同时约定防泄漏：预测模型只用尺子可测的 L、W、AR。

## 调用过程与核心结果

调用该 SKILL 运行 extract_features.py 与 fit_models.py：解析 11,286 个实例，质控剔除 16 个，保留 11,270 片叶（train 8,852 / val 1,259 / test 1,159）。本地拟合 k = 0.607（按图像分组 bootstrap 1000 次，95% CI 0.599–0.615），不含 0.75；固定 0.75 在测试集上系统性高估面积 +18.8%，±20% 命中率仅 49.8%。改用拟合 k 后偏差降至 -3.9%，MdAPE 15.2%，±20% 命中率 66.3%。幂律拟合 A = 0.779·L^0.933·W^1.016，两个指数接近 1，支持比例模型的结构假设。随机森林（L、W、AR）表现最佳：R² = 0.962，RMSE 13,586 px²，MdAPE 14.8%。按叶形分层，k 从宽叶 0.627 降至窄叶 0.570，窄叶上固定 0.75 的 R² 仅 0.712，是误差重灾区。

完整代码、汇总数据、SKILL、调用记录与可交互报告（含叶形筛选散点图与可切换模型的预测对比图）均已发布于仓库与 GitHub Pages。