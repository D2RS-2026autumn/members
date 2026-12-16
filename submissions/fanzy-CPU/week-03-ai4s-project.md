---
assignment: week-03-ai4s-project
github: "fanzy-CPU"
studentId: "2026303120578"
studentName: "樊智勇"
title: "AI4S 项目：maize-nav-ai4s"
submittedAt: "2026-12-16T15:17:46.000Z"
repositoryName: "maize-nav-ai4s"
repositoryUrl: "https://github.com/fanzy-CPU/maize-nav-ai4s"
pagesUrl: "https://fanzy-cpu.github.io/maize-nav-ai4s/"
---

## 项目仓库

[fanzy-CPU/maize-nav-ai4s](https://github.com/fanzy-CPU/maize-nav-ai4s)

## 公开访问

[https://fanzy-cpu.github.io/maize-nav-ai4s/](https://fanzy-cpu.github.io/maize-nav-ai4s/)

## SKILL 与项目说明

1. 研究需求：面向玉米垄间视觉导航闭环纠偏任务，评估 PD 增益（Kp/Kd）对跟踪精度与收敛性的影响，以及速度（0.3/0.5/0.8 m/s）与量测延迟（0/100/200 ms）对纠偏误差的影响。输入为运动学 + 一阶响应 + PD 闭环仿真生成的示例时序数据（18 次运行、2,178 行、10 Hz，非田间实测）。

2. 自建 SKILL：位于 skills/nav-error-analysis/SKILL.md（v1.0.0），定义 run_manifest + timeseries 输入规范，STEP-1 数据校验（字段、run_id 一致性、采样间隔、缺失率、数值范围 5 项硬门禁）→ STEP-2 缺失线性插值 → STEP-3 稳态指标（t≥4 s 的 MAE/RMSE/P95/最大值、收敛时间、量测残差）→ STEP-4 Kp×Kd 网格汇总与推荐规则（合格组合中 RMSE_d 最小）→ STEP-5 速度/延迟裕度比值 → STEP-6 五幅交互图与报告生成。

3. 调用过程与结果：按 SKILL 执行 analyze_runs.py 与 build_report.py（调用记录见 docs/WORKFLOW_CALL.md，运行日志见 results/analysis_log.txt）。5 项质控全部 PASS（4/10,890 缺失单元插值、采样间隔 0.1 s）；12 组增益网格中 7 组合格，推荐 Kp=1.8、Kd=1.6（G09：RMSE_d=0.51 cm，P95(|d|)=0.80 cm，P95(|θ|)=1.40°，收敛 1.9 s）；速度 0.3→0.8 m/s 使 RMSE_d 由 0.25 升至 0.71 cm，延迟 0→200 ms 使 RMSE_d 由 0.55 升至 0.72 cm 且收敛时间拉长到 11.0 s，各工况稳态指标仍满足验收线（P95(|d|)≤3 cm、P95(|θ|)≤2°）。

4. 可视化：交互式报告已发布至 GitHub Pages（https://fanzy-cpu.github.io/maize-nav-ai4s/），仓库含全部代码、数据、分析结果与 SKILL 定义。
