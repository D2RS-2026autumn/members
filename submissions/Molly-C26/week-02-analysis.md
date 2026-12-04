---
assignment: week-02-analysis
github: Molly-C26
studentId: "2026303120517"
studentName: "陈梅"
title: "两种处理下植物干重有何差异？"
submittedAt: "2026-12-04T09:19:48.323Z"
---

## 研究问题
在同一项植物生长试验中，两种处理组的平均干重各比对照组高或低多少？再比较中位数，可以检验换用对极端值较不敏感的指标后，三组的排序是否改变。

## 数据来源
2026 年 12 月 4 日获取 R 的 PlantGrowth 试验数据，共 30 条观测。weight 为植物干重，公开说明未列计量单位；group 区分对照 ctrl、处理一 trt1 和处理二 trt2。CSV 的 rownames 是行号。[R 数据说明](https://stat.ethz.ch/R-manual/R-devel/library/datasets/html/PlantGrowth.html) · [原始数据表](https://raw.githubusercontent.com/vincentarelbundock/Rdatasets/master/csv/datasets/PlantGrowth.csv)

## 处理过程
忽略行号，仅保留上述三组中干重为有限正数的记录；缺失值不插补。30 条全部符合条件，每组 10 条。相同重量可能来自不同观测，予以保留。以下代码可用基础 R 复算。

```r
d <- datasets::PlantGrowth
keep <- is.finite(d$weight) & d$weight > 0 & d$group %in% c('ctrl','trt1','trt2')
g <- with(d[keep, ], split(weight, group))
t(sapply(g, function(x) c(n=length(x), mean=mean(x), median=median(x), min=min(x), max=max(x))))
```

## 结果
表 1　三组植物干重的中心位置与观测范围（原数据尺度）

|组别|观测数|均值|中位数|最小值至最大值|
|---|---:|---:|---:|---:|
|对照|10|5.032|5.155|4.17–6.11|
|处理一|10|4.661|4.550|3.59–6.03|
|处理二|10|5.526|5.435|4.92–6.31|

以对照均值 5.032 为基准，处理一低 0.371（约 7.4%），处理二高 0.494（约 9.8%）。改用中位数后仍是处理二最高、对照居中、处理一最低。

## 局限与结论
本次试验中，处理二组的典型干重较高，但三组的观测范围重叠。例如，处理二的最低值 4.92 低于对照组中位数 5.155。每组仅 10 条记录，公开说明也没有给出处理成分、剂量和栽培条件。据此可以确定样本内的差异方向，解释其机制或推广到田间种植还需要独立试验。

## AI 使用说明
使用 Codex 查找公开数据、分组计算并整理报告。对照 R 官方说明核验字段和样本量，再用 CSV 的逐行数据计算均值，排序后取每组第 5 和第 6 个值的平均数核验中位数。
