---
assignment: week-02-analysis
github: "gs0424"
studentId: "2026303120563"
studentName: "耿爽"
title: "人工智能应用学习笔记：ai-course-notes-site"
submittedAt: "2026-12-12T06:11:00.000Z"
repositoryName: "ai-course-notes-site"
repositoryUrl: "https://github.com/gs0424/ai-course-notes-site"
pagesUrl: "https://gs0424.github.io/ai-course-notes-site/"
---

## 项目仓库

[gs0424/ai-course-notes-site](https://github.com/gs0424/ai-course-notes-site)

## 公开访问

[https://gs0424.github.io/ai-course-notes-site/](https://gs0424.github.io/ai-course-notes-site/)

## 特色说明

正文共 10 个章节，围绕“资源环境”主题展开：

AI 工具的基本分类与发展趋势；
如何向 AI 描述课题、研究边界和预期成果；
资源环境课题提示词模板；
DeepSeek 负责思考、Codex 负责执行的协作流程；
GitHub 仓库、提交、分支和 Pages 的核心概念；
从内容整理到网页发布的完整闭环；
项目实践、关键经验、自测问题与结课行动清单。 内容遵循“认识工具 → 明确问题 → 协作生成 → 工程实现 → GitHub 发布 → 验证迭代”的学习路径。
组织方式

网站采用清单式目录和滚动导航，每个章节都有编号、标题、导语和对应的内容组件。复杂知识没有全部堆成段落，而是拆成流程图、对比表、提示词卡片、步骤清单、安全提醒和自测问题。

整体从“为什么学”逐步推进到“怎么想”“怎么做”“怎么检查”，最后用课程总结收束，既能快速浏览，也适合完整阅读。

技术实现

网站采用纯静态方案：

HTML 负责语义化内容结构；
CSS 完成资源环境主题、响应式布局和打印样式；
JavaScript 实现全文搜索、阅读进度、目录联动、主题切换和行动清单存储；
使用 IntersectionObserver 自动高亮当前章节；
使用浏览器 localStorage 保存深色模式和清单状态；
无需后端、数据库或构建工具，直接部署到 GitHub Pages。 最值得展现的特色
方法被做成了可视化流程。 从问题梳理到公开部署，用流程卡和步骤列表呈现，比纯文字更容易理解。
提示词模板可以直接复制。 笔记不只是解释知识，还提供一个能立即使用的课题分析模板。
阅读工具服务于内容。 全文搜索、章节目录、阅读进度、深色模式和打印模式都有明确用途。
行动清单可以持续使用。 勾选状态会自动保存在浏览器中，让笔记成为学习工具，而不只是一次性页面。
视觉与主题一致。 深绿、纸张色和“林野课堂”的视觉语言呼应资源环境主题，同时没有牺牲信息密度。
部署门槛低。 完全静态、零外部依赖，后续只需修改 HTML 或 Markdown 文件即可继续更新。
