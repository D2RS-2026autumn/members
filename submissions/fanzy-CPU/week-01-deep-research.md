---
assignment: week-01-deep-research
github: fanzy-CPU
studentId: "2026303120578"
studentName: 樊智勇
title: 封垄后玉米垄间视觉导航的精度边界
submittedAt: "2026-12-03T13:16:18+08:00"
---

## 研究问题

玉米中后期封垄后，叶片遮挡、缺株与阴影会让垄线拟合漂移。我的课题要求履带车在垄间稳定输出横向偏差 d 与偏航角 θ，因此要回答：单目视觉的垄线结果在什么条件下会超出纠偏可用范围，又该用什么信号补位？

## 检索与核验

以「玉米行间 导航线 偏航角」「crop row detection RGB-D」等中英文关键词做深度检索，覆盖 IET、Computers and Electronics in Agriculture 与 Journal of Field Robotics，只取同行评议原文，把摘要里的指标逐条对回正文实验表，剔除无法溯源和互相转抄的结论。

## 关键发现与课题启示

三条可比的量化边界：单目 RO-YOLO 在 6–8 叶期垄线准确率 92.0%、单帧 51.6 ms，杂草与缺株下仍稳定；相机与 LiDAR 特征级融合把航向角平均绝对误差压到 1.53°；RGB-D 分割导航的平均行走偏差 1.33 cm，末端换行成功率 100%。可见单目胜在速度，厘米级 d 与 1.5° 级 θ 要靠深度或点云补位。启示：把 d≤3 cm、θ≤2° 设为阶段验收线，用深度补盲，并在 RV1126B 上按 50 ms 预算压模型。阶段结果见[项目主页](https://fan-zhiyong.app.workbuddy.host/?sharecode=SAXBMBSE2W)。
