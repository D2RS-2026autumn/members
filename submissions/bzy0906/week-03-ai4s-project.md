---
assignment: week-03-ai4s-project
github: "bzy0906"
studentId: "2026303120548"
studentName: "毕振宇"
title: "AI4S 项目：ai4s-keeling-co2"
submittedAt: "2026-12-19T15:24:32.000Z"
repositoryName: "ai4s-keeling-co2"
repositoryUrl: "https://github.com/bzy0906/ai4s-keeling-co2"
pagesUrl: "https://bzy0906.github.io/ai4s-keeling-co2/"
---

## 项目仓库

[bzy0906/ai4s-keeling-co2](https://github.com/bzy0906/ai4s-keeling-co2)

## 公开访问

[https://bzy0906.github.io/ai4s-keeling-co2/](https://bzy0906.github.io/ai4s-keeling-co2/)

## SKILL 与项目说明

本项目基于 NOAA Global Monitoring Laboratory 公开的毛纳罗亚月度 CO₂ 观测，覆盖 1958 年 3 月至 2026 年 11 月共 825 个月，复现 Keeling et al. (1976) 所代表的长期上升与季节循环。先在 skills/keeling-co2-analysis/SKILL.md 中定义输入数据契约、统计口径、绘图步骤、质量门槛与输出格式，再调用该 SKILL 通过无第三方依赖的 Node.js 脚本完成数据清洗、趋势回归、完整年份年均值与年增量、年代对比和季节循环分解，并生成处理数据、三张 SVG 图、分析报告、运行记录和响应式交互网页。核心结果：全记录去季节项 OLS 趋势为 1.674 ppm/年（R² = 0.9793），最近 120 个月为 2.548 ppm/年；1959—2025 年完整年均值由 315.98 ppm 升至 427.35 ppm，累计增加 111.37 ppm；全记录平均季节振幅为 6.34 ppm，峰值在 5 月、谷值在 10 月。项目通过 32 项自动验证，并由 GitHub Actions 部署到 GitHub Pages。
